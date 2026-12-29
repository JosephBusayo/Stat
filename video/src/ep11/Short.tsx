// Episode 011. Haaland, Ibrahimovic and Lewandowski.
//
// A three way, so the split screen is no use. Each man owns a colour and a
// column: Haaland sky blue, Ibrahimovic Milan red, Lewandowski Bayern red
// would collide, so he takes the pitch green. Order on screen is always the
// same left to right, whatever the ranking says, so the eye never has to
// re-learn who is where.
//
// Two classes of error nearly shipped in the research and the record keeps
// them visible: surname matching swept in a DIFFERENT Lewandowski and a
// DIFFERENT Ibrahimovic, and summing censored top-50 lists produces a floor
// rather than a career total. Hence no career aggregate appears anywhere.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Label, Num, Photo, TIMING, Torn, Watermark, cue, part, usePop, DISPLAY } from "./kit";

const TERRA = "#C2673F", KRAFT = "#D8C9A8", SKY = "#2E6FB7";
const HAA = "ep11/haaland.jpg", IBR = "ep11/ibrahimovic.jpg", LEW = "ep11/lewandowski.jpg";
const X = { haa: 230, ibr: 540, lew: 850 };

const Kraft: React.FC = () => <>
  <Bg c="chalk" />
  <AbsoluteFill style={{ background: KRAFT, mixBlendMode: "multiply", opacity: 0.92 }} />
</>;

const Big: React.FC<{ t: string; y: number; at: number; size?: number; color?: string; w?: number }> =
({ t, y, at, size = 70, color = C.chalk, w = 980 }) => {
  const p = usePop(at); const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, textAlign: "center",
    fontFamily: DISPLAY, fontWeight: 700, fontSize: size, lineHeight: 1.08, color,
    letterSpacing: "-0.015em", opacity: Math.min(1, p * 2.2),
    transform: `translateY(${(1 - p) * 34}px)`, textShadow: "3px 5px 0 rgba(12,18,15,.22)" }}>{t}</div>;
};

/** All three heads in a fixed order, so the eye never relearns the layout. */
const Trio: React.FC<{ at?: number; y?: number; h?: number }> = ({ at = 0, y = 620, h = 400 }) => <>
  <Photo src={HAA} w={300} h={h} x={X.haa} y={y} at={at} from="left" rot={-2} />
  <Photo src={IBR} w={300} h={h} x={X.ibr} y={y} at={at + 4} from="bottom" rot={1} />
  <Photo src={LEW} w={300} h={h} x={X.lew} y={y} at={at + 8} from="right" rot={2} />
  <Label text="HAALAND" x={X.haa} y={y + 44} color={SKY} ink="#fff" size={30} rot={-2} at={at + 10} />
  <Label text="IBRAHIMOVIC" x={X.ibr} y={y + 44} color={C.red} ink="#fff" size={28} rot={1} at={at + 14} />
  <Label text="LEWANDOWSKI" x={X.lew} y={y + 44} color={C.green} ink="#fff" size={28} rot={2} at={at + 18} />
</>;

const Hook: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Trio at={0} y={640} h={420} />
  <Big t="THREE CENTRE FORWARDS" y={1180} at={cue("a-hook", "t")} size={76} color={C.gold} />
  <Big t="SAME STYLE. SAME BUILD." y={1380} at={cue("a-hook", "q")} size={66} />
</AbsoluteFill>;

const Rules: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Big t="ONE SEASON EACH" y={420} at={cue("b-rules", "r")} size={92} color={C.ink} />
  <Big t="THE ONE WHERE THEY SCORED MOST IN A LEAGUE" y={620} at={part("b-rules", "r", 0.5)} size={56} color={C.ink} />
  <Burst x={540} y={1180} r={320} at={cue("b-rules", "r2") + 4} color={TERRA} />
  <Big t="ALL THREE DID IT SOMEWHERE DIFFERENT" y={1080} at={cue("b-rules", "r2")} size={70} color={C.chalk} />
</AbsoluteFill>;

/** One man's season. Same geometry every time so the three are comparable. */
const Season: React.FC<{ src: string; who: string; colour: string; where: string;
  goals: number; games: number; note: string; scene: string }> =
