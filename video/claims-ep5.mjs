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
const nameCard = (id, club, league, founded) => add(id, () => {
  const c = C(club);
  if (c.league !== league) return `${club} league is ${c.league}`;
  if (c.founded !== founded) return `${club} founded ${c.founded}, line says ${founded}`;
  if (!screen(id).includes(String(founded))) return `card does not show ${founded}`;
  if (!screen(id).includes(league.toUpperCase())) return `card does not show ${league}`;
  return true;
});
nameCard("n5-name", "Freiburg", "Bundesliga", 1904);
nameCard("n4-name", "Celta Vigo", "La Liga", 1923);
nameCard("n3-name", "Brentford", "Premier League", 1889);
nameCard("n2-name", "Brighton & Hove Albion", "Premier League", 1901);
nameCard("n1-name", "Fulham", "Premier League", 1879);

// Freiburg
add("n5-beat", () => {
  const v = C("Freiburg").verbatim.toLowerCase();
  if (!v.includes("first european final in the club's history")) return "source does not call it the first European final";
  if (!v.includes("istanbul")) return "source does not say Istanbul";
  if (!v.includes("lost 3-0") && !v.includes("lost 3–0")) return "source does not give 3 nil";
  if (!v.includes("aston villa")) return "source does not name Aston Villa";
  if (/\b3\s*[-\u2010-\u2015\u2212]\s*0\b/.test(both("n5-beat"))) return "scoreline must be words, not digits with a dash";
  const yrs = YEAR - C("Freiburg").founded;
  if (!screen("n5-beat").includes(String(yrs))) return `card should carry ${yrs} years`;
  return true;
});
add("n5-twist", () => {
  if (!/30 years/i.test(C("Freiburg").best_beat)) return "the 30 year claim is not in the documented note";
  if (!/aston villa/i.test(C("Freiburg").best_beat)) return "note does not name Villa";
  return /thirty years/i.test(vo("n5-twist")) || "line does not say thirty years";
});

// Celta
add("n4-beat", () => {
  const v = C("Celta Vigo").verbatim;
  for (const y of ["1948", "1994", "2001"]) {
    if (!v.includes(y)) return `source does not list ${y}`;
    if (!screen("n4-beat").includes(y)) return `card does not show ${y}`;
  }
  if (!/three occasions/i.test(v)) return "source does not say three finals";
  return true;
});
add("n4-aspas", () => {
  const f = C("Celta Vigo").star.facts.join(" ");
  if (!/519 league appearances/.test(f)) return "519 not in the record";
  if (!/203 league goals/.test(f)) return "203 not in the record";
  if (!screen("n4-aspas").includes("519") || !screen("n4-aspas").includes("203")) return "card must carry both records";
  return true;
});
add("n4-cab", () => /Intertoto Cup in 2000/i.test(C("Celta Vigo").trap) && /two thousand/i.test(vo("n4-cab")) || "Intertoto year wrong");

// Brentford
add("n3-beat", () => {
  const v = C("Brentford").verbatim;
  if (!/three Associate Members' Cup\/Football League Trophy finals/i.test(v)) return "source does not give three Trophy finals";
  if (!/losing four play-off finals/i.test(v)) return "source does not give four play off finals";
  if (!/all seven lost/i.test(both("n3-beat"))) return "line should total the seven";
  for (const y of ["1985", "2001", "2011", "1997", "2002", "2013", "2020"])
    if (!screen("n3-beat").includes(y)) return `card does not show ${y}`;
  return true;
});
add("n3-win", () => {
  if (!/WON the 2021 Championship play-off final/i.test(C("Brentford").trap)) return "2021 win is not in the record";
  if (/lost every final|never won a final/i.test(both("n3-win"))) return "they did win the 2021 play off final";
  return true;
});

// Brighton
add("n2-beat", () => /1982\/83/.test(C("Brighton & Hove Albion").finals_lost.join(" ")) && /gordon smith/i.test(vo("n2-beat")) || "1983 final or Smith missing");
add("n2-smith", () => {
  const v = C("Brighton & Hove Albion").best_beat.verbatim;
  if (!/Peter Jones/.test(v)) return "the commentator is not in the source";
  if (!/and Smith must score/i.test(v)) return "the quote is not in the source";
  return /and smith must score/i.test(both("n2-smith")) || "line does not carry the quote";
});
add("n2-after", () => {
  const v = C("Brighton & Hove Albion").best_beat.verbatim;
  if (!/Gary Bailey/.test(v)) return "Bailey not in the source";
  if (!/won 4-0|won 4–0/.test(v)) return "replay scoreline not in the source";
  if (/\b4\s*[-\u2010-\u2015\u2212]\s*0\b/.test(both("n2-after"))) return "scoreline must be words";
  return /four nil/i.test(both("n2-after")) || "line does not give the replay score";
});
add("n2-cab", () => {
  // Brighton is in the five WITH the Charity Shield named on screen. The owner
  // ruled this on 2026-12-23. A line claiming they have never won anything
  // would be false, so the check enforces the opposite.
  const r = DOC.clubs["Brighton & Hove Albion F.C."].reason;
  if (!/Charity Shield winners 1910/i.test(r)) return "the Shield is not in the record";
  // Checked against the SPOKEN line and the frame, not both(): both() folds in
  // the subtitle, so a false voice line can pass on a correct caption. For the
  // claim that keeps this episode honest, the voice itself has to carry it.
  const said = `${vo("n2-cab")} ${screen("n2-cab")}`;
  if (!/charity shield/i.test(said)) return "the Shield MUST be named aloud or on the frame, not only in the caption";
  if (!/1910|nineteen ten/i.test(said)) return "the year must be given aloud or on the frame";
  const since = YEAR - 1910;
  if (!screen("n2-cab").includes(String(since))) return `card should say ${since} years since`;
  return true;
});
add("n2-mac", () => {
  const v = C("Brighton & Hove Albion").star.verbatim;
  if (!/Mac Allister/.test(v)) return "player not in the source";
  if (!/Argentina's victory/.test(v)) return "the World Cup win is not in the source";
  return /world cup/i.test(vo("n2-mac")) || "line does not say World Cup";
});

// Fulham
add("n1-years", () => {
  const yrs = YEAR - C("Fulham").founded;
  if (yrs !== 147) return `years is ${yrs}`;
  if (!/hundred and forty seven/i.test(vo("n1-years"))) return "line does not say 147";
  return screen("n1-years").includes("147") || "card does not show 147";
});
add("n1-finals", () => {
  const f = C("Fulham").finals_lost.join(" ");
  if (!/FA Cup runners-up 1974\/75/.test(f)) return "FA Cup final not in the record";
  if (!/Europa League runners-up 2009\/10/.test(f)) return "Europa final not in the record";
  return true;
});
add("n1-haynes", () => {
  const f = C("Fulham").star.facts.join(" ");
  if (!/657 appearances/.test(f)) return "657 not in the record";
  if (!/never played for another team in Britain/.test(f)) return "the one club claim is not in the record";
  if (!/schoolboy in 1950/.test(f)) return "1950 not in the record";
  if (!both("n1-haynes").includes("657")) return "657 must appear on the card or caption";
  // The angle that was checked and dropped.
  if (/cohen/i.test(both("n1-haynes"))) return "George Cohen is not in the club's article";
  return true;
});
add("n1-stand", () => {
  const im = (C("Fulham").images ?? []).find((i) => /Haynes Stand/i.test(i.file ?? ""));
  if (!im || im.status !== "HAVE") return "no usable Haynes Stand photograph is held";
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
