// node --test data/typology.test.mjs

import test from "node:test";
import assert from "node:assert/strict";
import { incompletePlayers, poolRows, careerWindow, metrics } from "./typology.mjs";

const row = (over = {}) => ({
  player_id: 1, player: "A Striker", season: "19/20", competition: "ENG-Premier League",
  minutes: 2700, goals: 20, non_penalty_goals: 18, shots: 80,
  aerial_duels_won: 30, aerial_lost: 30, headed_goals: 4, was_fouled: 40,
  touches: 1200, passes: 600, own_half_passes: 100, opp_half_passes: 500,
  key_passes: 40, big_chances_created: 10, offsides: 20, tackles: 10,
  interceptions: 5, possession_won_att_third: 15, fouls: 20, assists: 5,
  ground_duels_won: 50, duels_lost: 60, dispossessed: 30, big_chances_missed: 8,
  passes_accurate: 480, ...over,
});

const plan = [
  { player_id: 1, player: "A Striker", season: "19/20", competition: "ENG-Premier League" },
  { player_id: 1, player: "A Striker", season: "20/21", competition: "ENG-Premier League" },
  { player_id: 2, player: "B Striker", season: "19/20", competition: "ITA-Serie A" },
];

test("a player missing any planned season is reported incomplete", () => {
  const got = incompletePlayers([row()], plan);
  const a = got.find((x) => x.player_id === 1);
  assert.ok(a, "player 1 collected one of two seasons and must be flagged");
  assert.equal(a.have, 1);
  assert.equal(a.of, 2);
});

test("a player with every planned season is not reported", () => {
  const rows = [row(), row({ season: "20/21" }), row({ player_id: 2, player: "B Striker", competition: "ITA-Serie A" })];
  assert.deepEqual(incompletePlayers(rows, plan), []);
});

test("a player with no rows at all is reported, not skipped", () => {
  // The dangerous shape: absent entirely, so a loop over collected rows would
  // never see him and the list would simply be shorter with no warning.
  const got = incompletePlayers([], plan);
  assert.equal(got.length, 2);
  assert.deepEqual(got.map((x) => x.have), [0, 0]);
});

test("extra rows outside the plan do not mask a missing one", () => {
  const rows = [row(), row({ season: "15/16" }), row({ season: "16/17" })];
  const a = incompletePlayers(rows, plan).find((x) => x.player_id === 1);
  assert.ok(a, "20/21 is still missing even though three rows exist");
  assert.equal(a.have, 1);
});

test("pooling sums counts and recomputes ratios from the totals", () => {
  const pooled = poolRows([
    row({ minutes: 900, goals: 10, shots: 40, aerial_duels_won: 10, aerial_lost: 10 }),
    row({ season: "20/21", minutes: 900, goals: 5, shots: 60, aerial_duels_won: 5, aerial_lost: 35 }),
  ]);
  assert.equal(pooled.minutes, 1800);
  assert.equal(pooled.goals, 15);
  // conversion is 15/100, not the mean of 25% and 8.3%
  assert.equal(pooled.goal_conversion_pct, 15);
  // aerial win is 15/60, not the mean of 50% and 12.5%
  assert.equal(pooled.aerial_duels_pct, 25);
});

test("a rate uses the minutes its own field was observed over", () => {
  // goals present in both seasons, touches only in the first. Dividing touches
  // by all 1800 minutes would halve the real rate.
  const pooled = poolRows([
    row({ minutes: 900, touches: 600 }),
    row({ season: "20/21", minutes: 900, touches: null }),
  ]);
  assert.equal(pooled.coverage.touches.minutes, 900);
  assert.equal(metrics(pooled).touches_per90, 60);   // 600 / (900/90), not 30
});

test("careerWindow keeps only in-window league seasons", () => {
  const rows = [
    row({ season: "14/15" }),                                    // before the window
    row({ season: "19/20" }),
    row({ season: "19/20", competition: "UEFA-Champions League" }), // excluded
  ];
  const c = careerWindow(rows, { from: 2015, to: 2026, leagueOnly: true });
  assert.deepEqual(c.seasons, ["19/20"]);
  assert.deepEqual(c.competitions, ["ENG-Premier League"]);
  assert.equal(c.minutes, 2700);
});
