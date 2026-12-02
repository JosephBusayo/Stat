# Tooling — what is installed, what was rejected, and why

Everything below was run in this environment, not read about.

## Installed and working

| Tool | Version | Role | Status |
|---|---|---|---|
| **`/watch` skill** (`bradautomates/claude-video`) | 0.3.2 | Analyse reference videos; QC our own renders | **Working.** Retrieved both reference transcripts. See the caveat below. |
| **`ffmpeg-skill`** (`kajisho5/ffmpeg-skill`) | — | Assembly, audio, loudness, platform export, checks | **Working.** `loudness.py` and `export.py --preset tiktok` both ran on our own render. |
| **yt-dlp** | 2026.11.23 | Required by `/watch` local engine | Installed |
| **FFmpeg / FFprobe** | 6.1.1 | Encode, probe | Pre-installed; meets `ffmpeg-skill`'s 6.1+ requirement |
| **Playwright + Chromium** | 1.56 / pre-installed browser | Deterministic frame capture | **Working.** Use the *pre-installed* Playwright — see the pitfall below. |
| **d3** | 7.9.2 | Scales, axes, shape/path maths for charts | Installed (BSD-3-Clause) |
| **Kokoro TTS** | 0.9.4 | Narration (`af_heart`) | **Working.** ~2× real time on CPU. |
| **Inter / Inter Display / JetBrains Mono** | — | Typography | Pre-installed system fonts |

### `/watch` — what it can and cannot do from here

It fetched the **full narration transcripts** of both reference Shorts. It could **not**
download the video streams: YouTube answers this datacenter IP with *"Sign in to confirm
you're not a bot"*. So there are no frames and no visual timeline — see
[`reference-analysis.md`](reference-analysis.md).

Two ways to fix it, neither of which needs code:
1. **A free Gemini API key** (https://aistudio.google.com/apikey). The Gemini engine hands the
   YouTube URL to Google's video model, so nothing is downloaded locally and the bot check
   never applies. Cheapest fix.
2. **Attach your own computer** to the session, where a logged-in browser's cookies are available.

### Playwright pitfall (already hit and fixed)

`npm install playwright` pulls a version whose browser build is **not** the one pre-installed
at `/opt/pw-browsers`, and it then fails with *"Executable doesn't exist"*. Do **not** run
`npx playwright install`. The fix is to not depend on Playwright locally at all —
`require('playwright')` resolves to the pre-installed copy from any directory. It has been
removed from `package.json` for exactly this reason.

## Rejected, with reasons

**Remotion** — **now installed and in use**, at your direction. The licence position below
stands and is worth knowing; everything else in this entry has been superseded.

The project is at `video/`, built with the `remotion-motion-graphics` skill
(`haidrrrry/claude-remotion-skill`, MIT, vendored at `.claude/skills/`). It renders
`Episode-Landscape` (1920×1080) and `Episode-Portrait` (1080×1920) from one component tree.
The Playwright renderer at `render/` is superseded for episode work and kept only as a
reference implementation.

Render needs an explicit browser — Remotion's auto-download does not run here:
`npx remotion render src/index.ts Episode-Landscape out/x.mp4 --codec h264 --crf 16
--browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`

Original assessment, kept for the record:
- **Licence:** source-available, not open source. Free for individuals, non-profits, and
  for-profit companies with **up to three people**; from four people it's a paid company
  licence (reported around $25/seat/month, or usage-based for automated rendering, with
  a proposal to count contractors toward headcount). That is a licence liability attached
  to a channel that may grow or take on help.
- **Capability:** it would not buy us anything we don't already have. `render/lib/capture.js`
  drives real CSS/Web Animations frame by frame and produces **deterministic** output —
  same input, identical frames — in about 70 lines, on dependencies that are already here.
- **Verdict:** revisit only if we need a genuinely complex synced timeline. If you are and
  remain a solo operator, Remotion would be free for you — but the approach we have is working
  and carries no licence condition at all.

**Chart.js / ECharts / Plotly** — not installed. They are built for interactive dashboards and
ship chart chrome (legends, tooltips, default palettes) we'd spend time overriding. We need a
handful of bespoke, branded, animatable graphics. d3's scale and shape modules give us the
maths; the rendering stays in our own CSS/SVG so it matches `theme.css` exactly.

**Piper TTS** — rejected on licence. The engine is GPL-3.0-or-later and each voice pack carries
its own terms, several of which say personal/research use. Kokoro is Apache-2.0 throughout.

**XTTS-v2 / F5-TTS** — non-commercial licences.

## The motion approach, in one paragraph

Scenes are HTML + CSS using `theme.css`. Every animated element gets a paused CSS animation.
`render/lib/capture.js` opens the page in headless Chromium, reads the longest animation to
find the scene's natural length, then for each frame sets `currentTime` on every animation via
the Web Animations API and screenshots. Because nothing depends on wall-clock time, output is
reproducible and the frame rate is a parameter, not a race. The same template renders 16:9 and
9:16 — `body.portrait` swaps in its own type scale and bar height, so vertical is a re-layout,
not a crop.

**Measured:** 143 frames at 1920×1080 in ~5 s of capture. A 7-minute video is ~12,600 frames,
roughly 10 minutes — then encode, narrate, and assemble with `ffmpeg-skill`.
