'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=process.argv[2]||'miras-android/app/src/main/assets';
const modules=[
 'miras-world.js','miras-consequences.js','miras3-hub.js',
 'miras3-contracts.js','miras3-economy.js','miras3-story-graph.js','miras3-save-adapter.js',
 'miras3-content.js','miras3-career-progression.js','miras3-pack1-additions.js','miras3-pack1-chapter5.js',
 'miras3-pack1-prose.js','miras3-pack1-chapter5-prose.js',
 'miras3-pack1-chapters6-7.js','miras3-pack1-chapters6-7-prose.js',
 'miras3-pack1-chapters8-10.js','miras3-pack1-chapters8-10-prose.js',
 'miras3-pack1-chapters11-15.js','miras3-pack1-chapters11-15-prose.js',
 'miras3-prose.js','miras3-character-arcs.js','miras3-premium-choices.js','miras3-depth-authored-a.js','miras3-depth-authored-b.js','miras3-depth-authored-c.js','miras3-depth-authored-d.js','miras3-world-packet-contract.js','miras3-integration.js','miras3-engine.js'
];
const window={};
const sandbox={window,console,Date,Math,JSON,Number,String,Object,Array,Map,Set,Intl};
vm.createContext(sandbox);
for(const name of modules){
 const file=path.join(root,name);
 assert.ok(fs.existsSync(file),'Missing integration module '+file);
 vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:name,timeout:10000});
}
const {MirasWorld:W,MirasHub:H,Miras3Content:D,Miras3:E,Miras3Economy:Eco,Miras3StoryGraph:G,Miras3SaveAdapter:Save,Miras3Integration:I,Miras3CharacterArcs:A}=window;
assert.ok(W&&H&&D&&E&&Eco&&G&&Save&&I&&A,'all Miras 3.2 character integration modules loaded');

const audit=I.validate();
assert.equal(audit.ok,true,'all chapter 11–15 authored turns, world contracts and graph references validate: '+audit.errors.join(' | '));
assert.equal(audit.authoredScenes,40,'eight careers each have five authored character scenes');
assert.equal(audit.personalizedScenes,120,'all 120 scenes have a unique character-owned question and continuity card');
assert.equal(audit.personalizedChoices,366,'all 366 authored and premium choices persist a unique story branch trace');
const arcAudit=A.validate(D.ROUTES);
assert.equal(arcAudit.ok,true,'every non-player character has an authored personal arc and every scene choice affects its cast: '+arcAudit.errors.join(' | '));
assert.ok(arcAudit.characterCount>=30,'all career worlds expose a substantial personal cast');
let authoredCharacterGates=0;
for(const routeId of D.ROUTE_IDS){
 const route=D.ROUTES[routeId];
 for(const scene of route.chapters){
  for(const choice of scene.choices){
   const impacts=choice.storyEffect.characterImpacts||[];
   assert.deepEqual(impacts.map(x=>x.personId).sort(),scene.cast.filter(id=>id!=='player').sort(),routeId+'/'+scene.id+'/'+choice.id+' records a personal effect for every character present');
   if(choice.storyEffect.characterGate)authoredCharacterGates++;
  }
 }
}
assert.ok(authoredCharacterGates>0,'some trust and reconciliation choices are gated by character state');
const questionIds=new Set(),questionTexts=new Set(),branchIds=new Set();
for(const routeId of D.ROUTE_IDS){
 const route=D.ROUTES[routeId];
 for(const scene of route.chapters){
  assert.ok(scene.question&&scene.questionId&&scene.questionOwner,scene.id+' exposes a character-owned central question');
  const questionText=scene.question.trim().toLocaleLowerCase('tr-TR');
  assert.ok(!questionTexts.has(questionText),'every scene asks a distinct question: '+scene.id);
  questionTexts.add(questionText);
  assert.ok(route.cast[scene.questionOwner],scene.id+' question owner belongs to the career cast');
  assert.ok(scene.continuity&&scene.continuity.returningNames,scene.id+' has a continuity card');
  assert.ok(!questionIds.has(scene.questionId),'scene question IDs are globally unique: '+scene.questionId);
  questionIds.add(scene.questionId);
  for(const choice of scene.choices){
   assert.ok(choice.storyEffect&&choice.storyEffect.branchKey,choice.id+' writes a branch trace');
   assert.ok(choice.storyEffect.flags['m31_choice_'+choice.id],choice.id+' writes a stable choice flag');
   assert.ok(!branchIds.has(choice.storyEffect.branchKey),'branch keys are unique: '+choice.storyEffect.branchKey);
   branchIds.add(choice.storyEffect.branchKey);
   assert.ok(choice.outcome&&choice.outcome.trim().length>20,choice.id+' has an authored outcome');
  }
 }
}
assert.equal(questionIds.size,120);
assert.equal(questionTexts.size,120,'all 120 career questions are textually distinct');
assert.equal(branchIds.size,366,'360 base decisions plus six gated premium branches are globally unique');

