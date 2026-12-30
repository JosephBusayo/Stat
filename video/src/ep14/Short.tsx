// Episode 014. Nine goalkeepers of one era, vertical.
//
// Six of the nine have a photograph: Buffon and Casillas carried over from
// episode 007, and Dida, Julio Cesar, Lehmann and Reina supplied by the owner.
// Cech, van der Sar and Valdes have NONE. Commons refused this address on every
// attempt, as it did for episode 009. Their beats are built on type and numbers
// rather than on a borrowed face, because a photograph of the wrong man, or of
// the right man in the wrong shirt, is the one failure this project keeps
// paying for.
//
// Lehmann and Reina are the two smallest files, 250px wide, and they are also
// the two honourable mentions, so they sit in the smallest frames. That is luck
// rather than planning, but it is why nothing here is full bleed.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Bg, Burst, C, Label, Num, Photo, TIMING, Torn, Watermark, below, cue, part, usePop, DISPLAY } from "./kit";

// Photo calls staticFile itself, so this hands it the bare path. Wrapping it
// twice throws "already prefixed with the static base".
const P = (n: string) => `ep14/${n}.jpg`;

/** A keeper's name over a torn card, with his number under it. */
const Keeper: React.FC<{ name: string; n: number; at: number; x: number; y: number;
  color?: string; size?: number; sub?: string }> =
  ({ name, n, at, x, y, color = C.gold, size = 130, sub }) => (
  <>
    <Label text={name} x={x} y={y - below(size) + 10} at={at} size={30} color={C.chalk} ink={C.ink} />
    <Num to={n} at={at + 6} x={x} y={y} size={size} color={color} />
    {sub && <Label text={sub} x={x} y={y + below(size)} at={at + 12} size={26} color={C.ink} ink="#fff" />}
  </>
);

const Hook: React.FC = () => (<>
  <Bg c="ink" />
  <Label text="NINE KEEPERS" x={540} y={520} at={cue("s-hook","a")} size={78} color={C.chalk} ink={C.ink} />
  <Label text="ONE ERA" x={540} y={650} at={cue("s-hook","a") + 8} size={78} color={C.gold} ink={C.ink} />
  <Burst x={540} y={1080} r={330} at={cue("s-hook","b")} color={C.green} />
  <Num to={12} at={cue("s-hook","b") + 4} x={540} y={1030} size={250} color={C.chalk} />
  <Label text="CHAMPIONS LEAGUES" x={540} y={1030 + below(250, 34)} at={cue("s-hook","b") + 14} size={34} color={C.chalk} ink={C.ink} />
  <Label text="WHO WAS BEST?" x={540} y={1560} at={cue("s-hook","c")} size={62} color={C.terra} ink="#fff" />
</>);

const Ment: React.FC = () => (<>
  <Bg c="chalk" />
  <Label text="TWO HONOURABLE MENTIONS" x={540} y={300} at={cue("s-ment","a")} size={44} color={C.ink} ink="#fff" w={940} />
  <Photo src={P("lehmann")} w={400} h={560} x={320} y={960} at={cue("s-ment","b")} from="left" rot={-2} />
  <Label text="JENS LEHMANN" x={760} y={760} at={cue("s-ment","b") + 6} size={40} color={C.terra} ink="#fff" />
  <Label text="THE INVINCIBLES" x={760} y={880} at={cue("s-ment","b") + 14} size={32} color={C.ink} ink="#fff" />
  <Label text="EVERY MATCH" x={760} y={980} at={cue("s-ment","b") + 20} size={32} color={C.ink} ink="#fff" />
  <Num to={853} at={cue("s-ment","c")} x={540} y={1400} size={200} color={C.green} />
  <Label text="MINUTES, NO GOALS" x={540} y={1400 + below(200, 34)} at={cue("s-ment","c") + 12} size={34} color={C.ink} ink="#fff" />
  <Label text="TOOK IT FROM VAN DER SAR" x={540} y={1700} at={cue("s-ment","d")} size={34} color={C.gold} ink={C.ink} w={900} />
</>);

