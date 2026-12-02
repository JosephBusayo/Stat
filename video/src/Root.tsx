import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from "remotion";
import durations from "./durations.json";
import { S01Hook, S02Legacy, S03Trophies, S04Assists, S05Chances } from "./scenes/Opening";
import { S06Season, S07Peak, S08Record, S09Awards } from "./scenes/Peak";
import { S10Premise, S11Model } from "./scenes/Premise";

const FPS = 30;
/** Each scene runs for its narration plus a tail, so the last beat lands before the cut. */
const TAIL: Record<string, number> = {
  "s01-hook": 1.4, "s02-legacy": 2.4, "s03-trophy": 2.2, "s04-assists": 1.6,
  "s05-chances": 1.4, "s06-season": 1.8, "s07-peak": 1.8, "s08-record": 2.6,
  "s09-awards": 1.6, "s10-premise": 1.6, "s11-model": 2.2,
};

const SCENES = [
  { id: "s01-hook", Comp: S01Hook },
  { id: "s02-legacy", Comp: S02Legacy },
  { id: "s03-trophy", Comp: S03Trophies },
  { id: "s04-assists", Comp: S04Assists },
  { id: "s05-chances", Comp: S05Chances },
  { id: "s06-season", Comp: S06Season },
  { id: "s07-peak", Comp: S07Peak },
  { id: "s08-record", Comp: S08Record },
  { id: "s09-awards", Comp: S09Awards },
  { id: "s10-premise", Comp: S10Premise },
  { id: "s11-model", Comp: S11Model },
] as const;

const framesFor = (id: string) =>
  Math.round(((durations as Record<string, number>)[id] + (TAIL[id] ?? 1.5)) * FPS);

export const TOTAL = SCENES.reduce((n, s) => n + framesFor(s.id), 0);

const Episode: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => {
  let at = 0;
  return (
    <AbsoluteFill>
      {SCENES.map(({ id, Comp }) => {
        const frames = framesFor(id);
        const from = at; at += frames;
        return (
          <Sequence key={id} from={from} durationInFrames={frames} name={id}>
            <Comp portrait={portrait} />
            <Audio src={staticFile(`audio/${id}.wav`)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Episode-Landscape" component={Episode} durationInFrames={TOTAL}
      fps={FPS} width={1920} height={1080} defaultProps={{ portrait: false }} />
    <Composition id="Episode-Portrait" component={Episode} durationInFrames={TOTAL}
      fps={FPS} width={1080} height={1920} defaultProps={{ portrait: true }} />
  </>
);
