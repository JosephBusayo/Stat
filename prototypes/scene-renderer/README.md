# Scene renderer prototype

Proves the approach proposed in §3 of the research report: design a scene as HTML/CSS,
screenshot it with headless Chromium via Playwright, encode the frames with FFmpeg, then
hand the clip to `ffmpeg-skill` for assembly.

- `card.html` — a head-to-head comparison card on the proposed theme. The `BODYCLASS`
  placeholder is replaced with `portrait` to re-flow the same markup for 9:16.
- `shot.js` — renders one still at 1920x1080 and one at 1080x1920.
- `anim.js` — renders a 60-frame eased bar-fill animation at 1920x1080.

Measured here: 60 frames at 1920x1080 in 2.8 s (~21 fps capture); a 7-minute video is
~12,600 frames, about 10 minutes of capture.

**The statistics shown are placeholders for layout only. They are not verified data and
must never be published.**
