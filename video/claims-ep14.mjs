// Episode 014. Every narration line that asserts something must be proved here
// against data/documented/keepers.json BEFORE recording, which is the expensive
// and irreversible step.
//
// Checks read the SENTENCE, per cue, not the scene and not the data alone. A
// check that reads the joined scene cannot see one man's number break while the
// other's still satisfies it: that fault shipped in episodes 007, 011 and 012.
import fs from "node:fs";
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep14.json", import.meta.url)));
const D = JSON.parse(fs.readFileSync(new URL("../data/documented/keepers.json", import.meta.url)));

const U = D.provider.per_player, H = D.honours, SH = D.the_shape_of_it;
const cue = (sid, cid) => { const s = N.find((x) => x.id === sid); if (!s) throw new Error(`no scene ${sid}`);
  const c = s.c.find((q) => q[0] === cid); if (!c) throw new Error(`no cue ${sid}.${cid}`); return { vo: c[1], sub: c[2] }; };
const ucl = (n) => U[n].cleanSheets_floor;
const season = (n, y, k) => U[n].per_season[y][k];

const CLAIMS = {
 // --- hook
 "s-hook.b": () => {
   const total = Object.values(SH.ucl_won).reduce((a, b) => a + b, 0);
   return total === 12 && /twelve Champions Leagues/i.test(cue("s-hook","b").vo) && /12 CHAMPIONS/.test(cue("s-hook","b").sub);
 },
 // --- honourable mentions
 "s-ment.b": () => H.lehmann.club_verbatim["Premier League"][0] === "2003-04"
   && H.lehmann.invincibles._verbatim === true
   && /every match/i.test(cue("s-ment","b").vo),
 "s-ment.c": () => {
   const v = cue("s-ment","c");
   return H.lehmann.the_line.status.startsWith("CLEARED")
     && /eight hundred and fifty three minutes/i.test(v.vo) && /eight matches/i.test(v.vo)
     && /853 MINUTES/.test(v.sub) && /8 MATCHES/.test(v.sub);
 },
 "s-ment.d": () => /van der Sar/i.test(H.lehmann.the_line._the_better_fact)
   && /took that record off Edwin van der Sar/i.test(cue("s-ment","d").vo),
 "s-ment2.a": () => H.reina.the_line._status.startsWith("CLEARED")
   && /three Premier League Golden Gloves/i.test(cue("s-ment2","a").vo),
 "s-ment2.b": () => {
   const v = cue("s-ment2","b"), q = H.reina.the_line._verbatim;
   return /20 clean sheets/.test(q) && /19 clean sheets/.test(q) && /18 clean sheets/.test(q)
     && /twenty clean sheets, then nineteen, then eighteen/i.test(v.vo) && /20 \/ 19 \/ 18/.test(v.sub);
 },
 "s-ment2.c": () => H.lehmann.ucl_won === 0 && H.reina.ucl_won === 0
   && /neither of them won the Champions League/i.test(cue("s-ment2","c").vo),
 // The first version tested that the record did NOT say "behind Casillas", which
 // passes trivially and proves nothing. It now tests the clause the claim rests on.
 "s-ment2.d": () => {
   const v = cue("s-ment2","d").vo;
   return H.lehmann.country_verbatim["World Cup"].length === 0
     && H.lehmann.country_verbatim.Euro.length === 0
     && /Squad member, not the starting keeper/i.test(H.reina.country_verbatim._role)
     && /behind Casillas/i.test(SH.honourable_mentions._why_defensible)
     && /won nothing with Germany/i.test(v) && /behind Casillas/i.test(v);
 },
 // --- the seven
 "s-seven.a": () => Object.keys(SH.ucl_won).length - SH.honourable_mentions.who.length === 7
   && /leaves seven/i.test(cue("s-seven","a").vo),
 // --- peak season. A SINGLE SEASON figure from a censored list is complete:
 // absence means the man did not place that season, not a partial count. Only a
 // SUM across seasons is a floor. So these are stated flat and the floors are not.
 "s-peak.b": () => {
   const v = cue("s-peak","b");
   return season("Petr Čech","11/12","saves") === 58 && season("Petr Čech","11/12","cleanSheet") === 5
     && /fifty eight saves/i.test(v.vo) && /58 SAVES/.test(v.sub);
 },
 "s-peak.c": () => H.cech.ucl_won_years.includes("2011-12") && /Chelsea won it that year/i.test(cue("s-peak","c").vo),
 "s-peak.d": () => {
   const v = cue("s-peak","d");
   return season("Dida","04/05","saves") === 51 && season("Dida","04/05","cleanSheet") === 8
     && /fifty one saves, eight clean sheets/i.test(v.vo) && /51 SAVES, 8 CS/.test(v.sub);
 },
 "s-peak.e": () => {
   const v = cue("s-peak","e");
   return season("Edwin van der Sar","08/09","cleanSheet") === 7
     && /seven clean sheets/i.test(v.vo) && /7 CS/.test(v.sub);
 },
 // --- clean sheet floors
 "s-clean.b": () => {
   const v = cue("s-clean","b");
   return ucl("Iker Casillas") === 43 && ucl("Víctor Valdés") === 43
     && /forty three each/i.test(v.vo) && /CASILLAS 43/.test(v.sub) && /VALDES 43/.test(v.sub);
 },
 "s-clean.c": () => {
   const v = cue("s-clean","c");
   return ucl("Petr Čech") === 41 && ucl("Gianluigi Buffon") === 40
     && /forty one/i.test(v.vo) && /forty/i.test(v.vo) && /CECH 41/.test(v.sub) && /BUFFON 40/.test(v.sub);
 },
 // The floor must be SAID, not just known. This is the one rule applied to a
 // number that is true but incomplete.
 "s-clean.d": () => {
   const v = cue("s-clean","d");
   return /FLOOR/i.test(D.provider._censored) && /those are floors/i.test(v.vo) && /MINIMUMS/.test(v.sub);
 },
 // --- the trophy count
 "s-ucl.b": () => { const v = cue("s-ucl","b");
   return SH.ucl_won.Casillas === 3 && SH.ucl_won.Valdes === 3
     && /Casillas, three/i.test(v.vo) && /Valdes, three/i.test(v.vo); },
 "s-ucl.c": () => { const v = cue("s-ucl","c");
   return SH.ucl_won["van der Sar"] === 2 && SH.ucl_won.Dida === 2
     && /Van der Sar, two/i.test(v.vo) && /Dida, two/i.test(v.vo); },
 "s-ucl.d": () => { const v = cue("s-ucl","d");
   return SH.ucl_won.Cech === 1 && SH.ucl_won["Julio Cesar"] === 1
     && H.julio_cesar.ucl_won_years[0] === "2009-10"
     && /Cech, one/i.test(v.vo) && /Julio Cesar, one/i.test(v.vo) && /treble/i.test(v.vo); },
 "s-ucl.e": () => SH.ucl_won.Buffon === 0 && /none/i.test(cue("s-ucl","e").vo) && /\b0\b/.test(cue("s-ucl","e").sub),
 // --- the paradox
 "s-buff.a": () => { const v = cue("s-buff","a");
   return SH.ucl_finals_lost.Buffon === 3 && /three finals\. three defeats/i.test(v.vo) && /3 FINALS/.test(v.sub); },
 "s-buff.b": () => H.buffon.ucl_finals_lost.includes("2002-03")
   && /Milan against Juventus/i.test(cue("s-buff","b").vo),
 "s-buff.c": () => /saved three penalties in the 2003 final/i.test(H.dida.the_line.value)
   && /Dida saved three of them/i.test(cue("s-buff","c").vo),
 "s-buff.d": () => {
   const r = JSON.parse(fs.readFileSync(new URL("../data/documented/buffon-casillas.json", import.meta.url)))
     .individual.iffhs_era_rankings;
   const firsts = Object.entries(r).filter(([k]) => !k.startsWith("_")).map(([, v]) => v["1st"]);
   return firsts.length === 3 && firsts.every((x) => x === "Buffon")
     && /first for the decade/i.test(cue("s-buff","d").vo) && /THREE TIMES/.test(cue("s-buff","d").sub);
 },
 // --- country
 "s-country.b": () => { const v = cue("s-country","b"), c = H.casillas.country;
   return c["World Cup"].length === 1 && c.Euro.length === 2
     && /a World Cup and two European Championships/i.test(v.vo); },
 "s-country.c": () => { const v = cue("s-country","c");
   return H.buffon.country["World Cup"].includes("2006") && H.dida.country_verbatim["World Cup"].includes("2002")
     && /Buffon, a World Cup\. Dida, a World Cup/i.test(v.vo); },
 "s-country.d": () => { const v = cue("s-country","d");
   return H.valdes.career_verbatim.caps === 20
     && H.valdes.country_verbatim["World Cup"].length === 1 && H.valdes.country_verbatim.Euro.length === 1
     && /twenty caps/i.test(v.vo) && /20 CAPS/.test(v.sub); },
 // --- verdict. Each line must match the table it claims to summarise.
 "s-verdict.b": () => { const m = Math.max(...Object.values(SH.ucl_won));
   const top = Object.entries(SH.ucl_won).filter(([, v]) => v === m).map(([k]) => k).sort();
   return top.join("/") === "Casillas/Valdes" && /Casillas and Valdes/i.test(cue("s-verdict","b").vo); },
 "s-verdict.c": () => {
   const best = Object.entries(U).map(([n, v]) => [n, Math.max(...Object.values(v.per_season).map((s) => s.saves || 0))])
     .sort((a, b) => b[1] - a[1])[0];
   return best[0] === "Petr Čech" && best[1] === 58 && /Cech/i.test(cue("s-verdict","c").vo);
 },
 // A tie must be SAID to be a tie. The first version of this check asked only
 // whether Casillas was among the leaders, which is true in a tie, so it would
 // have passed a line crowning him alone while the episode had already said the
 // two were level. The check now counts the leaders and requires the sentence to
 // match how many there are.
 "s-verdict.d": () => {
   const max = Math.max(...Object.values(U).map((v) => v.cleanSheets_floor));
   const who = Object.entries(U).filter(([, v]) => v.cleanSheets_floor === max).map(([k]) => k).sort();
   const v = cue("s-verdict","d");
   if (who.length === 1) return new RegExp(who[0].split(" ").pop(), "i").test(v.vo) && !/level|shared|each/i.test(v.vo);
   // Strip accents from BOTH sides. Stripping them from only one turned Valdes
   // into "Valds" and failed a correct line.
   const flat = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
   return /level|shared|both/i.test(v.vo)
     && who.every((n) => new RegExp(flat(n.split(" ").pop()), "i").test(flat(v.vo)))
     && new RegExp(String(max)).test(v.sub);
 },
 "s-verdict.e": () => SH.ucl_won.Buffon === 0 && SH.the_buffon_paradox.status === "CLEARED"
   && /never won it once/i.test(cue("s-verdict","e").vo),
};

