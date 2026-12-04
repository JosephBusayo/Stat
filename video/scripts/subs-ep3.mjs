// Subtitles for episode 003.
//
//   node scripts/subs-ep3.mjs > ../episodes/003-ballondor/ep3.srt
//
// The durations drive the video timeline, but they INCLUDE the silence the
// recorder bakes after each line. Timing captions straight off them would leave
// every caption on screen through its own pause — up to 1.8 seconds of a
// sentence nobody is saying any more. So the gap is recomputed here with the
// same rule the recorder uses and subtracted from each caption's out-point,
// while the running clock still advances by the full duration.
import fs from "node:fs";

const N = JSON.parse(fs.readFileSync("narration-ep3.json", "utf8"));
const D = JSON.parse(fs.readFileSync("durations-ep3.json", "utf8"));

const blockOf = (id) => (/^y\d/.test(id) ? "years" : Number((id.match(/^s(\d+)/) || [])[1]) >= 30 ? "payoff" : "intro");
const GAP = { within: { intro: 1.1, years: 1.8, payoff: 1.1 }, between: 1.3, last: 0.8 };
const gapFor = (l, i) => {
  if (typeof l.gap === "number") return l.gap;
  const next = N[i + 1];
  if (!next) return GAP.last;
  return blockOf(l.id) === blockOf(next.id) ? GAP.within[blockOf(l.id)] : GAP.between;
};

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
