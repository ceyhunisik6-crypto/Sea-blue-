extends RefCounted
class_name StorySeason1

# Tek ana karakterin devam eden hikâyesi. Her bölümde kritik bir karar noktası vardır.
const EPISODES: Array[Dictionary] = [
 {"title":"Geri Dönüş","subtitle":"Şehir seni hatırlıyor","location":"Karaköy","scenes":[
  {"title":"Son vapur","body":"İstanbul'a döndüğün gece şehir sana tanıdık gelmiyor. Altı yıldır uzak kaldığın sokaklarda aynı tabelalar duruyor; ama insanların yüzleri değişmiş. Annen Nermin'in evine gitmek yerine önce eski iskeleye yürüyorsun. Baran'dan gelen sesli mesaj hâlâ telefonunda: “Nihat'ın ardından herkes yerini arıyor. Bu kez susarsan, başkası senin adına karar verecek.”"},
  {"title":"Sessiz tören","body":"Mahallenin yıllardır arabuluculuğunu yapan Nihat Erden'in anma töreninde üç ayrı çevre birbirini uzaktan izliyor. Rıza Akkaya herkesle tokalaşıyor; Tahir Sancak kimseye yaklaşmıyor. Derya'yı kalabalığın gerisinde görünce yıllardır kapalı tuttuğun bir konu yeniden açılıyor. Baran ise törene gelmiyor."},
  {"title":"Eski dostun gölgesi","body":"Tören biterken Baran'ın telefonundan kısa bir mesaj geliyor: “Beni arama. Bu gece duydukların doğruysa, yarın her şey değişecek.” Mesajın altında daha önce hiç görmediğin bir numara var. Derya, Baran'ın son günlerde aynı cümleyi farklı insanlara söylediğini belirtiyor; fakat kime güvendiğini bilmiyor."},
  {"title":"İlk eşik","body":"Gece yarısı Rıza'nın adamı seni özel bir görüşmeye çağırıyor. Aynı dakikada Baran'ın konumundan son bir sinyal geliyor. Birini seçmek zorundasın; ikisine birden yetişmeye çalışmak da başlı başına bir karar."}
 ],"choice":{"prompt":"İlk adımını kimin yanında atacaksın?","options":[
  {"label":"Baran'ın izini sür","detail":"Eski dostuna öncelik ver. Rıza'nın davetini geri çevir.","effects":{"cash":-15000,"reputation":2,"suspicion":1},"relations":{"baran":{"trust":8,"loyalty":5},"riza":{"trust":-5}},"flags":{"stood_by_baran":true},"delay":{"days":2,"type":"baran_contact","text":"Baran'dan beklenmedik bir mesaj geldi."}},
  {"label":"Rıza ile görüş","detail":"Şehrin yeni güç dengesini anlamaya çalış.","effects":{"cash":10000,"reputation":4,"suspicion":3},"relations":{"riza":{"trust":7},"baran":{"trust":-5}},"flags":{"met_riza_first":true},"delay":{"days":3,"type":"riza_offer","text":"Rıza'nın teklifi beklediğinden daha büyük."}},
  {"label":"Kimseye bağlanma","detail":"Önce kendi çevreni ve ailenin durumunu öğren.","effects":{"cash":0,"reputation":0,"suspicion":-2},"relations":{"selin":{"trust":5},"derya":{"trust":2}},"flags":{"independent_start":true},"delay":{"days":2,"type":"family_call","text":"Ailenden biri seni eve çağırıyor."}}
 ]}},
 {"title":"Kime Ait Bu Sokak?","subtitle":"Nüfuz, söz ve bedel","location":"Beyoğlu","scenes":[
  {"title":"Haritadaki boşluk","body":"Nihat'ın ölümünden sonra Beyoğlu'ndaki eski uzlaşma düzeni dağılmış durumda. Birbirine komşu iki işletme aynı koruma sözünü veremiyor; mahalle esnafı kimin sözüne güveneceğini bilmiyor. Bu boşluğu doldurmak isteyenler seni de hesaba katmaya başladı."},
  {"title":"Tahir'in şartı","body":"Tahir Sancak seni yıllardır tanıdığı hâlde ilk kez eşit biri gibi karşılıyor. Sana bir koltuk değil, sorumluluk teklif ediyor. “Burada herkes güçlü görünür. Ben kimin zor zamanda sözünü tuttuğuna bakarım.” Sözlerinin ardından Baran'ın adını özellikle anıyor."},
  {"title":"Koral ailesi","body":"Koral ailesinden Veysel, seni kendi tarafına çekmek istiyor. Tahir'in geçmişte verdiği bir sözün tutulmadığını söylüyor; fakat anlattıklarının yarısı kişisel hesaplaşma gibi. Derya, iki tarafın da Nihat'ın anısına saygı göstermediğini düşünüyor."},
  {"title":"Sözün ağırlığı","body":"Mahalle temsilcileri senden açık bir tavır bekliyor. Bir tarafı desteklemek kısa vadede güven sağlar; tarafsız kalmak ise seni herkesin şüphelendiği bir adama çevirebilir."}
 ],"choice":{"prompt":"Bölgedeki ilk siyasi tavrın ne olacak?","options":[
  {"label":"Tahir'in uzlaşma çağrısını destekle","detail":"Eski düzenin dağılmasını yavaşlat; sorumluluk al.","effects":{"reputation":5,"suspicion":1},"relations":{"tahir":{"trust":8},"veysel":{"trust":-6}},"districts":{"Beyoğlu":5},"flags":{"tahir_backed":true}},
  {"label":"Veysel ile görüşme masasına otur","detail":"Rakip çevrenin taleplerini dinle; yeni bir denge ara.","effects":{"cash":5000,"reputation":2,"suspicion":2},"relations":{"veysel":{"trust":8},"tahir":{"trust":-5}},"districts":{"Beşiktaş":3},"flags":{"korals_opened":true}},
  {"label":"Mahalle temsilcileriyle bağımsız masa kur","detail":"İki grubun da dışında kal; yerel desteği büyüt.","effects":{"cash":-10000,"reputation":6,"suspicion":-1},"relations":{"selin":{"trust":3},"derya":{"trust":3}},"districts":{"Beyoğlu":2,"Fatih":2},"flags":{"local_council":true}}
 ]}},
 {"title":"Eski Ses","subtitle":"Geçmişin yankısı","location":"Şişli","scenes":[
  {"title":"Derya'nın kaydı","body":"Derya, Nihat'ın son haftalarda yaptığı görüşmelerden birinin ses kaydını dinletiyor. Kayıtta bir isim açıkça duyulmuyor; fakat bir kamu görevlisinin, yıllar önce kapanmış bir soruşturmanın yeniden açılmasından endişe ettiği anlaşılıyor. Derya bunu yayımlamak yerine önce doğrulamak istiyor."},
  {"title":"Aylin'in teklifi","body":"Aylin adında bir istihbarat analisti seninle resmi bir görüşme talep ediyor. Sana suç dünyasının tamamını bildiğini iddia etmiyor; elindeki bilgilerin eksik olduğunu açıkça söylüyor. Karşılığında, senin çevrende kimin hangi bilgiyi sakladığını anlamana yardım edebileceğini belirtiyor."},
  {"title":"Aynı cümle","body":"Baran sonunda kısa bir arama yapıyor. “Nihat'ın ölümü tek başına bir olay değil. Eski dosyadaki isimler yeniden bir araya geldi.” Ardından konuşmayı bitiriyor. Derya, bu konuşmanın onu da tehlikeye sokabileceğini söylüyor."},
  {"title":"Kime anlatmalı?","body":"Elindeki kayıt, henüz bir suçlamayı kanıtlamıyor. Onu yanlış kişiye gösterirsen hem Derya'nın güvenini hem de soruşturmanın yönünü kaybedebilirsin."}
 ],"choice":{"prompt":"Kaydın bilgisini nasıl ele alacaksın?","options":[
  {"label":"Derya ile doğrula","detail":"Bilgiyi aceleyle paylaşma; önce güvenilirliğini araştır.","effects":{"cash":-5000,"reputation":2,"suspicion":-1},"relations":{"derya":{"trust":9},"aylin":{"trust":-2}},"flags":{"record_with_derya":true},"delay":{"days":4,"type":"record_analysis","text":"Derya kayıttaki ikinci sesi tanıdı."}},
  {"label":"Aylin'e kontrollü bilgi ver","detail":"Resmî kanaldan sınırlı iş birliği başlat.","effects":{"reputation":1,"suspicion":-4},"relations":{"aylin":{"trust":8},"derya":{"trust":-4}},"flags":{"state_channel":true},"delay":{"days":3,"type":"official_reply","text":"Aylin'den dosyanın ilk değerlendirmesi geldi."}},
  {"label":"Kaydı şimdilik sakla","detail":"Kimseye açıklama yapmadan kendi kararını ver.","effects":{"cash":0,"reputation":-1,"suspicion":2},"relations":{"baran":{"trust":2},"derya":{"trust":-3}},"flags":{"record_held":true},"delay":{"days":5,"type":"record_leak_risk","text":"Kaydın varlığını başka biri de öğrenmiş olabilir."}}
 ]}},
 {"title":"Aile Sofrası","subtitle":"Evdeki sessizlik de bir cevap","location":"Fatih","scenes":[
  {"title":"Nermin'in evi","body":"Annen Nermin sofrayı kurmuş; çocukluğundan beri aynı sandalyeyi sana ayırmış. Selin, şehirde yeniden görünmeni istemediğini açıkça söylüyor. Onun için mesele eski dostların değil, yıllar önce aileyi birbirinden uzaklaştıran kararların tekrarlanması."},
  {"title":"Kapanmayan konuşma","body":"Selin, Nihat'ın son aylarda aileden biriyle görüştüğünü açıklıyor. Kiminle olduğunu söylemiyor; çünkü verdiği sözün bozulmasını istemiyor. Senin geçmişte sustuğun bir olayın bugün hâlâ aile içinde etkili olduğunu anlıyorsun."},
  {"title":"Derya'nın sınırı","body":"Derya, aileni hikâyenin dışında tutabileceğini düşünmenin gerçekçi olmadığını söylüyor. “Onları korumak istiyorsan önce neyi sakladığını kendine söyle.” Konuşma bir tartışmaya dönüşüyor; fakat ikiniz de kapıyı tamamen kapatmıyorsunuz."},
  {"title":"Ev mi, güç mü?","body":"Aynı akşam Tahir yeniden arıyor. Şehirdeki gerginlik büyüyor ve senden tarafını belli etmeni bekliyor. Annen ise ilk kez senden açık bir söz istiyor."}
 ],"choice":{"prompt":"Ailene hangi sözü vereceksin?","options":[
  {"label":"İşleri evin dışında tutacağına söz ver","detail":"Aile güvenini önceliklendir; bazı fırsatları kaçırabilirsin.","effects":{"cash":-8000,"reputation":-1,"suspicion":-1},"relations":{"selin":{"trust":10},"nermin":{"trust":8}},"flags":{"family_first_promise":true}},
  {"label":"Gerçeği saklamadan anlat","detail":"Aileni kararlarının ortağı değil, gerçeğin tanığı yap.","effects":{"reputation":2,"suspicion":1},"relations":{"selin":{"trust":5,"anger":-3},"nermin":{"trust":5}},"flags":{"family_told_truth":true},"delay":{"days":7,"type":"family_consequence","text":"Selin verdiğin söz üzerine kendi kararını aldı."}},
  {"label":"Konuyu kapat ve şehirde kal","detail":"Şimdilik önceliğini güç dengesine ver.","effects":{"cash":15000,"reputation":3,"suspicion":4},"relations":{"selin":{"trust":-9},"nermin":{"trust":-5}},"flags":{"family_deferred":true}}
 ]}},
 {"title":"İki Tarafın Dili","subtitle":"Dostluk, çıkarla sınanır","location":"Beşiktaş","scenes":[
  {"title":"Baran'ın dönüşü","body":"Baran sonunda karşına çıkıyor. Son günlerde Rıza ile görüştüğünü saklamıyor; fakat bunun bir ihanet olmadığını söylüyor. Kardeşinin geleceğini güvenceye almak için bazı insanlara söz verdiğini açıklıyor. Senden af değil, onu dinlemeni istiyor."},
  {"title":"Rıza'nın hesabı","body":"Rıza, Baran'ın kendi başına hareket ettiğini kabul ediyor. Ona göre Baran'ın yaptığı şey bir sadakat sınavı değil, kontrolsüz bir risk. Rıza, senin ekibinde kararların tek merkezden çıkmasını istiyor."},
  {"title":"Koral'ın daveti","body":"Veysel seni kalabalık bir toplantıya çağırıyor. Orada Baran'ın adını kullanarak Tahir'i küçük düşürmek istiyor. Baran bu toplantıya katılmayacağını söylüyor; fakat bunu senin adına yapmanı beklemiyor."},
  {"title":"Dostluğun sınırı","body":"Baran'ı yanında tutmak geçmişi korumak anlamına gelmiyor. Onu uzaklaştırmak ise yalnızca bir koltuğu boşaltmayacak; yıllardır biriktirdiğiniz ortak hafızayı da dağıtacak."}
 ],"choice":{"prompt":"Baran'ın geleceği için hangi kararı vereceksin?","options":[
  {"label":"Baran'a ikinci bir şans ver","detail":"Sorumluluğunu netleştir ama bağınızı koparma.","effects":{"reputation":1},"relations":{"baran":{"trust":12,"loyalty":10},"riza":{"trust":-4}},"flags":{"baran_second_chance":true},"delay":{"days":8,"type":"baran_loyalty_test","text":"Baran kendi başına bir karar verdi."}},
  {"label":"Görevini değiştir ve yetkisini azalt","detail":"Dostluğu korumaya çalışırken kontrolü yeniden kur.","effects":{"reputation":-1,"cash":-5000},"relations":{"baran":{"trust":-4,"fear":3},"riza":{"trust":3}},"flags":{"baran_reassigned":true}},
  {"label":"Baran ile yolları ayır","detail":"Ağır bir karar ver; eski dostun kendi yolunu seçsin.","effects":{"reputation":3,"suspicion":2},"relations":{"baran":{"trust":-18,"loyalty":-25},"veysel":{"trust":5}},"flags":{"baran_removed":true},"delay":{"days":10,"type":"baran_defection","text":"Baran'ın başka bir grupla görüştüğü haberi geldi."}}
 ]}},
 {"title":"Kırık Hat","subtitle":"Herkes her şeyi bilmiyor","location":"Kağıthane","scenes":[
  {"title":"Karargâhta eksik sandalye","body":"Ekip toplantısında Yavuz'un gelmediği fark ediliyor. Kimse bunu açıkça söylemese de herkes onun son haftalarda Rıza ile daha sık görüştüğünü biliyor. Bora, hemen suçlama yapılmasına karşı çıkıyor; Ezgi ise konuşmaların birbirini tutmadığını söylüyor."},
  {"title":"Ajanların konuşması","body":"Sen başka bir görüşmedeyken Ezgi ile Bora kendi aralarında tartışıyor. Ezgi, Yavuz'un değişen tavrının yalnızca kişisel çıkarla açıklanamayacağını düşünüyor. Bora, ekibin sürekli şüpheyle yönetilmesinin herkesi uzaklaştıracağını söylüyor. İkisi de haklı olabilecek kadar eksik bilgiye sahip."},
  {"title":"Aylin'in raporu","body":"Aylin, resmi dosyada senin çevrenden iki kişinin adının geçtiğini bildiriyor; fakat isimleri açıklamıyor. Bu bilginin doğrulanmadığını özellikle vurguluyor. Sana göre bu bir uyarı; ekibine göre ise güven kaybının başlangıcı."},
  {"title":"Birlikte mi, ayrı mı?","body":"Ekipte şeffaflık ile gizlilik arasında bir denge kurman gerekiyor. Herkesi aynı bilgiye ortak etmek bazı kişileri korurken diğerlerini gereksiz yere riske atabilir."}
 ],"choice":{"prompt":"Ekip içindeki bilgi düzenini nasıl kuracaksın?","options":[
  {"label":"Önemli kararları ekiple paylaş","detail":"Güven ve ortak sorumluluğu artır.","effects":{"reputation":2,"suspicion":1},"relations":{"bora":{"trust":7},"ezgi":{"trust":6},"yavuz":{"trust":3}},"flags":{"team_transparency":true}},
  {"label":"Bilgiyi görev bazında sınırla","detail":"Herkesin sorumluluğunu netleştir; şüpheyi azalt.","effects":{"reputation":1,"suspicion":-2},"relations":{"bora":{"trust":-2},"ezgi":{"trust":4},"yavuz":{"trust":-2}},"flags":{"team_need_to_know":true}},
  {"label":"Yavuz'la açık yüzleşme yap","detail":"Belirsizliği bitirmek için ilişkiyi riske at.","effects":{"reputation":2,"suspicion":2},"relations":{"yavuz":{"trust":-5,"anger":5}},"flags":{"confronted_yavuz":true},"delay":{"days":4,"type":"yavuz_answer","text":"Yavuz yüzleşmeden sonra kendi şartlarını iletti."}}
 ]}},
 {"title":"Kapalı Kapılar","subtitle":"Söylenmeyenler de hareket eder","location":"Üsküdar","scenes":[
  {"title":"Rıza'nın geçmişi","body":"Rıza'nın yıllardır sakladığı aile meselesi ortaya çıkıyor. Bir dönem Tahir'in en yakınındaki insanlardan biriymiş; aralarındaki kopuş bir para anlaşmazlığından değil, korunması gereken bir kişinin kaderinden kaynaklanmış. O kişinin kim olduğu henüz net değil."},
  {"title":"Derya'nın sorusu","body":"Derya, Nihat'ın son görüşmesinde aileden birinin adının geçtiğini söylüyor. Sana doğrudan güvenmek istiyor; fakat verdiğin cevapların eksik kaldığını hissediyor. Konuşmanın sonunda ilk kez kendi başına hareket edeceğini belirtiyor."},
  {"title":"İki ayrı toplantı","body":"Aynı gece Tahir ve Veysel ayrı ayrı seni çağırıyor. Her ikisi de diğerinin niyetini bildiğini iddia ediyor. Ancak iki anlatının tarihleri uyuşmuyor. Kimin gerçeği çarpıttığını anlamak için zaman ayırman gerekiyor."},
  {"title":"Bir kapı kapanıyor","body":"Bir görüşmeye katılmak diğerini kaçırman demek. Şehirdeki herkes bu tercihi bir mesaj olarak okuyacak; hiçbir şey yapmamak bile tarafsızlık sayılmayacak."}
 ],"choice":{"prompt":"Bu gece hangi kapıyı açacaksın?","options":[
  {"label":"Tahir'in geçmişini dinle","detail":"Eski bağların neden koptuğunu öğren.","effects":{"reputation":2},"relations":{"tahir":{"trust":7},"riza":{"trust":-2}},"flags":{"heard_tahir_past":true},"delay":{"days":3,"type":"tahir_reveal","text":"Tahir anlattığından daha fazlasını paylaşmaya karar verdi."}},
  {"label":"Veysel'in teklifini dinle","detail":"Karşı tarafın anlatısını kendi sözlerinden değerlendir.","effects":{"cash":5000,"reputation":1,"suspicion":2},"relations":{"veysel":{"trust":6},"tahir":{"trust":-4}},"flags":{"heard_veysel_past":true}},
  {"label":"Derya'yla buluş ve aile bağını araştır","detail":"Güç mücadelesinin dışındaki insanları dinle.","effects":{"cash":-3000,"suspicion":-1},"relations":{"derya":{"trust":8},"selin":{"trust":3}},"flags":{"family_thread_open":true}}
 ]}},
 {"title":"Dosya Y-417","subtitle":"Devletin hafızası uzun","location":"Şişli","scenes":[
  {"title":"Resmî davet","body":"Aylin seni Y-417 numaralı bir dosyanın kapsamı hakkında bilgilendiriyor. Dosya, şehirdeki güç ilişkilerini ve Nihat'ın son görüşmelerini inceliyor. Henüz bir suç isnadı yok; ancak çevrendeki kişilerin ifadeleri birbirini tutmadığı için soruşturmanın genişleyebileceği söyleniyor."},
  {"title":"Komiser Ferhat","body":"Organize suçlar biriminden Ferhat, seni resmi ifadeye çağırıyor. Sert konuşuyor ama elindeki kanıtın sınırlarını da biliyor. Sana göre bu bir baskı; ona göre ise yıllardır cevaplanmayan soruların artık sorulması."},
  {"title":"İçerideki yankı","body":"Haber karargâha ulaştığında ekipte farklı tepkiler oluşuyor. Bora açık davranmanı, Yavuz sessiz kalmanı, Ezgi ise önce hangi bilginin doğru olduğunu anlamanı istiyor. Rıza hiçbir görüş bildirmiyor."},
  {"title":"İfade öncesi","body":"Soruşturma karşısında vereceğin tavır yalnızca dosyanın yönünü değil, yanında kalacak insanların kararlarını da belirleyecek."}
 ],"choice":{"prompt":"Soruşturma baskısına nasıl karşılık vereceksin?","options":[
  {"label":"Resmî iş birliği yap","detail":"Bildiklerini hukuki sınırlar içinde paylaş.","effects":{"suspicion":-12,"reputation":-2},"relations":{"aylin":{"trust":8},"ferhat":{"trust":7},"riza":{"trust":-5}},"flags":{"official_cooperation":true}},
  {"label":"Avukatınla birlikte cevap ver","detail":"Haklarını kullan; doğrulanmamış bilgi paylaşma.","effects":{"cash":-12000,"suspicion":-3,"reputation":1},"relations":{"mert":{"trust":8},"ferhat":{"trust":1}},"flags":{"legal_counsel":true}},
  {"label":"Şimdilik ifade vermeyi ertele","detail":"Zaman kazan; soruşturmanın ilgisini artırma riskini kabul et.","effects":{"suspicion":8,"reputation":2},"relations":{"ferhat":{"trust":-8},"aylin":{"trust":-2}},"flags":{"delayed_statement":true},"delay":{"days":5,"type":"summons_followup","text":"Resmî çağrının ikinci bildirimi ulaştı."}}
 ]}},
 {"title":"Bölge Masası","subtitle":"Harita, insanların hafızasıdır","location":"Beyoğlu","scenes":[
  {"title":"Sekiz bölge","body":"İstanbul'un sekiz bölgesinde farklı dengeler var. Bazı mahallelerde esnafın sözü, bazılarında aile bağları, bazılarında ise siyasi ilişkiler etkili. Şehir haritasındaki yüzdeler yalnızca nüfuz değil; orada insanların sana ne kadar alan açtığını da gösteriyor."},
  {"title":"Yerel temsilciler","body":"Bir grup mahalle temsilcisi sorunlarını anlatmak için karargâha geliyor. Güvenlik, işsizlik ve kamu hizmetleri hakkında konuşuyorlar. Senden yalnızca güç değil, düzenli bir muhatap olmaya da söz vermeni bekliyorlar."},
  {"title":"Siyasi cephe","body":"Orhan, yaklaşan yerel toplantıda senin adının gündeme gelebileceğini söylüyor. Bunun sana meşruiyet kazandırabileceği kadar hedef de oluşturabileceğini belirtiyor. Derya, toplumsal desteğin bir vitrin değil, sorumluluk olduğunu hatırlatıyor."},
  {"title":"Kime söz verildi?","body":"Şehirde nüfuz kazanmanın tek yolu korku değil. İnsanların günlük hayatını etkileyen kararlar, uzun vadede güç kadar kalıcı olabilir."}
 ],"choice":{"prompt":"Bölgesel gücünü nasıl büyüteceksin?","options":[
  {"label":"Yerel hizmet ve güvene yatırım yap","detail":"Kısa vadeli kazancı azalt, toplumsal desteği artır.","effects":{"cash":-30000,"reputation":8,"suspicion":-2},"districts":{"Beyoğlu":7,"Fatih":4,"Eyüp":3},"flags":{"public_support":true}},
  {"label":"Tahir ile ortak denge kur","detail":"Mevcut ittifakları güçlendir, bağımlılık riskini kabul et.","effects":{"cash":10000,"reputation":4,"suspicion":3},"relations":{"tahir":{"trust":8},"riza":{"trust":4}},"districts":{"Kağıthane":5,"Şişli":3},"flags":{"regional_alliance":true}},
  {"label":"Bağımsız hareket et","detail":"Tek başına karar ver; kaynak ve destek yükünü üstlen.","effects":{"cash":-18000,"reputation":5,"suspicion":1},"districts":{"Kadıköy":4,"Zeytinburnu":4},"flags":{"independent_power":true}}
 ]}},
 {"title":"Birinin Bedeli","subtitle":"Her karar birine dokunur","location":"Fatih","scenes":[
  {"title":"Beklenmeyen haber","body":"Ekibinden Kaan bir süredir eve gitmediğini söylüyor. Kardeşiyle yaşadığı sorun büyümüş; kendisini senden sakladığı için utanıyor. Bora ona alan açmak istiyor. Yavuz ise ekipte kişisel sorunların kararları etkilememesi gerektiğini savunuyor."},
  {"title":"Derya'nın uyarısı","body":"Derya, çevrendeki insanların yalnızca görevleriyle tanımlanamayacağını söylüyor. Birinin zor durumda olduğunu gördüğünde bunu kullanmak yerine önce neye ihtiyacı olduğunu anlamanı istiyor."},
  {"title":"Aylin'in yeni bilgisi","body":"Y-417 dosyasında adı geçen kişilerden biri kendi isteğiyle ifade vermiş. Bu kişi doğrudan senin aleyhinde konuşmuyor; ancak Baran'ın ve Rıza'nın farklı zamanlarda aynı yerde bulunduğunu doğruluyor."},
  {"title":"Kime omuz vereceksin?","body":"Bir insanı korumak başka birinin güvenini sarsabilir. Herkesi memnun edecek bir seçenek yok; fakat verdiğin karar karakterlerin sana nasıl baktığını değiştirecek."}
 ],"choice":{"prompt":"Bu krizde kimi önceleyeceksin?","options":[
  {"label":"Kaan'ın aile sorununa zaman ayır","detail":"Ekibin insani tarafını koru.","effects":{"cash":-8000,"reputation":2},"relations":{"kaan":{"trust":12},"bora":{"trust":3}},"flags":{"helped_kaan":true}},
  {"label":"Bora'ya sorumluluk ver","detail":"Kendi ekibinin birbirini taşımasına izin ver.","effects":{"reputation":3,"suspicion":1},"relations":{"bora":{"trust":8},"kaan":{"trust":4},"yavuz":{"trust":-3}},"flags":{"bora_supports_kaan":true}},
  {"label":"Kaan'ı görevden uzaklaştır","detail":"Kişisel krizlerin ekibi etkilemesini önle; bağları zedeleyebilirsin.","effects":{"cash":0,"reputation":-1,"suspicion":-1},"relations":{"kaan":{"trust":-12,"fear":4},"yavuz":{"trust":5}},"flags":{"kaan_removed":true},"delay":{"days":6,"type":"kaan_choice","text":"Kaan geleceği hakkında karar verdi."}}
 ]}},
 {"title":"Eski Ev","subtitle":"Aile geçmişi yeniden konuşuyor","location":"Üsküdar","scenes":[
  {"title":"Fotoğrafın arkasındaki tarih","body":"Selin, annesinin sakladığı eski bir fotoğrafı gösteriyor. Fotoğrafta Nihat, genç Tahir ve ailenizden bir kişi aynı masada. Fotoğrafın arkasında yalnızca bir tarih ve “kimse tek başına karar vermedi” cümlesi yazıyor."},
  {"title":"Nermin'in itirafı","body":"Nermin, yıllar önce aileyi korumak için sustuğunu anlatıyor. O gün verdiği kararın seni uzaklaştırdığını biliyor. Her ayrıntıyı hatırlamadığını söylüyor; bazı şeyleri bilerek unutmamış, yalnızca konuşmaya cesaret edememiş."},
  {"title":"Mert'in yorumu","body":"Avukat Mert, fotoğrafın tek başına bir kanıt olmadığını ama tanıkların hafızasını tazeleyebileceğini belirtiyor. Derya, aileden izinsiz hareket etmenin yeni bir güven kırılması yaratacağını düşünüyor."},
  {"title":"Gerçeği kiminle paylaşmalı?","body":"Aile geçmişi artık yalnızca evde kalmıyor. Bir sonraki adımın kiminle atılacağı, ileride kimin sana inanacağını belirleyebilir."}
 ],"choice":{"prompt":"Aile sırrını nasıl açacaksın?","options":[
  {"label":"Aile meclisini topla","detail":"Herkese aynı anda söz ver ve dinle.","effects":{"cash":-5000,"reputation":2},"relations":{"nermin":{"trust":8},"selin":{"trust":8},"mert":{"trust":3}},"flags":{"family_council":true}},
  {"label":"Önce Mert ile hukuki çerçeveyi kur","detail":"Ailenin güvenini korurken gerçekleri doğrula.","effects":{"cash":-15000,"suspicion":-2},"relations":{"mert":{"trust":9},"selin":{"trust":2}},"flags":{"family_legal_review":true}},
  {"label":"Tahir'e fotoğrafı göster","detail":"Eski masada ne konuşulduğunu doğrudan öğren.","effects":{"reputation":3,"suspicion":2},"relations":{"tahir":{"trust":-2},"riza":{"trust":4}},"flags":{"tahir_saw_photo":true},"delay":{"days":4,"type":"old_table_response","text":"Tahir fotoğrafla ilgili bir cevap gönderdi."}}
 ]}},
 {"title":"Sahte Barış","subtitle":"Masadaki herkes aynı şeyi istemiyor","location":"Beşiktaş","scenes":[
  {"title":"Uzlaşma çağrısı","body":"Tahir, Veysel ve Rıza'yı aynı masaya oturtmayı teklif ediyor. Herkes bunun barış olduğunu söylüyor; fakat masaya kimin çağrılmadığı daha çok konuşuluyor. Derya, anlaşmanın dışarıda kalan insanlar için ne anlama geldiğini soruyor."},
  {"title":"Baran'ın şartı","body":"Baran yeniden ortaya çıkıyor ve senden bir şart istiyor: onun hakkında karar vermeden önce kendi anlattıklarını dinle. Son haftalarda bazı görüşmeler yaptığını kabul ediyor; ama bunu senin aleyhine değil, başka birini korumak için yaptığını söylüyor."},
  {"title":"İki farklı tanık","body":"Aylin'in dosyasındaki ifade ile Mert'in ulaştığı tanıklık birbirini tamamlamıyor. İkisi de doğru olabilir; çünkü farklı anları anlatıyorlar. Birine inanıp diğerini dışlamak, gerçeğin bir parçasını kaybetmek anlamına gelebilir."},
  {"title":"Barışın sınırı","body":"Masaya katılmak, herkesin niyetini kabul etmek değildir. Fakat masadan kalkmak da geri dönüşü zor bir mesaj olabilir."}
 ],"choice":{"prompt":"Uzlaşma masasında nasıl duracaksın?","options":[
  {"label":"Masaya katıl ve şartlarını açıkla","detail":"İttifakı dene; güvence iste.","effects":{"reputation":5,"suspicion":1},"relations":{"tahir":{"trust":4},"veysel":{"trust":4},"riza":{"trust":3}},"flags":{"peace_table":true}},
  {"label":"Baran'ın anlattıklarını önce dinle","detail":"Masayı ertele; kişisel gerçeği öne al.","effects":{"reputation":1,"suspicion":-1},"relations":{"baran":{"trust":10},"derya":{"trust":3}},"flags":{"baran_heard":true}},
  {"label":"Masayı reddet ve bağımsız çizgini ilan et","detail":"Kendi yolunu seç; rakiplerin ortaklaşmasına zemin hazırlayabilirsin.","effects":{"reputation":4,"suspicion":5},"relations":{"tahir":{"trust":-8},"veysel":{"trust":-8}},"flags":{"peace_rejected":true},"delay":{"days":3,"type":"rivals_response","text":"Rakip çevreler kararına ortak bir yanıt verdi."}}
 ]}},
 {"title":"İçeriden","subtitle":"İnsanların kendi hayatları var","location":"Kağıthane","scenes":[
  {"title":"Yavuz'un kararı","body":"Yavuz, kendi ekibini kurma fikrini düşündüğünü açıkça söylüyor. Senden izin istemiyor; bunu saklamanın ikinizi de daha kötü bir yere götüreceğini düşünüyor. Onun için mesele yalnızca güç değil, yıllardır verdiği emeğin görülmesi."},
  {"title":"Bora ve Ezgi","body":"Bora, Yavuz'un ayrılmasının ekibi zayıflatacağını savunuyor. Ezgi ise herkesin kendi geleceğini seçebileceğini, fakat bunun sonuçlarının açık konuşulması gerektiğini söylüyor. Aralarındaki tartışma, ekip içinde ilk ciddi fikir ayrılığına dönüşüyor."},
  {"title":"Karşı grubun ilgisi","body":"Veysel'in çevresinden biri Yavuz'la görüşmüş. Bu görüşmenin içeriği bilinmiyor. Yavuz, kimseye söz vermediğini söylüyor; ama senden kendisine güvenmeni değil, hakkını teslim etmeni istiyor."},
  {"title":"Sadakat mi, özgürlük mü?","body":"Bir karakteri yanında tutmak için onu zorlamak, sadakat yaratmaz. Fakat ayrılmasına izin vermek de bütün geçmişi silmez."}
 ],"choice":{"prompt":"Yavuz'un geleceğini nasıl belirleyeceksin?","options":[
  {"label":"Yetkisini ve sorumluluğunu artır","detail":"Emeğini tanı; daha fazla söz hakkı ver.","effects":{"cash":-12000,"reputation":2},"relations":{"yavuz":{"trust":10,"loyalty":8}},"flags":{"yavuz_promoted":true}},
  {"label":"Bağımsız bir görev alanı ver","detail":"Kendi kararlarını alsın ama bağınızı koruyun.","effects":{"reputation":1},"relations":{"yavuz":{"trust":5},"bora":{"trust":-1}},"flags":{"yavuz_autonomy":true}},
  {"label":"Yollarınızı ayır","detail":"Kararı saygıyla kabul et; rakiplerin onu kazanma ihtimali var.","effects":{"reputation":-1,"suspicion":1},"relations":{"yavuz":{"trust":-6,"loyalty":-10}},"flags":{"yavuz_left":true},"delay":{"days":6,"type":"yavuz_new_path","text":"Yavuz'un yeni düzeni hakkında haber geldi."}}
 ]}},
 {"title":"Eski İfade","subtitle":"Bir cümle, yılları değiştirebilir","location":"Şişli","scenes":[
  {"title":"Tanık konuşuyor","body":"Y-417 dosyasında adı geçen eski bir tanık, yıllar önceki bir toplantının yanlış kayda geçtiğini söylüyor. Kimseyi doğrudan suçlamıyor; yalnızca o gün odada bulunanların hatırladığından farklı bir konuşma yapıldığını belirtiyor."},
  {"title":"Aylin'in sınırı","body":"Aylin, kendisinin de tüm dosyaya erişimi olmadığını kabul ediyor. Bazı belgelerin farklı birimlerde tutulduğunu, bu nedenle kesin konuşamayacağını belirtiyor. Sana güven vermek için değil, yanlış yönlendirmemek için bu ayrıntıyı paylaştığını söylüyor."},
  {"title":"Mert'in uyarısı","body":"Mert, tanığın ifadesini kamuoyuna taşımadan önce hukuki değerlendirme yapılması gerektiğini anlatıyor. Derya ise gerçeğin saklanmasının da bir bedeli olacağını düşünüyor. İkisinin amacı aynı; yöntemleri farklı."},
  {"title":"Bir kez daha seçmek","body":"Bu bilgi, geçmişteki kişilerin bugün neden aynı masaya döndüğünü açıklayabilir. Fakat aceleyle kullanılırsa tanığı ve aileni istemeden bir çatışmanın içine çekebilirsin."}
 ],"choice":{"prompt":"Tanığın anlatımını nasıl kullanacaksın?","options":[
  {"label":"Mert ile korumalı hukuki süreç başlat","detail":"Tanığın güvenliğini ve ifadeyi önceliklendir.","effects":{"cash":-20000,"suspicion":-3,"reputation":2},"relations":{"mert":{"trust":8},"aylin":{"trust":3}},"flags":{"witness_protected":true}},
  {"label":"Derya ile kamuoyuna açıklama hazırla","detail":"Herkesin bilmesini sağla; tepki riskini kabul et.","effects":{"reputation":7,"suspicion":5},"relations":{"derya":{"trust":8},"orhan":{"trust":-7}},"flags":{"public_statement":true},"delay":{"days":2,"type":"public_reaction","text":"Açıklama şehirde geniş yankı uyandırdı."}},
  {"label":"Şimdilik yalnızca aileyle paylaş","detail":"Geçmişin aile üzerindeki etkisini anlamaya çalış.","effects":{"suspicion":-1},"relations":{"nermin":{"trust":6},"selin":{"trust":7},"mert":{"trust":-2}},"flags":{"witness_family_only":true}}
 ]}},
 {"title":"Güç Dengesi","subtitle":"Şehir tek bir kişinin etrafında dönmez","location":"Fatih","scenes":[
  {"title":"Yeni koalisyon","body":"Orhan, mahalle temsilcileri ve birkaç iş insanıyla yeni bir şehir platformu kurulduğunu söylüyor. Tahir bunu kendi nüfuzuna meydan okuma olarak görüyor. Veysel ise platformun arkasında kendisinin olduğunu inkâr etmiyor."},
  {"title":"Kayıp sandalye","body":"Karargâhta bir sandalye boş. Baran, Yavuz veya Kaan artık eskisi gibi yanında olmayabilir. Ekipte kalanlar bu boşluğun nedenini farklı yorumluyor. Birinin gidişini diğerinin sadakat kanıtı olarak görmek hata olabilir."},
  {"title":"Ailenin tercihi","body":"Selin, şehirde kalıp kalmama konusunda kendi kararını verdiğini söylüyor. Senden izin istemiyor. Nermin ise aileyi bir arada tutmanın artık yalnızca senin sorumluluğun olmadığını hatırlatıyor."},
  {"title":"Dengenin bedeli","body":"Bu noktada tek bir ittifaka yaslanmak kolay, fakat kırılgan olabilir. Bağımsız kalmak ise kaynaklarını ve insanlarını daha çok zorlayacak."}
 ],"choice":{"prompt":"Yeni güç dengesinde yerin neresi?","options":[
  {"label":"Tahir ile ortak cephe kur","detail":"Güçlü bir ittifakın parçası ol; bağımlılık artar.","effects":{"cash":25000,"reputation":7,"suspicion":2},"relations":{"tahir":{"trust":10},"orhan":{"trust":-4}},"flags":{"tahir_coalition":true},"districts":{"Kağıthane":5,"Eyüp":3}},
  {"label":"Şehir platformuna katıl","detail":"Toplumsal meşruiyet kazan; eski çevrelerin güvenini kaybedebilirsin.","effects":{"cash":-10000,"reputation":9,"suspicion":-3},"relations":{"orhan":{"trust":8},"derya":{"trust":6},"tahir":{"trust":-5}},"flags":{"city_platform":true},"districts":{"Fatih":5,"Kadıköy":4}},
  {"label":"Kendi bağımsız yapını sürdür","detail":"Hiçbir tarafa bağlanma; yalnız kalma riskini kabul et.","effects":{"cash":-15000,"reputation":4,"suspicion":1},"flags":{"solo_path":true},"districts":{"Zeytinburnu":3,"Beşiktaş":3}}
 ]}},
 {"title":"Son Çağrı","subtitle":"Geleceğin kapısı açılıyor","location":"Karaköy","scenes":[
  {"title":"Baran'ın son mesajı","body":"Baran sana eski bir ses kaydı gönderiyor. Kayıtta Nihat, yıllar önceki olayın tek bir kişinin kararıyla gerçekleşmediğini söylüyor. Ardından üç isim sayıyor: biri artık hayatta değil, biri devletin içinde, biri ise hâlâ seninle aynı masaya oturuyor."},
  {"title":"Derya'nın kararı","body":"Derya, gerçeği yayımlamak veya tanıkların hayatını korumak arasında kalmış durumda. Seninle aynı fikirde olmak zorunda olmadığını söylüyor. Onun seçimi, ilişkinizin geleceğini senin kararlarından bağımsız biçimde etkileyebilir."},
  {"title":"Aylin'in raporu","body":"Aylin, dosyanın üst makam incelemesine gönderildiğini belirtiyor. İş birliği yaptıysan senden yeni bir ifade bekleniyor; reddettiysen soruşturmanın başka kaynaklara yöneldiğini söylüyor. Hiçbir yol risksiz değil."},
  {"title":"Hesaplaşmadan önce","body":"Tahir ve Veysel son kez seni çağırıyor. İkisi de şehirdeki geleceğin senin kararına bağlı olduğunu iddia ediyor. Fakat artık biliyorsun: Şehir tek kişinin elinde değil; insanlar, kurumlar ve aileler kendi kararlarını veriyor."}
 ],"choice":{"prompt":"Finalden önce hangi gerçeğin arkasında duracaksın?","options":[
  {"label":"Gerçeği resmî süreçte ortaya çıkar","detail":"Hukuki ve kurumsal hesaplaşmayı seç.","effects":{"suspicion":-8,"reputation":4},"relations":{"aylin":{"trust":8},"mert":{"trust":7}},"flags":{"truth_official":true}},
  {"label":"Gerçeği kamuoyuna taşı","detail":"Şehirde açık bir hesaplaşma başlat.","effects":{"reputation":10,"suspicion":8},"relations":{"derya":{"trust":8},"orhan":{"trust":-7}},"flags":{"truth_public":true}},
  {"label":"Önce kendi çevreni koru","detail":"Aile ve ekibin güvenliğini önceliklendir; bazı sorular cevapsız kalabilir.","effects":{"cash":-25000,"reputation":1,"suspicion":-4},"relations":{"selin":{"trust":10},"nermin":{"trust":8}},"flags":{"protect_circle":true}}
 ]}},
 {"title":"Kırık Yemin","subtitle":"Sezon finali","location":"Beyoğlu","scenes":[
  {"title":"Sabahın ilk ışığı","body":"İstanbul'un üzerinde sabah sisi var. Bir yıl gibi gelen birkaç haftanın ardından şehir, verdiğin kararların sonuçlarını önüne koyuyor. Bazı insanlar yanında, bazıları uzakta; bazıları ise artık kendi hikâyesini yaşıyor. Hiçbir tablo başlangıçtaki hâline dönmedi."},
  {"title":"Masadaki isimler","body":"Tahir, Rıza, Veysel, Aylin ve Derya aynı olayın farklı parçalarını biliyor. Senin önceki seçimlerin kimin konuşacağını, kimin susacağını ve kimin masaya oturmayı reddedeceğini belirliyor. Bu kez kimse senden yalnızca bir taraf seçmeni istemiyor; neyi savunduğunu açıklamanı bekliyor."},
  {"title":"Hesap","body":"Şehirdeki nüfuzun, ekibin durumu, soruşturmanın seviyesi ve aile ilişkilerin finalin şeklini değiştiriyor. Yüksek itibar tek başına zafer değil; düşük şüphe de özgürlük garantisi değil. Kimi yanında tuttuğun, hangi sözleri yerine getirdiğin ve hangi gerçekleri açığa çıkardığın birlikte değerlendiriliyor."},
  {"title":"Son kapı","body":"Bir yol liderliğe, biri bağımsız bir düzene, biri resmî iş birliğine açılıyor. Başka bir yol hapis, yalnızlık veya kayıplarla sonuçlanabilir. Şehrin seni nasıl hatırlayacağı, yalnızca ne kazandığına değil, neyi kaybetmeyi göze aldığına bağlı."}
 ],"choice":{"prompt":"YERİN ALTI'nda nasıl bir miras bırakacaksın?","final":true,"options":[
  {"label":"Şehrin yeni lideri ol","detail":"Nüfuz, ekip ve ittifakların güçlü ise merkezi yönetimi üstlen.","requires":{"reputation":25},"effects":{"reputation":8},"flags":{"ending":"leader"}},
  {"label":"Bağımsız bir düzen kur","detail":"Hiçbir büyük grubun gölgesinde kalmadan kendi yolunu seç.","effects":{"reputation":5},"flags":{"ending":"independent"}},
  {"label":"Hesaplaşmayı resmî süreçte tamamla","detail":"İş birliği, aile desteği ve hukuki dayanakların varsa yeni bir hayat kur.","requires":{"flag":"truth_official"},"effects":{"suspicion":-10},"flags":{"ending":"lawful"}},
  {"label":"Her şeyi kaybet ve bedelini öde","detail":"Şehirdeki güç dengesi aleyhine dönerse hapis veya yalnızlıkla yüzleş.","effects":{"reputation":-10},"flags":{"ending":"fall"}}
 ]}}
]
static func episode(index: int) -> Dictionary:
	if index < 0 or index >= EPISODES.size():
		return {}
	return EPISODES[index]
