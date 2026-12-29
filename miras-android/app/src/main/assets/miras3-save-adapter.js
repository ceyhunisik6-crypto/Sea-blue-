/* MIRAS 3.1 — copy-on-write migration and compatibility adapter. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const num=n=>Number.isFinite(Number(n))?Math.max(0,Number(n)):0;
 function checksum(value){
  const s=JSON.stringify(value);let h=2166136261;
  for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
  return (h>>>0).toString(16).padStart(8,'0');
 }
 function migrateSave(input){
  if(!input||typeof input!=='object')return {ok:false,errors:['save object is missing']};
  const source=clone(input),migrated=clone(input),errors=[],warnings=[];
  if(migrated.version&&migrated.version>2)return {ok:false,readOnly:true,errors:['save envelope is newer than this client; refusing to downgrade']};
  if(migrated.miras3&&migrated.miras3.enabled){
   const m=migrated.miras3,r=m.resources||{},h=m.hub||{},finance=h.finance||{};
   m.schemaVersion=1;m.contentVersion=m.contentVersion||'miras3-pack1';m.graphVersion=Number(m.graphVersion)||1;
   m.economy=m.economy||{
    schemaVersion:1,liquidCash:num(r.cleanMoney),vaultReserve:0,restrictedVaultReserve:0,dirtyMoney:num(r.dirtyMoney),
    bankBalance:num(finance.bankBalance),investments:[],assets:{property:[],business:[],vehicles:[]},
    liabilities:{debts:clone(r.debt||{}),guarantees:{},arrears:{}},heat:num(r.heat),stain:clone(r.stain||[]),
    leverage:clone(r.leverage||{}),loyalty:clone(r.loyalty||{}),grudges:[],scars:[],
    ruin:{status:'stable',evidence:[],recoveryOffers:[],severeCostChain:[]},arrears:[],journal:[]
   };
   m.storyGraph=m.storyGraph||{schemaVersion:1,visitedSceneIds:clone(m.episode&&m.episode.completedChapterIds||[]),decisionJournal:[],openDoors:clone(m.openDoors||[]),sealedDoors:clone(m.sealedDoors||[]),pendingEchoes:[],echoHistory:[],forcedNextSceneId:null,branchKeys:[]};
   m.characters=m.characters||{relationships:clone(m.relationships||{}),grudges:[],knowledge:{},secrets:{}};
   m.saveMigration=m.saveMigration||{source:'miras3-legacy',target:'miras3-schema-1',migratedAt:0};
   if(!m.resources)m.resources={cleanMoney:num(m.economy.liquidCash),dirtyMoney:num(m.economy.dirtyMoney),debt:clone(m.economy.liabilities.debts||{})};
   if(!Array.isArray(m.pendingConsequences))m.pendingConsequences=[];
   if(!Array.isArray(m.consequenceHistory))m.consequenceHistory=[];
   if(!Array.isArray(m.sceneHistory))m.sceneHistory=[];
  }
  migrated.version=Number(migrated.version)||2;
  const sourceChecksum=checksum(source),targetChecksum=checksum(migrated);
  if(migrated.miras3&&migrated.miras3.resources){
   const r=migrated.miras3.resources;
   if(num(r.cleanMoney)!==Number(r.cleanMoney))errors.push('legacy liquid cash is invalid');
   if(Object.values(r.debt||{}).some(x=>Number(x&&x.balance)<0))errors.push('legacy debt contains negative balance');
  }
  if(errors.length)return {ok:false,errors,warnings,sourceVersion:input.version||0,targetVersion:1,sourceChecksum};
  return {ok:true,migratedSave:migrated,errors,warnings,sourceVersion:input.miras3&&input.miras3.schemaVersion||0,targetVersion:1,sourceChecksum,targetChecksum};
 }
 function attachRuntime(m,route){
  if(!m)return {ok:false,reason:'career state missing'};
  const careerId=route&&route.id||m.careerId;
  m.schemaVersion=1;m.contentVersion=m.contentVersion||'miras3-pack1';m.graphVersion=1;
  m.storyGraph=m.storyGraph||{schemaVersion:1,visitedSceneIds:clone(m.episode&&m.episode.completedChapterIds||[]),decisionJournal:[],openDoors:[],sealedDoors:[],pendingEchoes:[],echoHistory:[],forcedNextSceneId:null,branchKeys:[]};
  m.characters=m.characters||{relationships:clone(m.relationships||{}),grudges:[],knowledge:{},secrets:{}};
  m.careerId=careerId;
  if(!m.saveMigration)m.saveMigration={source:'new-career',target:'miras3-schema-1',migratedAt:Date.now()};
  return {ok:true,state:m};
 }
 root.Miras3SaveAdapter={checksum,migrateSave,attachRuntime};
})(window);
