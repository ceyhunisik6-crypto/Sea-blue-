from __future__ import annotations
import json, sys
from pathlib import Path

path = Path(sys.argv[1])
pack = json.loads(path.read_text(encoding='utf-8'))
route = pack.get('routes', {}).get('underworld') or pack.get('route')
if route is None:
    raise SystemExit('Story payload has neither routes.underworld nor route')
pack.setdefault('routes', {})['underworld'] = route

# Original long-form crime / intelligence drama. The mood is a political-underworld
# thriller, but every character, organization and event is original to YERİN ALTI.

def beat(title, text, art):
    return {'title': title, 'text': text, 'artKey': art}

def dialogue(speaker, line):
    return {'speaker': speaker, 'line': line}

def choice(cid, title, detail, outcome, approach, speaker, echo, *, cash=0, rep=0, sus=0,
           family=0, crew=0, evidence=0, exposure=0, intel=0, intel_trust=0,
           underworld=0, state=0, debt=0, city_intel=0, team=None, faction=None, injury=None, fatigue=None,
           delayed=2, flags=None):
    return {
        'id': cid, 'title': title, 'detail': detail, 'outcome': outcome,
        'storyApproach': approach,
        'effects': {
            'cash': cash, 'reputation': rep, 'suspicion': sus,
            'familyTrust': family, 'crewInfluence': crew, 'evidence': evidence,
            'exposure': exposure, 'intelligenceNetwork': intel, 'intelTrust': intel_trust,
            'underworldAccess': underworld, 'stateAccess': state, 'debt': debt,
            'cityIntel': city_intel, 'teamTrust': team or {}, 'injury': injury or {}, 'fatigue': fatigue or {}, 'faction': faction or [0,0,0,0]
        },
        'memoryLine': echo,
        'delayedEcho': {'delay': delayed, 'speaker': speaker, 'line': echo},
        'finaleTags': [approach], 'setFlags': flags or [cid]
    }

def chapter(n, title, location, question, beats, dialogue_lines, choices, access=None, side_mission=None):
    item = {
        'number': n, 'id': f's1_c{n:02d}', 'season': 1, 'title': title,
        'location': location, 'question': question,
        'beats': beats, 'dialogue': dialogue_lines, 'choices': choices,
        'summary': question,
        'continuity': 'Bu bölümdeki kararlar karakter hafızasına, şehir nüfuzuna, ekibin durumuna ve sonraki bölümlere işlenir.'
    }
    if access: item['access'] = access
    if side_mission: item['sideMission'] = side_mission
    return item

# Prologue: ordinary life -> defensive shooting -> police custody -> intelligence offer.
route['display'] = 'YERİN ALTI · İlk Sezon'
route['coreStory'] = (
    'Sıradan bir hayat sürerken yaşanan sokak olayı oyuncuyu gözaltına götürür. '
    'İstihbarat, oyuncuya Ziya Beyoğulları ailesinin içine girmesi için tek bir teklif sunar. '
    'Teklif kabul edilirse oyuncu Kerem Beyoğulları ve çocukluk arkadaşı Tunç’un çevresine '
    'gizli görevle girer. Aile, ekip, şirketler, şehir bölgeleri, deliller ve devlet baskısı '
    'tek bir devamlı hikâyede birbirini etkiler. Teklif reddedilirse dosya kapatılmaz: '
    'oyun ağırlaştırılmış müebbet veya cezaevinde infazla sona erer.'
)
route['themes'] = [
    'sadakat ve güven', 'devlet ile yeraltı arasındaki gri alan', 'aileyi korumanın bedeli',
    'gücün ve paranın sorumluluğu', 'hafıza ve gecikmiş sonuçlar', 'normal hayat ile gizli kimlik'
]
route['openingEvent'] = {
    'title': 'İLK GECE · İFADE ODASINDAKİ TEKLİF',
    'subtitle': 'Önce hayatın değişir. Sonra devlet sana tek bir kapı gösterir.',
    'scenes': [
        {
            'title': 'Atölye Kapanırken', 'location': 'Karaköy · Aile atölyesi · 21:46',
            'text': 'Günün son müşterisi çıktıktan sonra kepengi yarıya indiriyorsun. Annen Nesrin ertesi günün faturalarını masaya bırakmış; Cem, okuldan sonra işe uğrayacağını söylemiş. Bora kapıda bekliyor. Her şey sıradan bir akşam gibi. Sonra sokağın karşısında iki araç duruyor. İçlerinden inen adamlardan biri Bora’nın adını söylüyor. Bora’nın yüzündeki ifade, bu karşılaşmanın tesadüf olmadığını anlatıyor.',
            'speaker': 'BORA DEMİR',
            'line': 'Arda, bu adamları tanımıyorum. Ama beni tanıyor gibiler. Annene haber verme; önce ne istediklerini anlayalım.',
            'artKey': 'garage'
        },
        {
            'title': 'Sokağın Ortasında', 'location': 'Karaköy · Arka sokak · 21:53',
            'text': 'Tartışma büyüyor. Saldırganlardan biri Bora’ya yönelip montunun içine uzandığında kendini ve arkadaşını korumak için ateş ediyorsun. Saldırgan yere düşüyor; diğerleri geri çekiliyor. O an ne yaşandığını anlamaya fırsat kalmadan çevredeki dükkânların ışıkları yanıyor. Bir telefon kamerası olayı kaydetmiş. Senin gördüğünle kayıtta görünecek olanın aynı olmayabileceğini o an anlıyorsun.',
            'speaker': 'BORA DEMİR',
            'line': 'Arda, ateş ettin… Kendimizi savunduğumuzu söyleyeceğiz. Polis geliyor; silahı bırak ve ellerini görünür tut.',
            'artKey': 'street'
        },
        {
            'title': 'Mavi Işıklar', 'location': 'Karaköy · Polis şeridi · 22:04',
            'text': 'Polis sokağı kapatıyor. Yaralı saldırgan hastaneye götürülürken seni ve Bora’yı ifadeye alıyorlar. Tanıklardan biri saldırının nasıl başladığını görmediğini söylüyor; bir diğeri seni olayın başından beri orada gördüğünü anlatıyor. Kamera kaydının yalnızca bir bölümü bulunabiliyor. Telefonuna el konuluyor. Annenin araması cevapsız kalıyor.',
            'speaker': 'KOMİSER SELİM',
            'line': 'Şimdilik susma hakkın var. Ama burada anlatacağın her şey dosyaya girecek.',
            'artKey': 'press'
        },
        {
            'title': 'İfade Odası', 'location': 'Emniyet · Görüşme odası · 00:18',
            'text': 'Bora ayrı odada. Sorgudaki görevli aynı soruyu farklı biçimlerde soruyor: saldırganı tanıyor muydun, Bora ile neden oradaydın, olaydan önce seni arayan oldu mu? Dosyada saldırganın cebinden çıkan bir kartın fotoğrafı var. Kartın üzerinde Beyoğulları Grubu’nun kullandığı şirketlerden birinin logosu görünüyor. Bu noktada olayın basit bir sokak kavgası olmadığını anlıyorsun.',
            'speaker': 'ARDA',
            'line': 'Bora’yı korumak için oradaydım. Benden saklanan başka bir şey varsa, onu da öğrenmek istiyorum.',
            'artKey': 'court'
        },
        {
            'title': 'Masadaki Teklif', 'location': 'Emniyet · Arka görüşme odası · 01:12',
            'text': 'Kapı açılıyor. İçeri sivil giyimli Selim giriyor; yanında ince bir dosya var. Dosyada Ziya Beyoğulları, varisi Kerem, Kerem’in çocukluk arkadaşı Tunç ve son aylarda kaybolan iki şirket kaydı bulunuyor. Selim sana açık konuşuyor: bu ailenin içine girebilecek birine ihtiyaçları var. Sana koruma, dosyanın yeniden incelenmesi ve kontrollü bir hayat teklif ediyor. Karşılığında içeride gördüklerini ve duyduklarını aktaracaksın. Bu işin geri dönüşü kolay olmayacak.',
            'speaker': 'SELİM · İSTİHBARAT',
            'line': 'Sana masum olduğunu söylemiyorum. Sana bir seçim sunuyorum. Bizimle çalışırsan bu dosyadan çıkış yolu var. Reddedersen seni koruyacak kimse kalmaz.',
            'artKey': 'office'
        }
    ],
    'choices': [
        choice('opening_accept_intel', 'Teklifi kabul et',
               'İstihbaratla çalışmayı kabul eder, Beyoğulları ailesinin içine gizli görevle girersin.',
               'Selim şartları yazılı hale getiriyor. Dosyanın bir bölümü askıya alınıyor; fakat özgürlüğün artık göreve bağlı. Yeni kimliğinle Ziya Beyoğulları’nın yalısına gireceksin. Kerem ve Tunç seni tanımıyor; seni içeri alan kişi ise Selim’in yıllar önce kurduğu bir bağlantı.',
               'truth', 'Selim', 'Bu anlaşmayı kabul ettin. Bundan sonra attığın her adım iki ayrı dosyada tutulacak.',
               rep=3, sus=2, evidence=6, exposure=4, intel=18, intel_trust=12, state=18,
               family=-2, team={'ezgi':4,'bora':-1}, faction=[0,0,0,8], delayed=1,
               flags=['opening_accepted','undercover_active']),
        {
            **choice('opening_refuse_intel', 'Teklifi reddet',
                     'İstihbaratla çalışmayı kabul etmezsin. Bu karar hikâyeyi bitirir.',
                     'Selim dosyayı kapatıyor. Ertesi sabah olayın tek tanığı geri çekiliyor; kamera kaydı kayboluyor ve saldırganın üzerindeki kart senin cebinden çıkmış gibi dosyaya giriyor. Duruşmada ağırlaştırılmış müebbet kararı veriliyor. Cezaevine sevkinden önce Beyoğulları’ndan gelen bir mesaj, dışarıda da güvende olmadığını gösteriyor. Bu hikâyede başka bölüm açılmıyor.',
                     'truth', 'SELİM', 'Masadaki teklifi reddettin. Dosya kapandı; hayatın da bu noktada sona erdi.',
                     rep=-10, sus=100, evidence=0, exposure=100, state=-10,
                     team={'bora':-20,'ezgi':-10}, faction=[0,0,0,-20], delayed=1,
                     flags=['opening_refused','game_over']),
            'failureEnding': 'refusal_life_sentence'
        }
    ],
    'refusalEnding': {
        'id': 'refusal_life_sentence', 'title': 'DOSYA KAPANDI · AĞIRLAŞTIRILMIŞ MÜEBBET',
        'text': 'İstihbarat teklifini reddettin. Olay dosyası tek taraflı delillerle tamamlandı; saldırının başlangıcına ait kayıt kayboldu, tanık ifadesini değiştirdi. Mahkeme ağırlaştırılmış müebbet kararı verdi. Cezaevine götürülürken dışarıdaki hesaplaşmanın henüz bitmediğini öğrendin. YERİN ALTI burada sona erdi.',
        'type': 'game_over'
    }
}

