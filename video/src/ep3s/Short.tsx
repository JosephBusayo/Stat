// Episode 003, vertical cut for YouTube Shorts.
//
// The episode is a list of nineteen years, and in a feed that list IS the
// video: nineteen cards, about five seconds each, same shape every time so the
// rhythm carries. Everything else is three lines in and four lines out.
//
// Photographs are shown in a bounded panel, not full bleed. Most of this set is
// between 479 and 682 pixels wide; stretched to 1080x1920 they fall apart.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, interpolate, spring,
  useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { AT, LEN, TOTAL, SPOKEN_FRAMES } from "./short-cues";
import { CARDS, N_YEARS, N_PLAYERS, N_BARCA, type Card } from "./data";

const INK = "#0B100E";
const CHALK = "#EDF1EC";
const DIM = "rgba(237,241,236,.62)";
const SAFE_TOP = 300;
const SAFE_BOTTOM = 430;

const F = (id: string) => ({ from: AT[id], durationInFrames: LEN[id] });
const Scene: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <Sequence {...F(id)} name={id}>{children}</Sequence>
);

const Voice: React.FC = () => (
  <>{Object.keys(LEN).map((id) => (
    <Sequence key={id} {...F(id)}><Audio src={staticFile(`audio-ep3s/${id}.wav`)} /></Sequence>
  ))}</>
);

const Band: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", top: SAFE_TOP, bottom: SAFE_BOTTOM, left: 64, right: 64,
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", textAlign: "center" }}>{children}</div>
);

const Fade: React.FC<{ delay?: number; children: React.ReactNode;
  style?: React.CSSProperties }> = ({ delay = 0, children, style }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.smooth });
  return <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
    ...style }}>{children}</div>;
};

const Head: React.FC<{ lines: string[]; size?: number; hero?: number; delay?: number }> =
({ lines, size = 96, hero = -1, delay = 0 }) => {
  const longest = Math.max(...lines.map((l) => l.length), 1);
  const fit = Math.min(size, 952 / (longest * 0.52));
  return (
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: fit,
      lineHeight: 1.04, letterSpacing: "-.035em", color: CHALK }}>
      {lines.map((l, i) => (
        <Fade key={l + i} delay={delay + i * 12}>
          <div style={{ color: i === hero ? theme.colors.gold : CHALK }}>{l}</div>
        </Fade>
      ))}
    </div>
  );
};

const Say: React.FC<{ children: React.ReactNode; delay?: number; colour?: string }> =
({ children, delay = 60, colour = CHALK }) => (
  <Fade delay={delay}>
    <div style={{ fontSize: 44, lineHeight: 1.36, color: colour, marginTop: 34 }}>{children}</div>
  </Fade>
);

const Mark: React.FC = () => (
  <div style={{ position: "absolute", top: 118, left: 0, right: 0, display: "flex",
    justifyContent: "center", alignItems: "center", gap: 12, opacity: .5 }}>
    <div style={{ width: 4, height: 26, background: theme.colors.primary, borderRadius: 2 }} />
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 26,
      letterSpacing: ".24em", textTransform: "uppercase", color: CHALK }}>Stat for Stat</div>
  </div>
);

/** One year. Nineteen of these, identically built, so the sequence reads as a
 *  drumbeat rather than nineteen separate designs.
 *
 *  The year is gold where the player actually won the award, which is the one
 *  distinction the episode turns on: five of the nineteen need nobody removed. */
