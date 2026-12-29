/* MİRAS 2.0 — local procedural audio layer.
 * No network requests, remote media, or third-party SDK.
 * Audio starts only after a user gesture (Android WebView autoplay policy).
 */
(function (root) {
  'use strict';
  const state = { ctx:null, master:null, ambience:null, ambienceGain:null, rain:null, rainGain:null,
    footTimer:0, enabled:true, unlocked:false, walking:false, scene:'city', weather:'clear', lastStep:0, careerProfile:'neutral' };
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const careerProfiles={
    underworld:{freqShift:-11,volumeScale:.88,filterScale:.72,wave:'sawtooth',notes:[82,73,69]},
    law:{freqShift:18,volumeScale:.58,filterScale:1.28,wave:'sine',notes:[330,392,440]},
    public:{freqShift:4,volumeScale:.72,filterScale:1.12,wave:'triangle',notes:[196,220,262]},
    athlete:{freqShift:13,volumeScale:1.12,filterScale:1.05,wave:'triangle',notes:[220,294,392]},
    entrepreneur:{freqShift:9,volumeScale:.82,filterScale:1.18,wave:'sine',notes:[262,330,392]},
    corporate:{freqShift:22,volumeScale:.5,filterScale:1.45,wave:'sine',notes:[294,370,440]},
    creator:{freqShift:28,volumeScale:.78,filterScale:1.5,wave:'sine',notes:[392,494,587]},
    politics:{freqShift:-2,volumeScale:.7,filterScale:.92,wave:'triangle',notes:[174,220,262]},
    neutral:{freqShift:0,volumeScale:1,filterScale:1,wave:'triangle',notes:[220,294,330]}
  };

  function context(){
    if(state.ctx) return state.ctx;
    const C=root.AudioContext||root.webkitAudioContext;
    if(!C) return null;
    try {
      const ctx=new C(), master=ctx.createGain();
      master.gain.value=.48; master.connect(ctx.destination);
      state.ctx=ctx; state.master=master;
      return ctx;
    } catch (_) { return null; }
  }
  function outGain(value,duration=.35){
    const ctx=context(); if(!ctx||!state.master) return null;
    const g=ctx.createGain(); g.gain.setValueAtTime(.0001,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(Math.max(.0001,value),ctx.currentTime+duration);
    g.connect(state.master); return g;
  }
  function tone(freq,dur,volume,wave='sine',endFreq=null){
    const ctx=context(); if(!ctx||!state.enabled||!state.unlocked)return;
    const osc=ctx.createOscillator(),g=ctx.createGain();
    osc.type=wave;osc.frequency.setValueAtTime(freq,ctx.currentTime);
    if(endFreq)osc.frequency.exponentialRampToValueAtTime(endFreq,ctx.currentTime+dur);
    g.gain.setValueAtTime(.0001,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(Math.max(.0001,volume),ctx.currentTime+.018);
    g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+dur);
    osc.connect(g);g.connect(state.master);osc.start();osc.stop(ctx.currentTime+dur+.03);
  }
  function noiseBuffer(){
    const ctx=context();if(!ctx)return null;
    const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.65;
    return b;
  }
  let cachedNoise=null;
  function startRain(){
    const ctx=context();if(!ctx||!state.enabled||!state.unlocked||state.rain)return;
    cachedNoise=cachedNoise||noiseBuffer();if(!cachedNoise)return;
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    src.buffer=cachedNoise;src.loop=true;filter.type='lowpass';filter.frequency.value=950;
    gain.gain.setValueAtTime(.0001,ctx.currentTime);gain.gain.linearRampToValueAtTime(.075,ctx.currentTime+1.8);
    src.connect(filter);filter.connect(gain);gain.connect(state.master);src.start();
    state.rain={src,filter,gain};state.rainGain=gain;
  }
  function stopRain(){
    const r=state.rain;if(!r)return;
    try{const t=state.ctx.currentTime;r.gain.gain.cancelScheduledValues(t);r.gain.gain.setTargetAtTime(.0001,t,.22);r.src.stop(t+1.1)}catch(_){}
    state.rain=null;state.rainGain=null;
  }
  function ambience(scene){
    const ctx=context();if(!ctx||!state.enabled||!state.unlocked)return;
    if(state.ambience){try{state.ambience.stop()}catch(_){}state.ambience=null}
    if(state.ambienceGain){try{state.ambienceGain.disconnect()}catch(_){}state.ambienceGain=null}
    const profiles={
      city:{freq:48,volume:.022,filter:170},street:{freq:42,volume:.027,filter:210},
      court:{freq:62,volume:.012,filter:340},office:{freq:58,volume:.009,filter:260},
      council:{freq:54,volume:.012,filter:220},home:{freq:72,volume:.008,filter:320},
      restaurant:{freq:82,volume:.012,filter:440},garage:{freq:39,volume:.018,filter:180},
      stadium:{freq:46,volume:.025,filter:240},press:{freq:64,volume:.013,filter:420}
    };
    const p=profiles[scene]||profiles.city,career=careerProfiles[state.careerProfile]||careerProfiles.neutral,osc=ctx.createOscillator(),filter=ctx.createBiquadFilter(),g=ctx.createGain();
    osc.type=career.wave;osc.frequency.value=Math.max(24,p.freq+career.freqShift);filter.type='lowpass';filter.frequency.value=Math.max(80,p.filter*career.filterScale);
    g.gain.setValueAtTime(.0001,ctx.currentTime);g.gain.linearRampToValueAtTime(p.volume*career.volumeScale,ctx.currentTime+1.5);
    osc.connect(filter);filter.connect(g);g.connect(state.master);osc.start();
    state.ambience=osc;state.ambienceGain=g;
  }
  function step(){
    const ctx=context();if(!ctx||!state.enabled||!state.unlocked)return;
    const t=ctx.currentTime,src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain();
    cachedNoise=cachedNoise||noiseBuffer();if(!cachedNoise)return;
    src.buffer=cachedNoise;filter.type='lowpass';filter.frequency.value=190;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.105);
    src.connect(filter);filter.connect(g);g.connect(state.master);src.start(t);src.stop(t+.12);
    tone(68,.075,.012,'sine',46);
  }
  function walk(on){
    state.walking=!!on;
    if(state.footTimer){clearInterval(state.footTimer);state.footTimer=0}
    if(on&&state.enabled&&state.unlocked){step();state.footTimer=setInterval(step,490)}
  }
  async function unlock(){
    const ctx=context();if(!ctx)return;
    try{if(ctx.state==='suspended')await ctx.resume();state.unlocked=ctx.state==='running';if(state.unlocked){ambience(state.scene);if(state.weather==='rain')startRain();if(state.walking)walk(true)}}catch(_){}
  }
  function setCareerProfile(career){state.careerProfile=careerProfiles[career]?career:'neutral';if(state.unlocked)ambience(state.scene);return state.careerProfile}
  function careerCue(){const p=careerProfiles[state.careerProfile]||careerProfiles.neutral;if(!state.enabled||!state.unlocked)return;const notes=p.notes;notes.forEach((n,i)=>setTimeout(()=>tone(n,.13,.012,p.wave),i*105))}
  function setScene(scene,weather='clear'){
    state.scene=String(scene||'city').toLowerCase();state.weather=weather||'clear';
    if(!state.unlocked)return;
    ambience(state.scene);if(state.weather==='rain')startRain();else stopRain();
  }
  function setEnabled(on){
    const next=!!on,changed=state.enabled!==next;state.enabled=next;
    if(!changed)return;
    if(!state.enabled){walk(false);stopRain();if(state.ambienceGain&&state.ctx)state.ambienceGain.gain.setTargetAtTime(.0001,state.ctx.currentTime,.08)}
    else if(state.unlocked){ambience(state.scene);if(state.weather==='rain')startRain()}
  }
  function dialogue(){if(!state.enabled||!state.unlocked)return;tone(520,.045,.008,'sine',470)}
  function choice(){if(!state.enabled||!state.unlocked)return;tone(330,.08,.025,'triangle',260);setTimeout(()=>tone(490,.11,.018,'sine',620),65)}
  function transition(){if(!state.enabled||!state.unlocked)return;tone(180,.22,.018,'sine',95)}
  function stop(){walk(false);stopRain();if(state.ambience){try{state.ambience.stop()}catch(_){}state.ambience=null}}
  root.MirasAudio={unlock,setScene,setCareerProfile,careerCue,walk,setEnabled,dialogue,choice,transition,stop,
    getStatus:()=>({enabled:state.enabled,unlocked:state.unlocked,scene:state.scene,careerProfile:state.careerProfile})};
  const gesture=()=>{unlock();root.removeEventListener('pointerdown',gesture);root.removeEventListener('touchstart',gesture);root.removeEventListener('keydown',gesture)};
  root.addEventListener('pointerdown',gesture,{passive:true,once:true});
  root.addEventListener('touchstart',gesture,{passive:true,once:true});
  root.addEventListener('keydown',gesture,{once:true});
  if(root.document)root.document.addEventListener('visibilitychange',()=>{if(root.document.hidden){walk(false);if(state.ctx&&state.ctx.state==='running')state.ctx.suspend()}else if(state.enabled)unlock()});
})(window);
