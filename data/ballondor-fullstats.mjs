// Builds episodes/003-ballondor/FULL-STATS.md: everything the repository holds on
// the nineteen counterfactual Ballon d'Or picks, for the owner to write from.
//
// Two sources, kept apart on purpose:
//   - the documented block (data/documented/ballondor-seasons.json), read off each
//     player's own Wikipedia article on 2026-12-04
//   - the provider season row, pulled from data/cache (SportsAPIPro), cache-only:
//     this script never makes a request.
//
// Nothing here is computed across competitions and nothing is estimated. Fields the
// provider did not return are absent rather than zero, and a season the provider has
// no deep data for is labelled as such instead of looking empty.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const DOC = JSON.parse(fs.readFileSync(path.join(ROOT, "data/documented/ballondor-seasons.json"), "utf8"));
const CACHE = path.join(ROOT, "data/cache");

const TN = { 17: "Premier League", 8: "La Liga", 23: "Serie A", 35: "Bundesliga", 34: "Ligue 1", 7: "Champions League" };

// --- read the cache -----------------------------------------------------------
const seasonName = new Map(); // `${tid}:${sid}` -> "Premier League 18/19"
const row = new Map();        // `${pid}:${tid}:${sid}` -> the statistics object
for (const f of fs.readdirSync(CACHE)) {
  let d;
  try { d = JSON.parse(fs.readFileSync(path.join(CACHE, f), "utf8")); } catch { continue; }
  const ep = d.endpoint || "";
  if (/^\/tournaments\/\d+\/seasons$/.test(ep)) {
    const tid = ep.split("/")[2];
    const arr = d.data?.seasons ?? d.data?.data?.seasons ?? [];
    for (const s of arr) seasonName.set(`${tid}:${s.id}`, s.name);
  } else if (/^\/players\/\d+\/tournament\/\d+\/season\/\d+\/statistics$/.test(ep)) {
    const p = ep.split("/");
    const st = d.data?.statistics ?? d.data?.data?.statistics ?? null;
    if (st) row.set(`${p[2]}:${p[4]}:${p[6]}`, st);
  }
}
const sid = (tid, name) => {
  for (const [k, v] of seasonName) { const [t, s] = k.split(":"); if (t === String(tid) && v === name) return s; }
  return null;
};
const fetchRow = (pid, tid, name) => {
  const s = sid(tid, name);
  return s ? row.get(`${pid}:${tid}:${s}`) ?? null : null;
};

// Which cached row belongs to which year. Player ids resolved from the pooled
// top-50 lists in the cache; season names are the provider's own labels, which
// change spelling across eras ("Liga BBVA", "Primera Division", "LaLiga").
const PROVIDER = {
  2008: [[2436, 17, "Premier League 07/08"]],
  2009: [[3575, 8, "Liga BBVA 08/09"], [3575, 7, "Champions League 08/09"]],
  2010: [[3595, 8, "Liga BBVA 09/10"], [3595, 7, "Champions League 09/10"]],
  2011: [[3575, 8, "Liga BBVA 10/11"]],
  2012: [[3595, 8, "Primera Division 11/12"], [3595, 7, "Champions League 11/12"]],
  2013: [[5712, 35, "Bundesliga 12/13"], [5712, 7, "UEFA Champions League 12/13"]],
  2014: [[8959, 7, "Champions League 13/14"]],
  2015: [[124712, 8, "Primera Division 14/15"], [124712, 7, "Champions League 14/15"]],
  2016: [[85859, 8, "Primera Division 15/16"], [85859, 7, "UEFA Champions League 15/16"]],
  2017: [[124712, 8, "LaLiga 16/17"]],
  2018: [[15466, 8, "LaLiga 17/18"], [15466, 7, "UEFA Champions League 17/18"]],
  2019: [[151545, 17, "Premier League 18/19"], [151545, 7, "UEFA Champions League 18/19"]],
  2020: [[41789, 35, "Bundesliga 19/20"], [41789, 7, "UEFA Champions League 19/20"]],
  2021: [[41789, 35, "Bundesliga 20/21"], [41789, 7, "UEFA Champions League 20/21"]],
  2022: [[3306, 8, "LaLiga 21/22"], [3306, 7, "UEFA Champions League 21/22"]],
  2023: [[839956, 17, "Premier League 22/23"], [839956, 7, "UEFA Champions League 22/23"]],
  2024: [[827606, 17, "Premier League 23/24"], [827606, 7, "UEFA Champions League 23/24"]],
  2025: [[818244, 34, "Ligue 1 24/25"], [818244, 7, "UEFA Champions League 24/25"]],
  2026: [[108579, 35, "Bundesliga 25/26"], [108579, 7, "UEFA Champions League 25/26"]],
};

