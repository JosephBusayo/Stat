// Build the episode 002 scene list from the verified role lists and the
// measured narration durations.
//
// Cue frames are DERIVED, never typed. Every ranked entry was written to one
// shape - "Number three. Harry Kane, 0.751. <metric sentence> <goals
// sentence>" - so the reveal points are found by parsing that shape and
// converting a word position to a frame against the line's measured length.
// If the shape changes the parse throws, which is the behaviour wanted: a
// silently mistimed cue is worse than a failed build.
import fs from "node:fs";
import { ROLES } from "../../data/roles.mjs";

const FPS = 30;
const lists = JSON.parse(fs.readFileSync("../episodes/002-strikers/lists.json", "utf8"));
const narr = JSON.parse(fs.readFileSync("narration-ep2.json", "utf8"));
const durs = JSON.parse(fs.readFileSync("src/durations-ep2.json", "utf8"));

const LABEL = {
  aerials_contested_per90: ["Aerial duels contested", "/90", 1],
  headed_goal_share: ["Goals headed", "%", 0, 100],
  aerial_win_pct: ["Aerial duels won", "%", 0],
  fouls_won_per90: ["Fouls won", "/90", 1],
  npg_per90: ["Non-penalty goals", "/90", 2],
  conversion_pct: ["Shot conversion", "%", 0],
  touches_per90: ["Touches", "/90", 0],
  passes_per90: ["Passes", "/90", 0],
  offsides_per90: ["Offsides", "/90", 1],
  key_passes_per90: ["Key passes", "/90", 2],
  big_chances_per90: ["Big chances created", "/90", 2],
  own_half_passes_per90: ["Passes in own half", "/90", 1],
  possession_won_att_third_per90: ["Possession won in final third", "/90", 2],
  tackles_interceptions_per90: ["Tackles + interceptions", "/90", 2],
  fouls_per90: ["Fouls committed", "/90", 2],
};
const fmt = (m, raw, z, dir) => {
  const [label, unit, dp, mul = 1] = LABEL[m] ?? [m, "", 2];
  // z carries the sign of the metric's direction so the bar reads "good" to the
  // right for a negative metric too - fewer touches is a poacher doing his job.
  return { label, unit, value: (raw * mul).toFixed(dp), z: Math.round(z * dir * 100) / 100 };
};

const byId = new Map(narr.map((n) => [n.id, n]));
const words = (s) => s.trim().split(/\s+/).filter(Boolean);

/** frame at which the Nth word is spoken, assuming even pace within the line.
 *  Episode 001 used the same model and the cues landed; a measured per-word
 *  timing would need forced alignment, which is not worth a second toolchain. */
const frameOfWord = (id, index) => {
  const total = words(byId.get(id).vo).length;
  const d = durs[id];
  if (!d) throw new Error(`no measured duration for ${id} - record before building scenes`);
  return Math.round((index / total) * d * FPS);
};

/** Split an entry line into its four written parts and return their word offsets. */
const entryCues = (id) => {
  const vo = byId.get(id).vo;
  // "Number three. Harry Kane, 0.751. <metric...> <goals...>"
  const m = /^Number \w+\.\s+(.+?),\s+([^.]+)\.\s+(.*)$/s.exec(vo);
  if (!m) throw new Error(`${id}: entry line does not match the written shape`);
  const head = words(`Number x. ${m[1]}, ${m[2]}.`).length;
  const rest = m[3].trim();
  // the goals sentence is the last one, and always starts with a number word
  const sentences = rest.split(/(?<=\.)\s+/).filter(Boolean);
  if (sentences.length < 2) throw new Error(`${id}: expected a metric sentence and a goals sentence`);
  const goalsWords = words(sentences[sentences.length - 1]).length;
  const metricStart = head;
  const goalsStart = head + words(rest).length - goalsWords;
  return {
    score: frameOfWord(id, words(`Number x. ${m[1]},`).length),
    metric: frameOfWord(id, metricStart),
    goals: frameOfWord(id, goalsStart),
  };
};

const ROLE_OF = { tm: "target man", po: "poacher", f9: "false nine", pf: "pressing forward" };
const RANK_OF = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
const ROLE_JOB = {
  "target man": "His side plays towards him",
  "poacher": "He lives in the box",
  "false nine": "He builds the attack he finishes",
  "pressing forward": "He wins the ball high",
};

/** On-screen text for the written scenes. The narration is NOT reproduced on
 *  the frame - episode 001's rule, and the reason this table exists: a scene
 *  that prints the sentence being spoken gives a viewer two jobs and makes the
 *  voice redundant. Each statement gets a distilled headline instead, and the
 *  build throws for any statement without one. */
