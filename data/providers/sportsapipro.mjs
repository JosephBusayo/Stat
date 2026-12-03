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
  if (ledger.remaining !== null && ledger.remaining <= 2 && !refresh) {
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

export const quota = () => {
  const l = readLedger();
  return { remaining: l.remaining, resets: l.resets, calls_made: l.calls.length };
};

export const seasons        = (tid, o)           => get(`/tournaments/${tid}/seasons`, o);
export const topPlayers     = (tid, sid, o)      => get(`/tournament/${tid}/season/${sid}/top-players`, o);
export const playerSeason   = (pid, tid, sid, o) => get(`/players/${pid}/tournament/${tid}/season/${sid}/statistics`, o);
export const player         = (pid, o)           => get(`/players/${pid}`, o);
