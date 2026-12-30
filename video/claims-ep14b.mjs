// Episode 014, rebuilt as two rankings. Every narration line that asserts
// something must prove it against data/documented/keepers.json BEFORE recording,
// because recording is the step that makes an error permanent.
//
// Checks read the SENTENCE, not just the data behind it. "Thirty more passes"
// once passed while the gap was 31, because the check tested the number and not
// the words.
import { readFileSync } from "node:fs";

const N = JSON.parse(readFileSync(process.argv[2] ?? "narration-ep14b.json", "utf8"));
const D = JSON.parse(readFileSync(process.argv[3] ?? "../data/documented/keepers.json", "utf8"));
const BC = JSON.parse(readFileSync("../data/documented/buffon-casillas.json", "utf8"));
const H = D.honours, PK = D.peak_seasons, R = D.rankings, SH = D.the_shape_of_it;

const cue = (sid, cid) => {
  const s = N.find((x) => x.id === sid);
  if (!s) throw new Error(`no scene ${sid}`);
  const c = s.c.find((q) => q[0] === cid);
  if (!c) throw new Error(`no cue ${sid}.${cid}`);
  return { vo: c[1], sub: c[2] };
};
// Strip accents from BOTH sides or "Valdes" never matches "Valdés".
const flat = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const says = (v, ...words) => words.every((w) => flat(v).includes(flat(w)));

// A spoken year must not be read as a sum: "twenty twenty three" is not 43.
const YEARS = /\b(nineteen|twenty)\s+(hundred\s+)?\w+(\s+\w+)?\b/gi;

// Where the season starts in a spoken reveal: whichever marker appears, not both.
// indexOf returns -1 when a marker is absent, and -1 compares as "earliest", which is
// what broke this check before. Absent markers are discarded instead.
const seasonFirst = (vo, name) => {
  const f = flat(vo);
  const marks = ["thousand", "twenty", "nineteen"].map((m) => f.indexOf(m)).filter((i) => i >= 0);
  const who = f.indexOf(flat(name));
  return marks.length > 0 && who >= 0 && Math.min(...marks) < who;
};

