'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.argv[2]||'miras-android/app/src/main/assets';
const modules=[
'miras-world.js','miras-consequences.js','miras3-hub.js','miras3-contracts.js','miras3-economy.js',
'miras3-story-graph.js','miras3-save-adapter.js','miras3-content.js','miras3-career-progression.js','miras3-pack1-additions.js',
'miras3-pack1-chapter5.js','miras3-pack1-prose.js','miras3-pack1-chapter5-prose.js',
'miras3-pack1-chapters6-7.js','miras3-pack1-chapters6-7-prose.js','miras3-pack1-chapters8-10.js',
'miras3-pack1-chapters8-10-prose.js','miras3-pack1-chapters11-15.js','miras3-pack1-chapters11-15-prose.js',
'miras3-prose.js','miras3-character-arcs.js','miras3-premium-choices.js','miras3-depth-authored-a.js',
'miras3-depth-authored-b.js','miras3-depth-authored-c.js','miras3-depth-authored-d.js',
'miras3-world-packet-contract.js','miras3-integration.js','miras3-engine.js','miras3-monetization.js'
];
const window={},sandbox={window,console,Date,Math,JSON,Number,String,Object,Array,Map,Set,Intl};
vm.createContext(sandbox);
for(const name of modules){const file=path.join(root,name);assert.ok(fs.existsSync(file),'Missing '+name);vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:name,timeout:10000});}
const E=window.Miras3,D=window.Miras3Content,M=window.Miras3Monetization;
const audit=M.validate(D.ROUTES);
assert.equal(audit.ok,true,audit.errors.join(' | '));
assert.ok(audit.rewardedChoiceCount>0,'consequential decisions are ad-gated');
const legacy={version:2,slot:999,playerName:'Ads QA',firstName:'Ads',lastName:'QA',age:18};
const state=E.startCareer(legacy,'law');
let scene=null,choice=null;
for(const row of D.ROUTES.law.chapters){const found=row.choices.find(c=>c.monetization&&c.monetization.gate==='rewarded_ad');if(found){scene=row;choice=found;break;}}
assert.ok(choice,'law has a consequential rewarded choice');
const before=JSON.stringify(state.miras3);
assert.equal(E.commitChoice(legacy,scene,choice).ok,false,'decision cannot commit without earned reward');
assert.equal(JSON.stringify(state.miras3),before,'blocked decision leaves save untouched');
assert.equal(E.authorizeRewardedChoice(legacy,choice.id,{source:'not_google',requestId:'bad'}).ok,false,'untrusted proof is rejected');
assert.equal(E.authorizeRewardedChoice(legacy,choice.id,{source:'google_mobile_ads_rewarded',requestId:'earned'}).ok,true);
assert.equal(E.commitChoice(legacy,scene,choice).ok,true,'decision commits after native reward');
assert.equal(state.monetization.rewardTokens[choice.id],undefined,'reward token is one-use');
const adsWindow={MirasAndroid:{showRewardedAd(id){adsWindow.pending=id},openPrivacyOptions(){adsWindow.opened=true}},document:{getElementById(){return null}}};
adsWindow.pending=null;vm.runInNewContext(fs.readFileSync(path.join(root,'miras-ads.js'),'utf8'),{window:adsWindow,Map,Promise,Date,String});
(async()=>{
 const p=adsWindow.MirasAds.showRewardedAd('test-choice');
 adsWindow.MirasAds.onNativeRewardResult(adsWindow.pending,true,'reward_earned');
 assert.equal((await p).rewarded,true);
 adsWindow.MirasAds.setPrivacyOptionsRequired(true);
 assert.equal(adsWindow.MirasAds.openPrivacyOptions(),true);
 assert.equal(adsWindow.opened,true);
 console.log('PASS: native rewarded callback, fail-closed story gate, one-use authorization and UMP bridge');
})().catch(error=>{console.error(error);process.exitCode=1});
