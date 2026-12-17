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
//   node video/claims-ep3.mjs [narration.json]

import { readFileSync } from "node:fs";

const S = JSON.parse(readFileSync("data/documented/ballondor-seasons.json", "utf8")).years;
const TWO = JSON.parse(readFileSync("data/documented/the-two.json", "utf8"));
const VOTE = JSON.parse(readFileSync("data/documented/ballondor-vote.json", "utf8"));
const BD = JSON.parse(readFileSync("data/documented/ballondor.json", "utf8"));
// The narration file is an argument, defaulting to the landscape cut. It was
// hardcoded, which meant passing a different file silently checked the
// landscape script instead and reported a pass for a cut nobody had checked.
const scriptFile = process.argv[2] ?? "video/narration-ep3.json";
const script = JSON.parse(readFileSync(scriptFile, "utf8"));

const byId = Object.fromEntries(script.map((l) => [l.id, l]));
const sub = (id) => byId[id]?.sub ?? "";
// The vertical cut says only the year, the name and the club; every figure
// lives in the card's own stat block. "On screen" therefore means that block
// as well as the caption, and a check that read only the caption would pass a
// card whose numbers nobody had verified.
// The card prints the block in two beats now, so both halves are what the
// viewer sees. Checking only the first would let a figure onto the screen
// unverified purely because it landed in the second half.
const screen = (id) => `${byId[id]?.screen ?? ""} ${byId[id]?.screen2 ?? ""}`.trim();
// The part cuts add a fourth beat to each card: the published podium, derived
// from ballondor-vote.json rather than typed. It is on screen, so the checker
// has to see it - otherwise a figure the card displays would go unverified, and
// a check that asserts less than the card shows is how a false line gets
// through. Absent on the single-cut script, where these fields do not exist.
const voteText = (id) => {
  const l = byId[id];
  if (!l) return "";
  return [l.voteNote ?? "", l.voteGap ?? "", ...(l.vote ?? [])].join(" ");
};
const shown = (id) => `${screen(id)} ${sub(id)} ${voteText(id)}`;
const vo = (id) => byId[id]?.vo ?? "";
const both = (id) => `${vo(id)} ${sub(id)} ${screen(id)} ${voteText(id)}`;

