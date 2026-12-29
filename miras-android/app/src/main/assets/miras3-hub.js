/* MIRAS 3.0 — persistent inter-season career and life hub. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const num=n=>Number.isFinite(Number(n))?Number(n):0;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,num(n)));
 const STOCKS=[
  {symbol:'KENT',name:'Kent Lojistik',sector:'Ulaşım',base:42,volatility:.09},
  {symbol:'MAVI',name:'Mavi Teknoloji',sector:'Teknoloji',base:68,volatility:.16},
  {symbol:'GIDA',name:'Bereket Gıda',sector:'Tüketim',base:31,volatility:.06},
  {symbol:'ENER',name:'Kuzey Enerji',sector:'Enerji',base:54,volatility:.12}
 ];
 function create(profile,cleanMoney){
  const p=profile||{};
  return {schemaVersion:1,unlocked:false,completedEpisodes:0,period:0,
   profile:{displayName:p.displayName||'Yeni Kariyer',profession:p.profession||'Kariyer',city:p.city||'İstanbul',followers:0,reputation:35},
   phone:{model:'Başlangıç telefonu',battery:100,contacts:[],messages:[],notifications:[]},
   social:{handle:'@yenihayat',followers:0,posts:[],reputation:35},
   family:{members:[
    {id:'mother',name:'Anne',relation:55,health:90,trust:55,notes:[]},
    {id:'sibling',name:'Kardeş',relation:48,health:95,trust:48,notes:[]}
   ],partner:null,friends:[]},
   assets:{home:null,vehicles:[],properties:[],businesses:[]},
   finance:{bankBalance:Math.max(0,num(cleanMoney)),walletReserve:0,monthlyIncome:0,monthlyExpenses:0,creditScore:55,market:{epoch:0,prices:Object.fromEntries(STOCKS.map(s=>[s.symbol,s.base]))},portfolio:{},history:[]},
   journal:[],completedEpisodeIds:[],lastHubActionIds:[]};
 }
 function ensure(m){
  if(!m.hub)m.hub=create({displayName:m.profile&&m.profile.displayName,profession:m.careerId},m.resources&&m.resources.cleanMoney);
  const h=m.hub;
  if(!h.phone)h.phone={model:'Başlangıç telefonu',battery:100,contacts:[],messages:[],notifications:[]};
  if(!h.social)h.social={handle:'@yenihayat',followers:0,posts:[],reputation:35};
  if(!h.family)h.family={members:[],partner:null,friends:[]};
  if(!h.assets)h.assets={home:null,vehicles:[],properties:[],businesses:[]};
  if(!h.finance)h.finance={bankBalance:0,monthlyIncome:0,monthlyExpenses:0,creditScore:55,market:{epoch:0,prices:{}},portfolio:{},history:[]};
  ['journal','completedEpisodeIds','lastHubActionIds'].forEach(k=>{if(!Array.isArray(h[k]))h[k]=[]});
  return h;
 }
 function recordChapter(m,chapterId){
  ensure(m);if(!m.episode)m.episode={number:1,completedChapterIds:[],status:'active'};
  const a=m.episode.completedChapterIds||(m.episode.completedChapterIds=[]);
  if(!a.includes(chapterId))a.push(chapterId);
  return a.length;
 }
 function completeEpisode(m,requiredChapters){
  ensure(m);const need=Math.max(1,Math.floor(num(requiredChapters)||40));
  const done=m.episode&&m.episode.completedChapterIds||[];
  if(done.length<need)return {ok:false,reason:'Sezon merkezi açılmadan önce '+need+' bölümün tamamlanması gerekiyor.',completed:done.length,required:need};
  const id='episode_'+(m.episode.number||1);
  if(!m.hub.completedEpisodeIds.includes(id))m.hub.completedEpisodeIds.push(id);
  m.hub.completedEpisodes=m.hub.completedEpisodeIds.length;m.hub.unlocked=true;
  m.episode.status='hub';m.episode.completed=true;m.hub.period+=1;
  return {ok:true,episodeId:id,hub:m.hub};
 }

 function ensureRelease(m){
  if(!m.release||typeof m.release!=='object')m.release={schemaVersion:1,packSize:15,publishedThroughChapter:15,currentPack:1,currentPackStart:1,currentPackEnd:15,completedPackIds:[]};
  const r=m.release;
  r.schemaVersion=1;
  r.packSize=Math.max(1,Math.floor(num(r.packSize)||15));
  r.publishedThroughChapter=Math.max(r.packSize,Math.floor(num(r.publishedThroughChapter)||r.packSize));
  r.currentPack=Math.max(1,Math.floor(num(r.currentPack)||1));
  r.currentPackStart=Math.max(1,Math.floor(num(r.currentPackStart)||1));
  r.currentPackEnd=Math.max(r.currentPackStart,Math.floor(num(r.currentPackEnd)||r.packSize));
  if(!Array.isArray(r.completedPackIds))r.completedPackIds=[];
  return r;
 }
 function completeReleasePack(m){
  ensure(m);
  const release=ensureRelease(m);
  const done=m.episode&&m.episode.completedChapterIds||[];
  const total=Math.max(1,Math.floor(num(m.episode&&m.episode.expectedChapters)||40));
  const end=Math.min(total,release.currentPackEnd);
  if(done.length<end)return {ok:false,reason:'Bu yayın paketi için '+end+' bölümün tamamlanması gerekiyor.',completed:done.length,required:end};
  const id='episode_'+(m.episode.number||1)+'_release_'+release.currentPack;
  const already=release.completedPackIds.includes(id);
  if(!already){release.completedPackIds.push(id);m.hub.period+=1;}
  m.hub.unlocked=true;
  m.episode.status='hub';
  m.episode.completed=end>=total;
  return {ok:true,releasePackId:id,releasePack:release.currentPack,chapterStart:release.currentPackStart,chapterEnd:end,completedChapters:done.length,seasonCompleted:!!m.episode.completed,hub:m.hub};
 }
 function startNextReleasePack(m,publishedThroughChapter){
  ensure(m);
  const release=ensureRelease(m);
  if(!m.hub.unlocked)return {ok:false,reason:'Yeni hikâye paketi için önce mevcut paketi tamamlamalısın.'};
  if(m.episode&&m.episode.completed)return {ok:false,reason:'Bu 40 bölümlük sezon tamamlandı; yeni sezona geçebilirsin.'};
  const total=Math.max(1,Math.floor(num(m.episode&&m.episode.expectedChapters)||40));
  const done=m.episode&&m.episode.completedChapterIds||[];
  const nextPack=Math.floor(done.length/release.packSize)+1;
  const nextStart=done.length+1;
  const nextEnd=Math.min(total,nextPack*release.packSize);
  const published=Math.floor(num(publishedThroughChapter)||release.publishedThroughChapter);
  if(published>total)return {ok:false,reason:'Yayımlanan bölüm sayısı sezon sınırını aşamaz.'};
  if(published<nextEnd)return {ok:false,reason:'Yeni yayın paketi henüz bu bölüme kadar yayımlanmadı.',requiredPublishedThrough:nextEnd,publishedThrough:published};
  if(done.length<((nextPack-1)*release.packSize))return {ok:false,reason:'Önceki yayın paketinin tamamı kaydedilmemiş.'};
  release.currentPack=nextPack;
  release.currentPackStart=nextStart;
  release.currentPackEnd=nextEnd;
  release.publishedThroughChapter=Math.max(release.publishedThroughChapter,published);
  m.episode.status='active';
  m.episode.completed=false;
  m.episode.chapterNo=nextStart;
  m.hub.unlocked=false;
  return {ok:true,releasePack:nextPack,chapterStart:nextStart,chapterEnd:nextEnd,publishedThrough:release.publishedThroughChapter};
 }
 function nextEpisode(m){
  ensure(m);if(!m.hub.unlocked)return {ok:false,reason:'Önce mevcut yayın paketini tamamlamalısın.'};
  if(m.episode&&!m.episode.completed)return {ok:false,reason:'Yeni sezona geçmeden önce mevcut 40 bölümlük sezon tamamlanmalı.'};
  const number=Math.max(1,num(m.episode&&m.episode.number)+1);
  m.episode={number,chapterNo:1,expectedChapters:40,completedChapterIds:[],status:'active',completed:false};
  m.release={schemaVersion:1,packSize:15,publishedThroughChapter:15,currentPack:1,currentPackStart:1,currentPackEnd:15,completedPackIds:[]};
  m.hub.unlocked=false;
  return {ok:true,episode:number,releasePack:1,chapterStart:1,chapterEnd:15};
 }
 function dashboard(m){
  const h=ensure(m),r=m.resources||{},stocks=STOCKS.map(s=>({symbol:s.symbol,name:s.name,sector:s.sector,price:num(h.finance.market.prices[s.symbol]||s.base),owned:num(h.finance.portfolio[s.symbol]&&h.finance.portfolio[s.symbol].shares)}));
  const portfolioValue=stocks.reduce((n,s)=>n+s.price*s.owned,0);
  const propertiesValue=(h.assets.properties||[]).reduce((n,x)=>n+num(x.marketValue),0)+(h.assets.home?num(h.assets.home.marketValue):0);
  return {name:h.profile.displayName,profession:h.profile.profession,followers:h.social.followers,bankBalance:h.finance.bankBalance,cleanMoney:num(r.cleanMoney),dirtyMoney:num(r.dirtyMoney),debt:root.MirasWorld?root.MirasWorld.totalDebt(m):0,portfolioValue,propertiesValue,netWorth:num(r.cleanMoney)+num(r.dirtyMoney)+h.finance.bankBalance+portfolioValue+propertiesValue-(root.MirasWorld?root.MirasWorld.totalDebt(m):0),home:h.assets.home&&h.assets.home.name,phone:h.phone.model,careerStatus:m.careerStatus||'Devam ediyor'};
 }
 function action(m,action){
  ensure(m);const h=m.hub,r=m.resources||{},id=String(action&&action.id||'');
  if(!id)return {ok:false,reason:'İşlem kimliği gerekli.'};
  if(h.lastHubActionIds.includes(id))return {ok:true,duplicate:true,reason:'Bu işlem daha önce işlendi.'};
  const amount=Math.max(0,num(action.amount)),kind=action.type;
  const log={id,type:kind,amount,period:h.period};
  function fail(reason){return {ok:false,reason}}
  if(kind==='bank.deposit'){
   if(amount<=0||num(r.cleanMoney)<amount)return fail('Banka hesabına yalnızca yeterli durumdaki temiz para yatırılabilir.');
   r.cleanMoney-=amount;h.finance.bankBalance+=amount;
  }else if(kind==='bank.withdraw'){
   if(amount<=0||h.finance.bankBalance<amount)return fail('Banka bakiyesi bu çekim için yeterli değil.');
   h.finance.bankBalance-=amount;r.cleanMoney=num(r.cleanMoney)+amount;
  }else if(kind==='investment.buy'){
   const symbol=String(action.symbol||''),price=num(h.finance.market.prices[symbol]),cost=price*amount;
   if(!STOCKS.some(s=>s.symbol===symbol)||amount<=0||cost>h.finance.bankBalance)return fail('Geçersiz yatırım veya yetersiz banka bakiyesi.');
   const old=h.finance.portfolio[symbol]||{shares:0,costBasis:0};
   old.shares+=amount;old.costBasis+=cost;h.finance.portfolio[symbol]=old;h.finance.bankBalance-=cost;
   log.symbol=symbol;log.shares=amount;log.price=price;
  }else if(kind==='investment.sell'){
   const symbol=String(action.symbol||''),old=h.finance.portfolio[symbol],price=num(h.finance.market.prices[symbol]);
   if(!old||amount<=0||old.shares<amount||!price)return fail('Satılacak yatırım miktarı bulunmuyor.');
   const proceeds=price*amount*.995,unitCost=old.costBasis/Math.max(1,old.shares);
   old.shares-=amount;old.costBasis=Math.max(0,old.costBasis-unitCost*amount);h.finance.bankBalance+=proceeds;
   log.symbol=symbol;log.shares=amount;log.price=price;log.proceeds=proceeds;
  }else if(kind==='home.purchase'){
   if(h.assets.home)return fail('Zaten kayıtlı bir ana konutun var.');
   if(num(r.cleanMoney)<0)return fail('Cüzdan bakiyen negatif; önce açık nakit borcunu kapatmalısın.');
   if(amount<=0||num(r.cleanMoney)+h.finance.bankBalance<amount)return fail('Konut için yeterli temiz varlık bulunmuyor.');
   const fromWallet=Math.min(num(r.cleanMoney),amount);r.cleanMoney-=fromWallet;h.finance.bankBalance-=amount-fromWallet;
   h.assets.home={id:action.assetId||'home_'+h.period,name:action.name||'Yeni ev',marketValue:amount,quality:action.quality||'standart',familyCapacity:action.familyCapacity||3};
  }else if(kind==='property.purchase'){
   if(num(r.cleanMoney)<0)return fail('Cüzdan bakiyen negatif; önce açık nakit borcunu kapatmalısın.');
   if(amount<=0||num(r.cleanMoney)+h.finance.bankBalance<amount)return fail('Mülk alımı için yeterli temiz varlık bulunmuyor.');
   const fromWallet=Math.min(num(r.cleanMoney),amount);r.cleanMoney-=fromWallet;h.finance.bankBalance-=amount-fromWallet;
   h.assets.properties.push({id:action.assetId||'property_'+(h.assets.properties.length+1),name:action.name||'Yatırım mülkü',marketValue:amount,rent:Math.round(amount*.003)});
  }else if(kind==='family.gift'){
   const person=h.family.members.find(x=>x.id===action.personId);
   if(!person||amount<=0||num(r.cleanMoney)<amount)return fail('Kişi bulunamadı veya temiz nakit yetersiz.');
   r.cleanMoney-=amount;person.relation=clamp(person.relation+Math.min(15,amount/500),0,100);person.trust=clamp(person.trust+Math.min(12,amount/700),0,100);
   person.notes.push('Sezon '+h.period+': maddi destek');
  }else if(kind==='social.publish'){
   const text=String(action.text||'').trim();if(!text)return fail('Paylaşım metni boş olamaz.');
   const reach=Math.max(1,Math.floor(num(action.reach)||10)),quality=clamp(action.quality||50,0,100);
   const delta=Math.round((quality-45)/8+Math.log2(reach+1));
   h.social.followers=Math.max(0,h.social.followers+delta);h.social.reputation=clamp(h.social.reputation+(quality>=60?1:-1),0,100);
   h.social.posts.unshift({id:'post_'+(h.social.posts.length+1),text,period:h.period,likes:Math.max(0,delta*3),comments:[],reach});
   h.social.posts=h.social.posts.slice(0,100);log.followersDelta=delta;
  }else if(kind==='phone.message'){
   const contact=String(action.contactId||''),text=String(action.text||'').trim();if(!contact||!text)return fail('Mesaj için kişi ve metin gerekli.');
   h.phone.messages.push({id:'msg_'+(h.phone.messages.length+1),contactId:contact,text,period:h.period,direction:'outgoing',read:true});
  }else if(kind==='phone.upgrade'){
   const model=String(action.model||'').trim();if(!model||amount<=0||Math.max(0,num(r.cleanMoney))+h.finance.bankBalance<amount)return fail('Telefon modeli veya ödeme tutarı geçersiz.');
   const fromWallet=Math.min(Math.max(0,num(r.cleanMoney)),amount);r.cleanMoney-=fromWallet;h.finance.bankBalance-=amount-fromWallet;h.phone.model=model;
  }else if(kind==='family.partner'){
   h.family.partner={id:action.partnerId||'partner',name:action.name||'Partner',relationship:clamp(action.relationship||50,0,100),status:'together'};
  }else if(kind==='career.training'){
   if(amount<=0||Math.max(0,num(r.cleanMoney))+h.finance.bankBalance<amount)return fail('Eğitim için yeterli temiz para yok.');
   const fromWallet=Math.min(Math.max(0,num(r.cleanMoney)),amount);r.cleanMoney-=fromWallet;h.finance.bankBalance-=amount-fromWallet;
   m.skills=m.skills||{};const skill=String(action.skill||m.careerId);m.skills[skill]=clamp(num(m.skills[skill])+num(action.points||3),0,100);
  }else return fail('Desteklenmeyen yaşam merkezi işlemi: '+kind);
  h.lastHubActionIds.push(id);if(h.lastHubActionIds.length>500)h.lastHubActionIds.shift();
  h.journal.unshift(log);if(h.journal.length>500)h.journal.pop();
  m.flags=m.flags||{};m.flags['hub_'+kind.replace(/[^a-z0-9]+/gi,'_')]=true;
  return {ok:true,log,dashboard:dashboard(m)};
 }
 function deterministic(seed){
  let x=(num(seed)||1)>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;
 }
 function advanceMarket(m){
  const h=ensure(m);h.finance.market.epoch+=1;const epoch=h.finance.market.epoch;
  STOCKS.forEach((s,i)=>{
   const old=num(h.finance.market.prices[s.symbol]||s.base);
   const drift=(deterministic(epoch*97+i*7919)-.48)*s.volatility*2;
   h.finance.market.prices[s.symbol]=Math.max(1,Math.round(old*(1+drift)*100)/100);
  });
  const stockRent=(h.assets.properties||[]).reduce((n,x)=>n+num(x.rent),0);
  h.finance.monthlyIncome=num(h.finance.monthlyIncome)+stockRent;
  h.finance.history.push({period:h.period,marketEpoch:epoch,prices:clone(h.finance.market.prices)});
  if(h.finance.history.length>120)h.finance.history.shift();
  return clone(h.finance.market.prices);
 }
 function validate(m){
  const errors=[],h=m&&m.hub;
  if(!h){errors.push('missing hub');return {ok:false,errors}}
  ['phone','social','family','assets','finance'].forEach(k=>{if(!h[k])errors.push('missing hub.'+k)});
  if(!Array.isArray(h.family.members))errors.push('family members must be array');
  if(!Array.isArray(h.phone.messages))errors.push('phone messages must be array');
  if(!Array.isArray(h.social.posts))errors.push('social posts must be array');
  return {ok:errors.length===0,errors};
 }
 root.MirasHub={STOCKS,create,ensure,recordChapter,completeEpisode,completeReleasePack,startNextReleasePack,nextEpisode,dashboard,action,advanceMarket,validate};
})(window);
