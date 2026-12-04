# Episode 002 — every list, every metric

Generated from `episodes/002-strikers/lists.json` by `data/report.mjs`.

All figures pool **league + Champions League** across each player's **three best
seasons** (chosen by pooled goals), 2015/16 onward. Rates are per 90 minutes,
averaged across those three seasons.

**`z`** is how far the player sits from this group of fifteen, in standard
deviations, *already signed for the role* — so `+` always means "more like this
role", even where the metric is one you want less of (a poacher's touches).

**Score** is the weighted mean of those z-scores, weights 5/4/3/2/1 by metric
rank. **0 = the average of these fifteen**, not zero ability.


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
| 1 | **Romelu Lukaku** | 0.997 | 76 | 19 | 5.77/90<br><sub>z +2.50</sub> | 15.0%<br><sub>z +0.61</sub> | 46.7%<br><sub>z +0.72</sub> | 0.97/90<br><sub>z −0.50</sub> | 0.589/90<br><sub>z −1.12</sub> |
| 2 | **Robert Lewandowski** | 0.876 | 143 | 22 | 3.76/90<br><sub>z +1.00</sub> | 17.4%<br><sub>z +1.00</sub> | 47.0%<br><sub>z +0.76</sub> | 1.24/90<br><sub>z +0.13</sub> | 1.022/90<br><sub>z +1.60</sub> |
| 3 | **Harry Kane** | 0.751 | 131 | 23 | 3.10/90<br><sub>z +0.50</sub> | 16.5%<br><sub>z +0.87</sub> | 50.9%<br><sub>z +1.23</sub> | 1.38/90<br><sub>z +0.46</sub> | 0.877/90<br><sub>z +0.69</sub> |
| 4 | **Cristiano Ronaldo** | 0.722 | 129 | 34 | 2.71/90<br><sub>z +0.21</sub> | 18.8%<br><sub>z +1.24</sub> | 52.2%<br><sub>z +1.40</sub> | 1.22/90<br><sub>z +0.08</sub> | 0.844/90<br><sub>z +0.48</sub> |
| 5 | **Erling Haaland** | 0.413 | 120 | 25 | 2.98/90<br><sub>z +0.41</sub> | 11.2%<br><sub>z −0.02</sub> | 55.0%<br><sub>z +1.74</sub> | 0.78/90<br><sub>z −0.96</sub> | 0.909/90<br><sub>z +0.89</sub> |
| 6 | **Pierre-Emerick Aubameyang** | 0.000 | 90 | 15 | 3.15/90<br><sub>z +0.54</sub> | 12.7%<br><sub>z +0.23</sub> | 37.8%<br><sub>z −0.38</sub> | 0.62/90<br><sub>z −1.33</sub> | 0.806/90<br><sub>z +0.24</sub> |

Seasons used: Lukaku (20/21, 16/17, 19/20) · Lewandowski (19/20, 21/22, 20/21) · Kane (25/26, 23/24, 17/18) · Ronaldo (15/16, 17/18, 16/17) · Haaland (22/23, 20/21, 25/26) · Aubameyang (16/17, 17/18, 15/16)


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
| 1 | **Robert Lewandowski** | 0.869 | 143 | 22 | 1.022/90<br><sub>z +1.60</sub> | 26.5%<br><sub>z +1.01</sub> | 40.4/90<br><sub>z +0.43</sub> | 0.64/90<br><sub>z −0.46</sub> | 23.6/90<br><sub>z +0.61</sub> |
| 2 | **Erling Haaland** | 0.865 | 120 | 25 | 0.909/90<br><sub>z +0.89</sub> | 27.4%<br><sub>z +1.26</sub> | 26.4/90<br><sub>z +1.56</sub> | 0.33/90<br><sub>z −1.36</sub> | 14.7/90<br><sub>z +1.52</sub> |
| 3 | **Luis Suárez** | 0.587 | 105 | 46 | 0.851/90<br><sub>z +0.52</sub> | 24.0%<br><sub>z +0.25</sub> | 44.9/90<br><sub>z +0.07</sub> | 1.65/90<br><sub>z +2.44</sub> | 28.6/90<br><sub>z +0.09</sub> |
| 4 | **Pierre-Emerick Aubameyang** | 0.504 | 90 | 15 | 0.806/90<br><sub>z +0.24</sub> | 23.8%<br><sub>z +0.17</sub> | 31.6/90<br><sub>z +1.14</sub> | 1.01/90<br><sub>z +0.59</sub> | 19.1/90<br><sub>z +1.07</sub> |
| 5 | **Harry Kane** | 0.415 | 131 | 23 | 0.877/90<br><sub>z +0.69</sub> | 23.9%<br><sub>z +0.20</sub> | 38.2/90<br><sub>z +0.61</sub> | 0.69/90<br><sub>z −0.32</sub> | 21.9/90<br><sub>z +0.77</sub> |
| 6 | **Ciro Immobile** | 0.047 | 92 | 20 | 0.674/90<br><sub>z −0.59</sub> | 24.9%<br><sub>z +0.51</sub> | 40.8/90<br><sub>z +0.40</sub> | 0.82/90<br><sub>z +0.05</sub> | 26.4/90<br><sub>z +0.31</sub> |