const Ment2: React.FC = () => (<>
  <Bg c="chalk" />
  <Photo src={P("reina")} w={400} h={530} x={760} y={820} at={cue("s-ment2","a")} from="right" rot={2} />
  <Label text="PEPE REINA" x={300} y={620} at={cue("s-ment2","a") + 4} size={44} color={C.terra} ink="#fff" />
  <Label text="3 GOLDEN GLOVES" x={300} y={740} at={cue("s-ment2","a") + 12} size={32} color={C.ink} ink="#fff" />
  <Keeper name="2005/06" n={20} at={cue("s-ment2","b")} x={200} y={1260} size={110} color={C.green} />
  <Keeper name="2006/07" n={19} at={cue("s-ment2","b") + 10} x={540} y={1260} size={110} color={C.green} />
  <Keeper name="2007/08" n={18} at={cue("s-ment2","b") + 20} x={880} y={1260} size={110} color={C.green} />
  <Label text="CLEAN SHEETS" x={540} y={1430} at={cue("s-ment2","b") + 26} size={30} color={C.ink} ink="#fff" />
  <Label text="NEITHER WON THE BIG ONE" x={540} y={1600} at={cue("s-ment2","c")} size={40} color={C.terra} ink="#fff" w={940} />
  <Label text="ONE BEHIND CASILLAS, ONE WITH NOTHING" x={540} y={1730} at={cue("s-ment2","d")} size={28} color={C.ink} ink="#fff" w={960} />
</>);

const Seven: React.FC = () => (<>
  <Bg c="green" />
  <Burst x={540} y={940} r={300} at={cue("s-seven","a")} color={C.gold} />
  <Num to={7} at={cue("s-seven","a") + 4} x={540} y={900} size={320} color={C.ink} />
  <Label text="LEFT" x={540} y={900 + below(320, 40)} at={cue("s-seven","a") + 14} size={40} color={C.ink} ink="#fff" />
</>);

const Peak: React.FC = () => (<>
  <Bg c="ink" />
  <Label text="BEST SEASON IN EUROPE" x={540} y={300} at={cue("s-peak","a")} size={44} color={C.gold} ink={C.ink} w={940} />
  <Label text="PETR CECH  2011/12" x={540} y={560} at={cue("s-peak","b")} size={38} color={C.chalk} ink={C.ink} />
  <Num to={58} at={cue("s-peak","b") + 8} x={340} y={760} size={150} color={C.glove} />
  <Label text="SAVES" x={340} y={760 + below(150)} at={cue("s-peak","b") + 16} size={30} color={C.chalk} ink={C.ink} />
  <Num to={5} at={cue("s-peak","b") + 12} x={740} y={760} size={150} color={C.glove} />
  <Label text="CLEAN SHEETS" x={740} y={760 + below(150)} at={cue("s-peak","b") + 20} size={30} color={C.chalk} ink={C.ink} />
  <Label text="CHELSEA WON IT THAT YEAR" x={540} y={1000} at={cue("s-peak","c")} size={34} color={C.green} ink="#fff" w={940} />
  <Photo src={P("dida")} w={320} h={320} x={290} y={1420} at={cue("s-peak","d")} from="left" rot={-2} />
  <Label text="DIDA  2004/05" x={790} y={1250} at={cue("s-peak","d") + 4} size={34} color={C.chalk} ink={C.ink} />
  <Num to={51} at={cue("s-peak","d") + 10} x={790} y={1410} size={130} color={C.terra} />
  <Label text="SAVES, 8 CLEAN SHEETS" x={790} y={1410 + below(130, 26)} at={cue("s-peak","d") + 18} size={26} color={C.chalk} ink={C.ink} w={480} />
  <Label text="VAN DER SAR  2008/09   SEVEN CLEAN SHEETS" x={540} y={1700} at={cue("s-peak","e")} size={30} color={C.gold} ink={C.ink} w={980} />
</>);

const Clean: React.FC = () => (<>
  <Bg c="chalk" />
  <Label text="CLEAN SHEETS IN EUROPE" x={540} y={300} at={cue("s-clean","a")} size={44} color={C.ink} ink="#fff" w={940} />
  <Keeper name="CASILLAS" n={43} at={cue("s-clean","b")} x={300} y={700} size={140} color={C.green} />
  <Keeper name="VALDES"   n={43} at={cue("s-clean","b") + 12} x={780} y={700} size={140} color={C.green} />
  <Keeper name="CECH"     n={41} at={cue("s-clean","c")} x={300} y={1160} size={140} color={C.glove} />
  <Keeper name="BUFFON"   n={40} at={cue("s-clean","c") + 12} x={780} y={1160} size={140} color={C.glove} />
  <Label text="THESE ARE MINIMUMS" x={540} y={1560} at={cue("s-clean","d")} size={40} color={C.terra} ink="#fff" w={880} />
  <Label text="NOBODY COUNTED THE NIGHTS OFF THE LIST" x={540} y={1680} at={cue("s-clean","d") + 10} size={26} color={C.ink} ink="#fff" w={980} />
</>);

