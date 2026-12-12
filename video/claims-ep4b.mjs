// Episode 004 claims check. Run BEFORE recording.
//
//   node video/claims-ep4b.mjs video/narration-ep4b.json data/documented/manutd.json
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
  console.error("usage: node video/claims-ep4b.mjs <narration.json> <documented.json>");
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
  "s6-open", "s6-money", "s6-policy", "s7-open", "s7-search", "s7-tried",
  "s7-point",
  "s9-open", "s9-not", "s9-finish", "s9-term", "s9-poch", "s9-judge", "s9-owners",
  "s10-short", "s10-plan", "s10-ask", "s10-next", "s2-nofloor",
  // the Short reuses these ids; its one new line asserts nothing checkable
  "sx-tried",
]);

// The opinion lines above are the point of this cut, not a loophole. The owner
// asked for a voice with a view, so s9 argues for one. What they may NOT do is
// put a number behind the opinion -- "nobody is allowed to finish anything" is
// an argument, and the two figures it leans on (26 years, 160 days) are checked
// below like any other.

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

  // --- the ten record fees: the spine of the rewritten recruitment section ---
  "s6-ten": () => {
    const t = D.recruitment.record_fees_paid.rows;
    // ten rows, descending, and the names said aloud are these names
    if (t.length !== 10) return false;
    for (let i = 1; i < t.length; i++) if (t[i][3] > t[i - 1][3]) return false;
    const said = ["Pogba","Antony","Maguire","Lukaku","Sancho","Hojlund",
                  "Sesko","Mbeumo","Cunha","Casemiro"];
    return said.every((n, i) => t[i][1].includes(n));
  },
  // "all ten were bought after Ferguson left" and the total. Both computed from
  // the table -- the total especially, because a typed sum is exactly the kind
  // of number that survives a re-read and is still wrong.
  "s6-allten": () => {
    const t = D.recruitment.record_fees_paid.rows;
    const after = t.every((r) => Number(String(r[4]).match(/\d{4}/)[0]) > 2013 ||
      (Number(String(r[4]).match(/\d{4}/)[0]) === 2013 && !/^(January|February|March|April|May)/.test(r[4])));
    const sum = Number(t.reduce((a, r) => a + r[3], 0).toFixed(1));
    const titles = since.some((r) => r[8] === "1st");   // none since 2012-13
    return after && sum === 725.1 && titles === false;
  },
  "s6-records": () => {
    const n = D.recruitment.record_fees_paid;
    return /Di Maria in\s+August 2014/.test(n.british_record_note.replace(/\s+/g, " ")) &&
      /Pogba/.test(n.british_record_note) &&
      /world record for the transfer of a teenager/.test(n.also_verbatim) &&
      /Anthony Martial/.test(n.also_verbatim) &&
      /world record for a defender/.test(n.also_verbatim) &&
      /Harry Maguire/.test(n.also_verbatim);
  },

  // --- the structure they actually built ---
  "s7-berrada": () => {
    const b = D.structure.football_leadership.berrada;
    return /July 2024/.test(b.from) && /Manchester City/.test(b.came_from) &&
      /[Cc]hief executive/.test(b.role);
  },
  "s7-ashworth": () => {
    const a = D.structure.football_leadership.ashworth;
    return /Newcastle/.test(a.came_from) && /[Ss]porting director/.test(a.role);
  },
  // 160 days is said aloud, so it is recomputed from the two dates rather than
  // trusted from the field beside them.
  "s7-160": () => {
    const a = D.structure.football_leadership.ashworth;
    const days = Math.round((new Date(a.term_end) - new Date(a.term_start)) / 86400000);
    return a.term_start === "2024-07-01" && a.term_end === "2024-12-08" &&
      days === 160 && a.days === 160;
  },


  // --- the argument's two load-bearing numbers ---
  "s9-contrast": () => {
    const yrs = 2013 - 1986;
    return /1986/.test(D.ferguson.tenure) && /2013/.test(D.ferguson.tenure) &&
      yrs >= 26 && yrs <= 27 && D.structure.football_leadership.ashworth.days === 160;
  },
  "s9-regimes": () => D.recruitment.record_fees_paid.rows.length === 10,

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
  // The line now goes further than "listed on the NYSE": it says the club turns
  // out to be one of the HARDEST in football to add up. So the check has to
  // assert that too, or it launders the second half of the sentence.
  "s7-audit": () => {
    const ns = D.recruitment.net_spend;
    return D.corporate.nyse_listed === true &&
      /New York Stock Exchange/.test(D.corporate.detail) &&
      /DO NOT PUT A SINGLE NET FIGURE/.test(ns.status) &&
      ns.why_no_single_number.length >= 4 &&
      Object.keys(ns.the_spread_itself).length >= 4;
  },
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
//
// --subset turns that into information rather than a failure, and is ONLY for
// a cut-down version of this same script (the vertical Short). It does not
// weaken anything: every line present is still proved, and a line with no
// check still fails above. It only stops a deliberately shorter edit from
// being reported as 30 broken proofs.
const SUBSET = process.argv.includes("--subset");
const orphans = Object.keys(CHECKS).filter(
  (id) => !id.endsWith("-adjacency") && !lines.some((l) => l.id === id));
for (const id of orphans) {
  if (SUBSET) continue;
  console.error(`ORPHAN CHECK  ${id} has no narration line`);
  failed++;
}
if (SUBSET && orphans.length)
  console.log(`subset: ${orphans.length} check(s) belong to lines this cut leaves out`);
console.log(`\n${checked} checked, ${editorial} editorial, ${failed} problem(s).`);
process.exit(failed ? 1 : 0);
