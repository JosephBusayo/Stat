// Striker typology — the rule in model/methodology.md, executed.
//
// Pre-registered before the data was collected, which is the only reason the
// categories mean anything: a typology written after looking at the numbers is
// a justification, and it fails invisibly because every figure in it checks
// out. Nothing in here is tuned, and there is no override for a player we
// would rather see somewhere else.
//
// Every metric is in the 108-field tier that holds steady across 2015/16 ->
// 2025/26. touchesInOppBox, expectedGoals and expectedAssists are excluded on
// purpose: they exist only in recent seasons, so they would describe Haaland
// richly and Lewandowski's peak not at all.

import { MIN_MINUTES_FOR_RATES } from "./normalise.mjs";

const r2 = (x) => (x === null ? null : Math.round(x * 1000) / 1000);

/** A rate per 90, or null — never a zero standing in for "unknown". */
const rate = (v, minutes) =>
  (typeof v === "number" && typeof minutes === "number" && minutes > 0)
    ? v / (minutes / 90) : null;

/** A share of a total, or null. Zero denominator is unknown, not zero. */
const share = (part, whole) =>
  (typeof part === "number" && typeof whole === "number" && whole > 0)
    ? part / whole : null;

/** The metrics the types are built from. Each is a rate, a share or a
 *  percentage, so a long season cannot buy a player into a category. */
export function metrics(row) {
  const m = row.minutes;
  return {
    npg_per90:            r2(rate(row.non_penalty_goals, m)),
    shots_per90:          r2(rate(row.shots, m)),
    assists_per90:        r2(rate(row.assists, m)),
    big_chances_per90:    r2(rate(row.big_chances_created, m)),
    key_passes_per90:     r2(rate(row.key_passes, m)),
    pass_to_assist_per90: r2(rate(row.pass_to_assist, m)),
    aerials_won_per90:    r2(rate(row.aerial_duels_won, m)),
    aerial_win_pct:       row.aerial_duels_pct ?? null,
    headed_goal_share:    r2(share(row.headed_goals, row.goals)),
    inside_box_share:     r2(share(row.goals_inside_box, row.goals)),
    conversion_pct:       row.goal_conversion_pct ?? null,
  };
}

/** Type definitions: which metrics, and in which direction.
 *  Order within a type carries no weight — the composite is a plain mean. */
export const TYPES = {
  "target man": {
    job: "Wins it in the air, holds it up, plays with his back to goal",
    // volume before percentage: a win rate rewards a man who contests three
    // duels and wins two over one who contests fifteen and wins nine, and the
    // target man's job is to be the out-ball, which is a volume job.
    up: ["aerials_won_per90", "aerial_win_pct", "headed_goal_share"],
    down: [],
    // the volume term is not optional. Renormalising over whatever survived
    // could score a target man on win percentage alone, which is the exact
    // thing the note above says not to do.
    requires: ["aerials_won_per90"],
  },
  "box finisher": {
    job: "Lives in the area and converts",
    up: ["inside_box_share", "conversion_pct"],
    requires: ["inside_box_share"],
    // without a negative term this collapses into "good forward": what marks a
    // poacher is not that he scores more, but that scoring is all he does.
    down: ["key_passes_per90", "big_chances_per90"],
  },
  "complete forward": {
    job: "Scores and creates, both at elite level",
    up: ["npg_per90", "assists_per90", "big_chances_per90"],
    down: [],
    requires: ["npg_per90"],
    // scoring and creating are multiplied, not added, so goals alone cannot
    // buy entry. See conjunction() below.
    conjunction: [["npg_per90"], ["assists_per90", "big_chances_per90"]],
  },
  "false nine": {
    job: "Drops in; creates more than he finishes",
    up: ["key_passes_per90", "big_chances_per90", "pass_to_assist_per90"],
    down: ["shots_per90", "inside_box_share"],
    requires: ["key_passes_per90", "shots_per90"],
  },
};

/** Mean and standard deviation of the values that exist. */
function moments(values) {
  const v = values.filter((x) => typeof x === "number" && Number.isFinite(x));
  if (v.length < 2) return null;
  const mean = v.reduce((a, b) => a + b, 0) / v.length;
  const sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length);
  return sd > 0 ? { mean, sd, n: v.length } : null;
}

