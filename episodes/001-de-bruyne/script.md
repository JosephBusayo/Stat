# Episode 001 — Who could replace Kevin De Bruyne?

**Landscape:** 1920×1080, YouTube · **Portrait:** 1080×1920, TikTok
**Narration:** Kokoro `af_heart`, ~171 wpm · **Target:** ~1,150–1,250 words for 6½ minutes
**Every figure below is checked in** [`fact-check.md`](fact-check.md).

Legend: ✅ verified · ⚠️ sourced once, confirm before publish · 🔲 blocked on the stats API

---

## THE SCRIPT

### [HOOK] — 0:00–0:07

> Which player could actually replace Kevin De Bruyne?

### [CAREER LEGACY] — 0:07–0:40

> We're talking about one of the greatest midfielders ever to play the game.
>
> In ten years at Manchester City he made four hundred and twenty-two appearances ✅,
> scored a hundred and eight goals ✅, and set up more than a hundred and seventy ✅.
> Six Premier League titles ✅. A Champions League ✅.
>
> In the Premier League alone he finished second on the all-time assist list — a hundred
> and nineteen ✅, behind only Ryan Giggs. And he created eight hundred and thirty chances ✅.
> In more than twenty years of records, exactly one player has created more.
>
> Add Genk, Bremen, Wolfsburg, Chelsea, Napoli, and more than a hundred caps for Belgium ⚠️,
> and you have a career almost nobody in his position has matched.

### [THE TRUE PEAK — 2019/20] — 0:40–1:20

> But to see how hard he is to replace, go back to one season.
>
> Twenty nineteen, twenty twenty. Thirteen goals ✅. Twenty assists ✅. A hundred and
> thirty-six chances created ✅ — more than any player in Europe's big five leagues had
> managed in a single season.
>
> Those twenty assists equalled Thierry Henry's record ✅. And here's the part that tells you
> what kind of season it was: that record then stood for another six years ✅. Nobody beat it
> until Bruno Fernandes, last season ✅.
>
> Look past the goals and assists and it gets stranger. Thirty-three times that season, he
> created what the data calls a big chance ✅ — a clear sight of goal. He completed eighty-one
> per cent of nearly nineteen hundred passes ✅. And a hundred and twenty-one of them were long
> balls, at seventy-two per cent accuracy ✅.
>
> City won the League Cup that year ✅. De Bruyne was voted the Premier League's Player of the
> Season ✅ — and the Player of the Year by the other players ✅.

**On the creation beat.** "Big chance" and "key pass" are provider-defined terms, so the
narration defines the first one in six words the moment it is used — *a clear sight of goal* —
and never uses the second, because 137 key passes sits one event away from the 136 chances
created already on screen and two near-identical numbers would only confuse. Source for this
beat is SportsAPIPro, named in the footer.

### [THE PREMISE] — 1:20–1:45

> So how do you replace a player like that?
>
> We're going to answer it two ways, and we've gone back through every season since
> nineteen ninety to do it.
>
> First: the five players who produced the closest thing to that one season.
>
> Then: the five whose entire career looks most like his.
>
> They are not the same five. That's the interesting part.

**The search window, stated once and honestly.** Every season from 1990 to the last
completed one — 2025/26. The current 2026/27 season is excluded because it is
part-played and its totals are partial.

Within that window the data splits in two, and the video says so when it reaches the
second list rather than front-loading the caveat:

- **2015/16 → 2025/26** — the full creation profile: assists, big chances created, key
  passes, passing volume and accuracy.
- **1990 → 2014/15** — goals and assists only. Nobody was counting key passes then.

Two separate rankings, never combined, and no player is scored on a metric that does
not exist for their era.

### [HOW THE COMPARISON WORKS] — 1:45–2:10

> Three rules before a single name.
>
> One: same job, not just the same position. Two midfielders can post identical numbers and
> still be useless as substitutes for each other.
>
> Two: everyone is judged against their own league, in their own season. A good year in
> one competition is never quietly weighed against a good year in another.
>
> Three: it's weighted for the role. What makes a great number eight isn't what makes a
> great number six.

### [LIST ONE — THE PEAK-SEASON MATCHES] — 2:10–4:00 🔲

Five entries, roughly 22 seconds each. Each follows the same shape, which is the one beat
the reference videos never break: **what matches, then what doesn't.**

> Number five. [NAME], [CLUB], [SEASON]. [What matches.] But [what doesn't].

🔲 Needs: goals, assists, chances created, minutes and position for every candidate season.

### [LIST TWO — THE CAREER PROFILE MATCHES] — 4:00–5:30 🔲

> These are different players — because a career is a different question from a season.

🔲 Needs: full season-by-season histories.

### [WHERE THIS BREAKS DOWN] — 5:30–5:55

> One honest caveat. Numbers can tell you who created as many chances. They can't tell you
> how many of those passes nobody else on the pitch could see. The model knows what a player
> did. It doesn't know how hard it was.

### [THE TWIST] — 5:55–6:20 🔲

The name the audience is certain will top the list, and where it actually finished.
🔲 This beat cannot be written in advance — it only exists if the result is genuinely
surprising, and it must never be manufactured.

### [CLOSE] — 6:20–6:35

> So — is any of them actually Kevin De Bruyne? No. But one of them gets closer than you'd
> think. Tell me who you'd have picked.

---

## WHAT CHANGED, AND WHY

**Kept from your reference, almost word for word:** the opening question; the hook → legacy →
peak → premise → method progression; "one of the greatest midfielders ever"; the club-by-club
sweep; the two-part thesis and its framing ("the ones who can replicate that output" /
"matching his all-round profile, longevity, and influence"). The structure is yours and it is
better than what I had — my old opening went straight from a one-line hook to the honours,
which skipped the legacy beat entirely.

**Kept from the existing script:** the three-rule explanation of the model (your reference
stops before it, and the reference videos prove an audience will sit through a methodology
beat if it comes early and in plain words); the "where this breaks down" caveat; the twist
slot; the closing question.

**Changed:**

- **The record beat is now the story.** Instead of "tying Henry's record at the time", the
  script lands that the record then stood six more years until Fernandes broke it last
  season. Same fact, far more weight — and it's the episode's best visual.
- **Numbers that couldn't be verified are gone**: the 800+ appearances/200+ goals aggregate,
  the 125 caps, the 33 big chances, and the all-competitions 16/22/48. See `fact-check.md`.
  The all-competitions line is replaced by the Premier League line, which is confirmed and
  has the advantage that every number on screen comes from one competition.
- **177 City assists became "more than a hundred and seventy"**, to stay on one provider.
- **Jargon stripped.** "Chances created" is the only metric term in the opening two minutes
  and the visual explains it as passes that led to a shot. No xA, no progressive carries,
  no per-90 until a list entry actually needs one, and then it gets one plain sentence.

**Removed:** the "Not who you'd want — who could actually have done the job" subtitle. It was
on-screen text repeating a point the narration already makes, which is exactly the habit
Part 3 asks me to break.
