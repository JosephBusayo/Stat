# whokno launch video, remake

A client job, not a Stat for Stat episode. The client has a 15 second teaser they
are unhappy with. The remake takes its cues from a launch video for Stride, an
IELTS platform, without copying it.

## What exists

**The client's current cut.** 720x1280 portrait, 15.0s, 30fps, 1.6 MB.
**No voiceover.** Measured: LRA 2.9 LU with RMS flat at about minus 24 dB for the
whole duration, which is a music bed, not speech. So "the script" is the on screen
copy, and it is reproduced in full below.

**The reference.** Stride launch video, 3840x2160, 55.3s, 60fps, landscape.
Downloaded and studied; not reused.

## The copy, verbatim from the client's frames

1. **Need something?** / Not sure who to ask?
   Chips: A job opportunity, A reliable supplier, A local service
2. **Create a request.**
   New request / What are you looking for? /
   "Looking for a reliable photographer in Manchester." / [Create request]
3. **Share your link.**
   Your Whokno link / whokno.com/r/... / [Share with your contacts]
4. **Your request travels.**
   One shared request /
   I can help, Direct offer /
   I know someone, Recommendation /
   Pass it on, Forward the request /
   *It only takes one connection.*
5. **whokno.** / Someone knows someone. / [Coming soon] / whokno.com

## What the reference actually does

Studied frame by frame. Five techniques, and the third is the one that makes it
feel expensive.

1. **One accent on a flat near white field.** Background #F5F5F5, a single strong
   orange. No gradients, no second accent colour.
2. **A high contrast serif for display type**, near black, sentences set over two
   lines and centred.
3. **The scene rearranges itself instead of cutting.** Over 1.2 seconds at 12s: a
   single card holds a dial reading 6.9, then the card shrinks and slides left
   while a second card slides in behind it and the dial counts to 7.0, then the
   headline types on above the settled layout. It is one continuous composition
   that makes room for each new element, not a sequence of static cards.
4. **Key words wear a pill with a leading dot**: "get detailed feedback",
   "With your AI Coach", "It's about learning".
5. **Full bleed accent cards as chapter breaks**, white serif centred, used twice.
   Plus hand drawn arrows pointing between elements.

Sentences also build progressively: words appear and earlier words fade to light
grey, so the eye is pulled along the line.

## Why the client's cut reads as flat

Same philosophy on colour, and the palette is good: #FBF7ED cream, deep green,
a pale green #E1E9D2 for the decorative arcs. The problems are structural.

- **Every beat is a static card with a hard cut between.** Nothing moves, grows or
  rearranges. The reference never cuts inside a beat.
- **15 seconds for five beats** is about 3 seconds each, which is too fast for
  anything to land and too fast for this style to exist in.
- **720x1280.** The reference is 4K 60. At 720p the type is soft before it starts.
- **All one weight of sans.** Nothing is emphasised, so nothing is the point.
- **The mockups are generic.** The reference's cards are real product UI, which is
  where most of its credibility comes from.

## Open questions, for the client

Listed in the order they change the work.

1. **Aspect and length.** Their cut is portrait 15s; the reference is landscape
   55s. This style needs roughly 30 to 40 seconds for five beats. Which format,
   and is a longer cut acceptable?
2. **Real product UI.** whokno is "coming soon". If there are real screens, they
   go in the video. If not, the mockups must be built properly rather than
   simplified, and that is the largest part of the work.
3. **The logo as an asset.** A vector or a high resolution PNG. Pulling it out of
   a 720p frame is not good enough for 4K.
4. **Typeface.** The reference's elegance is largely its serif. whokno's current
   cut is a geometric sans. Switching is a brand decision, not a craft one.
5. **Voiceover.** There is none today. Adding one is possible; it changes the
   length and the budget.
6. **Music.** Keep the existing bed, or replace it.

## What is NOT in question

The palette stays whokno's: cream, deep green, pale green. The reference's orange
does not appear anywhere. We are taking the construction, not the skin.

---

# Build notes, v1, 2027-01-02

Portrait 1080x1920, 20.0s, 600 frames at 30fps, BT.709, minus 14.4 LUFS, 1.6 MB.
Built in Remotion at `video/src/whokno/`, composition `Whokno-Promo`.

