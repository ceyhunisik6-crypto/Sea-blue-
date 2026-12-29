/* MIRAS 3.1 — history-aware scene routing, branch seals and character echoes. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 function ensure(m){
  m.storyGraph=m.storyGraph||{schemaVersion:1,visitedSceneIds:[],decisionJournal:[],openDoors:[],sealedDoors:[],pendingEchoes:[],echoHistory:[],forcedNextSceneId:null,branchKeys:[]};
  const g=m.storyGraph;
  ['visitedSceneIds','decisionJournal','openDoors','sealedDoors','pendingEchoes','echoHistory','branchKeys'].forEach(k=>{if(!Array.isArray(g[k]))g[k]=[]});
  return g;
 }
 function applyChoice(m,scene,choice){
  const g=ensure(m),fx=choice&&choice.storyEffect||{};
  if(!fx)return {ok:true,applied:false};
  const eventId=String(scene.id)+'::'+String(choice.id);
  if(g.decisionJournal.some(x=>x.id===eventId))return {ok:true,duplicate:true};
  Object.assign(m.flags||(m.flags={}),clone(fx.flags||{}));
  m.resources=m.resources||{stain:[],heat:0,leverage:{},loyalty:{}};
  const stains=m.resources.stain||(m.resources.stain=[]);
  (fx.stainsAdd||[]).forEach(x=>{if(x&&!stains.includes(x))stains.push(x)});
  if(Number.isFinite(Number(fx.heatDelta)))m.resources.heat=Math.max(0,Math.min(100,(Number(m.resources.heat)||0)+Number(fx.heatDelta)));
  m.resources.leverage=m.resources.leverage||{};
  Object.keys(fx.leverageDelta||{}).forEach(k=>{m.resources.leverage[k]=Math.max(0,Math.min(100,(Number(m.resources.leverage[k])||0)+Number(fx.leverageDelta[k]||0)))});
  m.economy=m.economy||{};
  const e=m.economy;
  e.stain=[...new Set([...(e.stain||[]),...(fx.stainsAdd||[])])];
  e.grudges=e.grudges||[];
  (fx.grudgesAdd||[]).forEach(row=>{if(row&&row.id&&!e.grudges.some(x=>x.id===row.id))e.grudges.push(clone(row))});
  if(fx.grudge&&!e.grudges.some(x=>x.id===fx.grudge.id))e.grudges.push(clone(fx.grudge));
  m.characters=m.characters||{relationships:{},grudges:[],knowledge:{},secrets:{}};
  m.characters.grudges=m.characters.grudges||[];
  (fx.grudgesAdd||[]).forEach(row=>{if(row&&row.id&&!m.characters.grudges.some(x=>x.id===row.id))m.characters.grudges.push(clone(row))});
  if(fx.grudge&&!m.characters.grudges.some(x=>x.id===fx.grudge.id))m.characters.grudges.push(clone(fx.grudge));
  e.heat=Number(m.resources.heat)||0;
  e.leverage=clone(m.resources.leverage||{});
  e.loyalty=e.loyalty||{};
  Object.keys(fx.loyalty||{}).forEach(k=>{e.loyalty[k]=Math.max(-100,Math.min(100,(Number(e.loyalty[k])||0)+Number(fx.loyalty[k]||0)))});
  m.characters=m.characters||{relationships:{},grudges:[],knowledge:{},secrets:{}};
  m.characters.relationships=m.characters.relationships||{};
  Object.keys(fx.relationships||{}).forEach(k=>{m.characters.relationships[k]=Math.max(0,Math.min(100,(Number(m.characters.relationships[k])||50)+Number(fx.relationships[k]||0)))});
  const seal=fx.exitSeal||{};
  (seal.unlocks||[]).forEach(x=>{if(!g.openDoors.includes(x))g.openDoors.push(x);g.sealedDoors=g.sealedDoors.filter(y=>y!==x)});
  (seal.locksForever||[]).forEach(x=>{if(!g.sealedDoors.includes(x))g.sealedDoors.push(x);g.openDoors=g.openDoors.filter(y=>y!==x)});
  if(fx.branchKey&&!g.branchKeys.includes(fx.branchKey))g.branchKeys.push(fx.branchKey);
  if(fx.forcedNextSceneId)g.forcedNextSceneId=fx.forcedNextSceneId;
  if(fx.delayedTurn){
   const delay=Math.max(2,Math.min(6,Math.floor(Number(fx.delay)||3)));
   const id=eventId+'::echo';
   if(!g.pendingEchoes.some(x=>x.id===id)&&!g.echoHistory.some(x=>x.id===id))g.pendingEchoes.push({id,sourceSceneId:scene.id,sourceChoiceId:choice.id,triggerAtAdvance:Number(m.timeline&&m.timeline.sceneAdvances||0)+delay,turn:clone(fx.delayedTurn),status:'pending',branchKey:fx.branchKey||null});
  }
  g.decisionJournal.push({id:eventId,sceneId:scene.id,choiceId:choice.id,title:choice.title,branchKey:fx.branchKey||null,narrativeType:fx.narrativeType||null,questionOwner:scene.questionOwner||null,atAdvance:Number(m.timeline&&m.timeline.sceneAdvances||0),stainsAdd:clone(fx.stainsAdd||[]),grudgesAdd:clone(fx.grudgesAdd||[]),exitSeal:clone(seal)});
  return {ok:true,applied:true,branchKey:fx.branchKey||null,grudgesAdded:clone(fx.grudgesAdd||[])};
 }
 function nextScene(route,m){
  const g=ensure(m),done=new Set(m.episode&&m.episode.completedChapterIds||[]);
  if(g.forcedNextSceneId){
   const forced=route.chapters.find(x=>x.id===g.forcedNextSceneId);
   if(forced&&!done.has(forced.id))return forced;
   g.forcedNextSceneId=null;
  }
  return route.chapters.find(x=>!done.has(x.id))||null;
 }
 function collectDueEchoTurns(m,route){
  const g=ensure(m),now=Number(m.timeline&&m.timeline.sceneAdvances||0),ready=[];
  g.pendingEchoes.forEach(row=>{
   if(row.status!=='pending'||row.triggerAtAdvance>now)return;
   const turn=clone(row.turn);
   if(turn&&route.cast[turn.speaker]){
    ready.push({...turn,echoRef:row.sourceChoiceId,stance:turn.stance||'guarded',cameraFocus:turn.cameraFocus||turn.speaker});
    row.status='fired';row.firedAtAdvance=now;
    g.echoHistory.push({id:row.id,sourceChoiceId:row.sourceChoiceId,firedAtAdvance:now,status:'fired'});
   }else{
    row.status='expired_to_fallback';g.echoHistory.push({id:row.id,status:'expired_to_fallback',reason:'speaker_missing'});
   }
  });
  g.pendingEchoes=g.pendingEchoes.filter(x=>x.status==='pending');
  return ready;
 }
 function arrivalProfile(m){
  const g=ensure(m),e=m.economy||{};
  return {
   branchKeys:clone(g.branchKeys),
   sealedDoors:clone(g.sealedDoors),
   stains:clone(e.stain||m.resources&&m.resources.stain||[]),
   grudges:clone(e.grudges||[]),
   recentDecisions:clone(g.decisionJournal.slice(-5))
  };
 }
 function validate(routes){
  const errors=[],ids=new Set(),routeList=routes||{};
  Object.keys(routeList).forEach(routeId=>{
   const route=routeList[routeId];
   (route.chapters||[]).forEach(ch=>{
    if(ids.has(ch.id))errors.push('duplicate scene id '+ch.id);ids.add(ch.id);
    if(ch.graph&&ch.graph.nextSceneId&&!route.chapters.some(x=>x.id===ch.graph.nextSceneId))errors.push(ch.id+': unknown nextSceneId '+ch.graph.nextSceneId);
    (ch.choices||[]).forEach(choice=>{
     const fx=choice.storyEffect||{};
     if(fx.forcedNextSceneId&&!route.chapters.some(x=>x.id===fx.forcedNextSceneId))errors.push(choice.id+': unreachable forcedNextSceneId '+fx.forcedNextSceneId);
    });
   });
  });
  return {ok:errors.length===0,errors,sceneCount:ids.size};
 }
 root.Miras3StoryGraph={ensure,applyChoice,nextScene,collectDueEchoTurns,arrivalProfile,validate};
})(window);
