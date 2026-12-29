/* MIRAS 2.0 deterministic branching narrative runtime. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const finite=n=>Number.isFinite(Number(n))?Number(n):0;
 function ensure(state){
  if(!state.storyMemory||typeof state.storyMemory!=='object')state.storyMemory={version:1,visited:[],choices:[],facts:{},promises:[],threads:[],events:[]};
  const m=state.storyMemory;
  for(const k of ['visited','choices','promises','threads','events'])if(!Array.isArray(m[k]))m[k]=[];
  if(!m.facts||typeof m.facts!=='object')m.facts={};
  return m;
 }
 function evaluate(req,state){
  if(!req)return {ok:true,reason:''};
  const m=ensure(state);
  for(const [k,v] of Object.entries(req.flags||{}))if(state.flags?.[k]!==v)return {ok:false,reason:'Önceki kararların gerekli koşulu karşılamıyor.'};
  for(const [k,v] of Object.entries(req.facts||{}))if(m.facts[k]!==v)return {ok:false,reason:'Daha önce edinilmiş bilgi eksik.'};
  for(const [k,v] of Object.entries(req.stats||{}))if(finite(state.stats?.[k])<finite(v))return {ok:false,reason:'Gerekli itibar veya özellik seviyesine ulaşmadın.'};
  for(const [k,v] of Object.entries(req.relations||{}))if(finite(state.relations?.[k])<finite(v))return {ok:false,reason:'Bu kişiyle güven ilişkin yeterli değil.'};
  for(const [k,v] of Object.entries(req.skills||{}))if(finite(state.skills?.[k]??(k===state.career?.skill?state.career.skillValue:0))<finite(v))return {ok:false,reason:'Mesleki becerin henüz yeterli değil.'};
  if(req.minCash!=null&&finite(state.cash)<finite(req.minCash))return {ok:false,reason:'Yeterli nakdin yok.'};
  if(req.career&&req.career!==state.career?.path)return {ok:false,reason:'Bu seçenek başka bir kariyer yoluna ait.'};
  if(req.notFlags)for(const k of req.notFlags)if(state.flags?.[k])return {ok:false,reason:'Önceki bir karar bu yolu kapattı.'};
  return {ok:true,reason:''};
 }
 function nextIndex(scene,choice,current){
  if(Number.isInteger(choice?.nextSceneIndex))return choice.nextSceneIndex;
  return current+1;
 }
 function record(state,scene,choice){
  const m=ensure(state),chapter=Number.isInteger(state.sceneIndex)?state.sceneIndex:0;
  const sceneId=scene.id||scene.key||('career_scene_'+chapter);
  const choiceIndex=scene.choices?.indexOf(choice)??-1;const choiceId=choice.id||(sceneId+'_choice_'+(choiceIndex>=0?choiceIndex:String(choice.title||'choice').toLowerCase().replace(/[^a-z0-9]+/g,'_')));
  const item={sceneId,choiceId,chapter,age:state.age,career:state.career?.path||'legacy',at:Date.now()};
  m.choices.push(item);m.events.push({type:'choice',...item});
  if(!m.visited.includes(sceneId))m.visited.push(sceneId);
  const memory=choice.memory||{};
  Object.assign(m.facts,memory.facts||{});
  for(const p of memory.promises||[])m.promises.push({...clone(p),source:sceneId,choice:choiceId,status:'open'});
  for(const t of memory.threads||[])m.threads.push({...clone(t),source:sceneId,choice:choiceId,dueChapter:chapter+Math.max(1,finite(t.delay)||1),status:'pending'});
  if(memory.flags)Object.assign(state.flags,state.flags||{},memory.flags);
  return item;
 }
 function due(state,chapter){
  const m=ensure(state),ready=[];
  for(const t of m.threads)if(t.status==='pending'&&finite(t.dueChapter)<=chapter){t.status='fired';ready.push(clone(t))}
  return ready;
 }
 function validate(nodes){
  const errors=[],ids=new Set();
  nodes.forEach((n,i)=>{
   if(!n.id)errors.push('node '+i+': missing stable id');
   else if(ids.has(n.id))errors.push('duplicate node id: '+n.id);else ids.add(n.id);
   const cids=new Set();
   (n.choices||[]).forEach((c,j)=>{if(!c.id)errors.push(n.id+': choice '+j+' missing id');else if(cids.has(c.id))errors.push(n.id+': duplicate choice id '+c.id);else cids.add(c.id);if(!c.title||!c.outcome)errors.push(n.id+': choice '+j+' missing title/outcome')});
  });
  nodes.forEach(n=>(n.choices||[]).forEach(c=>{if(c.nextSceneId&&!ids.has(c.nextSceneId))errors.push(n.id+'/'+c.id+': missing destination '+c.nextSceneId)}));
  return {ok:errors.length===0,errors};
 }
 function sceneFor(nodes,id){return nodes.find(n=>n.id===id)||null}
 root.MirasNarrative={ensure,evaluate,nextIndex,record,due,validate,sceneFor};
})(window);