Seasons used: Lewandowski (19/20, 21/22, 20/21) · Haaland (22/23, 20/21, 25/26) · Suárez (15/16, 16/17, 17/18) · Aubameyang (16/17, 17/18, 15/16) · Kane (25/26, 23/24, 17/18) · Immobile (19/20, 17/18, 21/22)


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
| 1 | **Lionel Messi** | 2.373 | 136 | 41 | 2.71/90<br><sub>z +2.54</sub> | 0.89/90<br><sub>z +3.03</sub> | 7.41/90<br><sub>z +1.23</sub> | 56.9/90<br><sub>z +2.82</sub> | 0.995/90<br><sub>z +1.43</sub> |
| 2 | **Antoine Griezmann** | 0.696 | 73 | 23 | 1.76/90<br><sub>z +0.44</sub> | 0.32/90<br><sub>z −0.31</sub> | 10.18/90<br><sub>z +2.96</sub> | 41.0/90<br><sub>z +1.18</sub> | 0.494/90<br><sub>z −1.73</sub> |
| 3 | **Mohamed Salah** | 0.678 | 105 | 51 | 2.19/90<br><sub>z +1.38</sub> | 0.56/90<br><sub>z +1.08</sub> | 4.92/90<br><sub>z −0.32</sub> | 31.8/90<br><sub>z +0.24</sub> | 0.676/90<br><sub>z −0.58</sub> |
| 4 | **Karim Benzema** | 0.360 | 99 | 30 | 1.69/90<br><sub>z +0.28</sub> | 0.35/90<br><sub>z −0.13</sub> | 6.89/90<br><sub>z +0.91</sub> | 37.0/90<br><sub>z +0.77</sub> | 0.807/90<br><sub>z +0.25</sub> |
| 5 | **Luis Suárez** | 0.244 | 105 | 46 | 1.70/90<br><sub>z +0.31</sub> | 0.54/90<br><sub>z +0.97</sub> | 4.29/90<br><sub>z −0.71</sub> | 28.6/90<br><sub>z −0.09</sub> | 0.851/90<br><sub>z +0.52</sub> |
| 6 | **Kylian Mbappé** | 0.239 | 115 | 22 | 1.96/90<br><sub>z +0.87</sub> | 0.38/90<br><sub>z +0.00</sub> | 4.52/90<br><sub>z −0.57</sub> | 31.8/90<br><sub>z +0.24</sub> | 0.832/90<br><sub>z +0.41</sub> |

Seasons used: Messi (18/19, 16/17, 17/18) · Griezmann (15/16, 23/24, 16/17) · Salah (17/18, 24/25, 21/22) · Benzema (21/22, 20/21, 15/16) · Suárez (15/16, 16/17, 17/18) · Mbappé (25/26, 24/25, 18/19)


## PRESSING FORWARD — Leads the press and wins the ball high

| # | metric | weight | why it is here |
|---|---|---|---|
| 1 | **Possession won in final third** | 5/15 | wins it high — the job |
| 2 | **Tackles + interceptions** | 4/15 | engages rather than shepherds |
| 3 | **Fouls committed** | 3/15 | the cost of pressing hard |
| 4 | **Non-penalty goals** | 2/15 | still has to score |

| # | player | score | goals | assists | Possession won in final third | Tackles + interceptions | Fouls committed | Non-penalty goals |
|---|---|---|---|---|---|---|---|---|
| 1 | **Robert Lewandowski** | 0.997 | 143 | 22 | 1.02/90<br><sub>z +1.94</sub> | 0.69/90<br><sub>z −0.18</sub> | 1.08/90<br><sub>z +0.59</sub> | 1.022/90<br><sub>z +1.60</sub> |
| 2 | **Alexandre Lacazette** | 0.711 | 76 | 11 | 0.30/90<br><sub>z −0.61</sub> | 1.50/90<br><sub>z +1.52</sub> | 1.89/90<br><sub>z +2.90</sub> | 0.627/90<br><sub>z −0.88</sub> |
| 3 | **Wissam Ben Yedder** | 0.321 | 64 | 18 | 0.99/90<br><sub>z +1.85</sub> | 0.85/90<br><sub>z +0.15</sub> | 0.61/90<br><sub>z −0.71</sub> | 0.512/90<br><sub>z −1.61</sub> |
| 4 | **Harry Kane** | 0.210 | 131 | 23 | 0.59/90<br><sub>z +0.44</sub> | 0.75/90<br><sub>z −0.05</sub> | 0.82/90<br><sub>z −0.14</sub> | 0.877/90<br><sub>z +0.69</sub> |
| 5 | **Antoine Griezmann** | 0.186 | 73 | 23 | 0.21/90<br><sub>z −0.93</sub> | 2.22/90<br><sub>z +3.00</sub> | 0.71/90<br><sub>z −0.44</sub> | 0.494/90<br><sub>z −1.73</sub> |
| 6 | **Erling Haaland** | 0.055 | 120 | 25 | 0.62/90<br><sub>z +0.53</sub> | 0.39/90<br><sub>z −0.80</sub> | 0.81/90<br><sub>z −0.15</sub> | 0.909/90<br><sub>z +0.89</sub> |

