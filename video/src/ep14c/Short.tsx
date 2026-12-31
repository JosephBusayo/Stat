// Episode 014, third cut. Top five, ranked twice: best single season, then whole
// career, and the career list ranked on record rather than on trophies.
//
// Peak cards are chalk, career cards are ink, so the viewer can see at a glance
// that the second list is a new list and not a repeat.
//
// Eight of the nine keepers have a photograph. Cech's supplied file carries a
// dreamstime watermark, so it is set aside and both of his cards run on the
// figures instead, which suits him: his case IS the records.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FontFaces } from "../components/Fonts";
import { C, DISPLAY, TIMING, cue, part, Bg, Label, Num, Burst, Watermark, Photo, below } from "./kit";

const P = (n: string) => `ep14/${n}.jpg`;   // Photo calls staticFile itself

const Rank: React.FC<{ n: number; at: number; x?: number; y?: number; r?: number; size?: number; color?: string }> =
({ n, at, x = 540, y = 400, r = 128, size = 155, color = C.gold }) => (
  <>
    <Burst x={x} y={y} r={r} at={at} color={color} />
    <Num to={n} at={at + 3} x={x} y={y} size={size} color={C.ink} />
  </>
);

/** A peak card: rank, season, name, a large face where we hold one, then what he did. */
const Peak: React.FC<{
  scene: string; n: number; season: string; name: string; photo?: string;
  top: string; bottom: string; big?: { n: number; label: string };
}> = ({ scene, n, season, name, photo, top, bottom, big }) => {
  const a = cue(scene, "a"), b = cue(scene, "b");
  return (
    <>
      <Bg c="chalk" />
      <Rank n={n} at={a} />
      <Label text={season} x={540} y={600} at={a + 8} size={38} color={C.terra} ink="#fff" />
      <Label text={name} x={540} y={700} at={a + 14} size={58} color={C.ink} ink="#fff" w={980} />
      {/* y is the panel's BOTTOM edge, not its centre. See photoBottom in the kit. */}
      {photo && <Photo src={P(photo)} w={520} h={660} x={540} y={1420} at={a + 18} from="bottom" />}
      {big && !photo && <>
        <Num to={big.n} at={b} x={540} y={1120} size={big.n > 99 ? 215 : 280} color={C.green} />
        <Label text={big.label} x={540} y={1120 + below(big.n > 99 ? 215 : 280, 32)} at={b + 10}
               size={32} color={C.ink} ink="#fff" w={980} />
      </>}
      <Label text={top} x={540} y={photo ? 1570 : 1480} at={b + (big ? 18 : 0)} size={38} color={C.green} ink="#fff" w={980} />
      <Label text={bottom} x={540} y={photo ? 1690 : 1610} at={b + (big ? 28 : 10)} size={38} color={C.ink} ink="#fff" w={980} />
      <Watermark />
    </>
  );
};

/** A career card: the record lands first, then the rank and the name. */
const Career: React.FC<{
  scene: string; n: number; name: string; lines: string[]; revealAt: number;
  photo?: string; big?: { n: number; label: string }; coda?: { at: number; lines: string[] };
}> = ({ scene, n, name, lines, revealAt, photo, big, coda }) => {
  const a = cue(scene, "a");
  // A coda needs room between the picture and the rank burst. Burst is centre
  // anchored at r=112, so its top is revealY - 112: size the picture to that gap,
  // never the other way round.
  const photoH = coda ? 540 : 610;
  const photoY = coda ? 1230 : 1290;
  const rankY = photo ? (coda ? 1530 : 1520) : 1420;
  const nameY = photo ? (coda ? 1750 : 1740) : 1650;
  return (
    <>
      <Bg c="ink" />
      {lines.map((t, i) => (
        <Label key={i} text={t} x={540} y={330 + i * 112} at={a + 6 + i * 12} size={40}
               color={i === 0 ? C.gold : C.chalk} ink={C.ink} w={980} />
      ))}
      {photo && <Photo src={P(photo)} w={480} h={photoH} x={540} y={photoY} at={a + 14} from="bottom" />}
      {big && !photo && <>
        <Num to={big.n} at={a + 16} x={540} y={900} size={220} color={C.gold} />
        <Label text={big.label} x={540} y={900 + below(220, 30)} at={a + 26} size={30} color={C.chalk} ink={C.ink} w={980} />
      </>}
      {coda && coda.lines.map((t, i) => (
        <Label key={`k${i}`} text={t} x={540} y={(photo ? 1340 : 1230) + i * 92} at={coda.at + i * 10}
               size={34} color={i === 0 ? C.terra : C.chalk} ink={i === 0 ? "#fff" : C.ink} w={980} />
      ))}
      <Rank n={n} at={revealAt} y={rankY} r={112} size={135} color={C.terra} />
      <Label text={name} x={540} y={nameY} at={revealAt + 10} size={54} color={C.chalk} ink={C.ink} w={980} />
      <Watermark light />
    </>
  );
};