const allLines=new Set();
for(const routeId of D.ROUTE_IDS){
 const route=D.ROUTES[routeId];
 const pack=route.chapters.filter(ch=>ch.chapter>=11&&ch.chapter<=15);
 assert.equal(pack.length,5,routeId+' has five first-pack finale scenes');
 for(const scene of pack){
  assert.equal(scene.dialogueAuthoredBy,'miras3-1-character-pack',scene.id+' must use hand-authored character dialogue');
  assert.ok(scene.question&&scene.question===scene.conflict,scene.id+' has a route-specific central question');
  assert.equal(scene.turns.length,3,scene.id+' has three character turns');
  const premiumCount=scene.choices.filter(choice=>!!choice.storyKind).length;
   assert.equal(scene.choices.length,3+premiumCount,scene.id+' keeps three authored decisions and only explicitly gated premium additions');
  for(const turn of scene.turns){
   assert.ok(route.cast[turn.speaker],scene.id+' speaker belongs to this career cast: '+turn.speaker);
   const key=turn.line.trim().toLocaleLowerCase('tr-TR');
   assert.ok(!allLines.has(key),'character dialogue must not be copied between scenes: '+key);
   allLines.add(key);
  }
  for(const choice of scene.choices){
   assert.ok(choice.storyEffect&&choice.storyEffect.branchKey,choice.id+' changes a narrative branch');
   assert.ok(choice.storyEffect.delayedTurn&&choice.storyEffect.delayedTurn.line,choice.id+' has an authored delayed character reaction');
   assert.ok(choice.storyEffect.delay>=2&&choice.storyEffect.delay<=6,choice.id+' delayed reaction is 2–6 scenes');
   assert.ok(choice.storyEffect.exitSeal.unlocks.length,choice.id+' opens a persistent path');
  }
 }
}
assert.ok(allLines.size>=120,'all 120 authored NPC lines are unique');

const oldSave={
 version:2,slot:3,gameMode:'miras3-preview',playerName:'Kayıt Testi',history:[{sceneId:'law_01',choiceId:'old_choice'}],
 miras3:{
  enabled:true,careerId:'law',
  resources:{cleanMoney:123456,dirtyMoney:700,debt:{client:{balance:9000,interestRate:.02}},heat:12,stain:['old_stain'],leverage:{file:2},loyalty:{baro_buro:33}},
  episode:{number:1,completedChapterIds:['law_01','law_02'],status:'active'},
  hub:{finance:{bankBalance:5000,portfolio:{}},assets:{properties:[],businesses:[],vehicles:[],home:null},family:{members:[{id:'mother',relation:77,trust:66}]}},
  flags:{clientPromisedConfidentiality:true},storyMemory:{facts:{sealedFile:true},promises:[{id:'call_client'}]}
 }
};
const originalSave=JSON.stringify(oldSave);
const migrated=Save.migrateSave(oldSave);
assert.equal(migrated.ok,true,'old Miras 3 save migrates');
assert.equal(JSON.stringify(oldSave),originalSave,'migration does not mutate the source save');
assert.equal(migrated.migratedSave.miras3.schemaVersion,1);
assert.equal(migrated.migratedSave.miras3.economy.liquidCash,123456);
assert.equal(migrated.migratedSave.miras3.economy.dirtyMoney,700);
assert.equal(migrated.migratedSave.miras3.economy.liabilities.debts.client.balance,9000);
assert.equal(JSON.stringify(migrated.migratedSave.miras3.episode.completedChapterIds),JSON.stringify(['law_01','law_02']));
assert.equal(migrated.migratedSave.miras3.flags.clientPromisedConfidentiality,true);
assert.equal(migrated.migratedSave.miras3.hub.family.members[0].relation,77);
assert.equal(Save.migrateSave({version:99,miras3:{schemaVersion:99}}).readOnly,true,'newer save version is read-only');

const wealthy=W.createState('wealthy_test',200);
wealthy.hub=H.create({displayName:'Servet Testi',profession:'Kurumsal'},200);
Eco.ensure(wealthy);
wealthy.economy.vaultReserve=1000000000;
wealthy.economy.liquidCash=200;
wealthy.economy.bankBalance=0;
Eco.syncToLegacy(wealthy);
const netWorthBefore=Eco.netWorth(wealthy);
for(let i=0;i<25;i++){
 const result=Eco.applyRoutineCost(wealthy,20000,'Olağan işletme gideri','routine_'+i);
 assert.equal(result.ok,true);
 assert.equal(result.ruinTriggered,false);
}
assert.equal(wealthy.economy.ruin.status,'stable','routine costs cannot trigger ruin');
assert.ok(Eco.netWorth(wealthy)>900000000,'billion-scale protected reserve remains substantially intact');
assert.ok(Eco.netWorth(wealthy)<netWorthBefore,'paid expenses reduce net worth transparently');
assert.equal(Eco.validate(wealthy).ok,true);
for(let i=0;i<3;i++){
 const shielded=Eco.recordSevereCost(wealthy,1000000,'Büyük servet varken ağır ama karşılanabilir maliyet','shielded_severe_'+i);
 assert.equal(shielded.fragile,false,'accessible reserve prevents a false fragile-liquidity classification');
}
assert.equal(wealthy.economy.ruin.status,'stable','large accessible reserve blocks an automatic three-cost dark break');

