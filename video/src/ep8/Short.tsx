// Episode 008. Why Real Madrid could not beat prime Barcelona.
//
// Real Madrid are ALWAYS left, on chalk white. Barcelona are ALWAYS right, on
// blue, with the tear between them in garnet. Both clubs' real colours, and a
// white half against a blue one is the only split of the two that stays legible
// at the size this is watched.
//
// Kroos and Modric must never appear before the k-answer scene: they arrived in
// 2014 and 2012, and the passage before that is Guardiola's Barcelona against
// Ronaldo's first Madrid side. The claims checker enforces it in the script;
// the shot list has to respect it too.
import React from "react";
import { AbsoluteFill, Audio, Sequence, Sequence as Seq, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Deal, Halves, Label, Medal, Num, Photo, TIMING, Torn, Watermark, cue, part, usePop, DISPLAY } from "./kit";

const TERRA = "#C2673F";
const RON = "ep8/ronaldo.jpg", MES = "ep8/messi.jpg", XAV = "ep8/xavi.jpg";
const INI = "ep8/iniesta.jpg", MOD = "ep8/modric.jpg", BEN = "ep8/benzema.jpg";
const KRO = "ep8/kroos.jpg";
const MX = 286, BX = 794;

const Split: React.FC<{ at?: number }> = ({ at = 0 }) =>
  <Halves at={at} under="blue" left="chalk" right="blue" seam="#8C1A3C" />;

/** A chalk sheet under the two heads, for numbers that need room. */
const Sheet: React.FC<{ at: number; h?: number; y?: number }> = ({ at, h = 820, y = 920 }) => {
  const p = usePop(at, { damping: 18, stiffness: 120, mass: 0.9 });
  return <div style={{ position: "absolute", left: 24, top: y }}>
    <div style={{ transform: `translateY(${(1 - p) * 1100}px)` }}>
      <Torn w={1032} h={h} color="#EDF1EC" seed="sh8" tear={[16, 8, 12, 8]} /></div></div>;
};

const Big: React.FC<{ t: string; y: number; at: number; size?: number; color?: string; w?: number }> =
({ t, y, at, size = 70, color = C.chalk, w = 980 }) => {
  const p = usePop(at); const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, textAlign: "center",
    fontFamily: DISPLAY, fontWeight: 700, fontSize: size, lineHeight: 1.08, color,
    letterSpacing: "-0.015em", opacity: Math.min(1, p * 2.2),
    transform: `translateY(${(1 - p) * 34}px)`, textShadow: "3px 5px 0 rgba(12,18,15,.22)" }}>{t}</div>;
};

const A: React.FC = () => <AbsoluteFill><Split /><Watermark />
  <Photo src={RON} w={420} h={540} x={MX} y={840} at={0} from="left" rot={-2} />
  <Photo src={MES} w={420} h={540} x={BX} y={840} at={0} from="right" rot={2} />
  <Label text="REAL MADRID" x={MX} y={884} color={C.ink} ink="#fff" size={34} rot={-2} at={6} />
  <Label text="BARCELONA" x={BX} y={884} color="#8C1A3C" ink="#fff" size={34} rot={2} at={8} />
  <Sheet at={cue("a-hook", "rm") - 6} h={720} y={980} />
  <Big t="THE MOST FAMOUS PLAYERS ON EARTH" y={1040} at={cue("a-hook", "rm")} size={62} color={C.ink} />
  <Big t="BARCELONA KEPT BEATING THEM" y={1270} at={cue("a-hook", "bar")} size={62} color="#8C1A3C" />
  <Label text="SO WHAT WAS GOING WRONG?" x={540} y={1570} at={cue("a-hook", "q")} color={C.ink} ink="#fff" size={44} rot={-1} />
</AbsoluteFill>;

const Streak: React.FC = () => <AbsoluteFill><Bg c="blue" /><Watermark light />
  <Label text="DECEMBER 2008 TO NOVEMBER 2010" x={540} y={300} at={0} color={C.chalk} ink={C.ink} size={40} rot={-1.5} />
  <Burst x={540} y={790} r={330} at={cue("b-streak", "five") + 6} color={C.gold} />
  <Num to={5} at={cue("b-streak", "five")} x={540} y={790} size={400} color={C.ink} />
  <Big t="CLASICOS IN A ROW" y={1180} at={cue("b-streak", "five") + 14} size={76} />
  <Label text="BARCELONA'S LONGEST EVER RUN IN THE FIXTURE" x={540} y={1420} at={cue("b-streak", "own")} color={C.gold} ink={C.ink} size={38} rot={1} w={960} />
