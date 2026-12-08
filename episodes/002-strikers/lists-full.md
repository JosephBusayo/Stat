# Episode 002 — every list, every metric

Generated from `episodes/002-strikers/lists.json` by `data/report.mjs`.
Do not hand-edit either file; rerun `node data/cli.mjs lists` instead.

Model: **the decade**, 2015/16-2025/26, **domestic league only**. A player's profile is
his whole record across that window pooled into one aggregate — counting stats
summed, ratios recomputed from those totals, each rate divided by the minutes its
own field was observed over. Not an average of per-season rates, which would
weight a 300-minute injury season as heavily as a 3,000-minute one.

Pool: **30 forwards scored**, of whom **26 are listed** —
a player is listed only if `positionsDetailed` contains `ST` or `CF`. Everyone in
the pool is still scored, and anyone held out who would have placed is named
under his list with the position he is listed as.

**`z`** is how far the player sits from this pool of 30, in standard
deviations, *already signed for the role* — so `+` always means "more like this
role", even where the metric is one you want less of (a poacher's touches).

**Score** is the weighted mean of those z-scores, weights 5/4/3/2/1 by metric
rank. **0 = the average of these 30**, not zero ability.


## TARGET MAN — Receives long, holds it up, wins it in the air

| # | metric | weight | why it is here |
|---|---|---|---|
| 1 | **Aerial duels contested** | 5/15 | how often his side aims at him — the job |
| 2 | **Goals headed** | 4/15 | scores with his head |
| 3 | **Aerial duels won** | 3/15 | wins what he contests |
| 4 | **Fouls won** | 2/15 | gets fouled holding the ball up |
| 5 | **Non-penalty goals** | 1/15 | still has to score |

| # | player | score | goals | assists | Aerial duels contested | Goals headed | Aerial duels won | Fouls won | Non-penalty goals |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Serhou Guirassy** | 1.578 | 105 | 7 | 6.57/90<br><sub>z +2.19</sub> | 21.9%<br><sub>z +1.49</sub> | 52.7%<br><sub>z +1.44</sub> | 2.26/90<br><sub>z +1.09</sub> | 0.606/90<br><sub>z +0.27</sub> |
| 2 | **Álvaro Morata** | 1.457 | 99 | 42 | 4.69/90<br><sub>z +1.12</sub> | 28.3%<br><sub>z +2.44</sub> | 53.5%<br><sub>z +1.52</sub> | 2.39/90<br><sub>z +1.26</sub> | 0.493/90<br><sub>z −0.57</sub> |
| 3 | **Edin Džeko** | 1.424 | 107 | 43 | 6.58/90<br><sub>z +2.20</sub> | 20.6%<br><sub>z +1.30</sub> | 57.7%<br><sub>z +1.99</sub> | 1.43/90<br><sub>z −0.06</sub> | 0.480/90<br><sub>z −0.67</sub> |
| 4 | **Romelu Lukaku** | 0.710 | 163 | 51 | 5.50/90<br><sub>z +1.58</sub> | 16.6%<br><sub>z +0.71</sub> | 47.2%<br><sub>z +0.82</sub> | 0.75/90<br><sub>z −1.00</sub> | 0.493/90<br><sub>z −0.57</sub> |
| 5 | **Robert Lewandowski** | 0.627 | 304 | 49 | 3.69/90<br><sub>z +0.55</sub> | 15.8%<br><sub>z +0.59</sub> | 47.4%<br><sub>z +0.85</sub> | 1.44/90<br><sub>z −0.05</sub> | 0.822/90<br><sub>z +1.87</sub> |

Coverage: Guirassy (7 seasons, 13,524 min) · Morata (10 seasons, 17,148 min) · Džeko (8 seasons, 19,500 min) · Lukaku (10 seasons, 26,085 min) · Lewandowski (11 seasons, 28,679 min)


## POACHER — Lives in the box and scores; does little else

| # | metric | weight | why it is here |
|---|---|---|---|
| 1 | **Non-penalty goals** | 5/15 | the role IS the goal rate |
| 2 | **Shot conversion** | 4/15 | takes the chances he gets |
| 3 | **Touches** *(lower is better)* | 3/15 | minimal involvement outside the area |
| 4 | **Offsides** | 2/15 | plays the last defender's shoulder |
| 5 | **Passes** *(lower is better)* | 1/15 | not part of the build-up |

