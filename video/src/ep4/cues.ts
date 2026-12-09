// Frame positions for episode 004, derived from the recorded audio.
//
// There is no anchor-phrase machinery here and that is deliberate. Episode 001
// placed several cues INSIDE a line, so it needed timings.mjs to find a phrase
// and convert its word position to a frame. This episode gives each narration
// line its own scene, so a line's start frame is just the sum of every duration
// before it -- read from the same durations file the subtitles read.
//
// Consequence worth knowing: re-recording any line moves every scene after it,
// automatically and correctly. Nothing is typed, so nothing can drift.
import narration from "../../narration-ep4b.json";
import durations from "../../durations-ep4b.json";

export const FPS = 30;

const dur = durations as Record<string, number>;
export const IDS: string[] = (narration as { id: string }[]).map((l) => l.id);

const start: Record<string, number> = {};
const length: Record<string, number> = {};
let acc = 0;
for (const id of IDS) {
  const secs = dur[id];
  if (secs === undefined) throw new Error(`No recorded audio for narration line "${id}"`);
  start[id] = Math.round(acc * FPS);
  acc += secs;
  length[id] = Math.round(acc * FPS) - start[id];
}

/** Frames of silent card after the last spoken line. */
export const TAIL = Math.round(3.2 * FPS);

export const AT = start;
export const LEN = length;
export const SPOKEN_FRAMES = Math.round(acc * FPS);
export const TOTAL = SPOKEN_FRAMES + TAIL;
