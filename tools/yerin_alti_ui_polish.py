from pathlib import Path
import re
import sys

path = Path(sys.argv[1])
html = path.read_text(encoding="utf-8")

if "</head>" not in html or "</body>" not in html:
    raise SystemExit("UI polish failed: HTML head/body boundary not found")

viewport = re.compile(r'<meta\s+name=["\']viewport["\'][^>]*>', re.I)
viewport_tag = '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">'
if viewport.search(html):
    html = viewport.sub(viewport_tag, html, count=1)
else:
    html = html.replace("</head>", viewport_tag + "\n</head>", 1)

css_marker = "/* YERIN ALTI RESPONSIVE CINEMATIC UI V1 */"
js_marker = "/* YERIN ALTI RESPONSIVE SHELL V1 */"

css = r"""
<style>
/* YERIN ALTI RESPONSIVE CINEMATIC UI V1 */
:root{color-scheme:dark;--ya-bg:#08090d;--ya-panel:#11131a;--ya-panel-2:#191b23;--ya-line:#34313a;--ya-red:#a92432;--ya-red-bright:#d4424e;--ya-gold:#c5a16a;--ya-ink:#f2eee9;--ya-muted:#aaa7ac}
*{box-sizing:border-box}
html{min-height:100%;background:var(--ya-bg);scroll-behavior:smooth}
body{margin:0;min-width:320px;min-height:100dvh;overflow-x:hidden;background:radial-gradient(ellipse at 50% -18%,rgba(121,24,37,.25),transparent 44%),linear-gradient(180deg,#090a0f 0%,#0b0c12 54%,#08090d 100%);color:var(--ya-ink);font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;padding-bottom:calc(82px + env(safe-area-inset-bottom))}
#w{width:100%;min-height:100dvh;overflow-x:clip}
#in{width:min(100%,980px);min-height:100dvh;margin-inline:auto;padding:clamp(12px,3.4vw,28px);padding-bottom:calc(100px + env(safe-area-inset-bottom));overflow-wrap:anywhere}
#in h1,#in h2,#in h3{color:#f4e9e4;letter-spacing:.02em}
#in h1{font-size:clamp(24px,6vw,38px);line-height:1.08}
#in h2{font-size:clamp(20px,4.8vw,30px);line-height:1.14}
#in p{line-height:1.62;color:#d5d0d0}
#in button,#in .choice,#in .secondary{max-width:100%;min-height:48px;white-space:normal;overflow-wrap:anywhere;line-height:1.3;border-radius:13px!important;touch-action:manipulation;transition:transform .16s ease,filter .16s ease,border-color .16s ease,background .16s ease}
#in button:active,#in .choice:active,#in .secondary:active{transform:scale(.985);filter:brightness(1.12)}
#in button:focus-visible,#in .choice:focus-visible,#in .secondary:focus-visible{outline:2px solid var(--ya-gold);outline-offset:3px}
#in .secondary{border:1px solid #51404a!important;background:linear-gradient(180deg,#25222a,#15151c)!important;color:#f4e9e4!important;box-shadow:0 5px 18px rgba(0,0,0,.22)}
#in .choice{border:1px solid rgba(196,65,77,.62)!important;background:linear-gradient(145deg,rgba(103,26,38,.96),rgba(31,18,25,.98))!important;color:#fff4ef!important;text-align:left;padding:14px 16px!important;box-shadow:0 8px 24px rgba(0,0,0,.27)}
#in .choice small,#in button small{display:block;color:#d4c5c2;line-height:1.45;margin-top:5px}
#yerinPremiumHeader{position:relative;margin:0 0 14px;padding:13px 15px 12px;border:1px solid rgba(194,65,77,.38);border-radius:16px;background:linear-gradient(115deg,rgba(44,18,26,.95),rgba(18,19,26,.97) 62%,rgba(22,22,29,.96));box-shadow:0 12px 30px rgba(0,0,0,.28);overflow:hidden}
#yerinPremiumHeader:after{content:"";position:absolute;right:-42px;top:-68px;width:170px;height:170px;border:1px solid rgba(203,151,103,.18);border-radius:50%;box-shadow:0 0 0 16px rgba(203,151,103,.035),0 0 0 34px rgba(203,151,103,.025);pointer-events:none}
.ya-brand-row{display:flex;align-items:center;gap:11px;position:relative;z-index:1}
.ya-brand-mark{display:grid;place-items:center;flex:0 0 40px;width:40px;height:40px;border-radius:12px;border:1px solid rgba(218,172,122,.65);background:linear-gradient(145deg,#7e202d,#26151d);color:#f0d7b5;font-family:Georgia,serif;font-size:18px;font-weight:800;letter-spacing:-.08em}
.ya-brand-copy{display:flex;flex-direction:column;gap:3px;min-width:0}
.ya-brand-copy strong{font-family:Georgia,"Times New Roman",serif;font-size:clamp(17px,4.8vw,23px);font-weight:700;letter-spacing:.13em;color:#f5eae3}
.ya-brand-copy small{font-size:9px;letter-spacing:.18em;color:#c79b82}
.ya-season{margin-left:auto;align-self:flex-start;border:1px solid rgba(201,158,111,.34);border-radius:999px;padding:6px 9px;color:#d9b783;font-size:9px;letter-spacing:.12em;white-space:nowrap}
#in .miras-world-panel{position:relative;isolation:isolate;margin:12px 0 18px;padding:clamp(13px,3.6vw,22px);max-height:calc(100dvh - 170px);overflow:auto;overscroll-behavior:contain;border:1px solid rgba(183,66,78,.48);border-radius:18px;background-color:#10121a;background-blend-mode:normal;box-shadow:0 18px 42px rgba(0,0,0,.32),inset 0 1px rgba(255,255,255,.035)}
#in .miras-world-panel:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(7,9,14,.75),rgba(7,9,14,.95) 70%,rgba(7,9,14,.98));border-radius:inherit}
#in .miras-world-panel h2{margin:.35em 0 .55em;color:#f0d5b8;font-family:Georgia,"Times New Roman",serif;letter-spacing:.04em}
#in .miras-world-panel p{font-size:14px}
#in .world-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#in .world-card{min-width:0;padding:13px;border:1px solid #3b343b;border-radius:14px;background:linear-gradient(150deg,rgba(27,27,35,.97),rgba(14,16,22,.98));box-shadow:0 7px 20px rgba(0,0,0,.2)}
#in .world-card strong{color:#e6c39b;font-size:14px;letter-spacing:.025em}
#in .world-card small{color:#b9b4b8;line-height:1.45}
#in .world-meter{height:7px;border-radius:99px;background:#29252c;overflow:hidden}
#in .world-meter i{background:linear-gradient(90deg,#7e1e2b,#dc5960)}
#in .miras-meet-stage{border:1px solid #39323a;background:linear-gradient(145deg,rgba(20,19,25,.96),rgba(9,12,18,.96));overflow:hidden}
#in .miras-speech{border:1px solid rgba(194,65,77,.6);background:linear-gradient(145deg,#241820,#11141d);color:#f1e8e3;line-height:1.5;box-shadow:0 10px 30px rgba(0,0,0,.3)}
#in #mirasWorldNav{position:fixed;left:50%;bottom:max(8px,env(safe-area-inset-bottom));z-index:1000;transform:translateX(-50%);display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:min(96vw,760px);margin:0;padding:7px;border:1px solid rgba(196,75,86,.42);border-radius:17px;background:rgba(12,13,19,.94);box-shadow:0 12px 34px rgba(0,0,0,.58);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
#in #mirasWorldNav button{min-width:0;min-height:48px;padding:7px 3px!important;border:1px solid #39323b!important;border-radius:11px!important;background:linear-gradient(180deg,#26212a,#14141b)!important;color:#e9dcd8!important;font-size:clamp(9px,2.25vw,12px);font-weight:650;letter-spacing:.01em;line-height:1.18}
#in #mirasWorldNav button:active{background:linear-gradient(180deg,#762633,#351922)!important}
@media(max-width:370px){#in{padding-inline:10px}#in #mirasWorldNav{gap:3px;padding:5px}#in #mirasWorldNav button{font-size:8.5px;padding-inline:1px!important}.ya-season{font-size:8px;padding:5px 7px}}
@media(orientation:landscape) and (min-width:600px){
 body{padding-bottom:calc(72px + env(safe-area-inset-bottom))}
 #in{width:min(100%,1180px);padding:12px 24px calc(88px + env(safe-area-inset-bottom))}
 #yerinPremiumHeader{margin-bottom:10px;padding:9px 14px}
 .ya-brand-mark{width:34px;height:34px;flex-basis:34px}
 #in .miras-world-panel{max-height:calc(100dvh - 125px);padding:14px 20px}
 #in .world-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
 #in #mirasWorldNav{width:min(82vw,900px);bottom:max(6px,env(safe-area-inset-bottom));padding:5px}
 #in #mirasWorldNav button{min-height:42px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
</style>
"""
landscape_css = r"""
<style id="yerin-alti-landscape-v2">
/* YERIN ALTI LANDSCAPE CINEMATIC V2 */
:root{--ya-ink:#f4eee8;--ya-gold:#d8b27b;--ya-red:#b51f2b;--ya-red-hi:#ef3945}
@media screen and (orientation:landscape){
 html,body,#w{width:100%;height:100%;min-height:100%;overflow:hidden}
 body{padding:0!important;background:#07090e!important}
 #w{min-height:100vh!important;height:100vh!important;min-height:100dvh!important;height:100dvh!important}
 #in{position:relative!important;width:100%!important;max-width:none!important;height:100vh!important;min-height:100vh!important;height:100dvh!important;min-height:100dvh!important;margin:0!important;padding:8px!important;overflow:hidden!important}
 #in .ya-brand{position:absolute!important;z-index:20;left:8px;right:8px;top:8px;height:62px;margin:0!important;padding:7px 18px!important;display:flex!important;flex-direction:row!important;align-items:center!important;gap:14px!important;text-align:left!important;border:1px solid rgba(223,160,108,.52)!important;border-radius:13px!important;background:linear-gradient(90deg,rgba(4,6,11,.88),rgba(9,10,15,.42) 48%,rgba(4,6,11,.9)),url('art/istanbul-night.webp') center 48%/cover!important;box-shadow:0 9px 28px #000b,inset 0 1px #ffffff18!important;overflow:hidden}
 #in .ya-brand-kicker{font-size:8px!important;letter-spacing:1.5px!important;color:#e6bf8c!important;white-space:nowrap}
 #in .ya-brand-title{font-size:clamp(24px,3.5vw,39px)!important;line-height:.98!important;letter-spacing:1.5px!important;margin:0!important;text-shadow:0 3px 13px #000!important}
 #in .ya-brand-sub{margin:0 0 0 auto!important;font-size:clamp(9px,1.1vw,13px)!important;color:#efe0ce!important;text-align:right!important;max-width:260px}
 #in #yerinNav{position:absolute!important;z-index:25;left:8px;top:78px;bottom:8px;width:clamp(112px,15vw,164px)!important;margin:0!important;padding:8px!important;display:flex!important;flex-direction:column!important;justify-content:flex-start;gap:6px!important;overflow-y:auto!important;overflow-x:hidden!important;border:1px solid #4a3035!important;border-radius:14px!important;background:linear-gradient(180deg,rgba(23,18,23,.97),rgba(8,10,15,.98))!important;box-shadow:0 14px 35px #000b!important}
 #in #yerinNav button{flex:0 0 auto;min-width:0!important;width:100%!important;min-height:clamp(30px,7.8vh,43px)!important;padding:5px 8px!important;text-align:left!important;border:1px solid #42343a!important;border-left:3px solid #8c2833!important;border-radius:8px!important;background:linear-gradient(100deg,#29212a,#11151c)!important;color:#eee8e3!important;font-size:clamp(9px,1.1vw,12px)!important;font-weight:700!important;line-height:1.15!important;white-space:normal!important}
 #in #yerinNav button:active,#in #yerinNav button:focus{border-color:#e44a53!important;background:linear-gradient(100deg,#6d1e2a,#24151d)!important}
 #in .ya-panel{position:absolute!important;z-index:5;left:calc(clamp(112px,15vw,164px) + 18px)!important;right:8px!important;top:78px!important;bottom:8px!important;width:auto!important;max-width:none!important;max-height:none!important;margin:0!important;padding:10px clamp(10px,1.5vw,20px)!important;overflow:auto!important;border:1px solid rgba(201,129,94,.48)!important;border-radius:14px!important;background:linear-gradient(180deg,rgba(7,9,14,.94),rgba(7,9,14,.9)),url('art/istanbul-night.webp') center/cover fixed!important;box-shadow:0 16px 38px #000b,inset 0 1px #ffffff12!important}
 #in .ya-panel-head{position:sticky;top:-10px;z-index:10;margin:-10px -10px 8px;padding:7px 10px;background:linear-gradient(90deg,rgba(24,15,20,.98),rgba(9,12,18,.96));border-bottom:1px solid #58353b}
 #in .ya-panel h2{margin:5px 0 9px!important;font-size:clamp(17px,2.2vw,25px)!important;line-height:1.05!important;color:#efd3af!important}
 #in .ya-panel h3{font-size:clamp(14px,1.6vw,19px)!important}
 #in .ya-panel p{font-size:clamp(11px,1.15vw,14px)!important;line-height:1.5!important}
 #in .ya-nav{grid-template-columns:1fr!important}
 #in .ya-stats{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:7px!important}
 #in .ya-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}
 #in .ya-card{margin:0!important;background:linear-gradient(145deg,rgba(25,26,32,.96),rgba(9,12,17,.97))!important;border-color:#58444a!important}
 #in .ya-cover-title{min-height:150px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;text-align:left;padding:16px 22px!important;border:1px solid #89535a!important;border-radius:12px!important;background:linear-gradient(90deg,rgba(5,7,12,.93),rgba(7,8,13,.42) 70%),url('art/istanbul-night.webp') center 53%/cover!important;box-shadow:inset 0 0 50px #0008}
 #in .ya-cover-title h3{font-size:clamp(20px,3vw,34px)!important;color:#fff!important;text-shadow:0 3px 12px #000}
 #in .ya-cover-title p{max-width:520px}
 #in .ya-map-wrap{background:linear-gradient(120deg,rgba(7,10,16,.38),rgba(7,10,16,.68)),url('art/istanbul-night.webp') center/cover!important;border-color:#7c5551!important}
 #in .ya-map-wrap svg{max-height:46vh!important}
 #in .ya-map-wrap svg>rect:first-of-type{opacity:.42}
 #in .ya-scene{padding:clamp(10px,1.6vw,18px)!important;border:1px solid #775056!important;border-radius:12px!important;background:linear-gradient(90deg,rgba(6,8,13,.94),rgba(6,8,13,.72)),url('art/istanbul-night.webp') center 35%/cover!important;box-shadow:0 10px 28px #0008}
 #in .ya-avatar{width:clamp(46px,6vw,72px)!important;height:clamp(54px,8vw,88px)!important;flex-basis:clamp(46px,6vw,72px)!important;border:1px solid #b58b65!important;background-image:url('art/character-portraits.webp')!important;background-size:400% 100%!important;background-position:0% 35%!important;box-shadow:0 4px 13px #0009!important}
 #in .ya-avatar:before,#in .ya-avatar:after{display:none!important;content:none!important}
 #in .ya-avatar span{display:none!important}
 #in .ya-avatar-baran{background-position:33.333% 35%!important}
 #in .ya-avatar-ezgi,#in .ya-avatar-aylin,#in .ya-avatar-leyla,#in .ya-avatar-derya{background-position:66.667% 35%!important}
 #in .ya-avatar-riza,#in .ya-avatar-tahir{background-position:100% 35%!important}
 #in .ya-avatar-yavuz,#in .ya-avatar-koral{background-position:0% 35%!important}
 #in .ya-person-info b{font-size:clamp(11px,1.2vw,15px)!important}
 #in .ya-choice{padding:10px 12px!important;min-height:66px!important;background:linear-gradient(110deg,rgba(92,22,31,.97),rgba(17,19,25,.98))!important}
 #in .ya-primary,#in .ya-secondary{min-height:38px!important;padding:8px 12px!important}
 #in .ya-dashboard{grid-template-columns:repeat(3,minmax(0,1fr))!important}
 #in .ya-dashboard button:first-child{grid-column:auto}
 #in .ya-message{max-width:900px}
 #in .ya-panel.ya-intel{background:linear-gradient(90deg,rgba(6,8,13,.92),rgba(6,8,13,.86)),url('art/istanbul-night.webp') center top/cover!important}
 #in .ya-panel.ya-story{background:linear-gradient(180deg,rgba(6,8,13,.94),rgba(6,8,13,.89)),url('art/istanbul-night.webp') center/cover!important}
}
@media screen and (orientation:landscape) and (min-width:1100px){
 #in #yerinNav{width:164px!important}
 #in .ya-panel{left:182px!important}
 #in .ya-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}
 #in .ya-scene{max-width:1000px}
 #in .ya-map-wrap svg{max-height:56vh!important}
}
@media screen and (orientation:landscape) and (max-height:430px){
 #in .ya-brand{height:54px!important}
 #in #yerinNav{top:68px!important}
 #in .ya-panel{top:68px!important}
 #in #yerinNav button{min-height:29px!important}
 #in .ya-cover-title{min-height:115px}
}
@media(prefers-reduced-motion:reduce){#in *,#in *:before,#in *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
"""

