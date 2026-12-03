# Episode 002 — the types of striker

**Question:** every striker is judged on goals, but they do not do the same job.
What are the recognised types, who are the best in each, and who is the best of all?

## The angle, which fell out of the brief

The owner's own framing contains the hook. He grouped **Lewandowski, Ibrahimović and
Haaland** together as "a similar kind of striker" — and on the typology below those
three land in **three different categories**. Lewandowski is a complete forward,
Ibrahimović a target man, Haaland a box finisher.

That is the episode: *you think of these as the same player. They are three different
jobs, and the numbers can tell them apart.*

## Scope — decided

**The ranking lives entirely inside the window where the data is complete.**

| | |
|---|---|
| Ranking window | **2015/16 → 2025/26**, eleven complete seasons |
| Framing | "the best striker of the last decade", stated on screen |
| Competitions | Big 5 leagues + Champions League |
| Excluded | 2026/27 — a third played, see below |

Players whose peak sits before 2015/16 — Drogba, Rooney, prime Ibrahimović,
Totti, Henry, Eto'o, Shevchenko, van Nistelrooy — are **not** ranked against
them. They get their own segment, compared on what their era actually recorded,
which is goals and assists. The eras are separated structurally rather than
mixed with caveats bolted on.

This supersedes the reputation-typing guard rail below. That guard rail existed
to stop a frame where a reputation-typed player has fewer bars than a measured
one. There is no such frame if the two are never in the same ranking, which is
why this scope is the better answer: it removes the failure mode instead of
policing it.

It also means **the era test is no longer load-bearing.** It decides how rich
the pre-2015 segment can be, not the shape of the episode.

### What the earlier era actually carries

Verified from cache, not assumed:

| | 2015/16 onward | 2014/15 and earlier |
|---|---|---|
| Categories | 26–29 | **5** |
| Fields | goals, assists, xG, xA, penalties, shots, big chances, key passes, … | goals, assists, scoringFrequency, yellow, red |
| Champions League cached | 12 seasons | **none** |
| `penaltyGoals` | yes | **no** |

Two consequences the script has to carry:

- **No non-penalty goals before 2015.** The modern ranking can strip penalties;
  the older one cannot. Putting a modern non-penalty total beside an older raw
  total is an apples-and-oranges comparison that looks like a like-for-like one.
  Either both segments use raw goals when they appear together, or they never
  appear together.
- **No Champions League before 2015**, so the older segment is league-only as
  cached. Since the modern segment *includes* the Champions League, the two are
  not comparable even on goals until this is fixed. **Backfilling the 16 missing
  pre-2015 Champions League seasons costs 16 requests** and is the recommended
  fix; the fallback, if the provider will not serve them, is to recompute the
  modern segment league-only for the cross-era moment and say so.

### 2026/27 is excluded because it is still being played

It sits in the cache at roughly a third complete — 13 appearances of 38 in the
Premier League. Folding it into a career total adds partial goals to a complete
figure and drags every per-season rate down.

`strikerPool` detects this rather than hardcoding a year, because the year will
age and the problem will recur every August. Only the most recent cached season
is a candidate, and only when it is short against the season before it — a
format change is a step that persists, while a season in progress is always the
newest and grows. Ligue 1 2019/20, abandoned at 28 games, is deliberately kept:
that was the season, and the table stood.

## What the data can actually do

The decisive finding. The `top-players` lists carry 27 categories and **cannot** type a
striker — there is no aerial, heading or positional data in them. The **per-player
statistics endpoint carries 130+ fields** and absolutely can:

| Needed for | Fields available |
|---|---|
| Target man | `aerialDuelsWon`, `aerialDuelsWonPercentage`, `aerialLost`, `headedGoals` |
| Box finisher | `touchesInOppBox`, `goalsFromInsideTheBox`, `goalConversionPercentage`, `shotsFromInsideTheBox` |
| Complete forward | `goals` + `assists`, `bigChancesCreated`, `keyPasses` together |
| False nine | `keyPasses`, `passToAssist`, `expectedAssists` against a low `touchesInOppBox` |
| Pressing forward | `possessionWonAttThird`, `ballRecovery`, `tackles`, `interceptions` |
| Runner | `topSpeed`, `numberOfSprintsPer90`, `highSpeedRunningPercentage`, `kilometersCoveredPer90` |
| Honest finishing | `expectedGoals` vs `goals`, `penaltyGoals` removed for non-penalty totals |

This is a much better typology dataset than episode 001 had. The cost is that it is
**one request per player-season**, against a 100-a-day allowance.

## The open question, testable after the quota reset

**Do the 130+ fields exist before 2015/16?** The 27-category boundary is known —
2014/15 and earlier returns 5 categories — but that was measured on `top-players`,
not on the per-player endpoint. They may not share a boundary.

This decides the whole episode, because **Drogba, Rooney and prime Ibrahimović sit
almost entirely before 2015/16**, and they are the names the brief leads with.

The test is one request: `node data/cli.mjs player 1222 "ENG-Premier League" "09/10"`
(Drogba, Chelsea, 2009/10). Player IDs are already in cache at no cost —
Drogba `1222`, Rooney `751`, Ibrahimović `2089`.

Two outcomes:

