// Build an .srt from the narration and the measured scene lengths.
// Lines are split into readable cues and spread across each scene's speech
// in proportion to word count — accurate enough because every scene's audio
// starts exactly at its scene boundary.
import fs from "node:fs";

const FPS = 30;
const TAIL = { "s01-hook": 1.4, "s02-legacy": 2.4, "s03-trophy": 2.2, "s04-assists": 1.6,
  "s05-chances": 1.4, "s06-season": 1.8, "s07-peak": 1.8, "s08-record": 2.6,
  "s09-awards": 1.6, "s10-premise": 1.6, "s11-model": 2.2 };
const lines = JSON.parse(fs.readFileSync("narration.json", "utf8"));
const dur = JSON.parse(fs.readFileSync("src/durations.json", "utf8"));

const MAX = 42;                                     // chars per caption line
const chunk = (text) => {
  const out = [], words = text.split(/\s+/);
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    // break after sentence-ending punctuation, or when the cue gets long
    if (next.length > MAX * 2) { out.push(cur); cur = w; }
    else { cur = next; if (/[.?!]$/.test(w) && cur.length > MAX) { out.push(cur); cur = ""; } }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

const ts = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60), ms = Math.round((s - Math.floor(s)) * 1000);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")},${String(ms).padStart(3, "0")}`;
};

let t = 0, n = 0, srt = "";
for (const { id, vo, sub } of lines) {
  const speech = dur[id];
  // Captions use the written form ("422"), narration uses the spoken form
  // ("four hundred and twenty two"). Timing still follows the spoken word count.
  const text = sub ?? vo;
  const cues = chunk(text);
  const totalWords = text.split(/\s+/).length;
  let used = 0;
  for (const c of cues) {
    const w = c.split(/\s+/).length;
    const start = t + (used / totalWords) * speech;
    used += w;
    const end = t + (used / totalWords) * speech;
    n += 1;
    const wrapped = c.length > MAX
      ? c.replace(new RegExp(`(.{1,${MAX}})(\\s|$)`, "g"), "$1\n").trim()
      : c;
    srt += `${n}\n${ts(start)} --> ${ts(end)}\n${wrapped}\n\n`;
  }
  t += speech + (TAIL[id] ?? 1.5);
}
fs.writeFileSync("out/ep001.en.srt", srt);
console.log(`${n} cues, ${t.toFixed(1)}s -> out/ep001.en.srt`);
