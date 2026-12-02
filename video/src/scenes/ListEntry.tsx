import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, PlayerCard, SceneExit } from "../components/Motion";
import { Axis, Radar } from "../components/Radar";

export type Metric = { label: string; them: number; kdb: number; at: number; unit?: string };

export type ListEntryData = {
  rank: number;
  name: string; club: string; season: string;
  image?: string; credit: string; focus?: string; monogram?: string; subtitle?: string;
  metrics: Metric[];                 // revealed one at a time, as each is spoken
  axes: Axis[]; axesAt: number;
  verdictAt: number;                 // when the one-line "where it breaks" lands
  verdict: string;
  placeholder?: boolean;
};

/** One entry in a top-five. Only the metric being spoken is on screen as a pair
 *  of bars; the rest of the profile stays in the radar, which fills one axis at
 *  a time. Nothing is shown complete before the narration gets to it. */
export const ListEntry: React.FC<{ d: ListEntryData; portrait?: boolean }> =
({ d, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rank = spring({ frame, fps, config: theme.spring.bouncy });

  const Row: React.FC<{ m: Metric; i: number }> = ({ m, i }) => {
    const p = spring({ frame: frame - m.at, fps, config: theme.spring.smooth });
    const top = Math.max(m.them, m.kdb) || 1;
    const bar = (v: number, hero: boolean) => (
      <div style={{ flex: 1, height: portrait ? 44 : 38, position: "relative",
        background: theme.colors.bgAlt,
        border: `1px solid ${theme.colors.line}`, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, width: `${(v / top) * 100 * p}%`,
          background: hero ? theme.colors.primary : theme.colors.accent }}/>
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)",
          fontSize: portrait ? 24 : 21, fontWeight: 700, color: theme.colors.bgAlt,
          fontVariantNumeric: "tabular-nums",
          opacity: interpolate(p, [0.55, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}>{v}{m.unit ?? ""}</div>
      </div>
    );
    return (
      <div style={{ opacity: p, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: portrait ? 21 : 18, letterSpacing: ".1em", textTransform: "uppercase",
          color: theme.colors.textDim, fontWeight: 600 }}>{m.label}</div>
        <div style={{ display: "flex", gap: 12 }}>{bar(m.kdb, true)}{bar(m.them, false)}</div>
      </div>
    );
  };

  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ display: "flex", flexDirection: portrait ? "column" : "row",
        alignItems: "center", gap: portrait ? 38 : 64,
        padding: portrait ? "96px 76px 190px" : "88px 96px" }}>

        <PlayerCard src={d.image} credit={d.credit} focus={d.focus} monogram={d.monogram}
          subtitle={d.subtitle} delay={0} zoomTo={1.07}
          style={{ flex: "none", width: portrait ? "56%" : 400, aspectRatio: "4 / 5" }}/>

        <div style={{ flex: 1, display: "flex", flexDirection: "column",
          gap: portrait ? 26 : 24, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
            <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 96 : 104,
              fontWeight: 800, lineHeight: .85, color: theme.colors.primary,
              transform: `scale(${interpolate(rank, [0, 1], [.7, 1])})`,
              opacity: rank, fontVariantNumeric: "tabular-nums" }}>{d.rank}</div>
            <Entrance delay={8} y={18}>
              <div>
                <div style={{ fontFamily: theme.fonts.display, fontSize: portrait ? 50 : 52,
                  fontWeight: 700, letterSpacing: "-.025em", lineHeight: 1 }}>{d.name}</div>
                <div style={{ fontSize: portrait ? 24 : 22, color: theme.colors.textDim,
                  marginTop: 8 }}>{d.club} · {d.season}</div>
              </div>
            </Entrance>
          </div>

          <div style={{ display: "flex", flexDirection: portrait ? "column" : "row",
            gap: portrait ? 30 : 34, alignItems: portrait ? "stretch" : "flex-start" }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
              {d.metrics.map((m, i) => <Row key={i} m={m} i={i}/>)}
            </div>
            <div style={{ flex: "none", display: "flex", flexDirection: "column",
              alignItems: "center", gap: 4, alignSelf: portrait ? "center" : "auto" }}>
              <Radar axes={d.axes} delay={d.axesAt} size={portrait ? 400 : 420} portrait={portrait}/>
              <Entrance delay={d.axesAt + 30} y={8}>
                <div style={{ display: "flex", gap: 20, fontSize: portrait ? 19 : 17,
                  color: theme.colors.textDim }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 22, height: 3, background: theme.colors.primary }}/>
                    De Bruyne
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 22, height: 0, borderTop: `3px dashed ${theme.colors.accent}` }}/>
                    {d.name}
                  </span>
                </div>
              </Entrance>
            </div>
          </div>

          <Entrance delay={d.verdictAt} y={16}>
            <div style={{ borderLeft: `3px solid ${theme.colors.accent}`, paddingLeft: 18,
              fontSize: portrait ? 26 : 25, color: theme.colors.text, lineHeight: 1.35 }}>
              {d.verdict}
            </div>
          </Entrance>
        </div>
      </AbsoluteFill>

      {d.placeholder && (
        <div style={{ position: "absolute", left: portrait ? 76 : 96, bottom: portrait ? 150 : 48,
          fontSize: portrait ? 19 : 17, color: theme.colors.accent, fontWeight: 600 }}>
          LAYOUT PROOF — player and figures are placeholders, not verified data
        </div>
      )}
    </SceneExit></Frame>
  );
};
