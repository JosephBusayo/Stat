import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { Frame } from "../components/Layers";
import { Entrance, SceneExit, WordReveal, Counter } from "../components/Motion";
import { YEARS } from "./entries";
import { Ball, PassArc, Trophy, Shirt } from "../components/Glyphs";

const C = theme.colors, F = theme.fonts;

/* ------------------------------------------------------------------ atoms */

/** Portrait tile. Deliberately card-sized, never full-bleed: several of the
 *  supplied photographs are around 480px wide and would visibly soften if a
 *  face filled the frame. */
const Portrait: React.FC<{ src: string; delay?: number; w?: number; h?: number; focus?: string; lift?: number }> =
({ src, delay = 0, w = 560, h = 700, focus = "50% 22%", lift = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });
  const breathe = 1 + Math.sin(frame / 26) * 0.006;
  const float = Math.sin(frame / 34) * 3;
  const zoom = interpolate(frame, [0, 300], [1.02, 1.08], { extrapolateRight: "clamp" });
  return (
    <div style={{
      width: w, height: h, flex: "none", position: "relative", borderRadius: 6, overflow: "hidden",
      clipPath: `inset(${interpolate(p, [0, 1], [100, 0])}% 0 0 0)`,
      transform: `scale(${breathe}) translateY(${float}px)`,
      boxShadow: "0 34px 80px -22px rgba(21,32,29,.34)", background: C.line,
    }}>
      <Img src={staticFile(src)} style={{
        width: "100%", height: "100%", objectFit: "cover", objectPosition: focus,
        transform: `scale(${zoom})`,
        // `lift` brightens a frame that was shot dark; the Messi photograph on the
        // closing screen sits beside a bright Ronaldo one and reads as murky at 1.
        filter: `grayscale(.18) contrast(1.06) saturate(.95) brightness(${lift})`,
      }}/>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, transparent 52%, rgba(21,32,29,.5))` }}/>
      <AbsoluteFill style={{ background: C.primary, mixBlendMode: "soft-light", opacity: 0.14 }}/>
    </div>
  );
};

const Eyebrow: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color }) => (
  <div style={{ fontSize: 23, letterSpacing: ".2em", textTransform: "uppercase",
    fontWeight: 700, color: color ?? C.textDim }}>{children}</div>
);

/** A trophy the player actually won that year. Gold, and never more than the
 *  page holds — the list comes straight from the honours data. */
/** One figure on a year card: an icon, the number, its label, and optionally
 *  the rank that makes the number mean something. `big` is the hero figure.
 *  A `count` animates up; a `value` is a string that cannot be counted to
 *  ("90%", "25/25", "Best rated"). */
const ICONS = { ball: Ball, pass: PassArc, shirt: Shirt, trophy: Trophy } as const;
const Stat: React.FC<{
  count?: number; value?: string; label: string; note?: string | null;
  icon?: keyof typeof ICONS | string; big?: boolean; delay: number;
}> = ({ count, value, label, note, icon = "ball", big = false, delay }) => {
  const Icon = ICONS[(icon as keyof typeof ICONS)] ?? Ball;
  const size = big ? (value && value.length > 6 ? 72 : 104) : 70;
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Icon size={big ? 42 : 32} color={big ? C.primary : C.textDim} delay={delay} />
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: size, lineHeight: .9,
          letterSpacing: "-.04em", color: big ? C.primary : C.text }}>
          {count != null ? <Counter target={count} delay={delay + 4} /> : value}
        </div>
      </div>
      <div style={{ fontSize: 21, letterSpacing: ".1em", textTransform: "uppercase",
        color: C.textDim, fontWeight: 600, marginTop: 12 }}>{label}</div>
      {note && (
        <div style={{ fontSize: 22, color: C.accent, fontWeight: 600, marginTop: 8 }}>{note}</div>
      )}
    </div>
  );
};

const Chip: React.FC<{ label: string; delay: number; i: number }> = ({ label, delay, i }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay - i * 6, fps, config: theme.spring.snappy });
  return (
    <div style={{
      opacity: p, transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
      border: `1.5px solid ${C.gold}66`, background: `${C.gold}14`,
      borderRadius: 999, padding: "10px 20px", fontSize: 24, fontWeight: 600, color: C.text,
      display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap",
    }}>
      <Trophy size={26} color={C.gold} delay={delay + i * 6} />
      {label}
    </div>
  );
};

/* ------------------------------------------------------------- the opening */

export const S01Open: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 54 }}>
      <div style={{ display: "flex", gap: 40 }}>
        <Portrait src="players/ep003/messi.jpg" delay={2} w={420} h={520} />
        <Portrait src="players/ep003/ronaldo.jpg" delay={10} w={420} h={520} />
      </div>
      <Entrance delay={22}>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 62,
          letterSpacing: "-.025em", textAlign: "center", maxWidth: 1300, lineHeight: 1.12 }}>
          Two of the greatest players <span style={{ color: C.primary }}>ever</span> to touch a football
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

const HONOURS: [string, number, string][] = [
  ["Ballon d'Ors", 13, ""], ["Champions Leagues", 9, ""], ["League titles", 20, ""],
  ["Champions League goals", 269, ""], ["International goals", 272, ""],
];

export const S02Honours: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ padding: "150px 130px 110px", justifyContent: "center", gap: 46 }}>
      <Entrance><Eyebrow>Between them</Eyebrow></Entrance>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "52px 40px" }}>
        {HONOURS.map(([label, v], i) => (
          <div key={label}>
            <Entrance delay={10 + i * 9}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 118, lineHeight: .9,
                letterSpacing: "-.04em", color: i === 0 ? C.primary : C.text }}>
                <Counter target={v} delay={14 + i * 9} />
              </div>
              <div style={{ fontSize: 24, letterSpacing: ".1em", textTransform: "uppercase",
                color: C.textDim, fontWeight: 600, marginTop: 12 }}>{label}</div>
            </Entrance>
          </div>
        ))}
        <Entrance delay={55}>
          {/* Same 118px as every other figure in this grid. It read as a
              different class of number at 84 and the owner spotted it. */}
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 118, lineHeight: .9,
            letterSpacing: "-.04em", color: C.text }}>1,900<span style={{ fontSize: 67 }}>+</span></div>
          <div style={{ fontSize: 24, letterSpacing: ".1em", textTransform: "uppercase",
            color: C.textDim, fontWeight: 600, marginTop: 12 }}>Career goals</div>
        </Entrance>
      </div>
      <Entrance delay={72}>
        <div style={{ fontSize: 34, color: C.textDim, borderTop: `1px solid ${C.line}`, paddingTop: 28 }}>
          And one World Cup — <span style={{ color: C.text, fontWeight: 600 }}>Messi's, in 2022</span>
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

export const S03Question: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 180px" }}>
      <WordReveal text="For fifteen years they did not just win the Ballon d'Or. They occupied it."
        delay={2} per={2} style={{ fontFamily: F.display, fontWeight: 700, fontSize: 68,
          letterSpacing: "-.025em", justifyContent: "center", textAlign: "center", lineHeight: 1.1 }}/>
      <Entrance delay={60} style={{ marginTop: 58 }}>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 92, color: C.primary,
          letterSpacing: "-.03em", textAlign: "center" }}>Who was standing behind them?</div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

export const S04Method: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 150px", gap: 44 }}>
      <Entrance><Eyebrow>2008 — 2026</Eyebrow></Entrance>
      <Entrance delay={10}>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 60, letterSpacing: "-.025em",
          lineHeight: 1.16, maxWidth: 1500 }}>
          Every year since, we picked the player who would have won it{" "}
          <span style={{ color: C.primary }}>if Messi and Ronaldo never played the game.</span>
        </div>
      </Entrance>
      <Entrance delay={40}>
        <div style={{ fontSize: 32, color: C.textDim, maxWidth: 1200, lineHeight: 1.5 }}>
          Taken from the published voting results — the highest-placed player who is neither of them.
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/** The 2019 margin, drawn rather than stated. Both bars are scaled from zero,
 *  not from a trimmed baseline: a truncated axis would exaggerate a gap the
 *  whole point of which is how small it is. */
const Margin: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows: [string, number, boolean][] = [["Messi", 686, false], ["van Dijk", 679, true]];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 940, marginTop: 8 }}>
      {rows.map(([label, v, hero], i) => {
        const p = spring({ frame: frame - delay - i * 8, fps, config: theme.spring.smooth });
        return (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 18, opacity: p }}>
            <div style={{ width: 150, textAlign: "right", fontSize: 26, fontWeight: 600,
              color: hero ? C.text : C.textDim }}>{label}</div>
            <div style={{ flex: 1, height: 34, position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 3, background: `${C.line}` }}/>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, borderRadius: 3,
                width: `${(v / 686) * 100 * p}%`, background: hero ? C.primary : C.textDim }}/>
            </div>
            <div style={{ width: 92, fontSize: 28, fontWeight: 700, fontFamily: F.display }}>{v}</div>
          </div>
        );
      })}
      <div style={{ opacity: spring({ frame: frame - delay - 24, fps, config: theme.spring.snappy }),
        fontSize: 30, color: C.accent, fontWeight: 700, marginLeft: 168, marginTop: 4 }}>
        Seven points.
      </div>
    </div>
  );
};

/* ------------------------------------------------------------- a year card */

export const YearCard: React.FC<{ y: typeof YEARS[number] }> = ({ y }) => {
  const trophies = y.trophies as readonly string[];
  return (
    <Frame><SceneExit>
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center",
        padding: "0 120px", gap: 74 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
          <Entrance delay={0} y={24}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 112, lineHeight: .9,
                letterSpacing: "-.045em", color: C.accent }}>{y.year}</div>
              {y.wonIt && (
                <div style={{ fontSize: 22, letterSpacing: ".16em", textTransform: "uppercase",
                  fontWeight: 700, color: C.primary, border: `1.5px solid ${C.primary}55`,
                  borderRadius: 999, padding: "8px 18px" }}>He actually won it</div>
              )}
            </div>
          </Entrance>

          <Entrance delay={12} y={28}>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 86, lineHeight: 1,
              letterSpacing: "-.035em" }}>{y.name}</div>
            {/* The position sits beside the club on every card. Nine goals from
                a defensive midfielder is a different statement from nine goals,
                and the episode's whole finding is that eight of these nineteen
                are not forwards — so the card should say which. */}
            <div style={{ fontSize: 27, letterSpacing: ".12em", textTransform: "uppercase",
              color: C.textDim, fontWeight: 600, marginTop: 14 }}>
              {y.club}<span style={{ color: C.primary }}> · {y.position}</span>
            </div>
          </Entrance>

          <Entrance delay={26} y={24} style={{ marginTop: 10 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 44, flexWrap: "wrap" }}>
              {y.hero === "metric" && y.metric ? (
                <>
                  <Stat big value={y.metric.value} label={y.metric.label}
                    note={y.metric.rank} icon={y.metric.icon} delay={30} />
                  {y.goals === 0 ? (
                    <Stat value="GK" label="The only goalkeeper on this list" icon="shirt" delay={38} />
                  ) : (
                    <Stat count={y.goals} label={`Goals${y.leagueGoals != null ? ` · ${y.leagueGoals} in the league` : ""}`}
                      icon="ball" delay={38} />
                  )}
                  {y.assists != null && (
                    <Stat count={y.assists} label="Assists" icon="pass" delay={44} />
                  )}
                </>
              ) : (
                <>
                  {Number(y.goals) === 0 ? (
                    <Stat big value="Goalkeeper" label="The only one on this list" icon="shirt" delay={30} />
                  ) : (
                    <Stat big count={y.goals}
                      label={`Goals${y.leagueGoals != null ? ` · ${y.leagueGoals} in the league` : ""}`}
                      icon="ball" delay={30} />
                  )}
                  {y.assists != null && (
                    <Stat count={y.assists} label="Assists" icon="pass" delay={38} />
                  )}
                  {y.metric && (
                    <Stat value={y.metric.value} label={y.metric.label} note={y.metric.rank}
                      icon={y.metric.icon} delay={44} />
                  )}
                </>
              )}
            </div>
          </Entrance>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 14, maxWidth: 980 }}>
            {trophies.length === 0
              ? <Chip label="Won nothing" delay={44} i={0} />
              : trophies.map((t, i) => <Chip key={t} label={t} delay={44} i={i} />)}
          </div>

          {y.year === "2019" && <Margin delay={56} />}

          {y.beat && y.year !== "2019" && (
            <Entrance delay={58} y={16} style={{ marginTop: 16 }}>
              <div style={{ fontSize: 29, color: C.textDim, lineHeight: 1.45, maxWidth: 940 }}>
                {y.beat}
              </div>
            </Entrance>
          )}

          {y.two && (
            <Entrance delay={62} y={18} style={{ marginTop: 18 }}>
              <div style={{ display: "flex", gap: 34, alignItems: "center",
                borderTop: `1px solid ${C.line}`, paddingTop: 22, maxWidth: 980 }}>
                <span style={{ fontSize: 19, letterSpacing: ".16em", textTransform: "uppercase",
                  color: C.textDim, fontWeight: 700 }}>That year</span>
                <span style={{ fontSize: 28, color: C.text }}>
                  Messi <b style={{ color: C.accent }}>{y.two.messi}</b>
                </span>
                <span style={{ fontSize: 28, color: C.text }}>
                  Ronaldo <b style={{ color: C.accent }}>{y.two.ronaldo}</b>
                </span>
              </div>
            </Entrance>
          )}
        </div>

        <Portrait src={`players/ep003/${y.key}.jpg`} delay={6} />
      </AbsoluteFill>
    </SceneExit></Frame>
  );
};

/* ------------------------------------------------------------- the payoff */

export const S30Count: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 120 }}>
      {[["19", "years"], ["15", "different players"]].map(([n, l], i) => (
        <Entrance key={l} delay={i * 12}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 230, lineHeight: .88,
              letterSpacing: "-.05em", color: i === 1 ? C.primary : C.text }}>
              <Counter target={Number(n)} delay={6 + i * 12} />
            </div>
            <div style={{ fontSize: 30, letterSpacing: ".14em", textTransform: "uppercase",
              color: C.textDim, fontWeight: 600, marginTop: 20 }}>{l}</div>
          </div>
        </Entrance>
      ))}
    </AbsoluteFill>
  </SceneExit></Frame>
);

const NOT_FORWARDS = [
  ["Manuel Neuer", "Goalkeeper"], ["Virgil van Dijk", "Centre-back"],
  ["Rodri", "Holding midfielder"], ["Luka Modrić", "Midfielder"],
  ["Xavi", "Midfielder"], ["Andrés Iniesta", "Midfielder"],
];

export const S31Finding: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ padding: "150px 130px 100px", justifyContent: "center", gap: 40 }}>
      <Entrance>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 150, lineHeight: .9,
            letterSpacing: "-.045em", color: C.primary }}><Counter target={8} delay={6} /></span>
          <span style={{ fontSize: 44, color: C.textDim }}>of the 19 are not forwards</span>
        </div>
      </Entrance>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "26px 34px", marginTop: 16 }}>
        {NOT_FORWARDS.map(([n, role], i) => (
          <Entrance key={n} delay={22 + i * 7}>
            <div style={{ borderLeft: `3px solid ${C.primary}`, paddingLeft: 20 }}>
              <div style={{ fontSize: 36, fontWeight: 700, fontFamily: F.display,
                letterSpacing: "-.02em" }}>{n}</div>
              <div style={{ fontSize: 22, letterSpacing: ".1em", textTransform: "uppercase",
                color: C.textDim, fontWeight: 600, marginTop: 8 }}>{role}</div>
            </div>
          </Entrance>
        ))}
      </div>
      <Entrance delay={72}>
        <div style={{ fontSize: 34, color: C.textDim, lineHeight: 1.45, maxWidth: 1400,
          borderTop: `1px solid ${C.line}`, paddingTop: 28, marginTop: 10 }}>
          Take the two greatest goalscorers out of football, and the award does not move to the next
          goalscorer. <span style={{ color: C.text, fontWeight: 600 }}>It moves to the people who were
          quietly winning everything anyway.</span>
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

export const S32Barca: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 44, padding: "0 160px" }}>
      <Entrance>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26, justifyContent: "center" }}>
          <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 170, lineHeight: .9,
            letterSpacing: "-.045em", color: C.primary }}><Counter target={6} delay={6} /></span>
          <span style={{ fontSize: 46, color: C.textDim }}>of the 19 are Barcelona players</span>
        </div>
      </Entrance>
      <Entrance delay={24}>
        <div style={{ display: "flex", gap: 46, justifyContent: "center" }}>
          {["Xavi", "Andrés Iniesta", "Neymar"].map((n) => (
            <div key={n} style={{ fontFamily: F.display, fontWeight: 700, fontSize: 48,
              letterSpacing: "-.02em" }}>{n}</div>
          ))}
        </div>
      </Entrance>
      <Entrance delay={48}>
        <div style={{ fontSize: 40, textAlign: "center", maxWidth: 1250, lineHeight: 1.35, marginTop: 14 }}>
          Remove Messi from football, and the Ballon d'Or mostly just goes to{" "}
          <span style={{ color: C.accent, fontWeight: 600 }}>the man standing next to him.</span>
        </div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/** The two of them flank this one — Messi left, Ronaldo right, at the owner's
 *  request. The text column sits between them, so the closing line is read
 *  with both faces in frame. */
export const S33Close: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "center",
      padding: "0 70px", gap: 54 }}>
      <Portrait src="players/ep003/messi.jpg" delay={4} w={300} h={420} focus="50% 20%" lift={1.45} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 42 }}>
        <Entrance>
          <div style={{ fontSize: 36, color: C.textDim, textAlign: "center", lineHeight: 1.35 }}>
            Thirteen Ballon d'Ors, between two men, in a single generation.<br/>
            We tend to say that means they were the best.
          </div>
        </Entrance>
        <Entrance delay={34}>
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 56, letterSpacing: "-.03em",
            textAlign: "center", lineHeight: 1.16 }}>
            What the voting actually shows is{" "}
            <span style={{ color: C.primary }}>how many careers were spent finishing second.</span>
          </div>
        </Entrance>
      </div>
      <Portrait src="players/ep003/ronaldo.jpg" delay={10} w={300} h={420} focus="50% 20%" />
    </AbsoluteFill>
  </SceneExit></Frame>
);

export const S34Next: React.FC = () => (
  <Frame><SceneExit>
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 34 }}>
      <Entrance><Eyebrow color={C.accent}>Your turn</Eyebrow></Entrance>
      <Entrance delay={10}>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 70, letterSpacing: "-.03em",
          textAlign: "center", lineHeight: 1.15, maxWidth: 1400 }}>
          Which video do you want me to make next?
        </div>
      </Entrance>
      <Entrance delay={30}>
        <div style={{ fontSize: 36, color: C.textDim }}>Tell me in the comments — I'll make it.</div>
      </Entrance>
    </AbsoluteFill>
  </SceneExit></Frame>
);

/** Silent end card. "Thanks for watching" is deliberately not spoken: saying it
 *  straight after the closing line would undercut it. */
export const SEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: theme.spring.smooth });
  return (
    <Frame>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
        <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)`,
          fontFamily: F.display, fontWeight: 700, fontSize: 88, letterSpacing: "-.03em" }}>
          Thanks for watching
        </div>
        <div style={{ opacity: interpolate(frame, [14, 34], [0, 1], { extrapolateRight: "clamp" }),
          display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 5, height: 30, background: C.primary, borderRadius: 2 }}/>
          <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 34,
            letterSpacing: ".22em", textTransform: "uppercase" }}>Stat for Stat</div>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
