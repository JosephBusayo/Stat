// Channel banners for YouTube and X, rendered by the same Chromium that renders
// the videos so the colour and the type match the frames exactly.
//
//   node scripts/make-banners.mjs
//
// YouTube uploads a 2560x1440 canvas but crops it hard: only the centre
// 1546x423 is visible on every device (phone included). Everything that has to
// be READ lives inside that box; the rest of the canvas is background that only
// a television ever shows in full. The guide render draws those boundaries.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const BRAND = path.join(ROOT, 'assets', 'brand');
const OUT = path.join(BRAND, 'banners');
fs.mkdirSync(OUT, { recursive: true });

const INK = '#15201C';
const GREEN = '#2F6F5E';
const CHALK = '#EDF1EC';

const dataUri = (p, mime) =>
  `data:${mime};base64,${fs.readFileSync(p).toString('base64')}`;

const FONT = (w, f) =>
  `@font-face{font-family:Archivo;font-weight:${w};src:url('${dataUri(
    path.join(ROOT, 'video/public/fonts', f), 'font/ttf')}') format('truetype')}`;

const LOGO = dataUri(path.join(BRAND, 'logo-horizontal-reversed.svg'), 'image/svg+xml');
const MARK = dataUri(path.join(BRAND, 'mark.svg'), 'image/svg+xml');

// ---------------------------------------------------------------- background
// A quiet field of the mark's own geometry: paired bars at varying lengths, as
// if the canvas were a chart nobody has labelled. Deterministic, so a re-run
// produces a byte-identical banner.
function field(w, h, cell, opacity) {
  let seed = 20260103;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const bars = [];
  const bh = cell * 0.17;
  for (let y = -cell; y < h + cell; y += cell * 0.78) {
    for (let x = -cell; x < w + cell; x += cell * 1.22) {
      const a = cell * (0.42 + rnd() * 0.46);
      const b = cell * (0.42 + rnd() * 0.46);
      const off = cell * rnd() * 0.3;
      bars.push(
        `<rect x="${(x + off).toFixed(1)}" y="${y.toFixed(1)}" width="${a.toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh / 2).toFixed(1)}" fill="${CHALK}"/>`,
        `<rect x="${(x + off + cell * 0.14).toFixed(1)}" y="${(y + bh * 1.5).toFixed(1)}" width="${b.toFixed(1)}" height="${bh.toFixed(1)}" rx="${(bh / 2).toFixed(1)}" fill="${GREEN}"/>`
      );
    }
  }
  return `<svg class="field" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"
    style="position:absolute;inset:0;opacity:${opacity}">${bars.join('')}</svg>`;
}

const CSS = `
${FONT(400, 'Archivo-400.ttf')}${FONT(500, 'Archivo-500.ttf')}${FONT(600, 'Archivo-600.ttf')}${FONT(700, 'Archivo-700.ttf')}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:${INK}}
.canvas{position:relative;overflow:hidden;background:${INK};
  font-family:Archivo,Inter,sans-serif;color:${CHALK}}
/* the field fades out behind the lockup so the type never fights it */
.veil{position:absolute;inset:0;background:
  radial-gradient(ellipse 62% 76% at 50% 50%, ${INK} 0%, ${INK} 34%, rgba(21,32,28,.86) 56%, rgba(21,32,28,.5) 100%)}
.safe{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  display:flex;flex-direction:column;align-items:center;text-align:center}
.logo{display:block}
.rule{height:1px;background:linear-gradient(90deg,transparent,rgba(237,241,236,.28),transparent)}
.tag{font-weight:500;letter-spacing:.005em;color:rgba(237,241,236,.72);line-height:1.35}
.kick{font-weight:700;text-transform:uppercase;color:${GREEN};
  display:flex;align-items:center;justify-content:center}
.kick span{white-space:nowrap}
.dot{background:${GREEN};border-radius:50%}
`;

// `s` scales every measurement, so one layout serves both banners.
const lockup = (s, logoW) => `
  <div class="safe" style="width:${1546 * s}px">
    <img class="logo" src="${LOGO}" style="width:${logoW}px">
    <div class="rule" style="width:${logoW * 0.86}px;margin:${44 * s}px 0 ${30 * s}px"></div>
    <div class="tag" style="font-size:${30 * s}px;max-width:${logoW * 1.02}px">
      Football players compared on the numbers &mdash; and every number on screen
      traceable to a source.
    </div>
    <div class="kick" style="font-size:${19 * s}px;letter-spacing:${0.17 * s}em;gap:${13 * s}px;margin-top:${34 * s}px">
      <span>Best seasons</span>
      <i class="dot" style="width:${5 * s}px;height:${5 * s}px"></i>
      <span>Career comparisons</span>
      <i class="dot" style="width:${5 * s}px;height:${5 * s}px"></i>
      <span>No estimates</span>
    </div>
  </div>`;

const page = (w, h, cell, body) => `<!doctype html><meta charset="utf-8"><style>${CSS}</style>
  <div class="canvas" style="width:${w}px;height:${h}px">
    ${field(w, h, cell, 0.085)}<div class="veil"></div>${body}
  </div>`;

const GUIDE = `
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
       width:1546px;height:423px;outline:3px dashed rgba(217,165,32,.95)"></div>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
       width:2560px;height:423px;outline:3px dashed rgba(194,103,63,.8)"></div>
  <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
       width:1855px;height:423px;outline:3px dashed rgba(47,111,94,.95)"></div>
  <div style="position:absolute;left:50%;top:calc(50% + 232px);transform:translateX(-50%);
       font:700 20px Archivo;letter-spacing:.14em;color:rgba(237,241,236,.8);text-transform:uppercase">
    gold 1546&times;423 all devices &nbsp;·&nbsp; green 1855&times;423 tablet &nbsp;·&nbsp; terracotta 2560&times;423 desktop
  </div>`;

const JOBS = [
  // YouTube: the lockup is sized to the 1546x423 safe box, not to the canvas.
  { out: 'youtube-banner.png', w: 2560, h: 1440, cell: 150, body: lockup(1, 880) },
  { out: 'youtube-banner-guide.png', w: 2560, h: 1440, cell: 150, body: lockup(1, 880) + GUIDE },
  // X header: 1500x500, and the avatar sits over the lower left, so the whole
  // lockup is lifted above it rather than centred.
  {
    out: 'x-header.png', w: 1500, h: 500, cell: 100,
    body: `<div style="position:absolute;inset:0;display:flex;align-items:center;
             justify-content:center;transform:translateY(-26px)">${lockup(0.62, 640)}</div>`,
  },
  { out: 'x-header-guide.png', w: 1500, h: 500, cell: 100,
    body: `<div style="position:absolute;inset:0;display:flex;align-items:center;
             justify-content:center;transform:translateY(-26px)">${lockup(0.62, 640)}</div>
           <div style="position:absolute;left:30px;bottom:-66px;width:200px;height:200px;
             border-radius:50%;outline:3px dashed rgba(217,165,32,.95)"></div>` },
];

const browser = await chromium.launch();
for (const j of JOBS) {
  const p = await browser.newPage({ viewport: { width: j.w, height: j.h } });
  await p.setContent(page(j.w, j.h, j.cell, j.body), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(250);
  await p.screenshot({ path: path.join(OUT, j.out), clip: { x: 0, y: 0, width: j.w, height: j.h } });
  console.log(`  ${j.out}  ${j.w}x${j.h}`);
  await p.close();
}
await browser.close();
