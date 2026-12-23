// Episode 005. A five card countdown, vertical.
//
// The pictures carry the clubs and the type carries the record. Beat
// boundaries are fractions of each line's OWN recorded length, so a re-record
// moves every frame correctly and no frame number is ever typed.
//
// The rail is the thing the owner asked for from the reference channel: the
// five stay on screen the whole way down, the current one lit. It is a
// countdown, not a measured ranking, so it never prints a word like "ranked".
import React from "react";
import { FontFaces } from "../components/Fonts";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, interpolate,
  useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { theme } from "../theme";
import type { Cues } from "../ep3s/cues";
import { ART, RAIL } from "./data";

const INK = "#0B100E";
const CHALK = "#EDF1EC";
const GOLD = theme.colors.gold;
const TERRA = theme.colors.accent;
const DIM = "rgba(237,241,236,.70)";

const SAFE_BOTTOM = 300;
const RAIL_RIGHT = 36;

// The picture sits in a bounded panel on the left, with the rail beside it,
// rather than filling the frame. Panel shapes are chosen per source so a
// landscape photograph is never stretched into a portrait hole.
const PANEL_LEFT = 56;
const PANEL_SLOT = 772;          // width available to the panel
// Panel top varies with the shape, so that picture plus text sits around the
// middle of the frame whichever shape a line uses. A single top left a short
// landscape panel and two lines of type stranded in the upper third.
const BOX: Record<string, { w: number; h: number; top: number }> = {
  wide:   { w: 772, h: 506, top: 466 },
  square: { w: 668, h: 668, top: 396 },
  tall:   { w: 578, h: 764, top: 338 },
};
const boxOf = (box?: string) => BOX[box ?? "wide"];
const panelBottom = (box?: string) => boxOf(box).top + boxOf(box).h;

type Line = { id: string; vo: string; sub: string; screen: string };

/** No dash of any kind may reach a frame. The claims checker enforces this on
 *  the script; this enforces it on anything the renderer composes itself. */
const DASHES = /[-\u2010-\u2015\u2212\u00B7]/;
const clean = (s: string, where: string) => {
  if (DASHES.test(s)) throw new Error(`a dash reached the screen in ${where}: ${s}`);
  return s;
};

/** Slow push, so a still is never actually still. */
const KenBurns: React.FC<{ src: string; focus?: string; len: number }> =
  ({ src, focus, len }) => {
  const f = useCurrentFrame();
  // A gentler push than full bleed needs: the panel is close to the source's
  // own size, so a hard zoom would start throwing away what the panel saved.
  const scale = interpolate(f, [0, len], [1.0, 1.05], { extrapolateRight: "clamp" });
  const drift = interpolate(f, [0, len], [0, -8], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{
        width: "100%", height: "100%", objectFit: "cover",
        objectPosition: focus === "top" ? "50% 22%" : focus === "bottom" ? "50% 80%" : "50% 50%",
        transform: `scale(${scale}) translateY(${drift}px)`,
      }} />
    </AbsoluteFill>
  );
};

/** The same photograph, blurred hard and dimmed, filling the frame behind the
 *  panel. It gives the frame the club's colour without any of the upscaling
 *  being legible, because nothing in a 60px blur reads as soft. */
const Wash: React.FC<{ src: string }> = ({ src }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img src={staticFile(src)} style={{
      width: "116%", height: "116%", marginLeft: "-8%", marginTop: "-8%",
      objectFit: "cover", filter: "blur(60px) saturate(1.25) brightness(.42)",
    }} />
  </AbsoluteFill>
);

/** Pictures for one line, crossfading between them inside the panel, with the
 *  wash behind. Both layers cross-fade together so the colour follows the cut. */
