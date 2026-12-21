// "What If You Were Born as Marie Curie?" (about 20 s), Born Verse style, free Kokoro voice.
WATERMARK = 'STORY OF MARIE CURIE';
const MARIE = { hair: 'bun', hairCol: '#5a3d2b', skin: 'fair', shirt: '#2b2f3a', shirtSh: '#23262f', collar: 'round', blinkSeed: 4 };
const GIRL2 = { hair: 'bob', hairCol: '#3b2a20', skin: 'fair', shirt: '#6b4e3a', shirtSh: '#5b4231', collar: 'round', bw: .8, blinkSeed: 6, mouth: 'smile' };
const CHIP_SH = { shadow: { blur: 8, dx: 3, dy: 5, a: .35 } };
const c = cue;

const SHOTS = [];
const shot = (start, end, s) => SHOTS.push({ start, end, ...s });


// 1. "If you were born as Marie Curie, you could not go to university in your own country."
const e1 = c('women were not') - .05;
shot(0, e1, {
  tag: { text: 'WARSAW, 1880s', at: .1 },
  cam: { push: .03, cx: .45, cy: .55 },
  draw(t, T) {
    CLASS.back();
    bust({ ...MARIE, x: 760, y: 420, s: .8, t, look: .3, brows: T > c('university') ? 'worried' : 'flat', mouth: T > c('university') ? 'frown' : 'smile' });
    CLASS.front();
    popIn(T, c('marie curie'), null, 760, 990, () => nameChip('YOUNG MARIE', 0, 0, C.yellow), CHIP_SH);
    popIn(T, c('university'), null, 1320, 400, () => chip('UNIVERSITY', 0, 0, { size: 40 }), CHIP_SH);
    if (T > c('university') + .25) redX(1320, 400, 90, prog(T, c('university') + .25, c('university') + .65), 12);
  },
});

// 2. "Women were not allowed, so you would study at a secret school that moved from house to house."
const e2 = c('then you would win') - .05;
shot(e1, e2, {
  tag: { text: 'AT NIGHT, IN SECRET', at: .1 },
  draw(t, T) {
    ROOM.back();
    bust({ ...MARIE, x: 620, y: 420, s: .8, t, look: .4, mouth: 'smile' });
    bust({ ...GIRL2, x: 1260, y: 436, s: .78, t, look: -.4 });
    ROOM.front();
    popIn(T, c('secret school'), null, 960, 150, () => chip('A SECRET SCHOOL', 0, 0), CHIP_SH);
    popIn(T, c('house to house'), null, 960, 990, () => nameChip('A NEW HOUSE EVERY TIME', 0, 0, C.red), CHIP_SH);
  },
});

// 3. "Then you would win two Nobel Prizes, in two different sciences."
const e3 = c('and your notebooks') - .05;
shot(e2, e3, {
  cam: { push: .03 },
  draw(t, T) {
    WOOD.back();
    popIn(T, e2 + .05, null, 960, 400, () => numberCard('2', 'NOBEL PRIZES'), { rot: -.02 });
    popIn(T, c('different sciences'), null, 700, 800, () => chip('PHYSICS 1903', 0, 0, { size: 40 }), CHIP_SH);
    popIn(T, c('sciences'), null, 1220, 800, () => chip('CHEMISTRY 1911', 0, 0, { size: 40 }), CHIP_SH);
  },
});

// 4. "And your notebooks would still be radioactive more than a hundred years later."
const e4 = c('so how did') - .05;
shot(e3, e4, {
  draw(t, T) {
    WOOD.back();
    const g = E.out(prog(T, c('radioactive') - .1, c('radioactive') + .4));
    popIn(T, e3 + .05, null, 960, 430, () => notebook(g), { shadow: false, s: 1.45 });
    popIn(T, c('hundred years'), null, 960, 811, () => chip('STILL RADIOACTIVE TODAY', 0, 0), CHIP_SH);
  },
});

// 5. "So how did a girl banned from university change science forever?"
shot(e4, WORDS[WORDS.length - 1].e + .6, {
  tag: { text: 'THE BIG QUESTION', at: .1 },
  cam: { push: .05, cx: .4, cy: .55 },
  draw(t, T) {
    NIGHT.back({ lampX: 1300 });
    bust({ ...MARIE, x: 700, y: 420, s: .82, t, look: .6, mouth: 'o' });
    NIGHT.tint(); NIGHT.front();
    popIn(T, c('change science'), null, 1350, 620, () => starburst(0, 0, 110, '?'), { shadow: true });
  },
});
