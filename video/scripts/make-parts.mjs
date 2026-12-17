// Generates the two part narration files for the Ballon d'Or vertical cut.
//
// The year lines' spoken copy is carried over from narration-ep3s.json unchanged
// - it is the wording the owner approved. What changes here:
//   - the nineteen years are split 2008-2016 and 2017-2026
//   - each part gets its own cold open, and part one a pointer to part two
//   - the stat block is trimmed to the two or three strongest facts, because the
//     card now has four timed beats instead of one hold and a 174-character block
//     cannot be read inside one of them. The full record stays in FULL-STATS.md.
//   - a `vote` block is DERIVED from data/documented/ballondor-vote.json rather
//     than typed, so the receipts beat cannot drift from the source and the
//     claims checker can read exactly what the card will render.
import fs from "node:fs";

const OLD = JSON.parse(fs.readFileSync("video/narration-ep3s.json", "utf8"));
const VOTE = JSON.parse(fs.readFileSync("data/documented/ballondor-vote.json", "utf8"));
const byId = Object.fromEntries(OLD.map((l) => [l.id, l]));

// Trimmed stat blocks. Every figure here already appears in the untrimmed block
// that shipped, so nothing new is asserted; this only drops the weakest facts.
const STAT = {
  2008: "33 goals, 24 in the league. 3 assists in 33 games.",
  2009: "6 league goals, 10 in all. 28 assists, the most in La Liga. 92% of passes completed in Europe.",
  2010: "1 goal, 5 league assists. 490 completed passes in Europe. He scored the World Cup final winner.",
  2011: "3 league goals, 7 assists. 1244 completed passes in Europe, more than anyone.",
  2012: "2 league goals, 9 assists. 90% of passes completed in Europe.",
  2013: "11 goals, 10 in the league. 29 dribbles and 21 key passes in Europe.",
  2014: "A goalkeeper. 31 saves in Europe, 4 clean sheets, 1 penalty saved. 25 runs out, all successful.",
  2015: "39 goals, 22 in the league in 33 games.",
  2016: "32 goals, 22 in the league. 5 assists in 38 games. He won nothing.",
  2017: "20 goals, 13 in the league. 11 assists, 94 key passes, 168 dribbles.",
  2018: "He won it. 1 league goal, 6 assists. 1390 completed passes at 89.9%.",
  2019: "4 league goals. Never dribbled past, all season. 181 aerial duels won. 20 clean sheets.",
  2020: "55 goals, 34 in the league. A goal every 81 minutes.",
  2021: "48 goals, 41 in the league, a 49 year Bundesliga record broken.",
  2022: "He won it. 44 goals, 27 in the league. 12 assists, 15 big chances created.",
  2023: "52 goals, 36 in the league, a Premier League record. A goal every 77 minutes.",
  2024: "He won it. A defensive midfielder. 8 goals, 9 assists. 3359 passes at 92.5%. 50 league games unbeaten.",
  2025: "He won it. 35 goals, 21 in the league, Ligue 1's top scorer. 51 shots on target.",
  2026: "He won it. 61 goals, 36 in the league in 31 games. 5 assists.",
};

// Surnames, so the receipts beat reads at a glance in a feed. Full names are
// already on the card above it.
const SHORT = (n) => n
  .replace("Cristiano Ronaldo", "Ronaldo").replace("Lionel Messi", "Messi")
  .replace("Andrés Iniesta", "Iniesta").replace("Franck Ribéry", "Ribéry")
  .replace("Manuel Neuer", "Neuer").replace("Fernando Torres", "Torres")
  .replace("Antoine Griezmann", "Griezmann").replace("Luka Modrić", "Modrić")
  .replace("Virgil van Dijk", "Van Dijk").replace("Robert Lewandowski", "Lewandowski")
  .replace("Karim Benzema", "Benzema").replace("Erling Haaland", "Haaland")
  .replace("Ousmane Dembélé", "Dembélé").replace("Sadio Mané", "Mané")
  .replace("Kevin De Bruyne", "De Bruyne").replace("Kylian Mbappé", "Mbappé")
  .replace("Vinícius Júnior", "Vinícius").replace("Jude Bellingham", "Bellingham")
  .replace("Lamine Yamal", "Yamal").replace("Harry Kane", "Kane");

const SEASONS = JSON.parse(fs.readFileSync("data/documented/ballondor-seasons.json", "utf8")).years;

/** Where the two finished, in the documented file's own words, shortened for a
 *  phone screen. Generated, not typed, so it cannot drift from the record. The
 *  file writes these in several shapes, so each is normalised rather than
 *  pattern-matched loosely: an unrecognised shape throws instead of being
 *  silently dropped, because a dropped line is a fact that quietly left the card. */
