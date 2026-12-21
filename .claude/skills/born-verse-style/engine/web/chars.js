// Born Verse style: characters. Chest-up busts drawn behind a desk / counter.
// Local units: origin = top centre of the head, head height 338 at s = 1 (the reference's adult bust).
// bust({x, y, s, skin, hair, hairCol, shirt, collar, glasses, brows, eyes, mouth, look, t, blinkSeed, flip})

const SKINS = {
  light: [C.skin, C.skinSh, C.skinDeep],
  tan: [C.skinTan, C.skinTanSh, '#a87650'],
  fair: ['#ecd0b8', '#dcbca2', '#d2b094'],
};

function headPath() {
  P(); ctx.moveTo(0, 0);
  ctx.bezierCurveTo(72, 0, 110, 48, 110, 142);
  ctx.bezierCurveTo(110, 214, 96, 262, 62, 300);
  ctx.bezierCurveTo(36, 326, 16, 338, 0, 338);
  ctx.bezierCurveTo(-16, 338, -36, 326, -62, 300);
  ctx.bezierCurveTo(-96, 262, -110, 214, -110, 142);
  ctx.bezierCurveTo(-110, 48, -72, 0, 0, 0);
  ctx.closePath();
}

function hairPath(style) {
  P();
  if (style === 'peak') {            // adult man: short cap, small V widow's peak
    ctx.moveTo(-113, 168);
    ctx.bezierCurveTo(-124, 40, -66, -10, 0, -10); ctx.bezierCurveTo(66, -10, 124, 40, 113, 168);
    ctx.bezierCurveTo(104, 120, 88, 88, 46, 80); ctx.lineTo(14, 84); ctx.lineTo(0, 108); ctx.lineTo(-14, 84); ctx.lineTo(-46, 80);
    ctx.bezierCurveTo(-88, 88, -104, 120, -113, 168);
  } else if (style === 'spiky') {    // spiky top (rich-kid / sidekick type)
    ctx.moveTo(-113, 160);
    const tips = [[-118, 40], [-95, -40], [-55, -6], [-20, -70], [10, -10], [55, -60], [70, 0], [125, -30], [113, 160]];
    for (const [x, y] of tips) ctx.lineTo(x, y);
    ctx.bezierCurveTo(100, 100, 60, 80, 0, 86); ctx.bezierCurveTo(-60, 80, -100, 100, -113, 160);
  } else if (style === 'bun' || style === 'twin') { // girl: centre parting, hair framing the face
    ctx.moveTo(-118, 230);
    ctx.bezierCurveTo(-130, 40, -70, -12, 0, -12); ctx.bezierCurveTo(70, -12, 130, 40, 118, 230);
    ctx.lineTo(102, 232); ctx.bezierCurveTo(100, 140, 70, 82, 6, 78); ctx.lineTo(0, 92); ctx.lineTo(-6, 78);
    ctx.bezierCurveTo(-70, 82, -100, 140, -102, 232); ctx.closePath();
  } else if (style === 'bob') {     // short rounded bob with a full fringe
    ctx.moveTo(-124, 250);
    ctx.bezierCurveTo(-150, 20, -80, -20, 0, -20); ctx.bezierCurveTo(80, -20, 150, 20, 124, 250);
    ctx.lineTo(104, 250); ctx.bezierCurveTo(104, 160, 96, 112, 70, 100); ctx.bezierCurveTo(30, 118, -40, 112, -70, 100);
    ctx.bezierCurveTo(-96, 112, -104, 160, -104, 250); ctx.closePath();
  } else if (style === 'buzz') {     // big kid: very short cap
    ctx.moveTo(-110, 130);
    ctx.bezierCurveTo(-116, 30, -64, -6, 0, -6); ctx.bezierCurveTo(64, -6, 116, 30, 110, 130);
    ctx.bezierCurveTo(96, 80, 60, 64, 0, 66); ctx.bezierCurveTo(-60, 64, -96, 80, -110, 130);
  } else {                           // 'classic': rounded cap, nearly straight fringe
    ctx.moveTo(-114, 160);
    ctx.bezierCurveTo(-126, 34, -68, -12, 0, -12); ctx.bezierCurveTo(68, -12, 126, 34, 114, 160);
    ctx.bezierCurveTo(108, 120, 92, 98, 60, 96); ctx.bezierCurveTo(30, 94, -30, 94, -60, 96);
    ctx.bezierCurveTo(-92, 98, -108, 120, -114, 160);
  }
  ctx.closePath();
}

