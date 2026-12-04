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
