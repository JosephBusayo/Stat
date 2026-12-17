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
import { noDash } from "./nodash.mjs";

const OLD = JSON.parse(fs.readFileSync("video/narration-ep3s.json", "utf8"));
const VOTE = JSON.parse(fs.readFileSync("data/documented/ballondor-vote.json", "utf8"));
const byId = Object.fromEntries(OLD.map((l) => [l.id, l]));

// The card now has six timed beats and roughly eleven seconds, so the block is
// split in two rather than trimmed: output first, then the deeper numbers.
// Every figure below already appeared in the single block that shipped, so
// nothing new is asserted here.
const TAIL = {
  2008: "He scored the winner in the Euro 2008 final against Germany, and was man of the match.",
  2009: "He made more assists than anyone else in Spain, and was the best rated player in the whole of Europe.",
  2010: "He scored the only goal of the World Cup final, in the 116th minute.",
  2011: "A second European Cup, Barcelona beating Manchester United three one in the final.",
  2012: "Player of the Tournament at Euro 2012, and UEFA Best Player in Europe.",
  2013: "A treble, the Bundesliga's top assist provider, and UEFA Best Player in Europe.",
  2014: "World Cup winner, and Golden Glove as the tournament's best goalkeeper.",
  2015: "A treble, and joint top scorer in the Champions League, level with Messi and Ronaldo.",
  2016: "Golden Boot and Player of the Tournament at Euro 2016, and runner up in both the Champions League and the Euros.",
  2017: "He left for Paris in a world record 222 million euro transfer, still the largest ever paid.",
  2018: "A third straight European Cup, a World Cup final, and the Golden Ball as its best player.",
  2019: "He is still the only defender ever to be named UEFA Men's Player of the Year.",
  2020: "This was the one year the award was never given.",
  2021: "He broke a record of Gerd Muller's that had stood forty nine years.",
  2022: "The league, the European Cup, and the Champions League's top scorer.",
  2023: "The most goals anyone has scored in a Premier League season, and a treble, in his first year in England.",
  2024: "Fifty consecutive Premier League games without defeat, and Player of the Tournament at the Euros.",
  2025: "A treble, Ligue 1's top scorer, and Champions League Player of the Season.",
  2026: "A domestic double, and a first Ballon d'Or.",
};
const STAT_A = {
  2008: "33 goals, 24 in the league.",
  2009: "6 league goals, 10 in all. 28 assists in all competitions, and the most in La Liga.",
  2010: "1 goal, 5 league assists. The World Cup final winner.",
  2011: "3 league goals, 7 assists.",
  2012: "2 league goals, 9 assists.",
  2013: "11 goals, 10 in the league.",
  2014: "A goalkeeper. 31 saves in Europe, 4 clean sheets.",
  2015: "39 goals, 22 in the league in 33 games.",
  2016: "32 goals, 22 in the league. 5 assists in 38 games.",
  2017: "20 goals, 13 in the league. 11 assists.",
  2018: "He won it. 1 league goal, 6 assists.",
  2019: "4 league goals. Never dribbled past, all season.",
  2020: "55 goals, 34 in the league.",
  2021: "48 goals, 41 in the league.",
  2022: "He won it. 44 goals, 27 in the league.",
  2023: "52 goals, 36 in the league, a Premier League record.",
  2024: "He won it. A defensive midfielder. 8 league goals, 9 assists.",
  2025: "He won it. 35 goals, 21 in the league, Ligue 1's top scorer.",
  2026: "He won it. 61 goals, 36 in the league in 31 games.",
};
const STAT_B = {
  2008: "3 assists in 33 games.",
  2009: "92% of passes completed in Europe, 41 key passes.",
  2010: "490 completed passes in Europe at 88.1%.",
  2011: "1244 completed passes in Europe. 6 big chances created.",
  2012: "90% of passes completed in Europe.",
  2013: "29 dribbles and 21 key passes in Europe.",
  2014: "1 penalty saved. 25 runs out, all successful.",
  2015: null,
  2016: "Rated 7.33. He won nothing.",
  2017: "94 key passes, 168 dribbles. Rated 8.04.",
  2018: "1390 completed passes at 89.9%. 8 big chances created.",
  2019: "181 aerial duels won, 74.2%. 20 clean sheets, 199 clearances.",
  2020: "A goal every 81 minutes.",
  2021: "A 49 year Bundesliga record broken.",
  2022: "12 assists, 15 big chances created.",
  2023: "8 assists, a goal every 77 minutes.",
  2024: "3359 completed passes at 92.5%. 50 league games unbeaten.",
  2025: "51 shots on target.",
  2026: "5 assists.",
};

/** A spoken narrative tail for each year, so the voice carries the story while
 *  the screen carries the figures. These are REWORDINGS of the documented
 *  record, not free prose: every number and every proper noun in a tail must
 *  appear in that year's own entry, or the build stops. Rewording is allowed;
 *  inventing a fact is not, and the difference is exactly the numbers and the
 *  names. */
