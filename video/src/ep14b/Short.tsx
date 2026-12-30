// Episode 014, rebuilt. Two rankings of the same seven keepers: best single
// season, then whole career.
//
// The two lists have to LOOK different or the viewer will think the second one
// is a repeat. Peak cards are chalk and carry a photograph where we hold one;
// career cards are ink and carry nothing but the honours, which also suits a
// list where the point is an accumulation rather than one night.
//
// Photos exist for only six of the nine. Cech, van der Sar and Valdes have none,
// so their cards are built on type. A borrowed face under the wrong name is the
// one mistake this project will not make.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FontFaces } from "../components/Fonts";
import { C, DISPLAY, TIMING, cue, part, Bg, Label, Num, Burst, Watermark, Photo, below } from "./kit";

// Photo calls staticFile itself; wrapping it twice throws.
const P = (n: string) => `ep14/${n}.jpg`;

/** The rank, as a burst with the figure inside it. Centre anchored, both of them. */
const Rank: React.FC<{ n: number; at: number; x?: number; y?: number; r?: number; size?: number; color?: string }> =
({ n, at, x = 540, y = 430, r = 132, size = 160, color = C.gold }) => (
  <>
    <Burst x={x} y={y} r={r} at={at} color={color} />
    <Num to={n} at={at + 3} x={x} y={y} size={size} color={C.ink} />
  </>
);

/** One peak card: rank, season, name, an optional face, then what he did. */
const Peak: React.FC<{
  scene: string; n: number; season: string; name: string; photo?: string;
  top: string; bottom: string; big?: { n: number; label: string };
}> = ({ scene, n, season, name, photo, top, bottom, big }) => {
  const a = cue(scene, "a"), b = cue(scene, "b");
  return (
    <>
      <Bg c="chalk" />
      <Rank n={n} at={a} />
      <Label text={season} x={540} y={640} at={a + 8} size={38} color={C.terra} ink="#fff" />
      <Label text={name} x={540} y={740} at={a + 14} size={62} color={C.ink} ink="#fff" w={960} />
      {photo && <Photo src={P(photo)} w={420} h={540} x={540} y={1430} at={a + 18} from="bottom" />}
      {big && !photo && <>
        <Num to={big.n} at={b} x={540} y={1180} size={big.n > 999 ? 200 : 260} color={C.green} />
        <Label text={big.label} x={540} y={1180 + below(big.n > 999 ? 200 : 260, 32)} at={b + 10}
               size={32} color={C.ink} ink="#fff" w={960} />
      </>}
      <Label text={top} x={540} y={photo ? 1570 : big ? 1520 : 1150} at={b + (big ? 16 : 0)} size={40} color={C.green} ink="#fff" w={960} />
      <Label text={bottom} x={540} y={photo ? 1680 : big ? 1640 : 1300} at={b + (big ? 26 : 10)} size={40} color={C.ink} ink="#fff" w={960} />
      <Watermark />
    </>
  );
};

/** One career card: the honours land first, then the rank and the name. */
const Career: React.FC<{ scene: string; n: number; name: string; lines: string[]; revealAt: number }> =
({ scene, n, name, lines, revealAt }) => {
  const a = cue(scene, "a");
  return (
    <>
      <Bg c="ink" />
      {lines.map((t, i) => (
        <Label key={i} text={t} x={540} y={520 + i * 130} at={a + 6 + i * 14} size={44}
               color={i === 0 ? C.gold : C.chalk} ink={C.ink} w={960} />
      ))}
      <Rank n={n} at={revealAt} y={1230} color={C.terra} />
      <Label text={name} x={540} y={1470} at={revealAt + 10} size={60} color={C.chalk} ink={C.ink} w={960} />
      <Watermark light />
    </>
  );
};

const Hook: React.FC = () => (<>
  <Bg c="green" />
  <Label text="NINE KEEPERS" x={540} y={560} at={cue("s-hook","a")} size={62} color={C.chalk} ink={C.ink} />
  <Label text="ONE ERA" x={540} y={680} at={cue("s-hook","a") + 10} size={62} color={C.gold} ink={C.ink} />
  <Burst x={540} y={1060} r={210} at={cue("s-hook","a") + 22} color={C.chalk} />
  <Num to={12} at={cue("s-hook","a") + 28} x={540} y={1040} size={210} color={C.green} />
  <Label text="CHAMPIONS LEAGUES" x={540} y={1180} at={cue("s-hook","a") + 36} size={30} color={C.ink} ink="#fff" />
  <Label text="RANKED TWICE" x={540} y={1520} at={cue("s-hook","b")} size={52} color={C.terra} ink="#fff" />
  <Watermark light />
</>);

