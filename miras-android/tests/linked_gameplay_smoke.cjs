const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(process.argv[2], 'utf8');
const packMatch = html.match(/<script id="ya-story-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(packMatch,'story data missing');
const route = JSON.parse(packMatch[1]).route;
const scripts = id => {const m=html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)<\\/script>'));assert.ok(m,id+' missing');return m[1];};
const gameplay = scripts('yerin-alti-linked-gameplay-v2');
const operations = scripts('yerin-alti-operation-v3');
const runtime = scripts('yerin-alti-story-runtime-v3');
const app = {innerHTML:'',scrollTop:0,classList:{add(){},remove(){}}};
const navEl={style:{display:'flex'}},topEl={style:{display:'flex'}},mainEl={style:{}};
const shell={classList:{add(){},toggle(){}}};
const resources=Array.from({length:5},()=>({textContent:''}));
const resourceBar={querySelectorAll:()=>resources};
const document={readyState:'complete',getElementById(id){return ({app,'ya-shell':shell,'ya-side-nav':navEl,'ya-topbar':topEl,'ya-main':mainEl,'ya-resource-bar':resourceBar})[id]||null;},querySelectorAll(){return [];},addEventListener(type,fn,capture){}};
let lastScreen='';
const S={n:'Arda Kaya',av:0,bg:0,sp:0,cash:350000,rep:0,sus:10,day:1,ch:0,sel:4,ctrl:[10,10,10,10,10,10,10,10],biz:[0,0,0,0,NaN,2],eq:[0,0,0,0],fac:[50,35,50,30],team:[['Bora Demir','Sağ kol',92,'bora'],['Ezgi Yalçın','İstihbarat',85,'ezgi'],['Rıza Akkaya','Finans ve lojistik',78,'riza']],sk:[50,50,50,50,50,50],ap:4,msg:'',ya:{version:1,storyVersion:1,route:'underworld',chapter:0,beat:0,phase:'beats',choiceHistory:[{chapter:1,title:'Legacy'}],echoes:[],approaches:{family:1,crew:0,truth:0},flags:{},world:{debt:1250000},assignments:{bora:true,ezgi:true,riza:true},roster:{}}};
const context={document,console,Math,Date,JSON,Array,Object,Number,String,Boolean,RegExp,Set,Map,Intl,setTimeout:fn=>fn(),clearInterval(){},timer:null,localStorage:{setItem(){},getItem(){return null;}},save(){},maxAp:()=>4,cl:v=>Math.max(0,Math.min(100,Number(v)||0)),avg:xs=>xs.length?xs.reduce((a,b)=>a+Number(b||0),0)/xs.length:0,gateMode(){},renderTopbar(){},renderNav(){},
 S,D:[['Eyüp'],['Kağıthane'],['Şişli'],['Beşiktaş'],['Beyoğlu'],['Fatih'],['Zeytinburnu'],['Kadıköy']],
 IMG:{scene:'scene',hero:'hero',riza:'riza',file:'file',bora:'bora',ezgi:'ezgi',map:'map',menu:'menu',a0:'a0',a1:'a1',a2:'a2'},
 EQ:[['Zırhlı araç',2000000,'Kaçış'],['Silah deposu',1500000,'Baskın'],['Güvenli ev',3000000,'Şüphe'],['Sunucu odası',1000000,'Analiz']],
 BIZ:[['Kahvehane',500000,60000,-1],['Nakliye şirketi',2000000,250000,0],['İnşaat firması',5000000,700000,1],['Gece kulübü',8000000,1300000,3]],
 FAC:[['Karaoğlu'],['Demir'],['Siyaset'],['Emniyet']],
 YA_GAME:null,YA_NEW_START(){},YA_RESUME(){},YA_PICK_IMAGE:null,
 go(target){lastScreen=target;},
 YA_NEW_START(){context.S={...S, cash:350000,ya:{version:1,chapter:0,beat:0,phase:'prologue',prologueStep:0,choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{debt:1250000},assignments:{bora:true,ezgi:true,riza:true},roster:{}}};lastScreen='new';}
};
context.window=context;
context.YA_GAME={route,state:()=>context.S.ya,render:null,open:null};
vm.createContext(context);
vm.runInContext(gameplay,context,{timeout:3000});
vm.runInContext(operations,context,{timeout:3000});
vm.runInContext(runtime,context,{timeout:3000});

// The migration wrapper must preserve the legacy wallet/company/team, but reset the obsolete 4-chapter narrative.
context.YA_RESUME();
assert.equal(S.ya.storyVersion,3);
assert.equal(S.ya.phase,'prologue');
assert.equal(S.ya.chapter,0);
assert.ok(S.ya.legacyArchive.choiceHistory.length===1);
assert.equal(S.cash,350000);
assert.deepEqual(Array.from(S.biz).slice(0,4),[0,0,0,0]);
assert.ok(app.innerHTML.includes('Atölye Kapanırken'));

// Run the five-scene prologue and accept the intelligence offer.
for(let i=0;i<route.openingEvent.scenes.length;i++){
 assert.ok(app.innerHTML.includes(route.openingEvent.scenes[i].title));
 context.YA_PROLOGUE_NEXT();
}
assert.ok(app.innerHTML.includes('Teklifi kabul et'));
assert.ok(app.innerHTML.includes('Teklifi reddet'));
assert.equal((app.innerHTML.match(/<button class="ya-v3-choice/g)||[]).length,2);
context.YA_PROLOGUE_CHOOSE(0);
assert.equal(S.ya.prologueAccepted,true);
assert.ok(S.ya.world.intelligenceNetwork>=18);
context.YA_FINISH_PROLOGUE();
assert.equal(S.ya.phase,'beats');
assert.ok(app.innerHTML.includes(route.chapters[0].beats[0].title));

// Story scenes, decisions, delayed state, and the first territory-gated side mission.
for(let i=0;i<route.chapters[0].beats.length;i++)context.YA_V3_NEXT();
assert.ok(app.innerHTML.includes(route.chapters[0].question));
const before=S.cash;context.YA_V3_CHOOSE(0);
assert.equal(S.ya.phase,'outcome');assert.notEqual(S.cash,before);
context.YA_V3_ADVANCE();
assert.equal(S.ya.chapter,1);
// Force a save at the chapter-4 -> chapter-5 boundary and verify Beyoğlu side mission gate.
S.ya.chapter=3;S.ya.phase='outcome';S.ya.pendingChoice=route.chapters[3].choices[0].id;S.ctrl[4]=10;
context.YA_V3_ADVANCE();
assert.equal(S.ya.phase,'sidequest');assert.ok(app.innerHTML.includes('YAN GÖREV'));
context.YA_V3_SIDE_CHOOSE(0);
assert.equal(S.ya.chapter,4);assert.equal(S.ya.phase,'beats');assert.ok(S.ctrl[4]>=20);

// Verify every navigation screen points at the linked game system (not legacy empty placeholders).
context.go('map');assert.ok(app.innerHTML.includes('<svg'));assert.ok(app.innerHTML.includes('ŞEHİR ETKİ HARİTASI'));
context.go('team');assert.ok(app.innerHTML.includes('Bora Demir'));assert.ok(app.innerHTML.includes('GÖREVDE'));
context.go('intel');assert.ok(app.innerHTML.includes('DOSYA Y-417'));
context.go('hq');assert.ok(app.innerHTML.includes('Zırhlı araç'));
context.go('biz');assert.ok(app.innerHTML.includes('ŞİRKETLER · EKONOMİ'));
context.go('rel');assert.ok(app.innerHTML.includes('İLİŞKİLER'));
context.go('jobs');assert.ok(app.innerHTML.includes('ÜÇ AŞAMA')||app.innerHTML.includes('OPERASYON'));
assert.ok(!app.innerHTML.includes('+NaN'),'business-cover math must never render NaN');

// Operations, inventory, and business purchases remain connected to the world state.
S.ap=4;S.cash=12000000;
context.YA_START_OPERATION();
assert.equal(S.ya.activeOperation.stage,0);
context.YA_OPERATION_STEP('verify');assert.equal(S.ya.activeOperation.stage,1);
context.YA_OPERATION_STEP('coordinate');assert.equal(S.ya.activeOperation.stage,2);
context.YA_OPERATION_STEP('vehicle');assert.equal(S.ya.activeOperation.finished,true);assert.ok(S.ya.activeOperation.result);
context.YA_CLOSE_OPERATION();
context.YA_BUY_GEAR(0);assert.equal(S.eq[0],1);
context.YA_BUY_BUSINESS(0);assert.equal(S.biz[0],1);

// Refusal is a hard terminal ending, with no in-world continuation route.
const rejectS={...S,cash:200000,rep:0,sus:10,ap:4,ya:{version:1,storyVersion:3,chapter:0,beat:0,phase:'prologue',prologueStep:5,choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{},assignments:{bora:true},roster:{}}};
context.S=rejectS;context.YA_GAME.state=()=>context.S.ya;context.YA_RENDER_PROLOGUE();context.YA_PROLOGUE_CHOOSE(1);
assert.equal(rejectS.ya.gameOver,true);assert.equal(rejectS.ya.phase,'game-over');assert.ok(app.innerHTML.includes('AĞIRLAŞTIRILMIŞ MÜEBBET'));
context.go('home');assert.equal(rejectS.ya.phase,'game-over');assert.ok(app.innerHTML.includes('OYUN BİTTİ'));

console.log('YERİN ALTI linked gameplay V3 PASS: save migration, accept/reject prologue, chapter decisions, side-mission territory gate, map, crew, intelligence, HQ, companies, relationships, three-stage operations and inventory links.');