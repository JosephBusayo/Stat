// SportsAPIPro adapter.
//
// Cache-first by design: the free tier allows 100 requests a day and historical
// figures never change, so every response is written to disk and re-read
// forever. Only an explicit --refresh goes back to the network.
//
// The API key is injected by this session's network proxy, so requests go
// through curl; Node's fetch does not honour the proxy and returns 401. The
// header value below is a deliberate placeholder.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";

const BASE = "https://api.sportsapipro.com/v2/football/api";
const CACHE = path.join(import.meta.dirname, "..", "cache");
const LEDGER = path.join(CACHE, "_ledger.json");

export const COMPETITIONS = {
  "ENG-Premier League": 17,
  "ESP-La Liga": 8,
  "ITA-Serie A": 23,
  "GER-Bundesliga": 35,
  "FRA-Ligue 1": 34,
  "UEFA-Champions League": 7,
};

const readLedger = () =>
  fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, "utf8"))
                        : { calls: [], remaining: null, resets: null };
const writeLedger = (l) => fs.writeFileSync(LEDGER, JSON.stringify(l, null, 2) + "\n");

const cachePath = (p) =>
  path.join(CACHE, crypto.createHash("sha1").update(p).digest("hex").slice(0, 16) + ".json");

/** One GET. Returns { data, cached, retrieved_at, endpoint }.
 *
 *  `cachedOnly` makes a miss throw instead of fetching. Analysis that sweeps
 *  every competition-season — pooling, shortlisting, typology — has no business
 *  spending quota, and a loop over 72 seasons can empty a 100-request day
 *  before anyone notices. Callers that only ever want cache pass it and handle
 *  the throw by skipping that season. */