const Ment: React.FC = () => {
  const a = cue("s-ment","a"), b = cue("s-ment","b"), c = cue("s-ment","c"), d = cue("s-ment","d");
  return (<>
    <Bg c="chalk" />
    <Label text="TWO HONOURABLE MENTIONS" x={540} y={400} at={a} size={40} color={C.gold} ink={C.ink} w={960} />
    <Photo src={P("lehmann")} w={300} h={400} x={300} y={960} at={b} from="left" rot={-2} />
    <Label text="JENS LEHMANN" x={790} y={640} at={b + 8} size={34} color={C.ink} ink="#fff" />
    <Num to={853} at={b + 16} x={790} y={800} size={120} color={C.green} />
    <Label text="MINUTES, NO GOALS" x={790} y={800 + below(120, 26)} at={b + 24} size={26} color={C.ink} ink="#fff" />
    <Photo src={P("reina")} w={300} h={400} x={780} y={1520} at={c} from="right" rot={2} />
    <Label text="PEPE REINA" x={290} y={1180} at={c + 6} size={34} color={C.ink} ink="#fff" />
    <Label text="3 GOLDEN GLOVES" x={290} y={1290} at={c + 12} size={30} color={C.terra} ink="#fff" />
    <Label text="20 / 19 / 18" x={290} y={1400} at={c + 18} size={46} color={C.green} ink="#fff" />
    <Label text="NEITHER WON THE BIG ONE" x={540} y={1720} at={d} size={38} color={C.ink} ink="#fff" w={960} />
    <Watermark />
  </>);
};

const Head: React.FC<{ scene: string; top: string; bottom?: string }> = ({ scene, top, bottom }) => (<>
  <Bg c="green" />
  <Label text={top} x={540} y={bottom ? 860 : 940} at={cue(scene,"a")} size={58} color={C.chalk} ink={C.ink} w={980} />
  {bottom && <Label text={bottom} x={540} y={1020} at={cue(scene,"a") + 12} size={58} color={C.gold} ink={C.ink} w={980} />}
  <Watermark light />
</>);

const Debate: React.FC = () => {
  const a = cue("s-debate","a"), b = cue("s-debate","b"), c = cue("s-debate","c");
  return (<>
    <Bg c="chalk" />
    <Label text="THE ONE EVERYBODY" x={540} y={360} at={a} size={46} color={C.ink} ink="#fff" w={960} />
    <Label text="ARGUES ABOUT" x={540} y={470} at={a + 10} size={46} color={C.terra} ink="#fff" w={960} />
    <Photo src={P("buffon")} w={400} h={520} x={540} y={1100} at={b} from="bottom" />
    <Label text="BUFFON" x={540} y={1280} at={b + 8} size={52} color={C.ink} ink="#fff" />
    <Num to={10} at={b + 16} x={330} y={1450} size={130} color={C.green} />
    <Label text="LEAGUE TITLES" x={330} y={1450 + below(130, 26)} at={b + 24} size={26} color={C.ink} ink="#fff" />
    <Num to={3} at={b + 22} x={760} y={1450} size={130} color={C.green} />
    <Label text="TIMES RANKED FIRST" x={760} y={1450 + below(130, 26)} at={b + 30} size={26} color={C.ink} ink="#fff" />
    <Rank n={2} at={c + 6} y={1760} r={110} size={130} color={C.terra} />
    <Watermark />
  </>);
};

