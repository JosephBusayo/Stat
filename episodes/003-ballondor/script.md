# Episode 003 — Who wins the Ballon d'Or if Messi and Ronaldo never existed?

**Tier:** mostly **2 (Documented)** under `model/formats.md`, with exactly one
Tier 4 moment (2020) which is labelled on screen as the host's call.

**Status:** Script complete and verified. Narration is `video/narration-ep3.json`
(30 lines, ~1,090 words, ~6m15s at 175 wpm). Every factual line is checked by
`node video/claims-ep3.mjs`, which passes 29 of 29 with no unverified claims.
Figures live in `data/documented/ballondor-seasons.json`, each with its source
URL and the date it was read.

**Ready to record.** Nothing is blocked: this episode needs no API quota at all.

---

## The method, stated once on screen

We took the published Ballon d'Or voting results from 2008 — the first year
either man won it — through 2026, and removed two names. The pick for each year
is **the highest-placed player who is neither Messi nor Ronaldo.**

Two honest edges, both said out loud:

1. **This is "the voters' next choice", not "who would have won."** Voters rank
   a ballot. With two names absent, lower preferences would have shifted in ways
   a published result cannot show. The narrower claim is the true one.
2. **Five years need no counterfactual at all** — 2018, 2022, 2024, 2025 and
   2026 were not won by either man. Those are the control group, and the episode
   treats them as a beat rather than hiding them.
3. **2020 was never awarded.** There is no next-placed player, so there is no
   documented answer. That year is the owner's call and is labelled as such.

**The basis of the award changed.** Through 2021 the Ballon d'Or was decided on
the *calendar year*; from 2022 it is decided on the *season*. Where a pick's
case rests on a season straddling two calendar years, the script says which
season it is talking about rather than blurring it.

---

## Scene 1 — Opening (sourced; final)

> Lionel Messi and Cristiano Ronaldo are two of the greatest players ever to
> touch a football.
>
> Between them: **thirteen Ballon d'Ors**. **Nine Champions Leagues**. **Twenty
> league titles**. **Two hundred and sixty-nine Champions League goals**. **Two
> hundred and seventy-two** for their countries. **More than nineteen hundred
> goals** in total. And one World Cup — Messi's, in 2022.
>
> For fifteen years they did not just win the Ballon d'Or. They occupied it.
> And the question nobody ever gets to ask is simple: who was standing behind
> them?
>
> So we went back to 2008, the first year either of them won it, and for every
> year since we took the published voting results and took two names out. Not a
> simulation. Not a guess. The players the voters actually ranked behind them.
>
> One thing before we start, and it matters. Voters rank a ballot. With two
> names gone, lower preferences would have moved in ways the published result
> cannot show. So this is not who *would* have won. It is the voters' next
> choice. A smaller claim — and a true one.

Every figure above is verbatim from `data/documented/the-two.json`.

**Combined assists is cut.** It was in the brief, and it is the one requested
number the sources will not support: Messi's own total conflicts across pages
(428, "over 420", 405) and Ronaldo's has not been found. An invented or
hand-picked assists figure in the first thirty seconds would undercut every
real number in the nineteen years that follow.

---

## Scene 2 — The year-by-year run

Each year is one card: **year · the pick · club · the stat · what he won.**

