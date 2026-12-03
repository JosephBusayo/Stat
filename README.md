# Stat for Stat

A pipeline that turns verified football statistics into narrated, animated
player-comparison videos for YouTube — data, comparison model, script, voice, motion
graphics, mix and delivery, end to end and repeatable.

**Status: episode 001 delivered. Episode 002 in planning.**

If you are an agent or a developer picking this up cold, read
**[`CLAUDE.md`](CLAUDE.md)** first — it is the working guide — then
[`.claude/skills/statvideo/SKILL.md`](.claude/skills/statvideo/SKILL.md), which holds
the method and the reasoning behind it.

---

## What it produces

A six-to-seven minute landscape video that answers one question with evidence:

> **Episode 001 — Who could actually replace Kevin De Bruyne?**
> 6m34s · 1080p30 · −14 LUFS · 82 subtitle cues
> *Finding:* Bruno Fernandes's 2025/26 matches De Bruyne's 2019/20 on identical big
> chances (33), identical key passes (137) and identical appearances (35) — and
> Fernandes is the player who broke De Bruyne's assist record.

Structure, which the skill explains in full:

```
hook → legacy → peak season → call for guesses → premise → method
     → countdown 5→1 → historical tier → career comparison → caveat → twist → close
```

---

## The rule the whole thing serves

**No number goes on screen that cannot be traced to a source.** Where the data runs
out, the video says so and ranks that era separately rather than pretending. An
audience that disagrees with the result but understands how it was reached is a better
outcome than one that is merely impressed.

---

## Quick start

```bash
# 1. fonts (Satoshi is not committed — see CLAUDE.md on licensing)
scripts/fetch-fonts.sh

# 2. data — cache-first; re-running costs no quota
node data/cli.mjs quota

# 3. narration — records only lines that have no audio yet
cd video && node scripts/record-new.mjs

# 4. cue timings — regenerate after ANY script change
node scripts/timings.mjs

# 5. render in resumable chunks, then subtitles
TOTAL=<frames> bash scripts/render-chunked.sh
node scripts/subs.mjs
```

Mixing, normalising and the upload encode are in [`CLAUDE.md`](CLAUDE.md).

---

## Scope

Top divisions of **England, Germany, Spain, France and Italy**, plus the **UEFA
Champions League**. Domestic and European cups are **achievement context only** —
trophies and finals get mentioned, but never feed a per-90 figure.

Coverage is not uniform across eras, and that shapes every script:

| Seasons | Stat categories available |
|---|---|
| 2015/16 → present | 26 — key passes, big chances, passing, duels, dribbles |
| 2014/15 and earlier | 5 — goals, assists, cards |

The two tiers are ranked **separately**. No player is ever scored on a metric that
did not exist in their era.

---

## Layout

| Path | What it is |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Working guide — pipeline, commands, brand, gotchas |
| `.claude/skills/statvideo/` | The method, as an installable skill (`/statvideo`) |
| `data/` | Provider adapter, permanent cache, pooling, similarity, career model |
| `model/methodology.md` | How candidates are selected and compared |
| `episodes/001-de-bruyne/` | Script, fact-check, storyboard, findings |
| `video/` | Remotion project — scenes, components, narration, build scripts |
| `thumbnail/` | HTML → Playwright thumbnail renderer |
| `DELIVERY.md` | What shipped, and the known gaps |

`prototypes/`, `render/`, `build/` and `assets/voice-samples/` are **superseded** and
kept only for history. The live renderer is `video/`.

---

## Stack

Remotion (React) for motion · ElevenLabs for narration · SportsAPIPro for statistics ·
FFmpeg for mix and delivery · Playwright/Chromium for thumbnails.

## Licensing

Player photographs are credited on-frame and in the description. Club crests are
trademarks and are never used as assets. Typefaces: **Archivo** (OFL, committed),
**Satoshi** (ITF Free Font License — commercial use and self-hosting permitted,
redistribution not; see [`CLAUDE.md`](CLAUDE.md)).
