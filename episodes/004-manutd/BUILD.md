# Episode 004 — how it was built

**8m10s, 1920×1080 at 30fps, −14.1 LUFS, true peak −0.9 dBTP. 53 MB.**
Deliverable: `video/out/ep4-upload.mp4`, staged at
`episodes/004-manutd/preview/StatForStat-Ep004-ManUtd-1080p.mp4`.
Subtitles: `episodes/004-manutd/ep4.en.srt`, 69 cues.

## The shape

Nine sections, one scene per narration line, 56 lines.

1. The kingdom — 20 titles, Ferguson, the treble, 97 goals, 2008, the last title
2. The fall — 13 seasons, the finishes chart, 15th, the whiplash to 3rd, this season
3. The question card
4. The managers — the explanation everyone reaches for, taken apart
5. The comment prompt
6. The signings, then the money
7. The structure — Ferguson *and* Gill, and what followed
8. The way back
9. The close, on the question, then a silent card

## Three things that are structural rather than careful

**Scenes are positioned by the audio, not by typed frame numbers.**
`src/ep4/cues.ts` sums the recorded durations in narration order. Re-recording a
line moves every scene after it automatically. Episode 001 needed anchor-phrase
machinery because cues sat *inside* lines; this episode does not, so the whole
class of drift is absent rather than guarded against.

**Figures are read from the verified file at render time.**
`src/ep4/data.ts` imports `data/documented/manutd.json`. The win percentages,
the gap between Ferguson and Mourinho, the counts of second places and top-four
finishes, the thirteen managers and the permanent/caretaker split are all
computed from it. A correction there changes the frame. A figure still marked
NOT CLEARED cannot reach one, because nothing reads it.

**A photograph cannot render without naming the person in it.**
`<Plate>` requires `name` and always draws it. Where there is no photograph,
`<TypePlate>` names the person in type. A missing picture costs a plainer frame;
it can never cost a wrong one. This exists because an early cut showed ten Hag
and van Gaal while the narration said "Mourinho".

## What the renders taught

- **Headline type auto-fits.** Two separate renders put type past the right edge
  and both were caught by chance, from a still. `<Slam>` now treats `size` as a
  maximum and shrinks the whole block to fit, so an over-long line comes out
  small rather than cropped — visible in the design instead of hidden past the
  bezel.
- **A chart that redraws reads as a different chart.** `s2-bad` returns to the
  finishes chart to point at 8th and 15th. Animating it from zero again made it
  look like a new chart rather than the same one being annotated, so `Finishes`
  takes an `instant` prop and stands still while the highlight changes.
- **A nested `Sequence` escapes its layout.** It renders an `AbsoluteFill`, so a
  `Sequence` used for timing inside centred content parks its child top-left.
  Timing inside laid-out content comes from `delay` props. This bug appeared
  twice in the demos before the rule was written down.

## Both money charts name their window

−€1.304bn is the ten years to 2024; CIES's other report gives −€1.396bn for
2014–2023. Same club, one year of window shifted, 92 million of difference. So
the window is on screen with the figure, every time, and the script says
*"the decade to twenty twenty-four"* rather than *"the last ten years"*.

## Pictures

Thirteen supplied by the owner on 2026-12-09 completed the cast. Gaps and how
each is handled: `IMAGES-NEEDED.md`, "Resolved" section.

## Commands

```bash
cd video
node scripts/subs-ep4.mjs > ../episodes/004-manutd/ep4.en.srt
TOTAL=14705 SIZE=1300 COMP=Ep4-Landscape OUT=out/chunks4 bash scripts/render-chunked.sh
ffmpeg -f concat -safe 0 -i out/chunks4/Ep4-Landscape.txt -c copy out/ep4-joined.mp4
python3 <ffmpeg-skill>/scripts/audio.py out/ep4-joined.mp4 \
  --music public/music/bed.mp3 --music-loop --music-volume -20 --duck -o out/ep4-mix.mp4
python3 <ffmpeg-skill>/scripts/loudness.py out/ep4-mix.mp4 --target -14 --tp -1.0 -o out/ep4-master.mp4
ffmpeg -i out/ep4-master.mp4 -vf "colorspace=all=bt709:iall=bt470bg:fast=1,fps=30" -vsync cfr \
  -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a copy -movflags +faststart out/ep4-upload.mp4
```

## Not done

- **Title, thumbnail and description.** Not started. The pattern to build them
  from is `episodes/003-ballondor/title-and-thumbnail.md`.
- **The live league position.** Deliberately absent: the table auto-generates, so
  no figure exists in the source to read and anything pinned would be stale. If
  it is ever wanted, re-read on the day and put the date on screen beside it.
- **A portrait cut.** Episode 004 is landscape only, as 003 was.
