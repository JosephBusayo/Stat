# Recording the narration yourself

From episode 005 the voice is the owner's, recorded on a phone. Kokoro stays
only as an optional scratch track for judging pacing before a real take.

This file is the brief for the owner. Everything below exists because of how
the build works downstream, not because of audio snobbery.

---

## What the build needs from a recording

**Your read is the master. Your pauses are the pacing.** The take is not cut up
and reassembled on a grid; it stays continuous, exactly as recorded, and the
renderer is timed to it. Nothing is smoothed, evened out or retimed unless you
ask, or unless something is long enough to hurt in a feed, in which case it gets
flagged to you rather than quietly changed.

What the build still needs is to know **where each line begins**, because every
scene is positioned from that. Two things give it that:

1. **A clear breath between numbered lines.** Read as naturally as you like; a
   real pause at a beat boundary is usually enough. The point is only that the
   boundary is findable, not that it is a particular length.
2. **Five seconds of silence at the very start**, before the first word.

The opening silence is the noise profile: it is what the cleanup measures the
room against, and without it the denoiser is guessing. Do not trim it off.

The detected boundaries are asserted against the script's line count. If they do
not match, the build stops rather than guessing which line is which.

## Recording

- **Phone voice memo app is fine.** If it offers a quality setting, pick the
  highest. Do not use WhatsApp voice notes.
- **Airplane mode on.** GSM interference buzzes into a mic and cannot be removed.
- **Prop the phone, do not hold it.** Handling noise travels through the body of
  the phone straight into the mic.
- **About a hand's width from your mouth, and slightly off to one side.**
  Straight on, every P and B hits the mic as a thump.
- **Soft room.** A bedroom with a made bed and curtains beats a kitchen or a
  bathroom by a mile. Hard surfaces put a ring on the voice that no amount of
  processing takes off.
- **No effects, no EQ, no "voice enhance"** in the phone app. Those are
  irreversible and they fight the cleanup.

## Reading

- Read it as if explaining it to one person, not announcing it to a room.
- **Fluffed a line? Do not restart the take.** Pause, say the line number again,
  and read that line from the top. The splitter keeps the last clean version.
- A section at a time is fine. Several files are fine. Name them in order.

## Sending it

Send the **original file**, as a file attachment. WhatsApp and most chat apps
recompress audio and throw away exactly the detail the cleanup needs.

## What happens to it here

1. Find the line boundaries; assert the count against the script.
2. High pass to kill rumble, denoise against the opening silence, gentle
   compression, de-ess if needed. None of this moves anything in time.
3. Normalise, mix under the music bed, cue the scenes to the boundaries, render.

Note what is *not* in that list: no retiming, no gap normalising. The old gap
sizes in CLAUDE.md (1.8s between year entries, 1.1s elsewhere, and so on) were
set for the synthetic voice, which has no instincts of its own. They do not
apply to a human take and should not be applied to one.

A noisy room is the one thing that cannot be fixed afterwards. Everything else
can.
