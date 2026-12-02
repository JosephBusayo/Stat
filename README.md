# Stat — football player comparison video system

A repeatable pipeline for producing original, data-driven football player-comparison videos
(6–7 min landscape for YouTube, adapted vertical cuts for TikTok and Shorts).

**Current status: research complete, build not started.**
Read [`docs/research-report.md`](docs/research-report.md) first — it contains the findings,
the verified tool tests, the data-coverage problem, the proposed architecture, the phased
plan, and the decisions needed before Phase 0 begins.

## Competition scope

Top divisions of England, Germany, Spain, France, Italy and Scotland; their domestic cups
(FA Cup, EFL Cup, DFB-Pokal, Copa del Rey, Coppa Italia, Coupe de France, Scottish Cup);
UEFA Champions League and Europa League.

Coverage is **not uniform** across these — see §4 of the report. Cups are treated as
achievement context, not as per-90 statistical input.

## What's here now

| Path | What it is |
|---|---|
| `docs/research-report.md` | The research report and implementation plan |
| `docs/original-brief.docx` | The original brief this work responds to |
| `docs/proof-landscape.png`, `docs/proof-portrait.png` | Real renders of the proposed visual direction (16:9 and 9:16, same template) |
| `docs/proof-bars.mp4` | 3 s animated-chart clip, proving the render → encode path |
| `prototypes/scene-renderer/` | The HTML → Playwright → FFmpeg prototype |
| `assets/voice-samples/` | Three Kokoro female narration samples — pick one |

**All numbers in the prototypes are placeholders, labelled as such on the frames.**
No real football statistics have been used anywhere yet.

## Running the prototype

Requires Node 22 with Playwright and FFmpeg 6.1+ (both present in the cloud session).

```bash
cd prototypes/scene-renderer
node shot.js     # writes land.png (1920x1080) and port.png (1080x1920)
node anim.js     # writes frames/ — an eased bar-fill animation
ffmpeg -framerate 30 -i frames/f%04d.png -c:v libx264 -crf 18 -pix_fmt yuv420p bars.mp4
```
