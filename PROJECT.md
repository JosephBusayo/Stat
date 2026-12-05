# Stat for Stat — project handover

**Read this first, then `CLAUDE.md`, then `.claude/skills/statvideo/SKILL.md`.**

This file is for an agent picking the project up cold. `CLAUDE.md` holds the
mechanics of the repository and is the operational reference you will use daily.
The skill holds the method — why the comparison works the way it does and what
breaks. This file exists to tell you what the other two assume you already know:
what the channel is, how it got here, what you must obtain from the owner before
you can do anything, and which mistakes have already been made so you do not
repeat them.

Written 2026-12-05, after episode 003 was cut.

---

## 1. What this is

**Stat for Stat** is a YouTube channel that turns verified football statistics
into narrated, animated comparison videos. One episode is published, a second is
half-rebuilt, a third is cut and awaiting image licensing.

The whole system exists to make the *next* episode cheap. Data is cached
forever, the renderer is a reusable component library, the voice is local and
unmetered. A new episode should be a script and a data pull, not a rebuild.

**Owner:** Joseph (GitHub `JosephBusayo`). He directs editorial; you build.
He is not a programmer — explain things in plain terms and do not ask him to
run commands.

**Repository:** `JosephBusayo/Stat`, currently **public**. Work on the branch
`claude/main-leagues-cups-otlbh3`. Do not open pull requests unless asked.

---

## 2. The one rule, and why it is not negotiable

> **Never put a number on screen that cannot be traced to a source.**

No estimates. No rounding a gap away. No filling a third bar because the layout
wants one. If a metric does not exist for a player or an era, say so on screen
and rank them separately.

The channel's entire proposition is that the numbers are real. Credibility is
shared across every episode, so it can be spent from any one of them. One
invented figure, found by one commenter, retroactively devalues every other
video.

