
## The provider pass, 2026-12-05

The owner's note on the first cut was the right one: *"The numbers doesn't make
it look like these guys we're worth the Ballon d'Or."* And it was true. A card
reading **"Iniesta — 1 goal"** or **"Modrić — 2 goals"** does not argue that the
man was the best player in the world; it argues the opposite. Eight of the
nineteen picks are not forwards, and they were being described with a forward's
only statistic.

Thirteen per-player season rows were fetched (13 of the day's 100 requests) and
every thin year was given a figure that speaks to what the player actually did.
The route that made it possible is the per-competition era boundary already
recorded in CLAUDE.md: **domestic deep data starts 2015/16, but the Champions
League carries it from 2003/04.** So Xavi's, Iniesta's, Ribéry's and Neuer's
2008–2014 *European* seasons are fully measurable even though their league
seasons of the same year return five fields. That is why those four are quoted
on Europe and the modern picks on their leagues.

What came back, and what it changed:

| Year | Was | Now |
|---|---|---|
| 2008 | 33 goals | 24 in the Premier League — **and only Ronaldo scored more** |
| 2009 | 10 goals, 28 assists | Most assists in La Liga, and **the best-rated player in the Champions League — ahead of Messi** |
| 2010 | 1 goal | 1 goal, provider-confirmed, then the 116th-minute World Cup winner |
| 2011 | 5 goals | **1,244 completed passes in Europe — more than any other player** |
| 2012 | 8 goals | 9 league assists, 90% passing in Europe |
| 2014 | "zero goals, obviously" | 31 saves, 4 clean sheets, a penalty saved, **25 runs out of his box and 25 successful** |
| 2017 | 20 goals | **94 key passes and 168 dribbles — most of each in Spain** |
| 2018 | 2 goals | 2 goals, **1,390 passes at 90%** |
| 2019 | "European champion" | **Not dribbled past once in 38 league games.** 181 headers won, 20 clean sheets |
| 2024 | 9 goals | **Highest match rating in the Premier League; 3,359 passes at 92.5%, more than anyone** |
| 2026 | 61 goals | 61 goals, 36 in the league, **a goal every 66 minutes** |

**The 2019 figure is the one worth keeping.** `dribbledPast: 0` over 3,385
minutes is not a rounded number or a derived rate — it is a count the provider
returns, and it is the whole argument for van Dijk in one field. The claims
register now asserts it directly, so if that field ever stops being zero the
check fails rather than the line quietly becoming false.

### Two places the data was wrong, and what was done about it

Neither of these is a reason to distrust the provider; both are reasons the
claims register exists.

1. **Ribéry's 2012-13 Bundesliga assists return `0`.** He is credited by
   Wikipedia as the league's top assist provider that season. Pre-2015/16
   domestic assists are unreliable, so the documented honour stands and **no
   assist figure goes on screen for 2013.** The register enforces that: a line
   with `N assists` in it fails.
2. **Xavi's 2008-09 league assists are 20 published and 22 from the provider.**
   Both agree he led La Liga. Rather than pick a winner between two sources, the
   line carries the 28 overall (single-sourced and unambiguous) and the rank
   without a number. The register fails the line if either 20 or 22 appears.

### The rule that had to change

The register used to require every year card to show the pick's goal total.
That rule is what made a goalkeeper's card say "zero goals" and a centre-back's
card lead with six. It has been replaced with the thing it was actually for:
**every year card must carry at least one figure traceable to the data** — the
goal total for forwards, a named provider metric for everyone else, with the
exact figure asserted against the API return in `PROVIDER_FIGURES`. Six years
now lead with a metric instead of a goal count. None of them is unchecked.
