// Born Verse style: sets (backgrounds). Each set has back() (behind characters) and front() (the
// desk / counter that cuts the busts off). Coordinates are 1920x1080 and match the reference film.

// ---------- shared pieces ----------
function books(x0, x1, shelfY, seed) {
  let x = x0, i = 0;
  while (x < x1 - 20) {
    const w = 24 + Math.floor(hash(seed + i) * 10), h = 78 + Math.floor(hash(seed * 3 + i) * 32);
    if (x + w > x1) break;
    rect(x, shelfY - h, w, h, C.books[(seed + i) % C.books.length], 3);
    x += w + 4; i++;
  }
}
function woodPlanks(y0, y1, step, col = 'rgba(40,24,12,.55)') {
  for (let y = y0; y <= y1; y += step) {
    ctx.fillStyle = col; ctx.fillRect(0, y - 1, W, 2);
    ctx.fillStyle = 'rgba(255,230,190,.06)'; ctx.fillRect(0, y + 1, W, 2);
  }
}
function vignette(a = .55, inner = .45) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * inner, W / 2, H / 2, H * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

// ---------- 1. Bedroom (Nobi house): window + blinds, wardrobe, picture, bookshelf, lamp ----------
const ROOM = {
  back(o = {}) {
    const g = ctx.createLinearGradient(0, 35, 0, 760); g.addColorStop(0, C.wall); g.addColorStop(1, '#d2c2a1');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    rect(-10, 548, W + 20, 30, C.beam, 3);                        // wall rail
    for (const x of [62, 685, 1297, 1857]) rect(x, 30, 28, 740, C.beam, 3);   // posts
    rect(-10, -10, W + 20, 45, C.beamDark, 4);                    // ceiling beam
    // window
    const night = o.night;
    const sky = ctx.createLinearGradient(0, 85, 0, 555);
    if (night) { sky.addColorStop(0, '#1d2742'); sky.addColorStop(1, '#2c3a5a'); }
    else if (o.dusk) { sky.addColorStop(0, '#6a5a8c'); sky.addColorStop(1, '#f0a070'); }
    else { sky.addColorStop(0, '#c3dbe6'); sky.addColorStop(1, '#a9c8da'); }
    rect(180, 85, 395, 470, sky, 0);
    ctx.fillStyle = '#8fb0c6'; ctx.fillRect(186, 91, 383, 154);
    for (let y = 92; y < 245; y += 15) { ctx.fillStyle = '#f2efe6'; ctx.fillRect(186, y, 383, 8); ctx.fillStyle = 'rgba(30,28,29,.6)'; ctx.fillRect(186, y + 8, 383, 1.5); }
    ctx.fillStyle = '#f2efe6'; ctx.fillRect(374, 245, 8, 310); ctx.fillRect(180, 316, 395, 8);
    P(); ctx.rect(180, 85, 395, 470); ctx.lineWidth = 12; ctx.strokeStyle = '#f2efe6'; ctx.stroke();
    P(); ctx.rect(174, 79, 407, 482); paint(null, 3);
    poly([[90, 75], [193, 75], [183, 555], [90, 555]], C.curtain, 4);
    poly([[568, 75], [675, 75], [675, 555], [578, 555]], C.curtain, 4);
    for (const x of [122, 152, 610, 640]) line(x, 90, x - 2, 540, 2.5, C.curtainDark);
    rect(82, 553, 600, 25, C.beam, 3);                            // sill
    // wardrobe
    rect(745, 105, 520, 650, C.door, LW);
    line(1004, 105, 1004, 755, 4);
    for (const [x, y, w, h] of [[770, 137, 212, 271], [770, 443, 212, 277], [1027, 137, 212, 271], [1027, 443, 212, 277]]) rect(x, y, w, h, C.door, 3);
    ell(967, 433, 10, 22, C.beamDark, 3); ell(1040, 433, 10, 22, C.beamDark, 3);
    // framed picture
    group({ x: 1627, y: 181, rot: -.035 }, () => {
      rect(-112, -81, 224, 162, '#60412c', 4); rect(-98, -67, 196, 134, C.skyPic, 3);
      P(); ctx.moveTo(-98, 40); ctx.bezierCurveTo(-40, -5, 20, 30, 98, -5); ctx.lineTo(98, 67); ctx.lineTo(-98, 67); ctx.closePath(); paint(C.hill, 3);
      ell(43, -26, 18, 18, C.lamp, 3);
    });
    // bookshelf
    rect(1355, 307, 357, 458, C.shelf, LW); rect(1370, 322, 327, 428, C.shelfIn, 3);
    books(1378, 1700, 440, 1); books(1378, 1700, 588, 5); books(1378, 1700, 735, 9);
    for (const y of [440, 588, 735]) rect(1362, y, 343, 18, C.shelf, 3);
    // floor lamp
    rect(1782, 368, 15, 492, C.pole, 3);
    poly([[1745, 235], [1837, 235], [1868, 368], [1712, 368]], C.lamp, 4);
    ctx.fillStyle = '#fbeab0'; ctx.fillRect(1724, 356, 134, 9);
    // tatami ledge behind the desk
    rect(-10, 760, W + 20, 125, C.tatami, 4);
    line(-10, 848, W + 10, 848, 3, C.tatamiDark);
    if (night) { ctx.fillStyle = 'rgba(10,16,40,.35)'; ctx.fillRect(0, 0, W, H); }
  },
  front() {
    rect(-10, 880, W + 20, 32, C.wood, 4);
    rect(-10, 910, W + 20, 190, C.woodFront, 4);
    rect(760, 925, 400, 125, C.drawer, 4); rect(776, 940, 368, 95, C.drawer, 2.5);
    rect(912, 975, 96, 22, C.gold, 3, 6);
  },
};

