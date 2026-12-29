// Episode 012. De Bruyne against Bruno Fernandes, prime for prime. Vertical.
//
// De Bruyne is ALWAYS left, on Manchester City sky blue. Fernandes is ALWAYS
// right, on Manchester United red. Both clubs have a colour of their own, so
// unlike episode 007 nothing has to be borrowed from the national sides.
//
// The spine of the episode is a pair of numbers that are IDENTICAL six years
// apart, so the Same scene lands them in the same place on screen, one after
// the other, and lets the repetition do the work.
import React from "react";
import { AbsoluteFill, Audio, Sequence, Img, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Halves, Label, Num, Photo, TIMING, Torn, Watermark, below, cue, part, usePop, DISPLAY } from "./kit";

const KDB = "ep12/kdb.jpg", BRU = "ep12/bruno.jpg";
const LX = 288, RX = 792;

/** Both men up top, a chalk sheet below for the evidence. */
const Duel: React.FC<{ title: string; titleAt?: number; first?: boolean; children?: React.ReactNode }> =
({ title, titleAt = 0, first, children }) => {
  const sheet = usePop(first ? 0 : -60, { damping: 18, stiffness: 120, mass: 0.9 });
  return <AbsoluteFill><Halves at={first ? 0 : -60} under="chalk" /><Watermark light />
    <Photo src={KDB} w={430} h={560} x={LX} y={840} at={first ? 0 : -60} from="left" rot={-2} />
    <Photo src={BRU} w={430} h={560} x={RX} y={840} at={first ? 0 : -60} from="right" rot={2} />
    <div style={{ position: "absolute", left: 24, top: 884 }}>
      <div style={{ transform: `translateY(${(1 - sheet) * 1100}px)` }}>
        <Torn w={1032} h={850} color="#EDF1EC" seed="sheet12" tear={[16, 8, 12, 8]} /></div></div>
    <Label text="DE BRUYNE" x={252} y={880} color={C.sky} ink={C.ink} size={36} rot={-2} at={first ? 8 : -60} />
    <Label text="BRUNO" x={836} y={880} color={C.utd} ink="#fff" size={36} rot={2} at={first ? 10 : -60} />
    <Label text={title} x={540} y={980} at={titleAt} color={C.ink} ink="#fff" size={44} rot={-1} w={900} />
    {children}</AbsoluteFill>;
};

/** One figure each, side by side on the chalk sheet, with a word under it. */
const Pair: React.FC<{ a: number; b: number; at: number; at2: number; la: string; lb: string; size?: number; y?: number }> =
({ a, b, at, at2, la, lb, size = 150, y = 1230 }) => { const d = below(size);
  return <>
  <Num to={a} at={at} x={300} y={y} size={size} color={C.sky} />
  <Label text={la} x={300} y={y + d} at={at + 8} size={32} color={C.ink} ink="#fff" />
  <Num to={b} at={at2} x={780} y={y} size={size} color={C.utd} />
  <Label text={lb} x={780} y={y + d} at={at2 + 8} size={32} color={C.ink} ink="#fff" />
</>; };

const Hook: React.FC = () => { const p = cue("a-hook", "pas"), b = cue("a-hook", "bru"), w = cue("a-hook", "who");
  return <AbsoluteFill><Halves at={0} /><Watermark light />
    <Photo src={KDB} w={470} h={610} x={LX} y={1180} at={0} from="left" rot={-3} />
    <Photo src={BRU} w={470} h={610} x={RX} y={1180} at={b} from="right" rot={3} />
    <Label text="DE BRUYNE" x={282} y={1250} color={C.sky} ink={C.ink} size={44} rot={-2} at={6} />
    <Label text="BRUNO" x={798} y={1250} color={C.utd} ink="#fff" size={44} rot={2} at={b + 6} />
    <Label text="NOBODY HITS A PASS LIKE HIM" x={540} y={420} at={p} size={58} rot={-1} w={860} />
    <Label text="A KEY PLAYMAKER" x={540} y={560} at={b} size={58} color={C.gold} ink={C.ink} rot={2} w={700} />
    <Burst x={540} y={1640} r={300} at={w} color={C.gold} />
    <Label text="BUT WHO WAS BETTER?" x={540} y={1620} at={w + 3} size={62} rot={-1} w={620} />
  </AbsoluteFill>; };