chapters = []

chapters.append(chapter(1, 'Yalının Eşiği', 'Beykoz · Beyoğulları yalısı',
 'Yeni kimliğinle içeri girdin. Ziya seni neden kabul etti, Kerem senden ne bekliyor ve Tunç neden susuyor?',
 [
  beat('Kapıdaki Adam', 'Selim’in verdiği referans seni yalının kapısına kadar getiriyor. İçerideki görevli adını listede bulamıyor; telefonla birini arıyor. Beklediğin birkaç dakika boyunca duvarda asılı aile fotoğraflarına bakıyorsun. Bu evde herkes birbirini tanıyor, ama kimse birbirine güvenmiyor.', 'council'),
  beat('Ziya Beyoğulları', 'Ziya Beyoğulları seni çalışma odasında karşılıyor. Önüne çay koyduruyor, geçmişini soruyor ve doğrudan iş konuşmuyor. Sana göre bir iş görüşmesi değil; karşısındaki kişinin neyi sakladığını anlama sınavı.', 'office'),
  beat('Varis', 'Kerem içeri giriyor. Babasının yanında sakin, çalışanların yanında sert. Seni yeni lojistik danışmanı olarak tanıtıyor. Kerem’in gözleri, söylediklerinden çok cevap vermeden önce beklediğin anları izliyor.', 'council'),
  beat('Çocukluk Arkadaşı', 'Tunç masanın diğer ucunda. Kerem’in çocukluğundan beri yanında olduğunu herkes biliyor. Senin dosyanı önceden okumuş gibi konuşuyor; fakat bir ayrıntıyı bilerek yanlış söylüyor. Tepkini ölçüyor.', 'restaurant'),
  beat('İlk Gece', 'Yalıdan çıkarken Selim’den tek satır mesaj geliyor: “İçeridesin. Bundan sonra tek bir yanlış cümle bile iki hayatını yakabilir.” Aynı anda Kerem’den de bir davet geliyor. Hangisine önce cevap vereceğin ilk gerçek sınavın.', 'street')
 ], [
  dialogue('selim','Bu evde sana güvenmeleri gerekmiyor. Önce seni işe yarar bulmaları gerekiyor.'),
  dialogue('ziya','İnsan kendini anlatarak değil, zor günde neyi koruduğuyla belli olur.'),
  dialogue('kerem','Babam seni içeri aldıysa bir sebebi vardır. O sebebi ben de öğreneceğim.'),
  dialogue('tunc','Kerem herkese şans verir. Ben sadece o şansın bedelini kimin ödeyeceğine bakarım.'),
  dialogue('player','İlk geceyi atlattım. Ama burada herkes bir şey saklıyor.')
 ], [
  choice('s1c1_kerem','Kerem’in güvenini kazanmak için açık konuş','Kısa ve kontrollü bir geçmiş anlatırsın. Kerem seni yakınında tutar; Tunç daha dikkatli olur.','Kerem seni ertesi günkü toplantıya çağırıyor. Tunç ise verdiğin bilgileri başka birinden doğrulatacağını söylüyor.','crew','kerem','Kerem sana kapı açtı. Tunç o kapının kilidini kontrol etmeye başladı.',cash=25000,rep=3,sus=2,crew=5,underworld=5,team={'bora':2},faction=[2,4,0,0]),
  choice('s1c1_tunc','Önce Tunç’la konuş, evin gerçek düzenini öğren','Varisin arkadaşının etkisini anlamaya çalışırsın. Kerem bunu sadakat testi sayabilir.','Tunç seni yalı dışındaki bir kahveye götürüyor. Kerem’in görünürdeki gücünün arkasında başka bir karar masası olduğunu söylüyor.','truth','tunc','Tunç sana bir sır verdi; ama bu sırrı neden verdiğini henüz bilmiyorsun.',cash=-10000,rep=1,sus=1,evidence=2,intel=3,intel_trust=2,team={'ezgi':1},faction=[0,1,0,0]),
  choice('s1c1_ziya','Ziya’nın güvenini öncele, görevini sessizce yap','Patriğin koyduğu sınırları kabul edersin. İlk aşamada şüphe azalır; Kerem seni mesafeli bulabilir.','Ziya seni aile şirketlerinin toplantısına alıyor. Orada gördüğün defter numarası emniyetteki kartla eşleşiyor.','family','ziya','Ziya’nın sofrasında sessiz kaldın; o sessizliği unutmayacak.',cash=0,rep=2,sus=-2,family=4,evidence=3,team={'riza':2},faction=[1,1,0,0])
 ]))

chapters.append(chapter(2, 'Masanın Üç İnsanı', 'Beykoz · Yönetim salonu',
 'Ziya, Kerem ve Tunç aynı olaya üç ayrı açıklama getiriyor. Kimin sözünü önce doğrulayacaksın?',
 [
  beat('Sabah Toplantısı', 'Aile şirketlerinin yöneticileri masada. Bir nakliye sözleşmesi iptal edilmiş; bir diğeri aynı gün iki kez onaylanmış. Ziya bunun basit bir muhasebe hatası olduğunu söylüyor. Kerem, rakiplerin içeriden bilgi aldığını düşünüyor.', 'office'),
  beat('Eksik İmza', 'Rıza Akkaya, defterdeki imzanın gerçek olduğunu ama tarih hanesinin sonradan değiştirildiğini fark ediyor. İmzanın kime ait olduğunu açıklamıyor. Bu bilgi, şirketin içinden birinin dosyaya dokunduğunu gösteriyor.', 'file'),
  beat('Tunç’un Sorusu', 'Tunç seni koridora çağırıyor. “Bu evde herkes birine borçlu. Sen kime borçlusun?” diye soruyor. Sorunun cevabını bilmediğini söylemek de bir cevap sayılacak.', 'street'),
  beat('Ziya’nın Sessizliği', 'Ziya konuşmayı kesiyor ve eski aile fotoğrafına bakıyor. Fotoğrafta liman işçileriyle birlikte duran genç bir adam var. Onu tanıyorsun: babanın eski arkadaşı Sarp.', 'home'),
  beat('İlk Rapor', 'Selim gece rapor istiyor. Elindeki bilgiler henüz kesin delil değil. Yanlış kişiyi suçlarsan ailedeki tek bağlantın kapanabilir.', 'intel-leak')
 ], [
  dialogue('riza','Rakam yanlış değil. Rakamın hangi güne ait olduğu yanlış.'),
  dialogue('kerem','Bu evde hata yapanı değil, hatayı kimin kullandığını buluruz.'),
  dialogue('tunc','Bir insanın ilk yalanı, çoğu zaman kendisini koruduğu yerdir.'),
  dialogue('ziya','Sarp’ı tanıyorsan, geçmişin kapısını dikkatli aç.'),
  dialogue('selim','Bana tahmin değil, doğrulanabilir bir iz getir.')
 ], [
  choice('s1c2_riza','Rıza ile defteri satır satır incele','Zaman damgasını ve muhasebe kaydını karşılaştırırsın.','Rıza ikinci defterin varlığını doğruluyor. Ona güveni artıyor; fakat toplantı bilgisi dışarı sızıyor.','truth','riza','Rıza, rakamlara güvendiğin için sana ikinci defterden söz etti.',cash=-25000,rep=2,evidence=8,intel=5,intel_trust=4,sus=2,team={'riza':5},faction=[0,0,0,1]),
  choice('s1c2_kerem','Kerem’e rakiplerin içeriden bilgi aldığını söyle','Kerem’e hızlı bir uyarı verirsin. Güven kazanırsın ama kanıtın eksik kalır.','Kerem seni kendi ekibine yaklaştırıyor. Tunç, iddianın kaynağını bulmadan konunun kapanmayacağını söylüyor.','crew','kerem','Kerem’i uyardın; şimdi senden sonuç bekliyor.',cash=50000,rep=4,crew=5,underworld=4,sus=3,team={'bora':2},faction=[1,5,0,0]),
  choice('s1c2_selim','Önce Selim’e sınırlı bilgi aktar','Dosyanın yalnızca doğrulanabilir kısmını paylaşırsın.','Selim resmi kayıtları kontrol ediyor ve eski bir liman kazasının dosyasını açıyor. Bu dosya, babanın geçmişiyle bağlantılı.','truth','selim','Selim’e verdiğin her bilgi, ileride sana geri dönecek.',cash=-15000,rep=2,evidence=5,state=5,intel=3,sus=-1,team={'ezgi':3},faction=[0,0,0,5])
 ]))

