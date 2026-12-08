#!/usr/bin/env node
// Data layer CLI. Every command is cache-first; nothing hits the network twice.
//
//   node data/cli.mjs quota
//   node data/cli.mjs seasons "ENG-Premier League"
//   node data/cli.mjs pool    "ENG-Premier League" 2019/20
//   node data/cli.mjs shortlist "ENG-Premier League" 2019/20 [limit]
//   node data/cli.mjs player  <playerId> "ENG-Premier League" 2019/20
//   node data/cli.mjs strikers [minGoals] [from] [to]
//   node data/cli.mjs plan-strikers <n> <seasonsEach> > plan.json
//   node data/cli.mjs collect <plan.json>
//   node data/cli.mjs type-strikers <rows.json>
//   node data/cli.mjs roles <rows.json> [topN]
//   node data/cli.mjs overall <rows.json> [topN]
//   node data/cli.mjs lists <rows.json> [topN]   # writes episodes/002-strikers/lists.json
//   node data/cli.mjs mentions <pool.rows.json> <mentions.rows.json> [topN]
//   node data/cli.mjs plan-named <seasonsEach> "Player Name" ... > plan.json
//   node data/cli.mjs mentions <pool.rows.json> <mentions.rows.json> [topN]

import fs from "node:fs";
import path from "node:path";
import * as api from "./providers/sportsapipro.mjs";
import { playerSeasonRow, per90 } from "./normalise.mjs";
import { poolFromTopPlayers, shortlistCreators } from "./pool.mjs";
import { strikerPool, peakSeasonPlan } from "./strikers.mjs";
import { typeStrikers, metrics as roleMetrics, combineSeasons, careerWindow, incompletePlayers } from "./typology.mjs";
import { rankRoles, ROLES, baseline as roleBaseline, overall } from "./roles.mjs";
import { isCentreForward, unclassified, positionReason, save, POSITIONS_FILE, CENTRE_FORWARD_CODES } from "./positions.mjs";
import { MIN_MINUTES_FOR_RATES } from "./normalise.mjs";
import { seasonStartYear } from "./season.mjs";

const OUT = path.join(import.meta.dirname, "rows");
const [cmd, ...args] = process.argv.slice(2);

const tid = (name) => {
  const id = api.COMPETITIONS[name];
  if (!id) throw new Error(`unknown competition "${name}". One of: ${Object.keys(api.COMPETITIONS).join(", ")}`);
  return id;
};

/** "2019/20" -> that competition's season id, from the cached seasons list. */
const sid = (compName, label) => {
  const t = tid(compName);
  const rec = api.seasons(t);
  const hit = (rec.data.seasons ?? []).find((s) => s.year === label || s.name.endsWith(label));
  if (!hit) throw new Error(`season "${label}" not found for ${compName}`);
  return { tid: t, sid: hit.id, seasonName: hit.name };
};

export const WINDOW = { from: 2015, to: 2026 };

/** Decade role profiles from a collected rows file.
 *
 *  One profile per player, covering his whole 2015/16 -> 2025/26 domestic
 *  league record pooled into a single aggregate: counting stats summed, every
 *  ratio recomputed from those totals, each rate divided by the minutes its own
 *  field was observed over.
 *
 *  This ranks strikers OF the decade rather than at their peak, which is the
 *  question the episode actually asks. It also means a player is measured on
 *  everything he did, so a run of thin seasons counts against him instead of
 *  being discarded by a best-three filter.
 *
 *  Domestic league only. Champions League coverage across this pool runs from
 *  ten seasons to none, so pooling it in would measure different players in
 *  different competitions and quietly reward whoever's club went deepest. */
