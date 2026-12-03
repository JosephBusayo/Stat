// Synthesised SFX kit — 16-bit mono WAVs, no downloads, no licensing, deterministic.
import fs from "node:fs";
const SR = 44100;
const dir = "public/sfx";
fs.mkdirSync(dir, { recursive: true });

const wav = (name, samples) => {
  const n = samples.length, buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++)
    buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(samples[i] * 32767))), 44 + i * 2);
  fs.writeFileSync(`${dir}/${name}.wav`, buf);
  console.log(`${name}.wav`.padEnd(16), (n / SR).toFixed(3) + "s");
};

const env = (t, d, a = 0.004) => t < a ? t / a : Math.exp(-(t - a) * (5 / d));
const make = (secs, fn) => {
  const n = Math.round(secs * SR), out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = fn(i / SR, i);
  return out;
};

// Deterministic noise so renders are byte-identical run to run.
let seed = 12345;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };

// whoosh — filtered noise swelling then away. Section transitions.
let lp = 0;
wav("whoosh", make(0.62, (t) => {
  const sweep = 0.04 + 0.5 * Math.sin(Math.PI * Math.min(1, t / 0.62));
  lp += sweep * (rnd() - lp);
  return lp * 0.5 * Math.sin(Math.PI * Math.min(1, t / 0.62)) ** 1.6;
}));

// pop — short pitch-drop blip. Chips, icons, list items landing.
wav("pop", make(0.13, (t) => {
  const f = 900 * Math.exp(-t * 26) + 180;
  return Math.sin(2 * Math.PI * f * t) * env(t, 0.13) * 0.42;
}));

// tick — tiny click under counting numbers.
wav("tick", make(0.045, (t) => {
  const f = 2100 * Math.exp(-t * 60) + 700;
  return Math.sin(2 * Math.PI * f * t) * env(t, 0.03, 0.001) * 0.2;
}));

// thump — low sine kick. Lands on a cut or a big number.
wav("thump", make(0.42, (t) => {
  const f = 115 * Math.exp(-t * 9) + 42;
  return Math.sin(2 * Math.PI * f * t) * env(t, 0.34, 0.002) * 0.72;
}));

// riser — rising tone into a reveal.
wav("riser", make(1.05, (t) => {
  const p = t / 1.05;
  const f = 180 + 620 * p * p;
  lp += 0.3 * (rnd() - lp);
  return (Math.sin(2 * Math.PI * f * t) * 0.3 + lp * 0.14) * p ** 1.8 * 0.6;
}));

// shimmer — soft stacked tone for an award or a highlight.
wav("shimmer", make(0.9, (t) => {
  const e = env(t, 0.75, 0.02);
  return (Math.sin(2 * Math.PI * 1320 * t) * 0.3 +
          Math.sin(2 * Math.PI * 1976 * t) * 0.2 +
          Math.sin(2 * Math.PI * 2640 * t) * 0.12) * e * 0.3;
}));
