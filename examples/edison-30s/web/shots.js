// Example: "What If You Were Born as Thomas Edison?" (25 s cold open), Born Verse style.
// Narration: script.txt read by the free Kokoro voice (am_adam). Every shot lands on a spoken word via cue().
WATERMARK = 'STORY OF EDISON';
const KID = { hair: 'spiky', hairCol: '#4a3426', shirt: '#2f5d8a', shirtSh: '#284f76', collar: 'round', bw: .8, blinkSeed: 3 };
const MOM = { hair: 'bun', hairCol: '#4a3426', skin: 'fair', shirt: '#7a3b4e', shirtSh: '#683243', collar: 'round', blinkSeed: 5, mouth: 'smile' };
const OLD = { hair: 'peak', hairCol: '#c9c9c9', shirt: '#2c3a5c', shirtSh: '#243150', collar: 'suit', blinkSeed: 7, mouth: 'smile', lines: true };
const CHIP_SH = { shadow: { blur: 8, dx: 3, dy: 5, a: .35 } };
const c = cue;

const SHOTS = [];
const shot = (start, end, s) => SHOTS.push({ start, end, ...s });

// light bulb prop (~260 x 420, origin = centre of the glass). glow 0..1
function bulb(glow = 0) {
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 330);
    g.addColorStop(0, `rgba(255,226,120,${.75 * glow})`); g.addColorStop(1, 'rgba(255,226,120,0)');
    ctx.fillStyle = g; ctx.fillRect(-340, -340, 680, 680);
  }
  P(); ctx.moveTo(-62, 120); ctx.bezierCurveTo(-70, 70, -130, 40, -130, -30); ctx.arc(0, -30, 130, Math.PI, 0);
  ctx.bezierCurveTo(130, 40, 70, 70, 62, 120); ctx.closePath();
  paint(glow > .5 ? '#fff3c4' : '#dfe8ec');
  P(); ctx.moveTo(40, -110); ctx.quadraticCurveTo(95, -80, 100, -20); paint(null, 6, 'rgba(255,255,255,.8)');
  ctx.strokeStyle = glow > .5 ? '#e08a1e' : '#6b7075'; ctx.lineWidth = 5; P();
  ctx.moveTo(-22, 110); ctx.lineTo(-22, 10); ctx.lineTo(-11, -12); ctx.lineTo(0, 10); ctx.lineTo(11, -12); ctx.lineTo(22, 10); ctx.lineTo(22, 110); ctx.stroke();
  for (let i = 0; i < 3; i++) rect(-66, 120 + i * 34, 132, 34, i % 2 ? '#8e9499' : '#a7abae', LW, 6);
  poly([[-44, 222], [44, 222], [24, 256], [-24, 256]], '#4b4f54');
}
// one big number on a navy card
function numberCard(str, sub) {
  rect(-330, -170, 660, 340, C.navy, LW, 14);
  text(str, 0, -20, { size: 170, weight: 700, ls: 4, color: C.yellow });
  text(sub, 0, 110, { size: 40, weight: 600, ls: 4, color: '#f2efe8' });
}

// 1. "If you were born as Thomas Edison, your teacher would call your brain addled."
const e1 = c('you would leave') - .05;
shot(0, e1, {
  tag: { text: 'MICHIGAN, 1850s', at: .1 },
  cam: { push: .03, cx: .45, cy: .55 },
  draw(t, T) {
    CLASS.back();
    bust({ ...KID, x: 760, y: 436, s: .78, t, look: .4, brows: T > c('addled') ? 'worried' : 'flat', mouth: T > c('addled') ? 'o' : 'smile' });
    CLASS.front();
    popIn(T, c('thomas edison'), null, 760, 990, () => nameChip('YOUNG TOM', 0, 0, C.yellow), CHIP_SH);
    popIn(T, c('teacher'), null, 1260, 380, () => bubble('HIS BRAIN IS\nADDLED.', 0, 0, { size: 30, tail: 'left' }), { shadow: { blur: 8, dx: 2, dy: 4, a: .3 } });
  },
});

