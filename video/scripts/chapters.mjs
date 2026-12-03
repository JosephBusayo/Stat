// YouTube chapter markers, derived from the same timing data the renderer and
// the subtitle generator use. Typing timestamps by hand is how they drift.
//
//   node scripts/chapters.mjs            # print the block for the description
//   node scripts/chapters.mjs --check    # validate only, exit non-zero on failure
//
// Chapter titles are indexed by search, so they are written as things a person
// would actually type - player names and seasons, not "Part 3".
//
// YouTube's rules, all enforced below:
//   - the first chapter must start at 0:00
//   - there must be at least three
//   - each must run at least 10 seconds
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(HERE, '..', 'src');
const read = (f) => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'));

const durations = read('durations.json');
const tails = read('tails.json');

// scene id -> chapter title. A scene with no entry simply continues the
// chapter before it. Order follows durations.json, which is render order.
const CHAPTERS = {
  's01-hook': 'Who could replace Kevin De Bruyne?',
  's03-trophy': 'What De Bruyne won at Manchester City',
  's07-peak': "De Bruyne's peak season: 2019/20",
  's10-premise': 'Two questions: best season and whole career',
  's11-model': 'How the comparison works',
  's20-list-intro': 'The five closest seasons',
  's21-five': 'No. 5 - Thomas Muller, Bayern Munich',
  's22-four': 'No. 4 - Federico Dimarco, Inter',
  's23-three': 'No. 3 - Angel Di Maria, PSG',
  's24-two': 'No. 2 - Mesut Ozil, Arsenal',
  's25-one': 'No. 1 - Bruno Fernandes, Manchester United',
  's26-historical': 'Before 2015: Lampard, Ronaldinho and De Bruyne himself',
  's30-career': 'The closest career: Angel Di Maria',
  's27-caveat': 'What the numbers cannot tell you',
  's28-twist': 'The twist: measured against his own era',
  's29-close': 'Verdict',
};

const stamp = (s) => {
  const t = Math.floor(s);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

let t = 0;
const marks = [];
for (const id of Object.keys(durations)) {
  if (CHAPTERS[id]) marks.push({ at: t, title: CHAPTERS[id], id });
  t += durations[id] + (tails[id] ?? 0);
}

const problems = [];
if (marks.length < 3) problems.push(`only ${marks.length} chapters; YouTube needs 3`);
if (!marks.length || marks[0].at !== 0) problems.push('first chapter must start at 0:00');
for (const id of Object.keys(CHAPTERS)) {
  if (!(id in durations)) problems.push(`CHAPTERS has "${id}", which is not a scene - rename or remove it`);
}
marks.forEach((m, i) => {
  const end = i + 1 < marks.length ? marks[i + 1].at : t;
  if (end - m.at < 10) {
    problems.push(`"${m.title}" runs ${(end - m.at).toFixed(1)}s; YouTube needs 10s minimum`);
  }
});

if (problems.length) {
  console.error('Chapters are not valid:\n' + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}

if (!process.argv.includes('--check')) {
  console.log(marks.map((m) => `${stamp(m.at)} ${m.title}`).join('\n'));
} else {
  console.log(`${marks.length} chapters, runtime ${stamp(t)} - valid`);
}