// Fields worth a human's time, grouped, with the label the owner would say.
// Anything not listed is provider bookkeeping (totalRating, countRating, ids).
const GROUPS = [
  ["Output", [
    ["appearances", "appearances"], ["matchesStarted", "starts"], ["minutesPlayed", "minutes"],
    ["goals", "goals"], ["assists", "assists"], ["goalsAssistsSum", "goals plus assists"],
    ["scoringFrequency", "a goal every N minutes"], ["rating", "average match rating"],
    ["totwAppearances", "team of the week selections"],
  ]],
  ["Shooting", [
    ["totalShots", "shots"], ["shotsOnTarget", "on target"], ["shotsOffTarget", "off target"],
    ["goalConversionPercentage", "conversion %"], ["bigChancesMissed", "big chances missed"],
    ["shotsFromInsideTheBox", "shots inside the box"], ["shotsFromOutsideTheBox", "shots outside the box"],
    ["goalsFromInsideTheBox", "goals inside the box"], ["goalsFromOutsideTheBox", "goals outside the box"],
    ["headedGoals", "headed goals"], ["leftFootGoals", "left foot goals"], ["rightFootGoals", "right foot goals"],
    ["freeKickGoal", "free kick goals"], ["penaltyGoals", "penalty goals"], ["penaltiesTaken", "penalties taken"],
    ["hitWoodwork", "hit the woodwork"], ["offsides", "offsides"],
  ]],
  ["Creation", [
    ["keyPasses", "key passes"], ["bigChancesCreated", "big chances created"],
    ["accuratePasses", "accurate passes"], ["totalPasses", "passes attempted"],
    ["accuratePassesPercentage", "pass completion %"],
    ["accurateFinalThirdPasses", "accurate final third passes"],
    ["accurateOppositionHalfPasses", "accurate passes in the opposition half"],
    ["accurateLongBalls", "accurate long balls"], ["accurateLongBallsPercentage", "long ball accuracy %"],
    ["accurateCrosses", "accurate crosses"], ["accurateCrossesPercentage", "cross accuracy %"],
    ["successfulDribbles", "completed dribbles"], ["successfulDribblesPercentage", "dribble success %"],
    ["touches", "touches"],
  ]],
  ["Duels and defending", [
    ["groundDuelsWon", "ground duels won"], ["groundDuelsWonPercentage", "ground duel %"],
    ["aerialDuelsWon", "aerial duels won"], ["aerialDuelsWonPercentage", "aerial duel %"],
    ["totalDuelsWon", "total duels won"], ["totalDuelsWonPercentage", "total duel %"],
    ["tackles", "tackles"], ["tacklesWon", "tackles won"], ["interceptions", "interceptions"],
    ["clearances", "clearances"], ["blockedShots", "blocked shots"],
    ["dribbledPast", "times dribbled past"], ["possessionLost", "possession lost"],
    ["dispossessed", "dispossessed"], ["errorLeadToGoal", "errors leading to a goal"],
    ["wasFouled", "fouled"], ["fouls", "fouls committed"],
    ["yellowCards", "yellow cards"], ["redCards", "red cards"],
  ]],
  ["Goalkeeping", [
    ["saves", "saves"], ["savesCaught", "saves caught"], ["savesParried", "saves parried"],
    ["cleanSheet", "clean sheets"], ["goalsConceded", "goals conceded"],
    ["penaltyFaced", "penalties faced"], ["penaltySave", "penalties saved"],
    ["runsOut", "runs out of the box"], ["successfulRunsOut", "successful runs out"],
    ["highClaims", "high claims"], ["punches", "punches"],
  ]],
];

const num = (v) => {
  if (typeof v !== "number") return String(v);
  if (Number.isInteger(v)) return String(v);
  return String(Math.round(v * 10) / 10);
};

