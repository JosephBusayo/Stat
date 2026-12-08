// Episode 003 thumbnails, second pass — two designs, built to the pattern the
// owner pulled out of eight reference thumbnails on 2026-12-08:
//
//   THE THUMBNAIL MAKES THE ACCUSATION. THE TITLE SUPPLIES THE EVIDENCE.
//
// and the four mechanics that run through all eight references:
//   1. three to five words, never more
//   2. one phrase in the highlight box - the verb or the stakes, not the line
//   3. a number only where the number IS the shock (64 -> 417,000)
//   4. the title carries the word the thumbnail withheld (why / who / how)
//
// Every figure here is read out of data/documented/ballondor-seasons.json at
// build time rather than typed, because a thumbnail is screen and the one rule
// does not get a holiday there. No club crests: they are trademarks.
//
//   node thumbnail/make-thumbs-ep3-v2.mjs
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

// ---- the numbers, counted from the documented record ------------------------
const YEARS = JSON.parse(fs.readFileSync(
  path.join(HERE, '..', 'data', 'documented', 'ballondor-seasons.json'), 'utf8')).years;
const ys = Object.keys(YEARS).sort();
const isBlocked = (y) => !/won it/i.test(YEARS[y].placed) && !/no vote/i.test(YEARS[y].placed);
const blockedYears = ys.filter(isBlocked);
const DENIED = [...new Set(blockedYears.map((y) => YEARS[y].pick))];
const N_TITLES = blockedYears.length;   // Ballon d'Ors Messi and Ronaldo took
const N_DENIED = DENIED.length;         // players denied one

// Longest unbroken run of blocked years — "ten in a row" is the sharpest way to
// say it, so it is counted rather than remembered.
let run = 0, best = 0, runStart = null, bestRange = null;
for (const y of ys) {
  if (isBlocked(y)) {
    if (!run) runStart = y;
    run += 1;
    if (run > best) { best = run; bestRange = [runStart, y]; }
  } else run = 0;
}

// slug for each denied player's photograph
const SLUG = {
  'Fernando Torres': 'torres', 'Xavi': 'xavi', 'Andres Iniesta': 'iniesta',
  'Franck Ribery': 'ribery', 'Manuel Neuer': 'neuer', 'Neymar': 'neymar',
  'Antoine Griezmann': 'griezmann', 'Virgil van Dijk': 'vandijk',
  'Robert Lewandowski': 'lewandowski', 'Erling Haaland': 'haaland',
};
const missing = DENIED.filter((n) => !SLUG[n]);
if (missing.length) throw new Error(`no photograph mapped for: ${missing.join(', ')}`);
const FACES = DENIED.map((n) => SLUG[n]);

console.log(`${N_TITLES} Ballon d'Ors, ${N_DENIED} players denied, ` +
            `longest run ${best} (${bestRange.join('-')})`);

// ---- shared chrome ----------------------------------------------------------
const CSS = `
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Bold.ttf')}');font-weight:700}
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Black.ttf')}');font-weight:900}
@font-face{font-family:Archivo;src:url('${F('Archivo-800.ttf')}');font-weight:800}
@font-face{font-family:Archivo;src:url('${F('Archivo-700.ttf')}');font-weight:700}
:root{--chalk:#EDF1EC;--paper:#FAFBF9;--ink:#15201C;--muted:#6E7D75;
      --a1:#2F6F5E;--a2:#C2673F;--gold:#D9A520}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1280px;height:720px;overflow:hidden}
body{font-family:Archivo,sans-serif;color:var(--chalk);position:relative;background:var(--ink)}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;z-index:30;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")}
.mark{position:absolute;right:26px;bottom:20px;display:flex;align-items:center;gap:8px;z-index:28;
 opacity:.72}
.mark i{width:4px;height:17px;background:var(--a1);border-radius:3px;display:block}
.mark span{font-size:17px;font-weight:800;letter-spacing:.17em;text-transform:uppercase}
.box{background:var(--a2);padding:0 .14em;border-radius:6px;
 box-shadow:0 6px 0 rgba(0,0,0,.28)}
`;

