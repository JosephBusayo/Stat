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
const CS = R._career_criterion.figures;          // European clean sheets, the ranking's basis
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
   return PK.casillas.conceded === 32 && PK.casillas.appearances === 36
          && says(v.vo, "thirty two goals", "thirty six games")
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

 // --- the career list, ranked on record ----------------------------------
 "s-carhead.a": () => says(cue("s-carhead","a").vo, "whole career"),
 "s-carhead.b": () => {
   const v = cue("s-carhead","b");
   // Ranking ON a censored total obliges the episode to say it is a minimum.
   return /what they did, not on what they won/i.test(v.vo)
          && /at least this many/i.test(v.vo)
          && /MINIMUM|floor/i.test(R._career_criterion._they_are_floors);
 },
 ...Object.fromEntries(R.career.map((who, i) => {
   const rank = i + 1;                          // career[0] IS number one
   const sid = `s-c${rank}`;
   const num = ["one","two","three","four","five"][rank - 1];
   const revealCue = { 5: "a", 4: "a", 3: "c", 2: "b", 1: "b" }[rank];
   return [`${sid}.${revealCue}`, () => {
     const v = cue(sid, revealCue);
     return says(v.vo, `number ${num}`) && says(v.vo, LAST[who])
            && new RegExp(`^${rank}\\b`).test(v.sub);
   }];
 })),
 "s-c5.a": () => {
   const v = cue("s-c5","a");
   return CS.dida === 24 && U.dida?.cleanSheets_floor === 24 && H.dida.ucl_won === 2
          && says(v.vo, "twenty four clean sheets in europe", "two champions leagues");
 },
 "s-c4.a": () => {
   const v = cue("s-c4","a");
   return CS.van_der_sar === 28 && U.van_der_sar?.cleanSheets_floor === 28
          && H.van_der_sar.ucl_won === 2
          && says(v.vo, "twenty eight clean sheets in europe", "two champions leagues", "world record");
 },
 "s-c3.a": () => /argue/i.test(cue("s-c3","a").vo),
 "s-c3.b": () => {
   const v = cue("s-c3","b");
   const eras = BC.individual.iffhs_era_rankings;
   const first = Object.entries(eras).filter(([k, x]) => !k.startsWith("_") && x["1st"] === "Buffon").length;
   return H.buffon.club["Serie A"] === 10 && H.buffon.country["World Cup"].length === 1
          && first === 3 && says(v.vo, "ten league titles", "world cup", "three separate times");
 },
 "s-c3.c": () => {
   const v = cue("s-c3","c");
   // He is third, and the reason given must be the record, not the trophies.
   return CS.buffon === 40 && U.buffon?.cleanSheets_floor === 40
          && R.career[2] === "buffon" && says(v.vo, "forty clean sheets in europe")
          && /on the record/i.test(v.vo);
 },
 "s-c2.a": () => {
   const v = cue("s-c2","a");
   return CS.cech === 41 && U.cech?.cleanSheets_floor === 41
          && H.cech.all_time_records.most_pl_clean_sheets.value === 202
          && says(v.vo, "forty one clean sheets in europe", "two hundred and two", "premier league")
          && /still the record/i.test(v.vo);
 },
 "s-c1.a": () => {
   const v = cue("s-c1","a");
   // "more than anyone else here" is scoped to the FIVE. Valdes also has 43 and is
   // a mention, so the claim would be false if it were scoped to all nine.
   const maxOfFive = Math.max(...FIVE.map((k) => CS[k]));
   const leaders = FIVE.filter((k) => CS[k] === maxOfFive);
   return CS.casillas === 43 && maxOfFive === 43 && leaders.length === 1 && leaders[0] === "casillas"
          && says(v.vo, "forty three clean sheets in europe", "more than anyone else here")
          && /Yashin/i.test(JSON.stringify(PK.casillas.international))
          && says(v.vo, "yashin");
 },
};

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
