// Born Verse style: props. Each prop draws around its local origin (0,0); place it with
// popIn(t, tin, tout, x, y, () => beaker()) so it gets the reference fade-in and soft drop shadow.
// New props: flat fills, ONE darker shade for the side in shadow, C.ink outline LW (5px), round joins.

function beaker() {                       // ~265 x 415
  P(); ctx.moveTo(-138, -207); ctx.lineTo(138, -207); ctx.lineTo(122, -165); ctx.lineTo(122, 160);
  ctx.quadraticCurveTo(122, 205, 80, 205); ctx.lineTo(-80, 205); ctx.quadraticCurveTo(-122, 205, -122, 160); ctx.lineTo(-122, -165); ctx.closePath();
  const g = ctx.createLinearGradient(-122, 0, 122, 0); g.addColorStop(0, '#dcebf5'); g.addColorStop(.5, '#f2f8fc'); g.addColorStop(1, '#d4e4ef');
  paint(g, LW);
  P(); ctx.moveTo(-110, -10); ctx.lineTo(110, -10); ctx.lineTo(110, 152); ctx.quadraticCurveTo(110, 190, 75, 190); ctx.lineTo(-75, 190); ctx.quadraticCurveTo(-110, 190, -110, 152); ctx.closePath(); paint('#47b2e8', 3.5);
  ell(0, -10, 110, 17, '#79d7f0', 3.5);
  for (const [x, y, r] of [[18, -70, 13], [34, 52, 20], [-44, 96, 15], [-7, 140, 11]]) ell(x, y, r, r, '#cfeefa', 3);
  for (const [y, w] of [[-100, 62], [-46, 40], [12, 62], [66, 40], [120, 62]]) line(-118, y, -118 + w, y, 3.5);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; rrPath(78, -128, 7, 300, 3); ctx.fill();
}
function atom() {                        // ~420 x 370
  for (const a of [0, Math.PI / 3, -Math.PI / 3]) {
    ctx.save(); ctx.rotate(a);
    ell(0, 0, 205, 72, null, 15); ctx.strokeStyle = '#e5b73b'; ctx.lineWidth = 9; P(); ctx.ellipse(0, 0, 205, 72, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const [a, end] of [[0, 1], [Math.PI / 3, -1], [-Math.PI / 3, -1]]) { ctx.save(); ctx.rotate(a); ell(205 * end, 0, 14, 14, '#41b5e8', 4); ctx.restore(); }
  ell(0, 0, 36, 36, '#e5b73b', LW); ell(-9, -10, 10, 10, '#fce59f', 0);
}
function palette() {                     // artist palette (thumb notch lower-left) + brush across it, ~330 x 260
  P(); ctx.moveTo(-60, 108);
  ctx.bezierCurveTo(-120, 96, -168, 40, -160, -30); ctx.bezierCurveTo(-150, -110, -40, -130, 40, -122);
  ctx.bezierCurveTo(130, -112, 172, -60, 168, 10); ctx.bezierCurveTo(164, 90, 90, 128, 10, 124);
  ctx.bezierCurveTo(-20, 122, -30, 96, -10, 80); ctx.bezierCurveTo(10, 60, -30, 40, -55, 62); ctx.bezierCurveTo(-75, 80, -45, 100, -60, 108);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, -120, 0, 125); g.addColorStop(0, '#c99a64'); g.addColorStop(1, '#a87a4c'); paint(g, LW);
  ell(-90, -50, 24, 18, '#d13a35', 4); ell(-25, -77, 24, 17, '#e6b83a', 4); ell(48, -60, 24, 18, '#2a86d6', 4); ell(78, 20, 21, 17, '#5f7a4c', 4); ell(-115, 30, 22, 17, '#4a3020', 4);
  ell(28, 78, 20, 15, '#f4f4f4', 3);
  ctx.save(); ctx.translate(-12, 98); ctx.rotate(-.93);
  rect(60, -7, 250, 14, '#6e4a2c', 4, 3); rect(30, -10, 34, 20, '#c9c9c9', 4, 2);
  for (const x of [38, 46, 54]) line(x, -9, x, 9, 2);
  P(); ctx.moveTo(30, -10); ctx.quadraticCurveTo(-8, -6, -22, 0); ctx.quadraticCurveTo(-8, 6, 30, 10); paint('#2a1e18', 4);
  P(); ctx.moveTo(4, -6); ctx.quadraticCurveTo(-12, -3, -22, 0); ctx.quadraticCurveTo(-12, 3, 4, 6); paint('#2a86d6', 0);
  ctx.restore();
}
function roundGlasses(s = 1) {
  ctx.save(); ctx.scale(s, s);
  for (const x of [-58, 58]) ell(x, 0, 44, 44, '#c0ad8e', 8);
  P(); ctx.moveTo(-16, -6); ctx.quadraticCurveTo(0, -16, 16, -6); paint(null, 8);
  line(-102, -4, -128, -10, 8); line(102, -4, 128, -10, 8);
  ctx.restore();
}
// polaroid: 190x225 card, photo area drawn by fn(w,h) in a clipped window; caption below
function polaroid(fn, caption, o = {}) {
  const w = o.w || 190, h = o.h || 225, pw = w - 26, ph = h - 70;
  rect(-w / 2, -h / 2, w, h, '#f6f3ec', 4, 3);
  ctx.save(); rrPath(-pw / 2, -h / 2 + 13, pw, ph, 1); ctx.fillStyle = o.bg || '#dcd3c3'; ctx.fill(); ctx.clip();
  ctx.translate(0, -h / 2 + 13 + ph / 2); fn(pw, ph); ctx.restore();
  rrPath(-pw / 2, -h / 2 + 13, pw, ph, 1); paint(null, 2.5);
  if (caption) text(caption, 0, h / 2 - 30, { size: o.capSize || 30, weight: 700, ls: 2 });
  if (o.pin) { ell(0, -h / 2 + 4, 9, 9, o.pin, 2.5); }
}
// a curved string that draws itself between two points (p 0..1)
function stringLine(x1, y1, x2, y2, bend, p, col = C.yellow, lw = 5) {
  if (p <= 0) return;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend, N = 40;
  P(); for (let i = 0; i <= N * p; i++) { const u = i / N, x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2, y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  paint(null, lw, col);
}
// naming scroll on its stand (reference 0:54): header, date, red+yellow rule, red seal; `write` reveals a big name
function namingScroll(o = {}) {          // card 375 x 485, origin = top-left of the card
  rect(-25, 482, 425, 32, C.wood, 4); rect(-8, 512, 391, 16, C.woodFront, 3);
  rect(0, 0, 375, 485, C.paper, LW, 2);
  rrPath(20, 20, 335, 450, 1); paint(null, 2, '#d9d2c3');
  text(o.header || 'AUGUST 7 · TOKYO', 187, 52, { font: FONT_BODY, weight: 700, size: 20, ls: 4.2, color: '#5a4434' });
  ctx.fillStyle = C.red; ctx.fillRect(20, 75, 335, 4); ctx.fillStyle = '#dcb943'; ctx.fillRect(20, 82, 335, 3.5);
  ell(187, 80, 11, 11, C.red, 3);
  text(o.sub || 'NAMING SCROLL', 187, 134, { font: FONT_BODY, weight: 600, size: 17, ls: 3.4, color: '#8a8478' });
  rect(50, 393, 38, 38, null, 2.5); ctx.strokeStyle = C.red; ctx.lineWidth = 2.5; ctx.strokeRect(50, 393, 38, 38);
  line(60, 404, 78, 404, 2.5, C.red); line(59, 413, 79, 413, 2.5, C.red); line(69, 404, 69, 424, 2.5, C.red);
  if (o.name) {
    const p = o.write ?? 1, size = o.size || 116;
    const tw = textW(o.name, { size, weight: 700, ls: 8 }) - 8, x0 = 187 - tw / 2;
    ctx.save(); P(); ctx.rect(x0 - 4, 200, (tw + 8) * p, 140); ctx.clip();
    text(o.name, 187, 262, { size, weight: 700, ls: 8, color: C.ink }); ctx.restore();
    o.penX = x0 + (tw) * p;  // where the brush tip should be
    if (o.underline) { ctx.fillStyle = '#e1b33c'; ctx.fillRect(187 - tw / 2 * o.underline, 316, tw * o.underline, 5); }
  }
}
// an arm reaching in from the right holding a brush or a marker; origin = the tool's tip.
// o: {sleeve, toolAng (tool direction from the tip, radians; -0.6 = up-right), armAng (sleeve direction from the hand),
//     tool:'brush'|'marker', hand:'skin'|'glove', toolCol}
function brushArm(o = {}) {
  const sleeve = o.sleeve || C.suit, glove = o.hand === 'glove';
  const ta = o.toolAng ?? -.62, aa = o.armAng ?? -.2, hd = o.tool === 'marker' ? 70 : 95;
  const hx = Math.cos(ta) * hd, hy = Math.sin(ta) * hd;
  // sleeve first (under the hand)
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(aa);
  const th = glove ? 92 : 84;
  rect(glove ? 50 : 34, -th / 2, 1600, th, sleeve, LW_CHAR);
  ctx.fillStyle = shade(sleeve, -.1); ctx.fillRect(glove ? 53 : 37, th / 2 - 24, 1594, 21);
  if (!glove) rect(22, -th / 2 + 4, 20, th - 8, C.white, LW_CHAR - 1);
  ctx.restore();
  // tool
  ctx.save(); ctx.rotate(ta);
  if (o.tool === 'marker') {
    rect(8, -10, 130, 20, o.toolCol || C.red, 3.5, 4); P(); ctx.moveTo(8, -7); ctx.lineTo(-8, 0); ctx.lineTo(8, 7); paint(C.ink, 2);
  } else {
    rect(26, -6, 190, 12, '#5a3c22', 3.5, 5); rect(22, -8, 16, 16, '#c8a050', 3);
    P(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(8, -10, 24, -9); ctx.lineTo(24, 9); ctx.quadraticCurveTo(8, 10, 0, 0); paint('#1e1c1d', 2);
  }
  ctx.restore();
  // hand on top
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(aa);
  if (glove) { rect(-16, -44, 76, 88, '#f2f2ee', LW_CHAR, 18); for (const y of [-34, -14, 6, 26]) rect(-34, y, 30, 18, '#f2f2ee', 3, 8); }
  else { P(); ctx.ellipse(6, 4, 32, 27, .1, 0, Math.PI * 2); paint(C.skin, LW_CHAR); P(); ctx.moveTo(-10, -12); ctx.quadraticCurveTo(-20, 0, -10, 14); paint(null, 2.5); }
  ctx.restore();
}
// clipboard with a report header (reference 0:17), origin = centre
function clipboard(o = {}) {
  rect(-255, -320, 510, 650, '#775c3f', LW, 16);
  rect(-215, -270, 430, 560, '#f3f3f3', 3.5, 4);
  rect(-80, -340, 160, 60, '#a7abae', 4, 10); rect(-50, -322, 100, 22, '#6b7075', 3, 8);
  rect(-190, -232, 380, 56, '#283247', 0); text(o.title || 'REPORT', 0, -203, { size: 34, weight: 700, ls: 2, color: '#f3f3f3' });
  (o.rows || []).forEach((r, i) => {
    const y = -120 + i * 82;
    text(r.label, -190, y, { size: 27, weight: 700, ls: 1, align: 'left' });
    rect(-190, y + 22, 290, 24, '#e2e2e2', 3, 4); rect(-190, y + 22, 290 * (r.v ?? .1), 24, C.red, 3, 4);
    if (r.mark === 'x') redX(162, y + 22, 17, r.markP ?? 1, 6);
    else if (r.mark === 'check') { ctx.strokeStyle = '#2f9a4a'; ctx.lineWidth = 6; P(); ctx.moveTo(135, y + 18); ctx.lineTo(148, y + 32); ctx.lineTo(172, y + 2); ctx.stroke(); }
    line(-190, y + 60, 190, y + 60, 1.5, '#cfcfcf');
  });
  if (o.footer) {
    rect(-190, 140, 135, 135, '#c9d6e0', 3, 4);
    if (o.photo) { ctx.save(); ctx.translate(-122, 207); o.photo(); ctx.restore(); }
    text(o.footer, -30, 140, { size: 30, weight: 700, ls: 1, align: 'left' });
    rect(-30, 172, 215, 103, '#ffffff', 3, 4);
  }
}

// test sheet: "MATH TEST" header, name box, red X rows, big circled 0 (origin = centre, 360 x 470)
function testSheet(o = {}) {
  rect(-180, -235, 360, 470, '#f6f4ef', 4, 3);
  text(o.title || 'MATH TEST', -150, -190, { size: 30, weight: 700, ls: 1.5, align: 'left' });
  rect(-150, -165, 160, 30, null, 2.5); text(o.name || 'YOUR NAME', -142, -150, { size: 18, weight: 700, ls: 1, align: 'left' });
  for (let i = 0; i < 6; i++) { const y = -95 + i * 48; line(-110, y, 60, y, 2.5, '#c9c4b8'); if (i < (o.xs ?? 5)) redX(-138, y - 4, 10, o.xP ?? 1, 4.5); else rect(-148, y - 14, 20, 20, null, 2.5); }
  const p = o.zeroP ?? 1;
  if (p > 0) {
    ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.lineCap = 'round';
    P(); ctx.ellipse(110, -150, 52, 46, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * E.out(clamp01(p * 1.5))); ctx.stroke(); ctx.restore();
    ctx.globalAlpha *= clamp01(p * 2 - .6); text('0', 110, -146, { size: 76, weight: 700, color: C.red }); ctx.globalAlpha = 1;
  }
}
// bill / notice with a rotated red stamp (origin = centre, 420 x 300)
function bill(o = {}) {
  rect(-210, -150, 420, 300, '#f6f4ef', 4, 3);
  text(o.title || 'BALANCE DUE', 0, -110, { font: FONT_BODY, size: 18, weight: 700, ls: 3, color: '#5a4434' });
  ctx.fillStyle = C.red; ctx.fillRect(-180, -88, 360, 3);
  for (let i = 0; i < 4; i++) line(-170, -50 + i * 34, 170 - (i % 2) * 70, -50 + i * 34, 2.5, '#c9c4b8');
  if (o.stamp) { const p = o.stampP ?? 1; if (p > 0) { ctx.save(); ctx.translate(40, 60); ctx.rotate(-.14); const s = 1.5 - .5 * E.out(p); ctx.scale(s, s); ctx.globalAlpha *= clamp01(p * 2);
    rect(-110, -40, 220, 80, null, 6); ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.strokeRect(-110, -40, 220, 80);
    text(o.stamp, 0, 3, { size: 58, weight: 700, ls: 6, color: C.red }); ctx.restore(); } }
}
// flat cartoon fire inside a box of width w, base at y=0 (flickers with t)
function fire(w, t) {
  for (const [col, k] of [['#e2492e', 1], ['#f08a2a', .72], ['#f6c84a', .45]]) {
    P(); ctx.moveTo(-w / 2, 0);
    const n = 7; for (let i = 0; i <= n; i++) { const x = -w / 2 + w * i / n, h = (90 + 60 * hash(i * 5 + k)) * k * (1 + .12 * Math.sin(t * 9 + i * 2)); ctx.lineTo(x - w / n / 2, -h * .45); ctx.lineTo(x, -h); }
    ctx.lineTo(w / 2, 0); ctx.closePath(); paint(col, 3);
  }
}
// generic robot head (stand-in: never draw a franchise mascot)
function robotHead(s = 1) {
  ctx.save(); ctx.scale(s, s);
  line(0, -78, 0, -104, 5); ell(0, -110, 10, 10, C.red, 4);
  rect(-80, -78, 160, 130, '#9fb4c4', LW, 22); rect(-58, -50, 116, 58, '#26324a', 4, 12);
  ell(-26, -21, 12, 12, '#7fe0f0', 0); ell(26, -21, 12, 12, '#7fe0f0', 0);
  rect(-28, 22, 56, 12, '#e8eef2', 3, 4); ell(-92, -14, 12, 22, '#7f95a6', 4); ell(92, -14, 12, 22, '#7f95a6', 4);
  ctx.restore();
}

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

// one big number on a navy card (~660 x 340): numberCard('1,093', 'U.S. PATENTS')
function numberCard(str, sub) {
  rect(-330, -170, 660, 340, C.navy, LW, 14);
  text(str, 0, -20, { size: 170, weight: 700, ls: 4, color: C.yellow });
  text(sub, 0, 110, { size: 40, weight: 600, ls: 4, color: '#f2efe8' });
}

// open notebook with an optional soft glow (~440 x 300), glow 0..1
function notebook(glow = 0) {
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 380);
    g.addColorStop(0, `rgba(140,255,150,${.55 * glow})`); g.addColorStop(1, 'rgba(140,255,150,0)');
    ctx.fillStyle = g; ctx.fillRect(-400, -400, 800, 800);
  }
  rect(-220, -150, 440, 300, '#6b3d2a', LW, 10);
  rect(-205, -138, 200, 276, '#f3efe3', 3, 4); rect(5, -138, 200, 276, '#f3efe3', 3, 4);
  for (let i = 0; i < 8; i++) { line(-185, -105 + i * 30, -25, -105 + i * 30, 2, '#9aa3ad'); line(25, -105 + i * 30, 185, -105 + i * 30, 2, '#9aa3ad'); }
  ell(105, 40, 38, 38, null, 3, 0);
}