const fragile=W.createState('fragile_test',50);
fragile.hub=H.create({displayName:'Likidite Testi',profession:'İşletme'},50);
Eco.ensure(fragile);
fragile.economy.liquidCash=50;
fragile.economy.vaultReserve=0;
fragile.economy.bankBalance=0;
Eco.syncToLegacy(fragile);
const shortfall=Eco.applyRoutineCost(fragile,10000,'Beklenmeyen küçük gider','fragile_cost');
assert.equal(shortfall.ok,true);
assert.ok(shortfall.arrears>0);
assert.equal(Object.keys(fragile.resources.debt).length,0,'shortfall is not silently converted into an interest-bearing loan');
assert.equal(fragile.economy.ruin.status,'stable','one ordinary expense cannot trigger ruin');

const threeCost=W.createState('three_cost_test',50);
threeCost.hub=H.create({displayName:'Ağır Maliyet Testi',profession:'Esnaf'},50);
Eco.ensure(threeCost);
threeCost.economy.liquidCash=50;threeCost.economy.bankBalance=0;threeCost.economy.vaultReserve=0;
threeCost.hub.finance.monthlyExpenses=1000;
Eco.syncToLegacy(threeCost);
for(let i=0;i<2;i++)assert.equal(Eco.recordSevereCost(threeCost,1500,'Art arda ağır yükümlülük','three_cost_'+i).ruinTriggered,false);
const thirdCost=Eco.recordSevereCost(threeCost,1500,'Üçüncü ağır yükümlülük','three_cost_2');
assert.equal(thirdCost.ruinTriggered,true,'three severe costs under genuinely fragile liquidity can trigger dark break');
assert.ok(threeCost.economy.scars.includes('ruin_scar'));

const frozen=W.createState('freeze_test',0);
frozen.hub=H.create({displayName:'Varlık Testi',profession:'Kurumsal'},0);
Eco.ensure(frozen);
frozen.economy.vaultReserve=1000000000;
const freeze=Eco.freezeAssets(frozen,800000000,{id:'court_order_1',authority:'Mahkeme',reason:'Doğrulanmış tedbir kararı',sourceEventId:'asset_freeze_scene'});
assert.equal(freeze.ok,true);
assert.equal(frozen.economy.restrictedVaultReserve,800000000);
assert.equal(frozen.economy.ruin.status,'restricted','asset restriction is tied to recorded authority evidence');
assert.equal(Eco.validate(frozen).ok,true);

const reckless=W.createState('reckless_test',0);
reckless.hub=H.create({displayName:'Risk Testi',profession:'Girişimci'},0);
Eco.ensure(reckless);
reckless.economy.vaultReserve=100000000;
const denied=Eco.burnCapital(reckless,40000000,'high_risk_investment',false,'Oyuncu onaylamadı');
assert.equal(denied.ok,false,'capital loss requires explicit player consent');
const burned=Eco.burnCapital(reckless,40000000,'high_risk_investment',true,'Oyuncunun kabul ettiği yüksek riskli yatırım');
assert.equal(burned.ok,true);
assert.equal(reckless.economy.ruin.status,'dark_break','a deliberately burned major share of capital can trigger dark break');
assert.ok(reckless.economy.scars.includes('ruin_scar'),'dark break leaves a persistent scar');
assert.equal(Eco.validate(reckless).ok,true);

