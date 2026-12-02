# Part 1 — Reference video analysis

**Source videos:** two YouTube Shorts by @OffHours23 (`OffHours`)
- `oEln_v1f5Vs` — "Stephen Curry's Basketball Twin 🧬" — 119 s
- `LXpriUfY4tQ` — "Kawhi Leonard's Basketball Twin 🧬"

**Evidence used, and its limits.** The `/watch` skill is installed and working. It retrieved the
**full narration transcript of both videos** (video 2 in the original English; video 1 as
YouTube's Arabic auto-translation, because the English track was rate-limited on the retry).
The **video streams themselves could not be downloaded** — YouTube returns "Sign in to confirm
you're not a bot" to this datacenter IP — so there are **no frames and no visual timeline**.
Visual evidence is therefore limited to the published opening frames (the thumbnails), which
are high resolution and legible.

What this means in practice: **structure, narration, pacing and engagement technique are now
established from primary evidence.** Transitions, animation style, on-screen graphics and
music are **not** — anything said about them below is marked as inference.

---

## 1. The format, decoded

Both videos run the identical skeleton. This is a hard template, not a loose style.

| # | Beat | Share of a 119 s video | What happens |
|---|---|---|---|
| 1 | **Hook** | ~0–8 s | Name, two or three headline accolades, one personality detail, then the question |
| 2 | **Methodology** | ~8–25 s | How the model works, stated fast and in plain language |
| 3 | **Subject profile** | ~25–35 s | The subject's peak production in one sentence |
| 4 | **Countdown 5 → 2** | ~35–70 s | Four runners-up, ~8 s each, rigid two-part formula |
| 5 | **The #1 reveal** | ~70–95 s | The answer, with the most specific numbers in the video |
| 6 | **Caveat / robustness** | ~95–105 s | Where the model is weak, or proof it's stable |
| 7 | **The twist** | ~105–112 s | The name the viewer expected, and where it actually finished |
| 8 | **CTA** | ~112–119 s | "Who should I run next?" |

### Beat 1 — the hook

> "Kawhi Leonard. Two finals MVPs, two defensive player of the year awards, and he barely says
> a word. So, who's actually played like him? I ran them through my stat twin model to find out."

Three moves in eleven seconds: **credentials** (why this player is worth 2 minutes),
**a human detail** ("he barely says a word" — personality, not statistics), then **the question
plus the promise of a method**. No channel intro, no "hey guys", no logo sting.

### Beat 2 — methodology, early and in plain words

> "Quick rundown on how it works. It takes every player since 1974 with at least 10,000 career
> minutes, almost a thousand careers, and ranks each guy against his own era. It looks at way
> more than the box score. Where his shots come from, how often he creates his own shot, how
> efficient he is from each spot, his defense, and even his height, weight, and wingspan. Then
> it finds whoever lines up closest over his whole career and in his prime."

**This is the most important thing the format does, and the easiest to underrate.** Seventeen
seconds spent on methodology, at position two, before any result. It establishes four things:
population and inclusion threshold; **era normalisation**; that the inputs go beyond the box
score; and that there are two separate matching modes (whole career *and* prime). Everything
after it is received as a finding rather than an opinion.

### Beat 4 — the countdown formula

Every runner-up is **what matches, then what doesn't**, in one or two sentences:

> "Number five is Rudy Gay. Similar size and he took a lot of the same kinds of shots, **but**
> he wasn't as efficient and he never scored like Kawhi in his prime."

> "Number three is Vince Carter. Same build, same kind of scorer, and he created a ton of his
> own shots, **but** Kawhi was the more efficient scorer and on defense it's not close."

The symmetry does the persuasive work: by conceding something on every single entry, the video
reads as fair, and by withholding something on every entry it keeps the #1 slot earned.

### Beat 5 — the reveal is the most specific moment

> "Kawhi's basketball twin is Jaylen Brown. They're the same height and 2 lb apart, both have
> long arms and their primes line up. Kawhi at about 24 6 and 3, Jaylen at 25 6 and 3 and 1/2."

Precision is deployed as payoff. The runners-up get adjectives; the winner gets numbers.

### Beat 6 — admitting the limits, on purpose

> "…by the numbers the better defender, **but stats don't really capture on-ball defense**, and
> anyone who watches Jaylen knows he's a really good [defender]."

Video 1 does the robustness version instead:

> "I re-ran the model 300 times with different weights. Kyrie won every time. And if you only
> look at the stat sheet — points, rebounds, assists, steals, blocks — it still holds up. Of
> 1,200 players, Pete Maravich is the only one closer to Curry on the stat sheet than Kyrie."

So the format has two interchangeable credibility beats: **state a weakness**, or **prove
stability**. Either one lands as honesty.

### Beat 7 — the twist is the engagement engine

> "And here's the crazy part. Paul George's career numbers are almost identical to Kawhi's, and
> he didn't even make the top five. He finished sixth."

Video 1: *"If you were expecting Damian Lillard, he's sixth."*

**This is the single best device in the format.** It names the answer the viewer was already
typing into the comments and resolves it — which simultaneously validates them, surprises them,
and gives them something to argue with. It is also why the videos get comments.

### Beat 8 — CTA that feeds the pipeline

"Who should I run next?" — generates comments *and* sources the next episode.

---

## 2. Engagement techniques identified

1. **Method as authority.** Disclosed early, in plain speech, with concrete numbers (1974, 10,000 minutes, ~1,000 careers).
2. **Era normalisation stated out loud.** Pre-empts "you can't compare different decades".
3. **Concede-then-withhold** on every runner-up. Feels fair, keeps tension.
4. **Precision escalates toward the reveal.**
5. **Volunteered limitation or robustness proof.** Buys trust cheaply.
6. **Expectation subversion by name.** The strongest comment-bait in the format.
7. **Countdown structure.** Viewers stay for #1.
8. **Open CTA** that doubles as content sourcing.

---

## 3. What we adapt for football — and what changes

We have **6–7 minutes instead of two**. The beats survive; each one gets room.

| Beat | Reference (119 s) | Ours (~6–7 min) |
|---|---|---|
| Hook | 8 s | 15–20 s — subject, honours, the question |
| Methodology | 17 s | 35–45 s — **more important for football**, because we normalise by competition *and* season, not just era |
| Subject profile | 10 s | 45–60 s — role and tactical function, not just output; peak season identified and justified |
| Countdown | 8 s per player | **45–60 s per player** — adds best-season head-to-head, tactical role, trophies/cup runs, and the replacement question |
| Reveal | 25 s | 60–75 s — full side-by-side, where they split |
| Caveat | 10 s | 30 s — missing metrics named explicitly, league-strength caveat |
| Twist | 7 s | 20–30 s — the expected name and where it actually placed |
| CTA | 7 s | 15 s |

**Football-specific additions the reference has no equivalent for:**

- **Competition labelling on every number.** Basketball has one league; we have six plus two
  European competitions. Every figure carries its competition and season.
- **Cup achievements as context.** This is where your cup decision lands naturally — trophies
  and finals belong in the player profile and the verdict, never in the per-90 bars.
- **Tactical role, not just position.** A deep-lying playmaker and a box-to-box midfielder can
  have near-identical output and be unusable as substitutes for each other.
- **The replacement question**, which the reference never asks: could this player actually do
  the job, in that team, in that system?

---

## 4. Do-not-copy list (now evidence-based)

**Language.** "stat twin", "basketball twin", "Who should I run next?", "here's the crazy part",
"Quick rundown on how it works", "The Doppelganger Files", numbering episodes as "EP. 03 —".

**Visual identity** (from the opening frames): cream/off-white ground with a faint **graph-paper
grid**; serif display lockup with a coloured italic second word and a hard full stop;
letterspaced **monospace** uppercase for eyebrow and metadata; cut-out player photo centred on
plain paper with a soft drop shadow; the `NAME · TEAM · YEARS` caption treatment.

**Structure is not copyrightable and we are keeping it** — hook, method, countdown, reveal,
caveat, twist, CTA is a general documentary/listicle shape. What we will not do is reproduce
their wording, their graphics, their branding, or their beat timings verbatim.

---

## 5. Still unknown

Because the video streams could not be downloaded:

- On-screen graphic style in motion, transitions, and how statistics are animated.
- Music: presence, genre, and how it is mixed under the narration (the transcript shows
  `[music]` markers scattered through video 2, so there is a continuous bed, but nothing more).
- Narration voice and delivery, beyond what the word rate implies. Measured from the caption
  file: **414 words in 129.7 s = 191 words per minute.** That is brisk, not leisurely. It sets
  our script length: a 6.5-minute episode is roughly **1,150–1,250 words**, not the ~700 a
  slower read would need. Our Kokoro narration at `speed: 0.96` runs about **171 wpm**, a
  little slower than the reference, which suits football terminology and unfamiliar names.

To close these: a Gemini API key would let `/watch` send the videos to Google's video model,
which does not need a local download and would not hit the bot check.
