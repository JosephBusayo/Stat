// Career totals aggregated from every cached competition-season.
//
// Coverage is the Big 5 leagues plus the Champions League, 2000/01 onward —
// so these are "career in Europe's major competitions", not lifetime totals.
// Say that on screen: a player's early years in a smaller league are not here,
// and pretending otherwise would be the kind of quiet inaccuracy that costs
// a channel its credibility.

import { loadAllPools } from "./similar.mjs";

const SUM = ["goals", "assists", "bigChancesCreated", "keyPasses"];

export function careers({ from = 2000, to = 2026, minSeasons = 4 } = {}) {
  const rows = loadAllPools({ from, to });
  const byPlayer = new Map();

  for (const r of rows) {
    if (!byPlayer.has(r.player_id))
      byPlayer.set(r.player_id, {
        player_id: r.player_id, player: r.player, position: r.position,
        clubs: new Set(), competitions: new Set(), seasons: new Set(),
        totals: Object.fromEntries(SUM.map((k) => [k, 0])),
        // a metric only exists for a player-season if the era recorded it
        measured: Object.fromEntries(SUM.map((k) => [k, 0])),
        appearances: 0,
      });
    const p = byPlayer.get(r.player_id);
    if (r.club) p.clubs.add(r.club);
    p.competitions.add(r.competition);
    p.seasons.add(`${r.competition}|${r.season}`);
    p.appearances += r.ranked_in.appearances ?? 0;
    for (const k of SUM) {
      const v = r.ranked_in[k];
      if (typeof v === "number") { p.totals[k] += v; p.measured[k] += 1; }
    }
  }

  return [...byPlayer.values()]
    .map((p) => ({
      ...p,
      clubs: [...p.clubs], competitions: [...p.competitions],
      season_count: new Set([...p.seasons].map((s) => s.split("|")[1])).size,
    }))
    .filter((p) => p.season_count >= minSeasons);
}

/** Career similarity on accumulated output.
 *
 *  Per-season rates were the first attempt and they fail badly: pooled data
 *  only records a season when the player made a top-50 list, so someone with
 *  two outstanding years scores the same rate as a man who sustained it for
 *  fourteen. It surfaced squad players above Hall-of-Famers.
 *
 *  A career comparison is about what was accumulated — total goals, assists,
 *  chances created — because sustaining output IS the thing being compared.
 *  Season count is reported beside the score, never folded into it, so a
 *  shorter career that reached the same numbers reads as the achievement it is. */
export function similarCareers(ref, all, { position = "M", limit = 12 } = {}) {
  const KEYS = ["goals", "assists", "bigChancesCreated", "keyPasses"];
  const refR = KEYS.map((k) => ref.totals[k]);
  if (refR.some((x) => !x)) throw new Error("reference career incomplete");

  return all
    .filter((p) => p.player_id !== ref.player_id)
    .filter((p) => !position || p.position === position)
    .map((p) => {
      // a career needs real volume behind it to be comparable at all
      if (p.appearances < 150) return null;
      const v = KEYS.map((k) => p.totals[k]);
      if (v.some((x) => !x)) return null;
      const d = Math.sqrt(v.reduce((a, x, i) =>
        a + ((x - refR[i]) / refR[i]) ** 2, 0) / v.length);
      return { ...p, _rates: v, _similarity: Math.round(Math.max(0, 1 - d) * 1000) / 10 };
    })
    .filter(Boolean)
    .sort((a, b) => b._similarity - a._similarity)
    .slice(0, limit);
}