const Frame: React.FC = () => { const k = cue("b-frame", "kdb"), b = cue("b-frame", "bru");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="NEITHER CAREER IS FINISHED" x={540} y={300} at={0} size={56} rot={-1} w={880} />
    <Photo src={KDB} w={400} h={520} x={LX} y={1120} at={k} from="left" rot={-2} />
    <Photo src={BRU} w={400} h={520} x={RX} y={1120} at={b} from="right" rot={2} />
    <Num to={35} at={k + 4} x={288} y={1320} size={140} color={C.sky} />
    <Label text="NAPOLI NOW" x={288} y={1450} at={k + 12} size={34} color={C.sky} ink={C.ink} />
    <Num to={32} at={b + 4} x={792} y={1320} size={140} color={C.utd} />
    <Label text="STILL AT UNITED" x={792} y={1450} at={b + 12} size={34} color={C.utd} ink="#fff" w={340} />
  </AbsoluteFill>; };

const Title: React.FC = () => { const p = cue("c-title", "pri");
  return <AbsoluteFill><Bg c="ink" /><Watermark light />
    <Label text="FORGET THE CAREERS" x={540} y={760} at={0} size={64} rot={-2} w={820} />
    <Burst x={540} y={1040} r={340} at={p} color={C.gold} />
    <Label text="PRIME FOR PRIME" x={540} y={1030} at={p + 3} size={88} color={C.gold} ink={C.ink} rot={1} w={760} />
  </AbsoluteFill>; };

const Rules: React.FC = () => { const c = cue("d-rules", "com");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="TWO BEST PREMIER LEAGUE SEASONS EACH" x={540} y={700} at={0} size={56} rot={-1} w={900} />
    <Label text="SAME QUESTIONS FOR BOTH" x={540} y={960} at={c} size={50} color={C.sky} ink={C.ink} rot={1} w={820} />
    <Label text="PICK YOUR MAN NOW" x={540} y={1180} at={c + 10} size={56} color={C.gold} ink={C.ink} rot={-2} w={760} />
  </AbsoluteFill>; };

const Best: React.FC = () => { const h = part("e-best", "yr", 0.55);
  return <Duel title="BEST SEASON FIRST" titleAt={0} first>
    <Label text="2019/20" x={300} y={1240} at={cue("e-best", "yr") + 6} color={C.sky} ink={C.ink} size={66} rot={-2} w={400} />
    <Label text="2025/26" x={780} y={1240} at={h} color={C.utd} ink="#fff" size={66} rot={2} w={400} />
  </Duel>; };

const Assists: React.FC = () => { const b = cue("f-assist", "bru");
  return <Duel title="ASSISTS">
    <Pair a={20} b={21} at={cue("f-assist", "kdb") + 4} at2={b + 2} la="EQUALLED HENRY" lb="BROKE IT" size={170} y={1250} />
  </Duel>; };

/** The hero scene. Both numbers land in the SAME place, one after the other. */
const Same: React.FC = () => {
  const k = cue("g-same", "key"), b = cue("g-same", "bru"), g = cue("g-same", "big"), a = cue("g-same", "app");
  const f = useCurrentFrame();
  return <AbsoluteFill><Bg c="ink" /><Watermark light />
    <Label text="NOW THE STRANGE PART" x={540} y={250} at={0} size={56} color={C.gold} ink={C.ink} rot={-1} w={820} />
    <Label text="KEY PASSES" x={540} y={470} at={k - 6} size={44} rot={1} w={480} />
    <Num to={137} at={k + 2} x={300} y={690} size={190} color={C.sky} />
    <Label text="DE BRUYNE" x={300} y={840} at={k + 8} size={32} color={C.sky} ink={C.ink} />
    <Num to={137} at={b + 2} x={780} y={690} size={190} color={C.utd} />
    <Label text="BRUNO" x={780} y={840} at={b + 8} size={32} color={C.utd} ink="#fff" />
    {f >= g && <Label text="BIG CHANCES CREATED" x={540} y={1070} at={g} size={44} rot={-1} w={700} />}
    <Num to={33} at={g + 4} x={300} y={1290} size={170} color={C.sky} />
    <Num to={33} at={g + 8} x={780} y={1290} size={170} color={C.utd} />
    <Burst x={540} y={1660} r={290} at={a} color={C.gold} />
    <Label text="IN 35 GAMES EACH" x={540} y={1650} at={a + 3} size={56} rot={2} w={620} />
  </AbsoluteFill>; };

