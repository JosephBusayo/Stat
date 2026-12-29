// Episode 006. Hazard v Salah, prime for prime. Vertical, cut paper.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { FontFaces } from "../components/Fonts";
import { Ball, Bg, Burst, C, Cut, Deal, Halves, Label, Medal, Num, TIMING, Torn, Watermark, cue, part, usePop, useBoil, DISPLAY } from "./kit";

const HX = 285, SX = 800;
/** Duel layout: both players up top, a sheet of chalk paper below for the evidence. */
const Duel: React.FC<{ title: string; titleAt?: number; hWin?: number; sWin?: number; first?: boolean; children?: React.ReactNode }> = ({ title, titleAt = 0, hWin, sWin, first, children }) => {
  const sheet = usePop(first ? 0 : -60, { damping: 18, stiffness: 120, mass: 0.9 });
  return <AbsoluteFill><Halves at={first ? 0 : -60} under="chalk" /><Watermark light />
    <Cut pose="h_bust" h={700} x={HX - 5} y={905} at={first ? 0 : -60} from="left" rot={-2} lift={hWin} sink={sWin} />
    <Cut pose="s_bust" h={700} x={SX} y={905} at={first ? 0 : -60} from="right" rot={2} lift={sWin} sink={hWin} />
    <div style={{ position: "absolute", left: 24, top: 868, transform: `translateY(${(1 - sheet) * 1100}px)` }}><Torn w={1032} h={860} color="#EDF1EC" seed="sheet" tear={[16, 8, 12, 8]} /></div>
    <Label text="HAZARD" x={250} y={872} color={C.blue} ink="#fff" size={38} rot={-2} at={first ? 8 : -60} />
    <Label text="SALAH" x={830} y={872} color={C.red} ink="#fff" size={38} rot={2} at={first ? 10 : -60} />
    <Label text={title} x={540} y={966} at={titleAt} color={C.ink} ink="#fff" size={48} rot={-1} />
    {children}</AbsoluteFill>;
};
const Bubble: React.FC<{ t: string; x: number; y: number; at: number; c: string; r: number }> = (p) => <Label text={p.t} x={p.x} y={p.y} at={p.at} rot={p.r} size={40} color="#FBFBF6" ink={p.c} />;

const A: React.FC = () => { const m = cue("a-hook", "men"), sl = cue("a-hook", "sal"), w = cue("a-hook", "who"); return <AbsoluteFill><Halves at={-60} /><Watermark light />
  <Cut pose="h_bust" h={860} x={285} y={1610} at={-9} from="left" rot={-3} lift={part("a-hook", "haz", 0.6)} sink={sl} />
  <Cut pose="s_bust" h={860} x={800} y={1610} at={-7} from="right" rot={3} lift={sl} />
  <Label text="IF YOU KNOW BALL" x={540} y={310} at={-9} size={76} rot={-2} out={w - 5} />
  <Label text="PRIME HAZARD" x={300} y={500} at={part("a-hook", "haz", 0.6)} color={C.chalk} ink={C.blue} size={50} rot={3} out={w - 5} />
  <Label text="MENACE" x={270} y={640} at={part("a-hook", "men", 0.45)} color={C.gold} size={80} rot={-4} out={w - 5} />
  <Label text="PRIME SALAH" x={790} y={500} at={sl + 3} color={C.chalk} ink={C.red} size={50} rot={-3} out={w - 5} />
  <Label text="ONE YARD" x={800} y={640} at={part("a-hook", "sal", 0.5)} color={C.gold} size={72} rot={3} out={w - 5} />
  <Label text="WHO WAS" x={540} y={360} at={w} size={120} rot={-3} w={760} /><Label text="BETTER?" x={540} y={600} at={part("a-hook", "who", 0.55)} size={140} color={C.gold} rot={2} w={800} />
  <Label text="HAZARD" x={280} y={1610} at={part("a-hook", "haz", 0.6)} color={C.chalk} ink={C.blue} size={74} rot={-3} />
  <Label text="SALAH" x={810} y={1610} at={sl + 6} color={C.chalk} ink={C.red} size={74} rot={3} /></AbsoluteFill>; };

const Wipe: React.FC<{ at: number; children: React.ReactNode; dir?: 1 | -1 }> = ({ at, children, dir = 1 }) => { const p = usePop(at, { damping: 20, stiffness: 130, mass: 0.8 }); const f = useCurrentFrame(); if (f < at) return null;
  return <AbsoluteFill style={{ transform: `translateX(${(1 - p) * 1080 * dir}px)`, boxShadow: "0 0 60px rgba(0,0,0,.45)" }}>{children}</AbsoluteFill>; };

