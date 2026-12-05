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

**An end screen can be added to a video that is already public.** It is metadata,
not part of the file, so pointing an old episode at a new one needs no re-upload
and no re-render. In YouTube Studio: *Content → the video → Editor → End screen →
Element → Video → Choose a specific video.* Drag the element where you want it,
drag its bar on the timeline to set when it appears, then Save.

**But it occupies the last 5–20 seconds of the picture, overlaying whatever is
there.** So an episode has to be *designed* with somewhere for it to sit, and
ours currently are not:

| Episode | Last 20 seconds | End screen fits? |
|---|---|---|
| 001 | closing line sits left-of-centre; the right side and the lower third are empty | **Yes** — put the element right or lower-right and it covers nothing |
| 003 | the closing screen is full-bleed: Messi left, Ronaldo right, text centre, then a 3-second card | **No** — any element lands on a face or on the text |

**Design rule from this, for every episode from 004:** the end card must run
**about 20 seconds, not 3**, and must be mostly empty — a title, the channel mark,
and clear space in the lower-right for YouTube to fill. It is not dead air: the
music bed carries it, and that is where the subscribe and next-video elements
live. `END_CARD_FRAMES` is at the top of each episode's `Episode.tsx`.

### 6b. The other ways to point one video at another

The end screen is the strongest but not the only one, and the others have no
layout cost:

- **Cards** — the small "ⓘ" that appears mid-video. *Editor → Cards → Video.*
  Useful for sending people somewhere at the moment it becomes relevant rather
  than at the end. Place it at a line that references the other episode.
- **A playlist containing both, in order.** This is the one that produces
  autoplay: finish 001 and 003 starts on its own. It also tells YouTube the two
  belong together. Do this first — it is thirty seconds of work and it is the
  only mechanism that keeps working after someone has clicked away.
- **The description** — a "Watch next" line near the top, above the fold.
- **A pinned comment** with the link.

Do all four. They cost nothing and they catch different viewers.

### 7. Subtitles

Ours ship as a real `.srt` from `scripts/subs.mjs`. Upload it rather than relying
on auto-captions, for exactly the reason auto-chapters are rejected.

---

## Visibility, and the three toggles next to it

### Visibility: Private, then Schedule

**Set Private while you build the upload. Then Schedule it public.** Not Unlisted.

| | |
|---|---|
| **Private** | Only you can see it. YouTube still processes it, so the 1080p transcode is finished before anyone arrives. This is the state the video sits in for the day or two before launch. |
| **Unlisted** | Anyone with the link can watch. There is no upside here — you are not sharing a preview link — and views can accrue before the real launch. Skip it. |
| **Schedule** | A private video with a publish time attached. Goes public on its own, notifies subscribers normally, and gives you a fixed moment to be at your desk for. |

Use Unlisted only if you want somebody to review the cut before launch, and
switch it back to Private once they have.

The reason Schedule is better than flipping Private → Public by hand is not that
the mechanics differ much — it is that it forces you to name the hour in advance,
which is the hour you have to be free to answer comments.

### Audience: "No, it's not made for kids"

Get this wrong and the engagement plan above is dead on arrival. Marking a video
made for kids **disables comments entirely and you cannot re-enable them**, hides
end screens even if you added them, and stops subscriber notifications. It also
removes the channel watermark, playlists-save, and personalised ads.

This is COPPA compliance, not a preference, so it is not something to set
defensively "just in case". A statistical analysis of professional footballers is
not children's content.

### Age restriction: no

Nothing here needs one, and it suppresses reach.

### Altered content: almost certainly "No"

YouTube asks whether the content is realistic and was generated or meaningfully
altered with AI. Our narration is ElevenLabs, so the question deserves a real
answer rather than a reflex.

Disclosure is aimed at content that could **mislead a viewer about what actually
happened** — a real person appearing to say something they did not, a realistic
scene of an event that never occurred, altered footage of a real place. YouTube
explicitly exempts synthetic voice used for voiceover and dubbing.

Our episodes are motion graphics and charts with a clearly synthetic narrator who
impersonates nobody, and every figure is a real statistic. That is not what the
disclosure is for, so **No** is the honest answer.

What would change that: putting a generated voice in a named player's or
manager's mouth, or generating realistic footage of a match that did not happen.
Neither is in the plan, and neither should be.

If that judgement ever feels close, check YouTube's current guidance rather than
this file — the policy has moved more than once, and from May 2026 YouTube
applies a label automatically where it detects significant photorealistic AI use
and the creator did not disclose it.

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
- [ ] Uploaded 1–2 days early as **Private**, and re-checked
- [ ] Audience set to **not made for kids** (otherwise comments are off for good)
- [ ] Altered content: **No** — synthetic narration that impersonates nobody
- [ ] Age restriction: none
- [ ] **Scheduled**, publish time matches audience-active data, alarm set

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

**The gap: the end screen.** Episode 001 is the only published episode, so there
is nowhere to send anyone yet. The moment a second episode is live, 001 has to be
edited to point at it — a deliberate, diarised task, not something to remember by
luck. The checklist for that day:

1. Upload the new episode and get it processed (unlisted is enough to obtain a
   URL; it does not need to be public yet).
2. Create or update a playlist holding both in order.
3. Edit 001: *Editor → End screen → Element → Video → specific video*, placed
   **right or lower-right**, where 001's closing frames are empty.
4. Add a card in 001 at a moment the other episode is relevant.
5. Add a "Watch next" line to 001's description, above the fold.
6. Update 001's pinned comment.

Episode 003 is cut and will be the first to need this. Note that 003 cannot
return the favour from its own end screen until its end card is lengthened — see
§6 — so until then 003 points back at 001 by playlist, card and description only.
