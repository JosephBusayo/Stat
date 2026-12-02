const { chromium } = require('playwright');
const fs = require('fs'); 
(async () => {
  fs.mkdirSync('frames',{recursive:true});
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1920,height:1080}, deviceScaleFactor:1 });
  await p.goto('file://' + process.cwd() + '/_land.html');
  const targets = await p.$$eval('.fill', els => els.map(e => parseFloat(e.style.getPropertyValue('--p'))));
  const N = 60, t0 = Date.now();
  for (let i=0;i<N;i++){
    const t = i/(N-1), e = 1-Math.pow(1-t,3);
    await p.evaluate(([tg,e])=>{document.querySelectorAll('.fill').forEach((el,j)=>el.style.setProperty('--p', (tg[j]*e).toFixed(2)));},[targets,e]);
    await p.screenshot({ path:`frames/f${String(i).padStart(4,'0')}.png` });
  }
  console.log('frames in', ((Date.now()-t0)/1000).toFixed(1),'s');
  await b.close();
})();
