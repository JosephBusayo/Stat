// Episode 010. Marco van Basten, as a mystery and then a reveal.
//
// The first two scenes carry NO face on purpose: the question is who this is,
// and a photograph would answer it before the voice does. Clues are set as
// cards on ink. The reveal is the first picture in the episode.
//
// The ending is that somebody inflated his record on a viral card. So this
// episode must be spotless about its own figures: the checker forbids the
// card's three unsourced totals, forbids an age at the third Ballon d'Or
// (we hold the year, not the date), and forbids any projected number for the
// career he did not get to have.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Label, Medal, Num, Photo, TIMING, Torn, Watermark, cue, part, usePop, DISPLAY } from "./kit";

const TERRA = "#C2673F", KRAFT = "#D8C9A8";
const VB = "ep10/vanbasten.jpg";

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

/** A clue card. Deliberately faceless: this is the half of the episode where
 *  the viewer is supposed to be guessing. */
const Clue: React.FC<{ t: string; y: number; at: number; size?: number }> = ({ t, y, at, size = 58 }) => {
  const p = usePop(at, { damping: 15, stiffness: 140, mass: 0.85 }); const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", left: 70, top: y, opacity: Math.min(1, p * 2.4),
    transform: `translateX(${(1 - p) * -80}px) rotate(${(1 - p) * -3}deg)` }}>
    <Torn w={940} h={190} color={KRAFT} seed={"c" + y} tear={[12, 8, 12, 8]} />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center",
      justifyContent: "center", padding: "0 54px", fontFamily: DISPLAY, fontWeight: 700,
      fontSize: size, lineHeight: 1.06, color: C.ink, textAlign: "center" }}>{t}</div></div>;
};

const Hook: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="WHO IS THIS?" y={210} at={0} size={64} color={TERRA} />
  <Clue t="THREE BALLON D'ORS" y={430} at={cue("a-hook", "t")} />
  <Clue t="THE LAST ONE IN 1992" y={700} at={cue("a-hook", "t2")} />
  <Clue t="FINAL MATCH AT 28" y={970} at={cue("a-hook", "t3")} />
</AbsoluteFill>;

const More: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Clue t="TWO EUROPEAN CUPS" y={300} at={cue("b-more", "m")} />
  <Clue t="A EUROPEAN CHAMPIONSHIP" y={560} at={part("b-more", "m", 0.5)} size={52} />
  <Clue t="TOP SCORER IN HOLLAND FOUR YEARS RUNNING" y={820} at={cue("b-more", "m2")} size={44} />
  <Big t="ANY IDEA YET?" y={1260} at={cue("b-more", "q")} size={92} color={C.gold} />
</AbsoluteFill>;

const Reveal: React.FC = () => <AbsoluteFill><Bg c="red" /><Watermark light />
  <Burst x={540} y={700} r={420} at={cue("c-reveal", "r")} color={C.gold} />
  <Photo src={VB} w={420} h={640} x={540} y={1020} at={cue("c-reveal", "r")} from="bottom" rot={-1.5} />
  <Big t="MARCO VAN BASTEN" y={1090} at={cue("c-reveal", "r") + 6} size={86} />
  <Big t="AJAX, THEN AC MILAN, THEN NOTHING AT ALL" y={1330} at={cue("c-reveal", "r2")} size={56} color={C.gold} />
</AbsoluteFill>;

const Ballon: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Label text="BALLON D'OR" x={540} y={230} at={0} color={C.gold} ink={C.ink} size={48} rot={-1} w={520} />
  {["1988", "1989", "1992"].map((y, i) =>
    <Big key={y} t={y} y={360 + i * 150} at={cue("d-ballon", "b") + i * 9} size={96} color={C.gold} />)}
  <Medal x={300} y={960} at={cue("d-ballon", "b") + 4} won s={130} />
  <Medal x={540} y={960} at={cue("d-ballon", "b") + 13} won s={130} />
  <Medal x={780} y={960} at={cue("d-ballon", "b") + 22} won s={130} />
  <Big t="FIFA WORLD PLAYER OF THE YEAR, 1992" y={1120} at={cue("d-ballon", "b2")} size={58} />
  <Big t="BEST PLAYER IN EUROPE, THREE TIMES" y={1400} at={cue("d-ballon", "b3")} size={58} color={TERRA} />
</AbsoluteFill>;

