// Episode 002 thumbnail variants.
//
//   node thumbnail/make-thumbs-ep2.mjs            # all three + contact sheet
//   node thumbnail/make-thumbs-ep2.mjs mystery    # just one
//
// Three angles, per references/packaging.md: straight, mystery, surprise.
// Every claim is traceable to a scene in the episode and recorded in
// THUMBNAILS-EP2.md. No club crests, and the only photographic element is the
// generic silhouette art - there are no striker photographs in this repository
// and inventing one would misattribute a real person's likeness.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'out');
fs.mkdirSync(OUT, { recursive: true });
const F = (f) => `fonts/${f}`;

const CSS = `
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Bold.ttf')}');font-weight:700}
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Black.ttf')}');font-weight:900}
@font-face{font-family:Archivo;src:url('${F('Archivo-700.ttf')}');font-weight:700}
@font-face{font-family:Archivo;src:url('${F('Archivo-800.ttf')}');font-weight:800}
:root{--chalk:#EDF1EC;--paper:#FAFBF9;--ink:#15201C;--muted:#6E7D75;
      --line:#DCE3DD;--a1:#2F6F5E;--a2:#C2673F;--gold:#D9A520}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1280px;height:720px;overflow:hidden}
body{font-family:Archivo,Inter,sans-serif;color:var(--ink);position:relative;
  font-feature-settings:"tnum" 1;
  background:repeating-linear-gradient(0deg,rgba(47,111,94,.05) 0 34px,rgba(47,111,94,0) 34px 68px),var(--chalk)}
.grain{position:absolute;inset:0;opacity:.05;mix-blend-mode:multiply;z-index:9;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")}
.mark{position:absolute;left:50%;transform:translateX(-50%);bottom:22px;
  display:flex;align-items:center;gap:9px;z-index:8;
  background:rgba(250,251,249,.86);border:2px solid var(--line);border-radius:999px;
  padding:7px 18px 7px 14px;box-shadow:0 8px 20px -12px rgba(21,32,29,.45)}
.mark i{width:5px;height:19px;background:var(--a1);border-radius:3px;display:block}
.mark span{font-size:18px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;opacity:.6}

/* ---------- shared copy block ---------- */
.copy{position:absolute;left:62px;top:60px;width:74%;z-index:3;
  display:flex;flex-direction:column;gap:16px}
.copy.centred{top:54px;bottom:150px;justify-content:center}
.eyebrow{font-size:25px;letter-spacing:.16em;text-transform:uppercase;
  color:var(--a2);font-weight:800}
.copy h1{font-family:Satoshi;font-weight:900;line-height:.86;letter-spacing:-.042em;
  font-size:var(--h1,120px);text-shadow:0 3px 0 rgba(250,251,249,.85)}
.copy h1 em{font-style:normal;color:var(--a1)}

/* ---------- the four role chips ---------- */
.roles{position:absolute;left:62px;bottom:92px;display:flex;gap:12px;z-index:4}
.roles div{font-size:21px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;
  padding:10px 17px;border:2px solid var(--line);border-radius:999px;
  background:rgba(250,251,249,.8);color:var(--muted)}
.roles div.on{border-color:var(--a1);color:var(--a1);background:rgba(47,111,94,.1)}

/* ---------- the big number, bottom right ---------- */
.big{position:absolute;right:58px;bottom:78px;text-align:right;z-index:4}
.big b{display:block;font-family:Satoshi;font-weight:900;font-size:168px;line-height:.82;
  color:var(--a2);letter-spacing:-.05em}
.big span{display:block;font-size:23px;font-weight:800;letter-spacing:.1em;
  text-transform:uppercase;color:var(--muted);margin-top:8px}

/* ---------- mystery: the silhouette panel ---------- */
.sil{position:absolute;right:0;top:0;bottom:0;width:40%;z-index:1;overflow:hidden;
  /* the body stripe is repeated here, or the panel edge shows as a hard seam */
  background:repeating-linear-gradient(0deg,rgba(47,111,94,.05) 0 34px,rgba(47,111,94,0) 34px 68px),
             linear-gradient(165deg,#E7ECE6 0%,#DCE4DC 60%,#D3DED6 100%)}
.sil img{position:absolute;bottom:0;left:50%;transform:translateX(-50%);
  height:94%;object-fit:contain}
.sil::after{content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,var(--chalk) 0%,rgba(237,241,236,.55) 16%,transparent 44%)}
.qm{position:absolute;right:52px;top:40px;z-index:5;font-family:Satoshi;font-weight:900;
  font-size:150px;color:var(--gold);line-height:1}
`;

const block = (v) => `
  ${v.silhouette ? `<div class="sil"><img src="../assets/players/mystery-silhouette.png"></div><div class="qm">?</div>` : ''}
  <div class="copy${v.centred ? ' centred' : ''}">
    <div class="eyebrow">${v.eyebrow}</div>
    <h1${v.h1 ? ` style="--h1:${v.h1}"` : ''}>${v.headline}</h1>
  </div>
  ${v.roles ? `<div class="roles">${v.roles.map((r) =>
      `<div class="${r[1] ? 'on' : ''}">${r[0]}</div>`).join('')}</div>` : ''}
  ${v.number ? `<div class="big"><b>${v.number}</b><span>${v.label}</span></div>` : ''}`;

const VARIANTS = {
  // STRAIGHT - the finding, with the number. Scene s10-ov-1.
  "four-ways": {
    eyebrow: 'Strikers of the last decade',
    headline: 'FOUR JOBS.<br>FOUR LISTS.<br><em>NOBODY MADE</em><br><em>ALL FOUR.</em>',
    h1: '104px',
    centred: true,
    roles: [['Target man', 1], ['Poacher', 1], ['False 9', 1], ['Press', 1]],
  },
  // MYSTERY - withhold the name. Scenes s08-f9-one and s10-ov-2.
  mystery: {
    silhouette: true,
    eyebrow: 'He made one list out of four',
    headline: '136 GOALS.<br><em>STILL NOT</em><br>A NUMBER 9.',
    h1: '104px',
  },
  // SURPRISE - the fact that made us check twice. Scene s05-hm-ronaldo.
  ronaldo: {
    eyebrow: 'Four striker rankings',
    headline: 'RONALDO<br>REACHES NO<br><em>TOP THREE.</em>',
    h1: '112px',
    number: '129',
    label: 'Goals in his three best seasons',
  },
};

const page = (v) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head>
<body>${block(v)}<div class="mark"><i></i><span>Stat for Stat</span></div><div class="grain"></div></body></html>`;

const only = process.argv[2];
const names = only ? [only] : Object.keys(VARIANTS);
const browser = await chromium.launch();
for (const name of names) {
  const v = VARIANTS[name];
  if (!v) { console.error(`no variant "${name}"; have: ${Object.keys(VARIANTS).join(', ')}`); process.exit(1); }
  const tmp = path.join(HERE, `_ep2-${name}.html`);
  fs.writeFileSync(tmp, page(v));
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(350);
  await p.screenshot({ path: path.join(OUT, `ep2-${name}.png`) });
  console.log(`  ep2-${name}.png`);
  await p.close();
  fs.unlinkSync(tmp);
}
await browser.close();
