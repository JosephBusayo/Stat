// Record narration with Kokoro, locally. Replaces the ElevenLabs recorder.
//
//   node video/scripts/record-kokoro.mjs <narration.json> <durations.json> <audioDir> [voice]
//
// Environment:
//   SPEED=0.9   global pace multiplier (default 1.0). Lower is slower.
//
// Each line is written with a tail of silence baked in, so the delivery has
// room to breathe between one thought and the next. Without it the lines butt
// straight up against each other and the read feels rushed even when the words
// per minute are fine - which is exactly how it sounded on the first cut. The
// gap is larger where the episode changes section than between neighbouring
// entries, because those are different sizes of pause in speech.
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
const SPEED = Number(process.env.SPEED ?? 1.0);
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

// Which block a line belongs to, so a section change gets a longer pause than
// a step within a section.
const blockOf = (id) => (/^y\d/.test(id) ? "years" : Number((id.match(/^s(\d+)/) || [])[1]) >= 30 ? "payoff" : "intro");
// Owner-set, 2026-12-04, after listening to the first two cuts: a uniform 1.1s
// between lines, 1.3s where the episode changes section. The earlier, smaller
// gaps still ran the lines too close together.
const GAP = { within: { intro: 1.1, years: 1.8, payoff: 1.1 }, between: 1.3, last: 0.8 };

// Kokoro has no pause markup, so a beat INSIDE a line has to be spliced in.
// Where a line opens on a bare year - 'Two thousand and eight.' - or on a bare
// countdown position - 'Number five.' - that opener is synthesised separately
// from the rest and LEAD_PAUSE of silence is joined between them, so the year
// or the number lands before the name arrives. Kokoro has no pause markup, so
// this splice is the only way to get the beat. Lines that do not open one of
// these two ways are left alone rather than split at an arbitrary full stop.
const LEAD_PAUSE = 0.4;
const leadSplit = (text) => {
  // case-insensitive: "And two thousand and twenty-six." opens lower case
  const m = text.match(
    /^((?:and )?(?:two thousand|nineteen|number (?:one|two|three|four|five))[^.]*\.)\s+([\s\S]+)$/i);
  return m ? [m[1], m[2]] : null;
};
const gapFor = (l, i) => {
  if (typeof l.gap === "number") return l.gap;           // explicit override wins
  const next = lines[i + 1];
  if (!next) return GAP.last;
  return blockOf(l.id) === blockOf(next.id) ? GAP.within[blockOf(l.id)] : GAP.between;
};

const todo = lines.filter((l) => !fs.existsSync(path.join(audioDir, `${l.id}.wav`)));
console.log(`${lines.length} lines, ${todo.length} to record, voice ${voice}`);
if (!todo.length) { console.log("nothing to do"); process.exit(0); }

// One python process for the whole batch: loading the model takes far longer
// than synthesising a line, so per-line processes would dominate the runtime.
// speed is optional per line: Kokoro paces some sentences faster than others,
// and a line flagged above 210 wpm is slowed here rather than reworded.
const idx = new Map(lines.map((l, i) => [l.id, i]));
const job = todo.map((l) => ({
  id: l.id, text: l.vo,
  speed: (l.speed ?? 1.0) * SPEED,
  gap: gapFor(l, idx.get(l.id)),
  lead: leadSplit(l.vo),
  leadPause: l.leadPause ?? LEAD_PAUSE,
  out: path.join(audioDir, `${l.id}.wav`),
}));
const script = `
import json, sys
import numpy as np
from kokoro_onnx import Kokoro
import soundfile as sf
job = json.load(sys.stdin)
k = Kokoro(${JSON.stringify(MODEL)}, ${JSON.stringify(VOICES)})
out = {}
for item in job:
    sp = item.get("speed", 1.0)
    if item.get("lead"):
        head, tail = item["lead"]
        a, sr = k.create(head, voice=${JSON.stringify(voice)}, speed=sp, lang="en-gb")
        b, _  = k.create(tail, voice=${JSON.stringify(voice)}, speed=sp, lang="en-gb")
        pause = np.zeros(int(sr * float(item.get("leadPause", 0.0))), dtype=a.dtype)
        s = np.concatenate([a, pause, b])
    else:
        s, sr = k.create(item["text"], voice=${JSON.stringify(voice)}, speed=sp, lang="en-gb")
    spoken = round(len(s) / sr, 3)
    gap = float(item.get("gap", 0.0))
    if gap > 0:
        s = np.concatenate([s, np.zeros(int(sr * gap), dtype=s.dtype)])
    sf.write(item["out"], s, sr)
    # both are reported: the gap is part of the file, so the duration the
    # renderer and the subtitles use must include it, but pace is judged on
    # the spoken part alone.
    out[item["id"]] = {"total": round(len(s) / sr, 3), "spoken": spoken}
print("___RESULT___" + json.dumps(out))
`;
const stdout = execFileSync("python3", ["-c", script], {
  input: JSON.stringify(job), encoding: "utf8", maxBuffer: 1 << 26,
  stdio: ["pipe", "pipe", "inherit"],
});
const recorded = JSON.parse(stdout.split("___RESULT___")[1]);

for (const l of todo) {
  const { total, spoken } = recorded[l.id];
  durations[l.id] = total;
  const words = l.vo.split(/\s+/).length;
  const wpm = Math.round((words / spoken) * 60);
  // The 150-210 band was set for a 1.0 read, so it has to scale with SPEED -
  // otherwise a deliberate global slowdown flags almost every line and the
  // warning stops meaning anything.
  const flag = wpm > 210 * SPEED || wpm < 150 * SPEED ? "  <-- check pace" : "";
  const gap = gapFor(l, idx.get(l.id));
  console.log(`  ${l.id.padEnd(22)}${String(spoken).padStart(7)}s +${gap.toFixed(2)}s pause  ${String(wpm).padStart(4)} wpm${flag}`);
}
fs.writeFileSync(durFile, JSON.stringify(durations, null, 2) + "\n");
const total = Object.values(durations).reduce((a, b) => a + b, 0);
console.log(`\n${Object.keys(durations).length} lines, ${Math.floor(total / 60)}m${String(Math.round(total % 60)).padStart(2, "0")}s total`);
console.log(`durations -> ${durFile}`);
