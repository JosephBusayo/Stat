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
  "s09b-guess":  { slots: ["who are you expecting", -4], ask: ["Put your list", -6] },
  "s10-premise": { split: ["two ways", -6], lane1: ["First", -4], lane2: ["Then", -4] },
  "s20-list-intro": { basis: ["Ranked on raw", -6] },
  "s21-five":      { bars: ["Twenty one assists", -8], verdict: ["The job does not", -6] },
  "s22-four":      { bars: ["he created thirty three", -10], verdict: ["He does it overlapping", -6] },
  "s23-three":     { bars: ["Eighteen assists", -8], verdict: ["A winger drifting", -6] },
  "s24-two":       { bars: ["A hundred and forty seven", -8], verdict: ["Where it breaks", -6] },
  "s25-one":       { bars: ["Thirty three big chances", -8], verdict: ["The man who finally", -6] },
  "s26-historical": { row: ["Frank Lampard", -30], self: ["The closest thing", -8] },
  "s30-career": { kdb: ["Across Europe", -10], rows: ["The closest career", -16] },
  "s27-caveat":    { line: ["The model knows", -14] },
  "s28-twist":     { bf: ["Fernandes got his", -6], kdb: ["De Bruyne's twenty came", -6] },
  "s29-close":     { one: ["But one man", -6], ask: ["Tell me which", -6] },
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