chapters.append(chapter(3, 'Eve Dönen Haber', 'Karaköy · Aile evi',
 'Gizli görevin evin kapısına dayandı. Anneni ve Cem’i korurken ne kadarını anlatacaksın?',
 [
  beat('Nesrin’in Sofrası', 'Annen akşam yemeğini hazırlamış. Masada senin için ayrılmış tabak duruyor; ama telefonun hiç susmuyor. Nesrin, son günlerde eve geç gelmeni fark etmiş. Bir şey sakladığını biliyor, yalnızca ne olduğunu bilmiyor.', 'home'),
  beat('Cem’in Sorusu', 'Cem, polis merkezinden neden bu kadar erken çıktığını soruyor. Ona işin ayrıntısını anlatamazsın. Yalan söylemek kolay; o yalanın sonraki günlerde nasıl korunacağını düşünmek zor.', 'home'),
  beat('Mahalledeki Yüz', 'Bakkalın önünde eski komşun seni durduruyor. O geceki olayın videosu mahalle grubunda dolaşıyormuş. Birileri ailenin nerede yaşadığını sormuş.', 'street'),
  beat('Bora’nın Araması', 'Bora hastaneden çıkmış. O geceye dair bazı ayrıntıları hatırlıyor ama ifade vermekten çekiniyor. Onu korumak için susmasını mı isteyeceksin, yoksa gerçeği anlatması için yanında mı duracaksın?', 'garage'),
  beat('Gece Kararı', 'Selim, ailene yönelik bir baskı ihtimalini bildiriyor. Güvenli ev ayarlanabilir; fakat bunun bedeli aile hayatının değişmesi. Nesrin evinden ayrılmak istemiyor.', 'office')
 ], [
  dialogue('nesrin','Bana doğruyu söylemek zorunda değilsin. Ama beni kendi evimde yabancı gibi bırakma.'),
  dialogue('cem','Ağabey, senin başına bir şey gelirse ben kime soracağım?'),
  dialogue('bora','Beni korumak istiyorsan kararımı da kendim vermeme izin ver.'),
  dialogue('selim','Aileni koruyabiliriz. Ama onları bu işin dışında tutmanın yolu her zaman saklanmak değil.'),
  dialogue('player','Bu işi kabul ettim. Ailemin bedel ödemesini istemiyorum.')
 ], [
  choice('s1c3_family_truth','Nesrin’e gerçeğin bir bölümünü anlat','Ailenin güvenini korursun; görevin gizliliği biraz zayıflar.','Nesrin sana inanıyor. Cem ise daha fazlasını öğrenmek istiyor. Evde bir güvenlik planı yapılmasına razı oluyorlar.','family','nesrin','Anneni dışarıda bırakmadın. O da bu sırrı kendi yükü olarak taşıyacak.',cash=-35000,rep=1,sus=1,family=12,exposure=2,team={'bora':2},faction=[0,0,0,0]),
  choice('s1c3_family_hide','Ailene işin sıradan bir iş olduğunu söyle','Ailenin günlük hayatı bozulmaz; yakalanırsan güvenleri sarsılır.','Nesrin konuşmayı kapatıyor. Cem inanmıyor ve kendi başına araştırmaya başlıyor.','crew','cem','Cem’in sorularını erteledin. Bazı cevaplar kendi yolunu bulur.',cash=0,rep=0,sus=0,family=-5,exposure=0,team={'bora':-1},faction=[0,0,0,0]),
  choice('s1c3_safehouse','Selim’in güvenli ev teklifini kabul et','Maddi bedel ödersin; ailenin fiziksel güvenliği artar.','Nesrin evinden ayrılmak istemese de geçici olarak başka yere geçiyor. Selim’in sana borç yazdığını hissediyorsun.','truth','selim','Güvenli ev aileyi korudu; ama evin anahtarı artık sadece sende değil.',cash=-120000,rep=1,sus=-2,family=5,state=4,team={'riza':2},faction=[0,0,0,3])
 ]))

chapters.append(chapter(4, 'İki Defter', 'Karaköy · Eski muhasebe bürosu',
 'Eski liman kazasına ait iki kayıt var. Hangisini önce doğrularsan sonraki dosyanın yönü değişecek.',
 [
  beat('Eski Mühür', 'Rıza seni kapatılmış bir muhasebe bürosuna götürüyor. Duvardaki takvim yıllar önceki bir tarihte kalmış. Masanın çekmecesinde babanın imzasını taşıyan bir fotokopi var.', 'file'),
  beat('Kayıt Odası', 'İlk defter, işçilerin ve ailelerin alacaklarını gösteriyor. İkinci defterde ise aynı günün sevkiyat ve sigorta kayıtları bulunuyor. İki defterde aynı tutar farklı açıklamalarla yazılmış.', 'office'),
  beat('Sarp’ın Tanıklığı', 'Sarp Usta, kazanın olduğu gece limanda bulunduğunu kabul ediyor. Ama kimin emir verdiğini söylemiyor. Sadece Ziya’nın o gece ilk kez kendi adamlarından birine karşı çıktığını anlatıyor.', 'garage'),
  beat('Eksik Sayfa', 'Defterin son sayfası koparılmış. Kopan yerin izi yeni değil. Birileri yıllardır aynı sayfayı arıyor. Ezgi, sayfanın bir fotoğrafının eski bir telefon yedeğinde bulunabileceğini söylüyor.', 'intel-leak'),
  beat('İlk Eşik', 'Selim resmi arşivden dosyanın bir bölümünü bulduğunu bildiriyor. Ama arşivdeki kayıt ile Rıza’nın defteri birbiriyle uyuşmuyor. Artık yanlış bilgi verme ihtimali kadar doğru bilgiyi kiminle paylaşacağın da önemli.', 'court')
 ], [
  dialogue('riza','İki defter de gerçek. Ama aynı gerçeği anlatmıyor.'),
  dialogue('sarp','O gece orada olanların yarısı konuşmadı. Diğer yarısı da yanlış konuştu.'),
  dialogue('ezgi','Bir sayfanın eksik olması, onun yok olduğu anlamına gelmez.'),
  dialogue('selim','Resmi arşivdeki boşluk, bazen bir belgeden daha çok şey anlatır.'),
  dialogue('player','Bu defterlerin hangisinin kimin işine yaradığını bulacağım.')
 ], [
  choice('s1c4_account','Önce aile borç defterini doğrula','Ailenin mali yükünü anlarsın; asıl sorumlunun izi gecikir.','Nesrin’in imzası borç kaydında geçiyor ama imza tarihinden emin değil. Aile üzerindeki baskı azalacak bir yol buluyorsun.','family','nesrin','Önce ailenin hesabını temizlemeye çalıştın. Bu tercih ileride hatırlanacak.',cash=-30000,rep=1,family=7,evidence=2,debt=-50000,team={'riza':2},faction=[0,0,0,0]),
  choice('s1c4_cargo','Önce sevkiyat defterini doğrula','Kazanın ardındaki güç ilişkilerine yaklaşırsın; şüphe artar.','Sevkiyat kaydının bir bölümü Demirhan Grubu’na, diğer bölümü Beyoğulları şirketlerine uzanıyor. Rıza ilk kez korktuğunu belli ediyor.','truth','ezgi','Sevkiyat defterini seçtin. Artık dosyanın büyüklüğünü biliyorsun.',cash=-50000,rep=2,evidence=8,intel=5,sus=4,city_intel=4,team={'ezgi':3},faction=[0,0,0,2]),
  choice('s1c4_sarp','Sarp’ı konuştur, geçmişteki tanıklığına odaklan','İnsani bağ kurarsın; delil elde etmek zaman alır.','Sarp, o gece yaralı bir işçiyi kendi aracıyla hastaneye götürdüğünü söylüyor. Hastane kayıtlarının hâlâ bulunabileceğini belirtiyor.','crew','sarp','Sarp’a geçmişini hatırlattın. Bir tanık daha ortaya çıktı.',cash=-20000,rep=2,crew=3,underworld=4,evidence=3,team={'bora':2},faction=[1,2,0,0])
 ]))

