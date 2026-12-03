# Comparison model

## Similarity is distance from the reference

Not rank in the population. "Who is most like this season" and "who is best" are
different questions, and conflating them produces a list of great players rather than a
list of comparable ones.

Each metric is scaled by the reference value so no single one dominates, then combined
as a root-mean-square of relative differences. Identical output scores 100. A player who
overshoots the reference by a distance is penalised just as one who undershoots — they
are having a *different* season, which is the honest reading.

`scripts/similar.mjs` implements this.

## Rank on raw totals

Twenty assists is twenty assists. This is the default and it should take real evidence
to move off it, because the alternative is a grading system the audience cannot see.

League-and-season normalisation **was built and then demoted**, and the reason is worth
knowing. Dividing each figure by its competition-season's elite level (its
90th-percentile value) does control for league and era. It also quietly makes 18 assists
in one league equal to 20 in another, and rates 21 in a low-scoring season above 20 in a
high-scoring one. It never judges a league "better" — it measures how much each produced
— but the viewer cannot audit it, and a ranking nobody can check is a ranking nobody
should trust.

So: **raw totals rank; the normalised view speaks.** Where context genuinely changes the
story, say it in words — *"his 21 came in a season where the league's best managed
seven"* — rather than silently moving someone up a table. Show both numbers and let the
viewer decide. `scripts/normalise-season.mjs` is there for the commentary.

One trap if you do normalise: **percentiles saturate.** A reference player who tops
every metric in his season sits at the 100th percentile on each — and so does every
other league leader, producing a pile of ties at exactly 100.0 right where you need
discrimination. Multiples of an elite level preserve magnitude; percentiles do not.

## Position is a starting point, not a filter

What disqualifies a candidate is a different **job**, not a different label on a team
sheet. A wing-back who created as many big chances as the reference belongs in the
comparison — and the narration names the difference out loud rather than quietly
dropping him. That entry is usually more interesting than another orthodox midfielder.

Providers typically give a single coarse letter (`G`/`D`/`M`/`F`), which cannot tell a
destroyer from a playmaker. Use it only to form the pool, then judge role from the
player's actual output at shortlist stage.

For each selected player state: their real role · the season compared · the figures that
make them comparable · which parts of the reference's game they match · **and where the
comparison falls short.** The last one is not optional. Conceding something on every
entry is what makes the rest credible, and it is the single most effective device the
format has.

## Data tiers, ranked separately

When detailed metrics only exist for recent seasons, split the comparison in two and
rank the tiers independently:

- **Comprehensive** — the full creation profile for seasons that have it.
- **Limited** — goals and assists alone for seasons that do not.

Never combine them into one table. A player scored on three metrics against one scored
on two is not a fair ranking however carefully you weight it. And never give a
limited-data player a full similarity score on metrics that do not exist for them.

Say the basis on screen and in the narration: *"on goals and assists alone, because
that is all anyone counted then."* Framed as a story beat rather than an apology, the
limitation is genuinely interesting — it is why an older era feels unmeasurable.

## Exclude seasons still being played

Part-played totals compared against completed ones reward nothing but the calendar. A
player 15 games into a season will rank absurdly on raw counts. Filter them out, or
compare per-90 only, and say which.

## Career comparison is a different exercise

Not a season comparison with bigger numbers. It weighs career goals and assists, chance
creation, **consistency** across seasons rather than one peak, longevity at the top,
peak height, honours, and tactical influence.

Keep four things apart that are easy to blur:

- **statistical equivalent** — comparable numbers
- **performance equivalent** — comparable overall level
- **tactical equivalent** — could do the same job
- **plausible replacement** — could have delivered it *in that team*

A player can be any one of these without being the others, and the distinction is
usually where the interesting argument lives.

## Honourable mentions

Only when a genuinely relevant name is missing — someone the audience expects, whose
absence needs explaining. Not a slot to fill every episode.

Be precise about why, and never imply the player is worse: output above the comparison
range, output different on the metrics measured, a different role, or insufficient
comparable data. "Too good to be a like-for-like" is a real and respectful reason.
