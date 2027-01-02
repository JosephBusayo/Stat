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
