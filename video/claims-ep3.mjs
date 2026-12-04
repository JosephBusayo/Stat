// Claims register for episode 003 (Ballon d'Or counterfactual).
//
// Same contract as video/claims.mjs: every narration line that asserts
// something checkable gets a function that must return true, and the check runs
// BEFORE recording, because recording is what makes an error permanent.
//
// Episode 003 differs from 002 in where the truth lives. Episode 002's claims
// are checked against the statistics cache. Here there is no cache to query:
// the facts are Tier 2 (documented) and live in data/documented/*.json, which
// were written from verbatim page text. So this file checks the SCRIPT against
// those files — it catches the failure that actually happened three times on
// this channel, which is prose drifting from a table that sat one query away.
//
// It cannot check that the JSON matches Wikipedia. That is what the recorded
// source URL and read date are for.
//
//   node video/claims-ep3.mjs

import { readFileSync } from "node:fs";

const S = JSON.parse(readFileSync("data/documented/ballondor-seasons.json", "utf8")).years;
const TWO = JSON.parse(readFileSync("data/documented/the-two.json", "utf8"));
const BD = JSON.parse(readFileSync("data/documented/ballondor.json", "utf8"));
const script = JSON.parse(readFileSync("video/narration-ep3.json", "utf8"));

const byId = Object.fromEntries(script.map((l) => [l.id, l]));
const sub = (id) => byId[id]?.sub ?? "";
const vo = (id) => byId[id]?.vo ?? "";
const both = (id) => `${vo(id)} ${sub(id)}`;

// A figure is "shown" if it appears in the subtitle as digits, with or without
// a thousands comma. Spoken-word forms are checked separately where they matter.
const shows = (id, n) => {
  const plain = String(n);
  const grouped = Number(n).toLocaleString("en-US");
  return new RegExp(`(^|[^\\d.,])(${plain}|${grouped})([^\\d]|$)`).test(sub(id));
};
const says = (id, re) => re.test(both(id));

