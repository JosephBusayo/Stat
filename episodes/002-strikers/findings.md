# Episode 002 — findings from the cached data

Everything below cost **zero requests**. The daily allowance was already spent
(1 of 100 left, floor is 2), so this is what the 72 cached competition-seasons
can be made to say on their own, and where they will mislead you.

Reproduce with:

```bash
node data/cli.mjs strikers 95            # the candidate pool
node data/cli.mjs plan-strikers 15 3 95  # the request plan, one line per request
```

---

## 1. The pooled lists are censored, and absence reads as zero

A `top-players` response carries **50 ranked entries per category**. A player
outside a category's top fifty has no entry at all — so the field is *absent*,
not zero.

The first aggregation I ran read absence as zero and produced this:

| | |
|---|---|
| Haaland, 2024/25 Premier League | 22 goals, **0 assists** |
| Haaland, 2019/20 Bundesliga | 13 goals from **0 shots** |

Both are false. Thirteen goals from no shots is impossible on its face, which
is what gave it away — but the assists figure would have gone on screen without
anyone blinking, because every number in it is a real value returned by the API.
It is only the *silence* that was misread.

Worse, the error flattered the conclusion the episode wants. Reading absence as
zero makes Haaland look like he creates literally nothing, which is exactly the
story. **An error that agrees with you is the one you ship.**

How often each field is actually present, across every goal-ranked forward:

| Field | Present for |
|---|---|
| `goals` | 100% *(by construction — the pool is defined by it)* |
| `totalShots` | 72.8% |
| `penaltyGoals` | 53.2% |
| `assists` | 38.0% |
| `expectedGoals` | 41.6% |
| `bigChancesCreated` | 35.4% |
| `keyPasses` | **24.9%** |

**Consequence: no figure from the pool goes on screen.** Not assists, not big
chances, and not goals either — a season below the top-fifty cut contributes
nothing and is not even counted in the season column, so a career goal total
from the pool is a floor against the real one. The pool's only jobs are
*identifying* candidates and *ordering* them for a shortlist.

`data/strikers.mjs` therefore carries every sum with the number of seasons that
actually contained it, and `cli.mjs strikers` prints a bare number only when
coverage is complete. Anything else prints `346*10/20` and is a floor.

This was already half-known: the comment in `data/career.mjs` names the same
trap for episode 001 and solves it by comparing accumulated totals with the
season count reported beside them, never folded in.

## 2. The position label is one letter, and it is wrong often enough to matter

| Player | Label | Ranked goals |
|---|---|---|
| Roberto Firmino | **M** | 96 |
| Mohamed Salah | **M** | 267 |
| Sadio Mané | **M** | 133 |
| Neymar | **M** | 148 |

Filtering `position === "F"` silently drops a 267-goal forward *and Firmino,
the brief's own false-nine example*. The skill already says position is a
starting point and not a filter; this is the same rule, and `strikers.mjs`
reports position without ever filtering on it.

## 3. Two of the four categories are already typable for free — two are not

The 29 cached categories include `goals`, `penaltyGoals`, `expectedGoals`,
`assists`, `bigChancesCreated`, `keyPasses`, `totalShots`, `bigChancesMissed`.
They contain **no aerial duels, no headed goals, no box touches, no conversion
rate** — confirming the plan's finding directly.

| Category | Typed by | From cache? |
|---|---|---|
| Complete forward | goals **and** assists + big chances | partly — needs real totals |
| False nine | key passes, xA against low box touches | needs box touches |
| Target man | aerial duels, heading | **no** |
| Box finisher | box touches, inside-box share, conversion | **no** |

So typing still needs the per-player endpoint, one request per player-season,
exactly as planned.

## 4. The brief's three-way premise has one real exposure

The hook is that Lewandowski, Ibrahimović and Haaland are three different jobs.
Two of them are comfortably inside the 26-category era. **Ibrahimović is not.**

| Player | Cached comp-seasons in era | Which years |
|---|---|---|
| Lewandowski | 22 | 2015/16 → present |
| Haaland | 16 | 2019/20 → present |
| **Ibrahimović** | **8** | Man Utd and Milan, age 35+ |

Typing Ibrahimović on in-era data types a thirty-five-year-old, not the player
the premise is about. That is not a data gap to label on screen — it is a
different player wearing the same name, and a target-man profile drawn from it
would be *technically sourced and substantively misleading*, which is worse
than a visible hole.

Three ways out, to decide before any requests are spent:

1. **Keep him, typed on those eight seasons, and say on screen that this is
   late-career Zlatan.** Honest, and the age is itself interesting for a target
   man — but it weakens the premise it is meant to carry.
2. **Swap the third name for an in-era target man** — Lukaku (175 goals, 13
   seasons) or Giroud (109, 13). Costs the owner's own framing.
3. **Keep the premise, drop him from the ranking** — he appears in the hook as
   the assumption being tested, and the target-man top three is contested by
   players the data can actually describe.

Pending the era test, (2) is the recommendation and (1) the fallback.

## 5. The false-nine category is the thin one

