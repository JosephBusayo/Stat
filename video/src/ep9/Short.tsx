// Episode 009. Three matchups from the Bible, rated by difficulty.
//
// The source here is a book, so the type is the hero and the scripture is
// quoted verbatim on parchment. The palette leaves football behind: kraft and
// ink, with gold for the scripture's own numbers and terracotta for the
// difficulty words.
//
// The rule this episode lives or dies by: a sourced number and an opinion must
// never look alike. Every figure on screen is the Bible's own, set as a Num in
// gold. Every difficulty is a WORD, set in terracotta on a torn card, and the
// episode says out loud that the ratings are opinion. No score, no bar, no
// rating out of ten, anywhere.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Label, Num, Photo, TIMING, Torn, Watermark, cue, part, usePop, DISPLAY, BODY } from "./kit";

const TERRA = "#C2673F", KRAFT = "#D8C9A8";
const JAW = "ep9/jawbone.jpg", DEATH = "ep9/death.jpg";

/** Kraft paper. Bg has no kraft sheet, so the chalk one is tinted. */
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

/** Scripture, set as scripture: serif italic on torn parchment, with the
 *  reference underneath. Never used for anything this episode asserts itself. */
const Verse: React.FC<{ t: string; ref: string; y: number; at: number; size?: number; h?: number }> =
({ t, ref, y, at, size = 44, h = 420 }) => {
  const p = usePop(at); const f = useCurrentFrame();
  if (f < at) return null;
  return <div style={{ position: "absolute", left: 60, top: y, opacity: Math.min(1, p * 2.2),
    transform: `translateY(${(1 - p) * 40}px)` }}>
    <Torn w={960} h={h} color={KRAFT} seed={"v" + ref} tear={[14, 9, 13, 9]} />
    <div style={{ position: "absolute", inset: 0, padding: "52px 64px", display: "flex",
      flexDirection: "column", justifyContent: "center" }}>
      <div style={{ fontFamily: BODY, fontStyle: "italic", fontWeight: 500, fontSize: size,
        lineHeight: 1.3, color: C.ink }}>{t}</div>
      <div style={{ marginTop: 26, fontFamily: DISPLAY, fontWeight: 700, fontSize: 28,
        letterSpacing: ".14em", color: TERRA }}>{ref}</div>
    </div></div>;
};

/** The difficulty verdict. A word on a card, never a number. */
const Rating: React.FC<{ word: string; at: number; y: number }> = ({ word, at, y }) => {
  const p = usePop(at, { damping: 13, stiffness: 150, mass: 0.9 }); const f = useCurrentFrame();
  if (f < at) return null;
  return <>
    <Burst x={540} y={y + 90} r={280} at={at + 3} color={TERRA} />
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, textAlign: "center",
      fontFamily: DISPLAY, fontWeight: 900, fontSize: 130, letterSpacing: "-.03em", color: C.chalk,
      transform: `scale(${0.4 + p * 0.6}) rotate(${(1 - p) * -8}deg)`,
      textShadow: "5px 8px 0 rgba(12,18,15,.45)" }}>{word}</div>
    <Label text="DIFFICULTY" x={540} y={y - 50} at={at} color={C.ink} ink="#fff" size={34} rot={-1} />
  </>;
};

const Hook: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="THREE FIGHTS FROM THE BIBLE" y={560} at={cue("a-hook", "t")} size={94} color={C.gold} />
  <Big t="NOT WHO WINS" y={1010} at={cue("a-hook", "q")} size={80} />
  <Big t="HOW HARD IT WOULD BE" y={1180} at={part("a-hook", "q", 0.5)} size={80} color={TERRA} />
</AbsoluteFill>;

const Goliath: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Label text="GOLIATH OF GATH" x={540} y={220} at={cue("b-goliath", "who")} color={C.gold} ink={C.ink} size={54} rot={-1} w={760} />
  <Verse t="&ldquo;whose height was six cubits and a span&rdquo;" ref="1 SAMUEL 17:4" y={330} at={cue("b-goliath", "h")} h={300} size={48} />
  <Label text="THE TEXT GIVES NO HEIGHT IN FEET" x={540} y={700} at={part("b-goliath", "h", 0.55)} color={TERRA} ink="#fff" size={34} rot={1} w={800} />
  <Num to={5000} at={cue("b-goliath", "arm")} x={320} y={980} size={150} color={C.gold} />
  <Label text="SHEKELS OF BRASS" x={320} y={1090} at={cue("b-goliath", "arm") + 10} color={C.chalk} ink={C.ink} size={28} rot={-1} w={420} />
  <Num to={600} at={cue("b-goliath", "sp")} x={770} y={980} size={150} color={C.gold} />
  <Label text="THE SPEAR HEAD" x={770} y={1090} at={cue("b-goliath", "sp") + 10} color={C.chalk} ink={C.ink} size={28} rot={1} w={400} />
  <Big t="AND A MAN IN FRONT OF HIM JUST TO CARRY THE SHIELD" y={1300} at={part("b-goliath", "sp", 0.55)} size={58} />
</AbsoluteFill>;

