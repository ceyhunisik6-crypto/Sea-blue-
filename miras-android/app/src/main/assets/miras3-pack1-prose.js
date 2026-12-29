/* MIRAS 3.0 — long-form editorial expansion for the eight chapter-four stories. */
(function(root){
 'use strict';
 const OPENINGS={
  underworld_04_defterin_ikinci_sayfasi:"Cem, fişleri neden sakladığını anlatırken gözlerini senden kaçırıyor; o gün babanın yanında bulunmuş ve tartışmanın bir kısmını duymuş. Annen bu ayrıntıyı ilk kez öğreniyor. Sarp ise konuşmanın aile içinde kalmasını istiyor. Masadaki hesapların her biri farklı bir insanın hatırasına dayanıyor. Bu yüzden yalnızca rakamları toplamak yetmez; kimin neyi ne zaman gördüğünü de ayırman gerekiyor. Yanlış bir karar, ailedeki güveni yeniden kırabilir.",
  law_04_tanik_odasi:"Selin, tanığın önceki iş yerinde yaşadığı bir anlaşmazlığın dosyada kullanılabileceğini, ancak bunun ifadesinin doğruluğunu tek başına çürütmeyeceğini söylüyor. Baran, kendisine yöneltilen soruların bazılarını hatırlamakta zorlanıyor ve notlarına bakmak istiyor. Murat, görüşmenin tarafsız yürütülüp yürütülmediğini takip edeceğini bildiriyor. Senin için önemli olan, tanığın korkusunu bir koz gibi kullanmamak ve beyanın sınırlarını açıkça kayda geçirmek. Mesleki itibarın, dosyada yazan her cümlenin arkasında durabilmene bağlı.",
  public_04_nobet_cizelgesi:"Leyla, başvuru kayıtlarının yalnızca sayıdan ibaret olmadığını hatırlatıyor. Bazı vatandaşlar aynı sorunu birkaç kez bildirmiş, bazıları ise başvuru yapacak yolu bulamamış. Mert, saha ekibinin elindeki eski çizelgelerin bir bölümünü de getiriyor. Erdem, personelin eksik gösterilmesinin çalışanları haksız yere suçlayacağını düşünüyor. Bu nedenle yeni planı hazırlarken hem hizmet alanların ihtiyacını hem de çalışanların vardiya yükünü hesaba katmalısın. Bir tabloyu düzeltmek, o tablonun etkilediği insanları da dinlemeyi gerektiriyor.",
  athlete_04_menajer_sozlesmesi:"Kaan, sahadaki gelişiminin yalnızca attığın gol veya yaptığın asistle ölçülmeyeceğini söylüyor. Antrenmana devamlılık, takım arkadaşlarınla uyum ve sakatlık riskini yönetmen de sezon planına girecek. Arda ise başka kulüplerden teklif gelebileceğini ve bugünkü sözleşmenin gelecekte pazarlık gücü sağlayacağını savunuyor. Selçuk, kendi deneyimini anlatırken seni korkutmak değil, acele kararın sonuçlarını göstermek istediğini belirtiyor. Bu masadan hangi şartlarla ayrıldığın, soyunma odasındaki yerini de etkileyecek.",
  entrepreneur_04_tedarikci_teklifi:"Esra, depoda sayım yaparken hangi ürünün hangi partiden geldiğini gösteren bir etiket sistemi önermiş. Nihat, bu kadar kayıt tutmanın küçük dükkânı büyük bir zincir gibi yönetmek anlamına geldiğini söylüyor. Müşteri ise satın aldığı ürünü eve götürmeden önce garanti belgesini görmek istiyor. Sen işletmenin her günkü nakit ihtiyacını da düşünmek zorundasın. Çok sıkı kontrol satış hızını düşürebilir; kontrolsüz büyüme ise biriken iadeler ve şikâyetlerle kasayı daha fazla zorlayabilir.",
  corporate_04_verinin_sahibi:"Burcu, çalışanların yalnızca bilgilendirilmesi değil, yanlış veya eksik veriyi düzeltme imkânına da sahip olması gerektiğini söylüyor. Okan, kendi raporunda vardiya değişikliğinin performans düşüşü gibi göründüğünü fark etmiş. Didem, rakip ekiplerin projeyi daha hızlı tamamladığını hatırlatıyor. Yönetim kuruluna verilecek rapor, yalnızca senin kariyer basamağını değil, ekipte kimin başarılı veya başarısız sayılacağını belirleyebilir. Doğru ölçüm için takvimi, veri kapsamını ve çalışanların itiraz hakkını birlikte düşünmelisin.",
  creator_04_izlenmenin_bedeli:"Eda, son üç videonun yorumlarını konu başlıklarına ayırmış; izleyicinin en çok şeffaflık, ürün deneyimi ve içerik kalitesi hakkında soru sorduğunu gösteriyor. Mert, tartışma başlığının algoritmada daha fazla görünürlük sağlayacağını savunuyor. Deniz, çekim ekibinin de yoğun tempodan yorulduğunu ve her hafta yeni bir kriz kurgulamanın sürdürülebilir olmadığını söylüyor. Kanalın büyümesi, yalnızca bir gecelik izlenme grafiğine bağlı değil. İzleyicinin geri dönmek için neden bulması ve ekibin işine güvenmesi gerekiyor.",
  politics_04_butce_satiri:"Can, imza listesini mahallelere göre ayırmış; bazı sokaklarda aynı talebin farklı adlarla tekrarlandığını fark etmiş. Zeynep, parkın yapılmasını bekleyen çocukların aileleri adına konuşuyor. Turan, bütçenin başka bir hizmetten kesildiğini ve o hizmetin de gecikmemesi gerektiğini savunuyor. Elif, kararın hangi kurulda alındığını görmeden yeni bir taahhüt verilmemesini istiyor. Bir temsilci olarak herkese aynı anda söz veremezsin; fakat hangi önceliği neden seçtiğini açıklamak ve kararın etkisini takip etmek zorundasın."
 };
 const OUTCOMES={
  uw04_verify_and_repay:"Cem, kopyasını aldığı fişleri aile defterine de eklemeyi öneriyor. Böylece sonraki görüşmede aynı tahsilatın tekrar yazılması daha zor olacak. Borç tamamen bitmedi, ancak artık hangi tutarın tartışmalı olduğunu biliyorsun.",
  uw04_accept_new_advance:"Paranın bir kısmını evin ihtiyaçlarına ayırıyorsun; kalanını ise harcamadan önce kayda geçiriyorsun. Annen bu açıklamayı yeterli bulmuyor. Sarp'ın defterindeki yeni satır, ileride yeniden önüne gelecek.",
  uw04_open_family_meeting:"Cem, fişlerin bir kopyasını saklamayı üstleniyor; annen de bundan sonra eve giren her avansın nedenini bilmek istiyor. Sarp bu koşulları kabul etmese bile aile içindeki sessizlik artık bozuldu.",
  law04_formal_record:"Selin, imzalı tutanağın bir örneğini dosyaya ekliyor. Baran, ifadesinin yalnızca gördüğü olaylarla sınırlı tutulduğunu teyit ediyor. Mahkemede bu kayıt, savunmanın güvenilirliğini destekleyecek.",
  law04_delay_until_document:"Bekleme süresince müvekkiline neden acele etmediğini açıklıyorsun. Baran belgeleri getirdiğinde görüşmenin kapsamı daha net olacak. Ancak duruşma takvimini kaçırmamak için Selin'le yeni bir kontrol tarihi belirliyorsun.",
  law04_reject_unverified_claim:"Murat, dosyadaki boşluğu fark ediyor; yine de doğrulanmayan iddiayı kullanamadığı için savunmanın tamamını tartışmaya açamıyor. Selin, yeni belge arayışını sürdürürken müvekkile riskleri yazılı anlatmanı istiyor.",
  pub04_publish_roster:"Ayşe, duyurulan tarihte ekibin geldiğini görünce mahalle grubuna olumlu geri bildirim yazıyor. Mert, kalan başvuruları haftalık rapora ekliyor. Artık yayımladığın planı düzenli olarak güncellemek zorundasın.",
  pub04_rebalance_teams:"Yeni dağılımın ilk haftasında personel geri bildirimlerini topluyorsun. Erdem, izin ve vardiya kayıtlarının da aynı tabloda tutulmasını istiyor. Leyla, hizmet kalitesinin çalışanların tükenmesi pahasına yükselmemesi gerektiğini hatırlatıyor.",
  pub04_sign_without_review:"İmzan nedeniyle ilk açıklamayı sen yapmak zorunda kalıyorsun. Mert eksik başvuru listesini yeniden hazırlıyor; Erdem de değişiklik için ek personel talep ediyor. Hızlı onayın şimdi takip edilmesi gereken bir sorumluluğa dönüştü.",
  ath04_independent_review:"Selçuk, yeni metinde kendi yaşadığı prim gecikmesine yol açan belirsizliğin bulunmadığını görünce rahatlıyor. Arda, kulüple ilişkiyi korumak için ek protokolü kabul ediyor. Sözleşmenin son hâlini saklayıp her maddeyi takip edeceksin.",
  ath04_sign_fast:"İlk antrenmanda Kaan senden yalnızca yeni sözleşmeye değil, sahadaki rolüne de odaklanmanı istiyor. Selçuk, görüntü kullanım maddesini kulüple yeniden konuşabileceğini söylüyor. İmzanı geri alamazsın; fakat haklarını ve takvimleri takip edebilirsin.",
  ath04_negotiate_role:"Kaan, performans değerlendirmesini sezon içinde iki kez yenilemeyi kabul ediyor. Arda, bonusun düşmesini telafi etmek için maç başı primini netleştirmeyi teklif ediyor. Gelişim planının işe yarayıp yaramadığını sahadaki veriler gösterecek.",
  ent04_inspect_before_buy:"Esra, kontrol listesine parti numarası ve garanti tarihi ekliyor. Nihat, ilk sevkiyattaki gecikmenin ardından yeni prosedüre uyacağını bildiriyor. Müşteriler sorun yaşadığında hangi ürünün nereden geldiğini daha hızlı bulabileceksin.",
  ent04_take_discounted_stock:"İlk iade geldiğinde Esra, parti numarasından aynı sevkiyattaki diğer ürünleri buluyor. Sorunlu stok için para ayırman gerekecek. Nihat ise indirimli fiyatın yalnızca bu sipariş için geçerli olduğunu hatırlatıyor.",
  ent04_offer_customer_warranty:"Müşteri, yazılı garanti açıklamasını yanında götürüyor ve dükkânı arkadaşına öneriyor. Esra, iade sürecini kayıt altına alıyor. Satış sayısı hemen sıçramasa da güvenilir hizmetin tekrar alışverişe dönüşmesi için temel oluşuyor.",
  corp04_pause_data_report:"Okan, çalışanların kendi kayıtlarını gözden geçirebileceği bir kontrol adımı hazırlıyor. Burcu, bilgilendirme metnini hukuk ekibiyle doğruluyor. Didem, yeni rapor tarihini yönetim kuruluna bildiriyor ve senden ölçüm planını tamamlamanı istiyor.",
  corp04_publish_partial_results:"Yönetim kurulu eksik alanlar için yeni bir teslim tarihi belirliyor. Okan, kendi verisindeki yanlış sınıflandırmayı düzeltiyor. Burcu, sonraki raporlarda kapsamın aynı biçimde gösterilmesini talep ediyor.",
  corp04_follow_management_order:"Okan, rapora itirazını yazılı olarak iletiyor. Burcu, veri kapsamının açıklanmadığına dair notunu dosyalıyor. Didem senden yönetim kuruluna ek açıklama hazırlamanı istiyor; bu kez rakamların kaynağını göstermeden ilerleyemezsin.",
  creator04_disclose_sponsor:"Eda, yayın açıklamasını ve reklam etiketini sonraki videolarda da kullanmak üzere şablona dönüştürüyor. Deniz çekim planını onaylıyor. Mert, daha ölçülü kampanyanın erişimini ayrı bir raporla takip etmeyi kabul ediyor.",
  creator04_take_controversial_live:"Yayından sonra takipçilerin sorularını tek tek yanıtlamak zorunda kalıyorsun. Eda, reklam ile kişisel görüşün karıştığı bölümü açıklamanı öneriyor. Mert erişim artışını savunsa da güven kaybını geri çevirmek zaman alacak.",
  creator04_pause_for_team:"Yeni formatın ilk çekiminde herkes kendi rolünü ve sınırını biliyor. Eda, yayın öncesi kontrol listesi hazırlıyor. Mert, sponsorla yeni teslim tarihi konuşuyor; ekibin içerik üzerindeki söz hakkı korunuyor.",
  pol04_publish_budget_change:"Can, ilerleme tarihlerini mahalle toplantısında paylaşmak üzere takvime ekliyor. Zeynep, ilk saha çalışmasının ne zaman başlayacağını soruyor. Bundan sonra komisyon raporunu vatandaşların anlayacağı biçimde düzenli yayımlamalısın.",
  pol04_request_independent_audit:"İnceleme raporunu herkesin görebileceği komisyon dosyasına ekliyorsun. Elif, benzer aktarımların da aynı ölçütle kontrol edilmesini istiyor. Turan, projeyi geciktirmeden yeni takvime geçmek için seninle çalışmayı kabul ediyor.",
  pol04_keep_change_private:"Zeynep, mahalle toplantısında bütçe değişikliğinin nedenini yeniden soruyor. Can'ın imza listesi büyümüş durumda. Açıklama yapmadığın her gün, verdiğin söz ile vatandaşın gördüğü sonuç arasındaki mesafe artıyor."
 };
 function findChapter(id){
  for(const route of Object.values(root.Miras3Content.ROUTES)){
   const chapter=route.chapters.find(function(x){return x.id===id});
   if(chapter)return chapter;
  }
  return null;
 }
 function findChoice(id){
  for(const route of Object.values(root.Miras3Content.ROUTES)){
   for(const chapter of route.chapters){
    const choice=chapter.choices.find(function(x){return x.id===id});
    if(choice)return choice;
   }
  }
  return null;
 }
 const missing=[];
 Object.entries(OPENINGS).forEach(function(pair){const chapter=findChapter(pair[0]);if(!chapter)missing.push('missing chapter '+pair[0]);else chapter.opening+='\n\n'+pair[1]});
 Object.entries(OUTCOMES).forEach(function(pair){const choice=findChoice(pair[0]);if(!choice)missing.push('missing choice '+pair[0]);else choice.outcome+='\n\n'+pair[1]});
 root.Miras3Pack1Prose={OPENINGS,OUTCOMES,missing};
})(window);
