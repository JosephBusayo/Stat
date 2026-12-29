// Paper craft kit for episode 006. Everything on screen is cut paper: torn
// labels, scissor cut players, counters. Idle motion is stepped, like stop motion.
import React, { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, random } from "remotion";
import timing from "./timing.json";

export const C = { blue: "#1D3F94", red: "#B5172B", chalk: "#F4F6F1", ink: "#15201C", gold: "#E3AE2B", green: "#2F6F5E", kraft: "#D8C3A0" };
// The real brand face. The session that built this kit had no Satoshi and
// substituted Inter; this repo ships it, so use it. Weight 900 is Satoshi
// Black, which exists; 800 does not, and CSS would silently round it up.
export const DISPLAY = "Satoshi, Inter, sans-serif";
export const BODY = "Archivo, Inter, sans-serif";
type T = Record<string, { dur: number; cues: { id: string; at: number; end: number; sub: string }[] }>;
export const TIMING = timing as T;
/** Frame a sentence starts on, measured in the recording. Unknown cue = build error. */
export const cue = (scene: string, id: string, nudge = -4) => {
  const c = TIMING[scene]?.cues.find((x) => x.id === id);
  if (!c) throw new Error(`no cue ${scene}/${id}`);
  return Math.max(0, Math.round(c.at * 30) + nudge);
};
/** A cue part way through a sentence, as a fraction of that sentence. */
export const part = (scene: string, id: string, f: number) => {
  const c = TIMING[scene].cues.find((x) => x.id === id)!;
  return Math.round((c.at + (c.end - c.at) * f) * 30) - 4;
};
export const usePop = (at: number, cfg = { damping: 13, stiffness: 170, mass: 0.7 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: cfg });
};
export const useBoil = (seed: string, amt = 0.7) => {
  const f = Math.floor(useCurrentFrame() / 7);
  return { r: (random(seed + f) - 0.5) * 2 * amt, x: (random(seed + "x" + f) - 0.5) * 3 * amt, y: (random(seed + "y" + f) - 0.5) * 3 * amt };
};
const DASH = /[-\u2010-\u2015\u2212\u00B7]/;
const clean = (s: string) => { if (DASH.test(s)) throw new Error("a dash reached the screen: " + s); return s; };

