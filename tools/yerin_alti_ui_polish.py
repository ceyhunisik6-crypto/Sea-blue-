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
    var nav=root.querySelector("#mirasWorldNav");
    if(!nav)return;
    nav.setAttribute("aria-label","Ana oyun menüsü");
    var header=root.querySelector("#yerinPremiumHeader");
    if(!header){
      header=document.createElement("header");
      header.id="yerinPremiumHeader";
      header.innerHTML='<div class="ya-brand-row"><div class="ya-brand-mark" aria-hidden="true">YA</div><div class="ya-brand-copy"><strong>YERİN ALTI</strong><small>İSTANBUL · GÜÇ DENGELERİ</small></div><span class="ya-season">SEZON 01</span></div>';
      root.insertBefore(header,root.firstChild);
    }
  }
  menu=function(){
    var result=previous.apply(this,arguments);
    mountHeader();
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
, last.group(2))
    if not initializer:
        raise SystemExit("UI polish failed: final game initializer not found")
    insert_at = last.start(2) + initializer.start()
    html = html[:insert_at] + "\n" + js + "\n" + html[insert_at:]

if css_marker not in html or js_marker not in html:
    raise SystemExit("UI polish injection did not complete")
if 'name="viewport"' not in html:
    raise SystemExit("Responsive viewport was not set")

path.write_text(html, encoding="utf-8")
print(f"Applied responsive cinematic UI to {path} ({len(html)} characters)")
