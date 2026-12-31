const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2],'utf8');
const scripts=[...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)].filter(m=>!/(?:^|\\s)src\\s*=/.test(m[1]));
assert.ok(scripts.length,'Inline game script missing');
const source=scripts.at(-1)[2].replace(/\\binit3D\\(\\);\\s*menu\\(\\);?\\s*$/,'');
function el(id=''){
  const classes=new Set();
  return {
    id,style:{},children:[],textContent:'',innerHTML:'',onclick:null,disabled:false,dataset:{},
    classList:{add(...v){v.forEach(x=>classes.add(x))},remove(...v){v.forEach(x=>classes.delete(x))},toggle(v,on){if(on===undefined){if(classes.has(v))classes.delete(v);else classes.add(v)}else if(on)classes.add(v);else classes.delete(v)},contains(v){return classes.has(v)}},
    append(...v){this.children.push(...v)},replaceChildren(...v){this.children=[...v]},
    insertAdjacentHTML(_where,v){this.innerHTML+=v},addEventListener(){},querySelector(){return null},
    querySelectorAll(){return[]},remove(){},setAttribute(){},getAttribute(){return null}
  };
}
const elements=new Map();
const document={
  hidden:false,head:el('head'),body:el('body'),documentElement:el('html'),
  getElementById(id){if(!elements.has(id))elements.set(id,el(id));return elements.get(id)},
  createElement:el,addEventListener(){},querySelector(){return null},querySelectorAll(){return[]}
};
const stored=new Map();
const localStorage={setItem(k,v){stored.set(k,String(v))},getItem(k){return stored.get(k)||null},removeItem(k){stored.delete(k)}};
const context={console,document,localStorage,window:{localStorage,devicePixelRatio:1},navigator:{userAgent:'node-test'},setInterval(){return 1},clearInterval(){},setTimeout(){return 1},clearTimeout(){},confirm(){return true},alert(){},Intl,Date,Math,JSON,Number,String,Object,Array,Set,Map,Float32Array,Uint8Array};
context.globalThis=context;vm.createContext(context);vm.runInContext(source,context);
const api=context.YERIN_ALTI;
assert.ok(api,'YERİN ALTI game engine missing');
assert.ok(api.UI,'Reference UI layer missing');
const state=context.initialCareerState(1,'Arda','Kaya','underworld','middle','male');
api.setState(state);
const root=document.getElementById('in');
const screens=[
  ['home','Ana Sayfa'],
  ['create','Karakter Oluştur'],
  ['episodes','Hikâye'],
  ['city','Şehir Haritası'],
  ['team','Karargâh'],
  ['relations','İlişkiler'],
  ['phone','Telefon'],
  ['intel','İstihbarat'],
  ['economy','Şirketler'],
  ['operations','Operasyon'],
  ['critical','Kritik Karar']
];
for(const [screen,label] of screens){
  api.UI.render(screen);
  assert.ok(root.innerHTML.includes('ya-app'),screen+' must render the shared mobile shell');
  assert.ok(root.innerHTML.toLocaleLowerCase('tr-TR').includes(label.toLocaleLowerCase('tr-TR')),screen+' must render its screen heading');
  assert.ok(root.innerHTML.includes('ya-bottom-nav'),screen+' must retain the bottom navigation');
}
api.UI.render('city');
assert.equal((root.innerHTML.match(/data-district=/g)||[]).length,8,'City map must expose all eight interactive districts');
api.UI.render('team');
assert.ok(root.innerHTML.includes('art/portrait-baran.svg'),'Team cards must use local character artwork');
api.UI.render('intel');
assert.ok(root.innerHTML.includes('Y-417'),'Intelligence screen must show the active investigation file');
const currentState=api.getState();\nconst before=api.ensureYerinState(currentState).districts.beyoglu.publicSupport;
api.UI.performAction('community');
assert.ok(api.ensureYerinState().districts.beyoglu.publicSupport>before,'Community operation must update city state');
assert.ok(stored.has('yerinAltiWorldV1'),'UI actions must persist the world state');
console.log('PASS: 11 reference screens, 8 interactive districts, local character art, Y-417 dossier, gameplay action and local persistence');
