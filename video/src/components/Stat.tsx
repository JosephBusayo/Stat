import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Counter } from "./Motion";

/** A single big number with its glyph and a short label. No sentences. */
export const StatTile: React.FC<{
  value: number; label: string; glyph: React.ReactNode; delay: number;
  hero?: boolean; portrait?: boolean; suffix?: string;
}> = ({ value, label, glyph, delay, hero, portrait, suffix = "" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const glow = spring({ frame: frame - delay - 10, fps, config: theme.spring.bouncy });
  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: portrait ? 10 : 8,
      opacity: p, transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
    }}>
      <div style={{ opacity: 0.9 }}>{glyph}</div>
      <div style={{
        fontFamily: theme.fonts.display, fontWeight: 700,
        fontSize: portrait ? 128 : 150, lineHeight: 0.92, letterSpacing: "-.035em",
        fontVariantNumeric: "tabular-nums",
        color: hero ? theme.colors.primary : theme.colors.text,
        textShadow: hero ? `0 0 ${40 * glow}px ${theme.colors.glow}` : undefined,
      }}>
        <Counter target={value} delay={delay + 4} />{suffix}
      </div>
      <div style={{ fontSize: portrait ? 25 : 22, letterSpacing: ".12em",
        textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>{label}</div>
    </div>
  );
};

export type Bar = { label: string; sub?: string; value: number; hero?: boolean; muted?: boolean };

/** Horizontal ranked bars. The bar being discussed is the only one in the hero colour. */
export const RankedBars: React.FC<{
  bars: Bar[]; max?: number; delay: number; portrait?: boolean; perDelay?: number;
}> = ({ bars, max, delay, portrait, perDelay = 11 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const top = max ?? Math.max(...bars.map((b) => b.value));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: portrait ? 26 : 16, width: "100%" }}>
      {bars.map((b, i) => {
        const p = spring({ frame: frame - delay - i * perDelay, fps, config: theme.spring.smooth });
        const col = b.hero ? theme.colors.primary : b.muted ? theme.colors.line : theme.colors.textDim;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, opacity: p }}>
            <div style={{ width: portrait ? 300 : 300, textAlign: "right", flex: "none" }}>
              <div style={{ fontSize: portrait ? 36 : 27, fontWeight: 700,
                color: b.hero ? theme.colors.text : theme.colors.textDim }}>{b.label}</div>
              {b.sub && <div style={{ fontSize: portrait ? 24 : 18, color: theme.colors.textDim }}>{b.sub}</div>}
            </div>
            <div style={{ flex: 1, height: portrait ? 72 : 44, position: "relative" }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 3,
                width: `${(b.value / top) * 100 * p}%`, background: col }}/>
              <div style={{ position: "absolute", left: `calc(${(b.value / top) * 100 * p}% + 18px)`,
                top: "50%", transform: "translateY(-50%)", fontSize: portrait ? 40 : 29,
                fontWeight: 700, fontVariantNumeric: "tabular-nums",
                color: b.hero ? theme.colors.primary : theme.colors.textDim,
                opacity: interpolate(p, [0.6, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}>{Math.round(b.value * p)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Vertical columns with a record line that is finally broken by the last bar. */
export const RecordBars: React.FC<{
  bars: { name: string; season: string; value: number; hero?: boolean; breaks?: boolean }[];
  delay: number; lineAt: number; lineDelay: number; breaksAt?: number; portrait?: boolean;
}> = ({ bars, delay, lineAt, lineDelay, breaksAt, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const top = Math.max(...bars.map((b) => b.value)) * 1.14;
  const H = portrait ? 560 : 460;
  const lineP = spring({ frame: frame - lineDelay, fps, config: theme.spring.smooth });
  const snap = spring({ frame: frame - (breaksAt ?? lineDelay + 100), fps, config: theme.spring.bouncy });
  return (
    <div style={{ position: "relative", height: H, display: "flex",
      alignItems: "flex-end", gap: portrait ? 36 : 64, justifyContent: "center" }}>
      {/* the standing record */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: (lineAt / top) * H,
        height: 3, background: theme.colors.accent, opacity: lineP * 0.9,
        transformOrigin: "left center", transform: `scaleX(${lineP})` }}/>
      <div style={{ position: "absolute", right: 0, bottom: (lineAt / top) * H + 14,
        fontSize: portrait ? 21 : 19, letterSpacing: ".1em", textTransform: "uppercase",
        color: theme.colors.accent, fontWeight: 700, opacity: lineP * (1 - snap * 0.65) }}>
        Record
      </div>
      {bars.map((b, i) => {
        const p = spring({ frame: frame - (b.breaks ? (breaksAt ?? delay + 52) : delay + i * 26), fps, config: theme.spring.smooth });
        const h = (b.value / top) * H * p;
        const col = b.breaks ? theme.colors.primary : b.hero ? theme.colors.text : theme.colors.textDim;
        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center",
            gap: 14, opacity: p }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700,
              fontSize: portrait ? 62 : 58, color: col, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(b.value * p)}
            </div>
            <div style={{ width: portrait ? 118 : 150, height: h, background: col,
              borderRadius: 3, opacity: b.breaks ? 1 : 0.92 }}/>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: portrait ? 26 : 24, fontWeight: 700,
                color: b.breaks || b.hero ? theme.colors.text : theme.colors.textDim }}>{b.name}</div>
              <div style={{ fontSize: portrait ? 21 : 19, color: theme.colors.textDim }}>{b.season}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
