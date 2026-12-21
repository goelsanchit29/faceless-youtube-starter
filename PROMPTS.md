# Prompts: copy, fill in the [brackets], paste into Claude Code

Open Claude Code **inside this folder** first (see README). Use a **new chat for each video**: it keeps your Claude usage low.

---

## 1. Pick my niche

```
Help me pick a niche for a faceless YouTube channel for a US audience.
Things I enjoy and could talk about for hours: [3-5 topics].
How much time I can give each day: [e.g. 1 hour].

Use the faceless-research skill, step 1. Ask me to search YouTube for each topic
(incognito, filter "This month") and paste back what I find. Then tell me which topic
has at least 2 small channels with videos at 3x their normal views.
Fill in worksheets/Strategy Sheet.md with me as we go. Be honest if a topic isn't working.
```

## 2. Find my first video topic

```
My niche: [niche]. Here are the videos that did 3x or better on small channels:
[paste: channel, title, views, the channel's usual views]

Use the faceless-research skill, step 2. Find the title pattern behind these hits,
give me 20 titles in my niche that use it, mark your top 5, and help me pick one
for my first video. It must work as a story ("What if you were born as / in ..."
or another story angle) so it fits the Born Verse animation style.
```

## 3. Write my script

```
Write the script for my video: "[title]". Length: about [2] minutes of narration.
Use the faceless-research skill, step 3: research first, list the sources,
then Hook (a question in line 1), Plot (beats that raise the stakes), Climax (the payoff at the end).
One sentence per line. Simple spoken English, short sentences.
Run the BORE checklist and show me the facts you're not 100% sure of.
Save it to videos/[short-name]/script.txt once I approve it.
```

## 4. Make the video

```
Make the video for videos/[short-name] with the born-verse-style skill.
Use the free voice (am_adam). Look at the example in examples/edison-30s first.
Check the stills before the full render, then give me the mp4.
```

**All-in-one (when you're comfortable):**

```
Make my next faceless video from start to finish with this repo.
Niche: [niche]. Title: "[title]". Length: [2] minutes.
Research and fact-check it, write the script (Hook, Plot, Climax), show it to me for approval,
then animate it in the Born Verse style with the free voice and give me the mp4,
a title, a description and a thumbnail idea.
```

## 5. Title, thumbnail and description

```
My video "[working title]" is done (videos/[short-name]). Use the Thumbnail Playbook and
Attention Playbook in the faceless-research skill. Give me 5 title options under 60 characters,
3 thumbnail ideas (what's in the picture + max 3 words of text), and a YouTube description
with 3 hashtags. No clickbait the video doesn't deliver.
```

---

## 6. Plan my next 20 videos

Use this after your first video is made (it also works in ChatGPT or any AI chat: paste the same text).

```
You are a YouTube content strategist. Build a structured plan for the next 20 videos
of my faceless YouTube channel. Use only the information I give you and say so when you're guessing.

MY CHANNEL
- Niche: [niche]
- Audience: [e.g. curious adults in the USA, 18-40]
- Style: [e.g. animated story videos, "What if you were born as ...", Born Verse look]
- Video length: [e.g. 2-3 minutes]
- Days I can post: [e.g. Tue, Thu, Sat]  Start date: [date]
- My first video: "[title]" (views so far, if any: [number])

PROOF FROM YOUTUBE (videos that did 3x+ their channel's normal views)
[paste: channel, title, views, channel's usual views, upload date]

WHAT TO GIVE ME
1. The 2-3 title patterns behind those hits, written as fill-in-the-blank titles,
   ranked by how many different channels they worked on.
2. A table of 20 videos with these columns:
   # | Title (under 60 characters) | Pattern it uses | Hook (the first line, a question) |
   The big question the video answers at the end | 3 key facts to research | Thumbnail idea (picture + max 3 words) |
   Type (Proven / Twist / Test) | Post date
3. The mix: 12 "Proven" (a pattern that already worked), 6 "Twist" (a proven pattern with a new angle),
   2 "Test" (a new idea worth trying). Spread the Tests out, never two in a row.
4. Order them so the strongest 3 ideas come first, and no two videos in a row feel the same.
   Every video needs its own facts and its own question (YouTube doesn't monetize channels
   whose videos all feel the same).
5. Two check-in points, after video 5 and video 10: what numbers to look at
   (click-through rate, average view duration, views in the first 48 hours, subscribers per video)
   and what to change if a video is below my channel average.
6. A short list of 10 backup titles in case some ideas turn out hard to research.

RULES
- No made-up statistics, view counts or facts. Mark anything that needs checking with (check).
- No promises of money or monetization.
- Simple English. Put the table first, then the notes.
```

If you're in Claude Code, add at the end: `Save it as plan/20-video-plan.md.`
