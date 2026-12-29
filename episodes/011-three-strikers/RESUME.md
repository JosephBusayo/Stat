# Episode 011, what is left to do

The script carries the owner's opener and full season wording. It cannot be
recorded yet: it needs 519 ElevenLabs characters and 14 remain. The free
allowance resets 2027-01-03.

## The trap this file exists to prevent

The recorder records only cues that have no `.wav` yet. The six rewritten
lines still had their OLD audio on disk, so a run after the reset would have
SKIPPED them and the episode would have kept the old opener while the script,
the captions and the claims checker all said otherwise. Nothing would have
failed; it would simply have been wrong.

Those six cue files are therefore already moved out of `public/audio-ep11/`.
The 28 unchanged cues are untouched, which is why the cost is 519 characters
and not 871.

## When the allowance resets

```bash
cd /home/user/Stat/video
python3 -I scripts/record-el.py --ep 11      # records only the six missing cues
python3 -I scripts/time-ep.py 11             # rebuilds every scene wav and timing.json
node ../video/claims-ep11.mjs                # must pass before anything is built
TOTAL=$(node -e '...')                       # read EP11_TOTAL from src/ep11/Short.tsx
```

Then render, join, mix, master, encode, and regenerate the subtitles. The
runtime will grow: the new opener is about 150 characters longer than the one
it replaces, so re-check that the composition's three minute guard still
passes (it throws if not).

## Two things to settle with the owner first

1. "Almost identical in physique" is his wording and breaks no rule, since it
   is prose and not a figure. But Lewandowski is listed around 10cm shorter
   than the other two. Unsourced as yet. Pin it or soften the line.
2. The verdict now answers both of the opener's questions by name. A check
   fails if either answer is cut.
