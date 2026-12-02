import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, SceneExit, WordReveal } from "../components/Motion";
import { Ball, BigCup, Medal, PassArc, RoleMark, SeasonGrid, Shirt, Trophy, Weights } from "../components/Glyphs";
import { RecordBars, StatTile } from "../components/Stat";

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
    padding: portrait ? "110px 76px 190px" : "96px", gap: portrait ? 44 : 44 }}>{children}</AbsoluteFill>
);

/* 06 — career rail, camera pushes into one season. */
export const S06Season: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seasons = [3, 5, 8, 12, 16, 33, 19, 21, 24, 14, 9];   // goal involvements, shape only
  const peak = 5;
  const push = interpolate(frame, [20, 110], [1, 1.18], { easing: theme.ease.inOut,
    extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shift = interpolate(frame, [20, 110], [0, -6], { easing: theme.ease.inOut,
    extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ignite = spring({ frame: frame - 62, fps, config: theme.spring.bouncy });
  return (
    <Frame><SceneExit>
      <Stage portrait={portrait}>
        <Eyebrow delay={0} portrait={portrait}>Goal involvements by season</Eyebrow>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center",
          gap: portrait ? 14 : 22, height: portrait ? 420 : 340,
          transform: `scale(${push}) translateX(${shift}%)` }}>
          {seasons.map((v, i) => {
            const p = spring({ frame: frame - 6 - i * 3, fps, config: theme.spring.smooth });
            const isPeak = i === peak;
            const h = (v / 36) * (portrait ? 400 : 320) * p;
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column",
                alignItems: "center", gap: 12 }}>
                <div style={{ width: portrait ? 44 : 60, height: h, borderRadius: 3,
                  background: isPeak ? theme.colors.primary : theme.colors.line,
                  boxShadow: isPeak ? `0 0 ${34 * ignite}px ${theme.colors.glow}` : undefined,
                  opacity: isPeak ? 1 : 0.9 }}/>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Entrance delay={64} y={20}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 800,
              fontSize: portrait ? 86 : 96, letterSpacing: "-.03em", color: theme.colors.primary }}>
              2019 / 20
            </div>
          </Entrance>
        </div>
      </Stage>
    </SceneExit></Frame>
  );
};

/* 07 — the hero stat scene. Three enormous numbers, nothing else. */
export const S07Peak: React.FC<P> = ({ portrait }) => (
  <Frame><SceneExit>
    <Stage portrait={portrait}>
      <Eyebrow delay={0} portrait={portrait}>Premier League · 2019/20</Eyebrow>
      <div style={{ display: "flex", flexDirection: portrait ? "column" : "row",
        gap: portrait ? 46 : 92, alignItems: portrait ? "flex-start" : "flex-end" }}>
        <StatTile value={13} label="Goals" delay={96} portrait={portrait}
          glyph={<Ball delay={90} size={portrait ? 58 : 52}/>}/>
        <StatTile value={20} label="Assists" delay={168} portrait={portrait} hero
          glyph={<PassArc delay={162} size={portrait ? 58 : 52} color={theme.colors.primary}/>}/>
        <StatTile value={136} label="Chances created" delay={248} portrait={portrait}
          glyph={<Shirt delay={242} size={portrait ? 58 : 52}/>}/>
      </div>
      <Entrance delay={320} y={14}>
        <div style={{ display: "flex", justifyContent: "space-between",
          borderTop: `1px solid ${theme.colors.line}`, paddingTop: 16,
          fontSize: portrait ? 20 : 18, color: theme.colors.textDim }}>
          <span>35 appearances · Premier League only</span>
          <span>Opta, via the Premier League</span>
        </div>
      </Entrance>
    </Stage>
  </SceneExit></Frame>
);

/* 08 — the record stands, then breaks. */
export const S08Record: React.FC<P> = ({ portrait }) => (
  <Frame><SceneExit>
    <Stage portrait={portrait}>
      <Eyebrow delay={0} portrait={portrait}>Most assists in one Premier League season</Eyebrow>
      <div style={{ marginTop: portrait ? 40 : 56 }}>
      <RecordBars delay={30} lineAt={20} lineDelay={150} portrait={portrait} bars={[
        { name: "Thierry Henry", season: "2002/03", value: 20 },
        { name: "Kevin De Bruyne", season: "2019/20", value: 20, hero: true },
        { name: "Bruno Fernandes", season: "2025/26", value: 21, breaks: true },
      ]}/>
      </div>
    </Stage>
  </SceneExit></Frame>
);

/* 09 — the season's silverware and awards. */
export const S09Awards: React.FC<P> = ({ portrait }) => (
  <Frame><SceneExit>
    <Stage portrait={portrait}>
      <Eyebrow delay={0} portrait={portrait}>2019/20</Eyebrow>
      <div style={{ display: "flex", flexDirection: portrait ? "column" : "row",
        gap: portrait ? 44 : 84 }}>
        {[
          { g: <Trophy delay={26} size={portrait ? 108 : 118}/>, t: "League Cup", d: 34 },
          { g: <Medal delay={96} size={portrait ? 108 : 118}/>, t: "Player of the Season", d: 104 },
          { g: <Medal delay={170} size={portrait ? 108 : 118} color={theme.colors.primary}/>,
            t: "Players' Player of the Year", d: 178 },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {x.g}
            <Entrance delay={x.d} y={14}>
              <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 36 : 32,
                fontWeight: 700, letterSpacing: "-.02em", maxWidth: "9em", lineHeight: 1.1 }}>{x.t}</div>
            </Entrance>
          </div>
        ))}
      </div>
    </Stage>
  </SceneExit></Frame>
);
