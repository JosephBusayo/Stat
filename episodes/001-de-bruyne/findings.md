# Episode 001 — first real results

Source: SportsAPIPro. Candidate pool: **72 competition-seasons** (Big 5 + Champions
League, 2015/16 → 2026/27), **22,327 pooled player-season entries**, all cached.

## The reference

**Kevin De Bruyne, Manchester City, Premier League 2019/20**
35 appearances (32 starts) · 2,798 minutes · 13 goals · 20 assists ·
**33 big chances created** · **137 key passes** · 1,907 passes at 81.5% ·
121 long balls at 72%

## Category A — the 2019/20 season itself

Who else was doing this *at the same time*, across every competition in the pool
(1,824 pooled entries for that season).

| Sim | Player | Club | Competition | A | BC | KP | Apps |
|---|---|---|---|---|---|---|---|
| 77.6 | Thomas Müller | Bayern München | Bundesliga | 21 | 31 | 85 | 33 |
| 71.6 | Luis Alberto | Lazio | Serie A | 15 | 21 | 107 | 36 |
| 70.0 | Ángel Di María | Paris Saint-Germain | Ligue 1 | 14 | 32 | 79 | 26 |
| 65.5 | Papu Gómez | Atalanta | Serie A | 16 | 16 | 106 | 36 |
| 60.9 | Jadon Sancho | Borussia Dortmund | Bundesliga | 16 | 19 | 70 | 32 |

Note how different these five jobs are: Müller operating off a striker, Luis Alberto
creating from deep, Di María and Sancho from wide, Papu Gómez as a genuine number ten.
That variety is the point — each needs its role stated and its mismatch named.

Nobody in the Premier League makes this list. Mahrez, the next-best creator in
De Bruyne's own league, scores 48.1.

## Category B — any season, 2015/16 onward

Who has produced a comparable season *at any point*. Ranked on the creation profile —
assists, big chances created, key passes — scored as distance from De Bruyne's season
rather than against the population.

**This covers the comprehensive tier only (2015/16 onward).** The limited tier,
1990 → 2014/15, is a separate ranking on goals and assists alone and is not yet
collected — see the methodology.

| Sim | Player | Club | Competition | Season | A | BC | KP |
|---|---|---|---|---|---|---|---|
| **97.1** | **Bruno Fernandes** | Manchester United | Premier League | **25/26** | 21 | 33 | 137 |
| 89.9 | Mesut Özil | Arsenal | Premier League | 15/16 | 19 | 28 | 147 |
| 84.5 | Ángel Di María | Paris Saint-Germain | Ligue 1 | 15/16 | 18 | 31 | 104 |
| 80.7 | Federico Dimarco | Inter | Serie A | 25/26 | 17 | 33 | 96 |
| 77.6 | Thomas Müller | Bayern München | Bundesliga | 19/20 | 21 | 31 | 85 |
| 77.2 | Mohamed Salah | Liverpool | Premier League | 24/25 | 18 | 27 | 91 |
| 76.4 | Michael Olise | Bayern München | Bundesliga | 24/25 | 15 | 32 | 93 |
| 73.9 | Dimitri Payet | Marseille | Ligue 1 | 17/18 | 13 | 24 | 125 |
| 73.8 | Henrikh Mkhitaryan | Borussia Dortmund | Bundesliga | 15/16 | 17 | 27 | 84 |
| 71.6 | Luis Alberto | Lazio | Serie A | 19/20 | 15 | 21 | 107 |

## The result the episode has been waiting for

**Bruno Fernandes's 2025/26 is not merely similar to De Bruyne's 2019/20. On the
creation metrics it is the same season.**

| | De Bruyne 19/20 | Fernandes 25/26 |
|---|---|---|
| Appearances | 35 | 35 |
| **Big chances created** | **33** | **33** |
| **Key passes** | **137** | **137** |
| Assists | 20 | 21 |
| Passes | 1,907 at 81.5% | 1,994 at 82.2% |
| Minutes | 2,798 | 3,066 |
| Goals | **13** | 9 |
| Long balls | 121 at **72%** | 138 at 60% |

Identical big chances. Identical key passes. Same number of appearances. One more
assist.

**And Fernandes is the player who broke De Bruyne's assist record** — the beat
already built into scene 8, where the record line finally snaps. The twist the
format calls for is therefore true rather than manufactured: the man who took the
record did not simply pass the number, he produced the same season.

**Where it breaks, honestly:** De Bruyne did it in **268 fewer minutes**, so per 90
he is ahead on all three creation metrics (0.64 vs 0.62 assists, 1.06 vs 0.97 big
chances, 4.41 vs 4.02 key passes). He also scored **13 to Fernandes's 9** and hit
long balls at 72% against 60%. Same creation, more goals, from less time on the
pitch.

## Caveats on this shortlist

- Three creation metrics only. The full model has to add minutes normalisation,
  role, defensive contribution and team context.
- Pools are the top ~50 per category, so a player missing from one category is
  capped at that list's lowest value, not treated as zero. Rows relying on a cap
  are flagged in the data.
- Position filter is the provider's single letter `M`, which is too coarse —
  Dimarco is a wing-back and almost certainly should not survive a role check.
- Normalisation **within competition and season** is not yet applied, so a
  Bundesliga season is currently weighed directly against a Premier League one.
  That is the next piece of the model and it will move this table.

## Season floor — corrected

The archive reaches 1992/93, but **detailed statistics begin in 2015/16**:

| Seasons | Categories available |
|---|---|
| 2014/15 and earlier | 5 — goals, assists and basics only |
| 2015/16 onward | 26 — key passes, big chances, passing, duels, tackles, dribbles |

So comparisons on the creation profile can run **2015/16 → 2026/27, twelve
seasons**. Going back to 2000 is possible only on goals, assists and appearances —
a much cruder comparison, and not one that could tell these candidates apart.