chapters.append(chapter(5, 'Beyoğlu’nun Nabzı', 'Beyoğlu · Şehir merkezi',
 'Beyoğlu’nda kontrol dengesi bozuluyor. Bölgeyi yalnızca para harcayarak değil, kimin sana güvendiğiyle kazanabilirsin.',
 [
  beat('Kepenkler', 'Beyoğlu’nda esnaf kepenkleri erken indiriyor. Demirhan’ın adamları sokakta görünmeye başladı. Kerem bu durumu güç gösterisi olarak görüyor; Ziya ise esnafın zarar görmemesini istiyor.', 'city'),
  beat('Mahalle Toplantısı', 'Bir kahvehanede esnaf, nakliye şirketlerinin kendilerinden izinsiz sözleşme değiştirdiğini anlatıyor. Sarp, bu insanların bir taraf seçmek istemediğini söylüyor.', 'restaurant'),
  beat('Rakip Sayısı', 'Haritada Demirhan’ın kontrolü artmış. Ekipte yalnızca üç kişi göreve hazır; biri yorgun. Hızlı hareket edersen risk artacak, beklersen bölgedeki insanlar senden vazgeçebilir.', 'city'),
  beat('Kerem’in Talimatı', 'Kerem bölgeyi aynı gece geri almak istiyor. Tunç ise bunun bir tuzak olabileceğini söylüyor. İkisi ilk kez herkesin önünde tartışıyor.', 'council'),
  beat('Bölge Sahibi', 'Beyoğlu’nda kalıcı bir söz sahibi olmanın yolu esnafın güveni, bilgi ağı ve ekibin hazır olmasından geçiyor. Bir sonraki bölümün bazı seçenekleri bu bölgedeki nüfuzuna bağlı olacak.', 'street')
 ], [
  dialogue('ziya','Bölgeyi alan, orada yaşayanları da düşünmek zorunda.'),
  dialogue('kerem','Bekleyen kaybeder. Bu şehirde boşluk bırakılmaz.'),
  dialogue('tunc','Bir sokağı kontrol edebilirsin. Ama o sokakta kimsenin sana güvenmesini zorla sağlayamazsın.'),
  dialogue('sarp','Esnafın derdi büyük laflar değil. Yarın dükkânını açıp açamayacağı.'),
  dialogue('player','Beyoğlu benim için bir yüzde değil. Bu insanların yarın ne yaşayacağı.')
 ], [
  choice('s1c5_esnaf','Esnafın kaybını karşıla, güven kazan','Para harcarsın; bölge kontrolü ve aile güveni artar.','Esnaf toplantısı sakinleşiyor. Bazı dükkânlar Kerem’in adamlarına bilgi vermeyi kabul ediyor; Demirhan’ın baskısı tamamen bitmiyor.','family','sarp','Esnafı korudun. Şimdi onların güvenini kaybetmemek zorundasın.',cash=-180000,rep=4,sus=-2,family=5,crew=2,city_intel=7,team={'bora':2},faction=[1,1,0,0]),
  choice('s1c5_kerem','Kerem’in güç gösterisi planını destekle','Bölge nüfuzu hızlı artabilir; şüphe ve düşmanlık da büyür.','Kerem seni yanında gösteriyor. Kontrol artıyor ama esnafın bir bölümü senden uzaklaşıyor.','crew','kerem','Kerem güç gösterisini hatırlayacak. Esnaf da kimin yanında durduğunu unutmayacak.',cash=-50000,rep=6,sus=8,crew=8,underworld=7,exposure=5,team={'bora':1},faction=[4,7,0,0]),
  choice('s1c5_intel','Ezgi ile rakip grubun desteğini araştır','Daha yavaş ilerlersin; bilgi ve delil kazanırsın.','Ezgi, Demirhan’ın bazı işletmeler üzerinden para aktardığını doğruluyor. Selim’in dosyasıyla yeni bir bağlantı kuruluyor.','truth','ezgi','Bilgi topladın; ama Demirhan artık seni de izliyor.',cash=-70000,rep=2,sus=2,evidence=6,intel=8,city_intel=10,team={'ezgi':4},faction=[0,0,0,3]),
  choice('s1c5_side','Önce yan görevi tamamla: esnafın kayıp kayıtlarını bul','Ana olaya girmeden bölgedeki bilgi açığını kapatırsın.','Kayıtlar bulundu. Bölge kontrolü için gerekli güven eşiğine ulaştın; ana hikâyenin sonraki kapısı açılıyor.','truth','riza','Yan görevde topladığın kayıtlar ana dosyanın parçası oldu.',cash=-40000,rep=3,evidence=5,intel=4,city_intel=12,team={'riza':3},faction=[0,1,0,1])
 ], access={'districtIndex':4,'controlAtLeast':20,'assignedAtLeast':1}, side_mission={
  'id':'side_beyoglu_records','title':'YAN GÖREV · Esnafın kayıp kayıtları',
  'text':'Beyoğlu’ndaki işletmelerin sözleşmeleri kayboldu. Bu kayıtları bulmadan bölgedeki insanlar sana güvenmeyecek.',
  'artKey':'file','choices':[
   {'title':'Esnafa ödeme yap ve kayıtları toparla','cash':-40000,'control':10,'evidence':3,'suspicion':-1},
   {'title':'Ekibi gönder, güven kazan','cash':-15000,'control':8,'teamTrust':{'bora':2},'fatigue':{'bora':5}},
   {'title':'Ezgi ile kayıtları doğrula','cash':-25000,'control':6,'intel':8,'evidence':5}
  ]
 }))

chapters.append(chapter(6, 'İlk Sınav', 'Zeytinburnu · Depo bölgesi',
 'Kerem ilk ciddi görevi veriyor. Ekip, hazırlık ve şirket desteği yetersizse bedelini biri ödeyecek.',
 [
  beat('Görev Dosyası', 'Bir nakliye deposunda kayıp bir sevkiyat kaydı bulunmuş. Kerem bunu geri istiyor. Selim ise dosyanın peşinde olan başka bir ekibin de bulunduğunu söylüyor.', 'file'),
  beat('Ekip Dağılımı', 'Bora göreve çıkmaya hazır, fakat önceki olaydan kalan ağrısı var. Ezgi sahada olmak istemiyor; Rıza evrakların başında kalmayı öneriyor. Kimin hangi görevi üstleneceği sonucu etkileyecek.', 'garage'),
  beat('Yanlış Saat', 'Depoda buluşma saati değişiyor. Bu bilgi yalnızca üç kişide vardı. Tunç, ekipten birinin konuştuğunu düşünüyor. Rıza ise şirket sistemindeki eski bir yetki kaydını gösteriyor.', 'intel-leak'),
  beat('Karşılaşma', 'Görev sırasında karşı tarafla yüz yüze geliyorsunuz. Ortam karışıyor; Bora yaralanıyor, Rıza’nın çantası kayboluyor. Sevkiyat kaydı ise ortada yok.', 'street'),
  beat('Hastane Yolu', 'Bora hastaneye götürülüyor. Kerem kaydın bulunmasını, Selim ise yaralının güvenliğini istiyor. İki tarafın beklentisini aynı anda karşılayamayacağını anlıyorsun.', 'court')
 ], [
  dialogue('bora','Ben iyiyim deme. İyi değilim. Ama görevden kaçtığımı da söyleme.'),
  dialogue('ezgi','Bilgi tek başına yetmez. Onu kimin, ne zaman değiştirdiğini de bilmeliyiz.'),
  dialogue('riza','Çanta kaybolduysa sadece kâğıt gitmedi. Kimin erişimi olduğu da gitti.'),
  dialogue('kerem','Görev yarım kaldı. Bana neyi kurtardığını söyle.'),
  dialogue('selim','Bir adamın yarasını kapatmadan dosyanı büyütemezsin.')
 ], [
  choice('s1c6_bora','Bora’yı hastaneye götür, kaydı şimdilik bırak','Ekip güveni artar; delil ve görev ödülü gecikir.','Bora tedaviye alınıyor. Kerem hayal kırıklığını saklamıyor; Selim ise insanını yalnız bırakmadığın için sana güveniyor.','family','bora','Bora’yı seçtin. O da seni zor günde hatırlayacak.',cash=-90000,rep=3,family=2,crew=3,evidence=-1,team={'bora':8},faction=[0,2,0,0]),
  choice('s1c6_record','Kayıt çantasını bulmak için göreve dön','Delil kazanırsın; Bora’nın güveni zarar görebilir.','Çanta bulunuyor ama Bora bunu öğrendiğinde senin kararını sorguluyor. Kayıt, depoya verilen iznin Ziya’nın imzasıyla çıkmadığını gösteriyor.','truth','riza','Kayıtları geri aldın. Bora’nın kırılan güvenini onarmak sana kalacak.',cash=60000,rep=4,sus=5,evidence=9,exposure=4,intel=3,team={'bora':-8,'riza':3},injury={'bora':18},fatigue={'bora':18,'riza':8},faction=[1,2,0,0]),
  choice('s1c6_kerem','Kerem’in talimatını uygula, sevkiyatın peşine düş','Kerem’in yanında yükselirsin; ekibin yorgunluğu ve şüphe artar.','Sevkiyat geri alınıyor. Fakat hastaneye geç gittiğin için Bora ile arandaki bağ soğuyor. Tunç seni Kerem’e daha yakın görmeye başlıyor.','crew','kerem','Kerem görev sonucunu gördü. Bora ise senin neyi seçtiğini gördü.',cash=180000,rep=5,sus=8,crew=8,underworld=5,team={'bora':-10,'tunc':3},injury={'bora':24},fatigue={'bora':24,'riza':12},faction=[2,6,0,0])
 ]))

