# Born Verse style: the measured spec

Source: a reference narrated story film (702 s, 1920x1080, 30 fps, AAC 48 kHz, −14 LUFS).
Every number below was measured from frames of that file (15 Dec 2026).

## 1. Line and fill
- Outline colour `#1e1c1d` everywhere (C.ink). Props and sets use 5 px, characters 4 px, small details 2.5–3 px. Joins are round.
- Fills are flat. Each object gets **one** darker tone for its shadow side, on the right (a face's right cheek band, the right panel of a shirt).
- Gradients appear only in skies, window glass, the lamp glow, beaker glass, the wood-table light pool and the chapter card.
- Things that pop in get a soft drop shadow: rgba(0,0,0,.38), blur 16, offset (6, 10). Chips: blur 8, offset (3, 5), .35.

## 2. Palette (sampled)
| Use | Hex |
|---|---|
| Room wall / low wall | `#ddceaf` / `#ccbc9a` |
| Posts / ceiling beam | `#6a4e38` / `#5d432c` |
| Wardrobe doors | `#8b694b` |
| Tatami ledge / its line | `#87966a` / `#2f3930` |
| Desk top / desk front / drawer / gold handle | `#795940` / `#5d432c` / `#785b3b` / `#d4a539` |
| Curtains | `#6c7c5d` |
| Window sky (day) | `#c3dbe6` → `#a9c8da` |
| Lamp shade / pole | `#f2d16a` / `#5a626d` |
| Classroom wall | `#a8b2b1` → `#98a4a2` |
| Blackboard / its frame | `#2f5a4c` / `#7b593e` |
| Wood-table pool centre → edge | `#a88a4c` → `#8c6c3c` → `#5b4026` → `#3f2a1a`, planks every 135 px |
| Skin / shadow band / neck shadow | `#e0bea3` / `#d1af94` / `#cdaa8a` |
| Hair | `#181b20` |
| Yellow shirt / its shadow | `#e7b93c` / `#d1a42e` |
| Grey suit / its shadow | `#676e74` / `#5a6167` |
| Label chip / paper | `#f3f3f3` / `#f3f0e9` |
| Red (X marks, seals, rules) | `#cc2c34`, X `#d63a36` |
| Accent yellow (bars, underlines) | `#e8b542` |
| Tag box navy | `#151a2b` |
| Chapter card | `#141c30` centre → `#080d18` edge, rays rgba(40,60,110,.16) |

## 3. Type
- **Barlow Condensed** 600/700 is used for all labels, chips, tags, titles and the names written on paper.
- **Inter** 600/700 is used for the watermark and the small print on paper ("AUGUST 7 · TOKYO", "NAMING SCROLL").

| Element | Spec |
|---|---|
| Watermark | Bottom-left. A yellow bar at x44 y1024 (4x22), then "STORY OF <HERO>" in Inter 600 18 px, tracking 2.6, colour `#e6dccb` at 82%. |
| Location tag | Top-left. Navy box at x44 y38, height 59, radius 6, with a shadow. A yellow bar at x67 y57 (5x22), then text in Barlow 600 30 px, tracking 2, colour `#f2efe8`, starting at x84. |
| Label chip | White `#f3f3f3`, radius 10, 4 px outline. Barlow 700 52 px, tracking 2, padding 38 px each side, height 87. Sits centred at (960, 811) under props. |
| Name chip | Barlow 700 24 px in a 38 px chip with a 3 px outline and a red or yellow bar on the left. Placed on the desk under a character. |
| Chapter card | "▍CHAPTER II" in Barlow 600 56 px, tracking 6, yellow, centred at y417. Title in Barlow 700 196 px, tracking 24, white with a shadow, at y575. Yellow underline 4 px at y672, as wide as the title. |
| Name written on paper | Barlow 700 116 px, tracking 8, ink colour. |

## 4. Characters (`bust()`)
- Chest-up busts cut off by a desk or counter. The head is 338 px tall at s=1 (adults); kids are s≈.78 with a body width factor `bw` of .8.
- Head: a wide cranium tapering to a soft pointed chin. Ears are ovals at the eye line. The right-side shadow band runs from the temple to the chin.
- Face: brows are 4.5 px strokes. Adult eyes are almonds with a dark iris and a white catch-light. Kids with glasses have big round eyes (r 24) inside round frames (r 42, 5 px). The nose is one line with a hook. The mouth is one stroke.
- Expressions used: smile, frown, flat, "o", grin, worried brows, tears, bruise, blush. Eyes blink for 0.1 s every 3–4.6 s.
- Hair styles: classic, peak, spiky, bob, bun, twin, buzz, and a grey colour for elders.
- Bust positions (1920x1080):
  - One character on the left: head top at (590, 280), s=1. A kid sits at (410, 436), s=.78.
  - Two characters: about x 600 and x 1240.
  - The speaker can look toward the prop (`look` .5).

## 5. Motion (measured)
- **Cuts:** hard cuts only. About 135 shots in 702 s (5.2 s on average, 2–10 s range). Chapter cards end on empty navy for about 0.4 s.
- **Camera:** most shots are static or a slow push of about 2% over the shot (focus .5, .6). Dramatic reveals push 8–12% in 1.5 s (`cam: {push: .12, ease:'lin'}`).
- **Pop-in (props, chips, polaroids, bubbles):** opacity 0→1 and scale .96→1 over 0.22 s, ease-out. A chip follows its prop by 0–0.15 s. Pop-out is the same fade over 0.18 s. Empty table (the next prop not yet in) lasts about 0.25 s.
- **Sliding papers and clipboards:** come up from 420 px below in 0.3 s, ease-out, at a slight tilt (−4.7°).
- **Arms:** slide in from the right edge in 0.35 s and hover about 0.6 s. They write for 0.5–0.8 s with a small wobble, then leave in 0.45 s. A suit sleeve has a white cuff and a skin hand. The robot arm is a white sleeve with a glove. Tools are a brush (black text) or a red marker (circled grades).
- **Writing:** a left-to-right reveal that follows the tool tip. The underline grows 0.35 s after the writing ends.
- **Red X:** two strokes, 0.2 s each.
- **String between polaroids:** draws over 0.4 s, starting 0.15 s after the polaroids appear.
- **Chapter card (3.1 s):**

  | Time | What happens |
  |---|---|
  | 0.2–0.45 s | Chapter line fades in. |
  | 0.95–1.25 s | Title fades in. |
  | 1.3–1.9 s | Underline grows from the centre. |
  | Last 0.75–0.4 s | Everything fades out. |

  The rays turn slowly (0.018 rad/s).

## 6. Shot grammar (counted over the whole film)
- **Character beats, about 45%:** bust(s) in a set (bedroom, classroom, tatami room, living room at dusk, empty lot with pipes, night street with a lamp, wedding hall). They add a bubble, a name chip or a prop on the desk.
- **Prop inserts, about 30%:** on the lit wood table (`WOOD`) or the green blotter (`DESK`). The prop pops in with a label chip. Red X for failures, green check for wins, starburst "!!" for shocks, bills/tests/photos.
- **Evidence boards, about 10%:** polaroids pinned with red/yellow string, "?" silhouettes and red stamps (DEBT, SEIZED, BANKRUPT).
- **Exteriors and establishing shots, about 10%:** the house by day or night, the city at dusk, snow. A location tag goes on the first shot.
- **Chapter cards, about 5%:** "CHAPTER N" plus a 1–2 word title. Also a mid-video subscribe card in the same navy-ray look ("SUBSCRIBE · BORN VERSE").
- On-screen words are only labels, names, short quotes in bubbles and dates. There are **no subtitles**.

## 7. Sound
- The narration sits at about −14 LUFS with a quiet music bed under it the whole time (the film never drops below −50 dB).
- make.sh ducks `audio/music.*` under the voice. Add soft pop and marker sounds if you want them; the film keeps effects subtle.

## 8. Not built yet (draw these when a script needs them, following §1–§5)
- Sets: tatami/grandma room with shoji screen and scroll, living room at dusk with city window and piano, empty lot with concrete pipes, night street with lamp cone and moon, house exterior (day, night, snow), wedding hall (gold screens, red-white curtain), cabin, blueprint board, corkboard with string lights.
- Props: teddy bear, daruma, school bag, test sheet with a 0, alarm clock, stopwatch, bills/stamps, map with a route.