const B: React.FC = () => { const h = cue("b-long", "haz"), s = cue("b-long", "sal"); return <AbsoluteFill><Bg c="blue" /><Watermark light />
  <Label text="LONGEVITY?" x={540} y={330} at={2} size={78} rot={-3} />
  <Cut pose="h_full" h={1180} x={620} y={1640} at={0} from="bottom" rot={-4} sink={part("b-long", "haz", 0.75)} />
  <Label text="INJURIES" x={250} y={720} at={h + 4} size={56} rot={-6} color={C.ink} ink="#fff" />
  <Label text="RETIRED" x={250} y={1010} at={part("b-long", "haz", 0.62)} size={60} rot={3} />
  <Num to={32} x={250} y={1200} at={part("b-long", "haz", 0.82)} color={C.ink} size={270} />
  <Wipe at={s}><Bg c="red" /><Watermark light /><Burst x={620} y={930} r={520} at={s + 8} color={C.gold} />
    <Cut pose="s_full" h={1230} x={640} y={1660} at={s + 4} from="bottom" rot={2} />
    <Label text="SAME AGE" x={245} y={500} at={s + 8} size={54} rot={-4} />
    <Num to={32} x={235} y={690} at={s + 10} color={C.ink} size={270} />
    <Label text="29 GOALS" x={250} y={1180} at={part("b-long", "sal", 0.45)} size={58} rot={-3} color={C.ink} ink="#fff" />
    <Label text="18 ASSISTS" x={270} y={1320} at={part("b-long", "sal", 0.65)} size={58} rot={2} color={C.ink} ink="#fff" /></Wipe></AbsoluteFill>; };

const D: React.FC = () => { const p = cue("c-title", "pri"); return <AbsoluteFill><Halves /><Watermark light />
  <Cut pose="h_bust" h={830} x={285} y={1640} from="left" rot={-3} /><Cut pose="s_bust" h={830} x={800} y={1640} from="right" rot={3} />
  <Label text="FORGET THE CAREERS" x={540} y={330} at={2} size={56} rot={-2} out={p - 5} />
  <Label text="PRIME" x={500} y={360} at={p} size={150} rot={-3} color={C.gold} w={640} />
  <Label text="FOR PRIME" x={580} y={620} at={part("c-title", "pri", 0.22)} size={118} rot={2} w={820} /></AbsoluteFill>; };

const Ticket: React.FC<{ x: number; y: number; at: number; c: string; yr: string; r: number }> = ({ x, y, at, c, yr, r }) => { const p = usePop(at); const f = useCurrentFrame(); const b = useBoil(yr); if (f < at) return null;
  return <div style={{ position: "absolute", left: x - 215, top: y - 105, transform: `rotate(${r + b.r}deg) scale(${interpolate(p, [0, 1], [1.7, 1])})`, opacity: Math.min(1, p * 3) }}><Torn w={430} h={210} color={c} seed={yr}><span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 86, color: "#fff", letterSpacing: "-.03em" }}>{yr}</span></Torn></div>; };
const E: React.FC = () => { const c = cue("d-rules", "com"); return <AbsoluteFill><Bg c="chalk" /><Watermark />
  <Label text="THE RULES" x={540} y={330} at={0} size={66} color={C.green} ink="#fff" rot={-2} />
  <Ticket x={285} y={560} at={8} c={C.blue} yr="2014/15" r={-4} /><Ticket x={795} y={580} at={16} c={C.red} yr="2017/18" r={3} />
  <Ticket x={290} y={800} at={24} c={C.blue} yr="2018/19" r={3} /><Ticket x={790} y={820} at={32} c={C.red} yr="2024/25" r={-3} />
  <Label text="PREMIER LEAGUE ONLY" x={540} y={985} at={part("d-rules", "two", 0.35)} size={46} color={C.ink} ink="#fff" rot={1} />
  <Cut pose="h_bust" h={510} x={270} y={1710} at={c} from="left" rot={-4} /><Cut pose="s_bust" h={510} x={820} y={1710} at={c + 4} from="right" rot={4} />
  <Label text="PICK YOUR MAN" x={540} y={1130} at={c + 8} size={66} color={C.gold} rot={-2} /></AbsoluteFill>; };

