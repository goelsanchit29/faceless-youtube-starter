#!/usr/bin/env bash
# Render a Born Verse style project.  Run:  bash <engine>/make.sh <project-folder> [voice] [speed]
# The project needs web/shots.js, and either audio/narration.(wav|mp3) (your own voice) or script.txt
# (one sentence per line: the free Kokoro voice reads it). Optional: audio/music.(wav|mp3), ducked under the voice.
# Output: <project>/<name>.mp4  (1920x1080, 30 fps, narration -14 LUFS, music bed ducked under it)
set -euo pipefail
ENGINE="$(cd "$(dirname "$0")" && pwd)"
PROJ="$(cd "${1:?project folder}" && pwd)"; NAME="$(basename "$PROJ")"
# the claude-animation-skills kit: $ANIM_KIT, else the repo copy (third-party/), else the Tools folder next to this skill
REPO_KIT="$ENGINE/../../../../third-party/claude-animation-skills/kit"
if [ -n "${ANIM_KIT:-}" ]; then KIT="$ANIM_KIT"
elif [ -d "$REPO_KIT" ]; then KIT="$(cd "$REPO_KIT" && pwd)"
else KIT="$(cd "$ENGINE/../../claude-animation-skills/kit" && pwd)"; fi
[ -d "$KIT/node_modules" ] || { echo "kit not set up: run  bash \"$KIT/setup.sh\" --voice"; exit 1; }
export NODE_PATH="$KIT/node_modules"
WORKERS="${WORKERS:-4}"
cd "$PROJ"
[ -e web/engine ] || ln -s "$ENGINE/web" web/engine
[ -f web/index.html ] || cp "$ENGINE/../template/web/index.html" web/
# shot count from the page itself
PY="$KIT/.venv/bin/python"; [ -x "$PY" ] || PY="$KIT/.venv/Scripts/python.exe"
export KIT
VO=$(ls audio/narration.* 2>/dev/null | head -1 || true)
if [ -z "$VO" ] && [ -f script.txt ]; then           # no narration yet: free Kokoro voice reads script.txt
  "$PY" "$ENGINE/tools/tts.py" "${2:-am_adam}" "${3:-0.92}"; VO=audio/narration.wav; rm -f web/words.js
fi
if [ -n "$VO" ] && [ ! -f web/words.js ]; then       # word timings, local (Parakeet)
  if [ -f script.txt ]; then "$PY" "$KIT/words.py" "$VO" script.txt > /dev/null; else "$PY" "$KIT/words.py" "$VO" > /dev/null; fi
  J="${VO%.*}.words.json"; echo "window.WORDS=$(cat "$J");" > web/words.js; echo "word timings -> web/words.js"
fi
[ "${VOICE_ONLY:-}" = "1" ] && { echo "voice + word timings ready (VOICE_ONLY=1): now write web/shots.js"; exit 0; }
N=$(node "$ENGINE/tools/count.js")
echo "shots: $N  workers: $WORKERS"
rm -rf seg; mkdir -p seg
for w in $(seq 0 $((WORKERS-1))); do
  ids=$(seq $w $WORKERS $((N-1)) | paste -sd, -)
  [ -n "$ids" ] && node "$ENGINE/tools/render.js" segments "$ids" > "seg/log_$w.txt" 2>&1 &
done
wait
(cd seg && ls shot_*.mp4 | sort | sed "s/^/file '/;s/$/'/" > list.txt)
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
MU=$(ls audio/music.* 2>/dev/null | head -1 || true)
if [ -n "$VO" ] && [ -n "$MU" ]; then
  ffmpeg -v error -y -i silent.mp4 -i "$VO" -stream_loop -1 -i "$MU" -filter_complex \
   "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[v];[2:a]volume=0.12[m0];[m0][v]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=400[m];[v][m]amix=inputs=2:duration=first:normalize=0[a]" \
   -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$NAME.mp4"
elif [ -n "$VO" ]; then
  ffmpeg -v error -y -i silent.mp4 -i "$VO" -map 0:v -map 1:a -af loudnorm=I=-14:TP=-1.5 -c:v copy -c:a aac -b:a 192k -shortest "$NAME.mp4"
else cp silent.mp4 "$NAME.mp4"; fi
echo "done: $PROJ/$NAME.mp4"
