import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Counter, Entrance, SceneExit, WordReveal } from "../components/Motion";

const C = theme.colors;
const DISPLAY: React.CSSProperties = { fontFamily: theme.fonts.display, fontWeight: 700 };

/** Small-caps metric label. */
const Label: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 19 }) => (
  <div style={{ fontSize: size, letterSpacing: ".13em", textTransform: "uppercase",
    color: C.textDim, fontWeight: 600 }}>{children}</div>
);

/** A metric's standing in the group, as a bar either side of the group average.
 *  The zero line is drawn because the number is a distance from it: without the
 *  line a viewer reads bar length as quantity, which it is not. */
const ZBar: React.FC<{ z: number; delay: number; hero?: boolean }> = ({ z, delay, hero }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const MAX = 2.2;   // most role z-scores live in ±2; 3.2 made every bar a stub
  const w = (Math.min(Math.abs(z), MAX) / MAX) * 50 * p;
  const pos = z >= 0;
  return (
    <div style={{ position: "relative", height: 26, background: C.bgAlt,
      border: `1px solid ${C.line}`, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: `${pos ? 50 : 50 - w}%`, width: `${w}%`,
        top: 0, bottom: 0, background: hero ? C.primary : pos ? C.accent : C.textDim,
        opacity: hero ? 1 : 0.8 }} />
      <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1.5,
        background: C.text, opacity: 0.35 }} />
    </div>
  );
};

/** A full-frame written statement: a distilled headline, never the sentence
 *  being spoken. The voice carries the argument; the frame carries the claim. */
export const Statement: React.FC<{
  head: string; sub?: string; names?: string[]; portrait?: boolean;
}> = ({ head, sub, names, portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ justifyContent: "center", padding: portrait ? "0 84px" : "0 150px" }}>
      <WordReveal text={head} per={3}
        style={{ ...DISPLAY, fontSize: portrait ? 78 : head.length > 30 ? 92 : 112,
          lineHeight: 1.08, letterSpacing: "-.03em", maxWidth: portrait ? "100%" : 1480 }} />
      {sub ? (
        <Entrance delay={head.split(" ").length * 3 + 10} y={16} from={1}>
          <div style={{ marginTop: 28, fontSize: portrait ? 32 : 36, color: C.textDim,
            maxWidth: portrait ? "100%" : 1250, lineHeight: 1.35 }}>{sub}</div>
        </Entrance>
      ) : null}
      {names ? (
        <div style={{ marginTop: 46, display: "flex", flexWrap: "wrap", gap: "18px 54px", maxWidth: 1500 }}>
          {names.map((n, i) => (
            <Entrance key={n} delay={34 + i * 9} y={14} from={1}>
              <div style={{ ...DISPLAY, fontSize: portrait ? 36 : 44, color: C.primary,
                letterSpacing: "-.02em" }}>{n}</div>
            </Entrance>
          ))}
        </div>
      ) : null}
    </AbsoluteFill>
  </SceneExit></Frame>
);