// =============================================================================
// DESIGN 1 — the before/after number shock, two of the eight references' device
//   13 against 0, both counted. The accusation is split across the two halves
//   so each phrase lands under the people it names.
// =============================================================================
const design1 = `<!doctype html><meta charset="utf-8"><style>${CSS}
.wrap{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.side{position:relative;overflow:hidden}
.side.left{background:#101916}
.side.right{background:#0D1512}

/* the two, in colour, filling their half */
.two{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.two div{background-size:cover;filter:contrast(1.06) saturate(.95)}
.two div.m{background-position:50% 24%;filter:contrast(1.02) brightness(1.38) saturate(.95)}
.two div.r{background-position:50% 14%}

/* the ten, grey, 5 x 2 */
.ten{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);
 grid-template-rows:1fr 1fr;gap:3px}
.ten div{background-size:cover;background-position:50% 16%;
 filter:grayscale(1) contrast(1.14) brightness(1.55)}

.veil{position:absolute;inset:0;z-index:4}
.left .veil{background:linear-gradient(180deg,rgba(16,25,22,.2) 42%,rgba(16,25,22,.93) 76%)}
.right .veil{background:linear-gradient(180deg,rgba(13,21,18,.34) 42%,rgba(13,21,18,.94) 76%)}

.fig{position:absolute;left:0;right:0;top:16px;z-index:6;text-align:center;
 font-family:Satoshi;font-weight:900;line-height:.8;letter-spacing:-.06em}
.left .fig{font-size:268px;color:var(--gold);
 text-shadow:0 0 34px rgba(0,0,0,.95),0 0 14px rgba(0,0,0,.9),0 7px 0 rgba(0,0,0,.35)}
.right .fig{font-size:268px;color:var(--chalk);
 text-shadow:0 0 34px rgba(0,0,0,.95),0 0 14px rgba(0,0,0,.9),0 7px 0 rgba(0,0,0,.35)}
.cap{position:absolute;left:0;right:0;top:252px;z-index:6;text-align:center;
 font-size:29px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.left .cap{color:var(--gold);text-shadow:0 0 16px rgba(0,0,0,.95)}
.right .cap{color:rgba(237,241,236,.88);text-shadow:0 0 16px rgba(0,0,0,.95)}

/* the numbers have to survive whatever face happens to sit behind them, so
   each half gets its own band rather than relying on the photograph being
   dark in the right place */
.band{position:absolute;left:0;right:0;top:0;height:300px;z-index:5;
 background:linear-gradient(180deg,rgba(10,17,15,.66) 0,rgba(10,17,15,.6) 50%,transparent)}
.rule{position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;z-index:8;
 background:linear-gradient(180deg,transparent,rgba(237,241,236,.3) 22%,rgba(237,241,236,.3) 70%,transparent)}

/* The headline is split across the two halves so each phrase sits under the
   people it names: "THEY RUINED" under Messi and Ronaldo, "THESE CAREERS"
   under the ten. The owner rejected this wording in the single-column design
   because "they ... these careers" could be read as the two men ruining their
   OWN careers; here the layout does the pointing that a pronoun cannot. */
h1{position:absolute;left:26px;right:26px;bottom:94px;z-index:20;display:flex;
 font-family:Satoshi;font-weight:900;font-size:82px;line-height:.9;letter-spacing:-.04em;
 text-shadow:0 5px 0 rgba(0,0,0,.45)}
h1 .half{flex:1 1 0;text-align:center;white-space:nowrap}
.sub{position:absolute;left:0;right:0;bottom:36px;z-index:20;text-align:center;
 font-size:28px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;
 color:rgba(237,241,236,.62)}
</style>
<div class="wrap">
  <div class="side left">
    <div class="two">
      <div class="m" style="background-image:url('${img('messi')}')"></div>
      <div class="r" style="background-image:url('${img('ronaldo')}')"></div>
    </div>
    <div class="veil"></div>
    <div class="band"></div>
    <div class="fig">${N_TITLES}</div>
    <div class="cap">Ballon d'Ors</div>
  </div>
  <div class="side right">
    <div class="ten">${FACES.map((n) => `<div style="background-image:url('${img(n)}')"></div>`).join('')}</div>
    <div class="veil"></div>
    <div class="band"></div>
    <div class="fig">0</div>
    <div class="cap">For these ten</div>
  </div>
</div>
<div class="rule"></div>
<h1><span class="half">THEY <span class="box">RUINED</span></span><span class="half">THESE CAREERS</span></h1>
<div class="sub">${bestRange[0]}&ndash;${bestRange[1]} &middot; ${best} in a row</div>
<div class="mark"><i></i><span>Stat for Stat</span></div>
<div class="grain"></div>`;

