/* MIRAS 3.1 — runtime contracts and legacy world-packet adapter. */
(function(root){
 'use strict';
 const DOMAINS=['law','police','underworld','trade','bureaucracy','press','ruin'];
 const ROLES=['ally','creditor','handler','target','traitor_mark'];
 const RUIN=['stable','warning','restricted','dark_break','recovery_offer','recovering','stabilized'];
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const DOMAIN_BY_CAREER={underworld:'underworld',law:'law',public:'police',athlete:'trade',entrepreneur:'trade',corporate:'bureaucracy',creator:'press',politics:'bureaucracy'};
 function normalizeRole(role){return ({debtor:'creditor',contractor:'handler',ally:'ally',target:'target'})[role]||'target'}
 function adaptLegacyWorldPacket(packet){
  const p=clone(packet||{}),lex=p.lexicon||{},seal=p.exitSeal||{};
  p.domainId=p.domainId||DOMAIN_BY_CAREER[p.careerId]||'bureaucracy';
  p.factionRole=normalizeRole(p.factionRole);
  p.lexicon={
   statusSignifier:clone(lex.statusSignifier||lex.statusMarkers||[]),
   threatPattern:clone(lex.threatPattern||lex.threatForms||[]),
   excuseOrFlattery:clone(lex.excuseOrFlattery||[].concat(lex.excusePatterns||[],lex.praisePatterns||[])),
   betrayalCost:clone(lex.betrayalCost||[])
  };
  p.exitSeal={
   unlocks:clone(seal.unlocks||seal.opens||[]),
   locksForever:clone(seal.locksForever||seal.seals||[]),
   shiftsDomainTo:seal.shiftsDomainTo||null
  };
  p.entryTrigger=p.entryTrigger||{anyFlags:[],requiredStains:[],requiredSceneIds:[]};
  return p;
 }
 function validateWorldPacket(p){
  const errors=[];
  if(!p||!p.id)errors.push('world packet needs stable id');
  if(!DOMAINS.includes(p&&p.domainId))errors.push((p&&p.id||'packet')+': invalid domainId');
  if(!ROLES.includes(p&&p.factionRole))errors.push((p&&p.id||'packet')+': invalid factionRole');
  if(!p||!p.factionId)errors.push((p&&p.id||'packet')+': missing factionId');
  ['statusSignifier','threatPattern','excuseOrFlattery','betrayalCost'].forEach(k=>{if(!Array.isArray(p&&p.lexicon&&p.lexicon[k])||!p.lexicon[k].length)errors.push((p&&p.id||'packet')+': empty '+k)});
  if(!p||!p.exitSeal||!Array.isArray(p.exitSeal.unlocks)||!Array.isArray(p.exitSeal.locksForever))errors.push((p&&p.id||'packet')+': invalid exitSeal');
  return errors;
 }
 function validateTurn(turn,cast){
  const errors=[];
  if(!turn||!turn.speaker||!cast||!cast[turn.speaker])errors.push('unknown turn speaker: '+(turn&&turn.speaker||'missing'));
  if(!turn||!turn.emotion||!turn.line)errors.push('turn needs emotion and authored line');
  if(turn&&turn.stance&&!['supportive','guarded','hostile','transactional','compromised','unknown'].includes(turn.stance))errors.push('invalid stance: '+turn.stance);
  return errors;
 }
 function validateScene(scene,route){
  const errors=[];
  if(!scene||!scene.id)errors.push('scene missing id');
  if(!scene||!scene.domainId||!DOMAINS.includes(scene.domainId))errors.push((scene&&scene.id||'scene')+': invalid domainId');
  if(!scene||!scene.continuity)errors.push((scene&&scene.id||'scene')+': missing continuity card');
  else ['triggeringDecisionIds','returningNames','permanentSeals','unresolvedThreads','variantKeys'].forEach(k=>{if(!Array.isArray(scene.continuity[k]))errors.push(scene.id+': continuity.'+k+' must be an array')});
  if(!scene||!Array.isArray(scene.turns)||!scene.turns.length)errors.push((scene&&scene.id||'scene')+': missing turns');
  (scene&&scene.turns||[]).forEach(t=>errors.push(...validateTurn(t,route&&route.cast).map(x=>(scene.id||'scene')+': '+x)));
  (scene&&scene.choices||[]).forEach(c=>{
   if(!c.id||!c.title||!c.outcome)errors.push(scene.id+': incomplete choice');
   if(c.critical&&!c.storyEffect)errors.push(scene.id+'/'+c.id+': critical choice missing storyEffect');
  });
  return errors;
 }
 function validateEconomy(e){
  const errors=[];
  if(!e||!Number.isFinite(Number(e.liquidCash))||Number(e.liquidCash)<0)errors.push('liquidCash must be a non-negative number');
  ['vaultReserve','restrictedVaultReserve','dirtyMoney','bankBalance'].forEach(k=>{if(!e||!Number.isFinite(Number(e[k]))||Number(e[k])<0)errors.push(k+' must be a non-negative number')});
  if(!e||!e.liabilities||!e.liabilities.debts||!Array.isArray(e.stain)||!Array.isArray(e.grudges)||!Array.isArray(e.scars))errors.push('economy collections are incomplete');
  if(e&&e.ruin&&!RUIN.includes(e.ruin.status))errors.push('invalid ruin status');
  return errors;
 }
 root.Miras3Contracts={DOMAINS,ROLES,RUIN,DOMAIN_BY_CAREER,clone,adaptLegacyWorldPacket,validateWorldPacket,validateTurn,validateScene,validateEconomy};
})(window);
