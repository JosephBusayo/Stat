# Stat for Stat — logo and wordmark

Everything here is generated. Do not hand-edit the SVGs.

```bash
python3 scripts/make-brand.py     # the SVGs
node    scripts/export-brand.mjs  # the PNGs, rendered by the same Chromium as the videos
```

## The mark

Two equal rounded bars growing from opposite edges toward each other.

Large it reads as a comparison chart — two measurements set against each other, the
same length, which is the thing the channel does. At favicon size it reads as an
equals sign. That is deliberate: the shape has to survive 16 px, and most sports marks
do not.

It is drawn tight to its own bounds (100 × 62) so whoever places it decides the
padding. A mark with padding baked in loses half its weight in a favicon.

## The wordmark

**STAT** *for* **STAT** — Satoshi Black for the two words, Satoshi Bold at 52% for the
"for", which sits in pitch green as the pivot. The green "for" is the only colour in
the wordmark, and it echoes the green bar in the mark.

**The wordmark is outlines, not text.** Satoshi is ITF Free Font License — self-hosting
and commercial use are fine, redistribution is not — so a wordmark that needed the
font file would be a wordmark that could not be handed to anyone. `make-brand.py`
converts the glyphs to paths with fontTools, so these files depend on nothing.

## What to use

| Use | File |
|---|---|
| Primary logo, anywhere wide | `logo-horizontal.svg` |
| On ink or green | `logo-horizontal-reversed.svg` |
| Square-ish spaces, end card | `logo-stacked.svg` / `-reversed.svg` |
| Name alone, no mark | `wordmark.svg` / `wordmark-reversed.svg` |
| YouTube channel picture | `png/avatar-800.png` |
| Favicon | `png/favicon-512.png`, `-180`, `-32` |
| Mark alone, one colour | `mark-mono-ink.svg`, `mark-mono-chalk.svg` |

`avatar-green.svg` is the loudest of the three avatars; `avatar.svg` (chalk) is the
default and the one that holds up smallest against YouTube's own dark interface.

## Rules

- **Minimum size for the horizontal lockup is 20 px tall.** Below that use the mark.
- Clear space on all sides is the height of the mark's top bar.
- Never re-colour the wordmark per-word, never set the "for" in anything but green or
  the full reversed chalk, never outline, never add a shadow.
- The avatar is circle-cropped by YouTube. The mark is sized to stay inside that crop —
  do not scale it up in the square.
- Palette is `video/src/theme.ts`: ink `#15201C`, pitch green `#2F6F5E`,
  chalk `#EDF1EC`.

`_contact-sheet.html` / `.png` shows every variant at real usage sizes. Re-render it
after any change:

```bash
node scripts/export-brand.mjs
```

## On-screen watermark

The video watermark is **not** one of these files — it is drawn live in
`video/src/components/Layers.tsx` so it stays crisp at any composition size. If the
wordmark changes, that component changes too.
