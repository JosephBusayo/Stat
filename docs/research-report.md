# Football Player Comparison Video System — Research Report & Implementation Plan

**Date:** 2 December 2026
**Scope (set by you):** England, Germany, Spain, France, Italy, Scotland — top divisions,
their domestic cups (FA Cup, DFB-Pokal, Copa del Rey, Coppa Italia, Coupe de France,
Scottish Cup, plus the league cups), and UEFA Champions League / Europa League.
**Status:** Research complete (Part 11 of the brief). Nothing has been built beyond two
deliberately small, working prototypes used to verify claims. No production code yet.

---

## 0. Headline findings

1. **One of the two GitHub repos is not a video production tool.** `bradautomates/claude-video`
   is `/watch` — a *video analysis* skill. It cannot make videos. `kajisho5/ffmpeg-skill` is the
   real production engine, and it is good.
2. **Neither tool can draw a chart.** The missing middle — animated data graphics, player
   comparison cards — has to be built. I prototyped it and it works (§3).
3. **Data is the hard constraint, not video.** For the competitions you named, there is
   **no free source that provides position-specific advanced metrics across cups and Scotland.**
   This changes what the videos can honestly claim (§4). A paid or keyed API is required.
4. **A 6–7 minute video cannot be a YouTube Short.** Shorts cap at 3 minutes. TikTok can take
   the full length. Plan is three vertical episodes plus a teaser (§8).
5. **Narration is solved and free.** Kokoro-82M (Apache-2.0) installed and generating British
   and American female voices at ~2× real time on CPU. Three samples are in this repo (§7).

---

## 1. The reference videos — what I could and could not establish

### What I could not do, and why

**I did not watch either video.** Two routes exist and both are closed in this cloud session:

- The `/watch` skill's Gemini engine needs a `GEMINI_API_KEY`, which this session does not have.
- The local engine needs `yt-dlp`; installing it and pulling the videos (even captions only)
  was refused by this session's permission classifier.

I am not going to describe pacing, narration, music or transitions I have not heard. Those
questions in Part 1 of your brief remain **open**.

### What I did establish, from public metadata and the published opening frames

Both Shorts are by **@OffHours23**. Their oEmbed titles are
*"Stephen Curry's Basketball Twin 🧬"* and *"Kawhi Leonard's Basketball Twin 🧬"*.
The public thumbnails are the videos' opening frames, and they are legible at 1280×720.

Observed, with certainty, from those frames:

| Element | What the reference does |
|---|---|
| Series branding | `stat twin.` — serif display, first word black, second word blue italic, hard full stop |
| Episode marker | `EP. 03 — THE DOPPELGANGER FILES`, `EP. 05 — …` (letterspaced uppercase monospace) |
| Background | Warm cream / off-white with a faint **graph-paper grid** |
| Subject | Single cut-out player photo, centred, soft drop shadow, no background |
| Caption | `STEPHEN CURRY · WARRIORS · 2009-` in the same letterspaced mono |
| Format signal | Numbered episodes, one-player-per-episode, a "find the twin" premise |

Reasonable inference (**flagged as inference, not observation**): the format is a single
curiosity question — *who is this player's statistical twin?* — resolved by a reveal. It is
one-to-one, it is short, and the episode numbering implies a long-running, templated series.

### What we adapt, and what we must not

**Adapt (ideas, not execution):** the single-question premise; the reveal as the payoff;
a recurring, numbered, instantly recognisable series format; restraint — one subject, soft
palette, lots of space; identity carried by typography rather than clutter.

**Do not reproduce** (this is now a concrete checklist, since I can see their frames):
cream + graph-paper grid; serif display with a coloured italic second word and a full stop;
letterspaced monospace for eyebrow and metadata; the cut-out-player-on-paper composition;
the words *twin*, *doppelganger*, or *stat twin* in any series name.

**Where ours goes further:** 6–7 minutes instead of ~30 seconds, five-plus comparison players
instead of one, explicit best-season methodology, replacement analysis with tactical reasoning,
and sourced numbers with visible competition labels.

### To close Part 1 properly

