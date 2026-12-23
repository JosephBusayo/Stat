// Episode 005. Every factual narration line must be proved against the
// documented record BEFORE recording, because recording is what makes an
// error permanent. Run from the repo root.
import { readFileSync } from "node:fs";

const NARR = process.argv[2] ?? "video/narration-ep5.json";
const lines = JSON.parse(readFileSync(NARR, "utf8"));
const DOC = JSON.parse(readFileSync("data/documented/no-titles.json", "utf8"));
const FIVE = JSON.parse(readFileSync("data/documented/no-titles-five.json", "utf8"));
const YEAR = 2026;

const byId = Object.fromEntries(lines.map((l) => [l.id, l]));
const vo = (id) => (byId[id]?.vo ?? "").toLowerCase();
const screen = (id) => (byId[id]?.screen ?? "").toUpperCase();
const both = (id) => `${byId[id]?.vo ?? ""} ${byId[id]?.screen ?? ""} ${byId[id]?.sub ?? ""}`;
const C = (name) => FIVE.clubs[name];

// A line that asserts nothing. Named, so a factual line can never slip in by
// silently having no check.
const EDITORIAL = new Set(["s-count-tail"]);

const checks = {};
const add = (id, fn) => { checks[id] = fn; };

// ---- framing -------------------------------------------------------------
add("s-open", () => {
  const n = DOC._counts.eligible;
  if (n !== 96) return `eligible clubs is ${n}, not 96`;
  return vo("s-open").includes("ninety six") || null;
});
add("s-count", () => {
  const n = DOC._counts.clean + DOC._counts.needs_a_decision;
  if (n !== 31) return `clean + undecided is ${n}, not 31`;
  if (!vo("s-count").includes("thirty one")) return "line does not say thirty one";
  // Brighton is IN, and Brighton has a Charity Shield, so the claim must be
  // "major trophy", never "never won anything".
  if (!/major trophy/i.test(both("s-count"))) return "must say 'major trophy', not 'anything'";
  return true;
});
add("s-close", () => vo("s-close").includes("thirty one") || "close does not carry the 31");

// ---- per club ------------------------------------------------------------
// The name card now carries only the position and the league. The founding
// year moved onto the body card when the owner asked for one flowing
// paragraph per club, so that is where it is checked.
const nameCard = (id, club, league, pos) => add(id, () => {
  const c = C(club);
  if (c.league !== league) return `${club} league is ${c.league}`;
  if (!screen(id).includes(league.toUpperCase())) return `card does not show ${league}`;
  if (!screen(id).startsWith(String(pos))) return `card does not open on ${pos}`;
  return true;
});
nameCard("n5-name", "Freiburg", "Bundesliga", 5);
nameCard("n4-name", "Celta Vigo", "La Liga", 4);
nameCard("n3-name", "Brentford", "Premier League", 3);
nameCard("n2-name", "Brighton & Hove Albion", "Premier League", 2);
nameCard("n1-name", "Fulham", "Premier League", 1);

// Founding year and the age derived from it, on whichever line carries them.
const founding = (id, club) => {
  const c = C(club), age = YEAR - c.founded;
  if (!screen(id).includes(String(c.founded))) return `card does not show ${c.founded}`;
  return { age };
};

// A Premier League season count is NOT a top flight season count. Fulham were
// in the old First Division for decades before 1992 and Brighton's 1983 final
// predates the competition, so the count may only ever be named as Premier
// League seasons.
const plSeasons = (id, club) => {
  const t = C(club).top_flight;
  if (t.competition !== "Premier League") return `${club} is not a Premier League club here`;
  if (!screen(id).includes(`${t.seasons} PREMIER LEAGUE SEASONS`))
    return `card must say "${t.seasons} PREMIER LEAGUE SEASONS"`;
  if (/top flight|top division|top tier/i.test(`${vo(id)} ${screen(id)}`))
    return "a Premier League season count must never be called a top flight count";
  return null;
};

add("n5-body", () => {
  const f = founding("n5-body", "Freiburg");
  if (typeof f === "string") return f;
  if (f.age !== 122) return `Freiburg are ${f.age}, not 122`;
  if (!/hundred and twenty two/i.test(vo("n5-body"))) return "line does not say 122 years";
  const v = C("Freiburg").verbatim.toLowerCase();
  if (!v.includes("first european final in the club's history")) return "source does not call it a first";
  if (!v.includes("istanbul")) return "source does not say Istanbul";
  if (!v.includes("lost 3-0") && !v.includes("lost 3\u20130")) return "source does not give 3 nil";
  if (!v.includes("aston villa")) return "source does not name Aston Villa";
  if (/\b3\s*[-\u2010-\u2015\u2212]\s*0\b/.test(both("n5-body"))) return "scoreline must be words";
  return true;
});
add("n5-twist", () => {
  const b = C("Freiburg").best_beat;
  if (!/30 years/i.test(b)) return "the 30 year claim is not in the record";
  if (!/aston villa/i.test(b)) return "the record does not name Villa";
  return /thirty years/i.test(vo("n5-twist")) || "line does not say thirty years";
});

