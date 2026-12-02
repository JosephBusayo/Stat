// Derive every animation cue from where its phrase actually falls in the
// narration. Pace has changed three times; hand-tuned frame numbers do not
// survive that, so they are computed instead.
import fs from "node:fs";
const FPS = 30;
const lines = Object.fromEntries(
  JSON.parse(fs.readFileSync("narration.json", "utf8")).map((l) => [l.id, l.vo]));
const dur = JSON.parse(fs.readFileSync("src/durations.json", "utf8"));

// phrase -> the word the cue belongs to. Offsets nudge a cue earlier so the
// animation is already moving as the word lands.
const ANCHORS = {
  "s02-legacy":  { a422: ["four hundred", -8], a108: ["scored a hundred", -6], a170: ["and set up", -6], foot: ["and set up", 30] },
  "s03-trophy":  { ucl: ["And a Champions", -4] },
  "s04-assists": { bars: ["he finished second", -6], foot: ["A hundred and nineteen", 20] },
  "s05-chances": { n830: ["he created eight", -4], only: ["In more than", -4] },
  "s06-season":  { ignite: ["go back", 4] },
  "s07-peak":    { g13: ["Thirteen", -4], a20: ["Twenty assists", -4], c136: ["A hundred and thirty", -4], note: ["More than any", -4] },
  "s07b-creation": { big: ["Thirty three", -6], pct: ["He completed", -4], longb: ["And a hundred", -4], foot: ["seventy two", 10] },
  "s08-record":  { bars: ["Those twenty", -4], line: ["That record", -10], breaks: ["Nobody beat", -6] },
  "s09-awards":  { cup: ["City won", -4], pots: ["Player of the Season", -14], ppoty: ["and Player of the Year", -10] },
  "s10-premise": { split: ["two ways", -6], lane1: ["First", -4], lane2: ["Then", -4] },
  "s11-model":   { r1: ["One.", -6], r2: ["Two.", -6], r3: ["Three.", -6], row: ["arriving in the box", -20] },
};

const out = {};
for (const [id, cues] of Object.entries(ANCHORS)) {
  const words = lines[id].split(/\s+/);
  const n = words.length, d = dur[id];
  out[id] = {};
  for (const [name, [phrase, nudge]] of Object.entries(cues)) {
    const needle = phrase.toLowerCase().split(/\s+/);
    let idx = -1;
    for (let i = 0; i <= n - needle.length; i++) {
      if (needle.every((w, k) =>
        words[i + k].toLowerCase().replace(/[^a-z.']/g, "").startsWith(w.replace(/[^a-z.']/g, "")))) { idx = i; break; }
    }
    if (idx < 0) throw new Error(`${id}: phrase not found — "${phrase}"`);
    out[id][name] = Math.max(0, Math.round((idx / n) * d * FPS) + nudge);
  }
}
fs.writeFileSync("src/timings.json", JSON.stringify(out, null, 2) + "\n");
for (const [id, c] of Object.entries(out))
  console.log(id.padEnd(14), Object.entries(c).map(([k, v]) => `${k}:${v}`).join("  "));
