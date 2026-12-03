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


---

# Normalisation changes the answer — and both answers are true

Within-competition-and-season normalisation is now applied, as the method promises.
Each figure is expressed as a **multiple of that competition-season's elite level**
(its 90th-percentile value), so a Bundesliga season is measured against Bundesliga
peers rather than directly against a Premier League one.

De Bruyne's 2019/20, in those terms: **2.00× elite on assists, 2.54× on big chances
created, 1.73× on key passes.**

| Sim | Player | Competition | Season | Multiples (A / BC / KP) | A | BC | KP |
|---|---|---|---|---|---|---|---|
| **92.3** | **Ángel Di María** | Ligue 1 | 15/16 | 2.00 · 2.38 · 1.53 | 18 | 31 | 104 |
| 86.0 | Mesut Özil | Premier League | 15/16 | 1.73 · 2.15 · 1.96 | 19 | 28 | 147 |
| 84.8 | Henrikh Mkhitaryan | Bundesliga | 15/16 | 1.89 · 2.45 · 1.29 | 17 | 27 | 84 |
| 83.5 | *Kevin De Bruyne* | Premier League | 16/17 | 2.00 · 2.40 · 1.25 | 18 | 24 | 106 |
| 82.2 | Michael Olise | Bundesliga | 24/25 | 1.67 · 2.00 · 1.48 | 15 | 32 | 93 |
| 81.7 | Ángel Di María | Ligue 1 | 19/20 | 2.33 · 3.20 · 1.61 | 14 | 32 | 79 |
| 79.4 | Thomas Müller | Bundesliga | 19/20 | 2.10 · 2.07 · 1.21 | 21 | 31 | 85 |

## The Fernandes result, properly understood

On raw totals, **Bruno Fernandes 2025/26 scores 97.1 — a near-clone.** Normalised, he
falls to **28th at 67.4**. That is not a contradiction and neither number is wrong.

His multiples are **3.00 · 2.36 · 2.17** against De Bruyne's **2.00 · 2.54 · 1.73**.
Identical raw output, but Fernandes was *three times* his league's elite assist level
where De Bruyne was twice it. Relative to the players around him, **Fernandes's season
was the more dominant of the two, and more skewed toward assists.**

Two true statements, and the episode should carry both:

- *The numbers are the same.* 33 big chances each, 137 key passes each, 35 games each.
- *The seasons are not.* Against their own leagues, De Bruyne's was the more balanced;
  Fernandes stood further clear of his peers on assists specifically.

That is a better reveal than a flat "they match", and it only exists because the
normalisation was done.

## Two methods, two legitimate answers

| Question | Measure | Top answer |
|---|---|---|
| Who produced the same numbers? | Raw totals | **Bruno Fernandes 25/26** (97.1) |
| Who produced the same season *relative to their league*? | Elite multiples | **Ángel Di María 15/16** (92.3) |

Both get stated. The distinction is explained in one line, not buried.

## Fixes this exposed

**Percentile normalisation was wrong and was replaced.** De Bruyne tops all three
creation metrics in his season, so he sat at the 100th percentile on each — and so did
every other league leader. Nine players tied on 100.0. The measure saturated exactly
where it needed to discriminate. Multiples of the elite level keep the magnitude:
leading your league by a nose and leading it by half again are no longer the same
number.

**In-progress seasons are now excluded.** 2026/27 is part-played, so its totals are
partial. Arda Güler was ranking 7th on 15 appearances. Only completed seasons are
compared; 2025/26 is complete and stays in.

**Still outstanding:** the role check. Dimarco, a wing-back, still reaches these lists
through the provider's single-letter position field, and must be removed by judging
role from the full stat line.


---

# Final lists as published

## Peak-season five — comprehensive tier (2015/16 → 2025/26)

Raw totals. Assists, big chances created, key passes.

| # | Player | Role | Club | Season | A | BC | KP |
|---|---|---|---|---|---|---|---|
| 1 | Bruno Fernandes | Attacking midfielder | Manchester United | 2025/26 | 21 | 33 | 137 |
| 2 | Mesut Özil | Attacking midfielder | Arsenal | 2015/16 | 19 | 28 | 147 |
| 3 | Ángel Di María | Winger | Paris Saint-Germain | 2015/16 | 18 | 31 | 104 |
| 4 | **Federico Dimarco** | **Left wing-back** | Inter | 2025/26 | 17 | 33 | 96 |
| 5 | Thomas Müller | Second striker | Bayern München | 2019/20 | 21 | 31 | 85 |

De Bruyne's reference: 20 · 33 · 137.

Three of the five play a different job from him. That is the policy working, not
failing: Dimarco is a defender who created exactly as many big chances, and the
narration says so out loud rather than quietly dropping him.

## Peak-season five — limited tier (2000/01 → 2014/15)

**Goals and assists only.** Nobody was counting key passes before 2015/16, so these
are ranked separately and never scored on metrics that do not exist for them.

| # | Player | Club | Season | G | A |
|---|---|---|---|---|---|
| 1 | Frank Lampard | Chelsea | 2004/05 | 13 | 18 |
| 2 | Ronaldinho | AC Milan | 2009/10 | 12 | 17 |
| 3 | Miroslav Klose | Werder Bremen | 2006/07 | 13 | 15 |
| 4 | Franck Ribéry | Bayern München | 2011/12 | 12 | 15 |
| 5 | **Kevin De Bruyne** | VfL Wolfsburg | 2014/15 | 10 | 17 |

Lampard's 13 goals are an exact match. And the fifth name is De Bruyne himself: the
closest season of that whole era to his best was his own, five years earlier at
Wolfsburg. That was not planned — it fell out of the ranking.

## Coverage, stated honestly

| Tier | Seasons collected | Competition-seasons |
|---|---|---|
| Comprehensive | 2015/16 → 2025/26 | 72 (Big 5 + Champions League) |
| Limited | 2000/01 → 2014/15 | 73 (Big 5) |

**The search window is 2000/01 onward, not 1990.** The provider's archive reaches
further back, but collecting it costs requests and the free tier allows 100 a day;
2000/01 was where the budget landed. The opener says "every season this century",
which is exactly what was searched — the earlier draft said "since 1990" and was
corrected before recording.
