// node --test data/positions.test.mjs
//
// The position filter decides who appears in a published list, so the two ways
// it can fail quietly are both worth a test:
//
//   - falling back to the single `position` letter, which is F for both Messi
//     and Sterling and so cannot separate them;
//   - defaulting a player whose profile was never fetched, which either puts a
//     winger in a strikers list or deletes a striker from one.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/** A fresh module instance reading a positions file we control. The module
 *  memoises its load, so each case gets its own import. */
async function withPositions(records, fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "positions-"));
  const real = path.join(import.meta.dirname, "rows", "positions.json");
  const backup = fs.existsSync(real) ? fs.readFileSync(real, "utf8") : null;
  fs.mkdirSync(path.dirname(real), { recursive: true });
  fs.writeFileSync(real, JSON.stringify(records, null, 2));
  try {
    const mod = await import(`./positions.mjs?t=${Date.now()}${Math.random()}`);
    await fn(mod);
  } finally {
    if (backup === null) fs.rmSync(real, { force: true });
    else fs.writeFileSync(real, backup);
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const MESSI = { player: "Lionel Messi", position: "F", positionsDetailed: ["ST", "RW", "AM"] };
const STERLING = { player: "Raheem Sterling", position: "F", positionsDetailed: ["LW", "RW"] };
const SALAH = { player: "Mohamed Salah", position: "M", positionsDetailed: ["RW", "ST"] };
const DEEP = { player: "Someone Deeper", position: "M", positionsDetailed: ["AM", "MC"] };
const PURE_CF = { player: "A Nine", position: "F", positionsDetailed: ["CF"] };

test("ST anywhere in the list counts, not only first", async () => {
  await withPositions({ "Lionel Messi": MESSI, "Mohamed Salah": SALAH }, (m) => {
    assert.equal(m.isCentreForward("Lionel Messi"), true);
    // Salah is RW first and ST second. The order carries no documented meaning,
    // so second place still counts — if this flips, the rule has quietly become
    // "primary position", which is a different and undocumented claim.
    assert.equal(m.isCentreForward("Mohamed Salah"), true);
  });
});

test("CF counts as well as ST", async () => {
  await withPositions({ "A Nine": PURE_CF }, (m) => {
    assert.equal(m.isCentreForward("A Nine"), true);
  });
});

test("the single position letter never decides anything", async () => {
  await withPositions({ "Raheem Sterling": STERLING, "Someone Deeper": DEEP }, (m) => {
    // Both of these would be wrong if the letter were consulted: Sterling is F
    // and is not a striker; Salah above is M and is one.
    assert.equal(m.isCentreForward("Raheem Sterling"), false);
    assert.equal(m.isCentreForward("Someone Deeper"), false);
  });
});

test("a player with no profile throws instead of defaulting", async () => {
  await withPositions({ "Lionel Messi": MESSI }, (m) => {
    assert.throws(() => m.isCentreForward("Erling Haaland"), /no position profile/);
    assert.deepEqual(m.unclassified(["Lionel Messi", "Erling Haaland"]), ["Erling Haaland"]);
  });
});

test("an empty or missing code list is not a striker, and does not throw", async () => {
  await withPositions({
    "Blank": { player: "Blank", position: "F", positionsDetailed: [] },
    "Null": { player: "Null", position: "F", positionsDetailed: null },
  }, (m) => {
    assert.equal(m.isCentreForward("Blank"), false);
    assert.equal(m.isCentreForward("Null"), false);
  });
});

test("the held-out reason names the positions the provider gave", async () => {
  await withPositions({ "Raheem Sterling": STERLING }, (m) => {
    assert.equal(m.positionReason("Raheem Sterling"),
      "Listed as left winger and right winger — not a striker.");
  });
});
