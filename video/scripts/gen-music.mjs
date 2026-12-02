// Synthesised music bed, aimed at the brief's reference: indie / bedroom pop,
// dreamy and laid back, ~119 BPM. Licence-free, and the tempo is ours, so scene
// cuts can be placed on the beat. Sits ~20 dB under the narration.
import fs from "node:fs";
const SR = 44100, BPM = 119, SECS = Number(process.env.SECS ?? 132);
const spb = 60 / BPM, BAR = spb * 4;
const n = Math.round(SECS * SR);
const L = new Float32Array(n), R = new Float32Array(n);

const hz = (semi) => 440 * Math.pow(2, (semi - 9) / 12);     // semi 0 = C4
// Fmaj7 — C — Am7 — G. Warm, unresolved, the dreamy-pop staple.
const PROG = [[5, 9, 12, 16], [0, 4, 7, 12], [9, 12, 16, 19], [7, 11, 14, 19]];

let seed = 777;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };

// electric-piano-ish pluck: fundamental + a touch of 2nd/3rd, fast-ish decay
const pluck = (f, t, d) => {
  if (t < 0) return 0;
  const e = Math.exp(-t / d) * (1 - Math.exp(-t * 400));
  return (Math.sin(2 * Math.PI * f * t) * 0.62 +
          Math.sin(2 * Math.PI * f * 2 * t) * 0.2 +
          Math.sin(2 * Math.PI * f * 3 * t) * 0.07) * e;
};

for (let i = 0; i < n; i++) {
  const t = i / SR;
  // tape wobble — the thing that makes a synth bed read as bedroom pop
  const wob = 1 + Math.sin(2 * Math.PI * 0.6 * t) * 0.0016 + Math.sin(2 * Math.PI * 3.1 * t) * 0.0006;
  const tw = t * wob;
  const bar = Math.floor(tw / BAR), inBar = tw - bar * BAR;
  const chord = PROG[bar % PROG.length];

  // pad, an octave down, swelling across the bar
  let pad = 0;
  for (const s of chord) {
    const f = hz(s) / 2;
    pad += Math.sin(2 * Math.PI * f * tw) * 0.3 + Math.sin(2 * Math.PI * f * 1.003 * tw) * 0.2;
  }
  pad *= 0.030 * (0.55 + 0.45 * Math.sin(Math.PI * inBar / BAR));

  // arpeggio on the eighths, a gentle 4-note shape
  const eighth = Math.floor(inBar / (spb / 2));
  const SHAPE = [0, 2, 1, 3, 2, 1, 3, 1];
  const noteT = inBar - eighth * (spb / 2);
  const arp = pluck(hz(chord[SHAPE[eighth % 8]] + 12), noteT, 0.16) * 0.030;

  // soft kit: kick on 1 and 3, rim on 2 and 4, airy hats on eighths
  const beat = Math.floor(inBar / spb), bt = inBar - beat * spb;
  const kick = (beat === 0 || beat === 2)
    ? Math.sin(2 * Math.PI * (62 * Math.exp(-bt * 16) + 38) * bt) * Math.exp(-bt * 11) * 0.085 : 0;
  const rim = (beat === 1 || beat === 3)
    ? (rnd() * 0.5 + Math.sin(2 * Math.PI * 320 * bt)) * Math.exp(-bt * 90) * 0.030 : 0;
  const hat = rnd() * Math.exp(-noteT * 150) * 0.012;

  const fade = Math.min(1, t / 3.5) * Math.min(1, (SECS - t) / 4);
  const mid = (pad + kick + rim) * fade;
  const wide = (arp + hat) * fade;
  L[i] = mid + wide * 1.12;
  R[i] = mid + wide * 0.88;
}

// one-pole low-pass: rolls the top off so nothing competes with the voice
let lpL = 0, lpR = 0;
for (let i = 0; i < n; i++) {
  lpL += 0.30 * (L[i] - lpL); L[i] = lpL;
  lpR += 0.30 * (R[i] - lpR); R[i] = lpR;
}

const buf = Buffer.alloc(44 + n * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
const clip = (v) => Math.max(-32767, Math.min(32767, Math.round(v * 32767)));
for (let i = 0; i < n; i++) { buf.writeInt16LE(clip(L[i]), 44 + i * 4); buf.writeInt16LE(clip(R[i]), 46 + i * 4); }
fs.mkdirSync("public/music", { recursive: true });
fs.writeFileSync("public/music/bed.wav", buf);
console.log(`bed.wav  ${SECS}s  ${BPM} BPM  bar ${BAR.toFixed(3)}s`);