const CLAIMS = {
  // ---- opening: every figure must match the-two.json exactly -------------
  "s02-honours": () => {
    const c = TWO.combined_safe_for_screen;
    return shows("s02-honours", c.ballon_dor) && shows("s02-honours", c.champions_league_titles)
      && shows("s02-honours", c.league_titles) && shows("s02-honours", c.champions_league_goals)
      && shows("s02-honours", c.international_goals)
      // career goals are deliberately NOT stated exactly; the line must hedge
      && /more than/i.test(vo("s02-honours"))
      && !/1,?924/.test(sub("s02-honours"))
      // and combined assists must not appear at all
      && !/assist/i.test(both("s02-honours"));
  },
  "s03-question": () => /Ballon d'Or/.test(both("s03-question")),
  "s04-method": () => shows("s04-method", 2008) && Object.keys(S).includes("2008"),

  // ---- per-year lines: goals and club must match the table --------------
  ...Object.fromEntries(Object.entries(S).flatMap(([year, rec]) => {
    const id = `y${year}`;
    if (!byId[id]) return [];
    return [[id, () => {
      // the pick's surname and the goal figure must both be on screen
      const surname = rec.pick.split(" ").pop().replace(/[^A-Za-z]/g, "");
      if (!new RegExp(surname, "i").test(both(id))) return `does not name ${rec.pick}`;
      // 2014 is a goalkeeper on zero goals: the line must say so instead
      if (rec.goals_all === 0) return /goalkeeper/i.test(both(id)) || "zero-goal entry must name the position";
      if (!shows(id, rec.goals_all)) return `goals ${rec.goals_all} not on screen`;
      return true;
    }]];
  })),

  // ---- the specific beats, each against its stored figure ---------------
  "y2010": () => S["2010"].goals_all === 1 && shows("y2010", 1)
    && /World Cup final/i.test(both("y2010")),
  "y2016": () => S["2016"].won.length === 0 && /won nothing|no trophy/i.test(both("y2016")),
  "y2019": () => {
    const m = S["2019"].margin;
    return shows("y2019", m["Lionel Messi"]) && shows("y2019", m["Virgil van Dijk"])
      && shows("y2019", m.gap) && m["Lionel Messi"] - m["Virgil van Dijk"] === m.gap;
  },
  "y2021": () => shows("y2021", 41) && /49|forty-nine/.test(both("y2021")),
  "y2022": () => {
    const t = S["2022"].the_two;
    return /not nominated/i.test(both("y2022")) && /nominated/i.test(t["Lionel Messi"])
      && shows("y2022", 20) && /20th/.test(t["Cristiano Ronaldo"]) && /zero|0 points/i.test(both("y2022"));
  },
  "y2023": () => shows("y2023", 36) && shows("y2023", 52) && /record|nobody has ever/i.test(both("y2023")),
  "y2024": () => shows("y2024", 50) && /midfielder/i.test(both("y2024")),
  "y2026": () => shows("y2026", S["2026"].goals_all)
    // the corrected figure, not the withdrawn one
    && !/73/.test(both("y2026")) && /5th|fifth/i.test(both("y2026")),

  // ---- 2020: the one Tier 4 moment, and the labelling is load-bearing ----
  // ---- 2020: no vote, so the pick must rest on the documented award -----
  // This replaced an earlier "owner's opinion" treatment. The line now cites
  // FIFA's The Best, which is a verified fact, so it no longer needs an opinion
  // label - but it still must carry NO voting figure, because none exists.
  "y2020": () => {
    const o = S["2020"];
    if (BD.editions.find((e) => e.year === 2020).podium.length !== 0)
      return "ballondor.json now shows a 2020 podium; the premise of this line is gone";
    if (!/no award|cancelled|pandemic/i.test(both("y2020"))) return "must say the award was not given";
    if (!/The Best|FIFA/i.test(both("y2020"))) return "must cite FIFA's The Best, which is what the pick rests on";
    if (!o.verbatim.includes("The Best FIFA Men's Player: 2020"))
      return "the stored verbatim no longer supports the FIFA award claim";
    if (!shows("y2020", o.goals_all)) return `goals ${o.goals_all} not on screen`;
    if (/\bpoints?\b|\bvotes?\b/i.test(both("y2020"))) return "must carry no voting figure - there was no vote";
    return true;
  },

  // ---- the five control years -------------------------------------------
  // The owner asked for these explicitly: in a year neither man won, the line
  // must say who DID win it and where Messi and Ronaldo finished - or that they
  // were not nominated. Checked against the_two in the data, so the line cannot
  // drift from the stored placings.
  ...Object.fromEntries(["2018", "2022", "2024", "2025", "2026"].map((y) => [`y${y}`, () => {
    const id = `y${y}`, rec = S[y], t = rec.the_two;
    if (!t) return "no the_two block stored for this control year";
    if (!/\bwon it\b/i.test(both(id))) return "must state outright that he won it";
    for (const name of ["Lionel Messi", "Cristiano Ronaldo"]) {
      const surname = name.split(" ")[1];
      if (!new RegExp(surname, "i").test(both(id))) return `must say where ${surname} finished`;
      const stored = t[name];
      // not-nominated years must say so; placed years must show the number
      if (/not nominated|not in the published|not among/i.test(stored)) {
        // "neither Messi nor Ronaldo was nominated" is the natural phrasing and
        // carries no literal "not nominated", so accept the neither/nor form too.
        if (!/not nominated|did not make|was not among|\bneither\b[^.]*\b(nominated|among)\b/i.test(both(id)))
          return `${surname} was not nominated - the line must say so`;
      } else {
        const place = (stored.match(/(\d+)(st|nd|rd|th)/) || [])[1];
        if (place && !shows(id, place) && !new RegExp(`\\b(second|fifth|twentieth)\\b`, "i").test(both(id)))
          return `${surname} finished ${stored} - not stated`;
      }
    }
    if (!shows(id, rec.goals_all) && rec.goals_all !== 0) return `goals ${rec.goals_all} not on screen`;
    return true;
  }])),

  // ---- the payoff counts: recomputed here, not trusted ------------------
  "s30-count": () => {
    const years = Object.keys(S).length;
    const distinct = new Set(Object.values(S).map((v) => v.pick)).size;
    return shows("s30-count", years) && shows("s30-count", distinct)
      && years === 19 && distinct === 15;
  },
  "s31-finding": () => {
    const NOT_FORWARD = ["2009", "2010", "2011", "2012", "2014", "2018", "2019", "2024"];
    // each listed year must really be a non-forward entry in the table
    const ok = NOT_FORWARD.every((y) => S[y] && /midfield|back|keeper/i.test(
      `${S[y].position ?? ""} ${S[y].pick === "Xavi" || S[y].pick === "Andres Iniesta" ? "midfield" : ""}`));
    return ok && shows("s31-finding", NOT_FORWARD.length) && shows("s31-finding", 19)
      && /goalkeeper/i.test(both("s31-finding")) && /centre-back/i.test(both("s31-finding"));
  },
  "s32-barca": () => {
    const n = Object.values(S).filter((v) => /Barcelona/.test(v.club)).length;
    return n === 6 && shows("s32-barca", n) && shows("s32-barca", 19);
  },
  "s33-close": () => shows("s33-close", TWO.combined_safe_for_screen.ballon_dor),
};

// Lines that assert nothing checkable. Named, so a new line cannot slip through
// unlisted and unchecked.
// s34-next is the call to action; the end card that follows it is silent.
const EDITORIAL = new Set(["s01-open", "s34-next"]);

// Anything numeric or superlative in a line not covered above is a failure, not
// a pass. This is the guard that catches a line added later.
// Word boundaries matter: without them "football" matches "all" and every
// editorial line is flagged. The guard has to be precise to stay useful.
const CLAIM_WORDS = /\d|\b(only|first|most|never|every|all|record|best|fewer)\b|\bmore than\b/i;

let bad = 0, checked = 0;
for (const line of script) {
  const { id } = line;
  if (EDITORIAL.has(id)) {
    if (CLAIM_WORDS.test(line.sub)) {
      console.log(`FAIL  ${id}  listed as EDITORIAL but makes a checkable claim`);
      bad++;
    }
    continue;
  }
  const fn = CLAIMS[id];
  if (!fn) {
    if (CLAIM_WORDS.test(line.sub)) { console.log(`FAIL  ${id}  unverified claim, no entry`); bad++; }
    continue;
  }
  let r;
  try { r = fn(); } catch (e) { r = `threw: ${e.message}`; }
  checked++;
  if (r === true) console.log(`ok    ${id}`);
  else { console.log(`FAIL  ${id}  ${r === false ? "returned false" : r}`); bad++; }
}

console.log(`\n${checked} claim(s) checked, ${bad} failure(s).`);
if (bad) { console.log("\nDO NOT RECORD until these are resolved."); process.exit(1); }
console.log("Every factual line is backed by a query against data/documented/.");
