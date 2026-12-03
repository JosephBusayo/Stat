// Normalise within competition AND season.
//
// NOT THE DEFAULT RANKING. Kept for commentary only.
//
// This divides by each competition-season's elite level, which has the effect of
// making 18 assists in Ligue 1 equal to 20 in the Premier League. It never judges
// a league "better", but it is still a grading system the audience cannot see or
// check, and raw totals are what "similar statistics" means to a viewer.
//
// Use it to explain context in words, not to reorder a table.
//
// This is what the video promises. A raw count compares a Bundesliga season
// directly against a Premier League one, which ignores that the leagues differ
// in style, in how many chances exist, and in how generously a given provider
// records them. Scoring each figure against the players in that same
// competition that same year removes all of it at once, without needing a
// league-strength coefficient anyone could argue with.
//
// Not a percentile, and not a z-score.
//
// Percentile was the first attempt and it fails at exactly the wrong end: De
// Bruyne tops all three creation metrics in his season, so he sits at the 100th
// percentile on each, and so does anyone else who leads their own league. Nine
// players tied on 100. The measure saturates precisely where the comparison
// needs to discriminate.
//
// A z-score fails differently: these distributions are long-tailed, and one
// runaway season distorts the scale for everyone else in it.
//
// So each figure is expressed as a **multiple of that competition-season's
// elite level**, defined as its 90th-percentile value. League and era are
// controlled for, and how far clear a player was is preserved: leading your
// league by a nose and leading it by half again are no longer the same number.

export function buildScales(rows, metrics) {
  const scales = new Map();
  for (const r of rows) {
    const key = `${r.competition_id}|${r.season_id}`;
    if (!scales.has(key)) scales.set(key, Object.fromEntries(metrics.map((m) => [m, []])));
    const bucket = scales.get(key);
    for (const m of metrics) {
      const v = r.ranked_in?.[m];
      if (typeof v === "number") bucket[m].push(v);
    }
  }
  for (const bucket of scales.values())
    for (const m of metrics) bucket[m].sort((a, b) => a - b);
  return scales;
}

/** Value at a quantile of a sorted array. */
export function quantile(sorted, q) {
  if (!sorted?.length) return null;
  const i = Math.min(sorted.length - 1, Math.max(0, Math.round(q * (sorted.length - 1))));
  return sorted[i];
}

/** The level that counts as elite in this competition-season. */
export const eliteLevel = (sorted) => {
  const v = quantile(sorted, 0.9);
  return v && v > 0 ? v : null;
};

/** Normalised vector for one row, or null if too much is missing. */
export function normalisedVector(row, metrics, scales, { maxMissing = 1 } = {}) {
  const bucket = scales.get(`${row.competition_id}|${row.season_id}`);
  if (!bucket) return null;
  let missing = 0;
  const v = metrics.map((m) => {
    const elite = eliteLevel(bucket[m]);
    if (elite === null) return null;
    const raw = row.ranked_in?.[m];
    if (typeof raw !== "number") {
      missing++;
      // absent from the top-50 list: cap at that list's lowest, not zero
      const floor = bucket[m][0];
      return floor === undefined ? null : floor / elite;
    }
    return raw / elite;
  });
  if (missing > maxMissing || v.some((x) => x === null)) return null;
  return v;
}

/** Similarity on normalised vectors: distance in elite-multiple space. */
export function similarNormalised(ref, rows, metrics, {
  position = "M", minAppearances = 15, limit = 15,
} = {}) {
  const scales = buildScales(rows, metrics);
  const refV = normalisedVector(ref, metrics, scales);
  if (!refV) throw new Error("reference row could not be normalised");

  return rows
    .filter((r) => !(r.player_id === ref.player_id && r.season_id === ref.season_id))
    .filter((r) => !position || r.position === position)
    .filter((r) => (r.ranked_in.appearances ?? 0) >= minAppearances)
    .map((r) => {
      const v = normalisedVector(r, metrics, scales);
      if (!v) return null;
      // relative difference, so a metric with a big multiple does not dominate
      const d = Math.sqrt(v.reduce((a, x, i) =>
        a + ((x - refV[i]) / Math.max(refV[i], 0.2)) ** 2, 0) / v.length);
      return { ...r, _v: v, _refV: refV, _similarity: Math.round(Math.max(0, 1 - d) * 1000) / 10 };
    })
    .filter(Boolean)
    .sort((a, b) => b._similarity - a._similarity)
    .slice(0, limit);
}