chapters.append(chapter(7, 'Hastane Koridoru', 'Şişli · Özel hastane',
 'Bora’nın yarası, ekibin güveni ve Selim’in gizli dosyası aynı gece masaya geliyor.',
 [
  beat('Bekleme Salonu', 'Hastanenin koridorunda televizyon sessiz. Bora’nın ailesine haber verilmiş. Doktorlar durumunun iyiye gideceğini söylüyor, ama birkaç gün sahaya çıkamayacak.', 'court'),
  beat('Ezgi’nin Dosyası', 'Ezgi, depodan alınan kayıtların bir kısmını kurtarıyor. Olay günü aynı araç iki ayrı şirket adına kaydedilmiş. Bu imkânsız değil; ama kayıtları onaylayan kişi aynı.', 'file'),
  beat('Tunç’un Ziyareti', 'Tunç, Bora’yı ziyarete geliyor. Kerem’in neden bu kadar acele ettiğini soruyor. Sanki görevden çok senin kimin adına hareket ettiğini öğrenmek istiyor.', 'street'),
  beat('Aile Araması', 'Nesrin, Bora’nın hastanede olduğunu duyuyor. Cem de yanına gelmek istiyor. Evdeki gündelik hayatın artık görevden ayrı kalamayacağını fark ediyorsun.', 'home'),
  beat('Tedavi ve Görev', 'Bora’nın iyileşmesi zaman alacak. Ekip kadrosunu yeniden düzenleyebilir, bir yan görevle yeni bir bağlantı kazanabilir veya mevcut insanlarla devam edebilirsin.', 'garage')
 ], [
  dialogue('bora','Beni korumak için karar verdiğini söylüyorsun. Bir daha benim yerime karar verme.'),
  dialogue('ezgi','Kayıtları birleştirince aynı şirketin üç farklı kapısı görünüyor.'),
  dialogue('tunc','Bora’nın başına geleni herkes konuşuyor. Senin ne yaptığını ise kimse bilmiyor.'),
  dialogue('nesrin','İnsanlar eve gelmeyi bırakınca, ev de insanı beklemeyi bırakıyor.'),
  dialogue('player','Bu ekibi ayakta tutamazsam içeride de dışarıda da yalnız kalacağım.')
 ], [
  choice('s1c7_rehab','Bora’nın tedavisini karşıla, dinlenmesine izin ver','Para harcarsın; ekip güveni ve hazırlık zamanla geri gelir.','Bora tedaviye odaklanıyor. Bir süre görev kadrosundan çıkar; güveni yükseliyor ve kalıcı sakatlık riski azalıyor.','family','bora','Bora’ya zaman tanıdın. Bu, görev tablosunda hemen görünmez ama aranızda kalır.',cash=-150000,rep=2,family=2,crew=3,team={'bora':10},faction=[0,1,0,0]),
  choice('s1c7_recruit','Yan görevle yeni bir bağlantı kazan','Ekibe geçici destek gelir; yeni bağlantı ileride bilgi sağlayabilir.','Mahalleden eski bir tanıdık olan Deniz, Rıza’ya yardım etmeyi kabul ediyor. Henüz tam ekip üyesi değil; fakat şehirdeki hareketleri takip edebilir.','crew','riza','Yeni bağlantıyı kadroya aldın. Onun sadakati zamanla sınanacak.',cash=-45000,rep=2,crew=4,underworld=3,intel=2,team={'riza':2},faction=[2,2,0,0]),
  choice('s1c7_selim','Selim’den resmi koruma iste','Devlet desteği artar; aile ve ekip üzerindeki görünürlük de yükselir.','Bora’nın tedavisi güvenceye alınıyor. Hastane dosyasına resmi koruma notu düşülüyor; Tunç bu kaydı fark ediyor.','truth','selim','Resmi korumayı seçtin. Birileri artık dosyanda devletin izini görebilir.',cash=-30000,rep=3,sus=-3,evidence=2,state=7,intel_trust=4,team={'bora':3},faction=[0,0,0,5])
 ]))

chapters.append(chapter(8, 'Gölgedeki Masa', 'Levent · Özel toplantı salonu',
 'Beyoğulları ailesinin iş yaptığı siyaset ve ticaret çevresi ortaya çıkıyor. Hangi masada oturacağını seçmelisin.',
 [
  beat('Davet', 'Ziya seni kapalı bir toplantıya götürüyor. Masada inşaat, nakliye, medya ve belediye çevresinden isimler var. Kimse açıkça suç konuşmuyor; herkes hangi işin hangi tarihte yapılacağını biliyor.', 'council'),
  beat('Meryem’in Uyarısı', 'Ailenin hukuk danışmanı Meryem, bazı sözleşmelerin imzalanmadan önce değiştiğini söylüyor. Sana belgeleri gösterebilir; fakat bunu yaparsa kendi konumunu riske atacak.', 'office'),
  beat('Selim’in İkinci Dosyası', 'Selim, toplantıdaki bir ismin devlet ihalesiyle ilgili kayıtlarda geçtiğini bildiriyor. Senden belge istemiyor; yalnızca o kişinin Ziya ile neden görüştüğünü anlamanı istiyor.', 'file'),
  beat('Kerem’in Beklentisi', 'Kerem senden toplantı sonrası kararların kendisine rapor edilmesini istiyor. Ziya ise bu bilgilerin aile içinde kalması gerektiğini söylüyor. İki kuşak arasındaki fark giderek belirginleşiyor.', 'restaurant'),
  beat('İki Telefon', 'Bir tarafta Meryem’in güvenli belge teslimi, diğer tarafta Selim’in resmi görüşmesi var. İkisini de aynı anda yaparsan birinin bunu öğreneceğini biliyorsun.', 'intel-leak')
 ], [
  dialogue('meryem','Bir sözleşmenin altındaki imza kadar, imzanın ne zaman atıldığı da önemlidir.'),
  dialogue('ziya','İş dünyasında herkes aynı masada oturur; ama herkes aynı şeyi bilmez.'),
  dialogue('selim','Bana insanları değil, kararların izini anlat.'),
  dialogue('kerem','Ben babamın gölgesinde kalmayacağım. Bunu anlayanlarla çalışırım.'),
  dialogue('player','Bu masada oturan herkesin bir hesabı var. Benim hesabım ise daha yeni açıldı.')
 ], [
  choice('s1c8_meryem','Meryem’in belgelerini güvenli şekilde incele','Delil kazanırsın; aile hukukçusuyla güven ilişkisi kurarsın.','Meryem sözleşmenin değiştirilen sayfasını veriyor. Bu belge, Ziya’nın bazı işlemleri durdurduğunu gösteriyor.','truth','meryem','Meryem sana belge verdi. Onun güvenini korumak artık senin sorumluluğun.',cash=-40000,rep=2,evidence=8,intel=4,team={'riza':2},faction=[0,0,0,2]),
  choice('s1c8_kerem','Kerem’in tarafında görün, yeni yönetim planını destekle','Yeraltı nüfuzun artar; Ziya’nın güveni azalabilir.','Kerem seni yeni şirket yapılanmasının içine alıyor. Tunç, bu yakınlığın Ziya’nın kararlarını hızlandıracağını söylüyor.','crew','kerem','Kerem’in yükselişine destek verdin. Ziya bunu not etti.',cash=120000,rep=5,sus=3,crew=8,underworld=7,team={'bora':1},faction=[2,6,0,0]),
  choice('s1c8_selim','Selim’e toplantıdaki resmi bağlantıları aktar','Devlet erişimi ve istihbarat desteği artar; sızıntı şüphesi büyür.','Selim toplantıdaki bir şirketin ihale kaydını doğruluyor. Artık yalnızca aileyi değil, devlet içindeki bir bağlantıyı da izliyorsun.','truth','selim','Devlet dosyasını büyüttün. Bu dosyaya dokunan herkes görünür hale gelebilir.',cash=-25000,rep=3,sus=4,evidence=5,intel=8,state=9,team={'ezgi':3},faction=[0,0,0,6]),
  choice('s1c8_balance','İki tarafı da beklet, toplantı notlarını kendin sakla','Bağımsız hareket edersin; iki taraf da sana daha az güvenebilir.','Notları saklıyorsun. Bir sonraki toplantıda kimin neyi bildiğini sen belirleyeceksin; ancak yakalanırsan iki taraf da bunu ihanet sayabilir.','family','player','Bilgiyi kendine sakladın. Bu güç olabilir; ama yalnızlık da getirebilir.',cash=0,rep=1,sus=5,evidence=3,exposure=1,family=2,crew=2,team={'riza':1},faction=[0,0,0,0])
 ]))

chapters.append(chapter(9, 'Kayıp Tanık', 'Kadıköy · Eski apartman',
 'Liman kazasında çalışan son tanık ortadan kayboldu. Onu bulmak için bilgiye, güvene ve doğru bölge bağlantısına ihtiyacın var.',
 [
  beat('Eski Adres', 'Ezgi, tanığın yıllar önce Kadıköy’de yaşadığını buluyor. Apartman boşaltılmış; kapıcı, son haftalarda yabancı birinin kapıda beklediğini söylüyor.', 'street'),
  beat('Komşu', 'Yaşlı bir komşu tanığı hatırlıyor. Onun ailesine para gönderdiğini ama kimseyle görüşmediğini anlatıyor. Komşu senden önce kim olduğuna dair bir açıklama istiyor.', 'home'),
  beat('Kayıp Telefon', 'Tanığın eski telefonu bir çekmecede bulunuyor. İçinde kayıt yok; yalnızca bir takvim notu var. Notta Ziya’nın değil, şirketin hukuk danışmanının adı yazılı.', 'file'),
  beat('Takip Edilen Adres', 'Aynı apartmanın önünde bir araç yeniden görünüyor. Bu kez içindeki kişi seni tanıyor. Tanık için zaman daralıyor; ekipten kiminle hareket edeceğini seçmelisin.', 'garage')
 ], [
  dialogue('ezgi','Kayıp tanığın telefonu bize adres vermedi. Kimin onu aradığını gösterdi.'),
  dialogue('komşu','Buraya gelenler kendilerini tanıtmadı. Ama her seferinde aynı arabayı gördüm.'),
  dialogue('riza','Bir insan saklanıyorsa, çoğu zaman tek başına saklanmıyordur.'),
  dialogue('bora','Bu sefer birlikte gidelim. Yalnız kalmanı istemiyorum.')
 ], [
  choice('s1c9_safe','Tanığı önce güvenli yere al','Tanığın güveni artar; maddi kaynak ve zaman harcarsın.','Tanık, eski kazanın resmi kaydının değiştirildiğini doğruluyor. İsmini vermeye hazır değil; önce ailesinin güvende olmasını istiyor.','family','tanik','Tanığa güvenli bir yer sağladın. Onun anlatacağı gerçek henüz tamamlanmadı.',cash=-110000,rep=3,evidence=7,family=3,team={'bora':3},faction=[0,1,0,0]),
  choice('s1c9_phone','Telefon kaydını Ezgi ile incele','Bilgi ağı ve delil artar; tanık daha uzun süre kayıp kalabilir.','Telefonun yedeğinde silinmiş bir arama listesi bulunuyor. Son arama, Beyoğulları şirketlerinden birinin hukuk bürosuna yapılmış.','truth','ezgi','Kayıtları buldun. Tanığın kendisi hâlâ konuşmadı.',cash=-40000,rep=2,evidence=10,intel=8,sus=3,team={'ezgi':5},faction=[0,0,0,2]),
  choice('s1c9_tunc','Tunç’tan mahalle bağlantılarını kullanmasını iste','Yeraltı erişimi kazanırsın; Tunç sana yeni bir soru sorar.','Tunç tanığı buluyor. Ancak Kerem’in bu görüşmeden haberi oluyor ve neden tanık aradığını öğrenmek istiyor.','crew','tunc','Tunç bağlantısını kullandın. Artık o da senin dosyanı merak ediyor.',cash=30000,rep=4,crew=5,underworld=6,exposure=4,team={'bora':1},faction=[3,2,0,0])
 ], access={'districtIndex':7,'controlAtLeast':12}, side_mission={
  'id':'side_kadikoy_witness','title':'YAN GÖREV · Kayıp tanığın izini bul',
  'text':'Kadıköy’deki bilgi ağı yetersiz. Tanığı bulmadan ana dosyanın ikinci yarısı açılmayacak.',
  'artKey':'press','choices':[
   {'title':'Mahalle bağlantılarını kullan','cash':-20000,'control':8,'intel':5,'crew':2},
   {'title':'Eski kayıtları araştır','cash':-35000,'control':5,'evidence':7,'intel':5},
   {'title':'Tanığın ailesine destek ol','cash':-65000,'control':6,'family':4,'evidence':3}
  ]
 }))

