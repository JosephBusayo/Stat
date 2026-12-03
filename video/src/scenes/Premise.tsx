import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, SceneExit } from "../components/Motion";
import { RoleMark, SeasonGrid, Weights } from "../components/Glyphs";
import T from "../timings.json";

type P = { portrait?: boolean };

const Eyebrow: React.FC<{ children: React.ReactNode; delay?: number; portrait?: boolean }> =
({ children, delay = 0, portrait }) => (
  <Entrance delay={delay} y={14}>
    <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em", textTransform: "uppercase",
      color: theme.colors.textDim, fontWeight: 600 }}>{children}</div>
  </Entrance>
);

const Stage: React.FC<{ children: React.ReactNode; portrait?: boolean }> = ({ children, portrait }) => (
  <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
    padding: portrait ? "110px 76px 190px" : "96px", gap: portrait ? 46 : 46 }}>{children}</AbsoluteFill>
);

/* 10 — one question splits into two routes, each with five empty slots. */
export const S10Premise: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const split = spring({ frame: frame - T["s10-premise"].split, fps, config: theme.spring.smooth });

  const Lane: React.FC<{ title: string; sub: string; delay: number; hero?: boolean }> =
  ({ title, sub, delay, hero }) => {
    const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
    return (
      <div style={{ flex: 1, opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px)`,
        background: theme.colors.bgAlt, border: `1px solid ${theme.colors.line}`,
        borderRadius: 6, padding: portrait ? "56px 48px" : "42px 38px",
        display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ height: 3, width: 54, borderRadius: 2,
          background: hero ? theme.colors.primary : theme.colors.textDim }}/>
        <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 64 : 46,
          fontWeight: 700, letterSpacing: "-.025em", lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontSize: portrait ? 30 : 23, color: theme.colors.textDim }}>{sub}</div>
        <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
          {Array.from({ length: 5 }).map((_, i) => {
            const q = spring({ frame: frame - delay - 24 - i * 7, fps, config: theme.spring.snappy });
            return <div key={i} style={{ flex: 1, height: portrait ? 84 : 52, borderRadius: 4,
              border: `2px dashed ${theme.colors.line}`, opacity: q,
              transform: `scale(${interpolate(q, [0, 1], [0.86, 1])})` }}/>;
          })}
        </div>
      </div>
    );
  };

  return (
    <Frame portrait={portrait}><SceneExit>
      <Stage portrait={portrait}>
        <Eyebrow delay={0} portrait={portrait}>Two ways to answer it · every season since 1990</Eyebrow>
        {/* the split */}
        <svg width="100%" height={portrait ? 90 : 76} viewBox="0 0 1000 90" preserveAspectRatio="none">
          <path d="M500 0 L500 30" stroke={theme.colors.line} strokeWidth="3"/>
          <path d={`M500 30 L${500 - 420 * split} 60 M500 30 L${500 + 420 * split} 60`}
            stroke={theme.colors.line} strokeWidth="3" fill="none"/>
        </svg>
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row",
          gap: portrait ? 28 : 34 }}>
          <Lane title="One season" sub="Who matched the 2019/20 output" delay={T["s10-premise"].lane1} hero/>
          <Lane title="A whole career" sub="Whose profile looks most like his" delay={T["s10-premise"].lane2}/>
        </div>
      </Stage>
    </SceneExit></Frame>
  );
};

/* 11 — the model, one idea at a time. Nine words of text in total. */
export const S11Model: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Each rule holds the frame alone, then all three settle into a row.
  const SOLO = [T["s11-model"].r1, T["s11-model"].r2, T["s11-model"].r3];
  const ROW = T["s11-model"].row;
  const rowP = spring({ frame: frame - ROW, fps, config: theme.spring.smooth });

  const rules = [
    { glyph: (d: number, s: number) => <RoleMark delay={d} size={s}/>, label: "Role, not label" },
    { glyph: (d: number, s: number) => <SeasonGrid delay={d} size={s}/>, label: "Own league, own season" },
    { glyph: (d: number, s: number) => <Weights delay={d} size={s}/>, label: "Weighted for the job" },
  ];

  return (
    <Frame portrait={portrait}><SceneExit>
      <Stage portrait={portrait}>
        <Eyebrow delay={0} portrait={portrait}>Three rules, before a single name</Eyebrow>
        <div style={{ position: "relative", height: portrait ? 560 : 440 }}>
          {rules.map((r, i) => {
            const inAt = SOLO[i];
            const outAt = i < 2 ? SOLO[i + 1] - 24 : ROW;
            const solo = spring({ frame: frame - inAt, fps, config: theme.spring.smooth });
            const gone = interpolate(frame, [outAt, outAt + 20], [1, 0],
              { easing: theme.ease.inOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            // solo position: centred. row position: thirds.
            const soloX = 50, rowX = 16.67 + i * 33.33;
            const x = interpolate(rowP, [0, 1], [soloX, rowX]);
            const scale = interpolate(rowP, [0, 1], [1, 0.74]);
            const alpha = Math.max(solo * gone, rowP);
            return (
              <div key={i} style={{ position: "absolute", left: `${x}%`, top: "50%",
                transform: `translate(-50%, -50%) scale(${scale * interpolate(solo, [0, 1], [0.9, 1])})`,
                opacity: alpha, display: "flex", flexDirection: "column",
                alignItems: "center", gap: 26, width: portrait ? 460 : 420 }}>
                {r.glyph(inAt + 8, portrait ? 240 : 230)}
                <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 54 : 50,
                  fontWeight: 700, letterSpacing: "-.025em", textAlign: "center",
                  lineHeight: 1.05 }}>{r.label}</div>
              </div>
            );
          })}
        </div>
      </Stage>
    </SceneExit></Frame>
  );
};

/* 09b — the call for guesses. Placed after the subject's numbers and before
   any candidate is named: the one point where the viewer has an opinion and
   no answer yet. Deliberately almost bare — five empty slots and a cursor —
   because the frame is an invitation to type, not something to read. */
export const S09bGuess: React.FC<P> = ({ portrait }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const caret = Math.floor(f / 16) % 2 === 0 ? 1 : 0;
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
        alignItems: "center", padding: portrait ? "110px 76px 190px" : "96px 14%", gap: 44 }}>
        <Entrance delay={0} y={14}>
          <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em",
            textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>
            Before the list
          </div>
        </Entrance>
        <Entrance delay={4} y={20}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, textAlign: "center",
            fontSize: portrait ? 64 : 72, lineHeight: 1.06, letterSpacing: "-.03em" }}>
            Who are you<br/>expecting?
          </div>
        </Entrance>
        <div style={{ display: "flex", flexDirection: "column", gap: portrait ? 14 : 12,
          width: portrait ? "100%" : 560 }}>
          {[0, 1, 2, 3, 4].map((i) => {
            const s = spring({ frame: f - (T["s09b-guess"].slots + i * 5), fps,
              config: { damping: 200 }, durationInFrames: 22 });
            return (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 16,
                opacity: interpolate(s, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(s, [0, 1], [14, 0])}px)`,
              }}>
                <div style={{ fontSize: portrait ? 22 : 20, fontWeight: 700,
                  color: theme.colors.primary, width: 26 }}>{i + 1}</div>
                <div style={{ flex: 1, height: 2, background: theme.colors.line }}/>
                {i === 0 && (
                  <div style={{ width: 3, height: portrait ? 26 : 24, opacity: caret,
                    background: theme.colors.primary, borderRadius: 2 }}/>
                )}
              </div>
            );
          })}
        </div>
        <Entrance delay={T["s09b-guess"].ask} y={14}>
          <div style={{ borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 20,
            fontSize: portrait ? 30 : 29, fontWeight: 600 }}>
            Put your five in the comments
          </div>
        </Entrance>
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};
