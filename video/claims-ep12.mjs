// Episode 012, De Bruyne against Bruno Fernandes, proved against
// data/documented/kdb-bruno.json. Runs BEFORE recording.
//
// The spine of this episode is that two men six years apart produced the
// IDENTICAL creation numbers, so the checks assert equality rather than two
// separate values: if a future edit changes one and not the other, the whole
// point of the episode is gone and the sentence still reads fine.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("../data/documented/kdb-bruno.json", import.meta.url)));
const N = JSON.parse(fs.readFileSync(new URL("./narration-ep12.json", import.meta.url)));
const say = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[1]).join(" ")]));
const screen = Object.fromEntries(N.map((x) => [x.id, x.c.map((c) => c[2]).join(" ")]));
const all = N.map((x) => x.c.map((c) => `${c[1]} ${c[2]}`).join(" ")).join(" ");

const K = JSON.parse("{}");
const P = d.peak_seasons, I = d.the_identical_numbers, R = d.the_record,
      W = d.what_the_seasons_won, T = d.titles, Z = d.dominance_over_the_field;
const kdb = P.de_bruyne.stats, bru = P.fernandes.stats;
const v = (s, k) => s?.[k]?.value, rank = (s, k) => s?.[k]?.league_rank;

Object.assign(K, {
 "e-best": P.de_bruyne.season === "2019/20" && P.fernandes.season === "2025/26"
   && /twenty nineteen, twenty twenty/i.test(say["e-best"])
   && /twenty twenty five, twenty twenty six/i.test(say["e-best"]),

 // 20 EQUALLED, 21 BROKE. Both wordings are the published ones and the
 // distinction is the episode: say "broke" of De Bruyne and it is false.
 "f-assist": v(kdb, "assists") === 20 && v(bru, "assists") === 21
   && R.de_bruyne_20.value === 20 && R.fernandes_21.value === 21
   && /equalled/i.test(say["f-assist"]) && /henry/i.test(say["f-assist"])
   && /broke it/i.test(say["f-assist"])
   && !/de bruyne[^.]*broke/i.test(say["f-assist"]),

 // The identical beat. Equality is asserted, not two typed numbers.
 "g-same": v(kdb, "keyPasses") === v(bru, "keyPasses")
   && v(kdb, "bigChancesCreated") === v(bru, "bigChancesCreated")
   && v(kdb, "keyPasses") === 137 && v(kdb, "bigChancesCreated") === 33
   && I.key_passes.de_bruyne === I.key_passes.fernandes
   && I.big_chances_created.de_bruyne === I.big_chances_created.fernandes
   && I.appearances.de_bruyne === I.appearances.fernandes
   && rank(kdb, "keyPasses") === 1 && rank(bru, "keyPasses") === 1
   // The identity is the episode, so it is checked PER CUE, not across the
   // joined scene. Testing the scene let Bruno's 137 become 136 while De
   // Bruyne's cue still satisfied the regex: the check could not see its own
   // subject break. Same fault as episode 007's caption and episode 011's
   // sibling cue, found again by negative testing rather than by reading.
   && (() => {
     const c = Object.fromEntries(N.find((x) => x.id === "g-same").c.map((q) => [q[0], q[1]]));
     const n = /a hundred and thirty seven/i;
     return n.test(c.key) && n.test(c.bru)          // BOTH men, each in his own cue
       && /thirty three each/i.test(c.big)
       && /thirty five games each/i.test(c.app);
   })(),

 // Gap to second, read off the same cached lists.
 "h-clear": Z.assists_2019_20[0].value === 20 && Z.assists_2019_20[1].value === 13
   && Z.assists_2025_26[0].value === 21 && Z.assists_2025_26[1].value === 12
   && /second place managed thirteen/i.test(say["h-clear"])
   && /second place managed twelve/i.test(say["h-clear"]),

 // Open play 11 to 5. Stating 13 to 9 without the penalties misleads.
 "i-goals": v(kdb, "goals") === 13 && v(bru, "goals") === 9
   && v(kdb, "penaltyGoals") === 2 && v(bru, "penaltyGoals") === 4
   && v(kdb, "goals") - v(kdb, "penaltyGoals") === 11
   && v(bru, "goals") - v(bru, "penaltyGoals") === 5
   && /eleven to five/i.test(say["i-goals"])
   && /penalt/i.test(say["i-goals"]),

 "j-impact": v(kdb, "goalsAssistsSum") === 33 && v(bru, "goalsAssistsSum") === 30
   && rank(kdb, "rating") === 1 && rank(bru, "rating") === 1
   && /thirty three to thirty/i.test(say["j-impact"])
   && /match rating/i.test(say["j-impact"]),

 "k-twist": d.leading_the_league_for_assists.de_bruyne.times === 4
   && d.leading_the_league_for_assists.fernandes.times === 1
   && /four times/i.test(say["k-twist"]) && /once/i.test(say["k-twist"]),

 // Neither season won the league. Both halves are verbatim infobox facts.
 "m-paper": W.de_bruyne_2019_20.city_finished === "2nd"
   && W.fernandes_2025_26.champions === "Arsenal"
   && /liverpool were champions/i.test(say["m-paper"])
   && /arsenal won it/i.test(say["m-paper"])
   && /finished second/i.test(say["m-paper"]),

 "n-titles": T.de_bruyne_premier_league.count === 6
   && T.de_bruyne_premier_league.seasons.length === 6
   && T.fernandes_premier_league.count === 0
   && /six premier league titles/i.test(say["n-titles"])
   && /none/i.test(say["n-titles"]) && /twenty thirteen/i.test(say["n-titles"]),

 "h2-keypass": (() => { const G = Z._key_pass_gap;
   return G.de_bruyne_2019_20.second === 79 && G.fernandes_2025_26.second === 63
     && G.de_bruyne_2019_20.him === v(kdb, "keyPasses")
     && G.fernandes_2025_26.him === v(bru, "keyPasses")
     // the line claims this gap beats the assist gap, so prove it
     && G.de_bruyne_2019_20.gap > (Z.assists_2019_20[0].value - Z.assists_2019_20[1].value)
     && G.fernandes_2025_26.gap > (Z.assists_2025_26[0].value - Z.assists_2025_26[1].value)
     && /seventy nine/i.test(say["h2-keypass"]) && /sixty three/i.test(say["h2-keypass"])
     && /wider/i.test(say["h2-keypass"]); })(),

 // Bruno's dribble figure is NOT in the censored list, so only the bound is
 // sayable. A count would be invented, which is the whole reason the list
 // being capped at 50 matters.
 "i2-drib": (() => { const D = d.neither_was_a_dribbler;
   return D.de_bruyne_2019_20.league_rank === 45
     && D.de_bruyne_2019_20.league_rank === rank(kdb, "successfulDribbles")
     && D.fernandes_2025_26.in_top_50 === false
     && /forty fifth/i.test(say["i2-drib"])
     && /top fifty/i.test(say["i2-drib"])
     && !/bruno[^.]*\b(eighteen|seventeen|sixteen|fifteen)\b/i.test(say["i2-drib"]); })(),

 // The RANK is identical; the totals are not comparable. Say the rank.
 "j2-loose": (() => { const B = d.both_lost_the_ball;
   return B.de_bruyne_2019_20.league_rank === B.fernandes_2025_26.league_rank
     && B.de_bruyne_2019_20.league_rank === 5
     && B.de_bruyne_2019_20.league_rank === rank(kdb, "possessionLost")
     && B.fernandes_2025_26.league_rank === rank(bru, "possessionLost")
     && /fifth most/i.test(say["j2-loose"])
     && !/seven hundred|five hundred|\b713\b|\b594\b/i.test(say["j2-loose"]); })(),

 "b-frame": d.where_they_are_now.de_bruyne.age === 35
   && d.where_they_are_now.fernandes.age === 32
   && d.where_they_are_now.de_bruyne.club === "Napoli"
   && /thirty five/i.test(say["b-frame"]) && /thirty two/i.test(say["b-frame"]),
});

