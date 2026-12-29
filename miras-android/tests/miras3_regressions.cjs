'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||'miras-android/app/src/main/assets';
const names=['miras-world.js','miras-consequences.js','miras3-hub.js','miras3-content.js','miras3-prose.js','miras3-engine.js'];
const window={};
const sandbox={window,console,Date,Math,JSON,Number,String,Object,Array,Map,Set,Intl};
vm.createContext(sandbox);
for(const name of names){
 const file=path.join(root,name);
 assert.ok(fs.existsSync(file),'Missing Miras 3 module '+file);
 vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:name,timeout:10000});
}
const {MirasWorld:W,MirasConsequences:C,MirasHub:H,Miras3Content:D,Miras3Prose:P,Miras3:E}=window;
assert.ok(W&&C&&H&&D&&P&&E,'All 3.0 modules are linked in dependency order');
assert.equal(P.validate().ok,true,JSON.stringify(P.validate().errors));
assert.equal(P.validate().openingExpansions,24);
assert.equal(P.validate().outcomeExpansions,72);
const audit=E.validate();
if(!audit.ok)console.error('MIRAS 3.0 CONTENT VALIDATION',JSON.stringify(audit,null,2));
assert.equal(audit.ok,true,'world and content validators must pass');
assert.equal(audit.routes,8);
assert.equal(audit.worlds,24);
assert.equal(audit.authoredChapters,24,'Only the explicitly authored 3-scene vertical slice per career is counted');
assert.equal(audit.plannedChapters,320,'Eight separate 40-chapter seasons are planned');
assert.equal(D.ROUTE_IDS.length,8);
assert.equal(W.validatePackets().ok,true);

const knownSprites=new Set(['ben','mentor','partner','rival','police','ally','mother']);
const knownEnv=new Set(D.ENVIRONMENTS);
const usedLines=new Set();
let choices=0;
for(const id of D.ROUTE_IDS){
 const route=D.ROUTES[id];
 assert.equal(route.chapters.length,3,id+' has three explicitly authored pilot chapters');
 assert.equal(route.contentStatus,'vertical-slice-3-of-40');
 assert.ok(route.soundscape.id&&route.visual.palette&&route.tone,id+' has route identity');
 assert.equal(route.episodeArcs.length,5);
 for(const ch of route.chapters){
  assert.ok(knownEnv.has(ch.env),ch.id+' environment exists');
  assert.ok(P.words(ch.opening)>=180,ch.id+' long-form opening meets 180-word floor');
  for(const key of ch.cast)assert.ok(route.cast[key],ch.id+' references declared cast '+key);
  for(const [key,meta] of Object.entries(route.cast))assert.ok(knownSprites.has(meta.sprite),id+' uses registered sprite '+key);
  for(const turn of ch.turns){
   assert.ok(route.cast[turn.speaker],ch.id+' speaker is defined');
   assert.ok(turn.emotion&&turn.line);
   const line=turn.line.trim().toLocaleLowerCase('tr-TR');
   assert.ok(!usedLines.has(line),'No repeated dialogue line across routes: '+line);
   usedLines.add(line);
  }
  assert.ok(ch.choices.length>=2&&ch.choices.length<=4);
  for(const choice of ch.choices){
   choices++;
   assert.ok(P.words(choice.outcome)>=75,choice.id+' distinct outcome meets 75-word floor');
   assert.equal(C.validateChoice(choice).length,0,ch.id+'/'+choice.id+' causal trace is valid');
   assert.ok(choice.pendingConsequences.length||choice.exitSeal.opens.length||choice.exitSeal.seals.length);
   assert.ok(choice.worldPacketId&&W.byId[choice.worldPacketId],choice.id+' is linked to a world packet');
   assert.equal(choice.factionId,W.byId[choice.worldPacketId].factionId);
   for(const p of choice.pendingConsequences){
    assert.ok(p.dueAfterSceneAdvances>=2&&p.dueAfterSceneAdvances<=6);
    assert.ok(p.event.sceneId&&p.event.turns.length);
    const cast=new Set(p.event.cast||[]);
    for(const turn of p.event.turns)assert.ok(cast.has(turn.speaker),p.event.sceneId+' has declared event speaker '+turn.speaker);
   }
  }
 }
 const legacy={version:2,slot:1,playerName:'Test Player',firstName:'Test',lastName:'Player',age:18,career:{path:id}};
 const m=E.startCareer(legacy,id);
 assert.ok(legacy.miras3===m,'3.0 data is namespaced under legacy save');
 assert.equal(m.resources.dirtyMoney,0);
 assert.equal(m.resources.cleanMoney,route.initialResources.cleanMoney);
 assert.equal(H.dashboard(m).bankBalance,0,'initial clean money is not duplicated in bank');
 assert.ok(m.hub.family.members.length>0,id+' family is carried into the life hub');
 const result=E.commitChoice(legacy,route.chapters[0],route.chapters[0].choices[0]);
 assert.equal(result.ok,true,id+' first authored choice is playable');
 assert.ok(m.sceneHistory.includes(route.chapters[0].id));
 assert.ok(m.activeFactionIds.includes(route.chapters[0].choices[0].factionId),id+' has the selected primary/family world reachable after chapter 1');
 assert.equal(E.startCareer(legacy,id),m,'reopening the same save resumes instead of resetting the career');
 assert.equal(m.episode.completedChapterIds.length,1);
 for(const ch of route.chapters){
  const options=E.availableChoices(m,ch);
  assert.ok(options.some(x=>x.available),id+'/'+ch.id+' has at least one reachable choice');
 }
}
assert.equal(choices,72,'24 authored chapters × 3 meaningful options each');

