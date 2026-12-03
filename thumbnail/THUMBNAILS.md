# Thumbnails and the titles that go with them

```bash
node thumbnail/make-thumbs.mjs          # all variants into thumbnail/out/
node thumbnail/make-thumbs.mjs beat     # just one
```

## The rule

A headline on a thumbnail is held to the same standard as a number on screen:
**it has to be traceable to something the episode actually says.** A claim the
video does not support is the same failure as an invented statistic and costs
more, because the viewer who clicks finds out and never clicks again.

Provocative is fine. Untrue is not. The distinction is not softness of wording —
it is whether the video delivers what the thumbnail promised.

Every variant below records the scene its claim comes from.

---

## Variants

### `mystery` — the provocative one

> **IS HE BETTER THAN PRIME KDB?** · 21 v 20 assists · "The man who broke his record"
> Left side darkened to a silhouette, labelled `? ? ?`

**Title:**
```
The One Player That Might Be Secretly Better Than KDB
```

Backed by `s25-one` (21 assists to 20) and `s28-twist`: Fernandes got his 21 in a
season where the rest of the league's best managed 7; De Bruyne's 20 came when
they managed 10 — so measured against his own peers, Fernandes stood further
clear. The question mark is load-bearing and honest, because the video argues it
both ways and `s29-close` answers "is anyone Kevin De Bruyne? No."

**On the silhouette.** It is flat art supplied by the owner — a true
silhouette with no interior detail, not a darkened photograph. Darkening leaves
the kit, the badge and the sponsor legible, and the shirt names the club which
names the player.

Because it depicts nobody in particular, it also makes no claim about whose body
it is, which a traced outline of a real photograph would.

```bash
python3 scripts/key-silhouette.py    # keys the flat background to alpha
```

That writes two files: `mystery-silhouette.png` keeps the supplied crimson, and
`mystery-silhouette-brand.png` moves the question mark to the brand terracotta.

**Use the crimson one.** The terracotta version is cleaner against the palette
but it is the same colour as "PRIME KDB?" in the headline, so the question mark
stops being the loudest thing on the left panel — and that is the one job it
has. The variant `mystery-brand` renders it if you disagree.

`scripts/silhouette.py` cuts a silhouette from a photograph instead, for an
episode where no art is supplied. It is kept for that case; episode 001 does not
use it.

### `versus` — the safe one

> **SAME SEASON** · 33 big chances · 137 key passes · 35 games · "Six years apart"

**Title:**
```
Who Could Actually Replace Kevin De Bruyne? (Every Season Since 2000)
```

Straight from `s25-one`: "33 big chances. 137 key passes. 35 appearances. Every
one of those numbers is identical to De Bruyne's." Six years apart is 2019/20 to
2025/26. Nothing here needs defending.

### `defender` — the surprising one

> **A DEFENDER MATCHED DE BRUYNE** · 33 big chances, exactly the same

**Title:**
```
A Left-Back Created as Many Big Chances as Kevin De Bruyne
```

From `s22-four`: Federico Dimarco is a left wing-back who created 33 big chances,
exactly as many as De Bruyne. Completely true and the least expected, which is a
different kind of click from the rivalry angle — curiosity rather than
tribalism, and it tends to age better.

---

## Pairing titles with thumbnails

**The title must not repeat the thumbnail.** They share about 210 pixels of a
viewer's attention; spending it twice on the same six words wastes half. The
thumbnail poses, the title supplies — or the other way round, but never both the
same.

That is why `beat` pairs with a title that states the finding rather than
re-asking the question, and `defender` pairs with a title that names the number
the thumbnail only gestures at.

## Testing them

YouTube's own A/B test (Studio → the video → Test & compare) takes up to three
thumbnails and splits traffic. It needs real volume before it means anything, so
on a new channel treat the result as a hint rather than a verdict.

If you only run one: **`mystery`** for reach, **`defender`** if you would rather
the channel's first impression be "that is surprising" than "that is a fight".

## A kicker has to survive the numbers above it

The first version of `mystery` read *"One player. Same numbers."* over a strip
showing **21 v 20**. Two faults in six words: it says *one* player on an image
of two, and 21 and 20 are not the same numbers. "Same numbers" is true of the
other three figures — 33 big chances, 137 key passes, 35 appearances — not of
assists.

It now reads *"The man who broke his record"*, which explains why the strip
says 21 against 20 rather than contradicting it, and comes straight from
`s25-one`: "the man who finally broke the record did not just pass it."

**Read every line on a thumbnail against the numbers printed next to it.** A
caption can be false even when every figure beside it is true, and that is the
easiest kind of error to ship, because the numbers check out.

## The standard

Three thumbnails and three titles, every episode — mystery, straight, surprise.
It is written into `.claude/skills/statvideo/SKILL.md` (Stage 5) and
`references/packaging.md`, so it survives this repository being picked up by
somebody else.
