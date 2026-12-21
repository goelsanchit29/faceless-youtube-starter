// Run from a project folder:  node <engine>/tools/render.js stills 1.5,3.2 | segments 0,4,8 | video out.mp4
// Playwright comes from the claude-animation-skills kit (make.sh sets NODE_PATH). CHROME= overrides the browser.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
(async () => {
  const mode = process.argv[2];
  const MAC = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const WIN = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const CHROME = process.env.CHROME || [MAC, WIN].find(p => fs.existsSync(p)) || '';
  const browser = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.goto('file://' + path.resolve('web/index.html'));
  await page.evaluate(async () => {
    for (const f of ['600 40px "Barlow Condensed"', '700 40px "Barlow Condensed"', '500 20px Inter', '600 20px Inter', '700 20px Inter']) await document.fonts.load(f);
  });
  const total = await page.evaluate(() => window.TOTAL_FRAMES);
  const enc = out => spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const frame = f => page.evaluate(f => { renderFrame(f); return grab(.95); }, f);
  if (mode === 'stills') {
    fs.mkdirSync('stills', { recursive: true });
    for (const t of process.argv[3].split(',').map(Number)) {
      const d = await page.evaluate(f => { renderFrame(f); return grab(.93); }, Math.round(t * 30));
      fs.writeFileSync(`stills/s_${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
    }
  } else if (mode === 'segments') {
    const ids = process.argv[3].split(',').map(Number);
    const spans = await page.evaluate(() => SHOTS.map(s => [s.start, s.end]));
    fs.mkdirSync('seg', { recursive: true });
    for (const id of ids) {
      const f0 = Math.round(spans[id][0] * 30), f1 = id === spans.length - 1 ? total : Math.round(spans[id][1] * 30);
      const tmp = `seg/shot_${String(id).padStart(3, '0')}.part.mp4`, fin = tmp.replace('.part', '');
      const ff = enc(tmp);
      for (let f = f0; f < f1; f++) { const d = await frame(f); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
      ff.stdin.end(); const code = await new Promise(r => ff.on('close', r));
      if (code === 0) fs.renameSync(tmp, fin); else console.log('ffmpeg failed', id);
      console.log('done shot', id, f1 - f0, 'frames');
    }
  } else {
    const ff = enc(process.argv[3] || 'out_silent.mp4'), t0 = Date.now();
    for (let f = 0; f < total; f++) {
      const d = await frame(f); if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 150 === 0) console.log(`frame ${f}/${total} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await Promise.race([browser.close(), new Promise(r => setTimeout(r, 5000))]);
  process.exit(0);   // Chrome sometimes keeps the process alive after close
})();