const darkTypes=new Set(['underworld_letter_blackmail','law_client_sale','police_file_bribe','trade_shell_company','creator_source_sale','privacy_breach','concealment','scapegoat','institutional_denial','false_report','coverup','accept_gift','expose_source','sponsor_control','silent_edit','ragebait','favor_supporters','vote_trade','attack_claimants']);
let checkedChoices=0,checkedEchoes=0,checkedDarkOutcomes=0;
for(const routeId of D.ROUTE_IDS){
 const route=D.ROUTES[routeId];
 const pack=route.chapters.filter(ch=>ch.chapter>=11&&ch.chapter<=15);
 for(const scene of pack){
  for(const choice of scene.choices){
   const legacy={version:2,slot:1,playerName:'Hikâye Testi',firstName:'Hikâye',lastName:'Testi',age:18};
   const m=E.startCareer(legacy,routeId);
   m.episode.completedChapterIds=route.chapters.filter(ch=>ch.chapter<scene.chapter).map(ch=>ch.id);
   // This loop validates a choice's mutation effects in isolation; premium lock/unlock reachability is tested separately below.
   Object.assign(m.flags,choice.requires&&choice.requires.flags||{});
   if(choice.requires&&choice.requires.requiredSceneIds)m.sceneHistory=choice.requires.requiredSceneIds.slice();
   if(choice.requires&&choice.requires.sceneId)m.sceneHistory.push(choice.requires.sceneId);
   const result=E.commitChoice(legacy,scene,choice);
   assert.equal(result.ok,true,routeId+'/'+scene.chapter+' authored decision commits: '+choice.title);
   const scenePeople=scene.cast.filter(id=>id!=='player');
   assert.equal((result.narrativeResult.characterArcs||[]).length,scenePeople.length,choice.id+' updates every character in the scene');
   for(const personId of scenePeople){
    assert.ok(m.characters.profiles[personId],choice.id+' keeps an individual profile for '+personId);
    assert.ok(m.characters.arcHistory.some(x=>x.personId===personId&&x.choiceId===choice.id),choice.id+' is remembered by '+personId);
   }
   assert.ok(m.storyGraph.decisionJournal.some(x=>x.choiceId===choice.id),choice.id+' enters the story journal');
   assert.ok(m.storyGraph.pendingEchoes.some(x=>x.sourceChoiceId===choice.id),choice.id+' queues its own delayed character echo');
   assert.ok(choice.storyEffect.narrativeType,choice.id+' carries its own semantic choice type');
   const declaredGrudges=choice.storyEffect.grudgesAdd||[];
   for(const g of declaredGrudges)assert.ok(m.economy.grudges.some(x=>x.id===g.id),choice.id+' records the declared personal grudge');
   assert.equal(m.economy.grudges.some(x=>x.causeId===choice.id),declaredGrudges.length>0,choice.id+' does not invent a grudge merely because of its button position');
   for(const stain of choice.storyEffect.stainsAdd||[])assert.ok(m.resources.stain.includes(stain),choice.id+' records its declared stain');
   if(darkTypes.has(choice.storyEffect.narrativeType)){
    assert.ok((choice.storyEffect.stainsAdd||[]).length>0,choice.id+' dark decision leaves a stain');
    assert.ok(declaredGrudges.length>0,choice.id+' explicit harmful decision records the targeted relationship cost');
    checkedDarkOutcomes++;
   }
   for(const door of choice.storyEffect.exitSeal.locksForever||[])assert.ok(m.storyGraph.sealedDoors.includes(door),choice.id+' permanently seals only its declared door');
   const echo=m.storyGraph.pendingEchoes.find(x=>x.sourceChoiceId===choice.id);
   m.timeline.sceneAdvances=echo.triggerAtAdvance;
   const due=G.collectDueEchoTurns(m,route);
   assert.equal(due.length,1,choice.id+' delayed character reaction fires at its chosen turn');
   assert.equal(due[0].speaker,choice.storyEffect.delayedTurn.speaker);
   assert.equal(due[0].line,choice.storyEffect.delayedTurn.line);
   assert.ok(!m.storyGraph.pendingEchoes.some(x=>x.id===echo.id),'fired character echo is removed from pending queue');
   checkedChoices++;checkedEchoes++;
  }
 }
}
assert.equal(checkedChoices,126,'120 base decisions and six gated premium decisions are simulated');
assert.equal(checkedEchoes,126,'every base and premium decision has a unique firing personal consequence');
assert.ok(checkedDarkOutcomes>=10,'dark/compromised choices are explicitly represented across careers');

// Same character, different repeated choices: personal trust, later dialogue and endings must diverge.
const arcRoute=D.ROUTES.underworld,arcScene=arcRoute.chapters[0],nextArcScene=arcRoute.chapters[1];
const goodLegacy={version:2,slot:1,playerName:'Güven Yolu',firstName:'Güven',lastName:'Yolu',age:18};
const badLegacy={version:2,slot:2,playerName:'Kırgınlık Yolu',firstName:'Kırgınlık',lastName:'Yolu',age:18};
const goodState=E.startCareer(goodLegacy,'underworld'),badState=E.startCareer(badLegacy,'underworld');
for(let i=0;i<5;i++){
 A.applyChoice(goodState,arcRoute,arcScene,{id:'good_arc_'+i,title:'Şeffaf ve ortak karar',narrativeOutcomeType:'constructive',storyEffect:{characterImpacts:[{personId:'sarp',priority:'primary',kind:'constructive'}]}});
 A.applyChoice(badState,arcRoute,arcScene,{id:'bad_arc_'+i,title:'Bilgiyi sakla ve güveni kır',narrativeOutcomeType:'harmful',storyEffect:{characterImpacts:[{personId:'sarp',priority:'primary',kind:'harmful'}]}});
}
assert.ok(goodState.characters.profiles.sarp.trust>badState.characters.profiles.sarp.trust,'repeated constructive and harmful choices produce different personal trust');
assert.equal(A.sceneTurns(badState,arcRoute,nextArcScene).some(x=>x.speaker==='sarp'),true,'a character changes later dialogue after remembering past choices');
const goodEnd=A.resolvePack(goodState,arcRoute).find(x=>x.personId==='sarp');
const badEnd=A.resolvePack(badState,arcRoute).find(x=>x.personId==='sarp');
assert.notEqual(goodEnd.id,badEnd.id,'the same character can reach different personal endings from the choice history');
assert.equal(badEnd.id,'broken_bond','repeated harmful choices can permanently break character trust');
assert.equal(goodEnd.id,'trusted_ally','repeated constructive choices can build a trusted character alliance');

