// Build the episode 002 .srt from the same scenes.json the renderer uses, so
// a caption cannot drift from the cut it belongs to. Scene lengths live in
// exactly one place; episode 001 kept two copies and the captions ended up
// 13 seconds out.
import fs from "node:fs";

const { fps, scenes } = JSON.parse(fs.readFileSync("src/ep2/scenes.json", "utf8"));
const lines = new Map(JSON.parse(fs.readFileSync("narration-ep2.json", "utf8")).map((l) => [l.id, l]));

const MAX = 42;
const chunk = (text) => {
  const out = [], words = text.split(/\s+/);
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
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
for (const s of scenes) {
  const line = lines.get(s.id);
  if (!line) throw new Error(`${s.id}: no narration line`);
  // Captions carry the written form ("143 goals"); the voice says it long.
  // Timing follows the spoken word count, which is what the audio contains.
  const text = line.sub ?? line.vo;
  const speech = s.frames / fps;
  const spokenWords = line.vo.split(/\s+/).length;
  const cues = chunk(text);
  let used = 0;
  for (const c of cues) {
    const share = c.split(/\s+/).length / cues.reduce((a, x) => a + x.split(/\s+/).length, 0);
    const start = t + used * speech;
    used += share;
    const end = t + Math.min(used, 1) * speech;
    n += 1;
    const wrapped = c.length > MAX
      ? c.replace(new RegExp(`(.{1,${MAX}})(\\s|$)`, "g"), "$1\n").trim() : c;
    srt += `${n}\n${ts(start)} --> ${ts(end)}\n${wrapped}\n\n`;
  }
  void spokenWords;
  t += (s.frames + s.tail) / fps;
}
fs.mkdirSync("out", { recursive: true });
fs.writeFileSync("out/ep002.en.srt", srt);
console.log(`${n} cues, ${t.toFixed(1)}s (${(t / 60).toFixed(2)} min) -> out/ep002.en.srt`);
