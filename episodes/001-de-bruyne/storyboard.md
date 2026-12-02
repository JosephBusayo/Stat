# Episode 001 — Visual storyboard

**The rule for this episode: no scene carries a sentence the narration already speaks.**
On-screen text is a number, a name, or a label of three words or fewer. Everything else is
drawn.

Counting the old cut: it had **three scenes and roughly 120 words of on-screen text**, two of
them paragraph cards. This board has **eleven scenes across the same opening** and about
**35 words of text**, nearly all of them metric labels under big numbers.

## The opening — built

| # | Time | Narration beat | Visual | On-screen text | Length |
|---|---|---|---|---|---|
| 1 | 0:00 | "Which player could actually replace Kevin De Bruyne?" | Portrait, duotone, slow Ken Burns push. Headline reveals word by word. Nothing else. | Headline only (the question) | 7 s |
| 2 | 0:07 | "ten years… 422 appearances, 108 goals, more than 170 assists" | Three counters tick up **one at a time, as the voice says each**, each with a drawn glyph — shirt, ball, passing arc. Portrait shrinks to a corner. | `422 APPEARANCES` · `108 GOALS` · `170 ASSISTS` | 14 s |
| 3 | 0:21 | "Six Premier League titles. A Champions League." | Six small trophy silhouettes stagger in on a row, then a seventh, larger, different shape, for the Champions League. Drawn in CSS, theme colours — no club crests, no official trophy artwork. | `2016 – 2025` | 8 s |
| 4 | 0:29 | "second on the all-time assist list — 119, behind only Giggs" | Horizontal ranked bars. Giggs's bar grows first and stays longest; De Bruyne's grows to 119 and is the only one in the hero colour. Three greyed bars below for context. | `162 GIGGS` · `119 DE BRUYNE` · `PREMIER LEAGUE · ALL TIME` | 10 s |
| 5 | 0:39 | "created 830 chances… one player has created more" | Counter to **830** over a fan of passing lines sweeping from a single point toward a goal, drawn as animated SVG strokes. Fàbregas's 846 appears as one faint line above. | `830 CHANCES CREATED` · `846 FÀBREGAS` | 7 s |
| 6 | 0:46 | "go back to one season" | Career timeline: a thin rail of seasons, markers sized by goal involvements, camera pushes in and the 2019/20 marker ignites. | `2019 / 20` | 6 s |
| 7 | 0:52 | "13 goals. 20 assists. 136 chances created." | The hero stat scene. Three enormous counters, one per phrase, each with its glyph. No sentences. Portrait absent — nothing competes. | `13 GOALS` · `20 ASSISTS` · `136 CHANCES` · footer `PREMIER LEAGUE 2019/20 · 35 APPS` | 12 s |
| 8 | 1:04 | "equalled Henry's record… stood six more years… until Fernandes" | **Three bars, built in sequence**: Henry 20 (2002/03) → De Bruyne 20 (2019/20) draws level, a horizontal record line snaps across both → Fernandes 21 (2025/26) finally breaks the line. The line breaking *is* the beat. | `20` · `20` · `21` + season labels | 11 s |
| 9 | 1:15 | "League Cup… Player of the Season… Player of the Year" | Three award marks stagger in — a cup, a league medal, a players' medal — each scaling in on its mention. | `2019/20` | 7 s |
| 10 | 1:22 | "We're going to answer it two ways" | A single path splits into two lanes: one labelled with a season marker, one with a career rail. Five empty slots appear down each lane — the shape of what is coming. | `THE SEASON` · `THE CAREER` | 12 s |
| 11 | 1:34 | "Three rules before a single name" | Three icons appear **one at a time, in sync with the narration** — (a) two position markers on a pitch fragment, one highlighted; (b) a season-by-league grid with one cell lit; (c) three weight bars at different heights. Each holds alone, then shrinks into a row of three. | `SAME ROLE` · `OWN LEAGUE, OWN SEASON` · `WEIGHTED` | 20 s |

**This is the redesign of the model section.** The old version put three paragraph cards on
screen at once — roughly 70 words to read while the voice said something else. It is now
three drawn ideas, shown one at a time, carrying nine words between them.

## Blocked sections — designed, not built

| # | Beat | Visual | Blocked on |
|---|---|---|---|
| 12–16 | Peak-season five, 5→1 | Per entry: player portrait enters, then **two bars only** — the metric being spoken, against De Bruyne's. The rest of the profile stays hidden. A small radar in the corner fills one axis at a time as each is mentioned. | Per-90 and season data |
| 17 | Peak-season ranking | Five rows settling into final order, similarity score counting up on each | Model output |
| 18–22 | Career-profile five | Season-timeline strips stacked, shape-matched against De Bruyne's | Full histories |
| 23 | Replacement view | Pitch illustration, position markers and passing lanes for the closest match overlaid on De Bruyne's | Positional data |
| 24 | Caveat | One line of type on near-empty frame. Deliberate stillness after the busiest section. | — |
| 25 | Twist | The expected name, a ranking strip, the number that isn't 1 | Model output |
| 26 | Close | Portrait returns, question on screen | — |

## Pacing

- **Nothing static for more than 4 seconds.** Counters, Ken Burns and idle breathing keep
  every held frame alive.
- **Holds are deliberate**: after each counter lands there is roughly a second of stillness
  before the next beat. Constant motion reads cheap; the contrast is what reads expensive.
- A new visual idea lands at least every 90 frames.
- Counters tick **on the word**, not before it — the narration leads, the graphic confirms.
- Section transitions are a brief hold plus a wipe; within a section, elements cross-fade.
- Audio: narration is the lead. Music bed sits around −18 dB under it, with a soft hit on
  each section change and a tick under each counter. Not yet mixed in — see below.

## What is deliberately *not* on screen

Weights and formulas; the full metric list; competition caveats as body text (they go in the
footer line and the description); any sentence from the narration; anything a viewer would
need to pause to read.

## Known gaps in this pass

- **Music and SFX are not in the build yet.** The design above assumes them. Needs a
  licensed bed chosen first, since cuts should land on its beat.
- Scenes 12–26 are blocked on the stats API.
- The portrait versions of scenes 4, 8 and 10 need their own layouts rather than a reflow —
  ranked bars and a two-lane split do not simply stack.
