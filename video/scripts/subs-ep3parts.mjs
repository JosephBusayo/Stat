// Subtitles for the two-part episode 003 Short.
//   node scripts/subs-ep3parts.mjs narration-ep3p1.json durations-ep3p1.json > out.srt
// Captions carry the SPOKEN text (sub), not the on-screen stat block, because
// a caption is a transcript of the voice. The screen already says the rest.
//
//   node scripts/subs-ep1s.mjs > ../episodes/001-de-bruyne/ep1-short.en.srt
//
// The durations drive the video timeline, but they INCLUDE the silence the
// recorder bakes after each line. Timing captions straight off them would leave
// every caption on screen through its own pause — up to 1.8 seconds of a
// sentence nobody is saying any more. So the gap is recomputed here with the
// same rule the recorder uses and subtracted from each caption's out-point,
// while the running clock still advances by the full duration.
import fs from "node:fs";

const N = JSON.parse(fs.readFileSync("" + process.argv[2], "utf8"));
const D = JSON.parse(fs.readFileSync("" + process.argv[3], "utf8"));

// Episode 001 has no block structure: the pauses were set per line when the
// narration was recorded, 1.1s as a rule and 1.3s where a section changes, with
// 2.0s before the premise. Those are carried on the narration lines themselves,
// so the rule is read rather than re-derived -- an independent copy of it here
// would be a second source of truth, and the last time this project kept two
// they drifted and threw the captions 13 seconds out.
const DEFAULT_GAP = 1.1;
const LAST_GAP = 0.8;
const gapFor = (l, i) =>
  typeof l.gap === "number" ? l.gap : (i === N.length - 1 ? LAST_GAP : DEFAULT_GAP);

const ts = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60), ms = Math.round((s - Math.floor(s)) * 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
};

// Two lines of at most ~42 characters: longer runs get a third line on a phone
// and cover the lower third of the frame.
const wrap = (text) => {
  const words = text.split(" "); const lines = [[]];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if ([...cur, w].join(" ").length > 42 && cur.length) lines.push([w]); else cur.push(w);
  }
  return lines.map((l) => l.join(" ")).join("\n");
};

// A whole narration line is often far too much text for one caption - the
// honours line alone runs 16 seconds and five rows. Each line is split into
// chunks of at most two rows, broken at sentence ends where possible, and the
// spoken time is shared between them in proportion to their length. That is an
// approximation of where the voice actually is, but it is a close one and it
// beats a caption that sits unchanged for a quarter of a minute.
const MAX = 84;

// Words a caption should not end on. Breaking after "two of" or "and the"
// reads as a mistake even when the timing is right, because the eye expects
// the phrase to finish.
const WEAK = new Set(["a","an","the","and","or","of","to","in","on","at","for","with","is","was",
  "it","he","his","they","their","that","this","but","as","by","from","not","no","so","if","who"]);

/** Split a long sentence near its middle, at a word boundary, preferring a
 *  break that does not leave a weak word dangling. Recurses until every piece
 *  fits two rows. */
const halve = (text) => {
  if (text.length <= MAX) return [text];
  const words = text.split(" ");
  const mid = text.length / 2;
  let best = 1, bestScore = Infinity;
  let run = 0;
  for (let i = 0; i < words.length - 1; i++) {
    run += words[i].length + (i ? 1 : 0);
    const last = words[i].replace(/[^A-Za-z']/g, "").toLowerCase();
    // distance from the middle, plus a penalty for ending on a weak word
    const score = Math.abs(run - mid) + (WEAK.has(last) ? 26 : 0);
    if (score < bestScore) { bestScore = score; best = i + 1; }
  }
  return [...halve(words.slice(0, best).join(" ")), ...halve(words.slice(best).join(" "))];
};
const chunk = (text) => {
  const parts = text.split(/(?<=[.?!—])\s+/);
  const out = [];
  for (const part of parts) {
    if (!out.length || (out[out.length - 1] + " " + part).length > MAX) {
      if (part.length <= MAX) { out.push(part); continue; }
      for (const piece of halve(part)) out.push(piece);
    } else out[out.length - 1] += " " + part;
  }
  // fold a stub tail back into the previous caption where it still fits
  for (let i = out.length - 1; i > 0; i--) {
    if (out[i].length < 24 && (out[i - 1] + " " + out[i]).length <= MAX + 18) {
      out[i - 1] += " " + out[i]; out.splice(i, 1);
    }
  }
  return out.filter(Boolean);
};

let at = 0, n = 0, out = "";
N.forEach((l, i) => {
  const total = D[l.id];
  if (typeof total !== "number") throw new Error(`no duration for ${l.id}`);
  const spoken = Math.max(0.4, total - gapFor(l, i));
  const parts = chunk(l.sub);
  const chars = parts.reduce((a, p) => a + p.length, 0);
  let t = at;
  parts.forEach((p) => {
    const d = spoken * (p.length / chars);
    out += `${++n}\n${ts(t)} --> ${ts(t + d)}\n${wrap(p)}\n\n`;
    t += d;
  });
  at += total;
});
process.stdout.write(out);
