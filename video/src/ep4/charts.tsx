import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { CHALK, DIM, Plate, TypePlate } from "./kit";
import { SINCE, ord, MANAGERS, type Manager } from "./data";

const PLOT = { x0: 210, x1: 1710, y0: 300, y1: 820 };
const DEEPEST = 16; // one place below the worst finish, so the worst bar is not flush to the floor

/** Thirteen seasons, drawn as depth below first place. Lower is worse, which is
 *  the only orientation where "they came 15th" looks like what it felt like. */
export const Finishes: React.FC<{ lit?: number[]; delay?: number; label?: boolean;
  instant?: boolean }> = ({ lit, delay = 0, label = true, instant = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = SINCE.length;
  const w = (PLOT.x1 - PLOT.x0) / n;
  return (
    <AbsoluteFill>
      {[1, 4, 10, 15].map((p) => {
        const y = PLOT.y0 + ((p - 1) / (DEEPEST - 1)) * (PLOT.y1 - PLOT.y0);
        return (
          <div key={p} style={{ position: "absolute", left: PLOT.x0 - 80, right: 120, top: y,
            borderTop: `1px ${p === 4 ? "dashed" : "solid"} rgba(237,241,236,${p === 4 ? .28 : .12})` }}>
            <span style={{ position: "absolute", left: -8, top: -17, fontSize: 24, color: DIM }}>
              {p === 1 ? "1st" : p === 4 ? "4th" : `${p}th`}
            </span>
          </div>
        );
      })}
      {SINCE.map((r, i) => {
        const pos = ord(r[8]);
        const y = PLOT.y0 + ((pos - 1) / (DEEPEST - 1)) * (PLOT.y1 - PLOT.y0);
        // `instant` keeps the chart standing when a second scene returns to it.
        // Redrawing it from zero each time reads as a new chart rather than the
        // same one being pointed at, which is the opposite of what the line says.
        const p = instant ? 1 : spring({ frame: f - delay - i * 3, fps, config: theme.spring.snappy });
        const on = !lit || lit.includes(i);
        const colour = !on ? "rgba(237,241,236,.16)"
          : pos === 2 ? theme.colors.gold : pos >= 8 ? theme.colors.accent : CHALK;
        return (
          <div key={r[0]}>
            <div style={{ position: "absolute", left: PLOT.x0 + i * w + w * 0.22,
              width: w * 0.56, top: PLOT.y0, height: Math.max(4, (y - PLOT.y0) * p),
              background: colour, opacity: on ? .92 : .5, borderRadius: 3 }} />
            <div style={{ position: "absolute", left: PLOT.x0 + i * w, width: w,
              top: PLOT.y0 + (y - PLOT.y0) * p + 12, textAlign: "center",
              fontFamily: theme.fonts.display, fontWeight: 700, fontSize: on ? 40 : 30,
              color: colour, opacity: p }}>{r[8]}</div>
            {label && (
              <div style={{ position: "absolute", left: PLOT.x0 + i * w, width: w,
                top: PLOT.y1 + 92, textAlign: "center", fontSize: 21,
                color: on ? DIM : "rgba(237,241,236,.22)", opacity: p }}>
                {r[0].slice(2).replace("-", "/")}
              </div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** One manager, on screen for a few frames. */
export const Flash: React.FC<{ m: Manager; i: number }> = ({ m, i }) => (
  <AbsoluteFill>
    {m.img
      ? <Plate src={m.img} name={m.name} zoom={1.06} dim={0.34} />
      : <TypePlate name={m.name} />}
    <div style={{ position: "absolute", left: 120, bottom: 150 }}>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
        letterSpacing: "-.035em", color: CHALK }}>{m.short}</div>
      <div style={{ fontSize: 34, color: "rgba(237,241,236,.6)", marginTop: 6 }}>
        {m.from.slice(0, 4)}{m.to === "present" ? "–" : `–${m.to.slice(0, 4)}`}
        {m.role ? `  ·  ${m.role}` : ""}
      </div>
    </div>
    <div style={{ position: "absolute", right: 120, bottom: 150,
      fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
      letterSpacing: "-.03em", color: theme.colors.gold }}>{String(i + 1).padStart(2, "0")}</div>
  </AbsoluteFill>
);

export const CHURN = MANAGERS;

/** Horizontal bars for anything measured in money. Values are negative numbers
 *  (a deficit), drawn as length. */
export const Bars: React.FC<{ rows: { label: string; v: number; note?: string }[];
  max: number; delay?: number; unit?: string }> = ({ rows, max, delay = 0, unit = "€" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ width: 1480 }}>
      {rows.map((r, i) => {
        const p = spring({ frame: f - delay - i * 8, fps, config: theme.spring.smooth });
        const hero = i === 0;
        return (
          <div key={r.label} style={{ marginBottom: 30 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline",
              marginBottom: 8 }}>
              <span style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 42,
                color: hero ? theme.colors.gold : CHALK }}>{r.label}</span>
              <span style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 42,
                color: hero ? theme.colors.gold : DIM, opacity: p }}>
                {unit}{Math.abs(r.v) >= 1000 ? (Math.abs(r.v) / 1000).toFixed(3) + "bn" : Math.abs(r.v) + "m"}
              </span>
            </div>
            <div style={{ height: 26, background: "rgba(237,241,236,.08)", borderRadius: 4 }}>
              <div style={{ height: 26, borderRadius: 4,
                width: `${interpolate(p, [0, 1], [0, (Math.abs(r.v) / max) * 100])}%`,
                background: hero ? theme.colors.gold : "rgba(237,241,236,.42)" }} />
            </div>
            {r.note && <div style={{ fontSize: 26, color: DIM, marginTop: 8 }}>{r.note}</div>}
          </div>
        );
      })}
    </div>
  );
};

/** Ten years, each one a loss. The point is the absence of a single good one. */
export const TenYears: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const years = ["15", "16", "17", "18", "19", "20", "21", "22", "23", "24"];
  return (
    <div style={{ display: "flex", gap: 26, justifyContent: "center" }}>
      {years.map((y, i) => {
        const p = spring({ frame: f - delay - i * 5, fps, config: theme.spring.snappy });
        return (
          <div key={y} style={{ textAlign: "center", opacity: p,
            transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)` }}>
            <div style={{ width: 118, height: 118, border: `2px solid ${theme.colors.accent}`,
              borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 60,
              color: theme.colors.accent }}>–</div>
            <div style={{ fontSize: 28, color: DIM, marginTop: 12 }}>{y}</div>
          </div>
        );
      })}
    </div>
  );
};