add("n4-body", () => {
  const f = founding("n4-body", "Celta Vigo");
  if (typeof f === "string") return f;
  const t = C("Celta Vigo").top_flight;
  if (t.competition !== "La Liga") return "wrong competition for Celta";
  if (!/sixty one/i.test(vo("n4-body"))) return `line does not say ${t.seasons}`;
  if (!screen("n4-body").includes(`${t.seasons} LA LIGA SEASONS`)) return "card must carry the season count";
  if (t.all_time_position !== 10) return `all time position is ${t.all_time_position}`;
  if (!/tenth/i.test(vo("n4-body"))) return "line does not say tenth";
  if (!/never won it/i.test(vo("n4-body"))) return "line does not say they never won it";
  return true;
});
add("n4-cup", () => {
  const v = C("Celta Vigo").verbatim;
  for (const y of ["1948", "1994", "2001"]) {
    if (!v.includes(y)) return `source does not list ${y}`;
    if (!screen("n4-cup").includes(y)) return `card does not show ${y}`;
  }
  if (!/three occasions/i.test(v)) return "source does not say three finals";
  const fx = C("Celta Vigo").star.facts.join(" ");
  if (!/519 league appearances/.test(fx) || !/203 league goals/.test(fx)) return "Aspas records not in the record";
  return /every scoring record/i.test(vo("n4-cup")) || "line does not make the Aspas claim";
});
add("n4-cab", () => /Intertoto Cup in 2000/i.test(C("Celta Vigo").trap) && /two thousand/i.test(vo("n4-cab")) || "Intertoto year wrong");

