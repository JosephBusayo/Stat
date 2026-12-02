# Football data — every option, tested

Tested 2 December 2026 from this container. "Works" means I fetched real data, not
that a vendor page claims it.

| # | Option | Link | Result |
|---|---|---|---|
| 1 | **Pre-scraped FBref season stats** | [JaseZiv/worldfootballR_data](https://github.com/JaseZiv/worldfootballR_data) | ✅ **Works now, free, no key** |
| 2 | **SportsAPIPro** | [sportsapipro.com](https://sportsapipro.com/football-stats-api) | ✅ **Tested with a key — this is the source** |
| 3 | **soccerdata** (Python) | [probberechts/soccerdata](https://github.com/probberechts/soccerdata) | ⚠️ Installs, but cannot reach its sources from here |
| 4 | **StatsBomb open data** | [statsbomb/open-data](https://github.com/statsbomb/open-data) | ❌ Reachable but wrong seasons, and non-commercial |
| 5 | **API-Football** | [api-football.com](https://www.api-football.com/) | ❌ Sign-in fails; free tier is recent seasons only |
| 6 | **Kaggle datasets** | [kaggle.com/datasets](https://www.kaggle.com/datasets) | ⬜ Site reachable, API needs an account token |
| 7 | **football-data.org Deep Data** | [football-data.org/pricing](https://www.football-data.org/pricing) | 💶 €29/mo — token already held, season depth unconfirmed |
| 8 | **Sportmonks Starter** | [sportmonks.com](https://www.sportmonks.com/football-api/plans-pricing/) | 💶 €29/mo for 5 leagues, €99 to add the Champions League |

---

## 1. Pre-scraped FBref — the one that works

Downloaded and opened `big5_player_standard.rds`:

- **38,008 player-seasons**, **2010 → 2023**, all five leagues
- Columns include `Min_Playing`, `Starts_Playing`, `Gls`, `Ast`, `xG_Expected`,
  `npxG_Expected`, `xAG_Expected`, per-90 variants, `Pos`, `Age`, `Squad`, `Comp`
- Eight further files confirmed downloadable: `passing`, `passing_types`, `defense`,
  `possession`, `shooting`, `gca`, `playing_time`, `misc`, `keepers`

Base URL: `https://raw.githubusercontent.com/JaseZiv/worldfootballR_data/master/data/fb_big5_advanced_season_stats/big5_player_<type>.rds`

**Limits.** The repo is **archived and no longer maintained**, so data stops at
2022/23 — fine for historical episodes, useless for current-season content. Big 5
leagues only: no cups, no UCL/UEL, no Scotland.

**The catch.** It is FBref data, which is Opta's, and the repo carries no licence
file. Same terms question as scraping FBref directly; someone else just did the
scraping. For a monetised channel that is a knowing risk, not a loophole.

## 2. SportsAPIPro — tested, and now the source

A key was supplied and it works. Verified by querying it:

- **Archive depth**, seasons available per competition:
  Premier League 35 (back to 1992/93) · La Liga 58 (1969/70) · Serie A 62 (1965/66) ·
  Bundesliga 57 (1970/71) · Ligue 1 57 (1970/71) · Champions League 35 (1992/93).
  Current 2026/27 seasons are present too, so it covers both history and live.
- **De Bruyne, Premier League 2019/20** returned in full: 13 goals, 20 assists,
  2,798 minutes, 137 key passes, 33 big chances created, 99 shots, 45 tackles,
  1,907 passes at 81.5%, plus duels, crosses, long balls and shot locations.
  The goals and assists match the figures already verified against the Premier
  League and Manchester City, which is a good sign for the rest.
- **Rate limit: 100 requests/day** (`X-Ratelimit-Limit: 100`, resets midnight UTC).
  Workable with a cache, which is the architecture anyway; a paid tier lifts it.

**Provider note.** Its `keyPasses` for that season is **137**, where Opta via the
Premier League says **136 chances created**. Same concept, different provider,
one-event difference. The rule stands: one provider per comparison. All head-to-head
figures come from SportsAPIPro so they are like-for-like; the career headline numbers
(422 appearances, 108 goals, 119 assists, 830 chances) stay with their official
sources and are labelled as such.

It also settles one open item from the fact-check: **"33 big chances created" in
2019/20, which the reference script claimed and I could not verify, is correct.**

### Previously, before the key arrived

Its own page advertises a free key, player season and per-match statistics, xG, and
"20–60 seasons" of archive for top-flight leagues, with documented endpoints:

```
/v2/football/api/players/{playerId}/tournament/{tid}/season/{sid}/statistics
/v2/football/api/tournaments/{tid}/seasons
```

Those are vendor claims; nothing is verified. A free key settles it in minutes —
query the Premier League's 2019/20 season and see whether real figures come back.

## 3. soccerdata — blocked here, probably fine on your machine

Installs cleanly. Two failures from this container:

- `FBREF FAILED: ConnectionError — Could not download https://fbref.com/en/comps/`
  (FBref blocks this datacenter IP, as it does direct requests)
- `Understat FAILED: OSError — Failed to download the required TLS library`
  (it fetches a TLS shared library from GitHub releases; the proxy blocks that)

Neither is a flaw in the library. On a home connection it would very likely work.
Same Opta/FBref terms question as option 1.

## 4. StatsBomb open data — ruled out

Reachable, and genuinely excellent data, but the coverage settles it:

| Competition | Seasons held |
|---|---|
| Premier League | **2003/04 and 2015/16 only** |
| La Liga | 18 seasons, mostly Messi-era selections |
| Champions League | 18 seasons, 1970/71 → 2018/19 |
| Ligue 1 | 2015/16 → 2022/23 |
| Bundesliga | 2 seasons |
| Serie A | 1986/87, 2015/16 |

**2019/20 Premier League is not in it**, so it cannot support this episode. It is
also non-commercial.

---

## Recommendation

Build on **option 1 now** and get a **SportsAPIPro** key in parallel.

Option 1 costs nothing, works today, and covers De Bruyne's 2019/20 comfortably. If
SportsAPIPro's archive claims hold up, it becomes the long-term source with cleaner
licensing and current seasons; if not, football-data.org Deep Data at €29/mo is the
fallback, using a token we already hold.

The pipeline was built modular for exactly this: the data adapter is the only layer
that changes.

**Cache once, don't query per render.** Historical seasons never change, so the
right shape is a one-off pull into a local store, with a live API used only for the
current season. That is already how `data/` is specified in the research report.
