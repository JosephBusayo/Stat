// Every checkable line of episode 006 against data/documented/hazard-salah.json.
//
// Run BEFORE recording. Recording is the step that costs characters and makes
// an error permanent in the timings of everything after it.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/hazard-salah.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep6.json", import.meta.url)));
const h = d.hazard["1819"], h2 = d.hazard["1415"], s = d.salah["2425"], s2 = d.salah["1718"];
const V = d.verified_2026_12_29;
const ga = (x) => x.goals + x.assists, pct = (x) => Math.round(100 * ga(x) / x.teamGoals);

// Every scene's spoken words and its captions, so a check can read what is
// actually said rather than what the data happens to hold.
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const cap = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[2]).join(" ")]));

const C = {
 "f-goals": h.goals === 16 && s.goals === 29 && h.goals - h.pens === 12 && s.goals - s.pens === 20,
 "g-assists": h.assists === 15 && s.assists === 18,
 "h-share": pct(h) === 49 && pct(s) === 55 && ga(s) === 47,
 "i-drib": s.dribbles === 54 && h.dribbles === 139,
 "j-touch": h.touches - s.touches > 800 && h.min < s.min && h.box === 240 && s.box === 393,
 "k-chance": h.chances === 98 && s.chances === 89 && s.big === 27 && h.big === 18,
 "l-haz2": h2.goals === 14 && h2.assists === 9 && h2.dribbles === 180,
 "m-sal2": s2.goals === 32 && s2.assists === 10 && s2.dribbles === 77,
 "n-total": ga(h) + ga(h2) === 54 && ga(s) + ga(s2) === 89 && (h.apps + h2.apps) - (s.apps + s2.apps) === 1,
 "o-twist": ga(h2) === 23 && ga(h) === 31 && h2.awards === 3 && h.awards === 0 && s.awards === 3 && s2.awards === 3,
 "r-watch": h2.passes === 1926 && s2.passes === 726,
 "s-without": d.hazard["1516"].goals === 4 && d.hazard["1516"].chelseaFinish === 10 && d.liverpool1718.firmino + d.liverpool1718.mane === 25,
};

// Claims the handover left unsourced. Each is now read from a primary source,
// and each check reads the SENTENCE as well as the number, because a number
// can be right while the sentence around it is wrong. That is how three false
// lines shipped on this channel before.
const EXTRA = {
 "o-twist: Hazard really won none of the three in 2018/19": () => {
   const a = V.awards["2018-19"];
   if (a.hazard_won !== 0) return "data says he won some";
   for (const k of ["PFA", "FWA", "PLPOTS"])
     if (a[k] === "Eden Hazard") return `${k} 2018/19 is recorded as Hazard`;
   if (!/won none of them/i.test(say["o-twist"])) return "the line no longer says he won none";
   return null;
 },
 "o-twist: all three really went to Hazard in 2014/15 and Salah both times": () => {
   const y = V.awards;
   if (y["2014-15"].hazard_won !== 3) return "2014/15 is not a clean sweep in the data";
   if (y["2017-18"].salah_won !== 3 || y["2024-25"].salah_won !== 3) return "Salah did not sweep both";
   return null;
 },
 "l-haz2: second most on record is sourced, not asserted": () => {
   const r = V.hazard_1415_dribbles_rank;
   if (r.value !== h2.dribbles) return "rank block and season block disagree on 180";
   if (r.rank !== 2) return `source puts it ${r.rank}, not second`;
   if (!/premierleague\.com/.test(r.source)) return "no primary source recorded";
   if (!/only one season on record beats it/i.test(say["l-haz2"]))
     return "the line no longer makes the claim the source backs";
   return null;
 },
 "h-share: 47 is JOINT, and is never called outright": () => {
   if (!V.salah_2425_47_joint.joint) return "data no longer calls it joint";
   for (const id of Object.keys(say)) {
     const t = `${say[id]} ${cap[id]}`;
     if (/\b47\b|forty seven/i.test(t) && /\b(outright|the record|a record|all ?time record)\b/i.test(t)
         && !/joint/i.test(t))
       return `${id} calls 47 an outright record`;
   }
   if (!/joint most ever/i.test(say["h-share"])) return "the line no longer says joint";
   return null;
 },
 "no dash of any kind reaches a caption": () => {
   for (const x of N) for (const [cid, , sub] of x.c)
     if (/[-\u2010-\u2015\u2212\u00B7]/.test(sub)) return `${x.id}.${cid}: ${sub}`;
   return null;
 },
 "every cue has a caption and a voice line": () => {
   for (const x of N) for (const [cid, vo, sub] of x.c)
     if (!vo?.trim() || !sub?.trim()) return `${x.id}.${cid} is missing one of them`;
   return null;
 },
};

const SOURCED = ["b-long"], EDITORIAL = ["a-hook","c-title","d-rules","e-best","p-verdict","t-last","q-close"];
let bad = 0;
for (const { id } of N) {
  if (id in C) { if (!C[id]) { bad++; console.log("FAIL", id); } }
  else if (![...SOURCED, ...EDITORIAL].includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [name, fn] of Object.entries(EXTRA)) {
  const why = fn();
  if (why) { bad++; console.log("FAIL", name, "->", why); }
}
console.log(`${Object.keys(C).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