const CHECKS = {
 // --- hook -------------------------------------------------------------
 "s-hook.a": () => {
   const total = Object.values(H).filter((h) => h && typeof h === "object" && "ucl_won" in h)
                   .reduce((a, h) => a + h.ucl_won, 0);
   return total === 12 && says(cue("s-hook","a").vo, "twelve champions leagues")
          && says(cue("s-hook","a").vo, "nine goalkeepers");
 },
 "s-hook.b": () => says(cue("s-hook","b").vo, "two", "holding back") && says(cue("s-hook","b").vo, "seven"),

 // --- the two held back -------------------------------------------------
 "s-ment.b": () => {
   const l = H.lehmann.the_line;
   return /853/.test(JSON.stringify(l)) && says(cue("s-ment","b").vo, "lehmann", "eight hundred and fifty three")
          // the page says he took the record off van der Sar, who is also in this episode
          && /van der Sar/i.test(l._the_better_fact) && says(cue("s-ment","b").vo, "van der sar");
 },
 "s-ment.c": () => {
   const v = cue("s-ment","c");
   // The three figures live ONLY on the card now, so the card is what must prove them.
   return /three Premier League Golden Gloves in a row/i.test(H.reina.the_line.value)
          && says(v.vo, "three golden gloves")
          // in digits OR spelled out: "Twenty, nineteen, eighteen" slipped past a digit test
          && !/\b(20|19|18)\b/.test(v.vo) && !/\b(twenty|nineteen|eighteen)\b/i.test(v.vo)
          && /20/.test(v.sub) && /19/.test(v.sub) && /18/.test(v.sub);
 },
 "s-ment.d": () => H.lehmann.ucl_won === 0 && H.reina.ucl_won === 0
                   && says(cue("s-ment","d").vo, "neither"),

 // --- the peak list, seven reveals --------------------------------------
 // Each reveal must name the SEASON and the man, in that order, as the owner asked.
 ...Object.fromEntries(R.peak.map(([who, season], i) => {
   const rank = i + 1, sid = `s-p${rank}`;
   const last = { cech: "Cech", van_der_sar: "van der Sar", buffon: "Buffon",
                  casillas: "Casillas", julio_cesar: "Julio Cesar", dida: "Dida", valdes: "Valdes" }[who];
   return [`${sid}.a`, () => {
     const v = cue(sid, "a");
     const num = ["one","two","three","four","five","six","seven"][rank - 1];
     const [y1, y2] = season.split("-");
     return says(v.vo, `number ${num}`) && says(v.vo, last)
            && PK[who].season === season
            // the season is spoken, and the card carries it in figures
            && new RegExp(y1).test(v.sub) && new RegExp(y2).test(v.sub)
            // And the season comes BEFORE the name, which is the owner's ask.
            //
            // This was written as `A && B || C`, and && binds tighter than ||, so the
            // whole check collapsed to C whenever C held. C compared indexOf("twenty"),
            // which is -1 when the season is spoken as "two thousand and", and -1 is
            // less than any real index, so C was true for four of the seven reveals and
            // the entire check passed on them unconditionally. It let through both a
            // reveal that named the man first and a reveal that spoke the wrong rank.
            && seasonFirst(v.vo, last);
   }];
 })),
 "s-p7.b": () => /Zamora Trophy/.test(PK.valdes.award) && says(cue("s-p7","b").vo, "zamora")
                 && /2010-11/.test(JSON.stringify(H.valdes.ucl_won_years))
                 && says(cue("s-p7","b").vo, "champions league"),
 "s-p6.b": () => PK.dida.clean_sheets.value === 16 && PK.dida.conceded === 25
                 && says(cue("s-p6","b").vo, "sixteen clean sheets", "twenty five conceded"),
 "s-p5.b": () => /treble/i.test(PK.julio_cesar.team_won) && says(cue("s-p5","b").vo, "treble")
                 && H.julio_cesar.individual_verbatim["UEFA Club Goalkeeper of the Year"].includes("2009-10")
                 && says(cue("s-p5","b").vo, "best goalkeeper in europe"),
 "s-p4.b": () => PK.casillas.conceded === 32 && PK.casillas.appearances === 36
                 && says(cue("s-p4","b").vo, "thirty two conceded in thirty six", "zamora"),
 "s-p3.b": () => {
   const m = PK.buffon.minutes_unbeaten;
   const v = cue("s-p3","b");
   // 974 is a SERIE A record. van der Sar's 1311 is a WORLD record. The two lines
   // must not describe them as the same kind of thing.
   return m.value === 974 && /SERIE A record, NOT a world record/i.test(m._scope)
          && says(v.vo, "nine hundred and seventy four", "serie a record")
          && !says(v.vo, "world record") && /SERIE A/i.test(v.sub) && !/WORLD/i.test(v.sub);
 },
 "s-p2.b": () => {
   const m = PK.van_der_sar.minutes_unbeaten;
   const v = cue("s-p2","b");
   return m.value === 1311 && /WORLD record/i.test(m._scope)
          && says(v.vo, "thirteen hundred and eleven", "world record") && /1311/.test(v.sub);
 },
 "s-p1.b": () => {
   const r = H.cech.all_time_records.most_in_a_season;
   const v = cue("s-p1","b");
   // "nobody has beaten it" is a present tense claim, so the record must still stand.
   return r.value === 24 && /the most clean sheets in a season \(24\)/.test(r._verbatim)
          && says(v.vo, "twenty four clean sheets") && says(v.vo, "nobody has beaten it");
 },

 // --- the career list ----------------------------------------------------
 // Accolades first, THEN the name. That ordering is the owner's ask, so it is tested.
 "s-c7.a": () => {
   const v = cue("s-c7","a");
   return H.dida.ucl_won === 2 && H.dida.club_verbatim["Copa Libertadores"].includes("1997")
          && H.dida.country_verbatim["World Cup"].includes("2002")
          && says(v.vo, "two champions leagues", "libertadores", "world cup")
          && flat(v.vo).indexOf("champions leagues") < flat(v.vo).indexOf("dida");
 },
 "s-c6.a": () => {
   const v = cue("s-c6","a"), sa = H.julio_cesar.club_verbatim["Serie A"];
   const consecutive = sa.length === 5 && sa.every((y, i) => i === 0 || +y.slice(0,4) === +sa[i-1].slice(0,4) + 1);
   return H.julio_cesar.ucl_won === 1 && consecutive
          && says(v.vo, "one champions league", "five italian titles in a row", "treble")
          && flat(v.vo).indexOf("champions league") < flat(v.vo).indexOf("julio cesar");
 },
 "s-c5.a": () => {
   const v = cue("s-c5","a"), y = H.van_der_sar.ucl_won_years;
   const apart = +y[1].slice(0,4) - +y[0].slice(0,4);
   return H.van_der_sar.ucl_won === 2 && apart === 13
          && H.van_der_sar.club["Premier League"].length === 4
          && says(v.vo, "thirteen years apart", "four premier leagues")
          && flat(v.vo).indexOf("european cups") < flat(v.vo).indexOf("van der sar");
 },
 "s-c4.a": () => H.valdes.ucl_won === 3 && H.valdes.club_verbatim["La Liga"].length === 6
                 && H.valdes.individual_verbatim["Zamora Trophy"].length === 5
                 && says(cue("s-c4","a").vo, "three champions leagues", "six spanish titles", "five zamoras"),
 "s-c4.b": () => {
   const v = cue("s-c4","b");
   // He has more than anyone below him. That has to actually be true of the list.
   const below = R.career.slice(R.career.indexOf("valdes") + 1);
   return below.every((k) => H[k].ucl_won <= H.valdes.ucl_won)
          && says(v.vo, "number four", "valdes") && says(v.vo, "more than anyone below him");
 },
 "s-c3.a": () => H.cech.ucl_won === 1 && H.cech.club["Premier League"].length === 4
                 && says(cue("s-c3","a").vo, "one champions league", "four premier leagues"),
 "s-c3.b": () => {
   const v = cue("s-c3","b");
   // "This time around" is only honest if he really is at a different rank in the
   // two lists, and he must be the ONLY one that is, or the line misleads.
   const peakRank = R.peak.findIndex(([w]) => w === "cech") + 1;
   const carRank = R.career.indexOf("cech") + 1;
   const movers = R.career.filter((w, i) => R.peak.findIndex(([x]) => x === w) !== i);
   return peakRank !== carRank && movers.length > 0
          && says(v.vo, "this time around", "cech", "number three") && carRank === 3;
 },

 // --- the top two, named as a debate -------------------------------------
 "s-debate.a": () => {
   const top = R.career.slice(0, 2).sort();
   return top.join() === "buffon,casillas" && says(cue("s-debate","a").vo, "casillas", "buffon")
          && /argue/i.test(cue("s-debate","a").vo);
 },
 "s-debate.b": () => {
   const v = cue("s-debate","b");
   const b = H.buffon.club["Serie A"], c = H.casillas.club["La Liga"];
   // The count of era rankings at number one has to come from the record, not from me.
   // Count the era rankings from the record that holds them, never from my sentence.
   // It is an object of eras, not a list, so count the eras where he was ranked
   // FIRST rather than trusting a length. The line claims first, so the check must too.
   const eras = BC.individual.iffhs_era_rankings;
   const ranked = Object.entries(eras).filter(([k, v]) => !k.startsWith("_") && v["1st"] === "Buffon").length;
   return b === 10 && c === 5 && says(v.vo, "ten league titles to five")
          && ranked === 3 && says(v.vo, "three times");
 },
 "s-debate.c": () => {
   const v = cue("s-debate","c");
   return H.buffon.ucl_won === 0 && H.casillas.ucl_won === 3
          && says(v.vo, "never won the champions league") && says(v.vo, "three times")
          && says(v.vo, "buffon goes second") && R.career[1] === "buffon";
 },
 "s-c1.a": () => {
   const v = cue("s-c1","a"), c = H.casillas;
   const intl = c.country["World Cup"].length + c.country.Euro.length;
   // He was Spain's keeper for all three. NOT "he started every one", which would
   // also claim the Champions Leagues, and he came on as a substitute in the 2002 final.
   return c.ucl_won === 3 && c.club["La Liga"] === 5 && intl === 3
          && says(v.vo, "three champions leagues", "five spanish titles", "world cup", "two euros")
          && !says(v.vo, "started every one");
 },
 "s-c1.b": () => R.career[0] === "casillas" && says(cue("s-c1","b").vo, "number one", "casillas"),
};