Seasons used: Lewandowski (19/20, 21/22, 20/21) · Lacazette (16/17, 22/23, 15/16) · Yedder (21/22, 20/21, 22/23) · Kane (25/26, 23/24, 17/18) · Griezmann (15/16, 23/24, 16/17) · Haaland (22/23, 20/21, 25/26)


## OVERALL — closest to doing all four jobs

The unweighted mean of a player's four role scores. Not a ranking of who is
best: it measures how close a player comes to doing every one of the four jobs,
and the roles pull against each other, so the mean is structurally capped.

| # | player | overall | target man | poacher | false nine | pressing | goals | assists |
|---|---|---|---|---|---|---|---|---|
| 1 | **Robert Lewandowski** | 0.580 | +0.876 | +0.869 | −0.423 | +0.997 | 143 | 22 |
| 2 | **Lionel Messi** | 0.263 | −0.617 | −0.734 | +2.373 | +0.031 | 136 | 41 |
| 3 | **Harry Kane** | 0.248 | +0.751 | +0.415 | −0.382 | +0.210 | 131 | 23 |
| 4 | **Luis Suárez** | 0.163 | −0.157 | +0.587 | +0.244 | −0.021 | 105 | 46 |
| 5 | **Erling Haaland** | 0.086 | +0.413 | +0.865 | −0.989 | +0.055 | 120 | 25 |
| 6 | **Alexandre Lacazette** | 0.072 | −0.088 | −0.072 | −0.265 | +0.711 | 76 | 11 |
| 7 | **Romelu Lukaku** | -0.054 | +0.997 | −0.207 | −0.561 | −0.445 | 76 | 19 |
| 8 | **Karim Benzema** | -0.056 | −0.065 | −0.153 | +0.360 | −0.366 | 99 | 30 |
| 9 | **Cristiano Ronaldo** | -0.061 | +0.722 | −0.264 | −0.096 | −0.608 | 129 | 34 |
| 10 | **Antoine Griezmann** | -0.076 | −0.052 | −1.133 | +0.696 | +0.186 | 73 | 23 |
| 11 | **Wissam Ben Yedder** | -0.128 | −0.386 | +0.035 | −0.484 | +0.321 | 64 | 18 |
| 12 | **Ciro Immobile** | -0.230 | −0.156 | +0.047 | −0.477 | −0.335 | 92 | 20 |
| 13 | **Pierre-Emerick Aubameyang** | -0.246 | +0.000 | +0.504 | −0.911 | −0.576 | 90 | 15 |
| 14 | **Kylian Mbappé** | -0.249 | −0.978 | −0.053 | +0.239 | −0.204 | 115 | 22 |
| 15 | **Mohamed Salah** | -0.311 | −1.260 | −0.706 | +0.678 | +0.044 | 105 | 51 |

## Where every player placed

| player | target man | poacher | false nine | pressing | lists reached |
|---|---|---|---|---|---|
| Robert Lewandowski | #2 | #1 | — | #1 | 3 |
| Lionel Messi | — | — | #1 | — | 1 |
| Harry Kane | #3 | #5 | — | #4 | 3 |
| Luis Suárez | — | #3 | #5 | — | 2 |
| Erling Haaland | #5 | #2 | — | #6 | 3 |
| Alexandre Lacazette | — | — | — | #2 | 1 |
| Romelu Lukaku | #1 | — | — | — | 1 |
| Karim Benzema | — | — | #4 | — | 1 |
| Cristiano Ronaldo | #4 | — | — | — | 1 |
| Antoine Griezmann | — | — | #2 | #5 | 2 |
| Wissam Ben Yedder | — | — | — | #3 | 1 |
| Ciro Immobile | — | #6 | — | — | 1 |
| Pierre-Emerick Aubameyang | #6 | #4 | — | — | 2 |
| Kylian Mbappé | — | — | #6 | — | 1 |
| Mohamed Salah | — | — | #3 | — | 1 |

Nobody reaches all four. Three players reach three.
