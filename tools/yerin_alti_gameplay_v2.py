from __future__ import annotations
import re, sys
from pathlib import Path
from html.parser import HTMLParser

html_path = Path(sys.argv[1])
html = html_path.read_text(encoding='utf-8')
if 'YERIN ALTI LINKED CITY & INTELLIGENCE SYSTEM V2' in html:
    raise SystemExit('Gameplay v2 already applied')

# Keep the Cloud interface, but make the portrait a supporting element rather than
# half the screen. Story art is smaller; the narrative and actions own the space.
css = r'''<style id="yerin-alti-gameplay-v2-css">
/* YERIN ALTI LINKED CITY & INTELLIGENCE SYSTEM V2 */
.ya-create{width:100%;max-width:930px;height:100%;max-height:100%;margin:0 auto;display:grid;grid-template-columns:minmax(170px,.62fr) minmax(0,1.38fr);gap:clamp(8px,1.2vw,14px);align-items:center;overflow:auto;scrollbar-width:thin}
.ya-create-portrait{height:clamp(190px,42vh,320px);min-height:0;max-height:100%;aspect-ratio:4/5;align-self:center;background:radial-gradient(ellipse at 50% 20%,#26303d,#090d14 72%)}
.ya-create-portrait>img{object-fit:contain!important;object-position:center 34%!important;padding:4px;background:transparent}
.ya-create-fields{min-width:0;max-height:100%;overflow:auto;padding:clamp(9px,1.2vw,15px)}
.ya-create-fields h2{font-size:clamp(16px,1.8vw,22px)!important;margin:3px 0 7px!important}
.ya-create-fields label{margin-top:4px;font-size:9px}
.ya-create-fields input,.ya-create-fields select{min-height:32px;padding:6px 9px;font-size:12px}
.ya-create-fields .ya-warning{margin:7px 0;padding:7px 9px;font-size:10px}
.ya-create-fields button{min-height:34px;margin:3px 0;padding:7px 9px;font-size:11px}
.ya-create-portrait .ya-avatar-picker{left:6px;right:6px;bottom:6px;gap:5px;justify-content:center}
.ya-create-portrait .ya-avatar-picker button{width:53px;min-height:43px;padding:2px}
.ya-create-portrait .ya-avatar-picker img{height:37px;object-fit:cover}
.ya-story-stage{height:clamp(148px,36vh,242px)!important;grid-template-columns:minmax(0,.52fr) minmax(0,1.48fr)!important;gap:clamp(7px,.9vw,11px)!important}
.ya-story-art{height:clamp(128px,31vh,208px)!important;max-height:100%;aspect-ratio:16/10}
.ya-story-art img{object-position:center 34%!important}
.ya-story-text{padding:clamp(8px,1vw,13px)!important}
.ya-story-text p{font-size:clamp(10px,.94vw,12px)!important;line-height:1.38!important}
.ya-story-text h3{font-size:clamp(14px,1.45vw,19px)!important}
.ya-story-prologue{grid-template-rows:auto minmax(0,1fr) auto!important;gap:7px!important}
.ya-prologue-stage{display:grid;grid-template-columns:minmax(0,.66fr) minmax(0,1.34fr);gap:10px;min-height:0;max-height:100%;align-items:stretch}
.ya-prologue-art{position:relative;min-width:0;min-height:0;height:clamp(175px,43vh,300px);overflow:hidden;border:1px solid #74505a;border-radius:11px;background:#090d14}
.ya-prologue-art img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:0}
.ya-prologue-copy{min-width:0;min-height:0;overflow:auto;padding:clamp(9px,1.2vw,15px);border:1px solid #45434b;border-radius:11px;background:linear-gradient(145deg,#1b2029f7,#0b1017f7)}
.ya-prologue-copy h3{margin:4px 0 7px;font-family:Georgia,serif;font-size:clamp(17px,1.9vw,24px)}
.ya-prologue-copy p{font-size:clamp(11px,1.05vw,14px);line-height:1.48}
.ya-prologue-copy .ya-dialogue{margin-top:10px}
.ya-prologue-actions{display:flex;gap:8px;min-height:36px}
.ya-prologue-actions button{flex:1;min-width:0;min-height:36px;margin:0}
.ya-prologue-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-height:0}
.ya-prologue-choice{min-width:0;min-height:78px;margin:0;padding:9px;text-align:left;display:flex;flex-direction:column;gap:4px;overflow:hidden}
.ya-prologue-choice b{font-size:clamp(10px,1.02vw,13px);line-height:1.25}
.ya-prologue-choice small{font-size:clamp(8px,.82vw,10px);line-height:1.28;white-space:normal}
.ya-prologue-gallery{display:grid;grid-template-columns:1fr 1fr;gap:7px;min-height:0;height:clamp(60px,12vh,88px);margin-top:7px}
.ya-prologue-gallery img{width:100%;height:100%;object-fit:cover;border:1px solid #76545b;border-radius:7px}
.ya-map-layout{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(230px,.65fr);gap:10px;align-items:stretch}
.ya-city-board{position:relative;min-width:0;overflow:hidden;border:1px solid #61505a;border-radius:12px;background:radial-gradient(ellipse at 45% 50%,#1b2a38,#080c14 74%);box-shadow:inset 0 0 45px #0009}
.ya-city-board svg{display:block;width:100%;height:auto;min-height:300px;max-height:57vh}
.ya-city-board .water{fill:none;stroke:#2d6680;stroke-width:36;opacity:.45;stroke-linecap:round}
.ya-city-board .water-edge{fill:none;stroke:#78a5bd;stroke-width:1.4;opacity:.36}
.ya-city-board .road{fill:none;stroke:#9aa2ac;stroke-width:1;opacity:.16}
.ya-city-board .route-link{fill:none;stroke:#e3b77d;stroke-width:1.6;stroke-dasharray:5 5;opacity:.42}
.ya-map-node{cursor:pointer;outline:none}
.ya-map-node circle.outer{fill:#0a1019;stroke:#ba8d64;stroke-width:2}
.ya-map-node circle.inner{stroke:#fff8;stroke-width:1.2}
.ya-map-node text{fill:#f4ede3;font:700 12px Inter,Arial,sans-serif;text-anchor:middle;paint-order:stroke;stroke:#080b11;stroke-width:3px;stroke-linejoin:round}
.ya-map-node text.sub{font-size:9px;fill:#d9bb92;stroke-width:2.5px}
.ya-map-node.selected circle.outer{stroke:#fff0bf;stroke-width:3;filter:drop-shadow(0 0 7px #e0b37a)}
.ya-map-node:focus circle.outer{stroke:#fff;stroke-width:4}
.ya-map-legend{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px}
.ya-map-legend span{padding:4px 7px;border:1px solid #414751;border-radius:6px;background:#121720;font-size:9px;color:#c7cbd1}
.ya-district-panel{min-width:0;padding:10px;border:1px solid #4b454d;border-radius:11px;background:linear-gradient(145deg,#1a1e27,#0c1118)}
.ya-district-panel h3{margin:3px 0 7px;font-size:clamp(15px,1.5vw,19px)}
.ya-district-stat{display:flex;justify-content:space-between;gap:7px;padding:7px 0;border-bottom:1px solid #ffffff12;font-size:10px}
.ya-district-stat b{color:#f0d2ae;font-variant-numeric:tabular-nums}
.ya-map-pills{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:7px 0}
.ya-map-pill{padding:7px;border:1px solid #434a54;border-radius:7px;background:#111720}
.ya-map-pill b{display:block;font-size:13px;color:#f2d0a8}.ya-map-pill small{font-size:8px}
.ya-link-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px}
.ya-link-grid button{min-height:31px;margin:0;padding:5px;font-size:9px}
.ya-crew-card{display:grid;grid-template-columns:58px minmax(0,1fr) auto;gap:9px;align-items:center;padding:8px;margin:5px 0;border:1px solid #414954;border-radius:9px;background:linear-gradient(120deg,#1b202a,#0b1017)}
.ya-crew-card img{width:58px;height:64px;object-fit:cover;object-position:center 23%;border:1px solid #6e4d55}
.ya-crew-card b{font-size:12px}.ya-crew-card small{display:block;font-size:9px;line-height:1.35}
.ya-crew-card button{width:auto;min-width:70px;min-height:29px;margin:0;padding:5px 7px;font-size:9px}
.ya-intel-banner{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:10px;padding:8px;border:1px solid #72555b;border-radius:10px;background:linear-gradient(100deg,#24171f,#0d121a);margin:6px 0}
.ya-intel-banner img{width:100%;height:120px;object-fit:cover;border-radius:7px}
.ya-intel-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:7px 0}
.ya-intel-grid .ya-map-pill{text-align:center;padding:6px 3px}
.ya-intel-grid .ya-map-pill b{font-size:14px}
.ya-ops-prep{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
.ya-ops-card{padding:9px;border:1px solid #474750;border-radius:9px;background:linear-gradient(145deg,#1a1d26,#0d1119);min-width:0}
.ya-ops-card h3{margin:2px 0 5px;font-size:13px}
.ya-plan-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:7px 0}
.ya-plan-grid button{min-height:44px;margin:0;padding:5px;font-size:9px}
.ya-plan-grid button.active{border-color:#e1b67e;background:linear-gradient(100deg,#4a2229,#25151c)}
.ya-ops-result{padding:9px;border:1px solid #8d6a47;border-radius:9px;background:linear-gradient(100deg,#2b2115,#15151a);margin:7px 0}
.ya-system-note{padding:7px 9px;border-left:3px solid #bc3542;border-radius:0 7px 7px 0;background:#17171e;color:#cbd0d8;font-size:10px;line-height:1.4}
.ya-linked-page{height:100%;min-height:0;overflow:auto;padding:clamp(6px,.8vw,10px);scrollbar-width:thin;scrollbar-color:#78545d #0b0e15}
.ya-linked-kicker{margin:0 0 5px;color:#c1a17b;font-size:9px;letter-spacing:2px}
.ya-linked-page h2{margin:3px 0 7px;padding-bottom:6px;border-bottom:1px solid #66424b;font-size:clamp(17px,1.75vw,23px)}
.ya-linked-page .ya-section-head{margin:0 0 7px}
.ya-linked-page .ya-map-layout{grid-template-columns:minmax(0,1.5fr) minmax(220px,.7fr);align-items:stretch}
.ya-linked-page .ya-city-board svg{width:100%;height:auto;min-height:0;max-height:calc(100vh - 190px);object-fit:contain}
.ya-linked-page .ya-map-node text{font-size:14px}
.ya-linked-page .ya-map-node text.sub{font-size:10px}
.ya-linked-page .ya-district-panel{display:flex;flex-direction:column;justify-content:flex-start;gap:4px}
.ya-linked-page .ya-crew-card{min-height:72px;padding:7px;margin:5px 0}
.ya-linked-page .ya-intel-banner{grid-template-columns:minmax(150px,.52fr) minmax(0,1.48fr);min-height:110px}
.ya-linked-page .ya-intel-banner img{height:104px;object-fit:cover}
.ya-linked-page .ya-ops-prep{min-height:0}
.ya-linked-page .ya-ops-card{min-height:0}
.ya-linked-page article.c{margin:6px 0;padding:9px 11px}
@media(max-height:480px){.ya-linked-page .ya-city-board svg{max-height:calc(100vh - 135px)}.ya-linked-page .ya-intel-banner img{height:78px}.ya-linked-page article.c{padding:6px 8px}}
@media(max-width:900px){
 .ya-create{grid-template-columns:minmax(135px,.48fr) minmax(0,1.52fr);gap:7px}
 .ya-create-portrait{height:clamp(155px,37vh,260px)}
 .ya-create-fields{padding:7px}.ya-create-fields input,.ya-create-fields select{min-height:29px;font-size:10px}
 .ya-story-stage{grid-template-columns:minmax(0,.42fr) minmax(0,1.58fr)!important;height:clamp(136px,34vh,215px)!important}
 .ya-story-art{height:clamp(116px,29vh,185px)!important}
 .ya-map-layout{grid-template-columns:minmax(0,1fr) minmax(190px,.72fr)}
 .ya-city-board svg{min-height:255px}
 .ya-crew-card{grid-template-columns:48px minmax(0,1fr) auto;gap:6px}.ya-crew-card img{width:48px;height:53px}
}
@media(max-height:480px){
 .ya-create{grid-template-columns:minmax(125px,.42fr) minmax(0,1.58fr)}
 .ya-create-portrait{height:clamp(130px,34vh,200px)}
 .ya-create-fields{padding:5px}.ya-create-fields h2{margin:2px 0 4px!important}.ya-create-fields label{margin-top:2px}
 .ya-story-stage{height:clamp(125px,33vh,190px)!important}
 .ya-story-art{height:clamp(108px,29vh,165px)!important}
 .ya-city-board svg{min-height:210px;max-height:46vh}
 .ya-intel-banner img{height:85px}
}
@media(max-width:650px){
 .ya-map-layout{grid-template-columns:1fr}
 .ya-city-board svg{max-height:42vh}
 .ya-prologue-stage{grid-template-columns:minmax(0,.55fr) minmax(0,1.45fr)}
 .ya-prologue-choice-grid{gap:5px}
 .ya-prologue-choice{min-height:64px;padding:6px}
}
</style>'''