// A goalkeeper's row carries outfield zeroes and vice versa. Show a field only when
// the provider returned something, and never show a zero that is just a field the
// player's position cannot produce - a printed 0 reads as a measurement.
// ...except where a zero is itself the measurement. Van Dijk was not dribbled past
// once in 38 league games, and that is the best figure in his entry; dropping it as
// "empty" would hide the thing worth saying.
const ZERO_IS_THE_POINT = new Set([
  "dribbledPast", "errorLeadToGoal", "errorLeadToShot", "ownGoals", "redCards",
  "goalsConceded", "bigChancesMissed", "dispossessed", "yellowCards",
]);
const relevant = (st, key) =>
  st[key] !== undefined && st[key] !== null && (st[key] !== 0 || ZERO_IS_THE_POINT.has(key));

function renderRow(st, label, thin) {
  const out = [`**${label}**${thin ? "  *(era note: this season predates the provider's deep coverage, so only a handful of fields exist)*" : ""}`, ""];
  for (const [group, fields] of GROUPS) {
    const lines = fields.filter(([k]) => relevant(st, k)).map(([k, l]) => `| ${l} | ${num(st[k])} |`);
    if (!lines.length) continue;
    // An outfielder's row also carries cleanSheet and goalsConceded - the team's
    // record while he was on the pitch. Real for a defender, but it is not
    // goalkeeping, and a header saying so would misdescribe it.
    const title = group === "Goalkeeping" && !st.saves
      ? "Team record while he was on the pitch"
      : group;
    out.push(`*${title}*`, "", "| | |", "|---|---|", ...lines, "");
  }
  return out.join("\n");
}

const lines = [];
lines.push("# Ballon d'Or without Messi and Ronaldo — every figure we hold");
lines.push("");
lines.push("Nineteen years, nineteen picks, fifteen different players. **Five of the fifteen**");
lines.push("went on to win a Ballon d'Or of their own; the other ten never did.");
lines.push("");
lines.push("Everything below is either a published fact read off the player's own article or a");
lines.push("return from the statistics provider. **Nothing is projected, averaged across");
lines.push("competitions, or filled in.** Where a figure does not exist it says so, and a line");
lines.push("marked NOT FOUND or DISCREPANCY must not be said out loud in either form.");
lines.push("");
lines.push("Three things to know before writing:");
lines.push("");
lines.push("- **The award changed basis.** Through 2021 it was given on the calendar year; from");
lines.push("  2022 on the season. Where a case straddles two calendar years, name the season.");
lines.push("- **Deep statistics start in 2015/16 domestically, but in 2003/04 in the Champions");
lines.push("  League.** That is why the early picks are quoted on their European seasons and the");
lines.push("  modern ones on their league seasons. A pre-2015 league row returns about sixteen");
lines.push("  fields and no duel, heading or box data at all.");
lines.push("- **Expected goals, expected assists and the physical data are deliberately left");
lines.push("  out.** The provider only began returning them around 2025/26, so they exist for");
lines.push("  Dembele and Kane and for nobody else in this list. Putting them beside the older");
lines.push("  entries would flatter whoever played most recently.");
lines.push("");
lines.push("---");
lines.push("");
lines.push("## The nineteen at a glance");
lines.push("");
lines.push("| Year | Player | Club | Season | Vote | Goals (all) | Goals (league) | Trophies |");
lines.push("|---|---|---|---|---|---|---|---|");
for (const y of Object.keys(DOC.years).sort()) {
  const v = DOC.years[y];
  lines.push(`| ${y} | ${v.pick} | ${v.club} | ${v.season} | ${v.placed}${v.winner_points ? ` (${v.winner_points} pts)` : ""} | ${v.goals_all} | ${v.goals_league} | ${v.won.length ? v.won.length : "none"} |`);
}
lines.push("");
lines.push("Five of these picks won a Ballon d'Or of their own: Modric in 2018, Benzema in 2022,");
lines.push("Rodri in 2024, Dembele in 2025 and Kane in 2026. The other ten never won one.");
lines.push("");
lines.push("---");
lines.push("");

