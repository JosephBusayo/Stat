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

| Stage | Requests |
|---|---|
| Era test (Drogba 09/10) | 1 |
| Candidate pool | 0 — Big 5 + UCL 2015/16→2025/26 already cached |
| Per-player statistics for the shortlist | 1 each; ~40 for a 30-name shortlist across chosen seasons |
| Career totals for the overall five | 1 per player-season — the expensive part |

Comfortably inside one or two days of allowance. The sweep is already paid for.

## Open decisions for the owner

1. **Four categories × top 3 + overall 5** (recommended) or something larger, accepting
   a longer episode.
2. **If pre-2015 fields are missing:** modern-era-only, or keep Drogba and Rooney on
   goals alone with the limitation stated.
3. **Images** — the owner has said supplied images are fine to use.
