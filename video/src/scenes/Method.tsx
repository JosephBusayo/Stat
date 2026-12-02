import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, SceneExit, WordReveal } from "../components/Motion";

const STEPS = [
  { h: "Same job, not just the same position",
    p: "A deep-lying playmaker and a box-to-box midfielder can post the same numbers and still be useless as replacements for each other." },
  { h: "Judged against their own league and season",
    p: "Every figure is scored against the players in that same competition that same year, so a Bundesliga season is never silently weighed against a Premier League one." },
  { h: "Weighted for the role",
    p: "Strikers and defensive midfielders are scored on different metrics, with different weights. There is no single formula." },
];

const Step: React.FC<{ i: number; h: string; p: string; delay: number; portrait: boolean }> =
({ i, h, p, delay, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const rule = spring({ frame: frame - delay - 9, fps, config: theme.spring.snappy });
  const float = Math.sin((frame + i * 40) / 38) * 2.5;  // idle breathing, offset per card
  return (
    <div style={{
      opacity: s,
      transform: `translateY(${interpolate(s, [0, 1], [46, 0]) + float}px) scale(${interpolate(s, [0, 1], [0.96, 1])})`,
      background: theme.colors.bgAlt, border: `1px solid ${theme.colors.line}`,
      borderRadius: 6, padding: portrait ? "46px 42px" : "40px 36px",
      display: "flex", flexDirection: "column", gap: 16,
      boxShadow: "0 18px 40px -22px rgba(21,32,29,.22)",
    }}>
      <div style={{ height: 3, width: 56 * rule, background: theme.colors.primary, borderRadius: 2 }}/>
      <div style={{ fontFamily: theme.fonts.display, fontSize: 22, fontWeight: 800,
        color: theme.colors.textDim, letterSpacing: ".1em" }}>0{i + 1}</div>
      <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 44 : 38,
        fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.08 }}>{h}</div>
      <div style={{ fontSize: portrait ? 25 : 23, lineHeight: 1.5, color: theme.colors.textDim }}>{p}</div>
    </div>
  );
};

export const Method: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => (
  <Frame>
    <SceneExit>
    <AbsoluteFill style={{ display: "flex", flexDirection: "column",
      padding: portrait ? "96px 76px 180px" : "96px", gap: portrait ? 44 : 44, justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Entrance delay={0} y={16}>
          <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em",
            textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>
            How the comparison works
          </div>
        </Entrance>
        <WordReveal text="Three rules, before a single name" delay={8} per={3}
          heroWords={["Three"]}
          style={{ fontFamily: theme.fonts.display, fontWeight: 800,
            fontSize: portrait ? 72 : 76, lineHeight: 1.02, letterSpacing: "-.028em" }}/>
      </div>

      <div style={{ display: "grid",
        gridTemplateColumns: portrait ? "1fr" : "repeat(3, 1fr)",
        gap: portrait ? 28 : 28 }}>
        {STEPS.map((s, i) => (
          <Step key={i} i={i} {...s} delay={54 + i * 14} portrait={portrait} />
        ))}
      </div>

      <Entrance delay={130} y={14}>
        <div style={{ display: "flex", justifyContent: "space-between",
          borderTop: `1px solid ${theme.colors.line}`, paddingTop: 18,
          fontSize: portrait ? 21 : 17, color: theme.colors.textDim }}>
          <span>Model v0 — methodology published in the repository</span>
          <span>Episode 001</span>
        </div>
      </Entrance>
    </AbsoluteFill>
    </SceneExit>
  </Frame>
);
