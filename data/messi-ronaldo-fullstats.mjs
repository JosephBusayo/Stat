// Builds episodes/003-ballondor/MESSI-RONALDO.md: everything the repository holds on
// the two men the episode is about, for the owner to write from.
//
// Three sources, kept apart:
//   - career honours: data/documented/the-two.json, read off their own articles
//   - the vote: data/documented/ballondor-vote.json, parsed from the Ballon d'Or
//     article's winners table
//   - season rows: data/cache (SportsAPIPro), cache-only - this script never makes
//     a request, so it can be rerun at no cost.
import fs from "node:fs";
import path from "node:path";
import { renderRow } from "./statrow.mjs";

const ROOT = path.join(import.meta.dirname, "..");
const TWO = JSON.parse(fs.readFileSync(path.join(ROOT, "data/documented/the-two.json"), "utf8"));
const VOTE = JSON.parse(fs.readFileSync(path.join(ROOT, "data/documented/ballondor-vote.json"), "utf8"));
const PICKS = JSON.parse(fs.readFileSync(path.join(ROOT, "data/documented/ballondor-seasons.json"), "utf8")).years;
const CACHE = path.join(ROOT, "data/cache");

const MESSI = 12994, RONALDO = 750;
const TN = { 17: "Premier League", 8: "La Liga", 23: "Serie A", 34: "Ligue 1", 7: "Champions League" };

// --- read the cache -----------------------------------------------------------
const byYear = new Map(); // `${tid}:${yy/yy}` -> season id
const row = new Map();
for (const f of fs.readdirSync(CACHE)) {
  let d;
  try { d = JSON.parse(fs.readFileSync(path.join(CACHE, f), "utf8")); } catch { continue; }
  const ep = d.endpoint || "";
  if (/^\/tournaments\/\d+\/seasons$/.test(ep)) {
    const tid = ep.split("/")[2];
    for (const s of (d.data?.seasons ?? d.data?.data?.seasons ?? [])) byYear.set(`${tid}:${s.year}`, s.id);
  } else if (/^\/players\/\d+\/tournament\/\d+\/season\/\d+\/statistics$/.test(ep)) {
    const p = ep.split("/");
    const st = d.data?.statistics ?? d.data?.data?.statistics ?? null;
    if (st && Object.keys(st).length) row.set(`${p[2]}:${p[4]}:${p[6]}`, st);
  }
}
const get = (pid, tid, yy) => {
  const sid = byYear.get(`${tid}:${yy}`);
  return sid ? row.get(`${pid}:${tid}:${sid}`) ?? null : null;
};

// Which league each man was in per season. The query itself is the check: had the
// competition been wrong the provider would return nothing, so a wrong guess shows
// up as a missing row rather than as a figure filed under the wrong league.
const YEARS = ["07/08","08/09","09/10","10/11","11/12","12/13","13/14","14/15","15/16","16/17","17/18","18/19","19/20","20/21","21/22","22/23"];
const LG = {
  Messi:   { "07/08":8,"08/09":8,"09/10":8,"10/11":8,"11/12":8,"12/13":8,"13/14":8,"14/15":8,"15/16":8,"16/17":8,"17/18":8,"18/19":8,"19/20":8,"20/21":8,"21/22":34,"22/23":34 },
  Ronaldo: { "07/08":17,"08/09":17,"09/10":8,"10/11":8,"11/12":8,"12/13":8,"13/14":8,"14/15":8,"15/16":8,"16/17":8,"17/18":8,"18/19":23,"19/20":23,"20/21":23,"21/22":17,"22/23":17 },
};
const PID = { Messi: MESSI, Ronaldo: RONALDO };
// The Ballon d'Or year each season fed into, so the two tables line up.
const AWARD_YEAR = Object.fromEntries(YEARS.map((y) => [y, 2000 + Number(y.slice(3)) ]));

const L = [];
const p = (...s) => L.push(...s);

