// The full picture: every role list with every metric behind it, and the
// overall table. Generated from the same lists.json the video reads, so this
// cannot disagree with what goes on screen.
//   node data/report.mjs > episodes/002-strikers/lists-full.md
import fs from "node:fs";
import { ROLES, RANK_WEIGHTS } from "./roles.mjs";

const L = JSON.parse(fs.readFileSync("episodes/002-strikers/lists.json", "utf8"));

const LABEL = {
  aerials_contested_per90: ["Aerial duels contested", "/90", 2],
  headed_goal_share: ["Goals headed", "%", 1, 100],
  aerial_win_pct: ["Aerial duels won", "%", 1],
  fouls_won_per90: ["Fouls won", "/90", 2],
  npg_per90: ["Non-penalty goals", "/90", 3],
  conversion_pct: ["Shot conversion", "%", 1],
  touches_per90: ["Touches", "/90", 1],
  passes_per90: ["Passes", "/90", 1],
  offsides_per90: ["Offsides", "/90", 2],
  key_passes_per90: ["Key passes", "/90", 2],
  big_chances_per90: ["Big chances created", "/90", 2],
  own_half_passes_per90: ["Passes in own half", "/90", 2],
  possession_won_att_third_per90: ["Possession won in final third", "/90", 2],
  tackles_interceptions_per90: ["Tackles + interceptions", "/90", 2],
  fouls_per90: ["Fouls committed", "/90", 2],
};
const val = (m, raw) => {
  const [, unit, dp, mul = 1] = LABEL[m] ?? [m, "", 2];
  return (raw * mul).toFixed(dp) + unit;
};
const name = (m) => (LABEL[m] ?? [m])[0];
const sign = (z) => (z >= 0 ? "+" : "−") + Math.abs(z).toFixed(2);

const out = [];
out.push("# Episode 002 — every list, every metric\n");
out.push("Generated from `episodes/002-strikers/lists.json` by `data/report.mjs`.");
out.push("Do not hand-edit either file; rerun `node data/cli.mjs lists` instead.\n");
out.push(`Model: **the decade**, ${L.window}, **${L.competitions}**. A player's profile is`);
out.push("his whole record across that window pooled into one aggregate — counting stats");
out.push("summed, ratios recomputed from those totals, each rate divided by the minutes its");
out.push("own field was observed over. Not an average of per-season rates, which would");
out.push("weight a 300-minute injury season as heavily as a 3,000-minute one.\n");
out.push(`Pool: **${L.pool} forwards scored**, of whom **${L.centre_forwards} are listed** —`);
out.push("a player is listed only if `positionsDetailed` contains `ST` or `CF`. Everyone in");
out.push("the pool is still scored, and anyone held out who would have placed is named");
out.push("under his list with the position he is listed as.\n");
out.push(`**\`z\`** is how far the player sits from this pool of ${L.pool}, in standard`);
out.push("deviations, *already signed for the role* — so `+` always means \"more like this");
out.push("role\", even where the metric is one you want less of (a poacher's touches).\n");
out.push("**Score** is the weighted mean of those z-scores, weights 5/4/3/2/1 by metric");
out.push(`rank. **0 = the average of these ${L.pool}**, not zero ability.\n`);

