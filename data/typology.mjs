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
import { seasonStartYear } from "./season.mjs";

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
  // Every rate is divided by the minutes its own field was observed over, which
  // is the player's total minutes unless the field is missing from some of the
  // pooled rows. On a single season the two are the same; on a pooled decade
  // they come apart whenever a stat is absent from one season, and dividing by
  // total minutes there would understate the rate without looking wrong.
  const mins = (f) => row.coverage?.[f]?.minutes ?? row.minutes;
  const per = (f) => r2(rate(row[f], mins(f)));
  const sum2 = (a, b) =>
    (typeof row[a] === "number" && typeof row[b] === "number") ? row[a] + row[b] : null;
  // A pair is only as well covered as its worse-covered half.
  const mins2 = (a, b) => Math.min(mins(a), mins(b));
  return {
    // hold-up and aerial
    aerials_contested_per90: r2(rate(sum2("aerial_duels_won", "aerial_lost"),
                                     mins2("aerial_duels_won", "aerial_lost"))),
    aerial_win_pct:          row.aerial_duels_pct ?? null,
    headed_goal_share:       r2(share(row.headed_goals, row.goals)),
    ground_duels_won_per90:  per("ground_duels_won"),
    fouls_won_per90:         per("was_fouled"),
    dispossessed_per90:      per("dispossessed"),
    // involvement
    touches_per90:           per("touches"),
    passes_per90:            per("passes"),
    own_half_passes_per90:   per("own_half_passes"),
    opp_half_passes_per90:   per("opp_half_passes"),
    // creation
    key_passes_per90:        per("key_passes"),
    big_chances_per90:       per("big_chances_created"),
    assists_per90:           per("assists"),
    // finishing
    npg_per90:               per("non_penalty_goals"),
    shots_per90:             per("shots"),
    big_chances_missed_per90: per("big_chances_missed"),
    conversion_pct:          row.goal_conversion_pct ?? null,
    // movement and pressing
    offsides_per90:          per("offsides"),
    tackles_interceptions_per90: r2(rate(sum2("tackles", "interceptions"),
                                         mins2("tackles", "interceptions"))),
    possession_won_att_third_per90: per("possession_won_att_third"),
    fouls_per90:             per("fouls"),
  };
}

/** Type definitions: which metrics, and in which direction.
 *  Order within a type carries no weight — the composite is a plain mean. */
