// Thumbnail variants for A/B testing.
//
//   node thumbnail/make-thumbs.mjs            # all variants + contact sheet
//   node thumbnail/make-thumbs.mjs versus     # just one
//
// Every claim on a thumbnail has to survive the same test as a number on
// screen: it must be traceable to the episode. A headline that the video does
// not actually support is the same failure as an invented statistic, and it
// costs more, because the viewer who clicks finds out.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const OUT = path.join(HERE, 'out');
fs.mkdirSync(OUT, { recursive: true });

// Relative paths, resolved against the temp file written into this directory.
// setContent() has no base URL, so file:// references silently fail there -
// fonts fall back to a serif and images render as broken icons.
const P = (f) => `../assets/players/${f}`;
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
.mark{position:absolute;left:50%;transform:translateX(-50%);bottom:24px;
  display:flex;align-items:center;gap:9px;z-index:8;
  background:rgba(250,251,249,.86);border:2px solid var(--line);border-radius:999px;
  padding:7px 18px 7px 14px;box-shadow:0 8px 20px -12px rgba(21,32,29,.45)}
.mark i{width:5px;height:19px;background:var(--a1);border-radius:3px;display:block}
.mark span{font-size:18px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;opacity:.6}

/* ---------- versus: two faces, one claim ---------- */
.v-face{position:absolute;top:0;bottom:0;width:35%;overflow:hidden;z-index:1}
.v-face img{width:100%;height:100%;object-fit:cover;filter:grayscale(.6) contrast(1.18) brightness(1.03)}
.v-left{left:0}
.v-right{right:0}
.v-left::before,.v-right::before{content:'';position:absolute;inset:0;mix-blend-mode:color;opacity:.46}
/* hidden: the subject reads as a person but not as a face. The curiosity gap
   only works if you can tell somebody is standing there. */
/* A darkened photograph is not a silhouette: the kit, the badge and the
   sponsor stay legible, and the shirt names the club which names the player.
   The hidden side takes flat silhouette art with alpha instead. */
.v-face.hidden{background:linear-gradient(165deg,#E4EAE4 0%,#D2DCD4 60%,#C4D1C7 100%)}
.v-face.hidden img{position:absolute;left:50%;bottom:0;transform:translateX(-50%);
  width:auto;height:88%;object-fit:contain;
  /* flat art, not a photograph: the base greyscale would mute the accent */
  filter:none}
.v-face.hidden::before{display:none}
.v-face.hidden::after{background:linear-gradient(90deg,transparent 74%,
  rgba(237,241,236,.4) 92%, var(--chalk) 100%)}
.v-qm{position:absolute;z-index:7;font-family:Satoshi;font-weight:900;
  font-size:172px;line-height:1;color:var(--chalk);opacity:.5;
  left:52%;top:58%;transform:translate(-50%,-50%)}
.v-left::before{background:var(--a2)}
.v-right::before{background:var(--a1)}
.v-left::after{content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,transparent 40%,rgba(237,241,236,.6) 78%,var(--chalk) 100%)}
.v-right::after{content:'';position:absolute;inset:0;
  background:linear-gradient(270deg,transparent 40%,rgba(237,241,236,.6) 78%,var(--chalk) 100%)}
.v-name{position:absolute;bottom:28px;z-index:7;font-size:21px;font-weight:800;
  letter-spacing:.11em;text-transform:uppercase;color:var(--paper);
  padding:8px 17px;border-radius:7px;
  box-shadow:0 8px 20px -10px rgba(21,32,29,.6)}
.v-nl{left:30px;background:var(--a2)}
.hidden ~ .v-name.v-nl,.v-nl.anon{background:var(--ink);letter-spacing:.26em}
.v-nr{right:30px;background:var(--a1)}
.v-wash{position:absolute;left:50%;top:0;bottom:0;width:46%;transform:translateX(-50%);z-index:5;
  background:radial-gradient(ellipse 62% 70% at 50% 46%,
    var(--chalk) 0%, rgba(237,241,236,.95) 42%, rgba(237,241,236,.55) 72%, transparent 100%)}
.v-mid{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:6;
  width:52%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:15px}
.v-mid h1{font-family:Satoshi;font-weight:900;font-size:var(--h1,104px);line-height:.86;
  letter-spacing:-.04em;text-shadow:0 3px 0 rgba(250,251,249,.9)}
.v-mid h1 em{font-style:normal;color:var(--a2)}
.v-strip{display:flex;gap:10px}
.v-strip div{background:var(--paper);border:2px solid var(--line);border-radius:6px;
  padding:9px 15px;box-shadow:0 10px 22px -12px rgba(21,32,29,.3)}
.v-strip div.vs{background:none;border:none;box-shadow:none;padding:9px 2px;
  display:flex;align-items:center}
.v-strip div.vs b{font-size:28px;color:var(--muted);opacity:.75}
.v-strip b{font-family:Satoshi;font-weight:900;font-size:40px;display:block;line-height:1}
.v-strip span{font-size:13px;letter-spacing:.09em;text-transform:uppercase;
  color:var(--muted);font-weight:700}
.v-kicker{font-size:22px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;
  color:var(--ink);opacity:.62}

/* ---------- claim: one face, one number ---------- */
.c-shot{position:absolute;right:0;top:0;bottom:0;width:44%;overflow:hidden}
.c-shot img{width:100%;height:100%;object-fit:cover;object-position:50% 42%;
  filter:grayscale(.55) contrast(1.16) brightness(1.02)}
.c-shot::before{content:'';position:absolute;inset:0;background:var(--a1);
  mix-blend-mode:color;opacity:.42}
.c-shot::after{content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,var(--chalk) 0%,rgba(237,241,236,.5) 18%,transparent 48%)}
.c-copy{position:absolute;left:58px;top:54px;width:64%;z-index:3;
  display:flex;flex-direction:column;gap:14px}