| Candidate | Status |
|---|---|
| Messi | 16 comp-seasons, 262 ranked goals — fine |
| Firmino | 13 comp-seasons, 96 ranked goals — fine, labelled M |
| Totti | **2 comp-seasons, 0 ranked goals** — effectively absent |

A top three needs a third name. Kvaratskhelia (46 goals, high creation
coverage) and Nkunku (65) are in-era candidates; neither is a natural false
nine. If this category cannot be filled honestly it should be **cut to three
categories** rather than padded — the same instinct as the plan's guard rail
about a layout that wants a third bar.

---

## Request budget, measured rather than estimated

| Stage | Requests | |
|---|---|---|
| Era test (Drogba 09/10) | 1 | decides everything below |
| Candidate pool | **0** | 72 competition-seasons already cached |
| Typing: top 15 strikers × 3 peak seasons | **45** | `plan-strikers 15 3 95` |
| Career totals for the overall five | **99** | their full ranked careers |
| | **145** | two days of allowance |

The plan's own estimate of "comfortably inside one or two days" holds, but only
because typing runs on **peak seasons rather than careers**. Full careers for
all fifteen would be 236 requests. That is the decision that keeps this
affordable, and it has a consequence worth stating on screen: the categories
describe players **at their peak**, while the overall five weighs what was
sustained.

## Next action

The era test, the moment the quota resets at **2026-12-04T00:00Z**:

```bash
node data/cli.mjs player 1222 "ENG-Premier League" 09/10   # Drogba, Chelsea
```

Then, if it passes, `collect` the 45-line typing plan the same day.

---

# Second pass — the scope decision, and what it exposed

Scope is now settled (see `plan.md`): rank only inside 2015/16 → 2025/26, and
give the earlier greats their own segment on the fields their era recorded.
Checking what that segment can stand on turned up three more things, all from
cache, all zero requests.

## 6. There is no Champions League data before 2015/16

| Competition | pre-2015 cached | 2015/16+ cached |
|---|---|---|
| Premier League | 15 | 12 |
| La Liga | 15 | 12 |
| Serie A | 15 | 13 |
| Bundesliga | 15 | 12 |
| Ligue 1 | 14 | 12 |
| **Champions League** | **0** | 12 |

So the older segment is league-only, while the modern segment includes the
Champions League. The two are then not comparable *even on goals* — and this
bites hardest on exactly the player it should not: Drogba's league record is
126 goals in 8 seasons, while the European nights his reputation actually rests
on are absent entirely.

**Recommendation: backfill the 16 missing pre-2015 Champions League seasons, 16
requests.** It makes both segments league + Champions League and costs a sixth
of one day. If the provider will not serve them, the fallback is to recompute
the modern segment league-only for the cross-era comparison and say so on
screen.

## 7. `penaltyGoals` does not exist before 2015/16

The older era returns `goals, assists, scoringFrequency, yellowCards,
redCards`. So the modern ranking can use non-penalty goals and the older one
cannot. A modern non-penalty total printed beside an older raw total reads as
like-for-like and is not. Either both use raw goals when they share a frame, or
they never share one.

## 8. 2026/27 is a third played, and it was in the cache

13 appearances of 38 in the Premier League, 5 of 17 in the Champions League.
Detection is now measured per competition rather than hardcoded — see `plan.md`
for why a year would have aged badly, and `strikers.mjs` for why a
max-appearances baseline was wrong (Ligue 1 went 38 → 34 games in 2023/24 and
the Champions League league phase 13 → 17 in 2024/25, so the first attempt
mislabelled nine finished seasons as in progress).

## 9. A season-label parsing bug, found by accident

Five call sites each turned a two-digit label into a year with
`2000 + Number(first)`, which makes `99/00` the year **2099**. It had been
invisible because every window in use started at 2000, so a 2099 failed the
upper bound and the season dropped out — the right outcome by the wrong
mechanism.

It surfaced when the in-progress check sorted seasons newest-first and picked
**Serie A 95/96** as the most recent season on record, which silently stopped
Serie A 2026/27 from being excluded. Now in `data/season.mjs`, pivoting at 90,
with the two copies of `similar.mjs` fixed together — the drift between two
copies of one source of truth has cost this project once already.

## The pre-2015 segment is strong on its own

Big 5 league goals, 2000/01 → 2014/15, cache only:

| Goals | Assists | Seasons | Player |
|---|---|---|---|
| 300 | 105 | 10 | Cristiano Ronaldo |
| 285 | 122 | 10 | Lionel Messi |
| 212 | 82 | 11 | Zlatan Ibrahimović |
| 201 | 86 | 15 | Francesco Totti |
| 201 | 54* | 12 | Antonio Di Natale |
| 198 | 44* | 12 | Samuel Eto'o |
| 188 | 79 | 9 | Thierry Henry |
| 179 | 71* | 12 | Wayne Rooney |
| 126 | 57 | 8 | Didier Drogba |

Assists coverage is complete for the top names, unlike the modern pool — the
older era ranks only five categories, so a top-50 assists list covers a much
larger share of a smaller field. Figures marked `*` are floors.

Note Ibrahimović and Totti both land here comfortably, which is the scope
decision doing its job: Ibrahimović is now measured on his prime rather than on
eight seasons at age 35+, and Totti exists at all.

