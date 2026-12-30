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
  if(!Array.isArray(h.finance.expenses))h.finance.expenses=[];
  if(!Array.isArray(h.finance.periodHistory))h.finance.periodHistory=[];
  if(!h.finance.market)h.finance.market={epoch:0,prices:{}};
  if(!h.finance.market.prices)h.finance.market.prices=Object.fromEntries(STOCKS.map(x=>[x.symbol,x.base]));
  if(!Array.isArray(h.assets.vehicles))h.assets.vehicles=[];
  if(!Array.isArray(h.phone.notifications))h.phone.notifications=[];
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
  const vehicleValue=(h.assets.vehicles||[]).reduce((n,x)=>n+num(x.marketValue),0);
  const recurringExpenses=(h.finance.expenses||[]).filter(x=>x.active!==false).reduce((n,x)=>n+num(x.amount),0);
  const economy=root.Miras3Economy?root.Miras3Economy.syncFromLegacy(m):null;
  const debt=economy&&root.Miras3Economy?root.Miras3Economy.totalLiabilities(m):(root.MirasWorld?root.MirasWorld.totalDebt(m):0);
  const netWorth=economy&&root.Miras3Economy?root.Miras3Economy.netWorth(m):num(r.cleanMoney)+num(r.dirtyMoney)+h.finance.bankBalance+portfolioValue+propertiesValue+vehicleValue-debt;
  return {name:h.profile.displayName,profession:h.profile.profession,followers:h.social.followers,bankBalance:h.finance.bankBalance,cleanMoney:num(r.cleanMoney),dirtyMoney:num(r.dirtyMoney),vaultReserve:economy?num(economy.vaultReserve):0,restrictedVaultReserve:economy?num(economy.restrictedVaultReserve):0,debt,portfolioValue,propertiesValue,vehicleValue,monthlyIncome:num(h.finance.monthlyIncome)+num(h.finance.monthlyRentalIncome),monthlyExpenses:recurringExpenses,netWorth,home:h.assets.home&&h.assets.home.name,vehicles:(h.assets.vehicles||[]).length,phone:h.phone.model,careerStatus:m.careerStatus||'Devam ediyor'};
 }
 function action(m,action){
  ensure(m);const h=m.hub,r=m.resources||{},id=String(action&&action.id||'');
  if(!id)return {ok:false,reason:'İşlem kimliği gerekli.'};
  if(h.lastHubActionIds.includes(id))return {ok:true,duplicate:true,reason:'Bu işlem daha önce işlendi.'};
  const amount=Math.max(0,num(action.amount)),kind=action.type;
  const log={id,type:kind,amount,period:h.period};
  function fail(reason){return {ok:false,reason}}
  if(kind==='vault.deposit'||kind==='vault.withdraw'){
   if(!root.Miras3Economy)return fail('Kasa rezervi sistemi yüklenemedi.');
   const economy=root.Miras3Economy.ensure(m);
   if(amount<=0)return fail('Kasa işlemi için pozitif bir tutar gir.');
   if(kind==='vault.deposit'){
    if(num(economy.liquidCash)<amount)return fail('Kasa rezervine yatırmak için yeterli temiz nakdin yok.');
    economy.liquidCash=Math.round((num(economy.liquidCash)-amount)*100)/100;
    economy.vaultReserve=Math.round((num(economy.vaultReserve)+amount)*100)/100;
   }else{
    if(num(economy.vaultReserve)<amount)return fail('Kasa rezervinde bu tutar bulunmuyor.');
    economy.vaultReserve=Math.round((num(economy.vaultReserve)-amount)*100)/100;
    economy.liquidCash=Math.round((num(economy.liquidCash)+amount)*100)/100;
   }
   root.Miras3Economy.syncToLegacy(m);
   log.vaultReserve=economy.vaultReserve;
  }else if(kind==='bank.deposit'){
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
  }else if(kind==='debt.pay'){
   const creditorId=String(action.creditorId||''),debt=r.debt&&r.debt[creditorId];
   const economy=root.Miras3Economy?root.Miras3Economy.ensure(m):null;
   const arrear=!debt&&economy&&economy.liabilities.arrears&&economy.liabilities.arrears[creditorId];
   const balance=debt?num(debt.balance):arrear?num(arrear.balance):0;
   if(balance<=0)return fail('Ödenecek alacaklı veya açık borç bulunamadı.');
   const requested=amount>0?amount:balance;
   const walletPaid=Math.min(requested,balance,Math.max(0,num(r.cleanMoney)));
   const bankPaid=action.useBank===false?0:Math.min(requested-walletPaid,balance-walletPaid,Math.max(0,num(h.finance.bankBalance)));
   const paid=walletPaid+bankPaid;
   if(paid<=0)return fail('Temiz nakit veya banka bakiyesi bulunmuyor.');
   r.cleanMoney-=walletPaid;h.finance.bankBalance-=bankPaid;
   const remaining=Math.max(0,Math.round((balance-paid)*100)/100);
   if(debt){
    debt.balance=remaining;
    if(remaining<=0)delete r.debt[creditorId];
   }else if(arrear){
    if(remaining<=0)delete economy.liabilities.arrears[creditorId];
    else arrear.balance=remaining;
    (economy.arrears||[]).forEach(row=>{
     if(String(row.id)===creditorId){row.balance=remaining;row.amount=remaining;row.status=remaining<=0?'paid':'unpaid'}
    });
    root.Miras3Economy.syncToLegacy(m);
   }
   log.creditorId=creditorId;log.paid=paid;log.walletPaid=walletPaid;log.bankPaid=bankPaid;log.remainingDebt=remaining;
   m.flags=m.flags||{};m.flags['debt_paid_'+creditorId]=remaining<=0;
  }else if(kind==='expense.add'){
   const expenseId=String(action.expenseId||'').trim(),label=String(action.label||'').trim();
   if(!expenseId||!label||amount<=0)return fail('Gider için benzersiz kimlik, açıklama ve pozitif tutar gerekli.');
   if(h.finance.expenses.some(x=>x.id===expenseId))return fail('Bu düzenli gider zaten kayıtlı.');
   h.finance.expenses.push({id:expenseId,label,amount,interestRate:clamp(action.interestRate==null?0.03:action.interestRate,0,0.5),creditorId:String(action.creditorId||'bill_'+expenseId),active:true,createdPeriod:h.period});
   log.expenseId=expenseId;log.label=label;
  }else if(kind==='expense.remove'){
   const expenseId=String(action.expenseId||''),expense=h.finance.expenses.find(x=>x.id===expenseId&&x.active!==false);
   if(!expense)return fail('Aktif düzenli gider bulunamadı.');
   expense.active=false;expense.closedPeriod=h.period;log.expenseId=expenseId;
  }else if(kind==='vehicle.purchase'){
   const name=String(action.name||'').trim(),vehicleId=String(action.assetId||'vehicle_'+(h.assets.vehicles.length+1));
   const monthlyCost=Math.max(0,num(action.monthlyCost));
   if(!name||amount<=0||num(r.cleanMoney)<0||h.assets.vehicles.some(x=>x.id===vehicleId))return fail('Araç bilgisi geçersiz veya cüzdan bakiyesi negatif.');
   if(num(r.cleanMoney)+num(h.finance.bankBalance)<amount)return fail('Araç için yeterli temiz varlık bulunmuyor.');
   const fromWallet=Math.min(num(r.cleanMoney),amount);r.cleanMoney-=fromWallet;h.finance.bankBalance-=amount-fromWallet;
   const vehicle={id:vehicleId,name,marketValue:amount,monthlyCost,purchasedPeriod:h.period};h.assets.vehicles.push(vehicle);
   if(monthlyCost>0&&!h.finance.expenses.some(x=>x.id==='vehicle_upkeep_'+vehicleId))h.finance.expenses.push({id:'vehicle_upkeep_'+vehicleId,label:name+' bakım ve kullanım',amount:monthlyCost,interestRate:0.03,creditorId:'bill_vehicle_'+vehicleId,active:true,createdPeriod:h.period,sourceVehicleId:vehicleId});
   log.assetId=vehicleId;log.name=name;log.monthlyCost=monthlyCost;
  }else if(kind==='vehicle.sell'){
   const vehicleId=String(action.assetId||''),index=h.assets.vehicles.findIndex(x=>x.id===vehicleId);
   if(index<0)return fail('Satılacak araç bulunamadı.');
   const vehicle=h.assets.vehicles[index],proceeds=Math.max(0,num(action.salePrice)||num(vehicle.marketValue)*0.8);
   h.assets.vehicles.splice(index,1);h.finance.bankBalance+=proceeds;
   const upkeep=h.finance.expenses.find(x=>x.id==='vehicle_upkeep_'+vehicleId);if(upkeep)upkeep.active=false;
   log.assetId=vehicleId;log.proceeds=proceeds;
  }else if(kind==='period.advance'){
   const result=advancePeriod(m);
   if(!result.ok)return fail(result.reason);
   log.periodResult=result;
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
  h.finance.monthlyRentalIncome=stockRent;
  h.finance.history.push({period:h.period,marketEpoch:epoch,prices:clone(h.finance.market.prices)});
  if(h.finance.history.length>120)h.finance.history.shift();
  return clone(h.finance.market.prices);
 }
 function notify(h,id,type,title,message,referenceId){
  if(!Array.isArray(h.phone.notifications))h.phone.notifications=[];
  if(h.phone.notifications.some(x=>x.id===id))return false;
  h.phone.notifications.unshift({id,type,title,message,referenceId:referenceId||null,period:h.period,read:false});
  if(h.phone.notifications.length>200)h.phone.notifications.length=200;
  return true;
 }
 function debitFunds(m,amount,includeBank){
  const h=ensure(m),r=m.resources||{},wanted=Math.max(0,num(amount));
  const wallet=Math.min(wanted,Math.max(0,num(r.cleanMoney)));
  r.cleanMoney=num(r.cleanMoney)-wallet;
  const bank=includeBank===false?0:Math.min(wanted-wallet,Math.max(0,num(h.finance.bankBalance)));
  h.finance.bankBalance-=bank;
  return {paid:wallet+bank,wallet,bank,shortfall:Math.max(0,wanted-wallet-bank)};
 }
 function advancePeriod(m){
  const h=ensure(m),r=m.resources||{};
  if(!h.unlocked)return {ok:false,reason:'Yaşam merkezinde dönem ilerletmek için önce hikâye paketini tamamlamalısın.'};
  h.period=Math.max(0,num(h.period))+1;
  const period=h.period,interestAdded={};
  Object.keys(r.debt||{}).forEach(id=>{
   const row=r.debt[id],balance=Math.max(0,num(row.balance)),rate=clamp(row.interestRate,0,.5);
   if(balance<=0){delete r.debt[id];return}
   const interest=Math.round(balance*rate*100)/100;
   row.balance=Math.round((balance+interest)*100)/100;
   row.interestRate=rate;row.latePeriods=Math.max(0,num(row.latePeriods))+1;
   if(interest>0)interestAdded[id]=interest;
   m.flags=m.flags||{};m.flags['creditor_pressure_'+id]=true;
  });
  const prices=advanceMarket(m);
  const salary=Math.max(0,num(h.finance.monthlyIncome)),rent=Math.max(0,num(h.finance.monthlyRentalIncome));
  const income=salary+rent;
  if(income>0)r.cleanMoney=num(r.cleanMoney)+income;
  let totalDue=0,totalPaid=0,totalArrears=0;
  const expenseRows=(h.finance.expenses||[]).filter(x=>x.active!==false);
  expenseRows.forEach(expense=>{
   const id=String(expense.creditorId||'bill_'+expense.id),oldDebt=r.debt&&r.debt[id],oldBalance=Math.max(0,num(oldDebt&&oldDebt.balance));
   const due=Math.max(0,num(expense.amount));totalDue+=due;
   const payment=debitFunds(m,due,true);
   totalPaid+=payment.paid;
   if(payment.shortfall>0){
    r.debt=r.debt||{};r.debt[id]={...(oldDebt||{}),creditorId:id,balance:Math.round((oldBalance+payment.shortfall)*100)/100,interestRate:clamp(expense.interestRate==null?0.03:expense.interestRate,0,0.5),note:expense.label,latePeriods:Math.max(0,num(oldDebt&&oldDebt.latePeriods))};
    totalArrears+=payment.shortfall;
    notify(h,'bill_'+id+'_p'+period,'bill_overdue',expense.label+' ödenemedi','Bu dönem '+payment.shortfall.toFixed(2)+' tutarındaki gider karşılanamadı. Açık tutar borç kaydına işlendi.',id);
   }
  });
  const debtRows=Object.entries(r.debt||{}).filter(([,x])=>num(x.balance)>0);
  debtRows.forEach(([id,row])=>{
   const balance=Math.round(num(row.balance)*100)/100;
   notify(h,'debt_'+id+'_p'+period,'debt_reminder','Borç hatırlatması: '+(row.note||id),(row.note||id)+' için güncel bakiye '+balance.toFixed(2)+'. Dönem faizi işletildi; ödeme yapmak veya alacaklıyla görüşmek için telefonu kontrol et.',id);
  });
  const stats={period,income,expenses:totalDue,paid:totalPaid,arrears:totalArrears,interestAdded,openDebt:root.MirasWorld?root.MirasWorld.totalDebt(m):debtRows.reduce((n,[,x])=>n+num(x.balance),0),prices};
  h.finance.monthlyExpenses=totalDue;h.finance.lastPeriodIncome=income;h.finance.lastPeriodPaid=totalPaid;
  h.finance.periodHistory.push(stats);if(h.finance.periodHistory.length>120)h.finance.periodHistory.shift();
  if(totalArrears>0)h.finance.creditScore=clamp(num(h.finance.creditScore)-Math.min(8,Math.ceil(totalArrears/5000)),0,100);
  else h.finance.creditScore=clamp(num(h.finance.creditScore)+1,0,100);
  if(Array.isArray(m.storyMemory?.events))m.storyMemory.events.push({type:'life_hub_period',period,openDebt:stats.openDebt,arrears:totalArrears});
  return {ok:true,...stats,dashboard:dashboard(m)};
 }
 function validate(m){
  const errors=[],h=m&&m.hub;
  if(!h){errors.push('missing hub');return {ok:false,errors}}
  ['phone','social','family','assets','finance'].forEach(k=>{if(!h[k])errors.push('missing hub.'+k)});
  if(!Array.isArray(h.family.members))errors.push('family members must be array');
  if(!Array.isArray(h.phone.messages))errors.push('phone messages must be array');
  if(!Array.isArray(h.phone.notifications))errors.push('phone notifications must be array');
  if(!Array.isArray(h.social.posts))errors.push('social posts must be array');
  if(!Array.isArray(h.finance.expenses))errors.push('recurring expenses must be array');
  const expenseIds=new Set();(h.finance.expenses||[]).forEach(x=>{if(!x.id||expenseIds.has(x.id))errors.push('missing or duplicate expense id: '+x.id);expenseIds.add(x.id);if(num(x.amount)<0||!Number.isFinite(Number(x.amount)))errors.push('invalid expense amount: '+x.id)});
  const vehicleIds=new Set();(h.assets.vehicles||[]).forEach(x=>{if(!x.id||vehicleIds.has(x.id))errors.push('missing or duplicate vehicle id: '+x.id);vehicleIds.add(x.id)});
  Object.entries(m.resources&&m.resources.debt||{}).forEach(([id,x])=>{if(num(x.balance)<0||!Number.isFinite(Number(x.balance)))errors.push('invalid creditor balance: '+id);if(num(x.interestRate)<0||num(x.interestRate)>.5)errors.push('invalid creditor rate: '+id)});
  return {ok:errors.length===0,errors};
 }
 root.MirasHub={STOCKS,create,ensure,recordChapter,completeEpisode,completeReleasePack,startNextReleasePack,nextEpisode,dashboard,action,advanceMarket,advancePeriod,validate};
})(window);
