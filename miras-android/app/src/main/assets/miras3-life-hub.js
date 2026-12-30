/* MIRAS 3.0 — persistent life hub. It is shown only after a real release pack is completed. */
(function(root){
 'use strict';
 function moneyFmt(v){return typeof money==='function'?money(v):new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(Number(v)||0)}
 function escText(v){return typeof esc==='function'?esc(String(v==null?'':v)):String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function current(){return !!(state&&state.gameMode==='miras3-preview'&&state.miras3&&state.miras3.enabled&&state.miras3.hub&&state.miras3.hub.unlocked)}
 function route(){return current()?root.Miras3Content.ROUTES[state.miras3.careerId]:null}
 function action(type,data){
  if(!current())return {ok:false,reason:'Yaşam merkezi henüz açılmadı.'};
  var h=state.miras3.hub;
  h.actionSequence=Math.max(0,Number(h.actionSequence)||0)+1;
  var payload=Object.assign({},data||{},{type:type,id:'life_'+state.miras3.episode.number+'_'+h.period+'_'+h.actionSequence});
  var result=root.MirasHub.action(state.miras3,payload);
  if(!result.ok){alert(result.reason||'İşlem başarısız.');return result}
  writeSave();
  render('İşlem kaydedildi.');
  return result;
 }
 function inputVal(id){var el=$(id);return el?el.value:''}
 function buttonHandler(id,fn){var el=$(id);if(el)el.onclick=fn}
 function render(message){
  if(!current())return false;
  var m=state.miras3,economy=root.Miras3Economy?root.Miras3Economy.syncFromLegacy(m):null,h=m.hub,d=root.MirasHub.dashboard(m),r=route(),done=Number(m.release&&m.release.completedThrough)||m.episode.completedChapterIds.length,loyaltyValues=Object.values(m.resources.loyalty||{}).map(Number).filter(Number.isFinite),standing=loyaltyValues.length?loyaltyValues.reduce(function(sum,value){return sum+value},0)/loyaltyValues.length:0;
  var debts=Object.entries(m.resources.debt||{}).filter(function(pair){return Number(pair[1].balance)>0});
  var debtIds=new Set(debts.map(function(pair){return pair[0]}));
  if(economy)Object.entries(economy.liabilities.arrears||{}).forEach(function(pair){
   if(Number(pair[1]&&pair[1].balance)>0&&!debtIds.has(pair[0])){
    debts.push([pair[0],Object.assign({note:pair[1].note||'Ödenmemiş gider',interestRate:0,latePeriods:0,liabilityType:'arrear'},pair[1])]);
    debtIds.add(pair[0]);
   }
  });
  var expenses=(h.finance.expenses||[]).filter(function(x){return x.active!==false});
  var vehicles=h.assets.vehicles||[],properties=h.assets.properties||[],notifications=h.phone.notifications||[];
  var family=h.family.members||[],portfolio=Object.entries(h.finance.portfolio||{});
  var nextPack=(h.period>=0?Math.floor(done/15)+1:1),nextEnd=Math.min(Number(m.episode.expectedChapters)||40,nextPack*15);
  var canContinue=!m.episode.completed&&done<40&&r&&r.chapters.length>=nextEnd;
  var overdue=debts.filter(function(pair){return pair[1].latePeriods>0});
  var debtHtml=debts.map(function(pair){return '<div class="life-list-row"><div><b>'+escText(pair[1].note||pair[0])+'</b><small>'+Number(pair[1].latePeriods||0)+' dönem gecikme · faiz %'+Math.round((Number(pair[1].interestRate)||0)*100)+'</small></div><strong>'+moneyFmt(pair[1].balance)+'</strong></div>'}).join('');
  var expenseHtml=expenses.map(function(x){return '<div class="life-list-row"><div><b>'+escText(x.label)+'</b><small>Her dönem · alacaklı: '+escText(x.creditorId||'Kayıtlı gider')+'</small></div><strong>'+moneyFmt(x.amount)+'</strong><button class="life-mini-button" data-life-expense-remove="'+escText(x.id)+'">Durdur</button></div>'}).join('');
  var vehicleHtml=vehicles.map(function(x){return '<div class="life-list-row"><div><b>'+escText(x.name)+'</b><small>Aylık kullanım: '+moneyFmt(x.monthlyCost||0)+'</small></div><strong>'+moneyFmt(x.marketValue)+'</strong><button class="life-mini-button" data-life-vehicle-sell="'+escText(x.id)+'">Sat</button></div>'}).join('');
  var propertyHtml=properties.map(function(x){return '<div class="life-list-row"><div><b>'+escText(x.name)+'</b><small>Aylık kira geliri: '+moneyFmt(x.rent||0)+'</small></div><strong>'+moneyFmt(x.marketValue)+'</strong></div>'}).join('');
  var familyHtml=family.map(function(x){return '<div class="life-family-row"><div class="life-family-head"><b>'+escText(x.name)+'</b><span>Güven '+Math.round(x.trust||0)+'/100</span></div><div class="life-meter"><i style="width:'+Math.max(0,Math.min(100,Number(x.relation)||0))+'%"></i></div><small>İlişki '+Math.round(x.relation||0)+'/100 · Sağlık '+Math.round(x.health||0)+'/100</small></div>'}).join('');
  var notificationHtml=notifications.slice(0,10).map(function(x){return '<article class="life-notice '+(x.read?'':'is-new')+'"><small>'+escText(x.title||x.type)+' · Dönem '+Number(x.period||0)+'</small><p>'+escText(x.message||'')+'</p></article>'}).join('');
  var portfolioHtml=portfolio.map(function(pair){var stock=root.MirasHub.STOCKS.find(function(x){return x.symbol===pair[0]});return '<div class="life-list-row"><div><b>'+escText(stock?stock.name:pair[0])+'</b><small>'+Number(pair[1].shares||0)+' adet</small></div><strong>'+moneyFmt((Number(pair[1].shares)||0)*(Number(h.finance.market.prices[pair[0]])||0))+'</strong></div>'}).join('');
  var familyOptions=family.map(function(x){return '<option value="'+escText(x.id)+'">'+escText(x.name)+'</option>'}).join('');
  var debtOptions=debts.map(function(pair){return '<option value="'+escText(pair[0])+'">'+escText(pair[1].note||pair[0])+' · '+moneyFmt(pair[1].balance)+'</option>'}).join('');
  var stockOptions=root.MirasHub.STOCKS.map(function(x){return '<option value="'+escText(x.symbol)+'">'+escText(x.name)+' · '+moneyFmt(h.finance.market.prices[x.symbol])+'</option>'}).join('');
  setTop(false);$('stage').style.display='block';$('stage').style.backgroundImage="url('art/city.webp'),url('art/city.svg')";
  $('stage').innerHTML='<div class="stage-atmosphere" aria-hidden="true"></div><div class="stage-menu-copy"><span class="overline">MİRAS 3.1 · HAYATININ YENİ DÖNEMİ</span><strong>YAŞAM MERKEZİ</strong><em>'+escText(state.playerName)+' · '+escText(r.name)+'</em></div>';
  $('ui').style.maxHeight='100%';$('ui').style.background='linear-gradient(180deg,rgba(5,8,14,.08),rgba(5,8,14,.97) 14%,#070a10 100%)';
  $('in').innerHTML='<main class="life-hub-screen">'+
   '<header class="life-hub-header"><div><div class="eyebrow">YAYIN PAKETİ TAMAMLANDI · DÖNEM '+Number(h.period||0)+'</div><h1 class="scene-title">'+escText(state.playerName)+'</h1><p class="scene-text">'+escText(r.name)+' kariyerinde ilk 15 bölümlük paket tamamlandı. Kararların, ilişkilerin ve borçların aynı kayıtta korunuyor.</p></div><div class="life-pack-mark"><b>'+done+'/40</b><small>SEZON</small></div></header>'+
   (message?'<div class="safe-banner">'+escText(message)+'</div>':'')+
   '<section class="life-stat-grid"><div class="life-stat"><small>Temiz nakit</small><strong>'+moneyFmt(d.cleanMoney)+'</strong></div><div class="life-stat"><small>Kirli para</small><strong>'+moneyFmt(d.dirtyMoney)+'</strong></div><div class="life-stat"><small>Banka</small><strong>'+moneyFmt(d.bankBalance)+'</strong></div><div class="life-stat"><small>Kasa rezervi</small><strong>'+moneyFmt(d.vaultReserve)+'</strong></div><div class="life-stat"><small>Toplam borç</small><strong>'+moneyFmt(d.debt)+'</strong></div><div class="life-stat"><small>Net varlık</small><strong>'+moneyFmt(d.netWorth)+'</strong></div><div class="life-stat"><small>Kredi puanı</small><strong>'+Math.round(h.finance.creditScore||0)+'/100</strong></div><div class="life-stat"><small>İttifak güveni</small><strong>'+Math.round(standing)+'</strong></div><div class="life-stat"><small>Baskı</small><strong>'+Math.round(m.resources.heat||0)+'/100</strong></div></section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">NAKİT AKIŞI</span><h2>Gelir ve giderler</h2></div><span class="life-pill">Dönem '+Number(h.period||0)+'</span></div><div class="life-list-row"><span>Aylık gelir</span><b>'+moneyFmt((Number(h.finance.monthlyIncome)||0)+(Number(h.finance.monthlyRentalIncome)||0))+'</b></div><div class="life-list-row"><span>Düzenli gider</span><b>'+moneyFmt(d.monthlyExpenses)+'</b></div><div class="life-list-row"><span>Gecikmiş borç</span><b>'+overdue.length+' alacaklı</b></div><button class="life-primary" id="lifeAdvancePeriod">Bir ay ilerlet · hesapları kapat</button><p class="life-note">Her dönem; gelir ve kiralar eklenir, borç faizi hesaplanır, düzenli giderler ödenir. Yetmeyen tutarlar borca dönüşür ve telefon bildirimi oluşturur.</p></section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">BANKA</span><h2>Hesap işlemleri</h2></div></div><label for="lifeBankAmount">Tutar</label><input id="lifeBankAmount" type="number" min="1" step="1" placeholder="Örn. 1500 TL"><div class="life-button-row"><button class="life-secondary" id="lifeDeposit">Temiz parayı yatır</button><button class="life-secondary" id="lifeWithdraw">Bankadan çek</button></div></section>'+'\n   '+ '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">KORUNAN SERVET</span><h2>Kasa rezervi</h2></div><span class="life-pill">'+moneyFmt(d.vaultReserve)+'</span></div><p class="life-note">Kasa rezervi günlük cüzdan bakiyesinden ayrıdır. Küçük ve olağan giderler için koruma sağlar; büyük bir çöküş ancak gerçek bir risk veya varlık kısıtlamasıyla oluşur.</p><label for="lifeVaultAmount">Rezerv işlem tutarı</label><input id="lifeVaultAmount" type="number" min="1" step="1" placeholder="Örn. 5000 TL"><div class="life-button-row"><button class="life-secondary" id="lifeVaultDeposit">Kasaya aktar</button><button class="life-secondary" id="lifeVaultWithdraw">Kasadan cüzdana al</button></div></section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">BORÇ YÖNETİMİ</span><h2>Alacaklılar</h2></div></div>'+(debtHtml||'<p class="life-empty">Açık borcun bulunmuyor.</p>')+(debts.length?'<label for="lifeDebtSelect">Ödenecek borç</label><select id="lifeDebtSelect">'+debtOptions+'</select><label for="lifeDebtAmount">Ödeme tutarı · boş bırakılırsa tamamı</label><input id="lifeDebtAmount" type="number" min="0" step="1" placeholder="Tüm borç için boş bırak"><button class="life-primary" id="lifePayDebt">Borç öde</button>':'')+'</section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">EV VE YAŞAM</span><h2>Araçlar ve mülkler</h2></div></div>'+(h.assets.home?'<div class="life-list-row"><div><b>'+escText(h.assets.home.name)+'</b><small>Ana konut</small></div><strong>'+moneyFmt(h.assets.home.marketValue)+'</strong></div>':'<p class="life-empty">Henüz ana konutun yok.</p>')+(vehicleHtml||'<p class="life-empty">Henüz araç satın almadın.</p>')+(propertyHtml||'')+'<div class="life-form-grid"><div><label for="lifeVehicleName">Araç adı</label><input id="lifeVehicleName" maxlength="40" placeholder="Şehir otomobili"></div><div><label for="lifeVehiclePrice">Araç bedeli</label><input id="lifeVehiclePrice" type="number" min="1" placeholder="TL"></div><div><label for="lifeVehicleCost">Aylık kullanım gideri</label><input id="lifeVehicleCost" type="number" min="0" placeholder="TL"></div></div><button class="life-primary" id="lifeBuyVehicle">Araç satın al</button><div class="life-form-grid"><div><label for="lifeHomeName">Ev adı</label><input id="lifeHomeName" maxlength="40" placeholder="Yeni ev"></div><div><label for="lifeHomePrice">Ev bedeli</label><input id="lifeHomePrice" type="number" min="1" placeholder="TL"></div></div><button class="life-secondary" id="lifeBuyHome">Ana konut satın al</button></section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">DÜZENLİ ÖDEMELER</span><h2>Gider takibi</h2></div></div>'+(expenseHtml||'<p class="life-empty">Düzenli gider eklenmemiş.</p>')+'<div class="life-form-grid"><div><label for="lifeExpenseName">Gider adı</label><input id="lifeExpenseName" maxlength="50" placeholder="Kira, aidat, fatura"></div><div><label for="lifeExpenseAmount">Aylık tutar</label><input id="lifeExpenseAmount" type="number" min="1" placeholder="TL"></div></div><button class="life-secondary" id="lifeAddExpense">Düzenli gider ekle</button></section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">AİLE</span><h2>Yakınların</h2></div></div>'+(familyHtml||'<p class="life-empty">Henüz aile üyesi kaydı yok.</p>')+(family.length?'<label for="lifeFamilySelect">Destek gönder</label><select id="lifeFamilySelect">'+familyOptions+'</select><label for="lifeGiftAmount">Destek tutarı</label><input id="lifeGiftAmount" type="number" min="1" placeholder="TL"><button class="life-secondary" id="lifeGift">Aile desteği gönder</button>':'')+'</section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">YATIRIM</span><h2>Portföyün</h2></div></div>'+(portfolioHtml||'<p class="life-empty">Henüz yatırımın yok.</p>')+'<label for="lifeStockSelect">Varlık</label><select id="lifeStockSelect">'+stockOptions+'</select><label for="lifeStockShares">Adet</label><input id="lifeStockShares" type="number" min="1" step="1" value="1"><div class="life-button-row"><button class="life-secondary" id="lifeBuyStock">Yatırım al</button><button class="life-secondary" id="lifeSellStock">Yatırım sat</button></div><p class="life-note">Yatırım fiyatları oyun içi simülasyondur; gerçek piyasa verisi değildir.</p></section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">TELEFON</span><h2>Bildirimler</h2></div><span class="life-pill">'+notifications.length+' bildirim</span></div>'+(notificationHtml||'<p class="life-empty">Yeni bildirim yok.</p>')+'</section>'+
   '<section class="life-panel"><div class="life-panel-head"><div><span class="eyebrow">KARARLARIN</span><h2>Hikâye hafızası</h2></div></div><div class="life-list-row"><span>Kaydedilen seçim</span><b>'+m.storyMemory.choices.length+'</b></div><div class="life-list-row"><span>Bekleyen gecikmiş sonuç</span><b>'+m.pendingConsequences.length+'</b></div><div class="life-list-row"><span>Kapanan yollar</span><b>'+m.sealedDoors.length+'</b></div><button class="life-secondary" id="lifeStoryLedger">Karar defterini aç</button></section>'+
   (canContinue?'<section class="life-panel life-next-pack"><div class="eyebrow">YENİ HİKÂYE PAKETİ YAYINDA</div><h2>Hikâyeye geri dön</h2><p class="life-note">'+(done+1)+'–'+nextEnd+' bölümleri aynı kayıtla oynayabilirsin. Eski kararların korunur.</p><button class="life-primary" id="lifeNextPack">Sonraki pakete devam et</button></section>':'<section class="life-panel life-next-pack"><div class="eyebrow">SONRAKİ YAYIN BEKLENİYOR</div><h2>Hayatın devam ediyor</h2><p class="life-note">Yeni hikâye paketi yayımlandığında aynı kayıt, aile bağları, varlıklar ve seçimlerinle kaldığın yerden devam edeceksin.</p></section>')+
   '</main>';
  buttonHandler('lifeAdvancePeriod',function(){if(!confirm('Bir oyun ayı ilerlesin mi? Gelir, faiz ve düzenli giderler uygulanacak.'))return;action('period.advance',{})});
  buttonHandler('lifeVaultDeposit',function(){action('vault.deposit',{amount:Number(inputVal('lifeVaultAmount'))})});
  buttonHandler('lifeVaultWithdraw',function(){action('vault.withdraw',{amount:Number(inputVal('lifeVaultAmount'))})});
  buttonHandler('lifeDeposit',function(){action('bank.deposit',{amount:Number(inputVal('lifeBankAmount'))})});
  buttonHandler('lifeWithdraw',function(){action('bank.withdraw',{amount:Number(inputVal('lifeBankAmount'))})});
  buttonHandler('lifePayDebt',function(){action('debt.pay',{creditorId:inputVal('lifeDebtSelect'),amount:Number(inputVal('lifeDebtAmount'))||0,useBank:true})});
  buttonHandler('lifeBuyVehicle',function(){action('vehicle.purchase',{name:inputVal('lifeVehicleName').trim(),amount:Number(inputVal('lifeVehiclePrice')),monthlyCost:Number(inputVal('lifeVehicleCost'))||0,assetId:'vehicle_'+((h.assets.vehicles||[]).length+1)})});
  buttonHandler('lifeBuyHome',function(){action('home.purchase',{name:inputVal('lifeHomeName').trim()||'Ana konut',amount:Number(inputVal('lifeHomePrice')),assetId:'home_'+(h.period+1)})});
  buttonHandler('lifeAddExpense',function(){action('expense.add',{expenseId:'user_expense_'+(h.actionSequence+1),label:inputVal('lifeExpenseName').trim(),amount:Number(inputVal('lifeExpenseAmount'))})});
  buttonHandler('lifeGift',function(){action('family.gift',{personId:inputVal('lifeFamilySelect'),amount:Number(inputVal('lifeGiftAmount'))})});
  buttonHandler('lifeBuyStock',function(){action('investment.buy',{symbol:inputVal('lifeStockSelect'),amount:Number(inputVal('lifeStockShares'))})});
  buttonHandler('lifeSellStock',function(){action('investment.sell',{symbol:inputVal('lifeStockSelect'),amount:Number(inputVal('lifeStockShares'))})});
  document.querySelectorAll('[data-life-vehicle-sell]').forEach(function(b){b.onclick=function(){action('vehicle.sell',{assetId:b.dataset.lifeVehicleSell})}});
  document.querySelectorAll('[data-life-expense-remove]').forEach(function(b){b.onclick=function(){action('expense.remove',{expenseId:b.dataset.lifeExpenseRemove})}});
  buttonHandler('lifeStoryLedger',function(){root.Miras3UI.showLedger()});
  buttonHandler('lifeNextPack',function(){
   var result=root.MirasHub.startNextReleasePack(m,r.chapters.length);
   if(!result.ok){alert(result.reason||'Yeni paket başlatılamadı.');return}
   writeSave();root.Miras3UI.renderScene();
  });
  return true;
 }
 root.Miras3LifeHub={render:render,action:action,isUnlocked:current};
})(window);