({ src, who, colour, where, goals, games, note, scene }) => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Photo src={src} w={400} h={520} x={540} y={700} at={0} from="bottom" rot={-1.5} />
  <Label text={who} x={540} y={742} color={colour} ink="#fff" size={44} rot={-1.5} at={6} />
  <Label text={where} x={540} y={960} at={cue(scene, "w")} color={C.chalk} ink={C.ink} size={34} rot={1} w={820} />
  <Num to={goals} at={cue(scene, "g")} x={330} y={1180} size={240} color={C.gold} />
  <Label text="GOALS" x={330} y={1350} at={cue(scene, "g") + 14} color={C.chalk} ink={C.ink} size={36} rot={-1} />
  <Num to={games} at={cue(scene, "g") + 10} x={760} y={1180} size={240} color={C.chalk} />
  <Label text="GAMES" x={760} y={1350} at={cue(scene, "g") + 24} color={C.chalk} ink={C.ink} size={36} rot={1} />
  <Big t={note} y={1500} at={cue(scene, "n")} size={54} color={TERRA} />
</AbsoluteFill>;

const Haa: React.FC = () => <Season src={HAA} who="HAALAND" colour={SKY} where="MANCHESTER CITY, 2022/23"
  goals={36} games={35} note="MOST IN A PREMIER LEAGUE SEASON THIS CENTURY" scene="c-haaland" />;
const Ibr: React.FC = () => <Season src={IBR} who="IBRAHIMOVIC" colour={C.red} where="PARIS SAINT GERMAIN, 2015/16"
  goals={38} games={31} note="HIS OWN BEST LEAGUE SEASON, BY 8" scene="d-zlatan" />;
const Lew: React.FC = () => <Season src={LEW} who="LEWANDOWSKI" colour={C.green} where="BAYERN MUNICH, 2020/21"
  goals={41} games={29} note="MOST IN A BUNDESLIGA SEASON THIS CENTURY" scene="e-lewa" />;

/** The three rates, lowest last, because lowest is best here. */
const Bar: React.FC<{ name: string; mins: number; y: number; at: number; colour: string; best?: boolean }> =
({ name, mins, y, at, colour, best }) => {
  const p = usePop(at); const f = useCurrentFrame();
  if (f < at) return null;
  const w = Math.round((mins / 77) * 640 * Math.min(1, p));
  return <>
    <div style={{ position: "absolute", left: 300, top: y, width: w, height: 86, background: colour,
      boxShadow: "4px 6px 0 rgba(12,18,15,.3)" }} />
    <Label text={name} x={176} y={y + 42} at={at} color={C.chalk} ink={C.ink} size={26} rot={-1} w={240} />
    <div style={{ position: "absolute", left: 310 + w, top: y + 8, fontFamily: DISPLAY, fontWeight: 900,
      fontSize: 62, color: best ? C.gold : C.chalk, opacity: Math.min(1, p * 2) }}>{mins}</div>
  </>;
};

const Rate: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="GAMES ARE NOT THE SAME LENGTH" y={230} at={cue("f-rate", "r")} size={62} />
  <Label text="MINUTES PER GOAL" x={540} y={420} at={part("f-rate", "r", 0.6)} color={C.gold} ink={C.ink} size={44} rot={-1} w={620} />
  <Bar name="HAALAND" mins={77} y={620} at={cue("f-rate", "r2")} colour={SKY} />
  <Bar name="IBRAHIMOVIC" mins={67} y={820} at={cue("f-rate", "r3")} colour={C.red} />
  <Bar name="LEWANDOWSKI" mins={60} y={1020} at={cue("f-rate", "r4")} colour={C.green} best />
  <Big t="LOWER IS BETTER" y={1280} at={cue("f-rate", "r4") + 16} size={54} color={TERRA} />
</AbsoluteFill>;

const Ucl: React.FC = () => <AbsoluteFill><Bg c="blue" /><Watermark light />
  <Label text="CHAMPIONS LEAGUE, BEST SINGLE SEASON" x={540} y={250} at={0} color={C.gold} ink={C.ink} size={36} rot={-1} w={900} />
  <Line who="IBRAHIMOVIC" a={10} b={8} y={480} at={cue("g-ucl", "u2")} colour={C.red} />
  <Line who="HAALAND" a={12} b={11} y={760} at={cue("g-ucl", "u3")} colour={SKY} />
  <Line who="LEWANDOWSKI" a={15} b={10} y={1040} at={cue("g-ucl", "u4")} colour={C.gold} />
  <Big t="A GOAL EVERY 59 MINUTES" y={1360} at={part("g-ucl", "u4", 0.6)} size={72} color={C.gold} />
</AbsoluteFill>;

