# MİRAS 3.0 — Yaşam, Kariyer ve Nedensel Hikâye Üretim Kitabı

**Durum:** Üretim adayı / oynanabilir mimari dikey dilimi.  
**Kapsam notu (29 Aralık 2026):** Bu geliştirme dalında 8 ayrı kariyer kimliği, 24 kurum/aile dünyası, 80 ayrıntılı bölüm ve 240 seçim yazılıdır (kariyer başına 10 bölüm). Her kariyerin 40 bölümlük sezonu planlıdır: 80/320 bölüm yazılıdır. İlk yayın paketinin 15 bölüm hedefi için kariyer başına 5 bölüm daha gerekir. Tamamlanmamış içerik tamamlanmış gibi sunulamaz.

**Mevcut üretim durumu:** İlk üç bölüm temel içerik dosyasında; 4–5. bölümler `miras3-pack1-additions.js` ve `miras3-pack1-chapter5.js`; 6–7. bölümler `miras3-pack1-chapters6-7.js`; 8–10. bölümler `miras3-pack1-chapters8-10.js` içinde tanımlıdır. Uzun metin genişletmeleri ayrı `*-prose.js` dosyalarında tutulur. Oynanabilir menü girişi şu an on yazılmış bölümü önizleme olarak sunar; bu önizleme 15 bölümlük yayın paketi değildir ve yaşam merkezini açmaz. 15 bölüm yayın kilidi testleri sentetik bölüm kimlikleriyle mekanizma testi yapar; bu test içerik tamamlanmışlığının kanıtı değildir.

## 1. Ürün vaadi

Miras 3.0, kariyer seçmeli bir metin oyunu değil; **birbirine bağlı hayat dönemleri** simülasyonudur. Oyuncu bir mesleğe girer, o dünyanın kurallarını öğrenir, karakterlerle ilişki kurar ve kararlarının kısa/uzun vadeli sonuçlarını taşır. Her yayımlanmış 15 bölümlük içerik paketi tamamlandığında hikâye aynı kayıtla yaşam merkezine bağlanır. Oyuncu burada para, borç, itibar, ilişkiler, araçlar, mülkler, aile ve dijital kimliği yönetir. Sonraki paket yayımlandığında aynı karakter, seçimler ve birikmiş sonuçlarla yeniden hikâyeye döner. 40. bölüm sezonun asıl finalidir.

Kariyerler ortak bir motor kullanabilir ama ortak bir kimlik kullanamaz. Açılış, aile, meslek basamakları, soru biçimi, karakter sesi, kurumlar, baskı türü, görsel dünya, ses dünyası ve başarı ölçütü ayrı yazılmalıdır.

## 2. Sekiz kariyerin ayrı dramatik motoru

| Kariyer | Ana gerilim | Kendine özgü anlatı dili | Kalıcı risk |
|---|---|---|---|
| Yeraltı dünyası | Borç, sadakat, hiyerarşi, ihanet, aileyi koruma ve çıkış arama | Kısa, keskin ve alt metinli konuşma; rütbe, vade, söz ve mahalle hafızası | Kirli para, alacaklı baskısı, ekip kaybı, aile güveni, hukuki sonuç |
| Hukuk | Müvekkil beklentisi ile delil, usul, süre ve meslek etiği | Dosya, kayıt, tanık, karşı vekil, duruşma ve gerekçe dili | Mesleki itibar, müvekkil güveni, süre kaybı, disiplin ve maliyet |
| Kamu / emniyet | Kamu güvenliği, yetki sınırı, ekip ve amir baskısı, kayıt bütünlüğü | Tutanak, görev, nöbet, delil zinciri, denetim ve kamu hizmeti dili | Sicil, şikâyet, görev kaybı, ekip güveni ve kamu güveni |
| Profesyonel spor | Form, sakatlık, süre, teknik direktör, takım, menajer ve sözleşme | Soyunma odası, antrenman, kadro, taktik, performans ve transfer dili | Sağlık, forma, takım güveni, sözleşme ve kariyer ömrü |
| Girişimcilik | Nakit akışı, müşteri, stok, tedarik, personel ve aile emeği | Kasa, vade, iade, stok, tahsilat, kira ve bilanço dili | Borç, iflas, müşteri kaybı, tedarikçi kredisi ve aile birikimi |
| Kurumsal kariyer | Performans, ekip emeği, yönetici, kurum siyaseti ve etik | Toplantı, hedef, teslim tarihi, rol, değerlendirme ve iç denetim dili | İş güvencesi, terfi, ekip güveni, sicil ve tükenmişlik |
| Medya / içerik | Gerçeklik, kaynak, mahremiyet, erişim, sponsor ve bağımsızlık | Editoryal masa, kaynak teyidi, düzeltme, erişim, yorum ve kampanya dili | Kaynak güvenliği, kamu itibarı, takipçi güveni ve gelir |
| Siyaset | Kamu vaadi, bütçe, seçmen, ittifak, komisyon ve hesap verebilirlik | Mahalle toplantısı, tutanak, komisyon, oylama, bütçe ve basın dili | Seçmen güveni, ittifak, skandal, kamu hizmeti ve siyasi gelecek |