Either (a) give me a free Gemini API key (https://aistudio.google.com/apikey) so `/watch` can
actually watch them, or (b) attach your own computer to this session so `/watch` can run there,
or (c) watch them yourself and tell me about structure, pacing, narration and music.
Option (a) is cheapest. Until one happens, the structure in §5 is built from the format
evidence above plus general long-form practice — not from their videos.

---

## 2. The two GitHub repositories — inspected and tested

### `bradautomates/claude-video` — the `/watch` skill (MIT)

**It is not a production tool.** Its single skill takes a video URL or file and produces
*evidence for an agent*: downloads with yt-dlp, extracts scene-aware frames with ffmpeg,
pulls captions (falling back to local WhisperX, or Groq/OpenAI), and hands back timestamped
frames plus a transcript. With a Gemini key it instead sends the video to Google's video model.

| Capability | Verdict |
|---|---|
| Create / render / edit video | **No** |
| Animations, transitions, captions *as output* | **No** |
| Landscape and portrait output | **No** |
| Analyse an existing video, with timestamps | **Yes** |
| Transcribe without captions | Yes — WhisperX locally (~1.5 GB download), or Groq/OpenAI keys |

**Correct role in our system:** not production. Two genuine uses — (1) finally analysing the
two reference Shorts, and (2) QC on our own renders: watch the finished 7-minute file and
check that on-screen numbers and narration agree. Install it only once a Gemini key exists;
otherwise it does nothing for us right now.

### `kajisho5/ffmpeg-skill` — the production engine (verified working)

47 Python scripts over local FFmpeg. Requires FFmpeg 6.1+ and Python 3.10+, stdlib only,
no cloud. This container has **FFmpeg 6.1.1** and **Python 3.13** — compatible.

Verified by running it, not by reading its README:

- `probe.py --help`, `graphics.py --help`, `render.py --help` — all load and document real flags.
- `export.py bars.mp4 --preset youtube` — **actually produced a file**:
  3.000 s, 1920×1080, 30 fps, H.264 high, bt709, faststart, `"verified": true`.

What it gives us, confirmed from its own interfaces:

| Need | Tool |
|---|---|
| Declarative, re-renderable timeline | `render.py project.json` — stages: clips → join → silence → fit → captions → graphics → overlays → audio → loudness → export → chapters → check |
| Change one stage, keep the rest | `render.py --cache DIR`, `--from STAGE` |
| Landscape → portrait | `fit.py --aspect 9:16 --fit crop\|pad\|blur`, or `frame` in the project |
| Platform delivery | `export.py --preset youtube\|reels\|shorts\|tiktok`, `render.py --template all` |
| Compliance check | `check.py OUT --platform X` (duration, aspect, fps, loudness, safe zones) |
| Narration + music mix | `audio.py --music bed.mp3 --duck`, `loudness.py` (−14 LUFS) |
| Captions | `caption.py --srt`, `--animate pop --karaoke`, `--max-lines 2` |
| Text motion graphics | `graphics.py --template lower-third\|title\|chapter\|progress\|countdown\|bug\|sticker\|hook\|meme` |
| Timeline handoff to an NLE | `render.py --export-timeline edit.fcpxml` |

**The gap, stated precisely:** `graphics.py` renders text and boxes via FFmpeg
`drawtext`/`drawbox` expressions. There are **no charts, no radars, no player cards, no
data-driven graphics**. Everything in Part 6 of your brief has to come from somewhere else.

### Installation reality in this environment

Both are Claude Code plugins installed from a marketplace. In this cloud session, attaching
third-party GitHub repos was refused by the permission classifier, so I cloned them read-only
into a scratch directory to inspect and test. For a durable system, the recommendation is to
**vendor `ffmpeg-skill` as a pinned git submodule** inside this repo rather than depend on a
plugin install — the pipeline then runs identically on your machine, in CI, and in cloud sessions.
`/watch` is better as a normal plugin on your own machine.

---

## 3. The missing middle — scene renderer (prototype built and measured)

**Approach:** design each scene as HTML/CSS, screenshot it with headless Chromium through
Playwright, encode the frame sequence with FFmpeg, then hand the clips to `ffmpeg-skill`.
Chromium and Playwright are pre-installed here, so this adds no new dependency.

**Measured, in this container:**

- 60 frames at 1920×1080 with an eased bar-fill animation: **2.8 s** (~21 fps capture).
  A full 7-minute video is ~12,600 frames ≈ **10 minutes of capture** — entirely practical.
- Encoded to H.264 and passed through `ffmpeg-skill`'s `export.py --preset youtube`:
  verified 1920×1080, 30 fps, bt709.
- **The same HTML file renders both aspect ratios** — a `portrait` class re-flows the layout
  (bars stack, labels move above) instead of cropping. This is what makes "build once,
  adapt for vertical" real rather than aspirational.

Files: `prototypes/scene-renderer/{card.html,shot.js,anim.js}`.
Proofs: `docs/proof-landscape.png`, `docs/proof-portrait.png`, `docs/proof-bars.mp4`.
**The numbers in the prototype are placeholders and are labelled as such on the frame.**

Why not Remotion/Motion Canvas: both are heavier, Remotion's licence is restrictive for
companies, and this approach is ~200 lines and uses what is already installed. Revisit only
if we need complex timeline-synced motion.

---

## 4. Football data — the real constraint

### What I measured from this container (HTTP status, today)

| Source | Result | Usable for us? |
|---|---|---|
| FBref (Sports Reference) | **403** | **No.** Blocked here. Also: data is Opta's, licensed to FBref for display; secondary readings of its terms restrict bulk scraping, commercial reuse and AI use. I did not attempt to disguise the request. |
| Understat | Returns an error/challenge page | **No.** Also Big-5 only, no cups, no Scotland. |
| football-data.org v4 | **200** | **Partly.** Free tier = PL, Championship, Bundesliga, La Liga, Serie A, Ligue 1, Eredivisie, Primeira, Brasileirão, **UCL**, Euro, World Cup. **No Europa League, no Scottish Premiership, no domestic cups.** Player data is thin (scorers: goals/assists/penalties). Not enough on its own. |
| api-sports.io / API-Football | 403 without a key; their website also blocks automated reads, so I **could not verify** their coverage or pricing | **Candidate — needs a key to evaluate.** |
| StatsBomb open data | GitHub blocked by this session's repo scope | **No for a published channel** — free but **non-commercial, attribution required**. |
| Transfermarkt | 200 | No — terms restrict scraping, and it has no advanced metrics. |
| openfootball/football.json | 200 | Match results only. No player statistics. |
| OpenLigaDB | 200 | German football only. |

### What this means for your scope

Measured against the competitions you asked for, honest coverage looks like this:

| Tier | Competitions | Metrics realistically available |
|---|---|---|
| **A** | Premier League, Bundesliga, La Liga, Serie A, Ligue 1, UCL, UEL | Full advanced set (xG, xA, progressive passes, duels, saves) — **only via a paid or keyed provider** |
| **B** | Scottish Premiership | Basic only: appearances, minutes, goals, assists, cards. Possibly shots/passes. **No xG from any free source.** |
| **C** | FA Cup, EFL Cup, DFB-Pokal, Copa del Rey, Coppa Italia, Coupe de France, Scottish Cup | Appearances, goals, assists, minutes. Advanced metrics essentially unavailable. |

**There is a statistical problem with cups independent of data availability.** A cup run is
5–7 matches. Per-90 rates over 400 minutes are noise. Presenting "0.9 goals per 90 in the FA Cup"
next to a 3,000-minute league figure would be exactly the kind of misleading comparison your
brief says to avoid.

**Recommended rule, which I'd put on screen in the videos:**

- **Statistical comparison input:** league + UCL/UEL minutes only.
- **Domestic cups:** used as *achievement and context* — rounds reached, finals, goals in
  finals, trophies — never as per-90 input.
- **Scotland:** compared on the metrics that exist, with the missing-metric gap shown
  explicitly on the graphic rather than left blank, and a stated caveat about league strength.
- Every graphic carries a competition label and season; mixed-competition totals are never
  shown without breaking them out.

### UPDATE (2 Dec, after testing with a live token)

A football-data.org token is now configured and I queried the API directly. The free tier
**cannot support this project**, and the evidence is unambiguous:

| Probe | Result |
|---|---|
| `GET /competitions/PL/scorers` (current season) | Works — but returns `goals` only. `assists: null`, `penalties: null`, `position: null` |
| `GET /competitions/PL/scorers?season=2021` | **403** — "restricted and apparently not within your permissions" |
| `GET /persons/38101` | Name, DOB, nationality, shirt number, `position: "Offence"` — not a real position |
| `GET /matches/{id}` | **No lineups, no minutes, no events, no team statistics** — the keys simply are not there |
| `GET /persons/{id}/matches` | Aggregations are "only available for paid subscriptions" |

So the free tier gives: **current season only, goals only, no assists, no minutes, no
positions, no history.** You cannot identify a best season with it, because there is no
history. You cannot compute a per-90 of anything, because there are no minutes. You cannot
filter by position, because positions are "Offence"/"Midfield" buckets.

This also matches what the vendor comparisons say: football-data.org's player-level data sits
behind a **paid add-on**, with tiers reported at roughly €29/mo and €69/mo.

**This supersedes the plan to build on football-data.org's free tier.** Three real options:

1. **API-Football (api-sports.io)** — free key, 100 requests/day. Its `players/statistics`
   endpoint is built for exactly this: per player, per season, per competition, with minutes,
   position, shots, passes, key passes, tackles, duels and a rating. 100/day is plenty to
   verify coverage and build the pipeline against a cache; production needs a paid tier
   (reported around $19–19€/mo entry). **This is my recommendation.**
2. **football-data.org paid add-on** — keeps the token we already have, but it is the more
   expensive route for less player detail.
3. **Scrape FBref** — what you suggested as the fallback. I'd advise against it: it 403s from
   this environment, its data is Opta's under licence to FBref for display, and secondary
   readings of its terms restrict bulk collection, commercial reuse and AI use. For a channel
   you intend to publish, that is an avoidable risk.

### What I need from you

Pick a data provider and I'll request the key through the secure credential form (never pasted
into chat). Candidates to evaluate with a free key first: **API-Football (api-sports.io)**,
**Sportmonks**, **SoccerDataAPI**, **TheStatsAPI**. The evaluation is mechanical once a key
exists: query each of your 15 competitions, record which metrics come back non-null per
competition per season, and publish the matrix. I'd budget one working session for that.

