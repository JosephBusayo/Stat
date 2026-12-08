# Title, thumbnail and description — episode 003

## Title

**Owner's title, used as given:**

> Players that would have won the Ballon d'Or if Messi and Ronaldo never existed

It is long for a mobile listing (about 78 characters, so it will truncate around
"Messi and"), but the truncation still reads, and the front half carries the
hook. A tightened alternative if you want the whole thing visible:

> Who wins the Ballon d'Or if Messi and Ronaldo never existed?

Keeping the owner's version unless told otherwise.

## Thumbnail

The owner's line — *"They would have won the Ballon d'Or if Ronaldo and Messi
never…"* — is the right idea and, as they said, too long to render. A thumbnail
has room for about four words at a legible size.

The fix is to let the **picture** carry "if they never existed" and the **text**
carry the question. Messi and Ronaldo struck out needs no caption.

**Built — `thumbnail.png`, 1280x720:**

- Messi and Ronaldo large and mono on the right, each under a heavy terracotta
  strike-through.
- A single row of six winners across the top, in colour: Xavi, Neuer, van Dijk,
  Lewandowski, Rodri, Kane. A keeper, a centre-back, two midfielders and two
  forwards, which is the episode's finding in one glance.
- **WITHOUT THESE TWO** over **WHO WINS?**, with "19 years of Ballon d'Or votes,
  recounted" beneath.

Two things were fixed by looking at the render rather than the markup:

- The winners were first laid out as a two-row grid on the right, and the whole
  bottom row sat behind the two large cards, invisible. One row across the top
  instead.
- The supplied Messi photograph is a dark, moody frame and his face vanished at
  thumbnail size - which defeats the point of striking it out. It is cropped to
  the face and lifted hard. Worth knowing for future episodes: a photograph that
  looks good full-screen can be useless in a thumbnail.

**Alternates if that reads too quiet:**

1. **"13 BALLON D'ORS"** big, with "…and who really deserved them" small. Leads
   with the number, which is the strongest single fact in the episode.
2. **"IF THEY NEVER EXISTED"** as the whole caption, over the two struck-out
   faces. Closest to the owner's original wording.

Not building three variants by default — say which and it gets built.

## Description (carries the methodology note)

The opening caveat was cut from the voiceover for pace. It belongs here, where
it costs nothing:

> How these picks were made: for each year from 2008 we took the published
> Ballon d'Or voting result and picked the highest-placed player who is neither
> Messi nor Ronaldo. Every goal, trophy, placing and voting figure in this video
> is sourced from the published results and the players' own records — nothing
> is projected or simulated. One honest caveat: voters rank a ballot, so with
> two names genuinely absent, lower preferences would have shifted in ways a
> published result cannot show.
>
> 2020 is the one year with no answer, because the award was cancelled. The pick
> there is the man who won FIFA's The Best for that year instead.
>
> Sources: published Ballon d'Or results 2008–2026 and the players' career
> records, read 4 December 2026. Photograph credits below.

Then the per-photograph credits from `CREDITS.md`, which the licences require.

---

# Second pass — 2026-12-08

The owner brought eight reference thumbnails from their own YouTube feed and
named the pattern in them. Written down because it is the brief for every
episode from here, not just this one:

> **The thumbnail makes the accusation. The title supplies the evidence — and
> quietly walks the accusation back to something true.**

"YOU ACTED LIKE KIDS" → *Dirk Nowitzki Confronts LeBron James About Disrespecting
Him During The 2011 NBA Finals.* "10,000 STEPS IS DEAD" → *It's Tough, But Burns
Fat 4x Faster Than 10K Steps/Day.* The image is the slap; the title is the
who, the when and the caveat.

Four mechanics run through all eight references:

1. **Three to five words on the image.** Every one of the eight.
2. **One phrase in the highlight box — never the whole line.** Always the verb
   or the stakes: LIKE KIDS, SPEAKS HEBREW, IS DEAD, STAY.
3. **A number only where the number IS the shock** (64 → 417,000). Never
   decoration.
4. **The title carries the word the image withheld** — why, who, how.

## The figures, counted not remembered

`thumbnail/make-thumbs-ep3-v2.mjs` reads these out of
`data/documented/ballondor-seasons.json` at build time. A thumbnail is screen,
and the one rule does not get a holiday there.

| | |
|---|---|
| Years covered | **19** (2008–2026) |
| Ballon d'Ors taken by Messi or Ronaldo | **13** |
| Longest unbroken run | **10**, 2008–2017 |
| Different players denied one | **10** |

The ten: Torres, Xavi, Iniesta, Ribéry, Neuer, Neymar, Griezmann, van Dijk,
Lewandowski, Haaland.

## The chosen design — `thumbnail/out/ep3-split-ruined.png`

The owner's final call: **design 1's picture with design 2's words.**

The before/after number device, which two of the eight references use. Messi and
Ronaldo under a gold **13**; the ten under a chalk **0**. Across the bottom,
**THEY RUINED / THESE CAREERS** with RUINED in the terracotta box.

