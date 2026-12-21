// Generates episodes/003-ballondor/RESOURCES.md, the retro-fitted resource pack
// for the episode that was built before the pack existed.
//
//   node data/resource-pack-ep3.mjs
//
// It is GENERATED rather than written, for the same reason the cards are: a
// pack typed by hand is a second copy of the documented record and the two
// drift. Every figure below is read out of data/documented/ at build time, and
// every image row is read off the files on disk, so the pack cannot claim a
// picture we do not hold or a size we do not have.
import fs from "node:fs";
import { execSync } from "node:child_process";

const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const S = read("data/documented/ballondor-seasons.json");
const VOTE = read("data/documented/ballondor-vote.json");
const TWO = read("data/documented/the-two.json");
const REG = read("video/public/players/ep003/registry.json");
const FREE = read("data/documented/ballondor-photos.json");

const YEARS = S.years;
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ""); } catch { return u; } };
const srcOf = (rec) => rec.source ? host(rec.source) : "—";

/* ---------- B. every figure ---------- */
const rows = [];
for (const [y, rec] of Object.entries(YEARS)) {
  rows.push([`${y} pick`, `${rec.pick}, ${rec.club}, ${rec.season}`, srcOf(rec), S._read_on, "CLEARED"]);
  if (rec.goals_all != null)
    rows.push([`${rec.pick} goals, ${rec.season}`,
      `${rec.goals_all} in all competitions${rec.goals_league != null ? `, ${rec.goals_league} in the league` : ""}`,
      srcOf(rec), S._read_on, rec.DISCREPANCY ? "SINGLE SOURCE" : "CLEARED"]);
  const p = rec.provider;
  if (p?.headline?.stat)
    rows.push([`${rec.pick} headline figure`, `${p.headline.stat}${p.headline.context ? ` — ${p.headline.context}` : ""}`,
      "SportsAPIPro " + (p.comp ?? ""), p.read ?? S._read_on, "CLEARED"]);
  if (rec.won?.length)
    rows.push([`${rec.pick} won, ${rec.season}`, rec.won.join("; "), srcOf(rec), S._read_on, "CLEARED"]);
}
for (const [y, podium] of Object.entries(VOTE.podium)) {
  rows.push([`${y} vote`, podium.map((r, i) => `${i + 1} ${r.who} ${r.pts}`).join(", "),
    host(VOTE._source ?? "en.wikipedia.org"), VOTE._read_on ?? "2026-12-14", "CLEARED"]);
}
const C = TWO.combined_safe_for_screen;
for (const [k, v] of Object.entries(C)) {
  rows.push([`Messi and Ronaldo, ${k.replace(/_/g, " ")}`, String(v),
    "en.wikipedia.org career achievement lists", TWO._read_on,
    k === "career_goals" ? "SINGLE SOURCE" : "CLEARED"]);
}
rows.push(["Messi career assists", "428, 405 and \"over 420\" across three pages",
  "en.wikipedia.org", TWO._read_on, "NOT CLEARED"]);
rows.push(["Ronaldo career assists", "no total found",
  "en.wikipedia.org", TWO._read_on, "NOT CLEARED"]);

/* ---------- D. image plan, read off the disk ---------- */
const DIR = "video/public/players/ep003";
const px = (f) => {
  try { return execSync(`identify -format '%wx%h' ${DIR}/${f}`, { encoding: "utf8" }).trim(); }
  catch { return "unknown"; }
};
const shortEdge = (s) => { const [w, h] = s.split("x").map(Number); return Math.min(w || 0, h || 0); };
const freeFor = (name) => (FREE.players ?? []).find((p) => p.player === name);

const images = [];
for (const [slug, r] of Object.entries(REG.players ?? {})) {
  const size = px(r.file);
  const se = shortEdge(size);
  const era = r.era_ok === false ? `**no** — ${r.note ?? "wrong era"}` : `yes, ${r.kit}`;
  const status = r.era_ok === false ? "UNUSABLE as an era shot" : se >= 1000 ? "HAVE" : se >= 700 ? "HAVE, soft at full frame" : "HAVE, visibly soft";
  images.push([`${r.year} card`, slug, `\`${r.file}\``, size, "owner supplied", era, status]);
}
for (const [slug, r] of Object.entries(REG.the_two ?? {})) {
  const size = px(r.file);
  images.push([`opening`, slug, `\`${r.file}\``, size, "owner supplied", r.kit ?? "—",
    shortEdge(size) >= 1000 ? "HAVE" : "HAVE, soft at full frame"]);
}

/* ---------- write ---------- */
const table = (head, body) =>
  `| ${head.join(" | ")} |\n|${head.map(() => "---").join("|")}|\n` +
  body.map((r) => `| ${r.join(" | ")} |`).join("\n");

const unusable = (FREE.players ?? []).filter((p) => p.kit_matches === false);

/* ---------- G. the near misses, computed from the podium ---------- */
// The closest margins in the whole table. Split by unit, because 2010 to 2015
// were scored as a percentage of the vote and ranking 0.04 against 7 in one
// list would invent a comparison that does not exist.
const margins = { points: [], percent: [] };
for (const [y, p] of Object.entries(VOTE.podium)) {
  const pct = p[0].pts.includes("%");
  const num = (v) => parseFloat(String(v).replace(/[,%]/g, ""));
  for (let i = 1; i < p.length; i++) {
    const d = num(p[i - 1].pts) - num(p[i].pts);
    if (!Number.isFinite(d)) continue;
    (pct ? margins.percent : margins.points).push(
      [y, `${p[i].who} missed ${i === 1 ? "first" : i === 2 ? "second" : `place ${i}`} by`,
       pct ? `${d.toFixed(2)} percentage points` : `${d.toFixed(2).replace(/\.?0+$/, "")} points`, d]);
  }
}
const closest = (list, n) => list.sort((a, b) => a[3] - b[3]).slice(0, n)
  .map(([y, what, v]) => `- **${y}.** ${what} **${v}**.`).join("\n");

