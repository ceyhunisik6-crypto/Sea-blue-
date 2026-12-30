#!/usr/bin/env python3
from pathlib import Path

asset = Path("miras-android/app/src/main/assets")
html_path = asset / "index.html"
html = html_path.read_text(encoding="utf-8")
engine_tag = '<script src="miras3-engine.js"></script>'
monetization_tag = '<script src="miras3-monetization.js"></script>'
ads_tag = '<script src="miras-ads.js"></script>'
ui_tag = '<script src="miras3-ui.js"></script>'
if monetization_tag not in html:
    if engine_tag not in html:
        raise SystemExit("Miras3 engine script tag missing")
    html = html.replace(engine_tag, engine_tag + "\n" + monetization_tag, 1)
if ads_tag not in html:
    if ui_tag not in html:
        raise SystemExit("Miras3 UI script tag missing")
    html = html.replace(ui_tag, ads_tag + "\n" + ui_tag, 1)
style = """
<style id="miras-rewarded-ad-choice-style">
.rewarded-choice-badge{display:inline-block;margin-top:8px;padding:5px 9px;border:1px solid rgba(231,183,86,.55);border-radius:999px;color:#f2ca78;font-size:10px;font-weight:800;letter-spacing:.07em;background:rgba(105,72,22,.23)}
</style>
"""
if 'id="miras-rewarded-ad-choice-style"' not in html:
    if "</head>" not in html:
        raise SystemExit("Miras HTML head close missing")
    html = html.replace("</head>", style + "</head>", 1)
html_path.write_text(html, encoding="utf-8")

ui_path = asset / "miras3-ui.js"
ui = ui_path.read_text(encoding="utf-8")
old_markup = """b.innerHTML='<span class="choice-mark">'+(['A','B','C','D'][i]||String(i+1))+'</span><span class="choice-title">'+esc(c.title)+'</span><span class="choice-detail">'+esc(c.detail||'')+(entry.reason?' · '+esc(entry.reason):'')+'</span>';"""
new_markup = """b.innerHTML='<span class="choice-mark">'+(['A','B','C','D'][i]||String(i+1))+'</span><span class="choice-title">'+esc(c.title)+'</span><span class="choice-detail">'+esc(c.detail||'')+(entry.reason?' · '+esc(entry.reason):'')+'</span>'+(c.monetization&&c.monetization.gate==='rewarded_ad'?'<span class="rewarded-choice-badge">ÖDÜLLÜ REKLAM · ÖNEMLİ KARAR</span>':'');"""
if old_markup in ui:
    ui = ui.replace(old_markup, new_markup, 1)
elif new_markup not in ui:
    raise SystemExit("Miras3 choice button markup changed; review monetization UI patch")

old_click = """   b.onclick=function(){
    if(b.disabled)return;
    root.MirasAudio&&root.MirasAudio.choice();
    try{
     var result=root.Miras3.commitChoice(state,chapter,c);
     if(!result.ok){alert(result.reason||'Bu karar şu anda uygulanamıyor.');return}
     state.miras3PreviewOutcome={chapterId:chapter.id,chapterTitle:chapter.title,choiceId:c.id,choiceTitle:c.title,outcome:c.outcome,narrativeResult:result.narrativeResult||null,careerEnding:result.careerEnding||null,readyConsequences:result.readyConsequences||[],echoes:result.echoes||[]};
     state.history.push({age:state.age,ageMonths:state.ageMonths||state.age*12,ageLabel:progression?progression.ageLabel:(state.age+' yaş'),careerStage:progression?progression.stage:null,title:chapter.title,choice:c.title,outcome:c.outcome,impact:'Miras 3.1 kalıcı dünya sonucu'});
     writeSave();renderOutcome();
    }catch(error){console.error(error);alert('Karar kaydedilemedi: '+error.message)}
   };"""