export type BgC = "chalk" | "blue" | "red" | "green" | "ink";
export const Bg: React.FC<{ c: BgC }> = ({ c }) =>
  <Img src={staticFile(`ep6/bg_${c}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />;

/** Jagged polygon. `tear` is the roughness in px on each side: t r b l. */
const jag = (w: number, h: number, seed: string, tear: number[]) => {
  const p: string[] = []; let k = 0;
  const side = (x0: number, y0: number, x1: number, y1: number, t: number, nx: number, ny: number) => {
    const L = Math.hypot(x1 - x0, y1 - y0), n = t ? Math.max(3, Math.round(L / 17)) : 1;
    for (let i = 0; i < n; i++) { const u = i / n, j = t * random(seed + k++);
      p.push(`${(x0 + (x1 - x0) * u + nx * j).toFixed(1)},${(y0 + (y1 - y0) * u + ny * j).toFixed(1)}`); }
  };
  side(0, 0, w, 0, tear[0], 0, 1); side(w, 0, w, h, tear[1], -1, 0); side(w, h, 0, h, tear[2], 0, -1); side(0, h, 0, 0, tear[3], 1, 0);
  return p.join(" ");
};
export const Torn: React.FC<{ w: number; h: number; color: string; seed: string; tear?: number[]; core?: boolean; shadow?: boolean; img?: string; children?: React.ReactNode; style?: React.CSSProperties }> =
({ w, h, color, seed, tear = [7, 9, 7, 9], core = true, shadow = true, img, children, style }) => {
  const [a, b] = useMemo(() => [jag(w, h, seed, tear), jag(w - 8, h - 8, seed + "b", tear)], [w, h, seed]);
  return (
    <div style={{ position: "relative", width: w, height: h, ...style }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {shadow && <polygon points={a} fill="rgba(12,18,15,.30)" transform="translate(5,9)" />}

        <polygon points={a} fill={core ? "#FBFBF6" : color} />
        {core && <polygon points={b} fill={color} transform="translate(4,4)" />}
      </svg>
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>{children}</div>
    </div>
  );
};
/** Roughly how wide one character is, as a fraction of the font size, for
 *  Archivo at weight 800. Used to decide whether a line fits its paper. */
const CHAR_W = 0.70;

/** Split a line into two balanced ones at the word break nearest the middle. */
const balance = (t: string): string[] => {
  const words = t.split(" ");
  if (words.length < 2) return [t];
  let best: string[] | null = null, bestGap = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" "), b = words.slice(i).join(" ");
    const gap = Math.abs(a.length - b.length);
    if (gap < bestGap) { bestGap = gap; best = [a, b]; }
  }
  return best ?? [t];
};

export const Label: React.FC<{ text: string; at?: number; color?: string; ink?: string; size?: number; rot?: number; x: number; y: number; w?: number; out?: number }> =
({ text, at = 0, color = C.chalk, ink = C.ink, size = 44, rot = 0, x, y, w, out }) => {
  const p = usePop(at); const b = useBoil(text, 0.5); const f = useCurrentFrame();
  // A forced `w` sized the paper, but the text was nowrap, so a long caption
  // ran straight out past the torn edge on both sides. Wrap it to two
  // balanced lines instead, and shrink only if two lines still do not fit.
  const pad = size * 1.3;
  const natural = Math.round(text.length * size * CHAR_W + pad);
  const W = w ?? natural;
  const lines = w && natural > w ? balance(text) : [text];
  const widest = Math.max(...lines.map((l) => l.length));
  const fs = Math.max(12, Math.min(size, Math.floor((W - pad) / (widest * CHAR_W))));
  const H = Math.round(size * 1.85 + (lines.length - 1) * fs * 1.14);
  if (f < at) return null;
  const o = out === undefined ? 1 : interpolate(f, [out, out + 7], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x - W / 2, top: y - H / 2, transform: `translate(${b.x}px,${b.y}px) rotate(${rot + b.r + (1 - p) * -14}deg) scale(${interpolate(p, [0, 1], [1.5, 1]) * o})`, opacity: Math.min(1, p * 3) }}>
      <Torn w={W} h={H} color={color} seed={text + x}>
        <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: fs, letterSpacing: ".04em", color: ink, whiteSpace: "pre-line", textAlign: "center", lineHeight: 1.14 }}>{clean(lines.join("\n"))}</span>
      </Torn>
    </div>
  );
};
/** Cut out numeral: coloured, with the white border of cut paper. */
export const Num: React.FC<{ to: number; at: number; x: number; y: number; size?: number; color: string; suffix?: string; dim?: number; from?: number; then?: { at: number; to: number } }> =
({ to, at, x, y, size = 250, color, suffix = "", dim, then }) => {
  const f = useCurrentFrame(); const p = usePop(at); const b = useBoil("n" + x + at, 0.8);
  if (f < at) return null;
  const roll = interpolate(f, [at, at + 16], [0, 1], { extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  let v = Math.round(to * roll);
  if (then && f >= then.at) v = Math.round(interpolate(f, [then.at, then.at + 18], [to, then.to], { extrapolateRight: "clamp" }));
  const d = dim === undefined ? 0 : interpolate(f, [dim, dim + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const str = v.toLocaleString("en-GB") + suffix;
  const st: React.CSSProperties = { fontFamily: DISPLAY, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: "-.045em", fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) translate(${b.x}px,${b.y}px) rotate(${b.r}deg) scale(${interpolate(p, [0, 1], [0.3, 1]) * (1 - d * 0.16)})`, opacity: 1 - d * 0.42 }}>
      <div style={{ ...st, position: "absolute", left: 6, top: 10, color: "rgba(12,18,15,.34)", WebkitTextStroke: `${size * 0.1}px rgba(12,18,15,.34)`, paintOrder: "stroke fill", strokeLinejoin: "round" } as React.CSSProperties}>{str}</div>
      <div style={{ ...st, position: "relative", color, WebkitTextStroke: `${size * 0.1}px #FBFBF6`, paintOrder: "stroke fill", strokeLinejoin: "round" } as React.CSSProperties}>{str}</div>
    </div>
  );
};
export type Pose = "h_bust" | "s_bust" | "h_full" | "s_full" | "h_duo" | "s_duo";
const AR: Record<Pose, number> = { h_bust: 838 / 1002, s_bust: 987 / 1062, h_full: 726 / 1397, s_full: 818 / 1466, h_duo: 802 / 1559, s_duo: 919 / 1665 };
/** A player, as a cut out. `x` centre, `y` bottom edge. */
export const Cut: React.FC<{ pose: Pose; h: number; x: number; y: number; at?: number; from?: "left" | "right" | "bottom" | "drop"; rot?: number; lift?: number; sink?: number; dx?: number; dy?: number }> =
({ pose, h, x, y, at = 0, from = "bottom", rot = 0, lift, sink, dx = 0, dy = 0 }) => {
  const f = useCurrentFrame(); const p = usePop(at, { damping: 14, stiffness: 120, mass: 0.9 }); const b = useBoil(pose + x, 0.55);
  const L = usePop(lift ?? 1e6), S = usePop(sink ?? 1e6);
  if (f < at) return null;
  const w = h * AR[pose], q = 1 - p;
  const ox = from === "left" ? -900 * q : from === "right" ? 900 * q : 0, oy = from === "bottom" ? 1300 * q : 0;
  const s = (from === "drop" ? interpolate(p, [0, 1], [1.9, 1]) : 1) * (1 + 0.07 * L - 0.06 * S);
  return <Img src={staticFile(`ep6/${pose}.png`)} style={{ position: "absolute", width: w, height: h, left: x - w / 2, top: y - h, transformOrigin: "50% 100%", opacity: from === "drop" ? Math.min(1, p * 4) : 1,
    transform: `translate(${ox + b.x + dx}px,${oy + b.y + dy - 16 * L + 10 * S}px) rotate(${rot + b.r + q * (from === "left" ? -16 : 14) + 2.4 * S}deg) scale(${s})` }} />;
};
export const Ball: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
    <circle cx="54" cy="58" r="47" fill="rgba(12,18,15,.28)" /><polygon points="50,2 74,8 92,27 98,51 91,75 73,93 49,98 25,92 8,74 2,49 9,25 27,8" fill="#FBFBF6" />
    <polygon points="50,31 69,45 62,67 38,67 31,45" fill={C.ink} />
    {[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a} 50 50)`}><polygon points="41,3 59,3 62,13 50,20 38,13" fill={C.ink} /><rect x="48.7" y="18" width="2.8" height="14" fill={C.ink} /></g>)}
  </svg>
);
const Arrow: React.FC<{ s: number; c: string }> = ({ s, c }) => (
  <svg width={s} height={s} viewBox="0 0 100 100"><g transform="translate(4,7)"><path d="M12 78 L58 32 L42 16 L92 8 L84 58 L68 42 L22 88Z" fill="rgba(12,18,15,.28)" /></g>
    <path d="M12 78 L58 32 L42 16 L92 8 L84 58 L68 42 L22 88Z" fill={c} stroke="#FBFBF6" strokeWidth="7" strokeLinejoin="round" /></svg>
);
/** One item per unit, dealt out like paper. The last `drop` fall away at `dropAt`. */
export const Deal: React.FC<{ n: number; at: number; x: number; y: number; cols: number; size: number; gap?: number; kind: "ball" | "arrow" | "dot"; color?: string; drop?: number; dropAt?: number; over?: number; lit?: number }> =
({ n, at, x, y, cols, size, gap = 8, kind, color = C.ink, drop = 0, dropAt = 1e6, over = 26, lit }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const cell = size + gap, W = cols * cell - gap;
  return <>{Array.from({ length: n }, (_, i) => {
    const a = at + (i / n) * over; if (f < a) return null;
    const p = spring({ frame: f - a, fps, config: { damping: 12, stiffness: 200, mass: 0.5 } });
    const rowN = Math.min(cols, n - Math.floor(i / cols) * cols), px = x - W / 2 + (i % cols) * cell + (W - (rowN * cell - gap)) / 2 * (kind === "dot" ? 0 : 1), py = y + Math.floor(i / cols) * cell;
    const fall = i >= n - drop ? Math.max(0, f - dropAt - (i - (n - drop)) * 1.5) : 0, r = (random("d" + i + x) - 0.5) * (kind === "ball" ? 50 : 12);
    const off = lit !== undefined && i >= lit;
    return <div key={i} style={{ position: "absolute", left: px, top: py + fall * fall * 1.5, transform: `scale(${p}) rotate(${r + fall * 7}deg)`, width: size, height: size }}>
      {kind === "ball" ? <Ball s={size} /> : kind === "arrow" ? <Arrow s={size} c={color} /> :
        <div style={{ width: size, height: size, background: off ? "rgba(21,32,28,.16)" : color, boxShadow: off ? undefined : "2px 4px 0 rgba(12,18,15,.25)", clipPath: undefined }} />}
    </div>;
  })}</>;
};
export const Medal: React.FC<{ x: number; y: number; at: number; won: boolean; s?: number }> = ({ x, y, at, won, s = 120 }) => {
  const p = usePop(at); const f = useCurrentFrame(); const b = useBoil("m" + x + y, 1.4); if (f < at) return null;
  return <svg width={s} height={s * 1.35} viewBox="0 0 100 135" style={{ position: "absolute", left: x - s / 2, top: y - s * 0.67, overflow: "visible", transform: `scale(${interpolate(p, [0, 1], [2, 1])}) rotate(${b.r}deg)`, opacity: Math.min(1, p * 3) }}>
    {won ? <><g transform="translate(4,7)" fill="rgba(12,18,15,.3)"><circle cx="50" cy="86" r="42" /></g>
      <polygon points="22,0 46,0 58,50 34,56" fill={C.green} stroke="#FBFBF6" strokeWidth="4" /><polygon points="78,0 54,0 42,50 66,56" fill="#3E8873" stroke="#FBFBF6" strokeWidth="4" />
      <circle cx="50" cy="86" r="42" fill="#FBFBF6" /><circle cx="50" cy="86" r="36" fill={C.gold} /><polygon points="50,60 57,78 76,79 61,91 66,110 50,99 34,110 39,91 24,79 43,78" fill="#FBFBF6" /></>
      : <><circle cx="50" cy="86" r="38" fill="none" stroke="rgba(251,251,246,.6)" strokeWidth="5" strokeDasharray="13 10" /></>}
  </svg>;
};
export const Burst: React.FC<{ x: number; y: number; r: number; at: number; color: string }> = ({ x, y, r, at, color }) => {
  const p = usePop(at); const f = useCurrentFrame(); if (f < at) return null; const n = 18;
  const pts = Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? r * 0.76 : r * (0.94 + random("b" + i) * 0.12); return `${Math.cos(a) * q},${Math.sin(a) * q}`; }).join(" ");
  return <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}><g transform={`rotate(${Math.floor(f / 7) * 2.2}) scale(${p})`}><polygon points={pts} fill="rgba(12,18,15,.25)" transform="translate(8,14)" /><polygon points={pts} fill={color} /></g></svg>;
};
export const Watermark: React.FC<{ light?: boolean }> = ({ light }) => (
  <div style={{ position: "absolute", top: 148, width: 1080, textAlign: "center", opacity: 0.3, fontFamily: DISPLAY, fontWeight: 700, fontSize: 27, letterSpacing: ".28em", color: light ? "#fff" : C.ink }}>STAT FOR STAT</div>
);
/** Blue against red, torn down the middle. */
/** The split screen, with both sides selectable.
 *
 * Episode 006 and 007 were blue against red and had it hard coded. This one is
 * Real Madrid white against Barcelona blue, so the halves take colours. The
 * torn edge keeps its own shade, because a white tear down a white half
 * disappears. */
export const Halves: React.FC<{ at?: number; mid?: number; under?: BgC; left?: BgC; right?: BgC; seam?: string }> =
({ at = 0, mid = 540, under = "red", left = "blue", right = "red", seam = "#F7F7F1" }) => {
  const p = usePop(at, { damping: 17, stiffness: 130, mass: 0.8 });
  const [edge, core] = useMemo(() => {
    const mk = (s: string, o: number) => Array.from({ length: 86 }, (_, i) =>
      `${(mid + o + (random(s + i) - 0.5) * 22 + Math.sin(i / 9) * 14).toFixed(1)}px ${(i / 85) * 1920}px`);
    return [mk("e", 0), mk("c", 13)];
  }, [mid]);
  return <><Bg c={under} />
    <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 1080}px)` }}><Bg c={right} /></AbsoluteFill>
    <AbsoluteFill style={{ transform: `translateX(${(p - 1) * 1080}px)` }}>
      <AbsoluteFill style={{ background: "rgba(12,18,15,.32)", clipPath: `polygon(0 0,${core.join(",")},0 100%)`, transform: "translateX(13px)", filter: "blur(5px)" }} />
      <AbsoluteFill style={{ background: seam, clipPath: `polygon(0 0,${core.join(",")},0 100%)` }} />
      <AbsoluteFill style={{ clipPath: `polygon(0 0,${edge.join(",")},0 100%)` }}><Bg c={left} /></AbsoluteFill></AbsoluteFill></>;
};