const EXTRA = {
 // The trap that would quietly rig the whole comparison.
 "expected goals and assists never reach the episode": () =>
   /expected (goals|assists)|\bxG\b|\bxA\b/i.test(all)
     ? "an expected figure is in the script; the provider only returns it for the newer season"
     : null,

 "the disputed Bundesliga assist total is never quoted": () =>
   /bundesliga|wolfsburg/i.test(all) ? "the Bundesliga assist figure is disputed three ways" : null,

 // NOT CLEARED figures that would look perfectly sayable.
 "no uncleared figure reaches the episode": () => {
   if (/seventy one points|\b71\b|third|\b3rd\b/i.test(all)) return "United's 2025/26 position is summary only";
   if (/six hundred and forty|two hundred and two|\b640\b|\b202\b/i.test(all)) return "Fernandes's career totals are summary only";
   if (/hundred and two league goals|\b102\b|eighty one points/i.test(all)) return "City's 2019/20 goals and points are summary only";
   // Possession-lost totals belong to seasons of different tempo, and Bruno's
   // dribble count is not in the censored list at all, so neither is sayable.
   if (/\b713\b|\b594\b/.test(all)) return "a possession lost total is on screen; only the rank is comparable";
   if (/\b48 dribbles|\b18 dribbles/i.test(all)) return "a dribble count is on screen";
   return null;
 },

 // Every number on screen must be one this file holds.
 "every on screen number is in the documented record": () => {
   const ok = new Set([20, 21, 13, 12, 9, 11, 5, 2, 4, 33, 30, 137, 35, 32, 6, 1, 2013, 79, 63, 45, 50]);
   for (const x of N) for (const [cid, , sub] of x.c) {
     // A season reads as two bare numbers to a digit scanner: 2019/20 gives
     // 2019 and 20, and 2025/26 gives 26, which is nobody's statistic. Same
     // shape as the spoken year that parsed as a sum on episode 011, so
     // normalise the notation away before counting anything.
     const scan = sub.replace(/\b(19|20)\d\d\s*\/\s*\d\d\b/g, " SEASON ")
                     .replace(/\b(19|20)\d\d\b/g, " YEAR ");
     for (const m of scan.matchAll(/\b(\d+)\b/g)) {
       const n = Number(m[1]);
       if (!ok.has(n)) return `${x.id}.${cid}: ${n}`;
     }
   }
   return null;
 },

 "a decimal is never read as nought": () => /\bnought\b/i.test(all) ? "say zero" : null,

 "a season is spoken in full, never as a bare pair of years": () => {
   for (const x of N) for (const [cid, vo] of x.c)
     if (/\btwenty (nineteen|twenty)[, ]+(twenty|nineteen)\b/i.test(vo) === false
         && /\b(19|20)\d\d\s*[\/]\s*\d\d\b/.test(vo)) return `${x.id}.${cid}`;
   return null;
 },

 "no dash of any kind reaches a caption": () => {
   for (const x of N) for (const [cid, , sub] of x.c)
     if (/[-\u2010-\u2015\u2212\u00B7]/.test(sub)) return `${x.id}.${cid}: ${sub}`;
   return null;
 },

 "every cue has a voice line and a caption": () => {
   for (const x of N) for (const [cid, vo, sub] of x.c)
     if (!vo?.trim() || !sub?.trim()) return `${x.id}.${cid}`;
   return null;
 },

 "the episode ends on the question and nothing follows it": () => {
   const last = N[N.length - 1];
   if (last.id !== "p-close") return "p-close is not last";
   const final = last.c[last.c.length - 1][1];
   return /what would you like me to make next\?$/i.test(final.trim()) ? null : `ends on: ${final}`;
 },

 // The verdict has to answer the question the hook asked, and the paper
 // answer and the watched answer must point at DIFFERENT men or the
 // episode 006 shape collapses into one flat conclusion.
 "the verdict splits the way the structure needs": () => {
   if (!/who was actually better/i.test(say["a-hook"])) return "the hook never asks the question";
   if (!/belongs to bruno/i.test(say["l-verdict"])) return "the paper verdict never names Bruno";
   if (!/record says bruno/i.test(say["o-last"])) return "the close never restates the record answer";
   if (!/watched de bruyne/i.test(say["o-last"])) return "the close never names the other side";
   return null;
 },
};

const EDITORIAL = ["a-hook", "c-title", "d-rules", "l-verdict", "o-last", "p-close"];
let bad = 0;
for (const { id } of N) {
  if (id in K) { if (!K[id]) { bad++; console.log("FAIL", id); } }
  else if (!EDITORIAL.includes(id)) { bad++; console.log("NO ENTRY", id); }
}
for (const [n, fn] of Object.entries(EXTRA)) { const w = fn(); if (w) { bad++; console.log("FAIL", n, "->", w); } }
console.log(`${Object.keys(K).length} claim lines and ${Object.keys(EXTRA).length} sourcing checks, ${bad} failures`);
process.exit(bad ? 1 : 0);
