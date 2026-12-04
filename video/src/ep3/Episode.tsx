import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import durations from "./durations.json";
import { YEARS } from "./entries";
import {
  S01Open, S02Honours, S03Question, S04Method, YearCard,
  S30Count, S31Finding, S32Barca, S33Close, S34Next, SEnd,
} from "./Scenes";

const FPS = 30;
const D = durations as Record<string, number>;

/** No tails here, unlike episodes 001 and 002.
 *
 *  Those added a per-scene tail on top of the narration so the last beat could
 *  land before the cut, and kept the figures in tails.json. Episode 003 does
 *  not need that: the recorder bakes the pause into each .wav itself, so a
 *  line's duration already contains the silence that follows it. Adding a tail
 *  as well would double every gap. One source of truth, and it is the audio. */
const SCENES: { id: string; Comp: React.FC }[] = [
  { id: "s01-open", Comp: S01Open },
  { id: "s02-honours", Comp: S02Honours },
  { id: "s03-question", Comp: S03Question },
  { id: "s04-method", Comp: S04Method },
  ...YEARS.map((y) => ({ id: `y${y.year}`, Comp: () => <YearCard y={y} /> })),
  { id: "s30-count", Comp: S30Count },
  { id: "s31-finding", Comp: S31Finding },
  { id: "s32-barca", Comp: S32Barca },
  { id: "s33-close", Comp: S33Close },
  { id: "s34-next", Comp: S34Next },
];

const END_CARD_FRAMES = 3 * FPS;

const missing = SCENES.filter((s) => typeof D[s.id] !== "number").map((s) => s.id);
if (missing.length) {
  // Loud, not silent: a scene with no audio would otherwise render as a
  // zero-length flash and be almost invisible in a 7-minute cut.
  throw new Error(`no recorded duration for: ${missing.join(", ")}`);
}

const framesFor = (id: string) => Math.round(D[id] * FPS);
export const TOTAL = SCENES.reduce((n, s) => n + framesFor(s.id), 0) + END_CARD_FRAMES;

export const Episode3: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill>
      {SCENES.map(({ id, Comp }) => {
        const frames = framesFor(id);
        const from = at; at += frames;
        return (
          <Sequence key={id} from={from} durationInFrames={frames} name={id}>
            <Comp />
            <Audio src={staticFile(`audio-ep3/${id}.wav`)} />
          </Sequence>
        );
      })}
      <Sequence from={at} durationInFrames={END_CARD_FRAMES} name="end-card">
        <SEnd />
      </Sequence>
    </AbsoluteFill>
  );
};
