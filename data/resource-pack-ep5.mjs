// Generates episodes/005-no-titles/RESOURCES.md from the documented record.
// Generated, not typed: a size or a licence retyped by hand is a size or a
// licence that can drift from the file it describes.
import { readFileSync, writeFileSync } from "node:fs";

const DOC = JSON.parse(readFileSync("data/documented/no-titles.json", "utf8"));
const FIVE = JSON.parse(readFileSync("data/documented/no-titles-five.json", "utf8"));
const IMG = JSON.parse(readFileSync(
  "/tmp/claude-0/-home-user-Stat/4a6eccd7-9c60-55be-8822-be48af383932/scratchpad/notitle/pickinfo.index.json", "utf8"));
const READ = "2026-12-21";

const clubs = Object.entries(DOC.clubs);
const clean = clubs.filter(([, v]) => v.status === "CLEAN");
const decide = clubs.filter(([, v]) => v.status === "NEEDS A DECISION");
const excluded = clubs.filter(([, v]) => v.status === "EXCLUDED");
const byAge = [...clean].sort((a, b) => a[1].founded - b[1].founded);

// Wikipedia article a figure was read from, per club.
const src = (c) => `en.wikipedia.org/wiki/${encodeURIComponent(c.replace(/ /g, "_"))} (wikitext)`;

// Images whose era or size makes them wrong for the frame they would fill.
const IMG_NOTE = {
  "Hull City A.F.C.": ["**no** — Wembley, not their ground", "UNUSABLE as a home-ground frame; perfect for the 2014 final beat"],
  "SC Freiburg": ["**no** — Badenova, the ground they left in 2021", "UNUSABLE for a present-day frame"],
  "1. FSV Mainz 05": ["same building, renamed MEWA Arena since", "HAVE, name no longer current"],
  "TSG 1899 Hoffenheim": ["same building, renamed SNP Arena since", "HAVE, name no longer current"],
  "FC Augsburg": ["same building, renamed WWK Arena since", "HAVE, name no longer current"],
  "Angers SCO": ["same building, renamed Stade Raymond Kopa in 2017", "HAVE, name no longer current"],
  "Racing de Santander": ["yes", "UNUSABLE — 467 px short edge"],
  "Frosinone Calcio": ["yes", "HAVE, soft — 605 px short edge"],
};
const ratio = (w, h) => (w / h >= 3 ? " (ultra wide; a band, not a full frame)" : "");

const row = (c, v) => {
  const i = IMG[c];
  if (!i) return `| ${c} ground | ${v.ground ?? "?"} | — | — | — | — | **NEED** |`;
  const n = IMG_NOTE[c] ?? ["yes", "HAVE"];
  return `| ${c} ground | ${i.file} | ${i.w}×${i.h}${ratio(i.w, i.h)} | ${i.licence}, ${i.credit} | ${i.date || "?"} | ${n[0]} | ${n[1]} |`;
};