**Yasak tasarım kalıbı:** Aynı üç seçeneği sekiz kariyere uyarlayıp yalnızca meslek adını değiştirmek. “Sert davran / uzlaş / geri çekil” gibi genel şablonlar varsayılan olamaz. Seçenekler sahnenin gerçek çatışmasından doğmalıdır.

## 3. 40 bölümlük sezon yapısı

Her kariyerin ilk sezonu beş perdeden oluşur; her perde sekiz bölüm içerir. Bölüm, tek bir soru ekranı değildir. Normal bölüm 2–4 dramatik sahne, 3–8 konuşma vuruşu, en az bir anlamlı seçim, seçim sonrası durum ve sonraki bölüme bağlanan iz içerir.

1. **Bölüm 1–8 — Giriş ve bağ:** Oyuncunun ailesi, yaşadığı yer, para düzeni, mesleğe giriş nedeni ve ilk önemli karakterleri kurulur. Ana çatışma başlar ama çözülmez.
2. **Bölüm 9–16 — İlk sorumluluk:** Oyuncu mesleğin gerçek işini üstlenir. İlk güven, hata, borç, söz veya fırsat oluşur. Önceki seçimlerin ilk yankısı görülür.
3. **Bölüm 17–24 — Güven ve çatlak:** İlişkiler sınanır; aynı olay farklı geçmişlerle başka türlü okunur. Bir kurum veya grup oyuncudan net taraf ister.
4. **Bölüm 25–32 — Dönüm noktası ve bedel:** Büyük kararlar, tersine dönen ittifaklar, mesleki kriz, aile çatışması ve kalıcı kayıplar yaşanabilir. Oyun yalnızca puan düşürmez; somut hayat durumunu değiştirir.
5. **Bölüm 33–40 — Hesap ve yeni dönem:** Birikmiş borçlar, vaatler, deliller, aile sırları ve ilişkiler aynı noktada buluşur. Sezon finali, oyuncunun bundan sonra hangi hayatı sürdürebileceğini belirler. Bölüm 40 sonunda yaşam merkezi açılır.

### Weave / bottleneck ilkesi

Tamamen ayrışan ve sayıca patlayan bir ağaç kurulmaz. Sezon boyunca 6–8 ana dönüm noktası farklı geçmişleri tek olayda buluşturur. Dalların buluşması seçim farkını silmez: diyalog, erişilebilir seçenekler, sonuç, kaynak ve ilişki tepkileri geçmişe göre farklı kalır.

Her ana dönüm noktasının verisinde geçmiş bayrakları/lekeleri/borçları, bunları hatırlayan karakter, geçmişe özgü diyalog, açılan ve kalıcı kapanan kapılar, gecikmiş sonuçlar ve sonraki bölümlerdeki dönüş noktası bulunur.

### Yerel alt hikâyeler

Ana dönüm noktaları arasında 2–4 bölümlük alt hikâyeler bulunur: kardeşin kendi hedefi, ekibin iç siyaseti, eski dostun ihaneti, bir mektup, kayıp bir belge, takım içi rekabet veya ailedeki kırgınlık. Bu alt hikâyeler ana rotayı destekler, onu kesmez. Her alt hikâye kendi açılışına, dönüşüne ve kapanışına sahip olur.

## 4. Sahne ve seçim veri sözleşmesi

Bir bölüm kaydı şu alanlara sahip olmalıdır:

- **id, careerId, episode, chapter, act:** kararlı ve benzersiz kimlikler.
- **title, location, timeOfDay, weather, env:** sahnenin fiziksel bağlamı.
- **cast:** yalnızca bu rotada tanımlı karakterler; her karakterin rolü ve sahne amacı.
- **opening:** normal sahnede hedef 180–350 Türkçe kelime; büyük set-piece sahnede 350–700 kelime. Tekrar ederek uzatma yapılmaz.
- **conflict:** her tarafın ne istediği, neyi sakladığı ve oyuncu beklerse ne olacağı.
- **playerKnowledge:** oyuncunun bildiği, şüphelendiği ve henüz bilmediği şeyler.
- **turns:** {speaker, emotion, line, echoRef?, reactionFlag?} biçiminde ayrı diyalog vuruşları. Tek bir anlatıcı paragrafı bütün sahnenin yerini tutmaz.
- **choices:** çoğunlukla 2–4 farklı strateji. Her seçimin id, requires, detail, outcome, effects, memory, pendingConsequences veya exitSeal verisi bulunur.
- **outcome:** normal seçimde hedef 75–220 kelime; hangi nedenin hangi sonucu doğurduğu açıklanır.
- **continuityHooks:** sonraki bölümlere taşınan borç, söz, ilişki, delil, leke, vaat veya kurum kaydı.
- **qa:** erişilebilirlik, kaynak aralıkları, karakter ve ortam kayıtları, yaş/meslek tutarlılığı, içerik uyarısı ve test kimlikleri.

Diyalog, karakterin sınıfına, yaşına, mesleğine, geçmişine ve o anki amacına göre yazılır. Aynı tehdit, iltifat, bahane veya hitap biçimi farklı gruplarda kopyalanamaz.

## 5. World packet ve kurum/ekip kimliği

Her kariyer birden çok kurum veya grupla ilişki kurabilir. Her world packet şu alanları taşır:

- **id, careerId, factionId, factionRole:** ally, debtor, contractor veya target.
- **lexicon:** statusMarkers, threatForms, excusePatterns, praisePatterns, betrayalCost.
- **entryTrigger:** hangi bayrak, borç, leke veya önceki sahne bu dünyanın açılmasını sağlar.
- **pastEcho:** eski kararların NPC tepkisine nasıl döneceği.
- **exitSeal:** bu ilişki veya kurum üzerinden hangi kapının açıldığı ve hangisinin kalıcı kapandığı.

Bir karakter geçmişi yalnızca sayı olarak hatırlamaz. Oyuncunun yalan söylediği, sözünü tuttuğu, dosya sakladığı, ödeme yaptığı, arkadaşını suçladığı veya aileden gerçeği gizlediği somut bir olayı hatırlar.

## 6. Kaynaklar ve para disiplini

Kaynaklar birbirinin yerine kullanılamaz:

- **cleanMoney:** kaynağı açıklanabilir, bankaya yatırılabilir nakit.
- **dirtyMoney:** kaynağı riskli veya açıklanamayan nakit; her kurumda kullanılamaz.
- **debt:** alacaklı kimliği bazında ana para, faiz, vade, teminat ve kayıt.
- **heat:** kurumların veya rakiplerin oyuncuya yönelttiği baskı ve inceleme riski.
- **stain:** geçmiş kararların silinmeyen veya ancak bedelle temizlenebilen izleri.
- **leverage:** belirli kişi veya grup karşısında kullanılabilen koz.
- **loyalty:** her kişi veya grubun oyuncuya duyduğu güven / bağlılık.

Kirli para bazı yeraltı ilişkilerini açabilir, fakat banka, lisans, kamu görevi, medya sponsorluğu veya kurumsal uyum süreçlerinde risk oluşturur. Bu etki genel bir kötü puan değildir; ilgili kurumun kendi kuralına göre uygulanır.

Borç tek bir toplam sayı olarak tutulamaz. Her alacaklı kendi defterine, faizine, vadesine ve tahsilat kararına sahiptir. Ödeme, hangi bakiye türünden hangi borca gittiğini kaydeder. Nakit sıfırın altına inerse sistem bunu sessizce sıfırlamaz; açık ödeme, temerrüt, yeniden yapılandırma veya iflas rotası üretir.

## 7. Gecikmiş sonuç kuyruğu

Bir seçim 2–6 sahne sonra geri dönebilir. Örnek dönüş türleri: alacaklının tahsilat için gelmesi; eski bir tanığın ifade vermesi; aile üyesinin saklanan gerçeği öğrenmesi; ekip içinden birinin ayrılması veya kaybolması; ittifakın bozulması; bir dosyanın yeniden açılması; sponsorun açıklama istemesi; teknik direktörün kadro kararını değiştirmesi; basında eski sözün hatırlatılması.

