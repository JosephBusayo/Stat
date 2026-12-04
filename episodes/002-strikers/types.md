# Striker types — definitions, metrics, and whether we actually have them

Built the right way round. The first attempt took four types from the brief and
then went looking for metrics to fit them, which is how the categories ended up
resting on aerial duels and a near-constant. This starts from the job, names the
metrics that would measure it, and only then checks the data.

Every metric below was tested for **discriminating power** on the 15 collected
strikers — three peak seasons each, league and Champions League pooled. A metric
that barely varies across elite strikers cannot separate them, however sound it
looks: z-scoring a near-constant turns noise into a confident number.

| Reading | sd / mean |
|---|---|
| strong | > 0.30 |
| usable | 0.18 – 0.30 |
| weak | 0.12 – 0.18 |
| reject | < 0.12 |

## Availability, settled

All of the following are **fully populated** — 100% of cached player-seasons —
across the 108-field tier: Big 5 leagues from **2015/16**, Champions League from
**2003/04**.

Not usable, and why:

| Field | Problem |
|---|---|
| `shotsFromInsideTheBox` / `OutsideTheBox` | Reconciles with the shot total in **every** season from 2019/20 and **none** before. Half the window has no trustworthy shot location. |
| `touchesInOppBox` | Present in 13% of collected league rows. Effectively 2025/26 only. |
| `expectedGoals`, `expectedAssists` | 43% of league rows, 25% of European. Recent seasons only. |
| `topSpeed`, sprints, distance covered | 2025/26 only. |
| `goalsFromInsideTheBox` share | Present throughout, but ranges 0.77–1.00 across elite strikers — **sd/mean 0.066**. Rejected: every elite striker scores ~93% of his goals in the box. |
| Hold-up play, directly | No "passes received under pressure" or "possession retained in contact" field exists. Measured by proxy below. |

---

## The types

### 1. Target man — holds the ball up and wins it in the air

The job is to be the out-ball: receive long, keep it under contact, bring others
into play. Heading is part of it, not the whole of it — and the first attempt
measured only the heading, which is why Ronaldo and Kane came out as target men.

| Metric | Direction | sd/mean | |
|---|---|---|---|
| aerial duels **contested** per 90 | up | 0.549 | strong |
| headed-goal share | up | 0.507 | strong |
| **ground duels won per 90** | up | 0.440 | strong |
| **fouls won per 90** | up | 0.362 | strong |
| **dispossessed per 90** | down | 0.351 | strong |
| aerial win % | up | 0.207 | usable |

Contested, not won: won per 90 *is* contested × win %, so pairing it with the
percentage counts the rate twice. Ground duels won, fouls won and dispossessions
are the hold-up proxies that were missing — a forward who receives with his back
to goal and keeps the ball wins duels on the floor and gets fouled; one who
cannot keep it is dispossessed.

### 2. Box operator — scores, and does nothing else

Not "converts well". Conversion % is the **weakest metric available** (0.140),
and it was the only positive term the category had left. What marks a poacher is
how little else he does.

| Metric | Direction | sd/mean | |
|---|---|---|---|
| **touches per 90** | down | 0.273 | usable |
| **passes per 90** | down | 0.332 | strong |
| key passes per 90 | down | 0.290 | usable |
| big chances missed per 90 | up | 0.278 | usable |
| offsides per 90 | up | 0.435 | strong |
| conversion % | up | 0.140 | weak — minor term |

Big chances missed as a *positive* is deliberate and worth saying out loud: it
measures being in the position to miss them. A forward who is never on the end of
a big chance has none to miss.

### 3. Complete forward — scores and creates, both at elite level

| Metric | Direction | sd/mean | |
|---|---|---|---|
| non-penalty goals per 90 | up | 0.207 | usable |
| assists per 90 | up | 0.345 | strong |
| big chances created per 90 | up | 0.451 | strong |

A **conjunction**: the composite takes the weaker of the two halves rather than
averaging, so goals alone cannot buy entry. On the 15 collected this leaves the
category nearly empty — almost nobody inside an elite set clears both halves —
which is a finding, not a fault.

### 4. False nine — drops in and creates

| Metric | Direction | sd/mean | |
|---|---|---|---|
| **own-half passes per 90** | up | 0.296 | usable |
| passes per 90 | up | 0.332 | strong |
| opposition-half passes per 90 | up | 0.423 | strong |
| key passes per 90 | up | 0.290 | usable |
| shots per 90 | down | 0.246 | usable |
| offsides per 90 | down | 0.435 | strong |

Own-half passes are the signature and were missing before: a forward who drops
into midfield completes passes in his own half, and a pure number nine does not.
Low offsides is the mirror of the box operator — he is not playing the last
defender's shoulder, he is coming away from him.

### 5. Pressing forward — leads the press and wins it high

**The two strongest discriminators in the entire dataset**, and absent from the
first four types altogether.

| Metric | Direction | sd/mean | |
|---|---|---|---|
| **tackles + interceptions per 90** | up | 0.627 | strong |
| **possession won in attacking third per 90** | up | 0.606 | strong |
| fouls committed per 90 | up | — | context |

Range is wide: 0.34 to 2.26 tackles+interceptions per 90, 0.08 to 1.01 for
possession won high. This separates these players better than anything else
available.

### 6. Runner — attacks the space behind

| Metric | Direction | sd/mean | |
|---|---|---|---|
| **successful dribbles per 90** | up | 0.660 | strongest in the set |
| offsides per 90 | up | 0.435 | strong |
| touches per 90 | down | 0.273 | usable |
| own-half passes per 90 | down | 0.296 | usable |

Offsides is the honest proxy for running the shoulder of the last defender, and
it has real spread (0.32 to 1.64 per 90). Top speed and sprint counts would be
better and exist only from 2025/26, so they are not used.

### 7. Wide forward — comes in off the line

| Metric | Direction | sd/mean | |
|---|---|---|---|
| crosses attempted per 90 | up | 0.536 | strong |
| successful dribbles per 90 | up | 0.660 | strong |

Included for completeness. Arguably not a striker type at all, and it is where
Salah and Mbappé would go — both of whom the first attempt filed as false nines.

---

## What this changes

Three of the four original types were being measured by the wrong things:

- **target man** on heading alone, with hold-up play unmeasured though three
  proxies for it were sitting in the data
- **box operator** on conversion %, the weakest metric available, after its
  required metric turned out to be a near-constant
- **false nine** with no measure of dropping in, though own-half passes were there

And the two sharpest signals in the data — pressing and dribbling — defined no
category at all.

Six usable types is more than an episode can carry. Four or five is the format,
so the choice is which to drop, and that is in `plan.md`.


---

## Final: four roles, as leaderboards

Chosen 2026-12-04: **target man, poacher, false nine, pressing forward.**
Complete forward dropped (it duplicates the overall ranking, and the conjunction
left it with one name); runner dropped.

Not exclusive categories — each role is a **leaderboard over five metrics ranked
by importance to that role**, so a player can appear in two. See
`model/methodology.md` for the weighting and the three metrics rejected by
measurement.

Standing on the collected fifteen, three of the four are sound. **Pressing
forward is not**, and cannot be until the pool stops being selected by goals.
