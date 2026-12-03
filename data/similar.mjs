// Find the player-seasons most like a reference season, using only what the
// cached pools already hold. No API requests.
//
// Honest limit: pools are the top ~50 per category, so a player absent from a
// category is not "zero" — they are outside that top 50. Missing values are
// therefore capped at that list's lowest value and the row is flagged, rather
// than treated as zero, which would flatter them.

import * as api from "./providers/sportsapipro.mjs";
import { poolFromTopPlayers } from "./pool.mjs";
import { seasonStartYear } from "./season.mjs";

export const CREATION = ["assists", "bigChancesCreated", "keyPasses"];

/** Seasons still being played. Their totals are partial, so comparing them to
 *  a completed season on raw counts rewards nothing but the calendar. */
export const IN_PROGRESS = new Set(["26/27"]);

export function loadAllPools({ from = 2015, to = 2026, includeInProgress = false } = {}) {
  const out = [];
  for (const [comp, t] of Object.entries(api.COMPETITIONS)) {
    let list;
    try { list = api.seasons(t).data.seasons ?? []; } catch { continue; }
    for (const s of list) {
      const m = /^(\d{2})\/(\d{2})$/.exec(s.year ?? "");
      if (!m) continue;
      const start = seasonStartYear(s.year ?? "");
      if (start < from || start > to) continue;
      if (!includeInProgress && IN_PROGRESS.has(s.year)) continue;
      let rec; try { rec = api.topPlayers(t, s.id); } catch { continue; }
      const pool = poolFromTopPlayers(rec, {
        competition: comp, competition_id: t, season: s.year, season_id: s.id });
      // floor per category: the lowest value present in this season's list
      const floor = {};
      for (const k of CREATION) {
        const vals = pool.map((p) => p.ranked_in[k]).filter((v) => typeof v === "number");
        floor[k] = vals.length ? Math.min(...vals) : 0;
      }
      for (const p of pool) {
        p._floor = floor;
        p._missing = CREATION.filter((k) => typeof p.ranked_in[k] !== "number");
      }
      out.push(...pool);
    }
  }
  return out;
}

const valueOf = (row, k) =>
  typeof row.ranked_in[k] === "number" ? row.ranked_in[k] : row._floor[k];

/** Similarity on the creation profile, scaled so each metric counts equally.
 *  Scored against the reference, not against the whole population, because the
 *  question is "how close to THIS season", not "who is best". */
export function similarTo(ref, rows, { position = "M", minAppearances = 15, limit = 15 } = {}) {
  const refV = CREATION.map((k) => valueOf(ref, k));
  const scale = refV.map((v) => (v > 0 ? v : 1));

  return rows
    .filter((r) => r.player_id !== ref.player_id)
    .filter((r) => !position || r.position === position)
    .filter((r) => (r.ranked_in.appearances ?? 0) >= minAppearances)
    .filter((r) => r._missing.length <= 1)
    .map((r) => {
      const v = CREATION.map((k) => valueOf(r, k));
      // relative distance per metric, then root-mean-square
      const d = Math.sqrt(v.reduce((a, x, i) =>
        a + Math.pow((x - refV[i]) / scale[i], 2), 0) / v.length);
      return { ...r, _similarity: Math.round(Math.max(0, 1 - d) * 1000) / 10, _v: v };
    })
    .sort((a, b) => b._similarity - a._similarity)
    .slice(0, limit);
}

export function findSeason(rows, name, comp, season) {
  return rows.find((r) =>
    r.player.toLowerCase().includes(name.toLowerCase()) &&
    (!comp || r.competition === comp) && (!season || r.season === season));
}