chapters.append(chapter(10, 'Tunç’un Şüphesi', 'Beykoz · Yalı bahçesi',
 'Tunç, senin kim olduğunu araştırmaya başladı. Onu susturmak yerine güvenini kazanabilecek misin?',
 [
  beat('Gece Yürüyüşü', 'Tunç seni yalı bahçesinde bekliyor. Elinde emniyetteki olayın bir fotoğrafı var. O geceki saldırganın şirket kartını tanıyor; ancak senin neden orada olduğunu bilmiyor.', 'street'),
  beat('İlk Soru', 'Tunç, Selim’in adını söylemeden devletle bağlantın olup olmadığını soruyor. Doğrudan inkâr edersen yalanın ileride ortaya çıkabilir. Gerçeğin tamamını anlatırsan görev biter.', 'council'),
  beat('Kerem’in Araya Girişi', 'Kerem konuşmayı kesiyor. Tunç’un şüphelerini kişisel mesele sayıyor. İki arkadaş arasındaki gerilim, Ziya’nın aile toplantısına da yansıyacak.', 'office'),
  beat('Selim’in Uyarısı', 'Selim, Tunç’un geçmiş dosyasında senin babanla ilgili bir kayıt bulunduğunu söylüyor. Tunç’un seni araştırması yalnızca kıskançlık değil; kendi ailesiyle ilgili bir sorunun peşinde de olabilir.', 'file')
 ], [
  dialogue('tunc','Ben Kerem’in dostuyum. Onu korumak için sana güvenmemem gerekiyorsa, öyle yaparım.'),
  dialogue('kerem','Tunç, herkesi sınamayı bırak. Bu evde kimsenin geçmişi tertemiz değil.'),
  dialogue('selim','Tunç’u düşman ilan etme. O da babasının dosyasından kaçıyor olabilir.'),
  dialogue('player','Bazen en tehlikeli soru, doğru zamanda sorulandır.')
 ], [
  choice('s1c10_halftruth','Tunç’a olay gecesinin bir bölümünü anlat','Güven kazanma ihtimali artar; görevdeki gizliliğin risk alır.','Tunç, saldırganı daha önce gördüğünü kabul ediyor. O geceki olayın Ziya’ya ulaşan bir uyarı olduğunu düşünüyor.','family','tunc','Tunç’a bir parça gerçek verdin. O da sana kendi korkusunu gösterdi.',cash=0,rep=2,sus=2,family=2,crew=2,team={'bora':1},faction=[0,1,0,0]),
  choice('s1c10_deny','Görevin hakkında konuşmayı reddet','Gizliliği korursun; Tunç’un güveni azalır.','Tunç konuyu kapatıyor ama senin hakkında araştırma yapmayı sürdürüyor. Kerem, arkadaşının davranışından rahatsız.','truth','tunc','Sırrını sakladın. Tunç da kendi sırrını saklamaya devam edecek.',cash=0,rep=0,sus=3,exposure=-1,evidence=1,team={'tunc':-2},faction=[0,0,0,0]),
  choice('s1c10_help','Tunç’un aile dosyasını araştırmayı teklif et','Kendi görevinden uzaklaşırsın; Tunç ile ortak bir sır oluşur.','Tunç babasının eski ortaklarından birinin adını veriyor. Bu isim, kayıp tanığın notundaki hukuk bürosuyla eşleşiyor.','crew','tunc','Tunç’un dosyasına yardım ettin. Şimdi o da senin geçmişini araştırmayı bırakabilir.',cash=-60000,rep=3,evidence=5,underworld=3,crew=3,team={'tunc':5,'ezgi':2},faction=[1,2,0,0])
 ]))

chapters.append(chapter(11, 'Aileye Dokunanlar', 'Karaköy · Aile atölyesi',
 'Beyoğulları ile Demirhan arasındaki hesaplaşma aileye yaklaşıyor. Görevin mi, ailen mi önce gelecek?',
 [
  beat('Kepenk Kırığı', 'Atölyenin kepengi sabah açıldığında kilidinin değiştirildiği görülüyor. İçeride bir şey çalınmamış; masaya yalnızca eski bir fotoğraf bırakılmış.', 'garage'),
  beat('Cem’in Takibi', 'Cem, fotoğrafı kimin bıraktığını öğrenmek için mahallede dolaşmış. Bir araç plakasını hatırlıyor ama annene söylememiş. Ona kızmakla onu korumak arasında kalıyorsun.', 'street'),
  beat('Nesrin’in Kararı', 'Nesrin, aileyi başka şehre göndermeyi reddediyor. Burası babanın evi. Kaçmak istemiyor; fakat senden de her şeyi anlatmanı bekliyor.', 'home'),
  beat('Kerem’in Teklifi', 'Kerem aileyi korumak için kendi güvenlik ekibini gönderebileceğini söylüyor. Bu teklif ailenin korunmasını sağlar; ama seni de Beyoğulları’na daha fazla bağlar.', 'council')
 ], [
  dialogue('cem','Beni çocuk gibi görme. Ben de bu evde yaşıyorum.'),
  dialogue('nesrin','Bir insanı korumak, onun yerine bütün kararları vermek değildir.'),
  dialogue('kerem','Ailene dokunulmasına izin vermem. Ama bu şehirde korumanın bir bedeli var.'),
  dialogue('bora','Ailenin yanındayım. Ama bizi birbirimize düşürmelerine izin verme.')
 ], [
  choice('s1c11_family','Aileni güvenli eve taşı','Ailenin riski azalır; maddi kaynak ve günlük bağlar zorlanır.','Nesrin geçici olarak taşınmayı kabul ediyor. Cem sana kızgın ama güvende. Selim, güvenli evin masrafını dosyaya ekliyor.','family','nesrin','Aileni korumayı seçtin. Ev değişti; aile bağın değişmedi.',cash=-180000,rep=2,sus=-2,family=12,state=2,team={'bora':2},faction=[0,0,0,2]),
  choice('s1c11_kerem','Kerem’in korumasını kabul et','Kısa vadede güvenlik artar; Beyoğulları’na bağımlılık da artar.','Kerem’in adamları atölyeyi koruyor. Cem bundan rahatsız; Ziya ise seni aileye daha yakın görüyor.','crew','kerem','Kerem’in korumasını aldın. Artık o da ailen hakkında söz sahibi olduğunu düşünebilir.',cash=0,rep=4,crew=5,underworld=6,family=-3,team={'bora':-1},faction=[2,5,0,0]),
  choice('s1c11_trace','Fotoğrafı Ezgi’ye ver, mesajın kaynağını bul','Delil kazanırsın; ailedeki endişe bir süre daha sürer.','Ezgi fotoğrafın eski bir güvenlik kamerasından alındığını tespit ediyor. Görüntüdeki kişi Demirhan’ın sağ kolu değil; Ziya’nın eski şoförü.','truth','ezgi','Mesajın kaynağına ulaştın. Ailenin kapısına gelen kişi, evin içini de biliyor.',cash=-35000,rep=3,evidence=8,intel=6,sus=3,team={'ezgi':4},faction=[0,0,0,2])
 ]))