// ---------- 2. Classroom: window, sign, clock, blackboard, door, back desks ----------
const CLASS = {
  back() {
    const g = ctx.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#a8b2b1'); g.addColorStop(1, '#98a4a2');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // window
    rect(35, 70, 358, 508, '#ebe3d2', LW);
    for (const [x, y] of [[55, 90], [222, 90], [55, 255], [222, 255], [55, 420], [222, 420]]) {
      const gg = ctx.createLinearGradient(0, y, 0, y + 150); gg.addColorStop(0, '#b8ccd7'); gg.addColorStop(1, '#9db7c4');
      rect(x, y, 152, 150, gg, 3);
    }
    rect(22, 574, 384, 22, '#ebe3d2', 4);
    // sign with three characters
    rect(520, 33, 320, 84, '#7b593e', 4); rect(532, 45, 296, 60, '#f1f0eb', 3);
    for (const x of [594, 666]) { line(x - 17, 75, x + 17, 75, 4); line(x, 58, x, 92, 4); }
    line(731, 60, 766, 60, 4); line(749, 60, 749, 92, 4);
    // clock
    ell(940, 73, 48, 48, '#7b593e', 4); ell(940, 73, 38, 38, '#eae4d2', 3);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line(940 + Math.cos(a) * 30, 73 + Math.sin(a) * 30, 940 + Math.cos(a) * 34, 73 + Math.sin(a) * 34, 2); }
    line(940, 73, 925, 83, 3.5); line(940, 73, 968, 70, 3); ell(940, 73, 4, 4, C.ink, 0);
    // blackboard
    rect(460, 150, 960, 410, '#7b593e', LW); rect(478, 168, 924, 377, '#2f5a4c', 4);
    ctx.globalAlpha = .45; for (const [x, y, w] of [[527, 245, 155], [527, 292, 118], [527, 338, 186]]) line(x, y, x + w, y, 2.5, '#cfd8d0'); ctx.globalAlpha = 1;
    rect(440, 556, 990, 26, '#795a3e', 4);
    rect(580, 547, 44, 10, '#f8f2f4', 2, 2); rect(641, 547, 36, 10, '#f8f2f4', 2, 2);
    // wainscot
    rect(-10, 596, W + 20, 240, '#8b694b', 4); rect(-10, 596, W + 20, 24, '#765a44', 3);
    // back desks
    for (const [x, w] of [[210, 160], [620, 240], [1460, 240]]) {
      rect(x + w * .3, 640, w * .45, 36, '#6d4e32', 3);
      rect(x, 684, w, 22, '#795a3e', 3); rect(x + 12, 706, w - 24, 34, '#6d4e32', 3);
      line(x + 18, 740, x + 18, 830, 5, '#626260'); line(x + w - 18, 740, x + w - 18, 830, 5, '#626260');
    }
    // door
    rect(1520, 95, 325, 730, '#5e4328', LW); rect(1540, 115, 285, 710, '#795a3e', 4);
    rect(1565, 140, 235, 260, '#b8cad4', 4); line(1682, 140, 1682, 400, 6, '#795a3e'); line(1565, 270, 1800, 270, 6, '#795a3e');
    rect(1565, 434, 235, 340, '#795a3e', 3);
    rect(1764, 482, 18, 66, '#5a636a', 3, 8);
    rect(-10, 820, W + 20, 40, '#6e563e', 4);
  },
  front() {
    rect(-10, 855, W + 20, 28, '#8b694b', 4);
    rect(-10, 881, W + 20, 210, '#6d4e32', 4);
  },
};

