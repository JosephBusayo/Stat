# Episode 001 — publishing copy

Ready to paste. Follow [`../../PUBLISHING.md`](../../PUBLISHING.md) for the order
things must be done in.

File to upload: `video/out/upload.mp4` · 6m34s · 1080p30 · −14 LUFS
Subtitles: `video/out/Episode-Landscape.srt`
Thumbnail: `thumbnail/out/thumb-beat.png` — see
[`../../thumbnail/THUMBNAILS.md`](../../thumbnail/THUMBNAILS.md) for the three
variants and the title that goes with each

**Rename both files before uploading**, to the title below.

---

## Title

```
Who Could Actually Replace Kevin De Bruyne? (Every Season Since 2000)
```

69 characters, so it survives truncation on mobile. This one pairs with the
`versus` thumbnail. **Each thumbnail has its own title** — they must not repeat
each other, and the pairings are in
[`../../thumbnail/THUMBNAILS.md`](../../thumbnail/THUMBNAILS.md):

- `beat` → `Bruno Fernandes vs Prime De Bruyne: The Numbers Are Identical` — 60
- `defender` → `A Left-Back Created as Many Big Chances as Kevin De Bruyne` — 57

---

## Description

The first paragraph is the part that appears in search. It names the finding
rather than teasing it, because a search result that withholds the answer gets
scrolled past.

```
Bruno Fernandes matched Kevin De Bruyne's best season almost exactly: 33 big chances, 137 key passes, 35 appearances. Identical numbers, 25 years of data apart.

So who could actually replace Kevin De Bruyne? I went back through every season in Europe's big five leagues and the Champions League since 2000 and answered it two ways: the five players who produced the closest thing to his 2019/20, and the five whose entire career looks most like his. Three names turn up on both lists.

Every figure on screen is traceable to a source. Where the data runs out — nobody counted key passes before 2015/16 — the video says so and ranks those seasons separately instead of guessing.

CHAPTERS
<<the 16 lines below, or re-run: cd video && node scripts/chapters.mjs>>

METHOD
Players are ranked on raw totals, not on league-adjusted figures, because 20 assists is 20 assists whatever shirt you are wearing. League context is used in the commentary, never to reorder the table. Position is a starting point, not a filter — a wing-back who created as many big chances is in the comparison, with the difference named out loud.

Competitions: Premier League, Bundesliga, La Liga, Ligue 1, Serie A and the UEFA Champions League. Domestic cups are context only and never feed a per-90 figure.

Statistics: SportsAPIPro. Seasons 2000/01 to 2025/26.

#KevinDeBruyne #BrunoFernandes #FootballStats
```

**No terminal needed.** `description.txt`, `upload-defaults.txt` and
`pinned-comment.txt` in this folder are the same copy, already assembled with
the chapters inlined, ready to copy on a phone.

> **Before the first upload**, put the standing links and outro text into
> YouTube Studio → Settings → Upload defaults so they autofill from episode 002
> onward and only the top paragraph changes each time.

---

## Chapters

Generated — do not type these by hand:

```bash
cd video && node scripts/chapters.mjs
```

Current output, 16 chapters, validated against YouTube's rules:

```
0:00 Who could replace Kevin De Bruyne?
0:17 What De Bruyne won at Manchester City
0:44 De Bruyne's peak season: 2019/20
1:52 Two questions: best season and whole career
2:15 How the comparison works
2:38 The five closest seasons
2:52 No. 5 - Thomas Muller, Bayern Munich
3:13 No. 4 - Federico Dimarco, Inter
3:36 No. 3 - Angel Di Maria, PSG
3:55 No. 2 - Mesut Ozil, Arsenal
4:18 No. 1 - Bruno Fernandes, Manchester United
4:43 Before 2015: Lampard, Ronaldinho and De Bruyne himself
5:10 The closest career: Angel Di Maria
5:45 What the numbers cannot tell you
6:00 The twist: measured against his own era
6:21 Verdict
```

The player names are deliberate. Chapter titles are indexed by search, and
"Mesut Ozil 2015/16" is something people type.

---

## Pinned comment

Post it the moment the video is live. It repeats the question the video asks at
1:43, so the two reinforce each other.

```
The video asks you at 1:43 to name your five before the countdown starts — so: who did you have?

Three names appear on BOTH lists (best single season and closest whole career). Guess which three before 5:10 and tell me if you got them.

And tell me which player to run next.
```

---

## Playlist

**One playlist, not two.** With a single episode, themed playlists are
structure for its own sake — and "Replacements" would not hold episode 002,
which is a striker typology. Make the one that still makes sense at episode ten
and split it later if a theme earns its own.

Title (keep it under 150 characters):

```
Stat for Stat — Every Episode
```

Description — playlist descriptions are indexed, so this is not throwaway text:

```
Football players compared on the numbers, one question per episode. Every figure on screen is traceable to a source, and where the data runs out the video says so instead of guessing.
```

Visibility: **Public.** A private or unlisted playlist cannot help
recommendations and viewers cannot open it.

Create it from the Playlists field in the upload Details step — there is a
"New playlist" option right there, so it gets created and selected in one move,
before publishing, which is the whole point.

---

## End screen

Episode 001 is the only episode, so there is nowhere to send anyone yet. For now:
subscribe element plus channel element.

**Diarise this:** on the day episode 002 goes live, edit 001's end screen to point
at 002. That is the single highest-value edit available on this video and it is
easy to forget.

---

## First hour

- Be at the desk. Reply to every comment.
- Watch the retention graph for the first drop-off. The hook is 3 seconds and the
  first stat lands at 0:17; if viewers are leaving before 0:17 the problem is the
  opening, not the data.
