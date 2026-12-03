import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, PlayerCard, SceneExit, WordReveal } from "../components/Motion";
import { ListEntry, ListEntryData } from "./ListEntry";
import T from "../timings.json";

type P = { portrait?: boolean };

/* 20 — what the list is and how it was ranked. */
export const S20ListIntro: React.FC<P> = ({ portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
      padding: portrait ? "110px 76px 190px" : "96px", gap: 38 }}>
      <Entrance delay={0} y={14}>
        <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em", textTransform: "uppercase",
          color: theme.colors.textDim, fontWeight: 600 }}>The peak-season five</div>
      </Entrance>
      <WordReveal text="Five seasons that come closest" delay={8} per={3} heroWords={["Five"]}
        style={{ fontFamily: theme.fonts.display, fontWeight: 800,
          fontSize: portrait ? 76 : 86, lineHeight: 1.02, letterSpacing: "-.03em" }}/>
      <Entrance delay={T["s20-list-intro"].basis} y={18}>
        <div style={{ display: "flex", gap: portrait ? 18 : 26, flexWrap: "wrap" }}>
          {["Assists", "Big chances created", "Key passes"].map((t, i) => (
            <div key={i} style={{ border: `1px solid ${theme.colors.line}`,
              background: theme.colors.bgAlt, borderRadius: 999,
              padding: portrait ? "14px 26px" : "13px 24px",
              fontSize: portrait ? 23 : 21, fontWeight: 600 }}>{t}</div>
          ))}
        </div>
      </Entrance>
      <Entrance delay={T["s20-list-intro"].basis + 24} y={14}>
        <div style={{ fontSize: portrait ? 26 : 24, color: theme.colors.textDim, maxWidth: "30em" }}>
          Raw totals. No league weighting.
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/* 27 — the caveat. Deliberately the emptiest frame in the video. */
export const S27Caveat: React.FC<P> = ({ portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
      padding: portrait ? "110px 76px 190px" : "96px 20%", gap: 34 }}>
      <Entrance delay={0} y={14}>
        <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em", textTransform: "uppercase",
          color: theme.colors.textDim, fontWeight: 600 }}>Where this breaks down</div>
      </Entrance>
      <WordReveal text="The model knows what a player did. Not how hard it was."
        delay={T["s27-caveat"].line} per={3} heroWords={["Not"]}
        style={{ fontFamily: theme.fonts.display, fontWeight: 700,
          fontSize: portrait ? 60 : 64, lineHeight: 1.12, letterSpacing: "-.025em" }}/>
      <Entrance delay={T["s27-caveat"].line + 70} y={14}>
        <div style={{ borderTop: `1px solid ${theme.colors.line}`, paddingTop: 18,
          fontSize: portrait ? 23 : 21, color: theme.colors.textDim }}>
          Before 2015/16: goals and assists only · ranked separately
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/* 28 — the twist. What the raw totals hide: the level each man cleared. */
export const S28Twist: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const Bar: React.FC<{ who: string; season: string; theirs: number; league: number; delay: number; hero?: boolean }> =
  ({ who, season, theirs, league, delay, hero }) => {
    const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
    const W = 100 / 24;   // % per assist, both rows on one scale
    return (
      <div style={{ opacity: p, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: portrait ? 28 : 26, fontWeight: 700 }}>
          {who} <span style={{ color: theme.colors.textDim, fontWeight: 500 }}>· {season}</span>
        </div>
        <div style={{ position: "relative", height: portrait ? 60 : 54,
          background: theme.colors.bgAlt, border: `1px solid ${theme.colors.line}`, borderRadius: 3 }}>
          <div style={{ position: "absolute", inset: 0, width: `${theirs * W * p}%`,
            background: hero ? theme.colors.primary : theme.colors.accent, borderRadius: "2px 0 0 2px" }}/>
          {/* the level the rest of that league's best were managing */}
          <div style={{ position: "absolute", top: -8, bottom: -8, left: `${league * W}%`,
            width: 3, background: theme.colors.text, opacity: 0.55 * p }}/>
          <div style={{ position: "absolute", left: `calc(${theirs * W * p}% + 16px)`, top: "50%",
            transform: "translateY(-50%)", fontSize: portrait ? 30 : 27, fontWeight: 800,
            fontVariantNumeric: "tabular-nums" }}>{Math.round(theirs * p)}</div>
          <div style={{ position: "absolute", left: `calc(${league * W}% + 8px)`, top: -36,
            fontSize: portrait ? 18 : 16, color: theme.colors.textDim, opacity: p,
            letterSpacing: ".06em", textTransform: "uppercase" }}>league's best: {league}</div>
        </div>
      </div>
    );
  };
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
        padding: portrait ? "110px 76px 190px" : "96px", gap: portrait ? 56 : 62 }}>
        <Entrance delay={0} y={14}>
          <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em", textTransform: "uppercase",
            color: theme.colors.textDim, fontWeight: 600 }}>What the totals hide · Premier League assists</div>
        </Entrance>
        <Bar who="Bruno Fernandes" season="2025/26" theirs={21} league={7} delay={T["s28-twist"].bf} />
        <Bar who="Kevin De Bruyne" season="2019/20" theirs={20} league={10} delay={T["s28-twist"].kdb} hero />
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};

/* 29 — close. He returns, and the question goes back to the viewer. */
export const S29Close: React.FC<P> = ({ portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ display: "flex", flexDirection: portrait ? "column" : "row",
      alignItems: "center", justifyContent: "center", gap: portrait ? 56 : 86,
      padding: portrait ? "96px 76px 190px" : "96px" }}>
      <PlayerCard src="de-bruyne.jpg" credit="joshjdss / CC BY 2.0" focus="56% 10%"
        delay={0} zoomTo={1.12}
        style={{ flex: "none", width: portrait ? "72%" : 500, aspectRatio: "4 / 5" }}/>
      <div style={{ flex: portrait ? "none" : 1, minWidth: 0, display: "flex",
        flexDirection: "column", gap: 28 }}>
        <WordReveal text="Nobody is Kevin De Bruyne." delay={6} per={3} heroWords={["Nobody"]}
          style={{ fontFamily: theme.fonts.display, fontWeight: 800,
            fontSize: portrait ? 68 : 76, lineHeight: 1.02, letterSpacing: "-.03em" }}/>
        <Entrance delay={T["s29-close"].one} y={18}>
          <div style={{ fontSize: portrait ? 29 : 29, color: theme.colors.textDim, lineHeight: 1.4 }}>
            But one man produced the same season, six years later.
          </div>
        </Entrance>
        <Entrance delay={T["s29-close"].ask} y={16}>
          <div style={{ borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 20,
            fontSize: portrait ? 30 : 30, fontWeight: 600 }}>
            Who would you have picked?
          </div>
        </Entrance>
      </div>
    </AbsoluteFill>
  </SceneExit></Frame>
);
