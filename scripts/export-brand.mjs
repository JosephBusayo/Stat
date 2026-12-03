// Rasterise the brand SVGs with the same Chromium that renders the videos, so
// the PNGs match the frames. ImageMagick's own SVG renderer is not accurate
// enough for rounded geometry at avatar sizes.
//
//   node scripts/export-brand.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

// Playwright is installed globally in this container, which ESM resolution
// from a project directory does not find. createRequire does.
const { chromium } = createRequire(import.meta.url)('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(HERE, '..', 'assets', 'brand');
const PNG = path.join(DIR, 'png');
fs.mkdirSync(PNG, { recursive: true });

// [source, output, target width in px]
const JOBS = [
  ['avatar.svg', 'avatar-800.png', 800],
  ['avatar-dark.svg', 'avatar-dark-800.png', 800],
  ['avatar-green.svg', 'avatar-green-800.png', 800],
  ['mark.svg', 'mark-1024.png', 1024],
  ['mark-mono-chalk.svg', 'mark-chalk-1024.png', 1024],
  ['wordmark.svg', 'wordmark-2000.png', 2000],
  ['wordmark-reversed.svg', 'wordmark-reversed-2000.png', 2000],
  ['logo-horizontal.svg', 'logo-horizontal-2000.png', 2000],
  ['logo-horizontal-reversed.svg', 'logo-horizontal-reversed-2000.png', 2000],
  ['logo-stacked.svg', 'logo-stacked-1400.png', 1400],
  ['logo-stacked-reversed.svg', 'logo-stacked-reversed-1400.png', 1400],
  // favicon sizes, straight from the mark so nothing is resampled twice
  ['avatar.svg', 'favicon-512.png', 512],
  ['avatar.svg', 'favicon-180.png', 180],
  ['avatar.svg', 'favicon-32.png', 32],
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [src, out, w] of JOBS) {
    const svg = fs.readFileSync(path.join(DIR, src), 'utf8');
    const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    const h = Math.round((w / Number(vb[1])) * Number(vb[2]));
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(
      `<style>html,body{margin:0;padding:0;background:transparent}
       svg{display:block;width:${w}px;height:${h}px}</style>${svg}`,
      { waitUntil: 'load' }
    );
    await page.screenshot({
      path: path.join(PNG, out),
      omitBackground: true,
      clip: { x: 0, y: 0, width: w, height: h },
    });
    console.log(`  ${out}  ${w}x${h}`);
  }
  await browser.close();
})();
