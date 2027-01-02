import { WhoknoPromo, WHOKNO_TOTAL } from "./whokno/Promo";
import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from "remotion";
import durations from "./durations.json";
import tails from "./tails.json";
import T from "./timings.json";
import { S01Hook, S02Legacy, S03Trophies, S04Assists, S05Chances } from "./scenes/Opening";
import { S06Season, S07Peak, S07bCreation, S08Record, S09Awards } from "./scenes/Peak";
import { S09bGuess, S10Premise, S11Model } from "./scenes/Premise";
import { S12ListProof } from "./scenes/ListProof";
import { S20ListIntro, S26Historical, S27Caveat, S28Twist, S29Close, S30Career } from "./scenes/List";
import { ListEntry } from "./scenes/ListEntry";
import { ENTRIES } from "./scenes/entries";
import { Episode2, TOTAL as EP2_TOTAL } from "./ep2/Episode";
import { Episode3, TOTAL as EP3_TOTAL } from "./ep3/Episode";
import { Episode4 } from "./ep4/Episode";
import { TOTAL as EP4_TOTAL } from "./ep4/cues";
import { Ep3Part1, Ep3Part2, P1_FRAMES, P2_FRAMES } from "./ep3s/parts";
import { Ep5Short, EP5_TOTAL } from "./ep5/cues";
import { Ep6Short, EP6_TOTAL } from "./ep6/Short";
import { Ep7Short, EP7_TOTAL } from "./ep7/Short";
import { Ep8Short, EP8_TOTAL } from "./ep8/Short";
import { Ep9Short, EP9_TOTAL } from "./ep9/Short";
import { Ep10Short, EP10_TOTAL } from "./ep10/Short";
import { Ep11Short, EP11_TOTAL } from "./ep11/Short";
import { Ep12Short, EP12_TOTAL } from "./ep12/Short";
import { Ep14Short, EP14_TOTAL } from "./ep14/Short";
import { Ep14bShort, EP14B_TOTAL } from "./ep14b/Short";
import { Ep14cShort, EP14C_TOTAL } from "./ep14c/Short";
import { Ep3Short } from "./ep3s/Short";
import { TOTAL as EP3S_TOTAL } from "./ep3s/short-cues";
import { Ep1Short } from "./ep1/Short";
import { TOTAL as EP1S_TOTAL } from "./ep1/short-cues";
import { Ep4Short } from "./ep4/Short";
import { TOTAL as EP4S_TOTAL } from "./ep4/short-cues";
import { DemoA } from "./demo/DemoA";
import { DemoB } from "./demo/DemoB";
import { DemoC } from "./demo/DemoC";
import { AT as DEMO_AT } from "./demo/data";

const entry = (id: string): React.FC<{ portrait?: boolean }> =>
  ({ portrait }) => <ListEntry d={ENTRIES[id]} portrait={portrait} />;

const FPS = 30;
/** Each scene runs for its narration plus a tail, so the last beat lands before
 *  the cut. Shared with scripts/subs.mjs via tails.json — keeping two copies
 *  drifted once and threw the subtitles 13 seconds out. */
const TAIL = tails as Record<string, number>;

/** SFX cues, in frames from the start of their scene. A hit lands 2-3 frames
 *  BEFORE the visual it belongs to — early reads as synced, late reads broken. */
