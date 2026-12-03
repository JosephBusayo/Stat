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

### `beat` — the provocative one

> **DID BRUNO BEAT PRIME KDB?** · 21 v 20 assists · "The numbers say maybe"

**Title:**
```
Bruno Fernandes vs Prime De Bruyne: The Numbers Are Identical
```

Backed by `s25-one` (21 assists to 20) and `s28-twist`: Fernandes got his 21 in a
season where the rest of the league's best managed 7; De Bruyne's 20 came when
they managed 10 — so against his own peers Fernandes stood further clear. The
question mark is load-bearing and honest: the video argues it both ways and
`s29-close` answers "is anyone Kevin De Bruyne? No."

The Manchester United / Manchester City split does the rest. This is the variant
with the highest ceiling and the one most likely to draw argument in the
comments, which is the point.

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

If you only run one: **`beat`** for reach, **`defender`** if you would rather the
channel's first impression be "that is surprising" than "that is a fight".
