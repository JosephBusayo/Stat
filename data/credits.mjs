// What is left on each metered account, in one place.
//
// Keys cannot be rotated automatically. The network proxy stores ONE credential
// per host and header — a single slot for api.sportsapipro.com/x-api-key and a
// single one for api.elevenlabs.io/xi-api-key — and injects it into outbound
// requests. The key never reaches this code, so there is nothing here to choose
// between. Switching means the owner pastes the next key into the credential
// form, which overwrites the slot.
//
// That makes "switch when the current one is spent" the only workable pattern,
// and it is also the one that wastes nothing: overwriting a slot does not
// destroy the old key's allowance, which stays with that account and can be
// spent later by pasting it back. The thing that wastes credit is swapping
// early, or swapping late and sitting blocked. So this command exists to answer
// one question precisely — how much is left on what is loaded right now.
//
// It costs one request against SportsAPIPro's own allowance only if asked to
// probe; by default the figure comes from the ledger, which was written by the
// headers of the last real call. ElevenLabs reports usage on an endpoint that
// does not count against the character quota.

import { execFileSync } from "node:child_process";
import { quota as sportsQuota } from "./providers/sportsapipro.mjs";

const curl = (url, header) => {
  const out = execFileSync("curl", ["-s", "-m", "30", url, "-H", header], { encoding: "utf8" });
  try { return JSON.parse(out); }
  catch { throw new Error(`not JSON (${out.slice(0, 120)})`); }
};

export function elevenlabs() {
  const d = curl("https://api.elevenlabs.io/v1/user/subscription", "xi-api-key: proxy-injected");
  if (!("character_limit" in d)) throw new Error(JSON.stringify(d).slice(0, 200));
  const used = d.character_count, limit = d.character_limit;
  return {
    provider: "ElevenLabs",
    tier: d.tier ?? null,
    used, limit, left: limit - used,
    resets: d.next_character_count_reset_unix
      ? new Date(d.next_character_count_reset_unix * 1000).toISOString() : null,
    unit: "characters",
  };
}

export function sportsapipro() {
  const q = sportsQuota();
  return {
    provider: "SportsAPIPro",
    used: q.calls_this_window, limit: 100,
    // null means the stored figure belongs to a window that has ended, or to a
    // key that has been replaced. Unknown is not zero and not full.
    left: q.remaining,
    resets: q.resets,
    window_expired: q.window_expired,
    unit: "requests",
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rows = [];
  for (const [name, fn] of [["SportsAPIPro", sportsapipro], ["ElevenLabs", elevenlabs]]) {
    try { rows.push(fn()); }
    catch (e) { rows.push({ provider: name, error: e.message }); }
  }
  for (const r of rows) {
    if (r.error) { console.log(`${r.provider.padEnd(14)} could not be read: ${r.error}`); continue; }
    const left = r.left === null ? "unknown" : `${r.left} ${r.unit}`;
    console.log(`${r.provider.padEnd(14)}${String(left).padEnd(22)}` +
      `used ${r.used ?? "?"} of ${r.limit}${r.resets ? `   resets ${r.resets}` : ""}`);
    if (r.left === null)
      console.log(`${"".padEnd(14)}(stored figure is stale — the next real call refreshes it)`);
  }
  console.log(`\nOne key per host is stored at a time. When one of these is spent,`);
  console.log(`paste the next into the credential form; for SportsAPIPro then run:`);
  console.log(`  node data/cli.mjs key-swapped`);
  console.log(`The spent key keeps its own reset schedule, so it can be pasted back later.`);
}
