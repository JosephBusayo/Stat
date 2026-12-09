// Episode 004 thumbnails. Built on the design the owner approved for episode
// 003 and asked to keep: the before/after split, the gold figure against the
// chalk figure, the headline broken across the two halves so each phrase lands
// under the people it names.
//
// The standing brief, from the eight reference thumbnails:
//   THE THUMBNAIL MAKES THE ACCUSATION. THE TITLE SUPPLIES THE EVIDENCE.
//   1. three to five words, never more
//   2. one phrase in the highlight box - the verb or the stakes, not the line
//   3. a number only where the number IS the shock
//   4. the title carries the word the thumbnail withheld
//
// Every figure is counted out of data/documented/manutd.json at build time.
// A thumbnail is screen, and the one rule does not get a holiday there.
// No club crests anywhere: they are trademarks.
//
//   node thumbnail/make-thumbs-ep4.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'out');
const PIC = path.join(HERE, '..', 'assets', 'players', 'ep004');
fs.mkdirSync(OUT, { recursive: true });

const REG = JSON.parse(fs.readFileSync(path.join(PIC, 'registry.json'), 'utf8'));
const FILE = Object.fromEntries(REG.files.map((f) => [f.slug, f.file]));
const img = (slug) => {
  if (!FILE[slug]) throw new Error(`no registered photograph for "${slug}"`);
  return 'file://' + path.join(PIC, FILE[slug]);
};
const F = (f) => 'file://' + path.join(HERE, 'fonts', f);

// ---- the numbers, counted from the documented record ------------------------
const D = JSON.parse(fs.readFileSync(
  path.join(HERE, '..', 'data', 'documented', 'manutd.json'), 'utf8'));

const [T0, T1] = D.ferguson.tenure.split(' - ').map((d) => new Date(d));
const FERGIE_YEARS = Math.floor((T1 - T0) / 31557600000);   // 26, not 2013-1986
const TROPHIES = Number(D.ferguson.trophies_quote.match(/won (\d+) trophies/)[1]);
const FERGIE_PCT = D.ferguson.win_pct;

const MEN = D.managers_since_ferguson.rows;             // every man since, caretakers included
const N_MEN = MEN.length;
if (N_MEN !== D.managers_since_ferguson._rows_expected)
  throw new Error(`manager table is ${N_MEN} rows, expected ${D.managers_since_ferguson._rows_expected}`);

const SINCE = D.league_finishes.rows.filter((r) => r[0] > '2012-13');
const N_SEASONS = SINCE.length;
const TITLES_SINCE = SINCE.filter((r) => r[8] === '1st').length;
if (TITLES_SINCE !== 0) throw new Error('a league title since 2013 - the card is wrong');

const FEES = D.recruitment.record_fees_paid;
const SPEND = Number(FEES.rows.reduce((a, r) => a + r[3], 0).toFixed(1));
if (SPEND !== FEES.sum_of_top_ten_gbp_m)
  throw new Error(`fees sum to ${SPEND}, file says ${FEES.sum_of_top_ten_gbp_m}`);
const SPEND_M = Math.round(SPEND);                      // 725

// the thirteen faces, in the order they sat in the chair
const SLUG = {
  'David Moyes': 'moyes', 'Ryan Giggs': 'giggs', 'Louis van Gaal': 'van-gaal',
  'Jose Mourinho': 'mourinho-united', 'José Mourinho': 'mourinho-united',
  'Ole Gunnar Solskjaer': 'solskjaer', 'Ole Gunnar Solskjær': 'solskjaer',
  'Michael Carrick': 'carrick', 'Ralf Rangnick': 'rangnick',
  'Erik ten Hag': 'ten-hag', 'Ruud van Nistelrooy': 'van-nistelrooy',
  'Ruben Amorim': 'amorim', 'Rúben Amorim': 'amorim',
  'Darren Fletcher': 'fletcher', 'Jack Fletcher': 'fletcher',
  'Mauricio Pochettino': 'pochettino',
};
const FACES = MEN.map((m) => {
  const s = SLUG[m.name];
  if (!s) throw new Error(`no photograph mapped for manager "${m.name}"`);
  return s;
});

console.log(`${TROPHIES} trophies / ${FERGIE_YEARS} years / ${FERGIE_PCT}%  vs  ` +
            `${N_MEN} men / ${N_SEASONS} seasons / ${TITLES_SINCE} titles / £${SPEND}m`);

