// Synthesised music bed. Zero licensing risk, and the tempo is ours, so scene
// cuts can be placed on the beat. Intended to sit ~20 dB under the narration.
import fs from "node:fs";
const SR = 44100, BPM = 84, SECS = Number(process.env.SECS ?? 116);
const spb = 60 / BPM;                                   // 0.714s per beat
const n = Math.round(SECS * SR);
const L = new Float32Array(n), R = new Float32Array(n);

const hz = (semi) => 440 * Math.pow(2, (semi - 9) / 12);   // semi 0 = C4
// Am — F — C — G, four bars each. Restrained, unresolved, suits analysis.
const PROG = [[9, 12, 16], [5, 9, 12], [0, 4, 7], [7, 11, 14]];
const BAR = spb * 4;

const soft = (t, a, d) => t < a ? t / a : Math.exp(-(t - a) / d);

for (let i = 0; i < n; i++) {
  const t = i / SR;
  const bar = Math.floor(t / BAR);
  const inBar = t - bar * BAR;
  const chord = PROG[bar % PROG.length];

  // pad: three detuned voices an octave down, slow swell each bar
  let pad = 0;
  for (const s of chord) {
    const f = hz(s) / 2;
    pad += Math.sin(2 * Math.PI * f * t) * 0.34
         + Math.sin(2 * Math.PI * f * 1.004 * t) * 0.22
         + Math.sin(2 * Math.PI * (f / 2) * t) * 0.16;
  }
  pad *= 0.055 * soft(inBar, BAR * 0.35, BAR * 1.6);

  // sub pulse on beats 1 and 3 — felt more than heard
  const beat = t / spb, nb = beat - Math.floor(beat);
  const onPulse = (Math.floor(beat) % 4 === 0 || Math.floor(beat) % 4 === 2);
  const pulse = onPulse ? Math.sin(2 * Math.PI * (hz(chord[0]) / 4) * t) *
    Math.exp(-nb * 7) * 0.05 : 0;

  // sparse upper note on the and-of-3, one per bar
  const noteT = inBar - spb * 2.5;
  const note = noteT > 0
    ? Math.sin(2 * Math.PI * hz(chord[2] + 12) * noteT) * Math.exp(-noteT * 3.2) * 0.022
    : 0;

  const fade = Math.min(1, t / 3) * Math.min(1, (SECS - t) / 4);
  const mono = (pad + pulse + note) * fade;
  // light stereo spread on the pad only
  L[i] = mono + Math.sin(2 * Math.PI * 0.07 * t) * pad * 0.1;
  R[i] = mono - Math.sin(2 * Math.PI * 0.07 * t) * pad * 0.1;
}

// one-pole low-pass: takes the edge off the sines
let lpL = 0, lpR = 0;
for (let i = 0; i < n; i++) {
  lpL += 0.22 * (L[i] - lpL); L[i] = lpL;
  lpR += 0.22 * (R[i] - lpR); R[i] = lpR;
}

const buf = Buffer.alloc(44 + n * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
const clip = (v) => Math.max(-32767, Math.min(32767, Math.round(v * 32767)));
for (let i = 0; i < n; i++) {
  buf.writeInt16LE(clip(L[i]), 44 + i * 4);
  buf.writeInt16LE(clip(R[i]), 46 + i * 4);
}
fs.mkdirSync("public/music", { recursive: true });
fs.writeFileSync("public/music/bed.wav", buf);
console.log(`bed.wav  ${SECS}s  ${BPM} BPM  (${(spb * 4).toFixed(3)}s per bar)`);
