from pathlib import Path
import sys

path = Path(sys.argv[1])
html = path.read_text(encoding='utf-8')

def replace_once(old: str, new: str, label: str) -> None:
    global html
    if new in html:
        print(f'Already applied: {label}')
        return
    count = html.count(old)
    if count == 1:
        html = html.replace(old, new, 1)
    else:
        raise SystemExit(f'Patch mismatch for {label}: expected one source match, found {count}')

replace_once(
    'function typeText(el,txt,done){stopTyping();const text=String(txt);if(state?.settings?.reducedMotion){el.textContent=text;done?.();return}let i=0;const step=()=>{i=Math.min(text.length,i+3);el.textContent=text.slice(0,i);if(i>=text.length){stopTyping();done?.()}};el.onclick=()=>{stopTyping();el.textContent=text;el.onclick=null;done?.()};typingTimer=setInterval(step,18)}',
    'function typeText(el,txt,done){stopTyping();const text=String(txt);let completed=false;const finish=()=>{if(completed)return;completed=true;stopTyping();el.onclick=null;el.textContent=text;done?.()};el.onclick=finish;if(state?.settings?.reducedMotion){finish();return}let i=0;const step=()=>{i=Math.min(text.length,i+3);el.textContent=text.slice(0,i);if(i>=text.length)finish()};typingTimer=setInterval(step,18)}',
    'one-shot typewriter completion')
replace_once(
    'function showChoices(sc){',
    "function choiceLockReason(choice={}){if(!state)return 'Oyun durumu hazır değil.';const req=choice.requires||{};if(Array.isArray(req.anyFlags)&&req.anyFlags.length&&!req.anyFlags.some(k=>!!state.flags?.[k]))return req.reason||'Önce gerekli aile bilgisini edinmelisin.';if(req.flags&&Object.entries(req.flags).some(([k,v])=>state.flags?.[k]!==v))return req.reason||'Önce gerekli koşulu tamamlamalısın.';if(req.anyValues&&!Object.entries(req.anyValues).some(([k,values])=>Array.isArray(values)&&values.includes(state.flags?.[k])))return req.reason||'Önce gerekli gelişmeyi sağlamalısın.';const delta=Number(choice?.effects?.money??0);if(!Number.isFinite(delta))return 'Bu kararın para değeri geçersiz.';if(delta<0&&Number(state.cash||0)<-delta)return `Yetersiz nakit (gerekli ${money(-delta)})`;return ''}\\nfunction canAfford(choice={}){return choiceLockReason(choice)===''}\\nfunction showChoices(sc){",
    'add requirements and affordability guard')
replace_once(
    "function showChoices(sc){const box=$('choices');box.classList.remove('hidden');",
    "function showChoices(sc){const box=$('choices');box.replaceChildren();box.classList.remove('hidden');",
    'clear previous choice buttons before redraw')

replace_once(
    "const b=document.createElement('button');b.className='choice';b.innerHTML=",
    "const b=document.createElement('button');const lockReason=choiceLockReason(choice);const affordable=!lockReason;b.className='choice';b.disabled=!affordable;if(!affordable)b.style.opacity='.48';const detail=affordable?choice.detail:`${choice.detail} · ${lockReason}`;b.innerHTML=",
    'disable spending choices without sufficient cash')
replace_once(
    '${esc(choice.detail)}',
    '${esc(detail)}',
    'show the cash requirement for blocked choices')
replace_once(
    'b.onclick=()=>choose(sc,choice);',
    'b.onclick=()=>{if(canAfford(choice))choose(sc,choice)};',
    'guard the disabled choice callback')
replace_once('state.relations[k]||40', 'state.relations[k]??40', 'preserve relation score zero')
replace_once(
    "title:'Babanın dosyasını masaya koy',",
    "title:'Babanın dosyasını masaya koy',requires:{anyFlags:['strangerSeen','initialsFound','ledgerHidden','uncleNervous'],reason:'Önce aile sırrına dair bir kanıt bulmalısın.'},",
    'gate evidence confrontation behind prior investigation')
replace_once(
    "title:'Yönetimi aile üyeleri arasında paylaştır',",
    "title:'Yönetimi aile üyeleri arasında paylaştır',requires:{flags:{familyMeeting:true},reason:'Bu kararı açmak için önce aile toplantısı çağırmalısın.'},",
    'require prior family meeting for shared governance')
replace_once(
    "title:'Gerçeği aile meclisinde açıklamasını iste',",
    "title:'Gerçeği aile meclisinde açıklamasını iste',requires:{flags:{familyMeeting:true},reason:'Gerçeği aile meclisinde açıklatmak için önce toplantı düzenlemelisin.'},",
    'require a family meeting before public confession')
