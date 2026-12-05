# Episode 003 — delivered

**Who wins the Ballon d'Or if Messi and Ronaldo never existed**

| | |
|---|---|
| Runtime | 7:08 (428.2s) |
| Video | 1920x1080, H.264, CRF 23, **constant** 30 fps, BT.709 |
| Audio | AAC 192 kbps, 48 kHz stereo, **−14.3 LUFS**, true peak −1.0 |
| Size | 83 MB |
| Subtitles | `ep3.srt`, 58 cues |
| Thumbnail | `thumbnail.png`, 1280x720 |
| Voice | Kokoro `bf_lily`, local, pace 0.9 |
| Music | the owner's bed, −20 dB, side-chain ducked |

Built artefacts are gitignored — the repository is public and these are large
binaries. Rebuild with:

```bash
cd video
SPEED=0.9 node scripts/record-kokoro.mjs narration-ep3.json durations-ep3.json audio-ep3 bf_lily
TOTAL=12839 COMP=Ep3-Landscape bash scripts/render-chunked.sh
node scripts/subs-ep3.mjs > ../episodes/003-ballondor/ep3.srt
node ../thumbnail/make-thumbs-ep3.mjs
```

## Verification

- `node video/claims-ep3.mjs` — 26 of 26 claims pass against
  `data/documented/`. Run it before any re-record.
- Rendered frame count 12,839 matches the composition and the mixed audio
  exactly, so nothing drifted across the ten chunks.

## Two things fixed late, worth remembering

**Audio came out of the mix at 96 kHz.** `loudnorm` works internally at a
higher rate and that leaked into the output despite the input being formatted
to 48 kHz. Fixed with an explicit `aresample=48000` after the filter, then
remuxed onto the finished video rather than re-encoding it a second time.

**A photograph that looks good full-screen can be useless in a thumbnail.** The
supplied Messi frame is dark and moody; at thumbnail size his face disappeared
entirely, which defeats the point of striking it out. Cropped to the face and
lifted hard.

## Open before publishing

- **Image licensing is unresolved.** The 17 photographs were supplied by the
  owner and carry no licence or author. A freely-licensed alternative for every
  one of them is already verified in `data/documented/ballondor-photos.json`.
  This blocks publication, not production — see
  `assets/players/ep003/registry.json`.
- Title and description are in `title-and-thumbnail.md`. The description
  carries the methodology note that was cut from the voiceover for pace.

## v3 — 2026-12-05

8m37s · 1080p30 · −14.04 LUFS, −0.99 dBTP · 48 kHz · BT.709 · 98 MB · 69 subtitle cues.

Supersedes the 7m08s first cut. The extra 89 seconds are the provider pass:
every year card now carries a figure that argues for the pick rather than a
goal count that argued against it.

Open before publishing:

- **Player photograph licensing is still unresolved.** Production is finished;
  publishing is not cleared until each image in `assets/players/ep003/` has a
  free licence and a credit in `CREDITS.md` and `registry.json`.
- **The Ballon d'Or trophy image was never received into the repository.** The
  owner supplied one on 2026-12-04 but the container was recycled and it was
  not committed. It is wanted in the thumbnail and on the year cards. It will
  need a free licence like the player photographs — the glyph set carries a
  note that it holds no official trophy artwork for that reason, so a
  photograph of the real trophy is a licensing question, not just an asset.
- **The thumbnail has not been rebuilt for v3** and still reflects the first
  cut. It is waiting on the trophy image.
