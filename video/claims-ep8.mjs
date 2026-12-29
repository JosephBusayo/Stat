// Episode 008, the Galacticos against prime Barcelona, proved against
// data/documented/galacticos-barca.json. Runs BEFORE recording.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/galacticos-barca.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep8.json", import.meta.url)));
const P = d.passing, S = d.scoring, CL = d.clasico;
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const all = N.map((x) => x.c.map((c) => `${c[1]} ${c[2]}`).join(" ")).join(" ");

const K = {
 "b-streak": CL.barca_streak.wins === 5 && /2008/.test(CL.barca_streak.from) && /2010/.test(CL.barca_streak.to),
 "c-scores": CL.scorelines.some((s) => s.result === "Real Madrid 2-6 Barcelona")
             && CL.scorelines.some((s) => s.result === "Barcelona 5-0 Real Madrid"),
 "e-xavi": P.Xavi.accuratePasses === 4359 && P.Xavi.perGame === 99 && Math.round(P.Xavi.pct) === 93
           && P.Xavi.seasons.length === 4
           && /four thousand three hundred and fifty nine/i.test(say["e-xavi"])
           && /ninety nine a game/i.test(say["e-xavi"]),
 // These read the SENTENCE as well as the value. The first pass said "thirty
 // more passes" when the gap is 31, and "eighty eight percent" for 88.5, and a
 // check that only looked at the data waved both through.
 "f-alonso": P["Xabi Alonso"].perGame === 68
             && say["f-alonso"].includes("Sixty eight a game")
             && P.Xavi.perGame - P["Xabi Alonso"].perGame === 31
             && /thirty one more passes/i.test(say["f-alonso"])
             && P["Xabi Alonso"].pct > 88 && P["Xabi Alonso"].pct < 89
             && /just under eighty nine/i.test(say["f-alonso"]),
 "g-trio": P["Sergio Busquets"].perGame === 75 && P["Andrés Iniesta"].perGame === 63
           && P["Sami Khedira"].perGame === 45,
 "i-stars": S["Lionel Messi"].goals === 34 && S["Cristiano Ronaldo"].goals === 23
            && Object.keys(S["Lionel Messi"].bySeason).length === 3,
 "j-cups": d.trophies.barcelona_2009.length === 3
           && d.trophies.barcelona_2009.includes("UEFA Champions League")
           && d.trophies.barcelona_2011.includes("UEFA Champions League"),
 "l-end": d.trophies.real_madrid_2018.includes("UEFA Champions League"),
};

const EXTRA = {
 "the five game run is called Barcelona's own, never the fixture record": () => {
   if (!/NOT the fixture record/i.test(CL.barca_streak._scope)) return "the scope note was removed";
   if (/(record|longest)[^.]{0,30}(in the fixture|ever)[^.]{0,20}(all time)/i.test(all)) return "a line overclaims it";
   if (!/their longest run/i.test(say["b-streak"])) return "the line stopped saying it was theirs";
   return null;
 },
 "Messi against Ronaldo is the three shared seasons, said out loud": () => {
   if (Object.keys(S["Lionel Messi"].bySeason).length !== 3) return "the data is no longer three seasons";
   if (!/three seasons|3 seasons/i.test(say["i-stars"])) return "the line stopped saying how many seasons";
   return null;
 },
 "Kroos and Modric never appear in the Guardiola era passage": () => {
   for (const id of ["b-streak", "c-scores", "e-xavi", "f-alonso", "g-trio", "h-point", "i-stars", "j-cups"])
     if (/kroos|modric/i.test(say[id] ?? "")) return `${id} puts a 2014 signing in a 2010 passage`;
   return null;
 },
 "no transfer fee or squad cost reaches the screen": () => {
   if (/million|billion|[£$€]\s?\d/i.test(all)) return "a money figure appears and none is sourced";
   return null;
 },
 "no squad total is presented from censored lists": () => {
   if (/(barcelona|madrid)[^.]{0,30}(squad|team)[^.]{0,20}(total|combined|altogether)/i.test(all))
     return "a team aggregate appears; the lists are top fifty placings";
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

const EDITORIAL = ["a-hook", "d-why", "h-point", "k-answer", "m-verdict", "n-close"];
let bad = 0;
for (const { id } of N) {
  if (id in K) { if (!K[id]) { bad++; console.log("FAIL", id); } }
  else if (!EDITORIAL.includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [n, fn] of Object.entries(EXTRA)) { const w = fn(); if (w) { bad++; console.log("FAIL", n, "->", w); } }
console.log(`${Object.keys(K).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
