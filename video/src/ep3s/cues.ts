// Frame positions for a vertical cut, derived from its own recording.
//
// Split out of short-cues.ts when the episode became two parts: one copy of the
// rule, so a change cannot land in one part and not the other.
export const FPS = 30;

/** One second of tail, not a held card. In the feed a held card is dead air
 *  that costs watch-through; a second is enough for the last word to land. */
export const TAIL = Math.round(1.0 * FPS);

/** YouTube classifies a vertical video as a Short only up to three minutes. One
 *  frame over and it uploads as an ordinary video and never enters the Shorts
 *  feed, which is the whole point of the format. Fail at build time. */
const LIMIT = 180 * FPS;

export type Cues = {
  IDS: string[]; AT: Record<string, number>; LEN: Record<string, number>;
  SPOKEN_FRAMES: number; TOTAL: number; NAME: string;
};

export const makeCues = (
  name: string,
  narration: { id: string }[],
  durations: Record<string, number>,
): Cues => {
  const IDS = narration.map((l) => l.id);
  const AT: Record<string, number> = {};
  const LEN: Record<string, number> = {};
  let acc = 0;
  for (const id of IDS) {
    const secs = durations[id];
    if (secs === undefined) throw new Error(`${name}: no recorded audio for "${id}"`);
    AT[id] = Math.round(acc * FPS);
    acc += secs;
    LEN[id] = Math.round(acc * FPS) - AT[id];
  }
  const SPOKEN_FRAMES = Math.round(acc * FPS);
  const TOTAL = SPOKEN_FRAMES + TAIL;
  if (TOTAL > LIMIT)
    throw new Error(`${name} is ${(TOTAL / FPS).toFixed(1)}s; a Short may not exceed 180s`);
  return { IDS, AT, LEN, SPOKEN_FRAMES, TOTAL, NAME: name };
};