chapters.append(chapter(12, 'Mavi Işıklar', 'Beyoğlu · Eski otel',
 'Savcılık ve emniyet aynı gece harekete geçiyor. Delil zincirini korumakla içerideki kimliğini korumak arasında seçim yap.',
 [
  beat('Baskın Haberi', 'Ezgi, eski otelin arşivinde bulunan belgelerin emniyet tarafından alınacağını haber veriyor. Selim, resmi operasyonun zamanını söylemiyor. Kerem ise otelde aileye ait özel bir evrak bulunduğunu iddia ediyor.', 'press'),
  beat('Savcı Leyla', 'Savcı Leyla Aras, dosyanın yalnızca bir suç örgütü meselesi olmadığını söylüyor. Kazanın ardından mağdur ailelerin tazminatlarının da kaybolduğunu öğrenmiş.', 'court'),
  beat('Yanlış Kapı', 'Otele gittiğinde içeride beklediğin arşiv odası kapalı. Güvenlik görevlisi seni tanıyor ve kimin adına geldiğini soruyor. Selim’in talimatı ile Kerem’in beklentisi birbirine zıt.', 'office'),
  beat('Son Kopya', 'Arşivden çıkmayı başaran tek kopya bir zarfta. Kopyayı teslim edersen diğer dosyalar açılacak; saklarsan aile içindeki güven daha uzun sürebilir.', 'file')
 ], [
  dialogue('leyla','Bir dosya, yalnızca kimin suçlu olduğunu değil; kimin yıllarca susturulduğunu da anlatır.'),
  dialogue('selim','Delili kaybetme. Ama seni de dosyanın içine yazdırma.'),
  dialogue('kerem','Bu evrak ailemin geçmişi. Onu bana vermen gerekiyor.'),
  dialogue('player','Bir kopyayı saklamakla gerçeği saklamak aynı şey değil.')
 ], [
  choice('s1c12_prosecutor','Zarfı Savcı Leyla’ya teslim et','Delil güçlenir; ailede güven krizi yaşanır.','Leyla teslim tutanağı hazırlıyor. Resmi dosya genişliyor. Kerem seni ilk kez doğrudan ihanetle suçluyor.','truth','leyla','Delili resmi kayda soktun. Bundan sonra geri almak mümkün olmayacak.',cash=-20000,rep=5,evidence=14,state=12,sus=6,team={'ezgi':3,'riza':-1},faction=[0,0,0,8]),
  choice('s1c12_kerem','Zarfı Kerem’e teslim et','Aile içinde güven kazanırsın; devlet dosyasının kanıtı zayıflar.','Kerem zarfı alıyor ve sana Ziya’nın geçmişiyle ilgili bir konuşma sözü veriyor. Selim, raporunda eksik sayfa olduğunu belirtiyor.','crew','kerem','Kerem zarfı aldı. Selim ise eksik kalan parçayı unutmayacak.',cash=100000,rep=5,crew=7,underworld=6,evidence=-3,team={'bora':2},faction=[2,6,0,0]),
  choice('s1c12_copy','Önce kopya çıkar, sonra iki tarafın da önüne koy','Riskli ama dengeli bir yol seçersin; şüphe artar.','İki kopya farklı yerlere ulaşıyor. Bu sayede belgenin yok edilmesi zorlaşıyor; fakat kopyayı kimin çıkardığı araştırılacak.','family','riza','İki tarafa da gerçeğin bir bölümünü verdin. Şimdi ikisi de tamamını isteyecek.',cash=-80000,rep=3,sus=8,evidence=7,intel=4,family=2,team={'riza':4},faction=[1,2,0,2])
 ], access={'evidenceAtLeast':12}, side_mission={
  'id':'side_hotel_archive','title':'YAN GÖREV · Arşivdeki son kopya',
  'text':'Resmi delil zinciri eksik. Savcıya ulaşmadan önce arşivdeki tarih damgasını doğrulaman gerekiyor.',
  'artKey':'file','choices':[
   {'title':'Ezgi ile yedek kaydı kurtar','cash':-30000,'evidence':8,'intel':5},
   {'title':'Rıza ile muhasebe defterini eşleştir','cash':-20000,'evidence':6,'cityIntel':5},
   {'title':'Meryem’den hukuki doğrulama iste','cash':-45000,'evidence':7,'state':3,'family':2}
  ]
 }))

chapters.append(chapter(13, 'Ziya’nın Vasiyeti', 'Beykoz · Yalının çalışma odası',
 'Ziya geçmişteki kazanın gerçek sorumlusunu açıklıyor. Kerem’in varisliği ve Tunç’un sadakati aynı anda sınanacak.',
 [
  beat('Kapalı Oda', 'Ziya seni çalışma odasına çağırıyor. Masada eski bir fotoğraf, iki defter ve babanın imzası var. Artık soru, kimin hangi sayfayı değiştirdiği değil; kimin o değişikliği emrettiği.', 'council'),
  beat('Babanın Adı', 'Ziya, babanın kazadan önce bir uyarı yaptığını ama kimsenin onu dinlemediğini söylüyor. Sonrasında aileye borç yazılmış, gerçek zarar başka şirketlerin üzerine bırakılmış.', 'file'),
  beat('Varislik Şartı', 'Kerem, babasının ardından şirketleri devralmak istiyor. Tunç, Kerem’in bu güce hazır olmadığını düşünüyor. Meryem ise vasiyetin bazı maddelerinin geçerli olmadığını söylüyor.', 'office'),
  beat('Ziya’nın İsteği', 'Ziya senden bir karar istiyor: aileyi içeriden toparlamasına yardım mı edeceksin, yoksa ikinci defteri dışarı çıkarıp hesaplaşmayı mı başlatacaksın?', 'home')
 ], [
  dialogue('ziya','Baban o gece sustuğu için değil, konuştuğu için kaybetti. Ben de o günden beri herkesin neyi sakladığını biliyorum.'),
  dialogue('kerem','Bana bırakılan şeyi alacağım. Ama nasıl yöneteceğime ben karar veririm.'),
  dialogue('tunc','Kerem’i korumakla onu tahta çıkarmak aynı şey değil.'),
  dialogue('meryem','Vasiyet bir belge. Ailenin geleceği ise insanların vereceği karardır.')
 ], [
  choice('s1c13_ziya','Ziya’nın gerçeğini dinle ve aile içinde kal','Aile içi güven artar; delili dışarı çıkarmak gecikir.','Ziya, babanın uyarı mektubunun yerini söylüyor. Ailenin geçmişi ilk kez açıkça konuşuluyor.','family','ziya','Ziya’nın itirafını dinledin. Artık onun sırrı senin hafızanda.',cash=0,rep=4,family=10,evidence=5,team={'bora':1},faction=[2,2,0,0]),
  choice('s1c13_kerem','Kerem’in varisliğini destekle','Kerem yükselir; Tunç ile gerilim artabilir.','Kerem şirketlerin başına geçiyor. İlk kararı, Demirhan’la masaya oturmak oluyor.','crew','kerem','Kerem’i destekledin. Onun ilk yönetim kararı seni de bağlayacak.',cash=150000,rep=6,crew=9,underworld=8,sus=4,team={'bora':2,'tunc':-2},faction=[3,7,0,0]),
  choice('s1c13_letter','Uyarı mektubunu delil olarak sakla','Delil artar; Ziya ile açık bir çatışmaya girersin.','Mektup Selim’in dosyasına giriyor. Ziya bunu öğrenince seni aileden uzaklaştırıyor; fakat arşiv artık korunuyor.','truth','selim','Mektubu sakladın. Gerçek artık yalnızca aile içinde değil.',cash=-20000,rep=5,evidence=12,intel=6,state=5,sus=5,team={'ezgi':3},faction=[0,0,0,6]),
  choice('s1c13_tunc','Tunç ile Ziya’nın sakladığı geçmişi araştır','İki arkadaş arasındaki güveni sınarsın.','Tunç, Ziya’nın eski ortağının adını veriyor. Bu isim, Demirhan’ın aileyle bağını açıklayabilir.','crew','tunc','Tunç’la ortak sır paylaştın. Kerem bunu öğrenirse aranız bozulabilir.',cash=-30000,rep=3,crew=4,evidence=5,underworld=3,team={'tunc':6},faction=[1,3,0,0])
 ]))

chapters.append(chapter(14, 'Varisin Arkadaşı', 'Beykoz · Yalı ve şehir dışı toplantı',
 'Kerem ile Tunç arasındaki bağ kopma noktasında. Kimi korursan diğerinin seni karşısına alabileceğini bilmelisin.',
 [
  beat('Boş Sandalye', 'Ziya’nın sandalyesi boş. Kerem artık toplantıları yönetiyor; Tunç ise eski düzenin devam etmesini istiyor. İkisi de senden açık taraf olmanı bekliyor.', 'council'),
  beat('Tunç’un Dosyası', 'Tunç, babasının eski ortaklığını gösteren bir belge bulmuş. Belgeye göre kazanın ardından yapılan ödemelerden biri onun ailesine gitmiş. Bunun nedenini kendisi de bilmiyor.', 'file'),
  beat('Kerem’in Planı', 'Kerem, Demirhan ile yapılacak toplantıya seni de götürmek istiyor. Tunç ise görüşmenin bir tuzak olduğuna inanıyor. Görev için ekip ve şehir nüfuzu yeniden hesaplanmalı.', 'restaurant'),
  beat('Son Uyarı', 'Selim, bu toplantının ardından dosyanın kapanabileceğini söylüyor. Ancak kapanacak olan dosya mı, yoksa senin görevin mi, belli değil.', 'office')
 ], [
  dialogue('tunc','Ben Kerem’in yanında büyüdüm. Ama onun her kararının arkasında durmak zorunda değilim.'),
  dialogue('kerem','Bana güvenmiyorsan söyle. Ama masada iki tarafa birden oynama.'),
  dialogue('selim','Bir dosyanın kapanması, gerçeğin ortaya çıkması demek değildir.'),
  dialogue('player','Birini seçmek kolay. Seçimin bedelini kimin ödeyeceğini bilmek zor.')
 ], [
  choice('s1c14_kerem','Kerem’in yanında toplantıya katıl','Varisle bağ güçlenir; Tunç’un güveni sarsılır.','Toplantıda Demirhan, eski kazanın hesabını kapatmak için bir anlaşma öneriyor. Kerem bunu zafer sayıyor.','crew','kerem','Kerem’in yanında durdun. Tunç bunu kendi başına unutmayacak.',cash=200000,rep=7,crew=8,underworld=8,sus=6,team={'tunc':-6,'bora':2},faction=[4,8,0,0]),
  choice('s1c14_tunc','Tunç’un belgesini Selim’e doğrulat','Delil kazanırsın; Kerem’in sana güveni azalabilir.','Selim belgenin gerçek olduğunu doğruluyor. Tunç’un ailesi de yıllar önce dosyanın mağdurlarından biri olmuş.','truth','selim','Tunç’un şüphesine kulak verdin. Belge onun geçmişini değiştirdi.',cash=-50000,rep=4,evidence=10,intel=6,state=6,team={'tunc':5,'ezgi':2},faction=[0,2,0,5]),
  choice('s1c14_both','İki tarafı aynı masaya çağır','Risk yüksek; uzlaşma ihtimali var.','Kerem ve Tunç ilk kez birbirlerinin önünde konuşuyor. Anlaşma sağlanmıyor ama toplantının zamanını ve yerini birlikte değiştirmeyi kabul ediyorlar.','family','meryem','İki dostu birbirine düşürmedin. Şimdilik.',cash=-90000,rep=3,sus=9,family=3,crew=3,underworld=2,team={'tunc':2,'kerem':2},faction=[1,2,0,1]),
  choice('s1c14_demirhan','Demirhan’ın teklifini dinle, bilgi karşılığında zaman kazan','Rakip grubun içine dair bilgi alırsın; açığa çıkma riski yükselir.','Demirhan sana toplantının gerçek amacını anlatıyor: Beyoğulları’nın elindeki son defteri ele geçirmek. Bu bilgi Selim’in dosyasını tamamlayabilir.','truth','demirhan','Rakibin teklifini dinledin. Bu bilgi sana güç verdi ama seni görünür kıldı.',cash=100000,rep=2,sus=12,evidence=5,intel=5,underworld=4,exposure=8,team={'ezgi':1},faction=[3,4,0,0])
 ]))

