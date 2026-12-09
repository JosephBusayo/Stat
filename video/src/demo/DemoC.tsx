// DEMO C — one continuous instrument.
//
// The other two demos cut between scenes. This one never cuts: a single chart
// is built, annotated and interrogated for the whole 58 seconds, and the
// "edit" is the camera moving over it plus elements lighting up.
//
// The argument is: our asset is the data, so the data should be the thing that
// moves. A viewer who looks away and back is still looking at the same object,
// further along — which is a different kind of attention from a slideshow.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Frame } from "../components/Layers";
import { theme } from "../theme";
import { AT, ROWS, FERGUSON } from "./data";

const X0 = 470, X1 = 1770, MAXP = 72;          // chart box, and the axis top
const Y0 = 232, RH = 52;
const px = (pct: number) => X0 + (pct / MAXP) * (X1 - X0);

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { easing: theme.ease.out,
    extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Row: React.FC<{ i: number; appear: number; lit: boolean; dimmed: boolean }> =
({ i, appear, lit, dimmed }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - appear, fps, config: theme.spring.smooth });
  const r = ROWS[i];
  const w = (px(r.pct) - X0) * ease(f, appear + 4, appear + 22);
  const colour = lit ? theme.colors.accent
    : dimmed ? "rgba(47,111,94,.22)" : theme.colors.primary;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: Y0 + i * RH,
      opacity: p * (dimmed && !lit ? 0.45 : 1),
      transform: `translateX(${interpolate(p, [0, 1], [-26, 0])}px)` }}>
      <div style={{ position: "absolute", left: 120, top: 2, width: 330,
        textAlign: "right", fontSize: 26, fontWeight: lit ? 700 : 500,
        color: lit ? theme.colors.text : theme.colors.textDim,
        whiteSpace: "nowrap" }}>
        {r.short}{r.role ? <span style={{ opacity: .55, fontSize: 20 }}> · {r.role}</span> : null}
      </div>
      <div style={{ position: "absolute", left: X0, top: 6, height: 26, width: w,
        background: colour, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: X0 + w + 14, top: 3, fontSize: 24,
        fontWeight: lit ? 700 : 500, opacity: ease(f, appear + 16, appear + 28),
        color: lit ? theme.colors.accent : theme.colors.textDim }}>
        {r.pct.toFixed(1)}%
      </div>
    </div>
  );
};

/** The Ferguson benchmark: a rule the whole chart is measured against. */
const Benchmark: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const x = px(FERGUSON.pct);
  const grow = ease(f, at, at + 26);
  const h = (ROWS.length * RH + 40) * grow;
  return (
    <>
      <div style={{ position: "absolute", left: x, top: Y0 - 26, width: 3, height: h,
        background: theme.colors.gold, opacity: .95 }} />
      <div style={{ position: "absolute", left: x - 150, top: Y0 - 92, width: 300,
        textAlign: "center", opacity: ease(f, at + 14, at + 30) }}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 46,
          color: theme.colors.gold, letterSpacing: "-.02em" }}>{FERGUSON.pct}%</div>
        <div style={{ fontSize: 21, letterSpacing: ".16em", textTransform: "uppercase",
          color: theme.colors.textDim, marginTop: 2 }}>Ferguson</div>
      </div>
    </>
  );
};

const Axis: React.FC = () => {
  const f = useCurrentFrame();
  const g = ease(f, 6, 34);
  return (
    <>
      {[0, 20, 40, 60].map((v) => (
        <div key={v} style={{ position: "absolute", left: px(v), top: Y0 - 20,
          height: (ROWS.length * RH + 30) * g, width: 1,
          background: theme.colors.line }} />
      ))}
      {[0, 20, 40, 60].map((v) => (
        <div key={`l${v}`} style={{ position: "absolute", left: px(v) - 30, top: Y0 - 54,
          width: 60, textAlign: "center", fontSize: 20, color: theme.colors.textDim,
          opacity: g }}>{v}%</div>
      ))}
    </>
  );
};

const Caption: React.FC<{ from: number; to: number; title: string; sub?: string }> =
({ from, to, title, sub }) => {
  const f = useCurrentFrame();
  const o = Math.min(ease(f, from, from + 12), 1 - ease(f, to - 12, to));
  return (
    <div style={{ position: "absolute", left: 120, top: 92, opacity: o }}>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 54,
        letterSpacing: "-.03em", color: theme.colors.text }}>{title}</div>
      {sub && <div style={{ fontSize: 28, color: theme.colors.textDim, marginTop: 6 }}>{sub}</div>}
    </div>
  );
};

export const DemoC: React.FC = () => {
  const f = useCurrentFrame();
  const churnLen = AT.but - AT.churn;
  const per = Math.floor(churnLen * 0.62 / ROWS.length);
  const mourinhoIdx = ROWS.findIndex((r) => r.short === "MOURINHO");

  // The only "cut" in the piece is a camera push into the gap, and back out.
  const zi = ease(f, AT.gap + 40, AT.gap + 100);
  const zo = ease(f, AT.cause - 30, AT.cause + 20);
  const z = zi - zo;
  const scale = 1 + 1.25 * z;
  const ox = (960 - px(59)) * z * 1.25;
  const oy = (540 - (Y0 + mourinhoIdx * RH)) * z * 1.25;

  return (
    <Frame>
      <AbsoluteFill style={{ transform: `translate(${ox}px, ${oy}px) scale(${scale})` }}>
        <Axis />
        {ROWS.map((_, i) => (
          <Row key={i} i={i} appear={AT.churn + 6 + i * per}
            lit={i === mourinhoIdx && f >= AT.mourinho}
            dimmed={f >= AT.but} />
        ))}
        <Sequence from={AT.fergie + 10}><Benchmark at={0} /></Sequence>

        {/* the gap itself, drawn between the two bars */}
        <Sequence from={AT.gap + 20}>
          <div style={{ position: "absolute", left: px(58.33), top: Y0 + mourinhoIdx * RH - 4,
            width: px(FERGUSON.pct) - px(58.33), height: 42,
            background: "rgba(194,103,63,.20)",
            borderLeft: `2px solid ${theme.colors.accent}`,
            borderRight: `2px solid ${theme.colors.gold}` }} />
          <div style={{ position: "absolute", left: px(58.33) - 60,
            top: Y0 + mourinhoIdx * RH + 46, width: 240, textAlign: "center",
            fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 30,
            color: theme.colors.accent }}>1.34 pts</div>
        </Sequence>
      </AbsoluteFill>

      <Caption from={AT.open} to={AT.churn} title="The usual answer"
        sub="They keep changing the manager." />
      <Caption from={AT.churn + 10} to={AT.but} title="Every man in the job since 2013"
        sub="8 permanent · 5 caretakers · 13 in total" />
      <Caption from={AT.but} to={AT.fergie} title="But the numbers do not agree"
        sub="Win rate, all competitions" />
      <Caption from={AT.fergie + 12} to={AT.mourinho} title="The benchmark"
        sub="Ferguson won 59.7% of 1,500 matches" />
      <Caption from={AT.mourinho} to={AT.gap} title="The closest anyone has come"
        sub="Mourinho, 58.3% across 144 matches" />
      <Caption from={AT.gap + 90} to={AT.cause} title="1.34 percentage points"
        sub="Two and a half years at almost Ferguson's rate" />
      <Caption from={AT.cause + 10} to={AT.end} title="He was sacked anyway"
        sub="The manager is the one thing a club knows how to replace." />
    </Frame>
  );
};
