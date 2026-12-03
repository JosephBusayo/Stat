# Player image credits

Every player image used on screen must appear here. The credit is burned into the image
frame in the video and must also go in the video description.

| File | Player | Kit shown | Source | Author | Licence | Burned-in credit |
|---|---|---|---|---|---|---|
| `de-bruyne.jpg` | Kevin De Bruyne | Manchester City away, Jan 2016 | [Commons](https://commons.wikimedia.org/wiki/File:Kevin_De_Bruyne_(24640482031)_(cropped).jpg) | joshjdss | CC BY 2.0 | `joshjdss / CC BY 2.0` |

Machine-readable version, including the crop focus used for each player:
[`registry.json`](registry.json).

## The treatment: head-and-shoulders, 4:5, duotone

One frame shape and one colour treatment for every player, in both aspect ratios.

**Why not full-body.** Full-body club-kit shots under a free licence do exist for some
players — a Commons scan found good ones for Toni Kroos (Real Madrid, CC BY 3.0), David Silva
(Manchester City, CC BY 2.0), Bruno Fernandes (Manchester United, CC BY-SA 4.0) and James
Maddison (Tottenham, **CC0**) — but not for all, and not for De Bruyne, whose only usable
club-kit image is a head-and-shoulders crop. A set that is full-body for some players and
cropped for others looks accidental. Head-and-shoulders is available for everyone, so it is
the standard. The full-body candidates are recorded here in case the decision is revisited.

**Why duotone.** It makes photographs from different photographers, years and lighting
conditions read as one set, and it mutes kit and sponsor detail, which lowers trademark
prominence without hiding who the player is.

## Licence rules

- Prefer **CC0 / public domain**, then **CC BY**. Take **CC BY-SA** only when nothing else
  exists for that player, because share-alike raises an unresolved question about whether a
  video compositing the image must itself be released under CC BY-SA.
- Record the kit and the year. If a card names a club, the photo must show that club's kit —
  Episode 001's first cut had De Bruyne in a 2013 Belgium shirt on a card headed
  "Manchester City", which is exactly the sort of mismatch a viewer notices.
- No club crest is ever added as a graphic. Crests visible in a photograph are incidental;
  reproducing one as an asset is not.

## Silhouette art

`mystery-silhouette-source.jpg` — anonymous head-and-shoulders silhouette with a
question mark, **supplied by the channel owner**. Origin and licence not
independently verified here; the owner confirmed it is cleared for use.

`mystery-silhouette.png` and `mystery-silhouette-brand.png` are generated from it
by `scripts/key-silhouette.py`, which keys off the flat background and, for the
second file, moves the question mark to the brand terracotta.

It depicts nobody in particular, which is the point — it stands in for an unnamed
player and makes no claim about whose body it is.
