# Title, thumbnail and description — episode 004

Built to the standing brief from the owner's eight reference thumbnails:

> **The thumbnail makes the accusation. The title supplies the evidence — and
> quietly walks the accusation back to something true.**

and the design the owner approved on episode 003 and asked to keep: the
before/after split, gold figure against chalk figure, headline broken across
the two halves so each phrase lands under the people it names.

## The figures, counted not remembered

`thumbnail/make-thumbs-ep4.mjs` reads every number out of
`data/documented/manutd.json` at build time. A thumbnail is screen, and the one
rule does not get a holiday there. The script throws rather than renders if the
manager table is not 13 rows, if a league title has appeared since 2013, or if
the ten record fees do not sum to the figure the file states.

| | |
|---|---|
| Ferguson's trophies | **38**, over 26 years |
| Men in the chair since | **13** |
| League titles since | **0**, in 13 seasons |
| The ten record fees, summed | **£725.1m** |

## Design A — `thumbnail/out/ep4-built-broke.png`

Ferguson with a trophy, in colour, under a gold **38**. The thirteen who
followed, grey, five across and three down, under a chalk **0**. Headline split
across the halves: **THEY REPLACED HIM** under Ferguson, **13 TIMES** over the
thirteen faces, REPLACED in the terracotta box.

**One wording was built and then rejected: HE BUILT IT / THEY BROKE IT.** It is
the better click. It also asserts the exact thing the episode spends six
minutes disproving — that the managers are the cause. Mourinho won at within
1.34 points of Ferguson's rate and was sacked anyway; the argument is that the
churn is the symptom. A thumbnail that contradicts its own video is worse than
a dull one, because the comment that catches it is right. The swap is one line
in the generator if the owner wants it anyway.

## Design B — `thumbnail/out/ep4-725m.png`

**£725m** large, **NOT ONE / LEAGUE TITLE** beneath with LEAGUE TITLE in the
box, over the September defeat to City. Eyebrow: *ten record signings*.

**The first cut of this one laid the thirteen managers behind those words.**
That is the wrong-face problem in thumbnail form — a viewer who knows football
sees van Gaal under a line about players. It now runs on one photograph of
players, two of whom (Fernandes, Maguire) the episode names.

**LEAGUE title, not title.** These ten won cups. They did not win the league.
The word is load-bearing and must not be dropped for fit.

## Which reads better

Checked at 320px, the actual mobile feed size, rather than judged from the
markup:

- **B is clearly stronger small.** £725m and NOT ONE LEAGUE TITLE are both
  legible at feed size; A's two captions are not.
- **A is the better pairing with the recommended title**, because the image
  accuses the managers and the title says it is not them. That is the brief's
  walk-back working exactly as described.

## Titles

The lane is crowded: ESPN, Sky Sports, Sportskeeda and FourFourTwo all run
"reasons why Manchester United are bad" pieces. Matching the query is good;
being indistinguishable from the page already ranking for it is not. What
differentiates this episode is the inversion — the managers are the symptom —
and three numbers nobody else lines up: £725.1m across ten record signings,
Mourinho 1.34 points off Ferguson, Ashworth's 160 days.

### Recommended, paired with Design A

> **Why Manchester United Are So Bad (The Real Reason Isn't The Manager)**

68 characters. Opens on the exact query phrase, then promises the one thing the
competing articles do not say.

### Recommended, paired with Design B

> **Why Manchester United Are So Bad: £725m, 13 Managers, And Not One Title**

72 characters. Same query phrase, then the three figures as the evidence.

Alternates:

| Title | Chars | Why |
|---|---|---|
| What Actually Went Wrong At Manchester United: 13 Years, £725m, 0 Titles | 71 | The second query lane rather than the first. |
| Manchester United Have Replaced Ferguson 13 Times. It Was Never The Manager. | 76 | Leads with the thumbnail's own line. Strong, but drops "why ... so bad". |
| 13 Managers, £725m, Zero Titles: What Happened To Manchester United | 67 | Numbers first. Weakest search opening. |

No dashes in any of them, per the owner's instruction for this episode.

### Thumbnail text is not an SEO surface

It is not a ranking signal. It stays short and emotional; the title carries
search. Do not spend thumbnail words on keywords.

### Upload filenames

- `why-manchester-united-are-so-bad.mp4`
- `why-manchester-united-are-so-bad-thumbnail.png`

## Description

Written to `episodes/004-manutd/description.txt` and timed off
`durations-ep4b.json`, so the chapters cannot drift from the cut. First 150
characters are what appears in search, so the three numbers open it.

The owner's standing rule is that we do not narrate our sources, so this
carries one line about the record rather than episode 003's methodology note.

No dashes anywhere, per the owner's instruction for this episode.

YouTube's own rules for chapters, which this meets: the first must be 0:00,
there must be at least three, and each must run at least ten seconds. The
shortest here is "Over to you" at eleven.
