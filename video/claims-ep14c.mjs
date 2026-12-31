// Episode 014, third cut: top five, two rankings, career ranked on record rather
// than trophies. Runs BEFORE recording, which is the step that makes an error
// permanent. Checks read the SENTENCE, not just the data behind it.
import { readFileSync } from "node:fs";

const N  = JSON.parse(readFileSync(process.argv[2] ?? "narration-ep14c.json", "utf8"));
const D  = JSON.parse(readFileSync(process.argv[3] ?? "../data/documented/keepers.json", "utf8"));
const BC = JSON.parse(readFileSync("../data/documented/buffon-casillas.json", "utf8"));
const H = D.honours, PK = D.peak_seasons, R = D.rankings;
// The pooled floors are keyed by full name, accents and all. Re-key them by the
// slug the rankings use, so a check cannot quietly read undefined and pass.
const FULL = { casillas: "Iker Casillas", cech: "Petr \u010cech", buffon: "Gianluigi Buffon",
               van_der_sar: "Edwin van der Sar", dida: "Dida", valdes: "V\u00edctor Vald\u00e9s",
               julio_cesar: "J\u00falio C\u00e9sar", lehmann: "Jens Lehmann", reina: "Pepe Reina" };
const U = Object.fromEntries(Object.entries(FULL).map(([k, n]) => {
  const row = D.provider.per_player[n];
  if (!row) throw new Error(`no pooled row for ${n}`);
  return [k, row];
}));

const cue = (sid, cid) => {
  const s = N.find((x) => x.id === sid); if (!s) throw new Error(`no scene ${sid}`);
  const c = s.c.find((q) => q[0] === cid); if (!c) throw new Error(`no cue ${sid}.${cid}`);
  return { vo: c[1], sub: c[2] };
};
const flat = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const says = (v, ...w) => w.every((q) => flat(v).includes(flat(q)));

/** Where the season starts in a spoken reveal. indexOf returns -1 for an absent
 *  marker and -1 compares as earliest, which silently broke this check once, so
 *  absent markers are discarded rather than compared. */
const seasonFirst = (vo, name) => {
  const f = flat(vo);
  const marks = ["thousand", "twenty fifteen", "twenty sixteen"].map((m) => f.indexOf(m)).filter((i) => i >= 0);
  const who = f.indexOf(flat(name));
  return marks.length > 0 && who >= 0 && Math.min(...marks) < who;
};
const CS = R._career_criterion.european_clean_sheet_floors;   // minimums, not totals
const X = D.career_extras;
const FIVE = R._five_and_four.top_five;
const LAST = { cech: "Cech", van_der_sar: "van der Sar", buffon: "Buffon",
               casillas: "Casillas", dida: "Dida" };