const Goals: React.FC = () => <AbsoluteFill><Bg c="green" /><Watermark light />
  <Label text="SERIE A, 1991/92" x={540} y={240} at={0} color={C.gold} ink={C.ink} size={48} rot={-1} w={600} />
  <Num to={25} at={cue("e-goals", "g")} x={320} y={560} size={230} color={C.gold} />
  <Label text="GOALS" x={320} y={710} at={cue("e-goals", "g") + 12} color={C.chalk} ink={C.ink} size={38} rot={-1} />
  <Num to={31} at={cue("e-goals", "g") + 10} x={770} y={560} size={230} color={C.chalk} />
  <Label text="GAMES" x={770} y={710} at={cue("e-goals", "g") + 20} color={C.chalk} ink={C.ink} size={38} rot={1} />
  <Num to={107} at={cue("e-goals", "g2")} x={540} y={1000} size={190} color={C.gold} />
  <Label text="MINUTES A GOAL" x={540} y={1140} at={cue("e-goals", "g2") + 12} color={C.chalk} ink={C.ink} size={40} rot={-1} />
  <Label text="TOP OF THE LEAGUE" x={540} y={1260} at={part("e-goals", "g2", 0.6)} color={TERRA} ink="#fff" size={40} rot={1} />
  <Big t="AND A EUROPEAN GOLDEN BOOT AT AJAX" y={1430} at={cue("e-goals", "g3")} size={54} />
</AbsoluteFill>;

const Stop: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="AND THEN HIS ANKLE WENT" y={280} at={cue("f-stop", "s")} size={88} color={TERRA} />
  <Big t="HIS LAST MATCH WAS THE 1993 EUROPEAN CUP FINAL" y={640} at={cue("f-stop", "s2")} size={60} />
  <Big t="MILAN LOST IT" y={900} at={part("f-stop", "s2", 0.7)} size={76} color={C.gold} />
  <Num to={86} at={cue("f-stop", "s3")} x={540} y={1240} size={210} color={C.chalk} />
  <Label text="OFF IN THE 86TH MINUTE" x={540} y={1400} at={cue("f-stop", "s3") + 14} color={C.chalk} ink={C.ink} size={40} rot={-1} />
  <Big t="HE NEVER PLAYED AGAIN" y={1520} at={part("f-stop", "s3", 0.65)} size={66} color={TERRA} />
</AbsoluteFill>;

const TwoYears: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="TWO WHOLE YEARS TRYING TO COME BACK" y={420} at={cue("g-two-years", "t")} size={76} />
  <Big t="17 AUGUST 1995" y={900} at={cue("g-two-years", "t2")} size={100} color={C.gold} />
  <Big t="HE GAVE UP. HE WAS 30." y={1180} at={part("g-two-years", "t2", 0.6)} size={76} color={TERRA} />
</AbsoluteFill>;

const Ages: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Big t="YOU WILL SEE BOTH NUMBERS" y={240} at={cue("h-ages", "a")} size={62} color={C.ink} />
  <Big t="AND BOTH ARE RIGHT" y={370} at={part("h-ages", "a", 0.6)} size={62} color={TERRA} />
  <Num to={28} at={cue("h-ages", "a2")} x={310} y={760} size={250} color={C.ink} />
  <Label text="LAST GAME" x={310} y={930} at={cue("h-ages", "a2") + 12} color={C.ink} ink="#fff" size={38} rot={-1} />
  <Num to={30} at={part("h-ages", "a2", 0.55)} x={780} y={760} size={250} color={TERRA} />
  <Label text="RETIRED" x={780} y={930} at={part("h-ages", "a2", 0.75)} color={TERRA} ink="#fff" size={38} rot={1} />
  <Big t="HE MISSED MILAN'S NEXT TITLE SEASON IN THE STAND" y={1200} at={cue("h-ages", "a3")} size={56} color={C.ink} />
</AbsoluteFill>;

const Card: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="YOU HAVE PROBABLY SEEN A CARD LIKE THIS" y={330} at={cue("i-card", "c")} size={68} />
  <Num to={13000} at={cue("i-card", "c2")} x={540} y={850} size={170} color={C.gold} />
  <Label text="LIKES, ROUGHLY" x={540} y={1000} at={cue("i-card", "c2") + 12} color={C.chalk} ink={C.ink} size={40} rot={-1} />
  <Burst x={540} y={1330} r={290} at={part("i-card", "c2", 0.6) + 4} color={TERRA} />
  <Big t="FOUR OF ITS LINES ARE WRONG" y={1260} at={part("i-card", "c2", 0.6)} size={78} />
</AbsoluteFill>;

