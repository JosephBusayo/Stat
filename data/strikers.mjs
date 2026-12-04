// Candidate striker pool, built entirely from the cached top-players responses.
//
// Two hard limits govern everything here, and both are easy to ship a false
// number through.
//
// 1. THE LISTS ARE CENSORED. A top-players response carries 50 ranked entries
//    per category. A player outside a category's top 50 has no entry, so the
//    field is ABSENT — not zero. Reading absence as zero produced "Haaland:
//    13 goals from 0 shots" and "0 assists in 2024/25", both false, both built
//    from real API values. Every figure here therefore travels with the number
//    of seasons that actually carried it (`have` of `of`), and a sum whose
//    `have < of` is a FLOOR across ranked seasons, never a total. Totals come
//    from the per-player statistics endpoint, one request per player-season.
//
// 2. THE POSITION LABEL IS A SINGLE LETTER AND IT IS WRONG OFTEN ENOUGH TO
//    MATTER. Firmino and Salah are both "M". Filtering on position === "F"
//    silently drops a 267-goal forward and the brief's own false-nine example.
//    So position is reported, never filtered on — the same rule the skill
//    already applies to comparison pools.

import * as api from "./providers/sportsapipro.mjs";
import { poolFromTopPlayers } from "./pool.mjs";
import { seasonStartYear, bySeasonDescending } from "./season.mjs";

export const FIELDS = [
  "goals", "penaltyGoals", "expectedGoals", "assists",
  "bigChancesCreated", "keyPasses", "totalShots", "bigChancesMissed",
];

/** The one competition-season that is still being played, if any.
 *
 *  A season in progress is indistinguishable from a finished one in the
 *  response, and 2026/27 sat in the cache a third played (13 appearances of
 *  38). Folding it into a career total adds partial goals to a complete figure
 *  and drags every per-season rate down.
 *
 *  The first attempt compared every season against the fullest one that
 *  competition had on record, and that was wrong, because competition formats
 *  change: Ligue 1 went from 38 games to 34 in 2023/24 and the Champions
 *  League league phase from 13 to 17 in 2024/25, so a max-based baseline
 *  mislabelled nine finished seasons as in progress.
 *
 *  A format change is a step that persists; a season in progress is only ever
 *  the newest one, and it grows. So only the most recent cached season is a
 *  candidate, and only when it is short against the one before it. A season
 *  cut short and then abandoned — Ligue 1 2019/20, stopped at 28 games — is
 *  left in, because that was the season: the table stood.
 */
function inProgressSeason(api, poolFromTopPlayers, tid, comp, seasons) {
  const ordered = bySeasonDescending(seasons);

  const appsOf = (s) => {
    let rec;
    try { rec = api.topPlayers(tid, s.id, { cachedOnly: true }); } catch { return null; }
    if (!rec?.cached) return null;
    const pool = poolFromTopPlayers(rec, { competition: comp, season: s.year });
    return Math.max(0, ...pool.map((p) => p.ranked_in.appearances ?? 0));
  };

  const cached = [];
  for (const s of ordered) {
    const a = appsOf(s);
    if (a !== null) cached.push({ year: s.year, apps: a });
    if (cached.length === 2) break;
  }
  if (cached.length < 2) return null;
  const [latest, previous] = cached;
  if (previous.apps > 0 && latest.apps < previous.apps * 0.9)
    return { year: latest.year, apps: latest.apps, expected: previous.apps };
  return null;
}

/** Every player who ranked in a goals top-50 in the window, with per-field
 *  coverage. Cache-only: a competition-season that is not cached is skipped
 *  rather than fetched, so this never spends a request.
 *
 *  `to` is inclusive and names a SEASON START, so 2025 means 2025/26. */