// Character-specific trust gates must open and close with remembered choices.
const gateRoute=D.ROUTES.underworld;
const gatedEntry=gateRoute.chapters.flatMap(scene=>scene.choices.map(choice=>({scene,choice}))).find(x=>x.choice.storyEffect.characterGate);
assert.ok(gatedEntry,'a route contains a character-gated cooperative path');
const gateLegacy={version:2,slot:1,playerName:'Güven Kapısı',firstName:'Güven',lastName:'Kapısı',age:18};
const gateState=E.startCareer(gateLegacy,'underworld');
A.ensure(gateState,gateRoute);
const gateProfile=gateState.characters.profiles[gatedEntry.choice.storyEffect.characterGate.personId];
gateProfile.trust=0;gateProfile.resentment=100;
assert.equal(A.choiceAvailability(gateState,gateRoute,gatedEntry.scene,gatedEntry.choice).ok,false,'a broken relationship closes the cooperative path');
gateProfile.trust=90;gateProfile.resentment=0;
assert.equal(A.choiceAvailability(gateState,gateRoute,gatedEntry.scene,gatedEntry.choice).ok,true,'repaired trust reopens the cooperative path');

// A character's hidden information stays hidden until evidence decisions uncover it.
const secretLegacy={version:2,slot:1,playerName:'Sır Dosyası',firstName:'Sır',lastName:'Dosyası',age:18};
const secretState=E.startCareer(secretLegacy,'underworld');
A.ensure(secretState,arcRoute);
const secretBefore=A.sceneCards(secretState,arcRoute,arcScene).find(x=>x.id==='sarp');
assert.equal(secretBefore.secret,null,'character secrets do not leak before discovery');
A.applyChoice(secretState,arcRoute,arcScene,{id:'evidence_document_first',title:'Belge kaydını incele',storyEffect:{characterImpacts:[{personId:'sarp',priority:'primary',kind:'constructive'}]}});
assert.equal(secretState.characters.profiles.sarp.secretRevealed,false,'one clue is not enough to reveal a personal secret');
A.applyChoice(secretState,arcRoute,{...arcScene,id:'underworld_evidence_followup'},{id:'evidence_document_second',title:'İkinci kanıtı doğrula',storyEffect:{characterImpacts:[{personId:'sarp',priority:'primary',kind:'constructive'}]}});
const secretAfter=A.sceneCards(secretState,arcRoute,arcScene).find(x=>x.id==='sarp');
assert.equal(secretAfter.secretRevealed,true,'two evidence decisions reveal the character secret');
assert.ok(secretAfter.secret&&secretAfter.secret.length>20,'the revealed secret becomes visible in the scene character card');

const blockedLegacy={version:2,slot:1,playerName:'Nakit Akışı',firstName:'Nakit',lastName:'Akışı',age:18};
const blockedState=E.startCareer(blockedLegacy,'entrepreneur');
blockedState.hub.unlocked=true;
blockedState.hub.finance.expenses=[{id:'rent',label:'Kira',amount:50000,creditorId:'rent-creditor',active:true}];
blockedState.resources.cleanMoney=100;
blockedState.economy.vaultReserve=0;
Eco.syncFromLegacy(blockedState);
const beforeDebt=JSON.stringify(blockedState.resources.debt);
const blockedPeriod=H.action(blockedState,{id:'cashflow-protection-test',type:'period.advance'});
assert.equal(blockedPeriod.ok,false,'life hub refuses an unfunded period instead of auto-opening credit');
assert.equal(JSON.stringify(blockedState.resources.debt),beforeDebt,'blocked period does not create a new creditor loan');
assert.equal(blockedState.hub.period,0,'blocked period does not advance time');

const interestLegacy={version:2,slot:1,playerName:'Faiz Ön Kontrolü',firstName:'Faiz',lastName:'Testi',age:18};
const interestState=E.startCareer(interestLegacy,'entrepreneur');
interestState.hub.unlocked=true;
interestState.resources.cleanMoney=2000;
interestState.resources.debt.rent_creditor={creditorId:'rent_creditor',balance:1000,interestRate:.5,note:'Test borcu'};
interestState.hub.finance.expenses=[{id:'rent',label:'Kira',amount:1000,creditorId:'rent_creditor',interestRate:.5,active:true}];
Eco.syncFromLegacy(interestState);
const interestGate=H.action(interestState,{id:'interest-preflight',type:'period.advance'});
assert.equal(interestGate.ok,true,'monthly cashflow requires the current bill, not the full old principal or capitalized interest');
assert.equal(interestState.resources.cleanMoney,1000,'only the current recurring bill is deducted from available cash');
assert.equal(interestState.resources.debt.rent_creditor.balance,1500,'old creditor principal remains outstanding and accrues configured interest');
assert.equal(interestState.hub.period,1,'funded current-period expenses advance time');


