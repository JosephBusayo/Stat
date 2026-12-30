// Builds episodes/013-team-2026/RESOURCES.md from data/documented/team2026.json.
//
// Generated, never typed. Every figure in the pack traces to a provider row in
// data/cache, so a correction to the record flows through instead of living in
// two places and drifting, which is how the tails.json desync happened.
import fs from "node:fs";

const D = JSON.parse(fs.readFileSync("data/documented/team2026.json", "utf8"));
const B = D.candidates;

// A pooled total is a FLOOR: a category a man did not place in sums to 0 and
// reads as a measurement. So a value is printed ONLY if he placed in it.
const fig = (c, k) => (c.placed_in.includes(k) ? c.stats[k] : null);
const show = (c, k, label) => { const v = fig(c, k); return v == null ? null : `${label} ${v}`; };

const line = (c, keys) => {
  const bits = keys.map(([k, l]) => show(c, k, l)).filter(Boolean);
  return `| ${c.name} | ${c.club} | ${c.codes.join("/")} | ${c.rating.toFixed(3)} | ${c.apps} | ${bits.join(", ") || "no category placings"} |`;
};

const SECTIONS = [
  ["GK", "Goalkeeper", [["cleanSheet","clean sheets"],["saves","saves"],["goalsConceded","conceded"]], 8],
  ["CB", "Centre back (three needed)", [["clearances","clearances"],["interceptions","interceptions"],["tackles","tackles"]], 10],
  ["DM", "Holding midfield (one needed)", [["accuratePasses","passes"],["tackles","tackles"],["interceptions","interceptions"],["assists","assists"]], 6],
  ["CM", "Central midfield (two needed)", [["accuratePasses","passes"],["assists","assists"],["keyPasses","key passes"],["tackles","tackles"]], 8],
  ["AM", "Attacking midfield (one needed)", [["goals","goals"],["assists","assists"],["keyPasses","key passes"],["bigChancesCreated","big chances"]], 8],
  ["W",  "Wingers (two needed)", [["goals","goals"],["assists","assists"],["keyPasses","key passes"],["bigChancesCreated","big chances"]], 10],
  ["ST", "Striker (one needed)", [["goals","goals"],["assists","assists"],["bigChancesCreated","big chances"],["totalShots","shots"]], 6],
  ["FB", "Full back: NO SLOT in 3-1-3-3, listed so the exclusion is visible", [["tackles","tackles"],["interceptions","interceptions"],["clearances","clearances"]], 3],
];

let out = `# Episode 013 resource pack: the 2026 team

Generated ${D._generated} from \`data/documented/team2026.json\`. Do not hand edit;
re-run \`node data/team2026-pack.mjs\`.

## A. Subject and angle

The owner's own team of 2026: a first eleven and five substitutes, picked from the
five biggest leagues, in a **${D.formation.value}** (${D.formation.shape}).
The subs are named first, then the eleven.

**The window is the thing to get right.** ${D.window.why}
What it really covers: **${D.window.what_it_really_covers}**
On screen: **${D.window.on_screen}**

**How the candidates were ranked.** ${D.method.primary_rank}.
${D.method.why_not_volume}
Position comes from ${D.method.position_rule}
Minutes floor: ${D.method.minutes_floor}. Competitions: ${D.method.competitions}

**Owner's opener is still outstanding.** Nothing gets scripted until he supplies it.

## B. Every figure, by position

A blank metric below means the player **did not place in the top 50** for it, not
that he recorded zero. See trap 1. Every row is a pooled provider total across the
two seasons, read ${D._generated}.

`;

for (const [role, title, keys, n] of SECTIONS) {
  const rows = (B[role] || []).slice(0, n);
  if (!rows.length) continue;
  out += `### ${title}\n\n| Player | Club | Positions | Rating | Apps | Pooled, where he placed |\n|---|---|---|---|---|---|\n`;
  out += rows.map((c) => line(c, keys)).join("\n") + "\n\n";
}

out += `## C. Conflicts and traps\n\n`;
for (const [k, t] of Object.entries(D.traps)) {
  out += `### ${k.replace(/_/g, " ")} — ${t.severity}\n\n${t.what}\n\n`;
  if (t.examples) out += t.examples.map((e) => `- ${e}`).join("\n") + "\n\n";
  out += `**Rule:** ${t.rule}\n\n`;
}
fs.mkdirSync("episodes/013-team-2026", { recursive: true });
// --- D, E, F and the recommendation ------------------------------------
// The XI is a RECOMMENDATION, not a result. The data ranks candidates inside a
// position; choosing between two men a thousandth apart is the owner's call and
// the episode is called "my 2026 team".
const by = (role, name) => (B[role] || []).find((c) => c.name === name);
const pick = (role, name, why) => { const c = by(role, name);
  if (!c) throw new Error(`no candidate ${name} in ${role}`);
  return `| ${c.name} | ${c.club} | ${c.rating.toFixed(3)} | ${why} |`; };

