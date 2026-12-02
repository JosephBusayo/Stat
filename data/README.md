# Data layer

Fetches football data, caches it permanently, and normalises it into one row
shape the comparison model reads. Source: **SportsAPIPro**.

```
data/
  providers/sportsapipro.mjs   adapter — cache-first, quota-aware
  normalise.mjs                raw payload -> player_season row
  pool.mjs                     candidate pools and shortlists
  cli.mjs                      commands
  cache/                       every response ever fetched, by endpoint hash
  rows/                        normalised output
```

## Why cache-first

The free tier allows **100 requests a day**. Historical figures never change, so
a response fetched once is correct forever. Every call is hashed by endpoint and
written to `cache/`; re-running any command costs nothing. Only `--refresh`
goes back to the network, and nothing does that automatically.

The adapter tracks the quota from the API's own headers in `cache/_ledger.json`
and **refuses to start a request when two remain**, so a long run stops cleanly
with its work cached rather than dying mid-way.

## The trick that makes 100 requests a day workable

One `top-players` call per competition-season returns **26 ranked categories of
up to 50 players each**. Union them and you get every notable player in that
season — for the 2019/20 Premier League, **296 distinct players** with id, name,
position, club, and their figures for assists, key passes, big chances created,
tackles, dribbles and twenty more.

That is one request where the naive approach is hundreds. It also means
candidates can be **shortlisted before spending anything**, because the ranked
lists already carry the creation metrics. Only the final shortlist needs a
per-player request.

## Commands

```bash
node data/cli.mjs quota
node data/cli.mjs seasons   "ENG-Premier League"
node data/cli.mjs pool      "ENG-Premier League" 19/20
node data/cli.mjs shortlist "ENG-Premier League" 19/20 20
node data/cli.mjs player    70996 "ENG-Premier League" 19/20
node data/cli.mjs collect   plans/episode-001.json
```

Competitions: `ENG-Premier League`, `ESP-La Liga`, `ITA-Serie A`,
`GER-Bundesliga`, `FRA-Ligue 1`, `UEFA-Champions League`.

## The row shape

`normalise.mjs` exports `PLAYER_SEASON_FIELDS`. Every row carries `source`,
`retrieved_at` and `endpoint`. **A missing value is `null` — never zero, never
estimated.** A figure without a source does not reach a graphic.

Per-90 rates come from `per90(row, field)`, which returns `null` below
**900 minutes**. Below that a rate is noise, and publishing it would be the
small-sample problem the brief warns about.

## Known limits of this provider

- **No xG or xA.** 108 fields, none of them expected goals. Creation is measured
  as big chances created and key passes instead. More legible to a general
  audience, but it means the model weights observed output rather than expected,
  and that belongs in the methodology.
- **Positions are one letter** (`G`/`D`/`M`/`F`) — too coarse to tell a
  destroyer from a playmaker. Role is inferred later from actual output rather
  than assumed from the label.
- **137 key passes vs Opta's 136 chances created** for the same season: same
  concept, different provider. One provider per comparison, always.

## Collection plan for episode 001

| Stage | Requests | Notes |
|---|---|---|
| Season lists, 5 competitions | 5 | one-off, cached forever |
| `top-players`, Big 5 × 10 seasons (2014/15–2023/24) | 50 | builds the whole candidate pool |
| Full statistics for the ~30 shortlisted player-seasons | 30 | only after shortlisting |

85 requests, so two days inside the free tier, or one run on a paid tier.
Everything cached, so the second day resumes rather than restarts.
