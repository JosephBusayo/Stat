# Episode 014: nine goalkeepers of one era

2m35s vertical Short. Delivered 2026-12-30.

## The nine, and the two held back

Casillas, Buffon, Petr Cech, Dida, Julio Cesar, Edwin van der Sar, Victor
Valdes, Jens Lehmann, Pepe Reina.

**Honourable mentions: Lehmann and Reina.** Lehmann has one Bundesliga, one
Premier League and one UEFA Cup, no Champions League, and nothing won with
Germany across three major finals. Reina has no domestic league title stated
anywhere on his page, no Champions League, and his World Cup and two Euros came
as the squad keeper behind Casillas, with one appearance in the Euro 2008 run.
They also hold the two lowest Champions League clean sheet floors of the nine,
18 and 23, and the two lowest save floors, 99 and 150.

**Buffon also has zero Champions Leagues and is NOT an honourable mention.** Ten
Serie A titles, a World Cup, five IFFHS awards and three era rankings at number
one. Zero Champions Leagues is not the criterion; total honours and peak
recognition are.

Each mention keeps what he genuinely holds on screen: Lehmann's 853 minutes,
which is a Champions League record, and Reina's three Golden Gloves in a row
with 20, 19 and 18 clean sheets. An honourable mention is a credit.

## What it compares them on

Peak season in Europe, clean sheets, Champions Leagues, international honours,
then a verdict. All from the Champions League, which is the one competition all
nine played in and where the provider's deep data starts in 03/04 rather than
15/16.

## Two name collisions, caught at research stage

`Julio Cesar` of AEK Athens and `Marek Cech` of Viktoria Plzen are DIFFERENT
players who appear in the same cached lists. Both would have been swept into the
totals by a name match. Every figure is matched on player ID and filtered by
club. Same fault as Mariusz Lewandowski in episode 011 and Xabi Alonso in 008,
caught before a figure this time rather than after.

## The floor problem, and where it does and does not apply

The provider censors its lists at the top 50 per category per season.

- A **sum across seasons** is a FLOOR: a season the keeper did not place in is
  missing. The clean sheet totals, 43, 43, 41, 40, are floors and the episode
  says so out loud: "those are floors, nobody counted the nights they were not
  on the list."
- A **single season** figure is COMPLETE, because absence means he did not place
  that season at all, not that the count was partial. So Cech's 58 saves in
  2011/12 and Dida's 51 in 2004/05 are stated flat.

That distinction is the difference between a caveat the episode needs and a
caveat that would make true numbers sound doubtful.

## Pictures

Six of nine. Buffon and Casillas carried over from episode 007; Dida, Julio
Cesar, Lehmann and Reina supplied by the owner.

**Cech, van der Sar and Valdes have no photograph.** Commons refused this
address on every attempt, as it did for episode 009. Their beats run on type and
numbers rather than a borrowed face. If the owner can supply those three, the
peak season and clean sheet scenes would take them.

Lehmann and Reina are the two smallest files at 250px wide, and are also the two
honourable mentions, so they sit in the smallest frames. Luck rather than
planning, but it is why nothing here is full bleed.

## Checks

31 claim lines, 10 editorial, 0 problems. 22 deliberate errors fed to the
checker, all 22 caught.

Two of my own checks were faulty on first writing and were repaired:

- The verdict said "Most clean sheets: Casillas" when he is LEVEL with Valdes on
  43, contradicting a line the episode had delivered a minute earlier. The check
  passed it because it only asked whether Casillas was among the leaders, which
  is true in a tie. It now counts the leaders and requires the sentence to match
  how many there are. The script line was corrected to say they are level.
- A check tested that the record did NOT contain a phrase, which passes
  trivially and proves nothing. It now tests the clause the claim rests on.

A third lesson, from the negative tests rather than the checker: three mutations
silently failed to apply because they targeted lowercase text in a sentence that
begins with a capital. A negative test that does not mutate reports a pass and
proves nothing, so each mutation is now asserted to have changed the line.

## Resolved, not a conflict

Lehmann's article appears to contradict itself on his clean sheet run, eight in
the lead against ten in the body. Reading the full passage resolves it: TEN is
Arsenal's team record for consecutive Champions League clean sheets, EIGHT full
matches and 853 minutes are Lehmann's own. Two different subjects. The passage
also says the 853 minutes overtook the individual record set by Edwin van der
Sar, so two of these nine are directly linked, and that is in the episode.

---

# Rebuild, 2026-12-30: two rankings