const Hook: React.FC = () => (<>
  <Bg c="green" />
  <Label text="2000 TO 2015" x={540} y={660} at={cue("s-hook","a")} size={76} color={C.gold} ink={C.ink} w={980} />
  <Label text="ONE OF THE GREATEST ERAS" x={540} y={820} at={cue("s-hook","a") + 16} size={38} color={C.chalk} ink={C.ink} w={980} />
  <Label text="OF GOALKEEPING" x={540} y={920} at={cue("s-hook","a") + 24} size={38} color={C.chalk} ink={C.ink} w={980} />
  <Label text="MY TOP FIVE" x={540} y={1260} at={cue("s-hook","b")} size={62} color={C.chalk} ink={C.ink} w={980} />
  <Label text="RANKED TWICE" x={540} y={1400} at={cue("s-hook","b") + 14} size={52} color={C.terra} ink="#fff" w={980} />
  <Watermark light />
</>);

/** All four held back on one screen, as the owner asked, each with one line. */
const Ment: React.FC = () => {
  const a = cue("s-ment","a"), b = cue("s-ment","b"), c = cue("s-ment","c"), d = cue("s-ment","d");
  const col = [300, 780];
  const who: [string, string, string, number, number][] = [
    ["lehmann", "JENS LEHMANN", "853 MINUTES IN EUROPE", col[0], b],
    ["reina", "PEPE REINA", "3 GOLDEN GLOVES", col[1], c],
    ["juliocesar", "JULIO CESAR", "A TREBLE", col[0], c + 10],
    ["valdes", "VICTOR VALDES", "5 ZAMORA TROPHIES", col[1], d],
  ];
  return (<>
    <Bg c="chalk" />
    <Label text="FOUR HONOURABLE MENTIONS" x={540} y={330} at={a} size={38} color={C.gold} ink={C.ink} w={980} />
    {who.map(([img, name, note, x, at], i) => {
      const row = i < 2 ? 0 : 1;
      return (
        <React.Fragment key={img}>
          <Photo src={P(img)} w={310} h={390} x={x} y={row === 0 ? 940 : 1535} at={at} rot={i % 2 ? 2 : -2}
                 from={x === col[0] ? "left" : "right"} />
          <Label text={name} x={x} y={row === 0 ? 1015 : 1610} at={at + 8} size={28} color={C.ink} ink="#fff" w={440} />
          <Label text={note} x={x} y={row === 0 ? 1090 : 1685} at={at + 14} size={25} color={C.green} ink="#fff" w={440} />
        </React.Fragment>
      );
    })}
    <Watermark />
  </>);
};

const Head: React.FC<{ scene: string; top: string; bottom?: string; second?: string }> =
({ scene, top, bottom, second }) => (<>
  <Bg c="green" />
  <Label text={top} x={540} y={760} at={cue(scene,"a")} size={58} color={C.chalk} ink={C.ink} w={980} />
  {bottom && <Label text={bottom} x={540} y={890} at={cue(scene,"a") + 12} size={58} color={C.gold} ink={C.ink} w={980} />}
  {second && <>
    <Label text="CLUB AND COUNTRY" x={540} y={1180} at={cue(scene,"b")} size={44} color={C.gold} ink={C.ink} w={980} />
    <Label text="WHAT THEY WON" x={540} y={1300} at={cue(scene,"b") + 10} size={40} color={C.chalk} ink={C.ink} w={980} />
    <Label text="AND HOW THEY PLAYED" x={540} y={1410} at={cue(scene,"b") + 18} size={40} color={C.terra} ink="#fff" w={980} />
  </>}
  <Watermark light />
</>);


const Close: React.FC = () => (<>
  <Bg c="green" />
  <Label text="WHAT SHOULD I" x={540} y={900} at={cue("s-close","a")} size={56} color={C.chalk} ink={C.ink} w={980} />
  <Label text="MAKE NEXT?" x={540} y={1020} at={cue("s-close","a") + 12} size={56} color={C.gold} ink={C.ink} w={980} />
  <Watermark light />
</>);

