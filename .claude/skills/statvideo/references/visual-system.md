# Visual system

## The discipline

**Show the football information; do not make people read the video.**

On-screen text is a number, a name, or a label of three words or fewer. No sentence the
narration already speaks. No paragraph explaining the model. If a viewer would pause to
read it, it belongs in the voiceover or the description.

A useful measure: an opening that was three scenes and ~120 words of on-screen text
became eleven scenes and ~35 words, nearly all metric labels under large numbers. It is
the same information, delivered.

## Scene patterns that carry weight

- **Counters that tick on the spoken word.** The narration leads, the number confirms.
  Never let a figure sit on screen before it is said — and never let it arrive late.
- **One idea at a time.** Three concepts shown in sequence beat three cards shown at
  once. The model explanation especially.
- **Ranked bars with exactly one hero colour.** The bar being discussed is coloured;
  everything else is grey.
- **A chart only where it adds something.** A radar plotting the same three metrics the
  bars already show is decoration. Cut it and enlarge the bars.
- **Deliberate stillness.** After a number lands, hold. Constant motion reads cheap;
  the contrast is what reads expensive.

## Honest charts

- Scale within a row, never across unrelated rows.
- When one side has no data, **do not scale the other to full width** — an empty bar
  beside a full one reads as a win it has not earned. Mark the row "not comparable".
- Every figure carries its competition and season.
- Axes start at zero.

## Motion

Remotion for scenes. If the `remotion-motion-graphics` skill is present, follow it:
spring entrances on two or three properties at once, staggered 3–6 frames, exits faster
than entrances, a layered background rather than a flat fill, grain and vignette on top.
No linear easing anywhere.

`assets/` holds working components: `Layers.tsx` (background, grade, grain, vignette,
watermark), `Motion.tsx` (entrances, word reveals, counters, Ken Burns, player cards),
`Glyphs.tsx` (drawn icons), `Stat.tsx` (stat tiles, ranked bars, record bars).

**Generate cue timings; never type frame numbers.** `scripts/timings.mjs` locates each
cue's phrase in the narration and converts its word position to a frame. Hand-set timings
break the moment pace changes — and pace will change. The script fails loudly when an
anchor phrase no longer exists, which is exactly what you want: a loud failure beats
silent drift.

## Portrait is not a cropped landscape

Give 9:16 its own type scale and its own layout — bars stack, labels move above, type
grows. A reflowed scene keeps every number readable; a crop loses a third of them.

Keep critical content clear of the bottom ~15%, where platform UI sits.

## Identity

One base colour, one hero colour, one accent, neutrals. The hero colour appears on **at
most one element per frame** — it directs the eye, and two of them direct it nowhere.
Tabular figures everywhere so numbers do not jitter as they count.

A duotone treatment on player photographs is worth the effort: it unifies images shot by
different photographers in different years and lighting, and it mutes kit and sponsor
detail without hiding who the player is.

## Watermark

Inset from the edges, not in a corner. A corner mark vanishes under a few per cent of
crop; one placed 5–8% in cannot be removed without taking visible content too. Keep it
low-opacity and clear of the reading path. A fractional drift over time stops a single
frame-grab reproducing it cleanly.

## Thumbnail

Three to five words, heavy sans, high contrast, legible at phone size. Text should pose
a question the video answers rather than repeat the title — provocative but incomplete.
Faces help. Keep text clear of the edges and of the bottom-right, where the duration
stamp sits. Numbers sell well to a football audience: a question over three large
figures outperforms a sentence.

---

## The cut paper style (episode 006 onward)

A second look that sits alongside the chalk and pitch green house style, for a
head to head between two people. It is built, not drawn: every element is a
torn rectangle with a hand jittered edge, so a new scene costs nothing.

**When it fits.** Two subjects, one question, a verdict at the end. It carries
a comparison better than the house style does because the screen is already
split, so every number has an obvious side to live on. It is the wrong choice
for a countdown, a list, or anything with more than two subjects.

**The rules that make it hold together.**

| | |
|---|---|
| Sides | One subject always LEFT, the other always RIGHT. Never swap, not once. |
| Colours | Each subject owns a colour for the whole video. Episode 006: blue `#1D3F94` and red `#B5172B`. |
| Divider | A torn white paper edge straight down the middle, on every split frame. |
| Neutral ground | Chalk `#F4F6F1` for a shared sheet of evidence, pitch green for a pitch beat. |
| Accent | Gold `#E3AE2B`, one element per frame, for the thing that matters. |
| Type | Satoshi Black for figures, Archivo 800 for the torn labels. |
| First frame | Both subjects already visible. A Short is scrolled past in a second. |

**Three things that are easy to get wrong.**

*A dash will reach the screen if you let it.* The kit throws on one rather than
rendering it, because a minus sign set at 190px reads as a hyphen and the
channel does not use hyphens on screen. Keep that guard in any new kit.

*A count up is not its final value.* `Num` animates from zero, so a frame
sampled mid scene shows a number that was never claimed. When checking a
render, sample the last fifth of a scene, not the middle, or you will chase
errors that do not exist and miss one that does.

*An animated position must arrive before the scene ends.* A marker sliding
down a league table to tenth is a false claim at every frame until it lands.
Give it room to settle and hold.

**Cue driven timing.** Every element's entry is `cue(scene, id)` or
`part(scene, id, fraction)`, read from `timing.json`, which is generated by
measuring the recorded audio. Nothing is typed in frames. Reword a line,
re record it, regenerate, and the whole scene re times itself.
