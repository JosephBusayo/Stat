// Record narration with Kokoro, locally. Replaces the ElevenLabs recorder.
//
//   node video/scripts/record-kokoro.mjs <narration.json> <durations.json> <audioDir> [voice]
//
// Records ONLY lines that have no audio yet, like the old script — not because
// characters are metered any more (they are not; this is local and free) but
// because a re-record changes the audio length, which moves every cue frame
// after it. Re-recording a line you did not change is a silent way to desync
// the subtitles.
//
// To re-record specific lines, delete their .wav files and run again.
// To change voice wholesale, delete the directory and reset durations to {}.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const [narrFile, durFile, audioDir, voice = "bf_lily"] = process.argv.slice(2);
if (!narrFile || !durFile || !audioDir) {
  console.error("usage: node video/scripts/record-kokoro.mjs <narration.json> <durations.json> <audioDir> [voice]");
  process.exit(2);
}

const MODEL = "voice/models/kokoro-v1.0.onnx";
const VOICES = "voice/models/voices-v1.0.bin";
if (!fs.existsSync(MODEL)) {
  console.error(`missing ${MODEL} — run: bash voice/fetch-model.sh`);
  process.exit(2);
}

const narration = JSON.parse(fs.readFileSync(narrFile, "utf8"));
const lines = Array.isArray(narration) ? narration : narration.lines;
const durations = fs.existsSync(durFile) ? JSON.parse(fs.readFileSync(durFile, "utf8")) : {};
fs.mkdirSync(audioDir, { recursive: true });

const todo = lines.filter((l) => !fs.existsSync(path.join(audioDir, `${l.id}.wav`)));
console.log(`${lines.length} lines, ${todo.length} to record, voice ${voice}`);
if (!todo.length) { console.log("nothing to do"); process.exit(0); }

// One python process for the whole batch: loading the model takes far longer
// than synthesising a line, so per-line processes would dominate the runtime.
// speed is optional per line: Kokoro paces some sentences faster than others,
// and a line flagged above 210 wpm is slowed here rather than reworded.
const job = todo.map((l) => ({ id: l.id, text: l.vo, speed: l.speed ?? 1.0, out: path.join(audioDir, `${l.id}.wav`) }));
const script = `
import json, sys, time
from kokoro_onnx import Kokoro
import soundfile as sf
job = json.load(sys.stdin)
k = Kokoro(${JSON.stringify(MODEL)}, ${JSON.stringify(VOICES)})
out = {}
for item in job:
    s, sr = k.create(item["text"], voice=${JSON.stringify(voice)}, speed=item.get("speed", 1.0), lang="en-gb")
    sf.write(item["out"], s, sr)
    out[item["id"]] = round(len(s) / sr, 3)
print("___RESULT___" + json.dumps(out))
`;
const stdout = execFileSync("python3", ["-c", script], {
  input: JSON.stringify(job), encoding: "utf8", maxBuffer: 1 << 26,
  stdio: ["pipe", "pipe", "inherit"],
});
const recorded = JSON.parse(stdout.split("___RESULT___")[1]);

for (const l of todo) {
  const secs = recorded[l.id];
  durations[l.id] = secs;
  const words = l.vo.split(/\s+/).length;
  const wpm = Math.round((words / secs) * 60);
  const flag = wpm > 210 || wpm < 150 ? "  <-- check pace" : "";
  console.log(`  ${l.id.padEnd(22)}${String(secs).padStart(7)}s  ${String(wpm).padStart(4)} wpm${flag}`);
}
fs.writeFileSync(durFile, JSON.stringify(durations, null, 2) + "\n");
const total = Object.values(durations).reduce((a, b) => a + b, 0);
console.log(`\n${Object.keys(durations).length} lines, ${Math.floor(total / 60)}m${String(Math.round(total % 60)).padStart(2, "0")}s total`);
console.log(`durations -> ${durFile}`);
