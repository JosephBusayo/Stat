# Recording the narration yourself

From episode 005 the voice is the owner's, recorded on a phone. Kokoro stays
only as an optional scratch track for judging pacing before a real take.

This file is the brief for the owner. Everything below exists because of how
the build works downstream, not because of audio snobbery.

---

## What the build needs from a recording

The renderer positions every scene from **per line durations**. Nothing is typed.
So the recording has to be splittable back into the script's lines, in order,
with no line missing and none merged. Two rules carry all of that:

1. **A clear pause between numbered lines** — about a second, longer is fine.
2. **Five seconds of silence at the very start**, before the first word.

The pause is what the splitter cuts on. The opening silence is the noise
profile: it is what the cleanup measures the room against, and without it the
denoiser is guessing. Do not trim it off.

The split is asserted against the script's line count. If it does not match,
the build stops rather than guessing which line is which.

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

1. Split on the pauses; assert the count against the script.
2. High pass to kill rumble, denoise against the opening silence, gentle
   compression, de-ess if needed.
3. Gaps reset to the owner's standard sizes, so pacing stays consistent
   between episodes however the take was read.
4. Normalise, mix under the music bed, render.

Steps 3 and 4 mean an uneven read is recoverable. A noisy room is not.