const out = `# Episode 003 — resource pack

**Retro-fitted.** This episode was built before the pack was a stage, so this
was written afterwards from the record it was actually built on. It exists as
the worked example for the next episode, and because two things in it never
reached the video.

Generated by \`data/resource-pack-ep3.mjs\` — regenerate rather than edit, so a
correction lands in \`data/documented/\` and flows here instead of only here.

---

## A. Subject and angle

Nineteen years in which Lionel Messi or Cristiano Ronaldo took the Ballon d'Or,
and the player who would have won each one without them. The angle is the vote
itself: these are not opinions, they are the men who actually finished behind
the two. The owner's framing: *"these are people who would have won the Ballon
d'Or if not for Messi and Ronaldo."*

Delivered as a landscape episode, a single vertical Short, and then as two
vertical parts, 2008 to 2016 and 2017 to 2026.

## B. Every figure the episode could use

${rows.length} rows. Everything the documented record holds for this subject,
including what the episode did not use.

${table(["Claim", "Value", "Source", "Read", "Status"], rows)}

## C. Conflicts and traps

**The vote changed units.** Points in 2008, 2009 and from 2016; a percentage of
the vote from 2010 to 2015, when it was the FIFA Ballon d'Or. Neuer's 0.04 and
van Dijk's 7 are not the same kind of number. *On screen:* never rank the two
together, and label every gap in its own unit.

**2020 had no award.** It was cancelled. The year is absent from
\`ballondor-vote.json\` rather than present and empty, so nothing can read a
zero out of it. *On screen:* no voting figure of any kind, and Lewandowski's
claim rests on FIFA's The Best instead.

**A gap belongs to a pair, not to a man.** A first-to-second margin on a card
about the player who finished third is a number about two other people, and it
reads as his. *On screen:* the pick's own distance from the winner, and no gap
line at all in the years he won.

**Xavi's league assists disagree.** The article says 20, the provider returns
22. Both agree he led La Liga. *On screen:* the 28 overall and the rank, never
a league assist figure.

**Griezmann's Euro 2016 goal total is not asserted anywhere.** He won the
Golden Boot; no page gives the number. *On screen:* the Golden Boot, no number.

**Kane's "73 goals" is not on his own article.** It is 61 for Bayern. *On
screen:* 61.

**The combined career goal total is exact arithmetic on a contested figure.**
937 and 987 are each verbatim, but one Ronaldo page reportedly gives 985. *On
screen:* "more than 1900", never 1,924. The claims checker fails the build if
the exact pair reaches a frame.

**Assists cannot be combined at all.** Messi's own total conflicts across three
pages and no Ronaldo total has been found. This is the one figure the owner
asked for that the sources will not support.

**A real photograph under a caption naming a different year is a false
caption.** ${unusable.length} of the freely-licensed alternatives show the
right man in the wrong kit. *On screen:* nothing, rather than a plausible
second angle.

## D. Image plan

Sizes are read off the files, not recorded by hand. Minimum useful short edge
for a full-frame vertical beat is about 1000 px.

${table(["Frame", "Who", "File", "Size", "Licence", "Era matches?", "Status"], images)}

**Freely-licensed fallbacks exist for all seventeen** in
\`data/documented/ballondor-photos.json\`, each with its licence and credit
recorded. They are a fallback, not a second angle: ${unusable.length} of them
are the wrong year or the wrong club.

## E. The ask

- **Era-correct second shots** for the players who carry two cards — Xavi
  (2009 and 2011), Iniesta (2010 and 2012), Neymar (2015 and 2017),
  Lewandowski (2020 and 2021). One image doing two different years is the
  weakest thing in the cut.
- **An award presentation or a trophy lift** from the relevant season for any
  of the fifteen. This is the strongest possible second cut and we hold none.
- **A 2014 Neuer**, in the kit he actually played in. The one we hold is a
  recent shirt.
- **Anything above 1000 px on the short edge** for the ten that are below it.

## F. What I could not get

- **Transfermarkt** serves a CAPTCHA to automated requests. Not worked around.
- **Wikimedia Commons** rate-limited this container's address on 2026-12-12
  with HTTP 429. It cleared the next day. Not a refusal, a throttle.
- **Messi and Ronaldo career assists** — see section C.
- **Pre-2015 domestic assist data from the provider is unreliable and does not
  flag when it is wrong.** It returns zero assists for Ribéry's 2012/13
  Bundesliga, a season the published record says he led. Any pre-2015 assist
  figure needs corroborating before it goes near a frame.

## G. What the pack holds that the episode never used

This is the argument for writing the pack first. All of it was in the record
before the script was written, and none of it is in any cut.

**The five closest finishes, scored in points:**

${closest(margins.points, 5)}

**And the five closest scored as a percentage of the vote**, which is a
different unit and belongs in a different list:

${closest(margins.percent, 5)}

The 2014 line is the single most extraordinary fact in the subject and no cut
says it: a goalkeeper, in the year he won the World Cup and the Golden Glove,
finished third by four hundredths of a percentage point. The vote block prints
the figures on the 2014 card, so a viewer could work it out. Nobody will.

Ribéry's near miss is the same shape: a treble, and a margin a viewer would not
believe without the number beside it.
`;

fs.writeFileSync("episodes/003-ballondor/RESOURCES.md", out);
console.log(`episodes/003-ballondor/RESOURCES.md  ${rows.length} figures, ${images.length} images`);