for (const [role, list] of Object.entries(L.lists)) {
  const def = ROLES[role];
  out.push(`\n## ${role.toUpperCase()} — ${def.job}\n`);
  out.push("| # | metric | weight | why it is here |");
  out.push("|---|---|---|---|");
  def.metrics.forEach((m, i) => {
    out.push(`| ${i + 1} | **${name(m.m)}**${m.dir < 0 ? " *(lower is better)*" : ""} | ${(RANK_WEIGHTS[i] * 15).toFixed(0)}/15 | ${m.why} |`);
  });
  out.push("");
  const cols = def.metrics.map((m) => name(m.m));
  out.push(`| # | player | score | goals | assists | ${cols.join(" | ")} |`);
  out.push(`|---|---|---|---|---|${cols.map(() => "---").join("|")}|`);
  for (const e of list) {
    const byM = new Map(e.terms.map((t) => [t.m, t]));
    const cells = def.metrics.map((spec) => {
      const t = byM.get(spec.m);
      if (!t) return "—";
      return `${val(spec.m, t.raw)}<br><sub>z ${sign(t.z * spec.dir)}</sub>`;
    });
    out.push(`| ${e.rank} | **${e.player}** | ${e.score.toFixed(3)} | ${e.goals} | ${e.assists} | ${cells.join(" | ")} |`);
  }
  out.push("");
  out.push(`Coverage: ` + list.map((e) =>
    `${e.player.split(" ").pop()} (${e.seasons.length} seasons, ${e.minutes.toLocaleString("en-GB")} min)`
  ).join(" · ") + "\n");

  const out_ = L.held_out?.[role] ?? [];
  if (out_.length) {
    out.push("Held out by position, with where each would have placed:\n");
    for (const e of out_)
      out.push(`- **${e.player}** would have been **#${e.rank}** (${e.score.toFixed(3)}) — ${e.reason}`);
    out.push("");
  }
}

out.push("\n## OVERALL — closest to doing all four jobs\n");
out.push("The unweighted mean of a player's four role scores. Not a ranking of who is");
out.push("best: it measures how close a player comes to doing every one of the four jobs,");
out.push("and the roles pull against each other, so the mean is structurally capped.\n");
out.push("| # | player | overall | target man | poacher | false nine | pressing | goals | assists |");
out.push("|---|---|---|---|---|---|---|---|---|");
L.overall.forEach((r, i) => {
  const c = ["target man", "poacher", "false nine", "pressing forward"]
    .map((k) => (r.scores[k] >= 0 ? "+" : "−") + Math.abs(r.scores[k]).toFixed(3));
  out.push(`| ${i + 1} | **${r.player}** | ${r.score.toFixed(3)} | ${c.join(" | ")} | ${r.goals} | ${r.assists} |`);
});

for (const e of L.overall_held_out ?? [])
  out.push(`\nHeld out by position: **${e.player}** would have been **#${e.wouldBe}** (${e.score.toFixed(3)}) — ${e.reason}`);
for (const e of L.overall_unscored ?? [])
  out.push(`\nNot scored overall: **${e.player}** — no score in ${e.missing.join(", ")}. A mean over` +
           ` three jobs is not a mean over four, so he is withheld rather than averaged.`);

out.push("\n## Where every listed player placed\n");
out.push("| player | target man | poacher | false nine | pressing | lists reached |");
out.push("|---|---|---|---|---|---|");
const roles = Object.keys(L.lists);
const placed = {};
for (const role of roles) for (const e of L.lists[role]) (placed[e.player] ??= {})[role] = e.rank;
const reach = (p) => Object.keys(placed[p]).length;
const order = Object.keys(placed).sort((a, b) =>
  reach(b) - reach(a) || Math.min(...Object.values(placed[a])) - Math.min(...Object.values(placed[b])));
for (const p of order) {
  const cells = roles.map((r) => (placed[p]?.[r] ? `#${placed[p][r]}` : "—"));
  out.push(`| ${p} | ${cells.join(" | ")} | ${reach(p)} |`);
}

// Counted, never asserted: an earlier version of this file carried the sentence
// "Nobody reaches all four. Three players reach three." as prose, and the model
// behind it had already changed.
const tally = {};
for (const p of order) (tally[reach(p)] ??= []).push(p);
const word = ["none", "one", "two", "three", "four"];
out.push("");
for (const n of Object.keys(tally).map(Number).sort((a, b) => b - a))
  out.push(`${tally[n].length} player${tally[n].length === 1 ? "" : "s"} reach${tally[n].length === 1 ? "es" : ""}` +
           ` ${word[n]} of the four lists: ${tally[n].join(", ")}.`);
console.log(out.join("\n"));
