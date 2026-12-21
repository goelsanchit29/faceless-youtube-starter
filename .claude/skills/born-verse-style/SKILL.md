---
name: born-verse-style
description: "Makes 16:9 narrated animated story videos in the Born Verse look: flat cel-vector characters behind a desk, home and school sets, prop inserts on a lit wood table with white label chips, polaroids, big number cards, navy chapter cards, a location tag and a '| STORY OF …' watermark. Everything is drawn in code and timed to the narration, with a free voice. Use for 'What if you were born as X' videos, story-style faceless YouTube videos, or when the user asks for the Born Verse style."
---

# Born Verse style

Everything is drawn in code on a 1920x1080 canvas at 30 fps (no AI images, no stock footage), rendered with Chrome and ffmpeg. The voice is free (Kokoro, runs on the computer) and every label lands on the word that says it.
**Read `STYLE.md` before drawing anything new.** It has the palette, line widths, layouts, motion timings and shot mix.

Paths below are relative to the repo root. `ENGINE=.claude/skills/born-verse-style/engine`.
- `engine/web/core.js`: canvas, palette `C`, paint helpers, `group()` layers with drop shadow, `popIn()`, camera, overlays (watermark, location tag, `chip`, `nameChip`, `bubble`, `redX`, `starburst`), `cue()` for narration timing.
- `engine/web/sets.js`: `ROOM` (bedroom), `CLASS` (classroom), `WOOD` (lit wood table for props), `DESK` (green blotter), `NIGHT` (street at night), `chapterCard()`.
- `engine/web/chars.js`: `bust()` characters (hair: classic, peak, spiky, bob, bun, twin, buzz, bald; glasses; skin light/tan/fair; brows/eyes/mouth expressions; blink; `look`; `lines` for older faces).
- `engine/web/props.js`: beaker, atom, palette, roundGlasses, polaroid, stringLine, namingScroll, brushArm, clipboard, testSheet, bill, fire, robotHead, bulb(glow), numberCard(big, sub), notebook(glow).
- `engine/make.sh`: the whole build. `engine/tools/render.js` renders stills or shots. `engine/tools/tts.py`: the free voice.
- `template/`: a starter project. `examples/edison-30s/` and `examples/curie-20s/` (repo root): two complete examples to copy from.

## Workflow
1. **Project.** Make `videos/<short-name>/` and copy `template/web` into it. Write the script into `videos/<short-name>/script.txt`, **one sentence per line**. (If the user recorded their own voice, put it in `audio/narration.mp3` instead.)
2. **Voice + word timings first:** `VOICE_ONLY=1 bash $ENGINE/make.sh videos/<short-name>`. This makes `audio/narration.wav` and `web/words.js`. Other free voices: add the voice name after the folder, e.g. `... videos/x bm_george` (am_adam is the default; am_michael, bm_george, af_heart, bf_emma also work).
3. **Shot list.** One shot per sentence or beat, about **4-6 seconds a shot**, hard cuts. Write them in `web/shots.js`; start and end each shot with `cue('words from the script')`. Mix the shot types (`STYLE.md` §6): character in a set, prop on the wood table with a chip, polaroids joined by string, a big number card, a chapter card for long videos. Set `WATERMARK = 'STORY OF <HERO>'` and a `tag` on the first shot of each new place or time.
4. **Look before rendering.** From the project folder: `NODE_PATH=<kit>/node_modules node ../../$ENGINE/tools/render.js stills 2.5,7,12` and look at every JPG in `stills/`. Fix anything that overlaps, is cut off or doesn't match the style. Delete `stills/` when done.
5. **Render:** `bash $ENGINE/make.sh videos/<short-name>` (4 workers by default; `WORKERS=2` on a slow laptop). Output: `videos/<short-name>/<short-name>.mp4`, loudness −14 LUFS. A 25-second video takes under a minute; 10 minutes of video takes roughly 10-30 minutes depending on the laptop.
6. Give the user the file path and tell them what to check: facts, timing, spelling on screen.

Kit location: `third-party/claude-animation-skills/kit` (set up once with `setup.sh` / `setup.ps1` in the repo root). If make.sh says "kit not set up", run the setup.

## Long videos (5-12 minutes)
Build in chapters: one folder per chapter (`videos/<name>-ch1`, `-ch2`…), each with its own script and shots, then join them:
`ffmpeg -f concat -safe 0 -i list.txt -c copy final.mp4` (list.txt lists each chapter mp4 as `file 'path'`). Use a new Claude chat for each chapter to keep usage low.

## Rules
- Match `STYLE.md`: dark ink outlines, flat fills with one shadow tone on the right, soft drop shadow only on things that pop in, Barlow Condensed for labels and titles, Inter for small print.
- Props, chips and polaroids **fade in over 0.22 s with a 4% grow** (`popIn`), never bounce. Clipboards slide up from below.
- Text appears on the word that says it. Labels are short, in capitals and concrete ("A LAB AT AGE 10").
- **Original characters only, drawn with `bust()`.** Never draw a cartoon, anime or game character, a mascot or a logo. For "What if you were born as <fictional character>", use stand-ins (a silhouette, a "?" polaroid, a name chip). Real historical people are fine as simple original busts.
- New props follow the same recipe: flat fill, one darker shade, ink outline, 250-620 px wide, centred near (960, 470), chip at (960, 811).
- Numbers on screen must be true. If a number is an estimate, say "about" or label it.