const EDITORIAL = new Set(["s-hook.a","s-hook.c","s-ment.a","s-peak.a","s-clean.a","s-ucl.a",
                           "s-country.a","s-verdict.a","s-close.a","s-close.b"]);

let problems = [], checked = 0;
for (const s of N) for (const [cid, vo, sub] of s.c) {
  const key = `${s.id}.${cid}`;
  if (/[-\u2010-\u2015\u2212\u00b7]/.test(sub)) problems.push(`${key}: dash on screen`);
  if (/\bnought\b/i.test(vo)) problems.push(`${key}: says nought, nobody says nought`);
  if (/\bx ?G\b|expected goals|expected assists/i.test(vo + sub)) problems.push(`${key}: xG has no place in this era`);
  if (CLAIMS[key]) { checked++; let ok = false; try { ok = CLAIMS[key](); } catch (e) { problems.push(`${key}: check threw, ${e.message}`); continue; }
    if (!ok) problems.push(`${key}: FAILS its check`); }
  else if (!EDITORIAL.has(key)) problems.push(`${key}: asserts something with no check and is not listed EDITORIAL`);
}
// The episode must end on the question, with nothing after it.
const last = N.at(-1).c.at(-1);
if (!/what would you like me to make next/i.test(last[1])) problems.push("does not end on the question");

console.log(`${checked} claim lines checked, ${EDITORIAL.size} editorial, ${problems.length} problems`);
for (const p of problems) console.log("  FAIL " + p);
process.exit(problems.length ? 1 : 0);
