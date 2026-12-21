# Faceless YouTube Starter

Everything you need to make your first faceless YouTube video with Claude: pick a niche, find a topic that's already working, write the script, and turn it into an animated video with a free AI voice. Then plan your next 20 videos.

The videos are drawn entirely in code in the **Born Verse** story style, so there's no paid AI video tool, no stock footage and no copyright worry about the visuals.

![preview](samples/preview.jpg)

**Examples:** [Thomas Edison (25 s)](samples/) and [Marie Curie (22 s)](samples/), each made with this repo alone. Their projects are in `examples/` to copy from.

---

## What you need
- A **Claude Pro plan** (from $20/month) and **Claude Code**: the Claude desktop app (Code tab) or the terminal version.
- A Mac or Windows laptop with about 3 GB free space.
- Free tools:
  - **Mac** (in Terminal): install [Homebrew](https://brew.sh), then `brew install node ffmpeg python@3.11 git`
  - **Windows** (in PowerShell): `winget install OpenJS.NodeJS.LTS Gyan.FFmpeg Python.Python.3.11 Git.Git`
  - **Google Chrome** (both).

## Install (once, about 10 minutes)
1. Get this folder: `git clone <this repo's link>` (or on GitHub: **Code → Download ZIP**, then unzip it).
2. Run the setup. It downloads the free voice and word timer (about 1 GB).
   - Mac: `bash setup.sh`
   - Windows: `powershell -ExecutionPolicy Bypass -File setup.ps1`
3. Test it: open Claude Code in this folder and paste:
   ```
   Render the example in examples/edison-30s with the born-verse-style skill and tell me where the mp4 is.
   ```
   If you get a video, you're ready. (Easier still: just ask Claude Code "run the setup for this repo and test it".)

## Make your first video
Open Claude Code **in this folder**, then go through [PROMPTS.md](PROMPTS.md) in order:

| Step | Prompt | You get |
|---|---|---|
| 1 | Pick my niche | A niche you enjoy that's proven to work right now |
| 2 | Find my first video topic | 20 titles built on a pattern that already pulls views |
| 3 | Write my script | A fact-checked script: Hook, Plot, Climax |
| 4 | Make the video | The animated mp4 with voice |
| 5 | Title, thumbnail, description | Everything to upload |
| 6 | Plan my next 20 videos | A 20-video plan with hooks, thumbnails and post dates |

Fill in [worksheets/Strategy Sheet.md](worksheets/Strategy%20Sheet.md) as you go.

**Tips**
- One video per Claude chat: it keeps your usage low.
- Start with videos of 2-3 minutes. Go longer once you're comfortable (Claude builds long videos chapter by chapter).
- Always read the script and check the facts before you upload. Claude can make mistakes.

## What's inside
```
PROMPTS.md                         copy-paste prompts, step by step (incl. the 20-video plan)
CLAUDE.md                          tells Claude how this repo works
.claude/skills/faceless-research/  niche, topic, script and packaging method + playbooks
.claude/skills/retention-story/    keeping viewers to the end
.claude/skills/born-verse-style/   the animation engine, style guide and starter project
examples/                          two complete example projects (Edison, Marie Curie)
worksheets/                        Strategy Sheet, Topic Finder Sheet
third-party/claude-animation-skills/  free voice, word timer and renderer (MIT licence)
videos/                            your videos go here
```

## Honest note
This is a production system, not a promise of income. Views, subscribers and monetization depend on your niche, your topics, your consistency and YouTube. YouTube's Partner Program needs 1,000 subscribers plus either 4,000 watch hours in 12 months or 10 million Shorts views in 90 days, and it doesn't monetize channels whose videos are mass-produced or all feel the same, so give every video its own idea and facts.

## Licences
- The Born Verse engine, style guide, skills, prompts and worksheets are © SanchitChat, all rights reserved. Shared for your own channel only: please don't resell or republish them.
- `third-party/claude-animation-skills/` is by Artem Novitckii, MIT licence (see its `LICENSE`). Kokoro voice: Apache 2.0. Parakeet word timer: CC-BY-4.0.
- Fonts: Barlow Condensed and Inter, SIL Open Font License (files next to the fonts).