const Shots: React.FC<{ id: string; len: number }> = ({ id, len }) => {
  const f = useCurrentFrame();
  const shots = ART[id]?.shots ?? [];
  if (!shots.length) return null;
  const each = len / shots.length;
  const at = (i: number) => shots.length === 1 ? 1
    : interpolate(f, [i * each - 9, i * each + 6], [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (<>
    {shots.map((sh, i) => (
      <AbsoluteFill key={"w" + sh.src + i} style={{ opacity: at(i) }}>
        <Wash src={sh.src} />
      </AbsoluteFill>
    ))}
    {shots.map((sh, i) => {
      const b = boxOf(sh.box);
      return (
        <div key={sh.src + i} style={{
          position: "absolute", top: b.top,
          left: PANEL_LEFT + Math.round((PANEL_SLOT - b.w) / 2),
          width: b.w, height: b.h, opacity: at(i),
          borderRadius: 18, overflow: "hidden",
          boxShadow: "0 28px 70px rgba(0,0,0,.62)",
        }}>
          <KenBurns src={sh.src} focus={sh.focus} len={len} />
        </div>
      );
    })}
  </>);
};

const Scrim: React.FC = () => (
  <AbsoluteFill style={{
    background: `linear-gradient(180deg, ${INK} 0%, rgba(11,16,14,.42) 13%, rgba(11,16,14,.10) 34%,`
      + ` rgba(11,16,14,.46) 70%, rgba(11,16,14,.93) 86%, ${INK} 100%)`,
  }} />
);

/** The five, always on screen. Once a club has been named its name STAYS, so
 *  the list builds as the countdown runs and a viewer who joined late can see
 *  what has already gone. Only the colour of the number moves: gold on the
 *  club being talked about, chalk on the ones already done, outline on the
 *  ones still to come. A countdown, never a measured ranking, so the rail
 *  carries positions and nothing else. */
const Rail: React.FC<{ active?: number; seen?: number }> = ({ active, seen }) => {
  const floor = seen ?? active;
  return (
    <div style={{
      position: "absolute", right: RAIL_RIGHT, top: 300, display: "flex",
      flexDirection: "column-reverse", gap: 8, alignItems: "flex-end",
    }}>
      {RAIL.map(({ n, club }) => {
        const on = n === active;
        const done = floor !== undefined && n >= floor;
        return (
          <div key={n} style={{
            display: "flex", alignItems: "center", gap: 12, height: 72,
          }}>
            {done && <div style={{
              fontFamily: "Archivo, Inter, sans-serif", fontWeight: 800,
              fontSize: on ? 26 : 22, color: on ? CHALK : "rgba(237,241,236,.66)",
              letterSpacing: ".09em", whiteSpace: "nowrap",
              textShadow: "0 2px 12px rgba(0,0,0,.9)",
            }}>{club}</div>}
            <div style={{
              width: 54, textAlign: "right",
              fontFamily: "Satoshi, Inter, sans-serif", fontWeight: 900,
              fontSize: on ? 70 : 46, lineHeight: 1,
              color: on ? GOLD : done ? CHALK : DIM,
              opacity: on ? 1 : done ? 0.72 : 0.42,
              textShadow: "0 2px 14px rgba(0,0,0,.85)",
            }}>{n}</div>
          </div>
        );
      })}
    </div>
  );
};

/** A club's name card: the position, the club, the league. */
const NameCard: React.FC<{ screen: string; crest?: string; len: number; top: number }> =
  ({ screen, crest, len, top }) => {
  const f = useCurrentFrame();
  const [pos, club, league] = screen.split(" / ");
  const rise = interpolate(f, [0, 14], [60, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const o = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute", left: 64, right: 250, top,
      opacity: o, transform: `translateY(${rise}px)`,
    }}>
      {crest && <Img src={staticFile(crest)} style={{ height: 150, objectFit: "contain", marginBottom: 26 }} />}
      <div style={{
        fontFamily: "Satoshi, Inter, sans-serif", fontWeight: 900, fontSize: 108,
        lineHeight: 1.0, color: CHALK, letterSpacing: "-.02em",
      }}>{clean(club ?? "", "name card")}</div>
      <div style={{
        marginTop: 14, fontFamily: "Archivo, Inter, sans-serif", fontWeight: 700,
        fontSize: 34, letterSpacing: ".12em", color: GOLD,
      }}>{clean(league ?? "", "name card league")}</div>
    </div>
  );
};

/** The record, one fact at a time, each arriving on its own beat. */
const StatBlock: React.FC<{ screen: string; len: number; top: number }> =
  ({ screen, len, top }) => {
  const f = useCurrentFrame();
  const rows = screen.split(" / ").filter(Boolean);
  const first = Math.round(len * 0.06);
  const step = Math.max(8, Math.round((len * 0.62) / Math.max(rows.length, 1)));
  return (
    <div style={{
      position: "absolute", left: 64, right: 250, top,
      display: "flex", flexDirection: "column", gap: 20,
    }}>
      {rows.map((r, i) => {
        const at = first + i * step;
        const o = interpolate(f, [at, at + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const rise = interpolate(f, [at, at + 12], [26, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        const size = r.length > 44 ? 38 : r.length > 30 ? 46 : 56;
        return (
          <div key={i} style={{
            opacity: o, transform: `translateY(${rise}px)`,
            fontFamily: "Archivo, Inter, sans-serif", fontWeight: 700,
            fontSize: size, lineHeight: 1.16, color: CHALK, letterSpacing: ".01em",
            borderLeft: `6px solid ${i === 0 ? GOLD : TERRA}`, paddingLeft: 20,
          }}>{clean(r, "stat block")}</div>
        );
      })}
    </div>
  );
};

/** The opening and the closing question: type alone, no photograph to borrow. */
const TypeCard: React.FC<{ screen: string; len: number; big?: boolean; top?: number }> =
  ({ screen, len, big, top }) => {
  const f = useCurrentFrame();
  const rows = screen.split(" / ").filter(Boolean);
  // With a picture on the frame the question sits under it, aligned with every
  // other card. Centred, it printed across the panel.
  const placed: React.CSSProperties = top === undefined
    ? { justifyContent: "center", alignItems: "center", padding: "0 86px", textAlign: "center" }
    : { position: "absolute", left: 64, right: 250, top, alignItems: "flex-start", textAlign: "left" };
  return (
    <AbsoluteFill style={{ ...placed, display: "flex", flexDirection: "column", gap: top === undefined ? 34 : 14 }}>
      {rows.map((r, i) => {
        const at = i * 11;
        const o = interpolate(f, [at, at + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const s = interpolate(f, [at, at + 16], [0.93, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        return (
          <div key={i} style={{
            opacity: o, transform: `scale(${s})`,
            fontFamily: "Satoshi, Inter, sans-serif", fontWeight: 900,
            fontSize: big ? 96 : r.length > 34 ? 62 : 78, lineHeight: 1.06,
            color: i === rows.length - 1 && rows.length > 1 ? GOLD : CHALK,
            letterSpacing: "-.015em",
          }}>{clean(r, "type card")}</div>
        );
      })}
    </AbsoluteFill>
  );
};

const Watermark: React.FC = () => (
  <div style={{
    position: "absolute", top: "8.2%", width: "100%", textAlign: "center",
    opacity: 0.17, fontFamily: "Satoshi, Inter, sans-serif", fontWeight: 700,
    fontSize: 32, letterSpacing: ".30em", color: CHALK,
  }}>STAT FOR STAT</div>
);

export const makeEp5 = (cues: Cues, lines: Line[], audioDir: string): React.FC => {
  const { AT, LEN, IDS, TOTAL } = cues;
  const BY = Object.fromEntries(lines.map((l) => [l.id, l]));

  // A Sequence with an undefined from/duration renders across the WHOLE
  // composition instead of failing, which is how deleted cards once printed on
  // top of every frame. An unknown id is a build error.
  const F = (id: string) => {
    if (AT[id] === undefined || LEN[id] === undefined)
      throw new Error(`scene "${id}" has no line in ${cues.NAME}`);
    return { from: AT[id], durationInFrames: LEN[id] };
  };
  for (const id of IDS) if (!ART[id]) throw new Error(`no shot list for line "${id}"`);

  return () => {
    const { width } = useVideoConfig();
    return (
      <AbsoluteFill style={{ backgroundColor: INK, fontFamily: "Satoshi, Inter, sans-serif" }}>
        <FontFaces />
        {IDS.map((id) => {
          const len = LEN[id];
          const l = BY[id];
          const art = ART[id];
          const isName = /-name$/.test(id);
          const isType = art.shots.length === 0 || id === "s-close";
          return (
            <Sequence key={id} {...F(id)}>
              <AbsoluteFill>
                <Shots id={id} len={len} />
                <Scrim />
                <Watermark />
                {isName
                  ? <NameCard screen={l.screen} crest={art.crest} len={len}
                      top={panelBottom(art.shots[0]?.box) + 58} />
                  : id === "s-open" || id === "s-these" || id === "s-close"
                    ? <TypeCard screen={l.screen} len={len} big={id === "s-close"}
                        top={art.shots.length ? panelBottom(art.shots[0]?.box) + 58 : undefined} />
                    : <StatBlock screen={l.screen} len={len}
                        top={panelBottom(art.shots[0]?.box) + 58} />}
                <Rail active={art.rail} seen={art.seen} />
              </AbsoluteFill>
            </Sequence>
          );
        })}
        {IDS.map((id) => (
          <Sequence key={"a" + id} {...F(id)}>
            <Audio src={staticFile(`${audioDir}/${id}.wav`)} />
          </Sequence>
        ))}
        {/* The music bed is NOT mixed here. It goes on in post, side chain
            ducked under the voice, which is the owner's spec and what the
            other cuts do. Mixing it in the composition would give a flat bed
            that cannot duck, and would make an audio only remix impossible. */}
      </AbsoluteFill>
    );
  };
};