| Year | The pick | Club | Placed | The stat | Won that year |
|---|---|---|---|---|---|
| 2008 | Fernando Torres | Liverpool | 3rd | 33 goals | Euro 2008 (Spain) |
| 2009 | Xavi | Barcelona | 3rd | 10 goals, 28 assists | La Liga, Copa del Rey, UEFA Champions League |
| 2010 | Andrés Iniesta | Barcelona | 2nd | 1 goal | La Liga, World Cup 2010 (Spain) |
| 2011 | Xavi | Barcelona | 3rd | 5 goals | La Liga, UEFA Champions League |
| 2012 | Andrés Iniesta | Barcelona | 3rd | 8 goals | Copa del Rey, Euro 2012 (Spain) |
| 2013 | Franck Ribéry | Bayern Munich | 3rd | 11 goal | Bundesliga, DFB-Pokal, UEFA Champions League |
| 2014 | Manuel Neuer | Bayern Munich | 3rd | 0 — a goalkeeper | Bundesliga, DFB-Pokal, World Cup 2014 (Germany) |
| 2015 | Neymar | Barcelona | 3rd | 39 goals | La Liga, Copa del Rey, UEFA Champions League |
| 2016 | Antoine Griezmann | Atlético Madrid | 3rd | 32 goals | **nothing** |
| 2017 | Neymar | Barcelona, then Paris Saint-Germain | 3rd | 20 goals | Copa del Rey |
| 2018 | Luka Modrić | Real Madrid | **won it** | 2 goals | UEFA Champions League, FIFA Club World Cup, World Cup final (Croatia) |
| 2019 | Virgil van Dijk | Liverpool | 2nd | 6 goals | UEFA Champions League |
| 2020 | Robert Lewandowski | Bayern Munich | **no vote** | 55 goals | Bundesliga, DFB-Pokal, UEFA Champions League |
| 2021 | Robert Lewandowski | Bayern Munich | 2nd | 48 goals | Bundesliga |
| 2022 | Karim Benzema | Real Madrid | **won it** | 44 goals | La Liga, UEFA Champions League |
| 2023 | Erling Haaland | Manchester City | 2nd | 52 goals | Premier League, FA Cup, UEFA Champions League |
| 2024 | Rodri | Manchester City | **won it** | 9 goals | Premier League, Euro 2024 (Spain) |
| 2025 | Ousmane Dembélé | Paris Saint-Germain | **won it** | 35 goals, 15 assists | Ligue 1, Coupe de France, UEFA Champions League |
| 2026 | Harry Kane | Bayern Munich | **won it** | 61 goal | Bundesliga, DFB-Pokal |

### The beats that carry the episode

- **Xavi and Iniesta take four of the first five years between them.** Remove two
  forwards and the award does not go to another forward — it goes to the
  midfield that was already beating everyone. That is the episode's first real
  finding, and it falls straight out of the published results.
- **2019 is the single cruellest number in the episode.** Messi 686 points, van
  Dijk 679. **Seven points.** Verbatim from the 2019 Ballon d'Or page.
- **2022 is the hardest control year.** Messi was *not nominated*; Ronaldo
  finished 20th on **zero points**. Both verbatim.
- **2024 and 2025: neither man appears among the thirty nominees.** Not "outside
  the top ten" — outside the published list entirely. Say it that precisely.
- **2026: Messi is still fifth in the world**, on 612 points, at Inter Miami,
  while Kane wins it on 1,055.

### Scene 2a — The control years, stated as a block

The brief asks for these explicitly, and they are the honest spine of the whole
idea: five of the nineteen years need no counterfactual, because the voters had
already moved on.

> Five times in nineteen years we do not have to take anyone out, because
> neither man won. 2018: Modrić. 2022: Benzema. 2024: Rodri. 2025: Dembélé.
> 2026: Kane. And in those years the two of them were not just beaten — in 2022
> Messi was not even nominated, and Ronaldo finished twentieth on nothing. In
> 2024 and 2025 neither of them made the list of thirty at all.

---

## Scene 3 — 2020, and the one opinion in the episode

2020 had no vote. So this is the only year with no documented answer, and it is
handled differently on screen: different card treatment, said aloud as the
host's call, and **no voting figure of any kind**, because there is none.

> 2020 is the one year we cannot answer with a result, because there was no
> result — the pandemic cancelled the award. So this one is mine, not the
> voters'. It is Lewandowski, and I do not think it is close. `[STAT]`
>
> And there is one fact behind it. With no Ballon d'Or that year, the sport's
> other global individual award, FIFA's The Best, went to him.

