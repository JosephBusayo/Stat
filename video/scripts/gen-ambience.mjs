// Not music. A very quiet bed so the gaps between lines are not dead silence:
// filtered noise plus two low sustained tones, slowly breathing. No rhythm,
// no melody, nothing to follow. Sits around -30 dB under the narration.
import fs from "node:fs";
const SR = 44100, SECS = Number(process.env.SECS ?? 135);
const n = Math.round(SECS * SR);
const L = new Float32Array(n), R = new Float32Array(n);

let seed = 20261202;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };

// two low tones a fifth apart, each drifting very slowly in level
const F1 = 110, F2 = 164.81;                        // A2 and E3
let nL = 0, nR = 0;
for (let i = 0; i < n; i++) {
  const t = i / SR;
  const swell1 = 0.55 + 0.45 * Math.sin(2 * Math.PI * t / 23);
  const swell2 = 0.5 + 0.5 * Math.sin(2 * Math.PI * t / 31 + 1.1);
  const tone = Math.sin(2 * Math.PI * F1 * t) * 0.030 * swell1
             + Math.sin(2 * Math.PI * F2 * t) * 0.018 * swell2
             + Math.sin(2 * Math.PI * (F1 / 2) * t) * 0.022 * swell1;

  // heavily filtered noise — the "air" in a room
  nL += 0.010 * (rnd() - nL);
  nR += 0.010 * (rnd() - nR);

  const fade = Math.min(1, t / 4) * Math.min(1, (SECS - t) / 5);
  L[i] = (tone + nL * 3.2) * fade;
  R[i] = (tone + nR * 3.2) * fade;
}
// roll the top off hard: nothing above a murmur
let lpL = 0, lpR = 0;
for (let k = 0; k < 2; k++)
  for (let i = 0; i < n; i++) {
    lpL += 0.06 * (L[i] - lpL); L[i] = lpL;
    lpR += 0.06 * (R[i] - lpR); R[i] = lpR;
  }

const buf = Buffer.alloc(44 + n * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 4, 4); buf.write("WAVE", 8);
buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(n * 4, 40);
const clip = (v) => Math.max(-32767, Math.min(32767, Math.round(v * 32767)));
for (let i = 0; i < n; i++) { buf.writeInt16LE(clip(L[i]), 44 + i * 4); buf.writeInt16LE(clip(R[i]), 46 + i * 4); }
fs.mkdirSync("public/amb", { recursive: true });
fs.writeFileSync("public/amb/room.wav", buf);
console.log(`room.wav  ${SECS}s`);