// 2. "You would leave school after just three months."
const e2 = c('so your mother') - .05;
shot(e1, e2, {
  draw(t, T) {
    WOOD.back();
    const k = E.out(prog(t, 0, .3)), xp = r => prog(T, c('school') + r * .2, c('school') + r * .2 + .25);
    group({ x: 960, y: 470 + (1 - k) * 420, rot: -.05, shadow: { blur: 18, dx: 8, dy: 12, a: .42 } }, () => clipboard({
      title: 'SCHOOL RECORD',
      rows: [{ label: 'ATTENDANCE', v: .12, mark: 'x', markP: xp(0) }, { label: 'TEACHER\'S VIEW', v: .08, mark: 'x', markP: xp(1) }, { label: 'STAYED FOR', v: .1, mark: 'x', markP: xp(2) }],
    }));
    popIn(T, c('three months'), null, 960, 900, () => chip('OUT AFTER 3 MONTHS', 0, 0), CHIP_SH);
  },
});

// 3. "So your mother would teach you at home."
const e3 = c('by the age') - .05;
shot(e2, e3, {
  tag: { text: 'HOME', at: .1 },
  draw(t, T) {
    ROOM.back();
    bust({ ...MOM, x: 620, y: 300, s: .95, t, look: .4 });
    bust({ ...KID, x: 1260, y: 436, s: .78, t, look: -.4, mouth: 'smile' });
    ROOM.front();
    popIn(T, c('mother'), null, 620, 990, () => nameChip('HIS MOTHER, NANCY', 0, 0, C.red), CHIP_SH);
    popIn(T, c('at home'), null, 1260, 990, () => nameChip('TAUGHT AT HOME', 0, 0, C.yellow), CHIP_SH);
  },
});

// 4. "By the age of ten, you would build a chemistry lab in the basement."
const e4 = c('you would test') - .05;
shot(e3, e4, {
  cam: { push: .03 },
  draw(t, T) {
    WOOD.back();
    popIn(T, c('chemistry'), null, 700, 450, () => beaker(), { rot: -.03 });
    popIn(T, c('lab'), null, 1240, 470, () => atom(), { rot: .03 });
    popIn(T, c('ten'), null, 960, 811, () => chip('A LAB AT AGE 10', 0, 0), CHIP_SH);
  },
});

// 5. "You would test thousands of materials to make one light bulb glow."
const e5 = c('and you would end') - .05;
shot(e4, e5, {
  draw(t, T) {
    WOOD.back();
    const g = E.out(prog(T, c('glow') - .1, c('glow') + .35));
    popIn(T, e4 + .05, null, 960, 420, () => bulb(g), { shadow: false });
    popIn(T, c('thousands'), null, 960, 860, () => chip('THOUSANDS OF TRIES', 0, 0), CHIP_SH);
  },
});

// 6. "And you would end up with one thousand and ninety-three patents."
const e6 = c('so how does') - .05;
shot(e5, e6, {
  draw(t, T) {
    WOOD.back();
    popIn(T, e5 + .05, null, 600, 450, () => polaroid(() => bust({ ...OLD, x: 0, y: -70, s: .38, t: 0 }), 'THOMAS EDISON', { w: 320, h: 370, bg: '#c9d3d8', capSize: 24 }), { rot: -.05 });
    popIn(T, c('one thousand'), null, 1250, 450, () => numberCard('1,093', 'U.S. PATENTS'), { rot: .03 });
  },
});

// 7. "So how does a boy who left school after three months light up the whole world at night?"
shot(e6, 25.6, {
  tag: { text: 'THE BIG QUESTION', at: .1 },
  cam: { push: .05, cx: .4, cy: .55 },
  draw(t, T) {
    NIGHT.back({ lampX: 1300 });
    bust({ ...KID, x: 700, y: 420, s: .82, t, look: .6, mouth: 'o' });
    NIGHT.tint(); NIGHT.front();
    popIn(T, c('light up'), null, 1350, 620, () => starburst(0, 0, 110, '?'), { shadow: true });
  },
});
