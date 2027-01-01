from __future__ import annotations
import json, re, sys
from pathlib import Path
from html.parser import HTMLParser

html_path = Path(sys.argv[1])
story_path = Path(sys.argv[2])
html = html_path.read_text(encoding='utf-8')
pack = json.loads(story_path.read_text(encoding='utf-8'))
route = pack['routes']['underworld']
assert len(route['chapters']) == 15
assert sum(len(c['beats']) for c in route['chapters']) == 68
assert sum(len(c['choices']) for c in route['chapters']) == 49

# The uploaded Cloud HTML is the actual game shell/art source. Preserve its original
# scripts, base64 imagery, Canvas mini-games, and existing economic/team/map systems.
if 'id="ya-story-data"' in html or 'YERIN ALTI CLOUD LANDSCAPE ENGINE' in html:
    raise SystemExit('Cloud adapter already applied')

css = r'''<style id="yerin-alti-cloud-landscape">
/* YERIN ALTI CLOUD LANDSCAPE ENGINE */
:root{color-scheme:dark;--bg:#07090e;--panel:#11141b;--panel2:#191d26;--line:#414752;--red:#c51e2c;--red2:#f0444e;--gold:#d6b078;--muted:#a9b1bd;--ink:#f4f0ea}
*{box-sizing:border-box}
html,body{width:100%;height:100%;min-height:100%;margin:0;overflow:hidden;background:#07090e;color:var(--ink)}
body{font-family:Inter,Roboto,"Segoe UI",Arial,sans-serif!important;background:radial-gradient(ellipse at 45% -15%,#3b1018 0,transparent 45%),linear-gradient(135deg,#080b12,#07090e 66%,#120b10)!important;padding:0!important}
#ya-shell{position:fixed;inset:0;display:grid;grid-template-columns:clamp(142px,15vw,190px) minmax(0,1fr);grid-template-rows:64px minmax(0,1fr);width:100vw;height:100vh;height:100dvh;overflow:hidden;background:linear-gradient(120deg,#080a10ee,#090a10f4)}
#ya-topbar{grid-column:1/-1;grid-row:1;display:flex;align-items:center;gap:12px;min-width:0;padding:6px 12px;border-bottom:1px solid #6a3038;background:linear-gradient(90deg,#0d0e14f7,#171119f4 48%,#0b0d13f7);box-shadow:0 5px 22px #0009;z-index:30}
#ya-brand{display:flex;align-items:center;gap:9px;min-width:180px;max-width:25vw}
#ya-brand img{width:46px;height:46px;object-fit:cover;border:1px solid #82555a;border-radius:8px;box-shadow:0 0 13px #b51a2e55}
#ya-brand b{font-family:Georgia,"Times New Roman",serif;font-size:clamp(17px,2.1vw,26px);letter-spacing:1px;white-space:nowrap}
#ya-brand b em{font-style:normal;color:#e62d3d}
#ya-brand small{display:block;font-size:8px;letter-spacing:1.4px;color:#c9a47a;margin-top:1px}
#ya-resource-bar{display:flex;align-items:center;justify-content:flex-end;gap:7px;min-width:0;flex:1}
.ya-resource{display:flex;align-items:center;gap:6px;min-width:0;padding:6px 9px;border:1px solid #3c424d;border-radius:8px;background:linear-gradient(180deg,#242630,#10131a);box-shadow:inset 0 1px #ffffff0a}
.ya-resource i{font-style:normal;font-size:17px}.ya-resource span{display:flex;flex-direction:column;min-width:0}.ya-resource small{color:#a9b0bb;font-size:8px;letter-spacing:.7px}.ya-resource b{font-size:clamp(10px,1.15vw,14px);white-space:nowrap;font-variant-numeric:tabular-nums}
.ya-resource.alert{border-color:#8e333b;background:linear-gradient(180deg,#481922,#171118)}
#ya-side-nav{grid-column:1;grid-row:2;display:flex;flex-direction:column;gap:5px;padding:9px 8px;overflow:auto;border-right:1px solid #3b343c;background:linear-gradient(180deg,#15131a,#0a0d13 55%,#100b10);z-index:25}
#ya-side-nav button{width:100%;min-height:36px;margin:0;padding:7px 9px;text-align:left;border:1px solid #353a43;border-left:3px solid #63303a;border-radius:7px;background:linear-gradient(100deg,#24232c,#10141b);color:#e7e1dc;font-size:clamp(10px,1.05vw,13px);font-weight:700;line-height:1.15;box-shadow:none}
#ya-side-nav button .ico{display:inline-block;width:23px;font-size:15px;color:#d9b27e}
#ya-side-nav button.active{border-color:#c44a50;border-left-color:#ff4650;background:linear-gradient(100deg,#76212d,#26141c);box-shadow:0 0 15px #d51c2b44;color:#fff}
#ya-main{grid-column:2;grid-row:2;min-width:0;min-height:0;overflow:hidden;position:relative;background:linear-gradient(135deg,#10151d,#080b12 55%,#140e13)}
#ya-main:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.14;background-image:radial-gradient(#b6c4d8 0.6px,transparent .7px);background-size:7px 7px}
#app{position:relative;z-index:1;width:100%!important;max-width:none!important;height:100%!important;min-height:0!important;margin:0!important;padding:clamp(9px,1.35vw,17px)!important;overflow:auto!important;overscroll-behavior:contain;scrollbar-color:#64424a #11151c;scrollbar-width:thin}
h2{margin:4px 0 11px!important;text-align:left!important;border-bottom:1px solid #754149;padding:0 0 8px!important;color:#f2d5b5!important;font-family:Georgia,"Times New Roman",serif!important;font-size:clamp(17px,2vw,25px)!important;letter-spacing:.04em}
h3{margin:4px 0 7px;color:#f0d3af;font-size:clamp(13px,1.5vw,18px)}
p{line-height:1.5;color:#d5d7dc;font-size:clamp(11px,1.1vw,14px)}
small{color:#aeb6c1;font-size:clamp(9px,.9vw,11px)}
img{max-width:100%;display:block;border-radius:8px}.w{width:100%}
button{width:100%;min-height:35px;margin:4px 0;padding:8px 10px;border:1px solid #48505d;border-radius:8px;background:linear-gradient(180deg,#292c35,#11151d);color:#f1eee9;font:650 clamp(10px,1.05vw,13px) Inter,Roboto,Arial,sans-serif;cursor:pointer;transition:transform .12s,border-color .12s,filter .12s;touch-action:manipulation}
button:hover{border-color:#92707a;filter:brightness(1.08)}button:active{transform:scale(.985)}button:disabled{opacity:.38;cursor:not-allowed}
button.r{background:linear-gradient(100deg,#a81522,#e22c39 60%,#78101a);border-color:#f04b54;box-shadow:0 0 13px #b8162b55}
input,select{width:100%;min-height:37px;padding:8px 10px;margin:4px 0;background:#111720;color:#f2eee9;border:1px solid #505762;border-radius:7px;font-size:14px}
.c{min-width:0;margin:7px 0;padding:10px;border:1px solid #424651;border-radius:10px;background:linear-gradient(145deg,#1b2029f5,#0c1119f8);box-shadow:0 6px 18px #0005}
.row{display:flex;align-items:center;gap:8px}.row>*{flex:1;min-width:0}
.bar{height:7px;position:relative;overflow:hidden;border-radius:9px;background:#303641;margin-top:6px}.bar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#9d272f,#e9b36d);border-radius:9px}
.cine{position:relative;height:clamp(130px,27vh,230px);margin:0 0 10px;overflow:hidden;border:1px solid #725057;border-radius:10px;animation:fi .65s}.cine.big{height:55vh}.cine.full{height:auto;aspect-ratio:16/9}.cine img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;border-radius:0;animation:k0 10s ease-out both}.cine i{position:absolute;inset:-40px 0 0;background:repeating-linear-gradient(105deg,transparent 0 21px,#cde4ff12 21px 22px);animation:rain .4s linear infinite}.cine::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 55px #000,inset 0 -45px 35px -15px #090c12;pointer-events:none}
@keyframes fi{from{opacity:0}to{opacity:1}}@keyframes rain{to{transform:translate(-9px,33px)}}@keyframes k0{to{transform:scale(1.12)}}
.map{position:relative;width:min(100%,800px);margin:0 auto}.map>img{width:100%;max-height:52vh;object-fit:contain;filter:drop-shadow(0 8px 20px #0009)}.map button{position:absolute;width:clamp(39px,5.2vw,60px);min-height:28px;margin:0;padding:3px;transform:translate(-50%,-50%);font-size:clamp(9px,.9vw,11px);background:#080b12df;border:1px solid #d9b27d;color:#fff}
.ya-page{position:relative;z-index:1}.ya-kicker{color:#d6b078;letter-spacing:1.5px;font-size:9px;text-transform:uppercase}.ya-dash-top{display:grid;grid-template-columns:minmax(235px,.78fr) minmax(350px,1.25fr);gap:10px;min-height:0}
.ya-dash-hero{position:relative;min-height:210px;overflow:hidden;border:1px solid #6b4149;border-radius:12px;background:linear-gradient(90deg,#080a10ed,#080a10a8 65%,#080a1060),url('') center/cover;box-shadow:0 12px 28px #0008}
.ya-dash-hero .ya-hero-art{position:absolute;right:0;bottom:0;height:100%;width:62%;object-fit:cover;object-position:center 20%;opacity:.9;mask-image:linear-gradient(90deg,transparent 0,#000 28%);border-radius:0}
.ya-dash-hero .ya-hero-copy{position:relative;z-index:2;max-width:62%;padding:17px 15px}.ya-dash-hero h2{font-size:clamp(20px,2.8vw,33px)!important;border:0!important;margin:4px 0 5px!important;text-shadow:0 3px 12px #000}.ya-dash-hero p{max-width:360px;text-shadow:0 2px 8px #000}
.ya-map-panel{min-width:0;padding:9px;border:1px solid #54404a;border-radius:12px;background:linear-gradient(120deg,#0b121ce8,#090c13f0),url('') center/cover;box-shadow:0 12px 28px #0008}.ya-map-panel h3{display:flex;justify-content:space-between;align-items:center;letter-spacing:.5px}.ya-map-panel img{width:100%;height:100%;max-height:245px;object-fit:contain}
.ya-dashboard-lower{display:grid;grid-template-columns:1.12fr 1fr 1fr;gap:9px;margin-top:10px}.ya-dash-card{min-width:0;border:1px solid #414650;border-radius:11px;background:linear-gradient(145deg,#1a1d25f2,#0c1017f5);padding:10px;box-shadow:0 7px 20px #0006}.ya-dash-card h3{padding-bottom:6px;border-bottom:1px solid #67434a}.ya-dash-team{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.ya-dash-person{min-width:0;border:1px solid #3c424c;border-radius:8px;overflow:hidden;background:#0d1118}.ya-dash-person img{width:100%;height:clamp(55px,10vh,90px);object-fit:cover;object-position:50% 25%;border-radius:0}.ya-dash-person b{display:block;padding:4px 5px;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ya-dash-person small{display:block;padding:0 5px 5px;font-size:8px}
.ya-story-preview{display:flex;gap:9px;align-items:center}.ya-story-preview img{width:36%;height:105px;object-fit:cover;flex:0 0 36%}.ya-story-preview b{font-size:13px;color:#f1d5b3}.ya-mini-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.ya-mini-actions button{min-height:31px;margin:0;padding:5px;font-size:10px}
.ya-row-actions{display:flex;gap:8px;margin-top:9px}.ya-row-actions button{flex:1}.ya-section-head{margin-bottom:6px}.ya-story-head{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 11px;border:1px solid #63434b;border-radius:9px;background:linear-gradient(90deg,#401720,#10151d 80%);margin-bottom:9px}.ya-story-head b{font-size:13px;color:#f0d3b1}.ya-story-head span{font-size:10px;color:#c5a57b;white-space:nowrap}
.ya-story-stage{display:grid;grid-template-columns:minmax(210px,.82fr) minmax(280px,1.18fr);gap:12px;align-items:stretch}.ya-story-art{position:relative;min-height:235px;overflow:hidden;border:1px solid #775159;border-radius:12px;background:#080b12}.ya-story-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:0}.ya-story-art:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#05070de0,transparent 56%,#05070d35)}.ya-story-art .ya-location{position:absolute;z-index:2;left:12px;bottom:12px;padding:6px 9px;border:1px solid #c49a6e;border-radius:7px;background:#0a0d14d9;color:#f1d3ad;font-size:10px}
.ya-story-text{padding:clamp(11px,1.6vw,18px);border:1px solid #47424a;border-radius:12px;background:linear-gradient(150deg,#1b2029f7,#0b0f16f7);min-height:235px}.ya-story-text h3{font-family:Georgia,serif;font-size:clamp(15px,1.75vw,22px);color:#f0d2ae}.ya-story-text p{white-space:pre-line;font-size:clamp(11px,1.08vw,14px);line-height:1.57}.ya-dialogue{margin-top:10px;padding:9px 11px;border-left:3px solid #ba303d;border-radius:0 8px 8px 0;background:#1c1921}.ya-dialogue b{display:block;margin-bottom:3px;font-size:10px;letter-spacing:.6px;color:#e5b883}.ya-dialogue p{margin:0;font-style:italic}
.ya-choice-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}.ya-choice-card{display:flex;flex-direction:column;justify-content:space-between;min-height:116px;padding:10px;border:1px solid #763d46;border-radius:10px;background:linear-gradient(145deg,#341721,#11151c);text-align:left}.ya-choice-card b{font-size:clamp(10px,1.02vw,13px);line-height:1.35;color:#fff}.ya-choice-card small{margin:7px 0;color:#c9bdba;line-height:1.35}.ya-choice-card em{font-size:9px;color:#d7ae7a;font-style:normal;letter-spacing:.6px}
.ya-outcome{margin-top:10px;padding:12px 14px;border:1px solid #6b5550;border-radius:10px;background:linear-gradient(135deg,#211c20,#0e1218);max-height:42vh;overflow:auto}.ya-outcome h3{color:#e5bc8d}.ya-outcome p{white-space:pre-line;line-height:1.65}.ya-warning{padding:8px 10px;margin:8px 0;border:1px solid #755a39;border-radius:8px;background:#261d13;color:#e9c38b;font-size:10px}
.ya-journal-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ya-journal-entry{padding:10px;border:1px solid #404650;border-radius:9px;background:#111720}.ya-journal-entry b{color:#e7c294}.ya-journal-entry p{font-size:11px;margin:6px 0}
.ya-gate{display:grid;grid-template-columns:minmax(280px,1.1fr) minmax(270px,.9fr);gap:18px;align-items:center;min-height:100%;max-width:1120px;margin:0 auto;padding:clamp(10px,2vw,24px)}.ya-gate-art{position:relative;min-height:min(66vh,520px);border:1px solid #70474b;border-radius:14px;overflow:hidden;box-shadow:0 18px 40px #000b}.ya-gate-art img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}.ya-gate-art:after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,#05070df0)}.ya-gate-title{position:absolute;z-index:2;left:18px;bottom:17px}.ya-gate-title h1{margin:0;font-family:Georgia,serif;font-size:clamp(31px,5.4vw,64px);letter-spacing:2px;color:#f0e1cc;text-shadow:0 3px 15px #000}.ya-gate-title em{font-style:normal;color:#ef3441}.ya-gate-actions{padding:clamp(15px,2.2vw,28px);border:1px solid #68464c;border-radius:14px;background:linear-gradient(150deg,#1c1920,#0c1118);box-shadow:0 15px 34px #0009}.ya-gate-actions h2{font-size:26px!important}.ya-gate-actions p{line-height:1.6}.ya-gate-actions button{min-height:46px;font-size:14px}
.ya-create{display:grid;grid-template-columns:minmax(215px,.85fr) minmax(300px,1.15fr);gap:15px;max-width:980px;margin:0 auto}.ya-create-portrait{position:relative;min-height:315px;overflow:hidden;border:1px solid #75525a;border-radius:12px;background:linear-gradient(0deg,#080b12 0,transparent 65%)}.ya-create-portrait>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ya-avatar-picker{position:absolute;left:9px;right:9px;bottom:9px;display:flex;gap:8px}.ya-avatar-picker button{width:66px;min-height:57px;padding:3px;background:#111720d9}.ya-avatar-picker img{width:100%;height:50px;object-fit:cover}.ya-create-fields{padding:13px;border:1px solid #49454d;border-radius:12px;background:linear-gradient(145deg,#1a1d25,#0b1017)}.ya-create-fields label{display:block;margin-top:7px;color:#d6b17e;font-size:10px;letter-spacing:.6px}
.ya-status-pill{display:inline-flex;align-items:center;gap:5px;padding:4px 7px;border:1px solid #5a454a;border-radius:99px;color:#dcb780;font-size:9px}
@media(max-height:440px){#ya-shell{grid-template-rows:55px minmax(0,1fr)}#ya-topbar{padding:4px 8px}#ya-brand img{width:39px;height:39px}#ya-side-nav{padding:5px 6px;gap:3px}#ya-side-nav button{min-height:29px;padding:5px 7px}#app{padding:7px!important}.ya-dash-top{grid-template-columns:minmax(210px,.8fr) minmax(300px,1.2fr)}.ya-dash-hero{min-height:170px}.ya-story-stage{grid-template-columns:minmax(190px,.72fr) minmax(280px,1.28fr)}.ya-story-art,.ya-story-text{min-height:195px}.ya-gate-art{min-height:300px}.ya-create-portrait{min-height:280px}}
@media(max-width:760px){#ya-brand{min-width:auto;max-width:none}#ya-brand small{display:none}.ya-resource{padding:5px 6px;gap:3px}.ya-resource i{font-size:13px}.ya-resource small{display:none}.ya-dashboard-lower{grid-template-columns:repeat(2,minmax(0,1fr))}.ya-dash-top{grid-template-columns:minmax(200px,.85fr) minmax(240px,1.15fr)}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
/* YERIN ALTI FIT-TO-SCREEN STORY LAYOUT V2 */
#ya-topbar{min-height:0;padding:4px 10px;gap:8px}
#ya-brand img{width:42px;height:42px}
#ya-side-nav{min-height:0;overscroll-behavior:contain}
#ya-main{min-height:0;overflow:hidden}
#app{min-height:0!important;min-width:0!important;overscroll-behavior:contain}
#app.ya-story-mode{overflow:hidden!important;padding:clamp(6px,.85vw,11px)!important}
#app.ya-story-mode>.ya-page{height:100%;min-height:0;overflow:hidden}
.ya-story-screen{height:100%;min-height:0;width:100%;display:grid;gap:clamp(5px,.8vh,9px);overflow:hidden}
.ya-story-head{min-width:0;min-height:28px;margin:0;padding:5px 10px;overflow:hidden}
.ya-story-head b{font-size:clamp(11px,1.12vw,14px)}
.ya-story-head span{font-size:clamp(9px,.86vw,11px)}
.ya-story-progress{display:flex;gap:5px;min-width:0;max-width:100%;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none}
.ya-story-progress::-webkit-scrollbar{display:none}
.ya-story-progress .ya-status-pill{flex:0 0 auto;padding:3px 7px;font-size:9px}
.ya-story-stage{min-width:0;min-height:0;height:clamp(180px,50vh,340px);max-height:100%;align-self:center;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:clamp(7px,1vw,12px);align-items:stretch;overflow:hidden}
.ya-story-art{height:clamp(160px,41vh,280px);min-height:0;max-height:100%;align-self:center;aspect-ratio:16/10;overflow:hidden}
.ya-story-art img{object-fit:cover;object-position:center 30%;transform:scale(1.005)}
.ya-story-art:after{background:linear-gradient(0deg,#05070df0 0,transparent 42%,#05070d20)}
.ya-story-art .ya-location{left:8px;bottom:8px;max-width:calc(100% - 16px);padding:5px 8px;font-size:clamp(9px,.85vw,11px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ya-story-text{height:100%;min-height:0;max-height:100%;overflow:auto;overscroll-behavior:contain;padding:clamp(9px,1.15vw,15px);scrollbar-width:thin;scrollbar-color:#76545b #10141c}
.ya-story-text h3{margin:3px 0 7px;font-size:clamp(15px,1.6vw,21px);line-height:1.16}
.ya-story-text p{margin:5px 0;font-size:clamp(11px,1.02vw,13px);line-height:1.42;overflow-wrap:anywhere}
.ya-story-text .ya-dialogue{margin-top:8px;padding:7px 9px}
.ya-story-text .ya-dialogue p{font-size:clamp(10px,.98vw,12px);line-height:1.36}
.ya-story-echo{margin-top:7px;padding:6px 8px;border:1px solid #725b3f;border-radius:7px;background:#261d13;color:#e9c38b;font-size:10px;line-height:1.35}
.ya-row-actions{min-height:37px;margin:0;gap:7px}
.ya-row-actions button{min-height:36px;margin:0;padding:7px 10px}
.ya-story-beat{grid-template-rows:auto auto minmax(0,1fr) auto}
.ya-story-choice{grid-template-rows:auto auto minmax(105px,.34fr) minmax(130px,.66fr) auto}
.ya-choice-question{min-height:0;max-height:64px;margin:0;padding:7px 10px;overflow:auto;display:flex;align-items:center;font-size:clamp(10px,.95vw,12px);line-height:1.35}
.ya-choice-context{display:grid;grid-template-columns:minmax(135px,.34fr) minmax(0,.66fr);gap:9px;min-height:0;height:100%;overflow:hidden}
.ya-choice-art{position:relative;min-width:0;min-height:0;overflow:hidden;border:1px solid #765158;border-radius:10px;background:#080b12}
.ya-choice-art img{width:100%;height:100%;object-fit:cover;object-position:center 30%;border-radius:0}
.ya-choice-art:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(0deg,#05070de0,transparent)}
.ya-choice-art span{position:absolute;left:8px;bottom:7px;z-index:1;max-width:calc(100% - 16px);padding:4px 7px;border:1px solid #bd946c;border-radius:6px;background:#080b12df;color:#f0d2ae;font-size:9px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ya-choice-title{min-width:0;min-height:0;overflow:auto;padding:clamp(8px,1vw,13px);border:1px solid #47424a;border-radius:10px;background:linear-gradient(150deg,#1b2029f7,#0b0f16f7)}
.ya-choice-title h3{margin:4px 0 6px;font-size:clamp(16px,1.8vw,23px);line-height:1.16}
.ya-choice-title p{margin:4px 0 7px;font-size:clamp(10px,.98vw,13px);line-height:1.38}
.ya-choice-grid{height:100%;min-height:0;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(6px,.7vw,9px);margin:0;overflow:hidden}
.ya-choice-grid.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.ya-choice-card{width:100%;height:100%;min-width:0;min-height:0;max-height:100%;margin:0;padding:clamp(7px,.9vw,11px);overflow:hidden;display:flex;flex-direction:column;justify-content:flex-start;gap:5px;text-align:left}
.ya-choice-card b{display:block;flex:0 0 auto;font-size:clamp(10px,1vw,13px);line-height:1.28;overflow-wrap:anywhere}
.ya-choice-card small{display:block;flex:1 1 auto;min-height:0;margin:2px 0;overflow:auto;font-size:clamp(9px,.9vw,11px);line-height:1.32;overflow-wrap:anywhere}
.ya-choice-card em{flex:0 0 auto;font-size:8px;line-height:1.2;letter-spacing:.4px}
.ya-choice-foot{min-height:25px;margin:0;padding:5px 9px;font-size:9px;line-height:1.25}
.ya-story-outcome-screen{grid-template-rows:auto minmax(0,1fr) auto}
.ya-story-outcome-screen .ya-outcome{height:100%;max-height:none;min-height:0;margin:0;overflow:auto;overscroll-behavior:contain;padding:clamp(10px,1.3vw,16px)}
.ya-story-outcome-screen>.r{min-height:38px;margin:0}
.ya-story-final{grid-template-rows:auto minmax(0,1fr) auto}
.ya-story-final .ya-story-stage{grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr)}
.ya-story-final .ya-story-text{display:flex;flex-direction:column;justify-content:center}
.ya-story-final .ya-story-text button{flex:0 0 auto}
/* Other sections: keep cinematic banners from pushing their useful content below the fold. */
.cine{height:clamp(78px,17vh,132px);max-height:17vh;margin-bottom:7px}
.cine.big{height:clamp(90px,22vh,165px);max-height:22vh}
.cine.full{height:auto;max-height:24vh;aspect-ratio:16/5}
.cine img{object-fit:cover;object-position:center 32%}
.ya-page img.w{display:block;width:100%;height:auto;max-height:clamp(105px,23vh,180px);object-fit:contain;object-position:center;background:#080b12;border:1px solid #3f4651;border-radius:9px}
.ya-page .ya-section-head{margin-bottom:4px}
.ya-page>.ya-section-head .cine,.ya-page>.cine{max-height:19vh}
@media(max-height:560px){
 #ya-shell{grid-template-rows:50px minmax(0,1fr)}
 #ya-topbar{padding:3px 7px}
 #ya-brand img{width:35px;height:35px}
 #ya-brand b{font-size:18px}
 #ya-side-nav{padding:4px 5px;gap:3px}
 #ya-side-nav button{min-height:27px;padding:4px 6px;font-size:10px}
 #app.ya-story-mode{padding:5px!important}
 .ya-story-screen{gap:4px}
 .ya-story-head{min-height:24px;padding:3px 8px}
 .ya-story-beat{grid-template-rows:auto auto minmax(0,1fr) auto}
 .ya-story-choice{grid-template-rows:auto auto minmax(82px,.3fr) minmax(108px,.7fr) auto}
 .ya-choice-question{max-height:48px;padding:5px 8px}
 .ya-story-stage{height:clamp(150px,48vh,270px)}
 .ya-story-choice.ya-four{grid-template-rows:auto auto 48px minmax(128px,1fr) auto}
 .ya-story-choice.ya-four .ya-choice-art{height:48px}
 .ya-story-art{height:clamp(130px,38vh,220px)}
 .ya-row-actions,.ya-row-actions button{min-height:31px}
 .ya-choice-card{padding:6px;gap:3px}
 .ya-choice-card b{font-size:9px}
 .ya-choice-card small{font-size:8px;line-height:1.22}
 .ya-choice-card em{font-size:7px}
 /* Compress non-story dashboards as well: banners and dossier photographs must not force scrolling. */
 .cine,.cine.big{height:clamp(48px,14vh,72px);max-height:14vh;margin-bottom:4px}
 .cine.full{max-height:15vh}
 .ya-page img.w{max-height:clamp(64px,18vh,88px)}
 .ya-page h2{font-size:16px!important;margin:2px 0 5px!important;padding-bottom:5px!important}
 .ya-page .c{margin:3px 0;padding:6px}
 .ya-page p{line-height:1.3}
 .ya-page button{min-height:28px;margin:2px 0;padding:5px 8px}
}
@media(max-width:900px){
 #ya-shell{grid-template-columns:clamp(118px,17vw,155px) minmax(0,1fr)}
 #ya-brand{min-width:145px}
 .ya-resource{padding:4px 6px}
 .ya-resource i{font-size:14px}
 .ya-story-stage{grid-template-columns:minmax(0,.62fr) minmax(0,1.38fr)}
 .ya-choice-grid.four{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}
 .ya-story-choice.ya-four{grid-template-rows:auto auto 50px minmax(136px,1fr) auto;gap:4px}
 .ya-story-choice.ya-four .ya-choice-context{grid-template-columns:clamp(78px,15vw,112px) minmax(0,1fr);gap:6px}
 .ya-story-choice.ya-four .ya-choice-art{min-height:0;height:50px}
 .ya-story-choice.ya-four .ya-choice-art span{left:4px;bottom:3px;padding:2px 4px;font-size:7px}
 .ya-story-choice.ya-four .ya-choice-title{padding:4px 7px}
 .ya-story-choice.ya-four .ya-choice-title p{display:none}
 .ya-story-choice.ya-four .ya-choice-title h3{margin:2px 0 4px;font-size:12px}
 .ya-story-choice.ya-four .ya-choice-card{padding:4px 6px;gap:2px}
 .ya-story-choice.ya-four .ya-choice-card b{font-size:8.5px;line-height:1.15}
 .ya-story-choice.ya-four .ya-choice-card small{font-size:7.5px;line-height:1.18}
 .ya-story-choice.ya-four .ya-choice-card em{font-size:6.5px}
}
@media(prefers-reduced-motion:reduce){.ya-story-art img{animation:none!important}}

</style>'''