const Ucl: React.FC = () => (<>
  <Bg c="ink" />
  <Label text="CHAMPIONS LEAGUES" x={540} y={290} at={cue("s-ucl","a")} size={48} color={C.gold} ink={C.ink} w={940} />
  <Keeper name="CASILLAS" n={3} at={cue("s-ucl","b")} x={300} y={640} size={130} color={C.gold} />
  <Keeper name="VALDES"   n={3} at={cue("s-ucl","b") + 12} x={780} y={640} size={130} color={C.gold} />
  <Keeper name="VAN DER SAR" n={2} at={cue("s-ucl","c")} x={300} y={1010} size={130} color={C.chalk} />
  <Keeper name="DIDA"       n={2} at={cue("s-ucl","c") + 12} x={780} y={1010} size={130} color={C.chalk} />
  <Keeper name="CECH"        n={1} at={cue("s-ucl","d")} x={300} y={1380} size={130} color={C.glove} />
  <Keeper name="JULIO CESAR" n={1} at={cue("s-ucl","d") + 12} x={780} y={1380} size={130} color={C.glove} />
  <Burst x={540} y={1720} r={190} at={cue("s-ucl","e")} color={C.terra} />
  <Label text="BUFFON" x={540} y={1620} at={cue("s-ucl","e") + 2} size={34} color={C.chalk} ink={C.ink} />
  <Num to={0} at={cue("s-ucl","e") + 6} x={540} y={1740} size={140} color={C.chalk} />
</>);

const Buff: React.FC = () => (<>
  <Bg c="green" />
  <Photo src={P("buffon")} w={420} h={560} x={540} y={700} at={cue("s-buff","a")} from="bottom" rot={-1} />
  <Num to={3} at={cue("s-buff","a") + 6} x={250} y={1080} size={160} color={C.gold} />
  <Label text="FINALS" x={250} y={1080 + below(160)} at={cue("s-buff","a") + 14} size={30} color={C.ink} ink="#fff" />
  <Num to={3} at={cue("s-buff","a") + 12} x={830} y={1080} size={160} color={C.terra} />
  <Label text="DEFEATS" x={830} y={1080 + below(160)} at={cue("s-buff","a") + 20} size={30} color={C.ink} ink="#fff" />
  <Label text="2003: MILAN v JUVENTUS" x={540} y={1330} at={cue("s-buff","b")} size={36} color={C.chalk} ink={C.ink} w={940} />
  <Label text="DIDA SAVED THREE PENALTIES" x={540} y={1450} at={cue("s-buff","c")} size={32} color={C.ink} ink="#fff" w={940} />
  <Burst x={540} y={1720} r={230} at={cue("s-buff","d")} color={C.gold} />
  <Label text="RANKED FIRST" x={540} y={1660} at={cue("s-buff","d") + 6} size={42} color={C.ink} ink="#fff" />
  <Label text="THREE TIMES" x={540} y={1770} at={cue("s-buff","d") + 14} size={42} color={C.ink} ink="#fff" />
</>);

const Country: React.FC = () => (<>
  <Bg c="chalk" />
  <Label text="FOR THEIR COUNTRIES" x={540} y={290} at={cue("s-country","a")} size={44} color={C.ink} ink="#fff" w={940} />
  <Photo src={P("casillas")} w={370} h={470} x={300} y={820} at={cue("s-country","b")} from="left" rot={-2} />
  <Label text="CASILLAS" x={790} y={640} at={cue("s-country","b") + 4} size={40} color={C.terra} ink="#fff" />
  <Label text="A WORLD CUP" x={790} y={760} at={cue("s-country","b") + 12} size={30} color={C.ink} ink="#fff" />
  <Label text="AND TWO EUROS" x={790} y={860} at={cue("s-country","b") + 18} size={30} color={C.ink} ink="#fff" />
  <Label text="BUFFON: A WORLD CUP" x={540} y={1180} at={cue("s-country","c")} size={34} color={C.ink} ink="#fff" w={900} />
  <Label text="DIDA: A WORLD CUP" x={540} y={1290} at={cue("s-country","c") + 12} size={34} color={C.ink} ink="#fff" w={900} />
  <Num to={20} at={cue("s-country","d")} x={540} y={1570} size={180} color={C.green} />
  <Label text="VALDES CAPS, AND HE WON BOTH" x={540} y={1570 + below(180, 28)} at={cue("s-country","d") + 14} size={28} color={C.ink} ink="#fff" w={960} />
</>);

