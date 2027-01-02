// whokno launch promo. Portrait 1080x1920, 20.0s at 30fps = 600 frames.
//
// The client's copy is kept word for word, with ONE change that is not a
// preference: their cut ends on a "Coming soon" button and whokno.com is now
// live, so the closing card sends people to the site instead.
//
// Five beats. Inside a beat nothing cuts: the scene rearranges to make room for
// what arrives next, which is the one thing the reference does that the client's
// current cut does not.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Audio, staticFile, Sequence } from "remotion";
import { FontFaces } from "../components/Fonts";
import { C, FONT, display, ease, Rise, Settle, Typed, Draw, Mark, Card, Button, Bubble, Arcs, Page } from "./kit";

/** The beat table. One place, so a change to one beat cannot silently overlap
 *  its neighbour: the guard at the bottom checks they tile the whole 600. */
export const BEATS: [string, number, number][] = [
  ["ask",    0,   115],
  ["create", 115, 255],
  ["share",  255, 385],
  ["travel", 385, 510],
  ["close",  510, 600],
];
export const WHOKNO_TOTAL = 600;

const Head: React.FC<{ text: string; at: number; top: number; size?: number; colour?: string }> =
({ text, at, top, size = 104, colour = C.green }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0 }}>
    <Rise at={at}>
      <div style={{ ...display(size, colour), textAlign: "center", padding: "0 80px" }}>{text}</div>
    </Rise>
  </div>
);

/* 1. Need something? ------------------------------------------------------- */
const Ask: React.FC = () => {
  const CHIPS = ["A job opportunity", "A reliable supplier", "A local service"];
  return (
    <Page>
      <Arcs at={0} />
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <Rise at={0} dy={14}><Mark size={52} /></Rise>
      </div>
      {/* The headline starts centred and tall, then lifts and shrinks to make
          room for the three chips. That travel IS the beat. */}
      <Settle at={42} from={{ y: 640, scale: 1 }} to={{ y: 330, scale: 0.86 }}>
        <div style={{ ...display(118), textAlign: "center", padding: "0 70px" }}>Need something?</div>
        <div style={{ ...display(46, C.green), opacity: 0.62, textAlign: "center", marginTop: 26, fontWeight: 600 }}>
          Not sure who to ask?
        </div>
      </Settle>
      {CHIPS.map((t, i) => (
        <div key={t} style={{ position: "absolute", top: 800 + i * 172, left: 0, right: 0 }}>
          <Rise at={52 + i * 11} dy={52}>
            <Card pad={0} style={{ display: "flex", alignItems: "center", gap: 30, padding: "0 38px", height: 142 }}>
              <span style={{ width: 62, height: 62, borderRadius: 31, background: C.pale, flexShrink: 0 }} />
              <span style={{ ...display(44), fontWeight: 700, letterSpacing: "-0.6px" }}>{t}</span>
              <span style={{ marginLeft: "auto", ...display(40), opacity: 0.35 }}>&rarr;</span>
            </Card>
          </Rise>
        </div>
      ))}
    </Page>
  );
};

/* 2. Create a request. ----------------------------------------------------- */
const Create: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  // Deep green rises over the cream rather than cutting to it.
  const wipe = ease(f, 0, fps, 30);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Page><Arcs at={0} /></Page>
      <AbsoluteFill style={{ background: C.green, transform: `translateY(${interpolate(wipe, [0, 1], [1920, 0])}px)` }} />
      <AbsoluteFill>
        <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
          <Rise at={10} dy={14}><Mark size={52} colour={C.cream} dots={C.green} /></Rise>
        </div>
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center" }}>
          <Rise at={14}>
            <div style={{ ...display(104, C.cream) }}>Create a</div>
            <div style={{ ...display(104, C.lime) }}>request.</div>
          </Rise>
        </div>
        <div style={{ position: "absolute", top: 760, left: 0, right: 0 }}>
          <Rise at={30} dy={70}>
            <Card>
              <div style={{ ...display(34, C.green), opacity: 0.6, fontWeight: 600, marginBottom: 20 }}>
                What are you looking for?
              </div>
              <div style={{ background: C.white, border: `1px solid ${C.line}`, borderRadius: 16,
                            padding: 28, minHeight: 230, ...display(42, C.green), fontWeight: 600,
                            lineHeight: 1.3, letterSpacing: "-0.5px" }}>
                <Typed text="Looking for a reliable photographer in Manchester." at={48} cps={22} />
              </div>
              <div style={{ marginTop: 28 }}>
                <Button label="Create a request  &rarr;" at={44} press={122} />
              </div>
              <div style={{ ...display(30, C.green), opacity: 0.5, fontWeight: 600,
                            textAlign: "center", marginTop: 22 }}>
                No fees. No subscriptions.
              </div>
            </Card>
          </Rise>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 3. Share your link. ------------------------------------------------------ */
