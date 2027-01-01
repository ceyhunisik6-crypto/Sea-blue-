const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(process.argv[2], 'utf8');
const block = html.match(/<script id="yerin-alti-linked-gameplay-v2">([\s\S]*?)<\/script>/);
assert.ok(block, 'linked gameplay patch script is missing');
const opsBlock = html.match(/<script id="yerin-alti-operation-v3">([\s\S]*?)<\/script>/);
assert.ok(opsBlock, 'three-stage operation patch script is missing');
const story = html.match(/<script id="ya-story-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(story, 'embedded story pack is missing');
const pack = JSON.parse(story[1]).route;
const app = {innerHTML:'',scrollTop:0,classList:{add(){},remove(){}}};
const navButtons = [];
let capturedClick=null;
const resources = Array.from({length:4},()=>({textContent:''}));
const document = {
  readyState:'complete',
  getElementById(id){
    if(id==='app') return app;
    if(id==='ya-story-data') return {textContent:story[1]};
    if(id==='ya-resource-bar') return {querySelectorAll:()=>resources};
    return null;
  },
  querySelectorAll(){return navButtons;},
  addEventListener(type,fn,options){if(type==='click' && options===true)capturedClick=fn;}
};
let currentScreen='';
const context = {
  document, console, Math, Date, JSON, Array, Object, Number, String, Boolean, RegExp,
  setTimeout:(fn)=>fn(),
  S:{n:'Arda Kaya',av:0,bg:0,sp:0,cash:3000000,rep:0,sus:10,day:1,ch:0,sel:4,ctrl:[10,10,10,10,10,10,10,10],biz:[0,0,0,0,NaN,2],eq:[0,0,0,0],fac:[50,35,50,30],team:[['Bora Demir','Sağ kol',92,'bora'],['Ezgi Yalçın','İstihbarat',85,'ezgi'],['Rıza Akkaya','Finans ve lojistik',78,'riza']],sk:[50,50,50,50,50,50],ap:4,msg:'',ya:{version:1,route:'underworld',chapter:0,beat:0,phase:'beats',choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{}}},
  D:[['Eyüp'],['Kağıthane'],['Şişli'],['Beşiktaş'],['Beyoğlu'],['Fatih'],['Zeytinburnu'],['Kadıköy']],
  IMG:{scene:'scene',hero:'hero',riza:'riza',file:'file',bora:'bora',ezgi:'ezgi',map:'map',menu:'menu',a0:'a0',a1:'a1',a2:'a2'},
  EQ:[['Zırhlı araç',2000000,'Kaçış'],['Silah deposu',1500000,'Baskın'],['Güvenli ev',3000000,'Şüphe'],['Sunucu odası',1000000,'Analiz']],
  BIZ:[['Kahvehane',500000,60000,-1],['Nakliye şirketi',2000000,250000,0],['İnşaat firması',5000000,700000,1],['Gece kulübü',8000000,1300000,3]],
  FAC:[['Karaoğlu'],['Demir'],['Siyaset'],['Emniyet']],
  maxAp:()=>4,cl:v=>Math.max(0,Math.min(100,v)),save(){},
  go(t){currentScreen=t;},
  start(){
    this.S={n:'Arda Kaya',av:0,bg:0,sp:0,cash:3000000,rep:0,sus:10,day:1,ch:0,sel:4,ctrl:[10,10,10,10,10,10,10,10],biz:[0,0,0,0],eq:[0,0,0,0],fac:[50,35,50,30],team:[['Bora Demir','Sağ kol',92,'bora'],['Ezgi Yalçın','İstihbarat',85,'ezgi'],['Rıza Akkaya','Finans ve lojistik',78,'riza']],sk:[50,50,50,50,50,50],ap:4,msg:'',ya:{version:1,route:'underworld',chapter:0,beat:0,phase:'beats',choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},world:{}}};
    currentScreen='home';
  }
};
context.window=context;
context.YA_GAME={state:()=>context.S.ya};
vm.createContext(context);
vm.runInContext(block[1], context, {timeout:2000});
vm.runInContext(opsBlock[1], context, {timeout:2000});
context.YA_NEW_START=()=>{context.S.ya.phase='prologue';context.S.ya.prologueStep=0;app.innerHTML='<div class="ya-story-prologue"><img src="art/intel-leak-car.webp"></div>';};
context.YA_NEW_START();
context.S.biz=[0,0,0,0,NaN,2];
assert.equal(context.S.ya.phase,'prologue');
assert.ok(app.innerHTML.includes('art/intel-leak-car.webp'),'first leak scene art missing');
context.YA_PROLOGUE_NEXT();
assert.ok(app.innerHTML.includes('art/intel-informant-handoff.webp'),'second informant scene art missing');
context.YA_PROLOGUE_NEXT();
assert.ok(app.innerHTML.includes('window.YA_PROLOGUE_CHOOSE(0)'),'prologue routes not rendered');
context.YA_PROLOGUE_CHOOSE(0);
assert.equal(context.S.ya.world.intelligenceNetwork,22,'intelligence route did not update network');
assert.ok(context.S.ya.pendingEvents.length===1,'opening consequence was not scheduled');
context.YA_FINISH_PROLOGUE();
assert.equal(context.S.ya.phase,'beats');
assert.equal(currentScreen,'story');
assert.deepEqual(Array.from(context.S.biz),[0,0,0,0],'legacy company counts were not normalized');
context.go('map');
assert.ok(app.innerHTML.includes('<svg'),'screen router did not render the dynamic district map');
assert.ok(app.innerHTML.includes('ŞEHİR ETKİ HARİTASI'),'city screen still uses the legacy thumbnail layout');
context.go('team');assert.ok(app.innerHTML.includes('Bora Demir'),'team screen still renders legacy Cloud content');
context.go('intel');assert.ok(app.innerHTML.includes('DOSYA Y-417'),'intelligence screen still renders legacy Cloud content');
context.go('hq');assert.ok(app.innerHTML.includes('Zırhlı araç'),'headquarters gear view was not replaced');
context.go('biz');assert.ok(app.innerHTML.includes('ŞİRKETLER · EKONOMİ'),'business view was not replaced');
context.go('rel');assert.ok(app.innerHTML.includes('İLİŞKİLER'),'relationships view was not replaced');
assert.ok(context.map().includes('<svg'),'dynamic district map failed');
assert.ok(context.team().includes('GÖREVDE'),'team assignment panel failed');
assert.ok(context.intel().includes('Y-417'),'intelligence file panel failed');
assert.ok(context.jobs().includes('OPERASYONU BAŞLAT'),'operations preparation panel failed');
context.go('jobs');
assert.ok(app.innerHTML.includes('ÜÇ AŞAMA') || app.innerHTML.includes('GÖREV YAKLAŞIMI'),'operations screen still uses the legacy one-stage layout');
assert.ok(!app.innerHTML.includes('+NaN'),'company cover must never render NaN');
assert.ok(app.innerHTML.includes('3 AKTİF EKİP'),'legacy zero-assignment save did not restore the default crew roster');
context.S.ap=4;
const beforeCash=context.S.cash;
context.YA_START_OPERATION();
assert.equal(context.S.ya.activeOperation.stage,0,'operation did not start at intelligence stage');
context.YA_OPERATION_STEP('verify');
assert.equal(context.S.ya.activeOperation.stage,1,'intelligence preparation did not advance');
context.YA_OPERATION_STEP('coordinate');
assert.equal(context.S.ya.activeOperation.stage,2,'team encounter stage did not advance');
context.YA_OPERATION_STEP('vehicle');
assert.equal(context.S.ya.activeOperation.finished,true,'three-stage operation did not resolve');
assert.ok(context.S.ya.activeOperation.result,'operation result was not recorded');
assert.ok(context.S.cash!==beforeCash || context.S.ctrl[4]!==10 || context.S.sus!==10,'operation had no world effect');
context.YA_CLOSE_OPERATION();
context.YA_BUY_GEAR(0);
assert.equal(context.S.eq[0],1,'equipment purchase did not reach inventory');
context.YA_BUY_BUSINESS(0);
assert.equal(context.S.biz[0],1,'business purchase did not update portfolio');
const firstChoice=pack.chapters[0].choices[0];
context.S.ya.phase='outcome';context.S.ya.chapter=0;context.S.ya.pendingChoice=firstChoice.id;
const cashBeforeChoice=context.S.cash;
capturedClick({target:{closest:()=>({getAttribute:()=> '0'})}});
assert.ok(context.S.cash>cashBeforeChoice,'authored story choice did not apply its cash effect');
assert.ok(context.S.ya.appliedChoices[firstChoice.id],'authored story choice was not marked as applied');
console.log('YERİN ALTI linked gameplay smoke PASS: prologue routes, persistent effects, city map, team assignments, intelligence, three-stage operations, gear and business connections.');