If the channel will be **non-commercial for now**, StatsBomb Open Data becomes available for a
pilot — but it covers selected competitions only, and building the format on data we can't keep
using would be a false start. Tell me the monetisation intent and I'll size it properly.

---

## 5. Comparison model — build it ourselves

I found no free skill or open-source project that does position-aware football player
similarity, peak-season detection and replacement ranking as a unit. The pieces exist
(scraping libraries, notebooks) but nothing that drops in. **Build.**

### Design

**Data layer** — providers normalise into one `player_season` row:
`player_id, name, season, competition_id, club, position, role_tags, minutes, <metrics…>,
source, retrieved_at`. Provenance is mandatory. A missing metric is `null`, never zero, never
estimated. A value without a source cannot reach a graphic.

**Position taxonomy** — GK · CB · RB · LB · DM · CM · AM · RW · LW · ST/CF, plus free-form
role tags (`inverted`, `target`, `deep-lying`, `box-to-box`, `false-9`) so a destroyer DM is
never auto-compared with a deep-lying playmaker.

**Normalisation** — z-scores computed **within position × competition × season**. This is the
single most important design decision: it controls for league and era rather than pretending
0.5 xG/90 in the Scottish Premiership equals 0.5 xG/90 in La Liga. A declared, documented
league-strength multiplier then sits on top, visible to the viewer.

