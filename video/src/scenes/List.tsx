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
            One produced the same season. One built almost the same career.
          </div>
        </Entrance>
        <Entrance delay={T["s29-close"].ask} y={16}>
          <div style={{ borderLeft: `3px solid ${theme.colors.primary}`, paddingLeft: 20,
            fontSize: portrait ? 30 : 30, fontWeight: 600 }}>
            Who should I run next?
          </div>
        </Entrance>
      </div>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/* 26 — the pre-2015 tier. Ranked on goals and assists alone, and the frame
   says so, because these players were never measured on anything else. */
const HIST = [
  { rank: 1, name: "Frank Lampard",   club: "Chelsea",        season: "2004/05", g: 13, a: 18 },
  { rank: 2, name: "Ronaldinho",      club: "AC Milan",       season: "2009/10", g: 12, a: 17 },
  { rank: 3, name: "Miroslav Klose",  club: "Werder Bremen",  season: "2006/07", g: 13, a: 15 },
  { rank: 4, name: "Franck Ribéry",   club: "Bayern München", season: "2011/12", g: 12, a: 15 },
  { rank: 5, name: "Kevin De Bruyne", club: "VfL Wolfsburg",  season: "2014/15", g: 10, a: 17, self: true },
];

export const S26Historical: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (T as Record<string, Record<string, number>>)["s26-historical"];
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
        padding: portrait ? "110px 76px 190px" : "88px 96px", gap: portrait ? 34 : 30 }}>
        <Entrance delay={0} y={14}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline",
            flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em",
              textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>
              2000/01 – 2014/15
            </div>
            <div style={{ fontSize: portrait ? 22 : 19, color: theme.colors.accent, fontWeight: 600 }}>
              Goals and assists only — ranked separately
            </div>
          </div>
        </Entrance>
        {HIST.map((h, i) => {
          const p = spring({ frame: frame - t.row - i * 26, fps, config: theme.spring.smooth });
          return (
            <div key={i} style={{ opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)`,
              display: "grid",
              gridTemplateColumns: portrait ? "52px 1fr auto" : "68px 1fr 1fr auto",
              alignItems: "center", gap: portrait ? 16 : 24,
              borderBottom: `1px solid ${theme.colors.line}`, paddingBottom: portrait ? 16 : 14 }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 800,
                fontSize: portrait ? 44 : 50, color: h.self ? theme.colors.primary : theme.colors.textDim,
                lineHeight: 1 }}>{h.rank}</div>
              <div>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700,
                  fontSize: portrait ? 36 : 40, letterSpacing: "-.02em",
                  color: h.self ? theme.colors.primary : theme.colors.text }}>{h.name}</div>
                <div style={{ fontSize: portrait ? 21 : 20, color: theme.colors.textDim }}>
                  {h.club} · {h.season}
                </div>
              </div>
              {!portrait && <div/>}
              <div style={{ display: "flex", gap: portrait ? 18 : 34, alignItems: "baseline" }}>
                {[["G", h.g], ["A", h.a]].map(([k, v], j) => (
                  <div key={j} style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
                    <span style={{ fontFamily: theme.fonts.display, fontWeight: 800,
                      fontSize: portrait ? 38 : 42, fontVariantNumeric: "tabular-nums",
                      color: h.self ? theme.colors.primary : theme.colors.text }}>{v}</span>
                    <span style={{ fontSize: portrait ? 18 : 17, letterSpacing: ".1em",
                      color: theme.colors.textDim, fontWeight: 600 }}>{k}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <Entrance delay={t.self} y={12}>
          <div style={{ fontSize: portrait ? 25 : 24, color: theme.colors.primary, fontWeight: 600 }}>
            The closest season of that era was his own.
          </div>
        </Entrance>
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};

/* 30 — the career comparison. A different question from the peak season, so a
   different shape: totals and length side by side, because a shorter career
   reaching the same numbers is an achievement, not a deficit. */
const CAREERS = [
  { rank: 1, name: "Ángel Di María",   seasons: 15, apps: 440, g: 72,  a: 161, hero: true },
  { rank: 2, name: "Bruno Fernandes",  seasons: 10, apps: 319, g: 77,  a: 85 },
  { rank: 3, name: "Hakan Çalhanoğlu", seasons: 13, apps: 450, g: 79,  a: 90 },
  { rank: 4, name: "Dimitri Payet",    seasons: 16, apps: 512, g: 89,  a: 103 },
  { rank: 5, name: "Thomas Müller",    seasons: 16, apps: 586, g: 170, a: 171 },
];

export const S30Career: React.FC<P> = ({ portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (T as Record<string, Record<string, number>>)["s30-career"];
  const Cell: React.FC<{ v: number | string; k: string; hero?: boolean }> = ({ v, k, hero }) => (
    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
      <span style={{ fontFamily: theme.fonts.display, fontWeight: 800,
        fontSize: portrait ? 32 : 34, fontVariantNumeric: "tabular-nums",
        color: hero ? theme.colors.primary : theme.colors.text }}>{v}</span>
      <span style={{ fontSize: portrait ? 16 : 15, letterSpacing: ".1em",
        color: theme.colors.textDim, fontWeight: 600 }}>{k}</span>
    </div>
  );
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", justifyContent: "center",
        padding: portrait ? "110px 76px 190px" : "80px 96px", gap: portrait ? 26 : 22 }}>
        <Entrance delay={0} y={14}>
          <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "baseline", flexWrap: "wrap", gap: 10 }}>
            <div style={{ fontSize: portrait ? 24 : 21, letterSpacing: ".14em",
              textTransform: "uppercase", color: theme.colors.textDim, fontWeight: 600 }}>
              The whole career
            </div>
            <div style={{ fontSize: portrait ? 20 : 18, color: theme.colors.textDim }}>
              Europe's major competitions · 2000/01 onward
            </div>
          </div>
        </Entrance>

        {/* the reference, so every row below has something to be measured against */}
        <Entrance delay={t.kdb} y={16}>
          <div style={{ display: "flex", alignItems: "center", gap: portrait ? 18 : 28,
            flexWrap: "wrap", background: theme.colors.bgAlt,
            border: `1px solid ${theme.colors.line}`, borderRadius: 6,
            padding: portrait ? "22px 24px" : "20px 28px" }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 800,
              fontSize: portrait ? 34 : 36, color: theme.colors.primary,
              letterSpacing: "-.02em" }}>Kevin De Bruyne</div>
            <div style={{ display: "flex", gap: portrait ? 18 : 30, flexWrap: "wrap" }}>
              <Cell v={14} k="SEASONS" hero/><Cell v={458} k="APPS" hero/>
              <Cell v={96} k="GOALS" hero/><Cell v={164} k="ASSISTS" hero/>
            </div>
          </div>
        </Entrance>

        {CAREERS.map((c, i) => {
          const p = spring({ frame: frame - t.rows - i * 22, fps, config: theme.spring.smooth });
          return (
            <div key={i} style={{ opacity: p,
              transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
              display: "flex", alignItems: "center", gap: portrait ? 14 : 24,
              borderBottom: `1px solid ${theme.colors.line}`, paddingBottom: portrait ? 14 : 12 }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 800,
                fontSize: portrait ? 34 : 38, width: portrait ? 42 : 52,
                color: c.hero ? theme.colors.accent : theme.colors.textDim }}>{c.rank}</div>
              <div style={{ flex: 1, fontFamily: theme.fonts.display, fontWeight: 700,
                fontSize: portrait ? 32 : 34, letterSpacing: "-.02em", minWidth: 0 }}>{c.name}</div>
              <div style={{ display: "flex", gap: portrait ? 16 : 30 }}>
                <Cell v={c.seasons} k="S"/><Cell v={c.apps} k="APPS"/>
                <Cell v={c.g} k="G"/><Cell v={c.a} k="A"/>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};
