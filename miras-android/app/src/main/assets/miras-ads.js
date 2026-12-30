/* Miras 3.1 — Google Ad Manager rewarded-choice bridge. */
(function (root) {
  'use strict';
  var pending = new Map(), sequence = 0, privacyOptionsRequired = false;
  function showRewardedAd(choiceId) {
    return new Promise(function (resolve) {
      if (!root.MirasAndroid || typeof root.MirasAndroid.showRewardedAd !== 'function') {
        resolve({rewarded:false,reason:'native_ads_bridge_missing'}); return;
      }
      var requestId='miras3_reward_'+Date.now()+'_'+(++sequence);
      pending.set(requestId,{resolve:resolve,choiceId:String(choiceId||'')});
      try { root.MirasAndroid.showRewardedAd(requestId); }
      catch(error) { pending.delete(requestId); resolve({rewarded:false,reason:'native_ads_bridge_error'}); }
    });
  }
  function onNativeRewardResult(requestId,earned,reason) {
    var entry=pending.get(String(requestId)); if(!entry)return;
    pending.delete(String(requestId));
    entry.resolve({rewarded:earned===true,requestId:String(requestId),choiceId:entry.choiceId,
      reason:String(reason||(earned?'reward_earned':'reward_not_earned'))});
  }
  function setPrivacyOptionsRequired(required) {
    privacyOptionsRequired=required===true;
    var button=root.document&&root.document.getElementById('miras3PrivacyOptions');
    if(button){button.style.display=privacyOptionsRequired?'':'none';button.disabled=!privacyOptionsRequired;}
  }
  function openPrivacyOptions() {
    if(!privacyOptionsRequired||!root.MirasAndroid||typeof root.MirasAndroid.openPrivacyOptions!=='function')return false;
    root.MirasAndroid.openPrivacyOptions(); return true;
  }
  root.MirasAds={showRewardedAd,onNativeRewardResult,setPrivacyOptionsRequired,
    isPrivacyOptionsRequired:function(){return privacyOptionsRequired;},openPrivacyOptions};
})(window);