const Best: React.FC = () => <Duel title="BEST SEASON" first titleAt={10}>
  <Ticket x={280} y={1230} at={part("e-best", "best", 0.3)} c={C.blue} yr="2018/19" r={-3} /><Ticket x={800} y={1230} at={part("e-best", "best", 0.66)} c={C.red} yr="2024/25" r={3} /></Duel>;

const Goals: React.FC = () => { const h = cue("f-goals", "haz"), s = cue("f-goals", "sal"), p = cue("f-goals", "pen"); const at = part("f-goals", "pen", 0.18); return <Duel title="GOALS" sWin={s + 8}>
  <Num to={16} x={HX} y={1145} at={h} color={C.blue} then={{ at, to: 12 }} size={230} /><Num to={29} x={SX} y={1145} at={s} color={C.red} then={{ at, to: 20 }} size={230} />
  <Deal n={16} at={h + 2} x={HX} y={1285} cols={6} size={62} kind="ball" drop={4} dropAt={at} /><Deal n={29} at={s + 2} x={SX} y={1285} cols={6} size={62} kind="ball" drop={9} dropAt={at} />
  <Label text="NO PENALTIES" x={540} y={966} at={p + 4} size={48} color={C.gold} rot={1} /></Duel>; };

const Assists: React.FC = () => { const h = part("g-assists", "haz", 0.35), s = part("g-assists", "sal", 0.2); return <Duel title="ASSISTS" sWin={s + 8}>
  <Num to={15} x={HX} y={1145} at={h} color={C.blue} size={230} /><Num to={18} x={SX} y={1145} at={s} color={C.red} size={230} />
  <Deal n={15} at={h + 2} x={HX} y={1285} cols={6} size={62} kind="arrow" color={C.blue} /><Deal n={18} at={s + 2} x={SX} y={1285} cols={6} size={62} kind="arrow" color={C.red} />
  <Label text="LEAGUE HIGH" x={HX} y={1575} at={part("g-assists", "haz", 0.68)} size={38} color={C.gold} rot={-2} /><Label text="LEAGUE HIGH" x={SX} y={1575} at={part("g-assists", "sal", 0.55)} size={38} color={C.gold} rot={2} /></Duel>; };

const Share: React.FC = () => { const h = part("h-share", "haz", 0.3), s = cue("h-share", "sal"), r = cue("h-share", "rec"); return <Duel title="SHARE OF TEAM GOALS" sWin={s + 10}>
  <Num to={49} suffix="%" x={HX} y={1125} at={h} color={C.blue} size={190} /><Num to={55} suffix="%" x={SX} y={1125} at={part("h-share", "sal", 0.2)} color={C.red} size={190} />
  <Deal n={63} at={2} x={HX} y={1240} cols={11} size={29} gap={7} kind="dot" color={C.blue} lit={31} over={34} /><Deal n={86} at={s - 6} x={SX} y={1240} cols={11} size={29} gap={7} kind="dot" color={C.red} lit={47} over={34} />
  <Label text="31 OF 63" x={HX} y={1590} at={h + 14} size={36} color={C.chalk} ink={C.blue} rot={-1} /><Label text="47 OF 86" x={SX} y={1590} at={s + 20} size={36} color={C.chalk} ink={C.red} rot={1} />
  <Label text="47: JOINT ALL TIME RECORD" x={540} y={966} at={r + 6} size={52} color={C.gold} rot={-1} w={900} /></Duel>; };

const Run: React.FC<{ at?: number; n?: number; y0?: number }> = ({ at = 0, n = 5, y0 = 1650 }) => { const f = useCurrentFrame() - at; const t = Math.max(0, f) / 13;
  const x = 540 + Math.sin(t * 1.5) * 265, lean = Math.cos(t * 1.5) * -11;
  return <>{Array.from({ length: n }, (_, i) => { const prog = ((t * 0.30 + i / n) % 1), py = 420 + prog * 1500, side = i % 2 ? 1 : -1, sc = 0.55 + prog * 0.75;
    return <svg key={i} width={150} height={330} viewBox="0 0 150 330" style={{ position: "absolute", left: 540 + side * (170 + prog * 130) - 75, top: py - 330, transform: `scale(${sc}) rotate(${side * (4 + prog * 12)}deg)`, overflow: "visible", opacity: Math.min(1, prog * 8) }}>
      <g transform="translate(7,11)" fill="rgba(12,18,15,.3)"><circle cx="75" cy="42" r="38" /><path d="M30 88H120L132 210H108L100 325H50L42 210H18Z" /></g>
      <g fill="#EDF1EC" stroke="#fff" strokeWidth="6" strokeLinejoin="round"><circle cx="75" cy="42" r="38" /><path d="M30 88H120L132 210H108L100 325H50L42 210H18Z" /></g></svg>; })}
    <Cut pose="h_full" h={1020} x={x} y={y0 + Math.abs(Math.sin(t * 4)) * -26} rot={lean} at={at} /><div style={{ position: "absolute", left: x - 235 + Math.sin(t * 3) * 34, top: y0 - 95 + Math.abs(Math.cos(t * 4)) * 14, transform: `rotate(${Math.floor(f / 3) * 24}deg)` }}><Ball s={118} /></div></>; };