const years = Object.keys(DOC.years).sort();
for (const y of years) {
  const v = DOC.years[y];
  lines.push(`## ${y} — ${v.pick}, ${v.club}`);
  lines.push("");
  lines.push(`Season: **${v.season}** (${v.league})  `);
  lines.push(`Listed position: **${v.position}**  `);
  lines.push(`In the published vote: **${v.placed}**${v.winner_points ? ` — ${v.winner_points} points` : ""}`);
  lines.push("");
  if (v.the_two) {
    lines.push("Where the two finished:");
    lines.push("");
    for (const [k, val] of Object.entries(v.the_two)) lines.push(`- ${k}: ${val}`);
    lines.push("");
  }
  if (v.margin) {
    lines.push(`**The margin:** ${Object.entries(v.margin).filter(([k]) => !["gap", "source"].includes(k)).map(([k, val]) => `${k} ${val}`).join(", ")} — a gap of **${v.margin.gap}**.`);
    lines.push("");
  }
  lines.push("**Published record**");
  lines.push("");
  lines.push("| | |");
  lines.push("|---|---|");
  lines.push(`| goals, all competitions | ${v.goals_all} |`);
  lines.push(`| goals, league | ${v.goals_league} |`);
  if (v.ucl_goals !== undefined) lines.push(`| goals, Champions League | ${v.ucl_goals} |`);
  if (v.assists_all !== undefined) lines.push(`| assists, all competitions | ${v.assists_all} |`);
  if (v.assists_league !== undefined) lines.push(`| assists, league | ${v.assists_league} |`);
  lines.push(`| trophies that season | ${v.won.length ? v.won.join("; ") : "**none**"} |`);
  lines.push("");
  if (v.beat) { lines.push(`**The case:** ${v.beat}`); lines.push(""); }
  if (v.verbatim) { lines.push(`**Quoted from the source:** "${v.verbatim}"`); lines.push(""); }
  if (v.note) { lines.push(`**Note:** ${v.note}`); lines.push(""); }

  const rows = PROVIDER[y] || [];
  if (rows.length) {
    lines.push("**Provider season row**");
    lines.push("");
    let any = false;
    for (const [pid, tid, name] of rows) {
      const st = fetchRow(pid, tid, name);
      if (!st) continue;
      any = true;
      const thin = Object.keys(st).length < 40;
      const yr = name.match(/(\d\d\/\d\d)$/)?.[1] ?? name;
      lines.push(renderRow(st, `${TN[tid]} ${yr}`, thin));
    }
    if (!any) { lines.push("*Not in the cache. The figures in the block above are the sourced ones.*"); lines.push(""); }
  } else {
    lines.push("**Provider season row:** not held for this year. Use the published record above.");
    lines.push("");
  }

  if (v.provider?.ranks && Object.keys(v.provider.ranks).length) {
    lines.push("**Where that ranked, in the pooled top fifty**");
    lines.push("");
    for (const [k, val] of Object.entries(v.provider.ranks)) lines.push(`- ${k.replace(/_/g, " ")}: **${val}**`);
    lines.push("");
  }

  const warn = [];
  for (const k of Object.keys(v)) {
    if (/note$/.test(k) && k !== "note") warn.push(`**${k.replace(/_/g, " ")}:** ${v[k]}`);
    if (["DISCREPANCY", "CORRECTION", "MUST_BE_LABELLED", "VERIFIED"].includes(k)) warn.push(`**${k}:** ${v[k]}`);
  }
  if (v.provider?.DISCREPANCY) warn.push(`**provider discrepancy:** ${v.provider.DISCREPANCY}`);
  if (v.provider?.VERIFIED) warn.push(`**verified:** ${v.provider.VERIFIED}`);
  if (v.provider?.NOTE) warn.push(`**provider note:** ${v.provider.NOTE}`);
  if (warn.length) {
    lines.push("> **Before you say it out loud**");
    lines.push(">");
    for (const w of warn) lines.push(`> - ${w}`);
    lines.push("");
  }
  lines.push(`Source: ${v.source}`);
  lines.push("");
  lines.push("---");
  lines.push("");
}

const OUT = path.join(ROOT, "episodes/003-ballondor/FULL-STATS.md");
fs.writeFileSync(OUT, lines.join("\n"));
console.log(`${OUT}  ${lines.length} lines`);