const Clear: React.FC = () => { const k = cue("h-clear", "kdb"), b = cue("h-clear", "bru");
  return <Duel title="AND BOTH MILES CLEAR">
    <Num to={20} at={k + 2} x={240} y={1250} size={140} color={C.sky} />
    <Label text="SECOND, 13" x={240} y={1380} at={k + 10} size={30} color={C.ink} ink="#fff" />
    <Num to={21} at={b + 2} x={840} y={1250} size={140} color={C.utd} />
    <Label text="SECOND, 12" x={840} y={1380} at={b + 10} size={30} color={C.ink} ink="#fff" />
    <Label text="ASSISTS" x={540} y={1560} at={k - 4} size={40} color={C.gold} ink={C.ink} rot={-1} />
  </Duel>; };

const KeyPass: React.FC = () => { const k = cue("h2-keypass", "kdb"), b = cue("h2-keypass", "bru");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="THE KEY PASS GAP WAS WIDER STILL" x={540} y={300} at={0} size={52} rot={-1} w={900} />
    <Num to={137} at={0} x={300} y={760} size={160} color={C.sky} />
    <Num to={79} at={k + 2} x={300} y={1060} size={120} color={C.ink} />
    <Label text="SECOND BEST" x={300} y={1200} at={k + 10} size={30} color={C.sky} ink={C.ink} />
    <Num to={137} at={0} x={780} y={760} size={160} color={C.utd} />
    <Num to={63} at={b + 2} x={780} y={1060} size={120} color={C.ink} />
    <Label text="SECOND BEST" x={780} y={1200} at={b + 10} size={30} color={C.utd} ink="#fff" />
    <Label text="NOBODY ELSE WAS CLOSE" x={540} y={1520} at={b + 14} size={48} color={C.gold} ink={C.ink} rot={2} w={760} />
  </AbsoluteFill>; };

const Goals: React.FC = () => { const k = cue("i-goals", "kdb"), p = cue("i-goals", "pen");
  return <Duel title="SO WHERE DO THEY SPLIT? GOALS">
    <Pair a={13} b={9} at={k + 3} at2={k + 9} la="DE BRUYNE" lb="BRUNO" size={160} y={1230} />
    <Label text="WITHOUT PENALTIES, 11 TO 5" x={540} y={1560} at={p} size={48} color={C.gold} ink={C.ink} rot={-2} w={800} />
  </Duel>; };

const Impact: React.FC = () => { const r = cue("j-impact", "rat");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="GOALS AND ASSISTS TOGETHER" x={540} y={300} at={0} size={50} rot={-1} w={880} />
    <Num to={33} at={4} x={300} y={700} size={200} color={C.sky} />
    <Label text="DE BRUYNE" x={300} y={880} at={12} size={34} color={C.sky} ink={C.ink} />
    <Num to={30} at={10} x={780} y={700} size={200} color={C.utd} />
    <Label text="BRUNO" x={780} y={880} at={18} size={34} color={C.utd} ink="#fff" />
    <Burst x={540} y={1340} r={330} at={r} color={C.gold} />
    <Label text="BOTH TOP OF THE LEAGUE FOR MATCH RATING" x={540} y={1330} at={r + 3} size={46} rot={1} w={720} />
  </AbsoluteFill>; };

const Kdb2: React.FC = () => { const g = cue("k2-kdb2", "g"), t = part("k2-kdb2", "g", 0.72);
  return <AbsoluteFill><Bg c="sky" /><Watermark light />
    <Photo src={KDB} w={430} h={560} x={540} y={700} at={0} from="bottom" rot={-2} />
    <Label text="SECOND SEASON" x={540} y={190} at={0} size={44} rot={-1} w={560} />
    <Label text="2017/18" x={540} y={820} at={4} size={70} color={C.gold} ink={C.ink} rot={2} w={420} />
    <Pair a={8} b={16} at={g + 2} at2={g + 6} la="GOALS" lb="ASSISTS" size={150} y={1120} />
    <Label text="MOST IN THE LEAGUE" x={540} y={1420} at={g + 12} size={46} rot={-1} w={720} />
    <Label text="AND CITY WON THE TITLE" x={540} y={1620} at={t} size={52} color={C.gold} ink={C.ink} rot={2} w={800} />
  </AbsoluteFill>; };