const CUES: Record<string, { at: number; sfx: string; vol: number }[]> = {
  "s01-hook":    [{ at: 0, sfx: "thump", vol: 0.5 }],
  "s02-legacy":  [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s02-legacy"].a422, sfx: "pop", vol: 0.34 },
                  { at: T["s02-legacy"].a108, sfx: "pop", vol: 0.34 },
                  { at: T["s02-legacy"].a170, sfx: "pop", vol: 0.4 }],
  "s03-trophy":  [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s03-trophy"].ucl, sfx: "shimmer", vol: 0.26 }],
  "s04-assists": [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s04-assists"].bars + 70, sfx: "pop", vol: 0.3 }],
  "s05-chances": [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s05-chances"].n830, sfx: "riser", vol: 0.22 }],
  "s06-season":  [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s06-season"].ignite, sfx: "thump", vol: 0.45 }],
  "s07-peak":    [{ at: 0, sfx: "thump", vol: 0.5 },
                  { at: T["s07-peak"].g13, sfx: "pop", vol: 0.34 },
                  { at: T["s07-peak"].a20, sfx: "pop", vol: 0.4 },
                  { at: T["s07-peak"].c136, sfx: "pop", vol: 0.34 }],
  "s07b-creation": [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s07b-creation"].big, sfx: "pop", vol: 0.4 },
                  { at: T["s07b-creation"].pct, sfx: "pop", vol: 0.34 },
                  { at: T["s07b-creation"].longb, sfx: "pop", vol: 0.34 }],
  "s08-record":  [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s08-record"].line, sfx: "tick", vol: 0.5 },
                  { at: T["s08-record"].breaks, sfx: "thump", vol: 0.55 }],
  "s09-awards":  [{ at: T["s09-awards"].cup, sfx: "shimmer", vol: 0.24 },
                  { at: T["s09-awards"].pots, sfx: "shimmer", vol: 0.24 },
                  { at: T["s09-awards"].ppoty, sfx: "shimmer", vol: 0.28 }],
  "s10-premise": [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s10-premise"].lane1, sfx: "pop", vol: 0.3 },
                  { at: T["s10-premise"].lane2, sfx: "pop", vol: 0.3 }],
  "s20-list-intro": [{ at: 0, sfx: "whoosh", vol: 0.34 }],
  "s21-five":    [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: T["s21-five"].bars, sfx: "pop", vol: 0.3 }],
  "s22-four":    [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: T["s22-four"].bars, sfx: "pop", vol: 0.3 }],
  "s23-three":   [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: T["s23-three"].bars, sfx: "pop", vol: 0.3 }],
  "s24-two":     [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: T["s24-two"].bars, sfx: "pop", vol: 0.3 }],
  "s25-one":     [{ at: 0, sfx: "riser", vol: 0.26 }, { at: T["s25-one"].bars, sfx: "thump", vol: 0.5 }],
  "s26-historical": [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s26-historical"].row, sfx: "pop", vol: 0.3 }],
  "s30-career":  [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s30-career"].rows, sfx: "pop", vol: 0.3 }],
  "s27-caveat":  [{ at: 0, sfx: "whoosh", vol: 0.24 }],
  "s28-twist":   [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: T["s28-twist"].bf, sfx: "pop", vol: 0.34 },
                  { at: T["s28-twist"].kdb, sfx: "pop", vol: 0.34 }],
  "s29-close":   [{ at: 0, sfx: "thump", vol: 0.45 }],
  "s11-model":   [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: T["s11-model"].r1, sfx: "pop", vol: 0.3 },
                  { at: T["s11-model"].r2, sfx: "pop", vol: 0.3 },
                  { at: T["s11-model"].r3, sfx: "pop", vol: 0.3 },
                  { at: T["s11-model"].row, sfx: "thump", vol: 0.4 }],
};

const SCENES = [
  { id: "s01-hook", Comp: S01Hook },
  { id: "s02-legacy", Comp: S02Legacy },
  { id: "s03-trophy", Comp: S03Trophies },
  { id: "s04-assists", Comp: S04Assists },
  { id: "s05-chances", Comp: S05Chances },
  { id: "s06-season", Comp: S06Season },
  { id: "s07-peak", Comp: S07Peak },
  { id: "s07b-creation", Comp: S07bCreation },
  { id: "s08-record", Comp: S08Record },
  { id: "s09-awards", Comp: S09Awards },
  { id: "s09b-guess", Comp: S09bGuess },
  { id: "s10-premise", Comp: S10Premise },
  { id: "s11-model", Comp: S11Model },
  { id: "s20-list-intro", Comp: S20ListIntro },
  { id: "s21-five", Comp: entry("s21-five") },
  { id: "s22-four", Comp: entry("s22-four") },
  { id: "s23-three", Comp: entry("s23-three") },
  { id: "s24-two", Comp: entry("s24-two") },
  { id: "s25-one", Comp: entry("s25-one") },
  { id: "s26-historical", Comp: S26Historical },
  { id: "s30-career", Comp: S30Career },
  { id: "s27-caveat", Comp: S27Caveat },
  { id: "s28-twist", Comp: S28Twist },
  { id: "s29-close", Comp: S29Close },
] as const;

const framesFor = (id: string) =>
  Math.round(((durations as Record<string, number>)[id] + (TAIL[id] ?? 1.5)) * FPS);

export const TOTAL = SCENES.reduce((n, s) => n + framesFor(s.id), 0);

