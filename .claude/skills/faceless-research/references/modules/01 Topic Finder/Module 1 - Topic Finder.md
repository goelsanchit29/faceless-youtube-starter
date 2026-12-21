# Module 1: Topic Finder
### Find a video idea that people already want, before you make anything

**Time:** about 2 hours the first time, 30 minutes after that.
**You need:** a laptop, YouTube, a free Google Sheet, Claude, and the free vidIQ browser extension.
**You finish with:** one tested topic for your first video, and 30 more for later.

---

## Why this matters
Most new channels fail on the **topic**, not the editing. They make a video nobody was looking for.

Here is the fix. On YouTube, some videos get far more views than the rest of their channel. These videos tell you what people want. When the same **kind** of title goes far beyond normal on several different channels, that is proven demand. You make your own version of that pattern, on your own subject, and do it better.

> **Copy the pattern, never the video.** A pattern is the shape of a title and the kind of thumbnail, for example "Every ___ Explained". The script, pictures, voice and footage are always your own. YouTube removes or demonetises copied and mass-produced videos.

---

## Step 1: Pick your lane (15 min)
A lane is the broad subject of your channel. A good lane passes all 4 tests:

- [ ] **30 topics:** you can list 30 video ideas in it right now.
- [ ] **Not your face:** it can be shown with animation, maps, diagrams or stock clips. You don't need footage you don't own, like movie or sports clips.
- [ ] **US viewers care:** the subject isn't only about India.
- [ ] **You won't get bored:** you are fine making 50 videos about it.

Good examples: history, how things work, animals, space, aviation, the human body, money explained simply.

**Write your lane:** ______________________

---

## Step 2: Find 5 channels in your lane (20 min)
1. Search YouTube for your lane plus "explained", "history of" or "every". For example: *aviation explained*.
2. Click **Filters → Upload date → This year**.
3. Open the channels behind the videos with the most views.
4. Keep **5 faceless channels** that upload regularly. Small and new ones are great, because they show the topic works even without a big audience.

Open `Topic Finder Sheet.csv` in Google Sheets (File → Import) and write each channel's name and link.

---

## Step 3: Find each channel's hits (40 min)
For each channel:

1. Open **Videos** and look at the last 10 uploads. Write down the **middle** view count (put the 10 in order and take the 5th). That is the channel's **typical views**.
2. Click **Popular**. Write down every video with **3 times** the typical views or more. These are the **hits**.
3. For each hit, write: title, views, typical views, upload date, and one line about the thumbnail (for example "big object, dark background, 3 words").

**Hit score = views ÷ typical views.** 3 or more is a hit. 10 or more is a big hit.

| Example (made-up numbers) | Views | Typical | Score |
|---|---|---|---|
| Every Strange Train Ever Built, Explained | 900K | 60K | 15 ✅ |
| The Airport With No Runway | 70K | 60K | 1.2 ❌ |

---

## Step 4: Find the pattern (20 min)
Paste your hits into Claude with **Prompt 1.1** (`Prompts.md`). It groups them by title shape and thumbnail type.

A pattern only counts if:
- [ ] it scored 3+ on **at least 3 different channels**
- [ ] at least one of those hits is **from the last 12 months**
- [ ] the channels show **ads** (watch 3 of their recent videos in a private browser window: if no ad appears on any, pick another pattern)

**Your strongest pattern:** ______________________

---

## Step 5: Make it yours (20 min)
Use **Prompt 1.2** to move the pattern onto your lane. Claude gives you 50 titles. Then you pick the best 10.

Then make each one **better** than what exists. Pick one "extra" for your version:
- **more complete** (every type, not just the top 5)
- **clearer** (a simple diagram where others just talk)
- **newer** (includes something from this year)
- **a twist** (a surprising angle or a ranking)

---

## Step 6: Check people search for it (15 min)
1. Install the free **vidIQ** extension for Chrome and sign in.
2. Search the main words of each title on YouTube. vidIQ shows a score out of 100.
3. **Aim for 70 or more.** If your words score low, try other ways of saying the same thing ("plane" vs "aircraft").

Put the best words in your title and in the first line of your description.

---

## Step 7: Choose your first video
Run **Prompt 1.3** on your top 10. Pick the one that:
- is the most interesting to someone who knows nothing about the subject
- you can show with pictures, diagrams or animation
- has a clear question you can answer at the end

**My first video:** ______________________

**✅ Done when:** you have one topic with a hit score of 3+ on 3 channels, a search score, and your "extra" written down.
