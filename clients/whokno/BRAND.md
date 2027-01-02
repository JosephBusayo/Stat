# whokno brand, read off the live site 2027-01-02

Not guessed and not sampled from the 720p video. These are the computed styles of
the rendered pages at https://whokno.com.

| | |
|---|---|
| Cream, the page | `#FAF7F0` |
| Deep green, buttons and display type | `#1B4332` |
| Pale green, surfaces and chips | `#E8F0E8` |
| Bright green, the accent | `#6BBF2A` |
| White, cards | `#FFFFFF` |
| Typeface | **Figtree**, the site's only family |
| Display weight | **800**, letter spacing about minus 0.025em |

Figtree is an open source font under the SIL Open Font License, so it can be
committed and self hosted. Using it means the video's type IS the product's type
rather than an approximation.

## The logo

The "o" of whokno is a speech bubble with three dots. The exact path is in
`assets/logo-bubble.svg`, lifted from the site's own inline SVG, so the wordmark
can be set at any size without tracing it from a video frame:

    wh [bubble] kno .

In the file the fills are CSS variables: `--color-primary` is the deep green and
`--color-surface` is the cream.

## THE SITE IS LIVE

This is the thing that changes the copy. The client's video ends on a **Coming
soon** button. whokno.com now serves a working product: a hero, a three step
create flow, a public Explore feed with real requests in it, and a How it works
page. Footer reads "Whokno · 2027 · hello@whokno.com".

So the closing card cannot say Coming soon. It is no longer true, and it would
send anyone who acts on it to a site that is already open for business.

## Real product UI, captured in portrait

`assets/ui-home.png`, `ui-create.png`, `ui-how.png`, all at 430x932 at 2x, which
is 860x1864 and sharp inside a 1080x1920 frame. These are the real screens, which
is where the reference gets most of its credibility.

**The Explore feed was deliberately NOT staged.** It is full of real requests
written by real people, named and placed. Putting a stranger's request in a
marketing video is a consent question, not a design one. The video uses the
client's own placeholder instead, which is already in their cut: "Looking for a
reliable photographer in Manchester."

## Copy on the site that is better than the video's

Worth offering to the client, all verbatim:

- "Free to ask. Free to help."
- "Whatever you're looking for, someone might have it, know it, or know someone
  who does."
- "No fees. No subscriptions."
- "Ask for almost anything."
- "A platform for sharing requests through word of mouth."

And the three steps, which map almost exactly onto beats 2, 3 and 4 of the video:
Create a request, Share your request, Receive responses.
