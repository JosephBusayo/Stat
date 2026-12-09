import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { CHALK, DIM, Plate, TypePlate } from "./kit";
import { SINCE, ord, MANAGERS, SPEND, type Manager } from "./data";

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
        {m.from.slice(0, 4)}{m.to === "present" ? " to now" : ` to ${m.to.slice(0, 4)}`}
        {m.role ? `  /  ${m.role}` : ""}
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

/** Ten years of transfer deficits, drawn as a chart rather than a row of tiles.
 *
 *  Honesty note, because this is the one place in the episode where a chart
 *  could invent data. CIES publish the decade total and three facts about its
 *  shape -- a deficit in every one of the ten years, seven of them past 100m,
 *  and 2022 the worst at 234m -- but NOT a figure for each year. So each bar is
 *  drawn only as deep as the published floor for that year, and its bottom edge
 *  dissolves instead of ending. A faded edge says "at least this far" without
 *  putting a number behind it. 2022 is the one bar with a hard bottom, because
 *  2022 is the one year with a published figure.
 */
export const Deficits: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const S = SPEND.monthly_report_97.facts.join(" ");
  const worst = Number(S.match(/Record low -(\d+)m in (\d{4})/)![1]);
  const worstYear = S.match(/Record low -\d+m in (\d{4})/)![1];
  const past100 = Number(S.match(/exceeded 100m euros on (\w+) occasions/)![1] === "seven" ? 7 : 0);
  if (!worst || past100 !== 7) throw new Error("CIES shape facts no longer parse");

  const YEARS = ["2015","2016","2017","2018","2019","2020","2021","2022","2023","2024"];
  const LAST_FIVE = YEARS.slice(-5);
  const H = 400;                       // pixels for the deepest published figure
  // The drawn floor for each year. 2022 has a published figure; the other four
  // of the last five are published as "past 100m"; the first five are published
  // only as "a deficit", so they get the shallowest bar there is. Every bar
  // except 2022 then dissolves at the bottom, which is the chart saying "at
  // least this far" without putting a number behind it.
  const floor = (y: string) =>
    y === worstYear ? worst : LAST_FIVE.includes(y) ? 115 : 62;
  const depth = (y: string) => (floor(y) / worst) * H;

  return (
    <div style={{ width: 1480 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 30, color: DIM }}>0</span>
        <span style={{ fontSize: 30, color: DIM }}>Transfer balance, year by year</span>
      </div>
      <div style={{ height: 3, background: "rgba(237,241,236,.45)", marginTop: 8 }} />
      <div style={{ display: "flex", gap: 22, alignItems: "flex-start", height: H + 120 }}>
        {YEARS.map((y, i) => {
          const p = spring({ frame: f - delay - i * 6, fps, config: theme.spring.smooth });
          const hard = y === worstYear;
          return (
            <div key={y} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: depth(y) * p, borderRadius: "0 0 4px 4px",
                background: hard
                  ? theme.colors.accent
                  : `linear-gradient(180deg, ${theme.colors.accent} 0%, ${theme.colors.accent} 34%, rgba(194,103,63,.35) 72%, rgba(194,103,63,0) 100%)` }} />
              <div style={{ fontSize: 26, color: hard ? theme.colors.accent : DIM, marginTop: 10 }}>
                {y.slice(2)}
              </div>
              {hard && (
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 32,
                  color: theme.colors.accent, marginTop: 4, opacity: p }}>
                  €{worst}m
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
