// The two vertical parts. Each is the same component with its own recording,
// its own nine or ten cards, and its own cold open.
import React from "react";
import { makeCues } from "./cues";
import { makeCards, type Line } from "./cards";
import { makeShort, Band, Head, Fade, DIM } from "./Part";
import { Img, staticFile } from "remotion";
import { theme } from "../theme";

import n1 from "../../narration-ep3p1.json";
import d1 from "../../durations-ep3p1.json";
import n2 from "../../narration-ep3p2.json";
import d2 from "../../durations-ep3p2.json";

const cues1 = makeCues("narration-ep3p1.json", n1 as Line[], d1 as Record<string, number>);
const cues2 = makeCues("narration-ep3p2.json", n2 as Line[], d2 as Record<string, number>);
const cards1 = makeCards(n1 as Line[]);
const cards2 = makeCards(n2 as Line[]);

const Big: React.FC<{ n: string; label: string; colour?: string; delay?: number }> =
({ n, label, colour, delay = 0 }) => (
  <Fade delay={delay}>
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 240,
      lineHeight: 1, letterSpacing: "-.06em", color: colour ?? "#EDF1EC" }}>{n}</div>
    <div style={{ fontSize: 36, letterSpacing: ".15em", textTransform: "uppercase",
      color: DIM }}>{label}</div>
  </Fade>
);

/** The opening pair. Both parts carry it: part two is watched on its own as
 *  often as not, and without the premise it starts on a name and no reason. */
const Face: React.FC<{ slug: string; name: string }> = ({ slug, name }) => (
  <div style={{ flex: 1 }}>
    <div style={{ height: 480, borderRadius: 10, overflow: "hidden", background: "#121A17",
      position: "relative" }}>
      <Img src={staticFile(`players/ep003/${slug}.jpg`)}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} />
      <div style={{ position: "absolute", inset: 0, background:
        "linear-gradient(180deg,rgba(11,16,14,.04) 52%,rgba(11,16,14,.92) 100%)" }} />
    </div>
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 40,
      letterSpacing: "-.03em", color: "#EDF1EC", marginTop: 14 }}>{name}</div>
  </div>
);

const Faces: React.FC<{ delay?: number }> = ({ delay = 0 }) => (
  <Fade delay={delay}>
    <div style={{ display: "flex", gap: 18, width: 1080 - 128 }}>
      <Face slug="messi" name="Lionel Messi" />
      <Face slug="ronaldo" name="Cristiano Ronaldo" />
    </div>
  </Fade>
);

/** The honours rows come from the narration line the claims checker reads, so
 *  the frame cannot carry a figure the check has not seen. */
const rows = (lines: Line[], id: string) => {
  const l = lines.find((x) => x.id === id);
  if (!l?.screen) throw new Error(`no screen text for ${id}`);
  return l.screen.split(/\s{2,}/).filter(Boolean);
};

const Honours: React.FC<{ lines: Line[]; id: string }> = ({ lines, id }) => (
  <Band>
    <Faces />
    <Fade delay={16}>
      <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 96,
        letterSpacing: "-.05em", color: theme.colors.gold, marginTop: 26, lineHeight: 1 }}>
        13 BALLON D'ORS
      </div>
      <div style={{ fontSize: 40, color: DIM, marginTop: 6 }}>Ten of them in a row.</div>
    </Fade>
    <Fade delay={40}>
      <div style={{ marginTop: 26 }}>
        {rows(lines, id).map((r) => (
          <div key={r} style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 44,
            lineHeight: 1.34, letterSpacing: "-.02em", color: "#EDF1EC" }}>{r}</div>
        ))}
      </div>
    </Fade>
  </Band>
);

const Opening: React.FC = () => (
  <Band>
    <Faces />
    <Fade delay={18}>
      <div style={{ fontSize: 40, color: DIM, marginTop: 30 }}>The two best players of a generation.</div>
    </Fade>
  </Band>
);

const range = (cards: { year: string }[]) =>
  `${cards[0].year} to ${cards[cards.length - 1].year}`;

export const Ep3Part1 = makeShort(cues1, cards1, "audio-ep3p1", {
  "p1-two": <Opening />,
  "p1-honours": <Honours lines={n1 as Line[]} id="p1-honours" />,
  // Cold open: the premise in one card, then straight into 2008. No method, no
  // "in this video" - the reference channel opens mid-sentence and we were
  // spending fifteen seconds before the first fact.
  "p1-open": (
    <Band>
      <Head lines={["WITHOUT THEM,", "THESE ARE", "THE WINNERS"]} size={96} hero={2} />
    </Band>
  ),
  "p1-next": (
    <Band>
      <Head lines={[range(cards1).toUpperCase()]} size={78} />
      <Fade delay={26}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 96,
          lineHeight: 1.04, letterSpacing: "-.04em", color: theme.colors.gold,
          marginTop: 36 }}>PART TWO<br />HAS THE<br />OTHER {19 - cards1.length}</div>
      </Fade>
    </Band>
  ),
});

export const Ep3Part2 = makeShort(cues2, cards2, "audio-ep3p2", {
  "p2-two": <Opening />,
  "p2-honours": <Honours lines={n2 as Line[]} id="p2-honours" />,
  // Part two names part one rather than restating the premise: the reference
  // channel's second video opens "the Sendai top tiers we just talked about",
  // which pulls the viewer back through the catalogue for the cost of a clause.
  "p2-open": (
    <Band>
      <Fade delay={0}>
        <div style={{ fontSize: 38, letterSpacing: ".2em", textTransform: "uppercase",
          color: DIM }}>Part one covered</div>
      </Fade>
      <Head lines={[range(cards1).toUpperCase()]} size={84} delay={14} />
      <Fade delay={40}>
        <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 92,
          lineHeight: 1.04, letterSpacing: "-.04em", color: theme.colors.gold,
          marginTop: 40 }}>HERE IS<br />THE REST</div>
      </Fade>
    </Band>
  ),
  "s30-count": (
    <Band>
      <Big n="19" label="years" />
      <Big n="15" label="different players" colour={theme.colors.gold} delay={44} />
    </Band>
  ),
  "s34-ask": (
    <Band><Head lines={["WHICH PLAYER", "WINS THE 2027", "BALLON D'OR?"]} size={104} hero={2} /></Band>
  ),
});

export const P1_FRAMES = cues1.TOTAL;
export const P2_FRAMES = cues2.TOTAL;