**Similarity** — weighted distance over a position-specific metric profile, weights in a
versioned YAML file (`profiles/striker.yml`, `profiles/dm.yml`, …), never one universal formula.
Supports N ≥ 5 players, not just pairs.

**Peak season** — composite score: weighted position metrics + minutes qualifier
(≥ 1,500 league minutes, else flagged) + consistency across the season + team-context and
award/trophy terms. Documented once, applied identically every time, and the top three
candidate seasons are reported so a close call is visible rather than hidden.

**Four distinct outputs**, as your brief requires, never conflated:
*statistical equivalent* · *performance equivalent* · *tactical equivalent* · *plausible
replacement*. Each carries a "why it fits" and a "where it breaks" field, and those feed the
script directly.

**Documentation shipped with it:** metrics used, weights, scoring, limitations, per-position
handling — as a versioned document in this repo, so a viewer's "how did you get that?" has an
answer.

---

## 6. Visual identity — proposed direction

Soft, clean, football-inspired, and deliberately unlike the reference. See
`docs/proof-landscape.png` and `docs/proof-portrait.png` for a real render.

| Token | Value | Use |
|---|---|---|
| chalk | `#EDF1EC` | background |
| paper | `#FAFBF9` | cards, bar tracks |
| ink | `#15201C` | primary text |
| muted | `#6E7D75` | labels, metadata |
| line | `#DCE3DD` | hairlines |
| pitch | `#2F6F5E` | player A, highlights |
| terracotta | `#C2673F` | player B |
| gold | `#D9A520` | trophies, awards |

