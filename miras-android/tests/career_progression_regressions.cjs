'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||'miras-android/app/src/main/assets';
const modules=['miras-world.js','miras-consequences.js','miras3-hub.js','miras3-contracts.js','miras3-economy.js','miras3-story-graph.js','miras3-save-adapter.js','miras3-content.js','miras3-career-progression.js','miras3-pack1-additions.js','miras3-pack1-chapter5.js','miras3-pack1-prose.js','miras3-pack1-chapter5-prose.js','miras3-pack1-chapters6-7.js','miras3-pack1-chapters6-7-prose.js','miras3-pack1-chapters8-10.js','miras3-pack1-chapters8-10-prose.js','miras3-pack1-chapters11-15.js','miras3-pack1-chapters11-15-prose.js','miras3-prose.js','miras3-character-arcs.js','miras3-premium-choices.js','miras3-depth-authored-a.js','miras3-depth-authored-b.js','miras3-depth-authored-c.js','miras3-depth-authored-d.js','miras3-world-packet-contract.js','miras3-integration.js','miras3-engine.js'];
const window={},sandbox={window,console,Date,Math,JSON,Number,String,Object,Array,Map,Set,Intl};
vm.createContext(sandbox);
for(const name of modules){const file=path.join(root,name);assert.ok(fs.existsSync(file),'Missing '+name);vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:name,timeout:10000});}
const {Miras3Content:D,Miras3:E,Miras3CareerProgression:P}=window;
assert.ok(D&&E&&P,'content, engine and progression modules load');
const audit=P.validate(D.ROUTES);assert.equal(audit.ok,true,audit.errors.join(' | '));assert.equal(audit.routeCount,8);assert.equal(audit.profileCount,8);
const expected={athlete:20,law:25,public:25,entrepreneur:20,corporate:24,creator:20,politics:24,underworld:20};
for(const id of D.ROUTE_IDS){
 const route=D.ROUTES[id],state={slot:1,gameMode:'miras3-preview',playerName:'Kariyer Test',firstName:'Test',age:18};
 const m=E.startCareer(state,id);assert.equal(m.careerProgression.careerId,id);
 let previous=-1;
 for(const chapter of route.chapters){
  const d=P.enterScene(state,chapter);assert.ok(d,id+' chapter '+chapter.chapter+' has an age profile');
  assert.ok(d.elapsedMonths>=previous,id+' age never moves backwards');previous=d.elapsedMonths;
  assert.equal(state.miras3.profile.careerStage,d.stage);assert.equal(state.ageMonths,d.ageMonths);
 }
 assert.equal(P.describe(id,15).ageYears,expected[id],id+' has its authored profession-specific chapter-15 age');
 const restored=JSON.parse(JSON.stringify(m));assert.equal(restored.careerProgression.chapter,15,id+' progression state survives save serialization');
 assert.ok(P.describe(id,40).ageMonths>P.describe(id,15).ageMonths,id+' future seasons advance beyond the first 15 chapters');
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.match(html,/miras3-career-progression\.js/);
assert.match(html,/function startNew\(slot\)\{return window\.Miras3UI\.openCreator\(slot\);/);
assert.match(html,/classicQuickStart.*window\.Miras3UI\.openCreator\(free\)/);
console.log('PASS: 8 career-specific timelines, monotonic month/age progression, stage state, save persistence and no new entry to the shared legacy storyline.');
