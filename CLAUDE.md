# Stat for Stat — working notes for whoever picks this up

A repeatable pipeline that turns verified football statistics into narrated,
animated comparison videos for YouTube. One episode is shipped; the system is built
to make the next one cheap.

**Read this file, then `.claude/skills/statvideo/SKILL.md`.** The skill holds the
method — why the comparison works the way it does, what breaks, and what not to do.
This file holds the mechanics of *this* repository.

---

## The one rule

**Never put a number on screen that cannot be traced to a source.** No estimates, no
rounding a gap away, no filling a third bar because the layout wants one. If a metric
does not exist for a player or an era, say so on screen and rank them separately.

An honest gap is a story beat. An invented figure ends the channel.

**This holds in speculative episodes too, where it is easier to forget.** The
channel is widening into counterfactuals and opinion pieces ("who wins the
Ballon d'Or without Messi and Ronaldo", "if they had swapped clubs"), and the
risk there is not that speculation is unserious — it is **speculation wearing
statistics.** A projected goal total for an imagined career, rendered in the
same typeface and the same bar chart as a sourced figure, makes every real
number in the catalogue look like it might also have been invented.
Credibility is shared across every episode, so it can be spent from any one of
them. Speculate freely; never let a guess take numeric form. Formats, tiers and
what each may show: `model/formats.md`.

---

## Pipeline

```
1 research  →  2 RESOURCE PACK  →  3 script  →  4 audio  →  5 video  →  6 mix and deliver
                      ↑                ↑            ↑
                 owner approves   owner approves  owner hears it
```

Work in that order. Every stage has a failure mode that only shows up later, and the
later it shows up the more expensive it is — which is the whole reason the gates
exist where they do.

**Nothing is built before the owner has approved the resource pack.** No scene, no
component, no render, no thumbnail. **Nothing is recorded before the owner has
approved the script.** These two are gates, not suggestions: the work stops and
waits. See "The order of work" under the standing rules for why, and
`episodes/RESOURCE-PACK.md` for what a pack has to contain.

The data, model, script, voice and render *mechanics* are unchanged and are
documented stage by stage below; what changed is when the owner sees them.

### 1a. Research: data — `data/`

Cache-first. The SportsAPIPro free tier allows **100 requests a day**; historical
figures never change, so every response is hashed by endpoint and kept forever in
`data/cache/`. Re-running a command costs nothing. The adapter reads remaining quota
from the API's own headers and **refuses to start when two requests remain**.

```bash
node data/cli.mjs quota
node data/cli.mjs seasons <competition>
node data/cli.mjs pool <competition> <season>
node data/cli.mjs shortlist ...
node data/cli.mjs player-positions       # /players/{id} -> positionsDetailed
node data/cli.mjs plan-decade            # writes the collection plan
node data/cli.mjs key-swapped            # after the owner supplies a new key
node data/cli.mjs sweep ...        # expensive: one request per competition-season
```

**Three endpoints, and they carry different things.** This cost a wrong
conclusion once — see findings §31 — so it is written down:

| Endpoint | Gives | Position? |
|---|---|---|
| `/tournament/{t}/season/{s}/top-players` | censored top-50 per category | one letter, `F`/`M`/… |
| `/players/{p}/tournament/{t}/season/{s}/statistics` | the 108-field season row | **none at all** |
| `/players/{p}` | profile | **`positionsDetailed`**: `ST`, `LW`, `AM`, … |

The single letter cannot separate a striker from a winger — Messi and Sterling
are both `F`. `positionsDetailed` can: Messi is `ST/RW/AM`, Sterling is `LW/RW`.
**A player is a centre-forward iff `positionsDetailed` contains `ST` or `CF`**,
and that is the only position rule anywhere in the pipeline. Before concluding
the provider lacks a field, check all three.

**A new key:** the owner pastes it into the secure credential form, never into
chat, and the proxy injects it. Then run `key-swapped` — the quota guard refuses
at two remaining, and after a swap that figure belongs to the spent key, so
without it the guard refuses every call on a fresh allowance.

Already cached: Big 5 + Champions League **2015/16 → 2026/27**, Big 5
**2000/01 → 2014/15**, and Champions League **2003/04 → 2014/15**. 175 responses.
Champions League 2000/01–2002/03 exist as seasons but return no players. A new subject usually needs only
shortlist lookups, which is a few dozen requests.

**The era boundary is real and shapes every script — but it is per competition,
not global.** Measured 2026-12-04, correcting what this file said before:

| Source | Deep data from |
|---|---|
| Big 5 domestic leagues, pooled lists | **2015/16** (26 categories; 5 before) |
| **Champions League, pooled lists** | **2003/04** (23–26 categories) |
| Per-player endpoint, domestic | 2015/16 (108 fields; **16** before) |
| **Per-player endpoint, Champions League** | **2003/04** (108 fields) |

So Drogba's 2009/10 *league* season returns 16 fields and no aerial data, while his
2009/10 *Champions League* season returns aerial duels, heading, box location and
conversion. A player written off as unmeasurable in their era may be fully measurable
in Europe.

The per-player endpoint has a second boundary of its own: 108 fields through about
2020, 139 from roughly 2025/26, the extra 31 being `touchesInOppBox`, `expectedGoals`,
`expectedAssists` and physical data. **Never build a comparison on those**: it would be
era-correlated and would flatter whoever played most recently.

Never score a player on a metric that did not exist in their era; rank separately
across tiers and say so once, on screen.

### 1b. Research: model — `model/methodology.md`, `data/similar.mjs`, `data/career.mjs`

Similarity is **distance from the reference**, not rank in the population. Ranking is
on **raw totals** — league normalisation exists (`normalise-season.mjs`) but is for
spoken commentary only, never for reordering a table.

**Position is a filter for episode 002, and was not for 001.** In 001 a
wing-back who created as many big chances belonged in the comparison, with the
difference named out loud. In 002 the question is which *striker* does each job,
so a winger who scores is not an answer however good his numbers are: lists are
filtered to `positionsDetailed` containing `ST` or `CF`. Everyone in the pool is
still *scored*, and anyone held out who would have placed is named with the
position he is listed as — which is what makes the exclusion defensible rather
than just a smaller pool.

**Episode 002 is a decade model, not a peak model.** A player's profile is his
whole 2015/16 → 2025/26 domestic-league record pooled into one aggregate:
counting stats summed, ratios recomputed from those totals, each rate divided by
the minutes its own field was observed over. Not an average of per-season rates
— that weights a 300-minute injury season as heavily as a 3,000-minute one.
Champions League rows are excluded here, because European coverage across the
pool runs from ten seasons to none and pooling it measures different players in
different competitions.

### 2. Resource pack — `episodes/<id>/RESOURCES.md`

The gate. Written before a word of script, from the template at
`episodes/RESOURCE-PACK.md`. Six sections: subject and angle, every figure with
its source and the date read, the conflicts and traps, an image plan with one
row per intended frame, the ask, and what could not be got. An unsourced row in
the pack is a defect, not a draft — the one rule applies to the pack itself.

Present the strongest three or four facts, the traps and the ask in chat, send
the file, then stop. Do not start the script in the same turn.

### 3. Script — `episodes/<id>/script.md`, `video/narration.json`

`narration.json` is the source of truth. Each entry is `{id, vo, sub}`:
`vo` is the spoken form ("four hundred and twenty two"), `sub` is the written form
("422"). Both are needed; captions and speech are not the same text.

Pace runs ~175 wpm. Budget ~5,500 characters for a 6½-minute episode.

**Every line that asserts something about the data needs a query that proves
it.** `video/claims.mjs` pairs each narration id with a function that must
return true, and it runs **before recording** — recording is the expensive step
and the one that makes an error permanent:

```bash
node video/claims.mjs video/narration-ep2.json data/rows/plan-decade.rows.json
```

A line making a factual claim with no entry fails the check; a line that truly
asserts nothing goes in `EDITORIAL` by name. This exists because three false
lines shipped — "one man in three of the four lists", Kane as "the only man in
three of these four lists", and "the data lists Messi and Salah as midfielders"
— and all three had the same cause: **prose written about a table from memory
while the table sat one query away.** The model was right every time; only the
sentence describing it was wrong, which is invisible on re-reading because the
sentence is plausible and the numbers around it check out. Do not describe a
list you have not just queried.

### 4. Audio: voice — `video/scripts/record-kokoro.mjs`

**Kokoro-82M, Apache-2.0, running locally. Free and unmetered — there is no
character budget and no API key.** The owner moved off ElevenLabs on 2026-12-04.

```bash
bash voice/fetch-model.sh     # 354 MB of weights, gitignored
node video/scripts/record-kokoro.mjs <narration.json> <durations.json> <audioDir> [voice]
```

Current voice: **`bf_lily`** — chosen as a trial from the four British female
voices, replacing ElevenLabs Alice. If it does not hold up over an episode the
fallback is `bf_alice`, which is the nearest match to the old voice. Samples of
all four are in `voice/samples/`.

Install note: `pip install kokoro` **fails** on this container's Python 3.13 —
a dependency compiles against NumPy headers that need a newer Cython. Use
`kokoro-onnx`, which ships prebuilt wheels. Generation runs at roughly three
times real time on CPU.

The recorder records **only lines with no audio yet**. That mattered before
because characters were metered; it still matters for a different reason — a
re-record changes a line's length, which moves every cue frame after it, so
re-recording an unchanged line is a silent way to throw the subtitles out.
To redo specific lines, delete their `.wav` files. To change voice wholesale,
delete the audio directory and reset durations to `{}`.

Per-line pace varies: the recorder prints wpm per line and flags anything
outside 150–210.

### 5. Video: render — `video/`

Remotion. Composition `Episode-Landscape` (there is a `-Portrait` too; it is not
currently delivered).

```bash
cd video
node scripts/timings.mjs            # cue frames from word positions — ALWAYS rerun after a script change
TOTAL=<frames> bash scripts/render-chunked.sh
node scripts/subs.mjs               # .srt from the same durations
```

**Cue timings are generated, never typed.** `timings.mjs` finds each cue's anchor
phrase in the narration and converts its word position to a frame. It fails loudly
when an anchor no longer exists — that is the behaviour you want. If you reword a
line, update its anchor in `ANCHORS` at the top of that script.

**Render in chunks.** A full render is ~25 minutes and the container can restart.
`render-chunked.sh` keeps finished chunks and skips them on a re-run.

**One source of truth for scene lengths.** `src/tails.json` is read by both the
renderer and the subtitle generator. Two copies drifted once and threw the captions
13 seconds out of sync.

### 6. Mix and deliver

```bash
ffmpeg -f concat -safe 0 -i out/chunks/Episode-Landscape.txt -c copy out/joined.mp4
python3 <ffmpeg-skill>/scripts/audio.py out/joined.mp4 \
  --music public/music/bed.mp3 --music-loop --music-volume -19 --duck -o out/mix.mp4
python3 <ffmpeg-skill>/scripts/loudness.py out/mix.mp4 --target -14 --tp -1.0 -o out/master.mp4
```

Then **re-encode for upload**. The master is CRF 16, VFR (an artefact of the chunk
join) and carries a BT.601 matrix tag. The upload encode fixes all three:

```bash
ffmpeg -i out/master.mp4 -vf "colorspace=all=bt709:iall=bt470bg:fast=1,fps=30" -vsync cfr \
  -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a copy -movflags +faststart out/upload.mp4
```

The BT.601 tag is **genuine, not a mislabel** — verified by sampling a flat background
against the ground-truth still, which round-tripped to within one unit. So converting
is correct; relabelling alone would not be.

---

## Working with the owner — standing rules

These are process, not preference. Skipping one means redoing work.

**Every player comparison carries match impact, not just output.** Owner's
instruction, 2026-12-29: alongside goals, assists and the rest, say what the
player did to results — the team's win rate with him and without him, whether
the absence was injury, rotation or a bench role.

*What the provider can and cannot give, probed 2026-12-29.* Six endpoint
shapes were tried for match level data — `/players/{p}/events`,
`/players/{p}/matches`, `/players/{p}/tournament/{t}/season/{s}/matches`,
`/tournament/{t}/season/{s}/matches`, `/teams/{t}/events`,
`/players/{p}/statistics/overall` — and **every one returned Not found.** The
four working endpoints are season aggregates only, so a with and without split
cannot be computed from this provider at all, at any quota. Do not spend calls
rediscovering this; try again only on a paid tier or a different provider.

*So until then, impact comes from two places.* First, the aggregate fields we
do hold that measure effect rather than volume: `rating` with its league rank,
`goalsAssistsSum`, and involvements per game. A player ranked first in his
league for match rating is an impact claim with a source behind it. Second, a
published with and without record where one exists, treated as any other
documented fact, with its source and the date read. **Never estimate the
split.** A win rate is a number, and an invented one is the thing the one rule
exists to stop.

**Cadence: two comparison episodes a week, plus one side topic.** Comparisons
are the spine. The side topic comes from the formats in `model/formats.md`.

**The order of work.** Research, then the resource pack, then the script, then
the audio, then the video. Each arrow in the pipeline above is a place the work
stops and the owner looks at it. Three separate rules used to say pieces of
this — ask for the intro, audit the pictures, record before building — and a
session could read one without the others. They are one rule now.

*Ask for the intro first.* Every episode. The owner supplies a rough opener —
the framing, and the specific things they want said — and the script is built
around it rather than written first and adjusted. The one time a script was
written without this it was rejected outright ("script is very terrible"), and
the rewrite started from the owner's own opener. Ask, wait, then build.

*Then the resource pack, before a word of script.* `episodes/<id>/RESOURCES.md`:
every figure the episode could use with its source and the date it was read,
every conflict and trap, an image plan with one row per intended frame, and a
short plain list of what the owner has to supply. Present the headline facts
and the ask in chat, send the file, and stop. The pack is also where pictures
get audited, which is the part that keeps being learned the expensive way: a
scene built with no face to put in it, or a real photograph from the wrong year
under a caption that names a different one.

*Then record, then build.* Send the owner the narration as an audio file before
any scene exists. He hears the pacing and the read while changing them is still
free. Once cue timings are generated, every re-record shifts every frame after
it.

Every image needs a free licence or the owner's own rights, and a credit in
`CREDITS.md` and `registry.json`; the credit is burned into the frame and goes
in the description. `video/public/players/ep003/` holds the fifteen Ballon d'Or
picks plus Messi and Ronaldo, supplied by the owner.
`data/documented/ballondor-photos.json` holds a freely-licensed alternative for
each of those seventeen — but most are the wrong year and club, so they are a
fallback, not a second angle. `assets/players/` holds the De Bruyne-era images.
`video/public/players/ep004/` holds the Manchester United cast.

**The owner's music bed is the background of every episode unless they say
otherwise.** `video/public/music/bed.mp3`. It goes under the narration in the
preview too, not only in the final mix, because the owner is judging the
episode's feel from that preview. Mix used: music at −20 dB, side-chain ducked
under the voice (threshold 0.03, ratio 12, attack 20 ms, release 500 ms), whole
thing normalised to −14 LUFS. No other ambience — a synthesised room tone was
tried once and removed.

**Silence between lines is part of the audio, not the layout.** Gaps are baked
into each `.wav` by the recorder, so the durations the renderer and the
subtitles read already include them. Owner-set sizes, 2026-12-04, after
three listens: **1.8s between year entries, 1.1s elsewhere, 1.3s where the
episode changes section, and 2.0s before the premise line.** Three successively
smaller settings were each rejected as running the lines too close together —
when in doubt, longer.

There is also a pause **inside** a line. Kokoro has no pause markup, so where a
line opens on a bare year the recorder synthesises the year and the rest
separately and splices `LEAD_PAUSE` (0.4s) between them, so the year lands
before the name arrives. Lines that do not open that way are left alone rather
than split at an arbitrary full stop — on episode 003 three were reworded to
open on the bare year instead, which also makes every year card start the same
way on screen.

**End on the question, and stop there.** The last spoken line of an episode is
*"So, what would you like me to make next?"* (or "what video would you like to
see next?"). Nothing follows it — no "tell me in the comments", no "and I will
make it". The owner has asked for this twice. A silent thanks-for-watching card
follows.

**Three thumbnails and three titles is not the default.** It suited the
striker episode, where the appeal was the controversy. It does not fit every
topic. Ask what the thumbnail should be, and the owner will say when they have
an idea of their own.

## Brand

| | |
|---|---|
| Channel | **Stat for Stat** |
| Display type | **Satoshi** — weights 400/500/700/900. **There is no 800**; CSS resolves a requested 800 up to Black, so display text is pinned to 700. |
| Body type | **Archivo** 400–800 |
| Fallback | Inter |
| Palette | `video/src/theme.ts` — chalk `#EDF1EC`, pitch green `#2F6F5E` (one hero element per frame), terracotta `#C2673F`, gold `#D9A520`, ink `#15201C` |
| Watermark | centred, 8.2% from top, 17% opacity, over the picture so it cannot be cropped off |
| Voice | **Kokoro `bf_lily`**, British, local. Global pace **0.9**. |
| Music | `video/public/music/bed.mp3`, supplied by the owner — **the only background bed.** A synthesised room tone was removed; do not reintroduce ambience. |

### Fonts and licensing

`scripts/fetch-fonts.sh` installs both families. **Archivo is OFL and is committed.**

**Satoshi is ITF Free Font License.** Commercial use, video, broadcast and self-hosting
are all permitted; redistribution through "publicly accessible servers" is not. While
this repository is public the Satoshi files are gitignored. If the repository becomes
private, the gitignore entries at the bottom of `.gitignore` can be removed and the
fonts committed, which makes a fresh checkout self-contained.

---

## Environment gotchas

- **Chromium for Remotion:**
  `--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  Never run `playwright install` — it fetches a version that will not match.
- **API keys are injected by the network proxy, not held in env vars.** Node's `fetch`
  bypasses the proxy and gets a 401. Use `curl` with a placeholder header:
  `-H "xi-api-key: proxy-injected"`.
- **Audio-only re-render** is far cheaper than a full one. If only the mix changes,
  render the composition to `.wav`, remix, and remux onto the existing video with
  `-c:v copy`.

---

## Layout

| Path | What it is |
|---|---|
| `.claude/skills/statvideo/` | **The method.** Read `SKILL.md` and its `references/`. |
| `data/` | Provider adapter, cache, pooling, similarity, career comparison |
| `model/methodology.md` | How players are selected and compared |
| `episodes/001-de-bruyne/` | Script, fact-check, storyboard, findings |
| `video/` | Remotion project: scenes, components, narration, scripts |
| `thumbnail/` | Standalone HTML → Playwright thumbnail renderer |
| `assets/players/` | Player photographs |
| `DELIVERY.md` | What shipped, and the known gaps |

**Superseded, kept only for history — do not build on these:** `prototypes/`,
`render/`, `build/`, `assets/voice-samples/`. The live renderer is `video/` (Remotion).
They can be deleted.

---

## State

Eleven episodes exist. The landscape long cuts came first; everything from 005
onward is a vertical Short, because that is the format that works: the
Manchester United Short took 167 views in its first two hours against 3 views
in a day for the long cut of the same material.

| # | Subject | Cut | Status |
|---|---|---|---|
| 001 | Who could replace De Bruyne | 6m34s landscape, plus a 2m31s Short | delivered |
| 002 | Types of striker, best of the decade | 10m40s landscape | **do not publish**, see below |
| 003 | Ballon d'Or without Messi and Ronaldo | landscape, plus two Shorts | delivered |
| 004 | Why Manchester United are so bad | 10m16s landscape, plus a Short | delivered, published |
| 005 | Clubs that have never won a trophy | 2m46s Short | delivered |
| 006 | Prime Hazard against prime Salah | 2m54s Short | delivered |
| 007 | Buffon against Casillas | 2m58s Short, with penalties | delivered |
| 008 | Galacticos against prime Barcelona | 2m07s Short | delivered |
| 009 | Three Bible matchups by difficulty | 2m18s Short | delivered |
| 010 | Van Basten, mystery and reveal | 2m10s Short | delivered |
| 011 | Haaland, Ibrahimovic, Lewandowski | 2m40s Short, peak and career | delivered |

**Episode 002 should not be published.** It was built on peak-three seasons
rather than the decade, it reached outside the pool's centre-forwards, and it
contains a false line (findings §30). The rebuilt model is pre-registered in
`model/methodology.md` under "Revision, 2026-12-04 — the decade model", but
collection stalled on the free tier and the owner has parked it until a paid
tier is available. The brand, scene components and render chain from it are
sound and are reused.

### The cut paper style, episodes 006 onward

`src/ep6/` through `src/ep11/` each carry their own `kit.tsx` and `Short.tsx`,
copied forward and then changed. The style is written up in
`.claude/skills/statvideo/references/visual-system.md`. Each episode has:

- `video/narration-epN.json` — `{id, gap, c: [[cueId, vo, sub], ...]}`
- `video/claims-epN.mjs` — must pass BEFORE recording
- `video/scripts/record-el.py --ep N` and `scripts/time-ep.py N`
- `data/documented/<subject>.json` — every figure with its source

### Voice

**ElevenLabs George, `JBFqnCBsd6RMkjVDRZzb`**, British, mature, about 165 wpm,
model `eleven_multilingual_v2`. The key is injected by the network proxy, so
Node's `fetch` gets a 401 and the recorder uses `curl` with a placeholder
header.

**The allowance was spent and the owner supplied a second key on 2026-12-29**,
which arrived fresh at 10,000. Episode 011's closing lines are still the two
reused verbatim from episode 009, recorded before the first key ran out; they
were not re-recorded, because a re-record moves every cue frame after it.

The key is injected by the proxy, so only ONE is ever in play and its remaining
allowance is the only one that can be read. There is no way from here to see
whether the owner holds others. `curl -sS https://api.elevenlabs.io/v1/user/subscription
-H "xi-api-key: proxy-injected"` reports the one in use.

**Kokoro `bm_george` is the fallback** and was tested on 2026-12-29:
`episodes/011-three-strikers/kokoro-voice-test.mp3` has the same sentence in
both voices back to back. Note the pace: at the documented SPEED=0.9 Kokoro
reads at 107 to 152 wpm, well under George's 165. **Use SPEED=1.12**, which
puts it at about 155.

The owner intends to record the narration himself. `episodes/TEST-READ.md` is
the soundcheck script and is still outstanding.

### What keeps going wrong, and what now stops it

Every one of these shipped or nearly shipped, and each now has a check:

- **A name match that is not a person.** MARIUSZ Lewandowski and ARIJON
  Ibrahimovic were swept into episode 011's figures by surname, and Xabi
  Alonso's Liverpool season into episode 008's by name alone. **Match on
  player ID, and filter per club.**
- **A career total summed from censored lists.** The provider returns top-50
  placings per category, so a season where a man did not place is absent and a
  sum is a FLOOR. Never present an aggregate **from that source**. A published
  career statistics table is a different thing and is allowed: episode 011's
  career section is built on one. The check no longer bans aggregates, it
  requires every career figure, spoken and on screen, to match a value held in
  the documented record.
- **A gate written per cue when the keyword sits in the next cue.** The career
  figure check read "For their countries..." in one cue and "Haaland, sixty
  eight" in the next, so the second cue failed the keyword test and its on
  screen number went unchecked. **Gate at the scene, test at the cue.** Same
  shape as the episode 007 fault where a check read the voice and the caption
  together and a false line passed on a correct caption.
- **A spoken year parsed as a sum.** "Retired in twenty twenty three" came out
  of the number parser as 43 and failed a check that was otherwise right.
  Normalise year phrases before scanning a line for figures.
- **A burst widened to fit its text collides with the line above it.** `Burst`
  is centre anchored, so its top is `y - r`. Size the text to the burst, not
  the burst to the text, or move both apart. Caught twice in one episode.
- **A check that reads the data instead of the sentence.** "Thirty more
  passes" passed while the gap was 31, because the check tested the number and
  not the words. Checks read the sentence.
- **A real photograph under a false caption.** Era and club must match the
  frame, or the picture is UNUSABLE.
- **An HTTP 200 carrying a refusal.** SEC EDGAR returned a block page saved as
  `.json`; Commons returns `{"error": ...}` with status 200. **Test for an
  error key, not for a leading brace**, and delete a response you have just
  rejected.
- **A Sequence with an undefined `from`** renders across the whole composition
  instead of failing. Unknown scene ids throw.
- **A failed render chunk used to print "chunks complete".** `render-chunked.sh`
  piped the renderer through `tail -1`, which threw away the error and left a
  bare stack frame, and nothing checked the exit status. Episode 007 lost its
  closing scene to this and the join was silently short. The script now keeps
  the whole log, stops on a failing chunk, and counts the joined frames against
  what was asked for.
- **`time-ep.py`'s printed total is not the composition's duration.** It adds
  its own tail; the composition adds the one in `Short.tsx`. They disagreed by
  15 frames on episode 007 and the render was asked for frames that did not
  exist. **Read the real length from `npx remotion compositions`** before
  rendering, never from the timing script's summary.
- **`CUE_GAP` in `time-ep.py` is shared by every episode.** It is overridable
  per run (`CUE_GAP=0.21`) precisely so trimming one episode cannot silently
  desync the others the next time they are re-timed. Episode 007 is the only
  one built at anything other than the 0.26 default.
- **`<FontFaces />` not mounted** falls back to a serif silently. The episode
  004 and De Bruyne Shorts were published with this bug.
- **`Medal` takes a size in pixels, not a scale.** `s={1.4}` draws a 1.4px
  medal.
- **`Num` is centre anchored.** A label 70px under a 240px number lands inside
  it.
- **A decimal read as "nought".** Episode 007 said "nought point seven six
  against one point nought nine" and shipped that way until the owner heard it.
  Nobody says nought out loud; it is "zero point seven six". A check now fails
  on the word. **"Nil" is correct and is left alone**, because a scoreline
  really is "five nil" and never "five zero".

Open items:

- **Episode 002 is parked** awaiting a paid API tier.
- The Manchester United and De Bruyne **Shorts were published with the serif
  fallback bug** and want a re-render.
- Episode 004's long cut still contains the `s4-but` line the owner asked to
  reword.
- Owner side: the published Short's title reads "to bad" for "so bad".
- Titles and thumbnails are outstanding for episodes 005 and 007 to 011.
- Wikimedia **rate limits this address hard**. Commons search returns
  "too busy" as a 200 with a JSON error body; image fetches need 90s between
  requests. Episode 009 ships with two public domain pictures rather than five.
- Repository is still **public**; Satoshi stays gitignored until that changes.
- Google Drive delivery folder exists but the connector **caps uploads at
  10 MB**, so only thumbnails and subtitles can go there, not video.
- Scheduled tasks are blocked by the permission classifier.
