import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Counter, Entrance, PlayerCard, SceneExit, WordReveal } from "../components/Motion";
import { Ball, BigCup, Medal, PassArc, RoleMark, SeasonGrid, Shirt, Trophy, Weights } from "../components/Glyphs";
import { RankedBars, RecordBars, StatTile } from "../components/Stat";
import T from "../timings.json";

type P = { portrait?: boolean };
const KDB = { src: "de-bruyne.jpg", credit: "joshjdss / CC BY 2.0", focus: "56% 10%" };
const KDB_2016 = { src: "de-bruyne-city-2016-crop.jpg", credit: "dom fellowes / CC BY 2.0", focus: "50% 16%" };

const Eyebrow: React.FC<{ children: React.ReactNode; delay?: number; portrait?: boolean }> =
({ children, delay = 0, portrait }) => (
  <Entrance delay={delay} y={14}>
    <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em", textTransform: "uppercase",
      color: theme.colors.textDim, fontWeight: 600 }}>{children}</div>
  </Entrance>
);

const Foot: React.FC<{ left: string; right?: string; delay: number; portrait?: boolean }> =
({ left, right, delay, portrait }) => (
  <Entrance delay={delay} y={10} style={{ position: "absolute", left: portrait ? 76 : 96,
    right: portrait ? 76 : 96, bottom: portrait ? 150 : 76 }}>
    <div style={{ display: "flex", justifyContent: "space-between",
      borderTop: `1px solid ${theme.colors.line}`, paddingTop: 16,
      fontSize: portrait ? 20 : 17, color: theme.colors.textDim }}>
      <span>{left}</span><span>{right}</span>
    </div>
  </Entrance>
);

const Stage: React.FC<{ children: React.ReactNode; portrait?: boolean; center?: boolean }> =
({ children, portrait, center = true }) => (
  <AbsoluteFill style={{ display: "flex", flexDirection: "column",
    justifyContent: center ? "center" : "flex-start",
    padding: portrait ? "110px 76px 190px" : "96px", gap: portrait ? 44 : 40 }}>
    {children}
  </AbsoluteFill>
);

/* 01 — the question, and nothing else. */
export const S01Hook: React.FC<P> = ({ portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ display: "flex", flexDirection: portrait ? "column" : "row",
      alignItems: "center", justifyContent: "center", gap: portrait ? 60 : 90,
      padding: portrait ? "96px 76px 190px" : "96px" }}>
      <PlayerCard {...KDB} delay={0} zoomTo={1.12}
        style={{ flex: "none", width: portrait ? "80%" : 580, aspectRatio: "4 / 5" }}/>
      <div style={{ flex: portrait ? "none" : 1, minWidth: 0 }}>
        <WordReveal text="Which player could actually replace Kevin De Bruyne?"
          delay={10} per={3} heroWords={["Kevin", "De", "Bruyne"]}
          style={{ fontFamily: theme.fonts.display, fontWeight: 800,
            fontSize: portrait ? 78 : 92, lineHeight: 1.0, letterSpacing: "-.03em" }}/>
      </div>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/* 02 — three counters, one per phrase of the narration. */
export const S02Legacy: React.FC<P> = ({ portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ display: "flex", flexDirection: portrait ? "column" : "row",
      alignItems: "center", justifyContent: "center", gap: portrait ? 56 : 80,
      padding: portrait ? "96px 76px 190px" : "96px" }}>
      <PlayerCard {...KDB_2016} delay={0} zoomTo={1.06}
        style={{ flex: "none", width: portrait ? "60%" : 430, aspectRatio: "4 / 5" }}/>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: portrait ? 40 : 46 }}>
        <Eyebrow delay={6} portrait={portrait}>Manchester City · 2015 – 2025</Eyebrow>
        <div style={{ display: "flex", flexDirection: portrait ? "column" : "row",
          gap: portrait ? 34 : 62, flexWrap: "wrap" }}>
          <StatTile value={422} label="Appearances" delay={T["s02-legacy"].a422} portrait={portrait}
            glyph={<Shirt delay={T["s02-legacy"].a422 - 6} size={portrait ? 52 : 46}/>}/>
          <StatTile value={108} label="Goals" delay={T["s02-legacy"].a108} portrait={portrait}
            glyph={<Ball delay={T["s02-legacy"].a108 - 6} size={portrait ? 52 : 46}/>}/>
          <StatTile value={170} label="Assists" delay={T["s02-legacy"].a170} portrait={portrait} hero
            glyph={<PassArc delay={T["s02-legacy"].a170 - 6} size={portrait ? 52 : 46}/>}/>
        </div>
      </div>
      <Foot left="Opta · all competitions" right="Assists: Opta 170 · other sources 169–177"
        delay={T["s02-legacy"].foot} portrait={portrait}/>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/* 03 — six league trophies, then a different shape for Europe. */