chapters.append(chapter(15, 'Son Masa', 'İstanbul · Liman ve adliye',
 'Son defter bulundu. Aileni, ekibini ve gerçeği aynı anda korumak mümkün olmayabilir. Sezonun son kararını ver.',
 [
  beat('Son Defter', 'Liman kayıtlarının son sayfası, kazanın gerçek sorumluluğunu ve sonrasında kurulan para akışını gösteriyor. Üzerinde Ziya’nın imzası yok; fakat onun onayladığı bir şirketin mührü var.', 'file'),
  beat('Üç Telefon', 'Selim, Savcı Leyla ve Kerem aynı gece arıyor. Biri belgeyi resmi kayda almak, biri aileyi korumak, diğeri ise şirketlerin kontrolünü sürdürmek istiyor.', 'office'),
  beat('Bora’nın Dönüşü', 'Bora göreve dönmek istiyor. Yaralanması tamamen geçmedi. Ona kararını kendisinin vermesi gerektiğini söylüyorsun. Ekibin kalan üyeleri de son toplantı için hazır.', 'garage'),
  beat('Masadaki Son Yer', 'Limanın toplantı salonunda Ziya’nın eski ortakları, Kerem, Tunç ve Demirhan bir araya geliyor. Dışarıda polis araçları bekliyor. İçeride kimse ilk konuşan olmak istemiyor.', 'council')
 ], [
  dialogue('selim','Bu dosyayı bugün bitirebiliriz. Ama senin hayatın dosya kapandığında bitmeyecek.'),
  dialogue('leyla','Gerçeği açıklamak tek başına yetmez. Mağdurların hakkı da yerini bulmalı.'),
  dialogue('kerem','Aileyi yıkarsan geriye sadece bir dosya kalır.'),
  dialogue('bora','Ne karar verirsen ver, bu kez kimin yanında durduğunu açıkça söyle.'),
 ], [
  choice('s1c15_state','Defteri savcılığa teslim et, ailen için hukuki koruma iste','Delil ve devlet erişimi yüksekse en temiz sonuç açılır; aile bağları zorlanabilir.','Savcı Leyla dosyayı resmi kayda alıyor. Mağdur aileler için yeni soruşturma açılıyor. Kerem’in yönetimi sona eriyor; Tunç ifade vermeyi kabul ediyor. Ailenin borcu hukuki yolla çözülebilecek hale geliyor.','truth','leyla','Gerçeği masanın üzerine koydun. Bundan sonra herkes kendi sözünün arkasında duracak.',cash=-100000,rep=10,evidence=15,state=12,intel=5,sus=2,family=2,team={'ezgi':5,'riza':3},faction=[0,0,0,10],flags=['ending_state_route']),
  choice('s1c15_kerem','Kerem ile yeni düzen kur, defterin bir kopyasını sakla','Ekip ve bölge nüfuzu yüksekse aile içinde iktidar kazanırsın; riskli bir gelecek açılır.','Kerem yeni düzenin başına geçiyor. Eski yöntemleri sürdürmeme sözü veriyor; ama elindeki kopya, devletin dosyasını tamamen kapatmıyor. Sen artık ailenin iç halkasındasın.', 'crew','kerem','Kerem’in yanında kaldın. Güç kazandın; ama bu gücün hesabı ileride sorulacak.',cash=500000,rep=12,crew=12,underworld=12,evidence=3,sus=10,team={'bora':4,'tunc':-2},faction=[5,10,0,0],flags=['ending_underworld_route']),
  choice('s1c15_dual','İki kopyayı iki tarafa da ver, kendini koruma altına al','Dengeli ilişki ve yeterli delille çift taraflı final açılır; herkes sana şüpheyle bakar.','Savcı resmi kopyayı alıyor; Kerem ise ailenin elinde kalan belgeyi görüyor. Senin rolün tam olarak açığa çıkmıyor. Selim görevini uzatıyor: dosyanın son halkası henüz bulunmadı.', 'family','selim','İki tarafı da tamamen kazanmadın. Ama iki taraf da seni oyunda tutmak zorunda.',cash=-50000,rep=7,evidence=8,intel=6,state=5,underworld=4,family=4,sus=8,team={'ezgi':3,'bora':2},faction=[2,3,0,4],flags=['ending_double_route'])
 ]))

# Exactly 15 episodes, 68 distinct scene beats, 47 consequential decisions.
assert len(chapters) == 15
assert sum(len(c['beats']) for c in chapters) == 68
assert sum(len(c['choices']) for c in chapters) == 49
for c in chapters:
    assert len(c['beats']) in (4,5)
    assert len(c['dialogue']) == len(c['beats'])
    for ch in c['choices']:
        assert ch.get('effects') and ch.get('delayedEcho') and ch.get('outcome')

route['chapters'] = chapters
route['endings'] = [
    {'id':'s1_state_truth','title':'DOSYA AÇILDI · DEVLETİN GÖLGESİ','when':'truth',
     'text':'Son defter resmi kayda girdi. Kazanın mağdurları için yeni soruşturma açıldı; şirketlerin ve devlet bağlantılarının izleri ortaya çıktı. Ailenin borcu bir gecede silinmedi ama artık tehdit değil, hukuki bir mesele. Kerem’in yolu ayrıldı. Selim ise dosyanın son halkasının başka bir şehirde olduğunu söylüyor. Sezon 2: Kayıt Dışı.'},
    {'id':'s1_underworld_legacy','title':'YENİ DÜZEN · BEYOĞULLARI’NIN İÇİNDE','when':'crew',
     'text':'Kerem’in yanında kaldın ve aile içindeki yeni düzenin kurulmasına yardım ettin. Eski yöntemlerin hepsini değiştiremedin; ama ekibine ve şehre karşı sorumluluk aldın. Devlet dosyası kapanmadı. Tunç’un sadakati ise kırılgan. Sezon 2: Varisin Gölgesi.'},
    {'id':'s1_double_agent','title':'İKİ HAYAT · AÇIKTA KALAN HESAP','when':'balanced',
     'text':'Defterin iki kopyası iki tarafa ulaştı. Kimse sana tamamen güvenmiyor; bu yüzden herkes seni kendi yanında tutmak istiyor. Ailen korunuyor, fakat Selim görevin bitmediğini söylüyor. Sezon 2: Çift Taraflı.'}
]
route['futureSeasons'] = [
 {'season':2,'title':'Kayıt Dışı','chapters':15,'arc':'İlk sezonun ortaya çıkardığı şirket ve ihale ağı genişler. Kerem’in yönetimi, Tunç’un aile dosyası, Selim’in kurumdaki rakipleri ve yeni bir bölgesel güç aynı anda çatışır. Oyuncunun ilk sezon finali ikinci sezonun başlangıç ilişkilerini belirler. Sezon finalinde oyuncu ya ağı açığa çıkarır, ya yeni düzeni yönetir ya da iki taraf arasında sıkışır.'},
 {'season':3,'title':'Son Mühür','chapters':15,'arc':'Üçüncü sezonda eski liman kazasının gerçek planlayıcısı ve kayıp defterin asıl sahibi ortaya çıkar. Oyuncunun ailesi, ekibi ve şehir üzerindeki etkisi son kez sınanır. Final; devlet koruması altında yeni hayat, yeraltında yeni liderlik veya her iki tarafın da çöktüğü trajik son arasında belirlenir.'}
]
route['artDirection'] = {
 'street':'art/street.svg','police':'art/press.svg','press':'art/press.svg','court':'art/court.svg','office':'art/office.svg',
 'council':'art/council.svg','home':'art/home.svg','garage':'art/garage.svg','restaurant':'art/restaurant.svg',
 'city':'art/city.svg','file':'art/intel-informant-handoff.webp','intel-leak':'art/intel-leak-car.webp'
}
route['seasonChapterCount'] = 15
route['storyVersion'] = 3
pack['seasonChapterCount'] = 15
pack['storyVersion'] = 3
path.write_text(json.dumps(pack, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(json.dumps({
 'chapters':len(chapters),'scenes':sum(len(c['beats']) for c in chapters),
 'choices':sum(len(c['choices']) for c in chapters),
 'openingScenes':len(route['openingEvent']['scenes']),'openingChoices':len(route['openingEvent']['choices']),
 'openingRejectEnding':route['openingEvent']['refusalEnding']['id'],
 'futureSeasons':[s['title'] for s in route['futureSeasons']]
},ensure_ascii=False))