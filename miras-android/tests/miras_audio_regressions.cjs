'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const file=process.argv[2]||'miras-android/app/src/main/assets/miras-audio.js';
const src=fs.readFileSync(file,'utf8');
for(const api of ['unlock','setScene','setCareerProfile','careerCue','walk','setEnabled','dialogue','choice','transition','stop','getStatus'])assert.match(src,new RegExp(api));
class Param{constructor(){this.value=0}setValueAtTime(v){this.value=v}linearRampToValueAtTime(v){this.value=v}exponentialRampToValueAtTime(v){this.value=v}setTargetAtTime(v){this.value=v}cancelScheduledValues(){}}
class Node{constructor(){this.gain=new Param();this.frequency=new Param();this.type='';this.buffer=null;this.loop=false}connect(){}disconnect(){}start(){}stop(){}}
class Ctx{constructor(){this.state='suspended';this.sampleRate=8000;this.currentTime=1;this.destination=new Node()}createGain(){return new Node()}createOscillator(){return new Node()}createBufferSource(){return new Node()}createBiquadFilter(){return new Node()}createBuffer(ch,len){return {getChannelData(){return new Float32Array(len)}}}async resume(){this.state='running'}async suspend(){this.state='suspended'}}
const listeners={},timers=new Set();
const win={AudioContext:Ctx,addEventListener(n,fn){listeners[n]=fn},removeEventListener(n){delete listeners[n]}};
const doc={hidden:false,addEventListener(){}};
const sandbox={window:win,document:doc,setInterval(fn,ms){timers.add(ms);return ms},clearInterval(id){timers.delete(id)},setTimeout(fn){fn();return 1},clearTimeout(){}};
vm.createContext(sandbox);vm.runInContext(src,sandbox,{timeout:5000});
(async()=>{
 win.MirasAudio.walk(true);
 await win.MirasAudio.unlock();
 assert.equal(win.MirasAudio.getStatus().unlocked,true);
 assert.ok(timers.has(490),'walking started before unlock resumes footsteps after unlock');
 win.MirasAudio.setCareerProfile('underworld');
 assert.equal(win.MirasAudio.getStatus().careerProfile,'underworld','career-specific audio profile is selected');
 win.MirasAudio.careerCue();
 win.MirasAudio.setScene('street','rain');
 assert.ok(timers.has(490),'walking schedules rhythmic footsteps');
 win.MirasAudio.dialogue();win.MirasAudio.choice();win.MirasAudio.transition();
 win.MirasAudio.setCareerProfile('law');
 assert.equal(win.MirasAudio.getStatus().careerProfile,'law');
 win.MirasAudio.setEnabled(false);assert.equal(timers.size,0,'mute stops footsteps');
 win.MirasAudio.setEnabled(true);win.MirasAudio.walk(true);win.MirasAudio.stop();
 assert.equal(timers.size,0,'stop clears timers');
 console.log('PASS: audio unlock, scene ambience, rain layer, footsteps, dialogue/choice cues, mute and cleanup.');
})().catch(e=>{console.error(e);process.exit(1)});