// ---------- 3. Wood table (prop inserts): warm pool of light, planks, vignette ----------
const WOOD = {
  back(o = {}) {
    const cx = o.cx ?? 1000, cy = o.cy ?? 470;
    ctx.fillStyle = '#3f2a1a'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1.55, 1);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 760);
    g.addColorStop(0, '#a88a4c'); g.addColorStop(.35, '#8c6c3c'); g.addColorStop(.7, '#5b4026'); g.addColorStop(1, '#3f2a1a');
    ctx.fillStyle = g; ctx.fillRect(-cx / 1.55 - 10, -cy - 10, W / 1.55 + 20, H + 20); ctx.restore();
    woodPlanks(135, 945, 135);
    const gv = ctx.createLinearGradient(0, 0, 0, H); gv.addColorStop(0, 'rgba(30,18,10,.16)'); gv.addColorStop(.3, 'rgba(0,0,0,0)'); gv.addColorStop(.75, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(30,18,10,.32)');
    ctx.fillStyle = gv; ctx.fillRect(0, 0, W, H);
  },
  front() {},
};

// ---------- 4. Desk top with green blotter (notebook + pencil in the corners) ----------
const DESK = {
  back() {
    WOOD.back({ cx: 960, cy: 520 });
    rect(170, 90, 1580, 900, '#4f6a3e', LW, 14);
    const g = ctx.createRadialGradient(960, 520, 100, 960, 520, 900); g.addColorStop(0, 'rgba(255,255,220,.10)'); g.addColorStop(1, 'rgba(0,0,0,.25)');
    rrPath(173, 93, 1574, 894, 12); ctx.fillStyle = g; ctx.fill();
    // notebook (top-left) and pencil (top-right)
    group({ x: 235, y: 150, rot: -.12, shadow: true }, () => { rect(-70, -95, 150, 200, '#8e949b', 4, 6); rect(-48, -62, 104, 26, '#dfe3e6', 3); });
    group({ x: 1670, y: 160, rot: .38, shadow: true }, () => {
      rect(-110, -9, 190, 18, C.yellow, 3); poly([[80, -9], [108, 0], [80, 9]], '#e9cfa0', 3); rect(-140, -9, 30, 18, '#5aa0d8', 3);
    });
  },
  front() {},
};

// ---------- 5. Chapter card: navy rays, "| CHAPTER II", big spaced title, yellow underline ----------
// Reference timing (3.1 s card): chapter line fades in 0.2-0.45, title 0.95-1.25, underline grows
// from the centre 1.3-1.9, everything fades out over the last 0.6 s and the card ends on empty navy.
function chapterCard(t, chapter, title, dur = 3.1) {
  const g = ctx.createRadialGradient(W / 2, H * .52, 50, W / 2, H * .52, W * .62);
  g.addColorStop(0, '#141c30'); g.addColorStop(1, '#080d18');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, H * .52); ctx.rotate(t * .018);
  ctx.fillStyle = 'rgba(40,60,110,.16)';
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; P(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1400, a, a + Math.PI / 30); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  vignette(.5, .35);
  const out = 1 - prog(t, dur - .75, dur - .4);
  const a1 = E.out(prog(t, .2, .45)) * out, a2 = E.out(prog(t, .95, 1.25)) * out, a3 = E.inOut(prog(t, 1.3, 1.9));
  ctx.save(); ctx.globalAlpha = a1;
  const cw = textW(chapter, { size: 56, weight: 600, ls: 6 });
  ctx.fillStyle = C.yellow; ctx.fillRect(W / 2 - cw / 2 - 14, 397, 4, 38);
  text(chapter, W / 2 + 2, 417, { size: 56, weight: 600, ls: 6, color: C.yellow });
  ctx.globalAlpha = a2;
  text(title, W / 2, 575, { size: 196, weight: 700, ls: 24, color: '#f4f4f4', shadow: 20 });
  const tw = textW(title, { size: 196, weight: 700, ls: 24 }) - 24;
  ctx.globalAlpha = out; ctx.fillStyle = C.yellow; ctx.fillRect(W / 2 - tw / 2 * a3, 672, tw * a3, 4);
  ctx.restore();
}

