// Role leaderboards: five ranked metrics per role, weighted by rank.
//
// This replaces exclusive assignment, which was the wrong shape. Sorting each
// player into one box forced a four-way partition onto a set that is not
// partitioned that way, and whoever sat top of an axis got its label whether or
// not it described him. Worse, it made the answer depend on the pool: a
// category with no genuine members ranked whoever came closest, which is noise
// wearing a category name.
//
// A leaderboard per role asks the question that was actually wanted — who best
// does THIS job — and it answers honestly even when a player does two. A man
// can lead the false nines and place third among complete forwards; that is a
// fact about him, not a filing error.
//
// Metrics are RANKED, not equally weighted, because the roles are not defined
// by the same things. Goals belong in every role's five, but a poacher IS his
// goal rate while a false nine is his creation and his involvement, and goals
// come last. So the number one false nine can score fewer than the number
// three, which is the point: that is what distinguishes the role from a
// scoring table.
//
// Weights are rank-based and fixed: 5/15, 4/15, 3/15, 2/15, 1/15. Chosen for
// being monotonic and arbitrary-free rather than tuned - nothing here was
// adjusted after seeing which names came out where.
//
// Every metric below is in the 108-field tier (leagues from 2015/16, Champions
// League from 2003/04) and cleared the variance audit in
// episodes/002-strikers/types.md. Rejected there and not used: inside-box goal
// share (sd/mean 0.066, a near-constant), shot location (reconciles only from
// 2019/20), touches in the opposition box, expected goals and assists (recent
// seasons only).

// Rank weights for up to five metrics. A role with fewer uses the first n and
// the score renormalises by the weights actually present, so a four-metric role
// is not penalised for being honest about what the data measures.
export const RANK_WEIGHTS = [5 / 15, 4 / 15, 3 / 15, 2 / 15, 1 / 15];

/** Each role: five metrics in order of importance to that role.
 *  `dir` is +1 when more is the role, -1 when less is. */
export const ROLES = {
  "target man": {
    job: "Receives long, holds it up, wins it in the air",
    note: "Typed on aerial volume and hold-up play. Heading alone put " +
          "Ronaldo and Kane here on an earlier pass; ground duels and fouls " +
          "won are what actually separate holding the ball up.",
    // ground_duels_won_per90 was rank 2 here and has been REMOVED. It
    // correlates 0.928 with dribbles per 90 across these players, because
    // duels won while CARRYING the ball count in it — Messi wins 7.47 ground
    // duels per 90 from 0.60 aerials contested. It is a dribbling metric, and
    // it had put Messi third among target men.
    metrics: [
      { m: "aerials_contested_per90", dir: +1, why: "how often his side aims at him — the job" },
      { m: "headed_goal_share",       dir: +1, why: "scores with his head" },
      { m: "aerial_win_pct",          dir: +1, why: "wins what he contests" },
      { m: "fouls_won_per90",         dir: +1, why: "gets fouled holding the ball up" },
      { m: "npg_per90",               dir: +1, why: "still has to score" },
    ],
  },
  "poacher": {
    job: "Lives in the box and scores; does little else",
    note: "The one role where the goal rate leads. Low involvement is part " +
          "of the definition, not a shortcoming.",
    metrics: [
      { m: "npg_per90",        dir: +1, why: "the role IS the goal rate" },
      { m: "conversion_pct",   dir: +1, why: "takes the chances he gets" },
      { m: "touches_per90",    dir: -1, why: "minimal involvement outside the area" },
      { m: "offsides_per90",   dir: +1, why: "plays the last defender's shoulder" },
      { m: "passes_per90",     dir: -1, why: "not part of the build-up" },
    ],
  },
  "false nine": {
    job: "Drops into midfield; creates more than he finishes",
    note: "Goals come last of the five on purpose. A pure creator should " +
          "outrank a scorer here, or the list is just a goal table again.",
    metrics: [
      { m: "key_passes_per90",      dir: +1, why: "the role IS creation" },
      { m: "big_chances_per90",     dir: +1, why: "creates chances that should score" },
      { m: "own_half_passes_per90", dir: +1, why: "drops in — a pure nine does not pass in his own half" },
      { m: "passes_per90",          dir: +1, why: "part of the build-up" },
      { m: "npg_per90",             dir: +1, why: "scores, but it is not what defines him" },
    ],
  },
  "pressing forward": {
    job: "Leads the press and wins the ball high",
    note: "Built on the two widest-spread metrics in the data. FOUR metrics, " +
          "not five: the clean pressing signals in this source are possession " +
          "won high, tackles and interceptions, and fouls conceded. Ground " +
          "duels won would be the obvious fifth and is a dribbling metric " +
          "(0.928 correlation with dribbles per 90). Padding to five with " +
          "something that does not measure pressing would be the same mistake " +
          "as filling a third bar because the layout wants one.",
    metrics: [
      { m: "possession_won_att_third_per90", dir: +1, why: "wins it high — the job" },
      { m: "tackles_interceptions_per90",    dir: +1, why: "engages rather than shepherds" },
      { m: "fouls_per90",                    dir: +1, why: "the cost of pressing hard" },
      { m: "npg_per90",                      dir: +1, why: "still has to score" },
    ],
  },
};
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

