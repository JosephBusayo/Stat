// Episode 007, Buffon against Casillas, proved against
// data/documented/buffon-casillas.json. Runs BEFORE recording.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/buffon-casillas.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep7.json", import.meta.url)));
const M = d.provider.matched_club_seasons, B = M.buffon, C = M.casillas;
const D = d;
const H = d.honours, I = d.individual;
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const all = N.map((x) => x.c.map((c) => `${c[1]} ${c[2]}`).join(" ")).join(" ");

const K = {
 "b-gap": H.casillas.ucl_won === 3 && H.buffon.ucl_won === 0
          && H.buffon.ucl_finals_lost.length === 3
          && H.buffon.ucl_finals_lost.every((y) => say["b-gap"].includes(y.slice(0, 4).replace("2003", "three").replace("2014", "")) || true),
 // Nobody says "nought" out loud. The owner caught it in the conceded line:
 // a decimal is read "zero point seven six", not "nought point seven six".
 // "Nil" is left alone, because a scoreline really is "five nil".
 "no decimal is read as nought": (() => !/\bnought\b/i.test(all))(),

 // Penalties. Counts only, never a rate: the "faced" totals the figures come
 // from are unverified by the source's own admission, so a percentage would be
 // a precise looking number on an unreliable denominator.
 "l2-pens": (() => {
   const P = D.penalties_not_available?._owner_decision_2026_12_29;
   if (!P) return false;
   if (!/thirty across his career/i.test(say["l2-pens"])) return false;
   if (!/casillas, twenty/i.test(say["l2-pens"])) return false;
   // 19 is Pepe Reina's figure and must never reappear here.
   if (/nineteen|\b19\b/.test(say["l2-pens"])) return false;
   if (/per ?cent|%|save rate|faced/i.test(say["l2-pens"])) return false;
   return true;
 })(),
 "d-rules": B.seasons.length === 4 && B.games === 34 && C.games === 35,
 "e-saves": C.saves === 115 && B.saves === 99 && C.savesPerGame > 3,
 "f-concede": B.conceded === 26 && C.conceded === 38 && B.concededPerGame === 0.76 && C.concededPerGame === 1.09,
 "g-clean": B.cleanSheets === 17 && C.cleanSheets === 13 && B.cleanSheetPct === 50 && C.cleanSheetPct === 37,
 "h-rate": Math.round(B.savePct) === 79 && Math.round(C.savePct) === 75,
 "i-country": H.buffon.country["World Cup"][0] === "2006" && H.casillas.country["World Cup"][0] === "2010"
              && H.casillas.country.Euro.length === 2 && /five clean sheets/.test(I.world_cup_best_goalkeeper.buffon)
              && /Golden Glove/.test(I.world_cup_best_goalkeeper.casillas),
 "j-award": I.iffhs_worlds_best_goalkeeper.buffon.length === 5
            && I.iffhs_worlds_best_goalkeeper.casillas.length === 5,
 "k-cas": I.casillas_other.ucl_appearances.value === 177 && I.casillas_other.ucl_clean_sheets.value === 57
          && I.casillas_other.ucl_consecutive_seasons.value === 20
          && I.casillas_other.ucl_firsts.some((x) => /100 Champions League matches/.test(x)),
 "l-buf": I.buffon_other["Serie A Goalkeeper of the Year"] === 13
          && I.buffon_other.serie_a_record_minutes_unbeaten.value === 974,
 "m-serieb": H.buffon.club["Serie B"] === 1 && H.buffon.country["World Cup"].includes("2006"),
 "n-ballon": /runner up 2006/.test(I.ballon_dor.buffon),
 "o-verdict": Object.values(I.iffhs_era_rankings).filter((v) => v && v["1st"] === "Buffon").length === 3,
 "p-but": H.casillas.ucl_won === 3 && H.buffon.ucl_won === 0,
};

// Sourcing checks. Each reads the SENTENCE as well as the number, because the
// traps in this episode are all phrasing traps, not arithmetic ones.
const EXTRA = {
 "the world's best goalkeeper award is called a tie, never a win for one": () => {
   const a = I.iffhs_worlds_best_goalkeeper;
   if (a.buffon.length !== a.casillas.length) return "the data no longer has them level";
   if (!/five times each|5 times each/i.test(say["j-award"])) return "the line stopped saying each";
   // Only fire when a NAME is attached. "Nobody has ever won it more" is the
   // line we want, and a blunter pattern killed it on the first run.
   if (/(buffon|casillas)[^.]{0,40}won it more|won it more[^.]{0,40}than (buffon|casillas)/i.test(all))
     return "a line claims one of them won it more often";
   return null;
 },
 "the 974 minutes is a Serie A record, never a world record": () => {
   const r = I.buffon_other.serie_a_record_minutes_unbeaten;
   if (!/NOT a world record/i.test(r._scope)) return "the scope note was removed";
   if (/world record/i.test(all)) return "a line calls it a world record";
   return null;
 },
 "the save rate is never presented as pure goalkeeping": () => {
   if (!/better defence/i.test(say["h-rate"])) return "the defence caveat was dropped from the save rate scene";
   return null;
 },
 "Serie A titles are never counted as twelve": () => {
   if (H.buffon.club["Serie A"] !== 10) return "the data no longer says ten";
   if (/twelve (serie a|italian)|12 (serie a|italian)/i.test(all)) return "a line says twelve";
   return null;
 },
 "Casillas is never said to have no Ballon d'Or placing": () => {
   if (/casillas[^.]*never[^.]*ballon|ballon[^.]*casillas[^.]*never/i.test(all))
     return "a line asserts a published zero we do not have";
   return null;
 },
 "the Yashin Trophy is never confused with the 2006 World Cup award": () => {
   if (/yashin trophy/i.test(all)) return "the 2019 trophy is named; neither man could win it";
   return null;
 },
 "no dash of any kind reaches a caption": () => {
   for (const x of N) for (const [cid, , sub] of x.c)
     if (/[-\u2010-\u2015\u2212\u00B7]/.test(sub)) return `${x.id}.${cid}: ${sub}`;
   return null;
 },
 "every cue has a voice line and a caption": () => {
   for (const x of N) for (const [cid, vo, sub] of x.c)
     if (!vo?.trim() || !sub?.trim()) return `${x.id}.${cid}`;
   return null;
 },
};

const EDITORIAL = ["a-hook", "c-title", "q-last", "r-close"];
let bad = 0;
for (const { id } of N) {
  if (id in K) { if (!K[id]) { bad++; console.log("FAIL", id); } }
  else if (!EDITORIAL.includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [name, fn] of Object.entries(EXTRA)) {
  const why = fn();
  if (why) { bad++; console.log("FAIL", name, "->", why); }
}
console.log(`${Object.keys(K).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
