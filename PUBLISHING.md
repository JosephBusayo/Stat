# Publishing a Stat for Stat episode

Everything below has to be **finished before the video goes public**, because
YouTube begins testing the moment you hit publish and that first test is run on
whatever metadata exists at that second.

Source: *How to Upload Videos on YouTube in 2026 (The Right Way)* — Adam Ivy,
published 22 Jan 2026, 12 min. Where this file states a mechanism as fact it is
YouTube behaviour the video describes; where it is the creator's judgement it
says so. **This is one experienced creator's method, not YouTube documentation.**

---

## The core idea: metadata poisoning

The failure the whole checklist exists to prevent:

1. You are behind schedule. The edit is done; the title is not locked, the
   thumbnail is not finished, the description is empty.
2. You publish anyway, telling yourself you will fix it in a few minutes.
3. YouTube immediately shows the thumbnail and title to a small test audience,
   reads the description for context, and uses the metadata to decide who to
   show it to.
4. Nobody clicks, because there was nothing to click on.
5. You fix the title and thumbnail an hour later — **but the test already ran and
   that data is already collected.** You are not starting fresh; you are digging
   out of a hole you made.

> "YouTube doesn't hate small creators. It hates sloppy uploads."

**Uploading early is good; publishing early is the mistake.** Ivy uploads every
video one to two days ahead and leaves it private or unlisted. That gives YouTube
time to process it and gives you time to triple-check everything. The thing to
never do is upload fifteen minutes before your self-imposed deadline.

---

## Before you publish

Nothing here is optional and nothing here can be done afterwards for full credit.

### 1. Title — locked

The single strongest signal of what the video is about. It decides which searches
you appear in, which audience sees it first, and how YouTube categorises you.

- Locked before publish. Not "almost there".
- Ivy's stronger claim: it should be locked **before you hit record**.

### 2. Thumbnail — designed, exported, uploaded

- Never let YouTube's auto-generated frame serve the first test.
- `thumbnail/` renders ours. Export and attach it at upload, not after.
- **Rename the video file and the thumbnail file to the video's title.** Ivy
  concedes YouTube has said filenames do not matter and that it may well be
  true — his argument is only that it costs five seconds. Treat it as free
  insurance, not as a known ranking factor.

### 3. Description — written, first 150 characters deliberate

- YouTube uses it to understand context and related topics beyond the title.
- **The first ~150 characters are what appear in search.** Write those as the
  pitch, not as throat-clearing.
- Write the whole thing as if explaining the video to someone who cannot watch it.
- The transcript gives YouTube your words but not your *intent*; the description
  is where intent goes.

**Set up upload defaults once.** YouTube Studio → Settings → Upload defaults.
Put the standing links, offers and outro text there and they autofill on every
upload, so each episode only needs its unique opening paragraph.

### 4. Playlists — selected before publishing

Playlists tell YouTube which videos belong together, which feeds how it
categorises and recommends them. Selected at upload, that grouping is part of the
first test. Added later, you have missed the window.

### 5. Chapters — written by hand, never auto

- Auto-chapters produce meaningless titles like "discussion" and "continuation".
- **Chapter titles get indexed by Google.** A chapter that matches somebody's
  search question sends them straight to that section. That is free traffic, and
  auto-chapters waste all of it.
- Roughly five minutes of work. An LLM can draft them; doing it by hand is better.

For us this is generated, not typed:

```bash
cd video && node scripts/chapters.mjs          # the block to paste
         node scripts/chapters.mjs --check     # validate before publishing
```

It derives every timestamp from `src/durations.json` and `src/tails.json` — the
same source of truth as the render and the subtitles — and enforces YouTube's
rules: first chapter at 0:00, at least three chapters, each at least 10 seconds.

### 6. End screen — chosen for the journey, not by recency

Link the video that continues *this* viewer's journey, not simply the newest one.
"Somebody just watched a comparison — where do they need to go next?" This is how
session time is built: one video into another into another.

### 7. Subtitles

Ours ship as a real `.srt` from `scripts/subs.mjs`. Upload it rather than relying
on auto-captions, for exactly the reason auto-chapters are rejected.

---

## Timing

- **Early on, weekly consistency beats a fixed slot.** A video every week matters
  more than always Tuesday at 09:00 and then skipping a week when the edit runs
  long. Once there is a real audience, a strict schedule builds loyalty faster.
- There *is* an ideal window: YouTube Studio (or VidIQ / TubeBuddy) will show when
  your audience is active. It takes a few uploads before that data means anything,
  and it rarely makes or breaks a video — but if you can publish when they are
  online, do.
- **Scheduling is fine** — Ivy schedules 40–50% of his. The failure is scheduling
  and then being unavailable when it goes live. Set a phone alarm.

---

## The first hour

This is the part that cannot be done in advance, and the part most people skip.

**Be at your desk.** Especially under 50,000 subscribers.

What YouTube is measuring:

| Signal | What happens |
|---|---|
| **Click-through rate** | Thumbnail and title go to a small test audience. High CTR → the test widens. Low CTR → it is held back. |
| **Retention curve** | It watches where the first viewers drop. If your first 100 all leave at 27 seconds, YouTube assumes everyone will. Past 30 seconds, then past a minute or two, are the checkpoints named. |
| **Engagement velocity** | Likes, comments and shares in the first hour. Tells YouTube people are *reacting*, which views alone cannot. |
| **What they do at the end** | Clicking another of your videos is a strong positive. Leaving the platform is not. Going to a competitor is worse. |

**Pin a comment on every video, and make it a question.** Ivy does this without
exception; on his most popular video the pinned comment drew ~300 replies and 500+
likes, which is engagement the video would not otherwise have had.

Then answer comments as they arrive, for that first hour.

---

## The checklist

Before publish:

- [ ] Title final — not being workshopped
- [ ] Thumbnail designed, exported, uploaded
- [ ] Video file and thumbnail file renamed to the title
- [ ] Description written; first 150 characters deliberate
- [ ] Upload defaults configured (one-time)
- [ ] Playlist(s) selected
- [ ] Chapters generated and validated (`node scripts/chapters.mjs --check`)
- [ ] End screen pointing at the video that continues the journey
- [ ] `.srt` uploaded
- [ ] Uploaded 1–2 days early as private/unlisted, and re-checked
- [ ] Publish time matches audience-active data, alarm set

First hour:

- [ ] Pinned comment posted — a question
- [ ] At the desk, replying to comments

---

## What this means for Stat for Stat specifically

Two things in the pipeline already serve this, and one gap remains.

**Already aligned.** The `s09b-guess` beat at 1:43 asks viewers to put their list
in the comments before the countdown starts. That is engagement velocity
engineered into the script itself, and the pinned comment should repeat the same
question so the two reinforce each other.

**Already aligned.** Chapters come from the render's own timing data, so they
cannot drift from the video the way hand-typed timestamps do.

**The gap: the end screen.** Episode 001 is the only episode, so there is no
"next video" to send anyone to. Until episode 002 exists the end screen can only
carry subscribe and the channel. From 002 onward each episode's end screen should
point at the previous one, and 001's end screen should be edited to point at 002
on the day 002 goes live — which is a deliberate, diarised task, not something to
remember by luck.