const Pitch: React.FC = () => { const f = useCurrentFrame(); return <><Bg c="green" />{Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, width: 1080, height: 175, top: ((i * 350 + f * 7) % 2450) - 350, background: "rgba(255,255,255,.055)" }} />)}
  <div style={{ position: "absolute", left: 70, top: 0, width: 9, height: 1920, background: "rgba(251,251,246,.75)" }} /><div style={{ position: "absolute", right: 70, top: 0, width: 9, height: 1920, background: "rgba(251,251,246,.75)" }} /></>; };

const Drib: React.FC = () => { const s = cue("i-drib", "sal"), sn = part("i-drib", "sal", 0.7), h = cue("i-drib", "haz"); return <AbsoluteFill><Pitch /><Watermark light /><Run y0={1700} />
  <Label text="ALL SALAH SO FAR" x={540} y={330} at={2} size={56} color={C.red} ink="#fff" rot={-2} out={part("i-drib", "turn", 0.45)} />
  <Label text="NOW GIVE THEM THE BALL" x={540} y={340} at={part("i-drib", "turn", 0.5)} size={56} rot={2} />
  <Wipe at={s - 3}><Duel title="DRIBBLES COMPLETED" hWin={h + 8}>
    <Num to={139} x={HX} y={1125} at={h} color={C.blue} size={220} /><Num to={54} x={SX} y={1125} at={sn} color={C.red} size={220} />
    <Deal n={139} at={h + 2} x={HX} y={1250} cols={14} size={25} gap={6} kind="dot" color={C.blue} over={38} /><Deal n={54} at={sn + 2} x={SX} y={1250} cols={14} size={25} gap={6} kind="dot" color={C.red} />
    <Label text="LEAGUE HIGH" x={HX} y={1608} at={part("i-drib", "haz", 0.8)} size={38} color={C.gold} rot={-2} /></Duel></Wipe></AbsoluteFill>; };

const Row: React.FC<{ y: number; title?: string; at: number; h: number; s: number; hAt: number; sAt: number }> = ({ y, title, at, h, s, hAt, sAt }) => { const done = Math.max(hAt, sAt) + 12; const f = useCurrentFrame(); const p = usePop(done);
  return <>{title && <Label text={title} x={540} y={y - 122} at={at} size={42} color={C.ink} ink="#fff" rot={-1} />}
    {f >= done && <div style={{ position: "absolute", left: (h > s ? HX : SX) - 190, top: y + 82, width: 380 * p, height: 15, background: C.gold, transform: "rotate(-1.5deg)", boxShadow: "3px 5px 0 rgba(12,18,15,.25)" }} />}
    <Num to={h} x={HX} y={y} at={hAt} color={C.blue} size={h > 999 ? 148 : 170} dim={h < s ? done : undefined} /><Num to={s} x={SX} y={y} at={sAt} color={C.red} size={s > 999 ? 148 : 170} dim={s < h ? done : undefined} /></>; };
const Touch: React.FC = () => { const b = cue("j-touch", "box"); return <Duel title="TOUCHES" hWin={10}>
  <Row y={1115} at={0} h={2694} s={1856} hAt={6} sAt={16} />
  <Row y={1470} title="TOUCHES IN THE BOX" at={b + 4} h={240} s={393} hAt={part("j-touch", "box", 0.38)} sAt={part("j-touch", "box", 0.68)} /></Duel>; };
const Chance: React.FC = () => { const b = cue("k-chance", "big"); return <Duel title="CHANCES CREATED" sWin={part("k-chance", "big", 0.6)}>
  <Row y={1115} at={0} h={98} s={89} hAt={part("k-chance", "all", 0.45)} sAt={part("k-chance", "all", 0.75)} />
  <Row y={1470} title="BIG CHANCES CREATED" at={b} h={18} s={27} hAt={part("k-chance", "big", 0.78)} sAt={part("k-chance", "big", 0.48)} /></Duel>; };