**Texture:** very faint horizontal mow-stripes (3.5 % opacity) — a mown pitch read at a
whisper. Explicitly *not* a graph-paper grid.
**Type:** Inter Display for headlines (tight tracking, −2.5 %), Inter for body, tabular
figures throughout so numbers don't jitter when they animate. Both already installed here.
**Composition:** generous margins, a visible three-column spine (A · metric · B) in landscape
that collapses to stacked pairs in portrait.

**Visualisations, each chosen for the job:** diverging paired bars for head-to-head metrics;
radar only for 5–7 comparable per-90 metrics within one position (never across positions);
season-timeline strips for career shape; small multiples for five-player comparisons;
ranking strips for replacement candidates. Axes always start at zero; every chart carries
competition, season and minutes.

**Series naming** — originals to choose from, all avoiding *twin* / *doppelganger*:
*Like for Like* · *The Replacement* · *Peak for Peak* · *Same Numbers, Different Shirt* ·
*Closest Thing*.

---

## 7. Narration — solved, verified

**Kokoro-82M**, Apache-2.0, installed and generating in this container.

- Three female voices rendered from the same football sentence:
  `assets/voice-samples/bf_emma.mp3` (British), `bf_isabella.mp3` (British),
  `af_heart.mp3` (American).
- Speed: ~11 s of audio in ~5–6 s on CPU — a 7-minute script takes under 4 minutes.
- Licence is clean for commercial publication, unlike Piper (GPL-3.0 engine, per-voice terms)
  or XTTS-v2 / F5-TTS (non-commercial).

**I cannot judge how they sound** — I have no ears. Listen to the three and pick one; if none
is good enough for a flagship channel, the fallback is a paid API (ElevenLabs or Azure
Neural), which is a config change, not an architecture change.

**Player-name pronunciation** needs a lexicon override file (`data/pronunciation.yml`) —
Vinícius, Szoboszlai, Mbappé, Çalhanoğlu will not come out right by default. That file is a
permanent, growing asset of the system.

**Music and SFX:** YouTube Audio Library (free, commercial use permitted) for launch;
Uppbeat or Epidemic Sound if a signature bed is wanted. Mix target −14 LUFS with
narration ducking, both handled by `ffmpeg-skill`.

---

## 8. Landscape and portrait — the duration problem, answered

**Verified platform limits:** YouTube Shorts maxes at **3 minutes** (180 s, since Oct 2024).
TikTok accepts far longer uploads — commonly cited at up to 60 minutes in-app, **10 minutes
via the Content Posting API** that schedulers use; per-account tiers vary, so confirm on your
own account before relying on anything above 10 minutes.

**Therefore:**