export function get(endpoint, { refresh = false, cachedOnly = false } = {}) {
  fs.mkdirSync(CACHE, { recursive: true });
  const file = cachePath(endpoint);

  if (!refresh && fs.existsSync(file)) {
    const hit = JSON.parse(fs.readFileSync(file, "utf8"));
    return { ...hit, cached: true };
  }
  if (cachedOnly) throw new Error(`not cached, and cachedOnly was set: ${endpoint}`);

  const ledger = readLedger();
  if (!refresh && !windowExpired(ledger) &&
      ledger.remaining !== null && ledger.remaining <= 2) {
    throw new Error(
      `Rate limit nearly spent (${ledger.remaining} left, resets ${ledger.resets}). ` +
      `Nothing fetched. Run again after the reset, or work from cache.`);
  }

  // Unique per call: two runs sharing fixed temp names corrupt each other's
  // responses, which showed up as a JSON parse error mid-sweep.
  const tag = `${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
  const headersFile = path.join(CACHE, `.h-${tag}`);
  const bodyFile = path.join(CACHE, `.b-${tag}`);
  execFileSync("curl", ["-s", "-m", "90", `${BASE}${endpoint}`,
    "-H", "x-api-key: proxy-injected", "-D", headersFile, "-o", bodyFile]);

  const headers = fs.readFileSync(headersFile, "utf8");
  const status = Number((headers.match(/^HTTP\/[\d.]+ (\d+)/m) || [])[1] || 0);
  const remaining = Number((headers.match(/^x-ratelimit-remaining:\s*(\d+)/im) || [])[1] ?? NaN);
  const resets = (headers.match(/^x-ratelimit-reset:\s*(.+)$/im) || [])[1]?.trim() ?? null;

  const raw = fs.readFileSync(bodyFile, "utf8");
  fs.rmSync(headersFile, { force: true }); fs.rmSync(bodyFile, { force: true });

  if (status !== 200)
    throw new Error(`${endpoint} -> HTTP ${status}: ${raw.slice(0, 200)}`);

  let parsed;
  try { parsed = JSON.parse(raw); }
  catch { throw new Error(`${endpoint} -> response was not valid JSON (${raw.length} bytes). Not cached.`); }

  // A 200 can carry a refusal. This provider answers "Service busy, please
  // retry" with HTTP 200 and a success:false body, and the old code cached it
  // because it only checked the status and that the bytes parsed. A cached
  // refusal is worse than no cache at all: the endpoint then reads as a
  // permanent empty result, and a probe for a field concludes the provider
  // does not carry it. Test for an error key, and never write one to disk.
  const refusal = parsed && typeof parsed === "object" &&
    (parsed.success === false || parsed.error !== undefined);
  if (refusal) {
    fs.rmSync(file, { force: true }); // in case an earlier run cached one
    const why = parsed.error ?? parsed.code ?? "unspecified";
    throw new Error(
      `${endpoint} -> HTTP 200 carrying a refusal: ${why}` +
      `${parsed.retryable ? " (retryable)" : ""}. Not cached.`);
  }

  const record = {
    endpoint, retrieved_at: new Date().toISOString(),
    source: "SportsAPIPro", data: parsed,
  };
  fs.writeFileSync(file, JSON.stringify(record));

  ledger.calls.push({ endpoint, at: record.retrieved_at, remaining });
  if (!Number.isNaN(remaining)) ledger.remaining = remaining;
  if (resets) ledger.resets = resets;
  writeLedger(ledger);

  return { ...record, cached: false };
}

/** Has the allowance window the ledger describes already rolled over?
 *
 *  `remaining` is only ever learned from a response header, so after the reset
 *  time passes the stored value describes a window that no longer exists. With
 *  the guard reading it literally, a day that ended on "1 left" could never
 *  start again: the guard refused every call, and only a call could have
 *  corrected the figure. A deadlock that re-armed itself every single day.
 *
 *  The reset timestamp comes from the API itself, so trusting it to expire its
 *  own counter is not a guess. Past it, remaining is unknown rather than low,
 *  and the first real response replaces it. */
function windowExpired(ledger) {
  if (!ledger.resets) return false;
  const t = Date.parse(ledger.resets);
  return Number.isFinite(t) && Date.now() >= t;
}

export const quota = () => {
  const l = readLedger();
  const expired = windowExpired(l);
  // calls.length is every call ever made, which is not an allowance figure.
  // What matters is how many fall inside the window now in force.
  let since = expired ? Date.parse(l.resets)
                      : Date.parse(l.resets ?? "") - 24 * 3600 * 1000;
  // A key swap starts a fresh allowance mid-window, so calls made before it
  // were spent against a different account and must not be counted against
  // this one. Without this, a swap made at 98 calls reports "used 196 of 100".
  const lastSwap = l.key_swaps?.length
    ? Date.parse(l.key_swaps[l.key_swaps.length - 1].at) : NaN;
  if (Number.isFinite(lastSwap) && (!Number.isFinite(since) || lastSwap > since))
    since = lastSwap;
  const inWindow = Number.isFinite(since)
    ? l.calls.filter((c) => Date.parse(c.at) >= since).length
    : null;
  return {
    remaining: expired ? null : l.remaining,
    resets: l.resets,
    window_expired: expired,
    calls_this_window: inWindow,
    calls_all_time: l.calls.length,
    ...(expired ? { note: "stored remaining describes a window that has ended; the next call will refresh it" } : {}),
  };
};

export const seasons        = (tid, o)           => get(`/tournaments/${tid}/seasons`, o);
export const topPlayers     = (tid, sid, o)      => get(`/tournament/${tid}/season/${sid}/top-players`, o);
export const playerSeason   = (pid, tid, sid, o) => get(`/players/${pid}/tournament/${tid}/season/${sid}/statistics`, o);
export const player         = (pid, o)           => get(`/players/${pid}`, o);

/** Forget the stored allowance, because the key behind it has been replaced.
 *
 *  The daily rollover is handled by windowExpired, which trusts the API's own
 *  reset timestamp. A key swap is the other way the stored figure can go stale,
 *  and it has no timestamp to expire it: remaining sits at 2 against a window
 *  that has not ended, so the guard refuses every call even though the new key
 *  has a full allowance — and only a call could correct the figure. The same
 *  deadlock the reset logic was written to break, arriving by a different door.
 *
 *  Called when the key changes, never on a failure. A 401 or a 429 is not a new
 *  key, and clearing the counter to get past one would just spend the real
 *  allowance faster. */
export function keyReplaced(note = null) {
  const l = readLedger();
  const before = { remaining: l.remaining, resets: l.resets };
  l.remaining = null;
  l.resets = null;
  l.key_swaps = [...(l.key_swaps ?? []), { at: new Date().toISOString(), note, before }];
  writeLedger(l);
  return { cleared: before, swaps: l.key_swaps.length };
}
