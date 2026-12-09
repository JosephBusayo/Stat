// DEMO B — dark, full-bleed, kinetic.
//
// The idea: stop putting photographs inside cards on a light page, and let the
// picture BE the frame. Type sits on the image rather than beside it, and the
// cut rate is driven by the sentence rather than by the line.
//
// The churn line is the test case. Thirteen managers is a number in the other
// two demos; here it is thirteen hard cuts in nine seconds, so the viewer feels
// the turnover before the figure is spoken.
import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Grain } from "../components/Layers";
import { theme } from "../theme";
import { AT, ROWS, FERGUSON } from "./data";

const INK = "#0B100E";
const CHALK = "#EDF1EC";

const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: INK, color: CHALK, fontFamily: theme.fonts.body }}>
    <FontFaces />
    {children}
    <Grain />
    <AbsoluteFill style={{ pointerEvents: "none", background:
      "radial-gradient(ellipse at 50% 45%, transparent 42%, rgba(0,0,0,.55) 100%)" }} />
    <div style={{ position: "absolute", left: "50%", top: "8.2%", transform: "translateX(-50%)",
      display: "flex", alignItems: "center", gap: 9, opacity: 0.17 }}>
      <div style={{ width: 3, height: 21, background: theme.colors.primary, borderRadius: 2 }} />
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 20,
        letterSpacing: ".22em", textTransform: "uppercase", color: CHALK }}>Stat for Stat</div>
    </div>
  </AbsoluteFill>
);

/** Full-frame photograph, graded to one look and always moving.
 *
 *  `name` is REQUIRED and is always drawn. The first cut of this demo showed
 *  ten Hag and van Gaal while the narration said "Mourinho", because the
 *  photograph was chosen as decoration rather than as evidence. A face on
 *  screen is a claim about who is being discussed, and an unlabelled face is
 *  an unsourced claim. If there is no photograph of the person being named,
 *  the frame carries type instead -- never somebody else. */
const Plate: React.FC<{ src: string; name: string; focus?: string; zoom?: number; dim?: number }> =
({ src, name, focus = "50% 28%", zoom = 1.12, dim = 0.42 }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [1, zoom], { easing: theme.ease.inOut });
  return (
    <AbsoluteFill>
      <Img src={staticFile(src)} style={{
        width: "100%", height: "100%", objectFit: "cover", objectPosition: focus,
        transform: `scale(${s})`,
        filter: "grayscale(1) contrast(1.22) brightness(.86)",
      }} />
      <AbsoluteFill style={{ background: theme.colors.primary, mixBlendMode: "color", opacity: 0.3 }} />
      <AbsoluteFill style={{ background: `linear-gradient(100deg, rgba(11,16,14,${dim + 0.4}) 8%, rgba(11,16,14,${dim}) 46%, rgba(11,16,14,.2) 100%)` }} />
      <div style={{ position: "absolute", right: 120, top: 120, fontSize: 26,
        letterSpacing: ".18em", textTransform: "uppercase",
        color: "rgba(237,241,236,.62)", textAlign: "right" }}>{name}</div>
    </AbsoluteFill>
  );
};

/** The frame used when we have no photograph of the person being named.
 *  A designed absence, not a placeholder. */
const NoPlate: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ opacity: .5, background:
        `repeating-linear-gradient(118deg, rgba(47,111,94,.14) 0 2px, transparent 2px 22px)`,
        transform: `translateX(${Math.sin(f / 90) * 14}px)` }} />
      <AbsoluteFill style={{ background:
        `radial-gradient(ellipse at 62% 42%, rgba(47,111,94,.22), transparent 62%)` }} />
    </AbsoluteFill>
  );
};

/** Type that arrives by unmasking upward, line by line. */
const Slam: React.FC<{ lines: string[]; size?: number; delay?: number; hero?: number;
  style?: React.CSSProperties }> = ({ lines, size = 108, delay = 0, hero = -1, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={style}>
      {lines.map((l, i) => {
        const p = spring({ frame: f - delay - i * 7, fps, config: theme.spring.snappy });
        return (
          <div key={i} style={{ overflow: "hidden", height: size * 1.06 }}>
            <div style={{
              fontFamily: theme.fonts.display, fontWeight: 700, fontSize: size,
              lineHeight: 1.06, letterSpacing: "-.04em",
              color: i === hero ? theme.colors.gold : CHALK,
              transform: `translateY(${interpolate(p, [0, 1], [size, 0])}px)`,
            }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

const Big: React.FC<{ n: string; unit?: string; delay?: number; colour?: string }> =
({ n, unit, delay = 0, colour = CHALK }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: { damping: 13, stiffness: 190, mass: .7 } });
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 8,
      transform: `scale(${interpolate(p, [0, 1], [1.5, 1])})`, opacity: p,
      transformOrigin: "left bottom" }}>
      <span style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 250,
        lineHeight: .86, letterSpacing: "-.055em", color: colour }}>{n}</span>
      {unit && <span style={{ fontFamily: theme.fonts.display, fontWeight: 700,
        fontSize: 86, color: colour, opacity: .55 }}>{unit}</span>}
    </div>
  );
};

