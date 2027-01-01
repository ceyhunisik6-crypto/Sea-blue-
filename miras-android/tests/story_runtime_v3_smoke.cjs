const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const html = fs.readFileSync(process.argv[2], 'utf8');
const assetDir = process.argv[3];
const manifestPath = process.argv[4];
const activityPath = process.argv[5];
const dataMatch = html.match(/<script id="ya-story-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(dataMatch, 'embedded story data missing');
const pack = JSON.parse(dataMatch[1]);
const route = pack.route;
assert.equal(route.storyVersion, 3, 'story schema v3 missing');
assert.equal(route.chapters.length, 15, 'exactly 15 chapters expected');
assert.equal(route.chapters.reduce((n,c)=>n+c.beats.length,0), 68, '68 unique authored scenes expected');
assert.equal(route.chapters.reduce((n,c)=>n+c.choices.length,0), 49, '49 consequential chapter choices expected');
assert.equal(route.openingEvent.scenes.length, 5, 'opening must follow five chronological scenes');
assert.equal(route.openingEvent.choices.length, 2, 'only accept or refuse intelligence offer');
assert.equal(route.openingEvent.choices[0].id, 'opening_accept_intel');
assert.equal(route.openingEvent.choices[1].id, 'opening_refuse_intel');
assert.equal(route.openingEvent.choices[1].failureEnding, 'refusal_life_sentence');
assert.equal(route.openingEvent.refusalEnding.type, 'game_over');
assert.ok(route.futureSeasons.length >= 2, 'long-running story outline missing');
assert.ok(route.chapters.every(c=>c.number && c.title && c.location && c.question && c.beats.length>=4 && c.choices.length>=3));

const artFiles = new Set(fs.readdirSync(assetDir));
for (const [key, relative] of Object.entries(route.artDirection)) {
  assert.ok(artFiles.has(path.basename(relative)), `missing art asset for ${key}: ${relative}`);
}
for (const ch of route.chapters) for (const beat of ch.beats) {
  assert.ok(route.artDirection[beat.artKey], `scene ${ch.number}/${beat.title} has no art direction`);
}
for (const ch of route.chapters) {
  if (ch.sideMission) {
    assert.ok(ch.access && (Number.isInteger(ch.access.districtIndex) || Number.isInteger(ch.access.evidenceAtLeast) || Number.isInteger(ch.access.intelAtLeast)), `side mission ${ch.number} has no progression gate`);
    assert.ok(ch.sideMission.choices.length>=3, `side mission ${ch.number} has too few approaches`);
  }
}

const runtime = html.match(/<script id="yerin-alti-story-runtime-v3">([\s\S]*?)<\/script>/);
assert.ok(runtime, 'story runtime v3 script missing');
new vm.Script(runtime[1], {filename:'yerin-alti-story-runtime-v3.js'});
if (manifestPath) { const manifest=fs.readFileSync(manifestPath,'utf8'); assert.match(manifest,/android:screenOrientation=\"landscape\"/,'Android must launch in landscape'); }
if (activityPath) { const activity=fs.readFileSync(activityPath,'utf8'); assert.match(activity,/SYSTEM_UI_FLAG_HIDE_NAVIGATION/,'navigation bar must be hidden'); assert.match(activity,/SYSTEM_UI_FLAG_FULLSCREEN/,'status bar must be hidden'); assert.match(activity,/SYSTEM_UI_FLAG_IMMERSIVE_STICKY/,'immersive mode must persist'); }
assert.ok(html.includes('YERIN ALTI STORY RUNTIME V3'),'runtime style marker missing');
assert.ok(html.includes('ya-v3-stage'),'fit-to-phone scene layout missing');
assert.ok(html.includes('window.YA_SCENE_ART_MAP=SCENE_ART_MAP'),'scene-specific Cloud artwork mapping missing');
assert.ok(html.includes('window.YA_CLOUD_ART=IMG'),'Cloud cinematic artwork was not exposed to the story runtime');
assert.ok(html.includes('@media(max-height:480px)'),'short landscape viewport rules missing');

function makeContext(initial={}) {
  const app = {innerHTML:'',scrollTop:0,classList:{add(){},remove(){}}};
  const shell = {classList:{add(){},toggle(){} }};
  const nav = {style:{display:'flex'}};
  const top = {style:{display:'flex'}};
  const main = {style:{}};
  const resources = Array.from({length:5},()=>({textContent:''}));
  const bar = {querySelectorAll:()=>resources};
  const document = {
    readyState:'complete',
    getElementById(id){return ({app, 'ya-shell':shell,'ya-side-nav':nav,'ya-topbar':top,'ya-main':main,'ya-resource-bar':bar})[id]||null;},
    querySelectorAll(){return [];}
  };
  const S = initial.S || {
    n:'Arda Kaya',cash:350000,rep:0,sus:10,ap:4,sel:4,fac:[50,35,50,30],ctrl:Array(8).fill(10),
    biz:[0,0,0,0],eq:[0,0,0,0],team:[['Bora Demir','Sağ kol',92,'bora'],['Ezgi Yalçın','İstihbarat',85,'ezgi'],['Rıza Akkaya','Finans',78,'riza']],
    ya:{storyVersion:3,route:'underworld',chapter:0,beat:0,phase:'prologue',prologueStep:0,prologueSeen:false,prologueAccepted:false,choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{debt:1250000},assignments:{bora:true,ezgi:true,riza:true},roster:{}}
  };
  const context = {document,console,Math,Date,JSON,Array,Object,Number,String,Boolean,RegExp,Set,Map,Intl,
    localStorage:{setItem(){},getItem(){return null;}},
    save(){context.saved=(context.saved||0)+1;},maxAp(){return 4;},
    YA_GAME:{route,state:()=>S.ya,render:null,open:null},
    YA_CLOUD_ART:Object.fromEntries(['scene','file','map','G','O','F','A','C','L','P','S','D','R','W','H','X','K','T','U','M'].map(k=>[k,'data:image/jpeg;base64,'+k])),
    YA_NEW_START(){S.ya={storyVersion:3,chapter:0,beat:0,phase:'prologue',prologueStep:0,choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{debt:1250000}};},
    YA_RESUME(){},go(target){context.lastScreen=target;},S,YA_SIDE_EFFECTS:{},
  };
  context.window=context;
  vm.createContext(context);
  vm.runInContext(runtime[1],context,{timeout:2000});
  return {context,app,S,resources,nav,top,main};
}

// Fresh save: opening chronology, five illustrations, then the two hard choices.
{
 const {context,app,S}=makeContext();
 context.YA_RENDER_PROLOGUE();
 for(let i=0;i<route.openingEvent.scenes.length;i++){
   assert.ok(app.innerHTML.includes(route.openingEvent.scenes[i].title),`opening scene ${i+1} missing`);
   const openingScene=route.openingEvent.scenes[i],openingPool=context.YA_SCENE_ART_MAP[openingScene.artKey];assert.ok(openingPool&&app.innerHTML.includes(context.YA_CLOUD_ART[openingPool[i%openingPool.length]]),`opening cinematic art ${i+1} missing`);
   context.YA_PROLOGUE_NEXT();
 }
 assert.ok(app.innerHTML.includes('Teklifi kabul et'));
 assert.ok(app.innerHTML.includes('Teklifi reddet'));
 assert.equal((app.innerHTML.match(/<button class="ya-v3-choice/g)||[]).length,2,'opening should render exactly two choices');
 context.YA_PROLOGUE_CHOOSE(0);
 assert.equal(S.ya.prologueChoice,'opening_accept_intel');
 assert.equal(S.ya.phase,'prologue-result');
 assert.equal(S.ya.prologueAccepted,true);
 assert.ok(S.ya.world.intelligenceNetwork>=18);
 context.YA_FINISH_PROLOGUE();
 assert.equal(S.ya.phase,'beats');
 assert.equal(S.ya.chapter,0);
 assert.ok(app.innerHTML.includes(route.chapters[0].beats[0].title),'accepted route must enter chapter one');
 // Verify a complete chapter beat sequence and consequential choice.
 for(let i=0;i<route.chapters[0].beats.length;i++){
   assert.ok(app.innerHTML.includes(route.chapters[0].beats[i].title));
   context.YA_V3_NEXT();
 }
 assert.ok(app.innerHTML.includes(route.chapters[0].question));
 const before=S.cash;
 context.YA_V3_CHOOSE(0);
 assert.equal(S.ya.phase,'outcome');
 assert.ok(app.innerHTML.includes(route.chapters[0].choices[0].outcome));
 assert.notEqual(S.cash,before,'chapter decision must change resources');
}

// Refusal is a terminal ending; navigation cannot resume the story.
{
 const {context,app,S}=makeContext();
 context.YA_RENDER_PROLOGUE();
 for(let i=0;i<route.openingEvent.scenes.length;i++)context.YA_PROLOGUE_NEXT();
 context.YA_PROLOGUE_CHOOSE(1);
 assert.equal(S.ya.gameOver,true);
 assert.equal(S.ya.phase,'game-over');
 assert.equal(S.ya.ending,'refusal_life_sentence');
 assert.ok(app.innerHTML.includes('AĞIRLAŞTIRILMIŞ MÜEBBET'));
 assert.ok(!app.innerHTML.includes('HİKÂYEYE DEVAM'));
 context.go('story');
 assert.equal(S.ya.phase,'game-over','terminal path must remain terminal');
 assert.ok(app.innerHTML.includes('OYUN BİTTİ'));
}

// Old saves preserve their previous state in an archive but migrate to the new opening.
{
 const S={cash:725000,rep:7,sus:28,ap:2,team:[],ctrl:Array(8).fill(10),biz:[1,0,0,0],eq:[0,0,0,0],ya:{version:1,chapter:3,beat:1,phase:'beats',choiceHistory:[{chapter:2,title:'Eski karar'}],approaches:{family:1,crew:1,truth:0},world:{debt:900000}}};
 const {context,app}=makeContext({S});
 context.YA_RESUME();
 assert.equal(S.ya.storyVersion,3);
 assert.equal(S.ya.phase,'prologue');
 assert.equal(S.ya.chapter,0);
 assert.equal(S.ya.legacyArchive.choiceHistory.length,1);
 assert.ok(app.innerHTML.includes('Atölye Kapanırken'));
 assert.equal(S.cash,725000,'migration must preserve cash');
 assert.equal(S.biz[0],1,'migration must preserve businesses');
}

// Render every one of the 68 authored scene beats and verify its selected cinematic image.
for (let chapterIndex=0; chapterIndex<route.chapters.length; chapterIndex++) {
 const chapter=route.chapters[chapterIndex];
 const S={cash:1500000,rep:10,sus:15,ap:4,sel:4,ctrl:Array(8).fill(18),biz:[1,0,0,0],eq:[0,0,0,0],fac:[50,35,50,30],
   team:[['Bora Demir','Sağ kol',82,'bora'],['Ezgi Yalçın','İstihbarat',88,'ezgi'],['Rıza Akkaya','Finans',76,'riza']],
   ya:{storyVersion:3,prologueAccepted:true,chapter:chapterIndex,beat:0,phase:'beats',choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{},assignments:{bora:true,ezgi:true,riza:true},roster:{}}};
 const {context,app}=makeContext({S});
 for(let beatIndex=0;beatIndex<chapter.beats.length;beatIndex++){
   const beat=chapter.beats[beatIndex],pool=context.YA_SCENE_ART_MAP[beat.artKey];
   assert.ok(pool&&pool.length, `scene art pool missing: ${chapter.number}/${beat.title}`);
   const expected=context.YA_CLOUD_ART[pool[beatIndex%pool.length]];
   S.ya.beat=beatIndex;context.YA_GAME.render();
   assert.ok(app.innerHTML.includes(beat.title),`scene ${chapter.number}/${beat.title} did not render`);
   assert.ok(app.innerHTML.includes(expected),`scene ${chapter.number}/${beat.title} did not use its cinematic Cloud artwork`);
 }
}
assert.equal(route.chapters.reduce((n,c)=>n+c.beats.length,0),68,'all 68 scenes must be rendered');

// Every authored chapter question, visual and decision is rendered and each of the 49 answers executes.
let executedChoices=0;
for (let chapterIndex=0; chapterIndex<route.chapters.length; chapterIndex++) {
 const chapter=route.chapters[chapterIndex];
 for (let choiceIndex=0; choiceIndex<chapter.choices.length; choiceIndex++) {
   const S={cash:1500000,rep:10,sus:15,ap:4,sel:4,ctrl:Array(8).fill(18),biz:[1,0,0,0],eq:[0,0,0,0],fac:[50,35,50,30],
     team:[['Bora Demir','Sağ kol',82,'bora'],['Ezgi Yalçın','İstihbarat',88,'ezgi'],['Rıza Akkaya','Finans',76,'riza']],
     ya:{storyVersion:3,prologueAccepted:true,chapter:chapterIndex,beat:0,phase:'choice',choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{},assignments:{bora:true,ezgi:true,riza:true},roster:{}}};
   const {context,app}=makeContext({S});
   context.YA_GAME.render();
   assert.ok(app.innerHTML.includes(chapter.question),`chapter ${chapter.number} question not visible`);
   assert.ok(app.innerHTML.includes(chapter.choices[choiceIndex].title),`choice ${chapter.choices[choiceIndex].id} not visible`);
   const art=route.artDirection[chapter.beats[chapter.beats.length-1].artKey];
   assert.ok(app.innerHTML.includes('data:image/jpeg;base64,'),`chapter ${chapter.number} cinematic question art missing`);
   context.YA_V3_CHOOSE(choiceIndex);
   assert.equal(S.ya.phase,'outcome',`choice ${chapter.choices[choiceIndex].id} did not advance`);
   assert.equal(S.ya.choiceHistory.length,1,`choice ${chapter.choices[choiceIndex].id} was not saved`);
   assert.ok(Number.isFinite(Number(S.cash)) && Number.isFinite(Number(S.sus)),`choice ${chapter.choices[choiceIndex].id} corrupted resources`);
   assert.ok(S.ya.appliedChoices[chapter.choices[choiceIndex].id],`choice ${chapter.choices[choiceIndex].id} missing duplicate guard`);
   executedChoices++;
 }
}
assert.equal(executedChoices,49,'all 49 written answers must be executed in the test harness');

// Chapter 5, 9 and 12 are gated by a territory side mission and only unlock when control is earned.
for (const target of [4,8,11]) {
 const S={cash:1000000,rep:5,sus:10,ap:4,sel:target===4?4:target===8?7:5,ctrl:Array(8).fill(10),biz:[0,0,0,0],eq:[0,0,0,0],fac:[50,35,50,30],team:[['Bora Demir','Sağ kol',90,'bora'],['Ezgi Yalçın','İstihbarat',85,'ezgi']],ya:{storyVersion:3,chapter:target-1,beat:0,phase:'outcome',choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{},assignments:{bora:true,ezgi:true},roster:{}}};
 const {context,app}=makeContext({S});
 context.YA_V3_ADVANCE();
 assert.equal(S.ya.phase,'sidequest',`chapter ${target+1} must be gated`);
 assert.ok(app.innerHTML.includes('YAN GÖREV'));
 context.YA_V3_SIDE_CHOOSE(0);
 if(route.chapters[target].access.evidenceAtLeast && S.ya.phase==='sidequest') context.YA_V3_SIDE_CHOOSE(2);
 assert.equal(S.ya.chapter,target,`side mission must unlock chapter ${target+1}`);
 assert.equal(S.ya.phase,'beats');
 if(route.chapters[target].access.controlAtLeast) assert.ok(Number(S.ctrl[S.sel])>=Number(route.chapters[target].access.controlAtLeast));
 if(route.chapters[target].access.evidenceAtLeast) assert.ok(Number(S.ya.world.evidence)>=Number(route.chapters[target].access.evidenceAtLeast));
}

console.log('YERİN ALTI STORY V3 PASS: 5-scene prologue, accept route, terminal refusal, old-save migration, 15 chapters/68 scenes, all 49 decisions executed, per-scene art, and three district-gated side missions.');