- **Fields exist pre-2015** — the episode runs across eras as the brief imagines.
- **They do not** — then either the episode becomes explicitly modern (2015/16 →
  present, losing Drogba and Rooney but keeping Lewandowski, Haaland, Benzema, Kane,
  Suárez, Lukaku, Firmino, Vardy and late Ibrahimović), or a second source is added.
  FBref via `soccerdata` carries aerials won and attacking-box touches for the big five
  from 2017/18, which does not help the 2000s either. **No free source has aerial-duel
  data for Drogba's peak.** If the brief must include him, his category is assigned on
  reputation and he is compared on goals alone, stated on screen.

## Categories — four, not six

Six types are defensible but do not fit. Five entries across six categories is 30
players; at a workable fifteen seconds each that is seven and a half minutes before
the hook, the method or the close. The brief says "top 3" in one sentence and "top 5"
in another, which suggests this was already an open question.

**Recommended: four categories × top 3, then an overall top 5.** Seventeen entries,
roughly 255 seconds, leaving about two minutes for framing — a 6½-minute episode that
matches episode 001.

| # | Category | The job | Typed by | Likely names |
|---|---|---|---|---|
| 1 | **Target man** | Holds the ball up, wins it in the air, plays with his back to goal | aerial duels won + won %, headed-goal share | Ibrahimović, Lukaku, Giroud, Drogba |
| 2 | **Box finisher / poacher** | Lives in the penalty area and converts | touches in opp. box, inside-box goal share, conversion % | Haaland, Vardy, Immobile, Inzaghi |
| 3 | **Complete forward** | Scores *and* creates at an elite level | goals **and** assists + big chances created | Lewandowski, Benzema, Kane, Suárez |
| 4 | **False nine** | Drops in, creates more than he finishes | key passes, xA, low box touches relative to goals | Messi, Firmino, Totti |

A player who straddles two gets his **primary** type, as the brief asks, and the
narration names the straddle out loud rather than hiding it — the same device that
carried episode 001's wing-back entry.

## The overall five

A different exercise from the category rankings, and it must not be a goals table —
that would make the categories decorative. Weigh peak season, career volume,
non-penalty output, and the breadth the category work exposes. Say in one line how it
was weighted.

## Request budget

Measured, not estimated — see `findings.md` for how, and re-derive with
`node data/cli.mjs plan-strikers 15 3 95`.

| Stage | Requests |
|---|---|
| Era test (Drogba 09/10) | 1 |
| Candidate pool | **0** — 72 competition-seasons already cached |
| Typing: top 15 strikers x 3 peak seasons | **45** |
| Career totals for the overall five | **99** |
| | **145 — two days of allowance** |

This holds only because typing runs on **peak seasons, not careers**. Full
careers for all fifteen would be 236 requests. The consequence belongs on
screen: the categories describe players at their peak, while the overall five
weighs what was sustained.

## Decisions taken

1. **Four categories × top 3, then an overall top 5.** Seventeen entries, ~6½ minutes.
2. **If the pre-2015 fields are missing, Drogba and Rooney stay**, typed by reputation
   rather than dropped. See the guard rail below — this is the one place the episode
   departs from "every figure traceable", and it has to be visible rather than quiet.
3. **Images** — supplied images are fine to use.

## Guard rail for reputation-typed entries

Assigning a *category* by consensus is not the same as inventing a *number*, and the
episode only stays honest if it never slides from the first into the second.

Permitted for a player whose era lacks the fields:

- Place him in a category on the consensus of how he played. The category is an
  editorial judgement and the narration says so in plain words — *"nobody measured
  aerial duels in 2009, so Drogba is here on reputation, not on data."*
- Compare him **on goals and assists only**, which do exist for his era.
- Show the era limit on the frame beside his entry, not only in the voiceover.

Never:

- Print an aerial-duel figure, heading percentage, box-touch count or conversion rate
  for a season that did not record it — not estimated, not inferred from a modern
  season, not sourced from a site that itself back-filled it.
- Rank him against modern players on a metric he has no value for. Within the target-man
  three he can be ordered on goals; he cannot be scored on the aerial profile that
  defines the category.
- Let the overall top 5 weigh him on anything the older data does not contain.

The tell that this has gone wrong is a frame where a reputation-typed player has the
same number of bars as a data-typed one. If the layout wants a third bar, the answer
is a different layout.

## What the cached data already settled

`findings.md` records the zero-request pass over all 72 cached
competition-seasons. Four things it changed:

1. **Nothing from the pooled lists goes on screen.** The lists hold 50 entries
   per category and absence reads as zero, which produced "Haaland: 13 goals
   from 0 shots". Key passes are present for only 25% of player-seasons. The
   pool shortlists; the per-player endpoint supplies every printed figure.
2. **Position is never filtered on.** Firmino and Salah are both labelled "M".
3. **Ibrahimović has only 8 in-era comp-seasons, all age 35+** — so the brief's
   three-way premise needs a decision before any requests are spent.
4. **The false nine is thin**: Messi and Firmino, with Totti effectively absent.

## Next action

Run the era test the moment the quota resets (2026-12-04T00:00Z):

```bash
node data/cli.mjs player 1222 "ENG-Premier League" "09/10"   # Drogba, Chelsea
```

If `aerialDuelsWon` and `headedGoals` come back populated, the cross-era episode runs
on data throughout and the guard rail above is not needed. If they are absent or null,
the guard rail governs Drogba, Rooney and pre-2016 Ibrahimović.

**The title comes last, at packaging.** It has to be traceable to something the
episode proved, which is not knowable yet — three titles and three thumbnails,
per `references/packaging.md`.