</AbsoluteFill>;

const Scoreline: React.FC<{ where: string; a: number; b: number; y: number; at: number; lit: "a" | "b" }> =
({ where, a, b, y, at, lit }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>
    <Label text={where} x={540} y={y} at={at} color={C.chalk} ink={C.ink} size={38} rot={-1} />
    <Num to={a} at={at + 8} x={370} y={y + 230} size={200} color={lit === "a" ? C.gold : C.chalk} />
    <Num to={b} at={at + 14} x={710} y={y + 230} size={200} color={lit === "b" ? C.gold : C.chalk} />
  </>;
};

const Scores: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Scoreline where="AT THE BERNABEU" a={2} b={6} y={240} at={cue("c-scores", "bern")} lit="b" />
  <Scoreline where="AT THE CAMP NOU" a={5} b={0} y={800} at={cue("c-scores", "camp")} lit="a" />
  <Label text="NOT A BAD NIGHT. A PATTERN." x={540} y={1480} at={cue("c-scores", "note")} color={TERRA} ink="#fff" size={48} rot={1} w={900} />
</AbsoluteFill>;

const Why: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="IT WAS NOT ABOUT THE FORWARDS" y={620} at={cue("d-why", "not")} size={84} />
  <Burst x={540} y={1180} r={300} at={cue("d-why", "ball") + 4} color={TERRA} />
  <Big t="IT WAS ABOUT WHO HAD THE BALL" y={1080} at={cue("d-why", "ball")} size={92} color={C.gold} />
</AbsoluteFill>;

const Xavi: React.FC = () => <AbsoluteFill><Bg c="blue" /><Watermark light />
  <Photo src={XAV} w={470} h={600} x={540} y={700} at={0} from="bottom" rot={-1.5} />
  <Label text="XAVI" x={540} y={742} color="#8C1A3C" ink="#fff" size={46} rot={-1.5} at={6} />
  <Label text="FOUR CHAMPIONS LEAGUE CAMPAIGNS" x={540} y={830} at={cue("e-xavi", "who")} color={C.chalk} ink={C.ink} size={34} rot={1} w={860} />
  <Num to={4359} at={cue("e-xavi", "n")} x={540} y={1080} size={200} color={C.gold} />
  <Label text="COMPLETED PASSES" x={540} y={1250} at={cue("e-xavi", "n") + 12} color={C.chalk} ink={C.ink} size={38} rot={-1} />
  <Big t="99 A GAME, AT 93%" y={1360} at={cue("e-xavi", "per")} size={84} />
</AbsoluteFill>;

const Alonso: React.FC = () => <AbsoluteFill><Bg c="chalk" /><Watermark />
  <Label text="THE BEST PASSER MADRID HAD" x={540} y={300} at={0} color={C.ink} ink="#fff" size={42} rot={-1} w={900} />
  <Big t="XABI ALONSO" y={420} at={cue("f-alonso", "who")} size={110} color={C.ink} />
  <Num to={68} at={cue("f-alonso", "n")} x={540} y={830} size={240} color={TERRA} />
  <Label text="A GAME. JUST UNDER 89%" x={540} y={1030} at={cue("f-alonso", "n") + 14} color={C.ink} ink="#fff" size={40} rot={1} />
  <Burst x={540} y={1300} r={300} at={cue("f-alonso", "gap") + 6} color={C.gold} />
  <Num to={31} at={cue("f-alonso", "gap")} x={540} y={1400} size={260} color={C.blue} />
  <Big t="FEWER PASSES A GAME THAN XAVI" y={1580} at={cue("f-alonso", "gap") + 16} size={60} color={C.ink} />
</AbsoluteFill>;

const Row: React.FC<{ name: string; n: number; at: number; y: number; color: string; side: "l" | "r" }> =
({ name, n, at, y, color, side }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>
    <Label text={name} x={side === "l" ? 330 : 330} y={y} at={at} color={color} ink="#fff" size={40} rot={-1} />
    <Num to={n} at={at + 6} x={810} y={y} size={130} color={color === C.ink ? C.ink : C.chalk} />
  </>;
};

