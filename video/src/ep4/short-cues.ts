// Frame positions for the vertical cut, derived from its own recording.
// Same construction as cues.ts: a line's start is the sum of every duration
// before it, so nothing is typed and a re-record moves everything correctly.
import narration from "../../narration-ep4s.json";
import durations from "../../durations-ep4s.json";

export const FPS = 30;
const dur = durations as Record<string, number>;
export const IDS: string[] = (narration as { id: string }[]).map((l) => l.id);

const start: Record<string, number> = {};
const length: Record<string, number> = {};
let acc = 0;
for (const id of IDS) {
  const secs = dur[id];
  if (secs === undefined) throw new Error(`No recorded audio for "${id}"`);
  start[id] = Math.round(acc * FPS);
  acc += secs;
  length[id] = Math.round(acc * FPS) - start[id];
}

/** A Short has no silent end card: the feed cuts straight to the next video,
 *  so a held card is dead air that costs watch-through. One second of tail is
 *  enough for the last word to land. */
export const TAIL = Math.round(1.0 * FPS);
export const AT = start;
export const LEN = length;
export const SPOKEN_FRAMES = Math.round(acc * FPS);
export const TOTAL = SPOKEN_FRAMES + TAIL;

/** Hard stop. YouTube classifies a vertical video as a Short only up to three
 *  minutes; one frame over and it uploads as an ordinary video and never
 *  enters the Shorts feed. Fail at build time rather than at upload. */
const LIMIT = 180 * FPS;
if (TOTAL > LIMIT)
  throw new Error(
    `the vertical cut is ${(TOTAL / FPS).toFixed(1)}s; a Short may not exceed 180s`);
