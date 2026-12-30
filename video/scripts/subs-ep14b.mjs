// Captions for episode 014, from the same timing.json the renderer reads.
// One cue, one caption: the words on screen and the words in the file cannot
// drift, because both come from narration-ep14b.json.
import fs from "node:fs";
const N = JSON.parse(fs.readFileSync(new URL("../narration-ep14b.json", import.meta.url)));
const T = JSON.parse(fs.readFileSync(new URL("../src/ep14b/timing.json", import.meta.url)));
const ts = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${x.toFixed(3).padStart(6,"0").replace(".",",")}`;
};
let acc = 0, n = 0, out = "";
for (const sc of N) {
  const t = T[sc.id];
  for (const [cid, , sub] of sc.c) {
    const c = t.cues.find((x) => x.id === cid);
    if (!c) throw new Error(`no timing for ${sc.id}.${cid}`);
    if (/[-\u2010-\u2015\u2212\u00B7]/.test(sub)) throw new Error(`dash in caption ${sc.id}.${cid}`);
    out += `${++n}\n${ts(acc + c.at)} --> ${ts(acc + c.end + 0.18)}\n${sub}\n\n`;
  }
  acc += t.dur;
}
fs.writeFileSync(new URL("../out/ep14b.en.srt", import.meta.url), out);
console.log(`${n} captions, last ends ${ts(acc)}`);
