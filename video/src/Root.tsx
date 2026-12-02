import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from "remotion";
import { Hook } from "./scenes/Hook";
import { Case } from "./scenes/Case";
import { Method } from "./scenes/Method";

// Scene lengths come from the narration measured with ffprobe, plus a 0.7 s beat
// so a cut never lands on the last syllable.
export const SCENES = [
  { id: "s1-hook",   frames: 290, Comp: Hook },
  { id: "s2-case",   frames: 486, Comp: Case },
  { id: "s3-method", frames: 509, Comp: Method },
] as const;

const TOTAL = SCENES.reduce((n, s) => n + s.frames, 0);

const Episode: React.FC<{ portrait?: boolean }> = ({ portrait = false }) => {
  let at = 0;
  return (
    <AbsoluteFill>
      {SCENES.map(({ id, frames, Comp }) => {
        const from = at; at += frames;
        return (
          <Sequence key={id} from={from} durationInFrames={frames}>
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
      fps={30} width={1920} height={1080} defaultProps={{ portrait: false }} />
    <Composition id="Episode-Portrait" component={Episode} durationInFrames={TOTAL}
      fps={30} width={1080} height={1920} defaultProps={{ portrait: true }} />
  </>
);
