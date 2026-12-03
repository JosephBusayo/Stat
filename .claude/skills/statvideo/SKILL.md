---
name: statvideo
description: Build data-driven football (soccer) player-comparison videos end to end — fetch verified statistics, rank comparable players or seasons, write the narration, render animated graphics, and produce landscape and portrait cuts with subtitles and a watermark. Use this skill whenever someone wants to compare footballers statistically, asks who could replace or who most resembles a player, wants a "best season" or peak-season comparison, mentions a football stats video, YouTube Short or TikTok about players, or asks to turn football data into a video or motion graphic — even if they do not say "video" outright. Also use it when extending an existing episode, adding a player to a comparison, or re-rendering after a script or voice change.
---

# statvideo

A pipeline for football player-comparison videos that are **accurate, original, and
repeatable**. Four stages, loosely coupled on purpose: swap the data source and nothing
else changes; restyle the visuals and the data layer never notices.

```
data → model → script → render
```

Work in that order. Every stage has a failure mode that only shows up later, and the
later it shows up the more expensive it is.

## The one rule everything else serves

**Never put a number on screen that you cannot trace to a source.** No estimates, no
"roughly", no filling a gap because the layout wants a third bar. If a metric does not
exist for a player or an era, say so on screen and rank them separately. An honest gap
is a story beat; an invented figure is the end of the channel.

This sounds obvious and it is the thing that breaks first under deadline pressure.

## Stage 1 — Data

Read `references/data-layer.md` before fetching anything.

The short version: football APIs meter requests, historical figures never change, so
**cache permanently and shortlist before spending**. One `top-players` call per
competition-season returns every notable player in that season with twenty-plus metrics
each — hundreds of candidates for one request. Only the final shortlist needs a request
per player.

`scripts/` contains a working adapter for SportsAPIPro (`sportsapipro.mjs`), candidate
pooling (`pool.mjs`) and normalisation into one row shape (`normalise.mjs`). Point them
at a different provider by writing a new adapter with the same three exports; nothing
downstream changes.

**Check how far detailed data actually goes before promising a range.** Providers
usually carry goals and assists much further back than key passes or big chances. Test
it — query an old season and count the categories — rather than assuming, because the
whole script's framing depends on the answer.

## Stage 2 — Model

Read `references/comparison-model.md`.

The core choice: **similarity is distance from the reference, not rank in the
population.** "Who is most like this season" is a different question from "who is best",
and a player who vastly outperforms the reference is not a close comparison.

Three decisions that matter more than the maths:

- **Rank on raw totals by default.** Twenty assists is twenty assists. League-adjusted
  scoring is a grading system the audience cannot see or check. Keep the adjusted view
  for spoken commentary, not for reordering tables.
- **Position is a starting point, not a filter.** What disqualifies a candidate is a
  different *job*, not a different label. Keep the wing-back who created as many big
  chances — and name the difference out loud.
- **Split tiers by data availability and rank them separately.** Never score a player on
  a metric that does not exist for their era.

## Stage 3 — Script

Read `references/script-and-voice.md`.

Structure that works, borrowed from the short-form format and stretched:
**hook → subject's legacy → the peak season → call for guesses → the premise → the
method → the list, counting down → the caveat → the twist → close.**

Three beats do disproportionate work. The **method**, stated early in plain words, makes
everything after it land as a finding rather than an opinion. The **call for guesses**,
placed the moment the subject's numbers are on the table and before any candidate is
named, asks for a comment at the only point where the viewer has an opinion and no
answer yet. The **twist** — the name the audience expected, and where it actually placed
— is the best engagement device in the format, and it only works if the result is
genuinely surprising. Never manufacture it.

Two things to check before recording, both of which went wrong in episode 001:

- **Each caveat is stated once.** The data-availability limit tends to get written into
  three separate beats because each was drafted alone. Grep for it and keep one.
- **Any sentence comparing your two lists is a factual claim.** "They are not the same
  five" has to be true of the ranking you actually produced. Where names recur across
  the peak-season and career lists, that overlap is the better story — say it.

Narration is the lead. Visuals confirm, they do not repeat.