---

# Third pass — the era boundary is per competition, not global

Run 2026-12-04 after the quota reset. 18 requests spent: 1 era test, 16
Champions League backfill, 1 follow-up. This overturns a documented assumption.

## 10. Pre-2015 domestic data is thinner than thought — 16 fields, not 5 categories

Drogba, Premier League 2009/10, per-player endpoint:

```
appearances, assists, goals, id, matchesStarted, minutesPlayed, ownGoals,
penaltiesTaken, penaltyConversion, penaltyGoals, redCards, scoringFrequency,
statisticsType, type, yellowCards, yellowRedCards
```

Sixteen fields. No shots, no key passes, no aerials, no box location — so the
typology cannot run on a pre-2015 domestic season, as the scope decision assumed.

One thing is **better** than assumed: `penaltyGoals` and `minutesPlayed` are both
there. The earlier finding that penalties do not exist pre-2015 was true of the
*pooled lists* and not of this endpoint. So the pre-2015 segment can use
**non-penalty goals and per-90 rates**, not merely raw goals.

## 11. The Champions League carries deep data back to 2003/04

The real finding. `CLAUDE.md` stated the boundary as global — 26 categories from
2015/16, five before. It is per competition:

| Competition | Deep data from |
|---|---|
| Big 5 domestic leagues | 2015/16 |
| **Champions League** | **2003/04** |

Verified on both endpoints. Pooled lists for Champions League 2003/04 return 23
categories including `keyPasses` and `totalShots`; 2012/13 onward returns 26 with
`bigChancesCreated`. And the per-player endpoint — Drogba, Champions League
2009/10:

| | |
|---|---|
| aerial duels won | 9 (81.8%) |
| headed goals | 1 |
| goals inside box | 3 |
| shots inside / outside box | 13 / 13 |
| conversion | 11.5% |
| key passes | 7 |

The full 108-field tier, in 2009/10. **A player unmeasurable in his league is
measurable in Europe.** Champions League 2000/01–2002/03 exist as seasons but
return no players, so 2003/04 is the floor.

## 12. But a single European campaign is too small to type anyone

Drogba's 2009/10 Champions League season is **446 minutes from 5 appearances**,
against a 900-minute floor. Typing needs campaigns aggregated.

Pooled Champions League 2003/04–2014/15, cached, zero further requests
(minutes estimated at 75 per appearance):

| Player | Campaigns | Goals | Apps | ~Minutes |
|---|---|---|---|---|
| Cristiano Ronaldo | 9 | 77 | 97 | 7,275 |
| Messi | 8 | 75 | 87 | 6,525 |
| **Drogba** | 9 | 40 | 76 | 5,700 |
| Benzema | 7 | 38 | 64 | 4,800 |
| **Ibrahimović** | 7 | 34 | 59 | 4,425 |
| Raúl | 8 | 28 | 64 | 4,800 |
| Eto'o | 6 | 27 | 60 | 4,500 |
| **Rooney** | 7 | 26 | 67 | 5,025 |
| **Henry** | 5 | 23 | 49 | 3,675 |
| Shevchenko | 4 | 22 | 41 | 3,075 |
| van Nistelrooy | 5 | 25 | 32 | 2,400 |
| **Totti** | 3 | 8 | 23 | 1,725 |

Workable for every name the segment needs. Totti is the thinnest at three
campaigns and would carry a visible caveat.

**Cost:** one request per player-campaign. Nine pre-2015 names — Drogba, Rooney,
Ibrahimović, Henry, Eto'o, Shevchenko, van Nistelrooy, Raúl, Totti — is **54
requests**.

## The decision this forces

Typing pre-2015 players on aggregated European football, while typing modern
players on three peak *league* seasons, compares two different things: different
competition, different opposition, different sample structure. A target man may
genuinely play differently in Europe.

The consistent alternative is to type **everyone** on Champions League data,
which is one competition with uniform depth from 2003/04 to 2025/26 — but it
biases toward elite clubs and would leave Vardy and Immobile with almost nothing.

Three options, costed, in `plan.md`. Not taken unilaterally: it changes what the
episode is.

---

# Fourth pass — the typology ran, and the labels are what broke

78 requests spent (4 left today). Rows in `data/rows/plan-typing.rows.json`:
15 strikers, their three peak seasons, league **and** Champions League pooled per
season as decided — 20 league goals plus 5 in Europe is a 25-goal season.

Pooling needed care. Percentages are recomputed from components, never averaged:
Drogba-style, a player with 81.8% aerial success over 11 European duels and 42%
over 180 league duels has a true pooled rate of 45%, while averaging the two
gives 61.75%. A 17-point error, in the direction that invents target men.

## 13. Two defects in my own instrument, found after the first run

Both are faults in the measuring device, identifiable from the metrics alone
without reference to which names came out where. The pre-registered output is
preserved at
`/tmp/claude-0/-home-user-Stat/4a6eccd7-9c60-55be-8822-be48af383932/scratchpad/prereg-result.txt`
and only **Luis Suárez** moved between the two, so neither fix rescued a
preferred answer.

**`inside_box_share` cannot discriminate.** Spread across the fifteen:

| Metric | sd / mean |
|---|---|
| `inside_box_share` | **0.066** |
| conversion % | 0.142 |
| aerial win % | 0.199 |
| npg per 90 | 0.207 |
| aerials won per 90 | 0.653 |

It ranges 0.77 to 1.00 — every elite striker scores about 93% of his goals
inside the box. A z-score over a near-constant turns noise into a
confident-looking term, and this one was **required** for the box-finisher
category. Removed. Inside-box *shot* share would be the natural replacement and
is unavailable: shot location begins at **2019/20** (0 of 39 collected rows
before it, 39 of 39 from it), so half the window has none.

**`aerials_won_per90` double-counted the rate.** Won per 90 *is* contested per 90
times win percentage, so pairing it with aerial win % weighted the rate twice —
and contradicted this project's own rule that volume leads, which was written one
paragraph above the metric that broke it. Now duels **contested** per 90: how
often a side aims at him, which is the job.

## 14. The categories came out 4 / 5 / 1 / 5

| Category | Members |
|---|---|
| Target man | Lukaku 1.27 · **Ronaldo 0.95** · Lewandowski 0.92 · **Kane 0.87** |
| Box finisher | Ben Yedder 0.98 · Haaland 0.87* · Aubameyang 0.63 · Lacazette 0.60 · Immobile 0.57 |
| **Complete forward** | **Benzema 0.25*** |
| False nine | Messi 1.72* · Salah 0.93 · Suárez 0.56* · Griezmann 0.49 · Mbappé 0.09* |

`*` straddle — top two within 0.3 of a standard deviation.

Two things are wrong with this, and neither is the arithmetic.

**The labels do not describe what is measured.** Ronaldo and Kane land as target
men on real numbers — 52.2% and 50.9% aerial success, 19% and 17% of their goals
headed. That is a true description of their aerial output. It is not what "target
man" means: a target man holds the ball up and plays with his back to goal, and
**this source has nothing that measures hold-up play** — no passes received under
pressure, no possession retained in contact. The aerial profile is a proxy, and
it puts Ronaldo in Lukaku's bucket.

**Complete forward is nearly empty.** The conjunction is demanding by design —
score *and* create, taking the weaker half rather than the average — and inside a
set of fifteen elite strikers almost nobody clears both. Messi has the highest
complete-forward score of anyone (1.43) but scores higher still as a false nine,
so the category keeps only Benzema. A "top three in each of four categories"
format cannot be built on 4 / 5 / 1 / 5.

## The decision this forces

The honest reading is that the data separates these players on **three axes** —
aerial threat, box conversion, creation — and not into the four folk categories
football discourse uses. Options are in `plan.md`. The one thing not on the table
is loosening the conjunction until the category fills up, which is tuning the
method to fit a format.

---

# Fifth pass — the fault was the pool, not the metrics

The types were rebuilt properly (`types.md`): job first, then metrics, then an
availability and variance audit. Four chosen — target man, box operator,
withdrawn forward, pressing forward. Re-running cost nothing.

The result was worse in a way that finally pointed at the real problem:
Lacazette and Lewandowski came out as **pressing forwards**, and Lukaku — the
clearest target man in the set — fell to fourth in his own category.

## 15. There is no pressing forward in the candidate set

| Player | tackles+int /90 | poss. won att. third /90 |
|---|---|---|
| Griezmann | **2.26** | 0.18 |
| Lacazette | 1.52 | 0.31 |
| Lewandowski | 0.69 | **1.01** |
| Lukaku | 0.35 | 0.32 |

Two things are visible here and neither is about metric choice.

First, the category's two metrics **disagree with each other**. Griezmann leads
tackles and interceptions while sitting near the bottom for possession won high;
Lewandowski is the exact reverse. Two metrics in one category ranking players in
opposite orders means there is no coherent signal for them to find.

Second, and the actual fault: **the candidate pool was selected by goals.** The
genuine pressing forwards — Firmino, Gabriel Jesus, Werner — are not in it,
because they do not score enough to make a top-15-by-goals list. So the pressing
category ranks whichever goalscorer happens to tackle most, which is noise
wearing a category name.

This is upstream of everything. The metrics were adjusted three times; no choice
of metric can fix a typology applied to a set that does not contain the types.
`plan.md` said "candidate pool: 0 requests, already cached", which was true of
*identifying the best scorers* and quietly wrong for *typing strikers*.

## 16. And `dispossessed_per90` as a negative was a bad term

Added on the reasoning that a forward who cannot keep the ball is dispossessed.
But a target man receives under pressure constantly, so his absolute count is
high for the very reason he is a target man:

| Player | dispossessed /90 | touches /90 | per 100 touches |
|---|---|---|---|
| Lukaku | 2.00 | 39.6 | **5.05** |
| Messi | 2.89 | 82.3 | 3.51 |
| Haaland | 0.61 | 26.2 | 2.34 |

It was this term that dropped Lukaku's target-man score from 1.27 to 0.35. Per
touch the ordering changes and the spread narrows. The term is being dropped
rather than rescued: it was reasoned from a story rather than from a measurement,
which is how it got in.

## The pool a typology actually needs

