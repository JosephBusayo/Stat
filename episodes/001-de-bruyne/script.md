# Episode 001 — Who could replace Kevin De Bruyne?

**Format:** long-form landscape (YouTube) ~6–7 min + full-length portrait (TikTok)
**Subject:** Kevin De Bruyne — central/attacking midfield
**Narration:** Kokoro `af_heart` at `speed: 0.96` — measured at ~171 words per minute
(the reference videos run at 191 wpm; see `docs/reference-analysis.md`)
**Target length:** ~1,150–1,250 words of narration for a 6.5-minute episode

## Fact status legend

- ✅ **verified** — checked against multiple independent sources
- ⚠️ **needs check** — plausible, sourced once, confirm before publishing
- 🔲 **BLOCKED** — requires the stats API; must not be written or spoken until it exists

**Nothing marked 🔲 appears in the rendered first minute.** Those scenes are not built yet.

---

## PART 1 — First minute (BUILT)

### Scene 1 · Hook — 0:00–0:14 (~24 words)

> Kevin De Bruyne spent a decade making the hardest pass in football look like the obvious one.
> So here's the question. Could anyone else have done it?

**On screen:** portrait card, duotone. Eyebrow `CENTRAL MIDFIELD · THE REPLACEMENT`.
Headline **"Who could replace Kevin De Bruyne?"** Sub: "Not who you'd want. Who could actually
have done the job."
**Credit:** "Erik Drost / CC BY 2.0" burned into the portrait frame.

### Scene 2 · Why he's the hard case — 0:14–0:34 (~34 words)

> In 2019/20 he scored thirteen Premier League goals and set up twenty more. Twenty assists
> equalled the competition record. He won back-to-back PFA Players' Player of the Year awards,
> and six league titles along the way.

**Facts used**
- ✅ 2019/20 Premier League: 13 goals, 20 assists; the 20 equalled the single-season record
- ✅ PFA Players' Player of the Year in consecutive seasons (2019/20, 2020/21)
- ⚠️ Six Premier League titles — confirm against an official Premier League or club source before publish
- ✅ Premier League Player of the Season 2019/20

**On screen:** same portrait, honour chips animating in, then a large **20** with
"assists in 2019/20 — equalling the Premier League record".

### Scene 3 · The method — 0:34–1:00 (~44 words)

> So I built a model to answer it. It only compares players who actually did the same job.
> It scores every season against the players in that same competition that same year. And it
> weights the metrics that matter for the role, not one formula for everyone.

**On screen:** three numbered panels — *Same job, not just the same position* / *Judged against
their own league and season* / *Weighted for the role*.
**Footer:** "Model v0 · methodology published in the repository".

**Note on honesty:** this beat deliberately claims only what the model will actually do. The
reference videos quote a population size and a minutes threshold here; we will add ours once
the data layer exists, and not before.

---

## PART 2 — Remainder (NOT BUILT — blocked on data)

### Scene 4 · His peak season, defined — 1:00–1:45
Explain the peak-season method, then apply it. 🔲 Needs: season-by-season minutes, goals,
assists, chances created, xA for every De Bruyne season.

### Scene 5–9 · Countdown 5 → 2 — 1:45–4:15
~45 s per player. Each entry: what matches → what doesn't → best-season head-to-head →
trophies and cup runs as context. 🔲 Needs: the similarity model and per-90 data for every
candidate across the Big 5 + UCL/UEL.

### Scene 10 · The closest match — 4:15–5:30
Full side-by-side on the peak seasons, then where they split. 🔲 Blocked.

### Scene 11 · Where the model is weak — 5:30–6:00
Named missing metrics, league-strength caveat, minutes caveat. Partly writable now; the
specific gaps depend on what the provider returns.

### Scene 12 · The twist — 6:00–6:30
The name everyone expects, and where it actually placed. 🔲 Blocked — and this beat is only
worth doing if the result is genuinely surprising. It cannot be manufactured.

### Scene 13 · Close — 6:30–6:45
Verdict in one line, then the question to the audience. Writable now.

---

## Production notes

- **Cups:** appear in Scene 2 and the per-player profiles as achievements only — trophies won,
  finals reached. No cup number enters a per-90 bar.
- **Competition labels:** every statistic on screen carries competition and season.
- **Pronunciation:** add De Bruyne (`də ˈbrœynə`, anglicised "de BROY-nuh") to
  `data/pronunciation.yml` and check how `af_heart` says it before final render.
- **Sources:** every ✅ and ⚠️ fact gets a source line in the episode's `sources.md` before publish.
