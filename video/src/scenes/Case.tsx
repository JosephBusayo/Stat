import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Counter, Entrance, PlayerCard, SceneExit, WordReveal } from "../components/Motion";

const Chip: React.FC<{ text: string; gold?: boolean; delay: number }> =
({ text, gold, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.snappy });
  return (
    <div style={{
      opacity: p,
      transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
      border: `1px solid ${gold ? theme.colors.gold : theme.colors.line}`,
      color: gold ? "#8a6400" : theme.colors.text,
      background: theme.colors.bgAlt, borderRadius: 999,
      padding: "13px 24px", fontSize: 21, fontWeight: 600, whiteSpace: "nowrap",
    }}>{text}</div>
  );
};

export const Case: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // The hero number is the only glowing thing on screen.
  const glow = spring({ frame: frame - 170, fps, config: theme.spring.bouncy });
  const chips = [
    { text: "6 × Premier League" },
    { text: "PFA Player of the Year ×2", gold: true },
    { text: "PL Player of the Season 2019/20", gold: true },
  ];

  return (
    <Frame>
      <SceneExit>
      <AbsoluteFill style={{
        display: "flex", flexDirection: portrait ? "column" : "row",
        alignItems: "center", justifyContent: "center",
        gap: portrait ? 50 : 86, padding: portrait ? "96px 76px 190px" : "96px",
      }}>
        <PlayerCard src="de-bruyne.jpg" credit="joshjdss / CC BY 2.0" focus="56% 10%"
          delay={0} zoomTo={1.06}
          style={{ flex: "none", width: portrait ? "70%" : 560, aspectRatio: "4 / 5" }}/>

        <div style={{ flex: portrait ? "none" : 1, display: "flex", flexDirection: "column",
          gap: 34, minWidth: 0, width: portrait ? "100%" : undefined }}>
          <Entrance delay={8} y={18}>
            <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em",
              textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>
              Kevin De Bruyne · Manchester City
            </div>
          </Entrance>

          <WordReveal text="The hard case" delay={16} per={4}
            style={{ fontFamily: theme.fonts.display, fontWeight: 800,
              fontSize: portrait ? 78 : 86, lineHeight: 1.0, letterSpacing: "-.028em" }}/>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {chips.map((c, i) => <Chip key={i} {...c} delay={60 + i * 9} />)}
          </div>

          <Entrance delay={164} y={30} style={{ display: "flex", alignItems: "baseline",
            gap: 24, marginTop: 6 }}>
            <Counter target={20} delay={170}
              style={{ fontFamily: theme.fonts.display, fontWeight: 800,
                fontSize: portrait ? 124 : 146, lineHeight: 0.9,
                color: theme.colors.primary,
                textShadow: `0 0 ${46 * glow}px ${theme.colors.glow}` }}/>
            <Entrance delay={188} y={16}>
              <div style={{ fontSize: portrait ? 26 : 25, color: theme.colors.textDim,
                lineHeight: 1.35, maxWidth: "12em" }}>
                assists in 2019/20 —<br/>equalling the Premier League record
              </div>
            </Entrance>
          </Entrance>
        </div>
      </AbsoluteFill>
      </SceneExit>
    </Frame>
  );
};
