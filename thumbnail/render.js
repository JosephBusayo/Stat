const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const img = 'file://' + path.resolve(process.argv[2] || 'assets/players/de-bruyne.jpg');
  const html = fs.readFileSync('thumbnail/thumb.html','utf8').replace('PLAYER', img);
  fs.writeFileSync('thumbnail/_t.html', html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1280,height:720}, deviceScaleFactor:1 });
  await p.goto('file://' + path.resolve('thumbnail/_t.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: process.argv[3] || 'thumbnail/thumbnail.png' });
  await b.close();
  console.log('wrote', process.argv[3] || 'thumbnail/thumbnail.png');
})();