const Three: React.FC = () => <AbsoluteFill><Bg c="green" /><Watermark light />
  <Label text="DAVID'S THREE MIGHTY MEN" x={540} y={220} at={cue("c-three", "who")} color={C.gold} ink={C.ink} size={50} rot={-1} w={840} />
  <Big t="THE FIRST" y={360} at={cue("c-three", "ad")} size={64} />
  <Num to={800} at={cue("c-three", "ad") + 8} x={540} y={640} size={280} color={C.gold} />
  <Label text="SLAIN AT ONE TIME" x={540} y={820} at={cue("c-three", "ad") + 18} color={C.chalk} ink={C.ink} size={40} rot={1} />
  <Verse t="&ldquo;he lift up his spear against eight hundred, whom he slew at one time&rdquo;" ref="2 SAMUEL 23:8" y={960} at={cue("c-three", "cf")} h={330} size={40} />
  <Label text="CHRONICLES SAYS 300. BOTH ARE SCRIPTURE." x={540} y={1430} at={part("c-three", "cf", 0.45)} color={TERRA} ink="#fff" size={32} rot={1} w={900} />
  <Label text="1 CHRONICLES 11:11" x={540} y={1540} at={part("c-three", "cf", 0.7)} color={C.ink} ink="#fff" size={28} rot={-1} w={460} />
</AbsoluteFill>;

const Eleazar: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Label text="ELEAZAR, THE SECOND" x={540} y={260} at={cue("d-eleazar", "el")} color={C.gold} ink={C.ink} size={50} rot={-1} w={760} />
  <Verse t="&ldquo;he smote the Philistines until his hand was weary, and his hand clave unto the sword&rdquo;" ref="2 SAMUEL 23:10" y={420} at={part("d-eleazar", "el", 0.3)} h={480} size={46} />
  <Verse t="&ldquo;and the people returned after him only to spoil&rdquo;" ref="2 SAMUEL 23:10" y={1000} at={cue("d-eleazar", "af")} h={330} size={44} />
  <Label text="THE ARMY CAME BACK ONLY TO COLLECT" x={540} y={1500} at={part("d-eleazar", "af", 0.6)} color={TERRA} ink="#fff" size={34} rot={1} w={860} />
</AbsoluteFill>;

const Shammah: React.FC = () => <AbsoluteFill><Bg c="green" /><Watermark light />
  <Label text="SHAMMAH, THE THIRD" x={540} y={260} at={cue("e-shammah", "sh")} color={C.gold} ink={C.ink} size={50} rot={-1} w={740} />
  <Big t="THE PHILISTINES CAME, AND EVERYONE RAN" y={400} at={part("e-shammah", "sh", 0.4)} size={62} />
  <Verse t="&ldquo;But he stood in the midst of the ground, and defended it&rdquo;" ref="2 SAMUEL 23:12" y={760} at={cue("e-shammah", "st")} h={400} size={46} />
  <Label text="A FIELD OF LENTILS. ON HIS OWN." x={540} y={1320} at={part("e-shammah", "st", 0.6)} color={TERRA} ink="#fff" size={44} rot={-1} w={840} />
</AbsoluteFill>;

const Samson: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="AND SAMSON" y={170} at={cue("f-samson", "who")} size={96} color={C.gold} />
  <Photo src={JAW} w={430} h={590} x={300} y={960} at={cue("f-samson", "li")} from="left" rot={-2} />
  <Photo src={DEATH} w={430} h={590} x={780} y={960} at={cue("f-samson", "gt")} from="right" rot={2} />
  <Label text="A LION, WITH NOTHING IN HIS HAND" x={540} y={1060} at={cue("f-samson", "li") + 10} color={C.chalk} ink={C.ink} size={34} rot={-1} w={820} />
  <Num to={1000} at={cue("f-samson", "jw")} x={540} y={1250} size={210} color={C.gold} />
  <Label text="WITH THE JAWBONE OF A DONKEY" x={540} y={1400} at={cue("f-samson", "jw") + 14} color={C.chalk} ink={C.ink} size={38} rot={1} w={860} />
  <Label text="HE CARRIED THE GATES OF GAZA UP A HILL" x={540} y={1540} at={cue("f-samson", "gt")} color={C.chalk} ink={C.ink} size={30} rot={-1} w={840} />
  <Label text="THE SPIRIT OF THE LORD CAME UPON HIM" x={540} y={1660} at={cue("f-samson", "sp")} color={TERRA} ink="#fff" size={30} rot={1} w={860} />
</AbsoluteFill>;

const Fight: React.FC<{ n: string; a: string; b: string; word: string; scene: string; children?: React.ReactNode }> =
({ n, a, b, word, scene, children }) => <AbsoluteFill><Kraft /><Watermark />
  <Label text={n} x={540} y={200} at={cue(scene, "t")} color={C.ink} ink="#fff" size={46} rot={-1} w={420} />
  <Big t={a} y={310} at={cue(scene, "t")} size={74} color={C.ink} />
  <Big t="AGAINST" y={520} at={part(scene, "t", 0.5)} size={46} color={TERRA} />
  <Big t={b} y={620} at={part(scene, "t", 0.65)} size={74} color={C.ink} />
  <Rating word={word} at={cue(scene, "r")} y={900} />
  {children}</AbsoluteFill>;