const Trio: React.FC = () => <AbsoluteFill><Split /><Watermark />
  <Photo src={INI} w={360} h={460} x={BX} y={560} at={0} from="right" rot={2} />
  <Sheet at={0} h={1000} y={700} />
  <Label text="ACCURATE PASSES A GAME" x={540} y={760} at={0} color={C.ink} ink="#fff" size={40} rot={-1} w={820} />
  <Row name="BUSQUETS" n={75} at={cue("g-trio", "bus")} y={880} color="#8C1A3C" side="l" />
  <Row name="INIESTA" n={63} at={cue("g-trio", "ini")} y={1140} color="#8C1A3C" side="l" />
  <Row name="KHEDIRA" n={45} at={cue("g-trio", "rm")} y={1400} color={C.ink} side="l" />
  <Label text="MADRID'S SECOND MIDFIELDER" x={540} y={1620} at={cue("g-trio", "rm") + 18} color={TERRA} ink="#fff" size={34} rot={1} w={760} />
</AbsoluteFill>;

const Point: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="MADRID WERE NOT BEING OUTPLAYED" y={460} at={cue("h-point", "p")} size={78} />
  <Big t="THEY WERE BEING KEPT AWAY FROM THE BALL" y={820} at={part("h-point", "p", 0.52)} size={78} color={C.gold} />
  <Label text="YOU CANNOT SCORE IF YOU NEVER GET IT BACK" x={540} y={1430} at={cue("h-point", "c")} color={TERRA} ink="#fff" size={44} rot={-1} w={980} />
</AbsoluteFill>;

const Stars: React.FC = () => <AbsoluteFill><Split /><Watermark />
  <Photo src={RON} w={420} h={540} x={MX} y={760} at={0} from="left" rot={-2} />
  <Photo src={MES} w={420} h={540} x={BX} y={760} at={0} from="right" rot={2} />
  <Sheet at={0} h={760} y={830} />
  <Label text="CHAMPIONS LEAGUE GOALS, 3 SHARED SEASONS" x={540} y={900} at={0} color={C.ink} ink="#fff" size={26} rot={-1} w={880} />
  <Num to={23} at={cue("i-stars", "g") + 10} x={300} y={1200} size={210} color={C.ink} />
  <Num to={34} at={cue("i-stars", "g")} x={790} y={1200} size={210} color="#8C1A3C" />
  <Label text="RONALDO" x={300} y={1375} at={cue("i-stars", "g") + 18} color={C.ink} ink="#fff" size={34} rot={-1} w={340} />
  <Label text="MESSI" x={790} y={1375} at={cue("i-stars", "g") + 14} color="#8C1A3C" ink="#fff" size={34} rot={1} w={340} />
  <Label text="MADRID HAD THE GALACTICO. BARCELONA HAD THE SYSTEM." x={540} y={1520} at={cue("i-stars", "w")} color={TERRA} ink="#fff" size={32} rot={1} w={1000} />
</AbsoluteFill>;

const Cups: React.FC = () => <AbsoluteFill><Bg c="blue" /><Watermark light />
  <Label text="IN THOSE YEARS" x={540} y={250} at={0} color={C.chalk} ink={C.ink} size={38} rot={-1} />
  <Medal x={420} y={520} at={cue("j-cups", "t") + 4} won s={150} />
  <Medal x={660} y={520} at={cue("j-cups", "t") + 14} won s={150} />
  <Big t="BARCELONA WON EUROPE TWICE" y={690} at={cue("j-cups", "t") + 20} size={72} />
  <Big t="2009: THE LEAGUE, THE CUP AND EUROPE" y={1000} at={cue("j-cups", "tre")} size={64} color={C.gold} />
  <Burst x={540} y={1400} r={280} at={cue("j-cups", "rm") + 6} color={TERRA} />
  <Big t="MADRID WON NOTHING IN EUROPE AT ALL" y={1310} at={cue("j-cups", "rm")} size={66} />
</AbsoluteFill>;

