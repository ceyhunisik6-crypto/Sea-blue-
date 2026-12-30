'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||'miras-android/app/src/main/assets';
const names=['miras-world.js','miras-consequences.js','miras3-hub.js','miras3-contracts.js','miras3-economy.js','miras3-story-graph.js','miras3-save-adapter.js','miras3-content.js','miras3-career-progression.js','miras3-pack1-additions.js','miras3-pack1-chapter5.js','miras3-pack1-prose.js','miras3-pack1-chapter5-prose.js','miras3-pack1-chapters6-7.js','miras3-pack1-chapters6-7-prose.js','miras3-pack1-chapters8-10.js','miras3-pack1-chapters8-10-prose.js','miras3-pack1-chapters11-15.js','miras3-pack1-chapters11-15-prose.js','miras3-prose.js','miras3-character-arcs.js','miras3-premium-choices.js','miras3-depth-authored-a.js','miras3-depth-authored-b.js','miras3-depth-authored-c.js','miras3-depth-authored-d.js','miras3-world-packet-contract.js','miras3-integration.js','miras3-engine.js','miras3-ui.js','miras3-life-hub.js'];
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
assert.ok(window.Miras3UI&&typeof window.Miras3UI.renderScene==='function','Miras 3.0 preview UI module is loaded');
const menuSource=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.ok(menuSource.includes('MİRAS 3.1 · YENİ HİKÂYE KARİYERİ')&&menuSource.includes("quickStart').onclick=()=>window.Miras3UI.openCreator()"),'new eight-world story is the primary career entry');
assert.ok(menuSource.includes('AYRINTILI KARİYER OLUŞTUR · 8 AYRI HİKÂYE')&&menuSource.includes("classicQuickStart').onclick=()=>{const free=[1,2,3,4].find(i=>!readSlot(i));if(free)window.Miras3UI.openCreator(free)"),'secondary start routes into the same separate career creator');
assert.ok(menuSource.includes('function startNew(slot){return window.Miras3UI.openCreator(slot);'),'new careers cannot start the shared legacy career story');
const uiSource=fs.readFileSync(path.join(root,'miras3-ui.js'),'utf8');
const lifeHubSource=fs.readFileSync(path.join(root,'miras3-life-hub.js'),'utf8');
assert.ok(window.Miras3CareerProgression&&uiSource.includes('enterScene(state,chapter)'),'profession-specific age and career-stage progression is connected to the live scene');
assert.ok(lifeHubSource.includes('lifeVaultDeposit')&&lifeHubSource.includes('lifeVaultWithdraw')&&lifeHubSource.includes('lifePayDebt'),'life hub exposes reserve controls and arrears repayment');
assert.ok(uiSource.includes('setCareerProfile(r.id)')&&uiSource.includes('MirasAudio.choice()')&&uiSource.includes('MirasAudio.dialogue()')&&uiSource.includes('MirasAudio.transition()'),'career-specific ambience and interaction cues are wired into the actual UI');
assert.ok(uiSource.includes('function openCreator(requestedSlot)'),'Miras creator honors the selected empty save slot');
assert.ok(menuSource.includes("go.textContent='Yeni Miras 3.1 kariyeri';go.onclick=()=>window.Miras3UI.openCreator(i)"),'empty career slots open the new story, not the legacy mode');
assert.ok(uiSource.includes("(env==='street'||env==='garage')"),'underworld street and garage scenes can activate rain ambience');
assert.ok(window.Miras3LifeHub&&typeof window.Miras3LifeHub.render==='function','Miras 3.0 persistent life hub UI module is loaded');
assert.ok(window.Miras3Contracts&&window.Miras3Economy&&window.Miras3StoryGraph&&window.Miras3SaveAdapter&&window.Miras3Integration,'Miras 3.1 runtime modules are loaded before the engine');
const integrationAudit=window.Miras3Integration.validate();
assert.equal(integrationAudit.ok,true,'Miras 3.1 authored character pack, world contract and graph references validate: '+integrationAudit.errors.join(' | '));
assert.equal(window.Miras3Integration.validate().authoredScenes,40,'all eight careers have five hand-authored chapter 11–15 dialogue scenes');
assert.equal(window.Miras3Integration.validate().personalizedScenes,120,'every scene has its own central question and character owner');
assert.equal(window.Miras3Integration.validate().personalizedChoices,366,'all authored and premium choices have a unique persistent narrative branch key');

