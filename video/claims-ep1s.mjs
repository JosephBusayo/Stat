// Episode 001, vertical cut. Claims check. Run BEFORE recording.
//
//   node video/claims-ep1s.mjs video/narration-ep1s.json data/documented/de-bruyne.json
//
// The landscape episode shipped before this layer existed, so its figures lived
// in a markdown fact-check. They are now in a documented file that can be
// queried, and every line of this cut is proved against it.
//
// The rule that matters: a check must assert the SAME thing the sentence
// asserts. A check that proves half a sentence launders the other half -- that
// is exactly how a false line got into episode 004's first draft.

import fs from "node:fs";

const [narrationFile, docFile] = process.argv.slice(2);
if (!narrationFile || !docFile) {
  console.error("usage: node video/claims-ep1s.mjs <narration.json> <documented.json>");
  process.exit(2);
}
const lines = JSON.parse(fs.readFileSync(narrationFile, "utf8"));
const D = JSON.parse(fs.readFileSync(docFile, "utf8"));

const PL = D.premier_league_career;
const PEAK = D.peak_season;
const REC = D.assist_record;
const CMP = D.comparison;
const REF = CMP.reference;
const CAR = D.career;
const row = (rank) => CMP.rows.find((r) => r.rank === rank);
const cleared = (o) => o.status === "CLEARED";

/** Lines that assert nothing checkable: questions, framing, the caveat about
 *  what the model cannot see. Listing one here is a judgement that the line as
 *  WRITTEN carries no factual claim. */
const EDITORIAL = new Set([
  "s01-hook",      // a question
  "s06-season",    // framing
  "s27-caveat",    // a statement about the model's limits, not about the data
  "s29-ask",       // a question
]);

const CHECKS = {
  "s04-assists": () =>
    cleared(D.city) && D.city.seasons === 10 &&
    cleared(PL) && PL.assists === 119 &&
    PL.assists_rank_all_time === 2 &&
    PL.ahead_of_him.name === "Ryan Giggs" &&
    // "behind only Giggs" is the rank-2 claim restated; both must hold.
    PL.ahead_of_him.assists > PL.assists,

  // "exactly one player has created more" AND "more than twenty years of
  // records". Both halves, or the check proves half a sentence.
  "s05-chances": () => {
    const recordsStart = 2003;
    const yearsOfRecords = new Date().getFullYear() - recordsStart;
    return PL.chances_created === 830 &&
      PL.chances_created_rank_since_2003_04 === 2 &&
      PL.ahead_on_chances.chances_created > PL.chances_created &&
      yearsOfRecords > 20;
  },

  // Four figures and a superlative. The superlative is the provider's own
  // statement, so the check reads it rather than assuming it.
  "s07-peak": () =>
    cleared(PEAK) && PEAK.season === "2019/20" &&
    PEAK.goals === 13 && PEAK.assists === 20 && PEAK.chances_created === 136 &&
    /most in Europe's big five leagues in a single season/.test(PEAK.chances_created_note),

  "s07b-creation": () => PEAK.big_chances_created === 33,

  "s08-record": () =>
    cleared(REC) && REC.held_by === "Thierry Henry" &&
    REC.value === PEAK.assists &&
    REC.equalled_by_de_bruyne === PEAK.season &&
    REC.years_it_then_stood === 6 &&
    REC.broken_by.assists > REC.value,

  // The method line. Five rows, and ranked on the three metrics it names.
  "s20-list-intro": () =>
    CMP.rows.length === 5 &&
    JSON.stringify(CMP.ranked_on) ===
      JSON.stringify(["assists", "big_chances_created", "key_passes"]),

  "s21-five": () => {
    const m = row(5);
    return m.display === "Thomas Müller" && m.season === PEAK.season &&
      m.assists === 21 && m.key_passes === 85 && REF.key_passes === 137;
  },

  // "a defender" and "exactly as many as De Bruyne" are two claims.
  "s22-four": () => {
    const m = row(4);
    return m.display === "Federico Dimarco" && /wing back/i.test(m.role) &&
      m.big_chances === 33 && m.big_chances === REF.big_chances;
  },

  "s23-three": () => {
    const m = row(3);
    return m.display === "Ángel Di María" && /Paris/.test(m.club) &&
      m.assists === 18 && m.big_chances === 31 && m.key_passes === 104;
  },

  // "ten more than De Bruyne managed" is arithmetic, so it is computed, not
  // trusted from the figures sitting next to it.
  "s24-two": () => {
    const m = row(2);
    return m.display === "Mesut Özil" && m.club === "Arsenal" &&
      m.key_passes === 147 && m.key_passes - REF.key_passes === 10 &&
      m.goals === 6 && PEAK.goals === 13 && m.goals < PEAK.goals;
  },

  "s25-one": () => {
    const m = row(1);
    return m.display === "Bruno Fernandes" && m.season === "2025/26" &&
      m.big_chances === 33 && m.key_passes === 137 && m.appearances === 35;
  },

  // "every one of those numbers is identical" -- so check identity across all
  // three, plus the appearances, plus that the assists are NOT identical, which
  // is the point of the next clause.
  "s25-one-b": () => {
    const m = row(1);
    return m.big_chances === REF.big_chances &&
      m.key_passes === REF.key_passes &&
      m.appearances === PEAK.appearances &&
      m.assists === 21 && REF.assists === 20 &&
      REC.broken_by.name === m.display;
  },

  "s30-career": () =>
    cleared(CAR) && CAR.de_bruyne.seasons === 14 &&
    CAR.de_bruyne.games === 458 && CAR.de_bruyne.assists === 164,

  // "one more season" and "three short" are both arithmetic on the stored row.
  "s30-dimaria": () =>
    CAR.closest.display === "Ángel Di María" &&
    CAR.closest.assists === 161 &&
    CAR.closest.seasons - CAR.de_bruyne.seasons === 1 &&
    CAR.de_bruyne.assists - CAR.closest.assists === 3,

  // The close makes two claims: one man produced the same season, one has built
  // almost the same career. They are different players, which is what makes the
  // sentence work -- so that is checked too.
  "s29-close": () => {
    const m = row(1);
    return m.big_chances === REF.big_chances && m.key_passes === REF.key_passes &&
      CAR.closest.display === "Ángel Di María" &&
      CAR.closest.display !== m.display;
  },
};

let failed = 0, checked = 0, editorial = 0;
for (const line of lines) {
  if (EDITORIAL.has(line.id)) { editorial++; continue; }
  const fn = CHECKS[line.id];
  if (!fn) {
    console.error(`MISSING CHECK  ${line.id}\n   "${line.vo}"`);
    failed++;
    continue;
  }
  let ok, err;
  try { ok = fn(); } catch (e) { ok = false; err = e.message; }
  checked++;
  if (!ok) {
    console.error(`FAILED  ${line.id}${err ? "  (" + err + ")" : ""}\n   "${line.vo}"`);
    failed++;
  }
}
const orphans = Object.keys(CHECKS).filter((id) => !lines.some((l) => l.id === id));
for (const id of orphans) {
  console.error(`ORPHAN CHECK  ${id} has no narration line`);
  failed++;
}
console.log(`\n${checked} checked, ${editorial} editorial, ${failed} problem(s).`);
process.exit(failed ? 1 : 0);
