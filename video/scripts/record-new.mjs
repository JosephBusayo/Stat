// Record any narration lines that have no audio yet. Characters are scarce, so
// this only ever touches what is missing.
import fs from "node:fs";
import { execFileSync, execSync } from "node:child_process";
const VOICE = "Xb7hH8MSUJpSbSDYk0k2";              // Alice — British, series voice
const lines = JSON.parse(fs.readFileSync("narration.json", "utf8"));
const durations = JSON.parse(fs.readFileSync("src/durations.json", "utf8"));
const dur = f => Number(execSync(`ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "${f}"`).toString().trim());
let spent = 0;
for (const { id, vo } of lines) {
  const wav = `public/audio/${id}.wav`;
  if (fs.existsSync(wav) && durations[id]) continue;
  const raw = `public/audio/${id}.raw.mp3`, bf = "public/audio/.b.json";
  fs.writeFileSync(bf, JSON.stringify({ text: vo, model_id: "eleven_multilingual_v2",
    voice_settings: { stability: .5, similarity_boost: .75, style: .1, speed: 1.0, use_speaker_boost: true }}));
  const code = execFileSync("curl", ["-s","-m","200","-X","POST",
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`,
    "-H","Content-Type: application/json","-H","xi-api-key: proxy-injected",
    "--data-binary",`@${bf}`,"-o",raw,"-w","%{http_code}"]).toString().trim();
  if (code !== "200") { console.error(`${id}: HTTP ${code} ${fs.readFileSync(raw,"utf8").slice(0,180)}`); break; }
  execSync(`ffmpeg -hide_banner -loglevel error -y -i "${raw}" -ar 44100 -ac 1 "${wav}"`);
  fs.rmSync(raw); fs.rmSync(bf, { force: true });
  const d = dur(wav); durations[id] = Math.round(d*1000)/1000; spent += vo.length;
  console.log(`${id.padEnd(16)} ${d.toFixed(2)}s  ${Math.round(vo.split(/\s+/).length/d*60)} wpm`);
  fs.writeFileSync("src/durations.json", JSON.stringify(durations,null,2)+"\n");
}
console.log(`characters spent: ${spent}`);
