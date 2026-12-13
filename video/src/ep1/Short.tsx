// Episode 001, vertical cut for YouTube Shorts.
//
// Not a crop. A 16:9 frame cropped to 9:16 loses two thirds of its width, which
// is where the landscape episode's side-by-side bars live, so this is laid out
// portrait-native: one idea per frame, stacked, big.
//
// YouTube's own interface sits over the bottom of a Short and down its right
// edge. Everything that has to be read lives between SAFE_TOP and SAFE_BOTTOM.
import React from "react";
import { FontFaces } from "../components/Fonts";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, interpolate, spring,
  useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { AT, LEN, TOTAL, SPOKEN_FRAMES } from "./short-cues";
import { CITY, PL, PEAK, REC, REF, CAREER, row, SHOT, OZIL_EXTRA,
  CAREER_GAP, CAREER_EXTRA_SEASONS } from "./data";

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
    <Sequence key={id} {...F(id)}><Audio src={staticFile(`audio-ep1s/${id}.wav`)} /></Sequence>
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
  return <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)`,
    ...style }}>{children}</div>;
};

/** A photograph always names its subject, and always carries its credit.
 *  The credit is burned in because it also has to survive a re-upload. */
const Shot: React.FC<{ src: string; name: string; credit?: string; focus?: string;
  dim?: number }> = ({ src, name, credit, focus = "50% 20%", dim = 0.52 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%",
          objectFit: "cover", objectPosition: focus,
          transform: `scale(${1.04 + f * 0.00018})` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background:
        `linear-gradient(180deg, rgba(11,16,14,${dim + 0.2}) 0%, rgba(11,16,14,${dim}) 32%, rgba(11,16,14,${dim + 0.36}) 100%)` }} />
      <div style={{ position: "absolute", top: 196, left: 0, right: 0, textAlign: "center",
        fontSize: 30, letterSpacing: ".16em", textTransform: "uppercase",
        color: "rgba(237,241,236,.8)" }}>{name}</div>
      {credit && (
        <div style={{ position: "absolute", bottom: 346, left: 0, right: 0, textAlign: "center",
          fontSize: 19, letterSpacing: ".1em", color: "rgba(237,241,236,.40)" }}>{credit}</div>
      )}
    </AbsoluteFill>
  );
};

/** Display type that shrinks rather than running off the frame. An over-long
 *  line comes out smaller, so the fault shows in the design instead of hiding
 *  past the bezel. */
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

const Figure: React.FC<{ n: string; unit?: string; colour?: string; delay?: number;
  size?: number }> = ({ n, unit, colour = CHALK, delay = 0, size = 250 }) => (
  <Fade delay={delay}>
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: size,
      lineHeight: .92, letterSpacing: "-.055em", color: colour }}>{n}</div>
    {unit && <div style={{ fontSize: 40, letterSpacing: ".15em", textTransform: "uppercase",
      color: DIM, marginTop: 18 }}>{unit}</div>}
  </Fade>
);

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

/** One metric, the candidate's figure over De Bruyne's. Three of these is the
 *  whole comparison, and it is the one thing the landscape bars did that a
 *  vertical frame still has room for. */
const Metric: React.FC<{ label: string; them: number; kdb: number; delay: number }> =
({ label, them, kdb, delay }) => (
  <Fade delay={delay} style={{ flex: 1 }}>
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 76,
      lineHeight: 1, letterSpacing: "-.04em",
      color: them >= kdb ? theme.colors.gold : CHALK }}>{them}</div>
    <div style={{ fontSize: 22, letterSpacing: ".1em", textTransform: "uppercase",
      color: DIM, marginTop: 10, minHeight: 56 }}>{label}</div>
    <div style={{ fontSize: 30, color: "rgba(237,241,236,.5)", marginTop: 4 }}>
      {kdb} <span style={{ fontSize: 20, letterSpacing: ".1em" }}>KDB</span>
    </div>
  </Fade>
);

/** One of the five.
 *
 *  Not a full-bleed photograph. Four of these five are square studio portraits,
 *  and a 768px square stretched to fill 1080x1920 blows the subject up until
 *  the type has nowhere to sit. So the picture is a bounded panel and the
 *  numbers live below it on ink, where they are always legible. */
const Entry: React.FC<{ rank: number; kicker: string }> = ({ rank, kicker }) => {
  const r = row(rank);
  const s = SHOT[rank];
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 300, left: 64, right: 64, height: 620,
        borderRadius: 10, overflow: "hidden", background: "#121A17" }}>
        <Img src={staticFile(s.src)} style={{ width: "100%", height: "100%",
          objectFit: s.fit ?? "cover", objectPosition: s.focus,
          transform: `scale(${1.02 + f * 0.00014})` }} />
        <div style={{ position: "absolute", inset: 0, background:
          "linear-gradient(180deg,rgba(11,16,14,.1) 40%,rgba(11,16,14,.9) 100%)" }} />
        <Fade delay={2}>
          <div style={{ position: "absolute", left: 32, bottom: 18, display: "flex",
            alignItems: "flex-end", gap: 22 }}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 128,
              lineHeight: .82, color: theme.colors.gold, letterSpacing: "-.05em" }}>{rank}</div>
            <div style={{ textAlign: "left", paddingBottom: 12 }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 56,
                letterSpacing: "-.03em", color: CHALK, lineHeight: 1 }}>{r.display}</div>
              <div style={{ fontSize: 28, color: DIM, marginTop: 8 }}>
                {r.club} / {r.season}
              </div>
            </div>
          </div>
        </Fade>
        <div style={{ position: "absolute", right: 22, bottom: 16, fontSize: 19,
          letterSpacing: ".08em", color: "rgba(237,241,236,.5)" }}>{s.credit}</div>
      </div>

      <div style={{ position: "absolute", top: 988, left: 64, right: 64, textAlign: "center" }}>
        <Fade delay={18}>
          <div style={{ fontSize: 30, letterSpacing: ".14em", textTransform: "uppercase",
            color: DIM }}>{r.role}</div>
        </Fade>
        <div style={{ display: "flex", gap: 16, width: "100%", marginTop: 44 }}>
          <Metric label="Assists" them={r.assists} kdb={REF.assists} delay={40} />
          <Metric label="Big chances" them={r.big_chances} kdb={REF.big_chances} delay={56} />
          <Metric label="Key passes" them={r.key_passes} kdb={REF.key_passes} delay={72} />
        </div>
        <Fade delay={104}>
          <div style={{ fontSize: 42, lineHeight: 1.34, color: CHALK, marginTop: 44 }}>
            {kicker}
          </div>
        </Fade>
      </div>
    </AbsoluteFill>
  );
};

/** A pair of figures that are the same, side by side. Used for the reveal. */
const Same: React.FC<{ label: string; value: number; delay: number }> =
({ label, value, delay }) => (
  <Fade delay={delay} style={{ flex: 1 }}>
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
      lineHeight: 1, color: theme.colors.gold, letterSpacing: "-.04em" }}>{value}</div>
    <div style={{ fontSize: 24, letterSpacing: ".1em", textTransform: "uppercase",
      color: DIM, marginTop: 10 }}>{label}</div>
  </Fade>
);

export const Ep1Short: React.FC = () => (
  <AbsoluteFill style={{ background: INK, fontFamily: theme.fonts.body }}>
    <FontFaces />
    <Voice />

    <Scene id="s01-hook">
      <Shot src="de-bruyne.jpg" name="Kevin De Bruyne" credit="supplied"
        focus="50% 12%" dim={0.52} />
      <Band><Head lines={["WHO COULD", "REPLACE", "KEVIN", "DE BRUYNE?"]} size={126} hero={3} /></Band>
    </Scene>

    <Scene id="s04-assists">
      <Shot src="de-bruyne-city-2016.jpg" name={`${CITY.seasons} seasons at Manchester City`}
        credit="supplied" focus="35% 46%" dim={0.62} />
      <Band>
        <Figure n={String(PL.assists)} unit="Premier League assists"
          colour={theme.colors.gold} delay={4} />
        <Say delay={78}>Second on the all time list. Only {PL.ahead_of_him.name} is ahead.</Say>
      </Band>
    </Scene>

    <Scene id="s05-chances">
      <Band>
        <Figure n={String(PL.chances_created)} unit="chances created" delay={4} size={230} />
        <Say delay={70} colour={theme.colors.gold}>
          In more than twenty years of records, exactly one man has created more.
        </Say>
      </Band>
    </Scene>

    <Scene id="s06-season">
      <Band><Head lines={["GO BACK", "TO ONE", "SEASON."]} size={140} hero={2} /></Band>
    </Scene>

    <Scene id="s07-peak">
      <Band>
        <Fade delay={2}>
          <div style={{ fontSize: 32, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM }}>Premier League</div>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 116,
            color: CHALK, letterSpacing: "-.04em", marginTop: 8 }}>{PEAK.season}</div>
        </Fade>
        <div style={{ display: "flex", gap: 20, width: "100%", marginTop: 54 }}>
          <Same label="Goals" value={PEAK.goals} delay={30} />
          <Same label="Assists" value={PEAK.assists} delay={52} />
          <Same label="Chances" value={PEAK.chances_created} delay={74} />
        </div>
        <Say delay={118} colour={DIM}>
          The most anyone in Europe's big five leagues had managed in a season.
        </Say>
      </Band>
    </Scene>

    <Scene id="s07b-creation">
      <Band>
        <Figure n={String(PEAK.big_chances_created)} unit="big chances created"
          colour={theme.colors.gold} delay={4} />
        <Say delay={72}>A clear sight of goal, {PEAK.big_chances_created} times.</Say>
      </Band>
    </Scene>

    <Scene id="s08-record">
      <Band>
        <Fade delay={2}>
          <div style={{ fontSize: 34, letterSpacing: ".14em", textTransform: "uppercase",
            color: DIM, marginBottom: 28 }}>{REC.held_by}, {REC.set}</div>
        </Fade>
        <Figure n={String(REC.value)} unit="assists in a season" delay={18} size={210} />
        <Say delay={86} colour={theme.colors.gold}>
          Equalled. Then it stood for another {REC.years_it_then_stood} years.
        </Say>
      </Band>
    </Scene>

    <Scene id="s20-list-intro">
      <Band>
        <Head lines={["THE FIVE", "CLOSEST", "SEASONS."]} size={132} hero={2} />
        <Say delay={96} colour={DIM}>
          Ranked on raw totals. Assists, big chances, key passes.
        </Say>
      </Band>
    </Scene>

    <Scene id="s21-five">
      <Entry rank={5} kicker="Same output. He created from the edge of the box." />
    </Scene>
    <Scene id="s22-four">
      <Entry rank={4} kicker="A defender. Exactly as many big chances." />
    </Scene>
    <Scene id="s23-three">
      <Entry rank={3} kicker="A winger drifting inside, not a midfielder running the game." />
    </Scene>
    <Scene id="s24-two">
      <Entry rank={2} kicker={`${OZIL_EXTRA} more key passes. Where it breaks is goals.`} />
    </Scene>
    <Scene id="s25-one">
      <Entry rank={1} kicker="Last season. Manchester United." />
    </Scene>

    <Scene id="s25-one-b">
      <Band>
        <Head lines={["IDENTICAL."]} size={140} hero={0} />
        <div style={{ display: "flex", gap: 20, width: "100%", marginTop: 56 }}>
          <Same label="Big chances" value={REF.big_chances} delay={34} />
          <Same label="Key passes" value={REF.key_passes} delay={56} />
          <Same label="Appearances" value={PEAK.appearances} delay={78} />
        </div>
        <Say delay={120}>
          He did not just break the record. He produced the same season.
        </Say>
      </Band>
    </Scene>

    <Scene id="s30-career">
      <Shot src="de-bruyne-city-2017.jpg" name="A whole career" credit="supplied"
        focus="33% 50%" dim={0.64} />
      <Band>
        <div style={{ display: "flex", gap: 20, width: "100%" }}>
          <Same label="Seasons" value={CAREER.de_bruyne.seasons} delay={6} />
          <Same label="Games" value={CAREER.de_bruyne.games} delay={30} />
          <Same label="Assists" value={CAREER.de_bruyne.assists} delay={54} />
        </div>
        <Say delay={96} colour={DIM}>Across Europe's major competitions.</Say>
      </Band>
    </Scene>

    <Scene id="s30-dimaria">
      <Shot src={SHOT[3].src} name={CAREER.closest.display} credit={SHOT[3].credit}
        focus={SHOT[3].focus} dim={0.6} />
      <Band>
        <Figure n={String(CAREER.closest.assists)} unit="career assists"
          colour={theme.colors.gold} delay={4} size={220} />
        <Say delay={76}>
          {CAREER_GAP} short of De Bruyne, in {CAREER_EXTRA_SEASONS} more season.
        </Say>
      </Band>
    </Scene>

    <Scene id="s27-caveat">
      <Band>
        <Head lines={["THE MODEL", "KNOWS WHAT", "HE DID."]} size={116} />
        <Say delay={96} colour={theme.colors.gold}>Not how hard it was.</Say>
      </Band>
    </Scene>

    <Scene id="s29-close">
      <Band>
        <Head lines={["IS ANYONE", "KEVIN", "DE BRUYNE?"]} size={118} />
        <Fade delay={70}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 180,
            color: theme.colors.accent, lineHeight: 1, marginTop: 24 }}>NO.</div>
        </Fade>
      </Band>
    </Scene>

    <Scene id="s29-ask">
      <Band>
        <Head lines={["WHICH PLAYER", "SHOULD I", "RUN NEXT?"]} size={112} hero={2} />
        <Say delay={88}>Drop it in the comments.</Say>
      </Band>
    </Scene>

    <Mark />

    <Sequence from={SPOKEN_FRAMES} durationInFrames={TOTAL - SPOKEN_FRAMES}>
      <AbsoluteFill style={{ background: INK }} />
    </Sequence>
  </AbsoluteFill>
);
