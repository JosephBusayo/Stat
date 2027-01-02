// whokno launch promo. A CLIENT job, not a Stat for Stat episode: none of the
// channel's palette, type or watermark appears here.
//
// Everything below is whokno's own, read off the rendered pages of whokno.com on
// 2027-01-02 rather than sampled from the client's 720p video. See
// clients/whokno/BRAND.md.
//
// The product UI is rebuilt natively rather than pasted in as screenshots. The
// reference's cards animate from the INSIDE (a figure counts up while the card
// itself slides), and a screenshot cannot do that. The captured screens in
// clients/whokno/assets are the layout spec for these components.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const C = {
  cream: "#FAF7F0",   // the page
  green: "#1B4332",   // buttons and display type
  pale:  "#E8F0E8",   // surfaces and chips
  lime:  "#6BBF2A",   // the accent
  white: "#FFFFFF",
  line:  "#E3DED1",   // hairline borders, sampled from the card edges
};
export const FONT = "Figtree, Inter, sans-serif";

/** Figtree at display size on the site is weight 800 with about -0.025em tracking. */
export const display = (size: number, color = C.green) => ({
  fontFamily: FONT, fontWeight: 800, fontSize: size, color,
  letterSpacing: `${-0.025 * size}px`, lineHeight: 1.06,
});

/** One spring, used everywhere, so nothing in the film moves on a different curve. */
export const ease = (frame: number, at: number, fps: number, damping = 22) =>
  spring({ frame: frame - at, fps, config: { damping, mass: 0.7, stiffness: 110 } });