const profilesFrom = (rowsFile) => {
  const rows = JSON.parse(fs.readFileSync(rowsFile, "utf8"));
  const byPlayer = new Map();
  for (const r of rows) {
    if (!byPlayer.has(r.player_id)) byPlayer.set(r.player_id, []);
    byPlayer.get(r.player_id).push(r);
  }

  // A HALF-COLLECTED PLAYER MUST NOT BE SCORED.
  //
  // A decade profile built from three of a player's ten seasons is still a
  // valid-looking profile: the rates are real, the z-scores compute, and the
  // list prints with him at the top. Mid-collection this produced Lukaku first
  // among target men on three seasons of ten, and nothing on screen would have
  // said so. The figures would each have been traceable to a source and the
  // ranking would still have been a fiction.
  //
  // So completeness is checked against the plan the rows were collected from,
  // and an incomplete player is withheld rather than ranked. Partial data is
  // not a smaller sample of the same thing; it is a different player.
  const planFile = rowsFile.replace(/\.rows\.json$/, ".json");
  let incomplete = [];
  if (planFile !== rowsFile && fs.existsSync(planFile)) {
    incomplete = incompletePlayers(rows, JSON.parse(fs.readFileSync(planFile, "utf8")));
    for (const p of incomplete) byPlayer.delete(p.player_id);
  }

  const profiles = [];
  profiles.incomplete = incomplete;
  for (const [id, rs] of byPlayer) {
    const career = careerWindow(rs, { ...WINDOW, leagueOnly: true });
    if (!career) continue;
    profiles.push({
      player: career.player, player_id: id,
      metrics: roleMetrics(career),
      goals: career.goals, assists: career.assists,
      minutes: career.minutes,
      seasons: career.seasons.slice().sort(),
      coverage: career.coverage,
    });
  }
  return profiles;
};

const printRole = (role, list, topN) => {
  const def = ROLES[role];
  console.log(`${role.toUpperCase()} — ${def.job}`);
  console.log(`  metrics, most important first:`);
  def.metrics.forEach((m, i) =>
    console.log(`    ${i + 1}. ${m.m.replace(/_per90$/, "/90").padEnd(32)}` +
                `${m.dir < 0 ? "lower" : "higher"}  ${m.why}`));
  console.log("");
  list.slice(0, Number(topN)).forEach((p, i) =>
    console.log(`    ${String(i + 1).padStart(2)}. ${p.player.padEnd(24)}${String(p.score).padStart(7)}` +
                (p.missing.length ? `   (missing: ${p.missing.join(",")})` : "")));
  console.log("");
};