Her pending record sourceChoiceId, dueAfterSceneAdvances, condition, event, effects ve exitSeal taşır. Aynı sonuç bir kayıt için yalnızca bir kez tetiklenir. Koşul oluşmazsa açıkça ertelenir veya süresi dolduğunda alternatif kola gider; sessizce silinmez.

## 8. Sezonlar arasındaki yaşam merkezi

Bölüm 40 tamamlandığında oyuncu oyun başlangıç ekranına değil, kendi hayatının merkezine döner. Bu merkez kariyerler arası evrensel bir menü değildir; mevcut karakterin mesleği ve önceki sezon geçmişiyle şekillenir.

### Merkez ekranları

- **Profil:** ad, soyad, meslek, mevcut statü, kariyer geçmişi, başarılar, sicil/itibar ve sezon özeti.
- **Telefon:** aile, arkadaşlar, iş arkadaşları, menajer, müvekkil, ekip ve kurum kişileri; mesajlar, aramalar, cevapsız çağrılar ve sonraki bölümlere bağlanan davetler.
- **Sosyal medya:** kurmaca hesap, takipçi, paylaşım, beğeni, yorum ve kamu algısı. Her paylaşımın erişim ve itibar etkisi vardır.
- **Aile ve arkadaşlar:** ilişki düzeyi, güven, sağlık/yaşam durumu, ortak hedef, kırgınlık ve özel olaylar. Aile bireyleri oyuncunun kararlarından etkilenir.
- **Ev ve varlıklar:** ana konut, ek mülk, araç, iş yeri ve yaşam giderleri.
- **Finans:** cüzdan, banka hesabı, temiz/kirli para ayrımı, borçlar, taksitler, gelir ve gider.
- **Yatırım piyasası:** oyuna ait hayali şirket adları ve fiyat hareketleri. Gerçek borsa verisi veya gerçek yatırım tavsiyesi değildir. Portföy, risk ve dönemsel piyasa olayları oyun ekonomisinin parçasıdır.
- **Telefon modeli ve kişisel eşyalar:** kozmetik olmaktan öte, oyuncunun yaşam düzeyini ve bazı sosyal olayları etkileyebilir.
- **Kariyer hazırlığı:** eğitim, sertifika, antrenman, ekipman, yeni iş veya sonraki sezon için hazırlık.

### Hub ile hikâye arasındaki çift yönlü bağ

Oyuncunun sezondaki son temiz parası, borcu, sosyal itibarı, aile güveni, ev durumu, telefonu ve mesleki gelişimi hub'a aktarılır. Hub'da alınan kararlar sonraki sezonun sahnelerine döner: ev alan oyuncunun aile gündemi değişir; borcunu kapatan oyuncuya alacaklı tehdidi aynı biçimde yazılamaz; yanlış bilgi paylaşmış medya karakteri yeni kaynak bulmakta zorlanır; sakatlığına dikkat eden sporcu sezon başına farklı fiziksel durumla girer.

Sırf dekor olsun diye satın alma ekranı eklenmez. Her ekranın oyun durumuna etkisi, maliyeti ve test senaryosu olmak zorundadır.

## 9. Görsel ve ses kimliği

Her kariyerin renk paleti, kadraj ve kamera dili, ortam öncelikleri, karakter yüz/giyim tasarımı, arayüz terimleri, ambiyans, motif, Foley listesi ve geçiş sesi ayrı bir sanat tarifine sahip olmalıdır.

Mevcut 3.0 dikey diliminde her kariyer için ayrı ses kimliği metaverisi ve prosedürel WebAudio profil seçimi vardır. Bu, kayıtlı oyuncu sesleri, gerçek ortam kayıtları veya tamamlanmış film müziği anlamına gelmez. Profesyonel seslendirme ve kayıtlı Foley ayrı üretim kalemleridir. Mevcut sahne sprite ve SVG ortamları ilk temel katmandır; sekiz rotanın final sanat paketi olarak kabul edilmez.

Aksiyon, baskın, kaçış, kurtulma ve ekip kaybı gibi set-piece sahneler seçimlerin dramatik sonuçları olabilir. Bunlar uygulanabilir suç/şiddet talimatı gibi değil; karakter riski, aile etkisi, hukuki sonuç, yaralanma, kayıp, kanıt ve sonrasındaki sosyal bedel üzerinden anlatılır. Oyuncu her zaman risksiz bir seçenek bulmak zorunda değildir.