new_click = """   b.onclick=function(){
    if(b.disabled)return;
    root.MirasAudio&&root.MirasAudio.choice();
    function commitSelectedChoice(){
     try{
      var result=root.Miras3.commitChoice(state,chapter,c);
      if(!result.ok){alert(result.reason||'Bu karar şu anda uygulanamıyor.');b.disabled=false;return}
      state.miras3PreviewOutcome={chapterId:chapter.id,chapterTitle:chapter.title,choiceId:c.id,choiceTitle:c.title,outcome:c.outcome,narrativeResult:result.narrativeResult||null,careerEnding:result.careerEnding||null,readyConsequences:result.readyConsequences||[],echoes:result.echoes||[]};
      state.history.push({age:state.age,ageMonths:state.ageMonths||state.age*12,ageLabel:progression?progression.ageLabel:(state.age+' yaş'),careerStage:progression?progression.stage:null,title:chapter.title,choice:c.title,outcome:c.outcome,impact:'Miras 3.1 kalıcı dünya sonucu'});
      writeSave();renderOutcome();
     }catch(error){console.error(error);alert('Karar kaydedilemedi: '+error.message);b.disabled=false}
    }
    if(c.monetization&&c.monetization.gate==='rewarded_ad'){
     b.disabled=true;
     if(!root.MirasAds){alert('Ödüllü reklam modülü yüklenemedi. Bu karar uygulanmadı.');b.disabled=false;return}
     root.MirasAds.showRewardedAd(c.id).then(function(adResult){
      if(!adResult||adResult.rewarded!==true){
       alert('Reklam tamamlanmadı veya şu anda yüklenemedi. Bu karar uygulanmadı; ücretsiz seçeneklerini kullanabilirsin.');
       b.disabled=false;return;
      }
      var authorization=root.Miras3.authorizeRewardedChoice(state,c.id,{source:'google_mobile_ads_rewarded',requestId:adResult.requestId});
      if(!authorization.ok){alert(authorization.reason||'Reklam ödülü doğrulanamadı.');b.disabled=false;return}
      commitSelectedChoice();
     }).catch(function(error){console.error(error);alert('Reklam doğrulaması tamamlanamadı. Seçim uygulanmadı.');b.disabled=false});
     return;
    }
    commitSelectedChoice();
   };"""
if old_click in ui:
    ui = ui.replace(old_click, new_click, 1)
elif new_click not in ui:
    raise SystemExit("Miras3 choice click handler changed; review monetization UI patch")
save_button = '<button class="primary" id="miras3StatusSave">Kaydet</button>'
privacy_button = save_button + '<button class="secondary" id="miras3PrivacyOptions" style="display:none" type="button">Gizlilik seçenekleri</button>'
if privacy_button not in ui:
    if save_button not in ui:
        raise SystemExit("Miras3 status save button missing")
    ui = ui.replace(save_button, privacy_button, 1)
handler = """  $('miras3StatusSave').onclick=function(){writeSave();$('miras3StatusSave').textContent='Kaydedildi'};"""
handler_add = handler + """
  $('miras3PrivacyOptions').onclick=function(){if(root.MirasAds)root.MirasAds.openPrivacyOptions()};
  if(root.MirasAds)root.MirasAds.setPrivacyOptionsRequired(root.MirasAds.isPrivacyOptionsRequired());
"""
if handler_add not in ui:
    if handler not in ui:
        raise SystemExit("Miras3 status handler missing")
    ui = ui.replace(handler, handler_add, 1)
ui_path.write_text(ui, encoding="utf-8")

# Test runner: load the monetization module and explicitly simulate earned rewards for gated scenes.
for test_path in [
    Path("miras-android/tests/miras3_integration_regressions.cjs"),
    Path("miras-android/tests/miras3_regressions.cjs")
]:
    source = test_path.read_text(encoding="utf-8")
    if "'miras3-monetization.js'" not in source:
        source = source.replace("'miras3-engine.js'", "'miras3-engine.js','miras3-monetization.js'")
    if "function commitChoiceWithTestAd(" not in source:
        marker = "}=window;"
        end = source.find(marker)
        if end < 0:
            raise SystemExit(f"Module destructuring not found in {test_path}")
        end += len(marker)
        helper = """
let testRewardSequence=0;
function commitChoiceWithTestAd(legacy,scene,choice){
 if(choice&&choice.monetization&&choice.monetization.gate==='rewarded_ad'){
  const auth=E.authorizeRewardedChoice(legacy,choice.id,{source:'google_mobile_ads_rewarded',requestId:'automated-test-reward-'+(++testRewardSequence)});
  assert.equal(auth.ok,true,'test runner simulates native rewarded callback for '+choice.id);
 }
 return E.commitChoice(legacy,scene,choice);
}
"""
        source = source[:end] + helper + source[end:]
        source = source.replace("E.commitChoice(", "commitChoiceWithTestAd(")
        source = source.replace("return commitChoiceWithTestAd(legacy,scene,choice);", "return E.commitChoice(legacy,scene,choice);")
    test_path.write_text(source, encoding="utf-8")
print("PASS: Miras ads installer prepared source HTML, UI and regression fixtures")