This holds hardest in the **speculative** episodes, where it is easiest to
forget. The channel is widening into counterfactuals ("who wins the Ballon d'Or
without Messi and Ronaldo"). The risk there is not that speculation is
unserious — it is **speculation wearing statistics.** A projected goal total for
an imagined career, set in the same typeface and the same bar chart as a sourced
figure, makes every real number look like it might also be invented. **Speculate
freely in words; never let a guess take numeric form.** The tiers that govern
this are in `model/formats.md`.

### How the rule is enforced mechanically

Every line of narration that asserts something checkable is paired with a
function that must return true, and **the check runs before recording**, because
recording is the expensive step and the one that makes an error permanent.

```bash
node video/claims-ep3.mjs      # episode 003 — 26 claims, must print 0 failures
node video/claims.mjs video/narration-ep2.json data/rows/plan-decade.rows.json
```

This exists because **four false statements have shipped or nearly shipped**,
and every one had the same cause: *prose written about a table from memory while
the table sat one query away.* The model was right each time; only the sentence
describing it was wrong — which is invisible on re-reading, because the sentence
is plausible and the numbers around it check out.

The register also now checks the **on-screen captions**, not just the spoken
script, because a production note ("the only entry in the episode with a sourced
assists figure") reached a finished render. Captions live in the data file, so
they were edited as data and reviewed as data, and nobody read them as copy.

**If a check fails, fix the script or the data. Do not loosen the check.** The
one time a rule genuinely had to change — it required every year card to show a
goal total, which made a goalkeeper's card read "zero goals" — it was replaced
with the thing it was actually for ("every card carries at least one figure
traceable to the data"), not deleted.

---

## 3. What you must get from the owner before you can work

You cannot start without these. **Ask for them explicitly and wait.**

### 3.1 The SportsAPIPro key — required for any new data

**You cannot export, read or copy the existing key, and neither could I.** Keys
are injected into outbound requests by the network proxy and never appear in
environment variables or on disk. `process.env` will not have it.

- The owner pastes the key into the **secure credential form**, never into chat.
  In Claude Code the tool is `request_credential`; host `api.sportsapipro.com`,
  header `x-api-key`.
- **Never ask him to paste a key into a message.**
- Node's `fetch` bypasses the proxy and gets a 401. **The adapter must use
  `curl`** with a placeholder header, which is why `data/providers/sportsapipro.mjs`
  shells out to `curl -H "x-api-key: proxy-injected"`. Do not "fix" this.
- After a key swap, run `node data/cli.mjs key-swapped`. The quota guard refuses
  at two requests remaining, and after a swap that stored figure belongs to the
  spent key — without the reset it will refuse every call on a fresh allowance.

**Free tier: 100 requests a day.** Historical figures never change, so every
response is hashed by endpoint and kept forever in `data/cache/` (451 responses,
129 MB, gitignored). Re-running a command costs nothing.

### 3.2 The music bed — currently at risk

`video/public/music/bed.mp3` is the owner's own music and is **the background of
every episode unless he says otherwise.** It is gitignored and **has never been
committed**, so it exists only in the running container. If the container is
recycled it is gone and only he can replace it.

**Ask him to re-supply it on any fresh environment**, and ask whether he wants
it committed. It should not be committed unilaterally: the repository is public
and the music's licence is unknown. A supplied asset was already lost this way —
see §8.

### 3.3 Player photographs and their licences

Images live in `assets/players/` and `assets/players/ep003/` (18 files, tracked).
`video/public/players/ep003` is a **symlink** to the tracked folder, so a fresh
checkout needs no copy step.

**Licensing is unresolved for episode 003 and currently blocks publishing, not
production.** Every image needs a free licence and a credit in `CREDITS.md` and
`registry.json`; the credit is burned into the frame and repeated in the
description. Audit this *before* building scenes — see §8.

**Club crests are trademarks and are never used.** The glyph set
(`video/src/components/Glyphs.tsx`) is deliberately generic silhouettes in the
brand palette, with no official trophy artwork, for the same reason.

### 3.4 Things to ask about per episode

- **The intro.** Ask for it *every* episode, before building anything. The owner
  supplies a rough opener — the framing and the specific things he wants said —
  and the script is built around it. The one script written without this was
  rejected outright ("script is very terrible").
- **The thumbnail idea.** Three thumbnails and three titles is *not* the default;
  it suited one episode. Ask what he wants.

---

## 4. Install and verify

Linux container. Node 22, Python 3.13.

```bash
# 1 — renderer
cd video && npm install && cd ..

# 2 — fonts (Archivo is committed; Satoshi is fetched, see §7)
bash scripts/fetch-fonts.sh

# 3 — voice model: 354 MB of Kokoro weights, gitignored
bash voice/fetch-model.sh

# 4 — Python TTS runtime
pip install kokoro-onnx soundfile
```

**`pip install kokoro` fails** on Python 3.13 — a dependency compiles against
NumPy headers needing a newer Cython. Use **`kokoro-onnx`**, which ships
prebuilt wheels. Installed and working: `kokoro-onnx 0.6.1`, `onnxruntime
1.29.0`, `numpy 2.5.3`, `soundfile 0.14.0`.

**Chromium for Remotion is pre-installed. Never run `playwright install`** — it
fetches a version that will not match. Always pass:

```
--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
```

Verify the install:

```bash
node data/cli.mjs quota                     # reads the API's own headers
cd video && npx tsc --noEmit -p .           # must be clean
npx remotion compositions src/index.ts      # should list Ep3-Landscape
node video/claims-ep3.mjs                   # must print 0 failures
```

---

## 5. The pipeline

```
data  →  model  →  script  →  VOICE  →  render  →  mix  →  deliver
```

Work in that order. Every stage has a failure mode that only shows up later,
and the later it shows up the more expensive it is.

**Note that voice comes before render.** This was moved deliberately on episode
003 and is now a standing rule: *script, then record, then send the owner the
narration as an audio file, then build scenes.* He hears the pacing while
changing it is still free. Once the video exists, every re-record shifts
everything after it.

### 5.1 Data

```bash
node data/cli.mjs quota
node data/cli.mjs seasons <competition>
node data/cli.mjs pool <competition> <season>
node data/cli.mjs shortlist <competition> <season> [limit]
node data/cli.mjs player <playerId> <competition> <season>
node data/cli.mjs collect <plan.json>        # skips what is cached, stops at the guard
node data/cli.mjs player-positions           # /players/{id} -> positionsDetailed, saves after each
node data/cli.mjs plan-decade                # writes the episode 002 collection plan
node data/cli.mjs roles <rows.json> [topN]   # the four role lists
node data/cli.mjs overall <rows.json>        # the overall five
node data/cli.mjs mentions <rows.json>       # honourable mentions
node data/cli.mjs key-swapped                # after the owner supplies a new key
node data/cli.mjs sweep ...                  # EXPENSIVE: one request per competition-season
```

`collect` and `player-positions` both save as they go and skip what is already
cached, so a run stopped by the quota guard loses nothing — just run it again
after the reset.

**Three endpoints, carrying different things.** This cost a wrong conclusion
once, so it is written down:

| Endpoint | Gives | Position? |
|---|---|---|
| `/tournament/{t}/season/{s}/top-players` | censored top-50 per category | one letter, `F`/`M`/… |
| `/players/{p}/tournament/{t}/season/{s}/statistics` | the 108-field season row | **none at all** |
| `/players/{p}` | profile | **`positionsDetailed`**: `ST`, `LW`, `AM`, … |

The single letter cannot separate a striker from a winger — Messi and Sterling
are both `F`. `positionsDetailed` can. **A player is a centre-forward iff
`positionsDetailed` contains `ST` or `CF`**, and that is the only position rule
in the pipeline. Before concluding the provider lacks a field, check all three.

**Response shape gotcha:** the pooled list is at `.data.data.topPlayers` — *two*
nested `data` keys. The per-player row is at `.data.data.statistics` or
`.data.statistics` depending on call path; use a tolerant accessor.

#### The era boundary — the single most useful fact in this project

It is **per competition, not global**:

| Source | Deep data from |
|---|---|
| Big 5 domestic leagues, pooled lists | **2015/16** (26 categories; only 5 before) |
| **Champions League, pooled lists** | **2003/04** (23–26 categories) |
| Per-player endpoint, domestic | 2015/16 (108 fields; **16** before) |
| **Per-player endpoint, Champions League** | **2003/04** (108 fields) |

So a player written off as unmeasurable in his era **may be fully measurable in
Europe.** This is what rescued episode 003: Xavi's, Iniesta's, Ribéry's and
Neuer's 2008–2014 league seasons return five fields, but their *Champions
League* seasons of the same year return everything — which is how a goalkeeper's
card came to read "25 runs out of his box, all 25 successful" instead of "zero
goals, obviously".

The per-player endpoint has a **second** boundary: 108 fields through about
2020, 139 from roughly 2025/26, the extra 31 being `touchesInOppBox`,
`expectedGoals`, `expectedAssists` and physical data. **Never build a comparison
on those** — it would be era-correlated and would flatter whoever played most
recently.

Cached: Big 5 + Champions League 2015/16→2026/27, Big 5 2000/01→2014/15,
Champions League 2003/04→2014/15. Champions League 2000/01–2002/03 exist as
seasons but return no players.

### 5.2 Model

`model/methodology.md`, `data/similar.mjs`, `data/career.mjs`.

Similarity is **distance from the reference**, not rank in the population.
Ranking is on **raw totals**; league normalisation (`normalise-season.mjs`)
exists for spoken commentary only and must never reorder a table.

### 5.3 Script

`video/narration-ep3.json` is the source of truth. Each entry is
`{id, vo, sub}` plus optional `speed` and `gap`:

- `vo` is the **spoken** form — "four hundred and twenty two"
- `sub` is the **written** form — "422"

Both are needed; captions and speech are not the same text. Pace runs ~175 wpm;
budget ~5,500 characters for 6½ minutes.

### 5.4 Voice — Kokoro-82M, local, Apache-2.0, free and unmetered

```bash
SPEED=0.9 node video/scripts/record-kokoro.mjs \
  video/narration-ep3.json video/durations-ep3.json video/audio-ep3 bf_lily
```

Current voice **`bf_lily`** (British female), global pace **0.9**. Fallback
`bf_alice`. Samples of all four British voices in `voice/samples/`. Generation
runs ~3× real time on CPU. The owner moved off ElevenLabs on 2026-12-04; there
is no character budget any more.

**The recorder only records lines with no audio yet.** To redo specific lines,
delete their `.wav`. To change voice wholesale, delete the audio directory and
reset durations to `{}`. A re-record changes a line's length, which moves
everything after it — so never re-record an unchanged line.

Per-line `speed` raises or lowers wpm: **higher value = faster.** The recorder
prints wpm per line and flags anything outside 150–210 (scaled by `SPEED`).

**Silence is part of the audio, not the layout.** Gaps are baked into each
`.wav`, so the durations the renderer and subtitles read already include them.
Owner-set sizes, after three rounds of listening: **1.8s between year entries,
1.1s elsewhere, 1.3s at a section change, 2.0s before the premise line.** Three
successively smaller settings were each rejected as running the lines together —
**when in doubt, longer.**

There is also a pause *inside* a line: Kokoro has no pause markup, so where a
line opens on a bare year the recorder synthesises the year and the rest
separately and splices **0.4s** between them, so the year lands before the name
arrives. Lines that do not open that way are left alone rather than split at an
arbitrary full stop.

### 5.5 Render

Remotion. Episode 003 is composition **`Ep3-Landscape`** (check the id with
`npx remotion compositions` — it is `Ep3-`, not `Episode3-`; guessing it wrong
silently renders nothing).

```bash
cd video
TOTAL=$(npx remotion compositions src/index.ts | awk '/Ep3-Landscape/{print $4}')
TOTAL=$TOTAL COMP=Ep3-Landscape OUT=out/chunks-ep3 bash scripts/render-chunked.sh
node scripts/subs-ep3.mjs > ../episodes/003-ballondor/ep3.srt   # run from video/
```

**Render in chunks.** A full render is ~25 minutes and the container can
restart; `render-chunked.sh` keeps finished chunks and skips them on re-run.

Episode 003 has **no scene tails** — the recorder bakes the pause into each
`.wav`, so a tail would double every gap. Episodes 001 and 002 do use tails,
from `src/tails.json`, which is read by both the renderer and the subtitle
generator. **One source of truth for scene lengths**; two copies drifted once
and threw captions 13 seconds out.

`video/src/ep3/entries.ts` is **generated** from the data file —
`node video/scripts/ep3-entries.mjs`. Regenerate; never hand-edit.

### 5.6 Mix and deliver

```bash
# music bed under the voice, side-chain ducked
ffmpeg -y -i joined.mp4 -stream_loop -1 -i public/music/bed.mp3 -filter_complex \
 "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=-20dB[m];\
  [0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][sc];\
  [m][sc]sidechaincompress=threshold=0.03:ratio=12:attack=20:release=500[duck];\
  [v][duck]amix=inputs=2:duration=first:normalize=0,aresample=48000[a]" \
 -map "[a]" -c:a pcm_s16le mix.wav

# two-pass loudness to -14 LUFS / -1.0 dBTP, then the upload encode
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json -f null -
ffmpeg -y -i mix.wav -af "loudnorm=...measured values...,aresample=48000" master.wav

ffmpeg -y -i joined.mp4 -i master.wav \
  -vf "colorspace=all=bt709:iall=bt470bg:fast=1,fps=30" -vsync cfr \
  -map 0:v:0 -map 1:a:0 -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -movflags +faststart upload.mp4
```

- **Always pass `aresample=48000` after `loudnorm`.** It works at a higher
  internal rate and 96 kHz leaked into a delivered file once.
- **The BT.601 tag is genuine, not a mislabel** — verified by sampling a flat
  background against a ground-truth still, which round-tripped to within one
  unit. So converting is correct; relabelling alone would not be.
- If only the audio changes, remux with `-c:v copy` instead of re-encoding.
- **No ambience.** A synthesised room tone was tried and removed. The owner's
  bed is the only background, in the preview as well as the final mix, because
  he judges the feel from the preview.

---

## 6. Where each episode stands

### Episode 001 — *Who could replace Kevin De Bruyne?* — **delivered**
6m34s, 1080p30, −14 LUFS, subtitles, thumbnail. `episodes/001-de-bruyne/`.

### Episode 002 — *The types of striker, and the best of the decade in each* — **rebuilding**
A full 10m40s version was delivered and **must not be published**: it was built
on peak-three seasons rather than the decade, it reached outside the pool's
centre-forwards, and it contains a false line. Treat the render as superseded;
the brand, components and render chain are sound and are reused as-is.

The rebuilt model is pre-registered in `model/methodology.md` under *"Revision,
2026-12-04 — the decade model"*. A player's profile is his whole 2015/16→2025/26
domestic-league record pooled into one aggregate: counting stats summed, ratios
recomputed from those totals, each rate divided by the minutes its own field was
observed over — **not** an average of per-season rates, which would weight a
300-minute injury season as heavily as a 3,000-minute one. Champions League rows
are excluded here, because European coverage across the pool runs from ten
seasons to none.

Shape: four role lists of five centre-forwards each, then an overall five, plus
three honourable mentions each carrying a real number and a stated reason for
missing out. Position is a filter: lists are restricted to `positionsDetailed`
containing `ST` or `CF`, but everyone is still *scored*, and anyone held out who
would have placed is named with the position he is listed as — which is what
makes the exclusion defensible rather than just a smaller pool.

**Open:** collection stands at **200 of 261 rows; 61 outstanding.** Plan is
`data/rows/plan-decade.json`. Then `roles` and `overall`, regenerate
`episodes/002-strikers/lists-full.md`, and **show the owner the lists before
writing any script.**

### Episode 003 — *Players who would have won the Ballon d'Or if Messi and Ronaldo never existed* — **cut, awaiting licensing**
8m37s, 1080p30, −14.04 LUFS, BT.709, 69 subtitle cues.
`episodes/003-ballondor/`, `findings.md` has the full record.

Nineteen years, 2008–2026. For each, the pick is the highest-placed player in
the published podium who is neither Messi nor Ronaldo. For the five years
neither man won, the card states outright that the pick *won* it and where Messi
and Ronaldo finished — or that they were not nominated. 2020 has no result (the
pandemic cancelled the award) and rests on FIFA's The Best, at the owner's call.

The finding, counted from the completed table rather than asserted: 19 years, 15
players, **8 non-forwards**, 6 Barcelona players, 10 Champions League winners,
and exactly one man who won nothing (Griezmann, 2016).

**Open before publishing:**
- Player photograph licensing — **the real blocker**
- The Ballon d'Or trophy image was supplied but lost (see §8) and is wanted in
  the thumbnail; it will need a free licence like the player photos
- The thumbnail still reflects the first cut

---

## 7. Brand

| | |
|---|---|
| Channel | **Stat for Stat** |
| Display type | **Satoshi** — 400/500/700/900. **There is no 800**; CSS resolves a requested 800 up to Black, so display text is pinned to 700 |
| Body type | **Archivo** 400–800 |
| Fallback | Inter |
| Palette | `video/src/theme.ts` — chalk `#EDF1EC`, pitch green `#2F6F5E` (one hero element per frame), terracotta `#C2673F`, gold `#D9A520`, ink `#15201C` |
| Watermark | centred, 8.2% from top, 17% opacity, over the picture so it cannot be cropped off |
| Voice | Kokoro `bf_lily`, British, local, pace 0.9 |
| Music | `video/public/music/bed.mp3` — the only background bed |

**Satoshi is under the ITF Free Font License.** Commercial use, video, broadcast
and self-hosting are permitted; redistribution through "publicly accessible
servers" is not. While this repository is public the Satoshi files are
gitignored and fetched by `scripts/fetch-fonts.sh`. **If the repository becomes
private**, the gitignore entries at the bottom of `.gitignore` can be removed and
the fonts committed, making a fresh checkout self-contained. Archivo is OFL and
is committed.

---

## 8. Mistakes already made — do not repeat these

These are recorded because each cost real time, and most were invisible until
something downstream broke.

**Prose drifting from the table.** Four false statements written from memory
about data sitting one query away. Cause of the claims register. *Do not
describe a list you have not just queried.*

**Production notes reaching the screen.** A finished render went out with a card
reading "the only entry in the episode with a sourced assists figure". Captions
live in the data file, so they were edited as data and reviewed as data and
never read as copy. The register now reads them too.

**Computed values presented as read ones.** Two ages ("at thirty-two", "at
thirty-nine") were arithmetic off a birth date, not read anywhere. Removed from
the script — and one survived in a card caption for another day.

**Duplicate files silently drifting.** Three times. `tails.json` existed twice
and threw captions 13 seconds out. Then `video/public/audio-ep3` and
`src/ep3/durations.json` were stale copies, and a render ran for minutes against
old audio lengths before it was caught. **All of these are now symlinks**, and
`video/public/players/ep003` was converted too. If you find yourself copying a
file into `public/`, symlink it instead.

**Right season, wrong year.** Neuer's 21 clean sheets are 2015-16, not 2013-14;
Rodri's 91.8% passing is 2021-22, not 2023-24. A Ballon d'Or year and the season
it rewards are different things. Both were caught and deliberately left out.

**A figure from the wrong page.** Kane's "73 goals for club and country" came
from a Ballon d'Or year page; his own article gives 61. Corrected before
recording.

**Sources disagreeing.** Xavi's 2008-09 league assists are 20 published and 22
from the provider. Rather than pick a winner, the line carries the overall 28
(single-sourced) and the rank with no league number. The provider also returns
`assists: 0` for Ribéry's 2012-13 Bundesliga against a documented honour as the
league's top provider — the honour stands, no figure goes on screen. **When two
sources disagree, state what they agree on.**

**Assets lost to a recycled container.** The owner supplied a Ballon d'Or trophy
image; it was never committed and the container was reclaimed. It is gone and
only he can replace it. **The music bed is in exactly this position right now.**
Commit supplied assets, or at minimum tell him immediately that they are not
persisted.

**Images audited too late.** Work out which players an episode needs and which
have a usable freely-licensed image **before building scenes**, and give the
owner the list of the ones that cannot be got. Doing it late means a scene is
built with no face to put in it.

**A script written without the owner's opener.** Rejected outright. Ask, wait,
then build.

---

## 9. Working with the owner

- **Cadence: two comparison episodes a week, plus one side topic.** Comparisons
  are the spine; side topics come from `model/formats.md`.
- **Ask for the intro before building anything.** Every episode.
- **Record the voice before building the video.** Send him the narration as an
  audio file and wait.
- **His music bed is the background of every video unless he says otherwise** —
  including in previews.
- **Ask what the thumbnail should be.** He will say when he has an idea.
- **End every episode on the question and nothing else.** The closing line is
  *"So, what would you like me to make next?"* — or "what video would you like
  to see next?". Do **not** append "tell me in the comments", "and I will make
  it", or any other tail. He has asked for this twice; the padding is
  unnecessary and he does not want it. The end card that follows is silent.
- He gives feedback in voice notes and in batches. Read the whole message before
  acting: a single note often contains a data request, a copy change and a
  layout change at once.
- When he says a number looks unimpressive, **that is usually a signal the wrong
  metric is on screen, not that the pick is wrong.** The fix for "Iniesta — 1
  goal" was not to drop Iniesta; it was to go and find what he actually did.

---

## 10. Environment notes

- **Scheduled tasks** can fire into the session to resume long collection runs;
  treat their prompts as assigned tasks, not as owner approval for anything new.
- **Google Drive** delivery folder exists but the connector **caps uploads at
  10 MB** — thumbnails and subtitles only, not video.
- **Disk** is a fixed per-session allowance. `df` misleads: "Avail" at 0 with low
  "Used" means the allowance is spent. Delete build artefacts; deletes still
  succeed while writes fail.
- **Superseded, kept only for history — do not build on these:** `prototypes/`,
  `render/`, `build/`, `assets/voice-samples/`. The live renderer is `video/`.

## 11. Layout

| Path | What it is |
|---|---|
| `CLAUDE.md` | Operational reference — read after this file |
| `.claude/skills/statvideo/` | **The method.** `SKILL.md` and its `references/` |
| `data/` | Provider adapter, cache, pooling, similarity, career comparison |
| `data/documented/` | Hand-verified facts with source URL and read date |
| `model/methodology.md` | How players are selected and compared |
| `model/formats.md` | Episode formats and the Tier 1–4 evidence framework |
| `episodes/00N-*/` | Script, fact-check, findings, delivery notes per episode |
| `video/` | Remotion project: scenes, components, narration, scripts |
| `thumbnail/` | Standalone HTML → Playwright thumbnail renderer |
| `assets/players/` | Player photographs, `CREDITS.md`, `registry.json` |
| `DELIVERY.md`, `PUBLISHING.md` | What shipped, and the publishing checklist |
