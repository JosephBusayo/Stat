// The cinematic kit for episode 004.
//
// One rule governs this file, and it is enforced by the type signatures rather
// than by care: a photograph can only be drawn through <Plate>, and <Plate>
// requires a `name` which it always renders. A face on screen is a claim about
// who is being discussed; an unlabelled face is an unsourced claim. Where we
// have no photograph of the person being named, <TypePlate> names them in type.
// A missing picture costs a plainer frame. It can never cost a wrong one.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Grain } from "../components/Layers";
import { theme } from "../theme";

export const INK = "#0B100E";
export const CHALK = "#EDF1EC";
export const DIM = "rgba(237,241,236,.62)";

export const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: INK, color: CHALK, fontFamily: theme.fonts.body }}>
    <FontFaces />
    {children}
    <Grain />
    <AbsoluteFill style={{ pointerEvents: "none", background:
      "radial-gradient(ellipse at 50% 45%, transparent 42%, rgba(0,0,0,.55) 100%)" }} />
    <div style={{ position: "absolute", left: "50%", top: "8.2%", transform: "translateX(-50%)",
      display: "flex", alignItems: "center", gap: 9, opacity: 0.17 }}>
      <div style={{ width: 3, height: 21, background: theme.colors.primary, borderRadius: 2 }} />
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 20,
        letterSpacing: ".22em", textTransform: "uppercase", color: CHALK }}>Stat for Stat</div>
    </div>
  </AbsoluteFill>
);

export const Plate: React.FC<{ src: string; name: string; focus?: string; zoom?: number;
  dim?: number; warm?: boolean }> =
({ src, name, focus = "50% 28%", zoom = 1.12, dim = 0.42, warm = false }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [1, zoom], { easing: theme.ease.inOut });
  return (
    <AbsoluteFill>
      <Img src={staticFile(src)} style={{
        width: "100%", height: "100%", objectFit: "cover", objectPosition: focus,
        transform: `scale(${s})`,
        filter: "grayscale(1) contrast(1.22) brightness(.86)",
      }} />
      <AbsoluteFill style={{ background: warm ? theme.colors.gold : theme.colors.primary,
        mixBlendMode: "color", opacity: warm ? 0.22 : 0.3 }} />
      <AbsoluteFill style={{ background:
        `linear-gradient(100deg, rgba(11,16,14,${dim + 0.4}) 8%, rgba(11,16,14,${dim}) 46%, rgba(11,16,14,.2) 100%)` }} />
      <div style={{ position: "absolute", right: 120, top: 120, fontSize: 26,
        letterSpacing: ".18em", textTransform: "uppercase", color: DIM, textAlign: "right" }}>{name}</div>
    </AbsoluteFill>
  );
};

/** The frame used when there is no photograph at all: texture, no claim. */
export const NoPlate: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ opacity: .5, background:
        `repeating-linear-gradient(118deg, rgba(47,111,94,.14) 0 2px, transparent 2px 22px)`,
        transform: `translateX(${Math.sin(f / 90) * 14}px)` }} />
      <AbsoluteFill style={{ background:
        `radial-gradient(ellipse at 62% 42%, rgba(47,111,94,.22), transparent 62%)` }} />
    </AbsoluteFill>
  );
};

/** Names a person we have no photograph of. Deliberately looks like a document,
 *  not like a missing image. */
export const TypePlate: React.FC<{ name: string; role?: string }> = ({ name, role }) => (
  <AbsoluteFill>
    <NoPlate />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ border: `2px solid rgba(237,241,236,.18)`, padding: "54px 76px",
        textAlign: "center" }}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 76,
          letterSpacing: "-.03em", color: CHALK }}>{name}</div>
        {role && <div style={{ fontSize: 30, letterSpacing: ".18em", textTransform: "uppercase",
          color: DIM, marginTop: 16 }}>{role}</div>}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Headline type. `size` is a MAXIMUM, not a promise: the longest line is
 *  measured against `fit` and every line shrinks together until it fits.
 *
 *  This exists because two separate renders of this episode's demo put type off
 *  the edge of the frame -- once a headline, once a number. Both were caught by
 *  looking at a still, which is luck. Clamping here means a line that is too
 *  long comes out smaller rather than cropped, and the failure is visible in the
 *  design instead of hidden past the bezel. */
export const Slam: React.FC<{ lines: string[]; size?: number; delay?: number; hero?: number;
  fit?: number; style?: React.CSSProperties }> =
({ lines, size = 108, delay = 0, hero = -1, fit = 1680, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const longest = Math.max(...lines.map((l) => l.length), 1);
  size = Math.min(size, fit / (longest * 0.56));
  return (
    <div style={style}>
      {lines.map((l, i) => {
        const p = spring({ frame: f - delay - i * 7, fps, config: theme.spring.snappy });
        return (
          <div key={i} style={{ overflow: "hidden", height: size * 1.1 }}>
            <div style={{
              fontFamily: theme.fonts.display, fontWeight: 700, fontSize: size,
              lineHeight: 1.1, letterSpacing: "-.04em", whiteSpace: "nowrap",
              color: i === hero ? theme.colors.gold : CHALK,
              transform: `translateY(${interpolate(p, [0, 1], [size, 0])}px)`,
            }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Big: React.FC<{ n: string; unit?: string; delay?: number; colour?: string;
  size?: number }> = ({ n, unit, delay = 0, colour = CHALK, size = 250 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 13, stiffness: 190, mass: .7 } });
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 8,
      transform: `scale(${interpolate(p, [0, 1], [1.5, 1])})`, opacity: p,
      transformOrigin: "left bottom" }}>
      <span style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: size,
        lineHeight: .86, letterSpacing: "-.055em", color: colour }}>{n}</span>
      {unit && <span style={{ fontFamily: theme.fonts.display, fontWeight: 700,
        fontSize: size * .34, color: colour, opacity: .55 }}>{unit}</span>}
    </div>
  );
};

export const Fade: React.FC<{ delay: number; children: React.ReactNode;
  style?: React.CSSProperties }> = ({ delay, children, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.smooth });
  return <div style={{ ...style, opacity: p,
    transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)` }}>{children}</div>;
};

export const Lower: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 120, bottom: 118, right: 120 }}>{children}</div>
);

export const Centre: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center",
    padding: "0 140px" }}>{children}</AbsoluteFill>
);

export const Kicker: React.FC<{ children: React.ReactNode; delay?: number }> =
({ children, delay = 0 }) => (
  <Fade delay={delay}>
    <div style={{ fontSize: 34, letterSpacing: ".2em", textTransform: "uppercase",
      color: "rgba(237,241,236,.55)" }}>{children}</div>
  </Fade>
);

export const Note: React.FC<{ children: React.ReactNode; delay?: number; width?: number }> =
({ children, delay = 0, width = 1250 }) => (
  <Fade delay={delay}>
    <div style={{ fontSize: 40, lineHeight: 1.4, color: "rgba(237,241,236,.72)",
      marginTop: 26, maxWidth: width }}>{children}</div>
  </Fade>
);

/** A labelled statistic stacked under a kicker, for the lower third. */
export const Stat: React.FC<{ label: string; n: string; unit?: string; delay?: number;
  colour?: string; size?: number }> = ({ label, n, unit, delay = 0, colour, size }) => (
  <div>
    <Kicker delay={delay}>{label}</Kicker>
    <Big n={n} unit={unit} delay={delay + 4} colour={colour} size={size} />
  </div>
);