const Bru2: React.FC = () => { const g = cue("k3-bru2", "g"), s = cue("k3-bru2", "sam");
  return <AbsoluteFill><Bg c="utd" /><Watermark light />
    <Photo src={BRU} w={430} h={560} x={540} y={700} at={0} from="bottom" rot={2} />
    <Label text="2020/21" x={540} y={820} at={4} size={70} color={C.gold} ink={C.ink} rot={-2} w={420} />
    <Pair a={18} b={12} at={g + 2} at2={g + 6} la="GOALS" lb="ASSISTS" size={150} y={1120} />
    <Burst x={540} y={1530} r={330} at={s} color={C.gold} />
    <Label text="30 INVOLVEMENTS" x={540} y={1470} at={s + 3} size={60} rot={1} w={620} />
    <Label text="THE SAME AS HIS RECORD SEASON" x={540} y={1700} at={s + 10} size={44} rot={-1} w={820} />
  </AbsoluteFill>; };

const Twist: React.FC = () => { const k = cue("k-twist", "kdb"), b = cue("k-twist", "bru");
  return <AbsoluteFill><Bg c="ink" /><Watermark light />
    <Label text="ONE NUMBER ENDS IT" x={540} y={280} at={0} size={58} color={C.gold} ink={C.ink} rot={-1} w={800} />
    <Label text="SEASONS TOP OF THE LEAGUE FOR ASSISTS" x={540} y={520} at={k - 6} size={40} rot={1} w={860} />
    <Num to={4} at={k + 2} x={300} y={900} size={260} color={C.sky} />
    <Label text="DE BRUYNE" x={300} y={1120} at={k + 10} size={34} color={C.sky} ink={C.ink} />
    <Num to={1} at={b + 2} x={780} y={900} size={260} color={C.utd} />
    <Label text="BRUNO" x={780} y={1120} at={b + 10} size={34} color={C.utd} ink="#fff" />
  </AbsoluteFill>; };

const Career: React.FC = () => { const k = cue("n2-career", "kdb"), b = cue("n2-career", "bru"), i = cue("n2-career", "int");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="THE WHOLE CAREER" x={540} y={230} at={0} size={60} color={C.gold} ink={C.ink} rot={-1} w={760} />
    <Photo src={KDB} w={300} h={390} x={250} y={820} at={k} from="left" rot={-2} />
    <Photo src={BRU} w={300} h={390} x={830} y={820} at={b} from="right" rot={2} />
    <Num to={691} at={k + 4} x={250} y={980} size={110} color={C.sky} />
    <Label text="GAMES" x={250} y={1095} at={k + 10} size={28} color={C.sky} ink={C.ink} />
    <Num to={165} at={k + 10} x={250} y={1230} size={110} color={C.ink} />
    <Label text="GOALS" x={250} y={1345} at={k + 16} size={28} color={C.ink} ink="#fff" />
    <Num to={640} at={b + 4} x={830} y={980} size={110} color={C.utd} />
    <Label text="GAMES" x={830} y={1095} at={b + 10} size={28} color={C.utd} ink="#fff" />
    <Num to={202} at={b + 10} x={830} y={1230} size={110} color={C.ink} />
    <Label text="GOALS" x={830} y={1345} at={b + 16} size={28} color={C.ink} ink="#fff" />
    <Label text="FOR THEIR COUNTRIES, 41 TO 30" x={540} y={1620} at={i} size={48} color={C.gold} ink={C.ink} rot={2} w={840} />
  </AbsoluteFill>; };

const Verdict: React.FC = () => { const w = cue("l-verdict", "win");
  return <AbsoluteFill><Bg c="ink" /><Watermark light />
    <Label text="SO, ON PAPER?" x={540} y={560} at={0} size={64} rot={-2} w={640} />
    <Photo src={BRU} w={470} h={610} x={540} y={1840} at={w} from="bottom" rot={2} />
    <Burst x={540} y={900} r={320} at={w} color={C.utd} />
    <Label text="THE SINGLE BEST SEASON IS BRUNO'S" x={540} y={890} at={w + 3} size={52} rot={1} w={720} />
  </AbsoluteFill>; };

const Paper: React.FC = () => { const n = cue("m-paper", "nei"), k = cue("m-paper", "kdb"), b = cue("m-paper", "bru");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="BUT FOOTBALL IS NOT PLAYED ON PAPER" x={540} y={290} at={0} size={50} rot={-1} w={900} />
    <Burst x={540} y={620} r={300} at={n} color={C.gold} />
    <Label text="NEITHER SEASON WON THE LEAGUE" x={540} y={610} at={n + 3} size={50} rot={1} w={700} />
    <Label text="CITY FINISHED SECOND" x={300} y={1080} at={k} size={40} color={C.sky} ink={C.ink} rot={-2} w={420} />
    <Label text="LIVERPOOL CHAMPIONS" x={300} y={1250} at={k + 10} size={36} color={C.ink} ink="#fff" rot={1} w={420} />
    <Label text="BRUNO'S RECORD SEASON" x={780} y={1080} at={b} size={38} color={C.utd} ink="#fff" rot={2} w={420} />
    <Label text="ARSENAL WON IT" x={780} y={1250} at={b + 10} size={40} color={C.ink} ink="#fff" rot={-1} w={420} />
  </AbsoluteFill>; };