## 10. Teknik kayıt ve geriye uyumluluk

Miras 2.0 kayıtları ayrı kalır. 2.0 STORAGE_VERSION değerini yükseltmek gerekiyorsa önce tam v2→v3 migrasyonu ve geri yükleme testleri yapılmalıdır. Bu dikey dilim, yeni veriyi eski kaydın miras3 alanında tutar; eski hikâye verisini silmez.

Her Miras 3.0 durumunda schemaVersion bulunur; seçim ve sahne ID'leri kararlıdır; sonuç kuyruğu idempotenttir; yaşam merkezi işlemleri actionId ile tekrar çalıştırıldığında ikinci kez para kesmez; tüm kaynaklar ve sezon bilgisi save/reload testinden geçer. Eski takeNextMiniEvent, stopTyping, disposeTree ve mevcut 2.0 akışı bozulmadan kalır.

## 11. Üretim ve QA kapıları

Her kariyer için 40 bölüm tamamlanmadan ilk sezon tamamlandı sayılmaz. Her bölümde 2–4 sahne ve seçim-sonuç-kanca zinciri bulunmalıdır. Her kritik seçim bir gecikmiş sonuç veya açık/kapalı kapı izi taşır.

Otomatik ve insan denetimi şunları kontrol eder:
1. Her kritik seçimin ileriye dönük izinin olması.
2. Her rotanın lexicon, diyalog ve ses kimliğinin birbirinden farklı olması.
3. Her requires seçeneğinin erişilebilir olması veya hangi durumda bilinçli olarak kilitli olduğunun açıkça yazılması.
4. Undefined flag, speaker, emotion, sprite, cast, environment ve scene ID bulunmaması.
5. Gecikmiş sonuçların doğru sahne sayısında ve yalnızca bir kez çalışması.
6. Para, borç, faiz, banka, varlık ve yatırım işlemlerinin çift yazılmaması veya kaybolmaması.
7. 40. bölümün hub'ı açması; yeni sezonun aynı oyuncu durumundan devam etmesi.
8. Eski kayıtların yüklenmeye devam etmesi.
9. Gerçek cihazda Android WebView, ses, ekran ölçüsü, geri tuşu, uygulama duraklatma/devam ettirme ve kayıt testleri.
10. Otomatik testin ardından her rotanın baştan sona insan tarafından oynanması. Otomatik test insan oynanışının yerini almaz.

## 12. Bu branch'teki gerçek kapsam

| Sistem | Mevcut durum |
|---|---|
| 8 kariyerin ayrı tanımı | Hazır |
| 24 kurum / ekip / aile world packet | Hazır, giriş koşulları ve lexicon ile |
| Temiz/kirli para, alacaklı bazında borç, heat, stain, leverage, loyalty | Motor hazır |
| 2–6 sahne gecikmeli sonuç | Motor ve ilk içerik bağlantıları hazır |
| 8 kariyerin ayrı açılış kimliği | Her kariyer için 3 sahne yazıldı |
| İlk 40 bölümlük sezon | Beş perdeye bölündü; henüz yazılmadı |
| Sezonlar arası yaşam merkezi | Veri modeli ve işlem motoru hazır; tam kullanıcı arayüzü ve yaşam olayları henüz yazılmadı |
| Borsa / banka / mülk / aile / telefon / sosyal medya | Oyun içi prototip işlemler ve regresyon testleri hazır; tam UI ve ekonomik dengeleme bekliyor |
| Ses kimlikleri | Sekiz profil ve prosedürel ses seçimi hazır; kayıtlı Foley / tam soundtrack yok |
| Final sanat ve seslendirme | Üretim bekliyor |
| Eski 2.0 kayıt uyumluluğu | Yeni isim alanıyla korunuyor; tam gerçek cihaz regresyonu bekliyor |
| 3.0 oyuncu akışında tam entegrasyon | Henüz kapatılmadı; içerik ve hub arayüzü tamamlandığında açılacak |

**Son kural:** Daha çok bölüm yazmak, daha iyi hikâye demek değildir. Her bölümde karakterin istediği, kaybetmekten korktuğu şey, oyuncunun elindeki bilgi, seçimin görünür bedeli ve sonraki dönüşü bulunmalıdır. Bir seçimden sonra hiçbir şey değişmiyorsa, o seçim anlamlı değildir.
