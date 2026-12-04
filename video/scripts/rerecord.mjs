// Re-record named lines at a different pace. Per-line delivery varies a lot on
// the same voice - 107 wpm to 217 wpm across one script - and time-stretching
// afterwards sounds like time-stretching. Changing `speed` and paying for the
// characters again is the honest fix.
//   node scripts/rerecord.mjs <narration.json> <durations.json> <audioDir> id=speed ...
import fs from "node:fs";
import { execFileSync, execSync } from "node:child_process";
const VOICE = "Xb7hH8MSUJpSbSDYk0k2";
const [NARR, DUR, AUDIO, ...pairs] = process.argv.slice(2);
const lines = JSON.parse(fs.readFileSync(NARR, "utf8"));
const durations = JSON.parse(fs.readFileSync(DUR, "utf8"));
const want = new Map(pairs.map((p) => { const [id, s] = p.split("="); return [id, Number(s)]; }));
const dur = (f) => Number(execSync(`ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "${f}"`).toString().trim());
let spent = 0;
for (const { id, vo } of lines) {
  if (!want.has(id)) continue;
  const speed = want.get(id);
  const wav = `${AUDIO}/${id}.wav`, raw = `${AUDIO}/${id}.raw.mp3`, bf = `${AUDIO}/.b.json`;
  const before = durations[id];
  fs.writeFileSync(bf, JSON.stringify({ text: vo, model_id: "eleven_multilingual_v2",
    voice_settings: { stability: .5, similarity_boost: .75, style: .1, speed, use_speaker_boost: true } }));
  const code = execFileSync("curl", ["-s", "-m", "200", "-X", "POST",
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`,
    "-H", "Content-Type: application/json", "-H", "xi-api-key: proxy-injected",
    "--data-binary", `@${bf}`, "-o", raw, "-w", "%{http_code}"]).toString().trim();
  if (code !== "200") { console.error(`${id}: HTTP ${code} ${fs.readFileSync(raw, "utf8").slice(0, 180)}`); break; }
  execSync(`ffmpeg -hide_banner -loglevel error -y -i "${raw}" -ar 44100 -ac 1 "${wav}"`);
  fs.rmSync(raw); fs.rmSync(bf, { force: true });
  const d = dur(wav); durations[id] = Math.round(d * 1000) / 1000; spent += vo.length;
  const wpm = Math.round(vo.split(/\s+/).length / d * 60);
  console.log(`${id.padEnd(16)} speed ${speed}  ${before?.toFixed(2)}s -> ${d.toFixed(2)}s  ${wpm} wpm`);
  fs.writeFileSync(DUR, JSON.stringify(durations, null, 2) + "\n");
}
console.log(`characters spent: ${spent}`);
