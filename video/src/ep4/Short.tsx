// Episode 004, vertical cut for YouTube Shorts.
//
// Not a crop of the landscape episode. A 16:9 frame cropped to 9:16 loses two
// thirds of its width, which is where every chart and every side-by-side lives,
// so this is laid out portrait-native: one idea per frame, stacked, big.
//
// The safe band matters. YouTube's own interface sits over the bottom of a
// Short (title, channel, description) and down the right edge (the buttons).
// Everything that has to be read lives between SAFE_TOP and SAFE_BOTTOM.
import React from "react";
import { FontFaces } from "../components/Fonts";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, interpolate, spring,
  useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { AT, LEN, TOTAL, SPOKEN_FRAMES } from "./short-cues";
import { FERGUSON_PCT, BEST_SINCE, GAP, SEASONS_SINCE, PERMANENT, MANAGERS,
  FEE_ROWS, FEE_SUM, LEADERSHIP, ASHWORTH_DAYS, SINCE, ord, WORST } from "./data";

const INK = "#0B100E";
const CHALK = "#EDF1EC";
const DIM = "rgba(237,241,236,.62)";
const SAFE_TOP = 300;
const SAFE_BOTTOM = 430;   // the Shorts interface sits below this

const F = (id: string) => ({ from: AT[id], durationInFrames: LEN[id] });
const Scene: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <Sequence {...F(id)} name={id}>{children}</Sequence>
);

const Voice: React.FC = () => (
  <>{Object.keys(LEN).map((id) => (
    <Sequence key={id} {...F(id)}><Audio src={staticFile(`audio-ep4s/${id}.wav`)} /></Sequence>
  ))}</>
);

/** The readable band, vertically centred within it. */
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

/** A photograph always names its subject. Same rule as the landscape cut, same
 *  reason: a frame that shows a face and does not say whose invites the viewer
 *  to supply the wrong one. */
const Shot: React.FC<{ src: string; name: string; focus?: string; dim?: number }> =
({ src, name, focus = "50% 26%", dim = 0.5 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%",
          objectFit: "cover", objectPosition: focus,
          transform: `scale(${1.04 + f * 0.00018})` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background:
        `linear-gradient(180deg, rgba(11,16,14,${dim + 0.2}) 0%, rgba(11,16,14,${dim}) 34%, rgba(11,16,14,${dim + 0.34}) 100%)` }} />
      <div style={{ position: "absolute", top: 196, left: 0, right: 0, textAlign: "center",
        fontSize: 30, letterSpacing: ".16em", textTransform: "uppercase",
        color: "rgba(237,241,236,.8)" }}>{name}</div>
    </AbsoluteFill>
  );
};

const Head: React.FC<{ lines: string[]; size?: number; hero?: number; delay?: number }> =
({ lines, size = 96, hero = -1, delay = 0 }) => {
  const longest = Math.max(...lines.map((l) => l.length), 1);
  const fit = Math.min(size, 952 / (longest * 0.52));
  return (
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: fit,
      lineHeight: 1.04, letterSpacing: "-.035em", color: CHALK }}>
      {lines.map((l, i) => (
        <Fade key={l} delay={delay + i * 12}>
          <div style={{ color: i === hero ? theme.colors.gold : CHALK }}>{l}</div>
        </Fade>
      ))}
    </div>
  );
};

const Figure: React.FC<{ n: string; unit?: string; colour?: string; delay?: number;
  size?: number }> = ({ n, unit, colour = CHALK, delay = 0, size = 260 }) => (
  <Fade delay={delay}>
    <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: size,
      lineHeight: .92, letterSpacing: "-.055em", color: colour }}>{n}</div>
    {unit && <div style={{ fontSize: 42, letterSpacing: ".16em", textTransform: "uppercase",
      color: DIM, marginTop: 18 }}>{unit}</div>}
  </Fade>
);