// Authored premium branches: each risky route is unlocked by a specific prior decision or discovered family clue.
function chapter(routeId,n){return D.ROUTES[routeId].chapters.find(x=>Number(x.chapter)===n)}
assert.equal(chapter('underworld',14).id,'underworld_14_son_hesap','renaming the repeated title preserves the saved scene ID');
assert.equal(chapter('underworld',14).title,'Nihai Mutabakat','underworld chapter 14 has its unique editorial title');
assert.equal(chapter('law',12).id,'law_12_uzman_raporu','law scene ID remains stable for existing saves');
assert.equal(chapter('law',12).title,'Bilirkişi Raporuna İtiraz','law chapter 12 has its unique editorial title');
assert.equal(chapter('corporate',13).id,'corporate_13_yonetim_kurulu','corporate scene ID remains stable for existing saves');
assert.equal(chapter('corporate',13).title,'Kurula Teslim Planı','corporate chapter 13 has its unique editorial title');
function verifyPremiumGate(routeId,sourceChapter,sourceChoiceIndex,targetChapter,choiceId,narrativeType,speaker){
 const legacy={version:2,slot:70+sourceChapter,playerName:'Premium Gate',firstName:'Premium',lastName:'Gate',age:18};
 const state=E.startCareer(legacy,routeId);
 const source=chapter(routeId,sourceChapter),target=chapter(routeId,targetChapter);
 const premium=target.choices.find(x=>x.id===choiceId);
 assert.ok(premium,routeId+' premium story choice is authored');
 assert.equal(E.availableChoices(state,target).find(x=>x.choice.id===choiceId).available,false,routeId+' premium branch stays locked before its prerequisite');
 const trigger=source.choices[sourceChoiceIndex];
 const committedTrigger=E.commitChoice(legacy,source,trigger);
 assert.equal(committedTrigger.ok,true,routeId+' prerequisite decision commits');
 assert.equal(E.availableChoices(state,target).find(x=>x.choice.id===choiceId).available,true,routeId+' prior decision unlocks the premium branch');
 const committed=E.commitChoice(legacy,target,premium);
 assert.equal(committed.ok,true,routeId+' premium branch commits in the live story engine');
 assert.ok(state.storyGraph.decisionJournal.some(x=>x.choiceId===choiceId&&x.narrativeType===narrativeType),routeId+' narrative type is preserved in the story journal');
 assert.ok(state.storyGraph.pendingEchoes.some(x=>x.sourceChoiceId===choiceId&&x.turn.speaker===speaker),routeId+' premium betrayal schedules its authored delayed character response');
 assert.ok(state.economy.stain.length>0,routeId+' premium dark option leaves a persistent stain');
}
assert.equal(window.Miras3PremiumChoices.choiceCount,6,'six special premium choices are installed');
assert.equal(window.Miras3DepthAuthoredA.applied,80,'underworld, law, public-service and athlete chapters receive 40 authored depth expansions');
assert.equal(window.Miras3DepthAuthoredB.applied,80,'commerce, corporate, creator and politics chapters receive 40 authored depth expansions');
assert.equal(window.Miras3DepthAuthoredC.applied,6,'all six premium branches receive bespoke aftermath prose');
assert.equal(window.Miras3DepthAuthoredD.openings,11,'eleven short scene openings receive route-specific continuity');
assert.equal(window.Miras3DepthAuthoredD.outcomes,98,'ninety-eight short choice outcomes receive route-specific consequences');
assert.equal(window.Miras3DepthAuthoredD.uniqueClosers,98,'all repaired outcomes use a scene-specific ending');
assert.equal(new Set(window.Miras3DepthAuthoredD.closers).size,98,'no repaired outcome reuses another scene ending');
assert.equal(window.Miras3DepthAuthoredD.audit.ok,true,'all 120 scenes and 360 base choice outcomes meet the full narrative depth contract');
assert.equal(window.Miras3WorldPacketContract.audit.ok,true,'scene and choice worldPacket schema validates before integration');
const proseAudit=window.Miras3Prose.validate();
assert.equal(proseAudit.ok,true,'every chapter opening has 180+ words and every choice outcome has 75+ words: '+proseAudit.errors.join(' | '));

verifyPremiumGate('underworld',11,3,13,'uw13_open_fathers_letter','underworld_letter_blackmail','sarp');
// The letter itself is secured by the fourth choice in chapter eleven before chapter thirteen can expose it.
{
 const legacy={version:2,slot:81,playerName:'Mühürlü Mektup',firstName:'Mühürlü',lastName:'Mektup',age:18};
 const state=E.startCareer(legacy,'underworld'),s=chapter('underworld',11),c=s.choices.find(x=>x.id==='uw11_secure_fathers_letter');
 assert.ok(c,'sealed father letter is an actual choice in the mafia route');
 assert.equal(E.commitChoice(legacy,s,c).ok,true,'player can secure the unopened letter');
 assert.equal(state.flags.underworld_father_letter_found,true,'letter discovery persists as a save flag');
}
verifyPremiumGate('law',12,1,13,'law13_sell_client_file','law_client_sale','baran');
verifyPremiumGate('public',11,1,13,'pol13_bribe_close_case','police_file_bribe','leyla');
verifyPremiumGate('entrepreneur',13,1,14,'ent14_shell_company','trade_shell_company','esra');
verifyPremiumGate('creator',13,1,14,'creator14_sell_source_access','creator_source_sale','eda');

