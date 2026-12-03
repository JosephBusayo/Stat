# Packaging an episode

The video is finished. None of what follows is decoration — it is the part that
decides whether the video is seen at all, and most of it cannot be redone later.

## Why it cannot be redone later

YouTube begins testing the moment a video becomes public: it shows the thumbnail
and title to a small audience, reads the description for context, and uses the
metadata to decide who else to show it to. If the title was a placeholder when
you published, **that test still ran**, and fixing the title an hour later does
not re-run it.

So every item below is finished *before* the video goes public. Upload early and
private; publish late.

---

## Three thumbnails, three titles

Every episode ships three complete pairs. Three thumbnails sharing one title is
not three options — the title is half the click.

### The three angles

**Mystery.** Withhold the identity. The headline carries a pronoun — *"Is
**he** better than prime KDB?"* — and the subject is a silhouette.

A **real** silhouette: a flat fill, no interior detail. Darkening a photograph
is not the same thing and does not work, because the kit stays legible, the
shirt names the club and the club names the player.

Prefer generic silhouette art over a traced outline of the actual player. It
reads the same, and it claims nothing about whose body it is.
`scripts/key-silhouette.py` keys supplied art onto the panel;
`scripts/silhouette.py` cuts one from a photograph when no art exists.

Whatever accent sits on the silhouette must not be the same colour as the
headline accent, or it stops being the loudest thing on its side of the frame.

Frame it so the figure reads as a person — head, shoulders, torso. A silhouette
cropped so tight that it becomes an abstract dark mass has no mystery in it,
only confusion.

**Straight.** The finding itself, with the numbers. No withholding at all. This
is the variant that performs when the finding is strong enough to sell itself,
and the one that ages best in search results.

**Surprise.** The most counter-intuitive true fact in the episode — usually not
the headline finding at all, but the thing in the middle that made you blink
when the data came back. *A defender created as many big chances as De Bruyne.*
It draws a different click: curiosity rather than tribalism.

### The honesty test

A headline on a thumbnail is held to the same standard as a number on screen.
**It must be traceable to something the episode actually says**, and the variant
file records which scene it came from.

Provocative is fine. The test is not how strong the wording is — it is whether
the video delivers what the image promised. A viewer who clicks angry and finds
the argument honestly made is a subscriber. One who finds a bait-and-switch is
gone, and takes the retention graph down with them on the way out.

A question mark can do real work here, but only when the video genuinely argues
both sides. If the answer is simply "no", the question mark is a lie with
punctuation.

**Read every caption against the numbers printed next to it.** A line can be
false while every figure beside it is true, which is the easiest kind of error
to ship because the figures check out. Episode 001 nearly went out with "One
player. Same numbers." above a strip reading 21 v 20 — one player on an image
of two, and two numbers that are not the same.

### Titles

**A title must never repeat its thumbnail.** They share about 210 pixels of one
person's attention. Spending it twice on the same six words wastes half of it.
One poses the question, the other supplies the evidence — either order, never
both the same.

Keep titles under about 70 characters so they survive truncation on mobile.

### Checking them

Render a contact sheet at **360 px** (home feed), **210 px** (sidebar) and
**168 px** (mobile search) and look at it before choosing. Most thumbnails die
at 168. A headline of more than about five words will not survive it, and
neither will a stat card smaller than a third of the frame height.

---

## Everything else, before publish

- **Description.** The first ~150 characters are what appear in search; write
  those as the pitch. Write the rest as if explaining the video to someone who
  cannot watch it. Standing links go in YouTube Studio's upload defaults once,
  so each episode only writes its opening paragraph.
- **Chapters.** Generated from the render's own timing data, never typed. Titles
  carry names and seasons, because they are indexed by search and those are the
  words people type. Never accept auto-chapters: they emit "discussion" and
  "continuation", which are worth nothing.
- **Playlist.** Selected at upload, not after — it feeds the first
  categorisation.
- **Subtitles.** Upload the generated `.srt` rather than relying on
  auto-captions, for the same reason auto-chapters are rejected.
- **End screen.** Point at the episode that continues this viewer's journey, not
  the most recent one. When a new episode ships, go back and repoint the
  previous one's end screen at it.
- **Audience: not made for kids.** Getting this wrong disables comments
  permanently, hides end screens and stops subscriber notifications.

## The first hour

Be present for it. YouTube is measuring click-through rate, where the first
viewers drop out of the retention curve, and engagement velocity — likes,
comments and shares — and the first hour's data shapes how hard it pushes the
video afterwards.

Pin a comment immediately, phrased as a question. If the script already asks the
audience something (the call for guesses before a countdown), the pinned comment
repeats that same question so the two reinforce each other rather than competing.