const Say: React.FC<{ children: React.ReactNode; delay?: number; colour?: string }> =
({ children, delay = 60, colour = CHALK }) => (
  <Fade delay={delay}>
    <div style={{ fontSize: 44, lineHeight: 1.4, color: colour, marginTop: 36 }}>{children}</div>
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

// The thirteen, in the order they sat in the chair.
const FACE: Record<string, string> = {
  "David Moyes": "moyes", "Ryan Giggs": "giggs", "Louis van Gaal": "van-gaal",
  "Jose Mourinho": "mourinho-united", "José Mourinho": "mourinho-united",
  "Ole Gunnar Solskjaer": "solskjaer", "Ole Gunnar Solskjær": "solskjaer",
  "Michael Carrick": "carrick", "Ralf Rangnick": "rangnick", "Erik ten Hag": "ten-hag",
  "Ruud van Nistelrooy": "van-nistelrooy", "Ruben Amorim": "amorim",
  "Rúben Amorim": "amorim", "Darren Fletcher": "fletcher",
  "Mauricio Pochettino": "pochettino",
};
const EXT: Record<string, string> = { "van-gaal": "avif", "ten-hag": "avif",
  "solskjaer": "webp" };
const facePath = (slug: string) => `players/ep004/${slug}.${EXT[slug] ?? "jpg"}`;

const WORST_FINISH = ord(WORST[8]);

export const Ep4Short: React.FC = () => (
  <AbsoluteFill style={{ background: INK, fontFamily: theme.fonts.body }}>
    <FontFaces />
    <Voice />
    <Mark />

    <Scene id="s2-since">
      <Band>
        <Figure n={String(SEASONS_SINCE)} unit="seasons" colour={theme.colors.gold} delay={4} />
        <Say>No league title in any of them.</Say>
      </Band>
    </Scene>

    <Scene id="s2-bad">
      <Band>
        <Head lines={["THE FLOOR", "KEEPS DROPPING."]} size={92} />
        <div style={{ display: "flex", gap: 90, marginTop: 64, alignItems: "flex-start" }}>
          <Fade delay={60}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 150,
              color: DIM, lineHeight: 1 }}>8th</div>
            <div style={{ fontSize: 30, color: DIM, marginTop: 14, letterSpacing: ".12em",
              textTransform: "uppercase" }}>one year</div>
          </Fade>
          <Fade delay={104}>
            <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 150,
              color: theme.colors.accent, lineHeight: 1 }}>{WORST_FINISH}th</div>
            <div style={{ fontSize: 30, color: DIM, marginTop: 14, letterSpacing: ".12em",
              textTransform: "uppercase" }}>{WORST[7]} points</div>
          </Fade>
        </div>
      </Band>
    </Scene>

    <Scene id="s2-now">
      <Shot src="players/ep004/city-defeat.jpg" name="Old Trafford" focus="58% 34%" dim={0.58} />
      <Band>
        <Figure n="11" unit="games without a win" colour={theme.colors.accent} delay={10} />
        <Say delay={80}>The longest run in the division.</Say>
      </Band>
    </Scene>

    <Scene id="s3-title">
      <Band><Head lines={["SO WHAT IS", "ACTUALLY", "WRONG?"]} size={130} hero={2} /></Band>
    </Scene>

    <Scene id="s4-open">
      <Band><Head lines={["THEY KEEP", "CHANGING THE", "MANAGER."]} size={112} hero={2} /></Band>
    </Scene>

    <Scene id="s4-churn">
      <div style={{ position: "absolute", top: 262, height: 1020, left: 54, right: 54,
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(5, minmax(0, 1fr))", gap: 10 }}>
        {MANAGERS.map((m, i) => {
          const slug = FACE[m.name];
          return (
            <Fade key={m.name} delay={2 + i * 5} style={{ height: "100%" }}>
              <div style={{ position: "relative", width: "100%", height: "100%",
                overflow: "hidden", borderRadius: 6, background: "#121A17" }}>
                {slug && <Img src={staticFile(facePath(slug))} style={{ width: "100%",
                  height: "100%", objectFit: "cover", objectPosition: "50% 18%",
                  filter: "grayscale(1) contrast(1.1) brightness(1.12)" }} />}
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0,
                  padding: "26px 8px 8px", fontSize: 21, color: CHALK, textAlign: "center",
                  background: "linear-gradient(180deg,transparent,rgba(11,16,14,.92))" }}>
                  {(m.name.match(/((?:van |ten |de )?[^ ]+)$/)![1])}
                </div>
              </div>
            </Fade>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1320,
        textAlign: "center" }}>
        <Fade delay={78}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 62,
            color: theme.colors.gold }}>{MANAGERS.length} men in that chair</div>
          <div style={{ fontSize: 32, color: DIM, marginTop: 10 }}>
            {PERMANENT.permanent} permanent / {PERMANENT.caretaker_or_interim} caretaker
          </div>
        </Fade>
      </div>
    </Scene>

    <Scene id="s4-but">
      <Band>
        <Head lines={["BUT THAT IS", "NOT WHY", "THEY ARE BAD."]} size={112} hero={2} />
      </Band>
    </Scene>

    <Scene id="s4-fergie">
      <Shot src="players/ep004/ferguson.jpg" name="Alex Ferguson" focus="50% 22%" dim={0.56} />
      <Band>
        <Figure n={FERGUSON_PCT.toFixed(1)} unit="% of matches won" colour={theme.colors.gold}
          delay={6} size={230} />
      </Band>
    </Scene>

    <Scene id="s4-mourinho">
      <Shot src="players/ep004/mourinho-united.jpg" name={BEST_SINCE.name} focus="50% 28%" dim={0.56} />
      <Band>
        <Figure n={BEST_SINCE.win_pct.toFixed(1)} unit="% / best since" delay={6} size={230} />
      </Band>
    </Scene>

    <Scene id="s4-gap">
      <Band>
        <Fade delay={4}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 150,
            color: theme.colors.gold, lineHeight: 1 }}>{FERGUSON_PCT.toFixed(1)}</div>
          <div style={{ fontSize: 32, color: DIM, letterSpacing: ".14em",
            textTransform: "uppercase" }}>Ferguson</div>
        </Fade>
        <Fade delay={46}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 150,
            color: CHALK, lineHeight: 1, marginTop: 30 }}>{BEST_SINCE.win_pct.toFixed(1)}</div>
          <div style={{ fontSize: 32, color: DIM, letterSpacing: ".14em",
            textTransform: "uppercase" }}>Mourinho</div>
        </Fade>
        <Fade delay={104}>
          <div style={{ fontSize: 52, color: theme.colors.accent, marginTop: 50,
            fontFamily: theme.fonts.display, fontWeight: 700 }}>
            {GAP} points between them
          </div>
        </Fade>
      </Band>
    </Scene>

    <Scene id="s4-cause">
      <Shot src="players/ep004/mourinho-intense.jpg" name="Sacked, December 2018"
        focus="50% 24%" dim={0.52} />
      <Band><Head lines={["SACKED", "ANYWAY."]} size={150} hero={1} /></Band>
    </Scene>

    <Scene id="s4-neville">
      <Shot src="players/ep004/gary-neville.webp" name="Gary Neville" focus="50% 22%" dim={0.62} />
      <Band>
        <Fade delay={6}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 62,
            lineHeight: 1.26, color: CHALK, letterSpacing: "-.02em" }}>
            “You can keep changing the manager and thinking that's going to be the answer.
            <span style={{ color: theme.colors.gold }}> It isn't.”</span>
          </div>
        </Fade>
      </Band>
    </Scene>

    <Scene id="s6-graveyard">
      <Band>
        <Head lines={["“A GRAVEYARD", "FOR", "FOOTBALLERS.”"]} size={112} hero={2} />
        <Say delay={86} colour={DIM}>Gary Neville</Say>
      </Band>
    </Scene>

    <Scene id="s6-ten">
      <div style={{ position: "absolute", top: 300, height: 1140, left: 64, right: 64,
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "repeat(5, minmax(0, 1fr))", gap: 14 }}>
        {FEE_ROWS.map((r, i) => (
          <Fade key={r[1]} delay={4 + i * 7} style={{ height: "100%" }}>
            <div style={{ border: "2px solid rgba(237,241,236,.17)", borderRadius: 8,
              height: "100%", display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 52,
                color: theme.colors.gold, letterSpacing: "-.03em" }}>£{r[3]}m</div>
              <div style={{ fontSize: 28, color: CHALK, marginTop: 6 }}>{r[1]}</div>
            </div>
          </Fade>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 206,
        textAlign: "center", fontSize: 32, letterSpacing: ".14em", textTransform: "uppercase",
        color: DIM }}>The ten biggest fees in their history</div>
    </Scene>

    <Scene id="s6-allten">
      <Band>
        <Figure n={`£${FEE_SUM}m`} colour={theme.colors.gold} delay={6} size={170} />
        <Say delay={70}>All ten bought after Ferguson left.</Say>
        <Say delay={110} colour={theme.colors.accent}>Not one has won a league title here.</Say>
      </Band>
    </Scene>

    <Scene id="s6-cies">
      <Band>
        <div style={{ fontSize: 32, letterSpacing: ".14em", textTransform: "uppercase",
          color: DIM, marginBottom: 26 }}>Transfer deficit, the decade to 2024</div>
        <Figure n="€1.304bn" colour={theme.colors.accent} delay={10} size={150} />
        <Say delay={80}>The worst of any club in world football.</Say>
      </Band>
    </Scene>

    <Scene id="sx-tried">
      <Band><Head lines={["THEY DID", "TRY TO", "FIX IT."]} size={128} hero={2} /></Band>
    </Scene>

    <Scene id="s7-berrada">
      <Shot src="players/ep004/berrada.jpg" name={LEADERSHIP.berrada.name} focus="50% 30%" dim={0.54} />
      <Band>
        <Head lines={["CHIEF", "EXECUTIVE."]} size={112} />
        <Say delay={80}>Straight out of Manchester City.</Say>
      </Band>
    </Scene>

    <Scene id="s7-ashworth">
      <Shot src="players/ep004/ashworth.jpg" name={LEADERSHIP.ashworth.name} focus="50% 24%" dim={0.54} />
      <Band>
        <Head lines={["SPORTING", "DIRECTOR."]} size={104} />
        <Say delay={80}>Out of Newcastle. About as good as it gets.</Say>
      </Band>
    </Scene>

    <Scene id="s7-160">
      <Shot src="players/ep004/ashworth.jpg" name={LEADERSHIP.ashworth.name} focus="50% 24%" dim={0.72} />
      <Band>
        <Fade delay={4}>
          <div style={{ fontSize: 36, color: DIM }}>1 July 2024 to 8 December 2024</div>
        </Fade>
        <div style={{ marginTop: 20 }}>
          <Figure n={String(ASHWORTH_DAYS)} unit="days" colour={theme.colors.accent} delay={40} />
        </div>
      </Band>
    </Scene>

    <Scene id="s7-point">
      <Band><Head lines={["THEY BUILT IT.", "THEN THEY", "CHURNED IT."]} size={100} hero={2} /></Band>
    </Scene>

    <Scene id="s9-finish">
      <Band><Head lines={["NOBODY HERE", "IS ALLOWED", "TO FINISH", "ANYTHING."]} size={110} hero={3} /></Band>
    </Scene>

    <Scene id="s9-contrast">
      <Band>
        <Fade delay={4}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 190,
            color: theme.colors.gold, lineHeight: 1 }}>26</div>
          <div style={{ fontSize: 34, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM }}>years / Ferguson</div>
        </Fade>
        <Fade delay={64}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 190,
            color: theme.colors.accent, lineHeight: 1, marginTop: 44 }}>{ASHWORTH_DAYS}</div>
          <div style={{ fontSize: 34, letterSpacing: ".16em", textTransform: "uppercase",
            color: DIM }}>days / {LEADERSHIP.ashworth.name}</div>
        </Fade>
      </Band>
    </Scene>

    <Scene id="s10-ask">
      <Band><Head lines={["WHAT DO", "YOU THINK", "THEY SHOULD DO?"]} size={108} hero={2} /></Band>
    </Scene>

    <Scene id="s10-next">
      <Band>
        <Head lines={["AND WHAT", "SHOULD I", "MAKE NEXT?"]} size={112} hero={2} />
        <Say delay={90}>Drop it in the comments.</Say>
      </Band>
    </Scene>

    {/* One second of tail, not a held card: in the feed a held card is dead air
        that costs watch-through. */}
    <Sequence from={SPOKEN_FRAMES} durationInFrames={TOTAL - SPOKEN_FRAMES}>
      <AbsoluteFill style={{ background: INK }} />
    </Sequence>
  </AbsoluteFill>
);
