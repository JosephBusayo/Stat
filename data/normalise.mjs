// Raw provider payloads -> the one row shape the model consumes.
// Every row carries where it came from and when. A value with no source is a
// value we will not put on screen.

/** Fields the model reads. Anything absent stays null — never zero, never guessed. */
export const PLAYER_SEASON_FIELDS = [
  "player_id", "player", "position", "competition", "competition_id",
  "season", "season_id", "club",
  "appearances", "starts", "minutes",
  "goals", "assists", "big_chances_created", "big_chances_missed",
  // striker typology (episode 002). Every one of these is in the 108-field
  // tier that holds steady across 2015/16 -> 2025/26. touchesInOppBox,
  // expectedGoals and expectedAssists are deliberately NOT here: they appear
  // only in recent seasons, so a metric built on them would be era-correlated
  // and would systematically flatter whoever played most recently.
  "penalty_goals", "non_penalty_goals",
  "aerial_duels_won", "aerial_duels_pct", "aerial_lost", "headed_goals",
  "goals_inside_box", "goals_outside_box",
  "shots_inside_box", "shots_outside_box",
  "goal_conversion_pct", "pass_to_assist",
  "left_foot_goals", "right_foot_goals",
  // hold-up play, involvement depth and off-ball movement. All fully
  // populated across the 108-field tier, so all usable from 2015/16 in the
  // leagues and 2003/04 in Europe. Added after the first typology run showed
  // the categories were being built from aerials alone, because nobody had
  // checked what else was there: ground duels, fouls won and dispossessions
  // measure holding the ball up far more directly than heading does, own-half
  // passes measure how deep a forward drops, and offsides measures running
  // the shoulder of the last defender.
  "ground_duels_won", "ground_duels_pct", "duels_lost",
  "was_fouled", "fouls", "dispossessed", "possession_lost",
  "own_half_passes", "opp_half_passes", "final_third_passes_total",
  "offsides", "attempt_assists", "crosses_total",
  "shots_off_target", "blocked_shots", "free_kick_goals",
  "scoring_frequency",
  "key_passes", "passes", "passes_accurate", "pass_pct",
  "final_third_passes", "long_balls", "long_balls_pct",
  "crosses", "crosses_pct", "shots", "shots_on_target", "dribbles",
  "tackles", "interceptions", "duels_won", "duels_pct",
  "possession_won_att_third", "touches", "rating",
  "source", "retrieved_at", "endpoint",
];

const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

/** Shot-location fields, but only when they add up.
 *
 *  In 2015/16 the provider returns shotsFromInsideTheBox: 0 and
 *  shotsFromOutsideTheBox: 0 alongside totalShots: 47 — present, populated,
 *  and impossible. This is the nastiest shape the missing-data problem takes:
 *  an absent field is catchable with a null check, but a field that is there
 *  and says zero passes every check we had and then silently reads as "this
 *  striker never shot from inside the box", which is precisely the signal the
 *  typology keys on.
 *
 *  So they are trusted only when inside + outside equals the shot total, and
 *  nulled together when they do not. Location data that cannot account for
 *  every shot cannot describe where a striker shoots from. */
function shotLocation(s) {
  const inside = num(s.shotsFromInsideTheBox);
  const outside = num(s.shotsFromOutsideTheBox);
  const total = num(s.totalShots);
  if (inside === null || outside === null || total === null) return { inside: null, outside: null };
  if (inside + outside !== total) return { inside: null, outside: null };
  return { inside, outside };
}
const pct = (v) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v * 10) / 10 : null);