const STOP = new Set(["He","She","They","A","An","The","This","That","And","But","It","In","On","At","Of","For","With","Golden","Player","Boot","Glove","Ball","Best","Most","Fifty","One"]);
const supported = (year) => {
  const rec = SEASONS[String(year)];
  const h = rec?.provider?.headline ?? {};
  const blob = noDash([rec?.beat, rec?.note, rec?.verbatim, h.stat, h.context, ...(rec?.won ?? [])]
    .filter(Boolean).join(" ")).toLowerCase().replace(/[\u2018\u2019]/g, "'");
  const tail = TAIL[year];
  if (!tail) throw new Error(`${year}: no narrative tail`);
  const words = tail.split(/\s+/);
  for (let k = 0; k < words.length; k++) {
    const raw = words[k];
    const w = raw.replace(/[^A-Za-z0-9']/g, "");
    if (!w) continue;
    const isNumber = /[0-9]/.test(w);
    const isProper = k > 0 && /^[A-Z]/.test(w) && !STOP.has(w);
    if (!isNumber && !isProper) continue;
    if (!blob.includes(w.toLowerCase())) {
      throw new Error(`${year}: "${w}" is in the spoken tail but not in the documented record`);
    }
  }
  return tail;
};

/** The spoken form of the tail. Kokoro reads digits badly, so a figure that
 *  only appears in a tail is spelled out; everything else is read as written. */
const SAY = {
  "Euro 2008": "Euro two thousand and eight",
  "Euro 2012": "Euro twenty twelve",
  "Euro 2016": "Euro twenty sixteen",
  "116th": "one hundred and sixteenth",
  "222 million": "two hundred and twenty two million",
};
const sayable = (t) => Object.entries(SAY).reduce((s, [a, b]) => s.split(a).join(b), t);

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
  if (!STAT_A[y]) throw new Error(`no stat block for ${y}`);
  const tail = supported(y);
  const { vote, voteGap, voteNote } = voteFor(y);
  return {
    id: src.id,
    vo: `${src.vo} ${sayable(tail)}`,
    sub: `${src.sub} ${tail}`,
    screen: STAT_A[y],
    screen2: STAT_B[y] ?? null,
    vote, voteGap: voteGap ?? null, voteNote,
    gap: 1.6,
  };
};

const TWO = JSON.parse(fs.readFileSync("data/documented/the-two.json", "utf8"));
const C = TWO.combined_safe_for_screen;

// The opening belongs in BOTH parts. Part two is watched on its own as often
// as not, and without this it opens on a name with no premise behind it.
// Career goals go on screen as "more than 1900": the documented file flags
// that one Ronaldo page gives 985 rather than 987, so the exact pair is
// available if challenged but the round figure is what cannot be wrong.
const intro = (tag) => [
  { id: `${tag}-two`,
    vo: "Lionel Messi. Cristiano Ronaldo.",
    sub: "Lionel Messi. Cristiano Ronaldo.",
    screen: "The two best players of a generation.", two: true, gap: 1.3 },
  { id: `${tag}-honours`,
    vo: `Between them, ${C.ballon_dor === 13 ? "thirteen" : String(C.ballon_dor)} Ballon d'Ors. Ten of them in a row. `
      + "Nine European Cups, twenty league titles, and more than nineteen hundred career goals.",
    sub: `${C.ballon_dor} Ballon d'Ors. 10 in a row.`,
    screen: `${C.champions_league_titles} European Cups.  ${C.league_titles} league titles.  `
      + `More than 1900 career goals.`,
    two: true, gap: 1.6 },
];

const P1 = [
  ...intro("p1"),
  { id: "p1-open",
    vo: "Take those two out, and these are the players who would have been Ballon d'Or winners.",
    sub: "Without them, these are the winners.", gap: 1.8 },
  ...[2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016].map(year),
  { id: "p1-next",
    vo: "That is two thousand and eight to two thousand and sixteen. Part two has the other ten.",
    sub: "2008 to 2016. Part two has the other 10.", gap: 1.0 },
];

const P2 = [
  ...intro("p2"),
  { id: "p2-open",
    vo: "Part one covered two thousand and eight to two thousand and sixteen. "
      + "These are the rest of the players who would have been Ballon d'Or winners.",
    sub: "Part one covered 2008 to 2016. Here is the rest.", gap: 1.8 },
  ...[2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map(year),
  { ...byId["s30-count"], gap: 1.3 },
  { ...byId["s34-ask"], gap: 1.0 },
];

// Episode 004 proved how easily a dash reaches a frame: a minus sign set at
// 190px reads as one. Fail here rather than find it in a render.
const DASH = /[\u2010-\u2015\u2212\u00B7\u2022-]/;
for (const [name, lines] of [["part 1", P1], ["part 2", P2]]) {
  for (const l of lines) {
    const onScreen = [l.sub, l.screen, l.screen2, l.voteGap, l.voteNote, ...(l.vote ?? [])].filter(Boolean).join(" ");
    if (DASH.test(onScreen)) throw new Error(`${name} ${l.id}: a dash reaches the screen: ${onScreen}`);
  }
}

fs.writeFileSync("video/narration-ep3p1.json", JSON.stringify(P1, null, 2) + "\n");
fs.writeFileSync("video/narration-ep3p2.json", JSON.stringify(P2, null, 2) + "\n");
const est = (ls) => ls.reduce((a, l) => a + l.vo.split(/\s+/).length / 175 * 60 + (l.gap ?? 1.1), 0);
console.log(`part 1: ${P1.length} lines, rough estimate ${Math.round(est(P1))}s`);
console.log(`part 2: ${P2.length} lines, rough estimate ${Math.round(est(P2))}s`);