/** A photograph torn from a page and pasted down.
 *
 * Episode 006 had true cut outs with transparent backgrounds. These are
 * ordinary press photographs, so instead of faking a cut out badly the
 * picture sits inside a torn rectangle. Same idiom, no segmentation, and the
 * subject stays whole rather than being cropped to fill a portrait frame.
 *
 * The picture is a real <Img> clipped by CSS, NOT an SVG <image>. Remotion
 * holds a frame until the <Img> elements it can see have loaded; it cannot
 * see inside an svg, so an SVG image renders blank in a still. */
export const Photo: React.FC<{
  src: string; w: number; h: number; x: number; y: number; at?: number;
  from?: "left" | "right" | "bottom"; rot?: number; seed?: string;
}> = ({ src, w, h, x, y, at = 0, from = "bottom", rot = 0, seed }) => {
  const f = useCurrentFrame();
  const p = usePop(at, { damping: 15, stiffness: 115, mass: 0.9 });
  const b = useBoil((seed ?? src) + x, 0.4);
  const key = seed ?? src;
  const clip = useMemo(() => {
    const pts = jag(w, h, key, [11, 9, 11, 9]).split(" ")
      .map((q) => { const [a2, b2] = q.split(","); return `${a2}px ${b2}px`; });
    return `polygon(${pts.join(",")})`;
  }, [w, h, key]);
  if (f < at) return null;
  const q = 1 - p;
  const ox = from === "left" ? -820 * q : from === "right" ? 820 * q : 0;
  const oy = from === "bottom" ? 1100 * q : 0;
  // A slow push, small because the sources are not large and a hard zoom would
  // throw away exactly what the bounded panel is there to protect.
  const z = interpolate(f - at, [0, 300], [1, 1.05], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x - w / 2 + ox, top: y - h + oy,
                  transform: `rotate(${rot + b.r}deg) scale(${z})`, opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(5px 9px 0 rgba(12,18,15,.30))" }}>
        <div style={{ width: w, height: h, clipPath: clip, background: "#EDF1EC", overflow: "hidden" }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
      <div style={{ width: w, height: h }} />
    </div>
  );
};