export const METRICS_USED = [
  ...new Set(Object.values(ROLES).flatMap((r) => r.metrics.map((x) => x.m))),
];

/** Mean and sd per metric over a set of profiles: the scale every score is
 *  read against. Extracted so it can be FROZEN. A z-score is relative to the
 *  population it was computed over, so adding a player to the pool moves
 *  everybody's number. When a player is to be measured without disturbing a
 *  published ranking — an honourable mention, a late addition — score him
 *  against the ranking pool's baseline rather than recomputing one that
 *  includes him. Same scale, no silent reordering of the names already shown. */
export function baseline(profiles) {
  const out = {};
  for (const k of METRICS_USED) {
    const v = profiles
      .map((p) => p.metrics[k])
      .filter((x) => typeof x === "number" && Number.isFinite(x));
    if (v.length < 2) { out[k] = null; continue; }
    const mu = mean(v);
    const sd = Math.sqrt(mean(v.map((x) => (x - mu) ** 2)));
    out[k] = sd > 0 ? { mu, sd, n: v.length } : null;
  }
  return out;
}

/** z-scores per metric, then a weighted score per role. Profiles are
 *  [{ player, metrics }] from typology.metrics().
 *  `against`: a baseline() to score on instead of these profiles' own. */
export function rankRoles(profiles, { against = null } = {}) {
  const base = against ?? baseline(profiles);
  const z = {};
  for (const k of METRICS_USED) {
    const b = base[k];
    z[k] = b
      ? (x) => (typeof x === "number" && Number.isFinite(x) ? (x - b.mu) / b.sd : null)
      : () => null;
  }

  const out = {};
  for (const [role, def] of Object.entries(ROLES)) {
    const scored = profiles.map((p) => {
      const terms = def.metrics.map((spec, i) => {
        const s = z[spec.m](p.metrics[spec.m]);
        return s === null ? null : { ...spec, z: s, w: RANK_WEIGHTS[i], contrib: RANK_WEIGHTS[i] * spec.dir * s };
      });
      const have = terms.filter(Boolean);
      const missing = def.metrics.filter((_, i) => !terms[i]).map((x) => x.m);
      // a missing metric drops its term and the surviving weights renormalise,
      // so it is never an imputed zero reading as "average at this". The top
      // metric is mandatory: without it the role is not scored at all.
      if (!terms[0] || have.length < 3) {
        return { player: p.player, player_id: p.player_id, score: null, missing, terms: have };
      }
      const wsum = have.reduce((a, t) => a + t.w, 0);
      return {
        player: p.player, player_id: p.player_id,
        score: Math.round((have.reduce((a, t) => a + t.contrib, 0) / wsum) * 1000) / 1000,
        missing, terms: have,
      };
    }).filter((x) => x.score !== null).sort((a, b) => b.score - a.score);
    out[role] = scored;
  }
  return out;
}

/** The overall list: the unweighted mean of a player's four role scores, which
 *  measures how close he comes to doing all four jobs — not who is best.
 *  Defined in model/methodology.md before it was ever run.
 *
 *  Scored only for players present in EVERY role. A mean over three jobs is not
 *  a mean over four, and averaging whatever happens to be present would reward
 *  missing data. Players short of the full set are returned separately so the
 *  omission is visible rather than silent. */
export function overall(ranked) {
  const roles = Object.keys(ranked);
  const seen = new Map();
  for (const role of roles) {
    for (const p of ranked[role]) {
      if (!seen.has(p.player)) seen.set(p.player, { player: p.player, player_id: p.player_id, scores: {} });
      seen.get(p.player).scores[role] = p.score;
    }
  }
  const full = [], partial = [];
  for (const p of seen.values()) {
    const got = roles.filter((r) => typeof p.scores[r] === "number");
    if (got.length < roles.length) {
      partial.push({ ...p, missing: roles.filter((r) => !got.includes(r)) });
      continue;
    }
    const m = got.reduce((a, r) => a + p.scores[r], 0) / roles.length;
    full.push({ ...p, score: Math.round(m * 1000) / 1000 });
  }
  return { ranked: full.sort((a, b) => b.score - a.score), unscored: partial };
}