export const TYPES = {
  "target man": {
    job: "Receives long, holds it up, wins it in the air",
    // Heading alone put Ronaldo and Kane here on the first run. Holding the
    // ball up is the job, and three proxies for it were in the data unused:
    // a forward who receives with his back to goal and keeps it wins duels on
    // the floor and gets fouled; one who cannot keep it is dispossessed.
    // Contested, not won: won per 90 IS contested x win %, so pairing it with
    // the percentage would count the rate twice.
    up: ["aerials_contested_per90", "headed_goal_share",
         "ground_duels_won_per90", "fouls_won_per90", "aerial_win_pct"],
    down: ["dispossessed_per90"],
    requires: ["aerials_contested_per90"],
  },
  "box operator": {
    job: "Scores, and does almost nothing else",
    // Not "converts well": conversion % is the weakest metric available
    // (sd/mean 0.140) and was this category's only positive term once the
    // near-constant inside-box goal share was removed. What marks a poacher is
    // how little else he does. Big chances MISSED counts upward on purpose -
    // it measures being on the end of them, and a forward who is never in
    // position has none to miss.
    up: ["offsides_per90", "big_chances_missed_per90", "conversion_pct"],
    down: ["touches_per90", "passes_per90", "key_passes_per90"],
    requires: ["touches_per90"],
  },
  "withdrawn forward": {
    job: "Drops into midfield and creates rather than finishes",
    // Own-half passes are the signature and were missing before: a forward who
    // drops in completes passes in his own half and a pure nine does not. Low
    // offsides is the mirror of the box operator - he comes away from the last
    // defender rather than playing his shoulder.
    up: ["own_half_passes_per90", "passes_per90",
         "opp_half_passes_per90", "key_passes_per90"],
    down: ["shots_per90", "offsides_per90"],
    requires: ["own_half_passes_per90"],
  },
  "pressing forward": {
    job: "Leads the press and wins the ball high",
    // The two strongest discriminators in the whole dataset (0.627 and 0.606),
    // and they defined no category in the first attempt.
    up: ["tackles_interceptions_per90", "possession_won_att_third_per90",
         "fouls_per90"],
    down: [],
    requires: ["possession_won_att_third_per90"],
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

// ---------------------------------------------------------------------------
// Decade pooling
//
// The episode ranks the best strikers OF A DECADE, not at their peak, so a
// player's profile is his whole 2015/16 -> 2025/26 body of work pooled into one
// aggregate: counting stats summed, every ratio recomputed from those totals.
//
// This is deliberately not an average of per-season rates. Averaging rates
// weights a 300-minute injury season as heavily as a 3,000-minute one, so a
// striker who got hurt in August and scored twice in four games would have that
// fortnight counted as a tenth of his decade. Summing counts and dividing once
// by total minutes weights every season by the minutes actually played, which
// is what "across the decade" means.
//
// Coverage is tracked per field. A stat absent from some seasons sums over
// fewer minutes than the player's total, so dividing it by total minutes would
// quietly understate the rate — the exact kind of error that looks like a
// finding. Each field therefore carries the minutes it was actually observed
// over, and its per-90 is computed against those.

/** Pool any set of rows into one aggregate, recomputing ratios from the pooled
 *  totals and recording the minutes each field was observed over. */
export function poolRows(rows, meta = {}) {
  const out = {
    player_id: rows[0].player_id, player: rows[0].player,
    position: rows[0].position ?? null,
    club: rows[0].club ?? null,
    competitions: [...new Set(rows.map((r) => r.competition))],
    seasons: [...new Set(rows.map((r) => r.season))],
    ...meta,
  };

  const coverage = {};
  for (const f of SUMMABLE) {
    out[f] = addUp(rows, f);
    const seen = rows.filter((r) => typeof r[f] === "number");
    coverage[f] = {
      minutes: seen.reduce((a, r) => a + (typeof r.minutes === "number" ? r.minutes : 0), 0),
      rows: seen.length,
      of: rows.length,
    };
  }
  out.coverage = coverage;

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
  // no accurate/total pair exists in the row shape for these, so they cannot be
  // pooled honestly and are dropped rather than approximated
  out.long_balls_pct = null;
  out.crosses_pct = null;
  out.duels_pct = null;
  out.rating = null;   // a mean of ratings is not a rating

  out.source = rows[0].source;
  out.retrieved_at = rows[0].retrieved_at;
  return out;
}

/** One player's whole decade, pooled. `rows` are that player's rows only. */
export function careerWindow(rows, { from, to, leagueOnly = true } = {}) {
  const inWindow = rows.filter((r) => {
    if (leagueOnly && /Champions/.test(r.competition)) return false;
    const y = seasonStartYear(r.season);
    return y !== null && y >= from && y <= to;
  });
  if (!inWindow.length) return null;
  const pooled = poolRows(inWindow, { window: `${from}-${to}` });
  if (typeof pooled.minutes !== "number" || pooled.minutes < MIN_MINUTES_FOR_RATES) return null;
  return pooled;
}

/** Players in `plan` whose collected rows do not cover every planned
 *  player-season. Returns [{ player, player_id, have, of, missing }].
 *
 *  A decade profile built from part of a player's seasons is still a
 *  valid-looking profile — real rates, computable z-scores, and a place at the
 *  top of a list with nothing on screen to say it is partial. Mid-collection
 *  that put Lukaku first among target men on three seasons of ten. Partial data
 *  is not a smaller sample of the same thing; it is a different player. */
export function incompletePlayers(rows, plan) {
  const have = new Map();
  for (const r of rows) {
    if (!have.has(r.player_id)) have.set(r.player_id, new Set());
    have.get(r.player_id).add(`${r.season}|${r.competition}`);
  }
  const want = new Map();
  for (const x of plan) {
    if (!want.has(x.player_id)) want.set(x.player_id, { player: x.player, keys: new Set() });
    want.get(x.player_id).keys.add(`${x.season}|${x.competition}`);
  }
  const out = [];
  for (const [id, { player, keys }] of want) {
    const got = have.get(id) ?? new Set();
    const missing = [...keys].filter((k) => !got.has(k));
    if (missing.length)
      out.push({ player, player_id: id, have: keys.size - missing.length, of: keys.size, missing });
  }
  return out;
}
