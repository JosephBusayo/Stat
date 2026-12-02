// Deterministic frame capture: pause every CSS/Web animation, seek it per frame,
// screenshot. Same input -> identical frames, every run.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PRESETS = {
  landscape: { width: 1920, height: 1080, bodyClass: '' },
  portrait:  { width: 1080, height: 1920, bodyClass: 'portrait' },
};

async function capture({ template, data, aspect = 'landscape', fps = 30, outDir, holdAfter = 1.0 }) {
  const p = PRESETS[aspect];
  if (!p) throw new Error(`unknown aspect: ${aspect}`);
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: p.width, height: p.height }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(template));
  await page.evaluate(cls => { if (cls) document.body.classList.add(cls); }, p.bodyClass);
  await page.evaluate(d => window.render(d), data);
  await page.evaluate(() => document.fonts.ready);

  // Every animation is paused by CSS (animation-play-state: paused); find the longest.
  const sceneMs = await page.evaluate(() => {
    const ends = document.getAnimations().map(a => {
      const t = a.effect.getComputedTiming();
      return (t.delay || 0) + (t.activeDuration || 0);
    });
    return ends.length ? Math.max(...ends) : 0;
  });
  const totalMs = sceneMs + holdAfter * 1000;
  const frames = Math.max(1, Math.round((totalMs / 1000) * fps));

  for (let i = 0; i < frames; i++) {
    const tMs = (i / fps) * 1000;
    await page.evaluate(ms => {
      document.getAnimations().forEach(a => { a.currentTime = ms; });
    }, tMs);
    await page.screenshot({ path: path.join(outDir, `f${String(i).padStart(5, '0')}.png`) });
  }
  await browser.close();
  return { frames, fps, durationS: frames / fps, width: p.width, height: p.height, outDir };
}

module.exports = { capture, PRESETS };