const commands = {
  quota: () => console.log(JSON.stringify(api.quota(), null, 2)),

  seasons: ([comp]) => {
    const r = api.seasons(tid(comp));
    console.log(`${comp}: ${r.data.seasons.length} seasons${r.cached ? " (cached)" : ""}`);
    console.log(r.data.seasons.map((s) => s.year).join("  "));
  },

  pool: ([comp, season]) => {
    const { tid: t, sid: s, seasonName } = sid(comp, season);
    const rec = api.topPlayers(t, s);
    const pool = poolFromTopPlayers(rec, {
      competition: comp, competition_id: t, season, season_id: s });
    console.log(`${seasonName}: ${pool.length} distinct players${rec.cached ? " (cached)" : ""}`);
    const byPos = pool.reduce((a, p) => ((a[p.position ?? "?"] = (a[p.position ?? "?"] ?? 0) + 1), a), {});
    console.log("by position:", JSON.stringify(byPos));
  },

  shortlist: ([comp, season, limit = "20"]) => {
    const { tid: t, sid: s } = sid(comp, season);
    const rec = api.topPlayers(t, s);
    const pool = poolFromTopPlayers(rec, {
      competition: comp, competition_id: t, season, season_id: s });
    const list = shortlistCreators(pool, { limit: Number(limit) });
    console.log(`${comp} ${season} — top ${list.length} creators (no extra requests)\n`);
    for (const r of list)
      console.log(
        `${String(r._creator_score).padStart(6)}  ${r.player.padEnd(26)}` +
        `${String(r.club ?? "").padEnd(22)}` +
        `A:${String(r.ranked_in.assists ?? "-").padStart(3)} ` +
        `BC:${String(r.ranked_in.bigChancesCreated ?? "-").padStart(3)} ` +
        `KP:${String(r.ranked_in.keyPasses ?? "-").padStart(4)}`);
  },

  player: ([pid, comp, season]) => {
    const { tid: t, sid: s } = sid(comp, season);
    const rec = api.playerSeason(Number(pid), t, s);
    const row = playerSeasonRow(rec, {
      player_id: Number(pid), player: "(id " + pid + ")",
      competition: comp, competition_id: t, season, season_id: s });
    console.log(JSON.stringify(row, null, 2));
    if (row?.minutes) {
      console.log("\nper 90:", JSON.stringify({
        goals: per90(row, "goals"), assists: per90(row, "assists"),
        key_passes: per90(row, "key_passes"),
        big_chances_created: per90(row, "big_chances_created"),
      }));
    }
  },

  /** Candidate strikers from cache alone — no requests, ever.
   *
   *  A sum is printed bare only when every ranked season carried that field.
   *  Otherwise it prints as sum/have-of-of, because the pooled lists hold 50
   *  entries per category and a player outside one has no value rather than a
   *  zero. Those are floors, and nothing from this table goes on screen. */
  strikers: ([minGoals = "40", from = "2015", to = "2026"]) => {
    const { rows, comp_seasons, skipped, partial } = strikerPool({
      from: Number(from), to: Number(to), minGoals: Number(minGoals) });
    // a bare number is complete; "346*10/20" is a floor from 10 ranked seasons of 20
    const f = (o) => (o.complete ? String(o.sum)
                                 : `${o.sum}*${o.have}/${o.of}`).padStart(11);
    console.log(`${rows.length} players with >=${minGoals} ranked goals, ` +
                `from ${comp_seasons} cached competition-seasons (0 requests)`);
    if (skipped.length) console.log(`not cached, skipped: ${skipped.length}`);
    for (const x of partial) console.log(`excluded, season in progress: ${x}`);
    console.log("\nsns = competition-seasons in which the player ranked in a goals top 50.");
    console.log("* = floor: the sum covers only the seasons that ranked for THAT field.");
    console.log("Goals prints bare, but is also a floor against a real career: a season");
    console.log("below the top-50 cut contributes nothing and is not counted in sns.\n");
    console.log(`${"pos".padEnd(7)}${"sns".padStart(4)}${"goals".padStart(11)}` +
                `${"pens".padStart(11)}${"assists".padStart(11)}${"bigCh".padStart(11)}` +
                `${"keyPass".padStart(11)}  player`);
    for (const r of rows) {
      const pos = Object.entries(r.positions).sort((a,b)=>b[1]-a[1])
        .map(([k,v])=>`${k}:${v}`).join(",");
      console.log(
        pos.padEnd(7) + String(r.ranked_seasons).padStart(4) +
        f(r.goals) + f(r.penaltyGoals) + f(r.assists) +
        f(r.bigChancesCreated) + f(r.keyPasses) + "  " + r.player);
    }
  },

  /** A collect plan: the top n strikers by ranked goals, their best seasons
   *  each. One request per line, so the line count IS the quota cost. */
  // Collection plan for named players only — honourable mentions, or any late
  // addition. Separate from plan-strikers because these players are NOT joining
  // the ranking pool: they are scored against its frozen baseline, so the
  // published lists cannot be reordered by collecting them.
  "plan-named": ([each = "3", ...names]) => {
    // an optional YYYY-YYYY token widens the search window, which the historic
    // players need: strikerPool defaults to the deep-data decade and Drogba's
    // peak is not in it.
    let from = 2015, to = 2026;
    const win = names.findIndex((n) => /^\d{4}-\d{4}$/.test(n));
    if (win !== -1) {
      [from, to] = names[win].split("-").map(Number);
      names = names.filter((_, i) => i !== win);
    }
    if (!names.length) throw new Error('usage: plan-named <seasonsEach> [from-to] "Player Name" ...');
    const { rows } = strikerPool({ from, to, minGoals: 0 });
    const plan = [];
    for (const name of names) {
      const hits = rows.filter((r) => r.player === name);
      if (hits.length !== 1) {
        const near = rows.filter((r) => r.player.toLowerCase().includes(name.toLowerCase().split(" ").pop()));
        throw new Error(`"${name}" matched ${hits.length} players in the cached pool.` +
          (near.length ? ` Did you mean: ${near.map((r) => r.player).join(", ")}?` : ""));
      }
      const mine = peakSeasonPlan(hits[0], { count: Number(each) });
      const seasons = [...new Set(mine.map((x) => x.season))];
      console.error(`  ${name.padEnd(24)}${String(mine.length).padStart(3)} requests  ` +
        seasons.map((sn) => `${sn}:${mine.filter((x) => x.season === sn).length}`).join(" "));
      plan.push(...mine);
    }
    console.error(`\n${plan.length} player-season-competitions = ${plan.length} requests`);
    console.log(JSON.stringify(plan, null, 2));
  },

  // Tell the adapter the API key has been replaced, so it stops refusing calls
  // on an allowance that belonged to the old key.
  "key-swapped": ([...note]) => {
    const r = api.keyReplaced(note.join(" ") || null);
    console.log(`cleared stored allowance (was ${r.cleared.remaining} left, ` +
                `resets ${r.cleared.resets}); swap #${r.swaps}`);
    console.log("the next request will learn the new allowance from its response headers");
  },

  // Fetch /players/{id} for the pool and store positionsDetailed.
  //
  // One request per player, and the response never changes in a way that
  // matters, so it is cached forever like everything else. Reads from cache
  // first, so a re-run after the quota resets picks up where it stopped.
  "player-positions": ([n = "30", minGoals = "40"]) => {
    const { rows } = strikerPool({ from: WINDOW.from, to: WINDOW.to, minGoals: Number(minGoals) });
    const picked = rows.slice(0, Number(n));
    const out = { ...(fs.existsSync(POSITIONS_FILE)
      ? JSON.parse(fs.readFileSync(POSITIONS_FILE, "utf8")) : {}) };

    const store = (r, rec) => {
      const p = rec.data?.data?.player ?? rec.data?.data ?? rec.data;
      out[r.player] = {
        player: r.player, player_id: r.player_id,
        position: p.position ?? null,
        positionsDetailed: p.positionsDetailed ?? null,
        retrieved_at: rec.retrieved_at,
      };
      save(out);   // after each one, so a stop mid-run loses nothing
    };

    // Cache first, for every player, before anything is fetched. Two passes
    // rather than one because the quota guard throws on the first uncached
    // player, and a single loop would then never reach the cached ones behind
    // it — the run would report nothing held when it holds plenty.
    let fromCache = 0;
    for (const r of picked) {
      if (out[r.player]) { fromCache++; continue; }
      try { store(r, api.player(r.player_id, { cachedOnly: true })); fromCache++; }
      catch { /* not cached; the fetch pass will try */ }
    }

    let fetched = 0, stopped = null;
    for (const r of picked) {
      if (out[r.player]) continue;
      try { store(r, api.player(r.player_id)); fetched++; }
      catch (e) { stopped = `${r.player}: ${e.message}`; break; }
    }

    for (const r of picked) {
      const rec = out[r.player];
      if (!rec) { console.log(`  ${r.player.padEnd(26)}(not fetched)`); continue; }
      const codes = rec.positionsDetailed ?? [];
      const cf = codes.some((c) => CENTRE_FORWARD_CODES.has(c));
      console.log(`  ${r.player.padEnd(26)}${rec.position ?? "?"}  ` +
        `${codes.join("/").padEnd(14)}${cf ? "striker" : "HELD OUT"}`);
    }
    const missing = picked.filter((r) => !out[r.player]).length;
    console.log(`\n${fetched} fetched, ${fromCache} already held, ${missing} still missing`);
    if (stopped) console.log(`stopped at ${stopped}`);
  },

  // Every domestic-league season in the window for the top n of the pool. This
  // is the collection the decade model needs: no best-three filter, because the
  // profile is the whole decade, and no Champions League, because its coverage
  // across the pool runs from ten seasons to none.
  //
  // Writes the plan to a file rather than stdout so collection can resume in a
  // later session — it spans more than one day of the provider's quota.
  "plan-decade": ([n = "30", minGoals = "40", out = "data/rows/plan-decade.json"]) => {
    const { rows } = strikerPool({ from: WINDOW.from, to: WINDOW.to, minGoals: Number(minGoals) });
    const picked = rows.slice(0, Number(n));
    const plan = picked
      .flatMap((r) => peakSeasonPlan(r, { count: 99 }))
      .filter((x) => !/Champions/.test(x.competition));

    const done = new Set();
    for (const f of fs.readdirSync("data/rows").filter((f) => f.endsWith(".rows.json")))
      for (const r of JSON.parse(fs.readFileSync(`data/rows/${f}`, "utf8")))
        done.add(`${r.player_id}|${r.season}|${r.competition}`);
    const key = (x) => `${x.player_id}|${x.season}|${x.competition}`;
    const todo = plan.filter((x) => !done.has(key(x)));

    for (const r of picked) {
      const mine = plan.filter((x) => x.player_id === r.player_id);
      const left = mine.filter((x) => !done.has(key(x))).length;
      console.error(`  ${r.player.padEnd(26)}${String(mine.length).padStart(3)} seasons  ` +
        `${String(left).padStart(3)} still to fetch`);
    }
    console.error(`\n${plan.length} player-seasons in the window, ` +
      `${plan.length - todo.length} already cached, ${todo.length} to fetch ` +
      `= ${Math.ceil(todo.length / 100)} day(s) of quota`);
    fs.writeFileSync(out, JSON.stringify(plan, null, 2) + "\n");
    console.error(`plan written to ${out} (full plan; collect skips what is cached)`);
  },

  "plan-strikers": ([n = "15", each = "3", minGoals = "40"]) => {
    const { rows } = strikerPool({ minGoals: Number(minGoals) });
    const picked = rows.slice(0, Number(n));
    const plan = picked.flatMap((r) => peakSeasonPlan(r, { count: Number(each) }));
    for (const r of picked) {
      const mine = plan.filter((x) => x.player_id === r.player_id);
      const seasons = [...new Set(mine.map((x) => x.season))];
      console.error(`  ${r.player.padEnd(24)}${String(mine.length).padStart(3)} requests  ` +
        seasons.map((sn) => `${sn}:${mine.filter((x) => x.season === sn).length}`).join(" "));
    }
    console.error(`\n${plan.length} player-season-competitions = ${plan.length} requests`);
    console.log(JSON.stringify(plan, null, 2));
  },

  /** Pull top-players for every competition-season in a range, stopping
   *  cleanly before the daily limit. Re-run after the reset to continue —
   *  everything already fetched is cached. */
  sweep: ([from = "2015", to = "2026"]) => {
    const lo = Number(from), hi = Number(to);
    let fetched = 0, cached = 0, stopped = null;
    const got = [];
    outer:
    for (const [comp, t] of Object.entries(api.COMPETITIONS)) {
      let list;
      try { list = api.seasons(t).data.seasons ?? []; }
      catch (e) { stopped = e.message; break; }
      for (const s of list) {
        const start = seasonStartYear(s.year);
        if (start === null || start < lo || start > hi) continue;
        try {
          const rec = api.topPlayers(t, s.id);
          rec.cached ? cached++ : fetched++;
          const pool = poolFromTopPlayers(rec, {
            competition: comp, competition_id: t, season: s.year, season_id: s.id });
          const detailed = pool.some((p) => p.ranked_in.keyPasses !== undefined);
          got.push({ comp, season: s.year, players: pool.length, detailed });
        } catch (e) { stopped = e.message; break outer; }
      }
    }
    for (const g of got)
      console.log(`${g.comp.padEnd(24)}${g.season}  ${String(g.players).padStart(4)} players  ${g.detailed ? "detailed" : "basic only"}`);
    console.log(`\n${got.length} competition-seasons (${cached} cached, ${fetched} fetched)`);
    console.log("quota:", JSON.stringify(api.quota()));
    if (stopped) console.log(`\nstopped early: ${stopped}\nRe-run after the reset; cached work is kept.`);
  },

  /** Role leaderboards: five ranked metrics per role. A player can lead one
   *  role and place well in another, which is a fact about him rather than a
   *  filing error. */
  // Scores EVERY player in the pool, then publishes centre-forwards only.
  //
  // The two steps are deliberately separate. Scoring everyone first is what
  // makes the exclusions defensible: it is the difference between "a winger is
  // not eligible" and "Salah would have placed second here, and here is why he
  // is not on the list". The second is the episode's honourable-mentions
  // segment, and it only exists if the held-out players are measured too.
  roles: ([rowsFile, topN = "5"]) => {
    const profiles = profilesFrom(rowsFile);

    const missing = unclassified(profiles.map((p) => p.player));
    if (missing.length)
      throw new Error(`no position profile for: ${missing.join(", ")}\n  run: node data/cli.mjs player-positions`);

    const ranked = rankRoles(profiles);
    const cf = profiles.filter((p) => isCentreForward(p.player));
    console.log(`${profiles.length} forwards scored, ${cf.length} centre-forwards listed`);
    if (profiles.incomplete?.length) {
      console.log(`\n  *** PROVISIONAL — ${profiles.incomplete.length} player(s) withheld, ` +
                  `collection unfinished. NOT FOR PUBLICATION. ***`);
      for (const p of profiles.incomplete)
        console.log(`      ${p.player.padEnd(26)}${p.have}/${p.of} seasons`);
      console.log(`      finish: node data/cli.mjs collect data/rows/plan-decade.json`);
    }
    console.log("");

    for (const [role, list] of Object.entries(ranked)) {
      printRole(role, list.filter((p) => isCentreForward(p.player)), topN);

      // Anyone held out who would have made this list, with where he'd have been.
      const heldOut = list
        .map((p, i) => ({ ...p, wouldBe: i + 1 }))
        .filter((p) => !isCentreForward(p.player) && p.wouldBe <= Number(topN));
      for (const p of heldOut)
        console.log(`     -- ${p.player} would have been ${p.wouldBe} (${p.score}): ` +
                    `${positionReason(p.player)}`);
      if (heldOut.length) console.log("");
    }
  },

  overall: ([rowsFile, topN = "5"]) => {
    const profiles = profilesFrom(rowsFile);
    const ranked = rankRoles(profiles);
    const { ranked: full, unscored } = overall(ranked);
    // Same split as the role lists: everyone is scored, centre-forwards are
    // listed, and anyone held out who would have placed is named underneath.
    const list = full.filter((p) => isCentreForward(p.player));
    const heldOut = full
      .map((p, i) => ({ ...p, wouldBe: i + 1 }))
      .filter((p) => !isCentreForward(p.player) && p.wouldBe <= Number(topN));
    const roles = Object.keys(ranked);
    const g = new Map(profiles.map((p) => [p.player, p]));
    console.log(`Closest to doing all four jobs — mean of the four role scores`);
    console.log(`(not a ranking of who is best; see model/methodology.md)`);
    if (profiles.incomplete?.length)
      console.log(`\n  *** PROVISIONAL — ${profiles.incomplete.length} player(s) withheld, ` +
                  `collection unfinished. NOT FOR PUBLICATION. ***`);
    console.log("");
    console.log("    ".padEnd(8) + "player".padEnd(24) + "overall" +
                roles.map((r) => r.split(" ")[0].slice(0, 8).padStart(10)).join("") + "    goals");
    list.slice(0, Number(topN)).forEach((p, i) => {
      const prof = g.get(p.player);
      console.log(`    ${String(i + 1).padStart(2)}. ${p.player.padEnd(24)}${String(p.score).padStart(7)}` +
        roles.map((r) => String(p.scores[r]).padStart(10)).join("") +
        `   ${String(prof.goals).padStart(4)}G ${String(prof.assists).padStart(3)}A`);
    });
    for (const p of heldOut)
      console.log(`     -- ${p.player} would have been ${p.wouldBe} (${p.score}): ` +
                  `${positionReason(p.player)}`);
    if (unscored.length) {
      console.log(`\nnot scored overall (missing a role):`);
      for (const p of unscored) console.log(`    ${p.player.padEnd(24)}missing ${p.missing.join(", ")}`);
    }
  },

  // Honourable mentions: players scored against the ranking pool's FROZEN
  // baseline, so collecting them cannot reorder the published lists. Prints
  // where each would have placed, and fails loudly if one of them actually
  // belongs inside a list — which would be a finding, not a nuisance.
  mentions: ([poolFile, mentionsFile, topN = "6"]) => {
    const pool = profilesFrom(poolFile);
    const extra = profilesFrom(mentionsFile);
    const base = roleBaseline(pool);
    const ranked = rankRoles(pool);
    const scored = rankRoles(extra, { against: base });
    const n = Number(topN);

    console.log(`${pool.length} ranked, ${extra.length} honourable mentions scored on the ranked set's scale`);
    console.log(`(z-scores use the ${pool.length}-player baseline, so these lists are unchanged)\n`);

    const breaches = [];
    for (const [role, list] of Object.entries(scored)) {
      const cut = ranked[role][n - 1];
      console.log(`${role.toUpperCase()}  (#${n} of the ranked set = ${cut ? cut.player + " " + cut.score : "—"})`);
      for (const p of list) {
        const inside = cut && p.score > cut.score;
        const place = ranked[role].filter((q) => q.score > p.score).length + 1;
        console.log(`    ${p.player.padEnd(22)}${String(p.score).padStart(7)}   would place #${place}` +
                    (inside ? "   <-- INSIDE THE TOP " + n : ""));
        if (inside) breaches.push(`${p.player} would be #${place} ${role}`);
      }
      console.log("");
    }
    for (const p of extra) {
      console.log(`  ${p.player.padEnd(22)}${String(p.goals).padStart(4)}G ${String(p.assists).padStart(3)}A` +
                  `   peak seasons ${p.seasons.join(", ")}`);
    }
    if (breaches.length) {
      console.log(`\nNOT honourable mentions:\n  ${breaches.join("\n  ")}`);
      console.log(`A mention has to be outside every list. Pick again, or widen the lists.`);
      process.exitCode = 1;
    } else {
      console.log(`\nAll ${extra.length} fall outside every top ${n}: usable as honourable mentions.`);
    }
  },

  /** Emit episodes/002-strikers/lists.json from the model, so the report and
   *  the video read numbers nothing hand-edited. Centre-forwards are listed;
   *  anyone held out by position is recorded with where he would have placed,
   *  so the exclusion travels with the data rather than living in prose. */
  lists: ([rowsFile, topN = "5"]) => {
    const n = Number(topN);
    const profiles = profilesFrom(rowsFile);
    const missing = unclassified(profiles.map((p) => p.player));
    if (missing.length)
      throw new Error(`no position profile for: ${missing.join(", ")}`);
    if (profiles.incomplete?.length)
      throw new Error(`collection unfinished: ${profiles.incomplete.length} player(s) withheld — ` +
                      `lists.json must not be written from a partial pool`);

    const by = new Map(profiles.map((p) => [p.player, p]));
    const ranked = rankRoles(profiles);
    const entry = (p, rank) => ({
      rank, player: p.player, score: p.score,
      goals: by.get(p.player).goals, assists: by.get(p.player).assists,
      minutes: by.get(p.player).minutes,
      seasons: by.get(p.player).seasons,
      terms: p.terms.map((t) => ({ m: t.m, z: Math.round(t.z * 100) / 100, raw: by.get(p.player).metrics[t.m] })),
    });

    const lists = {}, heldOut = {};
    for (const [role, all] of Object.entries(ranked)) {
      lists[role] = all.filter((p) => isCentreForward(p.player)).slice(0, n)
        .map((p, i) => entry(p, i + 1));
      heldOut[role] = all.map((p, i) => ({ p, wouldBe: i + 1 }))
        .filter(({ p, wouldBe }) => !isCentreForward(p.player) && wouldBe <= n)
        .map(({ p, wouldBe }) => ({ ...entry(p, wouldBe), reason: positionReason(p.player) }));
    }

    const { ranked: full, unscored } = overall(ranked);
    const ov = full.filter((p) => isCentreForward(p.player)).slice(0, n).map((p, i) => ({
      rank: i + 1, player: p.player, score: p.score, scores: p.scores,
      goals: by.get(p.player).goals, assists: by.get(p.player).assists,
    }));
    const ovHeldOut = full.map((p, i) => ({ p, wouldBe: i + 1 }))
      .filter(({ p, wouldBe }) => !isCentreForward(p.player) && wouldBe <= n)
      .map(({ p, wouldBe }) => ({ player: p.player, wouldBe, score: p.score, reason: positionReason(p.player) }));

    // Each listed player's single best placing, which is how the video decides
    // what to call him when he appears in more than one list.
    const best = {};
    for (const [role, list] of Object.entries(lists))
      for (const e of list) {
        if (!best[e.player] || e.rank < best[e.player].best)
          best[e.player] = { best: e.rank, role, goals: e.goals, assists: e.assists, seasons: e.seasons };
      }

    const out = {
      model: "decade", window: "2015/16-2025/26", competitions: "domestic league only",
      pool: profiles.length, centre_forwards: profiles.filter((p) => isCentreForward(p.player)).length,
      topN: n, generated: new Date().toISOString().slice(0, 10),
      lists, held_out: heldOut, best, overall: ov,
      overall_held_out: ovHeldOut,
      overall_unscored: unscored.map((p) => ({ player: p.player, missing: p.missing })),
    };
    fs.writeFileSync("episodes/002-strikers/lists.json", JSON.stringify(out, null, 1) + "\n");
    console.log(`wrote episodes/002-strikers/lists.json — ${profiles.length} scored, ` +
                `${out.centre_forwards} centre-forwards, top ${n} per role`);
  },

  /** Apply the pre-registered typology to collected rows. The rule is in
   *  model/methodology.md and nothing here tunes it. */
  "type-strikers": ([rowsFile]) => {
    const rows = JSON.parse(fs.readFileSync(rowsFile, "utf8"));
    const byPlayer = new Map();
    for (const r of rows) {
      if (!byPlayer.has(r.player_id))
        byPlayer.set(r.player_id, { player: r.player, player_id: r.player_id, rows: [] });
      byPlayer.get(r.player_id).rows.push(r);
    }
    const typed = typeStrikers([...byPlayer.values()]);
    console.log(`${typed.length} players typed, relative to each other\n`);
    console.log(`${"player".padEnd(24)}${"primary".padEnd(19)}${"score".padStart(7)}` +
                `   ${"second".padEnd(19)}${"margin".padStart(7)}  notes`);
    for (const p of typed) {
      const notes = [
        p.straddle ? `STRADDLE (${p.second})` : "",
        p.no_clear_type ? "NO CLEAR TYPE" : "",
      ].filter(Boolean).join(" · ");
      console.log(
        p.player.padEnd(24) + (p.primary ?? "-").padEnd(19) +
        String(p.primary_score).padStart(7) + "   " +
        (p.second ?? "-").padEnd(19) + String(p.margin).padStart(7) + "  " + notes);
    }
    const holes = typed.flatMap((p) => Object.entries(p.types)
      .filter(([, t]) => t.score === null)
      .map(([n, t]) => `${p.player}: ${n} not scored (${
        t.missing_required.length ? "missing " + t.missing_required.join(",") : "too few terms"})`));
    if (holes.length) { console.log("\nunscored types:"); for (const h of holes) console.log("  " + h); }
    console.log("\nseasons used per player:");
    for (const p of typed) console.log(`  ${p.player.padEnd(24)}${p.seasons_used.join(", ")}`);
  },

  /** Work a plan file of {player_id, player, competition, season} through the
   *  API, stopping cleanly before the daily limit is spent. Re-run after the
   *  reset and it picks up where it left off, because everything is cached. */
  collect: ([planFile]) => {
    const plan = JSON.parse(fs.readFileSync(planFile, "utf8"));
    fs.mkdirSync(OUT, { recursive: true });
    const rows = []; let fetched = 0, cached = 0, stopped = null;
    const failed = [];
    for (const item of plan) {
      try {
        const { tid: t, sid: s } = sid(item.competition, item.season);
        const rec = api.playerSeason(item.player_id, t, s);
        rec.cached ? cached++ : fetched++;
        const row = playerSeasonRow(rec, { ...item, competition_id: t, season_id: s });
        if (row) rows.push(row);
      } catch (e) {
        // Running out of allowance is the end of the run; one bad item is not.
        // A plan spanning several days of quota should not be stoppable by a
        // single season the provider happens not to hold — that would silently
        // truncate every later player and look like a finished collection.
        if (/Rate limit|rate.?limit|429/i.test(e.message)) { stopped = e.message; break; }
        failed.push({ item: `${item.player} ${item.season} ${item.competition}`, why: e.message });
      }
    }
    const file = path.join(OUT, path.basename(planFile).replace(/\.json$/, "") + ".rows.json");
    fs.writeFileSync(file, JSON.stringify(rows, null, 2) + "\n");
    console.log(`${rows.length} rows (${cached} cached, ${fetched} fetched) -> ${file}`);
    console.log(`${plan.length - rows.length - failed.length} of ${plan.length} still to fetch`);
    console.log("quota:", JSON.stringify(api.quota()));
    if (failed.length) {
      console.log(`\n${failed.length} item(s) the provider would not serve:`);
      for (const f of failed.slice(0, 10)) console.log(`  ${f.item} — ${f.why}`);
      if (failed.length > 10) console.log(`  ...and ${failed.length - 10} more`);
    }
    if (stopped) console.log(`\nallowance spent, run again after the reset or swap keys: ${stopped}`);
  },
};

if (!commands[cmd]) {
  console.log(fs.readFileSync(new URL(import.meta.url)).toString()
    .split("\n").slice(1, 14).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
  process.exit(1);
}
commands[cmd](args);