const Solo: React.FC<{ who: "h" | "s" }> = ({ who }) => { const H = who === "h", id = H ? "l-haz2" : "m-sal2", c = H ? C.blue : C.red;
  const rows = H ? [[14, "GOALS", part(id, "g", 0)], [9, "ASSISTS", part(id, "g", 0.36)], [180, "DRIBBLES", part(id, "d", 0.08)]] as const : [[32, "GOALS", part(id, "g", 0)], [10, "ASSISTS", part(id, "g", 0.33)], [77, "DRIBBLES", part(id, "g", 0.62)]] as const;
  return <AbsoluteFill><Bg c={H ? "blue" : "red"} /><Watermark light /><Burst x={700} y={1000} r={500} at={2} color={H ? "#2B55BD" : "#D2364A"} />
    <Cut pose={H ? "h_duo" : "s_duo"} h={1360} x={H ? 735 : 720} y={1690} at={0} from={H ? "left" : "right"} rot={H ? 3 : 1} />
    <Label text={H ? "HAZARD 2014/15" : "SALAH 2017/18"} x={540} y={300} at={3} size={70} ink={c} rot={-2} />
    {rows.map(([n, t, a], i) => <React.Fragment key={t}><Num to={n} x={245} y={560 + i * 345} at={a} color={C.ink} size={n > 99 ? 190 : 230} /><Label text={t} x={235} y={705 + i * 345} at={a + 5} size={42} color={C.ink} ink="#fff" rot={i % 2 ? 2 : -2} /></React.Fragment>)}
    {H && <Label text="CHAMPIONS" x={745} y={1665} at={part(id, "g", 0.72)} size={62} color={C.gold} rot={-4} />}
    {H && <Label text="2ND MOST ON RECORD" x={330} y={1505} at={part(id, "d", 0.5)} size={42} color={C.gold} rot={2} />}</AbsoluteFill>; };

const Total: React.FC = () => { const h = part("n-total", "haz", 0.42), s = cue("n-total", "sal"), f = useCurrentFrame(); const U = 6.6, base = 1690;
  const Tower: React.FC<{ n: number; at: number; x: number; c: string }> = ({ n, at, x, c }) => <>{Array.from({ length: n }, (_, i) => { const a = at + i * 0.42; if (f < a) return null; const k = Math.min(1, (f - a) / 4);
    return <div key={i} style={{ position: "absolute", left: x - 150 + (random(c + i) - 0.5) * 10, top: base - (i + 1) * U - (1 - k) * 60, width: 300, height: U - 0.8, background: i % 2 ? c : "#FBFBF6", opacity: k }} />; })}</>;
  const top = (n: number, at: number) => base - Math.max(0, Math.min(n, (f - at) / 0.42)) * U + 16;
  return <AbsoluteFill><Bg c="chalk" /><Watermark /><Label text="BOTH SEASONS TOGETHER" x={540} y={300} at={0} size={54} color={C.ink} ink="#fff" rot={-1} /><Label text="GOALS AND ASSISTS" x={540} y={400} at={8} size={42} rot={1} />
    <Cut pose="h_full" h={630} x={HX} y={top(54, h)} at={0} rot={-1} /><Cut pose="s_full" h={630} x={SX - 10} y={top(89, s) } at={4} rot={1} />
    <Tower n={54} at={h} x={HX} c={C.blue} /><Tower n={89} at={s} x={SX} c={C.red} />
    <Num to={54} x={HX} y={base - 150} at={h + 8} color={C.blue} size={210} /><Num to={89} x={SX} y={base - 150} at={s + 8} color={C.red} size={210} />
    <Label text="75 GAMES" x={HX} y={1722} at={part("n-total", "sal", 0.6)} size={40} rot={-2} /><Label text="74 GAMES" x={SX} y={1722} at={part("n-total", "sal", 0.65)} size={40} rot={2} color={C.gold} /></AbsoluteFill>; };