const Verdict: React.FC = () => (<>
  <Bg c="ink" />
  <Label text="IN THE END" x={540} y={330} at={cue("s-verdict","a")} size={62} color={C.gold} ink={C.ink} />
  <Label text="MOST TROPHIES" x={540} y={640} at={cue("s-verdict","b")} size={30} color={C.chalk} ink={C.ink} />
  <Label text="CASILLAS / VALDES" x={540} y={750} at={cue("s-verdict","b") + 10} size={40} color={C.gold} ink={C.ink} w={900} />
  <Label text="BEST SEASON" x={540} y={950} at={cue("s-verdict","c")} size={30} color={C.chalk} ink={C.ink} />
  <Label text="CECH" x={540} y={1060} at={cue("s-verdict","c") + 10} size={40} color={C.glove} ink={C.ink} />
  <Label text="MOST CLEAN SHEETS" x={540} y={1260} at={cue("s-verdict","d")} size={30} color={C.chalk} ink={C.ink} />
  <Label text="LEVEL AT 43" x={540} y={1370} at={cue("s-verdict","d") + 10} size={40} color={C.green} ink="#fff" />
  <Label text="CALLED THE BEST" x={540} y={1600} at={cue("s-verdict","e")} size={36} color={C.chalk} ink={C.ink} w={900} />
  <Label text="NEVER WON IT" x={540} y={1720} at={cue("s-verdict","e") + 12} size={48} color={C.terra} ink="#fff" w={900} />
</>);

const Close: React.FC = () => (<>
  <Bg c="chalk" />
  <Label text="WHO ARE YOU" x={540} y={420} at={cue("s-close","a")} size={56} color={C.ink} ink="#fff" />
  <Label text="PICKING?" x={540} y={545} at={cue("s-close","a") + 8} size={56} color={C.gold} ink={C.ink} />
  <Photo src={P("casillas")} w={330} h={420} x={300} y={1120} at={cue("s-close","a") + 14} from="left" rot={-3} />
  <Photo src={P("buffon")}   w={330} h={430} x={780} y={1130} at={cue("s-close","a") + 20} from="right" rot={3} />
  <Label text="WHAT SHOULD I" x={540} y={1540} at={cue("s-close","b")} size={42} color={C.ink} ink="#fff" />
  <Label text="MAKE NEXT?" x={540} y={1660} at={cue("s-close","b") + 8} size={42} color={C.terra} ink="#fff" />
</>);

const SCENES: [string, React.FC][] = [
  ["s-hook", Hook], ["s-ment", Ment], ["s-ment2", Ment2], ["s-seven", Seven],
  ["s-peak", Peak], ["s-clean", Clean], ["s-ucl", Ucl], ["s-buff", Buff],
  ["s-country", Country], ["s-verdict", Verdict], ["s-close", Close],
];

// An unknown scene id must THROW. A Sequence with an undefined `from` renders
// across the WHOLE composition instead of failing, which printed episode 003's
// outro cards over all nineteen year cards before anyone noticed.
const AT: Record<string, [number, number]> = {};
{
  let f = 0;
  for (const [id] of SCENES) {
    const t = TIMING[id];
    if (!t) throw new Error(`no timing for scene ${id}`);
    AT[id] = [f, Math.round(t.dur * 30)];
    f += AT[id][1];
  }
  for (const k of Object.keys(TIMING)) if (!AT[k]) throw new Error(`timing holds scene ${k} that the composition never renders`);
}
AT["s-close"][1] += 30;
export const EP14_TOTAL = AT["s-close"][0] + AT["s-close"][1];
if (EP14_TOTAL > 5400) throw new Error(`${EP14_TOTAL} frames is over three minutes; YouTube will not treat it as a Short`);

export const Ep14Short: React.FC = () => (
  <AbsoluteFill style={{ background: C.ink, fontFamily: DISPLAY }}>
    <FontFaces />
    {SCENES.map(([id, S]) => (
      <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}>
        <S />
        <Audio src={staticFile(`audio-ep14/${id}.wav`)} />
      </Sequence>
    ))}
    <Watermark />
  </AbsoluteFill>
);