// =============================================================================
// DESIGN 2 — the owner's line, rebuilt.
//
//   "THEY RUINED THESE CAREERS" was dropped. The owner caught the fault: with
//   two faces on the card, "THEY ... THESE CAREERS" reads as though Messi and
//   Ronaldo ruined their OWN careers. The accusation has to point outwards
//   without punctuation doing the work, legibly to an eight-year-old.
//
//   Two fixes, both tested here:
//     a) "10 CAREERS THEY RUINED" - the number disambiguates. Two men cannot
//        own ten careers, so "they" can only be the perpetrators.
//     b) "ROBBED BY MESSI & RONALDO" - the passive names both sides outright
//        and makes the ten the subject, which is what the episode is about.
//
//   The first cut was also cramped - three lines of 128px with nowhere to
//   breathe. Two lines at 112px with real leading and a narrower column.
// =============================================================================
const design2 = (headline, { eyebrow, sub } = {}) => `<!doctype html><meta charset="utf-8"><style>${CSS}
.bg{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);
 grid-template-rows:1fr 1fr;gap:4px;z-index:1}
.bg div{background-size:cover;background-position:50% 18%;
 filter:grayscale(1) contrast(1.1) brightness(.66)}
.bgveil{position:absolute;inset:0;z-index:2;
 background:linear-gradient(100deg,rgba(21,32,29,.96) 36%,rgba(21,32,29,.6) 60%,rgba(21,32,29,.26))}

.two{position:absolute;right:52px;top:50%;transform:translateY(-50%);z-index:6;
 display:flex;gap:16px;align-items:center}
.two figure{position:relative;width:238px;height:424px;flex:none;border-radius:8px;overflow:hidden;
 border:4px solid var(--paper);box-shadow:0 30px 70px -20px rgba(0,0,0,.85)}
.two img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;
 filter:contrast(1.08) saturate(1.02)}
.two figure.dark img{filter:contrast(1.02) brightness(1.42) saturate(1);
 object-position:50% 30%;transform:scale(1.5);transform-origin:50% 30%}
.name{position:absolute;left:0;right:0;bottom:0;padding:34px 10px 10px;z-index:3;
 font-size:21px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;text-align:center;
 background:linear-gradient(180deg,transparent,rgba(0,0,0,.82))}

.copy{position:absolute;left:54px;top:50%;transform:translateY(-50%);z-index:10;width:672px}
.eyebrow{font-size:25px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
 color:var(--gold);margin-bottom:26px;white-space:nowrap}
h1{font-family:Satoshi;font-weight:900;font-size:94px;line-height:1.04;letter-spacing:-.045em;
 text-shadow:0 5px 0 rgba(0,0,0,.5)}
/* each line is its own block and never wraps: the first cut let "10 CAREERS"
   wrap to two lines and the headline grew to four, which is what made it feel
   cramped. If a line no longer fits, it is the WORDING that is too long. */
h1 .l{display:block;white-space:nowrap}
h1 .box{display:inline-block;margin:5px 0}
.sub{margin-top:30px;font-size:26px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;
 color:rgba(237,241,236,.58)}
</style>
<div class="bg">${FACES.map((n) => `<div style="background-image:url('${img(n)}')"></div>`).join('')}</div>
<div class="bgveil"></div>
<div class="two">
  <figure class="dark"><img src="${img('messi')}"><div class="name">Messi</div></figure>
  <figure><img src="${img('ronaldo')}"><div class="name">Ronaldo</div></figure>
</div>
<div class="copy">
  <div class="eyebrow">${eyebrow ?? `${N_TITLES} Ballon d'Ors &middot; ${N_DENIED} men denied`}</div>
  <h1>${headline}</h1>
  <div class="sub">${sub ?? `${ys[0]}&ndash;${ys[ys.length - 1]}, recounted`}</div>
</div>
<div class="mark"><i></i><span>Stat for Stat</span></div>
<div class="grain"></div>`;

// ---- render -----------------------------------------------------------------
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--headless'],
});
const L = (...lines) => lines.map((x) => `<span class="l">${x}</span>`).join('');
const SHEETS = [
  ['ep3-split-ruined', design1],
  // a) the number carries the disambiguation: two men cannot own ten careers
  ['ep3-ruined-10', design2(
      L(`${N_DENIED} CAREERS`, `THEY <span class="box">RUINED</span>`))],
  // b) the passive makes the ten the subject and points at the two cards
  ['ep3-robbed-by', design2(
      L(`<span class="box">ROBBED</span> BY`, `THESE TWO`),
      { eyebrow: `${N_DENIED} men &middot; ${N_TITLES} Ballon d'Ors` })],
];
for (const [name, html] of SHEETS) {
  const file = path.join(OUT, `${name}.html`);
  fs.writeFileSync(file, html);
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.goto('file://' + file);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  await page.close();
  console.log(`thumbnail/out/${name}.png`);
}
await browser.close();
