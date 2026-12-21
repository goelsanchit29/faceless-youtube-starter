#!/usr/bin/env bash
# One-time setup (Mac / Linux): free voice, word timer and video renderer, about 1 GB. Safe to run again.
set -euo pipefail
cd "$(dirname "$0")"
bash third-party/claude-animation-skills/kit/setup.sh --voice
echo
echo "Setup done. Test it with:  bash .claude/skills/born-verse-style/engine/make.sh examples/edison-30s"