// ---- shared chrome ----------------------------------------------------------
const CSS = `
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Bold.ttf')}');font-weight:700}
@font-face{font-family:Satoshi;src:url('${F('Satoshi-Black.ttf')}');font-weight:900}
@font-face{font-family:Archivo;src:url('${F('Archivo-800.ttf')}');font-weight:800}
@font-face{font-family:Archivo;src:url('${F('Archivo-700.ttf')}');font-weight:700}
:root{--chalk:#EDF1EC;--ink:#15201C;--a1:#2F6F5E;--a2:#C2673F;--gold:#D9A520}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1280px;height:720px;overflow:hidden}
body{font-family:Archivo,sans-serif;color:var(--chalk);position:relative;background:var(--ink)}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;z-index:30;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")}
.mark{position:absolute;right:26px;bottom:20px;display:flex;align-items:center;gap:8px;z-index:28;opacity:.72}
.mark i{width:4px;height:17px;background:var(--a1);border-radius:3px;display:block}
.mark span{font-size:17px;font-weight:800;letter-spacing:.17em;text-transform:uppercase}
.box{background:var(--a2);padding:0 .14em;border-radius:6px;box-shadow:0 6px 0 rgba(0,0,0,.28)}
`;

// =============================================================================
// DESIGN A - the split the owner approved, applied to the only comparison this
// episode really makes: one man, and the thirteen who followed him.
// =============================================================================
const designA = `<!doctype html><meta charset="utf-8"><style>${CSS}
.wrap{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.side{position:relative;overflow:hidden}
.side.left{background:#101916}
.side.right{background:#0D1512}

.one{position:absolute;inset:0;background-size:cover;background-position:50% 30%;
 filter:contrast(1.05) saturate(1.02)}

/* the thirteen, grey, so the colour sits with the man who won things */
.many{position:absolute;left:0;right:0;top:0;bottom:22%;display:grid;
 grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(3,1fr);gap:3px;
 background:#0D1512;
 -webkit-mask-image:linear-gradient(180deg,#000 62%,transparent 100%)}
.many div{background-size:cover;background-position:50% 18%;
 filter:grayscale(1) contrast(1.12) brightness(1.5)}

.veil{position:absolute;inset:0;z-index:4}
.left .veil{background:linear-gradient(180deg,rgba(16,25,22,.2) 42%,rgba(16,25,22,.93) 76%)}
.right .veil{background:linear-gradient(180deg,rgba(13,21,18,.34) 42%,rgba(13,21,18,.94) 76%)}

/* each half carries its own band: the figure must survive whatever face
   happens to land behind it */
.band{position:absolute;left:0;right:0;top:0;height:300px;z-index:5;
 background:linear-gradient(180deg,rgba(10,17,15,.68) 0,rgba(10,17,15,.62) 50%,transparent)}

.fig{position:absolute;left:0;right:0;top:16px;z-index:6;text-align:center;
 font-family:Satoshi;font-weight:900;line-height:.8;letter-spacing:-.06em;font-size:268px;
 text-shadow:0 0 34px rgba(0,0,0,.95),0 0 14px rgba(0,0,0,.9),0 7px 0 rgba(0,0,0,.35)}
.left .fig{color:var(--gold)}
.right .fig{color:var(--chalk)}
.cap{position:absolute;left:0;right:0;top:252px;z-index:6;text-align:center;
 font-size:29px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;
 text-shadow:0 0 16px rgba(0,0,0,.95)}
.left .cap{color:var(--gold)}
.right .cap{color:rgba(237,241,236,.88)}

.rule{position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;z-index:8;
 background:linear-gradient(180deg,transparent,rgba(237,241,236,.3) 22%,rgba(237,241,236,.3) 70%,transparent)}

/* split across the halves so each phrase sits under the people it names */
h1{position:absolute;left:26px;right:26px;bottom:94px;z-index:20;display:flex;
 font-family:Satoshi;font-weight:900;font-size:78px;line-height:.9;letter-spacing:-.04em;
 text-shadow:0 5px 0 rgba(0,0,0,.45)}
h1 .half{flex:1 1 0;text-align:center;white-space:nowrap}
.sub{position:absolute;left:0;right:0;bottom:36px;z-index:20;text-align:center;
 font-size:28px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;
 color:rgba(237,241,236,.62)}
</style>
<div class="wrap">
  <div class="side left">
    <div class="one" style="background-image:url('${img('ferguson-trophy')}')"></div>
    <div class="veil"></div><div class="band"></div>
    <div class="fig">${TROPHIES}</div>
    <div class="cap">Trophies / one man</div>
  </div>
  <div class="side right">
    <div class="many">${FACES.map((n) => `<div style="background-image:url('${img(n)}')"></div>`).join('')}</div>
    <div class="veil"></div><div class="band"></div>
    <div class="fig">${TITLES_SINCE}</div>
    <div class="cap">Titles / ${N_MEN} men</div>
  </div>
</div>
<div class="rule"></div>
<h1><span class="half">THEY <span class="box">REPLACED</span> HIM</span><span class="half">${N_MEN} TIMES</span></h1>
<div class="sub">${N_SEASONS} seasons / &pound;${SPEND_M}m spent / nothing won</div>
<div class="mark"><i></i><span>Stat for Stat</span></div>
<div class="grain"></div>`;