const Line: React.FC<{ who: string; a: number; b: number; y: number; at: number; colour: string }> =
({ who, a, b, y, at, colour }) => {
  const f = useCurrentFrame(); if (f < at) return null;
  return <>
    <Label text={who} x={300} y={y} at={at} color={colour} ink="#fff" size={32} rot={-1} w={400} />
    <Num to={a} at={at + 4} x={650} y={y - 6} size={104} color={C.gold} />
    <Label text="GOALS" x={650} y={y + 72} at={at + 14} color={C.chalk} ink={C.ink} size={22} rot={-1} w={200} />
    <Num to={b} at={at + 12} x={900} y={y - 6} size={104} color={C.chalk} />
    <Label text="GAMES" x={900} y={y + 72} at={at + 22} color={C.chalk} ink={C.ink} size={22} rot={1} w={200} />
  </>;
};

const CareerOpen: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="THAT IS THE PEAK" y={580} at={cue("m-career", "o")} size={86} color={C.chalk} />
  <Burst x={540} y={1150} r={360} at={part("m-career", "o", 0.45) + 4} color={C.gold} />
  <Big t="NOW THE WHOLE CAREER" y={1100} at={part("m-career", "o", 0.45)} size={64} color={C.ink} w={520} />
</AbsoluteFill>;

// Club career. The figures are the published career statistics tables, not a
// sum of the provider's top fifty lists, which would be a floor.
const Club: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Big t="CLUB CAREER" y={250} at={cue("m-club", "g")} size={76} color={C.ink} />
  <Line who="LEWANDOWSKI" a={673} b={965} y={640}  at={cue("m-club", "g")}  colour={C.green} />
  <Line who="IBRAHIMOVIC" a={511} b={866} y={1000} at={cue("m-club", "h")}  colour={C.red} />
  <Line who="HAALAND"     a={339} b={425} y={1360} at={part("m-club", "h", 0.5)} colour={SKY} />
</AbsoluteFill>;

// The honest part: three careers of three different lengths. A total flatters
// whoever played longest and a rate flatters whoever has played least.
const Games: React.FC = () => <AbsoluteFill><Bg c="red" /><Watermark light />
  <Big t="NOT THE SAME LENGTH OF CAREER" y={420} at={cue("m-games", "a")} size={74} w={900} />
  <Big t="IBRAHIMOVIC RETIRED IN 2023" y={760} at={cue("m-games", "b")} size={58} color={C.gold} w={880} />
  <Num to={425} at={part("m-games", "b", 0.45)} x={320} y={1120} size={190} color={C.chalk} />
  <Label text="HAALAND, AGE 26" x={320} y={1270} at={part("m-games", "b", 0.55)} color={SKY} ink="#fff" size={28} rot={-1} w={420} />
  <Num to={965} at={part("m-games", "b", 0.7)} x={790} y={1120} size={190} color={C.gold} />
  <Label text="LEWANDOWSKI, AGE 38" x={790} y={1270} at={part("m-games", "b", 0.8)} color={C.green} ink="#fff" size={28} rot={1} w={420} />
  <Big t="GAMES PLAYED" y={1430} at={part("m-games", "b", 0.85)} size={44} color={C.chalk} />
</AbsoluteFill>;

const Intl: React.FC = () => <AbsoluteFill><Bg c="blue" /><Watermark light />
  <Big t="FOR THEIR COUNTRIES" y={300} at={cue("m-intl", "c")} size={76} />
  <Line who="LEWANDOWSKI" a={92} b={172} y={660}  at={cue("m-intl", "c")} colour={C.green} />
  <Line who="IBRAHIMOVIC" a={62} b={122} y={1000} at={part("m-intl", "c", 0.55)} colour={C.red} />
  <Line who="HAALAND"     a={68} b={61}  y={1340} at={cue("m-intl", "d")} colour={SKY} />
  <Big t="MORE GOALS THAN GAMES" y={1540} at={part("m-intl", "d", 0.5)} size={52} color={C.gold} w={820} />
</AbsoluteFill>;

const Peak: React.FC = () => <AbsoluteFill><Bg c="green" /><Watermark light />
  <Big t="ON THE NUMBERS IT IS NOT CLOSE" y={520} at={cue("h-lewa", "p")} size={80} />
  <Burst x={540} y={1100} r={330} at={cue("h-lewa", "p2") + 4} color={C.gold} />
  <Big t="LEWANDOWSKI HAS THE HIGHER PEAK IN BOTH" y={980} at={cue("h-lewa", "p2")} size={68} />
</AbsoluteFill>;

