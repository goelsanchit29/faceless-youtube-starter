// Born Verse style: core. Canvas 1920x1080 @30fps, drawing helpers, timing, camera, overlays.
// Every value here was measured from the reference film (see STYLE.md).
const W = 1920, H = 1080, FPS = 30;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
let ctx = cv.getContext('2d');  // swapped by group() while drawing into a layer

// ---------- palette (sampled from the reference frames) ----------
const C = {
  ink: '#1e1c1d',            // every outline
  paper: '#f3f0e9', chip: '#f3f3f3', white: '#f9f8f3',
  red: '#cc2c34', redX: '#d63a36', yellow: '#e8b542', gold: '#d4a539',
  navy: '#151a2b', navyBg: '#0d1424',
  wall: '#ddceaf', wallLow: '#ccbc9a', beam: '#6a4e38', beamDark: '#5d432c',
  door: '#8b694b', wood: '#795940', woodFront: '#5d432c', drawer: '#785b3b',
  tatami: '#87966a', tatamiDark: '#2f3930', curtain: '#6c7c5d', curtainDark: '#5d6c50',
  sky: '#afccdc', skyPic: '#b8d3e2', hill: '#6e7f5b', lamp: '#f2d16a', pole: '#5a626d',
  shelf: '#8b684a', shelfIn: '#6d4f37',
  books: ['#d13a35', '#e6b83a', '#3a87d6', '#6d7c5c', '#e07a2e', '#5a6b80', '#e6b83a', '#d13a35', '#6d7c5c'],
  skin: '#e0bea3', skinSh: '#d1af94', skinDeep: '#cdaa8a',
  skinTan: '#c99a72', skinTanSh: '#b5865f',
  hair: '#181b20', hairGrey: '#9a9a9a', hairBrown: '#3b2a20',
  shirtYellow: '#e7b93c', shirtYellowSh: '#d1a42e',
  suit: '#676e74', suitSh: '#5a6167',
  blue: '#4fb3e8', blueDeep: '#2f8fd0',
};
const LW = 5;                 // prop / set outline width at 1080p
const LW_CHAR = 4;            // character outline width

