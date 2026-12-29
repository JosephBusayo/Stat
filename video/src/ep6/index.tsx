// Stand alone entry, so this episode renders without the other episodes' gitignored audio.
import React from "react"; import { Composition, registerRoot } from "remotion"; import { Ep6Short, EP6_TOTAL } from "./Short";
registerRoot(() => <Composition id="Ep6-Short" component={Ep6Short} durationInFrames={EP6_TOTAL} fps={30} width={1080} height={1920} />);
