# Episode 002 — three thumbnails, three titles

Build: `node thumbnail/make-thumbs-ep2.mjs` → `thumbnail/out/ep2-*.png` (1280×720).

Every headline is held to the same standard as a number on screen: it has to be
traceable to something the episode actually says, and the scene is named here.
No club crests. The only photographic element in any of the three is the generic
silhouette art — this repository holds no striker photographs, and a traced
outline of a real player would claim something about whose body it is.

---

## 1 · Straight — `ep2-four-ways.png`

**Title:** We Ranked the Last Decade's Strikers Four Different Ways

> FOUR JOBS. FOUR LISTS. **NOBODY MADE ALL FOUR.**
> *Strikers of the last decade* · chips: target man / poacher / false 9 / press

**Traceable to:** the four leaderboards, and the closing line of `s12-close`.
Verified in `episodes/002-strikers/findings.md` §27: of the fifteen players,
three appear in three of the four lists (Lewandowski, Kane, Haaland) and **none
appears in all four**. The first cut of this headline said "one man in three of
the four lists", which was false, and both the narration and this thumbnail were
corrected before anything was rendered.

**Why it is the straight variant:** no withholding, no question mark, and the
claim is the shape of the whole episode rather than one finding.

---

## 2 · Mystery — `ep2-mystery.png`

**Title:** He Scored 136 Goals and Made Only One of Our Four Striker Lists

> 136 GOALS. **STILL NOT** A NUMBER 9.
> *He made one list out of four* · silhouette, gold question mark

**Subject:** Lionel Messi. **Traceable to:** `s08-f9-one` (first among false
nines, 2.373 — the largest single figure in the model) and `s10-ov-2` (−0.62 as
a target man, −0.73 as a poacher). 136 goals and 41 assists across his three
best seasons, league and Champions League pooled.

**The withholding is honest:** the episode answers the question in full, the
silhouette is generic art rather than a traced outline, and "not a number nine"
is what a false nine means — not a slight dressed up as a finding.

---

## 3 · Surprise — `ep2-ronaldo.png`

**Title:** Cristiano Ronaldo Doesn't Reach a Single Top Three

> RONALDO REACHES NO **TOP THREE.**
> *Four striker rankings* · **129** goals in his three best seasons

**Traceable to:** `s05-hm-ronaldo`. His best placing anywhere is fourth, among
target men; 129 goals and 34 assists across 15/16, 17/18 and 16/17.

**Why it is the surprise:** it is not the headline finding, and it is the one a
viewer will arrive ready to argue with. The episode spends a segment making
exactly the point the title invites — that failing to place is a statement about
four specific jobs, not about the player.

---

## The honesty test, applied

| Claim | True? | Checked against |
|---|---|---|
| "Nobody made all four" | yes | all 15 players' list memberships, findings §27 |
| "136 goals" | yes | three best seasons pooled, `lists.json` |
| "Made one list out of four" | yes | Messi appears only in the false nines |
| "Ronaldo reaches no top three" | yes | best placing #4, `lists.best` |
| "129 goals" | yes | three best seasons pooled, `lists.json` |

No variant promises a name the episode withholds, and no number on any of the
three is rounded, estimated or carried over from a different unit.