// =============================================================================
// DESIGN B - the money accusation, single column. The number IS the shock, so
// it carries the card.
//
// The first cut of this design laid the thirteen MANAGERS behind the words
// "ten record signings". That is the wrong-face problem in thumbnail form: a
// viewer who knows football sees van Gaal under a line about players. The card
// now runs on one photograph of players, two of whom (Fernandes, Maguire) the
// episode actually names.
//
// The caption says LEAGUE title because that is what the record says: these
// ten won cups, they did not win the league.
// =============================================================================
const designB = `<!doctype html><meta charset="utf-8"><style>${CSS}
.hero{position:absolute;inset:0;background-image:url('${img('city-defeat')}');
 background-size:cover;background-position:62% 32%;filter:contrast(1.07) saturate(1.04)}
.veil{position:absolute;inset:0;z-index:4;
 background:linear-gradient(90deg,rgba(11,18,16,.985) 0,rgba(11,18,16,.95) 38%,
   rgba(11,18,16,.6) 60%,rgba(11,18,16,.15) 100%)}
.floor{position:absolute;left:0;right:0;bottom:0;height:150px;z-index:5;
 background:linear-gradient(180deg,transparent,rgba(11,18,16,.82))}

.eyebrow{position:absolute;left:58px;top:92px;z-index:20;font-size:28px;font-weight:800;
 letter-spacing:.17em;text-transform:uppercase;color:var(--gold)}
.fig{position:absolute;left:50px;top:126px;z-index:20;font-family:Satoshi;font-weight:900;
 font-size:232px;line-height:.82;letter-spacing:-.06em;color:var(--chalk);
 text-shadow:0 0 34px rgba(0,0,0,.9),0 7px 0 rgba(0,0,0,.35)}
/* The box around LEAGUE TITLE is a painted background, so a display line
   height that looks right on bare type closes the gap to nothing once the
   box is drawn. The second line needs room for the box, not for the glyphs. */
h1{position:absolute;left:58px;bottom:124px;z-index:20;font-family:Satoshi;font-weight:900;
 font-size:86px;line-height:1.24;letter-spacing:-.04em;text-shadow:0 5px 0 rgba(0,0,0,.45)}
.sub{position:absolute;left:60px;bottom:58px;z-index:20;font-size:27px;font-weight:800;
 letter-spacing:.1em;text-transform:uppercase;color:rgba(237,241,236,.66)}
</style>
<div class="hero"></div>
<div class="veil"></div>
<div class="floor"></div>
<div class="eyebrow">Ten record signings</div>
<div class="fig">&pound;${SPEND_M}m</div>
<h1>NOT ONE<br><span class="box">LEAGUE TITLE</span></h1>
<div class="sub">${N_SEASONS} seasons / ${N_MEN} managers / ${TITLES_SINCE} titles</div>
<div class="mark"><i></i><span>Stat for Stat</span></div>
<div class="grain"></div>`;

// ---- render -----------------------------------------------------------------
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  args: ['--no-sandbox', '--headless'],
});
for (const [name, html] of [['ep4-built-broke', designA], ['ep4-725m', designB]]) {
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
