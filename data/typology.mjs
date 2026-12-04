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

/** Counting stats add across competitions; percentages do not.
 *
 *  A striker's season is his league season plus his European one — 20 league
 *  goals and 5 in the Champions League is a 25-goal season, and that is how
 *  anyone discussing it would count. So rows for the same player and season
 *  are pooled before anything is computed from them.
 *
 *  Percentages are RECOMPUTED from their components, never averaged. Averaging
 *  an 81.8% aerial rate over 11 European duels with a 42% rate over 180 league
 *  duels would weight eleven duels as heavily as a hundred and eighty. Both of
 *  the percentages the typology uses happen to be derivable from counts that do
 *  add up, which is the only reason pooling is safe here:
 *    aerial win %  = won / (won + lost)
 *    conversion %  = goals / shots
 *  A percentage whose components are not both present becomes null rather than
 *  being carried over from one competition as if it covered both. */
const SUMMABLE = [
  "appearances", "starts", "minutes",
  "goals", "assists", "penalty_goals", "non_penalty_goals",
  "big_chances_created", "big_chances_missed", "key_passes",
  "passes", "passes_accurate", "final_third_passes", "long_balls",
  "crosses", "shots", "shots_on_target", "dribbles",
  "tackles", "interceptions", "duels_won", "possession_won_att_third", "touches",
  "aerial_duels_won", "aerial_lost", "headed_goals",
  "goals_inside_box", "goals_outside_box",
  "shots_inside_box", "shots_outside_box",
  "pass_to_assist", "left_foot_goals", "right_foot_goals",
  "ground_duels_won", "duels_lost", "was_fouled", "fouls",
  "dispossessed", "possession_lost", "own_half_passes", "opp_half_passes",
  "final_third_passes_total", "offsides", "attempt_assists", "crosses_total",
  "shots_off_target", "blocked_shots", "free_kick_goals",
];

/** Sum of the values that exist, or null when none do. Never treats a missing
 *  value as a zero — one competition's silence must not read as a zero that
 *  drags the pooled total below the truth. */
const addUp = (rows, field) => {
  const vals = rows.map((r) => r[field]).filter((v) => typeof v === "number");
  return vals.length ? vals.reduce((a, b) => a + b, 0) : null;
};

/** Pool one player's rows for a single season across competitions. */
export function combineSeason(rows) {
  if (rows.length === 1) return { ...rows[0], competitions: [rows[0].competition] };
  const out = {
    player_id: rows[0].player_id, player: rows[0].player,
    position: rows[0].position ?? null,
    season: rows[0].season,
    club: rows[0].club ?? null,
    competitions: rows.map((r) => r.competition),
    competition: rows.map((r) => r.competition).join(" + "),
  };
  for (const f of SUMMABLE) out[f] = addUp(rows, f);

  const ratio = (a, b) =>
    (typeof a === "number" && typeof b === "number" && b > 0)
      ? Math.round((a / b) * 1000) / 10 : null;
  out.aerial_duels_pct = (out.aerial_duels_won !== null && out.aerial_lost !== null)
    ? ratio(out.aerial_duels_won, out.aerial_duels_won + out.aerial_lost) : null;
  out.goal_conversion_pct = ratio(out.goals, out.shots);
  out.pass_pct = ratio(out.passes_accurate, out.passes);
  out.ground_duels_pct = (out.ground_duels_won !== null && out.duels_lost !== null)
    ? ratio(out.ground_duels_won, out.ground_duels_won + out.duels_lost) : null;
  out.scoring_frequency = (out.minutes !== null && out.goals)
    ? Math.round(out.minutes / out.goals) : null;
  // these have no accurate/total pair in the row shape, so they cannot be
  // pooled honestly and are dropped rather than approximated
  out.long_balls_pct = null;
  out.crosses_pct = null;
  out.duels_pct = null;
  out.rating = null;   // a mean of ratings is not a rating

  out.source = rows[0].source;
  out.retrieved_at = rows[0].retrieved_at;
  out.endpoint = rows.map((r) => r.endpoint);
  return out;
}

/** Pool every row of a player into one row per season. */
export function combineSeasons(rows) {
  const bySeason = new Map();
  for (const r of rows) {
    if (!bySeason.has(r.season)) bySeason.set(r.season, []);
    bySeason.get(r.season).push(r);
  }
  return [...bySeason.values()].map(combineSeason);
}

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
    // CONTESTED, not won: see the note on TYPES["target man"]
    aerials_contested_per90: r2(rate(
      (typeof row.aerial_duels_won === "number" && typeof row.aerial_lost === "number")
        ? row.aerial_duels_won + row.aerial_lost : null, m)),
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
    // CORRECTED after the first run, and the correction is in the instrument,
    // not in the answers. aerials_won_per90 IS contested-per-90 x win%, so
    // pairing it with aerial_win_pct counted the rate twice and contradicted
    // this file's own rule that volume leads. Duels CONTESTED per 90 is the
    // volume term proper: how often a side aims at him, which is the target
    // man's job. Win % stays as the separate quality term.
    up: ["aerials_contested_per90", "aerial_win_pct", "headed_goal_share"],
    down: [],
    requires: ["aerials_contested_per90"],
  },
  "box finisher": {
    job: "Lives in the area and converts",
    // inside_box_share was REMOVED after the first run. Across fifteen elite
    // strikers it ranged 0.77 to 1.00 with sd/mean of 0.066 - three times
    // flatter than any other candidate and effectively a constant, because
    // every elite striker scores about 93% of his goals inside the box. A
    // z-score over a near-constant turns noise into a confident-looking term,
    // and this one was REQUIRED for the category. A discriminant has to
    // discriminate; this one cannot, on any set of players.
    //
    // Inside-box SHOT share would be the natural replacement and is not
    // available: shot location begins at 2019/20 (0 of 39 collected rows
    // before it, 39 of 39 after), so half the window has none.
    //
    // What is left is conversion against low creation: he takes the chances
    // in the area and does nothing else. Thinner than intended, and said so.
    up: ["conversion_pct"],
    requires: ["conversion_pct"],
    down: ["key_passes_per90", "big_chances_per90", "shots_per90"],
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
    // inside_box_share dropped here too, for the same reason
    down: ["shots_per90"],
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
    // league + Champions League pooled into one row per season before anything
    // is measured, so a peak season is the whole season
    const seasonRows = combineSeasons(p.rows);
    const eligible = seasonRows.filter((r) =>
      typeof r.minutes === "number" && r.minutes >= MIN_MINUTES_FOR_RATES);
    const used = [...eligible]
      .sort((a, b) => (b.goals ?? 0) - (a.goals ?? 0))
      .slice(0, peakSeasons);
    const ms = used.map(metrics);
    const mean = {};
    const coverage = {};
    for (const k of Object.keys(metrics(seasonRows[0] ?? {}))) {
      const vals = ms.map((x) => x[k]).filter((x) => typeof x === "number");
      mean[k] = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
      coverage[k] = { have: vals.length, of: ms.length };
    }
    return {
      player: p.player, player_id: p.player_id,
      seasons_used: used.map((r) =>
        `${r.season} (${(r.competitions ?? []).length} comps, ${r.minutes} min)`),
      dropped_for_minutes: eligible.length < seasonRows.length
        ? seasonRows.length - eligible.length : 0,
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
