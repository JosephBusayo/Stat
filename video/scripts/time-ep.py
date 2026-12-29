#!/usr/bin/env python3
"""Build episode 006's scene audio and its timing from the recorded cues.

Nothing here is typed or estimated. Each cue's length is measured off its own
wav, the scene wav is built by joining those cues with the same gaps the timing
records, and timing.json is written from the same numbers. One pass, one source
of truth, so a cue and its caption cannot drift apart.
"""
import json
import os, os, subprocess

# Breath between sentences inside a scene. Overridable per episode, because
# episode 007 gained a scene and landed 3 frames under the Shorts cap, and
# shaving 50ms off each breath buys 1.5s where trimming the scene gaps would
# have made the read feel rushed. Changing the default would silently desync
# every other episode the next time it was re-timed.
CUE_GAP = float(os.environ.get("CUE_GAP", "0.26"))
import sys, os
EP = sys.argv[1] if len(sys.argv) > 1 else "6"
SRC = OUT = f"public/audio-ep{EP}"

scenes = json.load(open(f"narration-ep{EP}.json", encoding="utf8"))

def dur(p):
    return float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration",
                                 "-of","csv=p=0",p], capture_output=True, text=True).stdout)

timing, total = {}, 0.0
for sc in scenes:
    sid, gap = sc["id"], sc["gap"]
    cues, at, parts = [], 0.0, []
    for i, (cid, _vo, sub) in enumerate(sc["c"]):
        p = f"{SRC}/{sid}__{cid}.wav"
        d = dur(p)
        cues.append({"id": cid, "at": round(at, 3), "end": round(at + d, 3), "sub": sub})
        parts.append(p)
        at += d
        if i < len(sc["c"]) - 1:
            at += CUE_GAP
    sdur = at + gap
    timing[sid] = {"dur": round(sdur, 3), "cues": cues}
    total += sdur

    # the scene wav: cues joined by CUE_GAP, then the scene's own trailing gap
    f = ["-i " + p for p in parts]
    n = len(parts)
    # adelay with all=1 covers mono; index 0 delays by zero rather than being
    # special cased, because an empty filter link is not valid ffmpeg.
    chain = "".join(
        f"[{i}:a]adelay={int(round(cues[i]['at'] * 1000))}:all=1[a{i}];"
        for i in range(n))
    mix = "".join(f"[a{i}]" for i in range(n))
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for p in parts: cmd += ["-i", p]
    cmd += ["-filter_complex",
            chain + f"{mix}amix=inputs={n}:normalize=0,apad=whole_dur={sdur:.3f}[out]",
            "-map", "[out]", "-ac", "1", "-ar", "48000", f"{OUT}/{sid}.wav"]
    subprocess.run(cmd, check=True)
    got = dur(f"{OUT}/{sid}.wav")
    assert abs(got - sdur) < 0.05, f"{sid}: wrote {got:.3f}s, timing says {sdur:.3f}s"

os.makedirs(f"src/ep{EP}", exist_ok=True)
json.dump(timing, open(f"src/ep{EP}/timing.json", "w"), indent=1)
frames = round(total * 30) + 45
print(f"{len(timing)} scenes, {sum(len(v['cues']) for v in timing.values())} cues")
print(f"total {total:.2f}s plus tail = {frames} frames = {frames/30:.1f}s = "
      f"{int(frames/30//60)}m{frames/30%60:04.1f}s")
print("under three minutes" if frames <= 5400 else "OVER THREE MINUTES")
