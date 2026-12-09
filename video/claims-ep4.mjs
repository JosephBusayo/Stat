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
  "s3-title", "s4-open", "s4-but", "s4-cause", "s4-pattern", "s5-comments",
  "s6-open", "s6-money", "s6-policy", "s7-open", "s7-both", "s7-search",
  "s8-open", "s8-structure", "s8-into", "s8-slow", "s9-short",
  "s9-plan", "s9-next", "s2-nofloor",
]);

// Counted from the table, never typed. The first draft of this episode put
// eleven ordinal finishes in a row as a spoken list; it was unintelligible
// aloud, and the fix is an aggregate -- which means the aggregate has to be
// computed here rather than written into a sentence from memory.
const since = finishes.slice(1);                       // every season after 2012-13
const ord = (p) => Number(String(p).replace(/\D/g, ""));
const topN = (n) => since.filter((r) => ord(r[8]) <= n).length;
const best = Math.min(...since.map((r) => ord(r[8])));

const CHECKS = {
  // --- the kingdom ---
  "s1-open": () =>
    D.honours.top_flight_titles.count === 20 &&
    D.honours.premier_league_titles.count === 13 &&
    D.honours.top_flight_titles.note.includes("the most in English football"),
  "s1-fergie": () =>
    /1986/.test(D.ferguson.tenure) && /2013/.test(D.ferguson.tenure) &&
    D.ferguson.matches === 1500 &&
    D.ferguson.win_pct > 55 && D.ferguson.win_pct < 60,
  "s1-trophies": () =>
    /38 trophies/.test(D.ferguson.trophies_quote) &&
    /13 Premier League titles/.test(D.ferguson.trophies_quote) &&
    /two UEFA Champions League titles/.test(D.ferguson.trophies_quote),
  "s1-treble": () =>
    /1998-99/.test(D.honours.treble_1999.claim) &&
    D.club_records.longest_unbeaten_all_comps.figure === "45 matches" &&
    // "along the way" -- the run must actually overlap the treble season
    /1998/.test(D.club_records.longest_unbeaten_all_comps.dates),
  "s1-goals": () =>
    D.club_records.most_pl_goals_season.figure === 97 &&
    D.club_records.most_pl_goals_season.season === "1999-2000",
  "s1-2008": () =>
    D.honours.european_cups.years.some((y) => String(y).includes("2008")) &&
    JSON.parse(fs.readFileSync("data/documented/the-two.json", "utf8"))
      .ronaldo.ballon_dor_years.includes("2008") &&
    D.club_records.longest_streak_without_conceding_league.figure === "14 matches" &&
    /2008/.test(D.club_records.longest_streak_without_conceding_league.dates),
  "s1-last": () =>
    pts("2012-13") === 89 && pos("2012-13") === "1st" &&
    /19 May 2013/.test(D.ferguson.tenure),

  // --- the fall ---
  "s2-hinge": () => /2013/.test(D.ferguson.tenure) && since.length === 13,
  "s2-since": () => since.length === 13 && !since.some((r) => r[8] === "1st"),
  "s2-shape": () => best === 2 &&
    since.filter((r) => ord(r[8]) === 2).length === 2 &&
    topN(4) === 6 && since.length - topN(4) === 7,
  "s2-bad": () => since.some((r) => r[8] === "8th") &&
    pos("2024-25") === "15th" && pts("2024-25") === 42,
  "s2-whiplash": () => {
    const i = since.findIndex((r) => r[0] === "2024-25");
    return since[i][8] === "15th" && since[i + 1][8] === "3rd";
  },
  "s2-now": () =>
    /Manchester United/.test(D.current_season_2026_27.longest_winless_in_the_whole_division) &&
    /11 games/.test(D.current_season_2026_27.longest_winless_in_the_whole_division),
  "s2-crowd": () => {
    const a = D.current_season_2026_27.highest_attendance_of_the_season;
    return /74,161/.test(a) && /Manchester United 0-1 Manchester City/.test(a) &&
      /September 2026/.test(a);
  },

  // --- the managers ---
  "s4-churn": () => {
    const c = D.managers_since_ferguson.PERMANENT_COUNT;
    return c.permanent === 8 && c.caretaker_or_interim === 5 &&
      c.total_men_in_charge === 13;
  },
  "s4-fergie": () => D.ferguson.win_pct === 59.67,
  "s4-mourinho": () => {
    const m = mgr("Jose Mourinho");
    const others = D.managers_since_ferguson.rows.filter((r) => r.M >= 20);
    // "the best record of anyone who has followed him"
    return m.win_pct === 58.33 && Math.max(...others.map((r) => r.win_pct)) === m.win_pct;
  },
  "s4-gap": () => {
    const gap = D.ferguson.win_pct - mgr("Jose Mourinho").win_pct;
    const m = mgr("Jose Mourinho");
    const yrs = (new Date(m.to) - new Date(m.from)) / 31557600000;
    return gap > 1.3 && gap < 1.4 && yrs > 2.4 && yrs < 2.7;
  },
  "s4-neville": () => {
    const n = D.structure.neville_november_2026;
    return /eight managers in 12 years/.test(n.quote_churn) &&
      /that's not the answer/.test(n.quote_churn) &&
      /8 November 2026/.test(n.source);
  },
  // The first draft claimed these were "the two most recent", which was false:
  // ten Hag and Carrick both come after Rangnick. The honest frame is the one
  // the table actually supports.
  "s4-worst": () => {
    const perm = D.managers_since_ferguson.rows.filter((r) => r.M >= 20);
    const sorted = [...perm].sort((a, b) => a.win_pct - b.win_pct);
    const worst = sorted.slice(0, 2);
    const startYear = (r) => Number(r.from.slice(0, 4));
    return worst.every((r) => r.win_pct >= 37 && r.win_pct < 39) &&
      worst.every((r) => startYear(r) >= 2021);   // "the last five seasons"
  },

  // --- the signings ---
  "s6-audit": () =>
    /33 major post-Ferguson signings/.test(D.recruitment.neville_carragher_audit.claim) &&
    /August 2022/.test(D.recruitment.neville_carragher_audit.when),
  "s6-two": () => /Ibrahimovi/.test(D.recruitment.neville_carragher_audit.claim) &&
    /Bruno Fern/.test(D.recruitment.neville_carragher_audit.claim),
  "s6-graveyard": () =>
    D.recruitment.neville_carragher_audit.neville_quote_2 === "a graveyard for football players",
  // "four years ago": the audit is 2022 and the episode records in 2026.
  "s6-caveat": () => {
    const y = Number((D.recruitment.neville_carragher_audit.when.match(/(\d{4})/) || [])[1]);
    const now = new Date().getFullYear();
    return y === 2022 && now - y === 4;
  },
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
    /May 2013/.test(D.ferguson.tenure.replace("19 May 2013", "May 2013")),
  "s7-gill": () => /Chief executive of Manchester United from September 2003/
    .test(D.structure.gill.role) && /summer of 2013/.test(D.structure.gill.departure),
  "s7-neville": () =>
    /poor recruitment department/.test(D.structure.neville_november_2026.quote_structure) &&
    /you will fail/.test(D.structure.neville_november_2026.quote_structure),
  "s7-unknowable": () =>
    /no clean net spend figure/i.test(D.recruitment.net_spend._headline),
  "s7-spread": () => {
    const s = JSON.stringify(D.recruitment.net_spend.the_spread_itself);
    return /1\.25bn/.test(s) && /2\.(1|3|5|6)/.test(s);
  },

  // --- the way back ---
  "s7-audit": () => D.corporate.nyse_listed === true &&
    /New York Stock Exchange/.test(D.corporate.detail),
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