The first cut compared the seven on four measures and gave one verdict. The
owner asked for something else: rank them, each man with his own screen time and
his own accolades, peak for peak and then whole career, with the top two named as
a debate rather than slid past.

## The two lists

**Peak, best single season first.** Cech 2004-05, van der Sar 2008-09, Buffon
2015-16, Casillas 2007-08, Julio Cesar 2009-10, Dida 2003-04, Valdes 2010-11.

Cech is first because his 24 clean sheets is STILL the Premier League record
twenty years on, and it is a whole season rather than one run. Van der Sar second
on a world record of 1311 minutes. Buffon third on a Serie A record of 974.

**Career.** Casillas, Buffon, Cech, Valdes, van der Sar, Julio Cesar, Dida.

Casillas first: he won the one thing Buffon never did, three times, and he was
Spain's keeper for a World Cup and two Euros. Buffon second on ten league titles
and three era rankings at number one, with the one hole. Cech third on records
that still stand. Valdes fourth DESPITE three Champions Leagues, because they
came in the best club side any of them played in and he won twenty caps.

Cech is the only man who moves between the lists, peak one and career three, so
the owner's "this time around I am going with" line belongs to him and to nobody
else. The checker enforces that.

## Peak seasons had to be researched one by one

These are DOMESTIC figures and our provider has only European data for this era,
so every one is a published record read from the player's own article:

- Cech 2004-05: 24 clean sheets, 1025 minutes unbeaten, Golden Glove, the title.
- van der Sar 2008-09: 1311 minutes, a WORLD record, 21 clean sheets, the title.
- Buffon 2015-16: 974 minutes, a SERIE A record. Dated by the run's end, a
  Belotti penalty on 20 March 2016.
- Casillas 2007-08: 32 conceded in 36, the Zamora, Real Madrid's 31st title.
- Julio Cesar 2009-10: the treble, Serie A and UEFA Club Goalkeeper of the Year.
- Dida 2003-04: 16 clean sheets, 25 conceded in 36, Serie A.
- Valdes 2010-11: the Zamora, La Liga and the Champions League.

The 974 and the 1311 are NOT the same kind of record and the script must not say
they are. A check fails any line that calls Buffon's a world record.

## Three figures held out

- **Buffon's Serie A Goalkeeper of the Year count.** Episode 007 shipped 13; the
  page now reads "a record twelve times". Unresolved, so no count goes on screen.
- **Casillas's 177 Champions League appearances.** Verbatim as "the most", but a
  summary of the same page qualifies it "behind Cristiano Ronaldo". A record that
  may already have been passed is not worth it.
- **Julio Cesar's clean sheets.** A figure of 17 was reported for 2009-10 in a
  summary, and the SAME 17 is verbatim for a DIFFERENT season, 2007-08. Two
  seasons, one number, one of them unverified. No clean sheet figure for him.

## My own script contained a false line

It read "a World Cup and two Euros, and he started every one". Taken with the
sentence's own opening, "Three Champions Leagues", that claims he started those
too, and he did not: he came on as a substitute in the 2002 final for the injured
Cesar Sanchez. It now says "and he was Spain's keeper for all three", which is
what the argument actually rests on, and a check rejects the old wording.

## Checks

31 claim lines, 4 editorial, 0 problems. 23 deliberate errors, all 23 caught, 0
broken tests.

**Three holes in the checker were found by the negative tests**, and two shared
one cause. A reveal check was written as `A && B || C`, and && binds tighter than
||, so the whole thing collapsed to C whenever C held. C compared
`indexOf("twenty")`, which is -1 when a season is spoken as "two thousand and",
and -1 compares as earliest, so C was true for four of the seven reveals and
those checks passed unconditionally. It let through both a reveal that named the
man before the season and a reveal that spoke the wrong rank. The ordering test
is now a named helper that discards absent markers instead of comparing -1.

The third: the Reina figures live only on the card now, and the check banned them
from the voice with `/20|19|18/`. "Twenty, nineteen, eighteen" sailed past it. It
tests digits AND words.

## A layout trap worth writing down

`Photo` takes `x` as the panel's CENTRE but `y` as its BOTTOM edge: the div is
placed at `top: y - h`. Treating y as the centre, which is what every other
component in the kit uses, puts the photograph half its own height too high. It
laid four portraits straight across the player's name, and in the montage it read
as a design choice rather than a bug. Found by looking at a full size frame.

`photoBottom(centre, h)` is now in the kit with the explanation above it.
