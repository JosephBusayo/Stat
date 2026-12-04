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

---

# Striker typology (episode 002)

Written **before** the per-player data was collected, and committed before it, so
that the record shows the categories were not fitted to whoever we already
wanted in them. That is the whole point of this section. A typology built after
looking at the numbers is not a typology, it is a justification — and it fails
in a way that is almost impossible to see from the outside, because every
figure in it checks out.

## What is pre-registered, and what is not

**Not thresholds.** The distribution of aerial duels or box touches among elite
strikers is not known yet, so any absolute cut-off written now would be a guess
dressed as a method.

**The discriminants and the assignment rule are.** For each type: which metrics
define it, in which direction, and how a player who satisfies several is
assigned one. Those are judgements about football, and they can and should be
fixed in advance. Only the calibration waits for the data.

## The population the scores are relative to

Percentiles are computed **within the collected set** — the top strikers of the
window, roughly fifteen players — not against all forwards.

This is a constraint (per-player data exists only for the players we spend a
request on) but it is also the better question. "Which of the best strikers of
the decade does which job" is what the episode asks. Measuring Haaland's box
presence against a relegation-battling forward's would answer something else.

Stated on screen once: **these are relative to each other, not to all
strikers.**

## The four types

Every metric is per 90 minutes unless it is a share or a percentage, and goals
are **non-penalty** throughout — the modern era carries `penaltyGoals`, so there
is no excuse for a penalty-inflated finishing rate.

| Type | The job | Rises with | Falls with |
|---|---|---|---|
| **Target man** | Wins it in the air, holds it up, plays with his back to goal | aerial duels **won per 90**; aerial win %; headed-goal share | — |
| **Box finisher** | Lives in the area and converts | inside-box goal share; goal conversion % | key passes; big chances created |
| **Complete forward** | Scores *and* creates, both at elite level | non-penalty goals **and** (assists or big chances created) | — |
| **False nine** | Drops in; creates more than he finishes | key passes; big chances created; passes to assist | shots per 90; inside-box goal share |

Three deliberate choices in that table:

**Aerial volume before aerial percentage.** A win rate rewards a player who
contests three duels and wins two over one who contests fifteen and wins nine.
The target man's job is to be the out-ball, which is a volume job. Percentage
enters as a second term, never alone.

**Box finisher falls with creation, false nine falls with shooting.** Both need
a negative term or they collapse into "good forward". What separates a poacher
from a complete forward is not that he scores more — it is that scoring is
*all* he does, and the type has to encode that. And a false nine is identified
as much by what he does not do: he shoots less than a striker of his standing
and scores a smaller share of his goals from inside the area.

**Complete forward is a conjunction, not a sum.** Scoring and creating are
multiplied, not added, so a player cannot buy his way in on goals alone. This is
the one type where being merely very good at both beats being outstanding at
one, which is exactly what the category means.

## Assignment, and the straddle

1. Each metric is turned into a z-score across the collected set.
2. Each type gets a composite score: the mean of its z-scores, with the
   negative terms subtracted.
3. A player's **primary type is the highest composite**. No ties, no judgement
   call, no exceptions for a player we want somewhere else.
4. If the top two are within **0.3 of a standard deviation**, the player is a
   declared straddle: he is placed in his primary type and the narration
   **names the second out loud**.

5. A type is **not scored at all** when its defining metric is missing, or
   when fewer than two terms survive. Renormalising over one remaining metric
   yields a confident number from almost no evidence — and for the target man
   specifically it would score him on win percentage alone, which is the thing
   the note above says not to do.
6. If a player's best composite is **at or below zero** — the set average on
   his own strongest axis — he is flagged as having **no clear type** rather
   than filed under whichever category came first. Every player in the set is
   elite, so someone has to be last, and claiming a type for him would be the
   method overreaching.

Verified before any data was spent, on synthetic archetypes with known answers:
a pure aerial forward, a pure poacher, a score-and-create forward and a
pass-heavy withdrawn forward each land in their intended category; an
unremarkable player is flagged no-clear-type; and nulling a metric drops its
term instead of scoring it as average.

That straddle rule is the same device episode 001 used for the wing-back entry: the
awkward case is the interesting beat, and hiding it is both less honest and less
watchable. A straddle is a finding, not a defect in the method.

## Minutes, and which seasons are typed

- A season is typed only with **≥ 900 minutes**. Below that, per-90 rates swing
  on a handful of appearances.
