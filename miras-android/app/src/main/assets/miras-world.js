/* MIRAS 3.0 — world packets and separated resource ledger. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,Number(n)||0));
 const num=n=>Number.isFinite(Number(n))?Number(n):0;
 const PACKETS=[
  {id:'law_chambers',careerId:'law',factionId:'baro_buro',factionRole:'ally',
   lexicon:{statusMarkers:['dosya sorumlusu','stajyer','kıdemli ortak','baro sicili'],threatForms:['Süreyi kaçırırsanız müvekkilin hakkını geri getiremeyiz.','Bu yazışma dosyaya girerse açıklamak zorunda kalırsınız.'],excusePatterns:['Müvekkil henüz bütün belgeleri teslim etmedi.','Bu aşamada varsayım değil, kayıt konuşmalı.'],praisePatterns:['Usulü atlamadan sonuca gittin.','Karşı tarafın iddiasını belgeyle çürüttün.'],betrayalCost:['Müvekkil güveni','meslektaş dayanışması','mesleki itibar']},
   entryTrigger:{anyFlags:['law_student_enrolled','law_internship_started'],requiredStains:[],minimumDebt:0,requiredSceneIds:['law_01_tercih_son_satiri']},
   pastEcho:[{id:'law_first_client_echo',when:{flags:{clientPromisedConfidentiality:true}},turn:{speaker:'avukat_selin',emotion:'guarded',line:'Geçen görüşmede verdiğin gizlilik sözünü hatırlıyorum. Bu dosyada ağzından çıkacak her kelimeyi tart.'}}],exitSeal:{opens:['law:independent_casework'],seals:[]}},
  {id:'law_opposing_counsel',careerId:'law',factionId:'karsi_taraf_burosu',factionRole:'target',
   lexicon:{statusMarkers:['karşı vekil','uzlaşma yetkilisi','bilirkişi','tanık'],threatForms:['Bu çelişki duruşmada önünüze konacak.','Müvekkilinizin beyanı kendi belgesiyle uyuşmuyor.'],excusePatterns:['Belgenin aslı henüz incelenmedi.','Tanığın hatırladığı tarih kesin değil.'],praisePatterns:['İddianızı ilk kez somutlaştırdınız.','Bu kez dosyayı dikkatli okumuşsunuz.'],betrayalCost:['uzlaşma ihtimali','tanık güveni','duruşma pozisyonu']},
   entryTrigger:{anyFlags:['law_case_opened'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'law_opponent_remembers',when:{flags:{evidenceWithheld:true}},turn:{speaker:'karsi_vekil_murat',emotion:'cold',line:'Geçen sefer dosyadaki eki sakladınız. Bu kez teslim ettiğiniz her sayfanın kaydını tutacağım.'}}],exitSeal:{opens:['law:appeal_route'],seals:['law:informal_settlement']}},
  {id:'public_station',careerId:'public',factionId:'emniyet_birimi',factionRole:'ally',
   lexicon:{statusMarkers:['aday memur','komiser yardımcısı','nöbet amiri','müfettiş'],threatForms:['Raporun imzalı hâli incelenecek.','Talimatın kaynağını yazılı olarak belirtin.'],excusePatterns:['Tutanak henüz tamamlanmadı.','Görgü tanığının ifadesi teyit bekliyor.'],praisePatterns:['Usulü korudun.','Ekibin güvenliğini ve vatandaşın hakkını birlikte gözetmişsin.'],betrayalCost:['ekip güveni','görev sicili','kamu güveni']},
   entryTrigger:{anyFlags:['public_training_started','public_assignment_received'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'public_report_echo',when:{flags:{reportCorrected:false}},turn:{speaker:'amir_leyla',emotion:'stern',line:'Önceki tutanaktaki eksik hâlâ açıklanmadı. Bu dosyada acele imza istemiyorum.'}}],exitSeal:{opens:['public:field_assignment'],seals:[]}},
  {id:'public_prosecutor',careerId:'public',factionId:'savcilik',factionRole:'contractor',
   lexicon:{statusMarkers:['soruşturma evrakı','ifade sahibi','delil teslimi','kovuşturmaya yer'],threatForms:['Kayıt zinciri bozulursa delilin değeri tartışmalı hâle gelir.','İfade ile tutanak arasındaki farkı açıklayın.'],excusePatterns:['Ek rapor henüz ulaşmadı.','Tanığın teşhisi kesinlik taşımıyor.'],praisePatterns:['Dosyayı varsayımla değil kayıtla kurdunuz.','Eksikliği saklamadan bildirdiniz.'],betrayalCost:['delil güvenilirliği','soruşturma bütünlüğü','mesleki sorumluluk']},
   entryTrigger:{anyFlags:['public_case_referred'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'public_prosecutor_echo',when:{flags:{evidenceChainBroken:true}},turn:{speaker:'savci_erdem',emotion:'disappointed',line:'Teslim zincirindeki boşluğu daha önce konuşmuştuk. Bu kez açıklama değil, doğrulanabilir kayıt istiyorum.'}}],exitSeal:{opens:['public:internal_review'],seals:['public:unrecorded_testimony']}},
  {id:'sports_club',careerId:'athlete',factionId:'kulup_akademisi',factionRole:'contractor',
   lexicon:{statusMarkers:['altyapı oyuncusu','rotasyon','ilk on bir','kaptan'],threatForms:['Kondisyon raporu böyle kalırsa kadro kararını değiştiririm.','Menajerinle konuşmadan basına açıklama yapma.'],excusePatterns:['Sakatlık dönüş takvimi henüz net değil.','Tek maçlık performans üzerinden hüküm vermeyelim.'],praisePatterns:['Baskı altında oyun disiplinini bozmadın.','Takım arkadaşının açığını kapattın.'],betrayalCost:['soyuma odası güveni','teknik ekip inancı','taraftar kredisi']},
   entryTrigger:{anyFlags:['trainingDiscomfortReported','trainingDiscomfortHidden','trainingLoadManaged','athlete_academy_joined','athlete_trial_passed'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'sports_coach_echo',when:{flags:{trainingMissed:true}},turn:{speaker:'teknik_direktor_kaan',emotion:'disappointed',line:'Geçen haftaki antrenmanı kaçırdın. Bugün formayı istemeden önce bunun nedenini açıklaman gerekiyor.'}}],exitSeal:{opens:['athlete:first_team_trial'],seals:[]}},
  {id:'sports_agent',careerId:'athlete',factionId:'menajerlik_agansi',factionRole:'target',
   lexicon:{statusMarkers:['oyuncu temsilcisi','sözleşme süresi','serbest kalma','imza primi'],threatForms:['Bu teklifin süresi doluyor.','Sözleşmedeki maddeyi görmeden imza atmanı istemem.'],excusePatterns:['Kulüpten yazılı teyit bekliyoruz.','Komisyon tablosu henüz son hâlini almadı.'],praisePatterns:['Sahadaki değerini pazarlıkta korudun.','Kendi adına konuşmayı öğrendin.'],betrayalCost:['temsil güveni','transfer fırsatı','sözleşme pazarlığı']},
   entryTrigger:{anyFlags:['athlete_agent_contact'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'sports_agent_echo',when:{flags:{agentPromiseBroken:true}},turn:{speaker:'menajer_arda',emotion:'cool',line:'Bana verdiğin son tarihe uymadın. Yeni teklifleri önce kulübe değil, sana göndereceğim; ama artık güvence isterim.'}}],exitSeal:{opens:['athlete:transfer_market'],seals:['athlete:exclusive_representation']}},
  {id:'trade_network',careerId:'entrepreneur',factionId:'esnaf_tedarik_agı',factionRole:'ally',
   lexicon:{statusMarkers:['veresiye defteri','ana tedarikçi','dükkân sahibi','bölge bayisi'],threatForms:['Vade geçerse yeni mal bırakmam.','İade oranı böyle sürerse sözleşmeyi yenilemem.'],excusePatterns:['Sevkiyat depoda bekliyor.','Tahsilat müşteriden henüz dönmedi.'],praisePatterns:['Söz verdiğin gün ödemeyi yaptın.','Müşterinin sorununu büyümeden çözdün.'],betrayalCost:['tedarik kredisi','esnaf dayanışması','müşteri sadakati']},
   entryTrigger:{anyFlags:['business_registered','first_shop_shift'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'trade_supplier_echo',when:{flags:{supplierPaymentLate:true}},turn:{speaker:'tedarikci_nihat',emotion:'wary',line:'Geçen ayki vadeyi iki telefonla kapattık. Bu sevkiyat için aynı belirsizliği yaşamayacağım.'}}],exitSeal:{opens:['entrepreneur:wholesale_terms'],seals:[]}},
  {id:'trade_creditor',careerId:'entrepreneur',factionId:'ticari_alacakli',factionRole:'debtor',
   lexicon:{statusMarkers:['ana para','vade','teminat','yeniden yapılandırma'],threatForms:['Ödeme planı yazılı hâle gelmezse dosyayı devrederim.','Gecikme faizi sözleşmede açıkça yazıyor.'],excusePatterns:['Nakit akışı haftaya toparlanacak.','Müşteriden alacağımız henüz tahsil edilmedi.'],praisePatterns:['Ödeme takvimine sadık kaldın.','Riskini saklamadan masaya koydun.'],betrayalCost:['kredi limiti','ticari sicil','tedarikçi referansı']},
   entryTrigger:{anyFlags:['business_loan_signed','business_credit_taken','business_registered'],requiredStains:[],minimumDebt:1,requiredSceneIds:[]},
   pastEcho:[{id:'trade_debt_echo',when:{minimumDebt:1000},turn:{speaker:'alacakli_sema',emotion:'firm',line:'Bakiyeyi küçülttüğünü görüyorum. Ama geçen ayki gecikme kaydın hâlâ dosyada duruyor.'}}],exitSeal:{opens:['entrepreneur:restructure_offer'],seals:['entrepreneur:cash_only_supplier']}},
  {id:'corporate_office',careerId:'corporate',factionId:'kurumsal_yonetim',factionRole:'contractor',
   lexicon:{statusMarkers:['uzman yardımcısı','takım lideri','direktör','performans dönemi'],threatForms:['Hedef sapması yönetim kuruluna raporlanacak.','Bu kararın yazılı sahibi kim olacak?'],excusePatterns:['Bağımlı ekipten veri bekliyoruz.','Kapsam değişikliği takvimi etkiledi.'],praisePatterns:['Riskleri toplantıdan önce görünür yaptın.','Ekibin başarısını kendi hanene yazmadın.'],betrayalCost:['yönetici güveni','ekip morali','performans değerlendirmesi']},
   entryTrigger:{anyFlags:['corporate_job_offer_accepted','corporate_onboarding_done'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'corporate_deadline_echo',when:{flags:{deadlineMissed:true}},turn:{speaker:'yonetici_didem',emotion:'controlled',line:'Geçen çeyrekte verdiğin teslim tarihi tutulmadı. Bu kez ara kontrol noktalarını baştan belirleyeceğiz.'}}],exitSeal:{opens:['corporate:team_leadership'],seals:[]}},
  {id:'corporate_people',careerId:'corporate',factionId:'insan_kaynaklari',factionRole:'target',
   lexicon:{statusMarkers:['performans planı','uyum incelemesi','çalışan temsilcisi','iç denetim'],threatForms:['Bu yazışma inceleme dosyasına eklenecek.','Çıkar çatışmasını yazılı olarak bildirmeniz gerekiyor.'],excusePatterns:['Görüşme notları henüz imzalanmadı.','Politikanın güncel sürümünü teyit ediyoruz.'],praisePatterns:['Süreci kişiselleştirmeden yürüttün.','Çalışanın itirazını kayda geçirdin.'],betrayalCost:['iş arkadaşlığı','yönetici itibarı','kurumsal sicil']},
   entryTrigger:{anyFlags:['corporate_review_open'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'corporate_hr_echo',when:{flags:{colleagueThrownUnderBus:true}},turn:{speaker:'ik_uzmani_burcu',emotion:'distant',line:'Önceki raporda sorumluluğu ekip arkadaşına yükledin. Bu kez her kişinin katkısını ayrı ayrı kayda geçireceğiz.'}}],exitSeal:{opens:['corporate:appeal_process'],seals:['corporate:informal_transfer']}},
  {id:'media_newsroom',careerId:'creator',factionId:'haber_merkezi',factionRole:'ally',
   lexicon:{statusMarkers:['editör notu','doğrulama masası','yayın ambargosu','düzeltme'],threatForms:['Kaynağın doğrulanmazsa haber yayına çıkmaz.','İddianın hukuki karşılığını da düşün.'],excusePatterns:['İkinci kaynak henüz dönmedi.','Görüntünün tarihi doğrulanmadı.'],praisePatterns:['Hız yerine doğruluğu seçtin.','Düzeltmeyi görünür biçimde yayımladın.'],betrayalCost:['kaynak güvenliği','editoryal itibar','okur güveni']},
   entryTrigger:{anyFlags:['creator_first_assignment','media_channel_started'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'media_correction_echo',when:{flags:{correctionPublished:true}},turn:{speaker:'editor_eda',emotion:'measured',line:'Geçen yayındaki düzeltmeyi saklamadın. Şimdi senden aynı şeffaflığı kaynağın kimliği konusunda da bekliyorum.'}}],exitSeal:{opens:['creator:investigative_series'],seals:[]}},
  {id:'media_sponsor',careerId:'creator',factionId:'marka_ajansi',factionRole:'contractor',
   lexicon:{statusMarkers:['kampanya briefi','erişim raporu','reklam etiketi','sözleşme teslimi'],threatForms:['Teslim tarihi kaçarsa bütçe iptal edilir.','İçeriğin reklam niteliği açıkça belirtilmeli.'],excusePatterns:['Müşteri onayı gecikti.','Erişim raporu platformdan bekleniyor.'],praisePatterns:['Marka mesajını kendi dilini bozmadan taşıdın.','İş birliğini takipçinden saklamadın.'],betrayalCost:['takipçi güveni','sponsor ilişkisi','kanal itibarı']},
   entryTrigger:{anyFlags:['creator_sponsor_contact'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'media_sponsor_echo',when:{flags:{sponsorDisclosureMissed:true}},turn:{speaker:'ajans_mert',emotion:'formal',line:'Önceki paylaşımda iş birliği ibaresi eksikti. Yeni kampanyayı yayınlamadan önce kontrol listesini birlikte tamamlayacağız.'}}],exitSeal:{opens:['creator:brand_deal'],seals:['creator:independent_review']}},
  {id:'political_council',careerId:'politics',factionId:'belediye_meclisi',factionRole:'ally',
   lexicon:{statusMarkers:['komisyon üyesi','grup sözcüsü','gündem maddesi','tutanak'],threatForms:['Verdiğiniz söz bütçe cetvelinde görünmüyor.','Bu oylamanın gerekçesini seçmene açıklayacaksınız.'],excusePatterns:['İhale takvimi henüz kesinleşmedi.','Komisyon raporu ek görüş bekliyor.'],praisePatterns:['Karşı görüşü tutanağa geçirdin.','Kaynağı belli olmayan vaatte bulunmadın.'],betrayalCost:['seçmen güveni','parti içi dayanışma','kamusal hesap verebilirlik']},
   entryTrigger:{anyFlags:['politics_youth_council_joined','politics_campaign_started'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'politics_promise_echo',when:{flags:{publicPromiseBroken:true}},turn:{speaker:'meclis_uyesi_turan',emotion:'critical',line:'Mahalle toplantısında o sözü sen verdin. Bugünkü gündemde önce bunun hesabını vermelisin.'}}],exitSeal:{opens:['politics:committee_role'],seals:[]}},
  {id:'political_opposition',careerId:'politics',factionId:'muhalefet_grubu',factionRole:'target',
   lexicon:{statusMarkers:['grup başkanvekili','denetim önergesi','azınlık raporu','kamuoyu açıklaması'],threatForms:['Bu harcama kaleminin peşini bırakmayacağız.','Sözünüzle oy kaydınız birbirini tutmuyor.'],excusePatterns:['Bilgi talebimize henüz yanıt verilmedi.','Bütçe eki toplantıya yetişmedi.'],praisePatterns:['İtirazını kişisel saldırıya çevirmedin.','Rakamı ve dayanağı birlikte sundun.'],betrayalCost:['müzakere zemini','seçmen nezdinde güven','denetim desteği']},
   entryTrigger:{anyFlags:['politics_public_office_open'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'politics_opposition_echo',when:{flags:{coalitionPromiseBroken:true}},turn:{speaker:'muhalefet_elif',emotion:'sharp',line:'Geçen toplantıda birlikte hareket edeceğimizi söylemiştin. Şimdi senden açıklama değil, açık bir tutum bekliyorum.'}}],exitSeal:{opens:['politics:public_hearing'],seals:['politics:cross_party_agreement']}},
  {id:'underworld_liman',careerId:'underworld',factionId:'liman_ekibi',factionRole:'debtor',
   lexicon:{statusMarkers:['masanın adamı','emanetçi','bölge sorumlusu','aile büyüğü'],threatForms:['Bu hesap kapanmadan kimse senden söz alamaz.','Verilen sözün günü var. O gün geçerse masa yeniden kurulur.','Adını bu deftere yazdırdın; şimdi yok sayamazsın.'],excusePatterns:['Malın teslimi gecikti.','Tahsilat beklenenden az çıktı.','Bu işin konuşulmayan tarafını henüz bilmiyorsun.'],praisePatterns:['Sözünün arkasında durdun.','Masada kimseyi yarı yolda bırakmadın.','Aileni bu hesabın dışında tutmayı başardın.'],betrayalCost:['ekip içindeki yer','ailenin güvenliği','borcun vadesi','sokağın itibarı']},
   entryTrigger:{anyFlags:['underworld_first_contact','crewAdvanceAccepted'],requiredStains:[],minimumDebt:1,requiredSceneIds:['underworld_01_kasada_eksik']},
   pastEcho:[{id:'underworld_advance_echo',when:{flags:{crewAdvanceAccepted:true}},turn:{speaker:'sarp_usta',emotion:'quiet_threat',line:'O gece aldığın parayı unutmadım. Bu masada kimse sana bedava yer açmadı.'}},{id:'underworld_family_echo',when:{flags:{familyToldTruth:false}},turn:{speaker:'nesrin_anne',emotion:'hurt',line:'Kapıya gelen adamların adını benden sakladın. Beni koruduğunu sanıyorsun ama evin içinde artık herkes susuyor.'}}],exitSeal:{opens:['underworld:crew_inner_circle'],seals:['underworld:clean_exit']}},
  {id:'underworld_demirhan',careerId:'underworld',factionId:'demirhan_cemiyeti',factionRole:'target',
   lexicon:{statusMarkers:['karşı masa','aracı','söz kesen','bölge temsilcisi'],threatForms:['Bizim tarafta bu mesele kapanmadı.','Bir daha aynı masaya oturacağımızı sanma.','Sana söylenenle sana bırakılanı birbirine karıştırma.'],excusePatterns:['O gece orada değildim.','Bu hesabın kimin adına tutulduğunu bilmiyorum.','Söylentiyle hüküm verilmez.'],praisePatterns:['En azından sözünü değiştirmedin.','Kendi adamlarının önünde açık konuştun.'],betrayalCost:['ateşkes ihtimali','yakın çevrenin güveni','şehirde hareket alanı']},
   entryTrigger:{anyFlags:['underworld_rival_contact'],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},
   pastEcho:[{id:'underworld_rival_echo',when:{flags:{crewMemberLost:true}},turn:{speaker:'demirhan_vekili',emotion:'cold',line:'Geçen gecenin ardından ekibindeki sandalyeler azaldı. Bu masaya artık daha az adamla oturuyorsun.'}}],exitSeal:{opens:['underworld:rival_negotiation'],seals:['underworld:territory_truce']}}

 ,
  {id:'underworld_family',careerId:'underworld',factionId:'liman_aile_hanesi',factionRole:'ally',
   lexicon:{statusMarkers:['evin büyüğü','kapıdaki misafir','aile defteri','sofranın yeri'],threatForms:['Bu hesap kapıdan içeri girerse evin düzeni kalmaz.','Bizi korumak için yalan söyleme; yalanın kendisi de eve yük olur.'],excusePatterns:['Seni bu işin dışında tutmak istedim.','Bir süre daha idare ederiz diye düşündüm.'],praisePatterns:['Bu kez gerçeği sofraya getirdin.','Sözünü ailenden saklamadın.'],betrayalCost:['evin huzuru','kardeş güveni','annenin sessizliği']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:shared_decision'],seals:[]}},
  {id:'law_family',careerId:'law',factionId:'hukuk_aile_cevresi',factionRole:'ally',
   lexicon:{statusMarkers:['ev bütçesi','tercih dönemi','sınav haftası','mezuniyet planı'],threatForms:['Bu eğitim planının masrafını kim karşılayacak?','Sınavını desteklerim ama evin yükü de ortada.'],excusePatterns:['Bu ay biraz daha sıkışığız.','Seni merak ettiğim için aradım, dersini bölmek istemedim.'],praisePatterns:['Ne istediğini artık daha net anlatıyorsun.','Kendi emeğinin arkasında durdun.'],betrayalCost:['aile bütçesi','uzakta kalma','güven ve dayanışma']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:study_boundaries'],seals:[]}},
  {id:'public_family',careerId:'public',factionId:'kamu_gorevi_aile_cevresi',factionRole:'ally',
   lexicon:{statusMarkers:['nöbet saati','görev çağrısı','izin günü','eve dönüş'],threatForms:['Görevde yaşadığını eve taşıma.','Herkesi korumaya çalışırken kendini unutma.'],excusePatterns:['Nöbet uzadı, haber veremedim.','Bu konuyu şimdi konuşursak birbirimizi duymayacağız.'],praisePatterns:['İşini yaptın ama aileni de ihmal etmedin.','Bize ne olduğunu açıkça anlattın.'],betrayalCost:['evdeki güven','ortak zaman','görev sırrı ile aile mahremiyeti']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:protected_time'],seals:[]}},
  {id:'athlete_family',careerId:'athlete',factionId:'sporcu_aile_cevresi',factionRole:'ally',
   lexicon:{statusMarkers:['maç günü','rehab saati','deplasman dönüşü','sezon arası'],threatForms:['Bir maç için sağlığını gözden çıkarma.','Her yenilgiyi eve taşırsan dinlenemezsin.'],excusePatterns:['Maçtan sonra ararım.','Menajerle konuştuktan sonra anlatırım.'],praisePatterns:['Kendini dinlemeyi öğrendin.','Bize sadece skorunu değil, ne yaşadığını da anlattın.'],betrayalCost:['aile desteği','sağlık endişesi','maç ve ev hayatı dengesi']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:recovery_support'],seals:[]}},
  {id:'entrepreneur_family',careerId:'entrepreneur',factionId:'esnaf_aile_ortakligi',factionRole:'ally',
   lexicon:{statusMarkers:['ev bütçesi','dükkân anahtarı','aile birikimi','pazar sabahı'],threatForms:['Dükkânın borcunu evin sofrasına taşıma.','Aile parasını aldıysan hesabını aileye de vereceksin.'],excusePatterns:['İşler açılınca geri koyarım.','Bu ay dükkânın kasası evden önce geldi.'],praisePatterns:['Emeğimizi ve paramızı ayırdın.','Bu kez kararını bizimle birlikte aldın.'],betrayalCost:['aile birikimi','ortak emek','ev ve iş arasındaki sınır']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:business_investment_account'],seals:[]}},
  {id:'corporate_family',careerId:'corporate',factionId:'kurumsal_kariyer_aile_cevresi',factionRole:'ally',
   lexicon:{statusMarkers:['mesai çıkışı','terfi dönemi','taşınma planı','hafta sonu'],threatForms:['Bu iş eve de taşındı; ne zaman dinleneceksin?','Terfi için bütün hayatından vazgeçmen gerekmiyor.'],excusePatterns:['Toplantı uzadı.','Bu çeyrek bitsin, sonra telafi ederim.'],praisePatterns:['Kendine de zaman ayırdın.','İşin dışında da sözünü tuttun.'],betrayalCost:['aileyle geçirilen zaman','iş-yaşam dengesi','ortak gelecek planı']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:work_life_boundary'],seals:[]}},
  {id:'creator_family',careerId:'creator',factionId:'medya_aile_cevresi',factionRole:'ally',
   lexicon:{statusMarkers:['yayın saati','kamera kapalı','yorum bildirimi','özel hayat'],threatForms:['Her anını paylaşmak zorunda değilsin.','Aileni içeriğe çevirmeden de anlatabilirsin.'],excusePatterns:['Bir paylaşım daha yapıp telefonu bırakacağım.','Yorumları kontrol etmem gerekiyor.'],praisePatterns:['Bizi izleyiciye malzeme yapmadan dinledin.','Telefonu bıraktığında gerçekten buradaydın.'],betrayalCost:['özel hayat','aile mahremiyeti','çevrimiçi itibarın eve taşınması']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:privacy_boundary'],seals:[]}},
  {id:'politics_family',careerId:'politics',factionId:'kamusal_hayat_aile_cevresi',factionRole:'ally',
   lexicon:{statusMarkers:['mahalle toplantısı','seçim gecesi','basın açıklaması','evdeki sessizlik'],threatForms:['Herkese söz veriyorsun ama bize ne zaman vakit ayıracaksın?','Siyasi tartışmayı aile sofrasına getirme.'],excusePatterns:['Komisyon oturumu sarktı.','Bu konu kamuya açık, evde tartışmayalım.'],praisePatterns:['Verdiğin sözü evde de tuttun.','Bizim fikrimizi de dinledin.'],betrayalCost:['aile mahremiyeti','kamusal sözün eve etkisi','yakın çevre güveni']},
   entryTrigger:{anyFlags:[],requiredStains:[],minimumDebt:0,requiredSceneIds:[]},pastEcho:[],exitSeal:{opens:['family:private_life_boundary'],seals:[]}}

 ];
 const byId=Object.create(null);PACKETS.forEach(p=>{byId[p.id]=p});
 function createState(careerId,initialCleanMoney){
  return {schemaVersion:1,careerId,activeWorldId:null,resources:{cleanMoney:Math.max(0,num(initialCleanMoney)),dirtyMoney:0,debt:{},heat:0,stain:[],leverage:{},loyalty:{},ledger:[]},flags:{},sceneHistory:[],openDoors:[],sealedDoors:[],echoesHeard:[],activeFactionIds:[]};
 }
 function totalDebt(state){if(root.Miras3Economy&&state&&state.resources)return root.Miras3Economy.totalLiabilities(state);const d=state&&state.resources&&state.resources.debt||{};return Object.keys(d).reduce((sum,k)=>sum+Math.max(0,num(d[k]&&d[k].balance)),0)}
 function evaluateRequirements(req,state){
  if(!req)return {ok:true,reason:''};
  const m=state&&state.miras3||state||{},r=m.resources||{};
  for(const k of Object.keys(req.flags||{}))if((m.flags||{})[k]!==req.flags[k])return {ok:false,reason:'Önceki kararın gerekli koşulu henüz oluşmadı.'};
  if(req.anyFlags&&req.anyFlags.length&&!req.anyFlags.some(k=>(m.flags||{})[k]===true))return {ok:false,reason:'Gerekli geçmiş kararların hiçbirine sahip değilsin.'};
  if(req.requiredStains&&!req.requiredStains.every(k=>(r.stain||[]).includes(k)))return {ok:false,reason:'Bu kapı için geçmişindeki ilgili iz bulunmuyor.'};
  if(req.forbiddenStains&&req.forbiddenStains.some(k=>(r.stain||[]).includes(k)))return {ok:false,reason:'Geçmişindeki bir iz bu kapıyı kapatıyor.'};
  if(req.minCleanMoney!=null&&num(r.cleanMoney)<num(req.minCleanMoney))return {ok:false,reason:'Yasal bakiyen bu karar için yeterli değil.'};
  if(req.minDirtyMoney!=null&&num(r.dirtyMoney)<num(req.minDirtyMoney))return {ok:false,reason:'Eldeki nakit bu karar için yeterli değil.'};
  if(req.maxHeat!=null&&num(r.heat)>num(req.maxHeat))return {ok:false,reason:'Üzerindeki baskı bu seçeneği şimdilik kapatıyor.'};
  if(req.minLeverage){for(const k of Object.keys(req.minLeverage))if(num((r.leverage||{})[k])<num(req.minLeverage[k]))return {ok:false,reason:'Gerekli koz elinde değil.'}}
  if(req.minLoyalty){for(const k of Object.keys(req.minLoyalty))if(num((r.loyalty||{})[k])<num(req.minLoyalty[k]))return {ok:false,reason:'Bu grubun güvenini henüz kazanmadın.'}}
  if(req.maxDebt!=null&&totalDebt(m)>num(req.maxDebt))return {ok:false,reason:'Açık borcun bu karar için fazla yüksek.'};
  if(req.minimumDebt!=null&&totalDebt(m)<num(req.minimumDebt))return {ok:false,reason:'Gerekli borç ilişkisi henüz oluşmadı.'};
  if(req.requiredSceneIds&&req.requiredSceneIds.some(id=>!(m.sceneHistory||[]).includes(id)))return {ok:false,reason:'Bu dünya henüz hikâyende açılmadı.'};
  if(req.sceneId&&!((m.sceneHistory||[]).includes(req.sceneId)))return {ok:false,reason:'Önce ilgili sahneyi yaşamış olmalısın.'};
  return {ok:true,reason:''};
 }
 function applyEffects(state,effects,source){
  if(!state||!state.resources)throw new Error('MirasWorld state is not initialized');
  const r=state.resources,e=effects||{},before={cleanMoney:r.cleanMoney,dirtyMoney:r.dirtyMoney,heat:r.heat,debt:totalDebt(state)};
  const clean=num(e.cleanMoney),dirty=num(e.dirtyMoney);
  r.cleanMoney+=clean;r.dirtyMoney+=dirty;
  Object.keys(e.debt||{}).forEach(id=>{
   const row=e.debt[id]||{},current=r.debt[id]||{creditorId:id,balance:0,interestRate:0,openedAtScene:state.sceneHistory.length};
   current.balance=Math.max(0,num(current.balance)+num(row.amount));
   current.interestRate=Math.max(0,num(row.interestRate!=null?row.interestRate:current.interestRate));
   if(row.note)current.note=String(row.note);
   r.debt[id]=current;
   if(current.balance===0)delete r.debt[id];
  });
  Object.keys(e.debtPayment||{}).forEach(id=>{
   const row=e.debtPayment[id]||{},current=r.debt[id];if(!current)return;
   const payment=Math.max(0,num(row.amount));
   const from=row.from==='dirtyMoney'?'dirtyMoney':'cleanMoney';
   const paid=Math.min(payment,Math.max(0,num(r[from])),Math.max(0,num(current.balance)));
   r[from]-=paid;current.balance=Math.max(0,current.balance-paid);if(current.balance===0)delete r.debt[id];
  });
  r.heat=clamp(r.heat+num(e.heat),0,100);
  (e.stainAdd||[]).forEach(x=>{if(x&&!r.stain.includes(x))r.stain.push(String(x))});
  (e.stainRemove||[]).forEach(x=>{r.stain=r.stain.filter(y=>y!==x)});
  Object.keys(e.leverage||{}).forEach(k=>r.leverage[k]=clamp(num(r.leverage[k])+num(e.leverage[k]),0,100));
  Object.keys(e.loyalty||{}).forEach(k=>{
   const delta=num(e.loyalty[k]);r.loyalty[k]=clamp(num(r.loyalty[k])+delta,-100,100);
   if(state.hub&&state.hub.family){
    const family=state.hub.family.members||[];
    family.forEach(person=>{
     if(k==='family'||k===person.id||k===person.name){
      person.relation=clamp(num(person.relation)+delta*.6,0,100);
      person.trust=clamp(num(person.trust)+delta*.5,0,100);
     }
    });
   }
  });
  const entry={id:'ledger_'+(r.ledger.length+1),source:source||'unknown',cleanDelta:clean,dirtyDelta:dirty,heatDelta:num(e.heat),cleanAfter:r.cleanMoney,dirtyAfter:r.dirtyMoney,debtAfter:totalDebt(state),atScene:state.sceneHistory.length};
  r.ledger.push(entry);if(r.ledger.length>2000)r.ledger.splice(0,r.ledger.length-2000);
  return {before,after:{cleanMoney:r.cleanMoney,dirtyMoney:r.dirtyMoney,heat:r.heat,debt:totalDebt(state)},entry};
 }
 function activatePacket(state,id){
  const p=byId[id];if(!p)throw new Error('Unknown world packet: '+id);
  const check=evaluateRequirements(p.entryTrigger,state);
  if(!check.ok)return check;
  state.activeWorldId=id;if(!state.activeFactionIds.includes(p.factionId))state.activeFactionIds.push(p.factionId);
  (p.exitSeal.opens||[]).forEach(x=>{if(!state.openDoors.includes(x))state.openDoors.push(x)});
  return {ok:true,packet:clone(p)};
 }
 function collectEchoes(state,id){
  const p=byId[id];if(!p)return [];
  const fired=[];
  p.pastEcho.forEach(e=>{
   if(state.echoesHeard.includes(e.id))return;
   const ok=evaluateRequirements(e.when,state);
   if(ok.ok){state.echoesHeard.push(e.id);fired.push(clone(e.turn))}
  });
  return fired;
 }
 function applyDoorChanges(state,change){
  const c=change||{};
  (c.opens||[]).forEach(x=>{if(!state.openDoors.includes(x))state.openDoors.push(x);state.sealedDoors=state.sealedDoors.filter(y=>y!==x)});
  (c.seals||[]).forEach(x=>{if(!state.sealedDoors.includes(x))state.sealedDoors.push(x);state.openDoors=state.openDoors.filter(y=>y!==x)});
 }
 function validatePackets(){
  const errors=[],seen=new Set();
  PACKETS.forEach(p=>{
   if(!p.id||seen.has(p.id))errors.push('missing or duplicate packet id: '+p.id);seen.add(p.id);
   if(!p.factionId)errors.push(p.id+': missing factionId');
   if(!['ally','debtor','contractor','target'].includes(p.factionRole))errors.push(p.id+': invalid factionRole');
   ['statusMarkers','threatForms','excusePatterns','praisePatterns','betrayalCost'].forEach(k=>{if(!Array.isArray(p.lexicon&&p.lexicon[k])||!p.lexicon[k].length)errors.push(p.id+': empty lexicon '+k)});
   ['anyFlags','requiredStains','requiredSceneIds'].forEach(k=>{if(!Array.isArray(p.entryTrigger&&p.entryTrigger[k]))errors.push(p.id+': invalid entryTrigger '+k)});
   if(!p.exitSeal||!Array.isArray(p.exitSeal.opens)||!Array.isArray(p.exitSeal.seals))errors.push(p.id+': invalid exitSeal');
  });
  return {ok:errors.length===0,errors,packetCount:PACKETS.length};
 }
 root.MirasWorld={PACKETS,byId,clone,createState,totalDebt,evaluateRequirements,applyEffects,activatePacket,collectEchoes,applyDoorChanges,validatePackets};
})(window);
