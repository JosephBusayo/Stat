// Episode 010, Van Basten, proved against data/documented/van-basten.json.
// Runs BEFORE recording.
//
// This episode's whole ending is that somebody inflated his record. An
// inflated figure of our own would end the episode, so the checker is strict
// about the three the viral card gets wrong and about the two ages.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/van-basten.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep10.json", import.meta.url)));
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const all = N.map((x) => x.c.map((c) => `${c[1]} ${c[2]}`).join(" ")).join(" ");
const H = d.honours_as_published, R = d.the_retirement, P = d.provider.serie_a_1991_92;
const CARD = d.the_viral_card.claims_and_truth;

const K = {
 "a-hook": H.ballon_dor.length === 3 && H.ballon_dor.at(-1) === "1992"
   && R.last_match_age === 28 && /nineteen ninety two/i.test(say["a-hook"])
   && /twenty eight/i.test(say["a-hook"]),
 "b-more": H.european_cup.length === 2 && H.euros.length === 1
   && H.eredivisie_top_scorer.length === 4
   && H.eredivisie_top_scorer.join() === "1983-84,1984-85,1985-86,1986-87"
   && /four years running/i.test(say["b-more"]),
 "c-reveal": d.identity.name === "Marco van Basten" && /Ajax/.test(d.identity.clubs)
   && /Marco van Basten/.test(say["c-reveal"]),
 "d-ballon": H.ballon_dor.join() === "1988,1989,1992"
   && H.fifa_world_player_of_the_year.join() === "1992"
   && H.uefa_best_player_of_the_year.length === 3,
 "e-goals": P.goals === 25 && P.appearances === 31 && Math.round(P.scoringFrequency) === 107
   && /1st of 50/.test(P.rank_goals) && H.european_golden_boot?.length >= 1
   && /twenty five goals in thirty one/i.test(say["e-goals"])
   && /hundred and seven minutes/i.test(say["e-goals"]),
 "f-stop": /1993/.test(R.last_match) && /86th minute/.test(R.last_match)
   && /Marseille 1/.test(R.last_match) && /eighty sixth minute/i.test(say["f-stop"]),
 "g-two-years": /two whole years/.test(R.verbatim_2) && /17 August 1995/.test(R.retirement_announced)
   && R.retirement_age === 30 && /seventeenth of August/i.test(say["g-two-years"]),
 "h-ages": R.last_match_age === 28 && R.retirement_age === 30
   && /1993-94/.test(R.missed)
   && /last game at twenty eight/i.test(say["h-ages"]) && /retired at thirty/i.test(say["h-ages"]),
 "i-card": /13,000 likes/.test(d.the_viral_card._what) && /around thirteen thousand/i.test(say["i-card"]),
 "j-wrong": H.eredivisie.length === 3 && H.serie_a.length === 4 && H.european_cup.length === 2
   && /WRONG, it is 3/.test(CARD["4x Dutch League Champion"])
   && /WRONG, it is 4/.test(CARD["5x Italian League Champion"])
   && /WRONG, it is 2/.test(CARD["3x Champions League"]),
 "k-numbers": /NOT SOURCED/.test(CARD["308 Goals & 91 Assists in 431 Matches"])
   && /over 300 goals/i.test(CARD["308 Goals & 91 Assists in 431 Matches"])
   && /over three hundred goals/i.test(say["k-numbers"]),
};

const EXTRA = {
 "no age is given for the third Ballon d'Or": () => {
   if (!/NOT STATED/.test(R.AGE_AT_THIRD_BALLON_DOR ?? "")) return "the record no longer forbids it";
   // Sentence by sentence, because "won three Ballon d'Ors and stopped at
   // twenty eight" is fine: 28 is the sourced last match age. What is banned
   // is an age attached to the WINNING.
   for (const sent of all.split(/(?<=[.?!])\s+/)) {
     if (!/ballon d'or/i.test(sent)) continue;
     if (!/\b(at|aged)\s+(twenty|thirty|\d)/i.test(sent)) continue;
     if (/\b(stopped|retired|played|final|last match|never played)\b/i.test(sent)) continue;
     return `a line gives an age at the award and we hold only the year: ${sent.trim().slice(0, 70)}`;
   }
   return null;
 },
 "the two retirement ages are both given and distinguished": () => {
   if (!/twenty eight/i.test(say["h-ages"]) || !/thirty/i.test(say["h-ages"]))
     return "one of the two ages is missing";
   if (!/both are right/i.test(say["h-ages"])) return "the line stopped saying both are correct";
   if (/retired at twenty eight|retired at 28/i.test(all)) return "a line says he retired at 28";
   return null;
 },
 "the card's unsourced goal and assist totals are never repeated": () => {
   for (const n of ["308", "91 assists", "431"])
     if (new RegExp(n, "i").test(all)) return `the unsourced figure ${n} appears`;
   return null;
 },
 "we never claim nobody recorded assists in that era": () => {
   if (/nobody (was )?(keeping|recording|kept|recorded) assists/i.test(all))
     return "too strong: the provider returns an assists category back to the 1960s, it is merely unreliable";
   return null;
 },
 "no projected or imagined figure for the career he did not have": () => {
   if (/(would have|could have|might have)[^.]{0,40}\b\d/i.test(all))
     return "a projected number appears; speculation must stay in words";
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

const EDITORIAL = ["l-point", "m-close"];
let bad = 0;
for (const { id } of N) {
  if (id in K) { if (!K[id]) { bad++; console.log("FAIL", id); } }
  else if (!EDITORIAL.includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [n, fn] of Object.entries(EXTRA)) { const w = fn(); if (w) { bad++; console.log("FAIL", n, "->", w); } }
console.log(`${Object.keys(K).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