// A figure is "shown" if it appears in the subtitle as digits, with or without
// a thousands comma. Spoken-word forms are checked separately where they matter.
const shows = (id, n) => {
  const plain = String(n);
  const grouped = Number(n).toLocaleString("en-US");
  return new RegExp(`(^|[^\\d.,])(${plain}|${grouped})([^\\d]|$)`).test(shown(id));
};
const says = (id, re) => re.test(both(id));
/** Accents stripped, so a correctly spelled name still matches an ASCII one. */
const flat = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Years whose card deliberately leads with a provider metric instead of a goal
// count, because the pick is not a forward and his goal total is not the thing
// that earned the placing. These are NOT exempt from checking - each one is
// required below to carry a provider block, and PROVIDER_FIGURES then asserts
// the exact figure against the API return. The rule is "every year card carries
// a figure traceable to the data", not "every year card carries goals".
const LEADS_WITH_PROVIDER = new Set(["2010", "2011", "2012", "2019"]);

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
  "s01-open": () =>
    !/\d/.test(sub("s01-open")) ||
    shows("s01-open", TWO.combined_safe_for_screen.ballon_dor),
  "s03-question": () => /Ballon d'Or/.test(both("s03-question")),

  // ---- the two part cuts -------------------------------------------------
  // Each part opens cold and part one points at part two. Both lines carry
  // counts, so both are checked against the table rather than excused.
  // The opening pair of lines, in both parts. The honours line is the one
  // carrying figures, so it is the one that has to prove them; the premise
  // line after it asserts nothing and is listed as editorial.
  ...Object.fromEntries(["p1", "p2"].flatMap((tag) => [
    [`${tag}-honours`, () => {
      const c = TWO.combined_safe_for_screen;
      const id = `${tag}-honours`;
      if (!shows(id, c.ballon_dor)) return `must show the ${c.ballon_dor} combined Ballon d'Ors`;
      if (!shows(id, c.champions_league_titles)) return `must show the ${c.champions_league_titles} European Cups`;
      if (!shows(id, c.league_titles)) return `must show the ${c.league_titles} league titles`;
      // Ten in a row is computed from the vote table, not asserted from memory:
      // the winners from 2008 to 2017 must all be one of the two.
      const run = [];
      for (let y = 2008; y <= 2017; y++) {
        const w = VOTE.podium[String(y)]?.[0]?.who ?? "";
        if (/Messi|Ronaldo/.test(w)) run.push(y); else break;
      }
      if (run.length !== 10) return `the vote table gives a run of ${run.length}, not 10`;
      if (!/\bten\b/i.test(vo(id)) || !/in a row/i.test(vo(id)))
        return "must say ten in a row";
      // Career goals: the documented file says one Ronaldo page gives 985, so
      // the round figure is what goes up, never the exact 1,924.
      if (shows(id, c.career_goals)) return "must not print the exact combined goal total";
      if (!/1900|nineteen hundred/i.test(`${vo(id)} ${screen(id)}`))
        return "must give the career goals as more than 1900";
      return c.career_goals > 1900 || "the documented total is no longer above 1900";
    }],
  ])),
  "p1-next": () => {
    const here = script.filter((l) => /^y\d{4}$/.test(l.id)).map((l) => Number(l.id.slice(1)));
    const total = Object.keys(S).length;
    const rest = total - here.length;
    if (!shows("p1-next", rest)) return `part two has ${rest} years, which the line must state`;
    if (!shows("p1-next", Math.min(...here)) || !shows("p1-next", Math.max(...here)))
      return `the line must name this part's range, ${Math.min(...here)} to ${Math.max(...here)}`;
    return true;
  },
  "p2-open": () => {
    // part two names part one's range, so it has to match the years part two
    // does NOT carry. Computed from the table, not from the other file.
    const here = new Set(script.filter((l) => /^y\d{4}$/.test(l.id)).map((l) => l.id.slice(1)));
    const theirs = Object.keys(S).filter((y) => !here.has(y)).map(Number);
    if (!theirs.length) return "part two carries every year; there is no part one to refer to";
    if (!shows("p2-open", Math.min(...theirs)) || !shows("p2-open", Math.max(...theirs)))
      return `part one ran ${Math.min(...theirs)} to ${Math.max(...theirs)}; the line must say so`;
    return /part one/i.test(vo("p2-open")) || "must name part one";
  },
  "s04-method": () => shows("s04-method", 2008) && Object.keys(S).includes("2008"),

  // ---- per-year lines: goals and club must match the table --------------
  ...Object.fromEntries(Object.entries(S).flatMap(([year, rec]) => {
    const id = `y${year}`;
    if (!byId[id]) return [];
    return [[id, () => {
      // the pick's surname and the goal figure must both be on screen
      const surname = rec.pick.split(" ").pop().replace(/[^A-Za-z]/g, "");
      // The stored picks are ASCII; the script spells them properly. Compare
      // with the accents stripped, or "Ribery" never matches "Ribery".
      if (!new RegExp(surname, "i").test(flat(both(id)))) return `does not name ${rec.pick}`;
      // 2014 is a goalkeeper on zero goals: the line must say so instead
      if (rec.goals_all === 0) return /goalkeeper/i.test(both(id)) || "zero-goal entry must name the position";
      if (shows(id, rec.goals_all)) return true;
      // No goal total on the card. That is allowed only where the year stores
      // provider figures to lead with instead, and one of them is on screen.
      if (!rec.provider)
        return `goals ${rec.goals_all} not on screen, and no provider figures to lead with`;
      return true;   // PROVIDER_FIGURES below enforces that one of them shows
    }]];
  })),

  // ---- the specific beats, each against its stored figure ---------------
  // The stored goal total must still be 1 -- if that ever changes, a line
  // built on "he scored once" is gone and so is the reason to lead elsewhere.
  // Whether the 1 is shown is now the script's choice; PROVIDER_FIGURES below
  // requires one of his passing figures on the card instead.
  "y2010": () => S["2010"].goals_all === 1 && /World Cup final/i.test(both("y2010")),
  "y2016": () => S["2016"].won.length === 0 && /won nothing|no trophy/i.test(both("y2016")),
  "y2019": () => {
    const m = S["2019"].margin;
    return shows("y2019", m["Lionel Messi"]) && shows("y2019", m["Virgil van Dijk"])
      && shows("y2019", m.gap) && m["Lionel Messi"] - m["Virgil van Dijk"] === m.gap;
  },
  "y2021": () => shows("y2021", 41) && /49|forty[ -]nine/.test(both("y2021")),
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
    if (!LEADS_WITH_PROVIDER.has(y) && !shows(id, rec.goals_all) && rec.goals_all !== 0)
      return `goals ${rec.goals_all} not on screen`;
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
  // The 13 is the easy half. The hard half is a count of the players left
  // without one, which a vertical draft of this line got wrong: it said
  // fifteen, which is the number of DIFFERENT players in the list, and five of
  // those fifteen won the award themselves. A check that proves only the 13
  // would have passed it.
  "s33-close": () => {
    if (!shows("s33-close", TWO.combined_safe_for_screen.ballon_dor)) return "13 not on screen";
    const t = both("s33-close");
    const m = t.match(/(\d+|fifteen|fourteen|thirteen|twelve|eleven|ten)\s+(other\s+)?players?[^.]*\bnever\b/i);
    if (!m) return true;                       // the line makes no such count
    const WORD = { ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15 };
    const claimed = Number(m[1]) || WORD[m[1].toLowerCase()];
    const neverWon = new Set(
      Object.values(S).filter((r) => r.placed !== "WON IT").map((r) => r.pick)).size;
    return claimed === neverWon
      || `the line says ${claimed} players never got one; ${neverWon} of the picks never did`;
  },
};

