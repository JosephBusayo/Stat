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

## Update, 2026-12-29 evening

The opener's physique line was corrected. Heights are now pinned: Haaland and
Ibrahimovic are both 1.95m, Lewandowski 1.86m. So "all three are almost
identical in physique" was wrong, and the line now says two are the same
height to the centimetre and the third is nine centimetres shorter, which is
both true and a better hook. A check fails if the claim or the pinned heights
drift apart. No weight appears anywhere: Haaland's own listed range spans 7kg
across databases.

Episode 007 also gained a penalties scene, `l2-pens`, between `l-buf` and
`m-serieb`: Buffon 30, Casillas 20, counts only and labelled CAREER, AS
RECORDED. It needs 85 characters and waits for the same reset.

## Update, the opener as it stands

Two lines, and that is the whole hook:

  "Haaland, Ibrahimovic and Lewandowski. Three of the best centre forwards to
   ever play the game."
  "With similar playing style, and similar build."

On screen: THREE CENTRE FORWARDS / SAME STYLE. SAME BUILD.

NO HEIGHT GOES ON SCREEN OR INTO A LINE. The owner asked for none. The pinned
heights stay in data/documented/three-strikers.json as research only, and a
check fails on centimetres, metres, cm, taller, shorter or any weight. All
five of those were negative tested.

"Similar build" is safe where "almost identical in physique" was not: it is a
comparative, not a claim of sameness, and no figure is attached to it.

Total to record on 3 January: 499 characters across both episodes.
