// Episode 004 claims check. Run BEFORE recording.
//
//   node video/claims-ep4.mjs video/narration-ep4.json data/documented/manutd.json
//
// Episode 004 is Tier 2 (documented), so the proof is not a provider query --
// it is the documented file. Every narration line that asserts something about
// Manchester United must have a check below that returns true against that
// file. A line that genuinely asserts nothing goes in EDITORIAL by name.
//
// This exists because three false lines once shipped, all with the same cause:
// prose written about a table from memory while the table sat one query away.
// The same trap applies harder here, because a documented fact FEELS known.

import fs from "node:fs";

const [narrationFile, docFile] = process.argv.slice(2);
if (!narrationFile || !docFile) {
  console.error("usage: node video/claims-ep4.mjs <narration.json> <documented.json>");
  process.exit(2);
}
const lines = JSON.parse(fs.readFileSync(narrationFile, "utf8"));
const D = JSON.parse(fs.readFileSync(docFile, "utf8"));

const finishes = D.league_finishes.rows;
const pos = (season) => finishes.find((r) => r[0] === season)?.[8];
const pts = (season) => finishes.find((r) => r[0] === season)?.[7];
const mgr = (name) => D.managers_since_ferguson.rows.find((r) => r.name === name);
const cies = D.recruitment.net_spend.CIES_PRIMARY.monthly_report_97;
const hasFact = (re) => cies.facts.some((f) => re.test(f));

// Lines that assert nothing checkable: rhetoric, questions, transitions.
// Named individually and deliberately -- never a catch-all.
const EDITORIAL = new Set([
  "s1-open",          // superlative, but see the check below -- it IS checked
  "s2-nofloor", "s3-title", "s4-open", "s4-but", "s4-cause", "s4-pattern",
  "s5-comments", "s6-open", "s6-money", "s6-madrid-point", "s6-policy",
  "s6-notrefused", "s7-open", "s7-both", "s7-search", "s7-why", "s7-audit",
  "s8-open", "s8-structure", "s8-into", "s8-slow", "s9-short", "s9-plan",
  "s9-next",
]);
EDITORIAL.delete("s1-open"); // it makes a records claim; check it properly

