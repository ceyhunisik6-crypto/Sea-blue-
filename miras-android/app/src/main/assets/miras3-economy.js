/* MIRAS 3.1 — protected wealth, evidence-based ruin and bounded cashflow. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const num=n=>Number.isFinite(Number(n))?Math.max(0,Number(n)):0;
 const round=n=>Math.round(num(n)*100)/100;
 function ensure(m){
  if(!m)throw new Error('Miras 3.1 economy needs a career state');
  const r=m.resources||(m.resources={cleanMoney:0,dirtyMoney:0,debt:{},heat:0,stain:[],leverage:{},loyalty:{},ledger:[]});
  const h=m.hub||(m.hub={finance:{bankBalance:0,expenses:[],portfolio:{}},assets:{home:null,properties:[],businesses:[],vehicles:[]}});
  h.finance=h.finance||{bankBalance:0,expenses:[],portfolio:{}};
  h.assets=h.assets||{home:null,properties:[],businesses:[],vehicles:[]};
  const e=m.economy||(m.economy={
   schemaVersion:1,liquidCash:num(r.cleanMoney),vaultReserve:0,restrictedVaultReserve:0,dirtyMoney:num(r.dirtyMoney),
   bankBalance:num(h.finance.bankBalance),investments:[],assets:{property:[],business:[],vehicles:[]},
   liabilities:{debts:clone(r.debt||{}),guarantees:{},arrears:{}},heat:num(r.heat),stain:clone(r.stain||[]),
   leverage:clone(r.leverage||{}),loyalty:clone(r.loyalty||{}),grudges:[],scars:[],
   ruin:{status:'stable',evidence:[],recoveryOffers:[],severeCostChain:[]},arrears:[],journal:[]
  });
  e.liabilities=e.liabilities||{debts:clone(r.debt||{}),guarantees:{},arrears:{}};
  e.liabilities.debts=e.liabilities.debts||clone(r.debt||{});
  e.liabilities.guarantees=e.liabilities.guarantees||{};
  e.liabilities.arrears=e.liabilities.arrears||{};
  e.assets=e.assets||{property:[],business:[],vehicles:[]};
  ['property','business','vehicles'].forEach(k=>{if(!Array.isArray(e.assets[k]))e.assets[k]=[]});
  ['stain','grudges','scars','arrears','journal'].forEach(k=>{if(!Array.isArray(e[k]))e[k]=[]});
  e.investments=Array.isArray(e.investments)?e.investments:[];
  e.ruin=e.ruin||{status:'stable',evidence:[],recoveryOffers:[],severeCostChain:[]};
  e.ruin.evidence=e.ruin.evidence||[];e.ruin.recoveryOffers=e.ruin.recoveryOffers||[];e.ruin.severeCostChain=e.ruin.severeCostChain||[];
  return e;
 }
 function syncFromLegacy(m){
  const e=ensure(m),r=m.resources||{},h=m.hub||{};
  e.liquidCash=num(r.cleanMoney);e.dirtyMoney=num(r.dirtyMoney);e.bankBalance=num(h.finance&&h.finance.bankBalance);
  e.liabilities.debts=clone(r.debt||{});e.heat=num(r.heat);
  e.stain=[...new Set([...(e.stain||[]),...(r.stain||[])])];
  e.leverage=clone(r.leverage||{});e.loyalty=clone(r.loyalty||{});
  e.assets.property=clone(h.assets&&h.assets.properties||[]);
  e.assets.business=clone(h.assets&&h.assets.businesses||[]);
  e.assets.vehicles=clone(h.assets&&h.assets.vehicles||[]);
  if(h.assets&&h.assets.home)e.assets.property.push(clone(h.assets.home));
  e.investments=Object.keys(h.finance&&h.finance.portfolio||{}).map(symbol=>({symbol,...clone(h.finance.portfolio[symbol])}));
  e.netWorth=netWorth(m);
  return e;
 }
 function syncToLegacy(m){
  const e=ensure(m),r=m.resources||(m.resources={}),h=m.hub||(m.hub={finance:{},assets:{}});
  r.cleanMoney=round(e.liquidCash);r.dirtyMoney=round(e.dirtyMoney);r.debt=clone(e.liabilities.debts||{});
  r.heat=Math.max(0,Math.min(100,Number(e.heat)||0));r.stain=[...new Set([...(r.stain||[]),...(e.stain||[])])];
  r.leverage=clone(e.leverage||{});r.loyalty=clone(e.loyalty||{});
  h.finance=h.finance||{};h.finance.bankBalance=round(e.bankBalance);
  return syncFromLegacy(m);
 }
 function marketValue(list){return (list||[]).reduce((sum,x)=>sum+num(x.marketValue||x.value),0)}
 function rowTotal(obj){
  return Object.values(obj||{}).reduce((sum,row)=>sum+num(row&&row.balance!=null?row.balance:row),0);
 }
 function debtTotal(e){
  const debtTotalValue=rowTotal(e.liabilities&&e.liabilities.debts);
  const guaranteeTotal=rowTotal(e.liabilities&&e.liabilities.guarantees);
  const arrearBalances=new Map();
  Object.entries(e.liabilities&&e.liabilities.arrears||{}).forEach(([id,row])=>{
   arrearBalances.set(String(id),num(row&&row.balance!=null?row.balance:row));
  });
  (e.arrears||[]).filter(row=>row&&row.status!=='paid').forEach((row,index)=>{
   const id=String(row.id||('operational_arrear_'+index));
   arrearBalances.set(id,Math.max(arrearBalances.get(id)||0,num(row.balance!=null?row.balance:row.amount)));
  });
  const arrearsTotal=Array.from(arrearBalances.values()).reduce((sum,value)=>sum+value,0);
  return debtTotalValue+guaranteeTotal+arrearsTotal;
 }
 function totalLiabilities(m){
  const e=syncFromLegacy(m);
  return debtTotal(e);
 }
 function netWorth(m){
  const e=ensure(m),assets=num(e.liquidCash)+num(e.dirtyMoney)+num(e.vaultReserve)+num(e.restrictedVaultReserve)+num(e.bankBalance);
  const investments=(e.investments||[]).reduce((n,x)=>n+num(x.marketValue||x.value||x.shares&&x.lastPrice*x.shares),0);
  const total=assets+investments+marketValue(e.assets.property)+marketValue(e.assets.business)+marketValue(e.assets.vehicles)-debtTotal(e);
  return Number.isFinite(total)?Math.round(total*100)/100:0;
 }
 function log(e,kind,sourceId,amount,reason,before,after){
  e.journal.push({id:String(sourceId||kind)+'_'+(e.journal.length+1),kind,sourceEventId:String(sourceId||kind),amount:round(amount),reason:String(reason||kind),before:round(before),after:round(after),turn:0});
  if(e.journal.length>5000)e.journal.splice(0,e.journal.length-5000);
 }
 function applyRoutineCost(m,amount,reason,eventId){
  const e=ensure(m);let due=round(amount);
  if(due<=0)return {ok:false,reason:'Gider pozitif olmalı.'};
  const sourceId=String(eventId||('routine_'+(e.journal||[]).length));
  if((e.journal||[]).some(x=>x.kind==='routine_cost'&&x.sourceEventId===sourceId))return {ok:true,duplicate:true,requested:round(amount),paid:0,arrears:0,ruinTriggered:false,netWorth:netWorth(m)};
  const before=netWorth(m),original=due;
  let paid=0;
  const wallet=Math.min(due,num(e.liquidCash));e.liquidCash-=wallet;due-=wallet;paid+=wallet;
  const bank=Math.min(due,num(e.bankBalance));e.bankBalance-=bank;due-=bank;paid+=bank;
  const reserveLimit=Math.min(num(e.vaultReserve),Math.max(0,num(e.vaultReserve)*0.05));
  const reserve=Math.min(due,reserveLimit);e.vaultReserve-=reserve;due-=reserve;paid+=reserve;
  if(due>0){
   const arrearId=sourceId+'_arrears',balance=round(due),note=String(reason||'Bekleyen gider');
   e.arrears.push({id:arrearId,amount:balance,balance,reason:note,createdAtTurn:Number(m.timeline&&m.timeline.sceneAdvances)||0,status:'unpaid'});
   e.liabilities.arrears[arrearId]={balance,note,sourceEventId:sourceId};
  }
  syncToLegacy(m);log(e,'routine_cost',sourceId,paid,reason,before,netWorth(m));
  return {ok:true,requested:original,paid:round(paid),arrears:round(due),ruinTriggered:false,netWorth:netWorth(m)};
 }
 function recordSevereCost(m,amount,reason,eventId){
  const e=ensure(m);const liquidity=num(e.liquidCash)+num(e.bankBalance)+num(e.vaultReserve),monthly=Math.max(1,num(m.hub&&m.hub.finance&&m.hub.finance.monthlyExpenses));
  if(liquidity>monthly*1.25)return {ok:true,fragile:false,chain:0};
  e.ruin.severeCostChain.push({id:String(eventId||'severe_'+e.ruin.severeCostChain.length),amount:round(amount),reason:String(reason||'Ağır maliyet'),turn:Number(m.timeline&&m.timeline.sceneAdvances)||0});
  e.ruin.severeCostChain=e.ruin.severeCostChain.slice(-3);
  if(e.ruin.severeCostChain.length>=3){
   e.ruin.status='dark_break';e.ruin.evidence.push({type:'fragile_severe_cost_chain',eventIds:e.ruin.severeCostChain.map(x=>x.id),reason:'Düşük likidite altında art arda üç ağır bedel.'});
   if(!e.scars.includes('ruin_scar'))e.scars.push('ruin_scar');
   syncToLegacy(m);
  }
  return {ok:true,fragile:true,chain:e.ruin.severeCostChain.length,ruinTriggered:e.ruin.status==='dark_break'};
 }
 function freezeAssets(m,amount,evidence){
  const e=ensure(m),proof=evidence||{};
  if(!proof.id||!proof.authority||!proof.reason||!proof.sourceEventId)return {ok:false,reason:'Varlık dondurma için karar, yetkili, gerekçe ve kaynak olay zorunlu.'};
  const n=round(amount);if(n<=0||n>e.vaultReserve)return {ok:false,reason:'Dondurulacak rezerv mevcut serbest rezervi aşamaz.'};
  const before=netWorth(m);e.vaultReserve-=n;e.restrictedVaultReserve+=n;
  e.ruin.status='restricted';e.ruin.evidence.push({type:'assets_restricted_by_authority',id:proof.id,authority:proof.authority,reason:proof.reason,sourceEventId:proof.sourceEventId,amount:n,turn:Number(m.timeline&&m.timeline.sceneAdvances)||0});
  if(!e.stain.includes('asset_freeze'))e.stain.push('asset_freeze');
  syncToLegacy(m);log(e,'asset_freeze',proof.sourceEventId,n,proof.reason,before,netWorth(m));
  return {ok:true,restricted:n,ruinStatus:e.ruin.status,netWorth:netWorth(m)};
 }
 function releaseRestrictedAssets(m,amount,evidence){
  const e=ensure(m),proof=evidence||{},n=round(amount);
  if(!proof.id||!proof.authority||!proof.reason||!proof.sourceEventId)return {ok:false,reason:'Rezerv serbest bırakma için doğrulanmış karar kaydı gerekli.'};
  if(n<=0||n>e.restrictedVaultReserve)return {ok:false,reason:'Dondurulmuş rezerv tutarı geçersiz.'};
  e.restrictedVaultReserve-=n;e.vaultReserve+=n;
  e.ruin.evidence.push({type:'restricted_assets_released',id:proof.id,authority:proof.authority,reason:proof.reason,sourceEventId:proof.sourceEventId,amount:n});
  if(e.restrictedVaultReserve===0&&e.ruin.status==='restricted')e.ruin.status='recovery_offer';
  syncToLegacy(m);return {ok:true,remainingRestricted:e.restrictedVaultReserve,ruinStatus:e.ruin.status};
 }
 function burnCapital(m,amount,decisionId,accepted,reason){
  const e=ensure(m);if(accepted!==true||!decisionId)return {ok:false,reason:'Sermaye kaybı ancak oyuncunun açıkça kabul ettiği riskli kararla uygulanabilir.'};
  const n=round(amount);if(n<=0||n>num(e.liquidCash)+num(e.vaultReserve))return {ok:false,reason:'Risk kaybı mevcut serbest sermayeyi aşamaz.'};
  const before=netWorth(m),preReserve=num(e.vaultReserve),wallet=Math.min(n,e.liquidCash);e.liquidCash-=wallet;
  const rest=n-wallet;e.vaultReserve-=rest;
  e.ruin.evidence.push({type:'player_burned_capital',decisionId,amount:n,reason:String(reason||'Oyuncunun kabul ettiği yüksek riskli yatırım kaybı'),turn:Number(m.timeline&&m.timeline.sceneAdvances)||0});
  const remainingLiquid=num(e.liquidCash)+num(e.bankBalance)+num(e.vaultReserve);
  const monthly=Math.max(1,num(m.hub&&m.hub.finance&&m.hub.finance.monthlyExpenses));
  const fraction=n/Math.max(1,before);
  if(fraction>=0.3||(remainingLiquid<monthly*2&&n>Math.max(100000,preReserve*0.05))){
   e.ruin.status='dark_break';if(!e.scars.includes('ruin_scar'))e.scars.push('ruin_scar');
  }else if(fraction>=0.1)e.ruin.status='warning';
  syncToLegacy(m);log(e,'capital_loss',decisionId,n,reason,before,netWorth(m));
  return {ok:true,loss:n,shareOfNetWorth:Number(fraction.toFixed(4)),ruinStatus:e.ruin.status,netWorth:netWorth(m)};
 }
 function openRecoveryOffer(m,offer){
  const e=ensure(m),o=clone(offer||{});
  if(!o.id||!o.title||!o.kind)return {ok:false,reason:'Kurtarma teklifi kimlik, başlık ve yöntem içermeli.'};
  if(!e.ruin.recoveryOffers.some(x=>x.id===o.id))e.ruin.recoveryOffers.push({...o,status:'available'});
  if(e.ruin.status==='dark_break'||e.ruin.status==='restricted')e.ruin.status='recovery_offer';
  return {ok:true,offers:clone(e.ruin.recoveryOffers)};
 }
 function acceptRecovery(m,offerId,proof){
  const e=ensure(m),o=e.ruin.recoveryOffers.find(x=>x.id===offerId&&x.status==='available');
  if(!o)return {ok:false,reason:'Aktif kurtarma teklifi bulunamadı.'};
  if(!proof||!proof.sourceEventId)return {ok:false,reason:'Kurtarma işleminin bir hikâye olayıyla bağlantısı olmalı.'};
  const cost=round(o.cost||0);if(cost>e.liquidCash+e.bankBalance)return {ok:false,reason:'Teklifin mali yükü karşılanamıyor.'};
  let rest=cost,wallet=Math.min(rest,e.liquidCash);e.liquidCash-=wallet;rest-=wallet;e.bankBalance-=rest;
  o.status='accepted';o.acceptedAtTurn=Number(m.timeline&&m.timeline.sceneAdvances)||0;
  e.ruin.status='recovering';e.ruin.evidence.push({type:'recovery_agreement',offerId,sourceEventId:proof.sourceEventId});
  syncToLegacy(m);return {ok:true,ruinStatus:e.ruin.status,scarRetained:e.scars.includes('ruin_scar')};
 }
 function stabilize(m,sourceEventId){
  const e=ensure(m);if(e.ruin.status!=='recovering'&&e.ruin.status!=='recovery_offer')return {ok:false,reason:'Kurtarma hattı açık değil.'};
  if(!sourceEventId)return {ok:false,reason:'İstikrar için hikâye olayı gerekli.'};
  e.ruin.status='stabilized';e.ruin.evidence.push({type:'stabilized',sourceEventId});
  if(!e.scars.includes('ruin_scar')&&e.ruin.evidence.some(x=>x.type==='player_burned_capital'||x.type==='assets_restricted_by_authority'||x.type==='fragile_severe_cost_chain'))e.scars.push('ruin_scar');
  return {ok:true,ruinStatus:e.ruin.status,scars:clone(e.scars)};
 }
 function validate(m){
  const e=ensure(m),errors=[];
  ['liquidCash','vaultReserve','restrictedVaultReserve','dirtyMoney','bankBalance'].forEach(k=>{if(!Number.isFinite(Number(e[k]))||Number(e[k])<0)errors.push(k+' invalid')});
  if(!['stable','warning','restricted','dark_break','recovery_offer','recovering','stabilized'].includes(e.ruin.status))errors.push('ruin status invalid');
  if(e.ruin.status==='dark_break'&&!e.ruin.evidence.some(x=>['player_burned_capital','assets_restricted_by_authority','fragile_severe_cost_chain'].includes(x.type)))errors.push('dark_break has no qualifying evidence');
  if(e.scars.includes('ruin_scar')&&!e.ruin.evidence.some(x=>['player_burned_capital','assets_restricted_by_authority','fragile_severe_cost_chain'].includes(x.type)))errors.push('ruin_scar has no qualifying evidence');
  return {ok:errors.length===0,errors,netWorth:netWorth(m)};
 }
 root.Miras3Economy={ensure,syncFromLegacy,syncToLegacy,totalLiabilities,netWorth,applyRoutineCost,recordSevereCost,freezeAssets,releaseRestrictedAssets,burnCapital,openRecoveryOffer,acceptRecovery,stabilize,validate};
})(window);
