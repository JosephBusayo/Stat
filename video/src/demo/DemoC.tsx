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
import { AT, ROWS, FERGUSON, MIN_SAMPLE } from "./data";

const X0 = 500, X1 = 1680, MAXP = 80;          // chart box, and the axis top
const Y0 = 276, RH = 50;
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
  const small = r.m < MIN_SAMPLE;
  const w = (px(r.pct) - X0) * ease(f, appear + 4, appear + 22);
  const colour = lit ? theme.colors.accent : theme.colors.primary;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: Y0 + i * RH,
      opacity: p * (dimmed && !lit ? 0.62 : 1),
      transform: `translateX(${interpolate(p, [0, 1], [-26, 0])}px)` }}>
      <div style={{ position: "absolute", left: 100, top: 2, width: 370,
        textAlign: "right", fontSize: 25, fontWeight: lit ? 700 : 500,
        color: lit ? theme.colors.text : theme.colors.textDim,
        whiteSpace: "nowrap" }}>
        {r.short}{r.role ? <span style={{ opacity: .55, fontSize: 19 }}> · {r.role}</span> : null}
      </div>
      {/* A spell of three games is not a record, and a solid bar would claim it
          was. Small samples are drawn hollow so the two caretakers sitting
          above Ferguson's line read as what they are. */}
      <div style={{ position: "absolute", left: X0, top: 6, height: 24, width: Math.max(w, 2),
        background: small ? "transparent" : colour,
        border: small ? `2px dashed ${theme.colors.textDim}` : "none",
        opacity: small ? .75 : 1, borderRadius: 2, boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: X0 + Math.max(w, 2) + 12, top: 3,
        fontSize: 23, fontWeight: lit ? 700 : 500,
        opacity: ease(f, appear + 16, appear + 28),
        color: lit ? theme.colors.accent : theme.colors.textDim, whiteSpace: "nowrap" }}>
        {r.pct.toFixed(1)}%<span style={{ opacity: .55, fontSize: 18 }}>  ·  {r.m} {r.m === 1 ? "match" : "matches"}</span>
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
      <div style={{ position: "absolute", left: x - 170, top: Y0 - 104, width: 340,
        textAlign: "center", opacity: ease(f, at + 14, at + 30) }}>
        <div style={{ fontSize: 21, letterSpacing: ".16em", textTransform: "uppercase",
          color: theme.colors.textDim }}>Ferguson · 1,500 matches</div>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 46,
          color: theme.colors.gold, letterSpacing: "-.02em" }}>{FERGUSON.pct}%</div>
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
        <div key={`l${v}`} style={{ position: "absolute", left: px(v) - 30,
          top: Y0 + ROWS.length * RH + 18, width: 60, textAlign: "center",
          fontSize: 20, color: theme.colors.textDim, opacity: g }}>{v}%</div>
      ))}
      <div style={{ position: "absolute", left: X0, top: Y0 + ROWS.length * RH + 52,
        fontSize: 19, letterSpacing: ".1em", textTransform: "uppercase",
        color: theme.colors.textDim, opacity: g }}>
        Win rate, all competitions · dashed = fewer than {MIN_SAMPLE} matches
      </div>
    </>
  );
};

const Caption: React.FC<{ from: number; to: number; title: string; sub?: string }> =
({ from, to, title, sub }) => {
  const f = useCurrentFrame();
  const o = Math.min(ease(f, from, from + 12), 1 - ease(f, to - 12, to));
  return (
    <div style={{ position: "absolute", left: 92, top: 72, opacity: o,
      padding: "18px 30px 20px", borderRadius: 6,
      background: "linear-gradient(100deg, rgba(237,241,236,.96), rgba(237,241,236,.74))",
      backdropFilter: "blur(2px)" }}>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 54,
        letterSpacing: "-.03em", color: theme.colors.text }}>{title}</div>
      {sub && <div style={{ fontSize: 28, color: theme.colors.textDim, marginTop: 6 }}>{sub}</div>}
    </div>
  );
};

export const DemoC: React.FC = () => {
  const f = useCurrentFrame();
  const churnLen = AT.but - AT.churn;
  const per = Math.floor(churnLen * 0.58 / ROWS.length);
  const mourinhoIdx = ROWS.findIndex((r) => r.short === "MOURINHO");

  // The only "cut" in the piece is a camera push into the gap, and back out.
  const zi = ease(f, AT.gap + 40, AT.gap + 100);
  const zo = ease(f, AT.cause - 30, AT.cause + 20);
  const z = zi - zo;
  const scale = 1 + 0.85 * z;
  const ox = (960 - px(59)) * z * 0.85;
  const oy = (520 - (Y0 + mourinhoIdx * RH)) * z * 0.85;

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
          <div style={{ position: "absolute", left: px(58.33) - 92,
            top: Y0 + mourinhoIdx * RH - 40, width: 240, textAlign: "center",
            fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 26,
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