.c-eyebrow{font-size:25px;letter-spacing:.16em;text-transform:uppercase;
  color:var(--a2);font-weight:800}
.c-copy h1{font-family:Satoshi;font-weight:900;font-size:112px;line-height:.87;
  letter-spacing:-.04em;text-shadow:0 3px 0 rgba(250,251,249,.85)}
.c-copy h1 em{font-style:normal;color:var(--a1)}
.c-big{display:flex;align-items:baseline;gap:16px;margin-top:6px}
.c-big b{font-family:Satoshi;font-weight:900;font-size:118px;line-height:.85;
  color:var(--a2);letter-spacing:-.045em}
.c-big span{font-size:25px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;
  color:var(--muted);max-width:230px;line-height:1.15}
`;

const versus = (v) => `
  <div class="v-face v-left${v.left.hidden ? ' hidden' : ''}"><img src="${v.left.img}">
    ${v.left.hidden && !v.left.art ? '<div class="v-qm">?</div>' : ''}</div>
  <div class="v-wash"></div>
  <div class="v-face v-right${v.right.hidden ? ' hidden' : ''}"><img src="${v.right.img}">
    ${v.right.hidden ? '<div class="v-qm">?</div>' : ''}</div>
  <div class="v-name v-nl${v.left.hidden ? ' anon' : ''}">${v.left.name}</div>
  <div class="v-name v-nr">${v.right.name}</div>
  <div class="v-mid">
    <h1${v.h1 ? ` style="--h1:${v.h1}"` : ''}>${v.headline}</h1>
    <div class="v-strip">${v.stats.map(s => `<div class="${s[1] ? '' : 'vs'}"><b>${s[0]}</b>${s[1] ? `<span>${s[1]}</span>` : ''}</div>`).join('')}</div>
    <div class="v-kicker">${v.kicker}</div>
  </div>`;

const claim = (v) => `
  <div class="c-shot"><img src="${v.img}"></div>
  <div class="c-copy">
    <div class="c-eyebrow">${v.eyebrow}</div>
    <h1${v.h1 ? ` style="--h1:${v.h1}"` : ''}>${v.headline}</h1>
    <div class="c-big"><b>${v.number}</b><span>${v.label}</span></div>
  </div>`;

// Every headline below is checked against the episode in THUMBNAILS.md.
const VARIANTS = {
  versus: {
    build: versus,
    left:  { img: P('bruno-fernandes.jpg'), name: 'Fernandes 25/26' },
    right: { img: P('de-bruyne-2022-crop.jpg'), name: 'De Bruyne 19/20' },
    headline: 'SAME<br><em>SEASON</em>',
    stats: [['33', 'Big chances'], ['137', 'Key passes'], ['35', 'Games']],
    kicker: 'Six years apart',
  },
  'mystery-brand': {
    build: versus,
    left:  { img: P('mystery-silhouette-brand.png'), name: '? ? ?', hidden: true, art: true },
    right: { img: P('de-bruyne-2022-crop.jpg'), name: 'De Bruyne 19/20' },
    headline: 'IS HE BETTER<br>THAN <em>PRIME KDB?</em>',
    h1: '82px',
    stats: [['21', 'Assists'], ['v', ''], ['20', 'Assists']],
    kicker: 'The man who broke his record',
  },
  defender: {
    build: claim,
    img: P('dimarco.png'),
    eyebrow: 'He is a left wing-back',
    headline: 'A DEFENDER<br>MATCHED<br><em>DE BRUYNE</em>',
    number: '33',
    label: 'Big chances. Exactly the same.',
  },
  mystery: {
    build: versus,
    left:  { img: P('mystery-silhouette.png'), name: '? ? ?', hidden: true, art: true },
    right: { img: P('de-bruyne-2022-crop.jpg'), name: 'De Bruyne 19/20' },
    headline: 'IS HE BETTER<br>THAN <em>PRIME KDB?</em>',
    h1: '82px',
    stats: [['21', 'Assists'], ['v', ''], ['20', 'Assists']],
    kicker: 'The man who broke his record',
  },
};

const page = (v) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head>
<body>${v.build(v)}<div class="mark"><i></i><span>Stat for Stat</span></div><div class="grain"></div></body></html>`;

const only = process.argv[2];
const names = only ? [only] : Object.keys(VARIANTS);
const browser = await chromium.launch();
for (const name of names) {
  const v = VARIANTS[name];
  if (!v) { console.error(`no variant "${name}"; have: ${Object.keys(VARIANTS).join(', ')}`); process.exit(1); }
  const tmp = path.join(HERE, `_${name}.html`);
  fs.writeFileSync(tmp, page(v));
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(350);
  await p.screenshot({ path: path.join(OUT, `thumb-${name}.png`) });
  console.log(`  thumb-${name}.png`);
  await p.close();
  fs.unlinkSync(tmp);
}
await browser.close();