const Line: React.FC<{ claim: string; truth: string; y: number; at: number }> = ({ claim, truth, y, at }) => {
  const p = usePop(at); const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", left: 70, top: y, width: 940, display: "flex",
    alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, p * 2.4),
    transform: `translateX(${(1 - p) * -60}px)` }}>
    <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 46, color: C.ink, opacity: 0.45,
      textDecoration: "line-through", textDecorationThickness: 5 }}>{claim}</div>
    <div style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 56, color: TERRA }}>{truth}</div>
  </div>;
};

const Wrong: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Label text="WHAT THE CARD SAYS, AND WHAT IS TRUE" x={540} y={220} at={0} color={C.ink} ink="#fff" size={36} rot={-1} w={880} />
  <Line claim="4 DUTCH TITLES" truth="3" y={420} at={cue("j-wrong", "w")} />
  <Line claim="5 ITALIAN TITLES" truth="4" y={640} at={cue("j-wrong", "w2")} />
  <Line claim="3 EUROPEAN CUPS" truth="2" y={860} at={cue("j-wrong", "w3")} />
  <Big t="THE THIRD CAME THE SEASON HE MISSED ENTIRELY" y={1120} at={cue("j-wrong", "w4")} size={58} color={C.ink} />
</AbsoluteFill>;

const Numbers: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Big t="AND THE TOTALS AT THE BOTTOM" y={280} at={cue("k-numbers", "n")} size={66} color={C.ink} />
  <Big t="ARE IN NO PUBLISHED RECORD OF HIS CAREER" y={420} at={part("k-numbers", "n", 0.5)} size={60} color={TERRA} />
  <div style={{ position: "absolute", left: 70, top: 800 }}>
    <Torn w={940} h={420} color="#EDF1EC" seed="claim10" tear={[14, 9, 13, 9]} /></div>
  <Big t="&ldquo;OVER 300 GOALS AT THE HIGHEST LEVEL&rdquo;" y={900} at={cue("k-numbers", "n2")} size={54} color={C.ink} w={860} />
  <Big t="NO MATCH TOTAL. NO ASSISTS." y={1070} at={part("k-numbers", "n2", 0.6)} size={54} color={TERRA} w={860} />
</AbsoluteFill>;

const Point: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="WHICH IS THE STRANGE PART" y={300} at={cue("l-point", "p")} size={76} color={C.gold} />
  <Big t="SOMEBODY INFLATED THE RECORD OF A MAN WHO WON THREE BALLON D'ORS AND STOPPED AT 28" y={640} at={cue("l-point", "p2")} size={60} />
  <Burst x={540} y={1400} r={300} at={cue("l-point", "p3") + 4} color={TERRA} />
  <Big t="IT DID NOT NEED THE HELP" y={1330} at={cue("l-point", "p3")} size={86} />
</AbsoluteFill>;

const Close: React.FC = () => <AbsoluteFill><Bg c="red" /><Watermark light />
  <Photo src={VB} w={380} h={560} x={540} y={1800} at={0} from="bottom" rot={-2} />
  <Big t="SO, HAD YOU GUESSED HIM?" y={400} at={cue("m-close", "w")} size={88} color={C.gold} />
  <Label text="WHAT SHOULD I MAKE NEXT?" x={540} y={880} at={cue("m-close", "a")} color={C.gold} ink={C.ink} size={54} rot={-1} w={920} />
</AbsoluteFill>;

const SCENES: [string, React.FC, string][] = [
  ["a-hook", Hook, "tick"], ["b-more", More, "tick"], ["c-reveal", Reveal, "thump"],
  ["d-ballon", Ballon, "shimmer"], ["e-goals", Goals, "whoosh"], ["f-stop", Stop, "riser"],
  ["g-two-years", TwoYears, "riser"], ["h-ages", Ages, "whoosh"], ["i-card", Card, "thump"],
  ["j-wrong", Wrong, "whoosh"], ["k-numbers", Numbers, ""], ["l-point", Point, "riser"],
  ["m-close", Close, "whoosh"],
];
// A Sequence with an undefined `from` renders across the WHOLE composition
// instead of failing, so an unknown id has to throw rather than slip through.
for (const [id] of SCENES) if (!TIMING[id]) throw new Error("no timing for scene " + id);
for (const id of Object.keys(TIMING)) if (!SCENES.some(([s]) => s === id)) throw new Error("scene " + id + " is not placed");

let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["m-close"][1] += 45;
export const EP10_TOTAL = AT["m-close"][0] + AT["m-close"][1];
if (EP10_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");

export const Ep10Short: React.FC = () => <AbsoluteFill style={{ background: C.ink, fontFamily: "Satoshi, Inter, sans-serif" }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep10/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.26} />}</Sequence>)}
</AbsoluteFill>;