/** Enter from below and fade up. The film's only entrance. */
export const Rise: React.FC<{ at: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties }> =
({ at, dy = 46, children, style }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const s = ease(f, at, fps);
  return (
    <div style={{ ...style, opacity: interpolate(s, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(s, [0, 1], [dy, 0])}px)` }}>
      {children}
    </div>
  );
};

/** The rearrange: an element travels from one place and size to another so the
 *  scene makes ROOM for what arrives next, instead of cutting to a new layout.
 *  This is the single technique that separates the reference from the client's
 *  current cut, so it is a primitive here rather than a one off. */
export const Settle: React.FC<{
  at: number; from: { y: number; scale?: number }; to: { y: number; scale?: number };
  children: React.ReactNode; style?: React.CSSProperties;
}> = ({ at, from, to, children, style }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const s = ease(f, at, fps, 26);
  const y = interpolate(s, [0, 1], [from.y, to.y]);
  const sc = interpolate(s, [0, 1], [from.scale ?? 1, to.scale ?? 1]);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, ...style,
                  transform: `scale(${sc})`, transformOrigin: "center top" }}>
      {children}
    </div>
  );
};

/** Text that writes itself, character by character, like someone filling a field. */
export const Typed: React.FC<{ text: string; at: number; cps?: number; style?: React.CSSProperties; caret?: boolean }> =
({ text, at, cps = 34, style, caret = true }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const n = Math.max(0, Math.min(text.length, Math.round(((f - at) / fps) * cps)));
  const done = n >= text.length;
  const blink = Math.floor((f - at) / 8) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      {caret && !done && n > 0 && <span style={{ opacity: blink ? 1 : 0.15 }}>|</span>}
    </span>
  );
};

/** A connector that draws itself. Used for the branch and the response spine. */
export const Draw: React.FC<{ at: number; d: string; w?: number; colour?: string; dash?: number }> =
({ at, d, w = 3, colour = C.line, dash = 900 }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const s = ease(f, at, fps, 30);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d={d} fill="none" stroke={colour} strokeWidth={w} strokeLinecap="round"
            strokeDasharray={dash} strokeDashoffset={interpolate(s, [0, 1], [dash, 0])} />
    </svg>
  );
};

/** The whokno wordmark. The "o" is a speech bubble with three dots; the path is
 *  the site's own inline SVG, so this is the real mark at any size rather than
 *  something traced off a video frame. */
export const Mark: React.FC<{ size: number; colour?: string; dots?: string }> =
({ size, colour = C.green, dots = C.cream }) => (
  <span style={{ ...display(size, colour), display: "inline-flex", alignItems: "baseline", whiteSpace: "nowrap" }}>
    wh
    <svg viewBox="0 0 24 26" width={size * 0.72} height={size * 0.78}
         style={{ margin: `0 ${size * 0.01}px`, transform: `translateY(${size * 0.06}px)` }}>
      <path d="M12 1.5c6.2 0 11 4.4 11 10.2 0 5.8-4.8 10.2-11 10.2-1.1 0-2.2-.14-3.2-.4l-6.1 3.6a.6.6 0 0 1-.88-.68l1.5-5.3C1.2 16.9 1 14.6 1 11.7 1 5.9 5.8 1.5 12 1.5Z"
            fill={colour} />
      <circle cx="7.2" cy="11.8" r="2.05" fill={dots} />
      <circle cx="12" cy="11.8" r="2.05" fill={dots} />
      <circle cx="16.8" cy="11.8" r="2.05" fill={dots} />
    </svg>
    kno.
  </span>
);

/** A product surface. Matches the site: white, 14px radius, hairline, soft lift. */
export const Card: React.FC<{ w?: number; pad?: number; children: React.ReactNode; style?: React.CSSProperties }> =
({ w = 920, pad = 34, children, style }) => (
  <div style={{ width: w, margin: "0 auto", background: C.white, borderRadius: 26,
                border: `1px solid ${C.line}`, padding: pad,
                boxShadow: "0 18px 50px rgba(27,67,50,.07)", boxSizing: "border-box", ...style }}>
    {children}
  </div>
);

/** The site's primary button: solid deep green, white label, 10px radius. */
export const Button: React.FC<{ label: string; at: number; press?: number; pale?: boolean }> =
({ label, at, press, pale }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const p = press === undefined ? 0 : ease(f, press, fps, 12);
  const squash = press === undefined ? 1 : 1 - 0.035 * Math.sin(Math.PI * Math.min(1, p));
  return (
    <Rise at={at} dy={18}>
      <div style={{ background: pale ? C.pale : C.green, color: pale ? C.green : C.white,
                    borderRadius: 16, padding: "30px 0", textAlign: "center",
                    fontFamily: FONT, fontWeight: 700, fontSize: 38,
                    transform: `scale(${squash})` }}>
        {label}
      </div>
    </Rise>
  );
};

/** The three dot bubble on its own, used as a node in the branch. */
export const Bubble: React.FC<{ size: number; at: number }> = ({ size, at }) => (
  <Rise at={at} dy={20}>
    <div style={{ width: size, height: size, borderRadius: size / 2, background: C.green,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: size * 0.11 }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ width: size * 0.12, height: size * 0.12, borderRadius: "50%", background: C.cream }} />
      ))}
    </div>
  </Rise>
);

/** The pale arcs the brand uses as page decoration, bottom right. */
export const Arcs: React.FC<{ at?: number; flip?: boolean }> = ({ at = 0, flip }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const s = ease(f, at, fps, 34);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.85 }}>
      <g transform={flip ? "translate(40,300)" : "translate(1040,1680)"}>
        {[300, 470, 640].map((r, i) => (
          <circle key={r} r={r * interpolate(s, [0, 1], [0.92, 1])} cx={0} cy={0}
                  fill="none" stroke={C.pale} strokeWidth={i === 0 ? 150 : 96} />
        ))}
      </g>
    </svg>
  );
};

export const Page: React.FC<{ dark?: boolean; children: React.ReactNode }> = ({ dark, children }) => (
  <AbsoluteFill style={{ background: dark ? C.green : C.cream, fontFamily: FONT }}>{children}</AbsoluteFill>
);