const underworldLegacy={version:2,slot:1,playerName:'Ali Kaya',firstName:'Ali',lastName:'Kaya',age:18,career:{path:'underworld'}};
const m=E.startCareer(underworldLegacy,'underworld');
const u=D.ROUTES.underworld;
const accepted=u.chapters[0].choices.find(x=>x.id==='uw01_accept_advance');
const c1=E.commitChoice(underworldLegacy,u.chapters[0],accepted);
assert.equal(c1.ok,true);
assert.equal(m.resources.dirtyMoney,4500,'underworld advance is tracked as dirty money');
assert.equal(E.commitChoice(underworldLegacy,u.chapters[0],accepted).ok,false,'a completed chapter cannot apply the same choice twice');
assert.equal(m.resources.dirtyMoney,4500,'duplicate chapter submission cannot duplicate cash');
assert.equal(W.totalDebt(m),24000,'creditor-specific debt increases from 18000 to 24000');
assert.ok(m.resources.stain.includes('accepted_crew_advance'));
assert.equal(m.flags.crewAdvanceAccepted,true,'choice memory/flags are carried into world state');
assert.ok(m.activeFactionIds.includes('liman_ekibi'),'the port crew packet becomes reachable');
const c2=E.commitChoice(underworldLegacy,u.chapters[1],u.chapters[1].choices[0]);
assert.equal(c2.ok,true);
assert.equal(m.consequenceHistory.filter(x=>x.id==='uw01_accept_advance__three_nights_collection').length,0,'three-advance consequence does not fire early');
const c3=E.commitChoice(underworldLegacy,u.chapters[2],u.chapters[2].choices[0]);
assert.equal(c3.ok,true);
const fired=m.consequenceHistory.filter(x=>x.id==='uw01_accept_advance__three_nights_collection');
assert.equal(fired.length,1,'delayed collection consequence fires exactly once on third scene advance');
assert.equal(fired[0].firedAtAdvance,3);
assert.equal(W.totalDebt(m),24900,'delayed creditor balance is applied');
assert.equal(m.readyConsequences.length,1,'fired story event remains in the saved presentation queue');
assert.equal(m.readyConsequences[0].id,'uw01_accept_advance__three_nights_collection');
assert.ok(C.consumeReady(m,'uw01_accept_advance__three_nights_collection'));
assert.equal(m.readyConsequences.length,0,'story UI can consume the event once');
assert.ok(m.resources.heat>=11,'delayed heat effect is applied');
assert.ok(m.resources.stain.includes('family_exposed_to_crew_debt'));
assert.ok(m.sealedDoors.includes('underworld:quiet_family_life'),'delayed door seal is recorded');
C.advance(m,'underworld_test_scene_4');
assert.equal(m.consequenceHistory.filter(x=>x.id==='uw01_accept_advance__three_nights_collection').length,1,'fired consequences never repeat');

