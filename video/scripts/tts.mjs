// ElevenLabs narration.
// The API key is injected by this session's network proxy, so requests must go
// through curl — Node's fetch does not honour the proxy and the key never gets
// attached (a plain fetch returns 401). The header value is a placeholder.
import fs from "node:fs";
import { execFileSync, execSync } from "node:child_process";

// Simone — calm, warm narrator. A Voice Library voice: it has been added to the
// account, but generating with it needs a paid ElevenLabs plan (free returns 402,
// "Free users cannot use library voices via the API"). Override with VOICE_ID to
// fall back to a built-in, e.g. EXAVITQu4vr4xnSDxMaL (Sarah).
const VOICE = process.env.VOICE_ID ?? "UrHwYe995WqRWGlA4spv";
const MODEL = "eleven_multilingual_v2";
// Empty TARGET_WPM means the voice keeps its own pace, no stretch at all.
const TARGET_WPM = process.env.TARGET_WPM ? Number(process.env.TARGET_WPM) : null;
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
  const apiSpeed = Number(process.env.API_SPEED ?? 1.0);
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
  const tempo = TARGET_WPM ? Math.min(2, Math.max(0.5, TARGET_WPM / wpm)) : 1;
  const wav = `${outDir}/${id}.wav`;
  const filter = tempo === 1 ? "" : `-filter:a "atempo=${tempo.toFixed(4)}"`;
  execSync(`ffmpeg -hide_banner -loglevel error -y -i "${raw}" ${filter} -ar 44100 -ac 1 "${wav}"`);
  fs.rmSync(raw);

  const d = dur(wav);
  durations[id] = Math.round(d * 1000) / 1000;
  console.log(`${id.padEnd(14)} ${d.toFixed(2)}s  ${(words / d * 60).toFixed(0)} wpm  (api ${apiSpeed} · atempo ${tempo.toFixed(3)})`);
}
fs.rmSync(`${outDir}/.body.json`, { force: true });
fs.writeFileSync("src/durations.json", JSON.stringify(durations, null, 2) + "\n");
console.log("total", Object.values(durations).reduce((a, b) => a + b, 0).toFixed(1) + "s");