// Chapter 11–15 prose must remain authored per scene, with no repeated generic tail injection.
assert.ok(!/const OUTCOME_TAILS|const CHAPTER_DEPTH/.test(fs.readFileSync(path.join(root,'miras3-pack1-chapters11-15-prose.js'),'utf8')),'shared prose tails are removed');
assert.ok(!fs.readFileSync(path.join(root,'miras3-depth-authored-d.js'),'utf8').includes('Bu sonuç özellikle'),'generic universal outcome tail is removed');
const depthSource=fs.readFileSync(path.join(root,'miras3-depth-authored-d.js'),'utf8');
assert.ok(!depthSource.includes('const BRANCH=')&&!depthSource.includes('BRANCH[routeId]'),'route-reused outcome prefixes are removed');
const longForm=window.Miras3Pack1Chapters11To15Prose;
assert.ok(longForm&&longForm.missing.length===0,'all 40 chapter 11–15 continuations resolve to a real scene');
assert.equal(Object.keys(longForm.continuations).length,40,'every career has five individually authored long-form continuations');
for(const routeId of D.ROUTE_IDS){
 const lateTitles=D.ROUTES[routeId].chapters.map(scene=>scene.title.trim().toLocaleLowerCase('tr-TR'));
 assert.equal(new Set(lateTitles).size,lateTitles.length,routeId+' has no duplicate chapter titles');
}
for(const routeId of D.ROUTE_IDS)for(const scene of D.ROUTES[routeId].chapters.filter(x=>x.chapter>=11&&x.chapter<=15)){
 assert.ok(scene.opening.includes(longForm.continuations[scene.id]),scene.id+' retains its unique authored continuation');
 assert.ok(scene.choices.every(x=>!x.outcome.includes('Bölüm: '+scene.title+'. Seçimin: ')),scene.id+' has no appended generic choice ending');
}

// Wealth protection: a large reserve covers an ordinary expense without entering ruin.
{
 const legacy={version:2,slot:90,playerName:'Rezerv Kalkanı',firstName:'Rezerv',lastName:'Kalkanı',age:18};
 const state=E.startCareer(legacy,'entrepreneur'),economy=Eco.ensure(state);
 economy.liquidCash=0;economy.bankBalance=0;economy.vaultReserve=100000000;
 const cost=Eco.applyRoutineCost(state,1000000,'Yerel bakım gideri','routine-reserve-shield');
 assert.equal(cost.paid,1000000,'routine expense can draw within the five-percent reserve shield');
 assert.equal(cost.arrears,0,'large reserve prevents a minor routine expense from becoming arrears');
 assert.equal(economy.ruin.status,'stable','ordinary reserve draw cannot trigger ruin');
 assert.equal(Eco.applyRoutineCost(state,1000000,'Yerel bakım gideri','routine-reserve-shield').duplicate,true,'routine transaction is idempotent');
}
// Routine arrears are counted as liabilities and do not disappear from net worth.
{
 const legacy={version:2,slot:91,playerName:'Açık Hesap',firstName:'Açık',lastName:'Hesap',age:18};
 const state=E.startCareer(legacy,'entrepreneur'),economy=Eco.ensure(state);
 economy.liquidCash=100;economy.bankBalance=0;economy.vaultReserve=0;Eco.syncToLegacy(state);
 const result=Eco.applyRoutineCost(state,200,'Küçük bakım faturası','routine-arrear-ledger');
 assert.equal(result.paid,100);
 assert.equal(result.arrears,100);
 assert.equal(economy.liabilities.arrears['routine-arrear-ledger_arrears'].balance,100,'unpaid routine amount is represented in liabilities');
 const arrearKey='routine-arrear-ledger_arrears',arrear=economy.liabilities.arrears[arrearKey],operationalArrears=economy.arrears.slice(),netWorthWithArrear=Eco.netWorth(state);
 delete economy.liabilities.arrears[arrearKey];
 economy.arrears=[];
 const netWorthWithoutArrear=Eco.netWorth(state);
 economy.liabilities.arrears[arrearKey]=arrear;
 economy.arrears=operationalArrears;
 assert.equal(netWorthWithoutArrear-netWorthWithArrear,100,'net worth subtracts the mirrored unpaid routine liability once, not zero or twice');
}


