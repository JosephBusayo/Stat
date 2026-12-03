# Data layer

## The constraint that shapes everything

Football APIs meter requests — free tiers are commonly ~100 a day. Historical figures
never change. Those two facts together dictate the design: **fetch once, cache forever,
and shortlist before spending.**

`scripts/sportsapipro.mjs` implements this. Every response is hashed by endpoint and
written to disk; re-running any command costs nothing. It reads the remaining quota from
the API's own response headers and **refuses to start a request when two remain**, so a
long run stops cleanly with its work saved rather than dying halfway through.

Swap providers by writing an adapter with the same shape: a `get(endpoint)` that returns
`{ data, cached, retrieved_at, endpoint }`, plus a `COMPETITIONS` map and a `quota()`.
Nothing downstream knows or cares which provider is underneath.

## The trick that makes a small quota workable

One `top-players` call per competition-season returns roughly **26 ranked categories of
up to 50 players each**. Union them and you have every notable player in that season —
typically 280–300 distinct names — each carrying assists, key passes, big chances,
tackles, dribbles and twenty more figures. One request where the naive approach is
hundreds.

Crucially this means candidates can be **shortlisted before spending anything**, because
the ranked lists already contain the metrics you would rank on. Only the final shortlist
needs a request per player.

`scripts/pool.mjs` does the union and the shortlisting.

## Test the era boundary before promising a range

Detailed collection started at different times for different metrics and different
providers expose different slices. In one provider the boundary was stark:

| Seasons | Categories returned |
|---|---|
| 2014/15 and earlier | 5 — goals, assists, cards |
| 2015/16 onward | 26 — key passes, big chances, passing, duels |

Find your provider's boundary by querying an old season and counting the categories.
**Do this before writing the script**, because the entire framing depends on it — a
narration that promises "every season since 1990" is wrong if the metrics it compares
only exist from 2015.

## The row shape

`scripts/normalise.mjs` turns raw payloads into one row per player-season, carrying
`source`, `retrieved_at` and `endpoint`. Provenance is not decoration: a figure that
cannot name where it came from does not go on screen.

**A missing value is `null`. Never zero, never estimated.** Zero is a claim; null is an
absence, and the two produce very different rankings.

Per-90 rates return `null` below roughly 900 minutes. Below that a rate is noise, and
publishing it is the small-sample trap — a player with 300 minutes and three assists is
not outperforming anyone.

## Pool caps are not zeroes

A player absent from a category's top-50 list is **outside the top 50**, not on zero.
Cap them at that list's lowest value, flag the row, and exclude rows missing more than
one key metric. Treating absence as zero flatters comparisons badly and in a direction
you will not notice, because the players it flatters are the ones you were not looking
at.

## Concurrency

If two runs can execute at once, give every request unique temp filenames. Fixed names
collide and corrupt each other's responses, which surfaces as a JSON parse error
somewhere unrelated. Also: validate that a response parses *before* caching it, so a
truncated body is reported rather than silently stored forever.

## Budgeting a series

The expensive part is the first episode's sweep. After that the pool is cached and each
new episode needs only the shortlist's full stat lines — a few dozen requests, well
inside a daily allowance.

| Stage | Requests |
|---|---|
| Season lists, one per competition | 5–6, once |
| `top-players` sweep across competitions × seasons | 1 per competition-season |
| Full statistics for the shortlist | 1 per player-season |

Keep a local store. Querying an API for a figure that settled years ago is waste.