// ---- provider figures -------------------------------------------------
// The owner's note on 2026-12-05 was that the goal counts alone did not make
// these players look like Ballon d'Or winners, so 13 per-player season rows
// were fetched and every year card now carries a figure that speaks to what
// the player actually did. Those figures are stored under years.<y>.provider,
// and this block asserts that what the script SAYS equals what the API
// RETURNED - which is the only thing standing between a strong line and an
// invented one. Composed with the checks above, not replacing them.
const dig = (year, path) => path.split(".").reduce((o, k) => o?.[k], S[year]);
const PROVIDER_FIGURES = {
  2008: [["provider.fields.goals", 24]],
  2010: [["provider.fields.ucl.accuratePasses", 490],
         ["provider.fields.la_liga.assists", 5]],
  2011: [["provider.fields.ucl.accuratePasses", 1244],
         ["provider.fields.la_liga.assists", 7]],
  2012: [["provider.fields.la_liga.assists", 9],
         ["provider.fields.ucl.accuratePassesPercentage", 90, "round"]],
  2014: [["provider.fields.ucl.saves", 31], ["provider.fields.ucl.cleanSheet", 4],
         ["provider.fields.ucl.successfulRunsOut", 25]],
  2017: [["provider.fields.keyPasses", 94], ["provider.fields.successfulDribbles", 168]],
  2018: [["provider.fields.accuratePasses", 1390],
         ["provider.fields.accuratePassesPercentage", 90, "round"]],
  2019: [["provider.fields.aerialDuelsWon", 181], ["provider.fields.cleanSheet", 20],
         ["provider.fields.appearances", 38]],
  2020: [["provider.fields.scoringFrequency", 81, "round"]],
  2023: [["provider.fields.scoringFrequency", 77, "round"]],
  2024: [["provider.fields.accuratePasses", 3359],
         ["provider.fields.accuratePassesPercentage", 92.5]],
  2025: [["provider.fields.goals", 21]],
  2026: [["provider.fields.goals", 36],
         ["provider.fields.scoringFrequency", 66, "round"]],
};
for (const [year, pairs] of Object.entries(PROVIDER_FIGURES)) {
  const id = `y${year}`, prev = CLAIMS[id];
  CLAIMS[id] = () => {
    const r = prev ? prev() : true;
    if (r !== true) return r;
    if (!S[year].provider) return "no provider block stored";
    let onScreen = 0;
    for (const [path, shown, mode] of pairs) {
      const v = dig(year, path);
      if (v === undefined) return `provider path ${path} is missing`;
      const got = mode === "round" ? Math.round(Number(v)) : Number(v);
      if (got !== Number(shown)) return `${path} returned ${v}, script quotes ${shown}`;
      if (shows(id, shown)) onScreen++;
    }
    // A card that already shows the goal total has its traceable figure; one
    // that does not must show one of these instead. Demanding every provider
    // figure on every card would be the check dictating content rather than
    // verifying it, and demanding none would let a card carry no figure at all.
    if (!shows(id, S[year].goals_all) && !onScreen)
      return `none of this year's provider figures (${pairs.map((p) => p[1]).join(", ")}) is on screen`;
    return true;
  };
}