const Twist: React.FC = () => { const o = cue("o-twist", "one"), t = cue("o-twist", "two"), s = cue("o-twist", "sal"); const X = (i: number) => 575 + i * 160;
  return <AbsoluteFill><Bg c="blue" /><Watermark light /><Label text="PLAYER OF THE YEAR AWARDS" x={540} y={290} at={4} size={48} rot={-1} />
    <Ticket x={260} y={490} at={o} c={C.ink} yr="2014/15" r={-3} /><Num to={23} x={260} y={715} at={part("o-twist", "one", 0.12)} color={C.ink} size={200} />
    {[0, 1, 2].map((i) => <Medal key={i} x={X(i)} y={600} at={part("o-twist", "one", 0.52) + i * 7} won s={140} />)}
    <Ticket x={260} y={1070} at={t} c={C.ink} yr="2018/19" r={2} /><Num to={31} x={260} y={1295} at={part("o-twist", "two", 0.45)} color={C.ink} size={200} />
    {[0, 1, 2].map((i) => <Medal key={i} x={X(i)} y={1180} at={part("o-twist", "two", 0.72) + i * 6} won={false} s={140} />)}
    <Label text="GOALS AND ASSISTS" x={260} y={845} at={part("o-twist", "one", 0.2)} size={30} rot={-1} /><Label text="GOALS AND ASSISTS" x={260} y={1425} at={part("o-twist", "two", 0.5)} size={30} rot={1} />
    <Cut pose="h_bust" h={430} x={735} y={1720} at={0} rot={-3} sink={part("o-twist", "two", 0.75)} />
    <Wipe at={s} dir={-1}><Bg c="red" /><Watermark light /><Cut pose="s_bust" h={860} x={560} y={1690} at={s} rot={2} />
      {[["2017/18", 400], ["2024/25", 660]].map(([yr, y], r) => <React.Fragment key={yr}><Ticket x={260} y={y as number} at={s + 2 + r * 16} c={C.ink} yr={yr as string} r={r ? 2 : -3} />{[0, 1, 2].map((i) => <Medal key={i} x={X(i)} y={y as number} at={s + 6 + r * 18 + i * 4} won s={140} />)}</React.Fragment>)}</Wipe></AbsoluteFill>; };

const Verdict: React.FC = () => { const w = cue("p-verdict", "win"); return <AbsoluteFill><Bg c="chalk" /><Watermark />
  <Label text="ON PAPER" x={540} y={290} at={2} size={84} color={C.gold} rot={-2} />
  <Cut pose="h_bust" h={560} x={270} y={1730} at={-60} rot={-4} sink={40} /><Cut pose="s_bust" h={560} x={815} y={1730} at={-60} rot={3} lift={40} />
  {["GOALS", "ASSISTS", "AWARDS"].map((t, i) => { const a = part("p-verdict", "sal", 0.38 + i * 0.22); return <React.Fragment key={t}><Label text={t} x={350} y={500 + i * 215} at={a} size={86} rot={i % 2 ? 2 : -2} color={C.ink} ink="#fff" w={540} /><Label text="SALAH" x={810} y={500 + i * 215} at={a + 7} size={62} rot={i % 2 ? -3 : 3} color={C.red} ink="#fff" /></React.Fragment>; })}
  <Wipe at={w} dir={-1}><Bg c="red" /><Watermark light /><Burst x={540} y={930} r={620} at={w + 4} color={C.gold} /><Cut pose="s_full" h={1400} x={570} y={1720} at={w + 2} from="drop" rot={1} />
    <Label text="ON PAPER" x={540} y={275} at={w + 4} size={66} rot={-2} /><Label text="SALAH" x={540} y={1500} at={part("p-verdict", "win", 0.5)} size={170} color={C.chalk} ink={C.red} rot={-3} w={760} /></Wipe></AbsoluteFill>; };

const Watch: React.FC = () => { const a = cue("r-watch", "all"), h = cue("r-watch", "haz"), sl = part("r-watch", "sal", 0.55); return <AbsoluteFill><Pitch /><Watermark light /><Run y0={1720} n={4} />
  <Label text="NOT PLAYED ON PAPER" x={540} y={310} at={part("r-watch", "but", 0.3)} size={62} rot={-2} out={a - 4} />
  <Label text="EVERYTHING WENT" x={540} y={310} at={part("r-watch", "all", 0.55)} size={76} rot={-2} w={880} /><Label text="THROUGH HIM" x={540} y={470} at={part("r-watch", "all", 0.75)} size={86} color={C.gold} rot={2} w={800} />
  <Wipe at={h - 3}><Duel title="PASSES COMPLETED" hWin={h + 20}>
    <Num to={1926} x={HX} y={1125} at={h} color={C.blue} size={172} /><Num to={726} x={SX} y={1125} at={sl} color={C.red} size={172} />
    <Deal n={193} at={h + 2} x={HX} y={1240} cols={15} size={22} gap={6} kind="dot" color={C.blue} over={40} /><Deal n={73} at={sl + 2} x={SX} y={1240} cols={15} size={22} gap={6} kind="dot" color={C.red} />
    <Label text="2014/15" x={HX} y={1652} at={h + 10} size={36} color={C.blue} ink="#fff" rot={-1} /><Label text="2017/18" x={SX} y={1652} at={cue("r-watch", "sal") + 4} size={36} color={C.red} ink="#fff" rot={1} />
    </Duel></Wipe></AbsoluteFill>; };

