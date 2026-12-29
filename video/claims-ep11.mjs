// Episode 011, three centre forwards, proved against data/documented/three-strikers.json.
// Runs BEFORE recording.
//
// Two whole classes of error nearly shipped here and both are enforced now:
// a surname match that swept in a DIFFERENT player, and a career total summed
// out of censored top-50 lists.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/three-strikers.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep11.json", import.meta.url)));
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const all = N.map((x) => x.c.map((c) => `${c[1]} ${c[2]}`).join(" ")).join(" ");
const L = d.best_league_season, U = d.best_ucl_season, C = d.computed_from_cache;

const K = {
 "m-club": (() => { const C = d.career_so_far.club;
   return C.Lewandowski.goals === 673 && C.Ibrahimovic.goals === 511 && C.Haaland.goals === 339
     && /six hundred and seventy three/i.test(say["m-club"])
     && /five hundred and eleven/i.test(say["m-club"])
     && /three hundred and thirty nine/i.test(say["m-club"]); })(),

 "m-games": (() => { const C = d.career_so_far.club;
   // The asymmetry is the point: three careers of three different lengths.
   return C.Haaland.apps === 425 && C.Lewandowski.apps === 965
     && C.Haaland.apps * 2 < C.Lewandowski.apps        // "fewer than half" holds
     && /four hundred and twenty five/i.test(say["m-games"])
     && /nine hundred and sixty five/i.test(say["m-games"])
     && /retired/i.test(say["m-games"]); })(),

 "m-intl": (() => { const I = d.career_so_far.international;
   return I.Lewandowski.goals === 92 && I.Ibrahimovic.goals === 62
     && I.Haaland.goals === 68 && I.Haaland.caps === 61
     && I.Haaland.goals > I.Haaland.caps                // the line only works if this is true
     && /sixty eight/i.test(say["m-intl"]) && /sixty one/i.test(say["m-intl"]); })(),

 "c-haaland": L.Haaland.goals === 36 && L.Haaland.appearances === 35
   && L.Haaland.competition === "Premier League" && L.Haaland.season === "22/23"
   && C.premier_league_highest_season.goals === 36
   && C.premier_league_highest_season.player === "Erling Haaland"
   && /thirty six goals in thirty five/i.test(say["c-haaland"])
   && /this century/i.test(say["c-haaland"]),
 "d-zlatan": L.Ibrahimovic.goals === 38 && L.Ibrahimovic.appearances === 31
   && L.Ibrahimovic.competition === "Ligue 1" && L.Ibrahimovic.club === "Paris Saint-Germain"
   && C.ibrahimovic_own_best_league_season.margin === 8
   && /thirty eight goals in thirty one/i.test(say["d-zlatan"])
   && /by eight/i.test(say["d-zlatan"]),
 "e-lewa": L.Lewandowski.goals === 41 && L.Lewandowski.appearances === 29
   && L.Lewandowski.competition === "Bundesliga" && L.Lewandowski.season === "20/21"
   && C.bundesliga_highest_season.goals === 41
   && /forty one goals in twenty nine/i.test(say["e-lewa"])
   && /this century/i.test(say["e-lewa"]),
 "f-rate": L.Haaland.minutesPerGoal === 77 && L.Ibrahimovic.minutesPerGoal === 67
   && L.Lewandowski.minutesPerGoal === 60
   && /seventy seven/i.test(say["f-rate"]) && /sixty seven/i.test(say["f-rate"])
   && /sixty\./i.test(say["f-rate"]),
 "g-ucl": U.Ibrahimovic.goals === 10 && U.Ibrahimovic.appearances === 8
   && U.Haaland.goals === 12 && U.Haaland.appearances === 11
   && U.Lewandowski.goals === 15 && U.Lewandowski.appearances === 10
   && U.Lewandowski.minutesPerGoal === 59
   && /fifteen in ten/i.test(say["g-ucl"]) && /fifty nine minutes/i.test(say["g-ucl"]),
 "h-lewa": L.Lewandowski.goals > L.Ibrahimovic.goals && L.Lewandowski.goals > L.Haaland.goals
   && U.Lewandowski.goals > U.Haaland.goals && U.Lewandowski.goals > U.Ibrahimovic.goals,
 "i-zlatan": d.leagues_scored_in.Ibrahimovic.length === 4
   && d.leagues_scored_in.Haaland.length === 2 && d.leagues_scored_in.Lewandowski.length === 2
   && /big five|big 5/i.test(say["i-zlatan"]),
 "j-caveat": new Set([L.Haaland.competition, L.Ibrahimovic.competition, L.Lewandowski.competition]).size === 3
   && /three different/i.test(say["j-caveat"]),
};