## The copy is theirs, with one change that is not a preference

Their cut ends on a **Coming soon** button. whokno.com is live. The closing card
now reads **whokno.com**, with "Free to ask. Free to help." under it, which is the
site's own line. Everything else is word for word from their video, including
"Looking for a reliable photographer in Manchester."

"No fees. No subscriptions." was added under the create button, because it is on
the site's hero directly under the same button and the card looked unfinished
without it.

## What was taken from the reference, and what was not

**Taken:** the scene rearranging instead of cutting, a single accent on a flat
field, a heavy display weight, and full bleed colour as a chapter break.

**Not taken:** the orange, the serif, the hand drawn arrows and the pill
highlights on key words. The orange is Stride's. The serif would have fought the
product, which is Figtree throughout. The arrows are a hand drawn signature and
would have read as a copy rather than an influence.

## The rearrange, concretely

It is a primitive in the kit (`Settle`) rather than a one off, because it is the
whole difference between the two videos:

- **Beat 1.** "Need something?" opens centred at 118px, then lifts and shrinks to
  86 percent as the three chips arrive underneath. The headline makes room.
- **Beat 3.** The link card holds centre, then lifts and shrinks to 90 percent
  while the branch draws beneath it and three bubbles land.

Nothing cuts inside a beat. The only cuts are the two full bleed wipes, deep
green up into beat 2 and cream up into beat 3.

## Type and colour

Figtree, self hosted from Google Fonts under the OFL, at weight 800 with the
site's own minus 0.025em tracking. The video's type is now literally the
product's type. Colours are the computed values from the rendered site, not
samples from the 720p video: see BRAND.md.

The wordmark is built from the site's own inline SVG path, so the speech bubble
"o" is correct at 160px rather than traced.

## Music

**Their own bed, lifted from their cut.** It is 15s and this is 20s, so it is
crossfaded into itself over 1.2s rather than hard looped, which would have
clicked at the seam. Half second fade in, 1.8s fade out.

This is their asset and their choice of track, so it is the safe default, but it
was never confirmed. If they want it replaced, say so.

## Still open

1. **Music** as above.
2. **A voiceover.** There is none, in theirs or in this. Twenty seconds is enough
   for about 45 words if they want one.
3. **The Explore feed.** Real requests from real named people. Staging one would
   be strong social proof and is a consent question for the client, not a design
   one.
4. **Their logo as a supplied file.** Not needed any more: the mark is rebuilt
   from the site's own SVG. Noted in case they would rather supply the original.


---

# v2, 2027-01-02. A correction, and the voice rebuilt

## I was wrong about the audio, and it shipped in v1

The brief above says the client's cut has **no voiceover**, on the strength of an
LRA of 2.9 LU and a flat RMS. **That was the wrong instrument and the conclusion
was wrong.** A voiceover that is compressed and sitting under a bed has a narrow
loudness range by construction, so the measurement that looked like proof of
music was consistent with speech all along.

A spectrogram settles it in one look: evenly spaced harmonics over a fundamental
around 150 Hz, in discrete bursts with gaps between them. That is speech, and
nothing else looks like it. **Look at the spectrogram, not the loudness range.**

The cost was real. v1 took the whole audio track as "the bed" and crossfaded it
into itself to reach 20 seconds, so from about 13.8s **their voiceover was
playing over itself**. That is what "sluggish" was.

## Their script, transcribed

Two models, base.en and small.en, agree:

| | |
|---|---|
| 0.00 to 3.30 | Need something, but don't know who to ask? |
| 3.30 to 6.24 | Create a request on Whokno. |
| 6.24 to 7.68 | Share your link. |
| 7.68 to 12.48 | People can help, recommend someone, or pass it on. |
| 12.48 to 14.92 | Whokno. Someone knows someone. |

Five lines against five beats, which is why the video's structure fits it without
being rebuilt.

## The pronunciation

The owner's note: whokno is **/huː noʊ/**, the K silent.

**Their existing recording does not say that.** base.en heard "Wukno" and
small.en heard "Wucno" from the isolated voice stem. Two models independently
hearing a hard K is as close to proof as transcription gets. So the line could
not simply be reused, it had to be re read.