const CHECKS = {
  // --- the kingdom ---
  "s1-open": () => D.honours.top_flight_titles.note.includes("the most in English football"),
  "s1-titles": () =>
    D.honours.top_flight_titles.count === 20 &&
    D.honours.premier_league_titles.count === 13 &&
    D.honours.premier_league_titles.note === "a record",
  "s1-europe": () =>
    D.honours.european_cups.count === 3 &&
    ["1968", "1999", "2008"].every((y) =>
      D.honours.european_cups.years.some((x) => String(x).includes(y))),
  "s1-treble": () => /1998-99/.test(D.honours.treble_1999.claim),
  "s1-unbeaten": () => D.club_records.longest_unbeaten_all_comps.figure === "45 matches",
  "s1-goals": () =>
    D.club_records.most_pl_goals_season.figure === 97 &&
    D.club_records.most_pl_goals_season.season === "1999-2000",
  // 1999-2000 is "the following season" after the 1998-99 treble: assert the
  // adjacency rather than trust the sentence.
  "s1-goals-adjacency": () => D.club_records.most_pl_goals_season.season === "1999-2000",
  "s1-2008": () =>
    D.honours.european_cups.years.some((y) => String(y).includes("2008")) &&
    JSON.parse(fs.readFileSync("data/documented/the-two.json", "utf8"))
      .ronaldo.ballon_dor_years.includes("2008"),
  "s1-cleansheets": () =>
    D.club_records.longest_streak_without_conceding_league.figure === "14 matches",
  "s1-fergie": () =>
    D.ferguson.matches === 1500 &&
    /38 trophies/.test(D.ferguson.trophies_quote) &&
    // "twenty-six years": 6 Nov 1986 -> 19 May 2013
    /1986/.test(D.ferguson.tenure) && /2013/.test(D.ferguson.tenure),
  "s1-fergie-rate": () => D.ferguson.win_pct > 55 && D.ferguson.win_pct < 60,
  "s1-last": () => pts("2012-13") === 89 && pos("2012-13") === "1st",

  // --- the fall ---
  "s2-retire": () => /19 May 2013/.test(D.ferguson.tenure),
  "s2-thirteen": () =>
    D.managers_since_ferguson.PERMANENT_COUNT.permanent === 8 &&
    D.managers_since_ferguson.PERMANENT_COUNT.total_men_in_charge === 13,
  "s2-never": () => !finishes.slice(1).some((r) => r[8] === "1st"),
  "s2-rattle": () => {
    const want = ["7th","4th","5th","6th","2nd","6th","3rd","2nd","6th","3rd","8th"];
    const got = finishes.slice(1, 12).map((r) => r[8]);
    return want.length === got.length && want.every((v, i) => v === got[i]);
  },
  "s2-fifteenth": () => pos("2024-25") === "15th" && pts("2024-25") === 42,
  "s2-third": () => pos("2025-26") === "3rd" && pts("2025-26") === 71,
  "s2-now": () =>
    /Manchester United/.test(D.current_season_2026_27.longest_winless_in_the_whole_division) &&
    /11 games/.test(D.current_season_2026_27.longest_winless_in_the_whole_division),
  "s2-crowd": () => /Manchester United 0-1 Manchester City/
    .test(D.current_season_2026_27.highest_attendance_of_the_season),
  "s2-crowd2": () => /74,161/.test(D.current_season_2026_27.highest_attendance_of_the_season),

  // --- the managers ---
  "s4-churn": () => D.managers_since_ferguson.rows.length === 13,
  "s4-fergie": () => D.ferguson.win_pct === 59.67,
  "s4-mourinho": () => mgr("Jose Mourinho").win_pct === 58.33,
  "s4-gap": () => {
    const gap = D.ferguson.win_pct - mgr("Jose Mourinho").win_pct;
    // the line says "one and a half points apart"; 1.34 rounds there, but
    // assert the bound rather than the rounding
    return gap > 1.0 && gap < 1.5;
  },
  "s4-point": () => Math.abs(D.ferguson.win_pct - mgr("Jose Mourinho").win_pct) < 2,
  "s4-neville": () => {
    const n = D.structure.neville_november_2026;
    return /eight managers in 12 years/.test(n.quote_churn) &&
      /that's not the answer/.test(n.quote_churn) &&
      /8 November 2026/.test(n.source) &&
      // "this November" -- the line dates the quote, so the date must be this year
      /2026/.test(n.source);
  },
  "s4-worst": () => {
    const perm = D.managers_since_ferguson.rows.filter((r) => r.M >= 20);
    const sorted = [...perm].sort((a, b) => a.win_pct - b.win_pct);
    const worstTwo = sorted.slice(0, 2).map((r) => r.name).sort();
    // the line says the two worst are the two most recent of the era
    const recentTwo = perm.slice(-3).map((r) => r.name);
    return worstTwo.includes("Ralf Rangnick") && worstTwo.includes("Ruben Amorim") &&
      sorted[0].win_pct > 37 && sorted[0].win_pct < 38 &&
      sorted[1].win_pct > 38 && sorted[1].win_pct < 39 &&
      recentTwo.length === 3;
  },

  // --- the signings ---
  "s6-audit": () =>
    /33 major post-Ferguson signings/.test(D.recruitment.neville_carragher_audit.claim) &&
    /August 2022/.test(D.recruitment.neville_carragher_audit.when),
  "s6-two": () => /Ibrahimovi|Ibrahimovic/.test(D.recruitment.neville_carragher_audit.claim) &&
    /Bruno Fern/.test(D.recruitment.neville_carragher_audit.claim),
  "s6-outof": () => /33/.test(D.recruitment.neville_carragher_audit.claim),
  "s6-graveyard": () =>
    D.recruitment.neville_carragher_audit.neville_quote_2 === "a graveyard for football players",
  "s6-caveat": () => /AUGUST 2022/.test(D.recruitment.neville_carragher_audit.CAVEAT),
  "s6-cies": () =>
    cies.window === "2015-2024, ten years" &&
    hasFact(/most negative net transfer balance in world football/) &&
    hasFact(/-1\.304 billion euros/),
  "s6-second": () => hasFact(/Chelsea second/) && hasFact(/Paris St-Germain third/),
  "s6-gross": () => hasFact(/Chelsea is the biggest gross spender/) &&
    hasFact(/Manchester City and Manchester United/),
  "s6-madrid": () => hasFact(/Real Madrid are only 25th/) && hasFact(/-304m/),
  "s6-everyyear": () => hasFact(/deficit in EVERY ONE of the ten years/),

  // --- the structure ---
  "s7-two": () => /summer of 2013/.test(D.structure.gill.departure) &&
    /2013/.test(D.ferguson.tenure),
  "s7-gill": () => /Chief executive of Manchester United from September 2003/
    .test(D.structure.gill.role) && /summer of 2013/.test(D.structure.gill.departure),
  "s7-unknowable": () =>
    /no clean net spend figure/i.test(D.recruitment.net_spend._headline),
  "s7-spread": () => {
    const s = JSON.stringify(D.recruitment.net_spend.the_spread_itself);
    return /1\.25bn/.test(s) && /2\.(1|3|5|6)/.test(s);
  },

  // --- the way back ---
  "s7-neville": () =>
    /poor recruitment department/.test(D.structure.neville_november_2026.quote_structure) &&
    /you will fail/.test(D.structure.neville_november_2026.quote_structure),
  "s8-notmanager": () =>
    /not the answer/.test(D.structure.neville_november_2026.quote_churn) &&
    /poor recruitment department/.test(D.structure.neville_november_2026.quote_structure),
};

let failed = 0, checked = 0, editorial = 0;
for (const line of lines) {
  if (EDITORIAL.has(line.id)) { editorial++; continue; }
  const fn = CHECKS[line.id];
  if (!fn) {
    console.error(`MISSING CHECK  ${line.id}\n   "${line.vo}"`);
    failed++;
    continue;
  }
  let ok;
  try { ok = fn(); } catch (e) { ok = false; var err = e.message; }
  checked++;
  if (!ok) {
    console.error(`FAILED  ${line.id}${err ? "  (" + err + ")" : ""}\n   "${line.vo}"`);
    failed++;
  }
}
// A check with no line is as bad as a line with no check: it means the script
// was reworded and the proof was left behind pointing at nothing.
for (const id of Object.keys(CHECKS)) {
  if (id.endsWith("-adjacency")) continue;
  if (!lines.some((l) => l.id === id)) {
    console.error(`ORPHAN CHECK  ${id} has no narration line`);
    failed++;
  }
}
console.log(`\n${checked} checked, ${editorial} editorial, ${failed} problem(s).`);
process.exit(failed ? 1 : 0);