const F1: React.FC = () => <Fight n="FIGHT ONE" a="THE THREE MIGHTY MEN" b="GOLIATH" word="LOW" scene="g-fight1">
  <Label text="HE IS ONE MAN" x={540} y={1330} at={cue("g-fight1", "w")} color={C.ink} ink="#fff" size={46} rot={-1} w={620} />
  <Big t="A SHEPHERD BOY WITH A SLING HAD ALREADY DONE IT" y={1430} at={part("g-fight1", "w", 0.45)} size={54} color={C.ink} />
</Fight>;

const F2: React.FC = () => <Fight n="FIGHT TWO" a="SAMSON" b="GOLIATH" word="MID" scene="h-fight2">
  <Label text="THE ONLY ONE IN ARMOUR" x={540} y={1340} at={cue("h-fight2", "w")} color={C.ink} ink="#fff" size={38} rot={-1} w={660} />
  <Big t="SAMSON HAS NEVER FOUGHT WITH A WEAPON HE BROUGHT HIMSELF" y={1430} at={cue("h-fight2", "w2")} size={50} color={C.ink} />
</Fight>;

const F3: React.FC = () => <Fight n="FIGHT THREE" a="THE THREE MIGHTY MEN" b="SAMSON" word="EXTREME" scene="i-fight3">
  <Num to={3000} at={cue("i-fight3", "w")} x={540} y={1330} size={170} color={TERRA} />
  <Label text="PEOPLE ON THAT ROOF" x={540} y={1470} at={part("i-fight3", "w", 0.6)} color={C.ink} ink="#fff" size={38} rot={1} w={620} />
  <Label text="MORE IN HIS DEATH THAN IN HIS LIFE" x={540} y={1580} at={cue("i-fight3", "w2")} color={C.ink} ink="#fff" size={34} rot={-1} w={800} />
</Fight>;

const Caveat: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Big t="THE HONEST PROBLEM WITH FIGHT THREE" y={320} at={cue("j-caveat", "c")} size={66} color={C.gold} />
  <Big t="THE THREE WERE MEN" y={700} at={cue("j-caveat", "c2")} size={82} />
  <Big t="SAMSON WAS A MAN THE SPIRIT CAME UPON" y={900} at={part("j-caveat", "c2", 0.5)} size={68} color={TERRA} />
  <Big t="THAT IS NOT A FAIR FIGHT. IT IS A DIFFERENT CATEGORY." y={1320} at={cue("j-caveat", "c3")} size={56} />
</AbsoluteFill>;

const Note: React.FC = () => <AbsoluteFill><Kraft /><Watermark />
  <Big t="EVERY NUMBER HERE IS THE BIBLE'S OWN" y={560} at={cue("k-note", "n")} size={72} color={C.ink} />
  <Big t="THE DIFFICULTY RATINGS ARE MINE" y={1000} at={cue("k-note", "n2")} size={72} color={TERRA} />
  <Big t="AND THEY ARE ONLY AN OPINION" y={1180} at={part("k-note", "n2", 0.55)} size={72} color={TERRA} />
</AbsoluteFill>;

const Close: React.FC = () => <AbsoluteFill><Bg c="ink" /><Watermark light />
  <Photo src={DEATH} w={400} h={520} x={540} y={1760} at={0} from="bottom" rot={-2} />
  <Big t="SO, WHO ARE YOU TAKING?" y={420} at={cue("l-close", "w")} size={92} color={C.gold} />
  <Label text="WHAT SHOULD I MAKE NEXT?" x={540} y={900} at={cue("l-close", "a")} color={C.gold} ink={C.ink} size={54} rot={-1} w={920} />
</AbsoluteFill>;

const SCENES: [string, React.FC, string][] = [
  ["a-hook", Hook, "thump"], ["b-goliath", Goliath, "riser"], ["c-three", Three, "whoosh"],
  ["d-eleazar", Eleazar, "whoosh"], ["e-shammah", Shammah, "whoosh"], ["f-samson", Samson, "riser"],
  ["g-fight1", F1, "thump"], ["h-fight2", F2, "thump"], ["i-fight3", F3, "thump"],
  ["j-caveat", Caveat, "riser"], ["k-note", Note, "whoosh"], ["l-close", Close, "whoosh"],
];
// A Sequence with an undefined `from` renders across the WHOLE composition
// instead of failing, so an unknown id has to throw rather than slip through.
for (const [id] of SCENES) if (!TIMING[id]) throw new Error("no timing for scene " + id);
for (const id of Object.keys(TIMING)) if (!SCENES.some(([s]) => s === id)) throw new Error("scene " + id + " is not placed");

let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["l-close"][1] += 45;
export const EP9_TOTAL = AT["l-close"][0] + AT["l-close"][1];
if (EP9_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");

export const Ep9Short: React.FC = () => <AbsoluteFill style={{ background: C.ink, fontFamily: "Satoshi, Inter, sans-serif" }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep9/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.26} />}</Sequence>)}
</AbsoluteFill>;
