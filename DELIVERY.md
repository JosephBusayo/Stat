# Episode 001 — delivered

| | |
|---|---|
| **Video** | `LikeForLike-Ep001-DeBruyne-1080p.mp4` — 1920×1080, 30 fps, **6m05s**, 161 MB |
| **Subtitles** | `LikeForLike-Ep001-DeBruyne.en.srt` — 81 cues, written numerals |
| **Thumbnail** | `thumbnail/thumbnail.png` — 1280×720 |
| **Skill** | `statvideo.skill` — installs as `/statvideo` |
| **Channel** | **Like for Like** — watermark centred near the top at 17% opacity, over the picture so it cannot be cropped off |

Audio normalised to −14.0 LUFS, true peak −1.1 dBTP. Passes 12 of 12 YouTube delivery
checks with two warnings: subtitles ship as a sidecar rather than muxed, which is what
YouTube wants anyway; and the H.264 stream carries a BT.601 matrix tag with primaries and
transfer untagged, which can shift colour slightly between players that honour the tag and
players that assume BT.709 on HD. Fixing the second needs a video re-encode.

**Background audio:** the supplied music track (`video/public/music/bed.mp3`) is the only
bed — looped to cover the full duration, ducked under the narration. The synthesised
room-tone layer was removed in `7632663`; it was filtered noise plus sustained 110 Hz and
165 Hz tones and read as fan noise. Scene-change whooshes and the pops, thumps and risers
that land on numbers are still present as one-shot hits.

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