const Without: React.FC = () => { const f = useCurrentFrame(), fm = cue("s-without", "form"), t = part("s-without", "ten", 0.35), s = cue("s-without", "sal"), l = cue("s-without", "left"), gone = part("s-without", "sal", 0.4);
  const k = interpolate(f, [t, t + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (u) => u * u * (3 - 2 * u) }), Y = (i: number) => 420 + i * 130;
  const slip = Math.max(0, f - t), off = Math.max(0, f - gone);
  return <AbsoluteFill><Bg c="blue" /><Watermark light />
    <Label text="THE NEXT YEAR" x={540} y={275} at={fm + 2} size={60} rot={-2} />
    {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ position: "absolute", left: 560, top: Y(i) - 52 }}><Torn w={440} h={104} color={i === 0 ? "#D9E0EE" : "#C3CEE6"} seed={"row" + i} tear={[5, 7, 5, 7]}><span style={{ position: "absolute", left: 34, fontFamily: DISPLAY, fontWeight: 900, fontSize: 60, color: "rgba(21,32,28,.55)" }}>{i + 1}</span></Torn></div>)}
    <div style={{ position: "absolute", left: 640, top: Y(k * 9) - 54, transform: `rotate(${Math.sin(k * 26) * 5 * (1 - k)}deg)` }}><Torn w={390} h={108} color={k > 0.95 ? C.red : C.gold} seed="chelsea"><span style={{ fontFamily: DISPLAY, fontWeight: 900, fontSize: 58, color: k > 0.95 ? "#fff" : C.ink }}>CHELSEA</span></Torn></div>
    <Cut pose="h_duo" h={900} x={285} y={1330} at={-9} from="left" rot={-2} dy={slip * slip * 0.55} sink={part("s-without", "form", 0.5)} />
    <Num to={4} x={265} y={1440} at={part("s-without", "form", 0.62)} color={C.ink} size={300} /><Label text="LEAGUE GOALS" x={265} y={1640} at={part("s-without", "form", 0.72)} size={44} rot={-2} />
    <Wipe at={s}><Bg c="red" /><Watermark light /><Label text="LIVERPOOL 2017/18" x={540} y={290} at={s + 3} size={60} rot={-2} />
      <Cut pose="s_duo" h={1260} x={560} y={1700} at={s} from="bottom" rot={1} dx={off * off * 1.6} />
      {([["FIRMINO", 15, 640, .3], ["MANÉ", 10, 1060, .42]] as const).map(([n, g, y, u], i) => { const a = part("s-without", "left", u); return <React.Fragment key={n}><Label text={n} x={360} y={y} at={a} size={92} color={C.chalk} ink={C.red} rot={i ? 2 : -2} w={600} /><Num to={g} x={840} y={y} at={a + 4} color={C.ink} size={250} /></React.Fragment>; })}
      <Label text="25 LEAGUE GOALS LEFT" x={540} y={1430} at={part("s-without", "left", 0.62)} size={66} color={C.gold} rot={-2} w={960} /></Wipe></AbsoluteFill>; };

const Last: React.FC = () => { const n = cue("t-last", "num"), w = cue("t-last", "saw"); return <AbsoluteFill><Halves /><Watermark light />
  <Cut pose="h_bust" h={900} x={285} y={1660} from="left" rot={-3} at={-9} lift={part("t-last", "saw", 0.3)} sink={undefined} /><Cut pose="s_bust" h={900} x={800} y={1660} from="right" rot={3} at={-7} lift={part("t-last", "num", 0.6)} sink={w} />
  <Label text="THE NUMBERS" x={790} y={390} at={n + 2} size={50} rot={3} /><Label text="SALAH" x={790} y={530} at={part("t-last", "num", 0.7)} size={92} color={C.red} ink="#fff" rot={-2} w={450} />
  <Label text="YOUR EYES" x={285} y={390} at={part("t-last", "saw", 0.2)} size={50} rot={-3} /><Label text="HAZARD" x={285} y={530} at={part("t-last", "saw", 0.38)} size={86} color={C.gold} rot={2} w={480} /></AbsoluteFill>; };