const twoLine = (year) => {
  const t = SEASONS[String(year)]?.the_two;
  if (!t) return null;
  const say = (who, v) => {
    const name = who.split(" ").pop();
    if (/not nominated|not among/i.test(v)) return `${name} not nominated`;
    const m = v.match(/^(\d+)(?:st|nd|rd|th),\s*(ZERO|[\d,]+)\s*(?:pts|points)/i);
    if (!m) throw new Error(`${year}: cannot read the_two value "${v}"`);
    return `${name} ${m[1]}${["th","st","nd","rd"][+m[1] % 10 < 4 && Math.floor(+m[1] / 10) !== 1 ? +m[1] % 10 : 0]} on ${/zero/i.test(m[2]) ? "0" : m[2]} points`;
  };
  return Object.entries(t).map(([who, v]) => say(who, v)).join(".  ") + ".";
};

const voteFor = (year) => {
  const p = VOTE.podium[String(year)];
  const foot = twoLine(year);
  if (!p) return {
    vote: null,
    voteNote: "There was no award in 2020. It was cancelled. He took FIFA's The Best.",
  };
  const pct = p[0].pts.includes("%");
  // How far OUR PICK finished behind the winner, not the first to second
  // margin. On a card about the man who came third, a first to second gap is a
  // number about two other people, and it reads as his.
  const surname = (SEASONS[String(year)]?.pick ?? "").split(" ").pop();
  const mine = p.findIndex((r) => surname && r.who.includes(surname));
  const behind = mine > 0
    ? (parseFloat(p[0].pts) - parseFloat(p[mine].pts)).toFixed(2).replace(/\.?0+$/, "")
    : null;
  return {
    vote: p.map((r, i) => `${i + 1}  ${SHORT(r.who)}  ${r.pts}`),
    // Shown in the unit the year was scored in; 2010 to 2015 were a percentage
    // of the vote, not points, and the two must never be read as the same thing.
    voteGap: behind === null ? null
      : `${behind}${pct ? " percentage points" : " points"} behind the winner.`,
    voteNote: foot,
  };
};

const year = (y) => {
  const src = byId[`y${y}`];
  if (!src) throw new Error(`no source line for y${y}`);
  if (!STAT[y]) throw new Error(`no trimmed stat block for ${y}`);
  const { vote, voteGap, voteNote } = voteFor(y);
  return { id: src.id, vo: src.vo, sub: src.sub, screen: STAT[y],
           vote, voteGap: voteGap ?? null, voteNote, gap: 3.2 };
};

const P1 = [
  { id: "p1-open",
    vo: "Thirteen Ballon d'Ors went to two men. These are the players who would have won them.",
    sub: "13 Ballon d'Ors went to 2 men.", gap: 1.2 },
  ...[2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016].map(year),
  { id: "p1-next",
    vo: "That is two thousand and eight to two thousand and sixteen. Part two has the other ten.",
    sub: "2008 to 2016. Part two has the other 10.", gap: 1.0 },
];

const P2 = [
  { id: "p2-open",
    vo: "Part one covered two thousand and eight to two thousand and sixteen. Here is the rest.",
    sub: "Part one covered 2008 to 2016. Here is the rest.", gap: 1.2 },
  ...[2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map(year),
  { ...byId["s30-count"], gap: 1.3 },
  { ...byId["s34-ask"], gap: 1.0 },
];

// Episode 004 proved how easily a dash reaches a frame: a minus sign set at
// 190px reads as one. Fail here rather than find it in a render.
const DASH = /[\u2010-\u2015\u2212\u00B7\u2022-]/;
for (const [name, lines] of [["part 1", P1], ["part 2", P2]]) {
  for (const l of lines) {
    const onScreen = [l.sub, l.screen, l.voteGap, l.voteNote, ...(l.vote ?? [])].filter(Boolean).join(" ");
    if (DASH.test(onScreen)) throw new Error(`${name} ${l.id}: a dash reaches the screen: ${onScreen}`);
  }
}

fs.writeFileSync("video/narration-ep3p1.json", JSON.stringify(P1, null, 2) + "\n");
fs.writeFileSync("video/narration-ep3p2.json", JSON.stringify(P2, null, 2) + "\n");
const est = (ls) => ls.reduce((a, l) => a + l.vo.split(/\s+/).length / 175 * 60 + (l.gap ?? 1.1), 0);
console.log(`part 1: ${P1.length} lines, rough estimate ${Math.round(est(P1))}s`);
console.log(`part 2: ${P2.length} lines, rough estimate ${Math.round(est(P2))}s`);
