# Episode 003 — Who wins the Ballon d'Or if Messi and Ronaldo never existed?

**Tier:** mostly **2 (Documented)** under `model/formats.md`, with exactly one
Tier 4 moment (2020) which is labelled on screen as the host's call.

**Status:** DRAFT. The opening is final and fully sourced. Per-year performance
figures are being read off the player articles; slots marked `[STAT]` are not
yet filled and **no number goes on screen until it is**.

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

| Year | The pick | Club | Placed | Stat | Won that year |
|---|---|---|---|---|---|
| 2008 | Fernando Torres | Liverpool | 3rd | `[STAT]` | `[STAT]` |
| 2009 | Xavi | Barcelona | 3rd | `[STAT]` | `[STAT]` |
| 2010 | Andrés Iniesta | Barcelona | 2nd | `[STAT]` | `[STAT]` |
| 2011 | Xavi | Barcelona | 3rd | `[STAT]` | `[STAT]` |
| 2012 | Andrés Iniesta | Barcelona | 3rd | `[STAT]` | `[STAT]` |
| 2013 | Franck Ribéry | Bayern Munich | 3rd | `[STAT]` | `[STAT]` |
| 2014 | Manuel Neuer | Bayern Munich | 3rd | `[STAT]` | `[STAT]` |
| 2015 | Neymar | Barcelona | 3rd | `[STAT]` | `[STAT]` |
| 2016 | Antoine Griezmann | Atlético Madrid | 3rd | `[STAT]` | `[STAT]` |
| 2017 | Neymar | Paris Saint-Germain | 3rd | `[STAT]` | `[STAT]` |
| 2018 | Luka Modrić | Real Madrid | **won it** | `[STAT]` | `[STAT]` |
| 2019 | Virgil van Dijk | Liverpool | 2nd | `[STAT]` | `[STAT]` |
| 2020 | Robert Lewandowski | Bayern Munich | **no vote** | `[STAT]` | `[STAT]` |
| 2021 | Robert Lewandowski | Bayern Munich | 2nd | `[STAT]` | `[STAT]` |
| 2022 | Karim Benzema | Real Madrid | **won it** | `[STAT]` | `[STAT]` |
| 2023 | Erling Haaland | Manchester City | 2nd | `[STAT]` | `[STAT]` |
| 2024 | Rodri | Manchester City | **won it** | `[STAT]` | `[STAT]` |
| 2025 | Ousmane Dembélé | Paris Saint-Germain | **won it** | `[STAT]` | `[STAT]` |
| 2026 | Harry Kane | Bayern Munich | **won it** | `[STAT]` | `[STAT]` |

### Beats already sourced and ready to write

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