// ---------- math / timing ----------
const clamp01 = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp01((t - a) / (b - a));
const E = {
  lin: t => t,
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  inOut: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  back: t => { const c = 1.70158, c3 = c + 1; return 1 + c3 * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};
// deterministic hash noise
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Appear / disappear exactly like the reference: 0.22 s fade with a 4% grow, eased out.
const POP = 0.22;
function life(t, tin, tout) {
  if (t < tin) return null;
  const a = E.out(prog(t, tin, tin + POP));
  let o = a, s = .96 + .04 * a;
  if (tout != null && t > tout) { const b = prog(t, tout, tout + POP * .8); if (b >= 1) return null; o *= 1 - b; }
  return { o, s };
}

// ---------- path + paint helpers ----------
function P() { ctx.beginPath(); }
function paint(fill, lw = LW, stroke = C.ink) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function rrPath(x, y, w, h, r) { P(); ctx.roundRect(x, y, w, h, r); }
function rect(x, y, w, h, fill, lw = LW, r = 0) { rrPath(x, y, w, h, r); paint(fill, lw); }
function ell(x, y, rx, ry, fill, lw = LW, rot = 0) { P(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); paint(fill, lw); }
function poly(pts, fill, lw = LW, close = true) { P(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); paint(fill, lw); }
function line(x1, y1, x2, y2, lw = LW, col = C.ink) { P(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); paint(null, lw, col); }
function shade(hex, k) { // k<0 darker, k>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

// ---------- layers (offscreen groups: alpha, scale, rotation, soft drop shadow) ----------
const _pool = [];
function _layer(i) { if (!_pool[i]) { const c = document.createElement('canvas'); c.width = W; c.height = H; _pool[i] = c; } return _pool[i]; }
let _depth = 0;
// group({x,y, o, s, rot, shadow:true|{blur,dx,dy,a}}, () => draw at local origin 0,0)
function group(o, fn) {
  if (!o || o.o === 0) return;
  const lay = _layer(_depth), lc = lay.getContext('2d');
  lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, W, H);
  lc.setTransform(ctx.getTransform());               // inherit the camera / parent transform
  const saved = ctx;
  _depth++; ctx = lc;
  lc.save(); lc.translate(o.x || 0, o.y || 0); if (o.rot) lc.rotate(o.rot); if (o.s != null && o.s !== 1) lc.scale(o.s, o.s);
  fn(); lc.restore();
  _depth--; ctx = saved;
  ctx.save(); ctx.globalAlpha *= (o.o == null ? 1 : o.o);
  if (o.shadow) {
    const sh = o.shadow === true ? {} : o.shadow;
    ctx.shadowColor = `rgba(0,0,0,${sh.a ?? .38})`; ctx.shadowBlur = sh.blur ?? 16;
    ctx.shadowOffsetX = sh.dx ?? 6; ctx.shadowOffsetY = sh.dy ?? 10;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(lay, 0, 0); ctx.restore();
}
// convenience: pop a group in/out at (x,y)
function popIn(t, tin, tout, x, y, fn, extra = {}) {
  const l = life(t, tin, tout); if (!l) return;
  group({ x, y, o: l.o, s: l.s * (extra.s || 1), rot: extra.rot || 0, shadow: extra.shadow ?? true }, fn);
}

// ---------- text ----------
const FONT_HEAD = 'Barlow Condensed', FONT_BODY = 'Inter';
function text(str, x, y, o = {}) {
  ctx.save();
  ctx.font = `${o.weight || 700} ${o.size || 40}px "${o.font || FONT_HEAD}"`;
  ctx.letterSpacing = (o.ls ?? 0) + 'px';
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
  if (o.shadow) { ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = o.shadow; ctx.shadowOffsetY = o.shadow / 3; }
  ctx.fillStyle = o.color || C.ink;
  // letterSpacing adds trailing space after the last glyph; shift to keep centred text centred
  const dx = (o.align || 'center') === 'center' ? (o.ls || 0) / 2 : 0;
  ctx.fillText(str, x + dx, y);
  ctx.restore();
}
function textW(str, o = {}) {
  ctx.save(); ctx.font = `${o.weight || 700} ${o.size || 40}px "${o.font || FONT_HEAD}"`; ctx.letterSpacing = (o.ls ?? 0) + 'px';
  const w = ctx.measureText(str).width; ctx.restore(); return w;
}

// ---------- UI overlays (fixed, never move with the camera) ----------
let WATERMARK = 'STORY OF YOU';
function watermark() {
  ctx.save(); ctx.globalAlpha = .82;
  ctx.fillStyle = C.yellow; ctx.fillRect(44, 1024, 4, 22);
  text(WATERMARK, 59, 1036, { font: FONT_BODY, weight: 600, size: 18, ls: 2.6, align: 'left', color: '#e6dccb' });
  ctx.restore();
}
// top-left location / time tag: navy rounded box, yellow bar, condensed caps
function locTag(str, t, tin = 0) {
  const l = life(t, tin); if (!l) return;
  const w = textW(str, { size: 30, weight: 600, ls: 2 }) + 64;
  group({ o: l.o, shadow: { blur: 10, dx: 0, dy: 4, a: .45 } }, () => {
    rrPath(44, 38, w, 59, 6); ctx.fillStyle = C.navy; ctx.fill();
    ctx.fillStyle = C.yellow; ctx.fillRect(67, 57, 5, 22);
    text(str, 84, 68.5, { size: 30, weight: 600, ls: 2, align: 'left', color: '#f2efe8' });
  });
}
// white label chip under a prop: "A SCIENTIST"
function chip(str, x, y, o = {}) {
  const size = o.size || 52, ls = o.ls ?? 2;
  const w = textW(str, { size, ls }) + (o.padX || 76), h = o.h || size * 1.68;
  rrPath(x - w / 2, y - h / 2, w, h, o.r || 10); ctx.fillStyle = o.fill || C.chip; ctx.fill();
  ctx.lineWidth = o.lw || 4; ctx.strokeStyle = C.ink; ctx.stroke();
  if (o.bar) { ctx.fillStyle = o.bar; ctx.fillRect(x - w / 2 + 16, y - h * .27, 4, h * .54); }
  text(str, x + (o.bar ? 8 : 0), y + 1, { size, ls, color: o.color || C.ink });
}
// name chip under a character (small, with coloured bar): "| JAIKO"
function nameChip(str, x, y, bar = C.red) { chip(str, x, y, { size: 24, ls: 2, padX: 48, h: 38, r: 5, lw: 3, bar }); }
// speech / thought bubble with a little tail
function bubble(str, x, y, o = {}) {
  const size = o.size || 26, lines = str.split('\n');
  const w = Math.max(...lines.map(s => textW(s, { size, ls: 1 }))) + 44, lh = size * 1.25, h = lines.length * lh + 24;
  const tail = o.tail || 'left';
  P(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 8);
  ctx.fillStyle = C.chip; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.ink; ctx.stroke();
  P();
  if (tail === 'left') { ctx.moveTo(x - w / 2 + 1, y - 9); ctx.lineTo(x - w / 2 - 14, y); ctx.lineTo(x - w / 2 + 1, y + 9); }
  else if (tail === 'right') { ctx.moveTo(x + w / 2 - 1, y - 9); ctx.lineTo(x + w / 2 + 14, y); ctx.lineTo(x + w / 2 - 1, y + 9); }
  else { ctx.moveTo(x - 12, y + h / 2 - 1); ctx.lineTo(x - 4, y + h / 2 + 16); ctx.lineTo(x + 10, y + h / 2 - 1); }
  ctx.fillStyle = C.chip; ctx.fill(); ctx.stroke();
  lines.forEach((s, i) => text(s, x, y - (lines.length - 1) * lh / 2 + i * lh + 1, { size, ls: 1 }));
}
// hand-drawn red X that draws itself (p 0..1)
function redX(x, y, r, p, lw = 9) {
  const a = E.out(clamp01(p * 2)), b = E.out(clamp01(p * 2 - 1));
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.redX; ctx.lineWidth = lw;
  P(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke();
  if (b > 0) { P(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); }
  ctx.restore();
}
// red comic starburst "!!"
function starburst(x, y, r, str = '!!') {
  const pts = []; for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * .62 : r * (1 + .08 * Math.sin(i * 7)); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  poly(pts, C.red, LW);
  const pin = pts.map(([px, py]) => [x + (px - x) * .62, y + (py - y) * .62]); poly(pin, '#d83a36', 0);
  text(str, x, y + 4, { size: r * .78, weight: 700, color: '#ffffff', ls: 4 });
}

// ---------- camera ----------
// cam: {push: total zoom over the shot (0.02 = 2%), cx, cy (0..1 focus), ease}
function camApply(cam, p) {
  if (!cam) return;
  const z = 1 + (cam.push || 0) * (cam.ease === 'lin' ? p : E.inOut(p)) + (cam.zoom || 0);
  const cx = (cam.cx ?? .5) * W, cy = (cam.cy ?? .5) * H;
  ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  if (cam.pan) ctx.translate(-cam.pan[0] * p, -cam.pan[1] * p);
}

// ---------- frame loop ----------
// SHOTS: [{start, end, cam, tag:{text, at}, draw(t, T)}]   t = seconds inside the shot, T = global time
function renderFrame(f) {
  const T = f / FPS;
  let s = SHOTS.find(s => T >= s.start && T < s.end) || SHOTS[SHOTS.length - 1];
  const t = T - s.start, p = clamp01(t / (s.end - s.start));
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  ctx.save(); camApply(s.cam, p); s.draw(t, T, s); ctx.restore();
  if (s.over) s.over(t, T, s);                       // fixed overlays drawn by the shot
  if (s.tag) locTag(s.tag.text || s.tag, t, s.tag.at || 0);
  if (!s.noMark) watermark();
}
function grab(q) { return cv.toDataURL('image/jpeg', q); }
window.renderFrame = renderFrame; window.grab = grab;

// ---------- narration cues ----------
// WORDS = [{w, s, e}] from words.js (make.sh writes it from audio/narration.*).
// cue('a great artist') -> start time (s) of that phrase; cue('edison', 2) -> its 3rd occurrence; cueEnd() -> end time.
const _norm = s => s.toLowerCase().replace(/[-’]/g, m => m === '-' ? '' : "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
function _find(phrase, n = 0) {
  const ws = (window.WORDS || []).map(w => _norm(w.w)[0] || ''), q = _norm(phrase); let hit = -1;
  for (let i = 0; i <= ws.length - q.length; i++) if (q.every((x, k) => ws[i + k] === x)) { if (n-- === 0) { hit = i; break; } }
  if (hit < 0) throw new Error('cue not found in narration: "' + phrase + '"');
  return [hit, hit + q.length - 1];
}
function cue(phrase, n = 0) { return WORDS[_find(phrase, n)[0]].s; }
function cueEnd(phrase, n = 0) { return WORDS[_find(phrase, n)[1]].e; }
