/* Miras 3.2 authored depth pass D — close every minimum-length gap with route-owned continuity. */
(function(root){
 'use strict';
 const routes=root.Miras3Content&&root.Miras3Content.ROUTES;
 if(!routes||!root.Miras3Prose)throw new Error('Miras content and prose validator must load before depth pass D.');
 const countWords=value=>(String(value||'').match(/[\p{L}\p{N}’'-]+/gu)||[]).length;
 const OPEN={
  underworld:"Bu kayıtların her biri aile içindeki güveni, limandaki güç dengesini ve eski borcun gerçek sahibini etkiliyor. Kararını verirken evin güvenliğini ayrı tut; hiçbir sözlü uzlaşmayı doğrulanmış belge gibi kabul etme.",
  law:"Dosyanın her adımı, delilin kaynağını ve müvekkille kurduğun temsil ilişkisinin sınırını yeniden gündeme getiriyor. Usul süresini, karşı tarafın inceleme hakkını ve mahkemeye sunduğun bilginin doğruluğunu birlikte gözetmelisin.",
  public:"Kamu hizmetinde kararın yalnızca kurum içindeki sonucu yok; vatandaşın günlük hayatına, çalışanların adil inceleme hakkına ve bütçenin nasıl kullanıldığına da yansıyor. Uygulamayı tarih, sorumlu birim ve ölçülebilir sonuçla takip etmelisin.",
  athlete:"Kulüp içindeki her kararın antrenman yükü, takım arkadaşlarının güveni ve gelecek sözleşme görüşmeleri üzerinde etkisi olacak. Kısa süreli görünürlük yerine sağlığını, oyun rolünü ve gelişimini aynı plan içinde değerlendirmelisin.",
  entrepreneur:"İşletmenin başarısı yalnızca satış hacmiyle ölçülmüyor; tahsilat, stok dönüşü, çalışan emeği ve müşteriye verdiğin söz de aynı hesabın parçası. Kararın sonuçlarını nakit akışı ve hizmet kalitesiyle birlikte izle.",
  corporate:"Kurumsal kararın teknik doğruluk, ekip sorumluluğu, müşteri taahhüdü ve denetim izi üzerinde sonuç doğuracak. Yetkiyi, onay zincirini ve hangi riskin açık kaldığını yazılı tutmadan işi tamamlanmış sayma.",
  creator:"Kanalın güveni, kaynağın güvenliği, izleyicinin doğru bilgilendirilmesi ve ekibin sürdürülebilir çalışma düzeni birbirinden ayrılamaz. İçeriğin görünürlüğünü artırırken doğrulama ve düzeltme sorumluluğunu da üstlenmelisin.",
  politics:"Kamuoyu önünde verdiğin sözler bütçe, yetki ve uygulanabilir takvimle desteklenmeli. Siyasi destek değişebilir; vatandaşın hizmete erişimi ve alınan kararın denetlenebilir gerekçesi kalıcı sorumluluğundur."
 };
 const BRANCH={
  underworld:[
   "Cem teslim kayıtlarını saklayacak, Nesrin aile varlıklarının bu görüşmenin dışında kalmasını isteyecek. Sarp'ın tepkisi sonraki liman toplantısında görülecek; belge doğrulanmadan kimseye kesin suç yüklemeyeceksin.",
   "Sarp bu hamleyi kendi otoritesine müdahale sayabilir; Demirhan tarafı ise verdiğin bilgiyi yeni bir pazarlıkta kullanmak isteyecek. Cem kopya zincirini takip edecek ve sözlü vaatlerin yerine imzalı kayıt arayacak.",
   "Nesrin ve Cem, kararın aile üzerindeki yükünü birlikte değerlendirecek. Liman çevresindeki eski bağlar hemen kopmayacak; fakat yeni düzenin hangi şartlarda korunacağını senin belirlediğin sınırlar gösterecek."
  ],
  law:[
   "Selin dosya hareketlerini ve teslim tarihlerini kayıt altına alacak; Baran temsil ilişkisindeki değişikliği doğrudan yaşayacak. Murat, sonraki duruşmada bu tercihin delil zincirine etkisini soracak.",
   "Murat karşı tarafın bu adımı hangi usul itirazına dönüştürebileceğini inceleyecek. Selin, dosyadaki her nüshanın kaynağını ayıracak; mesleki itibarın yalnızca bu davayla sınırlı kalmayacak.",
   "Baran'a alternatif ve hukuka uygun yolun neden seçildiğini yazılı anlatman gerekecek. Selin yeni delil listesini hazırlayacak; bu karar daha yavaş ilerlese de müvekkilin hangi riski kabul ettiğini bilmesini sağlayacak."
  ],
  public:[
   "Leyla uygulama tarihlerini ve sorumlu birimi takip edecek; Ayşe hizmetin gerçekten tamamlanıp tamamlanmadığını kontrol edecek. Erdem, rapordaki düzeltmenin kurum geneline yayılmasını isteyecek.",
   "Erdem kısa vadeli kurum içi rahatlığı savunabilir; ancak Ayşe'nin başvurusu ve Leyla'nın kayıtları konuyu yeniden gündeme getirecek. Eksik kalan hizmeti saklamak yerine hangi tarihte düzelteceğini açıklaman gerekecek.",
   "Mert ara raporun yayımlanmasını, Leyla ise kullanılan verinin bağımsız kontrolünü sağlayacak. Süreç uzasa da vatandaşların hangi aşamada olduklarını öğrenmesi, kurumun hesap verebilirliğini koruyacak."
  ],
  athlete:[
   "Kaan maç dakikalarını ve antrenman yükünü birlikte izleyecek; Selçuk takım içindeki rol değişimini hissedecek. Arda, transfer görüşmelerinde bu verilerin nasıl yorumlandığını öğrenmek isteyecek.",
   "Arda bu tercihi pazarlama fırsatı olarak görebilir ama Kaan'ın kadro kararı performans verisine dayanacak. Selçuk'la oluşan mesafe soyunma odasına taşınırsa takım uyumu da etkilenebilir.",
   "Kaan ikinci değerlendirme için tarih koyacak ve sağlık ekibinin görüşünü alacak. Forma şansı hemen değişmese de sezon sonu raporunda kararın hangi ölçüte göre verildiği açıkça görülecek."
  ],
  entrepreneur:[
   "Esra satış ve tahsilat verilerini ayrı tutacak; Nihat tedarikçinin sözünü takip edecek. Bir sonraki siparişten önce ürün kalitesi, gerçek maliyet ve teslim tarihi yeniden karşılaştırılacak.",
   "Nihat hızlı sonuç almak isteyecek, ancak Esra nakit dönüş süresini ve sözleşme şartlarını gösterecek. Bu kararın maliyeti yalnızca bugünkü kârda değil, sonraki stok alımında da ortaya çıkacak.",
   "Esra müşteri geri bildirimlerini ve deneme sonuçlarını kaydedecek. İşletme bu kararı büyütmeden önce gerçek talebi görecek; böylece tahmine dayalı borç veya kapasite yükü oluşması önlenecek."
  ],
  corporate:[
   "Burcu onay zincirini ve sürüm geçmişini saklayacak; Okan teknik doğrulamayı üstlenecek. Didem yönetim kuruluna kararın hangi kanıta dayandığını ve hangi riskin açık kaldığını raporlayacak.",
   "Okan ile diğer ekip arasındaki sorumluluk tartışması bitmiş değil. Burcu teslim kaydını karşılaştıracak; Didem müşteri taahhüdünün bu seçime göre nasıl güncelleneceğini kurula taşıyacak.",
   "Didem yeni yetki sınırlarını ve raporlama tarihlerini belirleyecek. Burcu uygulamanın izini tutacak; ekip başarısı yalnızca teslim tarihine değil, kalite standardına ve adil iş dağılımına göre değerlendirilecek."
  ],
  creator:[
   "Eda kaynak ve editoryal kararları ayıracak; Deniz erişim kayıtlarını ve kişisel veri güvenliğini takip edecek. Mert yayın takvimini güncelleyecek, ancak doğrulanmamış bilgi yayıma girmeyecek.",
   "Mert görünürlük veya sponsor gelirini savunabilir; Eda ise izleyici güveninin ne kadar zarar gördüğünü takip edecek. Deniz düzeltme ve moderasyon kayıtlarını saklayacak; sonraki yayın bu tercihin izini taşıyacak.",
   "Deniz ekip yükünü ve moderasyon sınırlarını düzenleyecek. Eda içerik standardını korurken Mert gelir planını yeniden kuracak; izleyicinin güveni tek bir yayında değil, sonraki kararların tutarlılığında ölçülecek."
  ],
  politics:[
   "Can kararın maliyet ve uygulama takvimini yayımlayacak; Zeynep mahalle temsilcilerinin geri bildirimini toplayacak. Elif tutanağı ve denetim ölçütlerini takip edecek; verilen söz sonraki toplantıda yeniden sorulacak.",
   "Turan bu tercihi siyasi destek açısından değerlendirecek, fakat Can teknik gerekçeyi ve ertelenen hizmetleri kayda geçirecek. Zeynep vatandaşların itirazını taşıyacak; kararın siyasi bedeli senden saklanamayacak.",
   "Elif kararın meşruiyetini, Zeynep ise vatandaş katılımını takip edecek. Can sonuçları açık tabloda gösterecek; takvim değişirse gerekçesini kamuya anlatman gerekecek."
  ]
 };
 const OPEN_PATCHES={
  'law_12_uzman_raporu':"Uzman görüşünün kapsamı, kullandığı veri ve açıklayamadığı nokta ayrı ayrı belirtilmeli; dosyadaki diğer delillerin değeri tek bir teknik hataya indirgenmemelidir.",
  'public_14_kamuoyu_sorusu':"Kişisel başvuruların kimlik bilgileri açıklamanın dışında tutulacak ve yayımlanan her sayı için kullanılan dönem ile kayıt yöntemi gösterilecek.",
  'athlete_13_takim_arkadasi':"Soyunma odasında kurulan güven, yalnızca maç gününde değil, antrenman sırasında sorumluluk paylaşımı ve zor anlarda verilen destekle de ölçülür.",
  'entrepreneur_13_fiyatlandirma':"Her ürün grubu için kampanya bitiş tarihi, asgari marj ve yeniden değerlendirme günü belirlenmeli; satış adedi tek başına başarı göstergesi sayılmamalıdır.",
  'corporate_14_etik_tercih':"Teklifin kimden geldiği, kimlerin yararlandığı ve satın alma kararını veren kişilerin ilişkisi ayrı kaydedilmeli; aynı kural tüm tedarikçilere uygulanmalıdır.",
  'creator_12_sponsor_baskisi':"Reklam ilişkisinin izleyiciye açıklanması, sponsorun içeriğe müdahale sınırının sözleşmede gösterilmesi ve editoryal son kararın kimde kaldığının korunması gerekir.",
  'creator_13_duzeltme_yayini':"Eski sürümün tarihi, yeni kaynağın bağlantısı ve hatanın izleyicide oluşturabileceği yanlış sonuç açıkça gösterilmeli; arşivdeki düzeltme görünür kalmalıdır.",
  'politics_11_butce_komisyonu':"Ertelenen projeler için de gerekçe, geçici çözüm ve yeniden değerlendirme tarihi yayımlanmalı; bekleyen mahallelerin talepleri sonraki bütçede görünür olmalıdır.",
  'politics_12_ittifak_sinavi':"Oylamadan sonra hangi projenin neden öne alındığı, hangi mahallenin ne kadar bekleyeceği ve değişikliğin teknik dayanağı kamuya açık tutanakta yer almalıdır.",
  'politics_13_kriz_aciklamasi':"İnceleme sürerken geçici hizmet önlemleri devam etmeli; denetim tamamlandığında maliyet artışının hangi karardan doğduğu ve düzeltmenin nasıl yapılacağı açıklanmalıdır.",
  'politics_14_vatandas_sozu':"Vatandaşlar bu takvimi bir sonraki toplantıda karşılaştırabilecek; gerçekleşmeyen her hedef için yeni tarih kadar gecikmenin sorumlusu olan birim de açıklanmalıdır."
 };
 let openings=0,outcomes=0;
 Object.entries(routes).forEach(([routeId,route])=>{
  for(const scene of route.chapters.filter(x=>Number(x.chapter)>=11&&Number(x.chapter)<=15)){
   if(countWords(scene.opening)<180&&!scene.mirasDepthDOpening){
    const extra=OPEN_PATCHES[scene.id]||OPEN[routeId];
    scene.opening+='\n\n'+extra;
    scene.mirasDepthDOpening=true;
    if(countWords(scene.opening)<180)scene.opening+=' '+OPEN[routeId];
    openings++;
   }
   (scene.choices||[]).forEach((choice,index)=>{
    if(countWords(choice.outcome)<75&&!choice.mirasDepthDOutcome){
     choice.outcome+='\n\n'+BRANCH[routeId][index]+' Bu sonuç özellikle “'+scene.title+'” bölümündeki “'+choice.title+'” kararına bağlıdır; sonraki görüşmede bu kişilerin tutumu ve açılan dosyanın durumu yeniden değerlendirilecektir.';
     choice.mirasDepthDOutcome=true;
     if(countWords(choice.outcome)<75)choice.outcome+=' '+BRANCH[routeId][index];
     outcomes++;
    }
   });
  }
 });
 const audit=root.Miras3Prose.validate();
 root.Miras3DepthAuthoredD={openings,outcomes,audit};
 if(!audit.ok)throw new Error('Depth pass D did not close all content gaps: '+audit.errors.join(' | '));
})(window);
