# Script and voice

## Structure

**Hook → legacy → peak season → premise → method → countdown → caveat → twist → close.**

Beat by beat, with the job each one does:

| Beat | Length | What it does |
|---|---|---|
| Hook | ~10 s | Name, two or three honours, one human detail, then the question |
| Legacy | ~35 s | Why this player is worth the next six minutes |
| Peak season | ~60 s | Narrow to one season; the hero numbers land here |
| Premise | ~25 s | What the video will answer, and in how many ways |
| Method | ~25 s | How the comparison works, in plain words |
| Countdown 5→1 | ~45 s each | Each entry: what matches, then what does not |
| Caveat | ~25 s | Where the model is blind. Volunteered, not extracted |
| Twist | ~25 s | The name the audience expected, and where it placed |
| Close | ~15 s | Verdict in a line, then a question back to them |

Two beats do disproportionate work.

**The method, early and in plain words.** Spending twenty-five seconds on how the
comparison works, before any result, converts everything after it from opinion into
finding. It is tempting to cut — do not. Say it in sentences a pub conversation would
survive: *"we compare what a player actually does, not where he lines up."*

**The twist.** Naming the player the audience was already typing into the comments, and
saying where he actually placed, simultaneously validates them, surprises them, and
hands them something to argue with. It is the strongest device in the format — and it
only exists if the data produced a genuine surprise. **Never manufacture it.** If the
result is boring, cut the beat.

## Writing

Conversational, confident, no hedging. The narration explains what a number *means*;
the graphic shows the number. If a sentence only reads a figure aloud, the visual is
already doing it — cut the sentence or change it.

**Define provider-specific jargon the moment it appears**, in six words, then move on.
"Big chance" and "key pass" are not plain English. *"A clear sight of goal."* Done.

**Do not put two near-identical metrics on screen.** If one source says 136 chances
created and another says 137 key passes, pick one. The gap implies a distinction that
does not exist and viewers will ask about it.

Pacing: short-form football analysis runs around **190 words per minute**. Measure a
reference rather than guessing — word count divided by duration from a caption file.
Scripts written for a slower read come out half the needed length.

## Voice

Any TTS works; the pipeline assumes a REST API returning audio.
`scripts/record.mjs` records **only lines that have no audio yet**, which matters when
characters are metered and a re-record of everything is unaffordable.

Three things learned the hard way:

- **Per-line pace varies.** The same voice can deliver one line at 150 wpm and the next
  at 220. If you normalise to a target, do it per line, and ask the engine for a slower
  read on lines it tends to rush rather than applying a heavy time-stretch after — a
  large stretch smears the voice.
- **Captions need a written form.** Narration says "four hundred and twenty-two";
  subtitles should read "422". Keep both in the narration file — `vo` for the engine,
  `sub` for the captions — and time them by the spoken word count.
- **Pronunciation needs a lexicon.** Player names will not come out right by default.
  Keep a growing override file; it is a permanent asset of the series.

## Fact-checking

Every figure gets checked before it is recorded, and the status recorded next to it:
verified · sourced once, confirm · blocked.

Expect to find errors in your own draft. Real examples from one episode: a single-season
record described as current had been broken six years later; a career assist total
varied by eight between providers; an aggregate career figure varied by 160 appearances
across sources and had to be cut entirely.

Where sources disagree, **use one provider per comparison** so a table is internally
like-for-like, and name it on the frame. Mixing providers inside one chart is the
subtlest way to publish something false.