- A player is typed on the **mean of his three highest-scoring seasons** in the
  window — his peak, which is what the categories are about. The overall ranking
  is a different exercise and weighs what was sustained; the episode says so.

## Absence is not zero — again

If `headedGoals` is missing for a player-season, his headed-goal share does not
become 0. The term is **dropped from his composite and the remaining terms are
renormalised**, and the frame says which metric was unavailable.

This is the same rule that caught "Haaland: 13 goals from 0 shots" in the pooled
lists, restated here because the per-player endpoint will have its own holes and
the failure will look different. An imputed zero on an aerial metric would push
a player out of the target-man category *on evidence that does not exist*.

## Why the obvious metrics are not in that table

`touchesInOppBox` is the natural measure of box presence, and `expectedGoals`
and `expectedAssists` are the natural measures of chance quality. **None of
them is used**, and this was settled by inspecting three per-player responses
already in the cache rather than by assuming.

The per-player endpoint has **two field tiers of its own**, which nobody had
noticed:

| Premier League season | Fields |
|---|---|
| 2015/16 | 108 |
| 2019/20 | 108 |
| 2025/26 | **139** |

The 31 extra fields are exactly the tempting ones — `touchesInOppBox`,
`expectedGoals`, `expectedAssists`, `ballRecovery`, top speed, distance
covered. They appear somewhere between 2020 and 2026.

A typology built on them would be **era-correlated**: it would describe Haaland
and Mbappé richly and Lewandowski's 2019-21 peak not at all, and would
systematically flatter whoever played most recently. So the discriminants use
only the 108-field tier, which holds steady across the whole window. This is
the third era boundary in this source and the first one *inside* what the
episode calls the modern era.

### And one field that lies

`shotsFromInsideTheBox` is in the 108-field tier, so it survived that filter.
It is still unusable, because in 2015/16 it comes back as **0 alongside a shot
total of 47**:

| Season | totalShots | inside | outside | sums? |
|---|---|---|---|---|
| 2015/16 | 47 | 0 | 0 | **no** |
| 2019/20 | 99 | 41 | 58 | yes |
| 2025/26 | 85 | 39 | 46 | yes |

This is the worst shape the missing-data problem takes. An absent field is
caught by a null check. A field that is **present and says zero** passes every
check and then reads as "this striker never shot from inside the box" — which
is the exact signal the typology keys on, inverted.

`normalise.mjs` therefore trusts the pair only when inside + outside equals the
shot total, and nulls both when it does not. Goal location is checked the same
way and does sum correctly in all three seasons, which is why **inside-box goal
share is used and inside-box shot share is not**.

The general rule, now stated three times in this project because it has
appeared in three different disguises: **a number that is present is not
therefore true.** Absence is catchable; a plausible wrong value is not, unless
something it must agree with is checked against it.

## Field names are verified before any of this runs

The exact keys are confirmed against a collected row before the typology is
computed — three were already in the cache, so this cost nothing. A silently
renamed field reads as absent, absence drops the term, and a dropped term
quietly changes a category: a failure with no error message anywhere in it.

## The two eras never share a ranking

The typology needs aerial, box-touch and heading data, which exists only from
2015/16. So it is computed **only** for the 2015/16 → 2025/26 window, and
players whose peak sits earlier are never assigned a type on this method. They
appear in their own segment, compared on goals and assists, which is what their
era recorded. See `episodes/002-strikers/plan.md` for the scope decision and
`findings.md` for what the earlier era does and does not carry.


---

# Role leaderboards — what replaced exclusive typing (episode 002, final)

Exclusive assignment was the wrong shape and was abandoned. Sorting each player
into one category forced a four-way partition onto a set that is not partitioned
that way, so whoever sat top of an axis took its label whether or not it
described him — and the answer depended on the pool, because a category with no
genuine members simply ranked whoever came closest.

**Each role now has its own leaderboard over five metrics ranked by importance
to that role.** The question becomes "who best does this job", which is what was
wanted, and a player who does two jobs appears in two lists. That is a fact
about him, not a filing error.

## Metrics are ranked, not equally weighted

Roles are not defined by the same things. Goals belong in every role's five, but
a poacher *is* his goal rate while a false nine is his creation and his
involvement, with goals last. Weights are rank-based and fixed — 5/15, 4/15,
3/15, 2/15, 1/15 — chosen for being monotonic and arbitrary-free, not tuned.

The test that this is working: **the number one false nine scores fewer goals
than players who do not make its top five at all.** Messi leads it at 2.373
while Lewandowski, who outscores him, is absent. If the creation list and the
goal list agreed, the roles would be decoration.