const SCENES: [string, React.FC][] = [
  ["s-hook", Hook],
  ["s-ment", Ment],
  ["s-peakhead", () => <Head scene="s-peakhead" top="PEAK FOR PEAK" />],
  ["s-p5", () => <Peak scene="s-p5" n={5} season="2003/04" name="DIDA" photo="dida"
                       top="16 CLEAN SHEETS" bottom="ONLY 25 GOALS LET IN" />],
  ["s-p4", () => <Peak scene="s-p4" n={4} season="2007/08" name="IKER CASILLAS" photo="casillas"
                       top="ONLY 32 GOALS LET IN" bottom="BEST RECORD IN SPAIN" />],
  ["s-p3", () => <Peak scene="s-p3" n={3} season="2015/16" name="GIANLUIGI BUFFON" photo="buffon"
                       top="974 MINUTES" bottom="WITHOUT LETTING ONE IN" />],
  ["s-p2", () => <Peak scene="s-p2" n={2} season="2008/09" name="EDWIN VAN DER SAR" photo="vandersar"
                       top="1311 MINUTES UNBEATEN" bottom="A WORLD RECORD" />],
  ["s-p1", () => <Peak scene="s-p1" n={1} season="2004/05" name="PETR CECH"
                       big={{ n: 24, label: "CLEAN SHEETS IN ONE SEASON" }}
                       top="TWENTY YEARS ON" bottom="STILL THE RECORD" />],
  ["s-carhead", () => <Head scene="s-carhead" top="NOW THE" bottom="WHOLE CAREER" second="y" />],
  ["s-c5", () => <Career scene="s-c5" n={5} name="DIDA" photo="dida" revealAt={part("s-c5","a",0.74)}
                         lines={["2 CHAMPIONS LEAGUES", "A WORLD CUP", "NO MAN HAS WON MORE CONFEDERATIONS CUPS"]} />],
  ["s-c4", () => <Career scene="s-c4" n={4} name="PETR CECH" revealAt={part("s-c4","b",0.55)}
                         big={{ n: 202, label: "PREMIER LEAGUE CLEAN SHEETS" }}
                         lines={["STILL THE RECORD"]}
                         coda={{ at: cue("s-c4","b"), lines: ["BUT NOTHING WITH HIS COUNTRY"] }} />],
  ["s-c3", () => <Career scene="s-c3" n={3} name="EDWIN VAN DER SAR" photo="vandersar" revealAt={part("s-c3","b",0.5)}
                         lines={["2 EUROPEAN CUPS, 13 YEARS APART", "4 PREMIER LEAGUES", "1311 MINUTES, A WORLD RECORD"]}
                         coda={{ at: cue("s-c3","b"), lines: ["HE EVEN SCORED A PENALTY"] }} />],
  ["s-c2", () => <Career scene="s-c2" n={2} name="GIANLUIGI BUFFON" photo="buffon" revealAt={cue("s-c2","c")}
                         lines={["10 LEAGUE TITLES", "A WORLD CUP", "A RECORD 5 WORLD CUPS CALLED UP"]}
                         coda={{ at: cue("s-c2","b"), lines: ["30 PENALTIES SAVED", "40 CLEAN SHEETS IN EUROPE"] }} />],
  ["s-c1", () => <Career scene="s-c1" n={1} name="IKER CASILLAS" photo="casillas" revealAt={cue("s-c1","b")}
                         lines={["43 CLEAN SHEETS IN EUROPE", "THE MOST EVER FOR SPAIN", "6 STRAIGHT TEAMS OF THE YEAR"]} />],
  ["s-close", Close],
];

const AT: Record<string, [number, number]> = {};
{
  let f = 0;
  for (const [id] of SCENES) {
    const t = TIMING[id];
    // A Sequence with an undefined `from` renders across the WHOLE composition
    // instead of failing, printing one scene over every other. So this throws.
    if (!t) throw new Error(`no timing for scene ${id}`);
    AT[id] = [f, Math.round(t.dur * 30)];
    f += AT[id][1];
  }
  for (const k of Object.keys(TIMING))
    if (!AT[k]) throw new Error(`timing holds scene ${k} that the composition never renders`);
}
AT["s-close"][1] += 30;

export const EP14C_TOTAL = AT["s-close"][0] + AT["s-close"][1];
if (EP14C_TOTAL > 5400)
  throw new Error(`${EP14C_TOTAL} frames is over three minutes; YouTube will not treat it as a Short`);

export const Ep14cShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink, fontFamily: DISPLAY }}>
    <FontFaces />
    {SCENES.map(([id, Comp]) => (
      <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]}>
        <Comp />
        <Audio src={staticFile(`audio-ep14c/${id}.wav`)} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={EP14C_TOTAL}>
      <Audio src={staticFile("music/bed.mp3")} volume={0.1} loop />
    </Sequence>
  </AbsoluteFill>
);