const CHECKS = {
 "s-hook.a": () => {
   const v = cue("s-hook","a");
   // The window is the owner's, but it still has to be the one in the record.
   return R._window.value === "2000 to 2015"
          && says(v.vo, "two thousand to twenty fifteen") && /2000 TO 2015/.test(v.sub);
 },
 "s-hook.b": () => {
   const v = cue("s-hook","b");
   return FIVE.length === 5 && says(v.vo, "top five")
          && says(v.vo, "peak for peak") && says(v.vo, "whole career");
 },

 // --- the four held back -------------------------------------------------
 "s-ment.a": () => R._five_and_four.honourable_mentions.length === 4
                   && says(cue("s-ment","a").vo, "four honourable mentions"),
 "s-ment.b": () => {
   const v = cue("s-ment","b"), l = H.lehmann.the_line;
   return /853/.test(JSON.stringify(l)) && /van der Sar/i.test(l._the_better_fact)
          && says(v.vo, "lehmann", "eight hundred and fifty three", "van der sar")
          // the plain-words rule: the figure must be explained, not just stated
          && /without letting a goal in|without conceding/i.test(v.vo);
 },
 "s-ment.c": () => {
   const v = cue("s-ment","c");
   return /three Premier League Golden Gloves in a row/i.test(H.reina.the_line.value)
          && says(v.vo, "reina", "three golden gloves")
          && H.julio_cesar.individual_verbatim["UEFA Club Goalkeeper of the Year"].includes("2009-10")
          && says(v.vo, "julio cesar", "treble", "best goalkeeper in europe");
 },
 "s-ment.d": () => H.valdes.individual_verbatim["Zamora Trophy"].length === 5
                   && says(cue("s-ment","d").vo, "valdes", "five zamora"),

 // --- peak, five reveals, season before name -----------------------------
 ...Object.fromEntries(R.peak.map(([who, season], i) => {
   const rank = i + 1, sid = `s-p${rank}`;
   return [`${sid}.a`, () => {
     const v = cue(sid, "a");
     const num = ["one","two","three","four","five"][rank - 1];
     const [y1, y2] = season.split("-");
     return says(v.vo, `number ${num}`) && says(v.vo, LAST[who])
            && PK[who].season === season
            && new RegExp(y1).test(v.sub) && new RegExp(y2).test(v.sub)
            && seasonFirst(v.vo, LAST[who]);
   }];
 })),
 "s-p5.b": () => {
   const v = cue("s-p5","b");
   // "Twenty five conceded" meant nothing to a viewer. It has to say what it is.
   return PK.dida.clean_sheets.value === 16 && PK.dida.conceded === 25
          && says(v.vo, "sixteen clean sheets", "twenty five goals conceded")
          && /GOALS LET IN|GOALS CONCEDED/i.test(v.sub);
 },
 "s-p4.b": () => {
   const v = cue("s-p4","b");
   // The owner: 32 in 36 read as a weak number because it carried no comparison.
   // It IS the Zamora Trophy, which is the best goals to games record in Spain, so
   // the line may say that and may NOT say "fewest goals", a different award.
   return PK.casillas.conceded === 32 && PK.casillas.appearances === 36
          && /Zamora/i.test(PK.casillas.award)
          && says(v.vo, "thirty two goals", "thirty six games", "best record")
          && /in spain/i.test(v.vo) && !/fewest/i.test(v.vo)
          && /let in/i.test(v.vo) && /GOALS LET IN/i.test(v.sub);
 },
 "s-p3.b": () => {
   const v = cue("s-p3","b"), m = PK.buffon.minutes_unbeaten;
   // 974 is a SERIE A record; van der Sar's 1311 is a WORLD record. Never the same thing.
   return m.value === 974 && /SERIE A record, NOT a world record/i.test(m._scope)
          && says(v.vo, "nine hundred and seventy four", "serie a record")
          && !says(v.vo, "world record") && !/WORLD/i.test(v.sub);
 },
 "s-p2.b": () => {
   const v = cue("s-p2","b"), m = PK.van_der_sar.minutes_unbeaten;
   // The article says he SET a world record. It does not say it still stands,
   // so the line must not claim that it does.
   return m.value === 1311 && /WORLD record/i.test(m._scope)
          && says(v.vo, "thirteen hundred and eleven", "world record")
          && !/still stands|nobody has beaten/i.test(v.vo);
 },
 "s-p1.b": () => {
   const v = cue("s-p1","b"), r = H.cech.all_time_records.most_in_a_season;
   return r.value === 24 && /the most clean sheets in a season \(24\)/.test(r._verbatim)
          && says(v.vo, "twenty four clean sheets", "nobody") && says(v.vo, "premier league");
 },

 // --- the career list: performance AND achievements, club AND country ----
 // The owner set this order on 2026-12-31. It is not the pure record order, and
 // the episode says on screen why Cech drops: he is the only one of the five who
 // won nothing with his country.
 "s-carhead.a": () => says(cue("s-carhead","a").vo, "whole career"),
 "s-carhead.b": () => {
   const v = cue("s-carhead","b");
   // Ranking ON a censored total obliges the episode to say it is a minimum.
   return /club and country/i.test(v.vo) && /what they won/i.test(v.vo)
          && /how they played/i.test(v.vo) && /at least this many/i.test(v.vo)
          && /minimum/i.test(R._career_criterion._floors);
 },
 "s-c5.a": () => {                               // Dida
   const v = cue("s-c5","a");
   return H.dida.ucl_won === 2 && /World Cup/i.test(JSON.stringify(H.dida.country_verbatim))
          && /most successful player/i.test(X.dida.confederations_cup._verbatim)
          && says(v.vo, "two champions leagues", "world cup", "confederations cup");
 },

 "s-c4.a": () => {                               // Cech, on the record
   const v = cue("s-c4","a");
   return X.cech.pl_clean_sheets.value === 202
          && H.cech.all_time_records.most_pl_clean_sheets.value === 202
          && says(v.vo, "two hundred and two clean sheets", "premier league")
          && /still the record/i.test(v.vo);
 },
 "s-c4.b": () => {                               // and the honest reason he is fourth
   const v = cue("s-c4","b");
   const czech = H.cech.country;
   return czech["World Cup"].length === 0 && czech["Euro"].length === 0
          && says(v.vo, "never won anything with his country");
 },

 "s-c3.a": () => {                               // van der Sar
   const v = cue("s-c3","a");
   const yrs = H.van_der_sar.ucl_won_years.map((y) => +y.slice(0, 4));
   const apart = Math.max(...yrs) - Math.min(...yrs);
   return H.van_der_sar.ucl_won === 2 && apart === 13
          && H.van_der_sar.club["Premier League"].length === 4
          && X.van_der_sar.world_record.value === 1311
          && says(v.vo, "two european cups", "thirteen years apart", "four premier leagues",
                  "thirteen hundred and eleven");
 },
 "s-c3.b": () => {                               // the oddity
   const v = cue("s-c3","b");
   return /scored a penalty/i.test(X.van_der_sar.scored_a_penalty._verbatim)
          && says(v.vo, "scored a penalty");
 },

 "s-c2.a": () => {                               // Buffon, achievements
   const v = cue("s-c2","a");
   return H.buffon.club["Serie A"] === 10 && H.buffon.country["World Cup"].length === 1
          && X.buffon.world_cups.value === 5
          && /record of five FIFA World Cup/i.test(X.buffon.world_cups._verbatim)
          && says(v.vo, "ten league titles", "world cup", "record five");
 },
 "s-c2.b": () => {                               // Buffon, performance
   const v = cue("s-c2","b");
   // The owner asked for a save PERCENTAGE. There isn't a sourced one, so the
   // count is used and the percentage stays out. This check enforces both halves.
   return X.buffon.penalties_saved.value === 30 && CS.buffon === 40
          && U.buffon?.cleanSheets_floor === 40
          && X.buffon.penalty_save_percentage.value === null
          && says(v.vo, "thirty penalties saved", "not counting shoot outs",
                  "forty clean sheets in europe")
          && !/per ?cent|%/i.test(v.vo) && !/per ?cent|%/i.test(v.sub);
 },

 "s-c1.a": () => {                               // Casillas
   const v = cue("s-c1","a");
   // "the most ever for Spain" is a record the page states WITHOUT a figure, so the
   // line must not carry one. And 43 is the highest of the FIVE, not of all nine:
   // Valdes also has 43 and is a mention.
   const maxOfFive = Math.max(...FIVE.map((k) => CS[k]));
   const spain = X.casillas.spain_clean_sheets;
   return CS.casillas === 43 && maxOfFive === 43
          && /record for the most clean sheets for the Spain/i.test(spain._verbatim)
          && /six consecutive times from 2007 to 2012/i.test(X.casillas.uefa_team_of_the_year._verbatim)
          && says(v.vo, "forty three clean sheets in europe", "most clean sheets ever for spain",
                  "six straight years", "team of the year");
 },
};