A role with fewer than five honest metrics uses fewer. Pressing forward has
four, because the clean pressing signals in this source are possession won high,
tackles and interceptions, and fouls conceded. Padding to five with something
that does not measure pressing is the same mistake as filling a third bar
because the layout wants one.

## Three metrics rejected, each for a reason found by measurement

| Metric | Why not |
|---|---|
| inside-box goal share | sd/mean **0.066** across fifteen elite strikers. Every one scores ~93% of his goals in the box. Z-scoring a near-constant manufactures a confident number out of noise. |
| conversion % | sd/mean 0.140, the weakest available. Kept only as the poacher's rank-2 term, where the concept demands it. |
| **ground duels won per 90** | Correlates **0.928** with dribbles per 90. Duels won while *carrying* count in it: Messi wins 7.47 per 90 from 0.60 aerials contested. It is a dribbling metric and it had put Messi third among target men. |

And one term dropped for being reasoned rather than measured: dispossessions per
90 as a negative for target man. A target man receives under pressure constantly,
so a high count is a consequence of the role, not evidence against it. It had cut
Lukaku's score from 1.27 to 0.35.

## The honesty note the episode owes

**Hold-up play is not recorded anywhere in this source.** No passes received
under pressure, no possession retained in contact. Target man is therefore
measured on aerial volume, aerial success, headed goals and fouls won — a
defensible proxy, and the frame should say so rather than imply the data knows
more than it does.

## The pool must not be selected by the thing being measured

Selecting candidates by goals and then ranking them for pressing produces noise:
the genuine pressing forwards do not score enough to be in such a pool, so the
list returns whichever goalscorer happens to tackle most. A role leaderboard is
only as honest as the population it runs over.

## The overall ranking — defined before it was computed

The episode closes on one list across the four roles. The method is written here
first, deliberately, because an overall ranking is the easiest place in the whole
project to pick a formula by looking at which names it produces.

**The overall score is the unweighted mean of a player's four role scores.**

That is the question it answers, and it is narrower than "best striker":

> Which of these strikers comes closest to doing all four jobs.

Three properties of that definition, all of them intended:

1. **It is not a scoring table.** Goals appear in all four roles, so a high
   overall needs goals — but a player who only scores cannot reach the top of it.
2. **It penalises the specialist, and that is the point of having it at the end
   of four specialist lists.** A man can top a role list and finish mid-table
   overall. Nothing is wrong when that happens; it is the two lists measuring
   different things.
3. **A high overall is a stronger claim than it looks**, because the roles pull
   against each other. `touches/90` counts *against* a poacher and *for* a false
   nine; `passes/90` likewise. No profile can be at the top of both axes, so the
   mean is structurally capped and a score well above zero means a player is
   genuinely near the front of jobs that conflict.

Rejected alternatives, and why:

- **A player's best single role score.** Rewards the narrowest specialism and
  would be won by whoever sits furthest out on one axis — a result about one
  metric wearing the title of an overall ranking.
- **A fresh set of "what a striker is for" metrics, scored once.** This is the
  honest-looking option that cannot be built: the union of the four role metric
  sets contains the same metric in opposite directions, so there is no single
  direction to score it in. Picking one direction would be choosing a favoured
  kind of striker and calling it neutral.

Two guards, fixed in advance:

- A player is given an overall score only if he is scored in **all four** roles.
  A mean over three jobs is not a mean over four, and averaging whatever happens
  to be present would quietly reward missing data.
- The on-screen label says what the number measures. "Closest to doing all four
  jobs", not "best striker of the decade" — the second is a claim this method
  does not support and the data cannot settle.

---

# Revision, 2026-12-04 — the decade model

Written **before** the data it applies to was collected. 215 of the 261
player-seasons it needs were still unfetched when this section was finished, so
nothing below could have been tuned to a result. That is the only reason it
means anything; a method revised after seeing the lists is a justification.

Four changes. Each one narrows what the episode claims.

## 1. The profile is the whole decade, not the best three seasons

A player's profile was the average of his three highest-scoring seasons. It is
now his entire 2015/16 → 2025/26 record pooled into one aggregate: counting
stats summed, every ratio recomputed from those totals, each rate divided by the
minutes its own field was observed over.