const hubLegacy={version:2,slot:2,playerName:'Test Entrepreneur',firstName:'Test',lastName:'Entrepreneur',age:18,career:{path:'entrepreneur'}};
const hm=E.startCareer(hubLegacy,'entrepreneur');
hm.resources.cleanMoney=15000;
assert.equal(H.action(hm,{id:'deposit-1',type:'bank.deposit',amount:1500}).ok,true);
assert.equal(hm.hub.finance.bankBalance,1500);
const beforeDirty=hm.hub.finance.bankBalance;
hm.resources.cleanMoney=0;hm.resources.dirtyMoney=5000;
assert.equal(H.action(hm,{id:'dirty-deposit',type:'bank.deposit',amount:1}).ok,false,'dirty money cannot enter the legal bank account');
assert.equal(hm.hub.finance.bankBalance,beforeDirty);
hm.resources.cleanMoney=15000;
assert.equal(H.action(hm,{id:'buy-kent',type:'investment.buy',symbol:'KENT',amount:10}).ok,true);
assert.equal(hm.hub.finance.portfolio.KENT.shares,10);
const sold=H.action(hm,{id:'sell-kent',type:'investment.sell',symbol:'KENT',amount:5});
assert.equal(sold.ok,true);
assert.equal(hm.hub.finance.portfolio.KENT.shares,5);
hm.resources.cleanMoney=-5000;
 assert.equal(H.action(hm,{id:'impossible-home',type:'home.purchase',name:'Yanlış',amount:1000}).ok,false,'negative wallet cash cannot be offset against bank funds');
hm.resources.cleanMoney=15000;
 assert.equal(H.action(hm,{id:'home-1',type:'home.purchase',name:'İlk Ev',amount:6000}).ok,true);
assert.equal(hm.hub.assets.home.name,'İlk Ev');
assert.equal(H.action(hm,{id:'family-help',type:'family.gift',personId:'mother',amount:500}).ok,true);
assert.equal(H.action(hm,{id:'new-phone',type:'phone.upgrade',model:'Miras X Pro',amount:300}).ok,true);
assert.equal(H.action(hm,{id:'message-1',type:'phone.message',contactId:'mother',text:'Akşam eve geliyorum.'}).ok,true);
assert.equal(H.action(hm,{id:'post-1',type:'social.publish',text:'Yeni bir döneme başlıyorum.',reach:250,quality:80}).ok,true);
assert.equal(H.action(hm,{id:'buy-kent',type:'investment.buy',symbol:'KENT',amount:10}).duplicate,true,'hub actions are idempotent by action id');
const market1=H.advanceMarket(hm);
assert.ok(market1.KENT>0&&market1.MAVI>0&&market1.GIDA>0&&market1.ENER>0);
assert.ok(H.validate(hm).ok);
for(let i=1;i<=40;i++)E.addChapter(hm,{id:'episode1_chapter_'+i});
const completed=H.completeEpisode(hm,40);
assert.equal(completed.ok,true,'life hub unlocks after 40 chapters');
assert.equal(hm.hub.unlocked,true);
assert.equal(H.dashboard(hm).home,'İlk Ev');
assert.equal(H.nextEpisode(hm).episode,2);
assert.equal(hm.episode.completedChapterIds.length,0);
assert.equal(hm.hub.unlocked,false,'new episode starts after leaving the hub');

const familyState=W.createState('underworld',1000);
 familyState.hub=H.create({displayName:'Test',profession:'Test'},0);
 familyState.hub.family.members=[{id:'mother',name:'Nesrin',relation:60,trust:50}];
 W.applyEffects(familyState,{loyalty:{family:10}},'family-test');
 assert.equal(familyState.hub.family.members[0].relation,66,'family loyalty changes the life-hub relationship');
 assert.equal(familyState.hub.family.members[0].trust,55,'family loyalty changes trust');
 const retryState=W.createState('test',1000);
const critical={id:'critical',critical:true,title:'Test',detail:'Test',outcome:'Test',pendingConsequences:[{id:'later',dueAfterSceneAdvances:3,event:{sceneId:'later_scene',turns:[{speaker:'x',emotion:'calm',line:'later'}]}}]};
assert.equal(C.enqueue(retryState,critical,'start').length,1);
assert.equal(C.enqueue(retryState,critical,'start').length,0,'same choice cannot duplicate pending consequences');
console.log('PASS: 8 distinct careers, 24 world packets, 24 authored chapters, 72 choices, 3–6 scene consequence scheduling, creditor ledgers, clean/dirty money, door seals, hub/bank/investments/family/phone/social/assets and 40-chapter episode gate.');
console.log('CONTENT STATUS: 24/320 chapters authored; 296 episode chapters remain to be written and tested.');
