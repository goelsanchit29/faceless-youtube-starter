// Born Verse style: shot list for one video.  Times are global seconds; use cue('phrase') to land on the narration.
// Each shot: { start, end, cam, tag, draw(t, T) }  t = seconds inside the shot.  Shots must be in order and touch.
// Building blocks (engine/web): sets ROOM / CLASS / WOOD / DESK (.back() then characters then .front()), chapterCard(),
// bust({...}), props (beaker, atom, palette, roundGlasses, polaroid, clipboard, namingScroll, brushArm, stringLine),
// popIn(t, tin, tout, x, y, drawFn), chip(), nameChip(), bubble(), redX(), starburst(), locTag via `tag`.
WATERMARK = 'STORY OF HERO';             // bottom-left, the "| STORY OF …" line

const HERO = { hair: 'classic', glasses: true, shirt: C.shirtYellow, shirtSh: C.shirtYellowSh, bw: .8, blinkSeed: 3 };

const SHOTS = [];
const shot = (start, end, s) => SHOTS.push({ start, end, ...s });

shot(0, 4, {
  tag: 'AGE 10',
  cam: { push: .02, cx: .5, cy: .6 },
  draw(t) {
    ROOM.back();
    bust({ ...HERO, x: 600, y: 420, s: .8, t, mouth: 'smile' });
    ROOM.front();
    popIn(t, 1.2, null, 1300, 560, () => chip('A NEW SCHOOL YEAR', 0, 0));
  },
});
shot(4, 7, { draw(t) { chapterCard(t, 'CHAPTER I', 'DAY ONE', 3); } });