/** One player's season statistics response -> a player_season row. */
export function playerSeasonRow(record, ctx) {
  const s = record?.data?.data?.statistics;
  if (!s) return null;
  return {
    player_id: ctx.player_id, player: ctx.player, position: ctx.position ?? null,
    competition: ctx.competition, competition_id: ctx.competition_id,
    season: ctx.season, season_id: ctx.season_id, club: ctx.club ?? null,

    appearances: num(s.appearances), starts: num(s.matchesStarted), minutes: num(s.minutesPlayed),
    goals: num(s.goals), assists: num(s.assists),

    penalty_goals: num(s.penaltyGoals),
    // null, not the raw goal count, when penalties are unknown: subtracting an
    // unknown as if it were zero would print a non-penalty figure that is only
    // a raw one wearing a better name.
    non_penalty_goals: (num(s.goals) !== null && num(s.penaltyGoals) !== null)
      ? num(s.goals) - num(s.penaltyGoals) : null,
    aerial_duels_won: num(s.aerialDuelsWon),
    aerial_duels_pct: pct(s.aerialDuelsWonPercentage),
    aerial_lost: num(s.aerialLost),
    headed_goals: num(s.headedGoals),
    goals_inside_box: num(s.goalsFromInsideTheBox),
    goals_outside_box: num(s.goalsFromOutsideTheBox),
    shots_inside_box: shotLocation(s).inside,
    shots_outside_box: shotLocation(s).outside,
    goal_conversion_pct: pct(s.goalConversionPercentage),
    pass_to_assist: num(s.passToAssist),
    left_foot_goals: num(s.leftFootGoals), right_foot_goals: num(s.rightFootGoals),
    big_chances_created: num(s.bigChancesCreated), big_chances_missed: num(s.bigChancesMissed),
    key_passes: num(s.keyPasses),
    passes: num(s.totalPasses), passes_accurate: num(s.accuratePasses),
    pass_pct: pct(s.accuratePassesPercentage),
    final_third_passes: num(s.accurateFinalThirdPasses),
    long_balls: num(s.accurateLongBalls), long_balls_pct: pct(s.accurateLongBallsPercentage),
    crosses: num(s.accurateCrosses), crosses_pct: pct(s.accurateCrossesPercentage),
    shots: num(s.totalShots), shots_on_target: num(s.shotsOnTarget),
    dribbles: num(s.successfulDribbles),
    tackles: num(s.tackles), interceptions: num(s.interceptions),
    duels_won: num(s.totalDuelsWon), duels_pct: pct(s.totalDuelsWonPercentage),
    possession_won_att_third: num(s.possessionWonAttThird),

    ground_duels_won: num(s.groundDuelsWon),
    ground_duels_pct: pct(s.groundDuelsWonPercentage),
    duels_lost: num(s.duelLost),
    was_fouled: num(s.wasFouled), fouls: num(s.fouls),
    dispossessed: num(s.dispossessed), possession_lost: num(s.possessionLost),
    own_half_passes: num(s.accurateOwnHalfPasses),
    opp_half_passes: num(s.accurateOppositionHalfPasses),
    final_third_passes_total: num(s.accurateFinalThirdPasses),
    offsides: num(s.offsides),
    attempt_assists: num(s.totalAttemptAssist),
    crosses_total: num(s.totalCross),
    shots_off_target: num(s.shotsOffTarget), blocked_shots: num(s.blockedShots),
    free_kick_goals: num(s.freeKickGoal),
    scoring_frequency: num(s.scoringFrequency),
    touches: num(s.touches), rating: num(s.rating),

    source: record.source, retrieved_at: record.retrieved_at, endpoint: record.endpoint,
  };
}

/** Per-90 rates. Below the minutes floor they are noise, so they are not computed. */
export const MIN_MINUTES_FOR_RATES = 900;
export function per90(row, field) {
  const v = row[field], m = row.minutes;
  if (v === null || m === null || m < MIN_MINUTES_FOR_RATES) return null;
  return Math.round((v / (m / 90)) * 1000) / 1000;
}

/** Positions as the provider reports them, mapped to our own taxonomy.
 *  The provider gives one letter, which is too coarse on its own — role is
 *  refined later from the player's actual output, not assumed here. */
export const POSITION = { G: "GK", D: "DEF", M: "MID", F: "FWD" };
