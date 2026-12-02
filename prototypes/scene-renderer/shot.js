const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const html = fs.readFileSync('card.html','utf8');
  for (const [name,w,h,cls] of [['land',1920,1080,''],['port',1080,1920,'portrait']]) {
    fs.writeFileSync(`_${name}.html`, html.replace('BODYCLASS', cls));
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
    await p.goto('file://' + process.cwd() + `/_${name}.html`);
    await p.waitForTimeout(400);
    await p.screenshot({ path:`${name}.png` });
    await p.close();
  }
  await b.close();
})();
