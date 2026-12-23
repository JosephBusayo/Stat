import narration from "../../narration-ep5.json";
import durations from "../../durations-ep5.json";
import { makeCues } from "../ep3s/cues";
import { makeEp5 } from "./Short";

export const EP5_CUES = makeCues("Ep5-Short", narration as { id: string }[],
  durations as Record<string, number>);
export const EP5_TOTAL = EP5_CUES.TOTAL;
export const Ep5Short = makeEp5(EP5_CUES, narration as never, "audio-ep5");