const Close: React.FC = () => { const a = cue("q-close", "ask"); return <AbsoluteFill><Halves at={-60} /><Watermark light /><Cut pose="h_bust" h={860} x={285} y={1640} at={-60} rot={-3} /><Cut pose="s_bust" h={860} x={800} y={1640} at={-60} rot={3} />
  <Label text="WHO ARE YOU" x={540} y={360} at={0} size={92} rot={-2} w={880} out={a - 4} /><Label text="PICKING?" x={540} y={550} at={9} size={104} color={C.gold} rot={2} w={760} out={a - 4} />
  <Label text="WHAT SHOULD I" x={540} y={360} at={a} size={82} rot={-2} w={880} /><Label text="MAKE NEXT?" x={540} y={550} at={a + 9} size={82} color={C.gold} rot={2} w={880} /></AbsoluteFill>; };

const SCENES: [string, React.FC, string][] = [["a-hook", A, "thump"], ["b-long", B, "whoosh"], ["c-title", D, "whoosh"], ["d-rules", E, "whoosh"], ["e-best", Best, "whoosh"], ["f-goals", Goals, ""], ["g-assists", Assists, "whoosh"], ["h-share", Share, "whoosh"],
  ["i-drib", Drib, "whoosh"], ["j-touch", Touch, "whoosh"], ["k-chance", Chance, "whoosh"], ["l-haz2", () => <Solo who="h" />, "whoosh"], ["m-sal2", () => <Solo who="s" />, "whoosh"], ["n-total", Total, "whoosh"], ["o-twist", Twist, "whoosh"], ["p-verdict", Verdict, "whoosh"], ["r-watch", Watch, "whoosh"], ["s-without", Without, "whoosh"], ["t-last", Last, "whoosh"], ["q-close", Close, ""]];
const HIT: Record<string, [string, number][]> = { "a-hook": [["haz", .6], ["men", .45], ["sal", 0], ["sal", .5], ["who", 0], ["who", .55]], "b-long": [["haz", .82], ["sal", 0]], "c-title": [["pri", 0], ["pri", .22]], "f-goals": [["haz", 0], ["sal", 0], ["pen", .18]], "g-assists": [["haz", .35], ["sal", .2]], "h-share": [["haz", .3], ["sal", .2], ["rec", 0]], "i-drib": [["sal", .7], ["haz", 0]],
  "j-touch": [["box", .38], ["box", .68]], "k-chance": [["all", .45], ["all", .75], ["big", .48], ["big", .78]], "l-haz2": [["g", 0], ["g", .36], ["d", .08]], "m-sal2": [["g", 0], ["g", .33], ["g", .62]], "n-total": [["haz", .42], ["sal", 0]], "o-twist": [["one", .52], ["two", .72], ["sal", 0]], "p-verdict": [["sal", .38], ["sal", .6], ["sal", .82], ["win", .5]], "r-watch": [["all", .55], ["all", .75], ["haz", 0], ["sal", .55]], "s-without": [["form", .62], ["ten", .35], ["left", .3], ["left", .42], ["left", .62]], "t-last": [["num", .7], ["saw", .38]], "q-close": [["ask", 0]] };
let acc = 0; const AT: Record<string, [number, number]> = {};
for (const [id] of SCENES) { const a = Math.round(acc * 30); acc += TIMING[id].dur; AT[id] = [a, Math.round(acc * 30) - a]; }
AT["q-close"][1] += 45;
export const EP6_TOTAL = AT["q-close"][0] + AT["q-close"][1];
if (EP6_TOTAL > 5400) throw new Error("over three minutes, YouTube will not treat it as a Short");
export const Ep6Short: React.FC = () => <AbsoluteFill style={{ background: C.ink }}><FontFaces />
  {SCENES.map(([id, S, fx]) => <Sequence key={id} from={AT[id][0]} durationInFrames={AT[id][1]} name={id}><S />
    <Audio src={staticFile(`audio-ep6/${id}.wav`)} />{fx && <Audio src={staticFile(`sfx/${fx}.wav`)} volume={0.28} />}
    {(HIT[id] ?? []).map(([c, u], i) => <Sequence key={i} from={Math.max(0, part(id, c, u))}><Audio src={staticFile("sfx/pop.wav")} volume={0.3} /></Sequence>)}</Sequence>)}</AbsoluteFill>;