const Fade: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.smooth });
  return <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)` }}>{children}</div>;
};

const Lower: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: 120, bottom: 118, right: 120 }}>{children}</div>
);

/** One manager, on screen for a few frames. */
const Flash: React.FC<{ i: number }> = ({ i }) => {
  const r = ROWS[i];
  return (
    <AbsoluteFill>
      {r.img
        ? <Plate src={r.img} name={r.name} zoom={1.06} dim={0.3} />
        : <AbsoluteFill style={{ background: i % 2 ? "#101713" : "#0E1411" }} />}
      <div style={{ position: "absolute", left: 120, bottom: 150 }}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
          letterSpacing: "-.035em", color: CHALK }}>{r.short}</div>
        <div style={{ fontSize: 34, color: "rgba(237,241,236,.6)", marginTop: 6 }}>
          {r.from}{r.to !== r.from ? `–${r.to}` : ""}{r.role ? `  ·  ${r.role}` : ""}
        </div>
      </div>
      <div style={{ position: "absolute", right: 120, bottom: 150,
        fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
        letterSpacing: "-.03em", color: theme.colors.gold }}>{String(i + 1).padStart(2, "0")}</div>
    </AbsoluteFill>
  );
};

export const DemoB: React.FC = () => {
  const churnLen = AT.but - AT.churn;
  const per = Math.floor(churnLen / ROWS.length);
  return (
    <Dark>
      <Sequence from={AT.open} durationInFrames={AT.churn - AT.open}>
        <Plate src="players/ep004/amorim.jpg" name="Rúben Amorim · 2024–2026" focus="50% 22%" dim={0.5} />
        <Lower>
          <Slam lines={["THEY KEEP CHANGING", "THE MANAGER."]} size={112} hero={1} />
        </Lower>
      </Sequence>

      {/* Thirteen cuts in nine seconds: the churn, felt rather than counted. */}
      <Sequence from={AT.churn} durationInFrames={churnLen}>
        {ROWS.map((_, i) => (
          <Sequence key={i} from={i * per} durationInFrames={per}><Flash i={i} /></Sequence>
        ))}
        <Sequence from={churnLen - 64}>
          <AbsoluteFill style={{ background: "rgba(11,16,14,.82)", justifyContent: "center",
            alignItems: "center" }}>
            <Big n="13" delay={2} colour={theme.colors.gold} />
            <div style={{ fontSize: 40, letterSpacing: ".16em", textTransform: "uppercase",
              color: "rgba(237,241,236,.7)", marginTop: 10 }}>men in that job</div>
          </AbsoluteFill>
        </Sequence>
      </Sequence>

      <Sequence from={AT.but} durationInFrames={AT.fergie - AT.but}>
        <AbsoluteFill style={{ background: INK }} />
        <Lower><Slam lines={["BUT THAT ANSWER", "DOES NOT HOLD."]} size={120} hero={1} delay={4} /></Lower>
      </Sequence>

      <Sequence from={AT.fergie} durationInFrames={AT.mourinho - AT.fergie}>
        <AbsoluteFill style={{ background: "#0E1411" }} />
        <Lower>
          <div style={{ fontSize: 38, letterSpacing: ".18em", textTransform: "uppercase",
            color: "rgba(237,241,236,.55)", marginBottom: 6 }}>Ferguson · 1986–2013</div>
          <Big n={FERGUSON.pct.toFixed(1)} unit="%" delay={6} colour={theme.colors.gold} />
        </Lower>
      </Sequence>

      <Sequence from={AT.mourinho} durationInFrames={AT.gap - AT.mourinho}>
        <NoPlate />
        <Lower>
          <div style={{ fontSize: 38, letterSpacing: ".18em", textTransform: "uppercase",
            color: "rgba(237,241,236,.55)", marginBottom: 6 }}>Best since · Mourinho · 2016–2018</div>
          <Big n="58.3" unit="%" delay={6} />
        </Lower>
      </Sequence>

      <Sequence from={AT.gap} durationInFrames={AT.cause - AT.gap}>
        <AbsoluteFill style={{ background: INK, justifyContent: "center", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 90 }}>
            <div><div style={{ fontSize: 34, color: "rgba(237,241,236,.5)",
              letterSpacing: ".16em", textTransform: "uppercase" }}>Ferguson</div>
              <Big n="59.7" unit="%" delay={2} colour={theme.colors.gold} /></div>
            <div><div style={{ fontSize: 34, color: "rgba(237,241,236,.5)",
              letterSpacing: ".16em", textTransform: "uppercase" }}>Mourinho</div>
              <Big n="58.3" unit="%" delay={10} /></div>
          </div>
          <div style={{ marginTop: 64, textAlign: "center", width: 1500 }}>
            <Slam lines={["1.34 POINTS APART"]} size={86} hero={0} delay={56}
              style={{ textAlign: "center" }} />
            <Fade delay={78}>
              <div style={{ fontSize: 40, color: "rgba(237,241,236,.66)", marginTop: 24 }}>
                Two and a half years at almost Ferguson's rate — and nothing changed.
              </div>
            </Fade>
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={AT.cause} durationInFrames={AT.end - AT.cause}>
        <NoPlate />
        <Lower>
          <Slam lines={["HE WAS SACKED", "ANYWAY."]} size={120} hero={1} />
          <div style={{ fontSize: 40, color: "rgba(237,241,236,.7)", marginTop: 28, maxWidth: 1150 }}>
            The manager is the one thing a club knows how to replace.
          </div>
        </Lower>
      </Sequence>
    </Dark>
  );
};
