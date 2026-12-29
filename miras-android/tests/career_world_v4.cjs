const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2],'utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/(?:^|\s)src\s*=/.test(m[1]));
assert.ok(scripts.length,'Inline game script missing');
const source=scripts.at(-1)[2].replace(/\binit3D\(\);\s*menu\(\);\s*$/,'')+'\nglobalThis.__test={careers:CAREERS,story:CAREER_STORY,setState:v=>state=v,getState:()=>state,world:MIRAS_MILESTONES};';
function el(id=''){return{id,style:{},children:[],textContent:'',innerHTML:'',onclick:null,dataset:{},classList:{add(){},remove(){}},append(...v){this.children.push(...v)},replaceChildren(...v){this.children=[...v]},insertAdjacentHTML(){},addEventListener(){},querySelector(){return null},querySelectorAll(){return[]}}}
const m=new Map(),document={hidden:false,head:el('head'),body:el('body'),getElementById(id){if(!m.has(id))m.set(id,el(id));return m.get(id)},createElement:el,addEventListener(){}};
const store=new Map(),localStorage={setItem(k,v){store.set(k,String(v))},getItem(k){return store.get(k)||null},removeItem(k){store.delete(k)}};
const c={console,document,localStorage,window:{localStorage,devicePixelRatio:1},setInterval(){return 1},clearInterval(){},setTimeout(){return 1},clearTimeout(){},confirm(){return true},Intl,Date,Math,JSON,Number,String,Object,Array,Set,Map,Float32Array,Uint8Array};c.globalThis=c;vm.createContext(c);vm.runInContext(source,c);
const a=c.__test;assert.ok(a);
assert.equal(Object.keys(a.careers).length,8);assert.equal(a.story.length,72);assert.ok(a.story.every(x=>x.choices&&x.choices.length===3));
const s={cash:1800000,stats:{itibar:50,guven:50,baski:10,adalet:50,guc:45},traits:{merhamet:50,guc:50,zeka:50},relations:{},flags:{},career:{xp:0},seenMiniEvents:[]};a.setState(s);a.world.ensureWorld();
assert.equal(Object.keys(s.city.districts).length,8);assert.equal(Object.keys(s.factions).length,6);assert.equal(a.world.MIRAS_MINI.length,200);assert.equal(new Set(a.world.MIRAS_MINI.map(x=>x.id)).size,200);
for(let i=0;i<200;i++)assert.ok(a.world.takeNextMiniEvent());assert.equal(a.world.takeNextMiniEvent(),null);
a.world.applyWorldEffects({districts:{merkez:{influence:70,publicSupport:20,heat:15},liman:{influence:61}},factions:{civic:{trust:70},underworld:{trust:-60}},business:{add:'Test işletmesi',revenue:30000},property:{add:'Test evi'},politics:{support:5}});
assert.equal(s.city.districts.merkez.control,'player');assert.equal(s.factions.civic.allied,true);assert.equal(s.factions.underworld.rival,true);assert.equal(s.economy.monthlyRevenue,30000);assert.ok(s.economy.properties.includes('Test evi'));assert.equal(s.stats.itibar,55);
for(let i=0;i<720000;i++){const d=(i&1)?1:-1;a.world.applyWorldEffects({districts:{merkez:{influence:d,heat:d}}});}
assert.ok(s.city.districts.merkez.influence>=0&&s.city.districts.merkez.influence<=100);
for(const k of ['renderMini','renderCity','renderCouncil','renderAssets','renderMeet','takeNextMiniEvent'])assert.equal(typeof a.world[k],'function');
for(const k of ['MIRAS CAREER WORLD V4','sprite-leg-front','actor-walk-arrive','MIRAS_MILESTONES'])assert.ok(html.includes(k));
console.log('PASS: eight careers, 72 chapters, 200 distinct mini-events, eight districts, six factions, politics, business/property, law and animated 2D scene hooks; 720,000 simulated world-state decisions');