p("# Messi and Ronaldo — every figure we hold");
p("");
p("The other half of the Ballon d'Or episode. Career honours, the published vote for");
p("all nineteen years, and both men's season by season record in the six competitions");
p("this project holds.");
p("");
p("**Nothing here is projected or computed across competitions.** Where the sources");
p("disagree or a figure was never found, it says so, and that figure must not be said");
p("out loud in either form.");
p("");
p("---");
p("");
p("## Career, at the top level");
p("");
p("| | Messi | Ronaldo |");
p("|---|---|---|");
p(`| Ballon d'Ors | ${TWO.messi.ballon_dor} | ${TWO.ronaldo.ballon_dor} |`);
p(`| Champions Leagues | ${TWO.messi.champions_league_titles} | ${TWO.ronaldo.champions_league_titles} |`);
p(`| League titles | ${TWO.messi.league_titles} | ${TWO.ronaldo.league_titles} |`);
p(`| — where | ${TWO.messi.league_breakdown} | ${TWO.ronaldo.league_breakdown} |`);
p(`| Career goals | ${TWO.messi.career_goals} | ${TWO.ronaldo.career_goals} |`);
p(`| Champions League goals | ${TWO.messi.champions_league_goals} | ${TWO.ronaldo.champions_league_goals} |`);
p(`| International goals | ${TWO.messi.international_goals} | ${TWO.ronaldo.international_goals} |`);
p(`| The Best FIFA Men's Player | ${TWO.messi.best_fifa_mens_player} | ${TWO.ronaldo.best_fifa_mens_player} |`);
p(`| World Cup | ${TWO.messi.world_cup} | ${TWO.ronaldo.world_cup} |`);
p("");
p("**Combined, and safe to put on screen:**");
p("");
for (const [k, v] of Object.entries(TWO.combined_safe_for_screen)) p(`- ${k.replace(/_/g, " ")}: **${v}**`);
p("");
p("**Records, quoted from the award's own article:**");
p("");
p("> Lionel Messi holds the record for most Ballon d'Or wins with eight, while");
p("> five-time winner Cristiano Ronaldo earned the most nominations with eighteen.");
p("> Messi is the only player to win the award with three clubs and also the only one");
p("> to win it while playing outside Europe, as well as being the player with the most");
p("> podiums, finishing in the top-three a record fourteen times, including eleven");
p("> consecutive from 2007 to 2017.");
p("");
p("> **Before you say it out loud**");
p(">");
p(`> - **Combined assists:** ${TWO._do_not_say.combined_assists}`);
p(`> - **Messi's own assists figure:** ${TWO.messi.assists.status}`);
p(`> - **Ronaldo's assists figure:** ${TWO.ronaldo.assists.status}`);
p(`> - **The goal totals:** ${TWO._do_not_say.exact_goals_caveat}`);
p("");
p(`Sources: ${TWO._sources.join(" · ")}`);
p("");
p("---");
p("");
p("## The published vote, 2008 to 2026");
p("");
p("Who actually won, who finished behind, and what each received.");
p("");
p(`**${VOTE._units}**`);
p("");
p("| Year | 1st | 2nd | 3rd | Our pick |");
p("|---|---|---|---|---|");
for (const y of Object.keys(VOTE.podium).sort()) {
  const r = VOTE.podium[y];
  const cell = (x) => x ? `${x.who} — ${x.pts}` : "";
  p(`| ${y} | **${cell(r[0])}** | ${cell(r[1])} | ${cell(r[2])} | ${PICKS[y]?.pick ?? ""} |`);
}
p("");
p(`**2020:** ${VOTE._2020}`);
p("");
p("**How often each of the two was on the podium across these years:**");
p("");
{
  const tally = (name) => {
    let first = 0, second = 0, third = 0;
    for (const r of Object.values(VOTE.podium)) {
      if (r[0]?.who === name) first++;
      if (r[1]?.who === name) second++;
      if (r[2]?.who === name) third++;
    }
    return { first, second, third };
  };
  const m = tally("Lionel Messi"), c = tally("Cristiano Ronaldo");
  p("| | won | 2nd | 3rd | on the podium |");
  p("|---|---|---|---|---|");
  p(`| Messi | ${m.first} | ${m.second} | ${m.third} | ${m.first + m.second + m.third} of 18 awards |`);
  p(`| Ronaldo | ${c.first} | ${c.second} | ${c.third} | ${c.first + c.second + c.third} of 18 awards |`);
  p(`| Between them | ${m.first + c.first} | | | |`);
  p("");
  p(`Counted from the table above, not from memory. Eighteen awards, not nineteen, because 2020 was cancelled.`);
  p("");
  p("Messi's thirteen podiums here and the fourteen the article credits him with are");
  p("not a contradiction: the fourteenth is 2007, which is a year before this episode");
  p("starts. Say thirteen when the frame is 2008 onward, fourteen when it is his career.");
  p("");
  // the closest calls, computed rather than remembered
  const near = [];
  for (const [y, r] of Object.entries(VOTE.podium)) {
    for (let i = 1; i < 3; i++) {
      if (!r[i] || !r[i - 1]) continue;
      const a = parseFloat(r[i - 1].pts), b = parseFloat(r[i].pts);
      const pct = r[i].pts.includes("%");
      near.push({ y, gap: a - b, pct, from: r[i - 1].who, to: r[i].who, place: i + 1 });
    }
  }
  const say = (n) => `- **${n.y}** — ${n.to} finished ${n.place === 2 ? "second" : "third"}, ${n.gap.toFixed(2).replace(/\.00$/, "")}${n.pct ? " percentage points" : " points"} behind ${n.from}.`;
  p("**The closest calls, 2010 to 2015, in percentage points:**");
  p("");
  for (const n of near.filter((n) => n.pct).sort((a, b) => a.gap - b.gap).slice(0, 4)) p(say(n));
  p("");
  p("**The closest calls in the years scored in points:**");
  p("");
  for (const n of near.filter((n) => !n.pct).sort((a, b) => a.gap - b.gap).slice(0, 4)) p(say(n));
  p("");
  p("Two lists, not one, because a percentage-point gap and a points gap are");
  p("different units. Ranking them together would invent a comparison.");
  p("");
}
p(`Source: ${VOTE._source}, read ${VOTE._read_on}.`);
p("");
p("---");
p("");
p("## Season by season");
p("");
p("Both men, league and Champions League, every season from 2007/08 to 2022/23.");
p("");
p("| Season | Award year | Messi league | Messi UCL | Ronaldo league | Ronaldo UCL |");
p("|---|---|---|---|---|---|");
for (const yy of YEARS) {
  const cell = (who, tid) => {
    const st = get(PID[who], tid, yy);
    if (!st) return "—";
    return `${st.goals ?? 0}G ${st.assists ?? 0}A in ${st.appearances ?? "?"}`;
  };
  p(`| ${yy} | ${AWARD_YEAR[yy]} | ${cell("Messi", LG.Messi[yy])} | ${cell("Messi", 7)} | ${cell("Ronaldo", LG.Ronaldo[yy])} | ${cell("Ronaldo", 7)} |`);
}
p("");
p("**On the award year column.** Through 2021 the award was given on the calendar");
p("year, so it spans the back half of one season and the front half of the next. The");
p("season named here is the one the episode treats as the case, which is how episode");
p("003 already framed it. From 2022 the award is given on the season, so the pairing");
p("is exact from 21/22 onward.");
p("");
p("A dash means the provider returns no row at all for that man in that competition");
p("that season, which is a fact rather than a gap: Ronaldo's 2022/23 Manchester United");
p("side were not in the Champions League.");
p("");
p("**Both men leave these competitions after 2022/23** — Messi to Inter Miami, Ronaldo");
p("to Al-Nassr. Neither league is one this project holds, so their 2023/24 seasons");
p("onward have no row here at all. Messi's eighth Ballon d'Or, in 2023, was won from");
p("Inter Miami, so no season row in this file covers it.");
p("");
p("---");
p("");

for (const yy of YEARS) {
  p(`## ${yy} — the ${AWARD_YEAR[yy]} award`);
  p("");
  const r = VOTE.podium[String(AWARD_YEAR[yy])];
  if (r) {
    p(`Won by **${r[0].who}** (${r[0].club}), ${r[0].pts}. Second: ${r[1].who}, ${r[1].pts}. Third: ${r[2].who}, ${r[2].pts}.`);
  } else {
    p("**No award was given for this year.** It was cancelled.");
  }
  p("");
  for (const who of ["Messi", "Ronaldo"]) {
    for (const tid of [LG[who][yy], 7]) {
      const st = get(PID[who], tid, yy);
      if (!st) { p(`**${who} — ${TN[tid]} ${yy}:** no row.`); p(""); continue; }
      const thin = Object.keys(st).length < 40;
      p(renderRow(st, `${who} — ${TN[tid]} ${yy}`, thin));
    }
  }
  p("---");
  p("");
}

const OUT = path.join(ROOT, "episodes/003-ballondor/MESSI-RONALDO.md");
fs.writeFileSync(OUT, L.join("\n"));
console.log(`${OUT}  ${L.length} lines`);