export const S03Trophies: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Frame portrait={portrait}><SceneExit>
      <Stage portrait={portrait}>
        <Eyebrow delay={0} portrait={portrait}>What he won at Manchester City</Eyebrow>
        <div style={{ display: "flex", alignItems: "center",
          gap: portrait ? 40 : 70, flexWrap: "wrap", marginTop: portrait ? 10 : 24 }}>
          <div style={{ display: "flex", gap: portrait ? 6 : 14, flexWrap: "nowrap" }}>
            {Array.from({ length: 6 }).map((_, i) =>
              <Trophy key={i} delay={14 + i * 7} size={portrait ? 86 : 110}/>)}
          </div>
          <div style={{ width: portrait ? "100%" : 1, height: portrait ? 1 : 150, background: theme.colors.line }}/>
          <BigCup delay={T["s03-trophy"].ucl} size={portrait ? 150 : 180} color={theme.colors.primary}/>
        </div>
        <div style={{ display: "flex", gap: portrait ? 40 : 70, flexWrap: "wrap" }}>
          <Entrance delay={28} y={14}>
            <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 40 : 38,
              fontWeight: 700, letterSpacing: "-.02em" }}>
              6 <span style={{ color: theme.colors.textDim, fontWeight: 600,
                fontSize: portrait ? 28 : 26 }}>Premier League</span>
            </div>
          </Entrance>
          <Entrance delay={T["s03-trophy"].ucl + 8} y={14}>
            <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 40 : 38,
              fontWeight: 700, letterSpacing: "-.02em", color: theme.colors.primary }}>
              1 <span style={{ color: theme.colors.textDim, fontWeight: 600,
                fontSize: portrait ? 28 : 26 }}>Champions League</span>
            </div>
          </Entrance>
        </div>
      </Stage>
    </SceneExit></Frame>
  );
};

/* 04 — the all-time assist list. One hero bar. */
export const S04Assists: React.FC<P> = ({ portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <Stage portrait={portrait}>
      <Eyebrow delay={0} portrait={portrait}>Premier League · most assists, all time</Eyebrow>
      <RankedBars delay={T["s04-assists"].bars} portrait={portrait} perDelay={13} bars={[
        { label: "Ryan Giggs", value: 162 },
        { label: "Kevin De Bruyne", value: 119, hero: true },
        { label: "Cesc Fàbregas", value: 111, muted: true },
        { label: "Wayne Rooney", value: 103, muted: true },
      ]}/>
      <Foot left="Premier League official records" delay={T["s04-assists"].foot} portrait={portrait}/>
    </Stage>
  </SceneExit></Frame>
);

/* 05 — chances created, over a fan of passes. */
export const S05Chances: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lines = 11;
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill>
        <AbsoluteFill style={{ opacity: 0.22 }}>
          <Img src={staticFile("de-bruyne-freekick-2017.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover",
              objectPosition: "58% 46%",
              transform: `scale(${1 + frame * 0.00022})`,
              filter: "grayscale(1) contrast(0.9) brightness(1.18)",
              mixBlendMode: "luminosity" }}/>
        </AbsoluteFill>
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(237,241,236,.97) 32%, rgba(237,241,236,.55) 62%, rgba(237,241,236,.3))" }}/>
        <svg width="100%" height="100%" viewBox="0 0 1000 560" preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: lines }).map((_, i) => {
            const p = spring({ frame: frame - T["s05-chances"].n830 - i * 5, fps, config: theme.spring.smooth });
            const spread = (i - (lines - 1) / 2) / ((lines - 1) / 2);   // -1 .. 1
            const ey = 280 + spread * 230;
            return <path key={i} d={`M520 470 C 700 470, 760 ${ey}, 980 ${ey}`}
              stroke={theme.colors.primary} strokeWidth="2.4" fill="none" opacity={0.42 * p}
              strokeDasharray="700" strokeDashoffset={700 - 700 * p} strokeLinecap="round"/>;
          })}
          <circle cx="520" cy="470" r="9" fill={theme.colors.primary} opacity="0.55"/>
        </svg>
      </AbsoluteFill>
      <Stage portrait={portrait}>
        <div style={{ maxWidth: portrait ? "100%" : "46%" }}>
        <Eyebrow delay={0} portrait={portrait}>Chances created · Premier League career</Eyebrow>
        <StatTile value={830} label="Chances created" delay={T["s05-chances"].n830} hero portrait={portrait}
          glyph={<PassArc delay={Math.max(0, T["s05-chances"].n830 - 4)} size={portrait ? 58 : 52} color={theme.colors.primary}/>}/>
        <Entrance delay={T["s05-chances"].only} y={16} style={{ marginTop: 26 }}>
          <div style={{ fontSize: portrait ? 28 : 26, color: theme.colors.textDim }}>
            Only Cesc Fàbregas has created more — 846
          </div>
        </Entrance>
        </div>
        <Foot left="Premier League · since Opta records began, 2003/04"
          right="Photo: Brad Tutterow / CC BY 2.0" delay={T["s05-chances"].only + 40} portrait={portrait}/>
      </Stage>
    </SceneExit></Frame>
  );
};