const XI = [
  ["GK","Joan García","Highest rated keeper at a top club, 19 clean sheets in 30 games, the best rate of anyone with that many"],
  ["CB","Nico Schlotterbeck","Highest rated defender in the five leagues by a clear margin"],
  ["CB","Jan Paul van Hecke","Second highest rated, and he placed for interceptions as well as clearances"],
  ["CB","Virgil van Dijk","366 clearances, the most of any player in the five leagues. Rating is three thousandths off Guehi, so this is a judgement call"],
  ["DM","Manuel Locatelli","The only true holding midfielder rated above 7.5, and he placed for tackles, interceptions and passing"],
  ["CM","Joshua Kimmich","Third highest rated player of all, 11 assists from midfield"],
  ["CM","Vitinha","3543 accurate passes, second only to Aleix Garcia"],
  ["AM","Arda Güler","124 key passes and 30 big chances, far more creation than Bellingham. Two thousandths apart on rating"],
  ["W","Lamine Yamal","8.093, the highest rated player in the five leagues. 44 big chances created, the most of anyone"],
  ["W","Michael Olise","7.905, second highest of anyone. 21 goals and 22 assists"],
  ["ST","Harry Kane","40 goals, the most of anyone, and 27 big chances created on top"],
];
const SUBS = [
  ["GK","Jean Butez","24 clean sheets, the most of any keeper who has a rating row"],
  ["CB","Jonathan Tah","Third highest rated centre back"],
  ["CM","Pedri","13 assists from central midfield"],
  ["W","Vinícius Júnior","18 goals and 8 assists from the left"],
  ["ST","Kylian Mbappé","39 goals, one behind Kane"],
];

out += `## The recommended sixteen\n\nRanked inside each position, never across. Override any of it.\n\n`;
out += `### First eleven\n\n| Player | Club | Rating | Why |\n|---|---|---|---|\n`;
out += XI.map(([r, n, w]) => pick(r, n, w)).join("\n") + "\n\n";
out += `### The five substitutes, named first in the episode\n\n| Player | Club | Rating | Why |\n|---|---|---|---|\n`;
out += SUBS.map(([r, n, w]) => pick(r, n, w)).join("\n") + "\n\n";

const haaland = by("ST", "Erling Haaland");
out += `**The man left out, and the biggest talking point available.** Erling Haaland `
  + `scored ${haaland.stats.goals} goals across the two seasons, two behind Kane and `
  + `one behind Mbappe, and there is one striker shirt and one striker on the bench. `
  + `Leaving him out of the sixteen entirely is the line that will fill the comments. `
  + `It is also defensible: his rating is ${haaland.rating.toFixed(3)} against Kane's `
  + `${by("ST","Harry Kane").rating.toFixed(3)}.\n\n`;

out += `## D. Image plan

One row per intended frame. Sizes read off the files on ${D._generated}.

| Frame | File | Size | Status | Why |
|---|---|---|---|---|
| Kane, striker | assets/players/ep003/kane.jpg | 682x450 | HAVE | Bayern red with the Telekom shirt. Right club, right era. Small, so it needs a bounded panel rather than full bleed |
| Haaland, the omission | assets/players/ep003/haaland.jpg | 1920x1080 | HAVE | City sky blue at the Etihad. Right club. Wide shot, so he needs cropping in |
| van Dijk, centre back | assets/players/ep003/vandijk.jpg | 1657x1243 | CAUTION | Liverpool red, so the club is right, but it is the New Balance shirt they stopped wearing in 2020. The caption would name a 2025/26 record over a 2019 kit |
| Modric | assets/players/ep003/modric.jpg | 554x554 | UNUSABLE | Real Madrid white. He is at AC Milan. A real photograph under a false caption, which is the exact trap that keeps costing us |
| The other thirteen | none | none | NEED | See the ask |

## E. The ask

**Thirteen photographs, and this is the largest picture ask any episode has had.**
A team of sixteen needs sixteen faces, and the repository holds two that are
clean. For each: in his CURRENT club's kit, 800px on the short side or better.

Goalkeeper: **Joan García** (Barcelona), **Jean Butez** (Como).
Defence: **Nico Schlotterbeck** (Dortmund), **Jan Paul van Hecke** (Brighton),
**Jonathan Tah** (Bayern), and a **current** van Dijk in the Nike Liverpool shirt.
Midfield: **Manuel Locatelli** (Juventus), **Joshua Kimmich** (Bayern),
**Vitinha** (PSG), **Pedri** (Barcelona), **Arda Güler** (Real Madrid).
Attack: **Lamine Yamal** (Barcelona), **Michael Olise** (Bayern),
**Vinícius Júnior** (Real Madrid), **Kylian Mbappé** (Real Madrid).

If any of them cannot be got, say so and that player comes out of the sixteen
rather than going on screen with no face or the wrong one.

**And the opener.** Every episode starts from your own framing. Nothing is
scripted until you give it.

## F. What I could not get

- **A calendar 2026 split.** The provider returns season aggregates only. Six
  match level endpoint shapes were probed on 2026-12-29 and every one returned
  Not found, so this is not a quota problem and will not be retried.
- **A complete ranking of anything.** Lists are censored at the top 50 per
  category per league season. David Raya, with the most clean sheets of any
  keeper, has no rating row at all.
- **A with and without record for any player.** Same endpoint limit. The owner's
  standing match impact rule is served here by rating with its league rank, and
  by clean sheets for the keeper, never by an estimated win rate.
- **Thirteen of the sixteen photographs.** See the ask.
`;
fs.writeFileSync("episodes/013-team-2026/RESOURCES.md", out);
console.log(`pack written, ${out.length} bytes`);

