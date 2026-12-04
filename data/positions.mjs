// Who is a centre-forward — from the provider, not from us.
//
// This file used to hold an editorial judgement per player. It no longer does,
// and that is a straight improvement: it was the only place in the pipeline
// where a list depended on an opinion.
//
// The replacement is a real field. `/players/{id}` returns `positionsDetailed`,
// an ordered list of position codes:
//
//   Messi     position F   positionsDetailed ["ST","RW","AM"]
//   Sterling  position F   positionsDetailed ["LW","RW"]
//
// The single `position` letter cannot tell those two apart — both are F — which
// is why relying on it would have put a winger in a strikers list. The detailed
// codes separate them cleanly and from the source.
//
// THE RULE: a player is a centre-forward if `positionsDetailed` contains ST or
// CF. Not whether it is listed first, and not weighted — the provider gives an
// order but documents no meaning for it, so reading significance into first
// place would be our inference dressed as their data. Containing ST is a claim
// the field actually makes.
//
// Messi contains ST, so he is on the lists. Sterling does not, so he is not.
//
// A player with no cached profile is an ERROR, never a default. Assuming either
// answer for a missing lookup is how a winger ends up in a strikers list, or a
// striker silently vanishes from one.

import fs from "node:fs";
import path from "node:path";

const FILE = path.join(import.meta.dirname, "rows", "positions.json");

/** Codes that mean "leads the line". */
export const CENTRE_FORWARD_CODES = new Set(["ST", "CF"]);

/** Human-readable names, for the on-screen reason when a player is held out. */
export const CODE_NAMES = {
  ST: "striker", CF: "centre-forward",
  LW: "left winger", RW: "right winger",
  AM: "attacking midfielder", MC: "central midfielder",
  ML: "left midfielder", MR: "right midfielder",
  DM: "defensive midfielder", M: "midfielder",
  DL: "left back", DR: "right back", DC: "centre back",
  GK: "goalkeeper",
};

let cache = null;
function load() {
  if (cache) return cache;
  cache = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
  return cache;
}

/** The provider's record for a player, by name. */
export function positionRecord(player) {
  const byName = load();
  return byName[player] ?? null;
}

export function detailedPositions(player) {
  return positionRecord(player)?.positionsDetailed ?? null;
}

/** True if the provider lists this player as a striker or centre-forward.
 *  Throws for a player whose profile has not been fetched — a missing lookup is
 *  a gap to fill, not an answer. */
export function isCentreForward(player) {
  const rec = positionRecord(player);
  if (!rec) throw new Error(
    `no position profile for "${player}" — run: node data/cli.mjs player-positions`);
  const codes = rec.positionsDetailed ?? [];
  return codes.some((c) => CENTRE_FORWARD_CODES.has(c));
}

/** Why a held-out player is held out, in words, built from the codes the
 *  provider gave. Read on screen, so it has to stand on its own. */
export function positionReason(player) {
  const codes = detailedPositions(player) ?? [];
  if (!codes.length) return null;
  const names = codes.map((c) => CODE_NAMES[c] ?? c);
  const listed = names.length === 1 ? names[0]
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return `Listed as ${listed} — not a striker.`;
}

/** Players with no profile cached. Must be empty before any list is published. */
export function unclassified(players) {
  const byName = load();
  return players.filter((p) => !byName[p]);
}

export function save(records) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(records, null, 2) + "\n");
  cache = records;
}

export { FILE as POSITIONS_FILE };
