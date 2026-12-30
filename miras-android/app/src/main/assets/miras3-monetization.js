/* Miras 3.1 — consequential story decision monetization contract. */
(function(root){
 'use strict';
 const C=root.Miras3Content,E=root.Miras3;
 if(!C||!E||typeof E.commitChoice!=='function')throw new Error('Miras3 content and engine must load before monetization.');
 const importantTypes=new Set([
  'independent','legal_exit','overreach','privacy_breach','big_firm','independent_practice',
  'concealment','political_priority','scapegoat','institutional_denial','reckless_load','salary_pressure',
  'self_promotion','individual_pressure','transfer','nepotism','race_to_bottom','max_credit','second_branch',
  'partner_growth','false_report','public_defense','coverup','accept_gift','executive_role','expose_source',
  'sponsor_control','silent_edit','ragebait','independent_team','favor_supporters','vote_trade',
  'attack_claimants','change_subject','seek_higher_office','underworld_letter_blackmail','law_client_sale',
  'police_file_bribe','trade_shell_company','creator_source_sale'
 ]);
 function score(choice){
  const type=String(choice.narrativeOutcomeType||choice.storyKind||'').toLocaleLowerCase('tr-TR');
  const resources=choice.effects&&choice.effects.resources||{};
  const stains=[].concat(resources.stainAdd||[],resources.stain||[]).filter(Boolean);
  let value=importantTypes.has(type)?14:0;
  if(/blackmail|client_sale|file_bribe|shell_company|source_sale/.test(type))value+=8;
  if(stains.length)value+=8;
  if(Object.values(resources.relationships||{}).some(v=>Number(v)<=-15))value+=5;
  const seals=choice.exitSeal&&(choice.exitSeal.seals||choice.exitSeal.locksForever)||[];
  if(seals.length)value+=3;
  if((choice.pendingConsequences||[]).length)value+=2;
  if(/rüşvet|şantaj|ihanet|dosya sat|kaynağını açığa|paravan şirket|transfer teklif/i.test((choice.title||'')+' '+(choice.id||'')))value+=5;
  return value;
 }
 function apply(routes){
  const all=routes||C.ROUTES;let count=0,sceneCount=0;
  C.ROUTE_IDS.forEach(routeId=>{
   const route=all[routeId];
   (route.chapters||[]).forEach(scene=>{
    const ranked=(scene.choices||[]).map((choice,index)=>({choice,index,score:score(choice)}))
      .filter(item=>item.score>=10).sort((a,b)=>b.score-a.score||a.index-b.index);
    if(ranked.length){
     ranked[0].choice.monetization={
      gate:'rewarded_ad',provider:'google_ad_manager',format:'rewarded',
      placement:'critical_story_decision',reward:'unlock_this_choice',consentRequired:true
     };
     count++;sceneCount++;
    }
   });
  });
  return {rewardedChoiceCount:count,rewardedSceneCount:sceneCount};
 }
 const applied=apply();
 function validate(routes){
  const errors=[],all=routes||C.ROUTES;let count=0,sceneCount=0;
  C.ROUTE_IDS.forEach(routeId=>(all[routeId].chapters||[]).forEach(scene=>{
   const gated=(scene.choices||[]).filter(c=>c.monetization&&c.monetization.gate==='rewarded_ad');
   if(gated.length>1)errors.push(scene.id+': more than one ad-gated decision');
   gated.forEach(choice=>{
    count++;
    if(choice.monetization.provider!=='google_ad_manager'||choice.monetization.format!=='rewarded'||choice.monetization.reward!=='unlock_this_choice')
     errors.push(choice.id+': invalid rewarded monetization fields');
   });
   if(gated.length)sceneCount++;
  }));
  return {ok:errors.length===0,errors,rewardedChoiceCount:count,rewardedSceneCount:sceneCount};
 }
 function authorizeRewardedChoice(legacyState,choiceId,proof){
  const m=legacyState&&legacyState.miras3,route=m&&C.ROUTES[m.careerId];
  if(!m||!route||!proof||proof.source!=='google_mobile_ads_rewarded'||!proof.requestId)
   return {ok:false,reason:'Native rewarded-ad proof is missing.'};
  let choice=null;
  route.chapters.some(scene=>{choice=(scene.choices||[]).find(c=>c.id===choiceId)||null;return !!choice});
  if(!choice||!choice.monetization||choice.monetization.gate!=='rewarded_ad')
   return {ok:false,reason:'This choice is not an ad-gated decision.'};
  m.monetization=m.monetization||{rewardTokens:{}};
  m.monetization.rewardTokens=m.monetization.rewardTokens||{};
  m.monetization.rewardTokens[choiceId]={requestId:String(proof.requestId),earnedAt:Date.now(),expiresAt:Date.now()+120000};
  return {ok:true,choiceId:choiceId};
 }
 const originalCommit=E.commitChoice;
 E.authorizeRewardedChoice=authorizeRewardedChoice;
 E.commitChoice=function(legacyState,scene,choice){
  const gated=choice&&choice.monetization&&choice.monetization.gate==='rewarded_ad';
  if(!gated)return originalCommit.apply(this,arguments);
  const m=legacyState&&legacyState.miras3;
  const tokens=m&&m.monetization&&m.monetization.rewardTokens;
  const token=tokens&&tokens[choice.id];
  if(!token||Number(token.expiresAt)<Date.now()){
   return {ok:false,reason:'Complete the rewarded ad to unlock this important story decision.'};
  }
  delete tokens[choice.id];
  try{
   const result=originalCommit.apply(this,arguments);
   if(!result||!result.ok)tokens[choice.id]=token;
   return result;
  }catch(error){tokens[choice.id]=token;throw error}
 };
 root.Miras3Monetization={apply,validate,authorizeRewardedChoice,score,applied};
})(window);