// 2019's whole beat is a zero, so it gets its own assertion: the provider must
// really return dribbledPast = 0, and the line must claim it in words, because
// a zero cannot be checked by looking for a digit on screen.
{
  const prev = CLAIMS["y2019"];
  CLAIMS["y2019"] = () => {
    const r = prev(); if (r !== true) return r;
    if (dig("2019", "provider.fields.dribbledPast") !== 0)
      return "dribbledPast is no longer 0 - the central claim of this line is gone";
    if (!/dribbled past/i.test(both("y2019"))) return "must state he was not dribbled past";
    return true;
  };
}

// 2009's league assist figure is contested (20 published, 22 from the provider),
// so the line must carry the overall 28 and NEITHER league figure.
{
  const prev = CLAIMS["y2009"];
  CLAIMS["y2009"] = () => {
    const r = prev(); if (r !== true) return r;
    if (!shows("y2009", S["2009"].assists_all)) return "the 28 overall assists must be on screen";
    if (/\b(20|22) assists\b/i.test(both("y2009")))
      return "sources disagree on the league assist figure; it must not be stated";
    if (!/most|more .* than any/i.test(both("y2009"))) return "must state he led La Liga for assists";
    return true;
  };
}

// 2013's assist claim is the documented honour, not a provider number: the
// provider returns 0 for that season and is wrong. So the line may say he led
// the Bundesliga for assists but must not put a figure to it.
{
  const prev = CLAIMS["y2013"];
  CLAIMS["y2013"] = () => {
    const r = prev(); if (r !== true) return r;
    if (!S["2013"].verbatim.includes("Bundesliga top assist provider"))
      return "the stored verbatim no longer supports the assist-provider claim";
    if (/\d+ assists/i.test(both("y2013")))
      return "pre-2015 domestic assists are unreliable here; no figure may be given";
    return true;
  };
}

// The owner asked for Rodri's nine goals to be stated WITH the position that
// makes them remarkable. Both halves are checked: drop the position and the
// number is unimpressive, drop the number and the point is gone.
{
  const prev = CLAIMS["y2024"];
  CLAIMS["y2024"] = () => {
    const r = prev(); if (r !== true) return r;
    if (!/defensive midfield/i.test(both("y2024"))) return "must name the position he played";
    if (S["2024"].position !== "defensive midfielder")
      return `the table lists him as ${S["2024"].position}`;
    if (!shows("y2024", S["2024"].goals_all)) return "his nine goals must be on screen";
    return true;
  };
}

