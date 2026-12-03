#!/usr/bin/env python3
"""Generate the Stat for Stat brand assets.

The mark is pure geometry. The wordmark is Satoshi converted to outlines, so
nothing downstream depends on the font being installed — which matters because
Satoshi may not be redistributed, and a wordmark that needs a font file is not
really a wordmark.

    python3 scripts/make-brand.py
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.misc.transform import Transform

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "video" / "public" / "fonts"
OUT = ROOT / "assets" / "brand"
OUT.mkdir(parents=True, exist_ok=True)

INK = "#15201C"
GREEN = "#2F6F5E"
CHALK = "#EDF1EC"
PAPER = "#FAFBF9"


# ---------------------------------------------------------------- type

def glyph_paths(font_file, text, size, tracking=0.0, x=0.0, baseline=0.0):
    """Outlines for `text`, as one SVG path string, plus the advance width.

    `size` is cap-to-cap pixel size; `tracking` is in em units.
    """
    font = TTFont(FONTS / font_file)
    upm = font["head"].unitsPerEm
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    scale = size / upm
    out, pen_x = [], x
    for ch in text:
        name = cmap.get(ord(ch))
        if name is None:
            pen_x += size * 0.3
            continue
        pen = SVGPathPen(glyphs)
        # flip Y: font space is up-positive, SVG is down-positive
        tp = TransformPen(pen, Transform(scale, 0, 0, -scale, pen_x, baseline))
        glyphs[name].draw(tp)
        d = pen.getCommands()
        if d:
            out.append(d)
        pen_x += glyphs[name].width * scale + tracking * size
    return " ".join(out), pen_x - x


def cap_height(font_file, size):
    font = TTFont(FONTS / font_file)
    upm = font["head"].unitsPerEm
    try:
        ch = font["OS/2"].sCapHeight
    except Exception:
        ch = upm * 0.7
    return ch / upm * size


# ---------------------------------------------------------------- mark

MARK_W, MARK_H = 100.0, 62.0


def mark(width=100, a=GREEN, b=INK):
    """Two equal bars growing from opposite edges toward each other.

    Reads as a comparison chart large, as an equals sign at favicon size, and
    says the thing the channel is called: two measurements, set against each
    other, the same length.

    Drawn tight to its own bounds — 100 x 62 — so consumers decide the padding.
    A mark with padding baked in loses half its weight at favicon size.
    """
    s = width / MARK_W
    h, r = 26 * s, 13 * s
    return (
        f'<rect x="0" y="0" width="{78*s:.2f}" height="{h:.2f}" '
        f'rx="{r:.2f}" fill="{a}"/>'
        f'<rect x="{22*s:.2f}" y="{36*s:.2f}" width="{78*s:.2f}" height="{h:.2f}" '
        f'rx="{r:.2f}" fill="{b}"/>'
    )


def mark_h(width):
    return width / MARK_W * MARK_H


def svg(w, h, body, bg=None):
    back = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.0f}" height="{h:.0f}" '
            f'viewBox="0 0 {w:.0f} {h:.0f}">{back}{body}</svg>\n')


# ---------------------------------------------------------------- wordmark

def wordmark(size=100, ink=INK, accent=GREEN):
    """STAT · for · STAT — the 'for' smaller and in the hero green, so the
    name has a visible pivot, the same idea the mark carries."""
    big, small = size, size * 0.52
    track_big, track_small = 0.02, 0.04
    base = cap_height("Satoshi-Black.ttf", big)
    gap = size * 0.30

    parts, x = [], 0.0
    d1, w1 = glyph_paths("Satoshi-Black.ttf", "STAT", big, track_big, x, base)
    parts.append(f'<path d="{d1}" fill="{ink}"/>')
    x += w1 - track_big * big + gap

    d2, w2 = glyph_paths("Satoshi-Bold.ttf", "for", small, track_small, x, base)
    parts.append(f'<path d="{d2}" fill="{accent}"/>')
    x += w2 - track_small * small + gap

    d3, w3 = glyph_paths("Satoshi-Black.ttf", "STAT", big, track_big, x, base)
    parts.append(f'<path d="{d3}" fill="{ink}"/>')
    x += w3 - track_big * big

    return "".join(parts), x, base


# ---------------------------------------------------------------- build

def build():
    written = []

    def write(name, text):
        (OUT / name).write_text(text)
        written.append(name)

    # ---- mark, tight to its own bounds
    MH = mark_h(100)
    write("mark.svg", svg(100, MH, mark(100)))
    write("mark-mono-ink.svg", svg(100, MH, mark(100, INK, INK)))
    write("mark-mono-chalk.svg", svg(100, MH, mark(100, CHALK, CHALK)))

    # ---- avatar: mark large inside a rounded square, safe under a circle crop.
    # A circle inscribed in a 100 square clips the corners; at 72 wide / 45 tall
    # the mark's furthest corner sits ~43 from centre, inside the 50 radius.
    inner = 72
    ih = mark_h(inner)
    ox, oy = (100 - inner) / 2, (100 - ih) / 2
    for name, bg, a, b in (
        ("avatar.svg", CHALK, GREEN, INK),
        ("avatar-dark.svg", INK, GREEN, CHALK),
        ("avatar-green.svg", GREEN, CHALK, INK),
    ):
        write(name, svg(100, 100,
                        f'<rect width="100" height="100" rx="22" fill="{bg}"/>'
                        f'<g transform="translate({ox:.2f},{oy:.2f})">{mark(inner, a, b)}</g>'))

    # ---- wordmark
    pad = 10
    for name, ink, acc in (("wordmark.svg", INK, GREEN),
                           ("wordmark-reversed.svg", CHALK, CHALK)):
        wm, ww, base = wordmark(100, ink=ink, accent=acc)
        write(name, svg(ww + pad * 2, base + pad * 2,
                        f'<g transform="translate({pad},{pad})">{wm}</g>'))

    # ---- lockups. Mark set a little taller than cap height, optically centred.
    def lockup_h(ink, acc, mark_a, mark_b):
        wm, ww, base = wordmark(100, ink=ink, accent=acc)
        mw = base * 1.52
        mh = mark_h(mw)
        g = base * 0.42
        h = max(mh, base)
        body = (f'<g transform="translate(0,{(h-mh)/2:.2f})">{mark(mw, mark_a, mark_b)}</g>'
                f'<g transform="translate({mw+g:.2f},{(h-base)/2:.2f})">{wm}</g>')
        return svg(mw + g + ww + pad * 2, h + pad * 2,
                   f'<g transform="translate({pad},{pad})">{body}</g>')

    write("logo-horizontal.svg", lockup_h(INK, GREEN, GREEN, INK))
    write("logo-horizontal-reversed.svg", lockup_h(CHALK, CHALK, GREEN, CHALK))

    def lockup_v(ink, acc, mark_a, mark_b):
        wm, ww, base = wordmark(100, ink=ink, accent=acc)
        mw = ww * 0.34
        mh = mark_h(mw)
        g = base * 0.46
        body = (f'<g transform="translate({(ww-mw)/2:.2f},0)">{mark(mw, mark_a, mark_b)}</g>'
                f'<g transform="translate(0,{mh+g:.2f})">{wm}</g>')
        return svg(ww + pad * 2, mh + g + base + pad * 2,
                   f'<g transform="translate({pad},{pad})">{body}</g>')

    write("logo-stacked.svg", lockup_v(INK, GREEN, GREEN, INK))
    write("logo-stacked-reversed.svg", lockup_v(CHALK, CHALK, GREEN, CHALK))

    for n in written:
        print("  ", n)
    print(f"{len(written)} files -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    build()
