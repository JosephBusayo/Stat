# Episode formats, and what each one is allowed to put on screen

The channel is widening past "compare two players on provider statistics".
Comparisons stay the spine; the rest are side formats. This file exists because
the widening has one specific failure mode, and it is not the obvious one.

The obvious worry is that speculation is unserious. It is not the problem.
Speculation is good television and the audience knows what it is watching.

**The problem is speculation wearing statistics.** "Ronaldo at Barcelona would
have scored six hundred" is the sentence that ends the channel — not because
it is speculative, but because it is a *number*, rendered in the same
typeface, with the same confident bar chart, as the 110 league goals we can
actually source. One invented figure in one speculative episode retroactively
makes every real figure in every other episode look like it might also have
been invented. The credibility is shared across the whole catalogue, so it can
be spent from any episode.

So: speculate freely, argue hard, but **never let a guess take numeric form.**

---

## The four tiers

Every claim in every episode is one of these. The tier decides what the screen
is allowed to show.

### Tier 1 — Measured

A figure from the statistics provider, through the pipeline in `data/`.
Lewandowski's 110 league goals; an aerial duel rate; a z-score.

- On screen: the number, free-standing. This is the house style.
- Traceable to a cached response, which is why the cache is kept forever.
- Governed by the one rule in `CLAUDE.md`.

### Tier 2 — Documented

A published fact that is not a measurement of play: Ballon d'Or voting results
and runners-up, transfer fees, trophies, appearances at a club, dates, squad
lists, manager tenures.

Verifiable, but **not** the same kind of object as Tier 1, and the difference
matters in a way that is easy to miss:

> A historical statistic never changes, so a cached response is true forever.
> A web page can change, be corrected, or disappear, and sources disagree with
> each other — on fees especially, where "€100m" is often a reported figure
> nobody has confirmed.

Therefore Tier 2 needs a discipline Tier 1 does not:

- cite the source *and the date it was read*, stored alongside the figure;
- prefer the body that awards or records the thing (UEFA, France Football, a
  league's own site) over aggregators and news write-ups;
- where sources disagree, say so on screen rather than picking the tidier one;
- a reported fee is labelled *reported*.

### Tier 3 — Argued

A conclusion we draw from Tier 1 and Tier 2 evidence. "Why Manchester United
are bad now" is this: the evidence is measured, the causal story is ours.

- On screen: the evidence as numbers, the conclusion as words.
- The argument must be falsifiable and the counter-case stated. If the numbers
  support two readings, give both — an episode that pretends the data settles
  a contested question is doing the same damage as an invented figure, more
  slowly.
- Never render a conclusion as a score. No "dysfunction index".

### Tier 4 — Counterfactual and opinion

"If Messi and Ronaldo had never existed." "If they had swapped clubs." "The ten
most likeable players." There is no fact of the matter.

- **No numbers at all beyond Tier 1 and Tier 2 figures used as context.**
  Real goals in the real world: fine. A projected total in an imagined one:
  never, in any form — not a bar, not a score, not a "simulated" figure, not
  "about". The moment a counterfactual acquires a decimal point it is lying in
  the channel's own voice.
- Labelled on screen, in the title, and in the first fifteen seconds.
- The reasoning is shown so the viewer can disagree. A counterfactual is an
  argument, not a reveal.

---

## The ideas on the table, by tier

| Idea | Tier | Buildable now? |
|---|---|---|
| Who wins the Ballon d'Or without Messi and Ronaldo | **2**, mostly | Yes — strongest of the set |
| Why is Manchester United so bad now | 3 | Yes, with collection |
| If Messi and Ronaldo had swapped clubs | 4 | Yes, and cheap |
| Top ten most likeable players | 4, no evidence base | Yes, but see the warning |

### The Ballon d'Or idea is better than it looks, and it is Tier 2

The instinct is that "who would have won" is speculation. It mostly is not,
and that is what makes it the best idea here.

**The Ballon d'Or publishes full voting results, including who finished
second.** So for each year in the Messi–Ronaldo era the question "who would
have won without them" has a largely documented answer: *the player the voters
actually ranked behind them*. That is not a guess. It is a published fact that
almost nobody has lined up year by year, which is exactly the shape of a good
episode — surprising, and true.

It needs no statistics collection at all, so it does not compete with the
comparison episodes for API quota.

Two honest edges to handle on screen:

- Removing the winner does not simply promote the runner-up. Voters rank a
  ballot; with two names absent, lower preferences would have shifted in ways
  the published result cannot tell us. So the claim is "the voters' next
  choice", **not** "the player who would have won". Say the narrower thing.
- Some years need no counterfactual: 2018, 2020 and 2022 were not won by
  either man. Those years are the control group, and saying so is a beat.

**Scope, unverified and to be checked before scripting:** the run is commonly
taken as 2008 to 2023. Ronaldo's 2008 win and Messi's 2023 win are confirmed;
the year-by-year winners and every runner-up are **not yet verified here** and
must be read off a primary source and cited before a word is written. A first
search returned a partial and partly ambiguous picture, and filling the gaps
from memory is precisely how three false lines reached a finished cut (findings
§30).

### The likeability idea is a different channel

It will perform. It also has no evidence base, and it trains the audience to
read our lists as opinion. Once a viewer has watched us rank players on
likeability, the striker rankings look like the same activity with more
decimals.

Recommendation: if it is made, make it under a visibly separate strand — its
own title card and its own name — so the brand that means "we checked this"
is not the brand that means "here's what we reckon". Not a refusal; a
recommendation about where to spend the credibility.

---

## Sourcing, as it actually stands

Tested, not assumed:

| Source | State |
|---|---|
| SportsAPIPro | Working. Player and season statistics only — **no awards, honours or fees.** |
| fbref.com, whoscored.com | **Cloudflare challenge.** The sites refuse automated access; not to be worked around. |
| api.football-data.org | 403. |
| understat.com | Reachable, but league pages returned no parseable data, and it carries only shots/xG/goals/assists from 2014/15. |
| Wikipedia | Fetchable, and carries full Ballon d'Or voting tables. Good as a starting point and a cross-check, not as a sole citation for a headline figure. |
| News platforms | Fetchable individually. Each needs source plus date-read recorded. |

**Not a lead:** `aws.fbref.com` surfaces in search results with an awards path
while `fbref.com` returns a Cloudflare challenge. Do not try it. The challenge
is fbref refusing automated access to their content, and reaching the same
content through another of their hostnames is circumventing that refusal rather
than finding a new source. The same goes for any mirror, cache or alternate
host of a site that has turned us away. If fbref's data is wanted, the route is
their stated terms, not a side door.

Anything Tier 2 goes in `data/documented/` as a small JSON file per topic:
the figure, the source URL, the date read, and a note where sources disagree.
Same principle as the statistics cache — fetch once, keep the evidence, and let
anyone check the claim against what was actually read.