const Titles: React.FC = () => { const b = cue("n-titles", "bru");
  return <AbsoluteFill><Halves at={-60} under="chalk" /><Watermark light />
    <Label text="PREMIER LEAGUE TITLES" x={540} y={260} at={0} size={50} color={C.gold} ink={C.ink} rot={-1} w={820} />
    <Num to={6} at={4} x={300} y={760} size={300} color={C.sky} />
    <Label text="DE BRUYNE" x={300} y={1010} at={12} size={36} color={C.sky} ink={C.ink} />
    <Num to={0} at={b + 2} x={780} y={760} size={300} color={C.utd} />
    <Label text="BRUNO" x={780} y={1010} at={b + 8} size={36} color={C.utd} ink="#fff" />
    <Label text="UNITED'S LAST WAS 2013" x={540} y={1440} at={b + 14} size={48} rot={2} w={780} />
  </AbsoluteFill>; };

const Last: React.FC = () => { const s = cue("o-last", "saw");
  return <AbsoluteFill><Bg c="ink" /><Watermark light />
    <Label text="SO THE RECORD SAYS BRUNO" x={540} y={620} at={0} size={56} color={C.utd} ink="#fff" rot={-2} w={800} />
    <Burst x={540} y={1060} r={350} at={s} color={C.sky} />
    <Label text="BUT IF YOU WATCHED DE BRUYNE, YOU KNOW WHAT YOU SAW" x={540} y={1050} at={s + 3} size={46} rot={1} w={720} />
  </AbsoluteFill>; };

const Close: React.FC = () => { const a = cue("p-close", "ask");
  return <AbsoluteFill><Halves at={-60} /><Watermark light />
    <Photo src={KDB} w={430} h={560} x={286} y={1820} from="left" rot={-3} />
    <Photo src={BRU} w={430} h={560} x={794} y={1820} from="right" rot={3} />
    <Label text="WHO ARE YOU" x={540} y={380} at={0} size={74} rot={-2} w={880} />
    <Label text="PICKING?" x={540} y={520} at={6} size={92} color={C.gold} ink={C.ink} rot={2} w={620} />
    <Label text="WHAT SHOULD I" x={540} y={760} at={a} size={58} rot={-1} w={820} />
    <Label text="MAKE NEXT?" x={540} y={890} at={a + 8} size={66} color={C.gold} ink={C.ink} rot={2} w={720} />
  </AbsoluteFill>; };

const SCENES: [string, React.FC, string][] = [
  ["a-hook", Hook, "thump"], ["b-frame", Frame, "whoosh"], ["c-title", Title, "whoosh"],
  ["d-rules", Rules, "whoosh"], ["e-best", Best, "whoosh"], ["f-assist", Assists, "whoosh"],
  ["g-same", Same, "riser"], ["h-clear", Clear, "whoosh"], ["h2-keypass", KeyPass, "whoosh"],
  ["i-goals", Goals, "whoosh"], ["j-impact", Impact, ""], ["k2-kdb2", Kdb2, "whoosh"],
  ["k3-bru2", Bru2, "riser"], ["k-twist", Twist, "riser"], ["n2-career", Career, "whoosh"],
  ["l-verdict", Verdict, "riser"], ["m-paper", Paper, "whoosh"], ["n-titles", Titles, "shimmer"],
  ["o-last", Last, ""], ["p-close", Close, "whoosh"],
];
// A Sequence with an undefined `from` renders across the WHOLE composition
// instead of failing, so an unknown id has to throw rather than slip through.
for (const [id] of SCENES) if (!TIMING[id]) throw new Error("no timing for scene " + id);
for (const id of Object.keys(TIMING)) if (!SCENES.some(([s]) => s === id)) throw new Error("scene " + id + " is not placed");

let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["p-close"][1] += 30;
export const EP12_TOTAL = AT["p-close"][0] + AT["p-close"][1];
if (EP12_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");

export const Ep12Short: React.FC = () => <AbsoluteFill style={{ background: C.ink, fontFamily: DISPLAY }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep12/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.26} />}</Sequence>)}
</AbsoluteFill>;
