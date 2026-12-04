# Episode 001 — delivered

| | |
|---|---|
| **Channel** | **Stat for Stat** — watermark centred near the top at 17% opacity, over the picture so it cannot be cropped off |
| **Video** | `StatForStat-Ep001-DeBruyne-1080p-upload.mp4` — 1920×1080, 30 fps CFR, BT.709, **6m34s**, 67 MB |
| **Archive master** | `StatForStat-Ep001-DeBruyne-1080p.mp4` — CRF 16, 176 MB, VFR and BT.601-tagged |
| **Subtitles** | `ep001.en.srt` — 82 cues, written numerals |
| **Thumbnails** | `thumbnail/out/thumb-{mystery,versus,defender}.png` — 1280×720, three variants with matching titles |
| **Narration** | ElevenLabs *Alice* (`Xb7hH8MSUJpSbSDYk0k2`), British, ~175 wpm |
| **Type** | Satoshi (display) · Archivo (body) · Inter fallback |
| **Drive** | [Stat for Stat folder](https://drive.google.com/drive/folders/14QbW79N0wlOxPh9mM9fyGv6uzZu7-KZq) — thumbnail and subtitles only; the connector caps uploads at 10 MB so video cannot be placed there from the pipeline |

Audio normalised to −14.1 LUFS, true peak −0.9 dBTP. The upload encode passes 12 of 12
YouTube delivery checks with one warning: subtitles ship as a sidecar rather than muxed,
which is what YouTube wants anyway.

**Background audio:** the supplied music track is the only bed — looped, ducked under the
narration. Scene-change whooshes and the pops, thumps and risers on numbers remain as
one-shot hits.

**Colour:** the master carries a BT.601 matrix because that is genuinely how Remotion's
encoder wrote it — verified by sampling a flat background against the ground-truth still,
which round-tripped to within one unit. The upload encode converts properly to BT.709
rather than relabelling.

## Suggested title and description

**Title:** Who Could Actually Replace Kevin De Bruyne?

**Description opener:**
> We ranked every comparable season since 2000 to find out who came closest to Kevin
> De Bruyne's 2019/20 — 13 goals, 20 assists, 33 big chances created, 137 key passes.
> One player matched almost all of it, six years later.
>
> Method, sources and full rankings below.

Credit in the description: player photographs by joshjdss, dom fellowes, Brad Tutterow,
Ronnie Macdonald and Jahrenvisuals (CC BY 2.0 / CC BY 4.0, via Wikimedia Commons);
statistics from SportsAPIPro, the Premier League and Manchester City.

## What the episode says

Hook → career legacy → trophies → all-time assists → chances created → the season →
peak numbers → creation → the record falling → awards → the premise → the method →
the five → the pre-2015 five → the caveat → the twist → close.

**Peak-season five (2015/16–2025/26, full metrics):** Bruno Fernandes 25/26 ·
Mesut Özil 15/16 · Ángel Di María 15/16 · Federico Dimarco 25/26 · Thomas Müller 19/20.

**Pre-2015 five (goals and assists only, ranked separately):** Frank Lampard 04/05 ·
Ronaldinho 09/10 · Miroslav Klose 06/07 · Franck Ribéry 11/12 · Kevin De Bruyne 14/15.

**Career five** — De Bruyne has 14 seasons, 458 appearances, 96 goals and 164 assists
in Europe's major competitions since 2000/01:

| # | Player | Seasons | Apps | G | A |
|---|---|---|---|---|---|
| 1 | Ángel Di María | 15 | 440 | 72 | 161 |
| 2 | Bruno Fernandes | 10 | 319 | 77 | 85 |
| 3 | Hakan Çalhanoğlu | 13 | 450 | 79 | 90 |
| 4 | Dimitri Payet | 16 | 512 | 89 | 103 |
| 5 | Thomas Müller | 16 | 586 | 170 | 171 |

Season count sits beside the comparison, never inside the score, so a shorter career
reaching the same numbers reads as the achievement it is. Di María and Müller appear in
both the peak-season and career lists.

## Known gaps

- **Portrait cut not rendered** — dropped at your request. The composition still exists
  if it is ever wanted.
- **Three player photographs were supplied rather than sourced** (Di María, Dimarco,
  Müller). They appear to be agency or official federation press images, not freely
  licensed ones. That is a different exposure from the CC BY photographs used elsewhere
  in the video, and worth confirming before the video is monetised.
- **ElevenLabs characters nearly spent** (~500 left this cycle). Any re-record needs the
  second key.
- **SportsAPIPro quota spent** for the day; resets at midnight UTC.
- **The skill has not been evaluated as a skill** — it is written from a pipeline that
  works, but no one has tested whether a fresh Claude reading it cold produces good work.

---

# Episode 002 — "Four jobs, four lists"

**Delivered 2026-12-04.** 10m40s · 1080p30 · −14.0 LUFS · BT.709 · constant
frame rate · 106 MB · subtitles · three thumbnails with three titles.

| | |
|---|---|
| Upload master | `video/out/ep2-upload.mp4` |
| Subtitles | `video/out/ep002.en.srt` (111 cues) |
| Description | `episodes/002-strikers/description.txt` |
| Thumbnails | `thumbnail/out/ep2-{four-ways,mystery,ronaldo}.png` |
| Titles + traceability | `thumbnail/THUMBNAILS-EP2.md` |
| Drive | Stat for Stat → Episode 002 — Strikers (everything but the video; the connector caps uploads at 10 MB) |

Fifteen strikers, ranked four times — target man, poacher, false nine,
pressing forward — then once overall. Every figure pools league and Champions
League across each player's three best seasons, 2015/16 onward.

## Known gaps, stated here rather than discovered later

**The pressing list runs to four, not six, and it is the weakest thing in the
episode.** The pool was selected by goals, so no specialist presser is in it.
The video says so in the segment rather than burying it.

**The cross-era comparison is not in this episode.** Drogba, Ibrahimović,
Henry, Eto'o, Totti and Rooney are named and deferred to episode 003. Two unit
mismatches made the comparison dishonest without collection that the day's API
quota could not cover: career spans against three-season peaks, and censored
floors against true totals. Plans are built and total 61 requests
(`data/rows/plan-{mentions,historic,bridge}.json`).

**Honourable mentions came from inside the pool.** Six per category over four
roles is 24 slots against 15 players, so nobody fell outside every list. The
three named — Ronaldo, Mbappé, Benzema — are the biggest scorers whose best
placing is outside any top three, which is the honest version of the segment.

**The sixth place in three of the four lists sits within 0.06 of the group
average.** The score is on screen beside every name so a viewer can see that
sixth is not sixth-best the way first is best.

## What this episode cost

- 8,737 characters of narration, plus 1,194 on re-records: 9,931 of a
  10,000-character ElevenLabs allowance. The first key had 4,765 left and the
  owner supplied a second.
- 96 of 100 SportsAPIPro requests, all spent before the script was written.
- One hour of chunked rendering, 15 chunks.