/** The role card: what the job is, and the metrics in the order that define it. */
export const RoleIntro: React.FC<{
  role: string; job: string; metrics: string[]; listAt: number; portrait?: boolean;
}> = ({ role, job, metrics, listAt, portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ justifyContent: "center", padding: portrait ? "0 80px" : "0 140px" }}>
      <Entrance y={30}>
        <Label size={portrait ? 22 : 20}>The role</Label>
        <div style={{ ...DISPLAY, fontSize: portrait ? 86 : 112, letterSpacing: "-.03em",
          color: C.primary, lineHeight: 1, marginTop: 10 }}>{role}</div>
        <div style={{ fontSize: portrait ? 34 : 38, color: C.text, marginTop: 14, opacity: .8 }}>{job}</div>
      </Entrance>
      <div style={{ marginTop: portrait ? 52 : 58, display: "flex", flexDirection: "column", gap: 14 }}>
        {metrics.map((m, i) => (
          <Entrance key={m} delay={listAt + i * 11} y={18} from={1}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
              <div style={{ ...DISPLAY, fontSize: portrait ? 30 : 32, color: C.gold, width: 44 }}>{i + 1}</div>
              <div style={{ fontSize: portrait ? 36 : 40, fontWeight: 500 }}>{m}</div>
            </div>
          </Entrance>
        ))}
      </div>
      <Entrance delay={listAt + metrics.length * 11 + 6} y={14} from={1}>
        <div style={{ marginTop: 34, fontSize: portrait ? 24 : 26, color: C.textDim }}>
          Ranked by how much each defines the role — not added up equally.
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/** One ranked entry. The score is the only hero-coloured element on the frame. */
export const Entry: React.FC<{
  role: string; rank: number; player: string; score: string;
  goals: number; assists: number; seasons: string[];
  metrics: { label: string; unit: string; value: string; z: number }[];
  cues: { score: number; metric: number; goals: number };
  portrait?: boolean;
}> = ({ role, rank, player, score, goals, assists, seasons, metrics, cues, portrait }) => {
  const neg = score.startsWith("-");
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ padding: portrait ? "110px 76px 190px" : "84px 110px",
        display: "flex", flexDirection: "column", justifyContent: "center", gap: portrait ? 40 : 46 }}>

        <Entrance y={26}>
          <Label size={portrait ? 20 : 19}>{role}</Label>
          <div style={{ display: "flex", alignItems: "flex-end", gap: portrait ? 24 : 34, marginTop: 8 }}>
            <div style={{ ...DISPLAY, fontSize: portrait ? 104 : 132, lineHeight: .84,
              color: C.gold, letterSpacing: "-.04em" }}>{rank}</div>
            <div style={{ ...DISPLAY, fontSize: portrait ? 60 : 76, lineHeight: 1,
              letterSpacing: "-.025em", paddingBottom: 6 }}>{player}</div>
          </div>
        </Entrance>

        <Entrance delay={cues.score} y={18} from={1}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <div style={{ ...DISPLAY, fontSize: portrait ? 78 : 92, color: neg ? C.accent : C.primary,
              letterSpacing: "-.03em" }}>
              {neg ? "−" : ""}<Counter target={Math.abs(Number(score))} decimals={3} delay={cues.score} />
            </div>
            <Label size={portrait ? 20 : 19}>role score · 0 = group average</Label>
          </div>
        </Entrance>

        <div style={{ display: "flex", flexDirection: "column", gap: portrait ? 20 : 22,
          maxWidth: portrait ? "100%" : 1180 }}>
          {metrics.map((m, i) => (
            <Entrance key={m.label} delay={cues.metric + i * 13} y={14} from={1}>
              <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                <div style={{ flex: "0 0 auto", width: portrait ? 300 : 420 }}>
                  <Label size={portrait ? 19 : 18}>{m.label}</Label>
                </div>
                <div style={{ ...DISPLAY, fontSize: portrait ? 44 : 50, width: portrait ? 150 : 180,
                  textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                  {m.value}<span style={{ fontSize: portrait ? 24 : 26, color: C.textDim }}>{m.unit}</span>
                </div>
                <div style={{ flex: 1 }}><ZBar z={m.z} delay={cues.metric + i * 13 + 4} hero={i === 0} /></div>
              </div>
            </Entrance>
          ))}
        </div>

        <Entrance delay={cues.goals} y={14} from={1}>
          <div style={{ display: "flex", alignItems: "baseline", gap: portrait ? 28 : 44,
            borderTop: `1px solid ${C.line}`, paddingTop: 22, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <div style={{ ...DISPLAY, fontSize: portrait ? 50 : 56 }}>{goals}</div>
              <Label>goals</Label>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <div style={{ ...DISPLAY, fontSize: portrait ? 50 : 56 }}>{assists}</div>
              <Label>assists</Label>
            </div>
            <Label size={portrait ? 18 : 17}>
              three best seasons · {seasons.join("  ·  ")} · league + Champions League
            </Label>
          </div>
        </Entrance>
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};

/** An honourable mention: a large scorer whose best placing is nowhere near. */
export const Mention: React.FC<{
  player: string; goals: number; assists: number; best: number; bestRole: string;
  seasons: string[]; portrait?: boolean;
}> = ({ player, goals, assists, best, bestRole, seasons, portrait }) => (
  <Frame portrait={portrait}><SceneExit>
    <AbsoluteFill style={{ justifyContent: "center", padding: portrait ? "0 80px" : "0 140px" }}>
      <Entrance y={26}>
        <Label size={portrait ? 21 : 20}>Honourable mention</Label>
        <div style={{ ...DISPLAY, fontSize: portrait ? 72 : 96, letterSpacing: "-.03em",
          lineHeight: 1.02, marginTop: 10 }}>{player}</div>
      </Entrance>
      <Entrance delay={26} y={18} from={1}>
        <div style={{ display: "flex", gap: portrait ? 48 : 78, marginTop: 44, alignItems: "baseline" }}>
          <div>
            <div style={{ ...DISPLAY, fontSize: portrait ? 92 : 112, color: C.primary, lineHeight: 1 }}>
              <Counter target={goals} delay={30} />
            </div>
            <Label>goals</Label>
          </div>
          <div>
            <div style={{ ...DISPLAY, fontSize: portrait ? 92 : 112, lineHeight: 1 }}>
              <Counter target={assists} delay={38} />
            </div>
            <Label>assists</Label>
          </div>
        </div>
      </Entrance>
      <Entrance delay={62} y={14} from={1}>
        <div style={{ marginTop: 46, borderTop: `1px solid ${C.line}`, paddingTop: 24 }}>
          <div style={{ fontSize: portrait ? 36 : 42, fontWeight: 500 }}>
            Best finish anywhere: <span style={{ ...DISPLAY, color: C.accent }}>#{best}</span>
            <span style={{ color: C.textDim }}> · {bestRole}</span>
          </div>
          <Label size={portrait ? 18 : 17}>
            three best seasons · {seasons.join("  ·  ")} · league + Champions League
          </Label>
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/** The overall table. Every role column is shown beside the overall score,
 *  because a mean hides its own shape: one of these five is second on a single
 *  column and the frame has to let that be seen. */
export const Overall: React.FC<{
  rows: { player: string; score: string; scores: Record<string, number>; goals: number; assists: number }[];
  reveal: number; portrait?: boolean;
}> = ({ rows, reveal, portrait }) => {
  const roles = ["target man", "poacher", "false nine", "pressing forward"];
  const short = ["Target", "Poacher", "False 9", "Press"];
  const cell = portrait ? 118 : 168;
  return (
    <Frame portrait={portrait}><SceneExit>
      <AbsoluteFill style={{ justifyContent: "center", padding: portrait ? "0 56px" : "0 110px" }}>
        <Entrance y={22}>
          <Label size={portrait ? 21 : 20}>Overall</Label>
          <div style={{ ...DISPLAY, fontSize: portrait ? 52 : 68, letterSpacing: "-.03em",
            lineHeight: 1.04, marginTop: 6 }}>Closest to doing all four jobs</div>
        </Entrance>

        <div style={{ marginTop: portrait ? 38 : 44 }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 0, paddingBottom: 10,
            borderBottom: `1px solid ${C.line}` }}>
            <div style={{ flex: 1 }} />
            <div style={{ width: cell, textAlign: "right" }}><Label size={portrait ? 16 : 16}>Overall</Label></div>
            {short.map((s) => (
              <div key={s} style={{ width: cell, textAlign: "right" }}><Label size={portrait ? 15 : 15}>{s}</Label></div>
            ))}
          </div>
          {rows.map((r, i) => {
            const on = i < reveal;
            const rank = i + 1;
            return (
              <div key={r.player} style={{
                display: "flex", alignItems: "center", padding: portrait ? "14px 0" : "17px 0",
                borderBottom: `1px solid ${C.line}`,
                opacity: on ? 1 : 0.12,
                background: on && rank === 1 ? "rgba(47,111,94,.07)" : "transparent",
              }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 18, flex: 1 }}>
                  <div style={{ ...DISPLAY, fontSize: portrait ? 34 : 38, color: C.gold, width: 44 }}>{rank}</div>
                  <div style={{ ...DISPLAY, fontSize: portrait ? 38 : 44, letterSpacing: "-.02em" }}>{r.player}</div>
                  <div style={{ fontSize: portrait ? 20 : 21, color: C.textDim }}>
                    {r.goals}G · {r.assists}A
                  </div>
                </div>
                <div style={{ width: cell, textAlign: "right", ...DISPLAY,
                  fontSize: portrait ? 38 : 44, color: rank === 1 ? C.primary : C.text,
                  fontVariantNumeric: "tabular-nums" }}>{r.score}</div>
                {roles.map((role) => {
                  const v = r.scores[role];
                  const pos = v >= 0;
                  return (
                    <div key={role} style={{ width: cell, textAlign: "right",
                      fontSize: portrait ? 26 : 30, fontWeight: 600,
                      fontVariantNumeric: "tabular-nums",
                      color: pos ? C.text : C.accent, opacity: pos ? 1 : .95 }}>
                      {pos ? "" : "−"}{Math.abs(v).toFixed(2)}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
        <Entrance delay={10} y={10} from={1}>
          <Label size={portrait ? 17 : 16}>
            mean of the four role scores · 0 = average of this group · not a ranking of who is best
          </Label>
        </Entrance>
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};
