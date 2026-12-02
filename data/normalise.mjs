// Raw provider payloads -> the one row shape the model consumes.
// Every row carries where it came from and when. A value with no source is a
// value we will not put on screen.

/** Fields the model reads. Anything absent stays null — never zero, never guessed. */
export const PLAYER_SEASON_FIELDS = [
  "player_id", "player", "position", "competition", "competition_id",
  "season", "season_id", "club",
  "appearances", "starts", "minutes",
  "goals", "assists", "big_chances_created", "big_chances_missed",
  "key_passes", "passes", "passes_accurate", "pass_pct",
  "final_third_passes", "long_balls", "long_balls_pct",
  "crosses", "crosses_pct", "shots", "shots_on_target", "dribbles",
  "tackles", "interceptions", "duels_won", "duels_pct",
  "possession_won_att_third", "touches", "rating",
  "source", "retrieved_at", "endpoint",
];

const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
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