const Answer: React.FC = () => <AbsoluteFill><Bg c="chalk" /><Watermark />
  <Big t="SO MADRID STOPPED TRYING TO BUY THEIR WAY PAST" y={200} at={cue("k-answer", "stop")} size={58} color={C.ink} />
  <Big t="THEY BOUGHT A MIDFIELD INSTEAD" y={490} at={cue("k-answer", "mid")} size={72} color={C.blue} />
  <Photo src={MOD} w={360} h={440} x={300} y={1290} at={cue("k-answer", "mid") + 10} from="left" rot={-2} />
  <Photo src={KRO} w={360} h={440} x={780} y={1290} at={cue("k-answer", "mid") + 18} from="right" rot={2} />
  <Label text="MODRIC" x={300} y={790} at={part("k-answer", "mid", 0.6)} color={C.blue} ink="#fff" size={46} rot={-2} />
  <Label text="THEN KROOS" x={780} y={790} at={part("k-answer", "mid", 0.85)} color={C.blue} ink="#fff" size={46} rot={2} />
  <Label text="THE EXACT THING MADRID HAD BEEN LOSING" x={540} y={1520} at={cue("k-answer", "why")} color={TERRA} ink="#fff" size={36} rot={1} w={940} />
</AbsoluteFill>;

const End: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="AND IT WORKED" y={300} at={cue("l-end", "won")} size={100} color={C.gold} />
  <Photo src={MOD} w={400} h={460} x={540} y={1180} at={cue("l-end", "ucl") - 6} from="bottom" rot={1.5} />
  <Label text="MADRID WENT BACK TO WINNING EUROPE" x={540} y={620} at={cue("l-end", "ucl")} color={C.chalk} ink={C.ink} size={40} rot={-1} w={940} />
  <Burst x={540} y={1400} r={300} at={cue("l-end", "md") + 6} color={C.gold} />
  <Big t="2018: LUKA MODRIC WON THE BALLON D'OR" y={1300} at={cue("l-end", "md")} size={64} />
</AbsoluteFill>;

const Verdict: React.FC = () => <AbsoluteFill><Split /><Watermark />
  <Sheet at={0} h={900} y={520} />
  <Big t="BARCELONA WON THE ARGUMENT" y={700} at={cue("m-verdict", "b")} size={82} color="#8C1A3C" />
  <Big t="AND MADRID, EVENTUALLY, AGREED" y={1080} at={cue("m-verdict", "r")} size={78} color={C.ink} />
</AbsoluteFill>;

const Close: React.FC = () => <AbsoluteFill><Bg c="green" /><Watermark light />
  <Photo src={XAV} w={360} h={460} x={300} y={1760} at={0} from="left" rot={-3} />
  <Photo src={BEN} w={360} h={460} x={780} y={1760} at={4} from="right" rot={3} />
  <Big t="WHICH SIDE ARE YOU ON?" y={420} at={cue("n-close", "w")} size={96} />
  <Label text="WHAT SHOULD I MAKE NEXT?" x={540} y={900} at={cue("n-close", "a")} color={C.gold} ink={C.ink} size={56} rot={-1} w={940} />
</AbsoluteFill>;

const SCENES: [string, React.FC, string][] = [
  ["a-hook", A, "thump"], ["b-streak", Streak, "riser"], ["c-scores", Scores, "whoosh"],
  ["d-why", Why, "riser"], ["e-xavi", Xavi, "whoosh"], ["f-alonso", Alonso, "whoosh"],
  ["g-trio", Trio, ""], ["h-point", Point, "riser"], ["i-stars", Stars, "whoosh"],
  ["j-cups", Cups, "shimmer"], ["k-answer", Answer, "whoosh"], ["l-end", End, "shimmer"],
  ["m-verdict", Verdict, "riser"], ["n-close", Close, "whoosh"],
];
// A Sequence with an undefined `from` renders across the WHOLE composition
// instead of failing, so an unknown id has to throw rather than slip through.
for (const [id] of SCENES) if (!TIMING[id]) throw new Error("no timing for scene " + id);
for (const id of Object.keys(TIMING)) if (!SCENES.some(([s]) => s === id)) throw new Error("scene " + id + " is not placed");

let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["n-close"][1] += 45;
export const EP8_TOTAL = AT["n-close"][0] + AT["n-close"][1];
if (EP8_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");

export const Ep8Short: React.FC = () => <AbsoluteFill style={{ background: C.ink, fontFamily: "Satoshi, Inter, sans-serif" }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep8/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.26} />}</Sequence>)}
</AbsoluteFill>;
