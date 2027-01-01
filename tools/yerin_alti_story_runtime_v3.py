from __future__ import annotations
import sys
from pathlib import Path

html_path = Path(sys.argv[1])
html = html_path.read_text(encoding='utf-8')
marker = 'YERIN ALTI STORY RUNTIME V3'
if marker in html:
    raise SystemExit('Story runtime v3 already applied')

css = r'''<style id="yerin-alti-story-runtime-v3-css">
/* YERIN ALTI STORY RUNTIME V3 */
.ya-v3-screen{height:100%;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:7px;overflow:hidden}
.ya-v3-stage{display:grid;grid-template-columns:minmax(160px,.62fr) minmax(0,1.38fr);gap:10px;min-height:0;overflow:hidden}
.ya-v3-art{position:relative;min-width:0;min-height:0;overflow:hidden;border:1px solid #76515a;border-radius:11px;background:#090c12}
.ya-v3-art img{width:100%;height:100%;object-fit:cover;object-position:center 30%;border-radius:0}
.ya-v3-art:after{content:"";position:absolute;inset:36% 0 0;background:linear-gradient(0deg,#05070df0,transparent)}
.ya-v3-art span{position:absolute;left:8px;bottom:8px;z-index:1;max-width:calc(100% - 16px);padding:5px 8px;border:1px solid #bd946c;border-radius:7px;background:#080b12e8;color:#f0d2ae;font-size:clamp(8px,.82vw,10px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ya-v3-copy{min-width:0;min-height:0;overflow:auto;overscroll-behavior:contain;padding:clamp(9px,1.15vw,15px);border:1px solid #484650;border-radius:11px;background:linear-gradient(145deg,#1b2029f7,#0b1017f7);scrollbar-width:thin}
.ya-v3-copy h3{font-family:Georgia,serif;font-size:clamp(15px,1.7vw,22px);line-height:1.15;margin:4px 0 7px;color:#f0d2ae}
.ya-v3-copy p{font-size:clamp(10px,1vw,13px);line-height:1.45;white-space:pre-line;margin:5px 0}
.ya-v3-dialogue{margin-top:8px;padding:8px 10px;border-left:3px solid #bd3341;border-radius:0 8px 8px 0;background:#1d1921}
.ya-v3-dialogue b{font-size:9px;letter-spacing:.8px;color:#e5b883}.ya-v3-dialogue p{font-style:italic;margin:3px 0 0}
.ya-v3-actions{display:flex;gap:8px;min-height:36px}.ya-v3-actions button{flex:1;min-width:0;min-height:36px;margin:0}
.ya-v3-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-height:0}
.ya-v3-choice{min-width:0;min-height:75px;margin:0;padding:9px;text-align:left;display:flex;flex-direction:column;justify-content:space-between;gap:5px;border:1px solid #77424b;background:linear-gradient(145deg,#341721,#11151c);overflow:hidden}
.ya-v3-choice b{font-size:clamp(10px,1.03vw,13px);line-height:1.25}.ya-v3-choice small{font-size:clamp(8px,.82vw,10px);line-height:1.3;white-space:normal;color:#c9bdba}
.ya-v3-question{margin:0;padding:8px 10px;max-height:72px;overflow:auto;border:1px solid #755a39;border-radius:8px;background:#261d13;color:#e9c38b;font-size:clamp(10px,.96vw,12px);line-height:1.35}
.ya-v3-side-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;min-height:0}
.ya-v3-side-grid button{min-height:90px;text-align:left;padding:8px;white-space:normal}
.ya-v3-gameover{height:100%;min-height:0;display:grid;grid-template-columns:minmax(180px,.65fr) minmax(0,1.35fr);gap:12px;align-items:stretch;overflow:hidden}
.ya-v3-gameover .ya-v3-art{min-height:0}.ya-v3-gameover .ya-v3-copy{display:flex;flex-direction:column;justify-content:center}
.ya-v3-gameover h2{font-family:Georgia,serif;color:#e8c9a8;font-size:clamp(20px,2.4vw,32px);border-bottom:1px solid #8b313b;padding-bottom:8px}
.ya-v3-ending-stamp{display:inline-block;padding:7px 10px;border:1px solid #b84a53;border-radius:7px;background:#401720;color:#ffd5c5;font-weight:800;letter-spacing:1px;font-size:clamp(10px,1vw,13px);align-self:flex-start}
.ya-v3-access{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.ya-v3-access span{padding:4px 7px;border:1px solid #4b515d;border-radius:6px;background:#111720;font-size:9px;color:#d3bc9d}
@media(max-height:480px){.ya-v3-stage{grid-template-columns:minmax(130px,.48fr) minmax(0,1.52fr);gap:7px}.ya-v3-copy{padding:7px}.ya-v3-copy p{font-size:10px;line-height:1.32}.ya-v3-copy h3{font-size:15px}.ya-v3-choice{min-height:60px;padding:6px}.ya-v3-choice small{font-size:8px}.ya-v3-side-grid button{min-height:65px;padding:6px;font-size:9px}.ya-v3-gameover{grid-template-columns:minmax(120px,.5fr) minmax(0,1.5fr)}}
@media(max-width:760px){.ya-v3-stage{grid-template-columns:minmax(118px,.5fr) minmax(0,1.5fr)}.ya-v3-side-grid{grid-template-columns:1fr}.ya-v3-gameover{grid-template-columns:minmax(110px,.42fr) minmax(0,1.58fr)}}
</style>'''