| # | player | score | goals | assists | Non-penalty goals | Shot conversion | Touches | Offsides | Passes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Edinson Cavani** | 1.332 | 115 | 25 | 0.720/90<br><sub>z +1.11</sub> | 25.3%<br><sub>z +1.79</sub> | 31.4/90<br><sub>z +1.14</sub> | 1.13/90<br><sub>z +1.46</sub> | 20.8/90<br><sub>z +0.92</sub> |
| 2 | **Erling Haaland** | 1.245 | 174 | 39 | 0.800/90<br><sub>z +1.71</sub> | 25.4%<br><sub>z +1.82</sub> | 26.9/90<br><sub>z +1.45</sub> | 0.31/90<br><sub>z −1.47</sub> | 15.2/90<br><sub>z +1.45</sub> |
| 3 | **Luis Suárez** | 1.024 | 163 | 60 | 0.741/90<br><sub>z +1.27</sub> | 22.4%<br><sub>z +0.89</sub> | 42.8/90<br><sub>z +0.35</sub> | 1.29/90<br><sub>z +2.05</sub> | 27.5/90<br><sub>z +0.29</sub> |
| 4 | **Robert Lewandowski** | 1.019 | 304 | 49 | 0.822/90<br><sub>z +1.87</sub> | 21.6%<br><sub>z +0.65</sub> | 38.5/90<br><sub>z +0.65</sub> | 0.81/90<br><sub>z +0.31</sub> | 22.4/90<br><sub>z +0.77</sub> |
| 5 | **Kylian Mbappé** | 0.775 | 246 | 72 | 0.810/90<br><sub>z +1.78</sub> | 21.0%<br><sub>z +0.46</sub> | 55.3/90<br><sub>z −0.51</sub> | 1.11/90<br><sub>z +1.39</sub> | 34.6/90<br><sub>z −0.38</sub> |

Coverage: Cavani (6 seasons, 12,378 min) · Haaland (7 seasons, 16,417 min) · Suárez (7 seasons, 18,101 min) · Lewandowski (11 seasons, 28,679 min) · Mbappé (10 seasons, 23,452 min)


## FALSE NINE — Drops into midfield; creates more than he finishes

| # | metric | weight | why it is here |
|---|---|---|---|
| 1 | **Key passes** | 5/15 | the role IS creation |
| 2 | **Big chances created** | 4/15 | creates chances that should score |
| 3 | **Passes in own half** | 3/15 | drops in — a pure nine does not pass in his own half |
| 4 | **Passes** | 2/15 | part of the build-up |
| 5 | **Non-penalty goals** | 1/15 | scores, but it is not what defines him |

| # | player | score | goals | assists | Key passes | Big chances created | Passes in own half | Passes | Non-penalty goals |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Lionel Messi** | 2.482 | 210 | 110 | 2.75/90<br><sub>z +2.26</sub> | 0.93/90<br><sub>z +3.77</sub> | 8.91/90<br><sub>z +1.25</sub> | 60.7/90<br><sub>z +2.84</sub> | 0.759/90<br><sub>z +1.40</sub> |
| 2 | **Neymar** | 2.347 | 119 | 71 | 3.15/90<br><sub>z +3.02</sub> | 0.75/90<br><sub>z +2.61</sub> | 9.52/90<br><sub>z +1.53</sub> | 58.8/90<br><sub>z +2.66</sub> | 0.537/90<br><sub>z −0.24</sub> |
| 3 | **Paulo Dybala** | 1.347 | 104 | 50 | 2.43/90<br><sub>z +1.66</sub> | 0.45/90<br><sub>z +0.66</sub> | 11.78/90<br><sub>z +2.59</sub> | 44.7/90<br><sub>z +1.33</sub> | 0.413/90<br><sub>z −1.16</sub> |
| 4 | **Antoine Griezmann** | 0.664 | 140 | 75 | 1.76/90<br><sub>z +0.37</sub> | 0.41/90<br><sub>z +0.44</sub> | 10.02/90<br><sub>z +1.77</sub> | 41.5/90<br><sub>z +1.03</sub> | 0.435/90<br><sub>z −1.00</sub> |
| 5 | **Iago Aspas** | 0.535 | 152 | 58 | 2.07/90<br><sub>z +0.97</sub> | 0.37/90<br><sub>z +0.16</sub> | 8.20/90<br><sub>z +0.91</sub> | 36.6/90<br><sub>z +0.57</sub> | 0.387/90<br><sub>z −1.36</sub> |

Coverage: Messi (8 seasons, 22,163 min) · Neymar (8 seasons, 15,094 min) · Dybala (8 seasons, 16,358 min) · Griezmann (10 seasons, 26,504 min) · Aspas (10 seasons, 26,737 min)


## PRESSING FORWARD — Leads the press and wins the ball high

| # | metric | weight | why it is here |
|---|---|---|---|
| 1 | **Possession won in final third** | 5/15 | wins it high — the job |
| 2 | **Tackles + interceptions** | 4/15 | engages rather than shepherds |
| 3 | **Fouls committed** | 3/15 | the cost of pressing hard |
| 4 | **Non-penalty goals** | 2/15 | still has to score |