// ---------- 6. Night street: moon, houses with lit windows, block wall, street lamp with light cone ----------
const NIGHT = {
  back(o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#0e1730'); g.addColorStop(1, '#22304f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) { ctx.globalAlpha = .35 + hash(i * 3) * .5; ell(hash(i) * W, hash(i + 99) * 420, 1.6, 1.6, '#e8ecf5', 0); } ctx.globalAlpha = 1;
    const mx = o.moonX ?? 1560, my = 170, mg = ctx.createRadialGradient(mx, my, 40, mx, my, 170);
    mg.addColorStop(0, 'rgba(255,248,215,.35)'); mg.addColorStop(1, 'rgba(255,248,215,0)'); ctx.fillStyle = mg; ctx.fillRect(mx - 200, my - 200, 400, 400);
    ell(mx, my, 52, 52, '#f6f0d4', 4);
    // houses behind the wall
    for (const [x, w, h] of [[-20, 330, 240], [380, 280, 300], [760, 360, 220], [1230, 300, 280], [1600, 340, 240]]) {
      rect(x, 640 - h, w, h + 40, '#1a2338', 4);
      poly([[x - 20, 640 - h], [x + w / 2, 640 - h - 70], [x + w + 20, 640 - h]], '#141b2c', 4);
      for (let k = 0; k < 2; k++) { const wx = x + 50 + k * (w - 150), lit = hash(x + k) > .3; rect(wx, 640 - h + 50, 56, 50, lit ? '#f2d16a' : '#2a3550', 3); }
    }
    // telephone pole + wires
    rect(1180, 150, 22, 560, '#262c3a', 3); rect(1130, 200, 122, 14, '#262c3a', 3);
    ctx.globalAlpha = .6; line(0, 236, 1191, 214, 2, '#0a0f1c'); line(1191, 214, W, 250, 2, '#0a0f1c'); ctx.globalAlpha = 1;
    // block wall
    rect(-10, 600, W + 20, 330, '#5d6678', 4);
    ctx.globalAlpha = .5; for (let y = 655; y < 930; y += 55) line(-10, y, W + 10, y, 2.5, '#3e4557');
    for (let y = 600, r = 0; y < 930; y += 55, r++) for (let x = (r % 2) * 110; x < W; x += 220) line(x, y, x, y + 55, 2.5, '#3e4557'); ctx.globalAlpha = 1;
    rect(-10, 590, W + 20, 22, '#6d7689', 4);
    // street lamp + cone
    const lx = o.lampX ?? 560;
    rect(lx - 12, 160, 24, 800, '#2b3140', 4); rect(lx - 12, 160, 90, 16, '#2b3140', 4);
    poly([[lx + 50, 170], [lx + 106, 170], [lx + 96, 192], [lx + 60, 192]], '#f2d16a', 3);
    const cg = ctx.createLinearGradient(0, 190, 0, 1000); cg.addColorStop(0, 'rgba(255,220,120,.42)'); cg.addColorStop(1, 'rgba(255,220,120,.05)');
    ctx.fillStyle = cg; P(); ctx.moveTo(lx + 60, 190); ctx.lineTo(lx + 96, 190); ctx.lineTo(lx + 420, 1000); ctx.lineTo(lx - 260, 1000); ctx.closePath(); ctx.fill();
  },
  front() {
    rect(-10, 930, W + 20, 160, '#2c3343', 4);
    line(-10, 960, W + 10, 960, 2, '#1d2230');
  },
  // cool night tint for characters drawn in this set (call after bust, before front)
  tint() { ctx.fillStyle = 'rgba(20,30,70,.18)'; ctx.fillRect(0, 0, W, H); },
};
