// Pull the audited "purchase of players' registrations" cash-flow line out of
// each Manchester United 20-F, plus the proceeds from sales, and report the
// net per financial year.
//
//   node data/sec/extract-registrations.mjs
//
// Prints what it finds AND what it could not find, per filing. A year the
// parser cannot read is reported as unread, never as zero: a missing year
// silently treated as nil spend would understate the total and we would have
// no way to notice.
import fs from "node:fs";
import path from "node:path";

const DIR = "data/sec/cache";
if (!fs.existsSync(DIR)) {
  console.error(`No ${DIR}. Run data/sec/fetch-manu-20f.sh first.`);
  process.exit(2);
}

const strip = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, " ")
  .replace(/<style[\s\S]*?<\/style>/gi, " ")
  .replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;|&#160;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&#8217;|&rsquo;/g, "'")
  .replace(/\s+/g, " ");

// The accounts phrase it a few ways across years.
const BUY = /purchases? of players'? registrations?/i;
const SELL = /proceeds? from (?:the )?(?:sale|disposal) of players'? registrations?/i;
const NUM = /\(?\s*([\d,]+(?:\.\d+)?)\s*\)?/g;

const near = (text, re, window = 420) => {
  const m = text.match(re);
  if (!m) return null;
  const seg = text.slice(m.index + m[0].length, m.index + m[0].length + window);
  const nums = [...seg.matchAll(NUM)]
    .map((x) => ({ raw: x[0].trim(), value: Number(x[1].replace(/,/g, "")) }))
    .filter((x) => Number.isFinite(x.value) && x.value > 100);  // skip note refs
  return { phrase: m[0], context: seg.slice(0, 200), figures: nums.slice(0, 4) };
};

const files = fs.readdirSync(DIR).filter((f) => /^20F-.*\.htm$/.test(f)).sort();
if (!files.length) { console.error(`No 20-F files in ${DIR}.`); process.exit(2); }

const rows = [];
for (const f of files) {
  const year = f.match(/20F-(\d{4})/)[1];
  const text = strip(fs.readFileSync(path.join(DIR, f), "utf8"));
  const buy = near(text, BUY);
  const sell = near(text, SELL);
  rows.push({ filing: f, year, buy, sell });
}

console.log(`${rows.length} filings read from ${DIR}\n`);
for (const r of rows) {
  console.log(`--- filed ${r.year}  (${r.filing})`);
  for (const [label, hit] of [["purchases", r.buy], ["sales", r.sell]]) {
    if (!hit) { console.log(`    ${label.padEnd(10)} PHRASE NOT FOUND - read this filing by hand`); continue; }
    console.log(`    ${label.padEnd(10)} "${hit.phrase}" -> ${hit.figures.map((x) => x.raw).join("  |  ")}`);
    console.log(`               ...${hit.context.slice(0, 150)}`);
  }
}

console.log(`
NOTE ON READING THESE
A 20-F cash-flow statement shows three years side by side, so the figures after
each phrase are most recent first. Do NOT sum the first column across filings -
that double-counts. Take one year per filing, or take the three columns from the
newest filing and work backwards. The currency is stated in the statement header
and has been GBP thousands in past filings; confirm it per filing rather than
assuming. Nothing from this script goes on screen until a human has looked at
the statement it came from.`);
