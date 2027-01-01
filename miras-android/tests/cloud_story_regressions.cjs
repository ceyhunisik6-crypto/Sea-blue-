const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const htmlPath = process.argv[2];
const manifestPath = process.argv[3];
const activityPath = process.argv[4];
const html = fs.readFileSync(htmlPath, 'utf8');
assert.ok(html.includes('YERIN ALTI CLOUD LANDSCAPE ENGINE'), 'Cloud game shell missing');
assert.ok(html.includes('YERIN ALTI LINKED CITY & INTELLIGENCE SYSTEM V2'), 'linked city/gameplay layer missing');
assert.ok(html.includes('YERIN ALTI THREE-STAGE OPERATION FLOW V3'), 'three-stage operations layer missing');
assert.ok(html.includes('YERIN ALTI STORY RUNTIME V3'), 'complete story runtime missing');
assert.ok((html.match(/data:image\//g)||[]).length>=28, 'Cloud embedded image collection was not retained');
for (const name of ['street.svg','press.svg','court.svg','office.svg','council.svg','home.svg','garage.svg','restaurant.svg','city.svg','intel-leak-car.webp','intel-informant-handoff.webp']) {
  assert.ok(html.includes('art/'+name), `scene art ${name} is not wired into the game`);
}
assert.ok(html.includes('function chase') && html.includes('function hack') && html.includes('function quiz'), 'Cloud mini-games must remain available');
assert.ok(html.includes('localStorage.setItem'), 'offline save system missing');
assert.ok(html.includes('#app.ya-story-mode{overflow:hidden!important'), 'story page must not scroll off-screen');
assert.ok(html.includes('ya-v3-stage'), 'scene art and story text must use bounded viewport layout');
assert.ok(html.includes('data-ya-screen') || html.includes('ya-side-nav'), 'landscape navigation missing');
const blocks=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
let count=0;
for(const [,attrs,body] of blocks){
 if(/type=["']application\/json["']/.test(attrs))continue;
 new vm.Script(body,{filename:`game-script-${++count}.js`});
}
assert.ok(count>=8, 'expected base game and integrated runtime scripts');
if(manifestPath){const m=fs.readFileSync(manifestPath,'utf8');assert.match(m,/android:screenOrientation="landscape"/,'Android must launch in landscape');}
if(activityPath){const a=fs.readFileSync(activityPath,'utf8');for(const f of ['SYSTEM_UI_FLAG_HIDE_NAVIGATION','SYSTEM_UI_FLAG_FULLSCREEN','SYSTEM_UI_FLAG_IMMERSIVE_STICKY','onWindowFocusChanged'])assert.ok(a.includes(f),`immersive Android flag missing: ${f}`);}
console.log(`YERİN ALTI Cloud/Android structural PASS: ${count} executable JS blocks, 28+ embedded images, 11 scene art assets, mini-games, offline save, landscape/immersive checks.`);