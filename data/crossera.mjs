// The cross-era segment: strikers whose peak fell before the deep-data era.
//
// The trap this module exists to avoid is a unit mismatch, and it is a bad one
// because both numbers are true. The cached pre-2015 lists will happily report
// Cristiano Ronaldo on 428 ranked goals and Zlatan Ibrahimović on 289 — career
// spans of twenty competition-seasons. The modern role pool reports Robert
// Lewandowski on 143 — three seasons. Putting 289 beside 143 on a frame would
// be two real figures arranged into a lie.
//
// So the cross-era comparison uses the SAME unit as the ranking: the player's
// best three seasons, league and Champions League pooled, and nothing but the
// metrics every era carries — goals and assists.
//
// Era is decided by the data rather than by hand: a player belongs to the
// historic segment when at least two of his best three seasons began before
// 2015. That places the straddlers without anyone choosing where Ronaldo goes.

import { strikerPool } from "./strikers.mjs";
import { seasonStartYear } from "./season.mjs";

const CUTOFF = 2015;

/** Pool a season's competition rows for one field, tracking coverage.
 *  A censored list omits a player below its top 50, so a missing field is
 *  unknown, not zero: `complete` is false and the sum is a floor. */
function poolField(rows, field) {
  let sum = 0, have = 0;
  for (const r of rows) {
    const v = r.stats?.[field];
    if (typeof v === "number") { sum += v; have++; }
  }
  return { sum, have, of: rows.length, complete: have === rows.length };
}

/** Peak three seasons for one pooled player row, by pooled goals. */
export function peakThree(row, { count = 3 } = {}) {
  const bySeason = new Map();
  for (const r of row.rows) {
    if (!bySeason.has(r.season)) bySeason.set(r.season, []);
    bySeason.get(r.season).push(r);
  }
  const seasons = [...bySeason.entries()].map(([season, rows]) => ({
    season,
    start: seasonStartYear(season),
    competitions: rows.map((r) => r.competition),
    clubs: [...new Set(rows.map((r) => r.club).filter(Boolean))],
    goals: poolField(rows, "goals"),
    assists: poolField(rows, "assists"),
  }));
  // goals are the selector, and a season whose goals are a floor would be
  // selected on an understatement. Rank on what is there and say which.
  seasons.sort((a, b) => b.goals.sum - a.goals.sum);
  return seasons.slice(0, count);
}

export function crossEra({ from = 2000, to = 2026, minGoals = 60, count = 3 } = {}) {
  const { rows, comp_seasons, partial } = strikerPool({ from, to, minGoals });
  const out = rows.map((r) => {
    const peak = peakThree(r, { count });
    const pre = peak.filter((s) => s.start !== null && s.start < CUTOFF).length;
    const goals = peak.reduce((a, s) => a + s.goals.sum, 0);
    const assists = peak.reduce((a, s) => a + s.assists.sum, 0);
    return {
      player: r.player, player_id: r.player_id,
      position: Object.entries(r.positions).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "?",
      era: pre >= Math.ceil(count / 2) ? "pre" : "modern",
      peak_seasons: peak.map((s) => s.season),
      seasons_before_cutoff: pre,
      goals, goals_complete: peak.every((s) => s.goals.complete),
      assists, assists_complete: peak.every((s) => s.assists.complete),
      detail: peak,
    };
  });
  return { players: out, comp_seasons, partial };
}