const Winner: React.FC = () => {
  const a = cue("s-c1","a"), b = cue("s-c1","b");
  return (<>
    <Bg c="ink" />
    <Label text="3 CHAMPIONS LEAGUES" x={540} y={420} at={a} size={44} color={C.gold} ink={C.ink} w={980} />
    <Label text="5 SPANISH TITLES" x={540} y={540} at={a + 12} size={44} color={C.chalk} ink={C.ink} w={980} />
    <Label text="A WORLD CUP AND 2 EUROS" x={540} y={660} at={a + 24} size={44} color={C.chalk} ink={C.ink} w={980} />
    <Photo src={P("casillas")} w={440} h={560} x={540} y={1270} at={a + 34} from="bottom" />
    <Rank n={1} at={b} y={1480} r={120} size={150} />
    <Label text="IKER CASILLAS" x={540} y={1710} at={b + 10} size={56} color={C.chalk} ink={C.ink} w={980} />
    <Watermark light />
  </>);
};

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
  ["s-p7", () => <Peak scene="s-p7" n={7} season="2010/11" name="VICTOR VALDES"
                       top="THE ZAMORA TROPHY" bottom="LA LIGA AND EUROPE" />],
  ["s-p6", () => <Peak scene="s-p6" n={6} season="2003/04" name="DIDA" photo="dida"
                       top="16 CLEAN SHEETS" bottom="25 CONCEDED" />],
  ["s-p5", () => <Peak scene="s-p5" n={5} season="2009/10" name="JULIO CESAR" photo="juliocesar"
                       top="THE TREBLE" bottom="BEST GOALKEEPER IN EUROPE" />],
  ["s-p4", () => <Peak scene="s-p4" n={4} season="2007/08" name="IKER CASILLAS" photo="casillas"
                       top="32 CONCEDED IN 36" bottom="THE ZAMORA, AND THE TITLE" />],
  ["s-p3", () => <Peak scene="s-p3" n={3} season="2015/16" name="GIANLUIGI BUFFON" photo="buffon"
                       top="974 MINUTES UNBEATEN" bottom="A SERIE A RECORD" />],
  ["s-p2", () => <Peak scene="s-p2" n={2} season="2008/09" name="EDWIN VAN DER SAR"
                       big={{ n: 1311, label: "MINUTES UNBEATEN" }}
                       top="A LEAGUE SEASON" bottom="A WORLD RECORD" />],
  ["s-p1", () => <Peak scene="s-p1" n={1} season="2004/05" name="PETR CECH"
                       big={{ n: 24, label: "CLEAN SHEETS" }}
                       top="IN ONE SEASON" bottom="STILL THE RECORD" />],
  ["s-carhead", () => <Head scene="s-carhead" top="SECOND LIST" bottom="THE WHOLE CAREER" />],
  ["s-c7", () => <Career scene="s-c7" n={7} name="DIDA" revealAt={part("s-c7","a",0.62)}
                         lines={["2 CHAMPIONS LEAGUES", "THE LIBERTADORES", "A WORLD CUP"]} />],
  ["s-c6", () => <Career scene="s-c6" n={6} name="JULIO CESAR" revealAt={part("s-c6","a",0.62)}
                         lines={["1 CHAMPIONS LEAGUE", "5 ITALIAN TITLES IN A ROW", "A TREBLE"]} />],
  ["s-c5", () => <Career scene="s-c5" n={5} name="VAN DER SAR" revealAt={part("s-c5","a",0.62)}
                         lines={["2 EUROPEAN CUPS", "13 YEARS APART", "4 PREMIER LEAGUES"]} />],
  ["s-c4", () => <Career scene="s-c4" n={4} name="VICTOR VALDES" revealAt={cue("s-c4","b")}
                         lines={["3 CHAMPIONS LEAGUES", "6 SPANISH TITLES", "5 ZAMORA TROPHIES"]} />],
  ["s-c3", () => <Career scene="s-c3" n={3} name="PETR CECH" revealAt={cue("s-c3","b")}
                         lines={["1 CHAMPIONS LEAGUE", "4 PREMIER LEAGUES", "RECORDS THAT STILL STAND"]} />],
  ["s-debate", Debate],
  ["s-c1", Winner],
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

export const EP14B_TOTAL = AT["s-close"][0] + AT["s-close"][1];
if (EP14B_TOTAL > 5400)
  throw new Error(`${EP14B_TOTAL} frames is over three minutes; YouTube will not treat it as a Short`);

export const Ep14bShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.ink, fontFamily: DISPLAY }}>
    <FontFaces />
    {SCENES.map(([id, Comp]) => (
      <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]}>
        <Comp />
        <Audio src={staticFile(`audio-ep14b/${id}.wav`)} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={EP14B_TOTAL}>
      <Audio src={staticFile("music/bed.mp3")} volume={0.1} loop />
    </Sequence>
  </AbsoluteFill>
);