const gameHtml=fs.readFileSync(path.join(root,'index.html'),'utf8');
const uiScriptOrder=['miras3-contracts.js','miras3-economy.js','miras3-story-graph.js','miras3-save-adapter.js','miras3-content.js','miras3-pack1-additions.js','miras3-pack1-chapter5.js','miras3-pack1-prose.js','miras3-pack1-chapter5-prose.js','miras3-pack1-chapters6-7.js','miras3-pack1-chapters6-7-prose.js','miras3-pack1-chapters8-10.js','miras3-pack1-chapters8-10-prose.js','miras3-pack1-chapters11-15.js','miras3-pack1-chapters11-15-prose.js','miras3-prose.js','miras3-character-arcs.js','miras3-premium-choices.js','miras3-depth-authored-a.js','miras3-depth-authored-b.js','miras3-depth-authored-c.js','miras3-depth-authored-d.js','miras3-world-packet-contract.js','miras3-integration.js','miras3-engine.js'];
let lastScriptIndex=-1;
for(const scriptName of uiScriptOrder){const nextIndex=gameHtml.indexOf('<script src="'+scriptName+'"></script>');assert.ok(nextIndex>lastScriptIndex,'Miras 3.0 content modules load in dependency order: '+scriptName);lastScriptIndex=nextIndex;}
assert.ok(gameHtml.includes('window.Miras3UI.openCreator()'),'main menu exposes the Miras 3.0 preview creator');
assert.ok(gameHtml.includes('function miras3PreviewMode()'),'saved Miras 3.0 preview slots use their own render dispatch');
assert.ok(gameHtml.includes("saved.gameMode==='miras3-preview'"),'save slots identify Miras 3.0 preview careers without changing legacy saves');
assert.ok(gameHtml.includes('<script src="miras3-ui.js"></script>')&&gameHtml.includes('<script src="miras3-life-hub.js"></script>'),'preview and life hub UI scripts are included in the Android page');
assert.ok(gameHtml.indexOf('<script src="miras3-ui.js"></script>')<gameHtml.indexOf('<script src="miras3-life-hub.js"></script>'),'life hub loads after preview UI');
assert.ok(window.Miras3UI&&window.Miras3LifeHub,'both user-facing Miras 3.0 UI modules are loaded');
sandbox.state={gameMode:'miras3-preview',miras3:{enabled:true,hub:{unlocked:false}}};
assert.equal(window.Miras3LifeHub.isUnlocked(),false,'life hub remains locked before release-pack completion');
sandbox.state.miras3.hub.unlocked=true;
assert.equal(window.Miras3LifeHub.isUnlocked(),true,'life hub is gated by the saved release completion state');
sandbox.state={};



assert.equal(P.validate().ok,true,JSON.stringify(P.validate().errors));
assert.equal(P.validate().openingExpansions,24);
assert.equal(P.validate().outcomeExpansions,72);
assert.equal(window.Miras3Pack1Chapters6and7Prose.missing.length,0,'chapters six and seven prose expansions resolve every chapter and choice');
assert.equal(window.Miras3Pack1Chapters8to10Prose.missing.length,0,'chapters eight through ten prose expansions resolve every chapter and choice');
assert.equal(window.Miras3Pack1Chapters11To15Prose.missing.length,0,'chapters eleven through fifteen prose expansions resolve every chapter');
const audit=E.validate();
if(!audit.ok)console.error('MIRAS 3.0 CONTENT VALIDATION',JSON.stringify(audit,null,2));
assert.equal(audit.ok,true,'world and content validators must pass');
assert.equal(audit.routes,8);
assert.equal(audit.worlds,24);
assert.equal(audit.authoredChapters,120,'Fifteen complete chapters are authored per route in the first release pack');
assert.equal(audit.plannedChapters,320,'Eight separate 40-chapter seasons are planned');
assert.equal(D.ROUTE_IDS.length,8);
assert.equal(W.validatePackets().ok,true);

