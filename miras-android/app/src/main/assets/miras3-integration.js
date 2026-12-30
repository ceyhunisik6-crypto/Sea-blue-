/* MIRAS 3.1 — authored character dialogue, personal consequences and compatibility wiring. */
(function(root){
 'use strict';
 const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
 const ROUTE_DIALOGUE={
  underworld:[
   {speakers:['cem','sarp','nesrin'],lines:[
    'Cem fişleri yeniden sıraladı. Babanın imzası var ama tahsilatın kime yapıldığı hâlâ belirsiz.',
    'Sarp defteri kapatmıyor. Önce kimin hesabını sorguladığını bilmeni istiyor.',
    'Nesrin bu kez senden para değil, evin kapısına bir daha kimsenin gelmeyeceğine dair söz bekliyor.'
   ],followups:[
    'Cem doğrulanan satırları ayrı bir zarfa koydu. Artık bu hesabı inkâr etmek kolay olmayacak.',
    'Sarp yeni avansı yazdı ama yanına senin adını da ekledi. Bu borç artık yalnızca babanın değil.',
    'Nesrin anahtarı masaya bıraktı. Aile hesabını birlikte tutmayı kabul etti; Sarp bunu unutmayacak.'
   ]},
   {speakers:['cem','demirhan','sarp'],lines:[
    'Cem, içeriden bilgi veren kişinin adını söylemeden önce ailene dokunulmayacağına dair güvence istiyor.',
    'Demirhan temsilcisi, masadaki herkesin birbirini sattığını söylüyor. Kendisini bu hesabın dışında tutma.',
    'Sarp, bir ismi ortaya atmanın kolay, o isimle aynı sokakta yaşamaya devam etmenin zor olduğunu hatırlatıyor.'
   ],followups:[
    'Cem tanığın yerini yalnızca sana verdi. Şimdi onu korumak senin sorumluluğun.',
    'Demirhan duyduğunu doğrulamadı; ama bu bilgiyi başka bir masaya taşıdığını öğrendi.',
    'Sarp, verdiğin ismi kendi defterine yazdı. Bu isim artık pazarlık konusu değil, açık bir hesap.'
   ]},
   {speakers:['nesrin','cem','sarp'],lines:[
    'Nesrin dükkânın tapusunu önüne koydu. Bir daha borç için evin teminat gösterilmesini istemiyor.',
    'Cem kendi payını üstlenebileceğini söylüyor; fakat senden habersiz imza atmayacağını da ekliyor.',
    'Sarp aileyi masadan uzak tutarsan koruyabileceğini, yanında tutarsan herkesin hedef olacağını savunuyor.'
   ],followups:[
    'Nesrin aile bütçesini saklamadan açtı. İlk kez aynı hesabın iki tarafında değilsiniz.',
    'Cem seninle ayrı bir gelir yolu kurmayı kabul etti. Eski ekibin buna nasıl tepki vereceği belli değil.',
    'Sarp evin teminat dosyasını geri çekti; fakat bu iyiliğin karşılığını daha sonra isteyecek.'
   ]},
   {speakers:['cem','sarp','demirhan'],lines:[
    'Cem üç ayrı rakamın aynı borç gibi gösterildiğini kanıtlayabilecek son kaydı buldu.',
    'Sarp anlaşma metnini imzalamanı istiyor. Metinde borçtan başka, kimin sustuğu da yazıyor.',
    'Demirhan masadan kalkmaya hazır. Fakat giderken yanında götüreceği ismin seninki olmamasını istiyor.'
   ],followups:[
    'Cem mutabakatı imzaladı; fakat eski defterin bir kopyasının hâlâ dışarıda olduğunu söyledi.',
    'Sarp uzlaşmayı kabul etti. Artık sana borçlu değil; senden alacağı bir söz var.',
    'Demirhan masadan çekildi ve kendi adamlarını geri çağırdı. Bu, barış değil; yeni bir sınır.'
   ]},
   {speakers:['nesrin','cem','sarp'],lines:[
    'Nesrin sabah kepengi kendi açmak istiyor. Dükkânın artık başkalarının hesabına göre yönetilmesini istemiyor.',
    'Cem, limandan bağımsız bir iş kurmak için ilk müşteriyi bulduğunu söylüyor.',
    'Sarp son kez arıyor. Sana kapıyı açık bırakabileceğini, fakat eski düzenin seni yeniden çağıracağını biliyor.'
   ],followups:[
    'Nesrin dükkânın anahtarını sana verdi. Bu kez anahtar bir borcun değil, yeni bir hayatın işareti.',
    'Cem ilk siparişi aldı. Kazanç küçük ama hesabı temiz; birlikte kurduğunuz yol gerçek oldu.',
    'Sarp görüşmeyi bitirdi. Aranızdaki kapı kapandı; fakat onun adını taşıyan dosya hâlâ duruyor.'
   ]}
  ],
  law:[
   {speakers:['selin','baran','murat'],lines:[
    'Selin, tanığın önceki beyanıyla bugünkü anlatımı arasındaki farkı dosyanın merkezine koyuyor.',
    'Baran tarihleri hatırlıyor ama o gün yanında kimin bulunduğunu söylemekten kaçınıyor.',
    'Murat, tanığın güvenilirliğini tartışmaya açacağını belirtiyor; senin dosyadaki rolünü de sorgulayacak.'
   ],followups:[
    'Selin beyanın aslına ulaştı. Dosyada artık doğrulanabilir bir kayıt var; ancak tanığın korunması gerekiyor.',
    'Murat, verdiğin beyanın bir kopyasını aldı. Çelişkiyi duruşmada senin önüne koyacak.',
    'Baran görüşmeye gelmedi. Onun sessizliği dosyada yeni bir soru olarak kaldı.'
   ]},
   {speakers:['selin','murat','elif'],lines:[
    'Selin rapordaki tarih farkının teknik hata olabileceğini düşünüyor; imza zinciri incelenmeden hüküm kurmayacak.',
    'Murat, itirazın yalnızca süre kazanmak için yapıldığını iddia ediyor.',
    'Elif raporun aslını gördüğünü söylüyor. Ek sayfanın kendisine sonradan verildiğini hatırlıyor.'
   ],followups:[
    'Selin ek raporu dosyaya sundu. İtirazın artık yalnızca iddia değil, somut bir dayanak taşıyor.',
    'Murat itirazı kabul etmedi. Bu kez senin önceki dilekçendeki tarihleri karşılaştırıyor.',
    'Elif ek sayfayı teslim etti. Belgenin kimden geldiğini açıklaması yeni bir tanık yolunu açtı.'
   ]},
   {speakers:['selin','baran','elif'],lines:[
    'Selin, müvekkilin özel yazışmalarını kullanmanın dosyayı güçlendirmek yerine meslek etiğini zedeleyebileceğini söylüyor.',
    'Baran, kendisini koruyacak tek şeyin mesajların tamamının yayımlanması olduğunu düşünüyor.',
    'Elif, ilgisiz kişilerin özel hayatının dosyaya taşınmasına itiraz ediyor.'
   ],followups:[
    'Selin ilgili delilleri ayırdı. Müvekkil öfkeliydi ama mesleki sınırın neden gerekli olduğunu anladı.',
    'Baran mesajları basına verdi. Dosya büyüdü; fakat artık kontrol edemeyeceğin kişiler de konuşuyor.',
    'Elif, özel mesajların dışarıda tutulduğunu doğruladı. Sana duyduğu güven yeniden güçlendi.'
   ]},
   {speakers:['selin','murat','baran'],lines:[
    'Selin duruşma notlarını kapatıp senden kazanma sözü değil, dosyanın zayıf yerlerini dürüstçe anlatmanı istiyor.',
    'Murat son beyanında iki belgenin birbirini doğrulamadığını öne sürüyor.',
    'Baran, kararın aleyhine çıkması hâlinde kimin yanında duracağını bilmek istediğini söylüyor.'
   ],followups:[
    'Selin gerekçeli sunumunu destekledi. Mahkemenin kararı henüz kesin değil ama müvekkil neyle karşılaşacağını biliyor.',
    'Murat son itirazını verdi. Dosyanın en zayıf noktası artık herkesin önünde.',
    'Baran sana vekâletini geri verdi. Güven kırıldı ve bu dosyada eski ilişkiniz sona erdi.'
   ]},
   {speakers:['selin','elif','murat'],lines:[
    'Selin büyük büroya geçmenin hız kazandıracağını ama bağımsız karar alanını daraltacağını söylüyor.',
    'Elif kendi bürosunu açarsan ilk yıl yanında duracağını belirtiyor.',
    'Murat, karşı masadan gelen danışmanlık teklifinin tesadüf olmadığını ima ediyor.'
   ],followups:[
    'Selin bağımsız dosya almanı destekledi; fakat eski büroya dönüş kapısını kapattı.',
    'Elif ortaklık taslağını hazırladı. Artık kararlarının sorumluluğunu tek başına taşıyacaksın.',
    'Murat teklifin arkasındaki müvekkili açıkladı. Karşı masaya geçtin ama eski dosya peşini bırakmayacak.'
   ]}
  ],
  public:[
   {speakers:['leyla','erdem','mert'],lines:[
    'Leyla denetim raporunda eksik kalan iki imzanın neden önemli olduğunu gösteriyor.',
    'Erdem, raporun kapsamını daraltmanın kurumu koruyacağını savunuyor.',
    'Mert, aynı veriyi mahalleye açıklamadan güvenin geri gelmeyeceğini söylüyor.'
   ],followups:[
    'Leyla düzeltme takvimini imzaladı. Denetim artık kişisel suçlama değil, izlenebilir bir süreç.',
    'Erdem raporu onayladı ama eksik satırın sorumluluğunu senin üzerine bıraktı.',
    'Mert belgelerin bir kopyasını sakladı. İleride aynı fark tekrar çıkarsa tanıklık edecek.'
   ]},
   {speakers:['leyla','ayse','erdem'],lines:[
    'Leyla bütçe tablosunda bir hizmetin diğer mahallelerden pay aldığını gösteriyor.',
    'Ayşe kendi mahallesinin yıllardır beklediğini söylüyor; yalnızca rakam değil, verilen söz de önemli.',
    'Erdem kaynakların sınırlı olduğunu hatırlatıyor ve kararın gerekçesini yazılı istemeni öneriyor.'
   ],followups:[
    'Leyla öncelik tablosunu yayımladı. Bekleyen mahalleler takvimi görebiliyor.',
    'Ayşe toplantıyı terk etti. Kararın hızlı çıktı ama mahalle temsilcileri artık seni dinlemiyor.',
    'Erdem yeni dağılımı imzaladı. Teknik gerekçe korundu; siyasi destek zayıfladı.'
   ]},
   {speakers:['erdem','leyla','mert'],lines:[
    'Erdem yanlış kaydı yapan personelin adını rapora tek başına yazmanı istiyor.',
    'Leyla görev zincirinin de incelenmesi gerektiğini söylüyor; kayıt bir kişinin imzasından ibaret değil.',
    'Mert hizmet alamayan vatandaşların beklemeye devam ettiğini hatırlatıyor.'
   ],followups:[
    'Leyla sorumluluk zincirini açtı. Personel ve yönetim kararları ayrı ayrı incelenecek.',
    'Erdem raporu tek imzayla kapattı. Personel seni suçladı ve iç güven sarsıldı.',
    'Mert hizmet kayıtlarını tamamladı. Vatandaşın başvurusu sonuçlandı ama denetim dosyası açık kaldı.'
   ]},
   {speakers:['ayse','leyla','erdem'],lines:[
    'Ayşe basına açıklama yapılmasını istiyor; mahallenin adının soruşturma dosyasına karışmasını istemiyor.',
    'Leyla yalnızca doğrulanmış bilgilerin paylaşılmasını, kişisel verilerin korunmasını savunuyor.',
    'Erdem açıklamanın yetki sınırını aşmaması gerektiğini söylüyor.'
   ],followups:[
    'Ayşe açıklamayı mahalleye iletti. Sorular bitmedi fakat kurum ilk kez kendi hatasını kabul etti.',
    'Leyla soruşturma notunu denetime gönderdi. Açıklamadaki eksik bilgi ileride yeniden sorulacak.',
    'Erdem basın metnini onayladı. Kurum kısa süre rahatladı; fakat şeffaflık borcu duruyor.'
   ]},
   {speakers:['leyla','mert','ayse'],lines:[
    'Leyla yeni vaat yerine ölçülebilir hizmet hedefi koymanı istiyor.',
    'Mert mahallelerin hangi tarihte sonuç beklediğini tek tek kaydetti.',
    'Ayşe bu defa yalnızca söz değil, takip edebileceği bir sorumlu görmek istiyor.'
   ],followups:[
    'Leyla hizmet planını imzaladı. Sonuçlar aylık denetlenecek ve sorumlu isimler belli.',
    'Mert yeni hedefleri duyurdu. Beklenti yükseldi; şimdi her gecikme sana yazılacak.',
    'Ayşe izleme grubuna katıldı. Mahalleyle arandaki ilişki makamdan bağımsız bir zemine taşındı.'
   ]}
  ],
  athlete:[
   {speakers:['kaan','selcuk','arda'],lines:[
    'Kaan fiziksel rapordaki yorgunluk değerinin antrenman planını değiştirmesi gerektiğini söylüyor.',
    'Selçuk formayı kaybetmek istemediğini ama takımın sağlığını da riske atamayacağını belirtiyor.',
    'Arda sözleşme görüşmesinde sağlık bilgisinin nasıl kullanılacağını bilmek istiyor.'
   ],followups:[
    'Kaan yükünü yeniden düzenledi. Forma yarışı yavaşladı ama sağlık takibi senin kontrolünde.',
    'Arda raporun bir kopyasını kulübe iletti. Artık sözleşme pazarlığında sağlık durumun konuşulacak.',
    'Selçuk teknik ekibe senin kararını anlattı. Rekabet sürüyor ama takım güveni korundu.'
   ]},
   {speakers:['arda','kaan','selcuk'],lines:[
    'Arda yeni menajerlik teklifinin bonuslarını gösteriyor; oyun süresi maddesi ise boş bırakılmış.',
    'Kaan takım planında rolün yazılı olmadıkça sözleşmenin yalnızca maaş rakamı olduğunu söylüyor.',
    'Selçuk, kendisine verilen sözlerin sezon ortasında değiştiğini hatırlatıyor.'
   ],followups:[
    'Arda rol maddesini sözleşmeye ekletti. Teklif daha yavaş ilerledi ama şartların artık ölçülebilir.',
    'Kaan yönetimle konuştu. Yeni kontratın için kadro rolü belirlendi.',
    'Selçuk menajer görüşmesinin kulübe ulaştığını öğrendi. Soyunma odasındaki güven zedelendi.'
   ]},
   {speakers:['selcuk','kaan','arda'],lines:[
    'Selçuk kendi performansının senin kararların yüzünden gölgede kaldığını düşünüyor.',
    'Kaan rekabetin sahada kalmasını istiyor; basına taşınan her söz takım planını bozuyor.',
    'Arda iki oyuncunun da değerini artırabileceğini, fakat önce taraf seçmen gerektiğini söylüyor.'
   ],followups:[
    'Selçuk konuşmayı kabul etti. Aranızdaki rekabet bitmedi ama kişisel hesaplaşmaya dönüşmedi.',
    'Kaan kaptanlık toplantısına ikinizi de çağırdı. Takımın önünde sorumluluk alman gerekecek.',
    'Arda açıklamanı basına verdi. Görünürlüğün arttı; takım arkadaşın bunu ihanet olarak gördü.'
   ]},
   {speakers:['kaan','arda','selcuk'],lines:[
    'Kaan takım hedefini gol sayısına değil, sezon boyunca sürdürülebilir katkına göre belirliyor.',
    'Arda bireysel istatistiğin pazarlıkta daha kolay anlatıldığını savunuyor.',
    'Selçuk, takım arkadaşlarının senin hedeflerine göre rol değiştirmesini istemiyor.'
   ],followups:[
    'Kaan dengeli hedefini onayladı. Teknik ekip seni yalnızca skorla değil oyun katkısıyla değerlendirecek.',
    'Arda gol hedefini duyurdu. Menajerlik değerin arttı ama baskı da yükseldi.',
    'Selçuk takım planına katıldı. Bireysel hedefini takımın rol dağılımıyla uyumlu hâle getirdiniz.'
   ]},
   {speakers:['kaan','arda','selcuk'],lines:[
    'Kaan liderlik teklifinin saha içi sorumluluk getireceğini, yalnızca pazubent olmadığını söylüyor.',
    'Arda yurt dışı teklifinin son gününde karar vermen gerektiğini belirtiyor.',
    'Selçuk burada kalırsan takımın yükünü paylaşabileceğinizi söylüyor.'
   ],followups:[
    'Kaan sana liderlik rolü verdi. Takımın içinde artık yalnız kendi performansından sorumlu değilsin.',
    'Arda transfer görüşmesini başlattı. Yeni takım ihtimali açıldı; eski kulübünle bağın değişiyor.',
    'Selçuk sezon planını birlikte hazırladı. Büyük transferi erteledin ama takım içindeki yerin güçlendi.'
   ]}
  ],
  entrepreneur:[
   {speakers:['nihat','esra','musteri'],lines:[
    'Nihat indirimli siparişin ancak eksik garanti belgesiyle teslim edilebileceğini söylüyor.',
    'Esra stokta görünmeyen ürünlerin müşteriye satılmaması gerektiğini hatırlatıyor.',
    'Müşteri, önceki teslimatın parasını ödediğini ve yeni bir tarih beklediğini söylüyor.'
   ],followups:[
    'Esra kontrol listesini imzaladı. Sipariş gecikti ama müşteriye verilecek söz artık gerçek.',
    'Nihat indirimi uyguladı. Kâr marjı yükseldi; garanti sorunu işletmenin üzerine kaldı.',
    'Müşteri şikâyetini geri çekti. Bunun karşılığında yazılı teslim güvencesi istedi.'
   ]},
   {speakers:['esra','nihat','anne'],lines:[
    'Esra fazla mesainin artık sürdürülemez olduğunu söylüyor. Yeni çalışan almadan büyüyemezsiniz.',
    'Nihat güvenilir bir personel bulabileceğini ama ücretin baştan belirlenmesi gerektiğini belirtiyor.',
    'Anne, aile emeğinin ücretsiz sayılmasının işletmeyi büyütmediğini hatırlatıyor.'
   ],followups:[
    'Esra görev dağılımını kabul etti. İş yükü azaldı ve çalışanların sorumluluğu netleşti.',
    'Nihat önerdiği kişiyi işe aldı. Hız kazandın ama seçiminden sen sorumlusun.',
    'Anne aile emeği için ücret kaydı açtı. Ev ile işletme arasındaki hesap ilk kez ayrıldı.'
   ]},
   {speakers:['nihat','esra','musteri'],lines:[
    'Nihat maliyet artışının tüm tedarikçilere yayıldığını, eski fiyatı korumanın zarara yol açacağını söylüyor.',
    'Esra müşterilerin fiyat değişikliğini önceden bilmesi gerektiğini savunuyor.',
    'Müşteri ucuz ürün değil, sonradan değişmeyen bir fiyat ve garanti istiyor.'
   ],followups:[
    'Esra yeni fiyat listesini yayımladı. Bazı siparişler kaybedildi ama her satışın marjı biliniyor.',
    'Nihat ucuz tedarik sağladı. İlk siparişler geldi; kalite şikâyetleri için ayrıca bütçe ayırman gerekecek.',
    'Müşteri deneme siparişini kabul etti. Büyük alım yapmadan önce kaliteyi doğrulayabileceksiniz.'
   ]},
   {speakers:['anne','nihat','esra'],lines:[
    'Anne kredi teklifinin aile evini teminat göstermeyi gerektirdiğini fark etti.',
    'Nihat büyüme fırsatının kısa süre açık kalacağını söylüyor; riskin tamamını üstlenmeyeceğini de ekliyor.',
    'Esra sipariş gelmeden yeni borç almanın çalışanları da riske atacağını düşünüyor.'
   ],followups:[
    'Anne evin teminat olmasını engelledi. Daha yavaş büyüyeceksiniz ama aile varlığı korunuyor.',
    'Nihat kredi sözleşmesini gönderdi. Büyüme başladı; geri ödeme artık takvime bağlı.',
    'Esra yatırımın ertelenmesini kabul etti. Önce sipariş ve nakit akışı kanıtlanacak.'
   ]},
   {speakers:['esra','anne','nihat'],lines:[
    'Esra ikinci şubenin personel planı olmadan açılmasının ilk işletmeyi de zorlayacağını söylüyor.',
    'Anne mevcut dükkânın aile için artık güvenli bir gelir kaynağı olduğunu hatırlatıyor.',
    'Nihat ortaklık teklifinin kontrol hakkını da içerdiğini açıkça belirtiyor.'
   ],followups:[
    'Esra mevcut işletmenin süreçlerini yazılı hâle getirdi. Büyüme için temel hazırlandı.',
    'Anne ikinci şubenin anahtarını teslim aldı. Artık iki işletmenin hesabını ayrı tutmanız gerekiyor.',
    'Nihat ortaklık payını imzaladı. Sermaye geldi ama karar masasında yeni bir ortak var.'
   ]}
  ],
  corporate:[
   {speakers:['didem','burcu','okan'],lines:[
    'Didem teslim tarihini değiştirmeden eski tedarikçi verisiyle rapor vermeni istiyor.',
    'Burcu çalışan verisinin izinsiz paylaşılmasının kurum için ayrı bir denetim riski olduğunu söylüyor.',
    'Okan önceki sürümdeki hatayı kendisinin fark ettiğini ama saklamadığını belirtiyor.'
   ],followups:[
    'Burcu veri kapsamını onayladı. Rapor gecikti ama çalışan bilgileri korundu.',
    'Didem eski veriyi yönetime sundu. Teslim yetişti; şimdi hatanın kimin tarafından bilindiği araştırılıyor.',
    'Okan yazışmaları teslim etti. Hata zinciri görünür oldu ve ekip içindeki sorumluluk değişti.'
   ]},
   {speakers:['didem','okan','burcu'],lines:[
    'Didem iki ekibin teslim tarihlerini ayrı ayrı gösteriyor; sorumluluk tek bir kişiye ait değil.',
    'Okan, toplantıda kendi emeğinin başkasının sunumuna yazıldığını söylüyor.',
    'Burcu görev tanımları netleşmeden performans değerlendirmesi yapılmaması gerektiğini belirtiyor.'
   ],followups:[
    'Burcu görev tablosunu onayladı. Ekipler arası suçlama yerine teslim sorumluluğu belirlendi.',
    'Okan toplantı tutanağına itiraz etti. Yönetim artık emeğin kime ait olduğunu açıklamak zorunda.',
    'Didem bağımsız proje yöneticisi atadı. Kontrol arttı ama ekibin karar alanı daraldı.'
   ]},
   {speakers:['didem','burcu','okan'],lines:[
    'Didem yönetim kurulunun eksik raporları görmeden karar vermek istediğini söylüyor.',
    'Burcu raporun çalışan performansına dair hatalı bir çıkarım içerdiğini fark etti.',
    'Okan kendi ekibinin hedef gösterilmesini kabul etmeyeceğini belirtiyor.'
   ],followups:[
    'Didem risk tablosunu kurula sundu. Teslim planı değişti; ekibin güveni korundu.',
    'Burcu eksik raporun yayımlandığını kayda geçirdi. İnsan kaynakları incelemesi başladı.',
    'Okan itirazını resmîleştirdi. Artık yönetim kararının arkasındaki veriler sorgulanıyor.'
   ]},
   {speakers:['burcu','didem','okan'],lines:[
    'Burcu tedarikçinin ağırlama teklifini kayıt altına almanın zorunlu olduğunu söylüyor.',
    'Didem bu teklifin kurumsal ilişki kapsamında değerlendirilebileceğini savunuyor.',
    'Okan, satın alma kararının aynı kişide kalmasının çıkar çatışması yaratacağını belirtiyor.'
   ],followups:[
    'Burcu bildirimi uyum dosyasına ekledi. Tedarikçi kararı bağımsız incelemeye gidecek.',
    'Didem etkinlik teklifini kabul etti. Kısa vadede ilişki güçlendi ama karar sürecine gölge düştü.',
    'Okan satın alma görevinden çekildi. Çatışma önlendi; fakat ekipte yeni bir açık oluştu.'
   ]},
   {speakers:['didem','burcu','okan'],lines:[
    'Didem yönetim pozisyonunun daha fazla yetki kadar daha fazla hesap verme sorumluluğu getireceğini söylüyor.',
    'Burcu uzmanlık yolunda kalırsan denetim ve veri alanında güçlü bir konum kurabileceğini anlatıyor.',
    'Okan liderliği kabul edersen eski ekip arkadaşlarının sana farklı bakacağını hatırlatıyor.'
   ],followups:[
    'Didem ekip liderliğini onayladı. Okan senden ilk toplantıda görev paylaşımını açıklamanı bekliyor.',
    'Burcu uzmanlık planını hazırladı. Kurumda yükselişin yavaş ama mesleki alanın netleşti.',
    'Okan yönetim teklifini öğrendi. Aranızdaki iş ortaklığı değişti; yeni ekibin kurulması gerekiyor.'
   ]}
  ],
  creator:[
   {speakers:['eda','deniz','mert'],lines:[
    'Eda kaynağın kimliğinin korunmasını, iddianın ise ikinci bir belgeyle doğrulanmasını istiyor.',
    'Deniz ham dosyanın yayımlanmasının kaynağı tehlikeye atabileceğini söylüyor.',
    'Mert sponsorun bu haberi hemen görmek istediğini, fakat yayın kararının editöre ait olması gerektiğini hatırlatıyor.'
   ],followups:[
    'Eda ikinci doğrulamayı buldu. Kaynak gizli kaldı ve haberin dayanağı güçlendi.',
    'Deniz ham dosyanın yayımlandığını gördü. Kaynak artık risk altında ve ekip bunu unutmayacak.',
    'Mert sponsor talebini reddetti. Gelir azaldı ama yayın kararı sende kaldı.'
   ]},
   {speakers:['mert','eda','deniz'],lines:[
    'Mert sponsorun görünürlük karşılığında yayın metnine müdahale etmek istediğini söylüyor.',
    'Eda reklam ibaresinin açık olması gerektiğini, editoryal kararın devredilemeyeceğini savunuyor.',
    'Deniz, topluluğun sponsor baskısını zaten fark ettiğini belirtiyor.'
   ],followups:[
    'Eda reklam açıklamasını yayın planına ekledi. Sponsor kaldı ama içerik kontrolünü alamadı.',
    'Mert sponsor metnini yayımladı. Gelir arttı; izleyici yorumları artık eski güveni sorguluyor.',
    'Deniz yeni formatı hazırladı. Kampanya ertelendi ama ekip bağımsızlığını korudu.'
   ]},
   {speakers:['eda','deniz','mert'],lines:[
    'Eda önceki yayındaki yanlış bilginin kaynağını ve düzeltme zamanını açıkça anlatmanı istiyor.',
    'Deniz sessizce metni değiştirmek yerine izleyiciye hatayı göstermenin daha doğru olduğunu söylüyor.',
    'Mert canlı yayın sırasında sponsorun da bu düzeltmeden rahatsız olacağını hatırlatıyor.'
   ],followups:[
    'Eda düzeltme kaydını sabitledi. İzleyici kaybı yaşandı ama doğrulama standardı yükseldi.',
    'Deniz eski metnin ekran görüntüsünü paylaştı. Sessiz değişiklik ortaya çıktı ve tartışma büyüdü.',
    'Mert canlı yayında açıklamayı destekledi. Sponsor geri çekildi; ekip senin yanında kaldı.'
   ]},
   {speakers:['deniz','eda','mert'],lines:[
    'Deniz topluluğun eleştiriyle tacizi birbirine karıştırmaya başladığını söylüyor.',
    'Eda eleştiriyi silmenin güveni azaltacağını ama hedef göstermeyi durdurmanın zorunlu olduğunu belirtiyor.',
    'Mert etkileşim yükselirken ekibin moderasyon yükünün de arttığını hatırlatıyor.'
   ],followups:[
    'Deniz moderasyon kurallarını yayımladı. Tartışma sürüyor ama kişisel saldırılar sınırlandı.',
    'Eda saldırıların kaydını tuttu. Yayın ekibi hukuki değerlendirme yapmaya başladı.',
    'Mert canlı yayını erteledi. Etkileşim düştü fakat ekip krizi büyümeden yönetti.'
   ]},
   {speakers:['eda','deniz','mert'],lines:[
    'Eda araştırma kanalının daha yavaş büyüyeceğini ama arşivinin kalıcı değer taşıyacağını söylüyor.',
    'Deniz küçük ekiple düzenli yayın yapabileceğini, fakat gelirinin başlangıçta sınırlı kalacağını belirtiyor.',
    'Mert gündem içeriklerinin hızlı büyüme getireceğini; sponsorların da buna göre geleceğini söylüyor.'
   ],followups:[
    'Eda araştırma takvimini hazırladı. Kanalın yönü netleşti ve eski kaynaklarla çalışma standardı korundu.',
    'Deniz ekibi kurdu. Masraflar arttı ama yayın tek kişinin omzunda kalmadı.',
    'Mert gündem takvimini yayımladı. Takipçi sayısı arttı; doğrulama yükü de senin sorumluluğunda.'
   ]}
  ],
  politics:[
   {speakers:['can','zeynep','turan'],lines:[
    'Can ihtiyaç tablosundaki iki mahallenin aynı bütçeden yararlanamayacağını gösteriyor.',
    'Zeynep kendi bölgesinin yıllardır ertelendiğini, bu kez gerekçeyi yazılı görmek istediğini söylüyor.',
    'Turan çoğunluğu kaybetmenin tüm projeleri durdurabileceğini hatırlatıyor.'
   ],followups:[
    'Can tabloyu yayımladı. Bazı bölgeler bekleyecek ama ölçütler artık herkesin önünde.',
    'Turan öncelik değişikliğini kabul ettirdi. Meclis desteği geldi; Zeynep verilen sözü geri çekti.',
    'Zeynep toplantı çağrısını kabul etti. Mahalle temsilcileri bütçenin karar ortağı oldu.'
   ]},
   {speakers:['turan','elif','can'],lines:[
    'Turan oylama desteği karşılığında bir projenin önceliğini değiştirmek istiyor.',
    'Elif bunun teknik ölçütlerle açıklanamayacağını, kamu kaynağının pazarlığa dönüşmemesi gerektiğini söylüyor.',
    'Can yeni takvim hazırlanırsa mahallelerin değişikliği takip edebileceğini belirtiyor.'
   ],followups:[
    'Elif açık uzlaşma metnini gördü. Destek vermese de oylamanın gerekçesi artık kayıtlı.',
    'Turan desteğini verdi. Bunun karşılığında senden başka bir projede de taviz isteyecek.',
    'Can görüşleri topladı. Oylama gecikti ama kararın meşruiyeti güçlendi.'
   ]},
   {speakers:['can','zeynep','elif'],lines:[
    'Can maliyet farkının yeni altyapı ihtiyacından kaynaklandığını gösteren faturaları sıralıyor.',
    'Zeynep mahalleye gecikmenin nedeninin zamanında anlatılmadığını söylüyor.',
    'Elif, soruşturma sürerken kesinleşmemiş bir suçlama yapmaman gerektiğini hatırlatıyor.'
   ],followups:[
    'Can belgeleri basın dosyasına ekledi. Gecikme görünür oldu ama nedeni de doğrulandı.',
    'Zeynep açıklamayı yetersiz buldu. Belediye kayıtlarının bağımsız incelemesini talep etti.',
    'Elif mali inceleme talebini destekledi. Rakipler bekleyecek; fakat süreç denetlenebilir hâle geldi.'
   ]},
   {speakers:['zeynep','turan','can'],lines:[
    'Zeynep önceki dönemde verilen üç sözün hangisinin tamamlandığını tek tek soruyor.',
    'Turan yeni vaatlerin siyasi desteği koruyacağını düşünüyor.',
    'Can geciken projelerin nedenlerini ve sorumlu birimleri gösteren bir çizelge hazırladı.'
   ],followups:[
    'Zeynep izleme raporunu mahalleye götürdü. Eleştiriler sürüyor ama hesap verilebilirlik arttı.',
    'Turan yeni vaatleri duyurdu. Kısa vadede destek var; eski sözlerin hesabı kapanmadı.',
    'Can vatandaş izleme grubunu kurdu. Her proje için düzenli rapor verme sözü verdin.'
   ]},
   {speakers:['turan','elif','zeynep'],lines:[
    'Turan daha büyük siyasi görev için destek toplayabileceğini söylüyor.',
    'Elif makam değişse bile açık kayıt ve denetim ilkesinin terk edilmemesi gerektiğini hatırlatıyor.',
    'Zeynep mahalle çalışmalarının seçim takvimine göre kesilmesini istemiyor.'
   ],followups:[
    'Elif kurumsal modeli destekledi. Siyasi büyüme yavaş ama denetim sistemi kalıcı.',
    'Turan yeni görev için görüşmeleri başlattı. Artık ittifak borçların ve görünürlüğün artacak.',
    'Zeynep yerel izleme grubunu sürdürdü. Büyük makamdan vazgeçtin; mahalledeki sözün güçlendi.'
   ]}
  ]
 };
 const ROUTE_META={
  underworld:{domainId:'underworld',faction:'liman_ekibi',dirtyFaction:'demirhan',grudge:'sarp',stain:'underworld_betrayal',doors:['underworld:family_trust','underworld:independent_cell']},
  law:{domainId:'law',faction:'baro_buro',dirtyFaction:'karsi_taraf_burosu',grudge:'selin',stain:'law_confidentiality_breach',doors:['law:client_confidentiality','law:opposing_table']},
  public:{domainId:'police',faction:'emniyet_birimi',dirtyFaction:'savcilik',grudge:'leyla',stain:'public_record_compromise',doors:['police:clean_record','police:internal_inspection']},
  athlete:{domainId:'trade',faction:'club_staff',dirtyFaction:'agent_network',grudge:'kaan',stain:'athlete_team_betrayal',doors:['athlete:club_trust','athlete:transfer_route']},
  entrepreneur:{domainId:'trade',faction:'supplier_network',dirtyFaction:'shadow_supplier',grudge:'nihat',stain:'trade_supplier_breach',doors:['trade:supplier_trust','trade:parallel_company']},
  corporate:{domainId:'bureaucracy',faction:'corporate_board',dirtyFaction:'private_deal_network',grudge:'didem',stain:'corporate_compliance_breach',doors:['corporate:clean_promotion','corporate:whistleblower_route']},
  creator:{domainId:'press',faction:'editorial_team',dirtyFaction:'sponsor_network',grudge:'eda',stain:'press_source_betrayal',doors:['press:source_trust','press:paid_access']},
  politics:{domainId:'bureaucracy',faction:'civic_coalition',dirtyFaction:'coalition_broker',grudge:'elif',stain:'political_trust_breach',doors:['politics:public_trust','politics:coalition_deal']}
 };
 const sceneSuffix={
  underworld:['borcun_sahibi','kirilma_noktasi','evin_kapisi','nihai_mutabakat','yeni_sabah'],
  law:['tanigin_beyani','rapora_itiraz','muvvekkil_siniri','karar_gunu','meslegin_yolu'],
  public:['denetim_raporu','butce_tercihi','personel_sorumlulugu','kamuoyunun_sorusu','hizmet_sozu'],
  athlete:['fiziksel_rapor','menajer_teklifi','takim_arkadasi','sezon_hedefi','yeni_sezonun_esigi'],
  entrepreneur:['tedarik_krizi','calisan_karari','fiyatlandirma','borc_ve_buyume','isletmenin_gelecegi'],
  corporate:['uyum_incelemesi','ekip_catismasi','kurula_teslim_plani','etik_tercih','liderlik_yolu'],
  creator:['kaynak_guvenligi','sponsor_baskisi','duzeltme_yayini','topluluk_krizi','kanalin_yonu'],
  politics:['butce_komisyonu','ittifak_sinavi','kriz_aciklamasi','vatandasin_sozu','liderlik_mirasi']
 };
 const CHOICE_TYPES={
  underworld:[
   ['clean','compromise','protective'],
   ['clean','compromise','mediation'],
   ['protective','pragmatic','independent'],
   ['transparent','concession','legal_exit'],
   ['community','negotiation','relocation']
  ],
  law:[
   ['due_process','shortcut','alternate_evidence'],
   ['proportional_objection','overreach','expert_review'],
   ['ethical_refusal','privacy_breach','independent_evidence'],
   ['transparent','overpromise','settlement'],
   ['specialist','big_firm','independent_practice']
  ],
  public:[
   ['audit','concealment','independent_audit'],
   ['urgent_need','political_priority','participatory_budget'],
   ['accountability','scapegoat','service_first'],
   ['public_truth','institutional_denial','wait_for_audit'],
   ['service_calendar','overpromise','community_oversight']
  ],
  athlete:[
   ['recovery','reckless_load','independent_review'],
   ['term_review','salary_pressure','development_plan'],
   ['team_support','self_promotion','quiet_performance'],
   ['balanced_goal','individual_pressure','sustainable_development'],
   ['leadership','transfer','stay_and_develop']
  ],
  entrepreneur:[
   ['customer_notice','rush_purchase','supplier_review'],
   ['fair_hiring','nepotism','process_reform'],
   ['transparent_pricing','race_to_bottom','pilot_segment'],
   ['responsible_credit','max_credit','delay_investment'],
   ['stabilize','second_branch','partner_growth']
  ],
  corporate:[
   ['refresh_data','false_report','risk_acceptance'],
   ['joint_review','public_defense','independent_manager'],
   ['transparent_report','coverup','phased_delivery'],
   ['declare_and_reject','accept_gift','team_event'],
   ['team_leadership','expert_track','executive_role']
  ],
  creator:[
   ['protect_source','expose_source','conditional_interview'],
   ['sponsor_disclosure','sponsor_control','end_contract'],
   ['visible_correction','silent_edit','live_correction'],
   ['moderate','ragebait','pause_and_explain'],
   ['research_channel','trend_growth','independent_team']
  ],
  politics:[
   ['publish_need','favor_supporters','participatory_budget'],
   ['transparent_compromise','vote_trade','consultation'],
   ['publish_documents','attack_claimants','independent_audit'],
   ['accountability','change_subject','citizen_oversight'],
   ['institutional_model','seek_higher_office','local_service']
  ]
 };
 const STAIN_TYPES=new Set(['underworld_letter_blackmail','law_client_sale','police_file_bribe','trade_shell_company','creator_source_sale','privacy_breach','concealment','scapegoat','institutional_denial','false_report','coverup','accept_gift','expose_source','sponsor_control','silent_edit','ragebait','favor_supporters','vote_trade','attack_claimants']);
 const GRUDGE_TYPES=new Set(['underworld_letter_blackmail','law_client_sale','police_file_bribe','trade_shell_company','creator_source_sale','privacy_breach','concealment','scapegoat','institutional_denial','false_report','coverup','accept_gift','expose_source','sponsor_control','silent_edit','ragebait','favor_supporters','vote_trade','attack_claimants']);
 const ALT_DOOR_TYPES=new Set(['underworld_letter_seal','underworld_letter_blackmail','law_client_sale','police_file_bribe','trade_shell_company','creator_source_sale','mediation','protective','independent','legal_exit','independent_audit','expert_review','alternate_evidence','settlement','independent_practice','development_plan','quiet_performance','sustainable_development','supplier_review','process_reform','pilot_segment','delay_investment','phased_delivery','team_event','expert_track','end_contract','conditional_interview','independent_evidence','live_correction','pause_and_explain','independent_team','consultation','participatory_budget','citizen_oversight','local_service','relocation','stay_and_develop']);
 const HIGH_PRESSURE_TYPES=new Set(['police_file_bribe','trade_shell_company','law_client_sale','reckless_load','max_credit','rush_purchase','race_to_bottom','overpromise','individual_pressure','self_promotion','political_priority','salary_pressure','trend_growth']);
 const PERMANENT_SEAL_TYPES=new Set([...STAIN_TYPES]);
 function installContent(){
  const C=root.Miras3Content;if(!C)return;
  C.ROUTE_IDS.forEach(routeId=>{
   const route=C.ROUTES[routeId],meta=ROUTE_META[routeId],rows=ROUTE_DIALOGUE[routeId]||[];
   if(!route||!meta)return;
   route.chapters.forEach(ch=>{
    ch.domainId=meta.domainId;
    ch.worldPacketIds=[...new Set((ch.choices||[]).map(x=>x.worldPacketId).filter(Boolean))];
    ch.continuity=ch.continuity||{triggeringDecisionIds:[],returningNames:[],permanentSeals:[],unresolvedThreads:[],nextBottleneckId:null,variantKeys:[],fallbackEdgeId:null};
    ch.continuity.returningNames=[...new Set([...(ch.continuity.returningNames||[]),...(ch.turns||[]).map(t=>t.speaker).filter(k=>k!=='player').map(k=>route.cast[k]&&route.cast[k].name).filter(Boolean)])];
    ch.continuity.triggeringDecisionIds=ch.continuity.triggeringDecisionIds||[];
    ch.continuity.permanentSeals=ch.continuity.permanentSeals||[];
    ch.continuity.unresolvedThreads=ch.continuity.unresolvedThreads||[];
    ch.continuity.variantKeys=ch.continuity.variantKeys||[];
    const next=route.chapters.find(x=>Number(x.chapter)===Number(ch.chapter)+1);
    ch.continuity.nextBottleneckId=next?next.id:null;
    ch.continuity.fallbackEdgeId=next?next.id:null;
    ch.continuity.variantKeys.push(routeId+'_chapter_'+ch.chapter+'_arrival');
    if(Number(ch.chapter)>=11&&Number(ch.chapter)<=15){
     const row=rows[Number(ch.chapter)-11];
     if(!row)throw new Error('Missing authored character dialogue: '+routeId+'/'+ch.chapter);
     ch.cast=['player'].concat(row.speakers);
     ch.turns=row.speakers.map((speaker,i)=>({id:ch.id+'_authored_turn_'+(i+1),speaker,emotion:['focused','guarded','concerned'][i],line:row.lines[i],stance:['transactional','guarded','supportive'][i],cameraFocus:speaker}));
     ch.dialogueAuthoredBy='miras3-1-character-pack';
    }
    const asker=(ch.turns||[]).find(t=>t.speaker&&t.speaker!=='player');
    ch.question=String(ch.conflict||ch.title||'Bu sahnede hangi yolu seçeceksin?');
    ch.questionId=ch.id+'_central_question';
    ch.questionOwner=asker?asker.speaker:'player';
    ch.questionOwnerName=route.cast[ch.questionOwner]&&route.cast[ch.questionOwner].name||'Sen';
    const suffix=(sceneSuffix[routeId]||[])[Number(ch.chapter)-11]||('chapter_'+ch.chapter);
    const previous=route.chapters.find(x=>Number(x.chapter)===Number(ch.chapter)-1);
    if(previous)ch.continuity.triggeringDecisionIds=[...new Set((previous.choices||[]).map(c=>c.id))];
    ch.choices.forEach((choice,i)=>{
     const fx=choice.effects||{},resources=fx.resources||{};
     const oldSeal=choice.exitSeal||{};
     const flags=Object.assign({},fx.flags||{},resources.flags||{},choice.memory&&choice.memory.flags||{});
     flags['m31_choice_'+choice.id]=true;
     const stains=[...new Set([...(resources.stainAdd||[]),...(resources.stain||[])])];
     const loyalty=clone(resources.loyalty||{});
     const relationshipChanges=Object.assign({},resources.relationships||{},fx.relationships||{});
     const grudgesAdd=Object.keys(relationshipChanges).filter(k=>Number(relationshipChanges[k])<0&&route.cast[k]).map(k=>({
      id:'m31_grudge_'+choice.id+'_'+k,personId:k,personName:route.cast[k].name,
      causeId:choice.id,severity:Math.min(100,Math.abs(Number(relationshipChanges[k]))*5),
      reason:choice.title
     }));
     const oldPending=(choice.pendingConsequences||[])[0];
     const oldTurn=oldPending&&oldPending.event&&(oldPending.event.turns||[])[0];
     const effect={
      branchKey:routeId+'.'+suffix+'.'+choice.id,
      flags,stainsAdd:stains,loyalty,relationships:relationshipChanges,grudgesAdd,
      exitSeal:{unlocks:clone(oldSeal.opens||oldSeal.unlocks||[]),locksForever:clone(oldSeal.seals||oldSeal.locksForever||[])}
     };
     if(Number(ch.chapter)>=11&&Number(ch.chapter)<=15){
      const row=rows[Number(ch.chapter)-11],speaker=choice.storyEchoSpeaker||row.speakers[i%row.speakers.length];
      const choiceType=choice.storyKind||(CHOICE_TYPES[routeId]&&CHOICE_TYPES[routeId][Number(ch.chapter)-11]&&CHOICE_TYPES[routeId][Number(ch.chapter)-11][i])||'authored_choice';
      const stainChoice=STAIN_TYPES.has(choiceType),grudgeChoice=GRUDGE_TYPES.has(choiceType),alternatePath=ALT_DOOR_TYPES.has(choiceType);
      effect.branchKey=routeId+'.'+suffix+'.'+choiceType+'.'+choice.id;
      effect.delayedTurn={speaker,emotion:grudgeChoice?'hostile':alternatePath?'guarded':'serious',stance:grudgeChoice?'hostile':alternatePath?'transactional':'guarded',cameraFocus:speaker,line:choice.storyEchoLine||row.followups[i%row.followups.length]};
      effect.delay=Math.max(2,Math.min(6,Math.floor(Number(choice.storyEchoDelay)||2+i)));
      effect.narrativeType=choiceType;
      if(stainChoice)effect.stainsAdd=[...new Set([...effect.stainsAdd,meta.stain])];
      if(stainChoice)effect.heatDelta=(Number(effect.heatDelta)||0)+3;
      if(HIGH_PRESSURE_TYPES.has(choiceType))effect.heatDelta=(Number(effect.heatDelta)||0)+2;
      if(['compromise','concession','negotiation','pragmatic','political_priority','salary_pressure','partner_growth','second_branch'].includes(choiceType)){
       effect.leverageDelta=Object.assign({},effect.leverageDelta||{},{[routeId+'_negotiation']:4});
      }
      if(grudgeChoice&&!effect.grudgesAdd.some(g=>g.personId===meta.grudge)){
       const person=route.cast[meta.grudge];
       effect.grudgesAdd.push({id:routeId+'_grudge_'+ch.chapter+'_'+i,personId:meta.grudge,personName:person&&person.name||meta.grudge,causeId:choice.id,severity:45,reason:choice.title});
       effect.loyalty[meta.dirtyFaction]=(Number(effect.loyalty[meta.dirtyFaction])||0)+8;
       effect.loyalty[meta.faction]=(Number(effect.loyalty[meta.faction])||0)-10;
      }
      effect.exitSeal.unlocks.push(meta.doors[alternatePath?1:0]+'_'+ch.chapter);
      if(PERMANENT_SEAL_TYPES.has(choiceType))effect.exitSeal.locksForever.push(meta.doors[0]);
      choice.narrativeOutcomeType=choiceType;
      choice.dialogueReactionOwner=speaker;choice.dialogueReaction=effect.delayedTurn.line;
     }else if(oldTurn&&oldPending){
      choice.dialogueReactionOwner=oldTurn.speaker;choice.dialogueReaction=oldTurn.line;
     }else{
      choice.dialogueReactionOwner=ch.questionOwner;choice.dialogueReaction=choice.outcome;
     }
     effect.exitSeal.unlocks=[...new Set(effect.exitSeal.unlocks)];
     effect.exitSeal.locksForever=[...new Set(effect.exitSeal.locksForever)];
     choice.storyEffect=effect;choice.continuityRef=ch.id;
     ch.continuity.variantKeys.push(effect.branchKey);
    });
    ch.continuity.permanentSeals=[...new Set(ch.choices.flatMap(c=>c.storyEffect.exitSeal.locksForever||[]))];
    ch.continuity.unresolvedThreads=[...new Set([...(ch.continuity.unresolvedThreads||[]),routeId+'_chapter_'+ch.chapter+'_unresolved_thread'])];
   });
  });
  if(root.Miras3CharacterArcs)root.Miras3CharacterArcs.installContent(C);
 }
 function onStart(m,route){
  if(root.Miras3SaveAdapter)root.Miras3SaveAdapter.attachRuntime(m,route);
  if(root.Miras3Economy){root.Miras3Economy.ensure(m);root.Miras3Economy.syncFromLegacy(m)}
  if(root.Miras3StoryGraph)root.Miras3StoryGraph.ensure(m);
  m.characters=m.characters||{relationships:clone(m.relationships||{}),grudges:[],knowledge:{},secrets:{}};
  if(root.Miras3CharacterArcs)root.Miras3CharacterArcs.ensure(m,route);
  return m;
 }
 function afterChoice(m,scene,choice){
  if(root.Miras3StoryGraph)root.Miras3StoryGraph.applyChoice(m,scene,choice);
  if(root.Miras3Economy)root.Miras3Economy.syncFromLegacy(m);
  const route=root.Miras3Content&&root.Miras3Content.ROUTES[m.careerId];
  const arcResult=root.Miras3CharacterArcs&&route?root.Miras3CharacterArcs.applyChoice(m,route,scene,choice):{affectedCharacters:[],characterArcs:[],packEndings:null};
  const affected=[...new Set([scene&&scene.questionOwner,...(choice&&choice.storyEffect&&choice.storyEffect.grudgesAdd||[]).map(x=>x.personId),...(arcResult.affectedCharacters||[])].filter(Boolean))];
  return {ok:true,branchKey:choice&&choice.storyEffect&&choice.storyEffect.branchKey||null,affectedCharacters:affected,questionOwner:scene&&scene.questionOwner||null,characterArcs:arcResult.characterArcs||[],packEndings:arcResult.packEndings||null};
 }
 function protectHubCashflow(){
  if(!root.MirasHub||root.MirasHub.__miras31CashflowGuard)return;
  function preparePeriod(m){
   if(!m||!(m.enabled||m.miras3&&m.miras3.enabled))return {ok:true,bypass:true};
   const e=root.Miras3Economy.syncFromLegacy(m),h=m.hub||{},finance=h.finance||{};
   const expenses=(finance.expenses||[]).filter(x=>x.active!==false).reduce((sum,x)=>sum+Math.max(0,Number(x.amount)||0),0);
   const income=Math.max(0,Number(finance.monthlyIncome)||0)+Math.max(0,Number(finance.monthlyRentalIncome)||0);
   const reserveDraw=Math.min(e.vaultReserve,e.vaultReserve*0.05);
   const available=e.liquidCash+e.bankBalance+income+reserveDraw;
   if(expenses>available){
    return {ok:false,reason:'Bu dönem giderleri mevcut likit kaynakları aşıyor. Eski borç anaparası otomatik tahsil edilmedi ve yeni borç açılmadı; önce giderleri azalt, gelir oluştur veya açıkça bir finansman kararı ver.',required:expenses,available:Math.round(available*100)/100,shortfall:Math.round((expenses-available)*100)/100};
   }
   const reserveNeeded=Math.max(0,expenses-(e.liquidCash+e.bankBalance+income));
   if(reserveNeeded>0){
    e.vaultReserve-=reserveNeeded;
    e.liquidCash+=reserveNeeded;
    root.Miras3Economy.syncToLegacy(m);
   }
   return {ok:true};
  }
  const originalAdvance=root.MirasHub.advancePeriod;
  root.MirasHub.advancePeriod=function(m){
   const preflight=preparePeriod(m);if(!preflight.ok)return preflight;
   const result=originalAdvance.call(this,m);
   if(result&&result.ok&&m&&(m.enabled||m.miras3&&m.miras3.enabled))root.Miras3Economy.syncFromLegacy(m);
   return result;
  };
  const originalAction=root.MirasHub.action;
  root.MirasHub.action=function(m,action){
   const id=String(action&&action.id||''),kind=action&&action.type;
   if(kind==='period.advance'&&!((m&&m.hub&&Array.isArray(m.hub.lastHubActionIds)&&m.hub.lastHubActionIds.includes(id)))){
    const preflight=preparePeriod(m);if(!preflight.ok)return preflight;
   }
   const result=originalAction.call(this,m,action);
   if(kind==='period.advance'&&result&&result.ok&&m&&(m.enabled||m.miras3&&m.miras3.enabled))root.Miras3Economy.syncFromLegacy(m);
   return result;
  };
  root.MirasHub.__miras31CashflowGuard=true;
 }
 function validate(){
  const errors=[],dialogue=new Set(),C=root.Miras3Content;
  if(!C)return {ok:false,errors:['Miras3Content missing']};
  C.ROUTE_IDS.forEach(routeId=>{
   const route=C.ROUTES[routeId];
   (route.chapters||[]).filter(ch=>Number(ch.chapter)>=11&&Number(ch.chapter)<=15).forEach(ch=>{
    errors.push(...root.Miras3Contracts.validateScene(ch,route));
    if(ch.dialogueAuthoredBy!=='miras3-1-character-pack')errors.push(ch.id+': missing hand-authored dialogue marker');
    ch.turns.forEach(t=>{const key=t.line.trim().toLocaleLowerCase('tr-TR');if(dialogue.has(key))errors.push(ch.id+': duplicated authored dialogue '+key);dialogue.add(key)});
    ch.choices.forEach(c=>{
     if(!c.storyEffect||!c.storyEffect.delayedTurn||!c.storyEffect.branchKey)errors.push(ch.id+'/'+c.id+': missing character consequence/branch key');
     if(c.storyEffect&&(!Number.isInteger(c.storyEffect.delay)||c.storyEffect.delay<2||c.storyEffect.delay>6))errors.push(c.id+': delayed character echo must be 2..6 scenes');
    });
   });
  });
  const worldPackets=(root.MirasWorld&&root.MirasWorld.PACKETS||[]).map(root.Miras3Contracts.adaptLegacyWorldPacket);
  worldPackets.forEach(p=>errors.push(...root.Miras3Contracts.validateWorldPacket(p)));
  const graph=root.Miras3StoryGraph.validate(C.ROUTES);errors.push(...graph.errors);
  if(root.Miras3CharacterArcs){const arcs=root.Miras3CharacterArcs.validate(C.ROUTES);errors.push(...arcs.errors)}else errors.push('missing Miras3CharacterArcs');
  const personalizedScenes=C.ROUTE_IDS.reduce((n,id)=>n+C.ROUTES[id].chapters.filter(c=>c.question&&c.questionId&&c.questionOwner&&c.continuity).length,0);
  const personalizedChoices=C.ROUTE_IDS.reduce((n,id)=>n+C.ROUTES[id].chapters.reduce((sum,ch)=>sum+ch.choices.filter(c=>c.storyEffect&&c.storyEffect.branchKey&&c.storyEffect.flags).length,0),0);
  const branchKeys=new Set();
  C.ROUTE_IDS.forEach(id=>C.ROUTES[id].chapters.forEach(ch=>ch.choices.forEach(c=>{if(branchKeys.has(c.storyEffect&&c.storyEffect.branchKey))errors.push(c.id+': duplicate story branch key');branchKeys.add(c.storyEffect&&c.storyEffect.branchKey)})));
  return {ok:errors.length===0,errors,authoredScenes:C.ROUTE_IDS.reduce((n,id)=>n+C.ROUTES[id].chapters.filter(c=>c.dialogueAuthoredBy==='miras3-1-character-pack').length,0),personalizedScenes,personalizedChoices,worldPacketCount:worldPackets.length};
 }
 installContent();
 protectHubCashflow();
 root.Miras3Integration={installContent,onStart,afterChoice,validate,routeMeta:ROUTE_META};
})(window);