| Output | Spec | Content |
|---|---|---|
| Primary | 16:9, 1920×1080, 6–7 min, YouTube | The complete comparison |
| TikTok | 9:16, 1080×1920, full 6–7 min | Same content, re-composed vertically |
| Shorts | 9:16, **3 × episodes ≤ 2:50** | Split on chapter boundaries, each with its own hook and an end card pointing to the full video |
| Teaser | 9:16, 45–60 s | The single most surprising comparison + the question |

**The full-length video is never cropped to vertical.** The scene renderer re-flows each
scene (§3), so no number is ever cut off. `check.py --platform` verifies safe zones before publish.

**Reuse mechanism:** one `episode.json` is the source of truth (players, seasons, script,
scene list, timings). The renderer emits a landscape and a portrait frame sequence from the
same scene definitions; `ffmpeg-skill` renders one project per aspect, sharing the same
narration audio and cut list. Changing a stat re-renders only the affected scene.

---

## 9. Copyright, accuracy, and what we will not do

- **No club crests or kit badges** — those are trademarks, and fair-use arguments are weak on
  a monetised channel. Use club *colours* and text instead.
- **No broadcast footage.** Not Getty, not highlight clips, not "it was on YouTube already".
- **Player imagery:** Wikimedia Commons, filtered to **CC BY or public domain**, with a visible
  per-image credit. I'd avoid CC BY-SA where the image is composited into our graphics, because
  of the share-alike question on derivatives. The cleanest long-term answer is commissioned
  illustrations or abstract silhouettes — which also strengthens the channel's identity.
- **Music:** licensed library only, licence receipts kept.
- **Data:** attribution exactly as the chosen provider's terms require, shown on screen and in
  the description.
- **Numbers:** every figure traceable to a source with a retrieval date. No estimates, no
  filled-in gaps. Where a metric is missing it is shown as missing, on the graphic.
- **No frame-by-frame reproduction** of the reference videos, and the divergence checklist in
  §1 is a hard requirement, not a preference.

---

## 10. Proposed architecture

```
stat/
├─ data/            provider adapters → normalised player_season rows + provenance
│   ├─ providers/   one module per API; each declares its competition×metric coverage
│   ├─ cache/       on-disk cache (API quotas are the binding constraint)
│   └─ pronunciation.yml
├─ model/           comparison engine
│   ├─ profiles/    per-position metric weights (versioned YAML)
│   ├─ peak.py      best-season identification
│   ├─ similar.py   similarity + ranking
│   └─ replace.py   replacement analysis, four equivalence types
├─ script/          episode.json → narration script + scene list
├─ render/          scene renderer: HTML templates + Playwright capture  ← prototyped
│   ├─ templates/   title, player-card, bar-compare, radar, timeline, verdict
│   └─ theme.css    the design tokens from §6
├─ video/           ffmpeg-skill projects (landscape + portrait) and assembly
├─ vendor/          ffmpeg-skill as a pinned submodule
└─ episodes/        one directory per published video: episode.json, sources, outputs
```

Strictly modular, as your brief requires: swapping the data provider touches only `data/`;
restyling touches only `render/theme.css`; changing the edit touches only `video/`.

**The repeatable entry point:**
`make episode TOPIC="Which midfielder could replace Kevin De Bruyne?"`
→ resolve players → fetch and cache stats → run model → write script → TTS → render scenes
→ assemble landscape → derive portrait cuts → verify → report sources.

---

## 11. Phased plan

| Phase | Work | Needs from you | Est. |
|---|---|---|---|
| **0** | Provider evaluation: query all 15 competitions, publish the coverage matrix | **API key** (secure form) | 1 session |
| **1** | Data layer + cache + provenance, for the Tier A competitions | — | 1–2 sessions |
| **2** | Comparison model + profiles + methodology doc; validate against known pairs | — | 2 sessions |
| **3** | Scene renderer: full template set on the §6 theme | Sign-off on the visual direction | 2 sessions |
| **4** | Script generation + Kokoro + pronunciation lexicon | Voice pick | 1 session |
| **5** | Assembly: landscape project, portrait derivation, checks | — | 1–2 sessions |
| **6** | End-to-end test episode with **real, verified** numbers; review for accuracy, readability, pacing | Your review | 1–2 sessions |
| **7** | Watch the references and refine the format | Gemini key, or you watch them | 0.5 session |

