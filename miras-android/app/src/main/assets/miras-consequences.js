/* MIRAS 3.0 — deterministic, idempotent delayed consequence queue. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const num=n=>Number.isFinite(Number(n))?Number(n):0;
 function ensure(m){
  if(!m.timeline)m.timeline={sceneAdvances:0,episode:1,chapter:1};
  if(!Array.isArray(m.pendingConsequences))m.pendingConsequences=[];
  if(!Array.isArray(m.consequenceHistory))m.consequenceHistory=[];
  if(!Array.isArray(m.readyConsequences))m.readyConsequences=[];
  if(!Array.isArray(m.sceneHistory))m.sceneHistory=[];
  return m;
 }
 function stableId(choiceId,item){
  const raw=String(item.id||item.sceneId||'consequence').toLowerCase().replace(/[^a-z0-9_]+/g,'_');
  return String(choiceId||'choice')+'__'+raw;
 }
 function enqueue(m,choice,sceneId){
  ensure(m);
  const sourceId=choice&&choice.id;
  const list=choice&&choice.pendingConsequences||[];
  const added=[];
  list.forEach(item=>{
   const delay=Math.max(2,Math.min(6,Math.floor(num(item.dueAfterSceneAdvances)||3)));
   const id=stableId(sourceId,item);
   if(m.pendingConsequences.some(x=>x.id===id)||m.consequenceHistory.some(x=>x.id===id))return;
   if(!item.event||!item.event.sceneId||!Array.isArray(item.event.turns)||!item.event.turns.length)throw new Error('Consequence '+id+' must contain an event scene and dialogue turns.');
   const row={id,sourceChoiceId:sourceId,sourceSceneId:sceneId,factionId:item.factionId||null,createdAtAdvance:m.timeline.sceneAdvances,dueAtAdvance:m.timeline.sceneAdvances+delay,expiresAtAdvance:m.timeline.sceneAdvances+delay+Math.max(0,Math.min(4,num(item.maxDeferral))),condition:clone(item.condition||null),event:clone(item.event),effects:clone(item.effects||{}),exitSeal:clone(item.exitSeal||{opens:[],seals:[]}),status:'pending',deferrals:0};
   m.pendingConsequences.push(row);added.push(clone(row));
  });
  return added;
 }
 function advance(m,sceneId){
  ensure(m);
  m.timeline.sceneAdvances+=1;m.timeline.chapter+=1;
  if(sceneId&&!m.sceneHistory.includes(sceneId))m.sceneHistory.push(sceneId);
  const ready=[],kept=[];
  m.pendingConsequences.forEach(row=>{
   if(row.status!=='pending'){return}
   if(row.dueAtAdvance>m.timeline.sceneAdvances){kept.push(row);return}
   const test=root.MirasWorld&&root.MirasWorld.evaluateRequirements?root.MirasWorld.evaluateRequirements(row.condition,m):{ok:true};
   if(test.ok){
    row.status='fired';row.firedAtAdvance=m.timeline.sceneAdvances;
    const effect=row.effects||{},resourceEffect=effect.resources||effect;
    if(root.MirasWorld&&root.MirasWorld.applyEffects&&Object.keys(resourceEffect).length)root.MirasWorld.applyEffects(m,resourceEffect,'consequence:'+row.id);
    if(effect.flags){m.flags=m.flags||{};Object.assign(m.flags,clone(effect.flags))}
    if(effect.relationships){m.relationships=m.relationships||{};Object.keys(effect.relationships).forEach(k=>m.relationships[k]=Math.max(0,Math.min(100,(Number(m.relationships[k])||50)+Number(effect.relationships[k]||0))))}
    if(root.MirasWorld&&root.MirasWorld.applyDoorChanges)root.MirasWorld.applyDoorChanges(m,row.exitSeal);
    m.consequenceHistory.push({id:row.id,status:'fired',sourceChoiceId:row.sourceChoiceId,firedAtAdvance:row.firedAtAdvance,presentedAt:null});
    if(!m.readyConsequences.some(x=>x.id===row.id))m.readyConsequences.push({id:row.id,sourceChoiceId:row.sourceChoiceId,firedAtAdvance:row.firedAtAdvance,event:clone(row.event),factionId:row.factionId});
    ready.push(clone(row));
   }else if(m.timeline.sceneAdvances>=row.expiresAtAdvance){
    row.status='expired';row.expiredAtAdvance=m.timeline.sceneAdvances;
    m.consequenceHistory.push({id:row.id,status:'expired',sourceChoiceId:row.sourceChoiceId});
   }else{
    row.deferrals+=1;row.dueAtAdvance=m.timeline.sceneAdvances+1;kept.push(row);
   }
  });
  m.pendingConsequences=kept;
  return ready;
 }
 function consumeReady(m,eventId){
  ensure(m);
  const index=m.readyConsequences.findIndex(x=>x.id===eventId);
  if(index<0)return null;
  const item=m.readyConsequences.splice(index,1)[0];
  const history=m.consequenceHistory.find(x=>x.id===eventId);
  if(history)history.presentedAt=m.timeline.sceneAdvances;
  return clone(item);
 }
 function validateChoice(choice){
  const errors=[];
  if(!choice||!choice.id)errors.push('choice missing stable id');
  if(choice&&choice.critical){
   const hasQueue=Array.isArray(choice.pendingConsequences)&&choice.pendingConsequences.length>0;
   const seal=choice.exitSeal||choice.effects&&choice.effects.exitSeal;
   const hasSeal=!!(seal&&((seal.opens||[]).length||(seal.seals||[]).length));
   if(!hasQueue&&!hasSeal)errors.push((choice.id||'unknown')+': critical choice has no pending consequence or exitSeal trace');
  }
  (choice&&choice.pendingConsequences||[]).forEach((x,i)=>{
   const d=Math.floor(num(x.dueAfterSceneAdvances));
   if(d<2||d>6)errors.push(choice.id+': consequence '+i+' delay must be 2..6 scenes');
   if(!x.event||!x.event.sceneId||!Array.isArray(x.event.turns)||!x.event.turns.length)errors.push(choice.id+': consequence '+i+' event has no scene/turns');
  });
  return errors;
 }
 function validatePacks(packs){
  const errors=[];
  (packs||[]).forEach(pack=>(pack.chapters||[]).forEach(ch=>{
   (ch.choices||[]).forEach(c=>errors.push(...validateChoice(c).map(e=>pack.id+'/'+ch.id+': '+e)));
  }));
  return {ok:errors.length===0,errors};
 }
 function resetEpisode(m,episode){
  ensure(m);m.timeline.episode=Math.max(1,Math.floor(num(episode)||1));m.timeline.chapter=1;m.timeline.sceneAdvances=0;
  m.pendingConsequences=m.pendingConsequences.filter(x=>x.status==='pending');
 }
 root.MirasConsequences={ensure,enqueue,advance,consumeReady,validateChoice,validatePacks,resetEpisode};
})(window);
