// ElevenLabs narration.
// The API key is injected by this session's network proxy, so requests must go
// through curl — Node's fetch does not honour the proxy and the key never gets
// attached (a plain fetch returns 401). The header value is a placeholder.
import fs from "node:fs";
import { execFileSync, execSync } from "node:child_process";

const VOICE = "pFZP5JQG7iQjIQuC4Bku";            // Lily — British, measured
const MODEL = "eleven_multilingual_v2";
const TARGET_WPM = Number(process.env.TARGET_WPM ?? 200);
const lines = JSON.parse(fs.readFileSync("narration.json", "utf8"));
const outDir = "public/audio";
fs.mkdirSync(outDir, { recursive: true });

const dur = (f) => Number(execSync(
  `ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "${f}"`).toString().trim());

const durations = {};
for (const { id, vo } of lines) {
  const raw = `${outDir}/${id}.raw.mp3`;
  // ElevenLabs' own pacing varies a lot line to line. Ask for 1.2x by default,
  // but for lines it tends to rush, ask for 1.0x — otherwise the correction
  // becomes a heavy stretch and the voice starts to smear.
  const SLOW = new Set(["s02-legacy", "s06-season", "s09-awards"]);
  const apiSpeed = SLOW.has(id) ? 1.0 : 1.2;
  const body = JSON.stringify({
    text: vo, model_id: MODEL,
    voice_settings: { stability: 0.45, similarity_boost: 0.75, style: 0.15,
                      speed: apiSpeed, use_speaker_boost: true },
  });
  const bodyFile = `${outDir}/.body.json`;
  fs.writeFileSync(bodyFile, body);
  const code = execFileSync("curl", [
    "-s", "-m", "180", "-X", "POST",
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`,
    "-H", "Content-Type: application/json",
    "-H", "xi-api-key: proxy-injected",
    "--data-binary", `@${bodyFile}`,
    "-o", raw, "-w", "%{http_code}",
  ]).toString().trim();
  if (code !== "200") throw new Error(`${id}: HTTP ${code} — ${fs.readFileSync(raw, "utf8").slice(0, 300)}`);

  // ElevenLabs caps its own speed at 1.2x, so the rest is pitch-preserving stretch.
  const words = vo.split(/\s+/).length;
  const wpm = (words / dur(raw)) * 60;
  const tempo = Math.min(2, Math.max(0.5, TARGET_WPM / wpm));
  const wav = `${outDir}/${id}.wav`;
  execSync(`ffmpeg -hide_banner -loglevel error -y -i "${raw}" -filter:a "atempo=${tempo.toFixed(4)}" -ar 44100 -ac 1 "${wav}"`);
  fs.rmSync(raw);

  const d = dur(wav);
  durations[id] = Math.round(d * 1000) / 1000;
  console.log(`${id.padEnd(14)} ${d.toFixed(2)}s  ${(words / d * 60).toFixed(0)} wpm  (api ${apiSpeed} · atempo ${tempo.toFixed(3)})`);
}
fs.rmSync(`${outDir}/.body.json`, { force: true });
fs.writeFileSync("src/durations.json", JSON.stringify(durations, null, 2) + "\n");
console.log("total", Object.values(durations).reduce((a, b) => a + b, 0).toFixed(1) + "s");