**Why this wording works here and did not in the single-column design.** The
owner rejected "THEY RUINED THESE CAREERS" on the earlier layout because, with
only Messi and Ronaldo pictured beside it, it reads as the two men ruining their
*own* careers. In the split frame the headline is split too: "THEY RUINED" sits
centred under Messi and Ronaldo, "THESE CAREERS" sits centred under the ten.
**The layout does the pointing that a pronoun cannot** — which is the general
lesson, and the same one the number taught in the rejected variants.

Alternates kept, same layout family:

- `ep3-ruined-10.png` — **10 CAREERS / THEY RUINED**, single column. The number
  disambiguates: two men cannot own ten careers.
- `ep3-robbed-by.png` — **ROBBED BY / THESE TWO**, single column. The passive
  makes the ten the subject.

## Titles

The pattern says the title supplies what the image withheld. The image withholds
*who the ten are* and *on what basis*, so the title carries the award, the count
and the counterfactual.

Measured against the owner's own reference screenshots, a title wraps to two
lines at roughly 85 characters on their phone before it truncates — the Nowitzki
reference is 86 characters and shows in full. So length is not the constraint it
was assumed to be in the first pass.

1. **10 Players Who Would Have Won The Ballon d'Or If Not For Messi And Ronaldo**
   *(74 characters — the owner's own phrasing, and the recommendation)*
2. **The 10 Players Messi And Ronaldo Robbed Of A Ballon d'Or**
   *(56 — tightest, mirrors the thumbnail's verb)*
3. **10 Players Who Would Have Won The Ballon d'Or In Any Other Era**
   *(62 — the counterfactual without naming them; loses the search terms)*

**The reservation on "ruined", recorded rather than acted on:** these careers
were not ruined — Xavi and Iniesta won everything there was to win. On a channel
whose whole asset is that the numbers are exact, an overclaim on the thumbnail
is the same risk as an unsourced figure in a different costume. The owner has
chosen "ruined" with that on the table.

## SEO pass — 2026-12-08

Checked against what is actually published on the topic rather than guessed.
Two findings that change the title:

**1. "Ballon d'Or without Messi and Ronaldo" is an established phrase.** Squawka
runs it as a URL slug verbatim; LiveScore, Bluewin and Sportskeeda all use the
construction. That is the phrase to lead with.

**2. Our first-choice title was almost word-for-word an existing article.**
Sportskeeda already publishes *"10 players who would have won the Ballon d'Or if
not for Cristiano Ronaldo and Lionel Messi"*. Matching a proven query is good;
being indistinguishable from the page already ranking for it is not.

**3. "Ballon d'Or robbery / robbed" is its own established search lane** —
FourFourTwo, Goal and PlanetFootball all run "biggest Ballon d'Or robberies"
pieces. So "robbed" is both the defensible verb and the searched one.

**What actually differentiates this episode**, and therefore what the title and
description must carry:

- **19 years, through 2026.** Every competing article stops between 2019 and
  2023. Nobody else covers Rodri, Dembélé or Kane in this frame.
- **It recounts the vote.** Van Dijk losing 686–679 is a number; the competing
  pieces are opinion.

### Title — recommended

> **Ballon d'Or Without Messi And Ronaldo — The 10 Players They Robbed (2008–2026)**

78 characters. The first 45 are the established query phrase, which is what
survives truncation in search results.

Alternates:

| Title | Chars | Why |
|---|---|---|
| Who Would Have Won The Ballon d'Or Without Messi And Ronaldo? | 61 | Exact question-form query match. Cleanest, least distinctive. |
| 10 Players Messi And Ronaldo Robbed Of A Ballon d'Or (2008–2026) | 64 | Leads with the "robbed" lane instead. |
| 10 Players Who Would Have Won The Ballon d'Or If Not For Messi And Ronaldo | 74 | Collides with the existing Sportskeeda headline. |

### Thumbnail text is NOT an SEO surface

Thumbnail wording is not a ranking signal. It is optimised for the click and
nothing else, so it stays **THEY RUINED / THESE CAREERS** — short, emotional,
and doing the job the title cannot. Do not spend thumbnail words on keywords.

### Upload filenames

Weak-to-no ranking effect on YouTube, worth doing for our own filing:

- `ballon-dor-without-messi-and-ronaldo-players-robbed.mp4`
- `ballon-dor-without-messi-and-ronaldo-thumbnail.png`

### Description — first two lines carry the weight

The first ~150 characters appear in search. Open with the phrase, then the
differentiator:

> The Ballon d'Or without Messi and Ronaldo: 13 awards, 19 years, and the 10
> players who finished behind them. Every pick traced to the published vote.

### Tags

ballon d'or, ballon dor without messi and ronaldo, ballon d'or robbed, messi
ronaldo era, who deserved the ballon d'or, xavi ballon d'or, iniesta ballon
d'or, ribery 2013, van dijk 2019, lewandowski 2020, football stats

## What was learned from looking at the renders

- A photograph that works full-screen can be useless at 320px. The ten faces
  turn to a crowd at feed size in both designs — which is acceptable, because
  the crowd *is* the point, but it means no face in a grid can ever carry
  meaning on its own.
- Big type must be inset from the frame, not centred against it: the first cut
  of design 1 clipped the "10" off the right edge at 112px and had to come down
  to 94px with a 40px gutter.
- Overlaid numbers cannot rely on the photograph behind them being dark in the
  right place. Each half carries its own band.
