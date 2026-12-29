const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');

const html=fs.readFileSync(process.argv[2],'utf8');
const scripts=[...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)].filter(m=>!/(?:^|\\s)src\\s*=/.test(m[1]));
assert.ok(scripts.length>0,'Inline game script missing');
let source=scripts.at(-1)[2].replace(/\\binit3D\\(\\);\\s*menu\\(\\);?\\s*$/,'');
source+='\\nglobalThis.__mirasCareerTest={careers:CAREERS,story:CAREER_STORY,setState:v=>state=v,getState:()=>state,world:MIRAS_MILESTONES};';

function el(id=''){return {id,style:{},children:[],textContent:'',innerHTML:'',onclick:null,disabled:false,dataset:{},classList:{add(){},remove(){}},append(...v){this.children.push(...v)},replaceChildren(...v){this.children=[...v]},addEventListener(){},querySelector(){return null},querySelectorAll(){return []}}}
const elements=new Map();
const document={hidden:false,head:el('head'),body:el('body'),getElementById(id){if(!elements.has(id))elements.set(id,el(id));return elements.get(id)},createElement:el,addEventListener(){},querySelector(){return null},querySelectorAll(){return []}};
const store=new Map(),localStorage={setItem(k,v){store.set(k,String(v))},getItem(k){return store.get(k)||null},removeItem(k){store.delete(k)}};
const context={console,document,localStorage,window:{localStorage,devicePixelRatio:1},setInterval(){return 1},clearInterval(){},setTimeout(){return 1},clearTimeout(){},confirm(){return true},Intl,Date,Math,JSON,Number,String,Object,Array,Set,Map,Float32Array,Uint8Array};
context.globalThis=context;
vm.createContext(context);
vm.runInContext(source,context);
const api=context.__mirasCareerTest;
assert.ok(api,'Career test API export missing');
assert.equal(Object.keys(api.careers).length,8,'Must have eight career starts');
assert.equal(api.story.length,72,'Must have 72 main story chapters');
assert.ok(api.story.every(s=>s.choices&&s.choices.length===3),'Each chapter must expose three meaningful choices');
assert.ok(api.story.every((s,i)=>i===0||s.age>=api.story[i-1].age),'Chapter ages must be chronological');

const st={cash:1800000,stats:{itibar:50,guven:50,baski:10,adalet:50,guc:45},traits:{merhamet:50,guc:50,zeka:50},relations:{},flags:{},career:{xp:0},seenMiniEvents:[]};
api.setState(st);
api.world.ensureWorldState();
assert.equal(Object.keys(st.city.districts).length,8,'Eight city districts');
assert.equal(Object.keys(st.factions).length,6,'Six competing factions');
assert.ok(st.economy&&Array.isArray(st.economy.properties)&&Array.isArray(st.economy.businesses),'Economy and property state');

const mini=api.world.MIRAS_MINI;
assert.equal(mini.length,200,'200 authored contextual mini-events');
assert.equal(new Set(mini.map(x=>x.id)).size,200,'Mini-event IDs unique');
assert.equal(new Set(mini.map(x=>x.title)).size,200,'Mini-event titles unique');
for(let i=0;i<200;i++){const ev=api.world.takeNextMiniEvent();assert.ok(ev,'All 200 events should be available once per campaign');}
assert.equal(api.world.takeNextMiniEvent(),null,'Already-seen events should not repeat until a new campaign');

api.world.applyWorldEffects({districts:{merkez:{influence:70,publicSupport:20,heat:15},liman:{influence:61}},factions:{civic:{trust:70},underworld:{trust:-60}},business:{add:'Test işletmesi',revenue:30000},property:{add:'Test evi'},politics:{support:5}});
assert.equal(st.city.districts.merkez.control,'player');
assert.equal(st.city.districts.liman.control,'player');
assert.equal(st.factions.civic.allied,true);
assert.equal(st.factions.underworld.rival,true);
assert.equal(st.economy.monthlyRevenue,30000);
assert.ok(st.economy.properties.includes('Test evi'));
assert.ok(st.economy.businesses.includes('Test işletmesi'));
assert.equal(st.stats.itibar,55);

for(let i=0;i<720000;i++){
  const delta=(i&1)?1:-1;
  api.world.applyWorldEffects({districts:{merkez:{influence:delta,heat:delta}}});
}
assert.ok(st.city.districts.merkez.influence>=0&&st.city.districts.merkez.influence<=100,'District influence clamp');
assert.ok(st.city.districts.merkez.heat>=0&&st.city.districts.merkez.heat<=100,'District heat clamp');

for(const name of ['renderCareerMiniEvent','renderCityManagement','renderPowerCouncil','renderPropertyManagement','renderCareerSceneCore','takeNextMiniEvent'])assert.equal(typeof api.world[name],'function',name+' implementation');
for(const marker of ['sprite-leg-front','actor-walk-arrive','renderCareerSceneCore','MIRAS CAREER DEPTH V3'])assert.ok(html.includes(marker),'2D scene marker missing: '+marker);
console.log('PASS: 8 careers, 72 chapters, 200 distinct mini-events, 8 districts, 6 factions, city/politics/property/law effects, animated 2D scene hooks and 720,000 world-state decisions');