function eye(x, y, o, closed, lookX) {
  const lw = LW_CHAR - .5;
  if (closed) { P(); ctx.moveTo(x - 22, y); ctx.quadraticCurveTo(x, y + 9, x + 22, y); paint(null, lw); return; }
  if (o.glasses || o.eyes === 'round') {   // round eyes (kids / behind glasses)
    const r = o.eyes === 'wide' ? 27 : 24, ir = o.eyes === 'wide' ? 8 : 10.5;
    ell(x, y, r, r * .92, '#f2f3f7', lw - 1);
    ell(x + lookX * 9, y + 1, ir, ir, '#2f3438', 0);
    ell(x + lookX * 9 + 3, y - 3, 3, 3, '#ffffff', 0);
    return;
  }
  // almond adult eye
  const w = 25, up = o.eyes === 'wide' ? 20 : 14, dn = o.eyes === 'wide' ? 14 : 9;
  P(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - up, x + w, y); ctx.quadraticCurveTo(x, y + dn, x - w, y); ctx.closePath();
  ctx.save(); ctx.fillStyle = '#f0f3f7'; ctx.fill(); ctx.clip();
  ell(x + 3 + lookX * 7, y - 1, 8.5, 8.5, '#2f3438', 0); ell(x + 6 + lookX * 7, y - 4, 2.4, 2.4, '#ffffff', 0);
  ctx.restore();
  P(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - up, x + w, y); paint(null, lw + .5);
  P(); ctx.moveTo(x - w + 4, y + 1); ctx.quadraticCurveTo(x, y + dn, x + w - 4, y + 1); paint(null, lw - 1.5);
}

function brow(x, y, kind, side) {
  const s = side;  // -1 left, +1 right (inner end is towards 0)
  let inner = 0, outer = 0;
  if (kind === 'worried') { inner = -9; outer = 5; }
  else if (kind === 'angry') { inner = 9; outer = -4; }
  else if (kind === 'raised') { inner = -6; outer = -6; }
  P(); ctx.moveTo(x + s * 26, y + outer); ctx.quadraticCurveTo(x, y - 3 + (inner + outer) / 2, x - s * 24, y + inner);
  paint(null, LW_CHAR + .5);
}

function mouth(kind, open) {
  const y = 270;
  if (open && kind !== 'o') { ell(0, y + 4, 16, 10 * open, '#5a2a2a', LW_CHAR - 1); return; }
  P();
  if (kind === 'smile') { ctx.moveTo(-34, y - 4); ctx.quadraticCurveTo(0, y + 22, 34, y - 4); paint(null, LW_CHAR); }
  else if (kind === 'grin') { ctx.moveTo(-38, y - 6); ctx.quadraticCurveTo(0, y + 34, 38, y - 6); ctx.closePath(); paint('#ffffff', LW_CHAR); }
  else if (kind === 'frown') { ctx.moveTo(-24, y + 12); ctx.quadraticCurveTo(0, y - 10, 24, y + 12); paint(null, LW_CHAR); }
  else if (kind === 'o') { ell(0, y + 4, 10, 13, '#3a1e1e', LW_CHAR - 1); }
  else if (kind === 'sad') { ctx.moveTo(-18, y + 8); ctx.quadraticCurveTo(0, y - 2, 18, y + 8); paint(null, LW_CHAR - .5); }
  else { ctx.moveTo(-20, y + 4); ctx.lineTo(20, y + 4); paint(null, LW_CHAR); }
}

// shirt / torso. kinds: 'tee' (V-neck tee over white undershirt), 'suit' (jacket + white collar), 'sweater'
function torso(o) {
  ctx.save(); ctx.scale(o.bw || 1, 1);   // bw < 1 = narrower kid body
  const col = o.shirt || C.shirtYellow, sh = o.shirtSh || shade(col, -.1);
  P(); ctx.moveTo(-305, 760); ctx.lineTo(-300, 470); ctx.bezierCurveTo(-298, 410, -230, 384, -120, 378);
  ctx.lineTo(120, 378); ctx.bezierCurveTo(230, 384, 298, 410, 300, 470); ctx.lineTo(305, 760); ctx.closePath();
  ctx.fillStyle = col; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = sh;
  P(); ctx.moveTo(226, 380); ctx.bezierCurveTo(240, 470, 236, 600, 230, 760); ctx.lineTo(320, 760); ctx.lineTo(320, 380); ctx.fill();
  ctx.restore();
  P(); ctx.moveTo(-305, 760); ctx.lineTo(-300, 470); ctx.bezierCurveTo(-298, 410, -230, 384, -120, 378);
  ctx.lineTo(120, 378); ctx.bezierCurveTo(230, 384, 298, 410, 300, 470); ctx.lineTo(305, 760); paint(null, LW_CHAR);
  if (o.collar === 'suit') {
    poly([[-58, 380], [58, 380], [0, 575]], C.white, LW_CHAR - 1);
    poly([[-98, 400], [-66, 376], [-8, 446], [-30, 470]], C.white, LW_CHAR - 1);
    poly([[98, 400], [66, 376], [8, 446], [30, 470]], C.white, LW_CHAR - 1);
    line(0, 575, 0, 760, LW_CHAR - 1);
  } else if (o.collar === 'round') {
    P(); ctx.moveTo(-52, 380); ctx.quadraticCurveTo(0, 430, 52, 380); paint(null, LW_CHAR - 1);
  } else {                                   // 'tee' default: white undershirt V
    poly([[-52, 380], [52, 380], [0, 440]], '#ebeff0', LW_CHAR - 1);
  }
  ctx.restore();
}