const EXTRA = {
 "every figure comes from a player ID, not a surname": () => {
   if (!/Player ID, never surname/i.test(d._matched_on)) return "the record dropped the rule";
   for (const n of ["Mariusz", "Arijon"])
     if (!new RegExp(n, "i").test(d._matched_on)) return `${n} is no longer named`;
   return null;
 },
 "every career figure comes from the published table, not the censored lists": () => {
   // The ban was never on aggregates as such. It was on aggregates summed from
   // the provider's top fifty lists, where a season a man did not place in is
   // simply absent, so the sum is a FLOOR. Figures read off a published career
   // statistics table are a different thing and are allowed. So: collect every
   // number that appears in a career sentence and require each to be one we
   // actually hold in career_so_far.
   const C = d.career_so_far;
   if (!C) return "the career record is missing";
   const allowed = new Set();
   for (const who of Object.keys(C.club)) {
     allowed.add(C.club[who].apps); allowed.add(C.club[who].goals);
     allowed.add(C.international[who].caps); allowed.add(C.international[who].goals);
   }
   allowed.add(2023); allowed.add(26);   // the retirement year and Haaland's age
   const W = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,
              eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,
              seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,
              fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
   const words = (t) => {            // "six hundred and seventy three" -> 673
     const out = []; let cur = 0, any = false;
     for (const tok of t.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/)) {
       if (tok === "hundred") { cur = (cur || 1) * 100; any = true; }
       else if (tok === "and") { /* keep going */ }
       else if (W[tok] !== undefined) { cur += W[tok]; any = true; }
       else { if (any) out.push(cur); cur = 0; any = false; }
     }
     if (any) out.push(cur);
     return out;
   };
   const YEAR = /twenty (twenty|nineteen|eighteen|seventeen|sixteen|fifteen) (one|two|three|four|five|six|seven|eight|nine)/gi;
   // Scene level, not cue level. The keyword can sit in one cue while the
   // figure sits in the next: "For their countries..." then "Haaland, sixty
   // eight." A per cue gate skipped the second and let an unheld on screen
   // number through.
   const KEY = /\bcareer|club goals|for their countries|retired|games to\b/i;
   for (const x of N) {
    if (!x.c.some(([, v]) => KEY.test(v))) continue;
    for (const [cid, vo, sub] of x.c) {
     // "retired in twenty twenty three" is the year 2023, not 20 + 20 + 3.
     const scan = vo.replace(YEAR, " YEAR ");
     for (const v of words(scan)) {
       if (v >= 10 && !allowed.has(v))
         return `${x.id}.${cid} says ${v}, which is in no career_so_far figure`;
     }
     for (const m of String(sub).matchAll(/\b(\d{2,})\b/g)) {
       if (!allowed.has(Number(m[1])))
         return `${x.id}.${cid} shows ${m[1]}, which is in no career_so_far figure`;
     }
    }
   }
   if (!/FLOOR, not a career total/i.test(d._no_career_totals)) return "the record dropped the warning";
   if (!/NOT summed from the provider/i.test(C._not_from_the_provider ?? ""))
     return "the career record dropped its provenance note";
   return null;
 },
 "the career verdict names both winners the owner asked for": () => {
   const end = (say["k-verdict"] ?? "").toLowerCase();
   if (!/most goals,\s*lewandowski/i.test(end)) return "the goals verdict does not go to Lewandowski";
   if (!/most places,\s*ibrahimovic/i.test(end)) return "the places verdict does not go to Ibrahimovic";
   if (!/^\s*so,/i.test(say["k-verdict"] ?? "")) return "the conclusion is not signalled as one";
   return null;
 },
 "the leagues are places, not different jobs": () => {
   // The owner's correction: scoring goals is one job wherever you do it.
   if (/different jobs?\b/i.test(all)) return "a line still calls the leagues different jobs";
   return null;
 },
 "a record claim is bounded to what we checked": () => {
   if (/\b(all time|ever recorded|the most ever|an? .{0,20}record)\b/i.test(all))
     return "an unbounded record claim appears; we verified 27 cached seasons, which is this century";
   return null;
 },
 "the four leagues claim carries big five": () => {
   for (const sent of all.split(/(?<=[.?!])\s+/)) {
     if (!/\bfour\b|\b4\b/.test(sent)) continue;
     if (!/leagues?/i.test(sent)) continue;
     if (!/big (five|5)/i.test(sent)) return `a four leagues line omits big five: ${sent.trim().slice(0, 60)}`;
   }
   return null;
 },
 "the three leagues being different is said out loud": () => {
   // Not just the phrase: the caveat has to NAME the leagues, and nothing
   // anywhere may claim they are equivalent. The first version passed when
   // the naming line was replaced, because "three different" survived in the
   // cue next to it.
   const c = say["j-caveat"] ?? "";
   if (!/three different/i.test(c)) return "the caveat was cut";
   const named = ["premier league", "bundesliga", "ligue"].filter((x) => c.toLowerCase().includes(x));
   if (named.length < 3) return `the caveat names only ${named.length} of the three leagues`;
   if (/(leagues?|three)[^.]{0,40}(the same|equivalent|interchangeable|no different)/i.test(all))
     return "a line claims the leagues are equivalent";
   const order = N.map((x) => x.id);
   if (order.indexOf("j-caveat") > order.indexOf("l-close")) return "the caveat runs after the close";
   return null;
 },
 "no era bound metric is compared across the three": () => {
   if (/(expected goals|\bxG\b|big chances missed|touches in|shots on target)/i.test(all))
     return "a metric that does not exist for Ibrahimovic's early years is compared";
   return null;
 },
 "the physique line matches the pinned heights": () => {
   // The opener first said all three were "almost identical in physique".
   // Wikipedia puts Haaland and Ibrahimovic both at 1.95m and Lewandowski at
   // 1.86m, so two are identical and the third is not. Weight is unsayable:
   // Haaland's own listed range spans 7kg across databases.
   const h = d.physique?.heights_m ?? {};
   if (h.Haaland !== 1.95 || h.Ibrahimovic !== 1.95 || h.Lewandowski !== 1.86)
     return "the pinned heights changed; re-check the opener";
   if (/almost identical in physique|all three are.{0,20}identical/i.test(all))
     return "the opener claims all three share a physique, which the heights contradict";
   if (/\bweigh|\bkg\b|kilo/i.test(all)) return "a weight appears and no weight is sourced";
   // The owner's instruction: the heights are research, not screen content.
   // They stay in the documented record and never reach a frame or a line.
   if (/centimetre|\bcm\b|\bmetres?\b|\b1\.\d\d ?m\b|taller|shorter/i.test(all))
     return "a height reached the script, and the owner asked for none";
   return null;
 },
 "a season is spoken in full, never as a bare pair of years": () => {
   // The owner asked for "twenty twenty two, twenty twenty three", not
   // "twenty two, twenty three", which reads as two ages rather than a season.
   const SHORT = /\b(twenty|fifteen|sixteen|seventeen|eighteen|nineteen) (one|two|three|four|five|six|seven|eight|nine)\b(?!ty)/i;
   for (const x of N) for (const [cid, vo] of x.c) {
     if (!/season|,/.test(vo)) continue;
     const m = vo.match(SHORT);
     if (m && !/twenty twenty|twenty fifteen|twenty sixteen|twenty seventeen|twenty eighteen|twenty nineteen/i.test(vo))
       return `${x.id}.${cid} says "${m[0]}" rather than the full year`;
   }
   return null;
 },
 "the opener's two questions are both answered by name": () => {
   const open = (say["a-hook"] ?? "").toLowerCase();
   const end = (say["k-verdict"] ?? "").toLowerCase();
   if (open.includes("highest peak") && !end.includes("highest peak"))
     return "the opener asks for the highest peak and the verdict never says it";
   if (open.includes("best career") && !end.includes("best career"))
     return "the opener asks for the best career and the verdict never says it";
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

const EDITORIAL = ["m-career", "a-hook", "b-rules", "k-verdict", "l-close"];
let bad = 0;
for (const { id } of N) {
  if (id in K) { if (!K[id]) { bad++; console.log("FAIL", id); } }
  else if (!EDITORIAL.includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [n, fn] of Object.entries(EXTRA)) { const w = fn(); if (w) { bad++; console.log("FAIL", n, "->", w); } }
console.log(`${Object.keys(K).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