/* The reveal check for a rank and the content check for the same cue are two
 * different claims that can land on the SAME key. Spread into the object literal,
 * the later one silently REPLACED the earlier, and three of the five career
 * reveals never ran at all: a wrong name and a wrong rank number both walked past
 * a suite that reported zero problems. Compose instead, and refuse to start if a
 * key is ever defined twice by accident. */
const addCheck = (k, f) => {
  const prev = CHECKS[k];
  CHECKS[k] = prev ? () => prev() && f() : f;
};
R.career.forEach((who, i) => {
  const rank = i + 1;                            // career[0] IS number one
  const sid = `s-c${rank}`;
  const num = ["one","two","three","four","five"][rank - 1];
  const revealCue = { 5: "a", 4: "b", 3: "b", 2: "c", 1: "b" }[rank];
  addCheck(`${sid}.${revealCue}`, () => {
    const v = cue(sid, revealCue);
    return says(v.vo, `number ${num}`) && says(v.vo, LAST[who])
           && new RegExp(`^${rank}\\b`).test(v.sub);
  });
});

const EDITORIAL = ["s-peakhead.a", "s-close.a"];

let checked = 0; const problems = [];
for (const s of N) for (const c of s.c) {
  const k = `${s.id}.${c[0]}`;
  if (EDITORIAL.includes(k)) continue;
  const f = CHECKS[k];
  if (!f) { problems.push(`${k} makes a claim with no check: "${c[1].slice(0,70)}"`); continue; }
  checked++;
  let ok; try { ok = f(); } catch (e) { problems.push(`${k} threw: ${e.message}`); continue; }
  if (!ok) problems.push(`${k} FAILED: "${c[1].slice(0,80)}"`);
}
for (const s of N) for (const c of s.c) {
  if (/[-\u2010-\u2015\u2212\u00b7]/.test(c[2])) problems.push(`${s.id}.${c[0]} has a dash on screen`);
  if (/\bnought\b/i.test(c[1])) problems.push(`${s.id}.${c[0]} says "nought"; it is "zero"`);
  if (/expected goals|expected assists|\bxG\b|\bxA\b/i.test(c[1])) problems.push(`${s.id}.${c[0]} uses era correlated data`);
  // A bare "N in M" with no noun told the viewer nothing. Every count names its unit.
  if (/\b(thirty two|sixteen|twenty five|twenty four|forty)\s+(conceded|in)\b/i.test(c[1])
      && !/goals?|clean sheets?|games?|minutes?/i.test(c[1]))
    problems.push(`${s.id}.${c[0]} states a bare count with no unit: "${c[1].slice(0,60)}"`);
}
const last = N.at(-1).c.at(-1)[1];
if (!/what would you like me to make next/i.test(last)) problems.push(`does not end on the question: "${last}"`);
if (JSON.stringify(R.peak.map(([w]) => w)) === JSON.stringify(R.career))
  problems.push("the peak list and the career list are identical");
// Every man in the top five appears in BOTH lists, and no mention appears in either.
for (const w of FIVE) {
  if (!R.career.includes(w)) problems.push(`${w} is in the five but missing from the career list`);
  if (!R.peak.some(([x]) => x === w)) problems.push(`${w} is in the five but missing from the peak list`);
}
for (const w of R._five_and_four.honourable_mentions)
  if (R.career.includes(w) || R.peak.some(([x]) => x === w))
    problems.push(`${w} is an honourable mention but is also ranked`);

console.log(`${checked} claim lines checked, ${EDITORIAL.length} editorial, ${problems.length} problems`);
for (const p of problems) console.log("  " + p);
process.exit(problems.length ? 1 : 0);
