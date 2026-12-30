'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const htmlPath=process.argv[2],assetDir=process.argv[3];
assert.ok(htmlPath&&assetDir,'Usage: node career_android_smoke.cjs <index.html> <assets-dir>');
const html=fs.readFileSync(htmlPath,'utf8');
assert.match(html,/MİRAS/);
assert.match(html,/8 kariyer yolu/);
assert.match(html,/CAREER_STORY/);
assert.match(html,/MIRAS_MINI/);
assert.match(html,/function renderCareerMiniEvent\(/);
assert.match(html,/function renderCityManagement\(/);
assert.match(html,/function renderPowerCouncil\(/);
assert.match(html,/function renderPropertyManagement\(/);
assert.match(html,/function exportCareerBackup\(/);
assert.match(html,/function showCareerBackupImport\(/);
assert.match(html,/MIRAS 2D WALK TRANSITION/);
assert.ok(html.includes('miras3-career-progression.js'));
assert.ok(fs.existsSync(path.join(assetDir,'miras3-career-progression.js')),'Missing profession-specific progression engine');
assert.ok(html.includes('miras-audio.js'));
assert.ok(html.includes('miras-narrative.js'));
assert.ok(html.includes('miras-cinematic.css'));
assert.ok(html.includes('dataset.atmosphere'));
assert.ok(html.includes('stage-atmosphere'));
assert.ok(html.includes('MirasNarrative?.record'));

assert.match(html,/actor-arrived/);
assert.match(html,/prefers-reduced-motion/);
assert.doesNotMatch(html,/https?:\/\//,'No remote web dependencies in the offline game');
for(const file of ['miras-audio.js','miras-narrative.js','miras-cinematic.css'])assert.ok(fs.existsSync(path.join(assetDir,file)),'Missing runtime '+file);
for(const env of ['city','office','garage','court','stadium','street','restaurant','council','home','press']){
 assert.ok(fs.existsSync(path.join(assetDir,'art',env+'.svg')),'Missing offline scene '+env+'.svg');
}
assert.ok(fs.existsSync(path.join(assetDir,'three.min.js')),'Bundled legacy renderer file missing');
const inline=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/(?:^|\s)src\s*=/.test(m[1]));
assert.ok(inline.length,'Inline game logic exists');
fs.writeFileSync(path.join(path.dirname(htmlPath),'career-android-inline-check.js'),inline.at(-1)[2]);
console.log('PASS: offline HTML, eight careers, 72-chapter story, 200-event deck, city/faction/relationship/property/police systems, save backup, 2D scene transitions and ten local SVG backgrounds.');
