// Episode 003 thumbnail.
//
//   node thumbnail/make-thumbs-ep3.mjs
//
// The owner's line — "They would have won the Ballon d'Or if Ronaldo and Messi
// never…" — is the right idea and too long to render: a thumbnail has room for
// about four words at a legible size. So the PICTURE carries "if they never
// existed" (two struck-out faces) and the TEXT carries the question. No club
// crests: they are trademarks.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'out');
const PIC = path.join(HERE, '..', 'assets', 'players', 'ep003');
fs.mkdirSync(OUT, { recursive: true });

const img = (n) => 'file://' + path.join(PIC, `${n}.jpg`);
const F = (f) => 'file://' + path.join(HERE, 'fonts', f);

// The six faces behind, chosen to read instantly at thumbnail size and to span
// the range: a keeper, a centre-back, two midfielders, two forwards.
// A single row across the top, not a grid: a second row sat behind the two
// large cards and was simply invisible.
const BEHIND = ['xavi', 'neuer', 'vandijk', 'lewandowski', 'rodri', 'kane'];

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Bold.ttf')}');font-weight:700}
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Black.ttf')}');font-weight:900}
@font-face{font-family:Archivo;src:url('${F('Archivo-800.ttf')}');font-weight:800}
:root{--chalk:#EDF1EC;--paper:#FAFBF9;--ink:#15201C;--muted:#6E7D75;
      --line:#DCE3DD;--a1:#2F6F5E;--a2:#C2673F;--gold:#D9A520}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1280px;height:720px;overflow:hidden}
body{font-family:Archivo,sans-serif;color:var(--ink);position:relative;
 background:repeating-linear-gradient(0deg,rgba(47,111,94,.05) 0 34px,rgba(47,111,94,0) 34px 68px),var(--chalk)}
.wash{position:absolute;width:900px;height:900px;border-radius:50%;filter:blur(70px);
 top:-320px;left:-240px;background:radial-gradient(circle,rgba(47,111,94,.18),transparent 62%)}
.grain{position:absolute;inset:0;opacity:.05;mix-blend-mode:multiply;z-index:9;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")}

/* the six who actually win, small and in colour behind */
.behind{position:absolute;right:0;top:0;left:0;height:150px;z-index:1;
 display:grid;grid-template-columns:repeat(6,1fr);gap:5px;padding:5px;opacity:.72}
.behind div{background-size:cover;background-position:50% 20%;border-radius:4px;
 filter:grayscale(.55) contrast(1.05)}
.behind:after{content:"";position:absolute;inset:0;
 background:linear-gradient(180deg,rgba(237,241,236,.12),var(--chalk) 92%)}

/* the two, large, struck out */
.two{position:absolute;right:46px;top:52%;transform:translateY(-50%);z-index:4;
 display:flex;gap:20px;align-items:center}
.two figure{position:relative;width:272px;height:392px;border-radius:6px;overflow:hidden;
 box-shadow:0 26px 60px -18px rgba(21,32,29,.5);border:3px solid var(--paper)}
.two img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;
 filter:grayscale(1) contrast(1.1) brightness(1.02)}
/* the Messi frame is a dark, moody shot: without a lift his face disappears
   at thumbnail size, which defeats the whole point of striking it out */
.two figure.dark img{filter:grayscale(1) contrast(.96) brightness(2.1);
 object-position:50% 30%;transform:scale(1.55);transform-origin:50% 30%}
.two figure:after{content:"";position:absolute;inset:0;background:rgba(21,32,29,.22)}
.strike{position:absolute;left:-14px;right:-14px;top:50%;height:16px;background:var(--a2);
 z-index:5;transform:translateY(-50%) rotate(-11deg);border-radius:3px;
 box-shadow:0 3px 0 rgba(21,32,29,.18)}

.copy{position:absolute;left:58px;top:54%;transform:translateY(-50%);z-index:6;width:620px}
.eyebrow{font-size:30px;letter-spacing:.15em;text-transform:uppercase;color:var(--a2);
 font-weight:800;margin-bottom:14px}
h1{font-family:Satoshi;font-weight:900;font-size:156px;line-height:.84;letter-spacing:-.05em;
 text-shadow:0 3px 0 rgba(250,251,249,.9)}
h1 em{font-style:normal;color:var(--a1)}
.sub{margin-top:22px;font-size:29px;font-weight:800;color:var(--muted);letter-spacing:.02em}
.mark{position:absolute;left:58px;bottom:26px;display:flex;align-items:center;gap:9px;z-index:8}
.mark i{width:5px;height:20px;background:var(--a1);border-radius:3px;display:block}
.mark span{font-size:19px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;opacity:.62}
</style>
<div class="wash"></div>
<div class="behind">${BEHIND.map((n) => `<div style="background-image:url('${img(n)}')"></div>`).join('')}</div>
<div class="two">
  <figure class="dark"><img src="${img('messi')}"><div class="strike"></div></figure>
  <figure><img src="${img('ronaldo')}"><div class="strike"></div></figure>
</div>
<div class="copy">
  <div class="eyebrow">Without these two</div>
  <h1>WHO<br><em>WINS?</em></h1>
  <div class="sub">19 years of Ballon d'Or votes, recounted</div>
</div>
<div class="mark"><i></i><span>Stat for Stat</span></div>
<div class="grain"></div>`;

const file = path.join(OUT, 'ep3.html');
fs.writeFileSync(file, html);
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--headless'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto('file://' + file);
await page.waitForTimeout(900);
await page.screenshot({ path: path.join(OUT, 'ep3-who-wins.png') });
await browser.close();
console.log('thumbnail/out/ep3-who-wins.png');