That last line is the load-bearing one: it lets an opinion rest on a documented
fact without dressing the opinion up as a placing. FIFA The Best 2020 to
Lewandowski is verified in `data/documented/ballondor.json`.

---

## Scene 4 — What the nineteen years add up to

Written once the table is filled. The shape of the finding is already visible
and is not a guess — it is a count off the completed table:

- how many different players win the counterfactual,
- how many are *not* forwards, which is the surprise,
- and the run of years where the same two or three names keep reappearing.

No projected figures. No "Xavi would have had four". The count of what the
voters actually did is the whole payoff, and it is strong enough on its own.

---

## Pictures

All nineteen entries need a face. Seventeen distinct players, every one
confirmed freely licensed via its Wikipedia infobox — list and licences in
`data/documented/ballondor-photos.json`, with two decisions flagged for the
owner (kit/era mismatch on some, and share-alike attribution terms).


---

## What the research actually changed

Four things came back different from what was assumed, and all four are in the
script as corrected rather than as briefed:

1. **Kane's "73 goals for club and country" is not supportable.** That figure
   came off the 2026 Ballon d'Or page. Kane's own article never states it: it
   gives **61** for the Bayern season, and England calendar-year rows of 9 for
   2025 and 15 for 2026, which cannot be added into a season total without doing
   arithmetic no page does. The script says 61 and calls it his Bayern season.

2. **Combined assists is cut from the opening.** It was in the brief. Messi's
   own total conflicts across three pages (428, "over 420", 405) and Ronaldo's
   is not published anywhere reached. Nothing replaces it; the opening is strong
   without it.

3. **Assists cannot be the per-year stat at all.** Not one of the fifteen player
   career tables has an assists column. Assists exist for exactly two entries —
   Xavi 2008-09 and Dembélé 2024-25 — because the prose happens to state them.
   So the per-year stat is goals, trophies and that year's individual award, and
   the two assists figures are a bonus where they exist rather than a column the
   episode pretends to have.

4. **Dembélé's own page disagrees with itself**: the career table says 35 goals
   in 53 games, the lead says 33 in 49. The script uses the table figure, as it
   does for all nineteen entries, and the discrepancy is recorded.

Two figures were deliberately left off screen despite being available, because
they belong to the wrong season and would have been quietly wrong:
**Neuer's 21 clean sheets** (that is 2015-16, not 2013-14) and **Rodri's 91.8%
pass completion** (2021-22, not 2023-24). Both are the exact shape of error that
has reached a finished cut on this channel before — a true number attached to
the wrong year.

## The payoff, counted rather than asserted

Recomputed by `claims-ep3.mjs` on every run, so the script cannot drift from it:

- **19 years, 15 different players.**
- **8 of the 19 do not go to a forward** — a goalkeeper, a centre-back, a
  holding midfielder, and two of the finest passers who ever played. Take the
  two greatest goalscorers out of football and the award does not move to the
  next goalscorer.
- **6 of the 19 go to a Barcelona player.** Remove Messi and it largely goes to
  the man standing next to him.
- **10 of the 19 picks won the Champions League that season.** These are not
  consolation picks.
- **Exactly one pick won nothing at all**: Griezmann in 2016, who lost the
  Champions League final and the Euros final in the same summer.

## Still to confirm with the owner

- **The intro recording.** The owner said they would record the opener
  themselves. Lines `s01-open` through `s05-caveat` are the opener; if they are
  recorded in the owner's own voice, Kokoro records only from `y2008` onward and
  the scene structure needs a held frame over the opening.
- **Thumbnail.** No idea supplied yet, and three variants is no longer the
  default. The obvious candidate is a grid of the nineteen faces with Messi and
  Ronaldo struck out, but that is a guess, not a brief.
- **Picture decisions**: kit/era mismatches on some photographs, and the
  share-alike attribution terms on others. Listed in
  `data/documented/ballondor-photos.json`.
