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

/** SFX cues, in frames from the start of their scene. A hit lands 2-3 frames
 *  BEFORE the visual it belongs to — early reads as synced, late reads broken. */
const CUES: Record<string, { at: number; sfx: string; vol: number }[]> = {
  "s01-hook":    [{ at: 0, sfx: "thump", vol: 0.5 }],
  "s02-legacy":  [{ at: 0, sfx: "whoosh", vol: 0.3 },
                  { at: 184, sfx: "pop", vol: 0.34 }, { at: 238, sfx: "pop", vol: 0.34 },
                  { at: 292, sfx: "pop", vol: 0.4 }],
  "s03-trophy":  [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 32, sfx: "shimmer", vol: 0.26 }],
  "s04-assists": [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 124, sfx: "pop", vol: 0.3 }],
  "s05-chances": [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 4, sfx: "riser", vol: 0.22 }],
  "s06-season":  [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 76, sfx: "thump", vol: 0.45 }],
  "s07-peak":    [{ at: 0, sfx: "thump", vol: 0.5 },
                  { at: 33, sfx: "pop", vol: 0.34 }, { at: 51, sfx: "pop", vol: 0.4 },
                  { at: 69, sfx: "pop", vol: 0.34 }],
  "s08-record":  [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 110, sfx: "tick", vol: 0.5 },
                  { at: 251, sfx: "thump", vol: 0.55 }],
  "s09-awards":  [{ at: 8, sfx: "shimmer", vol: 0.24 }, { at: 128, sfx: "shimmer", vol: 0.24 },
                  { at: 164, sfx: "shimmer", vol: 0.28 }],
  "s10-premise": [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 140, sfx: "pop", vol: 0.3 },
                  { at: 257, sfx: "pop", vol: 0.3 }],
  "s11-model":   [{ at: 0, sfx: "whoosh", vol: 0.3 }, { at: 50, sfx: "pop", vol: 0.3 },
                  { at: 122, sfx: "pop", vol: 0.3 }, { at: 230, sfx: "pop", vol: 0.3 },
                  { at: 320, sfx: "thump", vol: 0.4 }],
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

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Episode-Landscape" component={Episode} durationInFrames={TOTAL}
      fps={FPS} width={1920} height={1080} defaultProps={{ portrait: false }} />
    <Composition id="Episode-Portrait" component={Episode} durationInFrames={TOTAL}
      fps={FPS} width={1080} height={1920} defaultProps={{ portrait: true }} />
  </>
);
