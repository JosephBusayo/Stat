// Demo: render one comparison scene in both aspect ratios.
// The figures below are PLACEHOLDERS for layout only — not verified data.
const { capture } = require('./lib/capture');
const path = require('path');

const data = {
  eyebrow: 'Peak season · central midfield',
  title: 'Who matched <em>De Bruyne</em>&rsquo;s best?',
  score: 94,
  a: { name: 'K. De Bruyne', meta: 'Man City · 2019/20 · Premier League' },
  b: { name: 'T. Müller',    meta: 'Bayern · 2019/20 · Bundesliga' },
  metrics: [
    { label: 'Goals',          a: 13,   b: 8 },
    { label: 'Assists',        a: 20,   b: 21 },
    { label: 'xA per 90',      a: 0.87, b: 0.79 },
    { label: 'Chances / 90',   a: 3.4,  b: 3.1 },
    { label: 'Minutes',        a: 2765, b: 2931, aText: '2 765', bText: '2 931' },
    { label: 'Progressive carries / 90', a: 2.1, b: null },
  ],
  source: 'Placeholder figures — layout proof, not verified data',
  note: 'Peak-season model v0',
};

(async () => {
  for (const aspect of ['landscape', 'portrait']) {
    const out = path.join(__dirname, '..', 'build', `demo-${aspect}`);
    const r = await capture({
      template: path.join(__dirname, 'templates', 'compare.html'),
      data, aspect, fps: 30, outDir: out, holdAfter: 10.5,
    });
    console.log(aspect, JSON.stringify(r));
  }
})();