Not the top scorers — forwards with enough minutes to measure, across the window.
Widening to 30 reaches the players the missing categories need:

| | goals | ranked seasons |
|---|---|---|
| Firmino | 96 | 10 |
| Gabriel Jesus | 91 | 12 |
| Werner | 110 | 11 |
| Giroud | 106 | 12 |
| Osimhen | 92 | 8 |
| Havertz | 79 | 10 |
| Vardy | 147 | 10 |
| Džeko | 127 | 12 |

**Cost:** 149 requests for 30 players at three peak seasons, league and
Champions League. 78 are already spent and cached, so the extension is about
**71 more** — one day's allowance.

A consequence worth stating on screen: the best presser in the decade is not one
of its best scorers, and a category whose top three are Firmino, Jesus and Werner
is a different kind of entry from one topped by Haaland. That is the typology
doing its job rather than failing at it.

---

# Sixth pass — who is missing, and the scope line the episode owes

The role leaderboards work (`model/methodology.md`). Three of the four stand up.
This records who is **not** in them and why, because that is the first thing a
viewer will ask.

## 17. Mbappé is in the set and reaches no top five

He is labelled a forward and was collected. His best placing is **sixth**, among
false nines. The reason is specific:

| | Mbappé | rank of 15 |
|---|---|---|
| aerials contested /90 | 0.41 | **last** |
| tackles + interceptions /90 | 0.34 | **last** |
| touches /90 | 50.4 | 5th — too involved for a poacher |
| own-half passes /90 | 4.52 | 10th — does not drop in |
| offsides /90 | 1.10 | 3rd |
| key passes /90 | 1.96 | 3rd |
| dribbles /90 | 2.44 | 2nd |

He runs in behind and creates, but does not hold the ball up, does not press, is
too involved to be a poacher and does not drop deep enough to be a false nine.
**The role that describes him is the runner** — high dribbles, high offsides, low
touches, low own-half passes — and the runner was one of the two roles cut.

That is an honest answer and a good beat: the fastest forward of the decade
falls between four categories because the fifth was dropped. It is also exactly
what `methodology.md` reserves an honourable mention for — a name a viewer
expects, whose absence needs explaining and which must never imply he is worse.

## 18. Three of the four roles are missing their textbook example

The pool was cut by goals at fifteen, so:

| Role | Missing | Pool rank | Goals |
|---|---|---|---|
| Poacher | **Vardy** | 19 | 147 |
| | Cavani · Agüero · Icardi | 24 · 30 · 32 | 130 · 117 · 110 |
| Target man | **Giroud** | 36 | 106 |
| | Džeko · Osimhen | 25 · 50 | 127 · 92 |
| Pressing | Firmino · Jesus · Werner | 44 · 54 · 34 | 96 · 91 · 110 |
| Runner *(cut)* | Vinícius · Martial | 39 · — | 102 · — |

Vardy is the poacher of the decade and missed the cut by four places.

**Cost of extending** (78 requests already cached):

| Extend to | New requests | Reaches |
|---|---|---|
| top 20 | **22** | Vardy, Lautaro |
| top 25 | 47 | + Džeko, Cavani |
| top 30 | 71 | + Agüero |
| top 40 | 118 | + Giroud, Werner, Icardi |
| top 55 | 180 | + Firmino, Jesus, Osimhen |

Twenty-two requests — a fifth of one day — fixes the most visible hole in the
whole episode.

## 19. The scope line, whatever we collect

The population has to be stated on screen, once, plainly. The claim the data
supports is **not** "the best poacher of the decade". It is:

> Among the highest-scoring strikers of the last decade, who best played each role.

That is a real and defensible claim at any pool size, and it is the difference
between a ranking and an overreach. Stating it also makes the honourable
mentions land properly rather than reading as omissions.

Everything is relative to the collected set — the z-scores, and therefore every
score on every leaderboard. Adding players changes the numbers for everyone, so
the pool must be final before any figure is committed to a frame.

## 20. Six per category leaves nobody to honourably mention

Six per category across four roles is twenty-four slots. The pool is fifteen
players. Every one of them lands in at least one list:

| list length | slots | players outside every list |
|---|---|---|
| top 3 | 12 | 5 — Mbappé, Ronaldo, Benzema, Aubameyang, Immobile |
| top 4 | 16 | 2 — Mbappé, Immobile |
| top 5 | 20 | 2 — Mbappé, Immobile |
| **top 6** | **24** | **0** |

So the honourable mentions cannot come from inside the ranked set at the
requested list length. They have to come from players the set does not contain.

The second half of the same table is worth keeping in view, because it says what
a sixth place is worth:

```
 pos      target     poacher       false    pressing
  #1       0.997       0.869       2.373       0.997
  #5       0.413       0.415       0.244       0.186
  #6         (0)       0.047       0.239       0.055
  #7    (-0.052)       0.035    (-0.096)       0.044
```

A score of zero is the set average. Three of the four sixth places sit within
0.06 of it — Aubameyang's target-man score is 0.000 to three decimals. Sixth
place in this pool is not a claim to the role; it is "about average among
high-scoring strikers". The lists run to six because six was asked for, and the
score is shown beside every name, so a viewer can see that the sixth man is not
the sixth-best in the way the first is the best.