add("n3-body", () => {
  const f = founding("n3-body", "Brentford");
  if (typeof f === "string") return f;
  if (f.age !== 137) return `Brentford are ${f.age}, not 137`;
  if (!/hundred and thirty seven/i.test(vo("n3-body"))) return "line does not say 137 years";
  const v = C("Brentford").verbatim;
  if (!/three Associate Members' Cup\/Football League Trophy finals/i.test(v)) return "source does not give three Trophy finals";
  if (!/losing four play-off finals/i.test(v)) return "source does not give four play off finals";
  for (const y of ["1985", "2001", "2011", "1997", "2002", "2013", "2020"])
    if (!screen("n3-body").includes(y)) return `card does not show ${y}`;
  return true;
});
add("n3-win", () => {
  if (!/WON the 2021 Championship play-off final/i.test(C("Brentford").trap)) return "the 2021 win is not in the record";
  if (/lost every final|never won a final/i.test(both("n3-win"))) return "they did win the 2021 play off final";
  const bad = plSeasons("n3-win", "Brentford");
  return bad ?? true;
});

add("n2-body", () => {
  const f = founding("n2-body", "Brighton & Hove Albion");
  if (typeof f === "string") return f;
  const bad = plSeasons("n2-body", "Brighton & Hove Albion");
  if (bad) return bad;
  // "one major final in their entire history" is only sayable while the record
  // lists exactly one. If a second is ever added, this line must change.
  const fin = C("Brighton & Hove Albion").finals_lost;
  if (fin.length !== 1) return `the record now lists ${fin.length} finals, so "one" is false`;
  if (!/1982\/83/.test(fin[0])) return "the one final is not the 1983 FA Cup";
  if (!/one major final/i.test(vo("n2-body"))) return "line does not make the single final claim";
  return true;
});
add("n2-smith", () => {
  const v = C("Brighton & Hove Albion").best_beat.verbatim;
  if (!/Peter Jones/.test(v)) return "the commentator is not in the source";
  if (!/and Smith must score/i.test(v)) return "the quote is not in the source";
  if (!/Gordon Smith/.test(v)) return "Smith is not named in the source";
  return /and smith must score/i.test(both("n2-smith")) || "line does not carry the quote";
});
add("n2-after", () => {
  const v = C("Brighton & Hove Albion").best_beat.verbatim;
  if (!/Gary Bailey/.test(v)) return "Bailey not in the source";
  if (!/won 4-0|won 4\u20130/.test(v)) return "replay scoreline not in the source";
  if (/\b4\s*[-\u2010-\u2015\u2212]\s*0\b/.test(both("n2-after"))) return "scoreline must be words";
  if (!/four nil/i.test(both("n2-after"))) return "line does not give the replay score";
  // The Shield is named here, by the owner's ruling of 2026-12-23. Checked on
  // the spoken line and the frame, never the caption: a caption is not heard.
  const r = DOC.clubs["Brighton & Hove Albion F.C."].reason;
  if (!/Charity Shield winners 1910/i.test(r)) return "the Shield is not in the record";
  const said = `${vo("n2-after")} ${screen("n2-after")}`;
  if (!/charity shield/i.test(said)) return "the Shield MUST be named aloud or on the frame";
  if (!/1910|nineteen ten/i.test(said)) return "the year must be given aloud or on the frame";
  return true;
});
add("n2-mac", () => {
  const v = C("Brighton & Hove Albion").star.verbatim;
  if (!/Mac Allister/.test(v)) return "player not in the source";
  if (!/Argentina's victory/.test(v)) return "the World Cup win is not in the source";
  if (!screen("n2-mac").includes(String(YEAR - 1910))) return `card should carry ${YEAR - 1910} years`;
  return /world cup/i.test(vo("n2-mac")) || "line does not say World Cup";
});

add("n1-body", () => {
  const f = founding("n1-body", "Fulham");
  if (typeof f === "string") return f;
  if (f.age !== 147) return `Fulham are ${f.age}, not 147`;
  if (!/hundred and forty seven/i.test(vo("n1-body"))) return "line does not say 147 years";
  const bad = plSeasons("n1-body", "Fulham");
  if (bad) return bad;
  if (!/twenty premier league seasons/i.test(vo("n1-body"))) return "line does not say 20 Premier League seasons";
  const fin = C("Fulham").finals_lost.join(" ");
  if (!/FA Cup runners-up 1974\/75/.test(fin)) return "FA Cup final not in the record";
  if (!/Europa League runners-up 2009\/10/.test(fin)) return "Europa final not in the record";
  return true;
});
add("n1-haynes", () => {
  const fx = C("Fulham").star.facts.join(" ");
  if (!/657 appearances/.test(fx)) return "657 not in the record";
  if (!/never played for another team in Britain/.test(fx)) return "the one club claim is not in the record";
  if (!/schoolboy in 1950/.test(fx)) return "1950 not in the record";
  if (!both("n1-haynes").includes("657")) return "657 must appear on the card or caption";
  if (/cohen/i.test(both("n1-haynes"))) return "George Cohen is not in the club's article";
  return true;
});
add("n1-stand", () => {
  // Status may be qualified ("HAVE, CROP ONLY"), which is still usable. Only a
  // status that does not begin HAVE means there is nothing to put on screen.
  const im = (C("Fulham").images ?? []).find((i) => /Haynes Stand/i.test(i.file ?? ""));
  if (!im || !/^HAVE/.test(im.status)) return `no usable Haynes Stand photograph is held (status: ${im?.status ?? "none"})`;
  return /stand/i.test(vo("n1-stand")) || "line does not mention the stand";
});
add("n1-cab", () => /Intertoto Cup in 2002/i.test(C("Fulham").trap) && /two thousand and two/i.test(vo("n1-cab")) || "Intertoto year wrong");

// ---- global rules --------------------------------------------------------
const DASH = /[-\u2010-\u2015\u2212\u00B7]/;
const problems = [];
let checked = 0, editorial = 0;

for (const l of lines) {
  if (DASH.test(l.sub ?? "") || DASH.test(l.screen ?? ""))
    problems.push(`${l.id}: a dash reaches a caption or a frame`);
  // The five were chosen on recognition. Nothing may claim the order is measured.
  if (/\branked by\b|\bin order of\b|\bmost\b.*\bof all\b/i.test(`${l.vo} ${l.screen}`))
    problems.push(`${l.id}: implies the countdown is a measured ranking, and it is not`);

  // Three of the five DO have something: Brighton a Charity Shield, Fulham and
  // Celta an Intertoto Cup each. So a sweeping "never won anything" is false
  // unless it is qualified, or unless it is the card that names what they won.
  const sweeping = /never won (anything|a trophy|any trophy)|have never won it all|nothing, ever/i;
  const qualified = /major|charity shield|intertoto|that matters|league title|domestic cup|copa del rey|bundesliga|german cup|premier league/i;
  for (const field of ["vo", "screen", "sub"]) {
    const t = l[field] ?? "";
    if (sweeping.test(t) && !qualified.test(t))
      problems.push(`${l.id}: "${t.match(sweeping)[0]}" in ${field} is false unqualified, because Brighton, Fulham and Celta each won something`);
  }

  const fn = checks[l.id];
  if (!fn) {
    if (EDITORIAL.has(l.id)) { editorial++; continue; }
    // A line with no numbers and no proper noun asserts nothing.
    if (!/\d/.test(l.vo) && !/[A-Z][a-z]+\s[A-Z]/.test(l.vo)) { editorial++; continue; }
    problems.push(`${l.id}: makes a claim and has no check`);
    continue;
  }
  checked++;
  const r = fn();
  if (r !== true && r !== null && r !== undefined) problems.push(`${l.id}: ${r === false ? "failed" : r}`);
}

console.log(`${checked} checked, ${editorial} editorial, ${problems.length} problems`);
for (const p of problems) console.log("  FAIL " + p);
process.exit(problems.length ? 1 : 0);