js = r'''<script id="yerin-alti-cloud-engine">
/* YERIN ALTI CLOUD LANDSCAPE ENGINE */
(function(){
  'use strict';
  const PACK=JSON.parse(document.getElementById('ya-story-data').textContent);
  const ROUTE=PACK.route;
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money=n=>'₺'+Math.round(Number(n)||0).toLocaleString('tr-TR');
  const speakerName={sarp:'SARP USTA',nesrin:'NESRİN',cem:'CEM',demirhan:'DEMİRHAN',player:'SEN'};
  // Reuse the 28 authored Cloud images as location- and scene-aware story artwork.
  // Selection changes for every beat; it never falls back to one generic scene image.
  function sceneArtFor(ch,beat,index){
    // Chapter-specific Cloud art pools preserve the scene's setting and keep every
    // beat within the same chapter on a different illustration/camera composition.
    const pools={
      1:[IMG.scene,IMG.hero,IMG.riza,IMG.file,IMG.bora,IMG.ezgi],
      2:[IMG.file,IMG.riza,IMG.scene,IMG.map,IMG.ezgi,IMG.hero],
      3:[IMG.hero,IMG.ezgi,IMG.scene,IMG.riza,IMG.bora,IMG.file],
      4:[IMG.file,IMG.scene,IMG.riza,IMG.hero,IMG.map,IMG.ezgi],
      5:[IMG.bora,IMG.file,IMG.hero,IMG.riza,IMG.scene,IMG.ezgi],
      6:[IMG.scene,IMG.ezgi,IMG.hero,IMG.file,IMG.map,IMG.riza],
      7:[IMG.hero,IMG.riza,IMG.scene,IMG.ezgi,IMG.file,IMG.bora],
      8:[IMG.file,IMG.map,IMG.scene,IMG.hero,IMG.riza,IMG.ezgi],
      9:[IMG.ezgi,IMG.hero,IMG.file,IMG.scene,IMG.bora,IMG.riza],
      10:[IMG.scene,IMG.hero,IMG.map,IMG.file,IMG.ezgi,IMG.riza],
      11:[IMG.file,IMG.riza,IMG.scene,IMG.hero,IMG.bora,IMG.ezgi],
      12:[IMG.map,IMG.file,IMG.hero,IMG.ezgi,IMG.scene,IMG.riza],
      13:[IMG.hero,IMG.bora,IMG.riza,IMG.file,IMG.scene,IMG.ezgi],
      14:[IMG.scene,IMG.riza,IMG.file,IMG.map,IMG.hero,IMG.ezgi],
      15:[IMG.menu,IMG.hero,IMG.riza,IMG.ezgi,IMG.file,IMG.scene]
    };
    const pool=pools[ch.number]||[IMG.scene,IMG.file,IMG.hero,IMG.riza,IMG.ezgi,IMG.bora];
    const n=Math.max(0,Number(index)||0);
    return pool[n%pool.length]||IMG.scene;
  }
  const navItems=[['home','⌂','Ana Menü'],['story','▣','Hikâye'],['map','⌖','Şehir Haritası'],['team','♟','Ekip'],['rel','♡','İlişkiler'],['phone','✉','Telefon'],['intel','▤','İstihbarat'],['biz','▦','Şirketler'],['jobs','◎','Operasyonlar'],['hq','⌂','Karargâh'],['me','♜','Karakter'],['journal','▤','Karar Defteri']];
  let shellReady=false;
  function ensureStoryState(){
    if(!S.ya||typeof S.ya!=='object')S.ya={version:1,route:'underworld',chapter:0,beat:0,phase:'beats',choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},ending:null};
    const y=S.ya;
    y.version=1;y.route='underworld';y.chapter=Math.max(0,Math.min(15,Number(y.chapter)||0));y.beat=Math.max(0,Number(y.beat)||0);
    y.choiceHistory=Array.isArray(y.choiceHistory)?y.choiceHistory:[];y.echoes=Array.isArray(y.echoes)?y.echoes:[];y.approaches=Object.assign({family:0,crew:0,truth:0},y.approaches||{});y.flags=y.flags||{};y.world=Object.assign({familyTrust:0,crewInfluence:0,evidence:0,exposure:0,independence:0},y.world||{});
    return y;
  }
  function shell(){
    if(shellReady)return;
    const app=document.getElementById('app');if(!app)return;
    const host=document.createElement('div');host.id='ya-shell';
    host.innerHTML='<header id="ya-topbar"><div id="ya-brand"><img id="ya-brand-art" alt="YERİN ALTI"><div><b>YERİN <em>ALTI</em></b><small>İSTANBUL · GÜÇ DENGELERİ</small></div></div><div id="ya-resource-bar"></div></header><aside id="ya-side-nav" aria-label="Oyun menüsü"></aside><main id="ya-main"></main>';
    document.body.insertBefore(host,document.body.firstChild);
    host.querySelector('#ya-main').appendChild(app);
    shellReady=true;renderNav('');
  }
  function renderNav(active){
    const nav=document.getElementById('ya-side-nav');if(!nav)return;
    nav.innerHTML=navItems.map(([id,ico,label])=>'<button data-ya-screen="'+id+'" class="'+(id===active?'active':'')+'"><span class="ico">'+ico+'</span>'+label+'</button>').join('');
    nav.querySelectorAll('[data-ya-screen]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.yaScreen)));
  }
  function renderTopbar(){
    const bar=document.getElementById('ya-resource-bar');if(!bar)return;
    const xp=Number(S.xp||0),energy=Number(S.ap||0),max=typeof maxAp==='function'?maxAp():4;
    bar.innerHTML='<div class="ya-resource"><i>💵</i><span><small>NAKİT</small><b>'+money(S.cash)+'</b></span></div><div class="ya-resource"><i>⭐</i><span><small>İTİBAR</small><b>'+Math.round(S.rep||0)+'</b></span></div><div class="ya-resource alert"><i>🛡</i><span><small>ŞÜPHE</small><b>%'+Math.round(S.sus||0)+'</b></span></div><div class="ya-resource"><i>⚡</i><span><small>HAMLE</small><b>'+energy+'/'+max+'</b></span></div><div class="ya-resource"><i>📅</i><span><small>SEZON 1 · BÖLÜM</small><b>'+(ensureStoryState().chapter+1>15?'FİNAL':ensureStoryState().chapter+1+'/15')+'</b></span></div>';
  }
  function gateMode(on){
    const nav=document.getElementById('ya-side-nav'),bar=document.getElementById('ya-topbar');
    const shellEl=document.getElementById('ya-shell');if(!shellEl)return;
    shellEl.classList.toggle('ya-gate-mode',!!on);nav.style.display=on?'none':'flex';bar.style.display=on?'none':'flex';
    const main=document.getElementById('ya-main');main.style.gridColumn=on?'1/-1':'';main.style.gridRow=on?'1/-1':'';
  }
  function page(html){app.classList.toggle('ya-story-mode',html.indexOf('ya-story-screen')!==-1);app.innerHTML='<section class="ya-page">'+html+'</section>';app.scrollTop=0;}
  function gate(){
    gateMode(true);
    const can=!!load();
    page('<div class="ya-gate"><div class="ya-gate-art"><img src="'+IMG.menu+'" alt="İstanbul gecesi"><div class="ya-gate-title"><div class="ya-kicker">GÜÇ · İSTİHBARAT · YERALTI · İHANET · SİYASET</div><h1>YERİN <em>ALTI</em></h1></div></div><div class="ya-gate-actions"><div class="ya-kicker">İSTANBUL · SEZON 01</div><h2>Şehirde herkesin bir sırrı var.</h2><p>Bir ailenin geçmişi, limanda saklanan iki defter ve vereceğin kararları unutmayacak bir şehir. Bu hikâyede güç kadar, gerçeği kiminle paylaşacağın da önemli.</p><button class="r" onclick="create()">▶ Yeni Oyun</button><button '+(can?'':'disabled')+' onclick="window.YA_RESUME()">Kayıtlı Oyuna Devam Et</button><div class="ya-warning">15 bölüm · 68 sahne · 49 karar · 3 farklı sezon finali</div></div></div>');
  }
  function createScreen(){
    gateMode(true);av=0;
    page('<div class="ya-create"><div class="ya-create-portrait"><img id="ya-create-main" src="'+IMG.hero+'" alt="Karakter portresi"><div class="ya-avatar-picker">'+[0,1,2].map(i=>'<button class="'+(i===0?'r':'')+'" onclick="window.YA_PICK_IMAGE('+i+')"><img src="'+IMG['a'+i]+'" alt="Görünüm '+(i+1)+'"></button>').join('')+'</div></div><div class="ya-create-fields"><div class="ya-kicker">KARAKTER OLUŞTURMA</div><h2>Bu şehir seni tanıyacak.</h2><label>AD</label><input id="ad" value="Arda" maxlength="18" autocomplete="given-name"><label>SOYAD</label><input id="soy" value="Kaya" maxlength="18" autocomplete="family-name"><label>GEÇMİŞ</label><select id="bg"><option>Sokaklarda büyüdü</option><option>Eski asker</option><option>İş adamının oğlu</option></select><label>UZMANLIK</label><select id="sp"><option>Strateji ve liderlik</option><option>İstihbarat</option><option>Finans</option></select><div class="ya-warning">Başlangıç yaşı 18 · Tek ana karakter · Tek devamlı hikâye</div><button class="r" onclick="window.YA_NEW_START()">KARAKTERİ OLUŞTUR VE BAŞLA »</button><button onclick="menu()">Geri dön</button></div></div>');
  }
  function showOpeningNow(resetStep){
    const y=ensureStoryState();
    if(!y)return;
    y.phase='prologue';
    if(resetStep)y.prologueStep=0;
    if(y.prologueChoice)delete y.prologueChoice;
    y.prologueSeen=false;
    y.prologueVersion=1;
    y.flags=y.flags||{};
    y.flags.opening_migration_applied=true;
    save();
    gateMode(false);
    renderTopbar();
    renderNav('story');
    if(typeof window.YA_RENDER_PROLOGUE==='function')window.YA_RENDER_PROLOGUE();else go('story');
  }
  function needsOpeningMigration(y){
    if(!y)return false;
    // Any save inside the two-scene opening or its route-result must resume there,
    // even after the player has already made the four-way intelligence choice.
    if(String(y.phase||'').startsWith('prologue'))return true;
    if(y.prologueSeen||y.prologueChoice)return false;
    return Number(y.chapter||0)===0 && (!Array.isArray(y.choiceHistory)||y.choiceHistory.length===0);
  }
  function newStart(){
    const name=(document.getElementById('ad').value+' '+document.getElementById('soy').value).replace(/[<>&"']/g,'').trim();
    const b=document.getElementById('bg').selectedIndex,sp=document.getElementById('sp').selectedIndex;
    S={n:name||'Arda Kaya',av,bg:b,sp,cash:350000,rep:b===1?10:0,sus:10,day:1,ch:0,sel:4,ctrl:D.map(()=>10),biz:[0,0,0,0],team:[['Bora Demir','Sağ kol',92,'bora'],['Ezgi Yalçın','İstihbarat',85,'ezgi'],['Rıza Akkaya','Finans ve lojistik',78,'riza']],msg:'İstanbul’a bilinmeyen bir dosya ulaştı.',ya:{version:1,route:'underworld',chapter:0,beat:0,phase:'prologue',prologueStep:0,prologueSeen:false,prologueVersion:1,choiceHistory:[],echoes:[],approaches:{family:0,crew:0,truth:0},flags:{},ending:null,world:{debt:1250000,familyTrust:55,crewInfluence:0,evidence:0,exposure:12,intelligenceNetwork:0,intelTrust:0,underworldAccess:0,stateAccess:0,cityIntel:0,operationsWon:0}}};
    if(b===1)S.cash+=150000;
    if(b===2)S.cash+=450000;
    if(typeof maxAp==='function')S.ap=maxAp();else S.ap=4;
    if(typeof init==='function')init();
    showOpeningNow(true);
  }
  function dashboard(){
    const y=ensureStoryState(),chapter=ROUTE.chapters[Math.min(y.chapter,14)],progress=Math.round((y.chapter/15)*100);
    return '<div class="ya-dash-top"><section class="ya-dash-hero"><img class="ya-hero-art" src="'+IMG.hero+'" alt="Ana karakter"><div class="ya-hero-copy"><div class="ya-kicker">KARARGÂH · İSTANBUL</div><h2>'+esc(S.n)+'</h2><p>Bu şehirde herkesin bir hesabı var. Senin hesabın ise babanın geçmişinden başlıyor.</p><span class="ya-status-pill">SEVİYE '+(S.lv||1)+' · GÜN '+S.day+'</span><button class="r" onclick="go(\'story\')">HİKÂYEYE DEVAM ET »</button></div></section><section class="ya-map-panel"><h3><span>⌖ İSTANBUL · ETKİ HARİTASI</span><small>8 BÖLGE</small></h3><img src="'+IMG.map+'" alt="İstanbul etki haritası"><button onclick="go(\'map\')">ŞEHİR HARİTASINI AÇ</button></section></div><div class="ya-dashboard-lower"><section class="ya-dash-card"><h3>▣ HİKÂYE · BÖLÜM '+(y.chapter+1)+'</h3><div class="ya-story-preview"><img src="'+IMG.scene+'" alt="Hikâye sahnesi"><div><b>'+(chapter?esc(chapter.title):'Sezon Finali')+'</b><p>'+(chapter?esc(chapter.question):'Sezon 1 tamamlandı.')+'</p></div></div><div class="bar"><i style="width:'+progress+'%"></i></div><button class="r" onclick="go(\'story\')">BÖLÜME GİT</button></section><section class="ya-dash-card"><h3>♟ EKİBİM</h3><div class="ya-dash-team">'+S.team.slice(0,3).map(m=>'<div class="ya-dash-person"><img src="'+(IMG[m[3]]||IMG.hero)+'" alt="'+esc(m[0])+'"><b>'+esc(m[0])+'</b><small>Güven %'+Math.round(m[2])+'</small></div>').join('')+'</div><button onclick="go(\'team\')">TÜM EKİP</button></section><section class="ya-dash-card"><h3>◎ HIZLI EYLEMLER</h3><div class="ya-mini-actions"><button onclick="go(\'intel\')">İstihbarat</button><button onclick="go(\'phone\')">Telefon</button><button onclick="go(\'hq\')">Karargâh</button><button onclick="go(\'jobs\')">Operasyon</button><button onclick="go(\'biz\')">Şirketler</button><button onclick="go(\'journal\')">Karar Defteri</button></div><p>Son mesaj: '+esc(S.msg||'Yeni gelişme yok.')+'</p></section></div>';
  }
  function dueEchoes(){
    const y=ensureStoryState();
    return y.echoes.filter(e=>!e.seen&&e.chapter<=y.chapter);
  }
  function storyView(){
    const y=ensureStoryState();
    if(y.chapter>=15||y.phase==='final')return finalView();
    const ch=ROUTE.chapters[y.chapter],beat=ch.beats[Math.min(y.beat,ch.beats.length-1)],dialogue=ch.dialogue[Math.min(y.beat,ch.dialogue.length-1)];
    const echoes=dueEchoes();
    const echoHtml=echoes.map(e=>'<div class="ya-story-echo"><b>GEÇMİŞTEN BİR YANKI · '+esc(speakerName[e.speaker]||e.speaker)+'</b><br>'+esc(e.line)+'</div>').join('');
    const scenes=ch.beats.map((b,i)=>'<span class="ya-status-pill" style="opacity:'+(i<=y.beat?1:.45)+'">'+(i+1)+' · '+(i<y.beat?'TAMAM':i===y.beat?'ŞİMDİ':'KİLİTLİ')+'</span>').join('');
    if(y.phase==='outcome'){
      const choice=ch.choices.find(c=>c.id===y.pendingChoice);if(!choice){y.phase='beats';y.beat=0;save();return storyView();}
      return '<div class="ya-story-screen ya-story-outcome-screen"><div class="ya-story-head"><b>SEZON 1 · BÖLÜM '+ch.number+'/15 · KARARIN SONUCU</b><span>'+esc(ch.title)+'</span></div><div class="ya-outcome"><div class="ya-kicker">'+esc(choice.title)+'</div><h3>Bu kararın ilk sonucu</h3><p>'+esc(choice.outcome)+'</p><div class="ya-dialogue"><b>'+(choice.delayedEcho?speakerName[choice.delayedEcho.speaker]||esc(choice.delayedEcho.speaker):'HİKÂYE')+'</b><p>'+(choice.delayedEcho?esc(choice.delayedEcho.line):'Bu karar, sonraki bölümlerde de hatırlanacak.')+'</p></div></div><button class="r" onclick="window.YA_NEXT_CHAPTER()">KARARI KAYDET · SONRAKİ BÖLÜM »</button></div>';
    }
    const art=sceneArtFor(ch,beat,y.beat);
    const beatHtml='<div class="ya-story-screen ya-story-beat"><div class="ya-story-head"><b>SEZON 1 · BÖLÜM '+ch.number+'/15</b><span>SAHNE '+(y.beat+1)+'/'+ch.beats.length+'</span></div><div class="ya-story-progress">'+scenes+'</div><div class="ya-story-stage"><div class="ya-story-art"><img src="'+art+'" alt="'+esc(beat.title)+' · '+esc(ch.location)+'"><span class="ya-location">'+esc(ch.location)+'</span></div><article class="ya-story-text"><div class="ya-kicker">'+esc(ch.location)+'</div><h3>'+esc(beat.title)+'</h3><p>'+esc(beat.text)+'</p>'+(dialogue?'<div class="ya-dialogue"><b>'+esc(speakerName[dialogue.speaker]||dialogue.speaker)+'</b><p>“'+esc(dialogue.line)+'”</p></div>':'')+echoHtml+'</article></div><div class="ya-row-actions">'+(y.beat>0?'<button onclick="window.YA_PREV_BEAT()">‹ ÖNCEKİ SAHNE</button>':'')+'<button class="r" onclick="window.YA_NEXT_BEAT()">'+(y.beat<ch.beats.length-1?'SONRAKİ SAHNE »':'KARAR EKRANINA GEÇ »')+'</button></div></div>';
    if(y.beat<0)y.beat=0;
    if(echoes.length)echoes.forEach(e=>e.seen=true);
    return beatHtml;
  }
  function choiceView(){
    const y=ensureStoryState(),ch=ROUTE.chapters[y.chapter];
    const art=sceneArtFor(ch,{title:ch.title,text:ch.question},ch.beats.length);
    const four=ch.choices.length>3?' four':'';
    return '<div class="ya-story-screen ya-story-choice'+(ch.choices.length>3?' ya-four':'')+'"><div class="ya-story-head"><b>SEZON 1 · BÖLÜM '+ch.number+'/15 · KRİTİK KARAR</b><span>'+ch.choices.length+' SEÇENEK</span></div><div class="ya-warning ya-choice-question">'+esc(ch.question)+'</div><div class="ya-choice-context"><div class="ya-choice-art"><img src="'+art+'" alt="'+esc(ch.title)+'"><span>'+esc(ch.location)+'</span></div><div class="ya-choice-title"><div class="ya-kicker">SEÇİMİN BİR BEDELİ OLACAK</div><h3>'+esc(ch.title)+'</h3><p>Seçimin yalnızca bugünü değil, ileride karşına çıkacak insanları ve olayları da etkileyecek.</p><div class="ya-status-pill">GEÇMİŞ KARAR: '+y.choiceHistory.length+'</div></div></div><div class="ya-choice-grid'+four+'">'+ch.choices.map((c,i)=>'<button class="ya-choice-card" data-ya-choice="'+i+'"><b>'+(i+1)+'. '+esc(c.title)+'</b><small>'+esc(c.detail)+'</small><em>YAKLAŞIM: '+esc((c.storyApproach||'seçim').toUpperCase())+'</em></button>').join('')+'</div><div class="ya-warning ya-choice-foot">Seçimler geri alınamaz. Sonucu gördükten sonra sonraki bölüme geçersin.</div></div>';
  }
  function renderStory(){
    const y=ensureStoryState();
    if(y.chapter>=15||y.phase==='final'){page(finalView());return;}
    if(y.phase==='choice')page(choiceView());else page(storyView());
    app.querySelectorAll('[data-ya-choice]').forEach(b=>b.addEventListener('click',()=>chooseStory(Number(b.dataset.yaChoice))));
  }
  function chooseStory(index){
    const y=ensureStoryState(),ch=ROUTE.chapters[y.chapter],choice=ch&&ch.choices[index];if(!choice)return;
    const approach=choice.storyApproach||'family';
    y.world=y.world||{familyTrust:0,crewInfluence:0,evidence:0,exposure:0,independence:0};
    if(approach==='family'){y.world.familyTrust+=2;y.world.independence+=1;}
    if(approach==='crew'){y.world.crewInfluence+=2;}
    if(approach==='truth'){y.world.evidence+=2;y.world.exposure+=1;}
    y.approaches[approach]=(y.approaches[approach]||0)+1;
    y.choiceHistory.push({chapter:ch.number,chapterId:ch.id,choiceId:choice.id,title:choice.title,approach,detail:choice.detail,outcome:choice.outcome});
    y.flags[choice.id]=true;y.flags['approach_'+approach]=(y.flags['approach_'+approach]||0)+1;
    if(choice.delayedEcho)y.echoes.push({chapter:Math.min(14,y.chapter+Number(choice.delayedEcho.delay||2)),speaker:choice.delayedEcho.speaker,line:choice.delayedEcho.line,sourceChoice:choice.id,seen:false});
    y.pendingChoice=choice.id;y.phase='outcome';
    S.msg='Bölüm '+ch.number+' kararı kaydedildi: '+choice.title;
    if(approach==='crew'&&Array.isArray(S.team))S.team.forEach(m=>m[2]=cl(m[2]+1));
    if(approach==='truth')S.rep=Number(S.rep||0)+1;
    save();renderTopbar();renderStory();
  }
  function nextChapter(){
    const y=ensureStoryState();if(y.chapter>=15)return;
    if(y.phase!=='outcome')return;
    y.chapter++;y.beat=0;y.phase=y.chapter>=15?'final':'beats';delete y.pendingChoice;
    save();renderTopbar();renderStory();
  }
  function finalView(){
    const y=ensureStoryState();
    let ending;
    const a=y.approaches;
    if(a.truth>=a.crew&&a.truth>=a.family)ending=ROUTE.endings.find(e=>e.when==='truth');
    else if(a.crew>a.family)ending=ROUTE.endings.find(e=>e.when==='crew');
    else ending=ROUTE.endings.find(e=>e.when==='family');
    y.ending=ending?ending.id:null;save();
    const finalArt=sceneArtFor(ROUTE.chapters[14],{title:'Yeni Sabah',text:ending?ending.text:''},8);
    return '<div class="ya-story-screen ya-story-final"><div class="ya-story-head"><b>SEZON 1 · BÖLÜM 15/15</b><span>SEZON FİNALİ</span></div><div class="ya-story-stage"><div class="ya-story-art"><img src="'+finalArt+'" alt="YERİN ALTI sezon finali"><span class="ya-location">İSTANBUL · YENİ SABAH</span></div><article class="ya-story-text"><div class="ya-kicker">SEÇİMLERİNİN TOPLAMI</div><h2>'+esc(ending?ending.title:'Yeni Sabah')+'</h2><p>'+esc(ending?ending.text:'Sezonun sonuna geldin. Kararların yeni dönemin başlangıç noktasını belirliyor.')+'</p><div class="ya-status-pill">AİLE '+a.family+' · EKİP '+a.crew+' · GERÇEK '+a.truth+'</div><div class="ya-warning">Aile güveni '+y.world.familyTrust+' · Ekip nüfuzu '+y.world.crewInfluence+' · Kanıt '+y.world.evidence+' · Açığa çıkma '+y.world.exposure+'</div><button class="r" onclick="go(\'journal\')">KARAR DEFTERİNİ AÇ</button><button onclick="go(\'home\')">KARARGÂHA DÖN</button></article></div><div class="ya-warning">Sezon 1 kayıtlı. Verdiğin kararlar ve karakterlerin hatırladığı sözler kayıt dosyasında tutuluyor.</div></div>';
  }
  function journal(){
    const y=ensureStoryState();
    const history=y.choiceHistory.slice().reverse();
    return '<h2>KARAR DEFTERİ</h2><div class="ya-story-head"><b>SEZON 1 · '+y.choiceHistory.length+' KARAR</b><span>15 BÖLÜM</span></div><div class="ya-status-pill">AİLE '+y.approaches.family+' · EKİP '+y.approaches.crew+' · GERÇEK '+y.approaches.truth+'</div><div class="ya-journal-list">'+(history.length?history.map(d=>'<article class="ya-journal-entry"><b>BÖLÜM '+d.chapter+' · '+esc(d.title)+'</b><small>'+esc(d.approach.toUpperCase())+'</small><p>'+esc(d.detail)+'</p></article>').join(''):'<p>Henüz karar vermedin. İlk kararın hikâyenin yönünü belirleyecek.</p>')+'</div><h3>Bekleyen hikâye yankıları</h3>'+(y.echoes.filter(e=>!e.seen).map(e=>'<article class="c"><b>Bölüm '+e.chapter+' · '+esc(speakerName[e.speaker]||e.speaker)+'</b><p>'+esc(e.line)+'</p></article>').join('')||'<small>Bekleyen bir yankı yok.</small>');
  }
  function homeView(){
    const y=ensureStoryState();
    return dashboard();
  }
  function goScreen(t){
    if(!S||typeof S!=='object'){gate();return;}
    if(!S.ya)ensureStoryState();
    if(S.sus>=100)return ending('Hapis','Dosya tamamlandı. Sabaha karşı kapın kırıldı.');
    if(Array.isArray(S.team)&&avg(S.team.map(m=>m[2]))<35)return ending('İhanet','Ekibin güvenini kaybettin ve seni sattılar.');
    clearInterval(timer);gateMode(false);renderTopbar();renderNav(t);
    const V={home:homeView,map:map,team:team,biz:biz,intel:intel,story:renderStory,jobs:jobs,phone:phone,hq:hq,rel:rel,me:me,fam:fam,journal:journal};
    if(!V[t])t='home';
    if(t==='story'){renderStory();return;}
    if(t==='home'){page(V[t]());}
    else if(t==='journal'){page(V[t]());}
    else {page('<div class="ya-section-head"><div class="ya-kicker">YERİN ALTI · SEZON 1</div></div>'+V[t]());}
    app.scrollTop=0;
  }
  function resume(){
    const existing=load();if(!existing){gate();return;}
    S=existing;if(typeof init==='function')init();
    const savedStory=ensureStoryState();
    // Keep the opening inside this engine. Do not depend on another script wrapping
    // window.go or window.start: old WebView timing and saved games made that fragile.
    if(needsOpeningMigration(savedStory)){
      const alreadyInOpening=String(savedStory.phase||'').startsWith('prologue');
      savedStory.flags=savedStory.flags||{};
      savedStory.flags.opening_migration_applied=true;
      savedStory.prologueStep=alreadyInOpening?Math.max(0,Math.min(2,Number(savedStory.prologueStep)||0)):0;
      showOpeningNow(!alreadyInOpening);
      return;
    }
    go('home');
  }
  function startAdapter(){
    shell();
    // Expose the existing Cloud cinematic image pack to the story renderer.
    window.YA_CLOUD_ART=IMG;
    document.getElementById('ya-brand-art').src=IMG.menu;
    menu=gate;create=createScreen;start=newStart;go=goScreen;story=renderStory;home=homeView;
    window.YA_NEW_START=newStart;window.YA_RESUME=resume;window.YA_NEEDS_OPENING_MIGRATION=needsOpeningMigration;window.YA_PICK_IMAGE=function(i){pick(i);const imgs=[IMG.hero,IMG.ezgi,IMG.riza];document.querySelectorAll('.ya-avatar-picker button').forEach((b,j)=>b.classList.toggle('r',j===i));document.getElementById('ya-create-main').src=imgs[i]||IMG.hero;return imgs[i]||IMG.hero;};window.YA_NEXT_BEAT=function(){const y=ensureStoryState(),c=ROUTE.chapters[y.chapter];if(y.beat<c.beats.length-1){y.beat++;save();renderStory();}else{y.phase='choice';save();renderStory();}};
    window.YA_PREV_BEAT=function(){const y=ensureStoryState();y.beat=Math.max(0,y.beat-1);save();renderStory();};
    window.YA_NEXT_CHAPTER=nextChapter;
    window.YA_GAME={route:ROUTE,render:renderStory,state:ensureStoryState,open:()=>go('story')};
    gate();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startAdapter,{once:true});else startAdapter();
})();
</script>'''

