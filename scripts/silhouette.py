#!/usr/bin/env python3
"""Turn a player photograph into a flat silhouette.

For the "mystery" thumbnail. A darkened photograph is not a silhouette - the
kit, the badge and the sponsor stay legible, which is exactly what has to go.
This produces a solid filled human shape with no interior detail at all.

No scipy or OpenCV in this container, so the morphology is hand-rolled on
numpy: box filters via integral images, connected components by iterative
dilation from a seed, hole filling by flooding the background inward from the
border.

    python3 scripts/silhouette.py assets/players/bruno-fernandes.jpg \
        assets/players/_silhouette-mystery.png
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1] if len(sys.argv) > 1 else 'assets/players/bruno-fernandes.jpg'
DST = sys.argv[2] if len(sys.argv) > 2 else 'assets/players/_silhouette.png'
WORK = 600  # mask is computed here, then upscaled; full res is needlessly slow


def box(a, r):
    """Mean over a (2r+1) square, via an integral image."""
    p = np.pad(a, r + 1, mode='edge')
    ii = p.cumsum(0).cumsum(1)
    h, w = a.shape
    y = np.arange(h) + r + 1
    x = np.arange(w) + r + 1
    out = (ii[np.ix_(y + r, x + r)] - ii[np.ix_(y - r - 1, x + r)]
           - ii[np.ix_(y + r, x - r - 1)] + ii[np.ix_(y - r - 1, x - r - 1)])
    return out / ((2 * r + 1) ** 2)


def grow(seed, allowed, steps=4000):
    """Flood `seed` through `allowed` by 4-neighbour dilation until stable."""
    cur = seed & allowed
    for _ in range(steps):
        nxt = cur.copy()
        nxt[1:, :] |= cur[:-1, :]
        nxt[:-1, :] |= cur[1:, :]
        nxt[:, 1:] |= cur[:, :-1]
        nxt[:, :-1] |= cur[:, 1:]
        nxt &= allowed
        if nxt.sum() == cur.sum():
            return nxt
        cur = nxt
    return cur


def largest(mask):
    """Keep only the biggest 4-connected component.

    Crowd fragments hang off the subject by bridges thin enough to survive
    erosion, so labelling every component and taking the largest is the only
    thing that reliably clears them.
    """
    rest = mask.copy()
    best = np.zeros_like(mask)
    while rest.any():
        ys, xs = np.nonzero(rest)
        s0 = np.zeros_like(mask)
        s0[ys[0], xs[0]] = True
        comp = grow(s0, rest)
        if comp.sum() > best.sum():
            best = comp
        rest &= ~comp
    return best


def fill_holes(mask):
    """Close interior gaps - badge, sponsor, armband, sleeve stripes.

    The figure runs off the bottom edge, so the bottom row is not seeded as
    background or the flood would eat the body from below.
    """
    outside = np.zeros_like(mask)
    outside[0, :] = True
    outside[:, 0] = True
    outside[:, -1] = True
    return ~grow(outside, ~mask)


def smooth(mask, r, keep):
    """Blur-and-threshold: keep<0.5 dilates, keep>0.5 erodes."""
    return box(mask.astype(np.float32), r) > keep


im = Image.open(SRC).convert('RGB')
W0, H0 = im.size
small = im.resize((WORK, int(WORK * H0 / W0)), Image.LANCZOS)
hsv = np.asarray(small.convert('HSV')).astype(np.float32)
Hc, Sc, Vc = hsv[..., 0], hsv[..., 1], hsv[..., 2]
g = np.asarray(small.convert('L')).astype(np.float32)

# The subject is in focus and the crowd behind is not, so local contrast
# separates them where colour alone will not - notably dark hair against a
# dark background.
detail = np.sqrt(np.maximum(box(g * g, 3) - box(g, 3) ** 2, 0))
detail /= detail.max() + 1e-6
sharp = detail > 0.095

red = (Sc > 95) & ((Hc < 18) | (Hc > 238)) & (Vc > 55)
skin = (Hc > 5) & (Hc < 30) & (Sc > 60) & (Sc < 185) & (Vc > 80) & sharp
dark = (Vc < 108) & sharp                      # hair, shadow under the jaw

# Grow out from the shirt, which is the only large saturated region in the
# frame. Skin and dark pixels are only reachable through it, so crowd blobs of
# the same colour never join.
seed = smooth(red, 5, 0.75)
core = grow(seed, smooth(red | skin, 2, 0.35))

# Hair is dark against a dark background, so colour cannot find it and a plain
# flood would walk straight out into the crowd. Admit dark pixels only in a
# band hugging the body already found.
body = largest(core | (dark & smooth(core, 20, 0.003)))
body = fill_holes(body)

# close the notches the kit's dark trim bites out of the outline
body = smooth(smooth(body, 10, 0.20), 10, 0.80)
# then open, which snaps the thin necks still tying crowd fragments on
body = smooth(smooth(body, 5, 0.80), 5, 0.20)
body = fill_holes(largest(body))
body = smooth(body, 3, 0.5)

alpha = Image.fromarray((body * 255).astype(np.uint8), 'L') \
             .resize((W0, H0), Image.LANCZOS) \
             .filter(ImageFilter.GaussianBlur(W0 / 700))
out = Image.new('RGBA', (W0, H0), (0, 0, 0, 0))
out.putalpha(alpha)
out.save(DST)
print(f'{DST}  {W0}x{H0}  coverage {body.mean():.1%}')
