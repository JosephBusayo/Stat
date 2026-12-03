#!/usr/bin/env python3
"""Key the flat background off the supplied silhouette art and write it with alpha.

    python3 scripts/key-silhouette.py
"""
import sys
import numpy as np
from PIL import Image

SRC = sys.argv[1] if len(sys.argv) > 1 else 'assets/players/mystery-silhouette-source.jpg'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'assets/players/mystery-silhouette.png'

a = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)

# The background is a flat near-white and the figure is black, so luminance
# alone separates them. The ramp keeps the edges anti-aliased - this art has
# fine detail in the hair that a hard threshold would turn into a comb.
lum = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
alpha = np.clip((228.0 - lum) / 58.0, 0.0, 1.0)

# Edge pixels are the figure blended with white, so they carry a pale fringe.
# Pull them back to the figure's own colour; alpha already shapes the edge.
rgb = np.minimum(a, 26.0)

Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), 'RGBA').save(OUT)
print(f'{OUT}  figure covers {(alpha > .5).mean():.1%} of frame')