## 21. Measuring a mention without reordering the lists

An honourable mention has to be *true*: "he did not make the top six on these
metrics" is a claim about measurements, so the mentions must be measured. But a
z-score is relative to the population it was computed over, so adding three
players to the pool moves all fifteen scores and can reorder the lists that have
already been designed around them.

`roles.baseline()` now separates the scale from the ranking. The fifteen-player
pool fixes mean and sd per metric; mentions are scored against that frozen
baseline via `rankRoles(extra, { against: base })`. Same scale, no reordering.

`node data/cli.mjs mentions <pool.rows.json> <mentions.rows.json> 6` prints where
each mention would have placed and **exits non-zero if one of them belongs
inside a list** — which would not be a nuisance but a finding: the pool left out
someone who should have been ranked.

## 22. Which three, and by what rule

Picked by rule rather than by taste: **the three highest-scoring players in the
cached candidate pool that the ranked fifteen does not contain.**

| player | ranked goals | position label |
|---|---|---|
| Lautaro Martínez | 155 | F |
| Iago Aspas | 152 | F |
| Neymar | 148 | M |

No position filter, consistent with the standing rule that position is reported
and never filtered on — the same rule that keeps Salah and Messi, both labelled
M, inside the ranked set.

Collection plan is `data/rows/plan-mentions.json`: fifteen requests, three peak
seasons each, league and Champions League pooled. Four requests remained on
2026-12-04, so this runs after the window resets.

## 23. The overall list, and the one name it does not describe well

Method pre-registered in `model/methodology.md` before it was run: the
unweighted mean of a player's four role scores, which measures how close he
comes to doing all four jobs — not who is best.

```
    player                  overall    target   poacher     false  pressing   goals
 1. Robert Lewandowski         0.580     0.876     0.869    -0.423     0.997   143G  22A
 2. Lionel Messi               0.263    -0.617    -0.734     2.373     0.031   136G  41A
 3. Harry Kane                 0.248     0.751     0.415    -0.382     0.210   131G  23A
 4. Luis Suárez                0.163    -0.157     0.587     0.244    -0.021   105G  46A
 5. Erling Haaland             0.086     0.413     0.865    -0.989     0.055   120G  25A
```

Lewandowski wins it by more than twice the gap between second and fifth, and he
wins it the way the method is meant to reward: top three in three of the four
roles, and the one he is negative in is the false nine, the job furthest from
his own. That is as clean a result as this project has produced.

**Second place is the problem.** Messi's 0.263 is one role score of 2.373 — the
largest number anywhere in the model — averaged against two negatives. Under the
mean he is second. Under a median of the same four scores he leaves the top five
entirely:

| by mean | by median |
|---|---|
| 1. Lewandowski 0.580 | 1. Lewandowski 0.873 |
| 2. Messi 0.263 | 2. Kane 0.313 |
| 3. Kane 0.248 | 3. Haaland 0.234 |
| 4. Suárez 0.163 | 4. Suárez 0.112 |
| 5. Haaland 0.086 | 5. Griezmann 0.067 |

The median is a diagnostic, run after the fact, and it does not get to replace
the method — swapping formulas once the names are visible is exactly the move
this project refuses. The pre-registered mean stands.

What the finding does change is the **presentation**. The overall table shows all
four role columns beside the overall score, for every player, so Messi's second
place is visibly one tall column and two short ones rather than a uniform
excellence the number alone would imply. Lewandowski's first place is visibly
three tall columns. A viewer can see which kind of second place it is without
being told, and the narration says it out loud for the one case where it matters.

## 24. What the overall is not allowed to be called

"Best striker of the decade" is not a claim this method supports and the data
cannot settle it. The on-screen label is "closest to doing all four jobs". The
distinction is not pedantry: the two answers differ, and the first name on the
list is the same either way only by luck.

## 25. The cross-era segment has two unit traps, not one

**Trap one: career span against peak.** The cached pre-2015 lists report Ronaldo
on 428 ranked goals and Ibrahimović on 289 — twenty-odd competition-seasons
each. The modern pool reports Lewandowski on 143 — three seasons. Both figures
are true. Putting them side by side would be a lie assembled from facts.

So the cross-era comparison uses the same unit as the ranking: **best three
seasons, league and Champions League pooled, goals and assists only** — the two
metrics every season back to 2000/01 carries. `data/crossera.mjs`, with era
decided by the data rather than by hand: a player is historic when at least two
of his best three seasons began before 2015.

**Trap two, which the first one hides: floors against totals.** The modern
figures come from the per-player endpoint and are true totals. The historic
figures come from the censored pooled lists, where a season outside a category's
top fifty contributes nothing — so they are floors. Drogba's 82 is "at least
82"; Lewandowski's 143 is 143. Ranking one against the other understates every
historic player by an unknown amount, and it understates them *unequally*.

The fix is collection, not a caption: the historic six get the same per-player
treatment the modern fifteen got. Goals and assists sit in the 16-field tier, so
they are available for domestic seasons before 2015 even though nothing else is.

Ranked on peak-three pooled goals, from cache (floors, pre-collection):

