/* MIRAS 3.0 — career narrative orchestrator, isolated from legacy v2 saves. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 function startCareer(legacyState,careerId){
  if(!legacyState)throw new Error('Legacy save object is required');
  if(legacyState.miras3&&legacyState.miras3.enabled){if(legacyState.miras3.careerId===careerId){const existing=legacyState.miras3;if(root.Miras3SaveAdapter)root.Miras3SaveAdapter.attachRuntime(existing,root.Miras3Content.ROUTES[careerId]);if(root.Miras3Integration)root.Miras3Integration.onStart(existing,root.Miras3Content.ROUTES[careerId]);return existing}throw new Error('An existing Miras 3 career occupies this save. Use a separate career slot to start another route.')}
  const route=root.Miras3Content&&root.Miras3Content.ROUTES[careerId];
  if(!route)throw new Error('Unknown Miras 3.0 career: '+careerId);
  const base=root.MirasWorld.createState(careerId,route.initialResources.cleanMoney);
  Object.assign(base.resources,clone(route.initialResources));
  base.resources.ledger=[];
  base.flags={};
  base.activeWorldId=null;
  base.routeWorldIds=clone(route.worldIds);
  base.profile={displayName:legacyState.playerName||legacyState.firstName||'Yeni Kariyer',profession:route.name,age:legacyState.age||18};
  if(root.Miras3CareerProgression)base.careerProgression=root.Miras3CareerProgression.create(careerId);
  base.relationships={};
  base.storyMemory={facts:{},promises:[],events:[],choices:[]};
  base.episode={number:1,chapterNo:1,expectedChapters:40,completedChapterIds:[],status:'active'};
  base.release={schemaVersion:1,packSize:15,publishedThroughChapter:15,currentPack:1,currentPackStart:1,currentPackEnd:15,completedPackIds:[]};
  base.timeline={sceneAdvances:0,episode:1,chapter:1};
  base.pendingConsequences=[];
  base.consequenceHistory=[];
  base.sceneHistory=[];
  base.hub=root.MirasHub.create({displayName:base.profile.displayName,profession:route.name},0);
  const household=route.household||{family:[],friends:[]};
  base.hub.family.members=(household.family||[]).map(person=>({id:person.id,name:route.cast[person.castKey]?route.cast[person.castKey].name:'Bilinmeyen aile üyesi',role:person.role||'family',relation:person.relation||50,health:90,trust:person.trust||50,notes:[]}));
  base.hub.family.friends=(household.friends||[]).map(person=>({id:person.id,name:route.cast[person.castKey]?route.cast[person.castKey].name:'Bilinmeyen yakın',role:person.role||'friend',relation:person.relation||50,trust:person.trust||50,notes:[]}));
  base.hub.phone.contacts=Object.keys(route.cast).filter(k=>k!=='player').map(k=>({id:k,name:route.cast[k].name,relationship:50,careerRole:careerId}));
  base.hub.social.handle='@'+String(legacyState.firstName||'yenihayat').toLocaleLowerCase('tr-TR').replace(/[^a-z0-9_]/g,'')+'_miras';
  base.contentStatus=route.contentStatus;
  base.enabled=true;
  legacyState.miras3=base;
  if(root.Miras3SaveAdapter)root.Miras3SaveAdapter.attachRuntime(base,route);
  if(root.Miras3Integration)root.Miras3Integration.onStart(base,route);
  root.MirasAudio&&root.MirasAudio.setCareerProfile&&root.MirasAudio.setCareerProfile(careerId);
  root.MirasAudio&&root.MirasAudio.careerCue&&root.MirasAudio.careerCue();
  return base;
 }
 function req(choice,m){
  const c=choice&&choice.requires||{};
  const result=root.MirasWorld.evaluateRequirements(c,m);
  if(!result.ok)return result;
  if(c.maxHeat!=null&&m.resources.heat>c.maxHeat)return {ok:false,reason:'Baskı seviyesi bu seçeneği kapatıyor.'};
  return {ok:true,reason:''};
 }
 function recordMemory(m,scene,choice){
  const mem=choice.memory||{};
  Object.assign(m.storyMemory.facts,clone(mem.facts||{}));
  Object.assign(m.flags,clone(mem.flags||{}));
  (mem.promises||[]).forEach(p=>m.storyMemory.promises.push({...clone(p),sourceSceneId:scene.id,sourceChoiceId:choice.id,status:'open'}));
  m.storyMemory.choices.push({sceneId:scene.id,choiceId:choice.id,episode:m.episode.number,chapter:scene.chapter,atAdvance:m.timeline.sceneAdvances});
  m.storyMemory.events.push({type:'choice',sceneId:scene.id,choiceId:choice.id});
 }
 function commitChoice(legacyState,scene,choice){
  const m=legacyState&&legacyState.miras3;
  if(!m||!m.enabled)throw new Error('Miras 3.0 career is not initialized');
  if(m.episode.status==='hub')return {ok:false,reason:'Bu yayın paketi tamamlandı. Yeni paket yayımlanana kadar yaşam merkezinde devam edebilirsin.'};
  if(scene&&m.episode.completedChapterIds.includes(scene.id))return {ok:false,reason:'Bu bölüm daha önce tamamlandı; seçimin tekrar uygulanamaz.'};
  if(!scene||!choice||!scene.choices||!scene.choices.some(c=>c.id===choice.id))throw new Error('Choice does not belong to the active scene');
  if(!choice.worldPacketId||!root.MirasWorld.byId[choice.worldPacketId])return {ok:false,reason:'Bu seçim için tanımlı kariyer dünyası bulunamadı.'};
  const check=req(choice,m);if(!check.ok)return {ok:false,reason:check.reason};
  if(root.MirasConsequences){const audit=root.MirasConsequences.validateChoice(choice);if(audit.length)throw new Error(audit.join('; '))}
  const transactionSnapshot=clone(m);
  try{
  const effect=choice.effects||{};
  if(effect.resources)root.MirasWorld.applyEffects(m,effect.resources,'choice:'+choice.id);
  Object.assign(m.flags,clone(effect.flags||effect.resources&&effect.resources.flags||{}));
  if(effect.resources&&effect.resources.relationships){m.relationships=m.relationships||{};Object.keys(effect.resources.relationships).forEach(k=>m.relationships[k]=Math.max(0,Math.min(100,(Number(m.relationships[k])||50)+Number(effect.resources.relationships[k]||0))))}
  Object.keys(effect.relationships||{}).forEach(k=>m.relationships[k]=Math.max(0,Math.min(100,(Number(m.relationships[k])||50)+Number(effect.relationships[k]||0))));
  if(choice.exitSeal)root.MirasWorld.applyDoorChanges(m,choice.exitSeal);
  recordMemory(m,scene,choice);
  const queued=root.MirasConsequences?root.MirasConsequences.enqueue(m,choice,scene.id):[];
  const priorActive=m.activeWorldId;
  const fired=root.MirasConsequences?root.MirasConsequences.advance(m,scene.id):[];
  (m.routeWorldIds||[]).forEach(id=>{
   const p=root.MirasWorld.byId[id];
   if(p&&root.MirasWorld.evaluateRequirements(p.entryTrigger,m).ok){
    const opened=root.MirasWorld.activatePacket(m,id);
    if(opened.ok)m.activeWorldId=id;
   }
  });
  root.MirasHub.recordChapter(m,scene.id);
  m.episode.chapterNo=Math.min(40,m.episode.completedChapterIds.length+1);
  m.lastChoice={id:choice.id,sceneId:scene.id,outcome:choice.outcome,atAdvance:m.timeline.sceneAdvances};
  m.history=m.history||[];m.history.push({sceneId:scene.id,choiceId:choice.id,title:choice.title,outcome:choice.outcome,episode:m.episode.number});
  const narrativeResult=root.Miras3Integration?root.Miras3Integration.afterChoice(m,scene,choice):null;
  if(choice.worldPacketId){m.activeWorldId=choice.worldPacketId;m.activeFactionId=choice.factionId||null;m.choiceWorldHistory=m.choiceWorldHistory||[];m.choiceWorldHistory.push({choiceId:choice.id,worldPacketId:choice.worldPacketId,factionId:choice.factionId||null,sceneId:scene.id})}
  const echoes=[];
  (m.routeWorldIds||[]).forEach(id=>{
   const lines=root.MirasWorld.collectEchoes(m,id);
   lines.forEach(t=>echoes.push({...t,worldId:id}));
  });
  let episodeResult=null;
  const releaseEnd=Number(m.release&&m.release.currentPackEnd)||m.episode.expectedChapters;
  if(m.episode.completedChapterIds.length>=releaseEnd)episodeResult=root.MirasHub.completeReleasePack(m);
  const careerEnding=m.episode&&m.episode.completed&&root.Miras3CharacterArcs?root.Miras3CharacterArcs.resolveCareer(m,root.Miras3Content.ROUTES[m.careerId]):null;
  return {ok:true,queued,fired,readyConsequences:clone(m.readyConsequences||[]),echoes,narrativeResult:clone(narrativeResult),careerEnding:clone(careerEnding),activeWorldId:m.activeWorldId,activeFactionId:m.activeFactionId,activeWorldChanged:priorActive!==m.activeWorldId,episodeResult,chapterCount:m.episode.completedChapterIds.length,resources:clone(m.resources)};
  }catch(error){
   Object.keys(m).forEach(key=>delete m[key]);
   Object.assign(m,clone(transactionSnapshot));
   throw error;
  }
 }
 function visibleTurns(m,scene){
  const turns=(scene.turns||[]).filter(t=>!t.when||root.MirasWorld.evaluateRequirements(t.when,m).ok).map(clone);
  if(root.Miras3CharacterArcs){
   const route=root.Miras3Content&&root.Miras3Content.ROUTES[m&&m.careerId];
   if(route)turns.push(...root.Miras3CharacterArcs.sceneTurns(m,route,scene));
  }
  return turns;
 }
 function availableChoices(m,scene){
  const route=root.Miras3Content&&root.Miras3Content.ROUTES[m&&m.careerId];
  return (scene.choices||[]).map(c=>{
   const requirement=req(c,m);
   const arc=root.Miras3CharacterArcs&&route?root.Miras3CharacterArcs.choiceAvailability(m,route,scene,c):{ok:true,reason:''};
   return {choice:c,available:requirement.ok&&arc.ok,reason:requirement.reason||arc.reason||''};
  });
 }
 function startNextEpisode(legacyState){
  const m=legacyState&&legacyState.miras3;if(!m)throw new Error('Miras 3.0 save missing');
  return root.MirasHub.nextEpisode(m);
 }
 function startNextReleasePack(legacyState,publishedThroughChapter){
  const m=legacyState&&legacyState.miras3;if(!m)throw new Error('Miras 3.0 save missing');
  return root.MirasHub.startNextReleasePack(m,publishedThroughChapter);
 }
 function addChapter(m,chapter){
  if(!m||!chapter||!chapter.id)throw new Error('Chapter id required');
  if(!m.episode.completedChapterIds.includes(chapter.id))m.episode.completedChapterIds.push(chapter.id);
  return m.episode.completedChapterIds.length;
 }
 function validate(){
  const errors=[];
  if(root.Miras3CareerProgression){const progression=root.Miras3CareerProgression.validate(root.Miras3Content.ROUTES);errors.push(...progression.errors)}else errors.push('missing Miras3CareerProgression');
  const worlds=root.MirasWorld.validatePackets();errors.push(...worlds.errors);
  const content=root.Miras3Content.validate();errors.push(...content.errors);if(content.lineConflicts&&content.lineConflicts.length)errors.push(...content.lineConflicts);
  if(root.Miras3Prose){const prose=root.Miras3Prose.validate();errors.push(...prose.errors)}else errors.push('missing Miras3Prose long-form pack');
  if(root.Miras3Integration){const narrative=root.Miras3Integration.validate();errors.push(...narrative.errors)}else errors.push('missing Miras3Integration');
  if(root.Miras3WorldPacketContract){const packetAudit=root.Miras3WorldPacketContract.validate();errors.push(...packetAudit.errors)}else errors.push('missing Miras3WorldPacketContract');
  if(root.Miras3Economy){const sample=root.Miras3Content.ROUTES[root.Miras3Content.ROUTE_IDS[0]];if(sample){const probe=root.MirasWorld.createState(sample.id,0);probe.hub=root.MirasHub.create({},0);root.Miras3Economy.ensure(probe);const audit=root.Miras3Economy.validate(probe);errors.push(...audit.errors)}}
  const warnings=[];
  const sprites=new Set(['ben','mentor','partner','rival','police','ally','mother']),choiceIds=new Set(),eventIds=new Set();
  root.Miras3Content.ROUTE_IDS.forEach(id=>{
   const route=root.Miras3Content.ROUTES[id],writtenFlags=new Set(),readFlags=new Set();
   route.worldIds.forEach(w=>{if(!root.MirasWorld.byId[w])errors.push(id+': unknown world packet '+w)});
   Object.entries(route.cast||{}).forEach(([key,person])=>{if(!sprites.has(person.sprite))errors.push(id+': unknown sprite '+key+'/'+person.sprite)});
   if(!route.household||!Array.isArray(route.household.family)||!route.household.family.length)errors.push(id+': missing route household');
   (route.household&&route.household.family||[]).concat(route.household&&route.household.friends||[]).forEach(person=>{if(!route.cast[person.castKey])errors.push(id+': household references undefined cast '+person.castKey)});
   route.chapters.forEach(ch=>{
    if(ch.chapter<1||ch.chapter>40)errors.push(ch.id+': chapter outside 1..40');
    if(ch.turns.some(t=>!route.cast[t.speaker]))errors.push(ch.id+': undefined speaker');
    (ch.cast||[]).forEach(key=>{if(!route.cast[key])errors.push(ch.id+': undefined cast key '+key)});
    ch.choices.forEach(choice=>{
     if(!choice.worldPacketId||!root.MirasWorld.byId[choice.worldPacketId])errors.push(ch.id+'/'+choice.id+': missing or unknown worldPacketId');
     else if(root.MirasWorld.byId[choice.worldPacketId].careerId!==id)errors.push(ch.id+'/'+choice.id+': world packet belongs to another career');
     if(choice.factionId&&root.MirasWorld.byId[choice.worldPacketId]&&choice.factionId!==root.MirasWorld.byId[choice.worldPacketId].factionId)errors.push(ch.id+'/'+choice.id+': factionId does not match world packet');
     if(choiceIds.has(choice.id))errors.push('duplicate global choice id '+choice.id);choiceIds.add(choice.id);
     Object.keys(choice.effects&&choice.effects.flags||choice.effects&&choice.effects.resources&&choice.effects.resources.flags||{}).forEach(k=>writtenFlags.add(k));
     Object.keys(choice.memory&&choice.memory.flags||{}).forEach(k=>writtenFlags.add(k));
     Object.keys(choice.requires&&choice.requires.flags||{}).forEach(k=>readFlags.add(k));
     (choice.pendingConsequences||[]).forEach(item=>{
      if(eventIds.has(item.event.sceneId))errors.push('duplicate delayed event scene id '+item.event.sceneId);eventIds.add(item.event.sceneId);
      Object.keys(item.condition&&item.condition.flags||{}).forEach(k=>readFlags.add(k));
      const eventCast=new Set(item.event.cast||[]);
      (item.event.cast||[]).forEach(key=>{if(!route.cast[key])errors.push(item.event.sceneId+': undefined event cast '+key)});
      (item.event.turns||[]).forEach(turn=>{
       if(!eventCast.has(turn.speaker))errors.push(item.event.sceneId+': turn speaker not listed in event cast: '+turn.speaker);
       if(!route.cast[turn.speaker])errors.push(item.event.sceneId+': undefined event speaker '+turn.speaker);
       if(!turn.emotion||!turn.line)errors.push(item.event.sceneId+': incomplete event turn');
      });
      if(item.event.env&&!root.Miras3Content.ENVIRONMENTS.includes(item.event.env))errors.push(item.event.sceneId+': undefined event environment '+item.event.env);
     });
    });
    readFlags.forEach(flag=>{if(!writtenFlags.has(flag))errors.push(id+': referenced flag has no writer in this authored route: '+flag)});
    route.worldIds.forEach(w=>{const packet=root.MirasWorld.byId[w];(packet&&packet.entryTrigger&&packet.entryTrigger.anyFlags||[]).forEach(flag=>{if(!writtenFlags.has(flag))warnings.push(id+': future world gate flag not yet authored in the 3-scene slice: '+flag)})});
   });
  });
  const phrases=new Map();
  Object.values(root.MirasWorld.byId).forEach(packet=>['threatForms','excusePatterns','praisePatterns'].forEach(field=>(packet.lexicon&&packet.lexicon[field]||[]).forEach(phrase=>{const key=phrase.trim().toLocaleLowerCase('tr-TR');if(phrases.has(key)&&phrases.get(key)!==packet.id)errors.push('reused world lexicon phrase across '+phrases.get(key)+' and '+packet.id+': '+phrase);else phrases.set(key,packet.id)})));
  return {ok:errors.length===0,errors,warnings,worlds:worlds.packetCount,routes:root.Miras3Content.ROUTE_IDS.length,authoredChapters:content.authoredChapters,plannedChapters:content.plannedSeasonChapters};
 }
 root.Miras3={startCareer,commitChoice,visibleTurns,availableChoices,startNextReleasePack,startNextEpisode,addChapter,nextScene:function(legacyState){const m=legacyState&&legacyState.miras3,r=m&&root.Miras3Content.ROUTES[m.careerId];return r&&root.Miras3StoryGraph?root.Miras3StoryGraph.nextScene(r,m):null},collectDueEchoTurns:function(legacyState){const m=legacyState&&legacyState.miras3,r=m&&root.Miras3Content.ROUTES[m.careerId];return r&&root.Miras3StoryGraph?root.Miras3StoryGraph.collectDueEchoTurns(m,r):[]},validate};
})(window);