{
// All distinct liabilities count once; mirrored routine arrears are deduplicated by their stable ID.
 const legacy={version:2,slot:101,playerName:'Toplam Borç',firstName:'Toplam',lastName:'Borç',age:18};
 const state=E.startCareer(legacy,'entrepreneur'),eco=Eco.ensure(state);
 state.resources.debt={creditor_a:{balance:200}};
 eco.liquidCash=10000;eco.bankBalance=0;eco.vaultReserve=5000;
 eco.liabilities.debts={creditor_a:{balance:200}};
 eco.liabilities.guarantees={guarantee_a:{balance:50}};
 eco.liabilities.arrears={same_bill:{balance:100},liability_only:{balance:70}};
 eco.arrears=[{id:'same_bill',balance:100,status:'unpaid'},{id:'operational_only',balance:30,status:'unpaid'}];
 assert.equal(Eco.totalLiabilities(state),450,'debt, guarantee and three distinct arrears are counted once');
 state.hub.assets.businesses=[{id:'shop',name:'İşletme',marketValue:25000}];
 Eco.syncFromLegacy(state);
 const dashboard=H.dashboard(state);
 assert.equal(dashboard.netWorth,Eco.netWorth(state),'dashboard and economy net worth use the same assets, reserves and liabilities');
 assert.equal(dashboard.vaultReserve,5000,'dashboard exposes the protected reserve');
}
{
// Reserve deposits and withdrawals are explicit, balanced and idempotent through the hub action ledger.
 const legacy={version:2,slot:102,playerName:'Kasa Testi',firstName:'Kasa',lastName:'Testi',age:18};
 const state=E.startCareer(legacy,'entrepreneur'),eco=Eco.ensure(state);
 eco.liquidCash=10000;eco.vaultReserve=0;Eco.syncToLegacy(state);
 const deposit=H.action(state,{id:'vault-deposit-test',type:'vault.deposit',amount:3000});
 assert.equal(deposit.ok,true,'cash can be moved into the protected reserve');
 assert.equal(state.resources.cleanMoney,7000,'vault deposit debits the wallet once');
 assert.equal(Eco.ensure(state).vaultReserve,3000,'vault deposit increases protected reserve');
 const withdraw=H.action(state,{id:'vault-withdraw-test',type:'vault.withdraw',amount:1250});
 assert.equal(withdraw.ok,true,'cash can be moved back from reserve');
 assert.equal(state.resources.cleanMoney,8250,'vault withdrawal credits the wallet once');
 assert.equal(Eco.ensure(state).vaultReserve,1750,'vault withdrawal decreases protected reserve');
 assert.equal(H.action(state,{id:'vault-overdraw-test',type:'vault.withdraw',amount:99999}).ok,false,'reserve cannot be overdrawn');
}
{
// Choice commits are atomic: an exception after state mutations restores the complete save snapshot.
{
 const legacy={version:2,slot:104,playerName:'İşlem Geri Alma',firstName:'İşlem',lastName:'Geri Alma',age:18};
 const state=E.startCareer(legacy,'law'),scene=chapter('law',11),choice=scene.choices[0];
 const before=JSON.stringify(state.miras3),original=I.afterChoice;
 I.afterChoice=function(){throw new Error('forced-transaction-fault')};
 assert.throws(()=>E.commitChoice(legacy,scene,choice),/forced-transaction-fault/,'unexpected integration failure is surfaced');
 I.afterChoice=original;
 assert.equal(JSON.stringify(state.miras3),before,'failed choice restores the complete Miras state without partial mutations');
}
// Players can repay a one-off routine arrear partially and then close it fully.
 const legacy={version:2,slot:103,playerName:'Gider Ödemesi',firstName:'Gider',lastName:'Ödemesi',age:18};
 const state=E.startCareer(legacy,'entrepreneur'),eco=Eco.ensure(state);
 eco.liquidCash=100;eco.bankBalance=0;eco.vaultReserve=0;Eco.syncToLegacy(state);
 const created=Eco.applyRoutineCost(state,200,'Beklenmeyen bakım','payable-arrear-test');
 assert.equal(created.arrears,100,'shortfall becomes an arrear');
 state.resources.cleanMoney=200;Eco.syncFromLegacy(state);
 const partial=H.action(state,{id:'arrear-partial-test',type:'debt.pay',creditorId:'payable-arrear-test_arrears',amount:40});
 assert.equal(partial.ok,true,'arrear can be partially paid');
 assert.equal(Eco.ensure(state).liabilities.arrears['payable-arrear-test_arrears'].balance,60,'partial payment updates liability');
 assert.equal(Eco.ensure(state).arrears.find(x=>x.id==='payable-arrear-test_arrears').balance,60,'partial payment updates the operational arrear mirror');
 const final=H.action(state,{id:'arrear-final-test',type:'debt.pay',creditorId:'payable-arrear-test_arrears',amount:60});
 assert.equal(final.ok,true,'arrear can be closed with a final payment');
 assert.equal(Eco.ensure(state).liabilities.arrears['payable-arrear-test_arrears'],undefined,'closed arrear leaves no liability');
 assert.equal(Eco.ensure(state).arrears.find(x=>x.id==='payable-arrear-test_arrears').status,'paid','operational arrear is marked paid');
}

console.log('PASS: 40 bespoke chapter scenes, 120 unique NPC lines, 120 personal delayed choice reactions, route-specific branch marks, save-copy migration, wealth shield, asset freeze evidence, explicit ruin, persistent ruin scar and no-auto-debt cashflow.');