const SAID = {
  "s01-hook":       { head: "There is no best striker", sub: "There are four different jobs" },
  "s02-premise":    { head: "Four lists. They disagree.", sub: "One for each job a number nine is asked to do" },
  "s03-scope":      { head: "2015/16 — 2025/26", sub: "League + Champions League pooled · each player's three best seasons" },
  "s04-ranked":     { head: "Ranked, not added", sub: "The first metric defines the role. Goals are not always first." },
  "s04-zero":       { head: "0 = average of this group", sub: "Not zero ability — average among elite goalscorers" },
  "s04-position":   { head: "Position reported, never filtered", sub: "The data calls Messi and Salah midfielders" },
  "s05-hm-intro":   { head: "Honourable mentions", sub: "The biggest scorers who never crack a top three" },
  "s05-hm-close":   { head: "Not worse players.", sub: "Measured on one job, somebody else did more of it." },
  "s10-ov-intro":   { head: "One list", sub: "Not the best striker — closest to doing all four jobs" },
  "s11-historic":   { head: "Before the data", sub: "Measured properly in their own episode",
                      names: ["Didier Drogba", "Zlatan Ibrahimović", "Thierry Henry",
                              "Samuel Eto'o", "Francesco Totti", "Wayne Rooney"] },
  "s12-close":      { head: "Which would you rank first?", sub: "Every metric and figure is in the description" },
};

const scenes = [];
for (const n of narr) {
  const id = n.id;
  const dur = durs[id];
  if (!dur) throw new Error(`no audio for ${id}`);
  const base = { id, frames: Math.round(dur * FPS) };

  const ent = /^s0[6-9]-(tm|po|f9|pf)-(one|two|three|four|five|six)$/.exec(id);
  const intro = /^s0[6-9]-(tm|po|f9|pf)-intro$/.exec(id);
  const ov = /^s10-ov-([1-5])$/.exec(id);

  if (ent) {
    const role = ROLE_OF[ent[1]], rank = RANK_OF[ent[2]];
    const e = lists.lists[role].find((x) => x.rank === rank);
    if (!e) throw new Error(`${id}: no entry ${rank} in ${role}`);
    scenes.push({ ...base, kind: "entry", cues: entryCues(id), props: {
      role, rank, player: e.player, score: e.score.toFixed(3),
      goals: e.goals, assists: e.assists, seasons: e.seasons,
      metrics: e.terms.slice(0, 3).map((t) => {
        const spec = ROLES[role].metrics.find((x) => x.m === t.m);
        if (!spec) throw new Error(`${id}: ${t.m} is not a metric of ${role}`);
        return fmt(t.m, t.raw, t.z, spec.dir);
      }),
    }});
  } else if (intro) {
    const role = ROLE_OF[intro[1]];
    const def = lists.lists[role].find((x) => x.rank === 1);
    scenes.push({ ...base, kind: "roleintro", props: {
      role, job: ROLE_JOB[role],
      metrics: def.terms.map((t) => LABEL[t.m]?.[0] ?? t.m),
    }, cues: { list: Math.round(dur * FPS * 0.22) } });
  } else if (ov) {
    const upto = 6 - Number(ov[1]);          // s10-ov-5 reveals 1 row, ov-1 reveals 5
    scenes.push({ ...base, kind: "overall", props: {
      rows: lists.overall.slice(0, 5).map((r) => ({
        player: r.player, score: r.score.toFixed(3),
        scores: r.scores, goals: r.goals, assists: r.assists })),
      reveal: upto,
    }});
  } else if (/^s05-hm-(ronaldo|mbappe|benzema)$/.test(id)) {
    const name = { ronaldo: "Cristiano Ronaldo", mbappe: "Kylian Mbappé", benzema: "Karim Benzema" }[id.split("-")[2]];
    const b = lists.best[name];
    if (!b) throw new Error(`${id}: ${name} not in the pool`);
    scenes.push({ ...base, kind: "mention", props: {
      player: name, goals: b.goals, assists: b.assists,
      best: b.best, bestRole: b.role, seasons: b.seasons,
    }});
  } else {
    const said = SAID[id];
    if (!said) throw new Error(`${id}: no on-screen headline. Add one to SAID - the narration must not be printed verbatim.`);
    scenes.push({ ...base, kind: "statement", props: said });
  }
}

// Tails are part of this file so the renderer and the subtitle generator read
// the same number. Two copies of a scene length drifted once in episode 001
// and threw the captions 13 seconds out of sync.
const TAIL = { entry: 20, roleintro: 26, statement: 28, mention: 28, overall: 22 };
for (const s of scenes) s.tail = TAIL[s.kind] ?? 20;
scenes[scenes.length - 1].tail = 64;          // let the last line land before black

const total = scenes.reduce((a, s) => a + s.frames + s.tail, 0);
fs.writeFileSync("src/ep2/scenes.json", JSON.stringify({ fps: FPS, scenes }, null, 1) + "\n");
console.log(`${scenes.length} scenes, ${total} frames = ${(total / FPS / 60).toFixed(2)} min`);
const k = {}; for (const s of scenes) k[s.kind] = (k[s.kind] ?? 0) + 1;
console.log(k);
