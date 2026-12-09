# Visual direction — what to take from the suggestions, and what not to

**Written 2026-12-09**, after the owner shared an AI-generated list of suggested
Claude skills for football narration over static images.

The list is reasonable and mostly confirms what we already do. Three items are
worth acting on, two are already built, and **one must not be used on this
channel at all.** Taking them in order of usefulness.

---

## Act on these

### 1. Shorter visual beats, driven by the sentence

The strongest idea in the list: break the script into 3–5 second visual beats so
no still sits still. Our scenes are currently one-per-narration-line, which means
a 15-second line gets one picture. That is the single biggest cause of the
"boring" feeling, and it is free to fix — it costs scene code, not assets.

The test case is the churn line. *"Thirteen different men in that job"* is a
number in our current style. Cut as thirteen portraits in nine seconds, it is a
**feeling**, and the number lands on a viewer who has already felt it.

### 2. Camera movement on every still, with direction alternating

Already half-built: `KenBurns` exists in `components/Motion.tsx` and every
`PlayerCard` uses it. What is NOT enforced is **alternating** the direction
between consecutive shots, which is what stops a sequence of pushes feeling like
a screensaver. Cheap to add.

### 3. Depth, by separating subject from background

The suggestion is cutouts with parallax. Worth doing, and the honest note is
that we do not have a background-removal model installed, so the first pass is a
**graded foreground plate moving at a different rate from the type and
overlays** — which reads as depth without segmentation. True cutouts are a later
upgrade, not a blocker.

---

## Already built, no action

- **Motion graphics in HTML/React.** The suggestion is to generate animated
  HTML/React you screen-record. We render Remotion to video directly, which is
  the same idea without the screen recording, and it has been the pipeline since
  episode 001.
- **A reusable style skill.** `video/src/theme.ts` plus
  `.claude/skills/statvideo/` already is this: palette, type, spring configs and
  the method, in one place.

---

## Reject: a sports-narrative "pacing" skill

A generic skill that turns facts into "dramatic, high-tension storytelling arcs"
works against this channel rather than for it. Our structure is already decided
by the material — pre-registered model, then the list, then the honest caveat —
and a generic dramatiser would fight it, most dangerously by wanting a twist
where the data has none.

The pacing problem on episode 004 was real, but the fix was writing in sentences
instead of fragments. That is a writing problem, not a missing tool.

---

## Reject outright: AI-generated "cinematic B-roll"

The list suggests generating dramatic AI imagery — tunnel walkouts, rain-soaked
pitches, locker-room tension — to fill gaps where we lack real photographs.

**We must not do this.** It is the single most dangerous idea on the list, and
it is dangerous precisely because it looks harmless.

The channel's only real asset is that a viewer can trust what we put on screen.
`CLAUDE.md` already names the version of this failure we worried about in
scripts: *speculation wearing statistics* — a projected number rendered in the
same typeface as a sourced one, which makes every real figure look like it might
also be invented. **Synthetic photography is exactly that failure in pictures.**
A generated image of a stadium, cut between two real photographs of real people,
teaches the audience that our images are decorative rather than evidential. Once
that is learned it applies retroactively to every frame we have ever published.

It is also the one mistake that cannot be corrected with a pinned comment.

**The honest alternative, which is also better design:** where we have no
photograph, use something that is *visibly not* a photograph — typography, the
chart, the monogram tile that `PlayerCard` already falls back to. A designed
absence is unmistakably ours. A convincing fake is a liability pretending to be
a solution.

---

## Reject for this episode: tactical pitch diagrams

A moving tactical board is a genuinely good device, and we have no data for it.
We hold no passing-lane or heatmap data for Manchester United, and "why they are
badly run" is not a tactical question. Drawing a plausible-looking passing
diagram to fill the screen would be inventing data in exactly the way the rule
forbids — it would simply be invented in SVG rather than in a sentence.

Keep it on the list for an episode where the data exists and the question is
tactical.

---

## The three demos

Same 58 seconds of episode 004 narration — the managers section — three ways.
The audio is identical in all three, so the only variable is the picture.

| | What it is | The bet |
|---|---|---|
| **A — Current** | Chalk page, cards, counters, word reveals | The baseline. Clean, editorial, and the thing the owner has already approved twice. |
| **B — Cinematic** | Near-black, full-bleed graded photography, huge type over the image, hard cuts | Feels like television. Thirteen managers become thirteen cuts in nine seconds. Hungry for photographs we do not all have. |
| **C — Instrument** | One chart, built and interrogated for the whole 58 seconds, never cutting away | The data is the hero. The only camera move is a push into the 1.34-point gap. Needs no photographs at all. |

**My recommendation is not one of them: it is B's photography with C's chart as
the payoff.** B is the better opening and the better transition; C is the better
proof. The argument of this episode is a number beating an intuition, and C is
the only one of the three where you watch that happen. But C alone for seven
minutes would be airless, and B alone would be a channel that shows you pictures
while a voice says numbers — which is every other football channel.

The practical constraint: **B needs a photograph of everyone it names.** We have
four of thirteen managers staged so far, and Wikimedia is currently rate-limiting
this container, so the rest are pending rather than unavailable.
