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

---

# Third cut, 2026-12-30: top five, and the career ranked on record

Three changes the owner asked for, plus a licence problem in a supplied image.

## 1. Stat lines now say what they mean

"32 conceded in 36" told a viewer nothing, and the card did not explain it
either. Every count names its unit now, in the voice AND on the card:

- "He let in just thirty two goals in thirty six games." / ONLY 32 GOALS LET IN
- "Sixteen clean sheets, and only twenty five goals conceded in the whole
  league season." / 16 CLEAN SHEETS, ONLY 25 GOALS LET IN
- "Jens Lehmann, eight hundred and fifty three minutes in Europe without
  letting a goal in."

A sweep in the checker now fails any line with a bare count and no noun.

## 2. Top five, four honourable mentions

Was seven ranked and two held back. Now five ranked and four held back, on one
card, as the owner asked.

**Mentions: Lehmann, Reina, Julio Cesar, Valdes.** He named the first three and
left the fourth to me. Julio Cesar, because Dida has two Champions Leagues to his
one and the higher European clean sheet floor, 24 to 21.

**Valdes is a mention by the owner's call even though his European clean sheet
floor, 43, is joint highest of all nine.** The episode does not hide it: his
line is the five Zamora trophies.

Window is 2000 to 2015, the owner's. Every one of the nine peaked inside it.

## 3. The career list is ranked on record, not trophies

Owner's rule: where the gap in record is large and the gap in trophies small, the
record wins; where the record is level, trophies decide.

Primary measure is Champions League clean sheets, the one competition all five
played and the only like for like figure we hold for the era:
Casillas 43, Cech 41, Buffon 40, van der Sar 28, Dida 24.

**Applying the rule swaps Buffon and Cech.** Under the old trophies first order
Buffon was second. He is third now, and the episode says why out loud rather
than quietly keeping the old order, which makes it the best beat in the cut: the
most decorated man here is third because this ranking is not about trophies.

41 to 40 is noise on a floor and settles nothing by itself. Cech is second on the
REST of the record: 202 Premier League clean sheets, the all time record, and 24
in one season, also the record.

**These totals are floors** and the episode now RANKS on them, so saying so
matters more rather than less. It is said in plain words, not the word floor:
"And the European numbers are at least this many."

## 4. A supplied photograph could not be used

The Petr Cech image carries a **dreamstime.com watermark tiled across the frame**.
It is an unlicensed stock preview. Cropping around a watermark is evading the
licence rather than clearing it, so the file is set aside in
`episodes/014-keepers/rejected/` and both of Cech's cards run on his figures: 24
on the peak card and 202 on the career card. It suits him. His case IS the
records.

**van der Sar and Valdes are clean** and both are in. That takes us to eight of
nine.

One thing recorded rather than fixed: van der Sar's photograph is a Manchester
United shirt with the AON sponsor, which dates it to 2010 or later, while his
peak card names 2008-09, when United wore AIG. It is a portrait of the man at the
right club, not a picture of that season, and no caption claims otherwise, but it
is written down so nobody later writes a caption that would make it false.

## 5. Faces were being cropped off

`objectFit: cover` crops to the CENTRE, so any source narrower than its panel
loses the top of the head. It beheaded Lehmann. `Photo` now takes `pos` and
defaults to "50% 18%", which biases the crop to where faces actually are.

Panels are also bigger throughout, which is what the owner asked for: peak cards
520x660, career cards 480x610, mentions 310x390.

## Checks

27 claim lines, 2 editorial, 0 problems. 24 deliberate errors, all 24 caught, 0
broken tests.

**Two check bugs, both found before recording.** The pooled clean sheet floors are
keyed by full name with accents under `provider.per_player`, not by slug, so four
checks were reading `undefined` and would have passed on anything. And I wrote the
rank reversal AGAIN: `career[0]` is number ONE, not number five, so every career
reveal check was matched against the wrong scene. That is the second time in two
days, which is why the line now carries a comment saying which end the list starts.

One layout collision: the rank burst at x=760 landed on a full width caption under
the figure. Size the text to the burst, not the burst to the text.

2163 characters spent, 1666 remaining.

---

# Fourth cut, 2026-12-31: the owner's career order, and stats that read as strong

Four things, and one of them exposed a check that was never running.

## 1. Casillas's peak card read weaker than the cards below it

Owner: "conceding 32 goals in 36 games for 2007/2008 Casillas is not a good look."