const EDITORIAL = ["s-ment.a", "s-peakhead.a", "s-carhead.a", "s-close.a"];

let checked = 0; const problems = [];
for (const s of N) for (const c of s.c) {
  const k = `${s.id}.${c[0]}`;
  if (EDITORIAL.includes(k)) continue;
  const f = CHECKS[k];
  if (!f) { problems.push(`${k} makes a claim with no check: "${c[1].slice(0,70)}"`); continue; }
  checked++;
  let ok; try { ok = f(); } catch (e) { ok = false; problems.push(`${k} threw: ${e.message}`); continue; }
  if (!ok) problems.push(`${k} FAILED: "${c[1].slice(0,80)}"`);
}

// Sweeps that apply to every line at once.
for (const s of N) for (const c of s.c) {
  if (/[-\u2010-\u2015\u2212\u00b7]/.test(c[2])) problems.push(`${s.id}.${c[0]} has a dash on screen`);
  if (/\bnought\b/i.test(c[1])) problems.push(`${s.id}.${c[0]} says "nought"; it is "zero"`);
  if (/expected goals|expected assists|\bxG\b|\bxA\b/i.test(c[1])) problems.push(`${s.id}.${c[0]} uses era correlated data`);
  const sums = c[1].replace(YEARS, " ");
  if (/\bnought\b/i.test(sums)) problems.push(`${s.id}.${c[0]} nought survives year stripping`);
}
const last = N.at(-1).c.at(-1)[1];
if (!/what would you like me to make next/i.test(last)) problems.push(`the episode does not end on the question: "${last}"`);
// The two lists must not be the same list.
if (JSON.stringify(R.peak.map(([w]) => w)) === JSON.stringify(R.career))
  problems.push("the peak list and the career list are identical, so one of them is pointless");

console.log(`${checked} claim lines checked, ${EDITORIAL.length} editorial, ${problems.length} problems`);
for (const p of problems) console.log("  " + p);
process.exit(problems.length ? 1 : 0);