| # | player | score | goals | assists | Possession won in final third | Tackles + interceptions | Fouls committed | Non-penalty goals |
|---|---|---|---|---|---|---|---|---|
| 1 | **Lautaro Martínez** | 2.024 | 132 | 32 | 1.01/90<br><sub>z +3.51</sub> | 1.38/90<br><sub>z +1.17</sub> | 1.76/90<br><sub>z +1.98</sub> | 0.583/90<br><sub>z +0.10</sub> |
| 2 | **Neymar** | 0.730 | 119 | 71 | 0.60/90<br><sub>z +0.66</sub> | 1.38/90<br><sub>z +1.17</sub> | 1.32/90<br><sub>z +0.92</sub> | 0.537/90<br><sub>z −0.24</sub> |
| 3 | **Álvaro Morata** | 0.649 | 99 | 42 | 0.55/90<br><sub>z +0.27</sub> | 1.06/90<br><sub>z +0.40</sub> | 1.94/90<br><sub>z +2.43</sub> | 0.493/90<br><sub>z −0.57</sub> |
| 4 | **Alexandre Lacazette** | 0.618 | 160 | 33 | 0.43/90<br><sub>z −0.55</sub> | 1.43/90<br><sub>z +1.30</sub> | 1.83/90<br><sub>z +2.17</sub> | 0.551/90<br><sub>z −0.14</sub> |
| 5 | **Gerard Moreno** | 0.325 | 121 | 33 | 0.47/90<br><sub>z −0.25</sub> | 1.47/90<br><sub>z +1.39</sub> | 1.31/90<br><sub>z +0.89</sub> | 0.406/90<br><sub>z −1.22</sub> |

Coverage: Martínez (8 seasons, 18,687 min) · Neymar (8 seasons, 15,094 min) · Morata (10 seasons, 17,148 min) · Lacazette (9 seasons, 21,249 min) · Moreno (10 seasons, 22,375 min)

Held out by position, with where each would have placed:

- **Sadio Mané** would have been **#2** (0.732) — Listed as left midfielder and left winger — not a striker.


## OVERALL — closest to doing all four jobs

The unweighted mean of a player's four role scores. Not a ranking of who is
best: it measures how close a player comes to doing every one of the four jobs,
and the roles pull against each other, so the mean is structurally capped.

| # | player | overall | target man | poacher | false nine | pressing | goals | assists |
|---|---|---|---|---|---|---|---|---|
| 1 | **Neymar** | 0.480 | −0.196 | −0.962 | +2.347 | +0.730 | 119 | 71 |
| 2 | **Lautaro Martínez** | 0.446 | +0.482 | −0.226 | −0.498 | +2.024 | 132 | 32 |
| 3 | **Álvaro Morata** | 0.389 | +1.457 | +0.026 | −0.577 | +0.649 | 99 | 42 |
| 4 | **Robert Lewandowski** | 0.341 | +0.627 | +1.019 | −0.606 | +0.323 | 304 | 49 |
| 5 | **Serhou Guirassy** | 0.291 | +1.578 | +0.383 | −0.595 | −0.202 | 105 | 7 |

## Where every listed player placed

| player | target man | poacher | false nine | pressing | lists reached |
|---|---|---|---|---|---|
| Álvaro Morata | #2 | — | — | #3 | 2 |
| Neymar | — | — | #2 | #2 | 2 |
| Robert Lewandowski | #5 | #4 | — | — | 2 |
| Serhou Guirassy | #1 | — | — | — | 1 |
| Edinson Cavani | — | #1 | — | — | 1 |
| Lionel Messi | — | — | #1 | — | 1 |
| Lautaro Martínez | — | — | — | #1 | 1 |
| Erling Haaland | — | #2 | — | — | 1 |
| Edin Džeko | #3 | — | — | — | 1 |
| Luis Suárez | — | #3 | — | — | 1 |
| Paulo Dybala | — | — | #3 | — | 1 |
| Romelu Lukaku | #4 | — | — | — | 1 |
| Antoine Griezmann | — | — | #4 | — | 1 |
| Alexandre Lacazette | — | — | — | #4 | 1 |
| Kylian Mbappé | — | #5 | — | — | 1 |
| Iago Aspas | — | — | #5 | — | 1 |
| Gerard Moreno | — | — | — | #5 | 1 |

3 players reach two of the four lists: Álvaro Morata, Neymar, Robert Lewandowski.
14 players reach one of the four lists: Serhou Guirassy, Edinson Cavani, Lionel Messi, Lautaro Martínez, Erling Haaland, Edin Džeko, Luis Suárez, Paulo Dybala, Romelu Lukaku, Antoine Griezmann, Alexandre Lacazette, Kylian Mbappé, Iago Aspas, Gerard Moreno.
