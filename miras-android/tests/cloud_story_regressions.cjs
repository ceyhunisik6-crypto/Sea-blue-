const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const htmlPath = process.argv[2];
const manifestPath = process.argv[3];
const html = fs.readFileSync(htmlPath, 'utf8');
const match = html.match(/<script id="ya-story-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(match, 'embedded YERİN ALTI story data is missing');
const pack = JSON.parse(match[1]);
const route = pack.route;
assert.equal(route.display, 'Yeraltı Dünyası');
assert.equal(route.chapters.length, 15, 'YERİN ALTI must have 15 authored chapters');
assert.equal(route.endings.length, 3, 'three authored finale variants are required');
const scenes = route.chapters.reduce((n, c) => n + c.beats.length, 0);
const choices = route.chapters.reduce((n, c) => n + c.choices.length, 0);
assert.equal(scenes, 68, 'all 68 authored scenes must be preserved');
assert.equal(choices, 47, 'all 47 authored decision options must be preserved');
const chapterIds = new Set();
const choiceIds = new Set();
for (const c of route.chapters) {
  assert.ok(c.id && c.title && c.location && c.question, `chapter ${c.number} metadata missing`);
  assert.ok(!chapterIds.has(c.id), `duplicate chapter id ${c.id}`); chapterIds.add(c.id);
  assert.ok(c.beats.length >= 4, `chapter ${c.number} is missing scenes`);
  for (const b of c.beats) assert.ok(b.title && b.text, `chapter ${c.number} contains an empty scene`);
  for (const d of c.dialogue) assert.ok(d.speaker && d.line, `chapter ${c.number} contains empty dialogue`);
  assert.ok(c.choices.length >= 3, `chapter ${c.number} must have at least three choices`);
  for (const o of c.choices) {
    assert.ok(o.id && o.title && o.detail && o.outcome && o.storyApproach, `chapter ${c.number} has an incomplete choice`);
    assert.ok(!choiceIds.has(o.id), `duplicate choice id ${o.id}`); choiceIds.add(o.id);
    assert.ok(o.delayedEcho && o.delayedEcho.line && o.delayedEcho.speaker, `choice ${o.id} has no delayed story echo`);
  }
}
assert.ok(html.includes('YERIN ALTI CLOUD LANDSCAPE ENGINE'));
assert.ok(html.includes('id="ya-story-data"'));
assert.ok(html.includes('8 kariyer yolu'));
assert.ok(html.includes('three.min.js'));
assert.ok(html.includes('data:image/jpeg;base64,'), 'embedded Cloud image assets must remain offline');
assert.ok((html.match(/data:image\//g) || []).length >= 28, 'Cloud source art has been lost');
assert.ok(html.includes('function chase') && html.includes('function hack') && html.includes('function quiz'), 'Cloud mini-games must be retained');
assert.ok(html.includes('localStorage.setItem'), 'save system must remain present');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let checkedScripts = 0;
for (const [, attrs, body] of scripts) {
  if (/type=["']application\/json["']/.test(attrs)) continue;
  new vm.Script(body, { filename: `inline-script-${++checkedScripts}.js` });
}
assert.ok(checkedScripts >= 6, 'expected Cloud game code plus integrated story engine');
if (manifestPath) {
  const manifest = fs.readFileSync(manifestPath, 'utf8');
  assert.match(manifest, /android:screenOrientation="landscape"/, 'Android activity must launch in landscape');
}
console.log(`YERİN ALTI Cloud integration PASS: ${route.chapters.length} chapters, ${scenes} scenes, ${choices} choices, ${route.endings.length} endings; ${checkedScripts} JavaScript blocks parsed.`);