const Year: React.FC<{ c: Card }> = ({ c }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 336, left: 0, right: 0, textAlign: "center" }}>
        <Fade delay={0}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 132,
            lineHeight: .9, letterSpacing: "-.05em",
            color: c.wonIt ? theme.colors.gold : CHALK }}>{c.year}</div>
        </Fade>
      </div>

      <div style={{ position: "absolute", top: 514, left: 64, right: 64, height: 560,
        borderRadius: 10, overflow: "hidden", background: "#121A17" }}>
        <Img src={staticFile(`players/ep003/${c.slug}.jpg`)}
          style={{ width: "100%", height: "100%", objectFit: "cover",
            objectPosition: "50% 22%",
            transform: `scale(${1.02 + f * 0.00016})` }} />
        <div style={{ position: "absolute", inset: 0, background:
          "linear-gradient(180deg,rgba(11,16,14,.06) 46%,rgba(11,16,14,.9) 100%)" }} />
        <Fade delay={8}>
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 22, textAlign: "left" }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 56,
              letterSpacing: "-.03em", color: CHALK, lineHeight: 1 }}>{c.name}</div>
            <div style={{ fontSize: 28, color: DIM, marginTop: 8 }}>{c.club}</div>
          </div>
        </Fade>
      </div>

      <Fade delay={22}>
        <div style={{ position: "absolute", top: 1120, left: 64, right: 64, textAlign: "center",
          fontSize: 42, lineHeight: 1.32, color: CHALK }}>{c.stat}</div>
      </Fade>
    </AbsoluteFill>
  );
};

const byYear = Object.fromEntries(CARDS.map((c) => [c.year, c]));

export const Ep3Short: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Voice />

    <Scene id="s01-open">
      <Band>
        <Head lines={["MESSI AND", "RONALDO TOOK"]} size={96} />
        <Fade delay={34}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 300,
            lineHeight: 1, color: theme.colors.gold, letterSpacing: "-.06em",
            marginTop: 20 }}>13</div>
          <div style={{ fontSize: 40, letterSpacing: ".15em", textTransform: "uppercase",
            color: DIM, marginTop: 10 }}>Ballon d'Ors</div>
        </Fade>
      </Band>
    </Scene>

    <Scene id="s03-question">
      <Band><Head lines={["SO WHO", "WOULD HAVE", "WON INSTEAD?"]} size={126} hero={2} /></Band>
    </Scene>

    <Scene id="s04-method">
      <Band>
        <Head lines={["NOTHING", "PROJECTED."]} size={126} />
        <Say delay={66} colour={DIM}>
          Every season on this list actually happened.
        </Say>
      </Band>
    </Scene>

    {CARDS.map((c) => (
      <Scene key={c.year} id={`y${c.year}`}><Year c={byYear[c.year]} /></Scene>
    ))}

    <Scene id="s30-count">
      <Band>
        <Fade delay={2}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 230,
            lineHeight: 1, color: CHALK, letterSpacing: "-.05em" }}>{N_YEARS}</div>
          <div style={{ fontSize: 36, letterSpacing: ".15em", textTransform: "uppercase",
            color: DIM }}>years</div>
        </Fade>
        <Fade delay={44}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 230,
            lineHeight: 1, color: theme.colors.gold, letterSpacing: "-.05em",
            marginTop: 30 }}>{N_PLAYERS}</div>
          <div style={{ fontSize: 36, letterSpacing: ".15em", textTransform: "uppercase",
            color: DIM }}>different players</div>
        </Fade>
      </Band>
    </Scene>

    <Scene id="s31-finding">
      <Band>
        <Head lines={[`${8} OF ${N_YEARS}`, "ARE NOT", "FORWARDS."]} size={126} hero={2} />
        <Say delay={78} colour={DIM}>
          A goalkeeper, a defender, six midfielders.
        </Say>
      </Band>
    </Scene>

    <Scene id="s32-barca">
      <Band>
        <Head lines={[`${N_BARCA} OF ${N_YEARS}`, "GO TO A", "BARCELONA PLAYER."]} size={112} hero={2} />
      </Band>
    </Scene>

    <Scene id="s33-close">
      <Band>
        <Head lines={["13 AWARDS.", "TWO MEN.", "ONE GENERATION."]} size={108} hero={2} />
        <Say delay={104}>
          It also means {N_PLAYERS} other players never got one.
        </Say>
      </Band>
    </Scene>

    <Scene id="s34-ask">
      <Band>
        <Head lines={["WHICH VIDEO", "SHOULD I", "MAKE NEXT?"]} size={116} hero={2} />
        <Say delay={86}>Drop it in the comments.</Say>
      </Band>
    </Scene>

    <Mark />

    <Sequence from={SPOKEN_FRAMES} durationInFrames={TOTAL - SPOKEN_FRAMES}>
      <AbsoluteFill style={{ background: INK }} />
    </Sequence>
  </AbsoluteFill>
);
