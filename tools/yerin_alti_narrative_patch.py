from __future__ import annotations
import json, sys
from pathlib import Path

path = Path(sys.argv[1])
pack = json.loads(path.read_text(encoding='utf-8'))
route = pack['routes']['underworld']
assert len(route['chapters']) == 15

route['openingEvent'] = {
  'title': '02:17 — Şehre Düşen Sızıntı',
  'subtitle': 'Karakterini oluşturduktan birkaç dakika sonra, kimsenin beklemediği bir dosya sana ulaşıyor.',
  'scenes': [
    {
      'title': 'Bilinmeyen Kaynak',
      'location': 'Karaköy · Kapalı otopark · 02:17',
      'text': 'Telefonun bir kez titriyor. Kayıtlı olmayan bir numaradan tek kullanımlık bağlantı geliyor. Dosyada liman sevkiyatına ait iki ayrı kayıt, gece çekilmiş bir araç fotoğrafı ve babanın yıllar önce imzaladığı evrakla aynı mühür var. Mesaj kısa: “Bu kayıtlar kaybolmadan önce doğru kişiye ulaşmalı. Sana neden gönderildiğini henüz bilmiyorsun.”',
      'speaker': 'BİLİNMEYEN KAYNAK',
      'line': 'Dosyayı açtığında artık yalnızca bir borcun peşinde değilsin. Birileri seni bu hesabın içine çekiyor.'
    },
    {
      'title': 'İkinci Zarf',
      'location': 'Liman · Arka otopark · 02:31',
      'text': 'Bağlantı kesilmeden önce yeni bir fotoğraf düşüyor: liman idare binasının arka kapısında bir teslimat. Görüntüdeki dosya numarası ilk belgedeki numarayla aynı. Ezgi, dosyanın değiştirilmiş olabileceğini söylüyor. Sarp ise bu bilginin dışarı sızmasının tesadüf olmadığını düşünüyor. Bir taraf senden gerçeği bulmanı, başka bir taraf ise dosyayı kimin gönderdiğini öğrenmeni istiyor.',
      'speaker': 'EZGİ YALÇIN',
      'line': 'Bu bilgi gerçek olabilir. Ama kimin işine yaradığını bulmadan bir adım bile atmayalım.'
    }
  ],
  'choices': [
    {
      'id': 'opening_intel', 'title': 'Dosyayı Ezgi’ye ver, istihbarat ağından doğrulat',
      'detail': 'Kaynağın izini sürersin. Daha fazla bilgi kazanırsın; sızıntının seni de izlediğini unutma.',
      'approach': 'intelligence',
      'outcome': 'Ezgi bağlantıyı izole ediyor ve dosyayı üç ayrı kayıttan doğrulamaya başlıyor. İlk eşleşme, liman sevkiyatının resmi kayıtlardan silindiğini gösteriyor. Artık bir muhbir hattın var; fakat kaynağın senin de dosyayı açtığını biliyor.',
      'effects': {'intelligenceNetwork': 22, 'intelTrust': 14, 'evidence': 2, 'exposure': 7, 'cash': -100000, 'suspicion': 5, 'reputation': 2, 'familyTrust': 0, 'crewInfluence': 0, 'underworldAccess': 0, 'stateAccess': 0, 'teamTrust': {'ezgi': 8}, 'faction': [0, 0, 0, 4]},
      'memoryLine': 'Önce bilgiyi doğruladın. Artık senden gelen hiçbir dosyayı kaynaksız kabul etmeyeceğim.',
      'finaleTags': ['intelligence', 'evidence']
    },
    {
      'id': 'opening_underworld', 'title': 'Sarp’la buluş, liman çevresindeki yeraltı bağlantısını kullan',
      'detail': 'Limanın kapısını açarsın. Ekibin nüfuzu artar; borç ve şüphe de büyüyebilir.',
      'approach': 'underworld',
      'outcome': 'Sarp dosyadaki mührü tanıyor. Seni limana sokabilecek bir bağlantı buluyor, ancak bu yardım karşılıksız değil. Liman çevresinde adın duyulmaya başlıyor. Dosyanın bir kopyası artık senin elinde; diğer kopyanın kimde olduğu belirsiz.',
      'effects': {'intelligenceNetwork': 5, 'intelTrust': 2, 'evidence': 1, 'exposure': 8, 'cash': 0, 'suspicion': 7, 'reputation': 3, 'familyTrust': -1, 'crewInfluence': 12, 'underworldAccess': 22, 'stateAccess': 0, 'debt': 250000, 'teamTrust': {'bora': 7}, 'faction': [7, 9, 0, 0]},
      'memoryLine': 'Limanın kapısını benimle açtın. Bu şehrin bazı kapıları bir kez açılınca kapanmaz.',
      'finaleTags': ['underworld', 'crew']
    },
    {
      'id': 'opening_state', 'title': 'Dosyayı Komiser Selim’e ulaştır, resmi kayıtla karşılaştır',
      'detail': 'Devlet tarafında bir kapı aralarsın. Delil güçlenir; yeraltı bağlantıları sana mesafe koyabilir.',
      'approach': 'state',
      'outcome': 'Komiser Selim dosyanın bir bölümünü tanıyor ama kaynağı açıklamıyor. Resmi kayıt numarasını doğruluyor ve sana yazılı bir teslim tutanağı veriyor. Devletle temas kurdun; bu, yeraltındaki herkesin seni aynı gözle görmeyeceği anlamına geliyor.',
      'effects': {'intelligenceNetwork': 7, 'intelTrust': 3, 'evidence': 3, 'exposure': -4, 'cash': -50000, 'suspicion': -5, 'reputation': 3, 'familyTrust': 0, 'crewInfluence': -2, 'underworldAccess': 0, 'stateAccess': 22, 'teamTrust': {'riza': 6, 'bora': -2}, 'faction': [0, 0, 0, 12]},
      'memoryLine': 'Dosyayı resmi kayda soktun. Bunun seni koruyacağını mı, görünür kılacağını mı zaman gösterecek.',
      'finaleTags': ['state', 'evidence']
    },
    {
      'id': 'opening_family', 'title': 'Önce annen ve Cem’le konuş, aileyi hazırlıksız bırakma',
      'detail': 'Ailenin güvenini korursun. Bilginin kaynağını çözmek daha yavaş ilerler.',
      'approach': 'family',
      'outcome': 'Nesrin dosyadaki mührü görünce susuyor. Cem, babanın eski evraklarında aynı işareti gördüğünü söylüyor. Aile artık gerçeğin bir parçasını biliyor. Bu yol daha yavaş, fakat kararları tek başına taşımayacaksın.',
      'effects': {'intelligenceNetwork': 2, 'intelTrust': 0, 'evidence': 1, 'exposure': -2, 'cash': -50000, 'suspicion': -2, 'reputation': 1, 'familyTrust': 20, 'crewInfluence': 0, 'underworldAccess': 0, 'stateAccess': 0, 'teamTrust': {'bora': 1}, 'faction': [0, 0, 0, 0]},
      'memoryLine': 'Bizi dışarıda bırakmadın. Bundan sonra evle ilgili kararları birlikte vereceğiz.',
      'finaleTags': ['family', 'trust']
    }
  ]
}

