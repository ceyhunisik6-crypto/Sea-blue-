const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync(process.argv[2], 'utf8');
const start = html.indexOf('function calculateEnding()');
const end = html.indexOf('function renderEnding()', start);
assert.ok(start >= 0 && end > start, 'Ending calculator must exist in the packaged game');
const calculatorSource = html.slice(start, end);
const calculate = new Function('state', `${calculatorSource}; return calculateEnding();`);
const state = {
  traits: { merhamet: 20, guc: 20, zeka: 20 },
  stats: { aile: 10, itibar: 10, adalet: 10, baski: 10, guven: 10 },
  relations: { efe: 10 },
  flags: { legacy: 'open' }
};
const cases = [
  ['open', 'şeffaf aile şirketi ve sosyal vakıf'],
  ['central', 'yönetimi tek merkezde tuttun'],
  ['independent', 'aile işinden çekilip kendi hayatını seçtin']
];
for (const [path, expected] of cases) {
  state.flags.legacy = path;
  assert.ok(calculate(state).body.includes(expected), `Final text must reflect the ${path} legacy path`);
}
console.log('PASS: all three final legacy choices are reflected in the ending narrative');