const out = `# Episode 005 — resource pack

Clubs in a Big 5 top flight in 2026/27 that have **never won a major trophy.**
Written to the template at \`episodes/RESOURCE-PACK.md\`. Stage 2 of the
pipeline: this is a gate. Nothing is built until the owner has approved it.

Every figure below was read on **${READ}** from the source named beside it.
The machine-readable record is \`data/documented/no-titles.json\`.

---

## A0. What the episode is, decided 2026-12-22

**A five card countdown in the Top6-Ranks style** the owner referenced: a
persistent numbered list over full bleed footage, cutting to each club's own
pictures as it is named.

**The numbers are positions in a countdown, not a measured ranking.** The owner
chose the five on recognition rather than on a computed order, so nothing on
screen may say "ranked by" or imply the order was calculated. This is the one
place this format can quietly break the channel's rule, because a viewer reads
a number one as "the most".

**Club crests are not used.** The owner asked for logos and emblems, then ruled
to keep the standing rule when the trademark position was put to him. Each club
is carried by its ground, its fans, a named player and its colours.

### The five

| # | Club | League | Founded | Ground | Carried by |
|---|---|---|---|---|---|
${Object.entries(FIVE.clubs).map(([c, v], i) => `| ${i + 1} | ${c} | ${v.league} | ${v.founded} | ${v.ground} | ${v.star ? v.star.name : "the finals lost"} |`).join("\n")}

### The line each card is built on

${Object.entries(FIVE.clubs).map(([c, v]) => `**${c}.** ${(v.verbatim ?? v.star?.verbatim ?? v.best_beat?.verbatim ?? "").slice(0, 400)}`).join("\n\n")}

### Traps carried into this format

${Object.entries(FIVE.clubs).filter(([, v]) => v.trap || v.trap2 || v.do_not_say || v.image_trap || v.RULING_NEEDED)
  .map(([c, v]) => `- **${c}** — ${[v.RULING_NEEDED, v.trap, v.trap2, v.do_not_say, v.image_trap].filter(Boolean).join(" ")}`).join("\n")}

---

## A. Subject and angle

${DOC._counts.eligible} clubs are playing in the top division of England, Spain, Italy, Germany or
France this season. **${clean.length + decide.length} of them have never won a single major trophy** —
no league title, no domestic cup, no European trophy, in their entire history.

The angle is not that they are small. Several are not. The angle is **how long
some of them have been waiting.** The episode counts down by founding year, so
the longest wait lands last.

**Two candidates for the headline figure, and they are not equivalent:**

- **${byAge[0][0]}, ${byAge[0][1].founded}, ${byAge[0][1].years_without} years.** The biggest number, with two caveats: the
  infobox reads "${byAge[0][1].founded} (as St Andrews Cricket & Football Club)", and they won the
  Intertoto Cup in 2002 (C4). Both are sayable; neither is invisible.
- **${byAge[1][0]}, ${byAge[1][1].founded}, ${byAge[1][1].years_without} years.** Eight years fewer and no caveat at all:
  founded under its own name, and nothing above a local cup in the cabinet.

Recommendation: lead on ${byAge[1][0].replace(/ F\.C\.$/,"")}, because a hero number that needs a
footnote is a hero number someone will argue with in the comments.

**Owner's opener: not yet given.** Per the standing rule the script is built
around the owner's own framing, so this pack asks for it in section E.

## B. Every figure the episode could use

### B1. The scope, and how the list was reached

| Claim | Value | Source | Read | Status |
|---|---|---|---|---|
| Clubs in the five top flights, 2026/27 | ${DOC._counts.eligible} | the five 2026–27 season articles (wikitext) | ${READ} | CLEARED |
| Premier League / La Liga / Serie A | 20 / 20 / 20 | as above | ${READ} | CLEARED |
| Bundesliga / Ligue 1 | 18 / 18 | as above | ${READ} | CLEARED |
| Competitions whose winners lists were parsed | 17 | 5 top divisions, 7 domestic cups, 5 European | ${READ} | CLEARED |
| Clubs that appear on a winners list | ${DOC._counts.matched_a_winners_list} | the 17 winners lists | ${READ} | CLEARED |
| Clubs checked individually against their own article | ${DOC._counts.checked_individually} | each club's Honours section | ${READ} | CLEARED |
| Excluded on that review | ${DOC._counts.excluded_on_review} | Union Berlin, see C1 | ${READ} | CLEARED |
| Held for the owner's ruling | ${DOC._counts.needs_a_decision} | Brighton and Levante, see C2 and C3 | ${READ} | CLEARED |
| **Clubs with nothing, no argument possible** | **${clean.length}** | both checks agree | ${READ} | CLEARED |

### B2. The ${clean.length} clubs, oldest first

| # | Club | League | Founded | Years | Ground | Capacity |
|---|---|---|---|---|---|---|
${byAge.map(([c, v], i) => `| ${i + 1} | ${c} | ${v.league} | ${v.founded} | ${v.years_without} | ${v.ground ?? "?"} | ${v.capacity ?? "?"} |`).join("\n")}

Founding years and grounds are from each club's own infobox; status is from its
Honours section. One row per club, all read ${READ}, all CLEARED.

### B3. The near misses — the strongest material in the pack

Finals and semi-finals lost, in major competitions only. Read from the same
Honours sections.

| Club | How close they came |
|---|---|
${clubs.filter(([, v]) => v.near_misses.length && v.status !== "EXCLUDED")
  .map(([c, v]) => `| ${c} | ${v.near_misses.join("; ")} |`).join("\n")}

Every row CLEARED, source \`en.wikipedia.org/wiki/<club>\` (wikitext), read ${READ}.

## C. Conflicts and traps

### C1. Union Berlin won their country's cup, and it is on no list we parsed

Their Honours section reads **FDGB-Pokal: Winners: 1967–68** — the national cup
of East Germany, a sovereign state at the time. It is absent from the DFB-Pokal
winners list because the DFB-Pokal is a different competition. **Union Berlin is
out of the episode.** This is the single clearest argument for checking each
club's own article: the subtraction had them as a candidate.

### C2. Brighton won the FA Charity Shield in 1910 — DECISION NEEDED

As Southern League champions, beating Aston Villa. That is a national trophy and
the direct ancestor of the Community Shield. It is not in any winners list we
parsed. Most "trophy cabinet" articles do not count a Charity Shield as a major
honour; it is still a trophy with a real final.

### C3. Levante list a Copa del Rey in 1937 — DECISION NEEDED

Their Honours section reads **Copa del Rey: Winners (1): 1937**. The competition
was the Copa de la España Libre, played in Republican Spain during the civil
war. The club claims it as an equivalent; the RFEF has never recognised it.

### C4. The Intertoto Cup catches five of them

${["Fulham F.C.","RC Celta de Vigo","Málaga CF","ES Troyes AC","Udinese Calcio"].map(c=>`**${c.replace(/ F\.C\.$/,"")}** ${DOC.clubs[c].reason}`).join("  \n")}

UEFA ran it as a qualifying route with up to eleven winners in a season, so it
is not treated as a major European honour. Expect it in the comments anyway. On
screen: say "no league title, no domestic cup, no European trophy" rather than
"never won anything", and the sentence stays true either way.

### C5. Udinese also hold a Mitropa Cup

Winners 1979–80, plus the Anglo-Italian Cup in 1978. The Mitropa was a real
international competition and by 1980 a minor one for Serie B sides. Same
treatment as C4, but it is the strongest of the arguments against a club in the
list, so it deserves naming on screen rather than hoping nobody says it.

### C6. Six founding dates that need care before they are read as a wait

${["Málaga CF","AC Monza","Paris FC","Le Mans FC","ES Troyes AC","Getafe CF"].map(c=>`- **${c}** — infobox founding ${DOC.clubs[c].founded}.`).join("\n")}

**Which of these are refoundations and which are genuine first foundings was
not established this session.** Málaga CF is widely described as a 1994
successor to CD Málaga, and Paris FC's own history is entangled with PSG between
1970 and 1972 — but neither was read from a source today, so neither is stated
as fact here. What is CLEARED is only the infobox date.

That matters because a refoundation date makes a club look younger than its
support is, and a successor date makes it look older than the entity. On screen:
rank the clubs, but **do not say "waited N years" for any club in this group** —
say the founding year and let it stand. Resolving these six is a research job
before scripting if the ranking is to carry a spoken number for them.

### C7. Second-tier titles are not titles here, and several clubs have many

${byAge.filter(([c])=>/Fulham|Brentford|Hull|Bournemouth|Freiburg|Elche|Rayo|Osasuna|Racing/.test(c)).length} of the clubs below have won a second-tier championship, some three or
four times. Showing a bare "Champions" row from an honours section would be
true and completely misleading. On screen: never show a Champions line without
the division beside it.

### C8. Every season span in this pack carries an en dash

\`1974–75\`, \`2021–22\`, \`1930–31\`. That is how the sources write them and it is
correct here, but **no dash of any kind may appear in on-screen text or a
caption.** On screen a season is written with a slash, \`1974/75\`, or as the
single year the final was played in. This catches the near-miss cards in B3,
which are the frames most likely to carry a span.

## D0. Image plan for the five

Crests are not used. Every file below is on Commons, with the size and licence
read from the API rather than retyped.

| Club | Frame | File | Size | Licence / credit | Status |
|---|---|---|---|---|---|
${Object.entries(FIVE.clubs).flatMap(([c, v]) => (v.images ?? []).map((im) =>
  `| ${c} | ${im.frame} | ${im.file || "none"} | ${im.size || "—"} | ${im.licence || "—"} | **${im.status}**${im.note ? " — " + im.note : ""} |`)).join("\n")}

## D. Image plan for the wider list

Club crests are trademarks and are not used. The frame for each club is its
ground. Everything below is on Commons and already used on the club's own
article, so the licence is recorded rather than assumed.

| Frame | File | Size | Licence / credit | Taken | Era matches? | Status |
|---|---|---|---|---|---|---|
${byAge.map(([c, v]) => row(c, v)).join("\n")}

Sizes and licences read from the Commons API, ${READ}. Minimum useful short
edge for a full-frame vertical beat is about 1000 px.

### Near-miss frames

| Frame | File | Size | Licence / credit | Status |
|---|---|---|---|---|
| Hull, 2014 FA Cup final | FA Cup Final 2014 Wembley stadium.jpg | ${IMG["Hull City A.F.C."].w}×${IMG["Hull City A.F.C."].h} | ${IMG["Hull City A.F.C."].licence}, ${IMG["Hull City A.F.C."].credit} | HAVE |
| The Intertoto trophy, for C4 | Taça intertoto celta de Vigo.jpg | not measured | on Celta's article, licence not read | NEED a size check |

## E. The ask

1. **Your opener.** The framing, and the specific things you want said. The
   script is built around it rather than written first.
2. **Two rulings, because they change the count on screen:**
   - **Brighton** and their 1910 Charity Shield — in or out?
   - **Levante** and their 1937 Copa del Rey — in or out?
   In: ${clean.length + decide.length} clubs. Out: ${clean.length}. Either answer is defensible; the number has
   to be one or the other before a word is recorded.
3. **Five grounds we have no photograph of:** ${clubs.filter(([c, v]) => v.status !== "EXCLUDED" && !IMG[c]).map(([c]) => c).join(", ")}.
   Any wide shot above 1000 px on the short edge.
4. **Two replacements**, if you have them: Freiburg's **Europa-Park Stadion**
   (ours is the ground they left in 2021) and Racing Santander's **El
   Sardinero** (ours is 467 px and will not hold a frame).

## F. What I could not get

- **Wikimedia rate-limited this container hard throughout.** Per-page fetches
  ran at roughly one in seven minutes. Switching to \`action=query\` with up to
  50 titles in one request got all 32 club articles in a single call, which is
  the route a future session should take first.
- **Wikimedia serves its rate-limit page with HTTP 200 as well as 429.** A
  status-code check reports success on a throttled request. Check the body.
- **\`prop=images\` truncated silently.** The first page returned zero images
  for 24 of the 32 clubs, which is indistinguishable from a club having none;
  \`batchcomplete\` was absent and a continuation token was waiting. Following
  it gave every club images. Never read an absent list as an empty one.
- **Commons is reachable; its SEARCH index is not.** This was diagnosed wrong
  once and the correction matters. Six refusals in a row to a \`generator=search\`
  query read as "this container is blocked at Commons". It is not: \`action=query\`
  with \`list=categorymembers\` answers normally, and a later search returned
  \`cirrussearch-too-busy-error\`, which is Wikimedia's own load, not a limit on
  us. **Use categories, not search.** A search query also returned genuine JSON
  with zero files earlier, which was the query's fault rather than Commons':
  \`filetype:bitmap\` plus accent-stripped spellings looked for names that do not
  exist.
- **The rate limit is about one request a minute from this address**, and it is
  shared, so spacing of a few seconds fails. Pace at roughly 55 seconds and
  retry on the body.
- **Top-flight seasons per club were not collected.** So no club is ranked on
  how long it has spent at the top level, only on its founding year. That is a
  real limit on the "fairest comparison" angle and it is why the ranking is
  described as years since founding, nothing more.
- Refusals respected, not worked around: fbref, transfermarkt, premierleague.com,
  footballwebpages, manutd.com, SEC EDGAR.
`;

writeFileSync("episodes/005-no-titles/RESOURCES.md", out);
console.log("wrote episodes/005-no-titles/RESOURCES.md");
console.log("clean", clean.length, "decide", decide.length, "excluded", excluded.length);
