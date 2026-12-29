/* MIRAS 3.2 — persistent personal character arcs, conditional scenes and multiple endings. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,Number(n)||0));
 const STORIES={
  underworld:{
   sarp:{role:'mentor_alacakli',goal:'Aile borcunu kendi kontrolünde tutarken limandaki nüfuzunu korumak.',pressure:'Eski defterdeki tutarsızlık ortaya çıkarsa yıllardır kurduğu düzen sarsılacak.',question:'Bana verdiğin sözü mü tutacaksın, yoksa borcun arkasındaki gerçeği mi arayacaksın?',secret:'Borcun bir bölümünün daha önce tahsil edildiğini biliyor.'},
   nesrin:{role:'family',goal:'Aileyi borç ve ekip baskısından uzak tutup dükkânı yaşatmak.',pressure:'Evin teminat gösterilmesi ve çocuklarının tehlikeye girmesi.',question:'Bu evde yeniden huzur kurabilecek misin?',secret:'Babanın son döneminde tuttuğu ayrı bir hesap defteri var.'},
   cem:{role:'ally',goal:'Aileye sadık kalıp limandan bağımsız, temiz bir geçim yolu kurmak.',pressure:'Sadakati ile kendi geleceği arasında kalmak.',question:'Beni yalnızca zor zamanda mı hatırlayacaksın?',secret:'Eski tahsilatın bir tanığını tanıyor.'},
   demirhan:{role:'rival',goal:'Liman çevresindeki güç dengesinde kendi grubunun konumunu büyütmek.',pressure:'Oyuncunun elindeki belgelerin kendi pazarlık gücünü zayıflatması.',question:'Beni tehdit mi, anlaşma yapılabilecek biri mi olarak göreceksin?',secret:'Karşılıklı çıkar sağlayan eski bir anlaşmanın kopyası onda.'}
  },
  law:{
   selin:{role:'mentor',goal:'Genç meslektaşının delile ve meslek etiğine bağlı bir hukukçu olmasını sağlamak.',pressure:'Hızlı sonuç uğruna usul ve müvekkil güveninin zedelenmesi.',question:'Kazanmak uğruna hangi mesleki sınırı aşmayacaksın?',secret:'Dosyadaki ilk tarih uyuşmazlığını daha önce fark etmişti.'},
   baran:{role:'client',goal:'Hakkını korumak ve kendisini dinleyen bir hukukçu bulmak.',pressure:'Beyanlarının çelişkili görünmesi ve özel hayatının açığa çıkması.',question:'En zor anımda bana inanacak mısın?',secret:'İlk ifadesinde söylemediği önemli bir ayrıntı var.'},
   murat:{role:'rival',goal:'Karşı tarafın iddialarını usul ve delil üzerinden çürütmek.',pressure:'Dosyadaki gerçek bir belgenin kendi savunmasını zayıflatması.',question:'Beni kişisel düşman mı, ciddi bir meslektaş mı sayacaksın?',secret:'Ek belgenin teslim zincirindeki açığı biliyor.'},
   elif:{role:'ally',goal:'Belge zincirini korumak ve dosyada görünmeyen gerçeğin ortaya çıkmasını sağlamak.',pressure:'Tanıklık ederse iş ve güvenlik bakımından sorun yaşaması.',question:'Sana güvenirsem gerçeği koruyabilecek misin?',secret:'Ek sayfanın kimin elinden geçtiğini gördü.'}
  },
  public:{
   leyla:{role:'mentor_authority',goal:'Usule uygun, denetlenebilir ve vatandaşa hesap veren bir hizmet süreci kurmak.',pressure:'Kurum içi baskı nedeniyle eksik raporun kapatılması.',question:'Kolay olanı mı, denetlenebilir olanı mı seçeceksin?',secret:'Eksik imzanın hangi görev zincirinden kaynaklandığını biliyor.'},
   erdem:{role:'authority',goal:'Kurumu ve kendi görev konumunu koruyarak krizi yönetmek.',pressure:'Açık bir hatanın üst makamlara ve kamuya yansıması.',question:'Yetki sınırını korurken gerçeği de açıklayabilecek misin?',secret:'Bütçe kararının arkasındaki yazılı talimatı saklıyor.'},
   ayse:{role:'community',goal:'Mahallesine verilen hizmet sözlerinin somut takvime dönüşmesini sağlamak.',pressure:'Yıllardır bekleyen hizmetin yine ertelenmesi.',question:'Bizi dinlediğini sözle değil, hangi sonuçla göstereceksin?',secret:'Mahalle sakinlerinin imzaladığı eski başvuru listesi onda.'},
   mert:{role:'ally',goal:'Vatandaş başvurularının kaybolmadığı ve izlenebildiği bir kayıt düzeni kurmak.',pressure:'Kurumun bilgi saklaması ve başvuruların gecikmesi.',question:'Kayıtları görünür kılmama izin verecek misin?',secret:'Önceki başvuruların tarih damgalarını sakladı.'}
  },
  athlete:{
   kaan:{role:'mentor_authority',goal:'Oyuncuyu sakatlık riskini büyütmeden geliştirmek ve takım dengesini korumak.',pressure:'Kulüp yönetiminin kısa vadeli performans beklentisi.',question:'Kariyerini bir maçlık başarıya feda etmeyecek misin?',secret:'Kulüp sağlık ekibinin önceki raporunu değiştirmesi için baskı gördü.'},
   arda:{role:'agent',goal:'Oyuncu için güçlü bir sözleşme ve kendi temsil payını güvenceye almak.',pressure:'Süre ve rol maddesi olmayan teklifin boşa çıkması.',question:'Bana güvenip pazarlık yetkisini verecek misin?',secret:'Alternatif kulüpten gelen teklifin süresini biliyor.'},
   selcuk:{role:'rival',goal:'İlk on birdeki yerini korurken takım içindeki saygınlığını kaybetmemek.',pressure:'Yeni oyuncunun yükselişi ve adil olmayan rekabet.',question:'Beni rakip olarak mı, takım arkadaşı olarak mı göreceksin?',secret:'Kendi sakatlığını teknik ekipten sakladı.'},
   mother:{role:'family',goal:'Oyuncunun sağlığını ve aile bağını profesyonel baskıdan korumak.',pressure:'Menajer ve kulüp kararlarının aile hayatını belirlemesi.',question:'Başarı uğruna kendini ve aileni ihmal edecek misin?',secret:'Oyuncunun çocukluk döneminden kalan sağlık kaydını saklıyor.'}
  },
  entrepreneur:{
   nihat:{role:'supplier_mentor',goal:'Düzenli tahsilat yapan, sözünde duran bir işletmeyle uzun vadeli çalışmak.',pressure:'Ödenmeyen faturalar ve plansız stok siparişi.',question:'Sözünü tutan bir ortak olabilir misin?',secret:'Rakip tedarikçinin fiyat kırma planını biliyor.'},
   esra:{role:'ally',goal:'Dükkânı modernleştirip müşteri deneyimini iyileştirmek.',pressure:'Aile içi kararların ve nakit sıkışıklığının işi durdurması.',question:'Fikirlerime gerçekten alan açacak mısın?',secret:'Küçük bir pilot satış kanalı hazırladı.'},
   anne:{role:'family',goal:'Aile emeğini korumak ve dükkânın borç yüzünden kapanmasını önlemek.',pressure:'İşin büyümesi adına evin birikiminin riske atılması.',question:'Aile birikimini hangi şartta riske edeceksin?',secret:'Dükkânın ilk yıllarından kalma müşteri borç defteri onda.'},
   musteri:{role:'customer',goal:'Dürüst fiyat, güvenilir ürün ve satış sonrası çözüm bulmak.',pressure:'Kalitesiz ürün veya tutulmayan teslim sözü.',question:'Bir sorun çıktığında müşterinin yanında duracak mısın?',secret:'Ürün kalitesiyle ilgili eski bir tedarikçi şikâyeti biliyor.'}
  },
  corporate:{
   didem:{role:'mentor_authority',goal:'Ekibin ölçülebilir sonuç üretmesini ve yönetime karşı güvenilir kalmasını sağlamak.',pressure:'Yanlış raporun yöneticilik kararlarını bozması.',question:'Veri eksikken kesin konuşmayacak mısın?',secret:'Önceki ekibin raporda kullandığı eski tabloyu biliyor.'},
   burcu:{role:'ally_hr',goal:'Adil görev dağılımı ve güvenli çalışma düzeni kurmak.',pressure:'Ekip içi kayırmacılık ve açıkça konuşulmayan iş yükü.',question:'Herkes için aynı kuralı uygulayacak mısın?',secret:'İş yükü dağılımındaki eşitsizliğe dair kayıt tuttu.'},
   okan:{role:'rival',goal:'Emeğinin görünmesini ve terfi fırsatını kaybetmemek.',pressure:'Başkasının başarısının kendi katkısını gölgede bırakması.',question:'Rekabet ederken emeğimi de teslim edecek misin?',secret:'Raporun eksik kısmını daha önce tamamlamıştı.'},
   anne:{role:'family',goal:'Çocuğunun işte ilerlerken sağlığını ve aile yaşamını kaybetmemesi.',pressure:'Fazla mesai ve iş stresinin eve taşınması.',question:'Kariyerin hayatının tamamı hâline mi gelecek?',secret:'Ailede benzer bir tükenmişlik dönemini yaşamış.'}
  },
  creator:{
   eda:{role:'mentor_editor',goal:'İzleyiciyi yanıltmadan güçlü ve sürdürülebilir bir yayın çizgisi oluşturmak.',pressure:'İzlenme baskısı yüzünden doğrulama standardının düşmesi.',question:'İzlenme azalsa da doğruluğu savunacak mısın?',secret:'İlk yayın fikrinin kaynak notlarında eksik bir doğrulama var.'},
   mert:{role:'agent',goal:'İçeriği ticari değere dönüştürmek ve ajans anlaşmasını büyütmek.',pressure:'Sponsorun editoryal kararlara müdahalesi.',question:'Ticari fırsat için yayın çizgini değiştirecek misin?',secret:'Sponsorun içerik üzerinde ön onay istediğini biliyor.'},
   deniz:{role:'ally_source',goal:'Hikâyesinin doğru aktarılmasını ve kimliğinin korunmasını sağlamak.',pressure:'Kaynağın kimliğinin açığa çıkması.',question:'Sana anlattıklarımı koruyabilecek misin?',secret:'Haberi doğrulayacak ikinci bir belgeye ulaşabilir.'},
   anne:{role:'family',goal:'Çocuğunun görünürlük uğruna özel hayatını ve güvenliğini kaybetmemesi.',pressure:'Yayınların aileyi ve evi hedef hâline getirmesi.',question:'Kamerayı kapatman gereken anı anlayacak mısın?',secret:'Aileyi tanıyan birinin yayınları takip ettiğini fark etti.'}
  },
  politics:{
   turan:{role:'mentor_authority',goal:'Bütçe ve yetki sınırları içinde sürdürülebilir hizmet üretmek.',pressure:'Gerçekçi olmayan vaatlerin kurumsal güveni yıkması.',question:'Veremeyeceğin sözü vermeden destek toplayabilecek misin?',secret:'Bütçe planında ertelenmiş bir altyapı kalemi var.'},
   elif:{role:'rival',goal:'Yönetimi denetlemek ve muhalefet görevini etkili biçimde yürütmek.',pressure:'Şeffaflık eksikliğinin kendi siyasi eleştirisini de zayıflatması.',question:'Beni susturmak yerine denetime ortak edebilir misin?',secret:'Bağımsız denetim için gerekli eski evrakın yerini biliyor.'},
   zeynep:{role:'community',goal:'Mahallesinin altyapı sorununa takvimli ve ölçülebilir çözüm bulmak.',pressure:'Verilen sözlerin toplantıdan sonra unutulması.',question:'Mahallenin sorununu gündemde tutabilecek misin?',secret:'Sorunun hangi yağışlarda tekrarlandığını gösteren kayıt tuttu.'},
   can:{role:'ally',goal:'Gönüllüleri kalıcı bir hizmet ağına dönüştürmek.',pressure:'Gönüllü emeğinin yalnızca kampanya döneminde kullanılması.',question:'Bizi yalnızca ihtiyaç duyduğunda mı çağıracaksın?',secret:'Mahalleler arası ortak çalışma grubu kurabilir.'},
   nermin:{role:'community',goal:'Yaşlı ve desteğe ihtiyaç duyan sakinlerin karar süreçlerinde temsil edilmesi.',pressure:'Toplantılarda kırılgan grupların sesinin duyulmaması.',question:'Kimsenin geride kalmamasını nasıl sağlayacaksın?',secret:'Destek bekleyen hanelerin güncel olmayan listesini düzeltebilir.'},
   bora:{role:'ally',goal:'Mahalle projelerinde ölçülebilir sonuç ve hesap verebilirlik sağlamak.',pressure:'Kaynakların tanıdıklara aktarılması ve gönüllü güveninin kırılması.',question:'Projeyi kişilere değil, açık kurallara bağlayacak mısın?',secret:'Önceki gönüllü bütçesindeki bir harcama hatasını biliyor.'}
  }
 };
 const ENDINGS={
  trusted_ally:{title:'Güvene dayalı ortaklık',text:'Aranızdaki bağ güçlendi. Bu karakter kritik anlarda yanında durmaya ve kendi kaynaklarını ortak hedef için kullanmaya hazır.'},
  earned_respect:{title:'Kazanılmış saygı',text:'Her konuda aynı fikirde değilsiniz; fakat karakter kararlarının arkasında durduğunu gördü. İlişkiniz karşılıklı saygıya dönüştü.'},
  independent_path:{title:'Ayrı ama saygılı yollar',text:'Bu karakter kendi hedefini seçti. Bağınız tamamen kopmadı ancak artık kararlarını senden bağımsız veriyor.'},
  broken_bond:{title:'Güvenin kırılması',text:'Biriken kararlar aranızdaki bağı zedeledi. Eski yakınlık geri gelmeyecek; bazı yardımlar ve seçenekler kapandı.'},
  uneasy_alliance:{title:'Temkinli birliktelik',text:'İlişki sürüyor ancak karakter seni izlemeye devam edecek. Yeni bir hata, bağın kopmasına neden olabilir.'}
 };
 function profileFor(routeId,id,person){
  const spec=STORIES[routeId]&&STORIES[routeId][id]||{};
  const sprite=person&&person.sprite||'ally';
  let role=spec.role||({mentor:'mentor',mother:'family',rival:'rival',police:'authority'}[sprite]||'observer');
  return {id,name:person&&person.name||id,role,goal:spec.goal||'Kendi çıkarını ve değerlerini koruyarak bu hikâyede yerini belirlemek.',pressure:spec.pressure||'Oyuncunun kararlarının kendi geleceğini değiştirmesi.',question:spec.question||'Bu kararların sonunda aramızdaki ilişki neye dönüşecek?',secret:spec.secret||'Henüz açığa çıkmamış kişisel bir bilgi.',trust:50,respect:50,resentment:0,agency:25,pressureScore:0,secretProgress:0,secretRevealed:false,stance:'neutral',lastChoiceId:null,lastSceneId:null,lastImpact:null,endingId:null};
 }
 function ensure(m,route){
  if(!m||!route)return null;
  m.characters=m.characters||{};
  const c=m.characters;
  c.profiles=c.profiles||{};
  c.arcHistory=Array.isArray(c.arcHistory)?c.arcHistory:[];
  c.arcEndings=c.arcEndings||{};
  c.arcEndingHistory=Array.isArray(c.arcEndingHistory)?c.arcEndingHistory:[];
  c.relationships=c.relationships||{};
  Object.keys(route.cast||{}).forEach(id=>{
   if(id==='player')return;
   if(!c.profiles[id])c.profiles[id]=profileFor(route.id,id,route.cast[id]);
   else{
    const base=profileFor(route.id,id,route.cast[id]);
    Object.keys(base).forEach(k=>{if(c.profiles[id][k]===undefined)c.profiles[id][k]=base[k]});
   }
   if(c.relationships[id]===undefined)c.relationships[id]=c.profiles[id].trust;
  });
  c.grudges=Array.isArray(c.grudges)?c.grudges:[];
  return c;
 }
 function classify(choice){
  const text=[choice&&choice.narrativeOutcomeType,choice&&choice.id,choice&&choice.title].join(' ').toLocaleLowerCase('tr-TR');
  const stains=(choice&&choice.storyEffect&&choice.storyEffect.stainsAdd||[]).concat(choice&&choice.effects&&choice.effects.resources&&choice.effects.resources.stainAdd||[]);
  const grudges=choice&&choice.storyEffect&&choice.storyEffect.grudgesAdd||[];
  if(stains.length||grudges.length||/privacy_breach|conceal|scapegoat|institutional_denial|false_report|coverup|accept_gift|expose_source|sponsor_control|silent_edit|ragebait|favor_supporters|vote_trade|attack_claimants|betray|without_proof|reckless|rush_purchase|overpromise|nepotism|accuse|sustur|gizle|kanıtsız|sızdır|sakla/.test(text))return 'harmful';
  if(/protect|due_process|audit|transparent|fair|recovery|independent|evidence|accountability|service_first|correction|consult|team_support|development_plan|quiet_performance|responsible|customer_notice|joint|pilot|stay_and_develop|refuse|truth|honest|adil|koru|kanıt|şeffaf|uzlaş|düzelt|sorumlu|bağımsız/.test(text))return 'constructive';
  if(/salary_pressure|individual_pressure|self_promotion|max_credit|race_to_bottom|political_priority|trend_growth|shortcut|pressure|hızlı|acele|baskı/.test(text))return 'pressured';
  return 'mixed';
 }
 function roleDelta(role,kind){
  const family=/family/.test(role),mentor=/mentor|authority|editor/.test(role),rival=/rival/.test(role),ally=/ally/.test(role),customer=/customer|community|client/.test(role);
  let trust=kind==='constructive'?5:kind==='harmful'?-7:kind==='pressured'?-3:0;
  let respect=kind==='constructive'?3:kind==='harmful'?-2:kind==='pressured'?-2:1;
  let resentment=kind==='harmful'?8:kind==='pressured'?4:kind==='constructive'?-2:0;
  let agency=kind==='constructive'?3:kind==='harmful'?-2:1;
  let pressure=kind==='harmful'?4:kind==='pressured'?5:kind==='constructive'?-2:0;
  if(family){if(kind==='harmful'||kind==='pressured'){trust-=2;pressure+=2}else if(kind==='constructive')trust+=1}
  if(mentor){if(kind==='constructive')respect+=2;if(kind==='harmful')resentment+=2}
  if(rival){if(kind==='constructive'){respect+=2;resentment-=1}else if(kind==='harmful'){respect-=1;resentment+=2}}
  if(ally&&kind==='constructive')agency+=2;
  if(customer&&kind==='constructive')trust+=2;
  return {trust,respect,resentment,agency,pressure};
 }
 function installContent(content){
  const routes=content&&content.ROUTES||{};
  Object.keys(routes).forEach(routeId=>{
   const route=routes[routeId];
   (route.chapters||[]).forEach(scene=>{
    const people=(scene.cast||[]).filter(id=>id!=='player'&&route.cast[id]);
    (scene.choices||[]).forEach(choice=>{
     const fx=choice.storyEffect||{};
     const kind=classify(choice);
     fx.characterImpacts=people.map(id=>({personId:id,priority:id===scene.questionOwner?'primary':'observer',kind,source:'scene_cast'}));
     const cooperative=/protect|joint|partner|settlement|reconcil|support|consult|team|trust|fair|ethical|cooperat|uzlaş|ortak|koru|güven/.test([choice.id,choice.title].join(' ').toLocaleLowerCase('tr-TR'));
     if(cooperative&&Number(scene.chapter)>=4)fx.characterGate={personId:scene.questionOwner,minTrust:32,maxResentment:72};
     choice.storyEffect=fx;
    });
   });
  });
  return {routes:Object.keys(routes).length,characters:Object.keys(routes).reduce((n,id)=>n+Object.keys(routes[id].cast||{}).filter(k=>k!=='player').length,0)};
 }
 function updateStance(p){
  if(p.resentment>=62||p.trust<=22)p.stance='hostile';
  else if(p.trust>=68&&p.respect>=58&&p.resentment<25)p.stance='supportive';
  else if(p.trust<38)p.stance='guarded';
  else if(p.respect>=70)p.stance='respectful';
  else p.stance='neutral';
 }
 function applyChoice(m,route,scene,choice){
  const chars=ensure(m,route);
  if(!chars)return {ok:false,affectedCharacters:[],characterArcs:[]};
  const fx=choice&&choice.storyEffect||{},kind=classify(choice),updates=[];
  const appliedId=scene.id+'::'+choice.id;
  if(Number(scene.chapter)%15===1)chars.lastPackEndings=null;
  if(chars.arcHistory.some(x=>x.id===appliedId))return {ok:true,duplicate:true,affectedCharacters:[],characterArcs:[]};
  const impacts=fx.characterImpacts||[];
  impacts.forEach(impact=>{
   const p=chars.profiles[impact.personId];if(!p)return;
   const before={trust:p.trust,respect:p.respect,resentment:p.resentment,agency:p.agency};
   const delta=roleDelta(p.role,impact.kind||kind);
   const direct=(fx.relationships&&fx.relationships[p.id]!==undefined)?Number(fx.relationships[p.id]):(choice.effects&&choice.effects.resources&&choice.effects.resources.relationships&&choice.effects.resources.relationships[p.id]!==undefined?Number(choice.effects.resources.relationships[p.id]):null);
   const grudge=(fx.grudgesAdd||[]).find(x=>x.personId===p.id);
   const scale=impact.priority==='primary'?1:.48;
   p.trust=clamp(p.trust+delta.trust*scale+(direct===null?0:direct*.45),0,100);
   p.respect=clamp(p.respect+delta.respect*scale+(direct===null?0:Math.sign(direct)*Math.min(3,Math.abs(direct)*.25)),0,100);
   p.resentment=clamp(p.resentment+delta.resentment*scale+(grudge?Math.max(8,Number(grudge.severity)||0)*.35:0),0,100);
   p.agency=clamp(p.agency+delta.agency*scale,0,100);
   p.pressureScore=clamp(p.pressureScore+delta.pressure*scale,0,100);
   if(/evidence|audit|discrepancy|document|truth|belge|kanıt|denetim/.test([choice.id,choice.title].join(' ').toLocaleLowerCase('tr-TR')))p.secretProgress=clamp(p.secretProgress+1,0,3);
   if(p.secretProgress>=2)p.secretRevealed=true;
   p.lastChoiceId=choice.id;p.lastSceneId=scene.id;p.lastImpact=kind;
   updateStance(p);
   chars.relationships[p.id]=p.trust;
   chars.arcHistory.push({id:appliedId+'::'+p.id,personId:p.id,sceneId:scene.id,choiceId:choice.id,choiceTitle:choice.title,kind,priority:impact.priority,before,after:{trust:p.trust,respect:p.respect,resentment:p.resentment,agency:p.agency},stance:p.stance});
   updates.push({id:p.id,name:p.name,role:p.role,stance:p.stance,trust:p.trust,question:p.question,goal:p.goal,delta:{trust:Math.round(p.trust-before.trust),respect:Math.round(p.respect-before.respect),resentment:Math.round(p.resentment-before.resentment)},line:reactionLine(p,choice)});
  });
  const event={id:appliedId,sceneId:scene.id,choiceId:choice.id,kind,affected:updates.map(x=>x.id)};
  chars.arcHistory.push({id:appliedId+'::decision',...event});
  if(Number(scene.chapter)===15)chars.lastPackEndings=resolvePack(m,route);
  return {ok:true,kind,affectedCharacters:updates.map(x=>x.id),characterArcs:updates,packEndings:clone(chars.lastPackEndings||null)};
 }
 function reactionLine(profile,choice){
  if(profile.stance==='hostile')return profile.name+' kararını not etti. “'+choice.title+'” tercihini unutmayacağım; bundan sonra kendi çıkarımı koruyacağım.';
  if(profile.stance==='supportive')return profile.name+' başını salladı. “'+choice.title+'” kararın, sana güvenmekte yanılmadığımı gösterdi.';
  if(profile.stance==='guarded')return profile.name+' konuşmadan önce duraksadı. Sana hâlâ mesafeli; bu kararın etkisini zaman gösterecek.';
  if(profile.stance==='respectful')return profile.name+' aynı fikirde olmasa da kararının arkasında durduğunu kabul etti.';
  return profile.name+' kararını gördü. Aranızdaki ilişki henüz kesin bir yöne dönmedi.';
 }
 function outcomeFor(p){
  let id='uneasy_alliance';
  if(p.resentment>=62||p.trust<=22)id='broken_bond';
  else if(p.trust>=68&&p.respect>=58&&p.resentment<25)id='trusted_ally';
  else if(p.role.indexOf('rival')>=0&&p.respect>=62)id='earned_respect';
  else if(p.agency>=62&&p.trust>=38)id='independent_path';
  const personalText={
   trusted_ally:p.name+', “'+p.goal+'” hedefinde artık seni güvenilir bir ortak olarak görüyor. Kritik bir anda yanında durmaya ve kendi imkânlarını ortak hedef için kullanmaya hazır.',
   earned_respect:p.name+', “'+p.goal+'” hedefinden vazgeçmedi. Her konuda aynı fikirde değilsiniz; ancak kararlarının arkasında durduğunu gördüğü için sana saygı duyuyor.',
   independent_path:p.name+', “'+p.goal+'” hedefi için kendi yolunu seçti. Bağınız tamamen kopmadı ama bundan sonraki kararlarını senden bağımsız verecek.',
   broken_bond:p.name+', “'+p.goal+'” hedefini korumak için senden uzaklaşıyor. Biriken kararlar aranızdaki güveni kırdı; eski yakınlık ve bazı ortak yollar geri gelmeyecek.',
   uneasy_alliance:p.name+', “'+p.goal+'” hedefi için seninle çalışmayı sürdürüyor; ancak güveni temkinli. Yeni kararların bu ilişkinin yönünü belirleyecek.'
  };
  return {id,title:ENDINGS[id].title,text:personalText[id]||ENDINGS[id].text,personId:p.id,name:p.name,trust:p.trust,respect:p.respect,resentment:p.resentment,stance:p.stance};
 }
 function resolvePack(m,route){
  const chars=ensure(m,route),results=[];
  Object.keys(chars.profiles).forEach(id=>{
   const p=chars.profiles[id],result=outcomeFor(p);
   const episode=Number(m.episode&&m.episode.number)||1,pack=Number(m.release&&m.release.currentPack)||1;
   const endingRecord={...clone(result),scope:'pack',episode,pack,chapter:15};
   chars.arcEndings[id]=endingRecord;
   const recordId='episode_'+episode+'_pack_'+pack+'_'+id+'_'+result.id;
   if(!chars.arcEndingHistory.some(x=>x.id===recordId))chars.arcEndingHistory.push({id:recordId,...clone(endingRecord)});
   p.endingId=result.id;results.push(result);
  });
  chars.lastPackEndings=results;
  return results;
 }
 function resolveCareer(m,route){
  const chars=ensure(m,route),results=resolvePack(m,route);
  const broken=results.filter(x=>x.id==='broken_bond').length;
  const allies=results.filter(x=>x.id==='trusted_ally').length;
  let id='uneasy_alliance';
  if(broken>=Math.ceil(results.length*.55))id='isolated_legacy';
  else if(allies>=Math.ceil(results.length*.5))id='trusted_legacy';
  else if(results.filter(x=>x.id==='earned_respect'||x.id==='independent_path').length>=Math.ceil(results.length*.5))id='independent_legacy';
  chars.careerEnding={id,title:id==='isolated_legacy'?'Yalnız kalan miras':id==='trusted_legacy'?'Birlikte kurulan miras':id==='independent_legacy'?'Kendi yolunu açan miras':'Çatışmalı miras',characterEndings:clone(results)};
  return clone(chars.careerEnding);
 }
 function sceneCards(m,route,scene){
  const chars=ensure(m,route);if(!chars)return [];
  return (scene.cast||[]).filter(id=>id!=='player'&&chars.profiles[id]).map(id=>{
   const p=chars.profiles[id];
   return {id,name:p.name,role:p.role,goal:p.goal,question:p.question,trust:Math.round(p.trust),stance:p.stance,secretRevealed:!!p.secretRevealed,secret:p.secretRevealed?p.secret:null};
  });
 }
 function sceneTurns(m,route,scene){
  const chars=ensure(m,route);if(!chars)return [];
  const rows=[];
  (scene.cast||[]).forEach(id=>{
   const p=chars.profiles[id];if(!p||p.lastSceneId===scene.id||!p.lastChoiceId)return;
   const event=chars.arcHistory.slice().reverse().find(x=>x.personId===id&&x.choiceId===p.lastChoiceId);
   if(!event||event.sceneId===scene.id)return;
   let line='';
   if(p.stance==='hostile')line=p.name+': “Önceki kararında '+event.choiceTitle+' yolunu seçtin. Bu yüzden sana artık eskisi gibi güvenmiyorum.”';
   else if(p.stance==='supportive')line=p.name+': “'+event.choiceTitle+' kararını unutmadım. Bu kez yanında durmaya hazırım.”';
   else if(p.stance==='guarded')line=p.name+': “Geçen kararın aklımda. Ne yapacağını görmeden sana güvenmeyeceğim.”';
   else return;
   rows.push({id:'arc_'+scene.id+'_'+id,speaker:id,emotion:p.stance==='hostile'?'stern':'guarded',line,stance:p.stance,cameraFocus:id,arcReaction:true});
  });
  return rows;
 }
 function choiceAvailability(m,route,scene,choice){
  const chars=ensure(m,route),gate=choice&&choice.storyEffect&&choice.storyEffect.characterGate;
  if(!gate||!chars)return {ok:true,reason:''};
  const p=chars.profiles[gate.personId];
  if(!p)return {ok:false,reason:'Bu karar için gerekli karakter bağlantısı bulunamadı.'};
  if(p.trust<Number(gate.minTrust||0))return {ok:false,reason:p.name+' sana yeterince güvenmediği için bu ortak yol şimdilik kapalı.'};
  if(p.resentment>Number(gate.maxResentment==null?100:gate.maxResentment))return {ok:false,reason:p.name+' ile arandaki kırgınlık bu seçeneği şimdilik kapatıyor.'};
  return {ok:true,reason:''};
 }
 function validate(routes){
  const errors=[],all=routes||{};
  Object.keys(all).forEach(routeId=>{
   const route=all[routeId],seen=new Set(),appearances={};
   Object.keys(route.cast||{}).filter(id=>id!=='player').forEach(id=>appearances[id]=0);
   (route.chapters||[]).forEach(scene=>{
    const participants=(scene.cast||[]).filter(id=>id!=='player'&&route.cast[id]);
    participants.forEach(id=>appearances[id]++);
    (scene.choices||[]).forEach(choice=>{
     const ids=(choice.storyEffect&&choice.storyEffect.characterImpacts||[]).map(x=>x.personId);
     participants.forEach(id=>{if(!ids.includes(id))errors.push(routeId+'/'+choice.id+': missing personal impact for '+id)});
    });
   });
   Object.keys(appearances).forEach(id=>{
    if(!STORIES[routeId]||!STORIES[routeId][id])errors.push(routeId+': missing authored personal arc for '+id);
    if(appearances[id]===0)errors.push(routeId+': character never appears in authored scenes: '+id);
   });
  });
  return {ok:errors.length===0,errors,characterCount:Object.keys(all).reduce((n,id)=>n+Object.keys(all[id].cast||{}).filter(k=>k!=='player').length,0)};
 }
 root.Miras3CharacterArcs={STORIES,ENDINGS,ensure,installContent,applyChoice,sceneCards,sceneTurns,choiceAvailability,resolvePack,resolveCareer,validate,classify};
})(window);