const Episode: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => {
  let at = 0;
  return (
    <AbsoluteFill>
      {/* No synthesised ambience: the supplied music track is the only bed. */}
      {SCENES.map(({ id, Comp }) => {
        const frames = framesFor(id);
        const from = at; at += frames;
        return (
          <Sequence key={id} from={from} durationInFrames={frames} name={id}>
            <Comp portrait={portrait} />
            <Audio src={staticFile(`audio/${id}.wav`)} />
            {(CUES[id] ?? []).map((c, i) => (
              <Sequence key={i} from={Math.max(0, c.at - 3)}>
                <Audio src={staticFile(`sfx/${c.sfx}.wav`)} volume={c.vol} />
              </Sequence>
            ))}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/** Standalone composition for reviewing the part-two layout before the data
 *  exists. Not part of the episode. */
const ListProofComp: React.FC<{ portrait?: boolean }> = ({ portrait }) => (
  <S12ListProof portrait={portrait} />
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ListProof-Landscape" component={ListProofComp} durationInFrames={420}
      fps={FPS} width={1920} height={1080} defaultProps={{ portrait: false }} />
    <Composition id="ListProof-Portrait" component={ListProofComp} durationInFrames={420}
      fps={FPS} width={1080} height={1920} defaultProps={{ portrait: true }} />
    <Composition id="Episode-Landscape" component={Episode} durationInFrames={TOTAL}
      fps={FPS} width={1920} height={1080} defaultProps={{ portrait: false }} />
    <Composition id="Episode-Portrait" component={Episode} durationInFrames={TOTAL}
      fps={FPS} width={1080} height={1920} defaultProps={{ portrait: true }} />
      <Composition id="Ep2-Landscape" component={Episode2}
      durationInFrames={EP2_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Ep2-Portrait" component={Episode2}
      durationInFrames={EP2_TOTAL} fps={30} width={1080} height={1920}
      defaultProps={{ portrait: true }} />
    <Composition id="Ep3-Landscape" component={Episode3}
      durationInFrames={EP3_TOTAL} fps={30} width={1920} height={1080} />
    <Composition id="Ep4-Landscape" component={Episode4}
      durationInFrames={EP4_TOTAL} fps={30} width={1920} height={1080} />
    {/* The vertical cut. Portrait-native, not a crop: short-cues.ts refuses to
        build if it runs past the three minutes YouTube allows a Short. */}
    <Composition id="Ep3-Short" component={Ep3Short}
      durationInFrames={EP3S_TOTAL} fps={30} width={1080} height={1920} />
    {/* The same episode as two parts, which is what ships. One list of nineteen
        under the three-minute cap had to run every card at a pace the owner
        found rushed; split, each card gets its four beats. */}
    <Composition id="Ep3-Part1" component={Ep3Part1}
      durationInFrames={P1_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ep3-Part2" component={Ep3Part2}
      durationInFrames={P2_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ep1-Short" component={Ep1Short}
      durationInFrames={EP1S_TOTAL} fps={30} width={1080} height={1920} />
    {/* Episode 005: a five card countdown. The rail keeps all five on screen
        with the current one lit, which is the reference the owner picked. */}
    <Composition id="Ep5-Short" component={Ep5Short}
      durationInFrames={EP5_TOTAL} fps={30} width={1080} height={1920} />
    {/* Episode 007: Buffon against Casillas. Same cut paper look, but the
        pictures are torn panels rather than cut outs, and the colours are the
        two countries because both clubs are monochrome. */}
    <Composition id="Ep7-Short" component={Ep7Short}
      durationInFrames={EP7_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep8-Short" component={Ep8Short}
      durationInFrames={EP8_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep9-Short" component={Ep9Short}
      durationInFrames={EP9_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep10-Short" component={Ep10Short}
      durationInFrames={EP10_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep11-Short" component={Ep11Short}
      durationInFrames={EP11_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep12-Short" component={Ep12Short}
      durationInFrames={EP12_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep14-Short" component={Ep14Short}
      durationInFrames={EP14_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep14b-Short" component={Ep14bShort}
      durationInFrames={EP14B_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep14c-Short" component={Ep14cShort}
      durationInFrames={EP14C_TOTAL} fps={30} width={1080} height={1920} />
    {/* Episode 006: Hazard against Salah, prime for prime, in cut paper.
        Built in another session and brought in; the look is kept as it was,
        the voice and the timings are this project's. */}
    <Composition id="Ep6-Short" component={Ep6Short}
      durationInFrames={EP6_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="Ep4-Short" component={Ep4Short}
      durationInFrames={EP4S_TOTAL} fps={30} width={1080} height={1920} />

    {/* Visual-direction demos: the same 58s of episode 004 narration, three
        ways. Not part of any episode; delete the folder once a direction is
        chosen. The audio is identical in all three so the only variable is
        the picture. */}
    {([["Demo-A-Current", DemoA], ["Demo-B-Cinematic", DemoB],
       ["Demo-C-Instrument", DemoC]] as const).map(([id, Comp]) => (
      <Composition key={id} id={id} durationInFrames={DEMO_AT.end}
        fps={30} width={1920} height={1080}
        component={() => (<><Comp /><Audio src={staticFile("demo/s4.wav")} /></>)} />
    ))}
    {/* CLIENT WORK, not a channel episode. whokno launch promo, portrait 20s.
        Its own palette, its own typeface, no Stat for Stat watermark. */}
    <Composition id="Whokno-Promo" component={WhoknoPromo}
      durationInFrames={WHOKNO_TOTAL} fps={30} width={1080} height={1920} />
</>
);