# Bring the first chapter's figures into the same economy as the starting wallet.
ch1 = route['chapters'][0]
for choice in ch1['choices']:
    if choice['id'] == 'uw01_accept_advance':
        choice['detail'] = '4.500.000 TL avans alırsın; kayıtlı borç 6.000.000 TL artar. Liman ekibinin kapısı açılır, ailenin üzerindeki baskı büyür.'
        choice['effects'] = {'cash': 4500000, 'debt': 6000000, 'crewInfluence': 6, 'underworldAccess': 8, 'suspicion': 6, 'reputation': 1, 'teamTrust': {'bora': 3}, 'faction': [4, 5, 0, 0]}
    elif choice['id'] == 'uw01_refuse_advance':
        choice['detail'] = 'Yeni avans almazsın. Sarp’ın güveni düşer; aile içindeki güven artar ama liman ekibinin koruması açılmaz.'
        choice['effects'] = {'cash': 0, 'familyTrust': 5, 'crewInfluence': -2, 'underworldAccess': -2, 'suspicion': -1, 'reputation': 1, 'teamTrust': {'bora': -4}, 'faction': [0, -3, 0, 0]}
    elif choice['id'] == 'uw01_demand_account':
        choice['detail'] = 'Nakit almazsın. Eski sayfalardan güçlü bir delil çıkarırsın; Sarp bunu meydan okuma sayabilir.'
        choice['effects'] = {'cash': -100000, 'evidence': 10, 'intelligenceNetwork': 3, 'suspicion': 4, 'reputation': 2, 'teamTrust': {'ezgi': 4}, 'faction': [0, 0, 0, 1]}

# Give every authored decision a persistent system effect, not merely a text change.
for chapter in route['chapters']:
    for choice in chapter['choices']:
        if 'effects' not in choice:
            approach = choice.get('storyApproach', 'family')
            if approach == 'family':
                effects = {'cash': -50000, 'familyTrust': 5, 'crewInfluence': -1, 'suspicion': -1, 'reputation': 1, 'teamTrust': {'bora': 1}, 'faction': [0, 0, 0, 0]}
            elif approach == 'crew':
                effects = {'cash': 120000, 'crewInfluence': 5, 'underworldAccess': 3, 'suspicion': 3, 'reputation': 1, 'teamTrust': {'bora': 2}, 'faction': [2, 3, 0, 0]}
            else:
                effects = {'cash': -80000, 'evidence': 7, 'intelligenceNetwork': 2, 'suspicion': 2, 'reputation': 2, 'teamTrust': {'ezgi': 2}, 'faction': [0, 0, 0, 1]}
            choice['effects'] = effects
        choice.setdefault('memoryLine', choice.get('delayedEcho', {}).get('line', 'Bu karar ileride yeniden hatırlanacak.'))
        choice.setdefault('finaleTags', [choice.get('storyApproach', 'family')])
        choice.setdefault('setFlags', [choice['id']])

path.write_text(json.dumps(pack, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f'Narrative patch OK: opening event {len(route["openingEvent"]["scenes"])} scenes / {len(route["openingEvent"]["choices"])} routes; chapter 1 economy aligned; {sum(len(c["choices"]) for c in route["chapters"])} choices now have linked effects.')