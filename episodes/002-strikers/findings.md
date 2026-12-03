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
