// Episode 003's vertical cut, as two parts.
//
// The single cut held one card for seven seconds. Reading the reference channel
// frame by frame, the thing we do not do is change picture: they cut every one
// to three seconds and we held still. So a card now has four timed beats.
//
// They are ADDITIVE where the information has to stay readable and a SWAP only
// once: the stat block gives way to the podium at 62% of the card, by which
// point it has had two and a half seconds, which is about what eighty
// characters needs. Nothing is removed before it can be read.
//
// Beat boundaries are fractions of the line's own recorded length, so a
// re-record moves them correctly and no frame number is ever typed.
import React from "react";
import { FontFaces } from "../components/Fonts";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, interpolate, spring,
  useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import type { Cues } from "./cues";
import type { Card } from "./cards";

const INK = "#0B100E";
const CHALK = "#EDF1EC";
const DIM = "rgba(237,241,236,.62)";
const FAINT = "rgba(237,241,236,.38)";
const SAFE_TOP = 300;
const SAFE_BOTTOM = 430;

const PHOTO_TOP = 500, PHOTO_H = 530;
const TROPHY_TOP = PHOTO_TOP + PHOTO_H + 18;
const LOWER_TOP = 1124;
const LOWER_W = 1080 - 128;
const LOWER_H = 1920 - LOWER_TOP - SAFE_BOTTOM;

/** Where each beat starts, as a fraction of the card. */
const B_NAME = 0.12, B_STAT = 0.26, B_STAT2 = 0.44, B_VOTE = 0.62;

/** Every scene that is not a year card, keyed by its narration id. Passing a
 *  map rather than an Open and a Close keeps the two parts honest: makeShort
 *  asserts that the map covers exactly the non-year lines, so a line added to
 *  the script with no scene fails the build instead of rendering silence. */
export type Extras = Record<string, React.ReactNode>;

export const makeShort = (cues: Cues, cards: Card[], audioDir: string,
  extras: Extras): React.FC => {
  const { AT, LEN, IDS, SPOKEN_FRAMES, TOTAL } = cues;

  /** An id with no recorded line yields {from: undefined, durationInFrames:
   *  undefined}, and Remotion renders such a Sequence across the WHOLE
   *  composition rather than failing. That is how three deleted outro cards
   *  came to print on top of every year card. An unknown id is a build error. */
  const F = (id: string) => {
    if (AT[id] === undefined || LEN[id] === undefined)
      throw new Error(`scene "${id}" has no line in ${cues.NAME}`);
    return { from: AT[id], durationInFrames: LEN[id] };
  };

  const Voice: React.FC = () => (
    <>{IDS.map((id) => (
      <Sequence key={id} {...F(id)}>
        <Audio src={staticFile(`${audioDir}/${id}.wav`)} />
      </Sequence>
    ))}</>
  );

  const Year: React.FC<{ c: Card; len: number }> = ({ c, len }) => {
    const f = useCurrentFrame();
    const at = (frac: number) => f >= Math.round(len * frac);
    return (
      <AbsoluteFill>
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center" }}>
          <Fade delay={0}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 128,
              lineHeight: .9, letterSpacing: "-.05em",
              color: c.wonIt ? theme.colors.gold : CHALK }}>{c.year}</div>
          </Fade>
        </div>

        <div style={{ position: "absolute", top: PHOTO_TOP, left: 64, right: 64, height: PHOTO_H,
          borderRadius: 10, overflow: "hidden", background: "#121A17" }}>
          <Img src={staticFile(`players/ep003/${c.slug}.jpg`)}
            style={{ width: "100%", height: "100%", objectFit: "cover",
              objectPosition: "50% 22%", transform: `scale(${1.02 + f * 0.00016})` }} />
          <div style={{ position: "absolute", inset: 0, background:
            "linear-gradient(180deg,rgba(11,16,14,.06) 46%,rgba(11,16,14,.92) 100%)" }} />
          {at(B_NAME) && (
            <Fade key="n" delay={0}>
              <div style={{ position: "absolute", left: 30, right: 30, bottom: 22, textAlign: "left" }}>
                <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 52,
                  letterSpacing: "-.03em", color: CHALK, lineHeight: 1 }}>{c.name}</div>
                <div style={{ fontSize: 28, color: DIM, marginTop: 8 }}>{c.club}</div>
              </div>
            </Fade>
          )}
        </div>

        {at(B_NAME) && (
          <div style={{ position: "absolute", top: TROPHY_TOP, left: 64, right: 64,
            display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {c.trophies.length === 0
              ? <Pill key="none" text="No trophy that season" faint />
              : c.trophies.map((t) => <Pill key={t} text={t} />)}
          </div>
        )}

        {at(B_STAT) && !at(B_VOTE) && (
          <Lower key="stat">
            <Stat text={c.stat} />
            {c.stat2 && at(B_STAT2) && <Stat text={c.stat2} plain />}
          </Lower>
        )}
        {at(B_VOTE) && <Lower key="vote"><Vote c={c} /></Lower>}
      </AbsoluteFill>
    );
  };

  const nonYear = IDS.filter((id) => !/^y\d{4}$/.test(id));
  const missing = nonYear.filter((id) => !(id in extras));
  if (missing.length) throw new Error(`${cues.NAME}: no scene for ${missing.join(", ")}`);
  const orphan = Object.keys(extras).filter((id) => !nonYear.includes(id));
  if (orphan.length) throw new Error(`${cues.NAME}: scene with no line: ${orphan.join(", ")}`);
  if (cards.length !== IDS.filter((id) => /^y\d{4}$/.test(id)).length)
    throw new Error(`${cues.NAME}: ${cards.length} cards for ${IDS.length} lines`);

  return () => (
    <AbsoluteFill style={{ background: INK, fontFamily: theme.fonts.body }}>
      <FontFaces />
      <Voice />

      {nonYear.map((id) => (
        <Sequence key={id} {...F(id)} name={id}>{extras[id]}</Sequence>
      ))}

      {cards.map((c) => (
        <Sequence key={c.year} {...F(`y${c.year}`)} name={`y${c.year}`}>
          <Year c={c} len={LEN[`y${c.year}`]} />
        </Sequence>
      ))}

      <Mark />

      <Sequence from={SPOKEN_FRAMES} durationInFrames={TOTAL - SPOKEN_FRAMES}>
        <AbsoluteFill style={{ background: INK }} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- pieces ----

export const Fade: React.FC<{ delay?: number; children: React.ReactNode;
  style?: React.CSSProperties }> = ({ delay = 0, children, style }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = spring({ frame: f - delay, fps, config: theme.spring.smooth });
  return <div style={{ opacity: p, transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
    ...style }}>{children}</div>;
};

const Pill: React.FC<{ text: string; faint?: boolean }> = ({ text, faint }) => (
  <div style={{ fontSize: 24, letterSpacing: ".04em", padding: "7px 16px", borderRadius: 999,
    border: `1px solid ${faint ? FAINT : "rgba(217,165,32,.5)"}`,
    color: faint ? FAINT : theme.colors.gold, whiteSpace: "nowrap" }}>{text}</div>
);

const Lower: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Fade delay={0}>
    <div style={{ position: "absolute", top: LOWER_TOP, left: 64, right: 64, height: LOWER_H,
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", textAlign: "center" }}>{children}</div>
  </Fade>
);

/** Largest size at which the block still fits. Characters are about 0.5em wide
 *  at this weight, so chars-per-line is width/(size*0.5) and height is
 *  lines * size * 1.32. Measured against rendered frames, not assumed. */
const fitSize = (text: string, max: number, h: number) => {
  for (let size = max; size > 24; size -= 2) {
    const perLine = Math.floor(LOWER_W / (size * 0.5));
    if (Math.ceil(text.length / perLine) * size * 1.32 <= h) return size;
  }
  return 24;
};

/** One accent per beat: the first figure in the block, in gold. Picking the
 *  first keeps it to one highlight however many figures the block carries.
 *  A second block on the same beat is set plain, so the accent stays single. */
const Stat: React.FC<{ text: string; plain?: boolean }> = ({ text, plain }) => {
  const m = plain ? null : text.match(/[\d.,]+%?/);
  const i = m ? text.indexOf(m[0]) : -1;
  return (
    <Fade>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: plain ? 40 : 46,
        lineHeight: 1.3, letterSpacing: "-.02em", color: plain ? DIM : CHALK,
        marginTop: plain ? 16 : 0 }}>
        {i < 0 ? text : <>
          {text.slice(0, i)}
          <span style={{ color: theme.colors.gold, fontWeight: 700 }}>{m![0]}</span>
          {text.slice(i + m![0].length)}
        </>}
      </div>
    </Fade>
  );
};