| | player | peak 3 | peak seasons |
|---|---|---|---|
| 1 | Zlatan Ibrahimović | 112 | 15/16, 13/14, 11/12 |
| 2 | Mario Gómez | 98 | 11/12, 10/11, 08/09 |
| 3 | Thierry Henry | 97 | 03/04, 05/06, 04/05 |
| 4 | Samuel Eto'o | 95 | 08/09, 05/06, 04/05 |
| 5 | Roy Makaay | 87 | 02/03, 04/05, 03/04 |
| 6 | Didier Drogba | 82 | 09/10, 06/07, 03/04 |

Six, because the seventh place is a three-way tie on 81 and a tiebreak invented
after seeing the names is the thing this project does not do. It also matches
the episode's six-per-category rhythm.

The rule costs two names the brief suggested: **Rooney is 15th on 77** and
**Totti does not reach the top eighteen** — his best three pooled to less than
Diego Forlán's. Both stay out. A list picked by rule produces a name a viewer
did not expect roughly as often as it drops one they did, and taking the rule
only when it agrees with us is not having a rule.

## 26. The two who span both eras

Messi and Ronaldo classify as historic under the rule — two of each man's best
three seasons began before 2015 — while also sitting in the modern ranked
fifteen. That is not a contradiction to paper over; it is the finding.

| player | peak 3, all eras | peak 3, within 2015/16– |
|---|---|---|
| Lionel Messi | 171 (11/12, 12/13, 14/15) | 136 |
| Cristiano Ronaldo | 165 (14/15, 11/12, 15/16) | 129 |

Both were more productive before the window the episode ranks, and both peak
above Lewandowski's 143 — the highest figure in the modern pool. They are shown
as a bridge between the two segments rather than ranked in either, because a
player cannot be in a list and a comparison against that list at once.

Plans built, to run when the window resets: `plan-mentions.json` (15 requests),
`plan-historic.json` (34), `plan-bridge.json` (12). Sixty-one of a hundred.

## 27. Two recorded lines were false, and the thumbnail would have repeated it

Writing the closing narration I put down "one man in three of the four lists",
and in the pressing segment, of Harry Kane, "the only man in three of these four
lists". Both were recorded in Alice's voice before either was checked.

Counting list memberships across the four top sixes:

| lists | players |
|---|---|
| 3 | **Lewandowski** (target #2, poacher #1, press #1), **Kane** (#3, #5, #4), **Haaland** (#5, #2, #6) |
| 2 | Aubameyang, Suárez, Griezmann |
| 1 | Lukaku, Ronaldo, Immobile, Messi, Salah, Benzema, Mbappé, Lacazette, Ben Yedder |
| 4 | **nobody** |

So "one man" was wrong three times over, and "the only man" was wrong twice.
Both lines were rewritten and re-recorded: Kane is now "one of only three men in
three of these four lists", and the close is "not one player who makes all four
lists" — which is both true and a better ending than the one I had written.

Two things are worth keeping from this:

**The error came from writing prose about a table instead of querying it.** Every
other figure in the script was pulled from `lists.json`; these two were typed
from memory of having looked at the lists. That is the whole difference.

**The format check caught the fix, not the fix's author.** Rewriting Kane's line
I dropped its goals sentence, and `ep2-data.mjs` refused to build — "expected a
metric sentence and a goals sentence". A generator that parses the written shape
rather than trusting it turned a silent omission into a stopped build.

Cost: 714 characters of the 10,000-character voice budget, which is why the
episode finished with 69 to spare.

## 28. Why three peak seasons and not the whole decade

A fair challenge from the owner: if the claim is "best of the last decade", why
average a player's three best seasons rather than all of them?

The answer is that the players do not have the same decade.

| seasons in the window | players |
|---|---|
| 11 | Lewandowski, Kane, Salah, Griezmann |
| 10 | Mbappé, Aubameyang, Lukaku |
| 9 | Ben Yedder, Lacazette |
| 8 | Messi, Benzema, Immobile |
| **7** | **Ronaldo, Haaland, Suárez** |

Averaging everything compares eleven seasons of Lewandowski against seven of
Haaland, and it does not compare like with like: Haaland's seven are all prime
years, while Ronaldo's seven run from 30 to 37 and include his Juventus and
Manchester United decline. **A full-decade average would push Ronaldo further
down, not up** — it would be measuring longevity and ageing, not the question
being asked, which is what kind of striker a man was when he was at his best.

Peak-three also costs less: 78 player-season-competitions against roughly 230
for every season of every player, which is two and a half days of quota rather
than one.

The real objection to peak-three is different and worth stating: seasons are
chosen by **pooled goals**, and the role metrics are then read off those
seasons. Selecting on one variable and measuring others is a mild bias — a
player's highest-scoring seasons are not necessarily his most representative
ones as a target man. It is accepted here because the alternative, selecting
peak seasons per role, would give each player a different three seasons in each
list and make the overall mean meaningless.

Five peak seasons instead of three would halve the sampling noise at a cost of
about 50 more requests. Worth revisiting if the lists look unstable after the
pool widens.

## 29. The honourable-mention rule was incoherent, and the pool is widening

"Highest scorers whose best placing is outside the top three" let Cristiano
Ronaldo be an honourable mention while sitting fourth among target men. A
mention has to be someone who appears on **no** list; that was the definition
from the start and the rule I wrote did not implement it.

At five per list — 5 + 5 + 5 + 4 = 19 slots over fifteen players — exactly two
fall outside everything: **Mbappé and Immobile**.

The owner has chosen to widen the pool to thirty rather than accept two. That
is the right call for a second reason: the pressing list is weak because the
pool was selected by goals, and the next fifteen by ranked goals include
genuine high-pressing wide forwards — Mané, Sterling, Son, Neymar — who should
give that category real members for the first time.

`data/rows/plan-pool30.json`: **71 requests**, three peak seasons each, league
and Champions League.

Two consequences to state before the numbers come back:

**Every score changes.** Scores are z-scores against the collected set, so
widening from fifteen to thirty moves every player's number and can reorder
every list. Nothing currently rendered survives.

**The pool stops being purely central strikers.** Four of the fifteen additions
play wide.

*Superseded — see §30.* This paragraph originally said position was reported and
never filtered, citing Messi and Salah as labelled midfielders. Both halves are
wrong now: the claim about the labels was false, and the stance has reversed.
The lists do filter on position, using the declared editorial calls in
`data/positions.mjs`, and the eight players who are not centre-forwards are held
out with the reason named on screen.

---

## 30. The position label was never checked, and the claim about it was false

The delivered cut says, at `s11-position`:

> "And the data lists Messi and Salah as midfielders. We report that label but
> never filter on it — filtering would have deleted the clearest false nine in
> the set."

The first sentence is wrong. Queried rather than remembered, the provider's
letter over each player's ranked seasons is:

| Player | Letter |
|---|---|
| Messi | **F**:16 |
| Griezmann | F:19 |
| Son | F:12 |
| Dybala | F:12 |
| Mbappé | F:20 |
| Lewandowski | F:22 |
| Salah | **M**:19 |
| Neymar | **M**:15 |

Messi is labelled a forward. Salah is the only one of the pair labelled a
midfielder, and Neymar — not named in the line — is the other.

A second error sits underneath it. The per-player endpoint returns **no position
field at all**: it is null in all 78 collected rows. The label exists only on the
pooled lists. So "the data lists" was describing a field the episode's own
profiles never contained.

The line is cut in the rewrite regardless, because the position stance has
reversed — the lists now do filter on position. But it shipped, and it was false
when it shipped.

### This is the third time, and the cause is identical each time

| Line | Claim | Truth |
|---|---|---|
| close | "one man in three of the four lists" | three men reach three lists |
| Kane | "the only man in three of these four lists" | Lewandowski and Haaland also do |
| position | "lists Messi and Salah as midfielders" | Messi is F; Neymar is the other M |

Every one is prose written *about* the data from memory, while the data sat in a
file one query away. None was a modelling mistake; the model was right each
time. The failure is always the same gap between the table and the sentence
describing it, and it is invisible on re-reading because the sentence is
plausible and the surrounding numbers are all correct.

### The guard

A narration line that asserts something about the data is no longer allowed to
be prose. Each one gets an entry in `video/claims.mjs` pairing the line id with
a query that returns true, and the check runs before recording — recording is
the expensive step and the one that makes an error permanent. A line with no
entry is either plainly editorial ("he is the best in the air in this group" is
backed by a rank) or it does not get recorded.

---

## 31. `positionsDetailed` — the field that removed the only opinion in the pipeline

The position filter was built on hand-written editorial calls, because the two
endpoints in use could not support it: the per-player statistics endpoint
returns no position at all, and the pooled lists return one letter that is `F`
for both Messi and Sterling.

A third endpoint settles it. `/players/{id}` returns `positionsDetailed`:

| Player | `position` | `positionsDetailed` |
|---|---|---|
| Messi | F | `ST, RW, AM` |
| Sterling | F | `LW, RW` |

So the provider does list Messi as a striker, and does not list Sterling as one.
The rule becomes: **contains ST or CF**. Not first-listed — the order carries no
documented meaning, and treating it as ranked would be our inference presented
as theirs.

Two things worth recording about how this was missed.

**The endpoint was already in the adapter.** `player(pid)` has been defined in
`data/providers/sportsapipro.mjs` the whole time and had never been called once:
zero cached responses against 163 pooled lists and 83 player-season statistics.
The conclusion "the provider cannot tell a striker from a winger" was drawn from
the two endpoints in use, and written into the methodology as a fact about the
provider, when it was a fact about which endpoints had been tried.

**The editorial table reached the same answers and was still worse.** Its calls
and `positionsDetailed` agree on Messi only by accident — the table held Messi
out as "a false nine and a right winger", and the provider lists him ST. The
table was wrong, defensibly reasoned, and unfalsifiable from inside the project.
That is the argument against editorial inputs in general: this one was not
careless, and it was still the weakest link in the pipeline.

The guard that replaced it: a player with no cached profile raises an error.
Defaulting to "striker" puts wingers in the lists, defaulting to "not" deletes
strikers from them, and both failures are silent.