const Zlatan: React.FC = () => <AbsoluteFill><Bg c="red" /><Watermark light />
  <Photo src={IBR} w={360} h={470} x={540} y={620} at={0} from="bottom" rot={-2} />
  <Big t="EXCEPT ZLATAN DID SOMETHING NEITHER OF THEM HAS" y={680} at={cue("i-zlatan", "z")} size={58} />
  <Num to={4} at={cue("i-zlatan", "z2")} x={540} y={1060} size={260} color={C.gold} />
  <Big t="OF THE BIG FIVE LEAGUES" y={1200} at={cue("i-zlatan", "z2") + 14} size={66} />
  <Big t="ITALY. SPAIN. FRANCE. ENGLAND." y={1340} at={part("i-zlatan", "z2", 0.7)} size={58} color={C.gold} />
  <Big t="THE OTHER TWO HAVE SCORED IN TWO EACH" y={1500} at={cue("i-zlatan", "z3")} size={52} />
</AbsoluteFill>;

const Caveat: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Big t="AND WHAT THIS CANNOT TELL YOU" y={260} at={cue("j-caveat", "c")} size={70} color={C.ink} />
  <Big t="PREMIER LEAGUE" y={560} at={cue("j-caveat", "c2")} size={74} color={SKY} />
  <Big t="BUNDESLIGA" y={720} at={part("j-caveat", "c2", 0.4)} size={74} color={C.green} />
  <Big t="LIGUE 1" y={880} at={part("j-caveat", "c2", 0.7)} size={74} color={C.red} />
  <Burst x={540} y={1300} r={330} at={cue("j-caveat", "c3") + 4} color={TERRA} />
  <Big t="SAME JOB. THREE DIFFERENT PLACES." y={1255} at={cue("j-caveat", "c3")} size={50} color={C.chalk} w={600} />
</AbsoluteFill>;

const Verdict: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Trio at={0} y={660} h={380} />
  <Big t="IN THE END" y={880} at={cue("k-verdict", "s")} size={80} color={C.gold} />
  <Big t="HIGHEST PEAK: LEWANDOWSKI" y={1080} at={cue("k-verdict", "v")} size={56} color={C.green} w={960} />
  <Big t="HARDEST LEAGUE: HAALAND" y={1210} at={cue("k-verdict", "v2")} size={56} color={SKY} w={960} />
  <Big t="MOST GOALS: LEWANDOWSKI" y={1340} at={cue("k-verdict", "v3")} size={56} color={C.green} w={960} />
  <Big t="MOST PLACES: IBRAHIMOVIC" y={1470} at={cue("k-verdict", "v4")} size={56} color={C.red} w={960} />
</AbsoluteFill>;

const Close: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Trio at={0} y={1800} h={340} />
  <Big t="SO, WHO ARE YOU TAKING?" y={420} at={cue("l-close", "w")} size={92} color={C.gold} />
  <Label text="WHAT SHOULD I MAKE NEXT?" x={540} y={900} at={cue("l-close", "a")} color={C.gold} ink={C.ink} size={54} rot={-1} w={920} />
</AbsoluteFill>;

const SCENES: [string, React.FC, string][] = [
  ["a-hook", Hook, "thump"], ["b-rules", Rules, "whoosh"], ["c-haaland", Haa, "whoosh"],
  ["d-zlatan", Ibr, "whoosh"], ["e-lewa", Lew, "whoosh"], ["f-rate", Rate, "riser"],
  ["g-ucl", Ucl, "whoosh"], ["h-lewa", Peak, "shimmer"], ["j-caveat", Caveat, "whoosh"],
  ["m-career", CareerOpen, "riser"], ["m-club", Club, "whoosh"], ["m-games", Games, "whoosh"],
  ["m-intl", Intl, "whoosh"], ["i-zlatan", Zlatan, "riser"],
  ["k-verdict", Verdict, "riser"], ["l-close", Close, "whoosh"],
];
// A Sequence with an undefined `from` renders across the WHOLE composition
// instead of failing, so an unknown id has to throw rather than slip through.
for (const [id] of SCENES) if (!TIMING[id]) throw new Error("no timing for scene " + id);
for (const id of Object.keys(TIMING)) if (!SCENES.some(([s]) => s === id)) throw new Error("scene " + id + " is not placed");

let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["l-close"][1] += 45;
export const EP11_TOTAL = AT["l-close"][0] + AT["l-close"][1];
if (EP11_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");

export const Ep11Short: React.FC = () => <AbsoluteFill style={{ background: C.ink, fontFamily: "Satoshi, Inter, sans-serif" }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep11/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.26} />}</Sequence>)}
</AbsoluteFill>;