He is right, and the fault was mine. The figure had no comparison attached, so a
number that is actually the best in the division read like an ordinary one next
to "sixteen clean sheets".

It IS the Zamora Trophy. So the line now says what that means:

  "He let in just thirty two goals in thirty six games. The best record of any
   goalkeeper in Spain, and Real Madrid won the league."

**"Best record", not "fewest goals."** The Zamora goes on the lowest goals to
games RATIO among keepers past an appearance threshold, not on the raw total, so
"fewest" would be a different award. A check enforces both halves: the line must
say "best record" and must NOT say "fewest".

**Is 2007-08 really his peak?** His article does not call any season his best; the
verbatim text says only "The 2007-08 season was a fruitful season for Casillas".
It is his only Zamora year, so it stands, but nothing in the record asserts it.

**A clean sheet count for that season does not exist on the page.** Only the
goals conceded figure does. So the cards are not all in the same unit, and they
cannot be without inventing one.

## 2. The career order is the owner's, and it is NOT the record order

He set it: Casillas, Buffon, van der Sar, Cech, Dida, weighing "both performance
and achievements", "club and country".

The cut before ranked on European clean sheets alone and produced Casillas, Cech,
Buffon, van der Sar, Dida. Adding country moves Buffon up to second and Cech down
to fourth. **Cech is the only one of the five who won nothing with his country**,
and that is said on screen rather than left as an unexplained drop:

  "But he never won anything with his country. Petr Cech, number four."

The card header changed with it. It used to read RANKED ON WHAT THEY DID / NOT
WHAT THEY WON, which under the new rule contradicts the episode: it now reads
CLUB AND COUNTRY / WHAT THEY WON / AND HOW THEY PLAYED.

## 3. Every card carries a non trophy statistic now

- Casillas: 43 in Europe, the record for Spain, and six straight years in UEFA's
  Team of the Year, which no other goalkeeper has done.
- Buffon: ten league titles, a World Cup, a record five World Cups called up,
  **thirty penalties saved not counting shoot outs**, 40 in Europe.
- van der Sar: two European Cups thirteen years apart, four Premier Leagues, the
  1311 minute world record, and he once scored a penalty.
- Cech: 202 Premier League clean sheets, still the record.
- Dida: two Champions Leagues, a World Cup, and the most successful player in the
  history of the Confederations Cup.

**The owner asked for Buffon's penalty save PERCENTAGE and it is not in the cut.**
The only figure found reads "his 82 percent save percentage was the highest of any
goalkeeper playing in one of", it arrived through a model summary rather than
verbatim page text, it is cut off mid sentence, and it never names the
competition, the period, or even that it is about penalties. A percentage with no
denominator is the exact shape of number this project does not show. The count is
used instead, and a check fails the line if a percent sign or the word percent
ever appears on it.

## 4. A check that was silently not running

The career reveal checks were spread into the same object literal as the content
checks, and a later key with the same name REPLACED an earlier one. **Three of the
five career reveals never ran.** A reveal naming the wrong man and a rank number
out of step with its scene both walked past a suite reporting zero problems.

They compose now instead of overwriting. This is the same family as the ep007
fault where a check read the voice and the caption together, and the ep14b fault
where four checks read `undefined`: **a check that passes on nothing looks exactly
like a check that passes.**

28 claim lines, 2 editorial, 0 problems. 20 deliberate errors, all 20 caught.

## 5. Still no Petr Cech photograph

The supplied one carries a dreamstime watermark. Commons does hold free Chelsea
era files, found through the page images API: `Petr Cech - Chelsea vs Bolton
Wanderers (1).jpg` is the right club and the right era. **Every attempt to
download it returned 429.** `Petr Cech.jpg` did come through at 183x327, which is
far too small for a frame.

So his two cards still run on his figures, 24 and 202. The infobox photo is an
ARSENAL shirt and was not used: his cards name Chelsea seasons, and that is the
wrong club rather than merely the wrong year.

## 6. The chunk guard earned its keep

The first render of this cut reused chunks from the 4503 frame cut and reported
"chunks complete". The joined frame count check caught it: 4503 on disk against
4784 asked for. **Clear out/chunks when the composition length changes.**

2m39.6s, 1080x1920, CFR 30, BT.709, minus 14.1 LUFS, 30 captions.
943 characters spent, 914 remaining.