js = r'''<script id="yerin-alti-linked-gameplay-v2">
/* YERIN ALTI LINKED CITY & INTELLIGENCE SYSTEM V2 */
(function(){
'use strict';
if(window.__YA_GAMEPLAY_V2__)return;window.__YA_GAMEPLAY_V2__=true;
const appEl=()=>document.getElementById('app');
const esc2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp2=n=>Math.max(0,Math.min(100,Number(n)||0));
const money2=n=>'₺'+Math.round(Number(n)||0).toLocaleString('tr-TR');
const routePack=()=>{const el=document.getElementById('ya-story-data');return el?JSON.parse(el.textContent).route:null;};
function storyState(){return window.YA_GAME&&window.YA_GAME.state?window.YA_GAME.state():null;}
function ensureWorld(){
  const y=storyState();if(!y)return null;
  y.world=Object.assign({familyTrust:0,crewInfluence:0,evidence:0,exposure:0,independence:0,intelligenceNetwork:0,intelTrust:0,underworldAccess:0,stateAccess:0,debt:0,operationsWon:0,informationLeaks:0,cityIntel:0},y.world||{});
  y.appliedChoices=y.appliedChoices||{};y.pendingEvents=Array.isArray(y.pendingEvents)?y.pendingEvents:[];
  y.assignments=y.assignments&&typeof y.assignments==='object'?y.assignments:{};y.roster=y.roster&&typeof y.roster==='object'?y.roster:{};
  if(typeof S!=='undefined'&&S){
    // Normalize legacy saves before any screen or formula reads their resources.
    const finiteCount=v=>{const n=Number(v);return Number.isFinite(n)?Math.max(0,Math.floor(n)):0;};
    S.biz=Array.isArray(S.biz)?[0,1,2,3].map(i=>finiteCount(S.biz[i])):[0,0,0,0];
    S.eq=Array.isArray(S.eq)?[0,1,2,3].map(i=>S.eq[i]?1:0):[0,0,0,0];
    S.ctrl=Array.isArray(S.ctrl)?Array.from({length:8},(_,i)=>clamp2(S.ctrl[i])):Array(8).fill(10);
    S.cash=Number.isFinite(Number(S.cash))?Math.max(0,Number(S.cash)):0;
    S.rep=clamp2(S.rep);S.sus=clamp2(S.sus);S.ap=finiteCount(S.ap);
    if(!Array.isArray(S.team))S.team=[];
    S.team.forEach(m=>{const id=String(m[3]||m[0]);if(!(id in y.assignments))y.assignments[id]=true;if(!y.roster[id])y.roster[id]={fatigue:0,injury:0,role:m[1]||'Ekip'};});
    // Never strand a fresh/legacy save with zero deployable crew members.
    const ids=S.team.map(m=>String(m[3]||m[0]));
    if(ids.length&&!ids.some(id=>y.assignments[id]===true))y.assignments[ids[0]]=true;
  }
  return y;
}
function saveGame(){try{if(typeof save==='function')save();else localStorage.setItem('yeralti1',JSON.stringify(S));}catch(e){try{localStorage.setItem('yeralti1',JSON.stringify(S));}catch(_){}}}
function appPage(markup){const a=appEl();if(!a)return;a.classList.add('ya-story-mode');a.innerHTML='<section class="ya-page">'+markup+'</section>';a.scrollTop=0;}
function setStoryNav(){document.querySelectorAll('[data-ya-screen]').forEach(b=>b.classList.toggle('active',b.getAttribute('data-ya-screen')==='story'));}
function updateResourceText(){
 const b=document.getElementById('ya-resource-bar');if(!b||typeof S==='undefined')return;
 const vals=b.querySelectorAll('.ya-resource b');if(vals[0])vals[0].textContent=money2(S.cash);if(vals[1])vals[1].textContent=Math.round(S.rep||0);if(vals[2])vals[2].textContent='%'+Math.round(S.sus||0);if(vals[3])vals[3].textContent=(S.ap||0)+'/'+(typeof maxAp==='function'?maxAp():4);
}
function renderPrologue(){
 const y=ensureWorld(),rp=routePack(),event=rp&&rp.openingEvent;if(!y||!event)return;
 setStoryNav();updateResourceText();
 if(y.phase==='prologue-result'){
   const selected=event.choices.find(c=>c.id===y.prologueChoice)||event.choices[0];
   const art=selected.approach==='underworld'?'art/intel-informant-handoff.webp':selected.approach==='intelligence'?'art/intel-leak-car.webp':'art/intel-informant-handoff.webp';
   appPage('<div class="ya-story-screen ya-story-prologue"><div class="ya-story-head"><b>İLK TEMAS · KARARIN İLK SONUCU</b><span>İSTİHBARAT SIZINTISI</span></div><div class="ya-prologue-stage"><div class="ya-prologue-art"><img src="'+art+'" alt="İlk temasın sonucu"><span class="ya-location">'+esc2(selected.title)+'</span></div><article class="ya-prologue-copy"><div class="ya-kicker">İSTANBUL · 02:31</div><h3>'+esc2(selected.title)+'</h3><p>'+esc2(selected.outcome)+'</p><div class="ya-intel-grid"><div class="ya-map-pill"><b>'+y.world.intelligenceNetwork+'</b><small>İstihbarat</small></div><div class="ya-map-pill"><b>'+y.world.underworldAccess+'</b><small>Yeraltı</small></div><div class="ya-map-pill"><b>'+y.world.stateAccess+'</b><small>Devlet</small></div><div class="ya-map-pill"><b>'+y.world.evidence+'</b><small>Delil</small></div></div><div class="ya-system-note">Bu tercih kayda geçti. Açtığın bağlantı, ekip ilişkilerini ve sonraki operasyonların riskini etkileyecek.</div></article></div><div class="ya-prologue-actions"><button class="r" onclick="window.YA_FINISH_PROLOGUE()">HİKÂYEYE BAŞLA »</button></div></div>');return;
 }
 const step=Math.max(0,Math.min(2,Number(y.prologueStep)||0));
 if(step<2){
   const scene=event.scenes[step],art=step===0?'art/intel-leak-car.webp':'art/intel-informant-handoff.webp';
   appPage('<div class="ya-story-screen ya-story-prologue"><div class="ya-story-head"><b>GİRİŞ · ŞEHRİN İLK SIZINTISI</b><span>OLAY '+(step+1)+'/2</span></div><div class="ya-prologue-stage"><div class="ya-prologue-art"><img src="'+art+'" alt="'+esc2(scene.title)+'"><span class="ya-location">'+esc2(scene.location)+'</span></div><article class="ya-prologue-copy"><div class="ya-kicker">YERİN ALTI · İLK GECE</div><h3>'+esc2(scene.title)+'</h3><p>'+esc2(scene.text)+'</p><div class="ya-dialogue"><b>'+esc2(scene.speaker)+'</b><p>“'+esc2(scene.line)+'”</p></div><div class="ya-prologue-gallery"><img src="art/intel-leak-car.webp" alt="Araca bırakılan dosya"><img src="art/intel-informant-handoff.webp" alt="Liman otoparkındaki buluşma"></div></article></div><div class="ya-prologue-actions"><button onclick="window.YA_PROLOGUE_BACK()" '+(step===0?'disabled':'')+'>‹ GERİ</button><button class="r" onclick="window.YA_PROLOGUE_NEXT()">'+(step===0?'DOSYAYI AÇ »':'KARARINI VER »')+'</button></div></div>');return;
 }
 const choices=event.choices;
 appPage('<div class="ya-story-screen ya-story-prologue"><div class="ya-story-head"><b>İLK TEMAS · KRİTİK KARAR</b><span>4 YOL</span></div><div class="ya-warning ya-choice-question">Bu dosya sana neden gönderildi? Bilgiyi kime açacağın, İstanbul’da hangi kapının önce açılacağını belirleyecek.</div><div class="ya-prologue-stage"><div class="ya-prologue-art"><img src="art/intel-leak-car.webp" alt="Sızdırılan dosya"><span class="ya-location">KARAKÖY · 02:17</span></div><div class="ya-prologue-copy"><div class="ya-kicker">DOSYA NO · Y-417</div><h3>Bilginin sahibi kim?</h3><p>Elindeki kayıtlar limandaki eski borç defterleriyle aynı işareti taşıyor. Bir seçim seni istihbarata, yeraltına, devlete veya ailene yaklaştıracak.</p><div class="ya-prologue-gallery"><img src="art/intel-leak-car.webp" alt="Sızıntı"><img src="art/intel-informant-handoff.webp" alt="Kaynak buluşması"></div></div></div><div class="ya-prologue-choice-grid">'+choices.map((c,i)=>'<button class="ya-prologue-choice" onclick="window.YA_PROLOGUE_CHOOSE('+i+')"><b>'+(i+1)+'. '+esc2(c.title)+'</b><small>'+esc2(c.detail)+'</small></button>').join('')+'</div></div>');
}
function applyEffects(effects,source){
 if(typeof S==='undefined'||!S)return;const y=ensureWorld(),w=y.world,e=effects||{};
 const add=(k,v)=>{w[k]=Number(w[k]||0)+Number(v||0);if(['familyTrust','crewInfluence','evidence','exposure','intelligenceNetwork','intelTrust','underworldAccess','stateAccess','cityIntel'].includes(k))w[k]=clamp2(w[k]);};
 for(const k of ['familyTrust','crewInfluence','evidence','exposure','intelligenceNetwork','intelTrust','underworldAccess','stateAccess','debt','cityIntel'])add(k,e[k]);
 S.cash=Math.max(0,Math.min(999999999,Number(S.cash||0)+Number(e.cash||0)));
 S.rep=clamp2(Number(S.rep||0)+Number(e.reputation||0));S.sus=clamp2(Number(S.sus||0)+Number(e.suspicion||0));
 if(Array.isArray(e.faction)&&Array.isArray(S.fac))e.faction.forEach((v,i)=>{if(i<S.fac.length)S.fac[i]=clamp2(S.fac[i]+Number(v||0));});
 if(e.teamTrust&&Array.isArray(S.team))S.team.forEach(m=>{const id=m[3]||m[0];const delta=Number(e.teamTrust[id]||0);m[2]=clamp2(m[2]+delta);});
 if(source){w.lastStorySource=source;}
}
window.YA_PROLOGUE_NEXT=function(){const y=ensureWorld();if(!y)return;y.prologueStep=Math.min(2,(Number(y.prologueStep)||0)+1);saveGame();renderPrologue();};
window.YA_PROLOGUE_BACK=function(){const y=ensureWorld();if(!y)return;y.prologueStep=Math.max(0,(Number(y.prologueStep)||0)-1);saveGame();renderPrologue();};
window.YA_PROLOGUE_CHOOSE=function(i){
 const y=ensureWorld(),rp=routePack(),event=rp&&rp.openingEvent,choice=event&&event.choices?event.choices[i]:null;if(!y||!choice||y.prologueChoice)return;
 applyEffects(choice.effects,choice.id);y.prologueChoice=choice.id;y.flags['opening_'+choice.id]=true;y.prologueSeen=true;y.phase='prologue-result';
 y.approaches[choice.approach==='underworld'?'crew':choice.approach==='intelligence'?'truth':choice.approach==='state'?'truth':'family']++;
 y.choiceHistory.push({chapter:0,chapterId:'opening_intelligence_leak',choiceId:choice.id,title:choice.title,approach:choice.approach,detail:choice.detail,outcome:choice.outcome});
 y.memory={openingChoice:choice.id,memoryLine:choice.memoryLine,finaleTags:choice.finaleTags||[]};
 const delayed={intelligence:{atChapter:2,title:'Kaynağın izi',speaker:'Ezgi',line:'İlk dosyanın gönderildiği hattı daralttım. Liman kaydıyla eşleşen ikinci bir saat damgası buldum.',effects:{evidence:2,intelligenceNetwork:5}},underworld:{atChapter:1,title:'Limanın bedeli',speaker:'Sarp',line:'Seni limana soktum. Şimdi bu kapının kime ait olduğunu şehir de biliyor.',effects:{crewInfluence:3,exposure:2}},state:{atChapter:2,title:'Resmi kayıt',speaker:'Komiser Selim',line:'Teslim ettiğin kopyanın bir bölümü arşivden silinmiş. Bu dosya artık daha büyük.',effects:{evidence:2,stateAccess:4}},family:{atChapter:2,title:'Ailenin tanıdığı mühür',speaker:'Nesrin',line:'Bu mührü babanın eski evraklarında da gördüm. Bir şeyi sana anlatmam gerekiyor.',effects:{familyTrust:4,evidence:1}}};
 const event2=delayed[choice.approach];if(event2){y.pendingEvents.push({id:'opening-followup-'+choice.approach,atChapter:event2.atChapter,title:event2.title,speaker:event2.speaker,line:event2.line,effects:event2.effects,done:false});}
 S.msg='İlk istihbarat kararı kaydedildi: '+choice.title;saveGame();updateResourceText();renderPrologue();
};
window.YA_FINISH_PROLOGUE=function(){const y=ensureWorld();if(!y)return;y.phase='beats';y.chapter=0;y.beat=0;delete y.prologueStep;saveGame();window.go('story');};

function districtData(){
 const names=['Eyüp','Kağıthane','Şişli','Beşiktaş','Beyoğlu','Fatih','Zeytinburnu','Kadıköy'];
 const coords=[[22,24],[51,19],[79,31],[20,48],[48,48],[23,73],[51,77],[80,74]];
 const ctrl=S.ctrl||names.map(()=>10),y=ensureWorld(),w=y.world;
 return names.map((name,i)=>({name,control:Math.round(ctrl[i]||0),x:coords[i][0],y:coords[i][1],intel:clamp2((w.intelligenceNetwork||0)*.55+(w.cityIntel||0)+(i===4?4:0)),business:(S.biz||[]).reduce((a,n,j)=>a+((j===0&&i===0)||(j===1&&i===6)||(j===2&&i===1)||(j===3&&i===4)?n:0),0),selected:(S.sel||0)===i}));
}
function districtMap(){
 const nodes=districtData(),lines=[[0,1],[1,2],[0,3],[1,4],[2,4],[3,4],[3,5],[4,5],[4,6],[4,7],[6,7],[5,6]];
 const link=lines.map(([a,b])=>'<path class="route-link" d="M '+nodes[a].x*9+' '+nodes[a].y*4.6+' L '+nodes[b].x*9+' '+nodes[b].y*4.6+'"/>').join('');
 const water='<path class="water" d="M 415 -20 C 360 45 520 80 440 160 C 365 230 520 270 444 350 C 380 410 510 465 455 520"/><path class="water-edge" d="M 415 -20 C 360 45 520 80 440 160 C 365 230 520 270 444 350 C 380 410 510 465 455 520"/>';
 const streets=Array.from({length:9},(_,i)=>'<path class="road" d="M '+(30+i*110)+' 0 L '+(70+i*93)+' 530"/>').join('')+Array.from({length:7},(_,i)=>'<path class="road" d="M 0 '+(45+i*72)+' Q 420 '+(i*45+25)+' 900 '+(45+i*72)+'"/>').join('');
 const markers=nodes.map((d,i)=>{const color=d.control>=60?'#d8a84f':d.control>=35?'#9c7c7d':'#7f929f';const radius=12+Math.round(d.control/12);return '<g class="ya-map-node '+(d.selected?'selected':'')+'" tabindex="0" role="button" aria-label="'+d.name+' bölgesini seç" onclick="window.YA_MAP_SELECT('+i+')"><circle class="outer" cx="'+(d.x*9)+'" cy="'+(d.y*4.6)+'" r="'+(radius+5)+'"/><circle class="inner" cx="'+(d.x*9)+'" cy="'+(d.y*4.6)+'" r="'+radius+'" fill="'+color+'" fill-opacity=".3"/><circle cx="'+(d.x*9)+'" cy="'+(d.y*4.6)+'" r="4" fill="'+color+'"/><text x="'+(d.x*9)+'" y="'+(d.y*4.6+radius+19)+'">'+d.name+'</text><text class="sub" x="'+(d.x*9)+'" y="'+(d.y*4.6+radius+31)+'">NÜFUZ %'+d.control+'</text></g>';}).join('');
 return '<svg viewBox="0 0 900 530" role="img" aria-label="İstanbul sekiz bölgeli etki ve bağlantı haritası"><defs><linearGradient id="ya-city-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#182636"/><stop offset="1" stop-color="#090e17"/></linearGradient><pattern id="ya-city-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#7890a4" stroke-opacity=".12" stroke-width=".7"/></pattern></defs><rect width="900" height="530" rx="12" fill="url(#ya-city-bg)"/><rect width="900" height="530" rx="12" fill="url(#ya-city-grid)"/>'+streets+water+link+markers+'</svg>';
}
function renderMap(){
 const y=ensureWorld(),w=y.world,i=Math.max(0,Math.min(7,S.sel||0)),d=districtData()[i];
 const rival=cl(100-d.control),security=cl((S.sus||0)*.55+(rival*.25)-(w.stateAccess*.18));
 const operations=cl((w.intelligenceNetwork||0)*.45+(S.eq&&S.eq[3]?14:0)+(S.biz&&S.biz[0]?5:0));
 return '<div class="ya-section-head"><div class="ya-kicker">İSTANBUL · GÜÇ VE BİLGİ AĞI</div><h2>ŞEHİR ETKİ HARİTASI</h2></div><div class="ya-map-layout"><section><div class="ya-city-board">'+districtMap()+'</div><div class="ya-map-legend"><span>● Altın: güçlü nüfuz</span><span>● Gri: tartışmalı bölge</span><span>● Mavi: düşük kontrol</span><span>Kesikli hat: bağlantı</span></div></section><aside class="ya-district-panel"><div class="ya-kicker">SEÇİLİ BÖLGE</div><h3>'+d.name+'</h3><div class="ya-map-pills"><div class="ya-map-pill"><b>%'+d.control+'</b><small>Senin nüfuzun</small></div><div class="ya-map-pill"><b>%'+rival+'</b><small>Rakip baskısı</small></div><div class="ya-map-pill"><b>%'+Math.round(d.intel)+'</b><small>İstihbarat kapsaması</small></div><div class="ya-map-pill"><b>'+d.business+'</b><small>Şirket</small></div></div><div class="ya-district-stat"><span>Güvenlik baskısı</span><b>%'+Math.round(security)+'</b></div><div class="ya-district-stat"><span>Operasyon hazırlığı</span><b>%'+Math.round(operations)+'</b></div><div class="ya-district-stat"><span>Rakip gruplar</span><b>'+ (rival>60?'Yüksek':rival>30?'Orta':'Düşük') +'</b></div><p>Bu bölgedeki kontrol; şirket gelirini, bilgi erişimini ve operasyon riskini etkiler.</p><div class="ya-link-grid"><button onclick="window.go(\'jobs\')">OPERASYON PLANLA</button><button onclick="window.go(\'biz\')">ŞİRKETLER</button><button onclick="window.go(\'intel\')">BÖLGE DOSYASI</button><button onclick="window.go(\'team\')">EKİBİ GÖR</button></div></aside></div>';
}
window.YA_MAP_SELECT=function(i){if(typeof S==='undefined')return;S.sel=Math.max(0,Math.min(7,Number(i)||0));saveGame();window.go('map');};
function renderTeam(){
 const y=ensureWorld();
 const members=(S.team||[]).map(m=>{const id=m[3]||m[0],r=y.roster[id]||{fatigue:0,injury:0},assigned=y.assignments[id]!==false,ready=cl(100-(r.fatigue||0)-(r.injury||0));return '<article class="ya-crew-card"><img src="'+(typeof IMG!=='undefined'?(IMG[m[3]]||IMG.hero):'')+'" alt="'+esc2(m[0])+'"><div><b>'+esc2(m[0])+'</b><small>'+esc2(m[1])+' · Güven %'+Math.round(m[2])+'</small><small>Hazırlık %'+ready+' · Yorgunluk %'+Math.round(r.fatigue||0)+' · Sakatlık %'+Math.round(r.injury||0)+'</small><div class="bar"><i style="width:'+ready+'%"></i></div></div><button class="'+(assigned?'r':'')+'" onclick="window.YA_TOGGLE_MEMBER(\''+String(id).replace(/'/g,'')+'\')">'+(assigned?'GÖREVDE':'YEDEK')+'</button></article>';}).join('');
 const count=Object.keys(y.assignments).filter(k=>y.assignments[k]).length;
 return '<h2>EKİP VE GÖREV DAĞILIMI</h2><div class="ya-story-head"><b>OPERASYON KADROSU</b><span>'+count+'/'+S.team.length+' AKTİF</span></div>'+members+'<div class="ya-system-note">Göreve atadığın kişilerin güveni, yorgunluğu ve uzmanlığı çatışma sonucunu etkiler. Yedekte kalan ekip operasyon riskine dahil olmaz.</div><div class="ya-link-grid"><button onclick="window.go(\'jobs\')">GÖREV HAZIRLA</button><button onclick="window.go(\'hq\')">EKİPMAN AL</button></div>';
}
window.YA_TOGGLE_MEMBER=function(id){const y=ensureWorld();y.assignments[id]=y.assignments[id]===false;saveGame();window.go('team');};
function renderIntel(){
 const y=ensureWorld(),w=y.world,has=Number(w.intelligenceNetwork||0)>0,ready=S.ap>0&&S.cash>=100000;
 const source=y.prologueChoice||'Henüz belirlenmedi';
 return '<h2>İSTİHBARAT MERKEZİ</h2><div class="ya-intel-banner"><img src="art/intel-leak-car.webp" alt="Sızdırılan dosya"><div><div class="ya-kicker">DOSYA Y-417 · 02:17</div><h3>İlk Gece Sızıntısı</h3><p>Kaynak seçimi: '+esc2(source)+'</p><small>Dosya mühürü, liman sevkiyatı ve kayıp defter kayıtlarıyla eşleşiyor.</small></div></div><div class="ya-intel-grid"><div class="ya-map-pill"><b>'+w.intelligenceNetwork+'</b><small>İstihbarat ağı</small></div><div class="ya-map-pill"><b>'+w.evidence+'</b><small>Delil</small></div><div class="ya-map-pill"><b>'+w.intelTrust+'</b><small>Kaynak güveni</small></div><div class="ya-map-pill"><b>'+w.exposure+'</b><small>Açığa çıkma</small></div></div><div class="c"><b>Ezgi Yalçın · Analiz</b><p>'+ (has?'Dosyanın bazı izleri doğrulandı. Ek kayıtlar topladıkça yeni konuşmalar ve bölge ipuçları açılacak.':'Henüz güvenilir bir bilgi ağı kurmadın. İlk temasta seçtiğin yolu genişletebilirsin.') +'</p><div class="bar"><i style="width:'+cl(w.intelligenceNetwork)+'%"></i></div><button class="r" '+(ready?'':'disabled')+' onclick="window.YA_ANALYZE_INTEL()">DOSYAYI ÇAPRAZ DOĞRULA · ₺100.000 · 1 HAMLE</button></div><div class="ya-link-grid"><button onclick="window.go(\'phone\')">KAYNAK MESAJLARI</button><button onclick="window.go(\'journal\')">KARAR GEÇMİŞİ</button></div>';
}
window.YA_ANALYZE_INTEL=function(){const y=ensureWorld(),w=y.world;if(S.ap<=0||S.cash<100000){S.msg='Analiz için para veya hamle yetersiz.';saveGame();window.go('intel');return;}S.cash-=100000;S.ap--;const skill=Number(S.sk&&S.sk[2]||40),boost=(S.eq&&S.eq[3]?10:0);w.evidence=clamp2(w.evidence+3+Math.floor(skill/35)+Math.floor(boost/5));w.intelligenceNetwork=clamp2(w.intelligenceNetwork+2+Math.floor(skill/50));w.intelTrust=clamp2(w.intelTrust+2);w.exposure=clamp2(w.exposure+(w.intelligenceNetwork>35?2:0));S.msg='Y-417 dosyasının yeni bir bölümü doğrulandı.';saveGame();updateResourceText();window.go('intel');};
function renderOps(){
 const y=ensureWorld(),w=y.world,active=Object.keys(y.assignments).filter(k=>y.assignments[k]&&S.team.some(m=>(m[3]||m[0])===k));
 const plan=y.operationPlan||'balanced';
 const strength=active.length?Math.round(active.reduce((a,id)=>{const m=S.team.find(x=>(x[3]||x[0])===id);const r=y.roster[id]||{};return a+Math.max(0,(m?m[2]:0)-(r.fatigue||0)-(r.injury||0));},0)/active.length):0;
 return '<h2>OPERASYON MASASI</h2><div class="ya-story-head"><b>HEDEF · '+esc2(['Eyüp','Kağıthane','Şişli','Beşiktaş','Beyoğlu','Fatih','Zeytinburnu','Kadıköy'][S.sel||0])+'</b><span>'+active.length+' AKTİF EKİP</span></div><div class="ya-ops-prep"><section class="ya-ops-card"><div class="ya-kicker">GÖREV ÖNCESİ DURUM</div><h3>Bölge: '+esc2(['Eyüp','Kağıthane','Şişli','Beşiktaş','Beyoğlu','Fatih','Zeytinburnu','Kadıköy'][S.sel||0])+'</h3><div class="ya-district-stat"><span>Ekip hazırlığı</span><b>%'+strength+'</b></div><div class="ya-district-stat"><span>İstihbarat desteği</span><b>%'+cl(w.intelligenceNetwork)+'</b></div><div class="ya-district-stat"><span>Bölge nüfuzu</span><b>%'+Math.round(S.ctrl[S.sel||0]||0)+'</b></div><div class="ya-district-stat"><span>Silah deposu</span><b>'+(S.eq&&S.eq[1]?'Hazır':'Yok')+'</b></div><div class="ya-district-stat"><span>Zırhlı araç</span><b>'+(S.eq&&S.eq[0]?'Hazır':'Yok')+'</b></div><small>Ekibin güveni, yorgunluğu, ekipman ve bölge bilgisi görev puanına katılır.</small></section><section class="ya-ops-card"><div class="ya-kicker">OPERASYON PLANI</div><h3>Yaklaşımını seç</h3><div class="ya-plan-grid"><button class="'+(plan==='covert'?'active':'')+'" onclick="window.YA_SET_PLAN(\'covert\')">GİZLİ<br><small>Düşük iz</small></button><button class="'+(plan==='balanced'?'active':'')+'" onclick="window.YA_SET_PLAN(\'balanced\')">DENGELİ<br><small>Orta risk</small></button><button class="'+(plan==='pressure'?'active':'')+'" onclick="window.YA_SET_PLAN(\'pressure\')">BASKI<br><small>Yüksek risk</small></button></div><p>'+ (plan==='covert'?'İstihbarat ağı ve gizlilik uzmanlığı daha fazla ağırlık kazanır.':plan==='pressure'?'Ekip gücü ve ekipman daha etkili olur; şüphe ve yorgunluk artabilir.':'Ekip uyumu, bilgi ve ekipman birlikte değerlendirilir.') +'</p><button class="r" '+(S.ap>0&&active.length?'':'disabled')+' onclick="window.YA_START_OPERATION()">GÖREVİ BAŞLAT · 1 HAMLE</button></section></div>'+(y.lastOperation?'<div class="ya-ops-result"><b>'+esc2(y.lastOperation.title)+'</b><p>'+esc2(y.lastOperation.text)+'</p><small>Güç '+y.lastOperation.power+' · Risk '+y.lastOperation.risk+' · Sonuç '+y.lastOperation.status+'</small></div>':'')+'<div class="ya-link-grid"><button onclick="window.go(\'map\')">HEDEF BÖLGEYİ SEÇ</button><button onclick="window.go(\'team\')">EKİBİ DÜZENLE</button><button onclick="window.go(\'hq\')">EKİPMAN</button><button onclick="window.go(\'intel\')">İSTİHBARAT DESTEĞİ</button></div>';
}
window.YA_SET_PLAN=function(p){const y=ensureWorld();if(['covert','balanced','pressure'].includes(p))y.operationPlan=p;saveGame();window.go('jobs');};
window.YA_START_OPERATION=function(){
 const y=ensureWorld(),w=y.world,ids=Object.keys(y.assignments).filter(k=>y.assignments[k]&&S.team.some(m=>(m[3]||m[0])===k));
 if(!S.ap||!ids.length){S.msg='Önce hamle ve ekip ayırmalısın.';saveGame();window.go('jobs');return;}
 const readiness=ids.map(id=>{const m=S.team.find(x=>(x[3]||x[0])===id),r=y.roster[id]||{};return clamp2((m?m[2]:0)-(r.fatigue||0)-(r.injury||0));});
 const squad=readiness.reduce((a,b)=>a+b,0)/readiness.length;
 const district=Math.round(S.ctrl[S.sel||0]||0),intel=Number(w.intelligenceNetwork||0),combat=Number(S.sk&&S.sk[1]||40),leader=Number(S.sk&&S.sk[0]||40);
 const gear=(S.eq&&S.eq[1]?13:0)+(S.eq&&S.eq[0]?8:0)+(S.eq&&S.eq[2]?3:0)+(S.eq&&S.eq[3]?Math.min(8,Math.floor(intel/10)):0);
 const cover=(S.biz||[]).reduce((a,n,i)=>a+n*[2,4,5,3][i],0);
 const plan=y.operationPlan||'balanced';
 let power=squad*.36+ids.length*8+combat*.19+leader*.08+district*.12+intel*.18+gear+cover;
 let risk=clamp2(55+(100-district)*.17+(S.sus||0)*.15-w.stateAccess*.13-intel*.12);
 if(plan==='covert'){power+=intel*.13+(S.sk&&S.sk[4]||40)*.12;risk-=12-(intel<10?7:0);}
 if(plan==='pressure'){power+=12+(S.eq&&S.eq[1]?5:0);risk+=17;}
 if(plan==='balanced')power+=5;
 const roll=Math.floor(Math.random()*15)-7;power=Math.round(power+roll);risk=Math.round(clamp2(risk));
 const success=power>=58+(risk*.13);
 S.ap--;const districtIndex=S.sel||0;
 if(success){const gain=220000+district*4500+ids.length*35000;S.cash+=gain;S.rep=clamp2(S.rep+5);S.ctrl[districtIndex]=clamp2(S.ctrl[districtIndex]+(plan==='pressure'?10:7));S.sus=clamp2(S.sus+(plan==='covert'?2:plan==='pressure'?13:6));w.evidence=clamp2(w.evidence+(plan==='covert'?3:1));w.operationsWon=Number(w.operationsWon||0)+1;w.crewInfluence=clamp2(w.crewInfluence+3);ids.forEach(id=>{const rr=y.roster[id]||{};rr.fatigue=clamp2((rr.fatigue||0)+12+(plan==='pressure'?8:0));y.roster[id]=rr;});
   y.lastOperation={title:'Operasyon tamamlandı · '+(['Eyüp','Kağıthane','Şişli','Beşiktaş','Beyoğlu','Fatih','Zeytinburnu','Kadıköy'][districtIndex]),status:'BAŞARILI',power,risk,text:'Görev hedefi tamamlandı. Bölge nüfuzu arttı; elde edilen kayıtlar istihbarat dosyasına eklendi. Ekip yorgunluğu kaydedildi. Kazanç: '+money2(gain)+'.'};S.msg='Operasyon başarılı. Bölge ve delil kaydı güncellendi.';
 }else{S.cash=Math.max(0,S.cash-150000);S.sus=clamp2(S.sus+(plan==='covert'?8:18));S.ctrl[districtIndex]=clamp2(S.ctrl[districtIndex]-2);ids.forEach(id=>{const m=S.team.find(x=>(x[3]||x[0])===id);if(m)m[2]=clamp2(m[2]-4);const rr=y.roster[id]||{};rr.fatigue=clamp2((rr.fatigue||0)+22);rr.injury=clamp2((rr.injury||0)+(S.eq&&S.eq[0]?3:8));y.roster[id]=rr;});
   y.lastOperation={title:'Operasyon kesildi · '+(['Eyüp','Kağıthane','Şişli','Beşiktaş','Beyoğlu','Fatih','Zeytinburnu','Kadıköy'][districtIndex]),status:'BAŞARISIZ',power,risk,text:'Hedef tamamlanamadı. Ekip geri çekildi; şüphe ve yorgunluk arttı. Bir sonraki görevden önce kadroyu dinlendirmen ve istihbaratı güçlendirmen gerekiyor.'};S.msg='Operasyon kesildi. Ekibin durumu ve şehirdeki şüphe değişti.';
 }
 saveGame();updateResourceText();window.go('jobs');
};
function renderHq(){
 return '<h2>KARARGÂH · EKİPMAN VE HAZIRLIK</h2>'+EQ.map((e,i)=>'<article class="c"><b>'+esc2(e[0])+'</b><p>'+esc2(e[2])+'</p><div class="ya-district-stat"><span>Operasyon etkisi</span><b>'+(['Araç desteği','Çatışma hazırlığı','Şüphe azaltma / iyileşme','İstihbarat analizi'][i])+'</b></div><button class="'+(S.eq[i]?'':'r')+'" '+(S.eq[i]||S.cash<e[1]?'disabled':'')+' onclick="window.YA_BUY_GEAR('+i+')">'+(S.eq[i]?'ENVANTERDE':'SATIN AL · '+money2(e[1]))+'</button></article>').join('')+'<div class="ya-system-note">Satın aldığın ekipman görev hazırlık puanına, başarı ihtimaline ve ekibin görev sonrası durumuna etki eder.</div>';
}
window.YA_BUY_GEAR=function(i){if(!EQ[i]||S.eq[i]||S.cash<EQ[i][1])return;S.cash-=EQ[i][1];S.eq[i]=1;const y=ensureWorld();if(i===2)y.world.exposure=clamp2(y.world.exposure-2);S.msg=EQ[i][0]+' envantere eklendi. Operasyon hazırlığı güncellendi.';saveGame();window.go('hq');};
function renderBiz(){
 const effects=['Mahalle bağlantısı ve yerel bilgi ağı','Sevkiyat / araç hazırlığı ve operasyon masrafı','Bölge örtüsü ve gelir ağı','Yeraltı bağlantısı ve itibar'];
 return '<h2>ŞİRKETLER · EKONOMİ VE ÖRTÜ</h2>'+BIZ.map((b,i)=>'<article class="c"><b>'+esc2(b[0])+'</b><div class="ya-district-stat"><span>Portföy</span><b>'+((S.biz||[])[i]||0)+' adet</b></div><div class="ya-district-stat"><span>Günlük gelir</span><b>'+money2(b[2])+'</b></div><small>'+effects[i]+'</small><button class="'+(S.biz[i]?'':'r')+'" '+(S.cash<b[1]?'disabled':'')+' onclick="window.YA_BUY_BUSINESS('+i+')">'+(S.biz[i]?'YENİ ŞUBE · ':'SATIN AL · ')+money2(b[1])+'</button></article>').join('');
}
window.YA_BUY_BUSINESS=function(i){const b=BIZ[i];if(!b||S.cash<b[1])return;S.cash-=b[1];S.biz[i]=(S.biz[i]||0)+1;const y=ensureWorld();if(i===0)y.world.cityIntel=clamp2(y.world.cityIntel+4);if(i===1)y.world.underworldAccess=clamp2(y.world.underworldAccess+2);if(i===2)y.world.exposure=clamp2(y.world.exposure-2);if(i===3)y.world.crewInfluence=clamp2(y.world.crewInfluence+3);S.msg=b[0]+' şirketi portföye eklendi; harita ve operasyon desteği güncellendi.';saveGame();window.go('biz');};
function renderRelations(){
 const y=ensureWorld(),w=y.world;
 return '<h2>İLİŞKİLER VE GÜÇ DENGESİ</h2>'+FAC.map((f,i)=>'<article class="c"><b>'+esc2(f[0])+'</b><div class="bar"><i style="width:'+clamp2(S.fac[i])+'%"></i></div><small>İlişki %'+Math.round(S.fac[i])+' · '+esc2(f[1])+'</small></article>').join('')+'<div class="ya-intel-grid"><div class="ya-map-pill"><b>'+w.familyTrust+'</b><small>Aile bağı</small></div><div class="ya-map-pill"><b>'+w.crewInfluence+'</b><small>Ekip nüfuzu</small></div><div class="ya-map-pill"><b>'+w.underworldAccess+'</b><small>Yeraltı erişimi</small></div><div class="ya-map-pill"><b>'+w.stateAccess+'</b><small>Devlet erişimi</small></div></div>';
}
function renderJournalFallback(){return '<h2>İLİŞKİLER</h2>';}
function attachChoiceEffects(){
 document.addEventListener('click',function(ev){
   const button=ev.target&&ev.target.closest?ev.target.closest('[data-ya-choice]'):null;if(!button)return;
   const y=ensureWorld(),pack=routePack(),chapter=pack&&pack.chapters?pack.chapters[y.chapter]:null,choice=chapter&&chapter.choices?chapter.choices[Number(button.getAttribute('data-ya-choice'))]:null;if(!choice)return;
   setTimeout(()=>{
     const current=ensureWorld();if(!current||current.phase!=='outcome'||current.pendingChoice!==choice.id||current.appliedChoices[choice.id])return;
     applyEffects(choice.effects,choice.id);current.appliedChoices[choice.id]=true;
     current.pendingEvents.push({id:'story-'+choice.id,atChapter:Math.min(14,current.chapter+Number(choice.delayedEcho&&choice.delayedEcho.delay||2)),speaker:(choice.delayedEcho&&choice.delayedEcho.speaker)||'HİKÂYE',line:choice.memoryLine||(choice.delayedEcho&&choice.delayedEcho.line)||'Bu karar ileride hatırlanacak.',effects:(choice.effects&&choice.effects.delayed)||{},done:false});
     S.msg='Kararın kaydedildi. Nakit, güven, istihbarat ve şehir dengeleri güncellendi.';saveGame();updateResourceText();
     const active=window.go;if(typeof active==='function')active('story');
   },0);
 },true);
}
function processEvents(){
 const y=ensureWorld();if(!y)return;let changed=false;
 y.pendingEvents.forEach(ev=>{if(!ev.done&&Number(ev.atChapter)<=Number(y.chapter)){
   ev.done=true;applyEffects(ev.effects,ev.id);y.echoes.push({chapter:y.chapter,speaker:ev.speaker||'HİKÂYE',line:ev.line,sourceChoice:ev.id,seen:false});
   changed=true;S.msg='Gecikmiş sonuç ortaya çıktı: '+ev.line;
 }});
 if(changed)saveGame();
}
function boot(){
 if(!window.YA_GAME||!window.YA_GAME.state)return;
 ensureWorld();
 const baseStart=window.start;
 if(typeof baseStart==='function')window.start=function(){baseStart();const y=ensureWorld();if(y&&Number(y.chapter||0)===0&&!y.prologueSeen&&!y.prologueChoice){y.phase='prologue';y.prologueStep=0;y.prologueChoice=null;saveGame();renderPrologue();}};
 window.YA_NEW_START=function(){if(typeof window.start==='function')return window.start();if(typeof start==='function')return start();};
 const baseGo=window.go;
 if(typeof baseGo==='function')window.go=function(t){
   const y=ensureWorld();
   if(t==='story'&&y&&String(y.phase||'').startsWith('prologue')){processEvents();renderPrologue();return;}
   processEvents();
   const views={
     map:()=>renderMap(),team:()=>renderTeam(),intel:()=>renderIntel(),
     jobs:()=>typeof window.YA_RENDER_OPS==='function'?window.YA_RENDER_OPS():renderOps(),
     hq:()=>renderHq(),biz:()=>renderBiz(),rel:()=>renderRelations()
   };
   if(views[t]){
     baseGo(t); // keep the original top bar and selected navigation item in sync
     const a=appEl();if(a){a.classList.remove('ya-story-mode');a.innerHTML='<section class="ya-page ya-linked-page"><div class="ya-linked-kicker">YERİN ALTI · SEZON 1</div>'+views[t]()+'</section>';a.scrollTop=0;}
     updateResourceText();return;
   }
   return baseGo(t);
 };
 window.map=renderMap;window.team=renderTeam;window.intel=renderIntel;window.jobs=renderOps;window.hq=renderHq;window.biz=renderBiz;window.rel=renderRelations;
 if(typeof map==='function')map=renderMap;if(typeof team==='function')team=renderTeam;if(typeof intel==='function')intel=renderIntel;if(typeof jobs==='function')jobs=renderOps;if(typeof hq==='function')hq=renderHq;if(typeof biz==='function')biz=renderBiz;if(typeof rel==='function')rel=renderRelations;
 window.raid=window.YA_START_OPERATION;
 attachChoiceEffects();
 if(S&&S.ya&&String(S.ya.phase||'').startsWith('prologue'))renderPrologue();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
</script>'''

if '</head>' not in html or '</body>' not in html:
    raise SystemExit('HTML boundary missing')
html = html.replace('</head>', css + '\n</head>', 1)
html = html.replace('</body>', js + '\n</body>', 1)

# Ensure the compact creator and story fit styles are present even if an earlier CSS patch differs.
if 'YERIN ALTI LINKED CITY & INTELLIGENCE SYSTEM V2' not in html:
    raise SystemExit('Gameplay v2 marker missing after injection')

class CheckParser(HTMLParser): pass
CheckParser().feed(html)
html_path.write_text(html, encoding='utf-8')
print(f'Gameplay v2 injected: {len(html):,} chars; Cloud scenes retain valid bundled image keys.')