export function strikerPool({
  from = 2015, to = 2026, minGoals = 40,
} = {}) {
  const agg = new Map();
  const skipped = [];
  const partial = [];
  let comp_seasons = 0;

  for (const [comp, t] of Object.entries(api.COMPETITIONS)) {
    let list;
    try { list = api.seasons(t, { cachedOnly: true }).data.seasons ?? []; } catch { continue; }
    const live = inProgressSeason(api, poolFromTopPlayers, t, comp, list);
    for (const s of list) {
      const start = seasonStartYear(s.year);
      if (start === null || start < from || start > to) continue;

      if (live && s.year === live.year) {
        partial.push(`${comp} ${s.year} — ${live.apps} appearances against ${live.expected} last season`);
        continue;
      }

      let rec;
      try { rec = api.topPlayers(t, s.id, { cachedOnly: true }); }
      catch { skipped.push(`${comp} ${s.year}`); continue; }
      if (!rec?.cached) { skipped.push(`${comp} ${s.year}`); continue; }

      const pool = poolFromTopPlayers(rec, {
        competition: comp, competition_id: t, season: s.year, season_id: s.id });
      if (!pool.length) continue;
      comp_seasons++;

      for (const p of pool) {
        if (typeof p.ranked_in.goals !== "number") continue;
        if (!agg.has(p.player_id))
          agg.set(p.player_id, {
            player_id: p.player_id, player: p.player,
            positions: {}, clubs: new Set(), rows: [],
          });
        const a = agg.get(p.player_id);
        a.positions[p.position ?? "?"] = (a.positions[p.position ?? "?"] ?? 0) + 1;
        if (p.club) a.clubs.add(p.club);
        a.rows.push({
          competition: comp, season: p.season, club: p.club,
          player_id: p.player_id, player: p.player,
          stats: p.ranked_in,
        });
      }
    }
  }

  const rows = [...agg.values()].map((a) => {
    const o = {
      player_id: a.player_id, player: a.player,
      positions: a.positions, clubs: [...a.clubs],
      ranked_seasons: a.rows.length, rows: a.rows,
    };
    for (const f of FIELDS) {
      const vals = a.rows.map((r) => r.stats[f]).filter((v) => typeof v === "number");
      o[f] = {
        sum: Math.round(vals.reduce((s, v) => s + v, 0) * 100) / 100,
        have: vals.length, of: a.rows.length,
        complete: vals.length === a.rows.length,
      };
    }
    return o;
  })
  .filter((r) => r.goals.sum >= minGoals)
  .sort((x, y) => y.goals.sum - x.goals.sum);

  return {
    rows, comp_seasons,
    skipped: [...new Set(skipped)],
    partial: [...new Set(partial)],
  };
}

/** Which player-seasons are worth spending a request on.
 *
 *  Typing a striker needs aerial, box-location and heading data, none of which
 *  is in the pooled lists, so each candidate costs one request per
 *  player-season-competition. Full careers would run to hundreds; a player's
 *  best seasons are what the typology is about, so the plan asks for those.
 *
 *  A season means league AND Champions League, because that is what a season
 *  is: 20 league goals and 5 in Europe is a 25-goal season. So peak seasons
 *  are chosen on the COMBINED goal total and then every competition in that
 *  season is requested — otherwise the Champions League half of a peak season
 *  would be silently missing from a figure presented as the season's. */
export function peakSeasonPlan(row, { count = 3 } = {}) {
  const bySeason = new Map();
  for (const r of row.rows) {
    if (!bySeason.has(r.season)) bySeason.set(r.season, []);
    bySeason.get(r.season).push(r);
  }
  const seasons = [...bySeason.entries()]
    .map(([season, rows]) => ({
      season, rows,
      goals: rows.reduce((n, r) => n + (r.stats.goals ?? 0), 0),
    }))
    .sort((a, b) => b.goals - a.goals)
    .slice(0, count);

  return seasons.flatMap((s) => s.rows.map((r) => ({
    player_id: r.player_id, player: r.player,
    competition: r.competition, season: r.season, club: r.club,
    goals_ranked: r.stats.goals ?? null,
    season_goals_combined: s.goals,
  })));
}