replace_once(
    "title:'Onu yeniden aileye kabul et, geçmişi birlikte onar',",
    "title:'Onu yeniden aileye kabul et, geçmişi birlikte onar',requires:{anyValues:{uncleTruth:['partial','public']},reason:'Amcanla yeniden bağ kurmak için önce onu dinlemeli veya gerçeği açıklatmalısın.'},",
    'gate reconciliation behind a prior confession')
replace_once(
    "title:'Şeffaf bir aile şirketi ve vakıf kur',",
    "title:'Şeffaf bir aile şirketi ve vakıf kur',requires:{anyValues:{accounts:['audit'],uncleTruth:['public'],familyMeeting:[true]},reason:'Şeffaf bir yapı kurmak için önce denetim, açık itiraf veya aile toplantısı yapmalısın.'},",
    'gate transparent legacy behind previous transparency work')

replace_once(
    'let state=null, typingTimer=null, audioCtx=null, three=null, scene3d=null, camera=null, renderer=null, actors={}, envGroup=null, rain=null, targetCamera=null, targetLook=null;',
    'let state=null, typingTimer=null, audioCtx=null, three=null, scene3d=null, camera=null, renderer=null, actors={}, envGroup=null, rain=null, targetCamera=null, targetLook=null, renderActive=false;',
    'renderer lifecycle state')
replace_once(
    'renderer.setAnimationLoop(animate3D)',
    "renderer.setAnimationLoop(null);document.addEventListener('visibilitychange',()=>set3DActive(renderActive))",
    'pause renderer until a scene is visible')

helpers = """function set3DActive(active){renderActive=!!active;if(renderer)renderer.setAnimationLoop(renderActive&&!document.hidden?animate3D:null)}
function disposeTree(root){if(!root)return;const disposedGeometries=new Set(),disposedMaterials=new Set(),disposedTextures=new Set();root.traverse(object=>{const geometry=object.geometry;if(geometry&&typeof geometry.dispose==='function'&&!disposedGeometries.has(geometry)){disposedGeometries.add(geometry);geometry.dispose()}if(object.material){const materials=Array.isArray(object.material)?object.material:[object.material];for(const material of materials){if(!material||disposedMaterials.has(material))continue;disposedMaterials.add(material);for(const key of ['map','alphaMap','aoMap','emissiveMap','roughnessMap','metalnessMap','normalMap','bumpMap']){const texture=material[key];if(texture&&typeof texture.dispose==='function'&&!disposedTextures.has(texture)){disposedTextures.add(texture);texture.dispose()}}if(typeof material.dispose==='function')material.dispose()}}})}
"""
if 'function set3DActive(' not in html:
    replace_once('function clearEnvironment(){', helpers + 'function clearEnvironment(){', 'WebGL disposal helpers')
else:
    print('Already applied: WebGL disposal helpers')
replace_once(
    'function clearEnvironment(){if(!scene3d)return;if(envGroup)scene3d.remove(envGroup);actors={};rain=null;envGroup=new three.Group();scene3d.add(envGroup)}',
    'function clearEnvironment(){if(!scene3d)return;if(envGroup){disposeTree(envGroup);scene3d.remove(envGroup)}actors={};rain=null;envGroup=new three.Group();scene3d.add(envGroup)}',
    'dispose scene resources before replacement')
replace_once(
    'targetCamera.set(0,3.1,9.6);targetLook.set(0,1.1,-.2)}\nfunction resize3D()',
    'targetCamera.set(0,3.1,9.6);targetLook.set(0,1.1,-.2);set3DActive(true)}\nfunction resize3D()',
    'start renderer when scene is built')
replace_once("function menu(){stopTyping();", "function menu(){stopTyping();set3DActive(false);", 'pause renderer in menu')
replace_once('function choose(sc,choice){if(!state||state.busy)return;', 'function choose(sc,choice){if(!state||state.busy||!canAfford(choice))return;set3DActive(false);', 'pause renderer while decision outcome is open')
replace_once('function showStatus(fromOutcome=false){if(!state)return;stopTyping();', 'function showStatus(fromOutcome=false){if(!state)return;stopTyping();set3DActive(false);', 'pause renderer in status panel')
replace_once('function showLedger(){if(!state)return;stopTyping();', 'function showLedger(){if(!state)return;stopTyping();set3DActive(false);', 'pause renderer in ledger panel')
replace_once('function finishGame(){state.finished=true;', 'function finishGame(){set3DActive(false);state.finished=true;', 'pause renderer on campaign completion')
replace_once('function renderEnding(){setTop(false);', 'function renderEnding(){set3DActive(false);setTop(false);', 'pause renderer on ending screen')
replace_once("const w=$('w').clientWidth,h=$('w').clientHeight;renderer.setSize(w,h,false);", "const w=$('w').clientWidth,h=$('w').clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);", 'avoid zero-sized WebGL viewport')

path.write_text(html, encoding='utf-8')
print(f'Patched {path}: {len(html)} characters')
