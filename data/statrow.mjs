// Shared rendering for a provider season row: which of the 108 fields are worth a
// human's time, how they group, and the rules about zeroes.
//
// Split out of data/ballondor-fullstats.mjs when a second reference document needed
// the same rules. One copy, so a correction cannot land in one file and not the other.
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


export { GROUPS, num, relevant, renderRow, ZERO_IS_THE_POINT };
