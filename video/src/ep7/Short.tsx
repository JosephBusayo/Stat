// Episode 007. Buffon against Casillas, prime for prime. Vertical, cut paper.
//
// Buffon is ALWAYS left, on Italy blue. Casillas is ALWAYS right, on Spain red.
// Their clubs are both monochrome, so the colours come from the countries each
// man captained to a World Cup, which is also where half the episode lives.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Deal, Halves, Label, Medal, Num, Photo, TIMING, Torn, Watermark, cue, part, usePop, useBoil, DISPLAY } from "./kit";

const BUF = "ep7/buffon.jpg", CAS = "ep7/casillas.jpg";
const HX = 288, SX = 792;

/** Both men up top, a sheet of chalk paper below for the evidence. */
const Duel: React.FC<{ title: string; titleAt?: number; first?: boolean; children?: React.ReactNode }> =
({ title, titleAt = 0, first, children }) => {
  const sheet = usePop(first ? 0 : -60, { damping: 18, stiffness: 120, mass: 0.9 });
  return <AbsoluteFill><Halves at={first ? 0 : -60} under="chalk" /><Watermark light />
    <Photo src={BUF} w={430} h={560} x={HX} y={840} at={first ? 0 : -60} from="left" rot={-2} />
    <Photo src={CAS} w={430} h={560} x={SX} y={840} at={first ? 0 : -60} from="right" rot={2} />
    <div style={{ position: "absolute", left: 24, top: 884 }}>
      <div style={{ transform: `translateY(${(1 - sheet) * 1100}px)` }}>
        <Torn w={1032} h={850} color="#EDF1EC" seed="sheet7" tear={[16, 8, 12, 8]} /></div></div>
    <Label text="BUFFON" x={252} y={880} color={C.blue} ink="#fff" size={38} rot={-2} at={first ? 8 : -60} />
    <Label text="CASILLAS" x={836} y={880} color={C.red} ink="#fff" size={38} rot={2} at={first ? 10 : -60} />
    <Label text={title} x={540} y={980} at={titleAt} color={C.ink} ink="#fff" size={46} rot={-1} />
    {children}</AbsoluteFill>;
};