/** The receipts beat: the published podium for that year. The pick's own row is
 *  in terracotta, which is what makes the premise concrete - you can see him
 *  finishing behind the two rather than being told he did. */
const Vote: React.FC<{ c: Card }> = ({ c }) => {
  if (!c.vote)
    return <div style={{ fontSize: fitSize(c.voteNote ?? "", 40, LOWER_H), lineHeight: 1.34,
      color: CHALK }}>{c.voteNote}</div>;
  const surname = c.name.split(" ").pop()!;
  return (
    <>
      <div style={{ fontSize: 24, letterSpacing: ".22em", textTransform: "uppercase",
        color: FAINT, marginBottom: 14 }}>The vote</div>
      {c.vote.map((r) => {
        const mine = r.includes(surname);
        return (
          <div key={r} style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 38,
            letterSpacing: "-.01em", lineHeight: 1.44, whiteSpace: "pre",
            color: mine ? theme.colors.accent : CHALK }}>{r}</div>
        );
      })}
      {c.voteGap && <div style={{ fontSize: 26, color: DIM, marginTop: 10 }}>{c.voteGap}</div>}
      {c.voteNote && <div style={{ fontSize: 26, color: DIM, marginTop: 8 }}>{c.voteNote}</div>}
    </>
  );
};

export const Band: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", top: SAFE_TOP, bottom: SAFE_BOTTOM, left: 64, right: 64,
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", textAlign: "center" }}>{children}</div>
);

export const Head: React.FC<{ lines: string[]; size?: number; hero?: number; delay?: number }> =
({ lines, size = 92, hero = -1, delay = 0 }) => {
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

export const Mark: React.FC = () => (
  <div style={{ position: "absolute", top: 118, left: 0, right: 0, display: "flex",
    justifyContent: "center", alignItems: "center", gap: 12, opacity: .5 }}>
    <div style={{ width: 4, height: 26, background: theme.colors.primary, borderRadius: 2 }} />
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 26,
      letterSpacing: ".24em", textTransform: "uppercase", color: CHALK }}>Stat for Stat</div>
  </div>
);

export { CHALK, DIM, INK, FAINT };