/** Type a set of players against each other.
 *
 *  `players` is [{ player, player_id, rows }] where rows are player_season
 *  rows for one player. Percentiles are relative to THIS set — the best
 *  strikers of the window — not to all forwards, because "which of these does
 *  which job" is the question. Said once on screen. */
export function typeStrikers(players, {
  peakSeasons = 3, straddle = 0.3, minTerms = 2,
} = {}) {
  // one profile per player: the mean of his best scoring seasons above the
  // minutes floor, so a type describes a peak rather than a cameo
  const profiles = players.map((p) => {
    const eligible = p.rows.filter((r) =>
      typeof r.minutes === "number" && r.minutes >= MIN_MINUTES_FOR_RATES);
    const used = [...eligible]
      .sort((a, b) => (b.goals ?? 0) - (a.goals ?? 0))
      .slice(0, peakSeasons);
    const ms = used.map(metrics);
    const mean = {};
    const coverage = {};
    for (const k of Object.keys(metrics(p.rows[0] ?? {}))) {
      const vals = ms.map((x) => x[k]).filter((x) => typeof x === "number");
      mean[k] = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
      coverage[k] = { have: vals.length, of: ms.length };
    }
    return {
      player: p.player, player_id: p.player_id,
      seasons_used: used.map((r) => `${r.competition} ${r.season}`),
      dropped_for_minutes: eligible.length < p.rows.length
        ? p.rows.length - eligible.length : 0,
      metrics: mean, coverage,
    };
  }).filter((p) => p.seasons_used.length > 0);

  // z-scores across the set, per metric
  const z = {};
  for (const k of Object.keys(profiles[0]?.metrics ?? {})) {
    const mo = moments(profiles.map((p) => p.metrics[k]));
    z[k] = mo
      ? (v) => (typeof v === "number" ? (v - mo.mean) / mo.sd : null)
      : () => null;
  }

  const scored = profiles.map((p) => {
    const types = {};
    for (const [name, def] of Object.entries(TYPES)) {
      const terms = [];
      const unavailable = [];
      for (const k of def.up) {
        const s = z[k](p.metrics[k]);
        s === null ? unavailable.push(k) : terms.push(s);
      }
      for (const k of def.down) {
        const s = z[k](p.metrics[k]);
        s === null ? unavailable.push(k) : terms.push(-s);
      }
      // a missing metric is DROPPED and the rest renormalised — it never
      // becomes a zero, which would read as "average at this" and could push a
      // player out of a category on evidence that does not exist
      // a type with too little left to stand on is not scored at all, rather
      // than scored on a remnant: renormalising over one surviving metric
      // produces a confident number from almost no evidence
      const missingRequired = (def.requires ?? [])
        .filter((k) => z[k](p.metrics[k]) === null);
      let score = (terms.length >= Math.min(minTerms, def.up.length + def.down.length)
                   && missingRequired.length === 0)
        ? terms.reduce((a, b) => a + b, 0) / terms.length
        : null;

      // the conjunction: a complete forward has to clear both halves, so the
      // composite is pulled to the weaker one rather than averaging over it
      if (score !== null && def.conjunction) {
        const halves = def.conjunction.map((group) => {
          const ss = group.map((k) => z[k](p.metrics[k])).filter((x) => x !== null);
          return ss.length ? Math.max(...ss) : null;
        });
        score = halves.some((h) => h === null) ? null : Math.min(...halves);
      }
      types[name] = {
        score: score === null ? null : r2(score),
        terms_used: terms.length, unavailable,
        missing_required: missingRequired,
      };
    }

    const ranked = Object.entries(types)
      .filter(([, t]) => t.score !== null)
      .sort((a, b) => b[1].score - a[1].score);

    const [primary, second] = ranked;
    return {
      ...p, types,
      primary: primary ? primary[0] : null,
      primary_score: primary ? primary[1].score : null,
      second: second ? second[0] : null,
      margin: primary && second ? r2(primary[1].score - second[1].score) : null,
      // named out loud in the narration rather than hidden: the awkward case is
      // the interesting beat, and it is a finding, not a defect in the method
      straddle: !!(primary && second && primary[1].score - second[1].score < straddle),
      // every player in the set is elite, so someone is last. A best composite
      // at or below the set average on its own defining axis is not a type,
      // and claiming one would be the method overreaching.
      no_clear_type: !!(primary && primary[1].score <= 0),
    };
  });

  return scored.sort((a, b) => (b.primary_score ?? -99) - (a.primary_score ?? -99));
}