function blinkAt(t, seed = 1) {
  if (t == null) return false;
  // a 0.1 s blink roughly every 3.2-4.6 s, deterministic per character
  const period = 3.2 + hash(seed) * 1.4, ph = (t + hash(seed * 7) * period) % period;
  return ph < .1;
}

function bust(o) {
  const [skin, skinSh, skinDeep] = SKINS[o.skin || 'light'];
  const closed = o.eyes === 'closed' || blinkAt(o.t, o.blinkSeed || 1) || (o.blinkAt || []).some(b => o.t >= b && o.t < b + .1);
  const lookX = o.look || 0;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale((o.s || 1) * (o.flip ? -1 : 1), o.s || 1);
  torso(o);
  // neck with the V shadow under the jaw
  poly([[-52, 290], [-56, 412], [56, 412], [52, 290]], skin, LW_CHAR);
  ctx.save(); P(); ctx.rect(-54, 290, 108, 120); ctx.clip();
  poly([[-56, 300], [0, 352], [56, 300], [56, 334], [0, 384], [-56, 334]], skinDeep, 0); ctx.restore();
  if (o.collar !== 'suit' && o.collar !== 'round') poly([[-52, 380], [52, 380], [0, 440]], '#ebeff0', LW_CHAR - 1);
  // hair behind (long styles)
  if (o.hair === 'bun') { ell(0, -18, 52, 40, o.hairCol || C.hair, LW_CHAR); }
  if (o.hair === 'twin') { ell(-150, 250, 40, 60, o.hairCol || C.hair, LW_CHAR); ell(150, 250, 40, 60, o.hairCol || C.hair, LW_CHAR); }
  // ears
  for (const sx of [-1, 1]) { ell(sx * 112, 188, 21, 38, skin, LW_CHAR); P(); ctx.moveTo(sx * 108, 172); ctx.quadraticCurveTo(sx * 119, 188, sx * 108, 206); paint(null, 2); }
  // head + right-side shadow band
  headPath(); ctx.fillStyle = skin; ctx.fill();
  ctx.save(); ctx.clip();
  P(); ctx.moveTo(62, 40); ctx.bezierCurveTo(92, 150, 78, 250, 18, 345); ctx.lineTo(140, 345); ctx.lineTo(140, 40); ctx.closePath(); ctx.fillStyle = skinSh; ctx.fill();
  ctx.restore();
  headPath(); paint(null, LW_CHAR);
  if (o.lines) { P(); ctx.moveTo(-64, 236); ctx.quadraticCurveTo(-58, 262, -40, 284); paint(null, 1.8, shade(skinSh, -.12)); }
  if (o.blush) { ctx.globalAlpha = .35; ell(-62, 238, 20, 10, '#e88a8a', 0); ell(62, 238, 20, 10, '#e88a8a', 0); ctx.globalAlpha = 1; }
  // hair
  if (o.hair !== 'bald') { hairPath(o.hair || 'classic'); paint(o.hairCol || C.hair, LW_CHAR); }
  // face
  const ey = 178;
  brow(-52, 146 - (o.glasses ? 18 : 0), o.brows || 'flat', -1); brow(52, 146 - (o.glasses ? 18 : 0), o.brows || 'flat', 1);
  const ex = o.glasses ? 50 : 54; eye(-ex, ey, o, closed, lookX); eye(ex, ey, o, closed, lookX);
  if (o.glasses) {
    ctx.lineWidth = LW_CHAR + 1; ctx.strokeStyle = C.ink;
    for (const sx of [-1, 1]) { P(); ctx.arc(sx * 50, ey + 1, 42, 0, Math.PI * 2); ctx.stroke(); }
    P(); ctx.moveTo(-9, ey - 4); ctx.quadraticCurveTo(0, ey - 9, 9, ey - 4); ctx.stroke();
    line(-92, ey - 4, -110, ey - 8, LW_CHAR); line(92, ey - 4, 110, ey - 8, LW_CHAR);
  }
  if (o.tear) { P(); ctx.moveTo(-54, ey + 22); ctx.quadraticCurveTo(-62, ey + 50, -54, ey + 60); ctx.quadraticCurveTo(-46, ey + 50, -54, ey + 22); paint('#7cc7ef', 2); }
  // nose
  P(); ctx.moveTo(6, 196); ctx.lineTo(-3, 236); ctx.quadraticCurveTo(2, 243, 10, 240); paint(null, LW_CHAR - 1);
  const talk = o.talk && o.t != null ? Math.max(0, Math.sin(o.t * 22)) * (Math.sin(o.t * 5.3) > -.3 ? 1 : 0) : 0;
  mouth(o.mouth || 'flat', talk);
  if (o.bruise) { ctx.globalAlpha = .55; ell(-70, 200, 26, 22, '#7a5a8a', 0); ctx.globalAlpha = 1; }
  ctx.restore();
}
