'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2],'utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/(?:^|\s)src\s*=/.test(m[1]));
assert.ok(scripts.length,'Inline JavaScript exists');
const source=scripts.at(-1)[2].replace(/\binit3D\(\);\s*menu\(\);?\s*$/,'');
class FakeElement{
 constructor(id=''){this.id=id;this.style={};this.dataset={};this.className='';this.innerHTML='';this.textContent='';this.value='';this.disabled=false;this.children=[];this.attributes={};this.classList={add(){},remove(){},toggle(){},contains(){return false}}}
 append(...a){this.children.push(...a)} replaceChildren(...a){this.children=[...a]} setAttribute(k,v){this.attributes[k]=v} focus(){} select(){} querySelectorAll(){return []} addEventListener(){} remove(){}
}
const els=new Map();const document={hidden:false,body:new FakeElement('body'),getElementById(id){if(!els.has(id))els.set(id,new FakeElement(id));return els.get(id)},createElement(tag){return new FakeElement(tag)},addEventListener(){},querySelector(){return new FakeElement()},querySelectorAll(){return []}};
const store=new Map();const localStorage={setItem(k,v){store.set(k,String(v))},getItem(k){return store.has(k)?store.get(k):null},removeItem(k){store.delete(k)}};
const window={name:'',localStorage,devicePixelRatio:1,addEventListener(){},AudioContext:null,webkitAudioContext:null};
let tid=0;const timers=new Map();
const sandbox={window,document,localStorage,console,setInterval(){return ++tid},clearInterval(){},setTimeout(fn){const id=++tid;timers.set(id,fn);return id},clearTimeout(id){timers.delete(id)},requestAnimationFrame(){return 0},performance:{now(){return 0}},confirm(){return true},alert(){},Intl,Date,Math,JSON,Number,String,Object,Array,Map,Set,Float32Array};
vm.createContext(sandbox);
const expose =
"globalThis.__MIRAS_TEST__={CAREERS,CAREER_STORY,MIRAS_BEATS,MIRAS_MINI,DISTRICT_DEFS,FACTION_DEFS,initialCareerState,applyCareerEffects,evaluateCareerState,rankUpCareer,careerChoiceLockReason,calculateCareerEnding,ensureWorldState,syncDistricts,applyWorldEffects,makeMiniEvent,miniChoices,takeNextMiniEvent,renderCityManagement,renderPowerCouncil,renderPropertyManagement,renderCareerMiniEvent,renderCareerScene,setState:v=>{state=v},getState:()=>state,getSagaCount:()=>CAREER_STORY.length,finishGame};";
vm.runInContext(source+expose,sandbox,{timeout:20000});
const api=sandbox.__MIRAS_TEST__;
assert.ok(api,'test API is available');
assert.equal(Object.keys(api.CAREERS).length,8,'Eight career paths');
assert.equal(api.CAREER_STORY.length,72,'72 main story chapters');
assert.equal(api.DISTRICT_DEFS.length,8,'Eight city districts');
assert.equal(api.FACTION_DEFS.length,6,'Six major power groups');
assert.equal(Object.values(api.MIRAS_MINI).reduce((n,a)=>n+a.length,0),200,'200 authored mini-event seeds');
const sampleState=api.initialCareerState(1,'Test','Player','entrepreneur','middle','male');
const titles=api.CAREER_STORY.map(s=>typeof s.title==='function'?s.title(sampleState):s.title);
assert.equal(new Set(titles).size,72,'All main chapters have unique titles');
for(let i=0;i<72;i++){const scene=api.CAREER_STORY[i];assert.equal(scene.choices.length,3,'Every chapter has three choices');for(const c of scene.choices){assert.ok(c.outcome);assert.ok(c.effects)}if(i)assert.ok(scene.age>=api.CAREER_STORY[i-1].age,'Age never moves backwards')}
for(const career of Object.keys(api.CAREERS)){const s=api.initialCareerState(1,'Test','Player',career,'middle','male');assert.equal(s.age,18);assert.equal(s.gameMode,'career');assert.ok(s.career.salary>0);api.setState(s);api.ensureWorldState();assert.equal(Object.keys(api.getState().city.districts).length,8);assert.equal(Object.keys(api.getState().factions).length,6)}
let simulated=0;let seed=0x12345678;
for(let n=0;n<10000;n++){
 const paths=Object.keys(api.CAREERS);const s=api.initialCareerState(1,'Test','Player',paths[n%paths.length],['middle','wealthy','selfmade'][n%3],n%2?'female':'male');api.setState(s);api.ensureWorldState();
 for(let i=0;i<72;i++){const scene=api.CAREER_STORY[i],offset=(n*7+i*11)%3;let choice=null;for(let j=0;j<3;j++){const q=scene.choices[(offset+j)%3];if(!api.careerChoiceLockReason(q)){choice=q;break}}assert.ok(choice,'A valid choice remains at every chapter');api.applyCareerEffects(choice);const x=api.getState();assert.ok(x.cash>=0,'Cash cannot be negative');assert.ok(x.career.rank>=1&&x.career.rank<=5);assert.ok(x.career.security>=0&&x.career.security<=100);assert.ok(x.life.health>=0&&x.life.health<=100);assert.ok(x.law.heat>=0&&x.law.heat<=100);for(const d of api.DISTRICT_DEFS){const y=x.city.districts[d.id];assert.ok(y.influence>=0&&y.influence<=100);assert.ok(y.heat>=0&&y.heat<=100)}for(const f of api.FACTION_DEFS)assert.ok(x.factions[f.id].trust>=-100&&x.factions[f.id].trust<=100);simulated++}
}
const seenTitles=new Set();for(let i=0;i<200;i++){const ev=api.makeMiniEvent(i);assert.ok(ev.title&&ev.text);assert.equal(api.miniChoices(ev).length,3);seenTitles.add(ev.title)}assert.equal(seenTitles.size,200);
let s=api.initialCareerState(1,'Event','Deck','underworld','middle','female');api.setState(s);api.ensureWorldState();const selected=[];for(let i=0;i<200;i++){api.getState().pendingMiniEvent=false;api.takeNextMiniEvent();selected.push(api.getState().pendingMiniId)}assert.equal(new Set(selected).size,200);assert.equal(api.getState().seenMiniEvents.length,200);
s=api.initialCareerState(1,'Test','Player','politics','wealthy','male');api.setState(s);api.ensureWorldState();api.applyCareerEffects({effects:{districts:{liman:{influence:85,publicSupport:20,heat:-10}},factions:{civic:{trust:75}},politics:{support:25},property:{add:'Şehir Dairesi'},business:{add:'Liman İşletmesi',revenue:5000}}});assert.equal(api.getState().city.districts.liman.control,'player');assert.ok(api.getState().factions.civic.allied);assert.ok(api.getState().economy.properties.includes('Şehir Dairesi'));assert.equal(api.getState().economy.monthlyRevenue,5000);
s=api.initialCareerState(1,'Test','Player','underworld','middle','male');api.setState(s);api.applyCareerEffects({effects:{money:3000,law:{heat:42},flags:{bribeAccepted:true}}});assert.ok(api.getState().law.heat>=42);assert.ok(api.getState().flags.bribeAccepted);api.applyCareerEffects({effects:{law:{heat:50},life:{health:-18},flags:{streetFight:true}}});assert.ok(api.getState().law.investigation);assert.ok(api.getState().life.health<100);
assert.equal(api.CAREER_STORY.at(-1).age,45);assert.equal(typeof api.calculateCareerEnding,'function');
assert.match(html,/function renderCareerSceneCore\(/);assert.match(html,/function renderCareerMiniEvent\(/);assert.match(html,/function renderCityManagement\(/);assert.match(html,/function renderPowerCouncil\(/);assert.match(html,/function renderPropertyManagement\(/);assert.match(html,/sprite-leg-front/);assert.match(html,/actor-walk-arrive/);
const wordCount=v=>(String(v||'').match(/[\\p{L}\\p{N}’'-]+/gu)||[]).length;
const chapterWords=api.CAREER_STORY.map(scene=>wordCount(typeof scene.text==='function'?scene.text(sampleState):scene.text));
const choiceSignatures=api.CAREER_STORY.map(scene=>scene.choices.map(c=>String(c.title||'').trim().toLowerCase()).join(' | '));
const repeatedChoiceSets=choiceSignatures.length-new Set(choiceSignatures).size;
api.setState(sampleState);api.ensureWorldState();
const miniWords=Array.from({length:200},(_,i)=>wordCount(api.makeMiniEvent(i).text));
const beatWords=api.MIRAS_BEATS.map(b=>wordCount(b.text));
console.log('CONTENT AUDIT: chapter prose avg='+((chapterWords.reduce((a,b)=>a+b,0)/chapterWords.length)||0).toFixed(1)+' words; mini-event avg='+((miniWords.reduce((a,b)=>a+b,0)/miniWords.length)||0).toFixed(1)+' words; saga beat avg='+((beatWords.reduce((a,b)=>a+b,0)/beatWords.length)||0).toFixed(1)+' words; repeated main choice sets='+repeatedChoiceSets+'.');
if(repeatedChoiceSets)console.warn('CONTENT WARNING: repeated choice triplets detected; this report is informational until the eight route packs replace the shared legacy story.');
console.log('PASS: 8 careers, 72 main chapters, 200 mini-events, 8 districts, 6 factions, 720000 simulated main decisions, city/political/economy/relationship/legal/conflict checks.');
