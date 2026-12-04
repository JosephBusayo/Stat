import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import data from "./scenes.json";
import { Entry, Mention, Overall, RoleIntro, Statement } from "./Scenes";

type Scene = (typeof data)["scenes"][number];

/** Every scene runs for its measured narration plus its tail, both read from
 *  scenes.json - which scripts/ep2-data.mjs generates and scripts/ep2-subs.mjs
 *  also reads. One source of truth for scene length. */
export const TOTAL = data.scenes.reduce((a, s) => a + s.frames + s.tail, 0);

/** scenes.json is heterogeneous by `kind`, so each branch asserts the shape its
 *  component declares. The generator throws if a scene lacks a field, which is
 *  where that contract is actually enforced. */
const spread = (o: object) => o as Record<string, never>;

const render = (s: Scene, portrait?: boolean) => {
  const p = { ...spread(s.props), portrait };
  switch (s.kind) {
    case "entry":
      return <Entry {...(({ ...p, cues: s.cues }) as unknown as React.ComponentProps<typeof Entry>)} />;
    case "roleintro":
      return <RoleIntro {...(({ ...p, listAt: (s.cues as { list?: number }).list ?? 0 }) as unknown as React.ComponentProps<typeof RoleIntro>)} />;
    case "mention":
      return <Mention {...(p as unknown as React.ComponentProps<typeof Mention>)} />;
    case "overall":
      return <Overall {...(p as unknown as React.ComponentProps<typeof Overall>)} />;
    default:
      return <Statement {...(p as unknown as React.ComponentProps<typeof Statement>)} />;
  }
};

export const Episode2: React.FC<{ portrait?: boolean }> = ({ portrait }) => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#EDF1EC" }}>
      {data.scenes.map((s) => {
        const from = at;
        const len = s.frames + s.tail;
        at += len;
        return (
          <Sequence key={s.id} from={from} durationInFrames={len} name={s.id}>
            {render(s, portrait)}
            <Audio src={staticFile(`audio/ep2/${s.id}.wav`)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
