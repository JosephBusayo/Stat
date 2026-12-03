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

export const FIELDS = [
  "goals", "penaltyGoals", "expectedGoals", "assists",
  "bigChancesCreated", "keyPasses", "totalShots", "bigChancesMissed",
];

/** Every player who ranked in a goals top-50 in the window, with per-field
 *  coverage. Cache-only: a competition-season that is not cached is skipped
 *  rather than fetched, so this never spends a request. */
export function strikerPool({ from = 2015, to = 2026, minGoals = 40 } = {}) {
  const agg = new Map();
  const skipped = [];
  let comp_seasons = 0;

  for (const [comp, t] of Object.entries(api.COMPETITIONS)) {
    let list;
    try { list = api.seasons(t, { cachedOnly: true }).data.seasons ?? []; } catch { continue; }
    for (const s of list) {
      const m = /^(\d{2})\/(\d{2})$/.exec(s.year ?? "");
      if (!m) continue;
      const start = 2000 + Number(m[1]);
      if (start < from || start > to) continue;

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

  return { rows, comp_seasons, skipped: [...new Set(skipped)] };
}

/** Which player-seasons are worth spending a request on.
 *
 *  Typing a striker needs aerial, box-touch and heading data, none of which is
 *  in the pooled lists — so each candidate costs one request per season. Full
 *  careers would run to hundreds; a player's best seasons are what the typology
 *  is actually about, so the plan asks for those and says so on screen. */
export function peakSeasons(row, { count = 3 } = {}) {
  return [...row.rows]
    .sort((a, b) => (b.stats.goals ?? 0) - (a.stats.goals ?? 0))
    .slice(0, count)
    .map((r) => ({
      player_id: r.player_id, player: r.player,
      competition: r.competition, season: r.season, club: r.club,
      goals_ranked: r.stats.goals ?? null,
    }));
}
