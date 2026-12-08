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

## Design 1 — `thumbnail/out/ep3-robbed.png`

The before/after number device, which two of the eight references use. Messi and
Ronaldo under a gold **13**; the ten under a chalk **0**. Caption **THEY ROBBED
THESE 10**, four words, ROBBED in the terracotta box.

> **Title:** 10 Players Who Would Have Won The Ballon d'Or If Messi And Ronaldo
> Never Existed

## Design 2 — withdrawn, and why

The first cut read **THEY RUINED THESE CAREERS**. The owner caught the fault on
sight: with two faces on the card, *"they ... these careers"* reads as though
Messi and Ronaldo ruined their **own** careers. The accusation has to point
outwards with no punctuation doing the work, legibly to an eight-year-old.

The fix in both replacements is the same and worth keeping: **a number
disambiguates where a pronoun cannot.** Two men cannot own ten careers, so
"they" can only be the perpetrators.

## Design 2a — `thumbnail/out/ep3-ruined-10.png`

**10 CAREERS / THEY RUINED**, RUINED in the terracotta box.

## Design 2b — `thumbnail/out/ep3-robbed-by.png`

**ROBBED BY / THESE TWO** — the passive makes the ten the subject, which is what
the episode is actually about, and "these two" points straight at the two cards
beside it.

## Titles

The pattern says the title supplies what the image withheld. All three images
withhold *who the ten are* and *on what basis*, so the title carries the award,
the count and the counterfactual.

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
is the same risk as an unsourced figure in a different costume. "Robbed"
survives the comments section; "ruined" is the stronger click. The owner has
both and the choice is theirs.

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