In the new recording the word is written **"Who-Know"** in the spoken text and
**"whokno"** everywhere on screen. Transcribing the result back gives "who know"
and "Create a request on who know", which is the pronunciation asked for,
verified rather than assumed.

## How the audio is built now

1. **The music is theirs and is now actually the music.** The track was separated
   into stems, so the bed is the instrumental alone. Looping it can no longer
   loop a voice, which is the fault that caused v1.
2. The bed is crossfaded into itself over 1.2s to reach 20s, as before.
3. The five lines are placed at the starts of their own beats: 0.8s, 4.3s, 9.0s,
   13.2s, 17.4s. 10.8s of speech across 20s, so the lines breathe instead of
   running together.
4. The bed is side chain ducked under the voice, then the whole thing is taken to
   minus 14.5 LUFS with a true peak of minus 1.2 dBFS.

## The voice itself is a stand in

It is synthesised, not the client's. It is here because the pronunciation in
their own recording is wrong and a correct read was needed to show the cut
working. **If the original voice is the founder's, it has brand value this does
not**, and the right end state is their own re read with the K silent, dropped
into the same five slots. The slots are in `video/narration-epwhokno.json`.


---

# v3, 2027-01-02. The question reads as a question, and the cut explains the product

## The opening line

The owner: the first line does not sound like a question, and the stress belongs
on "ask".

That is measurable, so it was measured rather than guessed. The median pitch of
the last voiced word, against the body of the sentence:

| Read | Body | Final word | |
|---|---|---|---|
| v2, "Need something, but don't know who to ask?" | 145.5 Hz | 121.2 Hz | **falls 24 Hz** |
| "Need something? But don't know who to ask?" | 145.5 Hz | 126.5 Hz | falls 19 Hz |
| **"Need something... but not sure who to ask?"** | 153.8 Hz | 175.8 Hz | **rises 22 Hz** |

A falling final word is a statement, whatever punctuation is written. Only the
third read rises, so that is the one in v3. Punctuation alone did not fix it:
the question mark was already there in v2 and the voice still fell. **The
ellipsis and the reworded tail are what moved the pitch.**

It also happens to be the client's own wording. Their video's on screen text for
this beat reads "Not sure who to ask?", so the spoken line and their card now
match.

`scripts/f0.py` holds the measurement if a later read needs checking.

## Two new beats, from the product itself

Read off whokno.com/create and whokno.com/explore on 2027-01-02, not from memory.

**Add the details.** The real step 2 of the create flow: the seven category chips
exactly as the site lists them (Products, Services, Property and spaces, Jobs and
opportunities, Connections, Information, Other) with Services filling in, a
location field typing out "Manchester, United Kingdom", and the photos box with
the site's own "Optional, up to 2."

**Or see what others need.** Two real, public requests from the Explore feed,
quoted exactly:

| Products | Book | Manchester, United Kingdom | Where can I buy this book in the UK |
| Services | Who knows a good make up artiste in Lugbe | Abuja, Nigeria | I need a good make up artiste in Lugbe, that is also affordable. |

Two countries on purpose: the location field is a selling point, so the feed
should show it doing something.

**These are other people's words and other people's requests.** They are public
on the client's own site and the owner asked for them, so they are in. They are
quoted verbatim rather than paraphrased, and nothing about the people is shown
beyond what the feed itself shows. If the client would rather not put named
users' requests in marketing, both cards swap for invented ones in a line of
code.

**Share** also picked up the site's own line, "No account. No app. No sign up.",
which is the reason a shared link works at all and was missing from v1 and v2.

## Pace

Two lines came back over 200 wpm and were redone rather than shipped. The detail
line was split in two so each half can land, and the explore line was slowed with
an ellipsis. Everything now sits between 117 and 215 wpm.

## The cut

32.5s, 975 frames, seven beats. Over the three minute Shorts cap is irrelevant
here, this is a client promo and not a channel episode.

| | |
|---|---|
| Runtime | 32.5s, 1080x1920, CFR 30, BT.709 |
| Loudness | minus 13.9 LUFS, peak minus 1.3 dBFS |
| Bed | their instrumental stem, three copies crossfaded |
| Voice | still the synthesised stand in, see v2 above |
