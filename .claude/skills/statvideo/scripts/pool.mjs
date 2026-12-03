// Candidate pool from a single top-players call.
//
// One request returns 26 ranked categories of up to 50 players each. Union them
// and you have every notable player in that competition-season, with id, name
// and position, for one request instead of hundreds. Ranking inside those lists
// is also enough to shortlist before spending a request per player.

export function poolFromTopPlayers(record, ctx) {
  const cats = record?.data?.data?.topPlayers;
  if (!cats) return [];
  const byId = new Map();

  for (const [category, entries] of Object.entries(cats)) {
    for (const e of entries ?? []) {
      const p = e.player; if (!p?.id) continue;
      if (!byId.has(p.id)) {
        byId.set(p.id, {
          player_id: p.id, player: p.name, position: p.position ?? null,
          club: e.team?.name ?? null,
          competition: ctx.competition, competition_id: ctx.competition_id,
          season: ctx.season, season_id: ctx.season_id,
          ranked_in: {},
        });
      }
      const row = byId.get(p.id);
      const st = e.statistics ?? {};
      for (const [k, v] of Object.entries(st)) {
        if (["id", "type", "statisticsType"].includes(k)) continue;
        row.ranked_in[k] = v;
      }
      row.ranked_in.appearances ??= st.appearances ?? null;
      row.ranked_in[`_rank_${category}`] = (entries.indexOf(e) + 1);
    }
  }
  return [...byId.values()];
}

/** Shortlist creators without spending a request each: the top-players lists
 *  already rank assists, key passes and big chances created. */
export function shortlistCreators(pool, { position = "M", limit = 25 } = {}) {
  const score = (r) => {
    const a = r.ranked_in.assists ?? 0;
    const k = r.ranked_in.keyPasses ?? 0;
    const b = r.ranked_in.bigChancesCreated ?? 0;
    return a * 3 + b * 2 + k * 0.4;
  };
  return pool
    .filter((r) => !position || r.position === position)
    .map((r) => ({ ...r, _creator_score: Math.round(score(r) * 10) / 10 }))
    .sort((x, y) => y._creator_score - x._creator_score)
    .slice(0, limit);
}
