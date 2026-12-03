#!/usr/bin/env python3
"""Key the flat background off a supplied silhouette and write it with alpha.

Also writes a palette-matched copy, with the question mark moved from its
original crimson to the brand terracotta.

    python3 scripts/key-silhouette.py assets/players/_mystery-source.jpg
"""
import sys
import numpy as np
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else 'assets/players/mystery-silhouette-source.jpg'
OUT = 'assets/players/mystery-silhouette.png'
OUT_BRAND = 'assets/players/mystery-silhouette-brand.png'
TERRACOTTA = np.array([194, 103, 63], dtype=np.float32)   # #C2673F

a = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]

# The background is a flat near-white; the figure is black and the question
# mark is a dark red, so luminance alone separates them. The ramp keeps the
# edges anti-aliased instead of stair-stepping them.
lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
alpha = np.clip((228.0 - lum) / 58.0, 0.0, 1.0)

Image.fromarray(np.dstack([a, alpha * 255]).astype(np.uint8), 'RGBA').save(OUT)

# redness: 1 on the question mark, 0 on the black figure, partial on the
# boundary between them, so the recolour does not leave a crimson outline
redness = np.clip((r - np.maximum(g, b)) / 110.0, 0.0, 1.0)[..., None]
brand = a * (1 - redness) + TERRACOTTA * redness
Image.fromarray(np.dstack([brand, alpha * 255]).astype(np.uint8), 'RGBA').save(OUT_BRAND)

print(f'{OUT}\n{OUT_BRAND}\nfigure covers {(alpha > .5).mean():.1%} of frame')
