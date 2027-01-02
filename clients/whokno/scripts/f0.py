#!/usr/bin/env python3
"""Does a spoken line rise at the end, like a question, or fall, like a statement?

Punctuation does not settle this. A voice can be handed a question mark and
still drop its pitch on the last word, which is what happened to the whokno
opening line twice before a read was found that rose. So measure it.

Prints the median pitch of the last voiced word against the body of the
sentence. A rise is a question. Usage: python3 -I f0.py a.wav b.wav ...
"""
import subprocess, sys
import numpy as np

SR = 16000

def track(path):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
        capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    win, hop = 1024, 256
    lo, hi = SR // 300, SR // 70          # 70 to 300 Hz, a speaking range
    out = []
    for i in range(0, len(x) - win, hop):
        f = x[i:i + win]
        if np.sqrt((f ** 2).mean()) < 0.012:
            out.append(np.nan); continue
        f = f - f.mean()
        ac = np.correlate(f, f, "full")[win - 1:]
        seg = ac[lo:hi]
        if len(seg) == 0 or ac[0] <= 0:
            out.append(np.nan); continue
        lag = lo + int(np.argmax(seg))
        out.append(SR / lag if ac[lag] / ac[0] > 0.3 else np.nan)
    return np.array(out)

for p in sys.argv[1:]:
    v = track(p)
    v = v[~np.isnan(v)]                   # voiced frames only: a time window at
    if len(v) < 8:                        # the end lands in trailing silence
        print(f"{p}: no pitch found"); continue
    tail, body = v[int(len(v) * 0.78):], v[:int(len(v) * 0.6)]
    rise = np.median(tail) - np.median(body)
    print(f"{p}: body {np.median(body):5.1f} Hz, final word {np.median(tail):5.1f} Hz, "
          f"{'rises' if rise > 0 else 'falls'} {abs(rise):.1f} Hz")
