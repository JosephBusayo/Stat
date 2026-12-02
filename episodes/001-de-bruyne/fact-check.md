# Episode 001 — Fact-check report

Checked 2 December 2026. Every figure in the final script traces to a line below.
Where sources disagree, the script uses the one marked **USE** and the discrepancy is
noted on screen or in the description.

## Verified — safe to speak and show

| Claim | Status | Source |
|---|---|---|
| 422 appearances for Manchester City | ✅ | [Man City official legends page](https://www.mancity.com/mancitylegends/kevin-de-bruyne) — "Number of appearances: 422" |
| 108 goals for Manchester City | ✅ | Same |
| 6 Premier League titles, 1 Champions League | ✅ | Multiple; consistent across club and league sources |
| 2nd on the Premier League all-time assist list, behind Ryan Giggs (162) | ✅ | [ESPN](https://www.espn.com/soccer/story/_/id/44531707/kevin-de-bruyne-stunning-man-city-stats-assists-more) |
| **119** Premier League assists | ✅ **USE** | [Premier League official player page](https://www.premierleague.com/en/players/61366/kevin-de-bruyne/overview) — "Appearances 288 · Goals 72 · Assists 119". ESPN's 118 predates his final matches. |
| 830 chances created in the Premier League | ✅ | [Premier League](https://www.premierleague.com/en/news/4277915) — since Opta records began in 2003/04 only Cesc Fàbregas (846) has created more |
| 2019/20 Premier League: 13 goals, 20 assists, 35 appearances | ✅ | [Man City official](https://www.mancity.com/news/mens/man-city-players-stats-2019-20-63733439) |
| 20 assists equalled Thierry Henry's 2002/03 record | ✅ | [Premier League](https://www.premierleague.com/en/news/4615664/) |
| **136 chances created in 2019/20** | ✅ **USE** | [Premier League](https://www.premierleague.com/en/news/4615664/) — describing Fernandes's 2025/26 total as the most in Europe's big five leagues "since De Bruyne's 136 in 2019/20". StatMuse reports 134; see discrepancies. |
| Premier League Player of the Season 2019/20 | ✅ | [Man City official](https://www.mancity.com/news/mens/man-city-players-stats-2019-20-63733439) |
| PFA Players' Player of the Year 2019/20 (and retained the following season) | ✅ | [SI](https://www.si.com/soccer/2020/09/08/kevin-de-bruyne-pfa-player-year-manchester-city), [The National](https://www.thenationalnews.com/sport/football/manchester-city-s-kevin-de-bruyne-wins-pfa-player-of-the-year-award-1.1236226) |
| Manchester City won the 2019/20 EFL (Carabao) Cup, beating Aston Villa 2–1 at Wembley on 1 March 2020 | ✅ | [Wikipedia: 2020 EFL Cup final](https://en.wikipedia.org/wiki/2020_EFL_Cup_final), [CBS](https://www.cbssports.com/soccer/news/manchester-city-vs-aston-villa-score-pep-guardiola-man-city-secure-third-consecutive-efl-cup-title/) |
| Joined Napoli after ten seasons at City; announced 12 June 2025 | ✅ | [Opta via SSC Napoli](https://sscnapoli.it/en/opta-special-la-carriera-e-i-numeri-di-kdb/) |

## Corrections to the reference script

**1. The 20-assist record no longer stands.** The reference says "tying Thierry Henry's
single-season record *at the time*", which is literally true but leaves the story half-told.
**Bruno Fernandes finished 2025/26 with 21**, breaking a record that had stood jointly since
2002/03 ([ESPN](https://www.espn.com/soccer/story/_/id/48862153/), [Premier League](https://www.premierleague.com/en/news/4615664/),
[Man Utd](https://www.manutd.com/en/news/bruno-fernandes-breaks-all-time-premier-league-assist-record-at-brighton)).
This is an upgrade, not just a fix: "the record stood for six more years before anyone beat it"
is a stronger line than "he equalled a record", and it gives the episode a natural visual —
three bars, one of them finally taller.

**2. 177 assists for City is contested — the script uses ~170.** Opta puts his City
involvement at **170** ([SSC Napoli](https://sscnapoli.it/en/opta-special-la-carriera-e-i-numeri-di-kdb/));
Squawka and others say 177; The Analyst and the Premier League both published **169 in 413
appearances** around the departure announcement, before his final games. The script says
"more than a hundred and seventy" and the graphic reads **170**, sourced to Opta, which is the
same provider as the 422/108 figures. Mixing 422 appearances with a 177 from a different
provider would be exactly the inconsistency the brief warns about.

**3. "Well over 800 senior appearances and 200+ career goals" — removed.** Not verifiable.
Aggregators ranged from 661 appearances/176 goals (FootyStats) to 818/205 (Football Database,
last updated roughly two years ago and inflated), with Sportpremi at 667/162. That is a
160-appearance spread. The script replaces it with the club-by-club line, which is solid.

**4. "Over 125 caps for Belgium" — softened.** One source gives **117 caps and 36 goals as of
June 2026**; I could not confirm it against a second. The script says "more than a hundred
caps for Belgium", which every source supports, and the graphic shows no number.

**5. ~~"33 big chances" in 2019/20 — removed.~~ RESTORED — the reference script was right.**
Originally cut as unsourced. SportsAPIPro returns `bigChancesCreated: 33` for De Bruyne's
2019/20 Premier League season, so it is now in the script and on screen, credited to that
provider. It remains a provider-defined metric, which is why the narration defines it in plain
words — "a clear sight of goal" — the moment it is used.

**6. "16 goals and 22 assists in 48 games" across all competitions — removed from the
spoken script.** The only source found is a user-edited fan wiki. Your Part 3 example uses
these as the hero numbers, so this one matters: the script instead leads with the Premier
League line — **13 goals, 20 assists, 136 chances, 35 appearances** — which is confirmed by
Manchester City and the Premier League, is a cleaner claim, and keeps every number on screen
from one competition. If you want the all-competitions totals back, they need a source such
as the club's own season review or Opta, and I'll restore them.

## Added from SportsAPIPro (verified against the live API, 2 Dec 2026)

De Bruyne, Premier League 2019/20, endpoint
`/v2/football/api/players/70996/tournament/17/season/23776/statistics`:

| Figure | Value | On screen |
|---|---|---|
| Big chances created | **33** | yes |
| Passes completed | **81.5%** of **1,907** | yes, as 81% |
| Accurate long balls | **121** at **72.0%** | yes |
| Minutes played | 2,798 | footer |
| Appearances / starts | 35 / 32 | footer |
| Key passes | 137 | **deliberately not used** — see below |
| Goals / assists | 13 / 20 | already verified independently |

The goals and assists match the Premier League and Manchester City figures exactly, which is
the best available check on the rest of the line.

**Why 137 key passes is not in the episode.** It is one event away from the 136 chances created
already on screen from Opta via the Premier League. They are the same concept from two
providers. Showing both would imply a distinction that does not exist; showing 137 in place of
136 would break the like-for-like comparison with Fernandes, which uses the Premier League's
own figures. So 136 stays, and the creation beat uses metrics that add something new instead.

## Provider discrepancies, stated plainly

- **Chances created 2019/20: 136 (Opta, via the Premier League) vs 134 (StatMuse).**
  Providers differ on what counts as a chance and on re-reviewed match data. The script uses
  **136**, credits the Premier League on screen, and uses the same provider for the Fernandes
  comparison so the three bars are like-for-like.
- **City assists: 169 / 170 / 177** — see correction 2.
- Rule for the rest of the episode: one provider per comparison. A bar chart never mixes
  Opta figures with StatMuse or FBref figures, and the provider is named in the footer.

## Still blocked — the two top-five lists

**I cannot name the ten comparison players.** Doing it honestly requires per-90 output,
minutes, positions and season history across the Big Five leagues and Europe, and no source
available to this project supplies that:

- football-data.org's free tier returns the current season only, goals only, no minutes and
  no positions — tested against a live token.
- FBref blocks this environment and its terms restrict bulk collection and commercial reuse.
- Understat is blocked and covers neither cups nor a full career span.

Picking five names from memory and attaching plausible-looking numbers would be inventing
statistics. The script therefore scaffolds both lists with the shot structure, timings and
graphics ready, and the names left empty. **An API-Football key unblocks them**; the
remaining build is then roughly one working session.