## Stage 4 — Render

Read `references/visual-system.md`.

**Show the football information; do not make people read the video.** On-screen text is
a number, a name, or a label of three words or fewer. If a viewer would have to pause to
read it, it belongs in the narration or the description.

Remotion (React) for motion, with the `remotion-motion-graphics` skill's rules if it is
available: spring entrances on two or three properties, staggered, exits faster than
entrances, no linear easing, a layered background rather than a flat fill.

**Cue timing must be generated, not typed.** `scripts/timings.mjs` finds each cue's
phrase in the narration, converts its word position to a frame, and writes a timings
file the scenes import. Hand-set frame numbers break the moment the voice or pace
changes — and they will change. The script fails loudly when an anchor phrase no longer
exists, which is the behaviour you want.

## Stage 5 — Packaging

Read `references/packaging.md`.

**Every episode ships three thumbnails and three titles.** Not one, and not three
thumbnails sharing a title. Three complete pairs, each selling a different reason to
click, because you cannot tell in advance which reason your audience holds and YouTube
will A/B the images for you if you give it more than one.

The three angles that have earned their place:

| Angle | What it sells | Example |
|---|---|---|
| **Mystery** | A withheld identity. The subject is darkened to a readable silhouette; the viewer can tell a player is there but not which. | *IS HE BETTER THAN PRIME KDB?* |
| **Straight** | The finding itself, stated plainly, with the numbers. | *SAME SEASON · 33 · 137 · 35* |
| **Surprise** | The most counter-intuitive true fact in the episode. | *A DEFENDER MATCHED DE BRUYNE* |

**A headline on a thumbnail is held to the same standard as a number on screen.** It
must be traceable to something the episode actually says. Provocative is fine — untrue
is not, and the test is not how strong the wording is but whether the video delivers
what the image promised. A viewer who clicks angry and finds the argument honestly made
is a subscriber; one who finds a bait-and-switch is gone for good. Record the scene
behind each claim next to the variant.

**A title must never repeat its thumbnail.** They share about 210 pixels of one
person's attention and spending it twice on the same six words wastes half. One poses,
the other supplies.

**Check every variant at 168 pixels** — that is mobile search, and it is where most
thumbnails die. Render a contact sheet at 360, 210 and 168 and look at it before
deciding anything.

Chapters are generated from the render's own timing data, never typed:
`scripts/chapters.mjs` converts scene starts to timestamps and enforces YouTube's rules
(first at 0:00, at least three, each at least ten seconds). Chapter titles are indexed
by search, so they carry names and seasons — the things people type.

## Running an episode

```bash
node scripts/record.mjs            # narration, only the lines that are missing
node scripts/timings.mjs           # cue frames from word positions
npx remotion render src/index.ts Episode-Landscape out/ep.mp4 \
  --codec h264 --crf 16 --browser-executable=<chromium>
node scripts/subs.mjs              # .srt from the same durations
node scripts/chapters.mjs          # YouTube chapters from the same durations
node thumbnail/make-thumbs.mjs     # three thumbnail variants
```

Then mix music under the voice at roughly −19 dB, normalise to −14 LUFS, and check the
delivery with `check.py --platform youtube` (or `tiktok`) if `ffmpeg-skill` is installed.

**One source of truth for scene lengths.** Keep per-scene tail padding in a single file
that both the renderer and the subtitle generator read. Two copies drift, and the
symptom is captions sliding out of sync — which nobody notices until publish.

## Licensing, briefly

Read `references/licensing.md` before publishing anything.

Player photographs: prefer CC0 and CC BY; take CC BY-SA only if nothing else exists, and
understand that share-alike raises an unresolved question for a monetised channel. Where
no free image exists, a designed monogram card beats a missing one. Never add club
crests as assets — they are trademarks. Credit every image on the frame and in the
description.

## What the audience should be able to tell

That the comparison had rules, that the rules were applied the same way to everyone,
that where the data ran out somebody said so, and that the thumbnail which brought them
in was telling the truth. A viewer who disagrees with the result but
understands how it was reached is a better outcome than one who is merely impressed.