if "YERIN ALTI LANDSCAPE CINEMATIC V2" not in html:
    html = html.replace("</head>", landscape_css + "\n</head>", 1)

js = r"""
/* YERIN ALTI RESPONSIVE SHELL V1 */
(function(){
  if(window.__yerinResponsiveShellV1)return;
  window.__yerinResponsiveShellV1=true;
  if(typeof menu!=="function")return;
  var previous=menu;
  function mountHeader(){
    var root=document.getElementById("in");
    if(!root||!root.querySelector||!root.classList||!root.insertBefore)return;
    root.classList.add("yerin-premium-root");
    var header=root.querySelector(".ya-brand");
    if(!header){
      header=document.createElement("header");
      header.className="ya-brand ya-landscape-brand";
      header.innerHTML='<div class="ya-brand-kicker">İSTANBUL · GÜÇ DENGELERİ</div><div class="ya-brand-title">YERİN <em>ALTI</em></div><div class="ya-brand-sub">Güç · İstihbarat · Yeraltı · İhanet · Siyaset</div>';
      root.insertBefore(header,root.firstChild);
    }
    var nav=root.querySelector("#yerinNav");
    if(!nav){
      nav=document.createElement("nav");
      nav.id="yerinNav";
      nav.className="ya-nav";
      nav.innerHTML='<button data-ya-route="home">Ana Menü</button><button data-ya-route="story">Hikâye</button><button data-ya-route="city">Şehir Haritası</button><button data-ya-route="team">Ekip</button><button data-ya-route="relations">İlişkiler</button><button data-ya-route="intel">İstihbarat</button><button data-ya-route="messages">Telefon</button><button data-ya-route="economy">Ekonomi</button><button data-ya-route="operations">Görevler</button>';
      root.appendChild(nav);
      nav.addEventListener("click",function(ev){
        var btn=ev.target&&ev.target.closest?ev.target.closest("[data-ya-route]"):null;
        if(!btn)return;
        var route=btn.getAttribute("data-ya-route"),world=window.YERIN_ALTI;
        if(route==="home"){
          if(typeof menu==="function")menu();
          else if(world&&typeof world.renderHome==="function")world.renderHome();
        }else{
          var methods={story:"renderStory",city:"renderCity",team:"renderTeam",relations:"renderRelationships",intel:"renderIntel",messages:"renderMessages",economy:"renderEconomy",operations:"renderOperations"};
          var fn=world&&world[methods[route]];
          if(typeof fn==="function")fn.call(world);
        }
        mountHeader();
      });
    }
    nav.setAttribute("aria-label","Ana oyun menüsü");
  }
  menu=function(){
    var result=previous.apply(this,arguments);
    mountHeader();
    var root=document.getElementById("in");
    if(root&&!root.__yaLandscapeObserver&&typeof MutationObserver!=="undefined"){
      root.__yaLandscapeObserver=new MutationObserver(function(){mountHeader();});
      root.__yaLandscapeObserver.observe(root,{childList:true});
    }
    return result;
  };
  if(typeof document!=="undefined"){
    if(document.readyState==="loading"&&document.addEventListener)document.addEventListener("DOMContentLoaded",mountHeader,{once:true});
    else mountHeader();
  }
})();
"""

if css_marker not in html:
    html = html.replace("</head>", css + "\n</head>", 1)
if js_marker not in html:
    inline_script = re.compile(r'(<script\b(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(</script>)', re.I)
    scripts = list(inline_script.finditer(html))
    if not scripts:
        raise SystemExit("UI polish failed: no inline game script found")
    last = scripts[-1]
    initializer_index = last.group(2).rfind("init3D(); menu();")
    if initializer_index < 0:
        raise SystemExit("UI polish failed: final game initializer not found")
    insert_at = last.start(2) + initializer_index
    html = html[:insert_at] + chr(10) + js + chr(10) + html[insert_at:]

if css_marker not in html or js_marker not in html:
    raise SystemExit("UI polish injection did not complete")
if 'name="viewport"' not in html:
    raise SystemExit("Responsive viewport was not set")

path.write_text(html, encoding="utf-8")
print(f"Applied responsive cinematic UI to {path} ({len(html)} characters)")
