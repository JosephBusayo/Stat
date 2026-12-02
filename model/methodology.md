# Comparison methodology

How players are chosen, how they are scored, and what the scores do and do not mean.
Published because the video claims a method; a viewer should be able to check it.

## The three questions

The episode answers three separate questions and never blurs them.

| | Question | Scope |
|---|---|---|
| **A** | Who matched De Bruyne's output **in 2019/20 itself**? | One season, every competition |
| **B** | Who has produced a **comparable peak season** at any point since 1990? | Every season, every competition |
| **C** | Whose **whole career** most resembles his? | Career totals, consistency, longevity, honours |

A and B are different questions with different answers, and the video says so out loud.
A is "who else was doing this at the same time". B is "has anyone ever done this".

## Position: a starting point, not a filter

De Bruyne played mainly as an attacking midfielder, so attacking midfielders are where
the search starts. **They are not where it ends.** A central or defensive midfielder
who produces comparable output belongs in the comparison, and so does a wide player
whose job is creation.

What disqualifies a candidate is **not** a different label on the team sheet. It is a
different *job*. A wing-back who racks up big chances from overlapping runs is doing
something other than conducting play from the half-space, and that distinction is the
point of the comparison rather than an inconvenience to it.

So every candidate carries a stated role and a stated reason, covering:

- attacking contribution — goals and assists
- chance creation — big chances created, key passes
- passing and progression — volume, accuracy, final-third and long passing
- influence on the team's attacking play
- tactical responsibility and style

**The provider's position field is a single letter** (`G`/`D`/`M`/`F`), far too coarse
to tell a destroyer from a playmaker. It is used only to form the initial pool. Role is
then judged from the player's actual output on the full stat line, at shortlist stage,
not assumed from the label. This is why a wing-back can appear in a raw shortlist and
must be removed by the role check rather than by the filter.

## Two data tiers, ranked separately

This is forced by the data and it is not negotiable.

| Tier | Seasons | Metrics available |
|---|---|---|
| **Comprehensive** | **2015/16 → 2026/27** | 26 categories: assists, big chances created, key passes, passing volume and accuracy, long balls, crosses, dribbles, tackles, interceptions, duels |
| **Limited** | **1990 → 2014/15** | 5 categories: goals, assists, scoring frequency, cards |

Verified directly: the cutover is hard, between 2014/15 (5 categories) and 2015/16 (26).
It holds across leagues — La Liga 2000/01 and Serie A 1995/96 both return goals and
assists and nothing more. Figo's 18 assists in 2000/01 are real and usable; his key
passes do not exist anywhere in this source.

**Consequences, applied strictly:**

1. The two tiers get **separate rankings**. A combined table would rank a player scored
   on three creation metrics against one scored on assists alone, as though the
   comparison were equal. It is not.
2. A limited-data player **never receives a full similarity score**. They are ranked on
   goals and assists, and the ranking says so on screen.
3. The narration states the basis every time it crosses tiers: *"on goals and assists
   alone, because that is all that exists for that season."*
4. No missing metric is ever estimated, interpolated or filled.

**No xG or xA.** This provider returns neither — 108 fields, none expected. Creation is
measured as big chances created and key passes. That is observed output rather than
expected output, and the difference is stated rather than glossed.

## Scoring

**Similarity is distance from the reference season, not rank in the population.** The
question is "how close to *this* season", not "who is best". A player who outperforms
De Bruyne by a distance is not a close comparison — they are a different player having
a different season, and the score reflects that in both directions.

Each metric is scaled by the reference value so no single one dominates, then combined
as a root-mean-square of relative differences. Identical output scores 100.

**Pool caps.** Candidate pools come from `top-players`, which returns roughly the top 50
per category. A player absent from a category is **not zero** — they are outside that
top 50. Their value is capped at that list's lowest, the row is flagged, and rows
missing more than one creation metric are excluded. Treating absence as zero would
flatter the comparison badly.

**Minutes.** Per-90 rates are suppressed below 900 minutes, where they are noise. Raw
totals and rates are both reported, because they can disagree — and when they do, that
disagreement is usually the most interesting thing about the comparison.

### League normalisation: built, then demoted on purpose

Normalisation within competition and season was built and tested. It divides each
figure by that competition-season's **elite level** — its 90th-percentile value:

| Competition | Season | Elite assist level |
|---|---|---|
| Premier League | 2019/20 | 10 |
| Premier League | 2025/26 | 7 |
| Ligue 1 | 2015/16 | 9 |
| Bundesliga | 2019/20 | 10 |
| La Liga | 2019/20 | 8 |

Which means it made **18 assists in Ligue 1 equal to 20 in the Premier League**, and
rated 21 assists in 2025/26 above 20 in 2019/20 because that league-season produced
fewer. It never judged one league "better" — it measured how much each league-season
produced — but the effect is the same: a grading system, applied without the audience
being able to see or check it.

**So it is no longer the ranking.** The default is raw: twenty assists is twenty
assists. That is what "similar statistics" means to a viewer, and it is what can be
verified from a scoreline.

Normalisation survives as **commentary, not arithmetic**. Where context genuinely
changes the story, the narration says it in words — *"Fernandes's 21 came in a season
where the league's best were managing seven; he stood further clear of his peers than
De Bruyne did"* — rather than silently moving a player up or down a table. Both
numbers are shown; the viewer decides.

## Comparison C — career

Not a season comparison with bigger numbers. It weighs:

- career goals and assists
- chance creation and playmaking across the career
- **consistency** — how many seasons at that level, not just the best one
- **longevity** at the top
- peak height
- trophies and individual awards
- tactical influence

And it separates four things the video must not conflate:

- **statistical equivalent** — comparable numbers
- **performance equivalent** — comparable overall level
- **tactical equivalent** — could do the same job
- **plausible replacement** — could have delivered it *in that team*

These overlap. They are not the same, and a player can be one without being another.

## Per candidate, on screen

Every selected player gets: their actual midfield role · the season or period compared ·
the statistics that make them comparable · which parts of De Bruyne's game they match ·
**and where the comparison falls short.** The last one is not optional. It is the beat
that makes the others credible.

## Honourable mentions

Included **only when a genuinely relevant name is missing** — someone a viewer would
reasonably expect and whose absence needs explaining. Not a slot to fill every episode.

The reason must be precise and must never imply the player is worse:

- output well above the comparison range, so not a like-for-like
- output genuinely different on the metrics being measured
- a different role or tactical job
- insufficient comparable data to judge fairly

If no such name exists, the section is cut.
