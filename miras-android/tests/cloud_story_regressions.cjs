const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const htmlPath = process.argv[2];
const manifestPath = process.argv[3];
const activityPath = process.argv[4];
const html = fs.readFileSync(htmlPath, 'utf8');
const match = html.match(/<script id="ya-story-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(match, 'embedded YERİN ALTI story data is missing');
const pack = JSON.parse(match[1]);
const migrationFn = html.match(/function needsOpeningMigration\(y\)\{([\s\S]*?)\n  \}/);
assert.ok(migrationFn, 'startup migration helper is missing');
const needsOpeningMigration = vm.runInNewContext('(function(y){'+migrationFn[1]+'})');
assert.equal(needsOpeningMigration({chapter:0,beat:0,phase:'beats',choiceHistory:[],prologueSeen:false}), true, 'untouched legacy save must show the intelligence opening');
assert.equal(needsOpeningMigration({chapter:0,beat:0,phase:'prologue',choiceHistory:[],prologueSeen:false,prologueStep:1}), true, 'mid-opening save must resume the same opening');
assert.equal(needsOpeningMigration({chapter:0,beat:0,phase:'prologue-result',choiceHistory:[{chapter:0}],prologueSeen:true,prologueChoice:'opening_intel'}), true, 'selected opening route must resume on its result screen');
assert.equal(needsOpeningMigration({chapter:0,beat:0,phase:'beats',choiceHistory:[{chapter:1}],prologueSeen:false}), false, 'a save with an actual chapter decision must not be rewound');
assert.equal(needsOpeningMigration({chapter:0,beat:0,phase:'beats',choiceHistory:[],prologueSeen:true}), false, 'completed opening must not replay');
const route = pack.route;
assert.equal(route.display, 'Yeraltı Dünyası');
assert.equal(route.chapters.length, 15, 'YERİN ALTI must have 15 authored chapters');
assert.equal(route.endings.length, 3, 'three authored finale variants are required');
assert.equal(route.openingEvent?.scenes?.length, 2, 'the first intelligence leak must have two illustrated story scenes');
assert.equal(route.openingEvent?.choices?.length, 4, 'the opening leak must lead to four connected routes');
assert.ok(html.includes('opening_migration_applied'), 'legacy chapter-one saves must migrate to the missing prologue');
assert.ok(html.includes('window.YA_NEW_START'), 'character creation must open the intelligence prologue reliably');
assert.ok(html.includes('window.YA_NEW_START=newStart'), 'the adapter must own the new-game entry point');
assert.ok(html.includes('showOpeningNow(true)'), 'new character creation must open the intelligence prologue directly');
assert.ok(html.includes('window.YA_RENDER_PROLOGUE=renderPrologue'), 'story renderer must be explicitly exposed to the adapter');
assert.ok(html.includes('window.YA_RENDER_PROLOGUE()'), 'new-game and resume entry must invoke the exported prologue renderer');
assert.ok(html.includes('showOpeningNow(!alreadyInOpening)'), 'resume migration must render the prologue directly, without routing through a wrapper');
assert.ok(!html.includes('const baseStart=window.start'), 'the prologue must not depend on wrapping a global start() function');
assert.ok(html.includes('function needsOpeningMigration(y)'), 'legacy-save migration predicate must be testable');
for (const choice of route.openingEvent.choices) assert.ok(choice.effects && choice.outcome && choice.memoryLine, `opening route ${choice.id} is missing a linked consequence`);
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
assert.ok(html.includes('YERIN ALTI FIT-TO-SCREEN STORY LAYOUT V2'), 'responsive fit-to-screen CSS is missing');
assert.ok(html.includes('function sceneArtFor'), 'story scenes must select their own Cloud artwork');
assert.ok(html.includes('ya-story-choice-question') || html.includes('ya-choice-question'), 'critical decision question must have a dedicated visible layout');
assert.ok(html.includes('.ya-page img.w{'), 'large section artwork must be constrained to the landscape viewport');
assert.ok(html.includes('#app.ya-story-mode{overflow:hidden!important'), 'story screens must not require page scrolling');
assert.ok(html.includes('ya-story-screen ya-story-beat'), 'story scene must use the fixed viewport layout');
assert.ok(html.includes('ya-story-screen ya-story-choice'), 'decision screen must use the fixed viewport layout');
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
if (activityPath) {
  const activity = fs.readFileSync(activityPath, 'utf8');
  assert.match(activity, /SYSTEM_UI_FLAG_HIDE_NAVIGATION/, 'Android navigation overlay must be hidden in landscape');
  assert.match(activity, /SYSTEM_UI_FLAG_FULLSCREEN/, 'Android status bar must be hidden in landscape');
  assert.match(activity, /SYSTEM_UI_FLAG_IMMERSIVE_STICKY/, 'immersive mode must persist after focus changes');
  assert.match(activity, /onWindowFocusChanged/, 'immersive flags must be restored when the game regains focus');
}
console.log(`YERİN ALTI integration PASS: ${route.openingEvent.scenes.length}-scene intelligence prologue, ${route.openingEvent.choices.length} opening paths, ${route.chapters.length} chapters, ${scenes} scenes, ${choices} decisions, ${route.endings.length} endings; city/team/intel/gear/operation links and fit-to-screen checks passed; ${checkedScripts} JavaScript blocks parsed.`);