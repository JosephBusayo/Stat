// Episode 009, three Bible matchups, proved against data/documented/bible-matchups.json.
// Runs BEFORE recording.
//
// This episode's danger is not a wrong number, it is a RIGHT number sitting
// beside an invented one in the same typeface. The ratings are opinion and
// must stay words.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/bible-matchups.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep9.json", import.meta.url)));
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const all = N.map((x) => x.c.map((c) => `${c[1]} ${c[2]}`).join(" ")).join(" ");
const G = d.goliath, T = d.three_mighty_men, S = d.samson, M = d.matchups;
const has = (ref, s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(ref);

const K = {
 "b-goliath": G.facts.height === "six cubits and a span"
   && has(G.text, "six cubits and a span") && has(G.text, "five thousand shekels of brass")
   && has(G.text, "six hundred shekels of iron") && has(G.text, "one bearing a shield went before him")
   && /six cubits and a span/i.test(say["b-goliath"])
   && /no height in feet/i.test(say["b-goliath"]),
 "c-three": T.men[0].number === 800 && has(T.text, "eight hundred, whom he slew at one time")
   && has(d.conflict_text["1 Chronicles 11:11"], "three hundred slain by him at one time")
   && /eight hundred/i.test(say["c-three"]) && /three hundred/i.test(say["c-three"])
   && /disagree/i.test(say["c-three"]),
 "d-eleazar": has(T.text, "his hand clave unto the sword")
   && has(T.text, "the people returned after him only to spoil")
   && /clave unto the sword/i.test(say["d-eleazar"]),
 "e-shammah": has(T.text, "full of lentiles") && has(T.text, "the people fled from the Philistines")
   && /lentils/i.test(say["e-shammah"]),
 "f-samson": S.jawbone.number === 1000 && has(S.jawbone.text, "slew a thousand men")
   && has(S.lion.text, "he had nothing in his hand") && has(S.gates.text, "bar and all")
   && has(S.jawbone.text, "the Spirit of the LORD came mightily upon him")
   && /nothing in his hand/i.test(say["f-samson"]) && /Spirit of the Lord/i.test(say["f-samson"]),
 "g-fight1": M[0].difficulty === "LOW" && /difficulty, low/i.test(say["g-fight1"]),
 "h-fight2": M[1].difficulty === "MID" && /difficulty, medium/i.test(say["h-fight2"]),
 "i-fight3": M[2].difficulty === "EXTREME" && /difficulty, extreme/i.test(say["i-fight3"])
   && S.death.number === 3000 && has(S.death.text, "about three thousand men and women")
   && /three thousand people on that roof/i.test(say["i-fight3"]),
 "j-caveat": has(S.jawbone.text, "Spirit of the LORD") && /Spirit came upon/i.test(say["j-caveat"]),
 "k-note": /only an opinion/i.test(say["k-note"]),
};

const EXTRA = {
 "the cubits are never converted to feet": () => {
   if (/\b(feet|foot|ft|inches|metres|meters|\d+\s*'\s*\d)/i.test(all.replace(/no height in feet/gi, "")))
     return "a height in feet appears and the text gives none";
   return null;
 },
 "the 800 against 300 conflict is named, not resolved": () => {
   if (!/both are scripture/i.test(say["c-three"])) return "the conflict is stated without saying both are scripture";
   if (/(actually|really|the correct|should be)\s+(eight|three) hundred/i.test(all)) return "a line picks a side";
   return null;
 },
 "no difficulty is given as a score, a number or a bar": () => {
   if (/(power|strength|rating|score)[^.]{0,20}\b\d/i.test(all)) return "a rating carries a number";
   if (/\b\d+\s*(out of|\/)\s*\d+/.test(all)) return "a score out of something appears";
   for (const m of M) if (!/^(LOW|MID|EXTREME)$/.test(m.difficulty)) return `matchup ${m.n} is not a word`;
   return null;
 },
 "Samson is never said to have killed exactly three thousand": () => {
   if (/(killed|slew)[^.]{0,30}three thousand/i.test(all))
     return "the text says the house fell on them, not that he killed all three thousand";
   return null;
 },
 "the opinion is labelled out loud before the episode ends": () => {
   if (!/the difficulty ratings are mine/i.test(say["k-note"])) return "the disclaimer was cut";
   const order = N.map((x) => x.id);
   if (order.indexOf("k-note") < order.indexOf("i-fight3")) return "the disclaimer runs before the fights";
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

const EDITORIAL = ["a-hook", "l-close"];
let bad = 0;
for (const { id } of N) {
  if (id in K) { if (!K[id]) { bad++; console.log("FAIL", id); } }
  else if (!EDITORIAL.includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [n, fn] of Object.entries(EXTRA)) { const w = fn(); if (w) { bad++; console.log("FAIL", n, "->", w); } }
console.log(`${Object.keys(K).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
