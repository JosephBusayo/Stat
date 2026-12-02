import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

/** Entrance: opacity + rise + scale together. A lone fade is forbidden. */
export const Entrance: React.FC<{
  delay?: number; y?: number; from?: number; exitAt?: number;
  style?: React.CSSProperties; children: React.ReactNode;
}> = ({ delay = 0, y = 40, from = 0.94, exitAt, style, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const end = exitAt ?? durationInFrames;
  // Exits are faster than entrances: 12 frames out against ~20 in.
  const eo = interpolate(frame, [end - 12, end - 2], [1, 0],
    { easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ey = interpolate(frame, [end - 12, end - 2], [0, -34],
    { easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{
      opacity: p * eo,
      transform: `translateY(${interpolate(p, [0, 1], [y, 0]) + ey}px) scale(${interpolate(p, [0, 1], [from, 1])})`,
      ...style,
    }}>{children}</div>
  );
};

/** Wraps a whole scene so everything leaves together, faster than it arrived. */
export const SceneExit: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = interpolate(frame, [durationInFrames - 14, durationInFrames - 3], [1, 0],
    { easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = interpolate(frame, [durationInFrames - 14, durationInFrames - 3], [1, 0.975],
    { easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = interpolate(frame, [durationInFrames - 14, durationInFrames - 3], [0, -26],
    { easing: theme.ease.in, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ width: "100%", height: "100%", opacity: o,
    transform: `translateY(${y}px) scale(${s})` }}>{children}</div>;
};

export const WordReveal: React.FC<{
  text: string; delay?: number; per?: number; heroWords?: string[];
  style?: React.CSSProperties;
}> = ({ text, delay = 0, per = 3, heroWords = [], style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.26em 0.3em", ...style }}>
      {text.split(" ").map((word, i) => {
        const p = spring({ frame: frame - delay - i * per, fps, config: theme.spring.snappy });
        const hero = heroWords.includes(word.replace(/[^A-Za-zÀ-ÿ]/g, ""));
        return (
          <span key={i} style={{
            display: "inline-block", opacity: p,
            color: hero ? theme.colors.primary : undefined,
            transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
          }}>{word}</span>
        );
      })}
    </div>
  );
};

/** Counts up with tabular figures so the layout never jitters. */
export const Counter: React.FC<{
  target: number; delay?: number; decimals?: number; style?: React.CSSProperties;
}> = ({ target, delay = 0, decimals = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(
    spring({ frame: frame - delay, fps, config: { damping: 30, stiffness: 60, mass: 1 } }),
    [0, 1], [0, target]);
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{v.toFixed(decimals)}</span>;
};

/** Every still gets Ken Burns. Alternate the direction between shots. */
export const KenBurns: React.FC<{
  src: string; focus?: string; zoomTo?: number; panX?: number;
}> = ({ src, focus = "50% 15%", zoomTo = 1.09, panX = -22 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(frame, [0, durationInFrames], [1, zoomTo], { easing: theme.ease.inOut });
  const pan = interpolate(frame, [0, durationInFrames], [0, panX], { easing: theme.ease.inOut });
  return (
    <Img src={staticFile(src)} style={{
      width: "100%", height: "100%", objectFit: "cover", objectPosition: focus,
      transform: `scale(${scale}) translateX(${pan}px)`,
      filter: "grayscale(1) contrast(1.1) brightness(1.05)",
      mixBlendMode: "luminosity",
    }}/>
  );
};

/** Duotone portrait card with a masked reveal and idle breathing.
 *
 *  With no `src` it falls back to a monogram tile. That is not a placeholder —
 *  it is the deliberate treatment for players who have no freely licensed
 *  photograph. Using a share-alike image on a monetised channel raises an
 *  unresolved question about the whole video's licence, and a tile that looks
 *  designed is better than one that looks missing. */
export const PlayerCard: React.FC<{
  src?: string; credit: string; focus?: string; delay?: number;
  zoomTo?: number; monogram?: string; subtitle?: string; style?: React.CSSProperties;
}> = ({ src, credit, focus, delay = 0, zoomTo, monogram, subtitle, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const reveal = interpolate(p, [0, 1], [100, 0]);
  const breathe = 1 + Math.sin(frame / 26) * 0.006;   // idle motion, >2s on screen
  const float = Math.sin(frame / 34) * 3;

  if (!src) {
    return (
      <div style={{
        position: "relative", borderRadius: 5, overflow: "hidden",
        background: theme.colors.primary,
        clipPath: `inset(${reveal}% 0 0 0)`,
        transform: `scale(${breathe}) translateY(${float}px)`,
        boxShadow: "0 30px 70px -18px rgba(21,32,29,.26)",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 14,
        ...style,
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.16,
          background: "repeating-linear-gradient(135deg, rgba(250,251,249,.5) 0 2px, transparent 2px 16px)",
        }}/>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 800,
          fontSize: 140, letterSpacing: "-.04em", lineHeight: 1,
          color: "rgba(250,251,249,.92)" }}>{monogram ?? "—"}</div>
        {subtitle && <div style={{ fontSize: 20, letterSpacing: ".12em",
          textTransform: "uppercase", color: "rgba(250,251,249,.72)", fontWeight: 600,
          textAlign: "center", padding: "0 24px" }}>{subtitle}</div>}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 18px",
          fontSize: 14, color: "rgba(250,251,249,.6)", textAlign: "center" }}>{credit}</div>
      </div>
    );
  }

  return (
    <div style={{
      position: "relative", borderRadius: 5, overflow: "hidden",
      background: theme.colors.primary,
      clipPath: `inset(${reveal}% 0 0 0)`,
      transform: `scale(${breathe}) translateY(${float}px)`,
      boxShadow: "0 30px 70px -18px rgba(21,32,29,.26)",
      ...style,
    }}>
      <KenBurns src={src} focus={focus} zoomTo={zoomTo} />
      <div style={{ position: "absolute", inset: 0,
        background: "linear-gradient(170deg, rgba(47,111,94,.10), rgba(21,32,29,.34))",
        mixBlendMode: "multiply" }}/>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 18px",
        fontSize: 15, color: "rgba(250,251,249,.82)",
        background: "linear-gradient(transparent, rgba(21,32,29,.55))" }}>{credit}</div>
    </div>
  );
};