The old version answered *how good was his peak*. The episode asks *who were the
best strikers of the decade*, and those are different questions. Ronaldo's
measured three seasons were 2015/16–2017/18, ages 30 to 33 — his actual best
three in the window were 2014/15, 2011/12 and 2015/16, two of which fall outside
it. A best-three model therefore measured a 33-year-old Ronaldo and called the
result his peak. Pooling the decade stops pretending to measure a peak at all.

**Pooled totals, not an average of per-season rates.** Averaging rates weights a
300-minute injury season as heavily as a 3,000-minute one, so a striker hurt in
August who scored twice in four games would have that fortnight counted as a
tenth of his decade. Summing counts and dividing once by total minutes weights
each season by the minutes actually played, which is what "across the decade"
means.

**Per-field minute coverage.** A stat absent from some seasons sums over fewer
minutes than the player's total, and dividing it by total minutes would
understate the rate while looking entirely normal — the kind of error that
reads as a finding. Every field now carries the minutes it was observed over and
is divided by those. Checked on the rows already held: coverage is complete, so
the correction changes nothing today. It is in place so that it changes something
on the day it matters, rather than being noticed afterwards.

## 2. Domestic league only

Champions League rows are dropped. Pooling them in was defensible when the
window reached back before 2015, because European data was the only deep data
for those seasons. Within 2015/16 → 2025/26 the domestic Big 5 data is the full
108-field tier on its own, and the Champions League adds a competition that the
pool does not share: ten seasons of it for Mbappé, none for Kramarić, Aspas or
Vardy. Keeping it would measure different players in different competitions and
reward whoever's club went deepest, which is a fact about the club.

Cost is not the reason, though it falls out: 261 player-seasons rather than 398.

## 3. The lists are centre-forwards only

Position was reported and never filtered. It is now filtered, because the
episode asks which *striker* did each job, and a winger who scores is not an
answer to that question however good his numbers are.

The provider supplies this, but not where the pipeline was looking. Two dead
ends first, both checked:

- the **per-player statistics** endpoint returns no position field at all —
  null in every row held;
- the **pooled lists** give one letter, and it cannot carry the distinction:
  Messi and Sterling are both `F`.

Deriving position from the role metrics is not an option either, and the attempt
is circular — what marks a winger out in this data is a profile unlike a
centre-forward's, which is precisely what the role scores measure. Ranking on
metrics derived from those same metrics would guarantee the answer.

The field that does the job is on a third endpoint, `/players/{id}`:
**`positionsDetailed`**, an ordered list of position codes.

| | `position` | `positionsDetailed` |
|---|---|---|
| Messi | F | `ST, RW, AM` |
| Sterling | F | `LW, RW` |

**The rule: a player is a centre-forward if `positionsDetailed` contains ST or
CF.** Not whether it is listed first, and not weighted. The provider gives an
order but documents no meaning for it, so reading significance into first place
would be our inference wearing the provider's authority. Containing ST is a
claim the field actually makes.

Messi contains ST and is on the lists. Sterling does not and is held out, with
the reason built from the codes themselves: "listed as left winger and right
winger — not a striker."

This replaced an editorial table of hand-written calls, which was the only place
in the pipeline where a published list depended on an opinion. It is gone, and
nothing is left in its place: a player whose profile has not been fetched raises
an error rather than defaulting either way, because assuming a default is how a
winger reaches a strikers list or a striker silently vanishes from one.

One request per player, 30 for the pool, cached forever like everything else.

## 4. The cross-era segment is cut

The 2003-onwards comparison is dropped, with `plan-historic.json` and
`plan-bridge.json`. The episode ranks the strikers of one decade, and a
cross-era strand invited exactly the all-time argument the decade framing exists
to avoid. Episode 001's rule stands: never score a player on a metric that did
not exist in his era. The simplest way to keep it is not to reach across eras.

## What this costs the episode

Honestly stated, because each of these is a place a viewer can object:

- **Peaks are gone.** Messi and Ronaldo are measured on their thirties, and will
  rank accordingly. That is correct for "of this decade" and wrong for "ever",
  so the episode must never say "ever".
- **European football is not counted.** A Champions League hat-trick is absent
  from every number on screen. The scope line has to say so.
- **Position is the provider's call, not a reading of play.** A player is a
  striker here if `positionsDetailed` says ST or CF. That is a sourced field
  rather than an opinion, but it is still a label: it has no notion of how a
  player was used in a given season, so a striker converted to a winger mid-
  decade is counted as a striker throughout.
- **Honourable mentions carry the weight.** Everyone excluded by position or by
  placing has to appear there with a real number and a stated reason, or the
  episode is hiding its exclusions rather than defending them.
