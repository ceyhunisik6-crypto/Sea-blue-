/* Miras 3.2 — per-scene and per-choice worldPacket contract. */
(function(root){
 'use strict';
 const C=root.Miras3Content,W=root.MirasWorld,K=root.Miras3Contracts;
 if(!C||!W||!K)throw new Error('Content, world catalogue and contracts must load before worldPacket contract.');
 const clone=K.clone,unique=xs=>[...new Set((xs||[]).filter(Boolean))];
 const DARK=new Set(['underworld_letter_blackmail','law_client_sale','police_file_bribe','trade_shell_company','creator_source_sale']);
 function packetFor(routeId,scene,choice){
  const source=W.byId[choice.worldPacketId];
  if(!source)throw new Error(scene.id+'/'+choice.id+': source world packet missing');
  const p=K.adaptLegacyWorldPacket(source);
  const requiredFlags=Object.keys(choice.requires&&choice.requires.flags||{});
  const requiredStains=[...(p.entryTrigger.requiredStains||[]),...(choice.requires&&choice.requires.stains||[])];
  const requiredScenes=[...(p.entryTrigger.requiredSceneIds||[]),...(choice.requires&&choice.requires.sceneIds||[])];
  const seal=choice.exitSeal||choice.effects&&choice.effects.exitSeal||{};
  const echoNames=scene.continuity&&scene.continuity.returningNames||[];
  const triggerDecisions=scene.continuity&&scene.continuity.triggeringDecisionIds||[];
  return {
   id:p.id,careerId:routeId,domainId:p.domainId,
   factionId:choice.factionId||p.factionId,
   factionRole:DARK.has(choice.storyKind)?'traitor_mark':p.factionRole,
   entryTrigger:{
    anyFlags:unique([...(p.entryTrigger.anyFlags||[]),...requiredFlags]),
    requiredStains:unique(requiredStains),
    requiredSceneIds:unique(requiredScenes),
    previousDecisionIds:unique(triggerDecisions),
    sourceSceneId:scene.id
   },
   lexicon:clone(p.lexicon),
   pastEcho:{
    configuredEchoes:clone(p.pastEcho||[]),
    returningNames:clone(echoNames),
    triggeringDecisionIds:clone(triggerDecisions),
    echoRef:scene.questionId||scene.id
   },
   exitSeal:{
    unlocks:unique([...(p.exitSeal.unlocks||[]),...(seal.opens||[])]),
    locksForever:unique([...(p.exitSeal.locksForever||[]),...(seal.seals||[])]),
    shiftsDomainTo:seal.shiftsDomainTo||p.exitSeal.shiftsDomainTo||null
   }
  };
 }
 let count=0;
 C.ROUTE_IDS.forEach(routeId=>{
  const route=C.ROUTES[routeId];
  route.chapters.forEach(scene=>{
   scene.choices.forEach(choice=>{
    choice.worldPacket=packetFor(routeId,scene,choice);
    count++;
   });
   scene.worldPacket=clone(scene.choices[0].worldPacket);
  });
 });
 function validate(){
  const errors=[];
  C.ROUTE_IDS.forEach(routeId=>{
   const route=C.ROUTES[routeId];
   route.chapters.forEach(scene=>{
    if(!scene.worldPacket)errors.push(scene.id+': missing scene worldPacket');
    else errors.push(...K.validateWorldPacket(scene.worldPacket).map(x=>scene.id+': '+x));
    scene.choices.forEach(choice=>{
     const p=choice.worldPacket;
     if(!p)errors.push(scene.id+'/'+choice.id+': missing choice worldPacket');
     else{
      errors.push(...K.validateWorldPacket(p).map(x=>scene.id+'/'+choice.id+': '+x));
      if(p.factionId!==choice.factionId)errors.push(choice.id+': nested worldPacket faction mismatch');
      if(p.domainId!==K.DOMAIN_BY_CAREER[routeId])errors.push(choice.id+': nested worldPacket domain mismatch');
      if(!Array.isArray(p.entryTrigger.anyFlags)||!Array.isArray(p.entryTrigger.requiredStains)||!Array.isArray(p.entryTrigger.requiredSceneIds))errors.push(choice.id+': incomplete entryTrigger');
      if(!Array.isArray(p.pastEcho.returningNames)||!Array.isArray(p.pastEcho.configuredEchoes))errors.push(choice.id+': incomplete pastEcho');
     }
    });
   });
  });
  return {ok:errors.length===0,errors,packetCount:count,sceneCount:C.ROUTE_IDS.reduce((n,id)=>n+C.ROUTES[id].chapters.length,0)};
 }
 const audit=validate();
 root.Miras3WorldPacketContract={packetFor,validate,audit,packetCount:count};
 if(!audit.ok)throw new Error('Nested worldPacket contract failed: '+audit.errors.join(' | '));
})(window);
