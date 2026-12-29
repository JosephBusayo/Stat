#!/usr/bin/env python3
"""Record episode 006 with ElevenLabs, one cue at a time.

One file per cue is the whole point: the renderer needs to know where every
sentence starts, and measuring a per-cue file is exact where splitting a long
take is guesswork. It also means a reworded line costs only that line, both in
characters and in the timings of everything after it.

The key is injected by the network proxy, so the request goes through curl with
a placeholder header. Nothing here reads, prints or stores the key.

  python3 scripts/record-ep6.py [--voice ID] [--force cue ...]
"""
import json, os, subprocess, sys, shutil

VOICE = "JBFqnCBsd6RMkjVDRZzb"          # George, British, warm and mature
MODEL = "eleven_multilingual_v2"
OUT   = "public/audio-ep6"
NARR  = "narration-ep6.json"
# Episode is selectable so one recorder serves the whole catalogue:
#   python3 scripts/record-el.py --ep 7

argv = sys.argv[1:]
if "--voice" in argv: VOICE = argv[argv.index("--voice") + 1]
if "--ep" in argv:
    _e = argv[argv.index("--ep") + 1]
    NARR, OUT = f"narration-ep{_e}.json", f"public/audio-ep{_e}"
force = set(argv[argv.index("--force") + 1:]) if "--force" in argv else set()

os.makedirs(OUT, exist_ok=True)
scenes = json.load(open(NARR, encoding="utf8"))

def say(text, path):
    body = json.dumps({
        "text": text, "model_id": MODEL,
        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75,
                           "style": 0.0, "use_speaker_boost": True},
    })
    r = subprocess.run(
        ["curl", "-sS", "--max-time", "180", "-o", path + ".mp3",
         "-w", "%{http_code}", "-X", "POST",
         f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}",
         "-H", "xi-api-key: proxy-injected",
         "-H", "Content-Type: application/json",
         "--data-binary", body],
        capture_output=True, text=True)
    if r.stdout.strip() != "200":
        raise SystemExit(f"ElevenLabs returned {r.stdout.strip()} for {path}\n"
                         f"{open(path + '.mp3', 'rb').read()[:400]!r}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path + ".mp3",
                    "-ac", "1", "-ar", "48000", path], check=True)
    os.remove(path + ".mp3")

def dur(path):
    return float(subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip())

spent, made, total = 0, 0, 0.0
for sc in scenes:
    for cid, vo, _sub in sc["c"]:
        p = f"{OUT}/{sc['id']}__{cid}.wav"
        key = f"{sc['id']}.{cid}"
        if key in force and os.path.exists(p): os.remove(p)
        if not os.path.exists(p):
            say(vo, p); spent += len(vo); made += 1
        d = dur(p); total += d
        words = len(vo.split())
        print(f"  {key:16} {d:6.2f}s  {round(words / d * 60):4} wpm  {vo[:52]}")
    total += sc["gap"]

print(f"\n{made} cues recorded, {spent} characters spent")
print(f"speech plus gaps: {total:.1f}s = {int(total // 60)}m{total % 60:04.1f}s")
