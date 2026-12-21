# Faceless YouTube Starter: notes for Claude

The user is a beginner making faceless YouTube videos, usually a non-coder. Explain each step in plain words, do the technical work yourself, and say in one line what you're doing.

## Workflow
Follow the `faceless-research` skill: niche → topic → script → video → package → 20-video plan. The video step uses the `born-verse-style` skill. Prompts the user may paste are in `PROMPTS.md`.

## Where things go
- One folder per video: `videos/<short-name>/` (script in `script.txt`, one sentence per line).
- The 20-video plan: `plan/20-video-plan.md`.
- The user's worksheet: `worksheets/Strategy Sheet.md`.

## Setup
If a render says "kit not set up", run the setup once: `bash setup.sh` (Mac/Linux) or `powershell -ExecutionPolicy Bypass -File setup.ps1` (Windows; render commands then run in Git Bash). It needs Node 18+, ffmpeg, Python 3.10-3.12 and Google Chrome; if one is missing, give the user the exact install command and wait.

## Rules
- Never invent facts, numbers or view counts. Fact-check scripts and list sources; mark anything unsure.
- No promises of income, views or monetization.
- Original characters only: never draw cartoon, anime or game characters, mascots or logos.
- Don't upload or publish anything; the user uploads to YouTube.
- One video per chat: if a chat gets long, suggest a new one.
