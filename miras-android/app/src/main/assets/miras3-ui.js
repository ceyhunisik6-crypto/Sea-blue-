/* Miras 3.1 authored-route preview UI. Loaded after the legacy game script. */
(function(root){
 'use strict';
 function isOpen(){return !!(state&&state.gameMode==='miras3-preview'&&state.miras3&&state.miras3.enabled)}
 function route(){return isOpen()?root.Miras3Content.ROUTES[state.miras3.careerId]:null}
 function updateHud(){
  if(!isOpen())return;
  var m=state.miras3,r=route(),done=(m.episode.completedChapterIds||[]).length;
  var time=m.careerProgression,ageLabel=time&&root.Miras3CareerProgression?root.Miras3CareerProgression.formatAgeMonths(time.ageMonths):((state.age||18)+' yaş');var items=[['◷','Yaş',ageLabel],['₺','Temiz para',money(m.resources.cleanMoney)],['◈','Kirli para',money(m.resources.dirtyMoney)],['▤','Borç',money(root.MirasWorld.totalDebt(m))],['⚑','Baskı',m.resources.heat+'/100']];
  $('hud').innerHTML='<div class="hud-progress-row"><span class="hud-progress-label">MİRAS 3.1 · '+esc(r.name)+'</span><b class="hud-progress-value">İLK PAKET · '+done+'/15</b></div><div class="hud-progress-track" role="progressbar" aria-label="İlk yayın paketi ilerlemesi" aria-valuemin="0" aria-valuemax="15" aria-valuenow="'+Math.min(done,15)+'"><span class="hud-progress-fill" style="width:'+Math.round(Math.min(done,15)/15*100)+'%"></span></div><div class="hud-chips">'+items.map(function(x,i){return '<span class="chip" style="--chip-i:'+i+'"><i>'+x[0]+'</i>'+x[1]+'<b>'+x[2]+'</b></span>'}).join('')+'</div>';
 }
 function openCreator(requestedSlot){
  var preferred=Number(requestedSlot),slot=[1,2,3,4].includes(preferred)&&!readSlot(preferred)?preferred:[1,2,3,4].find(function(i){return !readSlot(i)});
  if(!slot){alert('Dört kayıt yuvası dolu. Önce bir yuvayı boşalt veya mevcut kariyeri yedekle.');return}
  stopTyping();set3DActive(false);setTop(false);$('w').dataset.view='creator';$('stage').style.display='block';$('stage').style.backgroundImage="url('art/city.webp'),url('art/city.svg')";
  $('stage').innerHTML='<div class="stage-atmosphere" aria-hidden="true"></div><div class="stage-menu-copy"><span class="overline">MİRAS 3.1 · YENİ KARİYER DÜNYASI</span><strong>YENİ BİR YOL</strong><em>HER KARARIN HAFIZASI VAR</em></div>';
  $('ui').style.maxHeight='100%';
  var routeCards=root.Miras3Content.ROUTE_IDS.map(function(id,i){var x=root.Miras3Content.ROUTES[id],time=root.Miras3CareerProgression&&root.Miras3CareerProgression.routeCard(id);return '<button type="button" class="choice miras3-route-option '+(i===0?'is-selected':'')+'" data-miras3-route="'+esc(id)+'"><span class="choice-title">'+esc(x.name)+'</span><span class="choice-detail">'+esc(x.tone)+'</span>'+(time?'<span class="choice-detail"><b>YAŞ / ZAMAN:</b> '+esc(time.short)+'</span><span class="choice-detail">'+esc(time.progression)+'</span>':'')+'</button>'}).join('');
  $('in').innerHTML='<div class="career-creator"><div class="eyebrow">MİRAS 3.1 · YENİ KARİYER · KAYIT '+slot+'</div><h2 class="creator-title">Karakterini oluştur</h2><p class="creator-copy">Sekiz ayrı kariyer dünyasından birini seç. Her kariyerin ilk 15 bölümü kendi karakterleri, soruları ve karar sonuçlarıyla ilerler. Yaşam merkezi bu paket tamamlandığında açılır.</p><div class="creator-fields"><div><label for="miras3FirstName">Ad</label><input id="miras3FirstName" maxlength="18" placeholder="Adın" autocomplete="off"></div><div><label for="miras3LastName">Soyad</label><input id="miras3LastName" maxlength="20" placeholder="Soyadın" autocomplete="off"></div></div><div class="status-section">KARİYER DÜNYANI SEÇ</div><div class="miras3-route-grid">'+routeCards+'</div><p class="hint">İlk 15 bölümlük paket tamamlanmadan kariyer bitmiş sayılmaz. Kararların karakterlerin sana yaklaşımını ve sonraki sahneleri değiştirir.</p><div class="panel-actions"><button class="primary" id="miras3PreviewStart">Kariyeri başlat</button><button class="secondary" id="miras3PreviewCancel">Ana menü</button></div></div>';
  var selected=root.Miras3Content.ROUTE_IDS[0];
  document.querySelectorAll('[data-miras3-route]').forEach(function(b){b.onclick=function(){selected=b.dataset.miras3Route;document.querySelectorAll('[data-miras3-route]').forEach(function(x){x.classList.toggle('is-selected',x===b)})}});
  $('miras3PreviewStart').onclick=function(){
   var first=$('miras3FirstName').value.trim(),last=$('miras3LastName').value.trim();
   if(!first||!last){alert('Ad ve soyad alanlarını doldur.');return}
   try{state=initialCareerState(slot,first,last,selected,'middle','male');state.gameMode='miras3-preview';root.Miras3.startCareer(state,selected);writeSave();renderScene()}
   catch(error){console.error(error);alert('Miras 3.1 kariyeri başlatılamadı: '+error.message)}
  };
  $('miras3PreviewCancel').onclick=menu;
 }
 function renderScene(){
  if(!isOpen())return menu();
  if(state.miras3.hub&&state.miras3.hub.unlocked&&root.Miras3LifeHub)return root.Miras3LifeHub.render();
  if(state.miras3PreviewOutcome)return renderOutcome();
  var m=state.miras3,r=route(),index=(m.episode.completedChapterIds||[]).length;
  if(index>=r.chapters.length)return completePreview();
  var chapter=root.Miras3.nextScene(state)||r.chapters[index];if(!chapter)return completePreview();var turns=root.Miras3.visibleTurns(m,chapter),arrivalEchoes=root.Miras3.collectDueEchoTurns(state),choices=root.Miras3.availableChoices(m,chapter);turns=arrivalEchoes.concat(turns);var castKeys=(chapter.cast||[]).slice(),leadSpeaker=turns.find(function(t){return castKeys.includes(t.speaker)});if(leadSpeaker){var leadIndex=castKeys.indexOf(leadSpeaker.speaker);if(leadIndex>0){castKeys.splice(leadIndex,1);castKeys.splice(Math.min(1,castKeys.length),0,leadSpeaker.speaker)}}var cast=castKeys.map(function(key){return r.cast[key]&&r.cast[key].sprite||'ally'});
  var progression=root.Miras3CareerProgression?root.Miras3CareerProgression.enterScene(state,chapter):null;var ageLabel=progression?progression.ageLabel:(state.age+' yaş');setTop(true);$('ui').style.maxHeight='66%';$('ui').style.background='linear-gradient(180deg,rgba(5,8,14,.03),rgba(5,8,14,.93) 12%,#070a10 100%)';
  var env=chapter.env||'city',weather=chapter.weather||((r.id==='underworld'&&(env==='street'||env==='garage'))?'rain':'clear');
  setCareerStage({career:r.id,env:env,weather:weather,place:chapter.location,title:chapter.title,cast:cast});
  if(root.MirasAudio){root.MirasAudio.setCareerProfile(r.id);root.MirasAudio.setScene(env,weather);root.MirasAudio.walk(false);root.MirasAudio.dialogue()};updateHud();
  var box=$('in');
  var arcCards=root.Miras3CharacterArcs?root.Miras3CharacterArcs.sceneCards(m,r,chapter):[];
  var arcHtml=arcCards.length?'<div class="status-section">KARAKTERLERİN KENDİ MESELELERİ</div>'+arcCards.map(function(p){return '<div class="ledger-item"><b>'+esc(p.name)+' · '+esc(p.stance.toLocaleUpperCase('tr-TR'))+' · GÜVEN '+p.trust+'</b><p>'+esc(p.question)+'</p><small>'+esc(p.goal)+'</small>'+(p.secret?'<p><b>AÇIĞA ÇIKAN SIR:</b> '+esc(p.secret)+'</p>':'')+'</div>'}).join(''):'';
  box.classList.remove('scene-enter');
  var turnHtml=turns.map(function(t){return '<div class="ledger-item"><b>'+esc(r.cast[t.speaker]&&r.cast[t.speaker].name||t.speaker)+'</b><p>'+esc(t.line)+'</p></div>'}).join('');
  box.innerHTML='<div class="scene-meta"><span>'+esc(ageLabel)+' · MİRAS 3.1</span><span>'+esc(chapter.location)+'</span><span>BÖLÜM '+chapter.chapter+' / 15 · KARİYER PAKETİ</span></div>'+(progression?'<div class="safe-banner"><b>'+esc(progression.stage)+'</b><p>'+esc(progression.profileName)+' · '+esc(progression.monthsUntilNext+' ay sonra sonraki zaman eşiği')+(progression.season?' · '+progression.season+'. sezon':'')+'</p></div>':'')+'<div class="eyebrow">'+esc(r.name)+'</div><h1 class="scene-title">'+esc(chapter.title)+'</h1><p class="scene-text">'+esc(chapter.opening)+'</p>'+(chapter.question?'<div class="risk-banner"><small>'+esc(r.cast[chapter.questionOwner]&&r.cast[chapter.questionOwner].name||'SAHNENİN SORUSU')+' SORUYOR</small><br>'+esc(chapter.question)+'</div>':(chapter.conflict?'<div class="risk-banner">'+esc(chapter.conflict)+'</div>':''))+arcHtml+'<div class="status-section">SAHNEDEKİ KONUŞMALAR</div>'+turnHtml+'<div class="status-section">KARARINI VER</div><div class="choice-list" id="miras3Choices"></div><p class="hint">Seçimlerin borç, aile güveni, itibar, baskı, dünya ilişkileri ve sonraki sahnelerdeki yankıları değiştirir.</p>';
  void box.offsetWidth;box.classList.add('scene-enter');
  choices.forEach(function(entry,i){
   var c=entry.choice,b=document.createElement('button');b.className='choice';b.disabled=!entry.available;
   b.innerHTML='<span class="choice-mark">'+(['A','B','C','D'][i]||String(i+1))+'</span><span class="choice-title">'+esc(c.title)+'</span><span class="choice-detail">'+esc(c.detail||'')+(entry.reason?' · '+esc(entry.reason):'')+'</span>';
   b.onclick=function(){
    if(b.disabled)return;
    root.MirasAudio&&root.MirasAudio.choice();
    try{
     var result=root.Miras3.commitChoice(state,chapter,c);
     if(!result.ok){alert(result.reason||'Bu karar şu anda uygulanamıyor.');return}
     state.miras3PreviewOutcome={chapterId:chapter.id,chapterTitle:chapter.title,choiceId:c.id,choiceTitle:c.title,outcome:c.outcome,narrativeResult:result.narrativeResult||null,careerEnding:result.careerEnding||null,readyConsequences:result.readyConsequences||[],echoes:result.echoes||[]};
     state.history.push({age:state.age,ageMonths:state.ageMonths||state.age*12,ageLabel:progression?progression.ageLabel:(state.age+' yaş'),careerStage:progression?progression.stage:null,title:chapter.title,choice:c.title,outcome:c.outcome,impact:'Miras 3.1 kalıcı dünya sonucu'});
     writeSave();renderOutcome();
    }catch(error){console.error(error);alert('Karar kaydedilemedi: '+error.message)}
   };
   $('miras3Choices').appendChild(b);
  });
  writeSave();
 }
 function renderOutcome(){
  var out=state.miras3PreviewOutcome;if(!isOpen()||!out)return renderScene();
  root.MirasAudio&&root.MirasAudio.transition();
  var r=route(),items=[];
  (out.readyConsequences||[]).forEach(function(item){(item.event&&item.event.turns||[]).forEach(function(t){items.push({label:item.event.consequenceLabel||item.event.sceneId,speaker:t.speaker,line:t.line})})});
  (out.echoes||[]).forEach(function(t){items.push({label:'Geçmiş kararının yankısı',speaker:t.speaker,line:t.line})});
  updateHud();setTop(true);$('stage').style.display='block';$('ui').style.maxHeight='66%';
  var trace=out.narrativeResult||{},owner=trace.questionOwner&&r.cast[trace.questionOwner]?r.cast[trace.questionOwner].name:null;
  var traceHtml='<div class="safe-banner">Karar hafızaya kaydedildi'+(owner?'. Bu sahnenin sorusunu soran: '+esc(owner):'')+'. Karakterlerin güveni, hedefleri ve kişisel hikâye yolları bu karara göre güncellendi.</div>';
  var arcUpdates=trace.characterArcs||[];
  var arcUpdateHtml=arcUpdates.length?'<div class="status-section">BU SEÇİM KARAKTERLERİ NASIL ETKİLEDİ?</div>'+arcUpdates.map(function(p){return '<div class="ledger-item"><b>'+esc(p.name)+' · '+esc(p.stance.toLocaleUpperCase('tr-TR'))+'</b><p>'+esc(p.line)+'</p><small>Güven '+Math.round(p.trust)+' · Saygı '+Math.round(p.respect)+' · Kırgınlık '+Math.round(p.resentment)+'</small></div>'}).join(''):'';
  var endings=trace.packEndings||[];
  var endingsHtml=endings.length?'<div class="status-section">BU PAKETTE KARAKTER HİKÂYELERİNİN SONUÇLARI</div>'+endings.map(function(p){return '<div class="ledger-item"><b>'+esc(p.name)+' · '+esc(p.title)+'</b><p>'+esc(p.text)+'</p></div>'}).join(''):'';
  var careerEnding=out.careerEnding;
  var careerEndingHtml=careerEnding?'<div class="safe-banner"><b>'+esc(careerEnding.title)+'</b><p>'+esc(careerEnding.id==='isolated_legacy'?'Çoğu karakterle güven bağın koptu.':careerEnding.id==='trusted_legacy'?'Birçok karakterle güvene dayalı ortaklık kurdun.':careerEnding.id==='independent_legacy'?'Karakterlerin önemli bir bölümü kendi yolunu seçti ama saygı korundu.':'Sezon, farklı karakterlerle farklı ölçülerde güven ve çatışma bırakarak tamamlandı.')+'</p></div>':'';
  var responseHtml=traceHtml+arcUpdateHtml+endingsHtml+careerEndingHtml+(items.length?'<div class="status-section">GEÇMİŞİN CEVABI</div>'+items.map(function(x){return '<div class="ledger-item"><small>'+esc(x.label)+'</small><b>'+esc(r.cast[x.speaker]&&r.cast[x.speaker].name||x.speaker)+'</b><p>'+esc(x.line)+'</p></div>'}).join(''):'<div class="safe-banner">Gecikmiş kişisel tepki, kendi tetikleyicisi oluştuğunda gösterilecek.</div>');
  $('in').innerHTML='<div class="eyebrow">MİRAS 3.1 · KARAR KAYDEDİLDİ</div><h1 class="scene-title">'+esc(out.choiceTitle)+'</h1><p class="scene-text">'+esc(out.outcome)+'</p>'+responseHtml+'<div class="two-col"><div class="info-card"><small>Toplam borç</small><strong>'+money(root.MirasWorld.totalDebt(state.miras3))+'</strong></div><div class="info-card"><small>Tamamlanan bölüm</small><strong>'+state.miras3.episode.completedChapterIds.length+'/15</strong></div></div><div class="panel-actions"><button class="primary" id="miras3OutcomeContinue">Devam et</button><button class="secondary" id="miras3OutcomeStatus">Durumu gör</button></div><p class="hint">Kararın kayıt dosyasına yazıldı. Oyunu kapatıp açsan da aynı kariyer yuvasından devam edebilirsin.</p>';
  $('miras3OutcomeContinue').onclick=function(){(out.readyConsequences||[]).forEach(function(x){root.MirasConsequences&&root.MirasConsequences.consumeReady(state.miras3,x.id)});state.miras3PreviewOutcome=null;writeSave();renderScene()};
  $('miras3OutcomeStatus').onclick=function(){showStatus(true)};
 }
 function completePreview(){
  var r=route(),m=state.miras3,done=m.episode.completedChapterIds.length;
  if(m.hub&&m.hub.unlocked&&root.Miras3LifeHub)return root.Miras3LifeHub.render();
  setTop(false);$('stage').style.display='block';$('stage').style.backgroundImage="url('art/city.webp'),url('art/city.svg')";$('stage').innerHTML='<div class="stage-atmosphere" aria-hidden="true"></div><div class="stage-menu-copy"><span class="overline">MİRAS 3.1 · İÇERİK KARİYER OLUŞTURMASİ</span><strong>İLK EŞİK</strong><em>HİKÂYE ŞİMDİLİK BURADA DURUYOR</em></div>';
  $('ui').style.maxHeight='100%';
  $('in').innerHTML='<div class="eyebrow">'+esc(r.name)+' · ÖNİZLEME TAMAMLANDI</div><div class="panel-title">'+esc(state.playerName)+', ilk 15 bölüm tamamlandı.</div><p class="scene-text">Bu, tam kariyer finali değil. Bu kariyer yolunda şu anda 15 bölüm yazılmış durumda; ilk yayın hedefi 15 bölüm. Yayın paketi doğrulanmadan yaşam merkezi açılmayacak ve kariyer tamamlandı sayılmayacak. Kaydın, kararların, borçların ve dünya ilişkilerin korunuyor.</p><div class="two-col"><div class="info-card"><small>Yazılmış bölüm</small><strong>'+done+'/15</strong></div><div class="info-card"><small>Toplam borç</small><strong>'+money(root.MirasWorld.totalDebt(m))+'</strong></div></div><div class="panel-actions"><button class="primary" id="miras3PreviewStatus">Kayıt durumunu gör</button><button class="secondary" id="miras3PreviewMenu">Ana menü</button></div><p class="hint">Bu önizleme yeni yayın paketi değildir. Sonraki paket yayımlandığında aynı karakter ve karar geçmişiyle devam eder.</p>';
  $('miras3PreviewStatus').onclick=function(){showStatus(false)};$('miras3PreviewMenu').onclick=function(){writeSave();menu()};
 }
 function showStatus(fromOutcome){
  if(!isOpen())return;
  if(state.miras3.hub&&state.miras3.hub.unlocked&&root.Miras3LifeHub)return root.Miras3LifeHub.render();
  var m=state.miras3,d=root.MirasHub.dashboard(m),r=route(),done=m.episode.completedChapterIds.length,careerTime=root.Miras3CareerProgression&&root.Miras3CareerProgression.describe(m.careerId,m.careerProgression&&m.careerProgression.chapter||Math.max(1,done+1));
  $('stage').style.display='none';$('w').dataset.view='career';
  var familyHtml=m.hub.family.members.map(function(x){return '<div class="relation"><span>'+esc(x.name)+'</span><div class="track"><div class="fill" style="width:'+x.relation+'%"></div></div><b>'+x.relation+'</b></div>'}).join('');
  $('in').innerHTML='<div class="eyebrow">MİRAS 3.1 · YAŞAM DOSYASI</div><div class="panel-title">'+esc(state.playerName)+' · '+esc(r.name)+'</div>'+(careerTime?'<div class="safe-banner"><b>'+esc(careerTime.ageLabel)+' · '+esc(careerTime.stage)+'</b><p>'+esc(careerTime.progression)+'</p></div>':'')+'<div class="status-grid"><div class="status-card"><small>Temiz para</small><strong>'+money(d.cleanMoney)+'</strong></div><div class="status-card"><small>Kirli para</small><strong>'+money(d.dirtyMoney)+'</strong></div><div class="status-card"><small>Banka</small><strong>'+money(d.bankBalance)+'</strong></div><div class="status-card"><small>Toplam borç</small><strong>'+money(d.debt)+'</strong></div><div class="status-card"><small>Baskı</small><strong>'+m.resources.heat+'/100</strong></div><div class="status-card"><small>Hikâye</small><strong>'+done+'/15</strong></div></div><div class="status-section">AİLE VE YAKIN ÇEVRE</div>'+(familyHtml||'<p class="hint">Henüz aile kaydı yok.</p>')+'<div class="status-section">DÜNYA VE BORÇ KAYDI</div><p class="panel-sub">Aktif dünya: '+esc(m.activeWorldId||'Henüz belirlenmedi')+' · Kaydedilmiş karar: '+m.storyMemory.choices.length+' · Bekleyen gecikmiş sonuç: '+m.pendingConsequences.length+'</p><div class="panel-actions"><button class="secondary" id="miras3StatusBack">Hikâyeye dön</button><button class="primary" id="miras3StatusSave">Kaydet</button></div>';
  $('miras3StatusBack').onclick=function(){if(fromOutcome&&state.miras3PreviewOutcome)renderOutcome();else renderScene()};
  $('miras3StatusSave').onclick=function(){writeSave();$('miras3StatusSave').textContent='Kaydedildi'};
 }
 function showLedger(){
  if(!isOpen())return;
  var m=state.miras3,history=(m.history||[]).slice().reverse();
  $('stage').style.display='none';$('w').dataset.view='career';
  var entries=history.map(function(x){return '<div class="ledger-item"><b>'+esc(x.title)+'</b><p>'+esc(x.outcome)+'</p></div>'}).join('');
  $('in').innerHTML='<div class="eyebrow">MİRAS 3.1 · HAFIZA DEFTERİ</div><div class="panel-title">Kararların ve sonuçların</div><div class="two-col"><div class="info-card"><small>Karar sayısı</small><strong>'+m.storyMemory.choices.length+'</strong></div><div class="info-card"><small>Açık vaat</small><strong>'+m.storyMemory.promises.filter(function(x){return x.status==='open'}).length+'</strong></div><div class="info-card"><small>Bekleyen sonuç</small><strong>'+m.pendingConsequences.length+'</strong></div><div class="info-card"><small>Kapalı yollar</small><strong>'+m.sealedDoors.length+'</strong></div></div><div class="status-section">GEÇMİŞ</div>'+(entries||'<p class="hint">Henüz bir karar verilmedi.</p>')+'<div class="panel-actions"><button class="secondary" id="miras3LedgerBack">Geri dön</button><button class="primary" id="miras3LedgerSave">Kaydet</button></div>';
  $('miras3LedgerBack').onclick=renderScene;$('miras3LedgerSave').onclick=function(){writeSave();$('miras3LedgerSave').textContent='Kaydedildi'};
 }
 root.Miras3UI={openCreator:openCreator,renderScene:renderScene,updateHud:updateHud,showStatus:showStatus,showLedger:showLedger,completePreview:completePreview};
})(window);
