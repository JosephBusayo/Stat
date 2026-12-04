// Every narration line that asserts something about the data, paired with a
// query that proves it.
//
// Three lines have shipped false, all from the same cause: prose written about
// a table from memory while the table sat one query away. None was a modelling
// error. The numbers on screen were right every time; the sentence describing
// them was not, and it read perfectly well on re-reading because it was
// plausible and everything around it checked out. See findings §30.
//
// So a claim about the data is no longer allowed to be prose. It is a function
// that returns { ok, got } and runs before recording — recording is the
// expensive step, and the one that makes an error permanent.
//
// Run:  node video/claims.mjs <narration.json> <profiles-or-rows.json>
// Exit: non-zero if any claim fails, or if a recorded line that looks like a
//       data claim has no entry here.

import fs from "node:fs";
import { ROLES, rankRoles, overall } from "../data/roles.mjs";
import { isCentreForward, POSITION_CALL } from "../data/positions.mjs";
import { careerWindow, metrics as roleMetrics } from "../data/typology.mjs";

/** Lines whose truth depends on the data. id -> (ctx) => { ok, got }
 *
 *  ctx = { lists, overallList, profiles, byPlayer }
 *
 *  Keep each one a direct question of the computed lists. A claim that needs a
 *  paragraph of setup to verify is a claim that should be reworded. */
export const CLAIMS = {
  // Rebuilt for the decade model. Entries are added as the script is written;
  // a line that makes a data claim and is missing from here fails the check.
};

/** Lines that assert nothing checkable — pure narration, framing, questions.
 *  Listing a line here is a decision that it carries no factual claim, so it
 *  has to be true of the line as written, not of what it was meant to say. */
export const EDITORIAL = new Set([]);

/** Words that mark a sentence as very likely a claim about the data. Used only
 *  to catch lines nobody classified — it over-flags, which is the point. */
const CLAIM_WORDS = /\b(only|most|best|highest|lowest|every|all four|three of|no one|nobody|first|top|more than|fewer|leads|tops|the one)\b/i;

/** Collected rows -> decade profiles, the same pooling the lists are built on. */
function poolToProfiles(rows) {
  const byPlayer = new Map();
  for (const r of rows) {
    if (!byPlayer.has(r.player_id)) byPlayer.set(r.player_id, []);
    byPlayer.get(r.player_id).push(r);
  }
  const out = [];
  for (const [id, rs] of byPlayer) {
    const career = careerWindow(rs, { from: 2015, to: 2026, leagueOnly: true });
    if (!career) continue;
    out.push({
      player: career.player, player_id: id, metrics: roleMetrics(career),
      goals: career.goals, assists: career.assists, minutes: career.minutes,
      seasons: career.seasons.slice().sort(),
    });
  }
  return out;
}

export function buildContext(rowsOrProfiles) {
  const raw = JSON.parse(fs.readFileSync(rowsOrProfiles, "utf8"));
  // Accept either computed profiles or the collected rows, so the check can run
  // straight off a collection without an intermediate build step.
  const profiles = raw[0]?.metrics ? raw : poolToProfiles(raw);
  const ranked = rankRoles(profiles);
  const lists = {};
  for (const role of Object.keys(ROLES)) {
    lists[role] = (ranked[role] ?? [])
      .filter((p) => isCentreForward(p.player));
  }
  return {
    profiles, lists,
    overallList: overall(ranked),
    byPlayer: new Map(profiles.map((p) => [p.player, p])),
  };
}

export function check(narrationFile, ctx) {
  const narration = JSON.parse(fs.readFileSync(narrationFile, "utf8"));
  const lines = Array.isArray(narration) ? narration : narration.lines;
  const failures = [], unchecked = [];

  for (const line of lines) {
    const claim = CLAIMS[line.id];
    if (claim) {
      let res;
      try { res = claim(ctx); } catch (e) { res = { ok: false, got: `threw: ${e.message}` }; }
      if (!res.ok) failures.push({ id: line.id, vo: line.vo, got: res.got });
      continue;
    }
    if (EDITORIAL.has(line.id)) continue;
    if (CLAIM_WORDS.test(line.vo)) unchecked.push({ id: line.id, vo: line.vo });
  }
  return { failures, unchecked, total: lines.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [narrationFile, profilesFile] = process.argv.slice(2);
  if (!narrationFile || !profilesFile) {
    console.error("usage: node video/claims.mjs <narration.json> <profiles.json>");
    process.exit(2);
  }
  const ctx = buildContext(profilesFile);
  const { failures, unchecked, total } = check(narrationFile, ctx);

  console.log(`${total} lines, ${Object.keys(CLAIMS).length} with a verifying query`);
  for (const f of failures) {
    console.log(`\nFAILED  ${f.id}`);
    console.log(`  says: ${f.vo}`);
    console.log(`  data: ${f.got}`);
  }
  for (const u of unchecked) {
    console.log(`\nUNVERIFIED  ${u.id}`);
    console.log(`  says: ${u.vo}`);
    console.log(`  add a query to CLAIMS, or list the id in EDITORIAL if it asserts nothing`);
  }
  if (failures.length || unchecked.length) {
    console.log(`\n${failures.length} false, ${unchecked.length} unverified — not safe to record`);
    process.exit(1);
  }
  console.log("\nevery data claim verified against the computed lists");
}