const Wipe: React.FC<{ at: number; dir?: 1 | -1; children: React.ReactNode }> = ({ at, dir = 1, children }) => {
  const p = usePop(at, { damping: 20, stiffness: 130, mass: 0.8 }); const f = useCurrentFrame();
  if (f < at) return null;
  return <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 1080 * dir}px)`, boxShadow: "0 0 60px rgba(0,0,0,.45)" }}>{children}</AbsoluteFill>;
};

const Ticket: React.FC<{ x: number; y: number; at: number; c: string; t: string; r: number }> =
({ x, y, at, c, t, r }) => {
  const p = usePop(at); const f = useCurrentFrame(); const b = useBoil(t);
  if (f < at) return null;
  return <div style={{ position: "absolute", left: x - 215, top: y - 90,
    transform: `rotate(${r + b.r}deg) scale(${interpolate(p, [0, 1], [1.7, 1])})`, opacity: Math.min(1, p * 3) }}>
    <Torn w={430} h={180} color={c} seed={t}>
      <span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 52, color: "#fff", letterSpacing: "-.02em" }}>{t}</span>
    </Torn></div>;
};

const A: React.FC = () => { const c = cue("a-hook", "cas"), q = cue("a-hook", "q");
  return <AbsoluteFill><Halves at={-60} /><Watermark light />
    <Label text="IF YOU KNOW BALL" x={540} y={300} at={-6} size={74} rot={-2} out={q - 5} />
    <Photo src={BUF} w={470} h={610} x={286} y={1700} at={-4} from="left" rot={-3} />
    <Photo src={CAS} w={470} h={610} x={794} y={1700} at={c - 6} from="right" rot={3} />
    <Label text="BUFFON" x={282} y={1744} color={C.chalk} ink={C.blue} size={70} rot={-3} at={c} />
    <Label text="CASILLAS" x={800} y={1744} color={C.chalk} ink={C.red} size={62} rot={3} at={c + 6} />
    <Label text="ONE ERA" x={540} y={430} at={q} size={104} rot={-3} w={700} />
    <Label text="WHO WAS BETTER?" x={540} y={600} at={part("a-hook", "q", 0.5)} size={76} color={C.gold} rot={2} w={940} />
  </AbsoluteFill>; };

const B: React.FC = () => { const b = cue("b-gap", "buf"), y = cue("b-gap", "yrs");
  return <AbsoluteFill><Bg c="red" /><Watermark light />
    <Label text="CHAMPIONS LEAGUE" x={540} y={300} at={2} size={58} rot={-2} />
    <Photo src={CAS} w={520} h={670} x={560} y={1180} at={4} from="bottom" rot={2} />
    {[0, 1, 2].map((i) => <Medal key={i} x={300 + i * 240} y={1420} at={10 + i * 9} won s={150} />)}
    <Label text="CASILLAS WON IT 3 TIMES" x={540} y={1640} at={34} size={50} color={C.chalk} ink={C.red} rot={-1} w={940} />
    <Wipe at={b}><Bg c="blue" /><Watermark light />
      <Label text="BUFFON REACHED 3 FINALS" x={540} y={290} at={b + 4} size={50} color={C.chalk} ink={C.blue} rot={-2} w={960} />
      <Photo src={BUF} w={500} h={650} x={560} y={1120} at={b + 6} from="bottom" rot={-2} />
      {[0, 1, 2].map((i) => <Medal key={i} x={300 + i * 240} y={1360} at={b + 12 + i * 8} won={false} s={150} />)}
      <Label text="2003" x={272} y={1560} at={y} size={62} color={C.chalk} ink={C.ink} rot={-3} />
      <Label text="2015" x={540} y={1600} at={part("b-gap", "yrs", 0.35)} size={62} color={C.chalk} ink={C.ink} rot={2} />
      <Label text="2017" x={812} y={1560} at={part("b-gap", "yrs", 0.7)} size={62} color={C.chalk} ink={C.ink} rot={-2} />
      <Label text="LOST ALL THREE" x={540} y={1750} at={part("b-gap", "yrs", 0.9)} size={62} color={C.gold} rot={-1} w={880} />
    </Wipe></AbsoluteFill>; };

const Title: React.FC = () => { const p = cue("c-title", "p");
  return <AbsoluteFill><Halves /><Watermark light />
    <Photo src={BUF} w={430} h={560} x={286} y={1800} from="left" rot={-3} />
    <Photo src={CAS} w={430} h={560} x={794} y={1800} from="right" rot={3} />
    <Label text="PARK THE TROPHIES" x={540} y={320} at={2} size={56} rot={-2} out={p - 5} />
    <Label text="PRIME" x={498} y={360} at={p} size={150} rot={-3} color={C.gold} w={640} />
    <Label text="FOR PRIME" x={580} y={600} at={part("c-title", "p", 0.25)} size={116} rot={2} w={820} />
  </AbsoluteFill>; };

const Rules: React.FC = () => { const f = cue("d-rules", "fair");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="THE RULES" x={540} y={300} at={0} size={62} color={C.green} ink="#fff" rot={-2} />
    <Ticket x={290} y={560} at={6} c={C.blue} t="JUVENTUS" r={-4} />
    <Ticket x={790} y={580} at={14} c={C.red} t="REAL MADRID" r={3} />
    <Label text="4 CHAMPIONS LEAGUE SEASONS" x={540} y={820} at={22} size={44} color={C.ink} ink="#fff" rot={-1} w={980} />
    <Num to={34} x={330} y={1180} at={f} color={C.blue} size={240} />
    <Num to={35} x={760} y={1180} at={f + 6} color={C.red} size={240} />
    <Label text="GAMES EACH" x={540} y={1380} at={f + 14} size={54} color={C.gold} rot={2} w={620} />
    <Label text="SAME QUESTIONS FOR BOTH" x={540} y={1620} at={part("d-rules", "fair", 0.65)} size={44} color={C.ink} ink="#fff" rot={-2} w={940} />
  </AbsoluteFill>; };

const Saves: React.FC = () => { const b = cue("e-saves", "b"), r = cue("e-saves", "rate");
  return <Duel title="SAVES" titleAt={2} first>
    <Num to={115} x={790} y={1260} at={cue("e-saves", "c") + 6} color={C.red} size={230} />
    <Num to={99} x={310} y={1260} at={b + 4} color={C.blue} size={230} />
    <Deal n={23} at={r} x={640} y={1430} cols={12} size={30} kind="dot" color={C.red} />
    <Label text="CASILLAS WAS BUSIER" x={540} y={1600} at={r + 10} size={48} color={C.gold} rot={-2} w={880} />
    <Label text="3.29 SAVES A GAME" x={540} y={1700} at={part("e-saves", "rate", 0.6)} size={40} color={C.ink} ink="#fff" rot={1} w={720} />
  </Duel>; };

const Concede: React.FC = () => { const p = cue("f-concede", "per");
  return <Duel title="GOALS CONCEDED" titleAt={2}>
    <Num to={26} x={310} y={1270} at={cue("f-concede", "b") + 4} color={C.blue} size={230} />
    <Num to={38} x={790} y={1270} at={cue("f-concede", "c") + 4} color={C.red} size={230} />
    <Label text="0.76 A GAME" x={300} y={1470} at={p} size={46} color={C.chalk} ink={C.blue} rot={-2} />
    <Label text="1.09 A GAME" x={790} y={1470} at={p + 8} size={46} color={C.chalk} ink={C.red} rot={2} />
    <Label text="BUFFON LET IN FAR FEWER" x={540} y={1660} at={part("f-concede", "per", 0.72)} size={46} color={C.gold} rot={-1} w={940} />
  </Duel>; };

const Clean: React.FC = () => { const n = cue("g-clean", "n");
  return <Duel title="CLEAN SHEETS" titleAt={2}>
    <Deal n={17} at={cue("g-clean", "b")} x={300} y={1180} cols={5} size={52} kind="dot" color={C.blue} />
    <Deal n={13} at={cue("g-clean", "c")} x={780} y={1180} cols={5} size={52} kind="dot" color={C.red} />
    <Num to={17} x={310} y={1540} at={n} color={C.blue} size={190} />
    <Num to={13} x={790} y={1540} at={n + 6} color={C.red} size={190} />
    <Label text="1 IN 2" x={300} y={1680} at={n + 14} size={46} color={C.chalk} ink={C.blue} rot={-2} />
    <Label text="1 IN 3" x={790} y={1680} at={n + 18} size={46} color={C.chalk} ink={C.red} rot={2} />
  </Duel>; };

const Rate: React.FC = () => { const f = cue("h-rate", "fair");
  return <Duel title="SHOTS ON TARGET SAVED" titleAt={2}>
    <Num to={79} x={310} y={1300} at={cue("h-rate", "r") + 6} color={C.blue} size={220} suffix="%" />
    <Num to={75} x={790} y={1300} at={cue("h-rate", "r") + 16} color={C.red} size={220} suffix="%" />
    <Label text="NOT ALL GOALKEEPING" x={540} y={1540} at={f} size={48} color={C.gold} rot={-2} w={900} />
    <Label text="ONE OF THEM HAD A BETTER DEFENCE" x={540} y={1680} at={part("h-rate", "fair", 0.45)} size={38} color={C.ink} ink="#fff" rot={1} w={980} />
  </Duel>; };

const Country: React.FC = () => { const c = cue("i-country", "cas");
  return <AbsoluteFill><Halves at={-60} /><Watermark light />
    <Label text="BOTH WON THE WORLD CUP" x={540} y={280} at={2} size={48} rot={-2} w={960} />
    <Photo src={BUF} w={400} h={520} x={282} y={940} at={6} from="left" rot={-2} />
    <Photo src={CAS} w={400} h={520} x={798} y={940} at={8} from="right" rot={2} />
    <Label text="2006" x={282} y={1080} at={cue("i-country", "buf")} size={78} color={C.chalk} ink={C.blue} rot={-3} />
    <Label text="2010" x={798} y={1080} at={c} size={78} color={C.chalk} ink={C.red} rot={3} />
    <Label text="5 CLEAN SHEETS" x={282} y={1250} at={part("i-country", "buf", 0.5)} size={38} color={C.gold} rot={2} />
    <Label text="GOLDEN GLOVE" x={798} y={1250} at={part("i-country", "cas", 0.4)} size={38} color={C.gold} rot={-2} />
    <Label text="BEST KEEPER OF THE TOURNAMENT" x={540} y={1430} at={part("i-country", "buf", 0.8)} size={38} rot={-1} w={980} />
    <Label text="PLUS 2 EUROPEAN TITLES" x={798} y={1620} at={part("i-country", "cas", 0.75)} size={42} color={C.chalk} ink={C.red} rot={2} w={500} />
  </AbsoluteFill>; };

const Award: React.FC = () => { const t = cue("j-award", "tie"), h = cue("j-award", "how");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="WORLD'S BEST GOALKEEPER" x={540} y={280} at={2} size={46} color={C.green} ink="#fff" rot={-2} w={980} />
    {[0, 1, 2, 3, 4].map((i) => <Medal key={"b" + i} x={200 + i * 172} y={620} at={t + i * 6} won s={132} />)}
    {[0, 1, 2, 3, 4].map((i) => <Medal key={"c" + i} x={200 + i * 172} y={900} at={t + 32 + i * 6} won s={132} />)}
    <Num to={5} x={300} y={1240} at={t + 18} color={C.blue} size={250} />
    <Num to={5} x={780} y={1240} at={t + 50} color={C.red} size={250} />
    <Label text="FIVE EACH" x={540} y={1400} at={h} size={88} color={C.gold} rot={-2} w={700} />
    <Label text="CASILLAS, 5 IN A ROW" x={540} y={1570} at={part("j-award", "how", 0.4)} size={42} color={C.chalk} ink={C.red} rot={1} w={820} />
    <Label text="BUFFON, ACROSS 14 YEARS" x={540} y={1700} at={part("j-award", "how", 0.72)} size={42} color={C.chalk} ink={C.blue} rot={-2} w={880} />
  </AbsoluteFill>; };

const CasRec: React.FC = () => { const a = cue("k-cas", "a"), b = cue("k-cas", "b");
  return <AbsoluteFill><Bg c="red" /><Watermark light />
    <Label text="CASILLAS IN EUROPE" x={540} y={290} at={2} size={56} rot={-2} w={880} />
    <Photo src={CAS} w={450} h={580} x={760} y={1080} at={4} from="right" rot={3} />
    <Num to={177} x={290} y={660} at={a} color={C.chalk} size={180} />
    <Label text="APPEARANCES" x={286} y={740} at={a + 8} size={34} color={C.chalk} ink={C.ink} rot={-2} />
    <Num to={57} x={290} y={960} at={a + 14} color={C.chalk} size={180} />
    <Label text="CLEAN SHEETS" x={286} y={1040} at={a + 22} size={34} color={C.chalk} ink={C.ink} rot={2} />
    <Num to={20} x={290} y={1260} at={b} color={C.gold} size={180} />
    <Label text="SEASONS IN A ROW" x={300} y={1340} at={b + 8} size={34} color={C.chalk} ink={C.ink} rot={-1} />
    <Label text="FIRST KEEPER TO 100 WINS" x={540} y={1700} at={part("k-cas", "b", 0.6)} size={44} color={C.gold} rot={-1} w={940} />
  </AbsoluteFill>; };

const BufRec: React.FC = () => { const a = cue("l-buf", "a"), b = cue("l-buf", "b");
  return <AbsoluteFill><Bg c="blue" /><Watermark light />
    <Label text="BUFFON IN ITALY" x={540} y={290} at={2} size={56} rot={-2} w={800} />
    <Photo src={BUF} w={450} h={580} x={330} y={1120} at={4} from="left" rot={-3} />
    <Num to={13} x={790} y={700} at={a} color={C.chalk} size={230} />
    <Label text="GOALKEEPER OF THE YEAR" x={760} y={800} at={a + 10} size={32} color={C.chalk} ink={C.ink} rot={2} />
    <Num to={974} x={760} y={1120} at={b} color={C.gold} size={200} />
    <Label text="MINUTES UNBEATEN" x={768} y={1210} at={b + 12} size={34} color={C.chalk} ink={C.ink} rot={-2} />
    <Label text="STILL THE SERIE A RECORD" x={540} y={1700} at={part("l-buf", "b", 0.7)} size={46} color={C.gold} rot={-1} w={940} />
  </AbsoluteFill>; };

const Pens: React.FC = () => { const o = cue("l2-pens", "o"), n = cue("l2-pens", "n");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="AND THEN THERE ARE PENALTIES" x={540} y={300} at={o} size={54} color={C.ink} ink="#fff" rot={-2} w={940} />
    <Photo src={BUF} w={360} h={470} x={290} y={960} at={o + 6} from="left" rot={-2} />
    <Photo src={CAS} w={360} h={470} x={790} y={960} at={o + 10} from="right" rot={2} />
    <Num to={30} at={n} x={290} y={1200} size={250} color={C.blue} />
    <Num to={20} at={n + 10} x={790} y={1200} size={250} color={C.red} />
    <Label text="BUFFON" x={290} y={1390} at={n + 16} size={40} color={C.blue} ink="#fff" rot={-1} w={340} />
    <Label text="CASILLAS" x={790} y={1390} at={n + 20} size={40} color={C.red} ink="#fff" rot={1} w={340} />
    <Label text="PENALTIES SAVED. CAREER, AS RECORDED." x={540} y={1560} at={n + 26} size={34} color={C.ink} ink="#fff" rot={1} w={900} />
  </AbsoluteFill>; };

const SerieB: React.FC = () => { const w = cue("m-serieb", "w");
  return <AbsoluteFill><Bg c="blue" /><Watermark light />
    <Label text="JUVENTUS WERE SENT DOWN" x={540} y={300} at={2} size={48} rot={-2} w={980} />
    <Photo src={BUF} w={520} h={670} x={540} y={1240} at={6} from="bottom" rot={-2} />
    <Burst x={540} y={1540} r={420} at={w} color={C.gold} />
    <Label text="HE WENT WITH THEM" x={540} y={1480} at={w - 6} size={54} color={C.chalk} ink={C.ink} rot={2} w={900} />
    <Label text="WORLD CUP WINNER" x={540} y={1640} at={w} size={54} rot={-2} w={880} />
    <Label text="PLAYING IN SERIE B" x={540} y={1780} at={part("m-serieb", "w", 0.55)} size={70} color={C.gold} rot={1} w={900} />
  </AbsoluteFill>; };

const Ballon: React.FC = () => { const g = cue("n-ballon", "g");
  return <AbsoluteFill><Bg c="ink" /><Watermark light />
    <Label text="BALLON D'OR 2006" x={540} y={300} at={2} size={58} color={C.gold} rot={-2} w={880} />
    <Photo src={BUF} w={470} h={610} x={540} y={1180} at={6} from="bottom" rot={-2} />
    <Num to={2} x={540} y={1500} at={g} color={C.gold} size={300} suffix="ND" />
    <Label text="A GOALKEEPER" x={540} y={1640} at={g + 12} size={58} rot={-1} w={760} />
    <Label text="SECOND IN THE WORLD" x={540} y={1790} at={part("n-ballon", "g", 0.6)} size={54} color={C.gold} rot={2} w={880} />
  </AbsoluteFill>; };

const Verdict: React.FC = () => { const l = cue("o-verdict", "l"), r = cue("o-verdict", "r");
  return <AbsoluteFill><Bg c="chalk" /><Watermark />
    <Label text="RANKED BY THE SAME PEOPLE" x={540} y={280} at={2} size={46} color={C.green} ink="#fff" rot={-2} w={980} />
    <Label text="BEST OF THE DECADE" x={540} y={520} at={l} size={46} color={C.ink} ink="#fff" rot={-2} w={880} />
    <Label text="BEST OF 25 YEARS" x={540} y={680} at={part("o-verdict", "l", 0.35)} size={46} color={C.ink} ink="#fff" rot={2} w={820} />
    <Label text="BEST OF THE CENTURY" x={540} y={840} at={part("o-verdict", "l", 0.68)} size={46} color={C.ink} ink="#fff" rot={-1} w={900} />
    <Label text="BUFFON" x={330} y={1180} at={r} size={84} color={C.chalk} ink={C.blue} rot={-3} />
    <Label text="1ST" x={330} y={1330} at={r + 6} size={110} color={C.gold} rot={2} />
    <Label text="CASILLAS" x={780} y={1180} at={r + 14} size={72} color={C.chalk} ink={C.red} rot={3} />
    <Label text="2ND" x={780} y={1330} at={r + 20} size={110} color={C.ink} ink={C.chalk} rot={-2} />
    <Label text="ALL THREE TIMES" x={540} y={1620} at={part("o-verdict", "r", 0.78)} size={56} color={C.gold} rot={-1} w={880} />
  </AbsoluteFill>; };

const But: React.FC = () => { const c = cue("p-but", "c"), h = cue("p-but", "h");
  return <AbsoluteFill><Halves at={-60} under="chalk" /><Watermark light />
    <Label text="NOT AN OPINION POLL" x={540} y={290} at={2} size={56} rot={-2} w={940} />
    <Photo src={BUF} w={390} h={505} x={282} y={940} at={6} from="left" rot={-2} />
    <Photo src={CAS} w={390} h={505} x={798} y={940} at={8} from="right" rot={2} />
    <Num to={0} x={300} y={1340} at={c + 8} color={C.blue} size={290} />
    <Num to={3} x={780} y={1340} at={c} color={C.red} size={290} />
    <Label text="EUROPEAN CUPS" x={540} y={1470} at={c + 16} size={48} color={C.ink} ink="#fff" rot={-1} w={760} />
    <Label text="THE ONE HE NEVER GOT" x={540} y={1700} at={h} size={56} color={C.gold} rot={1} w={940} />
  </AbsoluteFill>; };

const Last: React.FC = () => { const m = cue("q-last", "m");
  return <AbsoluteFill><Halves at={-60} /><Watermark light />
    <Photo src={BUF} w={430} h={560} x={286} y={1820} from="left" rot={-3} />
    <Photo src={CAS} w={430} h={560} x={794} y={1820} from="right" rot={3} />
    <Label text="THE EXPERTS" x={286} y={420} at={2} size={44} color={C.chalk} ink={C.ink} rot={-2} />
    <Label text="BUFFON" x={286} y={560} at={10} size={66} color={C.gold} rot={2} />
    <Label text="THE MEDALS" x={794} y={420} at={m} size={44} color={C.chalk} ink={C.ink} rot={2} />
    <Label text="CASILLAS" x={794} y={560} at={m + 8} size={58} color={C.gold} rot={-2} />
  </AbsoluteFill>; };

const Close: React.FC = () => { const a = cue("r-close", "a");
  return <AbsoluteFill><Halves at={-60} /><Watermark light />
    <Photo src={BUF} w={430} h={560} x={286} y={1820} from="left" rot={-3} />
    <Photo src={CAS} w={430} h={560} x={794} y={1820} from="right" rot={3} />
    <Label text="WHO ARE YOU" x={540} y={380} at={0} size={74} rot={-2} w={880} />
    <Label text="PICKING?" x={540} y={520} at={6} size={92} color={C.gold} rot={2} w={620} />
    <Label text="WHAT SHOULD I" x={540} y={760} at={a} size={58} rot={-1} w={820} />
    <Label text="MAKE NEXT?" x={540} y={890} at={a + 8} size={66} color={C.gold} ink={C.ink} rot={2} w={720} />
  </AbsoluteFill>; };

const SCENES: [string, React.FC, string][] = [
  ["a-hook", A, "thump"], ["b-gap", B, "whoosh"], ["c-title", Title, "whoosh"], ["d-rules", Rules, "whoosh"],
  ["e-saves", Saves, "whoosh"], ["f-concede", Concede, ""], ["g-clean", Clean, "whoosh"], ["h-rate", Rate, ""],
  ["i-country", Country, "whoosh"], ["j-award", Award, "shimmer"], ["k-cas", CasRec, "whoosh"],
  ["l-buf", BufRec, "whoosh"], ["l2-pens", Pens, "whoosh"], ["m-serieb", SerieB, "riser"], ["n-ballon", Ballon, "shimmer"],
  ["o-verdict", Verdict, "riser"], ["p-but", But, "whoosh"], ["q-last", Last, ""], ["r-close", Close, "whoosh"],
];
// A Sequence with an undefined `from` renders across the WHOLE composition
// instead of failing, so an unknown id has to throw rather than slip through.
for (const [id] of SCENES) if (!TIMING[id]) throw new Error("no timing for scene " + id);
for (const id of Object.keys(TIMING)) if (!SCENES.some(([s]) => s === id)) throw new Error("scene " + id + " is not placed");

let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["r-close"][1] += 30;   // trimmed from 45: this episode gained the penalties scene
export const EP7_TOTAL = AT["r-close"][0] + AT["r-close"][1];
if (EP7_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");

export const Ep7Short: React.FC = () => <AbsoluteFill style={{ background: C.ink, fontFamily: "Satoshi, Inter, sans-serif" }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep7/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.26} />}</Sequence>)}
</AbsoluteFill>;