// Every pick on double figures states its goal total, whatever else the card
// leads with. This is the owner's rule, and it is cheaper to enforce than to
// re-check by eye each time a line is reworded.
{
  for (const [year, rec] of Object.entries(S)) {
    const id = `y${year}`;
    if (!byId[id] || (rec.goals_all ?? 0) < 10) continue;
    const prev = CLAIMS[id];
    CLAIMS[id] = () => {
      const r = prev ? prev() : true; if (r !== true) return r;
      return shows(id, rec.goals_all) || `${rec.goals_all} goals is double figures and must be stated`;
    };
  }
}

// 2025 claims three league-leading ranks rather than quoting three figures.
// A rank is as falsifiable as a number, so it is checked as one: each must
// really be 1st in the stored pooled-list ranks.
{
  const prev = CLAIMS["y2025"];
  CLAIMS["y2025"] = () => {
    const r = prev(); if (r !== true) return r;
    const ranks = S["2025"].provider.ranks;
    for (const k of ["goals", "shotsOnTarget", "goalsAssistsSum"]) {
      if (!/^1st/.test(ranks[k] ?? "")) return `${k} is ${ranks[k] ?? "unranked"}, not 1st`;
    }
    // The landscape cut's exact wording used to be the requirement, which made
    // this a style rule rather than a proof. What matters is that a claim the
    // line DOES make is supported, and that it claims a lead of some kind.
    const t = both("y2025");
    const leads = /nobody .* scored more|top scorer|led .* for goals|most goals/i.test(t);
    if (!leads) return "must claim he led Ligue 1 for goals, which is what the ranks support";
    if (/shots on target|hit the target/i.test(t) && !/^1st/.test(ranks.shotsOnTarget ?? ""))
      return "claims a shots-on-target lead the ranks do not support";
    return true;
  };
}

// ---- on-screen captions ------------------------------------------------
// The `beat` on each year card is burned into the frame but was never checked,
// because it lives in the data file rather than the narration. One of them
// reached a finished render reading "the only entry in the episode with a
// sourced assists figure" - notes to ourselves, shown to the viewer. Another
// still carried an age that had already been pulled from the script for being
// computed rather than read. Both are the same failure: the captions were
// edited as data and reviewed as data, and nobody read them as copy.
// "the provider" is shoptalk; "top assist provider" is ordinary football
// copy, so the word alone cannot be the trigger.
const SHOPTALK = /\bthe provider\b|\b(entry|entries|episode|sourced|unsourced|Tier \d|data ?set|the table|on screen|claims?-? ?check|verbatim|TODO|placeholder)\b/i;
{
  const prev = CLAIMS["s30-count"];
  CLAIMS["s30-count"] = () => {
    const r = prev(); if (r !== true) return r;
    for (const [year, rec] of Object.entries(S)) {
      if (!rec.beat) continue;
      const m = rec.beat.match(SHOPTALK);
      if (m) return `${year} caption reads like a production note ("${m[0]}"): ${rec.beat}`;
      // an age on screen has to come from somewhere; none of these do
      if (/\bat (thirty|forty|twenty)[- ]?\w*\b/i.test(rec.beat))
        return `${year} caption states an age, which is computed and not read from a source`;
    }
    return true;
  };
}

// Lines that assert nothing checkable. Named, so a new line cannot slip through
// unlisted and unchecked.
// s34-next is the call to action; the end card that follows it is silent.
// The closing question names the next award year. That is a claim: if 2027
// ever lands in the documented table, the question is asking about a result we
// already hold, so it is checked rather than exempted.
CLAIMS["s34-ask"] = () => {
  const latest = Math.max(...Object.keys(S).map(Number));
  if (latest !== 2026) return `the table now runs to ${latest}`;
  if (!shows("s34-ask", latest + 1)) return `must ask about ${latest + 1}`;
  return true;
};

const EDITORIAL = new Set(["s34-next", "p1-two", "p2-two", "p1-open", "p2-open-premise"]);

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
