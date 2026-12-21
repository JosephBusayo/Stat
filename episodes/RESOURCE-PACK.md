# Resource pack — template

Copy this to `episodes/<id>/RESOURCES.md` and fill it in **before writing a
word of script.** The pack is stage 2 of the pipeline and it is a gate: present
it, then stop and wait for the owner.

A pack is not a draft. Every row in it is held to the same standard as a frame:
**an unsourced figure is a defect, not a placeholder.** The point of writing it
early is that a wrong number costs nothing to fix here and costs a re-record
and a re-render once it is in a script.

Delete the worked examples as you replace them. Keep the section order — a
future session reads these in order and skips what is missing.

---

## A. Subject and angle

One paragraph: what the episode argues, not what it covers. If the owner gave
an opener, quote it here verbatim and build the pack around it rather than
around your own framing.

> *Example.* Nineteen years in which Messi or Ronaldo took the Ballon d'Or, and
> the player who would have won each one without them. The angle is the vote
> itself: these are not opinions, they are the men who actually finished behind
> the two. Owner's opener: "these are people who would have won the Ballon d'Or
> if not for Messi and Ronaldo."

## B. Every figure the episode could use

One row per claim. Include figures that probably will not make the cut — **the
owner decides what is cut, not you.** A figure with no source URL or provider
endpoint does not go in this table at all; it goes in section F.

| Claim | Value | Source | Read | Status |
|---|---|---|---|---|
| Torres league goals, 2007/08 | 24 | `/players/{p}/tournament/17/season/{s}/statistics` | 2026-12-05 | CLEARED |
| Neuer finished third in 2014 | 15.72% of the vote | en.wikipedia.org/wiki/Ballon_d'Or (wikitext) | 2026-12-14 | CLEARED |
| Ronaldo career goals | 987 | en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo | 2026-12-04 | SINGLE SOURCE |
| Messi career assists | 428 or 405 or "over 420" | three pages disagree | 2026-12-04 | NOT CLEARED |

- **CLEARED** — read as page text or returned by the provider, and nothing
  contradicts it.
- **SINGLE SOURCE** — one source only. Usable, but say so here so the owner
  knows what is thin.
- **NOT CLEARED** — do not put it on screen or in a script line. Move the
  reason to section C.

## C. Conflicts and traps

Every place the sources disagree, every figure that looks sayable and is not,
and every number that misleads when phrased the obvious way. Each entry says
**what goes on screen instead.**

> *Example — the unit changed.* The Ballon d'Or was scored in points in 2008,
> 2009 and from 2016, and as a percentage of the vote from 2010 to 2015.
> Neuer's 0.04 and van Dijk's 7 are not the same kind of number. On screen:
> never rank the two together; label each gap in its own unit.

> *Example — the gap belongs to the wrong pair.* A first-to-second margin on a
> card about the man who came third is a number about two other people, and it
> reads as his. On screen: the pick's own distance from the winner, and no gap
> line at all in the years he won.

> *Example — a real photograph, a false caption.* Every picture we hold of
> De Bruyne is 2016 or 2017. One of them under "Premier League 2019/20" is a
> lie even though the photograph is real. On screen: that beat runs on the
> numbers.

## D. Image plan

One row per **intended frame**, not per player. The year and club columns are
the ones that catch the expensive mistake.

| Frame | Shows | File | Size | Licence / credit | Era matches? | Status |
|---|---|---|---|---|---|---|
| 2008 card | Torres at Liverpool | `players/ep003/torres.jpg` | 1200×1200 | owner supplied | yes, 2008 Liverpool | HAVE |
| Mourinho sacked | dejected, Dec 2018 | — | — | — | — | NEED |
| 2008 alternative | Torres at Atlético | Commons, CC BY 2.0 | 2048×1365 | cristina cifuentes | **no** — 2017, wrong club | UNUSABLE |

- **HAVE** — on disk, right size, right era, licence recorded.
- **NEED** — name exactly what is missing in section E.
- **UNUSABLE** — say why in one clause. Wrong era, too small, licence
  unresolved, or review pending. A file that is merely small is still usable;
  say how small and where it lands.

Minimum useful size for a full-frame vertical beat is about **1000 px on the
short edge.** Below that it goes visibly soft; below 700 it is not worth the
frame.

## E. The ask

The first thing the owner should be able to act on. Plain words, no table if a
list reads better. Name the person, the moment, the expression and the minimum
size — not "better pictures".

> *Example.*
> - **Mourinho**, dejected or being sacked, December 2018. This is the single
>   most valuable missing image in the episode.
> - **Ferguson** in three registers: triumphant, neutral in the technical area,
>   and leaving on the final day.
> - **Old Trafford**, outside, and one shot of a full stand.
> - Anything above 1000 px on the short edge.

One register per person is enough for anyone who gets a cut under a second.
Ask for two or three only where the same face carries several beats.

## F. What I could not get

Refusals, rate limits and dead ends, each with its reason, so the next session
does not spend an hour reaching the same wall.

> *Example.* SEC EDGAR returns its automated-tool block page to this container
> whatever contact string is declared; the wording points at the originating
> address, not the user agent. Recorded in `data/sec/README.md`. Transfermarkt
> serves a CAPTCHA. Wikimedia rate-limited this container's address on
> 2026-12-12 and cleared by the next day.

---

## Presenting it

In chat: the strongest three or four facts, the traps that change what can be
said, and the ask. Send `RESOURCES.md` as a file. **Then stop.** Do not start
the script in the same turn — the owner's answer usually changes it.