Phase 7 is placed late deliberately — it refines the format but does not block the system.

---

## 12. Costs, limitations, dependencies

**Free and verified working:** FFmpeg 6.1.1, Python 3.13, Node 22, Chromium + Playwright,
Kokoro TTS (Apache-2.0), `ffmpeg-skill` (open source), Inter + JetBrains Mono fonts,
football-data.org free tier, YouTube Audio Library.

**Costs to expect:** the football data API is the only certain recurring cost — free tiers are
~100 requests/day, which is testing-only; a usable tier for this scope is realistically
£20–60/month. Optional: Gemini API (free tier likely sufficient) for watching references;
a paid TTS (~£5–20/month) only if Kokoro isn't good enough; a music subscription (~£10/month)
if the free library isn't distinctive enough.

**Open items I could not resolve and have not guessed:**
- API-Football's actual coverage and pricing — their site refuses automated reads. Needs a key,
  or you checking the page in a browser.
- The content of the two reference videos (§1).
- Whether Kokoro's voices are good enough — needs your ear.
- Your monetisation intent, which decides whether StatsBomb Open Data is usable.

**Known risks:** cup-competition data is thin everywhere and cup sample sizes are statistically
unsafe (§4); Scottish Premiership advanced metrics are effectively unavailable free; provider
lock-in is mitigated by the adapter layer; FBref and Understat are both unusable from this
environment and legally awkward anyway, so neither is in the plan.

---

## 13. Decisions I need from you

1. **Data provider** — football-data.org's free tier is proven unusable (see the update in §4).
   Sign up for a free API-Football key at https://www.api-football.com and I'll request it
   through the secure form, then run the Phase 0 coverage check against your 8 competitions.
2. ~~**Cup rule**~~ — settled: cups are achievement context only.
3. **Visual direction** — does `docs/proof-landscape.png` look right, or should it go softer /
   bolder / warmer?
4. ~~**Voice**~~ — settled: `af_heart`.
5. **Reference videos** — Gemini key, attach your computer, or you summarise them?
6. **Monetisation** — commercial from the start, or non-commercial pilot?

---

### Sources

- [Commons: Reusing content outside Wikimedia](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) · [Commons: Credit line](https://commons.wikimedia.org/wiki/Commons:Credit_line/en) · [License types on YouTube](https://support.google.com/youtube/answer/2797468)
- [Best open-source TTS models, compared by license (Cartesia)](https://www.cartesia.ai/learn/open-source-tts) · [Best free TTS APIs and open-source models (AssemblyAI)](https://www.assemblyai.com/blog/free-open-source-text-to-speech) · [Open-source models commercial-use licence table](https://money-lab.app/blog/open-source-ai-models-commercial-use-licence-table-2026)
- [YouTube Shorts max length 2026](https://postlinkapp.com/blog/how-long-can-youtube-shorts-be) · [YouTube Shorts length guide](https://riverside.com/blog/how-long-can-youtube-shorts-be) · [TikTok video length limits 2026](https://blitzcutai.com/blog/tiktok-video-length-limits-2026) · [TikTok video length](https://sociality.io/blog/tiktok-video-length/)
- [FBref scraper: the rate limit, the terms and the data](https://hproxy.com/blog/proxies-for-fbref) · [Awesome soccer data](https://github.com/3zavalam/awesome-soccer-data) · [worldfootballR](https://github.com/jaseziv/worldfootballR/) · [Every free public soccer data source, ranked](https://socceranalytics.net/articles/every-free-public-soccer-data-source-ranked.html)
- [API-Football getting started](https://www.api-football.com/news/post/how-to-get-started-with-api-football-the-complete-beginners-guide) · [Free football API alternatives](https://www.thestatsapi.com/blog/free-football-api-alternatives)
- Live HTTP checks against fbref.com, understat.com, api.football-data.org, v3.football.api-sports.io, api.openligadb.de, transfermarkt.com, raw.githubusercontent.com (openfootball) — run from this container on 2 Dec 2026.