const Share: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const wipe = ease(f, 0, fps, 30);
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <AbsoluteFill style={{ background: C.green }} />
      <AbsoluteFill style={{ background: C.cream, transform: `translateY(${interpolate(wipe, [0, 1], [1920, 0])}px)` }}>
        <Arcs at={0} flip />
      </AbsoluteFill>
      <AbsoluteFill>
        <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
          <Rise at={10} dy={14}><Mark size={52} /></Rise>
        </div>
        <Head text="Share your link." at={16} top={370} size={104} />
        {/* The card holds centre, then lifts to let the branch grow beneath it. */}
        <Settle at={62} from={{ y: 740, scale: 1 }} to={{ y: 630, scale: 0.9 }}>
          <Card>
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              <span style={{ width: 62, height: 62, borderRadius: 31, background: C.pale, flexShrink: 0 }} />
              <div>
                <div style={{ ...display(36), fontWeight: 700, letterSpacing: "-0.4px" }}>Your Whokno link</div>
                <div style={{ ...display(32, C.green), opacity: 0.55, fontWeight: 600, marginTop: 8 }}>
                  whokno.com/r/&hellip;
                </div>
              </div>
            </div>
            <div style={{ marginTop: 28 }}>
              <Button label="Share with your contacts" at={34} pale />
            </div>
          </Card>
        </Settle>
        <Draw at={70} d="M540 1065 L540 1145 M540 1145 C540 1232 300 1200 300 1300 M540 1145 C540 1232 780 1200 780 1300 M540 1145 L540 1300" />
        <div style={{ position: "absolute", top: 1303, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 190 }}>
          {[0, 1, 2].map((i) => <Bubble key={i} size={118} at={84 + i * 7} />)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 4. Your request travels. ------------------------------------------------- */
const Travel: React.FC = () => {
  const ROWS: [string, string][] = [
    ["I can help", "Direct offer"],
    ["I know someone", "Recommendation"],
    ["Pass it on", "Forward the request"],
  ];
  return (
    <Page>
      <Arcs at={0} />
      <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center" }}>
        <Rise at={0} dy={14}><Mark size={52} /></Rise>
      </div>
      <Head text="Your request travels." at={4} top={330} size={92} />
      <div style={{ position: "absolute", top: 570, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Rise at={18} dy={26}>
          <div style={{ background: C.green, borderRadius: 999, padding: "22px 46px",
                        ...display(36, C.cream), fontWeight: 700, display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ display: "flex", gap: 7 }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: 11, height: 11, borderRadius: 6, background: C.cream }} />)}
            </span>
            One shared request
          </div>
        </Rise>
      </div>
      <Draw at={30} d="M150 700 L150 1225" w={4} />
      {ROWS.map(([t, s], i) => (
        <div key={t} style={{ position: "absolute", top: 750 + i * 178, left: 0, right: 0 }}>
          <Draw at={34 + i * 13} d={`M150 ${66} L230 ${66}`} w={4} dash={120} />
          <Rise at={34 + i * 13} dy={44}>
            <div style={{ width: 770, marginLeft: 230 }}>
              <Card w={770} pad={0} style={{ display: "flex", alignItems: "center", gap: 26, padding: "0 34px", height: 132 }}>
                <span style={{ width: 54, height: 54, borderRadius: 27, background: C.pale, flexShrink: 0 }} />
                <div>
                  <div style={{ ...display(40), fontWeight: 700, letterSpacing: "-0.5px" }}>{t}</div>
                  <div style={{ ...display(28, C.green), opacity: 0.55, fontWeight: 600, marginTop: 6 }}>{s}</div>
                </div>
                <span style={{ marginLeft: "auto", width: 44, height: 44, borderRadius: 22, background: C.lime,
                               color: C.white, display: "flex", alignItems: "center", justifyContent: "center",
                               fontSize: 26, fontWeight: 800 }}>&#10003;</span>
              </Card>
            </div>
          </Rise>
        </div>
      ))}
      <div style={{ position: "absolute", top: 1390, left: 0, right: 0, textAlign: "center" }}>
        <Rise at={86} dy={22}>
          <div style={{ ...display(44, C.green), fontWeight: 700, opacity: 0.75 }}>
            It only takes one connection.
          </div>
        </Rise>
      </div>
    </Page>
  );
};

/* 5. Someone knows someone. ------------------------------------------------ */
const Close: React.FC = () => (
  <Page>
    <Arcs at={0} />
    <Arcs at={4} flip />
    <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center" }}>
      <Rise at={4} dy={40}><Mark size={160} /></Rise>
    </div>
    <div style={{ position: "absolute", top: 990, left: 0, right: 0, textAlign: "center" }}>
      <Rise at={18} dy={28}>
        <div style={{ ...display(54), fontWeight: 700 }}>Someone knows someone.</div>
      </Rise>
    </div>
    {/* Their cut says "Coming soon" here. The site is live, so this sends
        people to it instead. */}
    <div style={{ position: "absolute", top: 1180, left: 0, right: 0, textAlign: "center" }}>
      <Rise at={34} dy={22}>
        <span style={{ background: C.green, borderRadius: 999,
                       padding: "24px 58px", ...display(40, C.cream), fontWeight: 700 }}>
          whokno.com
        </span>
      </Rise>
    </div>
    <div style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center" }}>
      <Rise at={44} dy={16}>
        <div style={{ ...display(32, C.green), opacity: 0.5, fontWeight: 600 }}>Free to ask. Free to help.</div>
      </Rise>
    </div>
  </Page>
);

const SCENES: Record<string, React.FC> = { ask: Ask, create: Create, share: Share, travel: Travel, close: Close };

// The beats must tile the whole film with no gap and no overlap. A Sequence with
// a wrong length renders over its neighbour instead of failing, so check here.
{
  let cursor = 0;
  for (const [id, from, to] of BEATS) {
    if (from !== cursor) throw new Error(`beat ${id} starts at ${from}, expected ${cursor}`);
    if (to <= from) throw new Error(`beat ${id} has no length`);
    if (!SCENES[id]) throw new Error(`beat ${id} has no scene`);
    cursor = to;
  }
  if (cursor !== WHOKNO_TOTAL) throw new Error(`beats cover ${cursor} frames, not ${WHOKNO_TOTAL}`);
}

export const WhoknoPromo: React.FC = () => (
  <AbsoluteFill style={{ background: C.cream }}>
    <FontFaces />
    {BEATS.map(([id, from, to]) => {
      const S = SCENES[id];
      return <Sequence key={id} from={from} durationInFrames={to - from}><S /></Sequence>;
    })}
  </AbsoluteFill>
);
