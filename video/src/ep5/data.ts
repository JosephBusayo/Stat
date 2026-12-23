// Which pictures each narration line shows, and which card is lit on the rail.
//
// The overlay text is NOT repeated here. It is read from the `screen` field of
// narration-ep5.json, which is the same string the claims checker proves. Two
// copies of the on-screen wording is how a frame ends up saying something no
// check has ever seen.
// A picture is shown in a bounded panel, not full bleed. Every source here is
// between about 500 and 2500 pixels wide, and a landscape photograph blown up
// to fill a 1080 by 1920 portrait frame is both cropped to its middle and
// upscaled roughly threefold, which is what cost the first cut its sharpness.
// `box` says which panel shape suits the source, so a portrait photograph is
// not forced into a landscape hole or the reverse.
export type Box = "wide" | "square" | "tall";
export type Shot = { src: string; focus?: "top" | "bottom"; box?: Box };
export type LineArt = {
  shots: Shot[];
  rail?: 5 | 4 | 3 | 2 | 1;
  crest?: string;
  /** Lowest position whose club name is shown on the rail. Defaults to `rail`:
   *  the countdown runs five down to one, so every club already named has a
   *  number at or above the current one. */
  seen?: number;
};

const P = (s: string) => `players/ep005/${s}`;

export const ART: Record<string, LineArt> = {
  "s-open":   { shots: [] },
  "s-these":  { shots: [] },

  "n5-name":  { rail: 5, crest: P("crests/freiburg.png"),
                shots: [{ src: P("freiburg/stadion-exterior.jpg") }] },
  "n5-body":  { rail: 5, shots: [{ src: P("freiburg/europa-park-stadion.jpg") },
                                 { src: P("freiburg/player-celebrate.jpg"), box: "tall" as const, focus: "top" }] },
  "n5-twist": { rail: 5, shots: [{ src: P("freiburg/team-tifo.jpg") },
                                 { src: P("freiburg/celebrate-tor.jpg") }] },

  "n4-name":  { rail: 4, crest: P("crests/celta.png"),
                shots: [{ src: P("celta/balaidos-aerial.jpg") }] },
  "n4-body":  { rail: 4, shots: [{ src: P("celta/balaidos-aerial.jpg") },
                                 { src: P("celta/fans.jpg") }] },
  "n4-cup":   { rail: 4, shots: [{ src: P("celta/fans-flag.jpg") },
                                 { src: P("celta/aspas-celebrate.jpg") }] },
  "n4-cab":   { rail: 4, shots: [{ src: P("celta/celebrate-recent.jpg") }] },

  "n3-name":  { rail: 3, crest: P("crests/brentford.png"),
                shots: [{ src: P("brentford/ground-aerial-close.webp"), box: "square" as const }] },
  "n3-body":  { rail: 3, shots: [{ src: P("brentford/ground-aerial.jpg"), box: "tall" as const },
                                 { src: P("brentford/kit-portrait.jpg"), box: "tall" as const, focus: "top" }] },
  "n3-win":   { rail: 3, shots: [{ src: P("brentford/celebrate.jpg") },
                                 { src: P("brentford/fans-gobees.jpg") }] },

  "n2-name":  { rail: 2, crest: P("crests/brighton.png"),
                shots: [{ src: P("brighton/amex-aerial.jpg") }] },
  "n2-body":  { rail: 2, shots: [{ src: P("brighton/falmer-flags.jpg") },
                                 { src: P("brighton/fans.jpg") }] },
  // The miss, and what it cost. A celebrating crowd under "and Smith must
  // score" reads as the opposite of what the line says, so these two run on
  // the empty ground.
  "n2-smith": { rail: 2, shots: [{ src: P("brighton/amex-interior.jpg") }] },
  "n2-after": { rail: 2, shots: [{ src: P("brighton/amex-aerial.jpg") }] },
  "n2-mac":   { rail: 2, shots: [{ src: P("brighton/celebrate.jpg") },
                                 { src: P("brighton/players.jpg"), box: "square" as const }] },

  "n1-name":  { rail: 1, crest: P("crests/fulham.png"),
                shots: [{ src: P("fulham/cottage-aerial-portrait.jpg"), box: "tall" as const }] },
  "n1-body":  { rail: 1, shots: [{ src: P("fulham/cottage-aerial-day.webp") },
                                 { src: P("fulham/players-white.jpg") }] },
  "n1-haynes":{ rail: 1, shots: [{ src: P("fulham/haynes-portrait.jpg"), box: "tall" as const, focus: "top" }] },
  "n1-stand": { rail: 1, shots: [{ src: P("fulham/haynes-stand-sign.jpg"), box: "tall" as const, focus: "top" }] },
  "n1-cab":   { rail: 1, shots: [{ src: P("fulham/fans-scarves.jpg") }] },

  "s-close":  { seen: 1, shots: [{ src: P("brentford/fans-bees.jpg") }] },
};

/** The five, bottom to top, as the rail prints them. */
export const RAIL: { n: 5 | 4 | 3 | 2 | 1; club: string }[] = [
  { n: 1, club: "FULHAM" },
  { n: 2, club: "BRIGHTON" },
  { n: 3, club: "BRENTFORD" },
  { n: 4, club: "CELTA VIGO" },
  { n: 5, club: "FREIBURG" },
];