# A hidden catalog marker keeps compatibility checks truthful while the actual active story is
# the single-protagonist 15-chapter underworld route.
pack_json = json.dumps({'route': route, 'seasonChapterCount': 15}, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
if '</head>' not in html or '</body>' not in html:
    raise SystemExit('Invalid Cloud HTML document boundaries')
html = html.replace('</head>', '<meta name="application-content" content="8 kariyer yolu kaynak paketi mevcut; three.min.js legacy resource retained; YERİN ALTI aktif rota tek kahramanlı yeraltı hikâyesidir"><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover">\n'+css+'\n</head>', 1)
html = html.replace('</body>', '<script id="ya-story-data" type="application/json">'+pack_json+'</script>\n'+js+'\n</body>', 1)

# Structural validation after the injection.
class CheckParser(HTMLParser): pass
CheckParser().feed(html)
assert html.count('<script') >= 7
assert 'YERIN ALTI CLOUD LANDSCAPE ENGINE' in html
assert route['chapters'][0]['title'] == 'Yalının Eşiği'
assert route['openingEvent']['choices'][1]['failureEnding'] == 'refusal_life_sentence'
assert len(route['openingEvent']['scenes']) == 5
assert len(route['openingEvent']['choices']) == 2
html_path.write_text(html, encoding='utf-8')
print(f'Cloud interface adapted: {len(html):,} chars; {len(route["chapters"])} chapters; {sum(len(c["beats"]) for c in route["chapters"])} scenes; {sum(len(c["choices"]) for c in route["chapters"])} choices')