js = r'''<script id="yerin-alti-story-runtime-v3">
/* YERIN ALTI STORY RUNTIME V3 */
(function(){
'use strict';
if(window.__YA_STORY_RUNTIME_V3__)return;window.__YA_STORY_RUNTIME_V3__=true;
const game=window.YA_GAME;
if(!game||!game.route||typeof game.state!=='function')return;
const route=game.route;
const $=id=>document.getElementById(id);
const clamp=n=>Math.max(0,Math.min(100,Number(n)||0));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cashText=n=>'₺'+Math.round(Number(n)||0).toLocaleString('tr-TR');
const districtNames=['Eyüp','Kağıthane','Şişli','Beşiktaş','Beyoğlu','Fatih','Zeytinburnu','Kadıköy'];
function state(){return game.state();}
function world(y){y.world=Object.assign({familyTrust:0,crewInfluence:0,evidence:0,exposure:0,independence:0,intelligenceNetwork:0,intelTrust:0,underworldAccess:0,stateAccess:0,debt:0,cityIntel:0,operationsWon:0},y.world||{});const S=window.S||{};S.biz=Array.isArray(S.biz)?Array.from({length:4},(_,i)=>{const n=Number(S.biz[i]);return Number.isFinite(n)?Math.max(0,Math.floor(n)):0;}):[0,0,0,0];S.eq=Array.isArray(S.eq)?Array.from({length:4},(_,i)=>Number(S.eq[i])?1:0):[0,0,0,0];S.cash=Number.isFinite(Number(S.cash))?Math.max(0,Number(S.cash)):0;return y.world;}
function save(){try{if(typeof window.save==='function')window.save();else localStorage.setItem('yeralti1',JSON.stringify(window.S||{}));}catch(e){try{localStorage.setItem('yeralti1',JSON.stringify(window.S||{}));}catch(_){}}}
function topbar(){const S=window.S||{},bar=$('ya-resource-bar');if(!bar)return;const vals=bar.querySelectorAll('.ya-resource b');if(vals[0])vals[0].textContent=cashText(S.cash);if(vals[1])vals[1].textContent=Math.round(S.rep||0);if(vals[2])vals[2].textContent='%'+Math.round(S.sus||0);if(vals[3])vals[3].textContent=(S.ap||0)+'/'+(typeof window.maxAp==='function'?window.maxAp():4);if(vals[4])vals[4].textContent=(Math.min(15,(Number(state().chapter)||0)+1))+'/15';}
function nav(active){document.querySelectorAll('#ya-side-nav [data-ya-screen]').forEach(b=>b.classList.toggle('active',b.getAttribute('data-ya-screen')===active));}
function page(markup){const app=$('app');if(!app)return;app.classList.add('ya-story-mode');app.innerHTML='<section class="ya-page">'+markup+'</section>';app.scrollTop=0;}
const SCENE_ART_MAP={
 street:['F','A','C'],garage:['scene','G','O'],press:['C','L','P'],
 court:['L','S','D'],office:['R','S','D'],council:['D','R','S'],
 home:['W','H','A'],restaurant:['R','S','D'],city:['map','A','O'],
 file:['file','P','X'],'intel-leak':['X','file','K']
};
window.YA_SCENE_ART_MAP=SCENE_ART_MAP;
function artFor(item,index){
 const key=item&&item.artKey,cloud=window.YA_CLOUD_ART,pool=SCENE_ART_MAP[key];
 if(cloud&&pool){const offset=Math.abs(Number(index)||0)%pool.length;for(let n=0;n<pool.length;n++){const image=cloud[pool[(offset+n)%pool.length]];if(typeof image==='string'&&image.startsWith('data:image/'))return image;}}
 const direct=key&&route.artDirection&&route.artDirection[key];
 if(direct)return direct;
 const safe=['art/street.svg','art/office.svg','art/press.svg','art/court.svg','art/garage.svg','art/home.svg','art/council.svg','art/restaurant.svg','art/city.svg'];
 return safe[Math.abs(Number(index)||0)%safe.length];
}
function applyEffects(effects,source){
 const S=window.S||{},y=state(),w=world(y),e=effects||{};
 const fields=['familyTrust','crewInfluence','evidence','exposure','intelligenceNetwork','intelTrust','underworldAccess','stateAccess','debt','cityIntel','operationsWon'];
 fields.forEach(k=>{if(e[k]!==undefined){w[k]=Number(w[k]||0)+Number(e[k]||0);if(k!=='debt')w[k]=clamp(w[k]);}});
 S.cash=Math.max(0,Math.min(999999999,Number(S.cash||0)+Number(e.cash||0)));
 S.rep=clamp(Number(S.rep||0)+Number(e.reputation||0));S.sus=clamp(Number(S.sus||0)+Number(e.suspicion||0));
 if(Array.isArray(e.faction)){if(!Array.isArray(S.fac))S.fac=[50,35,50,30];e.faction.forEach((n,i)=>{if(i<S.fac.length)S.fac[i]=clamp(Number(S.fac[i]||0)+Number(n||0));});}
 if(e.teamTrust&&Array.isArray(S.team))S.team.forEach(m=>{const id=String(m[3]||m[0]);if(e.teamTrust[id]!==undefined)m[2]=clamp(Number(m[2]||0)+Number(e.teamTrust[id]||0));});
 const teamEffect=(map,field)=>{if(!map||!Array.isArray(S.team))return;S.team.forEach(m=>{const id=String(m[3]||m[0]);if(map[id]===undefined)return;const r=y.roster[id]||(y.roster[id]={fatigue:0,injury:0});r[field]=clamp(Number(r[field]||0)+Number(map[id]||0));});};
 teamEffect(e.injury,'injury');teamEffect(e.fatigue,'fatigue');
 if(e.regionControl&&Array.isArray(S.ctrl)){Object.keys(e.regionControl).forEach(i=>{const n=Number(i);if(n>=0&&n<8)S.ctrl[n]=clamp(Number(S.ctrl[n]||0)+Number(e.regionControl[i]||0));});}
 if(e.equipment!==undefined){if(!Array.isArray(S.eq))S.eq=[0,0,0,0];const i=Number(e.equipment);if(i>=0&&i<4)S.eq[i]=1;}
 if(e.business!==undefined){if(!Array.isArray(S.biz))S.biz=[0,0,0,0];const i=Number(e.business);if(i>=0&&i<4)S.biz[i]=Math.max(0,Number(S.biz[i]||0)+1);}
 if(evidenceFlag(source))y.flags[source]=true;
 y.lastStorySource=source||null;
}
function evidenceFlag(id){return !!id;}
function pushHistory(y,chapter,choice){y.choiceHistory=Array.isArray(y.choiceHistory)?y.choiceHistory:[];y.choiceHistory.push({chapter,chapterId:chapter===0?'opening_intelligence':'s1_c'+String(chapter).padStart(2,'0'),choiceId:choice.id,title:choice.title,approach:choice.storyApproach||choice.approach||'choice',detail:choice.detail||'',outcome:choice.outcome||'',at:Date.now()});}
function statusHeader(label,sub){return '<div class="ya-story-head"><b>'+esc(label)+'</b><span>'+esc(sub||'')+'</span></div>';}
function dialogueMarkup(speaker,line){return speaker&&line?'<div class="ya-v3-dialogue"><b>'+esc(String(speaker).toUpperCase())+'</b><p>“'+esc(line)+'”</p></div>':'';}
function renderGameOver(){
 const y=state(),ending=route.openingEvent&&route.openingEvent.refusalEnding||{},scene=route.openingEvent.scenes[4];
 if(!y.gameOver){y.gameOver=true;y.phase='game-over';y.ending='refusal_life_sentence';save();}
 const host=$('ya-shell'),navEl=$('ya-side-nav'),bar=$('ya-topbar'),main=$('ya-main');
 if(host)host.classList.add('ya-gate-mode');if(navEl)navEl.style.display='none';if(bar)bar.style.display='none';if(main){main.style.gridColumn='1/-1';main.style.gridRow='1/-1';}
 page('<div class="ya-v3-gameover"><div class="ya-v3-art"><img src="'+artFor({artKey:'court'},5)+'" alt="Yargı kararı"><span>EMNİYET · DOSYA KAPANIŞI</span></div><article class="ya-v3-copy"><div class="ya-kicker">YERİN ALTI · BAŞARISIZ SON</div><div class="ya-v3-ending-stamp">OYUN BİTTİ</div><h2>'+esc(ending.title||'DOSYA KAPANDI · AĞIRLAŞTIRILMIŞ MÜEBBET')+'</h2><p>'+esc(ending.text||'Teklifi reddettin. Dosya senin aleyhine kapandı ve ağırlaştırılmış müebbet hükmü verildi. YERİN ALTI burada sona erdi.')+'</p><div class="ya-warning">Bu seçimden sonra hikâye devam etmez. Kayıt bu sonla işaretlendi.</div><button class="r" onclick="create()">YENİ BİR HAYAT BAŞLAT</button></article></div>');
}
function renderPrologue(){
 const y=state(),event=route.openingEvent;if(!event)return;
 if(y.gameOver||y.phase==='game-over'){renderGameOver();return;}
 world(y);topbar();nav('story');
 if(y.phase==='prologue-result'){
   const choice=event.choices.find(c=>c.id===y.prologueChoice)||event.choices[0];
   const scene={artKey:'council'};
   page('<div class="ya-v3-screen"><div>'+statusHeader('İSTİHBARAT GÖREVİ · KABUL EDİLDİ','YENİ KİMLİK / 01')+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor(scene,4)+'" alt="Beyoğulları yalısında ilk buluşma"><span>BEYKOZ · BEYOĞULLARI YALISI</span></div><article class="ya-v3-copy"><div class="ya-kicker">SELİM · GİZLİ GÖREV</div><h3>'+esc(choice.title)+'</h3><p>'+esc(choice.outcome)+'</p>'+dialogueMarkup('SELİM','Yalının kapısından içeri girdiğinde artık yalnız değilsin. Her sözün iki ayrı dosyada yaşayacak.')+'<div class="ya-v3-access"><span>İstihbarat ağı %'+Math.round(world(y).intelligenceNetwork)+'</span><span>Devlet erişimi %'+Math.round(world(y).stateAccess)+'</span><span>Delil %'+Math.round(world(y).evidence)+'</span></div><div class="ya-system-note">Bundan sonra ana hikâye Ziya Beyoğulları’nın ailesi, varis Kerem ve çocukluk arkadaşı Tunç çevresinde devam eder.</div></article></div><div class="ya-v3-actions"><button class="r" onclick="window.YA_FINISH_PROLOGUE()">YENİ KİMLİKLE İÇERİ GİR »</button></div></div>');
   return;
 }
 const scenes=event.scenes||[],step=Math.max(0,Math.min(scenes.length,Number(y.prologueStep)||0));
 if(step<scenes.length){
   const scene=scenes[step];
   page('<div class="ya-v3-screen"><div>'+statusHeader('İLK GECE · İSTİHBARATIN GÖLGESİ','SAHNE '+(step+1)+'/'+scenes.length)+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor(scene,step)+'" alt="'+esc(scene.title)+'"><span>'+esc(scene.location)+'</span></div><article class="ya-v3-copy"><div class="ya-kicker">YERİN ALTI · KARAKTERİNİN HAYATI</div><h3>'+esc(scene.title)+'</h3><p>'+esc(scene.text)+'</p>'+dialogueMarkup(scene.speaker,scene.line)+'</article></div><div class="ya-v3-actions">'+(step>0?'<button onclick="window.YA_PROLOGUE_BACK()">‹ ÖNCEKİ SAHNE</button>':'<button disabled>İLK SAHNE</button>')+'<button class="r" onclick="window.YA_PROLOGUE_NEXT()">'+(step===scenes.length-1?'İSTİHBARAT TEKLİFİNİ GÖR »':'SONRAKİ SAHNE »')+'</button></div></div>');
   return;
 }
 const choices=event.choices||[];
 page('<div class="ya-v3-screen"><div>'+statusHeader('EMNİYET · ARKA GÖRÜŞME ODASI','TEK KARAR / İKİ SON')+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor({artKey:'office'},4)+'" alt="İstihbarat görevlisiyle görüşme"><span>01:12 · İFADE ODASI</span></div><article class="ya-v3-copy"><div class="ya-kicker">MASADAKİ TEKLİF</div><h3>Selim dosyayı önüne bırakıyor.</h3><p>“Beyoğulları ailesinin içine girebilecek birine ihtiyacımız var. Varis Kerem ve çocukluk arkadaşı Tunç’un çevresinde yeni bir kimlikle yer alacaksın. Bizimle çalışırsan dosyan için çıkış yolu açılır. Reddedersen, bu dosyanın seni koruyacağına güvenme.”</p>'+dialogueMarkup('SELİM · İSTİHBARAT','Bu bir ortaklık değil. Bir görev. Kabul edersen içeri girersin; reddedersen bu hikâye burada biter.')+'<div class="ya-warning">Bu karar geri alınamaz. Reddetmek alternatif hikâye açmaz; oyunu bitirir.</div></article></div><div class="ya-v3-choice-grid">'+choices.map((c,i)=>'<button class="ya-v3-choice '+(i===0?'r':'')+'" onclick="window.YA_PROLOGUE_CHOOSE('+i+')"><b>'+(i+1)+'. '+esc(c.title)+'</b><small>'+esc(c.detail)+'</small></button>').join('')+'</div></div>');
}
function prologueNext(){const y=state();if(y.phase!=='prologue')return;y.prologueStep=Math.min(route.openingEvent.scenes.length,Number(y.prologueStep||0)+1);save();renderPrologue();}
function prologueBack(){const y=state();if(y.phase!=='prologue')return;y.prologueStep=Math.max(0,Number(y.prologueStep||0)-1);save();renderPrologue();}
function prologueChoose(i){
 const y=state(),event=route.openingEvent,choice=event.choices[Number(i)];if(!choice||y.prologueChoice||y.gameOver)return;
 applyEffects(choice.effects,choice.id);y.prologueChoice=choice.id;y.storyVersion=3;pushHistory(y,0,choice);
 y.flags=y.flags||{};y.flags[choice.id]=true;
 if(choice.failureEnding||choice.id==='opening_refuse_intel'){
   y.gameOver=true;y.prologueSeen=true;y.phase='game-over';y.ending=choice.failureEnding||'refusal_life_sentence';
   y.flags.opening_refused=true;save();renderGameOver();return;
 }
 y.prologueSeen=true;y.prologueAccepted=true;y.phase='prologue-result';
 y.flags.opening_accepted=true;y.flags.undercover_active=true;y.memory={openingChoice:choice.id,memoryLine:choice.memoryLine,finaleTags:choice.finaleTags||[]};
 y.approaches=y.approaches||{family:0,crew:0,truth:0};y.approaches.truth=Number(y.approaches.truth||0)+1;
 y.pendingEvents=y.pendingEvents||[];y.pendingEvents.push({id:'undercover-first-day',atChapter:1,speaker:'Ezgi',line:'Yeni kimliğin sisteme girdi. Kerem’in yakın çevresindeki ilk isim Tunç; onun güvenini kazanmadan aileye yaklaşamazsın.',effects:{intelligenceNetwork:3,evidence:1},done:false});
 const S=window.S||{};S.msg='İstihbarat teklifini kabul ettin. Beyoğulları ailesinin içine giriyorsun.';save();renderPrologue();
}
function finishPrologue(){const y=state();if(!y.prologueAccepted||y.gameOver)return;y.phase='beats';y.chapter=0;y.beat=0;y.prologueCompleted=true;y.storyVersion=3;y.pendingChoice=null;save();window.go('story');renderStory();}
function assignedIds(){const S=window.S||{},y=state();const team=Array.isArray(S.team)?S.team:[];y.assignments=y.assignments||{};y.roster=y.roster||{};team.forEach(m=>{const id=String(m[3]||m[0]);if(y.assignments[id]===undefined)y.assignments[id]=true;if(!y.roster[id])y.roster[id]={fatigue:0,injury:0};});let ids=team.map(m=>String(m[3]||m[0])).filter(id=>y.assignments[id]===true);if(!ids.length&&team.length){const id=String(team[0][3]||team[0][0]);y.assignments[id]=true;ids=[id];}return ids;}
function accessOK(ch){const a=ch&&ch.access;if(!a)return true;const S=window.S||{},ids=assignedIds(),district=Number(a.districtIndex===undefined?(S.sel||0):a.districtIndex),control=Number((S.ctrl||[])[district]||0),evidence=Number(world(state()).evidence||0),intel=Number(world(state()).intelligenceNetwork||0);return control>=Number(a.controlAtLeast||0)&&ids.length>=Number(a.assignedAtLeast||0)&&evidence>=Number(a.evidenceAtLeast||0)&&intel>=Number(a.intelAtLeast||0);}
function renderSideMission(target){
 const y=state(),ch=route.chapters[target],mission=ch.sideMission,a=ch.access||{},S=window.S||{},district=Number(a.districtIndex===undefined?(S.sel||0):a.districtIndex),current=Number((S.ctrl||[])[district]||0),ids=assignedIds();
 page('<div class="ya-v3-screen"><div>'+statusHeader('YAN GÖREV · ANA HİKÂYE KİLİTLİ','HEDEF BÖLÜM '+(target+1)+'/15')+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor({artKey:mission.artKey},target)+'" alt="'+esc(mission.title)+'"><span>'+esc(districtNames[district])+' · BÖLGE GÖREVİ</span></div><article class="ya-v3-copy"><div class="ya-kicker">BÖLGE ŞARTI</div><h3>'+esc(mission.title)+'</h3><p>'+esc(mission.text)+'</p><div class="ya-v3-access"><span>Mevcut nüfuz %'+current+'</span><span>Gerekli nüfuz %'+Number(a.controlAtLeast||0)+'</span><span>Aktif ekip '+ids.length+'/'+Number(a.assignedAtLeast||0)+'</span><span>Delil '+Math.round(world(y).evidence)+'/'+Number(a.evidenceAtLeast||0)+'</span></div><div class="ya-warning">Bu ana bölüme geçmek için bölge şartını sağlamalısın. Yan görev sonucu şehir haritasına, nakde, delile ve ekibin durumuna işlenir.</div></article></div><div class="ya-v3-side-grid">'+mission.choices.map((c,i)=>'<button onclick="window.YA_V3_SIDE_CHOOSE('+i+')"><b>'+esc(c.title)+'</b><br><small>'+esc((c.cash||0)<0?cashText(Math.abs(c.cash))+' masraf':'Kaynak / ekip etkisi')+'</small></button>').join('')+'</div><div class="ya-v3-actions"><button onclick="window.go(\'map\')">HARİTAYI İNCELE</button><button class="r" onclick="window.go(\'team\')">EKİBİ DÜZENLE</button></div></div>');
}
function sideChoice(i){
 const y=state(),target=Number(y.sideQuestTarget),ch=route.chapters[target],mission=ch&&ch.sideMission,choice=mission&&mission.choices[Number(i)],S=window.S||{};if(!choice)return;
 const cost=Math.max(0,-Number(choice.cash||0));if(Number(S.cash||0)<cost){S.msg='Bu yan görev için yeterli nakit yok.';save();renderSideMission(target);return;}
 S.cash=Math.max(0,Number(S.cash||0)+Number(choice.cash||0));const a=ch.access||{},district=Number(a.districtIndex||0);
 if(!Array.isArray(S.ctrl))S.ctrl=Array(8).fill(10);if(choice.control!==undefined)S.ctrl[district]=clamp(Number(S.ctrl[district]||0)+Number(choice.control||0));
 const w=world(y);w.evidence=clamp(w.evidence+Number(choice.evidence||0));w.intelligenceNetwork=clamp(w.intelligenceNetwork+Number(choice.intel||0));w.cityIntel=clamp(w.cityIntel+Number(choice.cityIntel||0));S.sus=clamp(Number(S.sus||0)+Number(choice.suspicion||0));
 if(choice.teamTrust&&Array.isArray(S.team))S.team.forEach(m=>{const id=String(m[3]||m[0]);if(choice.teamTrust[id]!==undefined)m[2]=clamp(Number(m[2]||0)+Number(choice.teamTrust[id]));});
 if(choice.fatigue){y.roster=y.roster||{};Object.keys(choice.fatigue).forEach(id=>{const r=y.roster[id]||(y.roster[id]={fatigue:0,injury:0});r.fatigue=clamp(r.fatigue+Number(choice.fatigue[id]));});}
 y.sideQuestHistory=y.sideQuestHistory||[];y.sideQuestHistory.push({id:mission.id,chapter:target+1,choice:choice.title,control:S.ctrl[district],cash:S.cash});
 if(accessOK(ch)){y.flags=y.flags||{};y.flags[mission.id]=true;y.chapter=target;y.beat=0;y.phase='beats';delete y.sideQuestTarget;S.msg=mission.title+' tamamlandı. Ana hikâye açıldı.';}
 else{S.msg='Yan görev tamamlandı; bölge nüfuzu hâlâ yetersiz. Bir başka adım daha gerekli.';}
 save();topbar();if(y.phase==='beats')renderStory();else renderSideMission(target);
}
function processEvents(){const y=state();let change=false;(y.pendingEvents||[]).forEach(ev=>{if(!ev.done&&Number(ev.atChapter)<=Number(y.chapter)){ev.done=true;applyEffects(ev.effects,ev.id);y.echoes=y.echoes||[];y.echoes.push({chapter:y.chapter,speaker:ev.speaker,line:ev.line,sourceChoice:ev.id,seen:false});change=true;}});if(change)save();}
function renderBeat(){
 const y=state(),ch=route.chapters[y.chapter];if(!ch){renderFinal();return;}const beat=ch.beats[Math.max(0,Math.min(ch.beats.length-1,y.beat))],dialogue=(ch.dialogue||[])[Math.max(0,Math.min((ch.dialogue||[]).length-1,y.beat))];
 const progress=ch.beats.map((b,i)=>'<span class="ya-status-pill" style="opacity:'+(i<=y.beat?1:.4)+'">'+(i+1)+' · '+(i<y.beat?'TAMAM':i===y.beat?'ŞİMDİ':'KİLİTLİ')+'</span>').join('');
 const echoes=(y.echoes||[]).filter(e=>!e.seen&&e.chapter<=y.chapter).map(e=>'<div class="ya-warning"><b>GEÇMİŞTEN BİR YANKI · '+esc(e.speaker)+'</b><br>'+esc(e.line)+'</div>').join('');
 page('<div class="ya-v3-screen"><div>'+statusHeader('SEZON 1 · BÖLÜM '+ch.number+'/15','SAHNE '+(y.beat+1)+'/'+ch.beats.length)+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor(beat,y.beat)+'" alt="'+esc(beat.title)+'"><span>'+esc(ch.location)+'</span></div><article class="ya-v3-copy"><div class="ya-kicker">'+esc(ch.location)+'</div><h3>'+esc(beat.title)+'</h3><p>'+esc(beat.text)+'</p>'+dialogueMarkup(dialogue&&dialogue.speaker,dialogue&&dialogue.line)+echoes+'</article></div><div><div class="ya-story-progress">'+progress+'</div><div class="ya-v3-actions">'+(y.beat>0?'<button onclick="window.YA_V3_PREV()">‹ ÖNCEKİ SAHNE</button>':'<button disabled>İLK SAHNE</button>')+'<button class="r" onclick="window.YA_V3_NEXT()">'+(y.beat<ch.beats.length-1?'SONRAKİ SAHNE »':'KARAR EKRANINA GEÇ »')+'</button></div></div></div>');
}
function renderChoices(){const y=state(),ch=route.chapters[y.chapter];page('<div class="ya-v3-screen"><div>'+statusHeader('SEZON 1 · BÖLÜM '+ch.number+'/15 · KRİTİK KARAR',ch.choices.length+' SEÇENEK')+'</div><div class="ya-v3-question">'+esc(ch.question)+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor({artKey:(ch.beats[ch.beats.length-1]||{}).artKey},ch.number)+'" alt="'+esc(ch.title)+'"><span>'+esc(ch.location)+'</span></div><article class="ya-v3-copy"><div class="ya-kicker">SEÇİMİN BİR BEDELİ OLACAK</div><h3>'+esc(ch.title)+'</h3><p>Karar geçmişte kalmayacak. İlişkiler, kaynaklar, şehir dengesi ve ilerideki sahneler bu seçimi hatırlayacak.</p><div class="ya-v3-access"><span>Geçmiş karar: '+(y.choiceHistory||[]).length+'</span><span>Delil %'+Math.round(world(y).evidence)+'</span><span>Şüphe %'+Math.round((window.S||{}).sus||0)+'</span></div></article></div><div class="ya-v3-choice-grid">'+ch.choices.map((c,i)=>'<button class="ya-v3-choice" onclick="window.YA_V3_CHOOSE('+i+')"><b>'+(i+1)+'. '+esc(c.title)+'</b><small>'+esc(c.detail)+'</small></button>').join('')+'</div></div>');}
function renderOutcome(){const y=state(),ch=route.chapters[y.chapter],choice=ch.choices.find(c=>c.id===y.pendingChoice);if(!choice){y.phase='beats';y.beat=0;renderStory();return;}page('<div class="ya-v3-screen"><div>'+statusHeader('SEZON 1 · BÖLÜM '+ch.number+'/15 · KARARIN SONUCU','KAYDEDİLDİ')+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor({artKey:(ch.beats[ch.beats.length-1]||{}).artKey},ch.number)+'" alt="Karar sonucu"><span>'+esc(ch.location)+'</span></div><article class="ya-v3-copy"><div class="ya-kicker">'+esc(choice.title)+'</div><h3>Bu kararın ilk sonucu</h3><p>'+esc(choice.outcome)+'</p>'+dialogueMarkup(choice.delayedEcho&&choice.delayedEcho.speaker,choice.delayedEcho&&choice.delayedEcho.line)+'<div class="ya-v3-access"><span>Nakit '+cashText((window.S||{}).cash)+'</span><span>Güven '+Math.round(world(y).familyTrust)+'</span><span>Delil '+Math.round(world(y).evidence)+'</span></div></article></div><div class="ya-v3-actions"><button class="r" onclick="window.YA_V3_ADVANCE()">KARARI KAYDET · SONRAKİ BÖLÜM »</button></div></div>');}
function renderFinal(){const y=state(),a=y.approaches||{},endings=route.endings||[];let ending;if((a.truth||0)>=(a.crew||0)&&(a.truth||0)>=(a.family||0))ending=endings.find(e=>e.when==='truth');else if((a.crew||0)>(a.family||0))ending=endings.find(e=>e.when==='crew');else ending=endings.find(e=>e.when==='balanced')||endings.find(e=>e.when==='family');ending=ending||endings[0]||{title:'Sezon Sonu',text:'İlk sezon tamamlandı.'};y.ending=ending.id;save();page('<div class="ya-v3-screen"><div>'+statusHeader('SEZON 1 · BÖLÜM 15/15','SEZON FİNALİ')+'</div><div class="ya-v3-stage"><div class="ya-v3-art"><img src="'+artFor({artKey:'council'},15)+'" alt="Sezon finali"><span>İSTANBUL · SON MASA</span></div><article class="ya-v3-copy"><div class="ya-kicker">SEÇİMLERİNİN TOPLAMI</div><h3>'+esc(ending.title)+'</h3><p>'+esc(ending.text)+'</p><div class="ya-v3-access"><span>Aile '+(a.family||0)+'</span><span>Ekip '+(a.crew||0)+'</span><span>Gerçek '+(a.truth||0)+'</span></div><div class="ya-warning">Sezon 2: '+esc((route.futureSeasons&&route.futureSeasons[0]&&route.futureSeasons[0].title)||'Kayıt Dışı')+'. İlk sezondaki kayıt ve ilişkiler sonraki sezona taşınacak.</div></article></div><div class="ya-v3-actions"><button class="r" onclick="window.go(\'journal\')">KARAR DEFTERİ</button><button onclick="window.go(\'home\')">KARARGÂHA DÖN</button></div></div>');}
function renderStory(){const y=state();if(y.gameOver||y.phase==='game-over'){renderGameOver();return;}if(String(y.phase||'').startsWith('prologue')){renderPrologue();return;}processEvents();if(y.phase==='sidequest'){renderSideMission(Number(y.sideQuestTarget));return;}if(y.phase==='choice'){renderChoices();return;}if(y.phase==='outcome'){renderOutcome();return;}if(y.phase==='final'||y.chapter>=route.chapters.length){renderFinal();return;}renderBeat();}
function chooseChapter(i){const y=state(),ch=route.chapters[y.chapter],choice=ch&&ch.choices[Number(i)];if(!choice)return;const S=window.S||{};if(y.appliedChoices&&y.appliedChoices[choice.id])return;applyEffects(choice.effects,choice.id);pushHistory(y,ch.number,choice);y.pendingChoice=choice.id;y.phase='outcome';y.appliedChoices=y.appliedChoices||{};y.appliedChoices[choice.id]=true;y.flags=y.flags||{};(choice.setFlags||[choice.id]).forEach(f=>y.flags[f]=true);if(choice.delayedEcho){y.pendingEvents=y.pendingEvents||[];y.pendingEvents.push({id:'event-'+choice.id,atChapter:Math.min(14,y.chapter+Number(choice.delayedEcho.delay||2)),speaker:choice.delayedEcho.speaker,line:choice.delayedEcho.line,effects:(choice.effects&&choice.effects.delayed)||{},done:false});}S.msg='Bölüm '+ch.number+' kararı kaydedildi: '+choice.title;save();topbar();renderOutcome();}
function advance(){const y=state();if(y.phase!=='outcome')return;if(y.chapter>=route.chapters.length-1){y.phase='final';y.chapter=route.chapters.length;save();renderFinal();return;}const target=y.chapter+1,ch=route.chapters[target];if(ch&&ch.access&&!accessOK(ch)&&ch.sideMission){y.phase='sidequest';y.sideQuestTarget=target;save();renderSideMission(target);return;}y.chapter=target;y.beat=0;y.phase='beats';delete y.pendingChoice;save();topbar();renderBeat();}
function nextBeat(){const y=state(),ch=route.chapters[y.chapter];if(!ch)return;if(y.beat<ch.beats.length-1){y.beat++;save();renderBeat();}else{y.phase='choice';save();renderChoices();}}
function prevBeat(){const y=state();y.beat=Math.max(0,Number(y.beat||0)-1);save();renderBeat();}
function migrateLegacy(){const y=state();if(y.gameOver)return false;if(Number(y.storyVersion||0)>=3)return false;y.legacyArchive={chapter:y.chapter||0,beat:y.beat||0,choiceHistory:Array.isArray(y.choiceHistory)?y.choiceHistory.slice():[],previousRoute:y.route||'legacy',migratedAt:new Date().toISOString()};y.storyVersion=3;y.chapter=0;y.beat=0;y.phase='prologue';y.prologueStep=0;y.prologueSeen=false;y.prologueAccepted=false;delete y.prologueChoice;delete y.pendingChoice;y.choiceHistory=[];y.approaches={family:0,crew:0,truth:0};y.echoes=[];y.pendingEvents=[];y.flags=Object.assign({},y.flags||{},{legacy_save_migrated_to_story_v3:true});world(y);save();return true;}
function renderLinkedScreen(target){
 const views={map:()=>window.map&&window.map(),team:()=>window.team&&window.team(),intel:()=>window.intel&&window.intel(),jobs:()=>window.jobs&&window.jobs(),hq:()=>window.hq&&window.hq(),biz:()=>window.biz&&window.biz(),rel:()=>window.rel&&window.rel()};
 const view=views[target];if(!view)return false;
 const markup=view();if(typeof markup!=='string'||!markup.trim())return false;
 const app=$('app');if(!app)return false;
 app.classList.remove('ya-story-mode');app.innerHTML='<section class="ya-page ya-linked-page"><div class="ya-linked-kicker">YERİN ALTI · SEZON 1</div>'+markup+'</section>';app.scrollTop=0;
 nav(target);topbar();return true;
}
function install(){
 const oldGo=window.go;
 window.go=function(target){const y=state();if(y.gameOver){renderGameOver();return;}if(target==='story'){if(y.phase==='prologue'||y.phase==='prologue-result'||y.phase==='game-over'){renderPrologue();return;}renderStory();return;}if(renderLinkedScreen(target))return;if(typeof oldGo==='function')return oldGo(target);};
 const oldStart=window.YA_NEW_START;
 if(typeof oldStart==='function')window.YA_NEW_START=function(){oldStart();const y=state();y.storyVersion=3;y.phase='prologue';y.prologueStep=0;y.prologueAccepted=false;y.prologueSeen=false;y.gameOver=false;save();renderPrologue();};
 const oldResume=window.YA_RESUME;
 if(typeof oldResume==='function')window.YA_RESUME=function(){if(typeof oldResume==='function')oldResume();const y=state();if(y.gameOver){renderGameOver();return;}if(migrateLegacy()){renderPrologue();return;}if(String(y.phase||'').startsWith('prologue')){renderPrologue();return;}renderStory();};
 window.YA_RENDER_PROLOGUE=renderPrologue;window.YA_RENDER_GAME_OVER=renderGameOver;
 window.YA_PROLOGUE_NEXT=prologueNext;window.YA_PROLOGUE_BACK=prologueBack;window.YA_PROLOGUE_CHOOSE=prologueChoose;window.YA_FINISH_PROLOGUE=finishPrologue;
 window.YA_V3_NEXT=nextBeat;window.YA_V3_PREV=prevBeat;window.YA_V3_CHOOSE=chooseChapter;window.YA_V3_ADVANCE=advance;window.YA_V3_SIDE_CHOOSE=sideChoice;
 window.YA_NEXT_BEAT=nextBeat;window.YA_PREV_BEAT=prevBeat;window.YA_NEXT_CHAPTER=advance;
 game.render=renderStory;game.open=()=>window.go('story');
 window.YA_STORY_V3={route,state,render:renderStory,renderPrologue,renderGameOver,migrateLegacy,accessOK,renderLinkedScreen};
 const y=state();if(y.gameOver)renderGameOver();else if(String(y.phase||'').startsWith('prologue'))renderPrologue();
}
function bootV3(){if(!window.YA_GAME||typeof window.YA_GAME.state!=='function'){document.addEventListener('DOMContentLoaded',bootV3,{once:true});return;}install();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootV3,{once:true});else bootV3();
})();
</script>'''

html = html.replace('</body>', css + '\n' + js + '\n</body>', 1)
html_path.write_text(html, encoding='utf-8')
print(f'Story runtime v3 appended to {html_path}; source size {len(html):,} bytes')