const knownSprites=new Set(['ben','mentor','partner','rival','police','ally','mother']);
const knownEnv=new Set(D.ENVIRONMENTS);
const usedLines=new Set();
let choices=0;
for(const id of D.ROUTE_IDS){
 const route=D.ROUTES[id];
 assert.equal(route.chapters.length,15,id+' has fifteen explicitly authored chapters');
 assert.equal(route.contentStatus,'vertical-slice-15-of-40');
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
assert.equal(choices,366,'120 authored scenes have 360 base choices plus six gated premium story branches');
assert.equal(window.Miras3WorldPacketContract.audit.ok,true,'all 126 authored and premium scene choices have isolated worldPacket contracts');
assert.equal(window.Miras3WorldPacketContract.audit.packetCount,366,'one worldPacket exists for every authored choice');

for(const routeId of D.ROUTE_IDS){
 const route=D.ROUTES[routeId],legacy={version:2,slot:90,playerName:'Pack One Integration',firstName:'Pack',lastName:'Integration',age:18,career:{path:routeId}};
 const state=E.startCareer(legacy,routeId),chapter11=route.chapters.find(ch=>ch.chapter===11),chapter12=route.chapters.find(ch=>ch.chapter===12);
 const choice=chapter11.choices[0],faction=choice.factionId,loyaltyBefore=Number(state.resources.loyalty[faction])||0,loyaltyDelta=Number(choice.effects.resources.loyalty[faction])||0;
 assert.equal(choice.pendingConsequences[0].condition.flags[Object.keys(choice.effects.flags)[0]],true,routeId+' delayed consequence condition matches the saved choice flag');
 assert.equal(Object.keys(choice.effects.resources.loyalty).length,1,routeId+' authored choice uses a supported faction loyalty resource');
 const first=E.commitChoice(legacy,chapter11,choice);
 assert.equal(first.ok,true,routeId+' chapter eleven choice commits in the real engine');
 assert.equal(state.resources.loyalty[faction],loyaltyBefore+loyaltyDelta,routeId+' chapter eleven choice changes its faction loyalty by its authored value');
 const second=E.commitChoice(legacy,chapter12,chapter12.choices[0]);
 assert.equal(second.ok,true,routeId+' chapter twelve choice commits in the real engine');
 assert.ok((second.fired||[]).some(event=>event.id===choice.id+'__'+choice.id+'_delayed'),routeId+' delayed consequence fires after the authored scene advances');
}



// Synthetic chapter IDs below isolate publication-gate behavior; they do not count as authored narrative content.

const autoPackLegacy={version:2,slot:40,playerName:'Automatic Pack Gate',firstName:'Auto',lastName:'Gate',age:18,career:{path:'underworld'}};
const autoPackState=E.startCareer(autoPackLegacy,'underworld');
const autoPackRoute=D.ROUTES.underworld;
const autoPackWorld=autoPackRoute.worldIds[0];
for(let chapterNo=1;chapterNo<=15;chapterNo++){
 const packet= W.byId[autoPackWorld];
 const choice={id:'auto_pack_choice_'+chapterNo,critical:true,title:'Pack gate fixture '+chapterNo,detail:'Synthetic unit-test choice, not authored story content.',outcome:'The pack gate test records this synthetic decision without adding a real chapter to the published narrative.',worldPacketId:autoPackWorld,factionId:packet.factionId,exitSeal:{opens:['test:auto_pack_door_'+chapterNo],seals:[]}};
 const scene={id:'auto_pack_chapter_'+chapterNo,chapter:chapterNo,act:1,title:'Synthetic chapter '+chapterNo,location:'Automated test fixture',env:'city',cast:['player'],turns:[],opening:'Synthetic test scene used only to verify the automatic publication gate.',conflict:'This test scene is not an authored Miras 3.0 story chapter.',choices:[choice]};
 const committed=E.commitChoice(autoPackLegacy,scene,choice);
 assert.equal(committed.ok,true,'commitChoice completes synthetic pack gate fixture '+chapterNo);
 if(chapterNo<15)assert.equal(committed.episodeResult,null,'life hub must stay locked before the fifteenth committed chapter');
 if(chapterNo===15){assert.equal(committed.episodeResult.ok,true,'the fifteenth real commit event triggers completeReleasePack automatically');assert.equal(autoPackState.hub.unlocked,true,'the automatic release gate opens the life hub');assert.equal(autoPackState.episode.status,'hub');}
}
assert.equal(autoPackState.episode.completedChapterIds.length,15,'automatic release gate counts 15 unique committed scene ids');

const releaseLegacy={version:2,slot:3,playerName:'Release Test',firstName:'Release',lastName:'Test',age:18,career:{path:'underworld'}};
const releaseState=E.startCareer(releaseLegacy,'underworld');
assert.equal(releaseState.release.packSize,15,'publication pack size is 15 chapters');
assert.equal(releaseState.release.publishedThroughChapter,15,'first publication exposes chapters 1–15');
releaseState.flags.borrowerHasPaid=true;
releaseState.sceneHistory.push('release_scene_01');
releaseState.consequenceHistory.push({id:'saved_consequence',status:'pending'});
for(let i=1;i<=15;i++)E.addChapter(releaseState,{id:'release1_chapter_'+i});
const firstPack=H.completeReleasePack(releaseState);
assert.equal(firstPack.ok,true,'first 15-chapter publication unlocks the life hub');
assert.equal(firstPack.chapterEnd,15);
assert.equal(firstPack.seasonCompleted,false,'publication completion is not the 40-chapter season finale');
assert.equal(releaseState.hub.unlocked,true);
const prematurePack=E.startNextReleasePack(releaseLegacy,15);
assert.equal(prematurePack.ok,false,'the next 15 chapters cannot open until they are published');
const secondPack=E.startNextReleasePack(releaseLegacy,30);
assert.equal(secondPack.ok,true,'the second content publication can be opened');
assert.equal(secondPack.chapterStart,16);
assert.equal(secondPack.chapterEnd,30);
assert.equal(releaseState.episode.chapterNo,16);
assert.equal(releaseState.episode.completedChapterIds.length,15,'chapter history is preserved across publication updates');
assert.equal(releaseState.flags.borrowerHasPaid,true,'player flags survive publication updates');
assert.ok(releaseState.sceneHistory.includes('release_scene_01'),'scene history survives publication updates');
assert.ok(releaseState.consequenceHistory.some(x=>x.id==='saved_consequence'),'pending consequence history survives publication updates');
assert.equal(releaseState.hub.unlocked,false,'life hub closes when the new story pack becomes playable');
for(let i=16;i<=30;i++)E.addChapter(releaseState,{id:'release2_chapter_'+i});
const secondPackDone=H.completeReleasePack(releaseState);
assert.equal(secondPackDone.ok,true);
assert.equal(secondPackDone.chapterEnd,30);
assert.equal(releaseState.hub.unlocked,true,'life hub returns after the second publication pack');
const thirdPack=E.startNextReleasePack(releaseLegacy,40);
assert.equal(thirdPack.ok,true);
assert.equal(thirdPack.chapterStart,31);
assert.equal(thirdPack.chapterEnd,40);
for(let i=31;i<=40;i++)E.addChapter(releaseState,{id:'release3_chapter_'+i});
const finalPack=H.completeReleasePack(releaseState);
assert.equal(finalPack.ok,true);
assert.equal(finalPack.seasonCompleted,true,'the life hub marks the season finale only at chapter 40');
assert.equal(releaseState.episode.completed,true);
assert.equal(releaseState.hub.unlocked,true);
assert.equal(H.nextEpisode(releaseState).episode,2,'the next 40-chapter season starts only after the full season');
assert.equal(releaseState.episode.completedChapterIds.length,0);
assert.equal(releaseState.release.currentPack,1);
assert.equal(releaseState.release.publishedThroughChapter,15,'new season starts with its first 15-chapter release');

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

const financeLegacy={version:2,slot:4,playerName:'Finance Test',firstName:'Finance',lastName:'Test',age:18,career:{path:'underworld'}};
const financeState=E.startCareer(financeLegacy,'underworld');
financeState.hub.unlocked=true;
financeState.resources.cleanMoney=1200;
financeState.resources.dirtyMoney=700;
financeState.hub.finance.bankBalance=800;
financeState.hub.finance.monthlyIncome=500;
financeState.resources.debt.sarp={creditorId:'sarp',balance:4000,interestRate:0.06,note:'Sarp avansı'};
const repayment=H.action(financeState,{id:'repay-sarp-1',type:'debt.pay',creditorId:'sarp',amount:1500,useBank:true});
assert.equal(repayment.ok,true,'creditor debt can be repaid from clean wallet and bank funds');
assert.equal(financeState.resources.cleanMoney,0,'debt repayment drains the clean wallet first');
assert.equal(financeState.hub.finance.bankBalance,500,'remaining repayment is taken from the bank');
assert.equal(financeState.resources.dirtyMoney,700,'dirty money is never used for debt repayment');
assert.equal(financeState.resources.debt.sarp.balance,2500,'partial repayment reduces the exact creditor balance');
const rentAdd=H.action(financeState,{id:'rent-expense-1',type:'expense.add',expenseId:'rent-home',label:'Ev kirası',amount:2500,interestRate:0.05,creditorId:'rent-creditor'});
assert.equal(rentAdd.ok,true,'recurring monthly expense can be registered');
assert.equal(H.action(financeState,{id:'rent-expense-duplicate',type:'expense.add',expenseId:'rent-home',label:'Duplicate rent',amount:2500}).ok,false,'duplicate recurring expense id is rejected');
const blockedMonth=H.action(financeState,{id:'first-month-blocked',type:'period.advance'});
assert.equal(blockedMonth.ok,false,'routine expense shortfall blocks period settlement instead of creating automatic credit');
assert.equal(financeState.hub.period,0,'blocked period does not advance');
assert.equal(financeState.resources.debt['rent-creditor'],undefined,'routine shortfall never creates a new interest-bearing debt');
financeState.resources.cleanMoney=2000;
const firstMonth=H.action(financeState,{id:'first-month',type:'period.advance'});
assert.equal(firstMonth.ok,true,'period can advance after the player funds the known expense');
assert.equal(financeState.hub.period,1);
assert.equal(financeState.resources.debt.sarp.balance,2650,'existing creditor debt accrues its configured 6 percent period interest');
assert.equal(financeState.resources.debt['rent-creditor'],undefined,'funded rent is paid without creating an arrears loan');
assert.equal(financeState.resources.dirtyMoney,700,'period expenses never spend dirty money');
assert.ok(financeState.hub.phone.notifications.some(x=>x.type==='debt_reminder'&&x.referenceId==='sarp'),'creditor sends a saved phone reminder');
assert.equal(financeState.hub.phone.notifications.some(x=>x.type==='bill_overdue'&&x.referenceId==='rent-creditor'),false,'fully funded rent does not create an overdue notification');
assert.equal(financeState.hub.finance.periodHistory.length,1,'period settlement is persisted in finance history');
assert.equal(H.action(financeState,{id:'first-month',type:'period.advance'}).duplicate,true,'period advance action id is idempotent');
assert.equal(financeState.hub.period,1,'duplicate period action cannot charge a second month');
assert.equal(H.validate(financeState).ok,true,'finance, creditors, expenses and notifications pass hub validation');

const vehicleLegacy={version:2,slot:4,playerName:'Vehicle Test',firstName:'Vehicle',lastName:'Test',age:18,career:{path:'entrepreneur'}};
const vehicleState=E.startCareer(vehicleLegacy,'entrepreneur');
vehicleState.resources.cleanMoney=12000;
const carBuy=H.action(vehicleState,{id:'car-buy-1',type:'vehicle.purchase',assetId:'car-01',name:'Şehir otomobili',amount:7000,monthlyCost:350});
assert.equal(carBuy.ok,true,'vehicle can be purchased with clean funds');
assert.equal(vehicleState.resources.cleanMoney,5000);
assert.equal(vehicleState.hub.assets.vehicles.length,1);
const upkeep=vehicleState.hub.finance.expenses.find(x=>x.id==='vehicle_upkeep_car-01');
assert.ok(upkeep&&upkeep.amount===350&&upkeep.active,'vehicle creates recurring upkeep expense');
assert.equal(H.dashboard(vehicleState).vehicles,1);
assert.equal(H.dashboard(vehicleState).vehicleValue,7000);
assert.equal(H.action(vehicleState,{id:'car-sell-1',type:'vehicle.sell',assetId:'car-01',salePrice:5500}).ok,true,'vehicle can be sold');
assert.equal(vehicleState.hub.assets.vehicles.length,0);
assert.equal(vehicleState.hub.finance.bankBalance,5500,'vehicle sale proceeds are deposited into bank');
assert.equal(upkeep.active,false,'selling a vehicle stops its recurring upkeep');
assert.equal(H.validate(vehicleState).ok,true,'vehicle ownership changes preserve hub validity');

console.log('PASS: 8 distinct careers, 24 legacy world packets, 120 authored chapters, 360 base choices + 6 gated premium choices, 366 scene/choice worldPackets, 3–6 scene consequence scheduling, creditor ledgers, clean/dirty money, door seals, hub/bank/investments/family/phone/social/assets and 40-chapter episode gate.');
console.log('CONTENT STATUS: 120/320 chapters authored; 200 season chapters remain to be written and tested.');
