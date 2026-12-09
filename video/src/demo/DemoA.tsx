// DEMO A — the current house style, unchanged.
// Chalk background, cards, counters, word reveals. This is the baseline the
// other two are judged against; nothing here is new.
import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Frame } from "../components/Layers";
import { Entrance, Counter, WordReveal, SceneExit } from "../components/Motion";
import { theme } from "../theme";
import { AT, FERGUSON } from "./data";

const Pad: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ padding: "150px 130px 110px", justifyContent: "center" }}>{children}</AbsoluteFill>
);

const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 22, letterSpacing: ".2em", textTransform: "uppercase",
    color: theme.colors.textDim, fontWeight: 600, marginBottom: 26 }}>{children}</div>
);

const Card: React.FC<{ label: string; value: number; sub: string; delay: number; hero?: boolean }> =
({ label, value, sub, delay, hero }) => (
  <Entrance delay={delay} exitAt={1e6} style={{ flex: 1 }}>
    <div style={{ background: theme.colors.bgAlt, borderRadius: 6, padding: "40px 42px",
      border: `1px solid ${theme.colors.line}`, boxShadow: "0 24px 60px -30px rgba(21,32,29,.22)" }}>
      <div style={{ fontSize: 24, letterSpacing: ".14em", textTransform: "uppercase",
        color: theme.colors.textDim, fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 150,
        lineHeight: 1, letterSpacing: "-.04em", marginTop: 14,
        color: hero ? theme.colors.primary : theme.colors.text }}>
        <Counter target={value} decimals={1} delay={delay + 6} />%
      </div>
      <div style={{ fontSize: 26, color: theme.colors.textDim, marginTop: 10 }}>{sub}</div>
    </div>
  </Entrance>
);

export const DemoA: React.FC = () => (
  <Frame>
    <Sequence from={AT.open} durationInFrames={AT.churn - AT.open}><SceneExit><Pad>
      <Kicker>The usual answer</Kicker>
      <WordReveal text="They keep changing the manager." heroWords={["manager."]}
        style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 104,
          lineHeight: 1.04, letterSpacing: "-.035em" }} />
    </Pad></SceneExit></Sequence>

    <Sequence from={AT.churn} durationInFrames={AT.but - AT.churn}><SceneExit><Pad>
      <Kicker>Since 2013</Kicker>
      <div style={{ display: "flex", gap: 56 }}>
        {[["8", "permanent managers"], ["5", "caretakers"], ["13", "men in the job"]].map(([n, l], i) => (
          <Entrance key={l} delay={i * 10} style={{ flex: 1 }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 190,
              lineHeight: 1, letterSpacing: "-.05em",
              color: i === 2 ? theme.colors.primary : theme.colors.text }}>{n}</div>
            <div style={{ fontSize: 30, color: theme.colors.textDim, marginTop: 8 }}>{l}</div>
          </Entrance>
        ))}
      </div>
    </Pad></SceneExit></Sequence>

    <Sequence from={AT.but} durationInFrames={AT.fergie - AT.but}><SceneExit><Pad>
      <WordReveal text="But that answer does not survive contact with the numbers."
        heroWords={["numbers."]}
        style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 96,
          lineHeight: 1.06, letterSpacing: "-.035em" }} />
    </Pad></SceneExit></Sequence>

    <Sequence from={AT.fergie} durationInFrames={AT.cause - AT.fergie}><SceneExit><Pad>
      <Kicker>Win rate, all matches</Kicker>
      {/* Delays, not nested Sequences. A Sequence renders an AbsoluteFill, so
          nesting one inside a flex row pulls its child out of the row and
          parks it in the top-left corner -- which is exactly what the first
          render of this demo did. */}
      <div style={{ display: "flex", gap: 46 }}>
        <Card label="Ferguson" value={FERGUSON.pct} sub="1986–2013" delay={0} hero />
        <Card label="Mourinho" value={58.33} sub="2016–2018" delay={AT.mourinho - AT.fergie} />
      </div>
      <Entrance delay={AT.gap - AT.fergie + 8}>
        <div style={{ marginTop: 50, fontSize: 44, fontWeight: 600 }}>
          A difference of <span style={{ color: theme.colors.accent }}>1.34</span> percentage points.
        </div>
      </Entrance>
    </Pad></SceneExit></Sequence>

    <Sequence from={AT.cause} durationInFrames={AT.end - AT.cause}><SceneExit><Pad>
      <WordReveal text="He was sacked anyway." heroWords={["anyway."]}
        style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 112,
          lineHeight: 1.04, letterSpacing: "-.04em" }} />
      <Entrance delay={26}>
        <div style={{ fontSize: 42, color: theme.colors.textDim, marginTop: 34, maxWidth: 1250 }}>
          The manager is the one thing a club knows how to replace.
        </div>
      </Entrance>
    </Pad></SceneExit></Sequence>
  </Frame>
);
