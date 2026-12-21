// prints the number of shots in web/shots.js (loads the page headless)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const MAC = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', WIN = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const CHROME = process.env.CHROME || [MAC, WIN].find(p => fs.existsSync(p)) || '';
  const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.goto('file://' + path.resolve('web/index.html'));
  console.log(await p.evaluate(() => SHOTS.length)); await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); process.exit(0);
})();
