import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://twohwcjhqbuwixcuskou.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_PfqnvpX8ZaVl_qGfAG2xtw_WS7_8Ozs';
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const app = document.querySelector('#app');

const LEVELS = [
  { slug: 'kolay', title: 'Kolay', subtitle: 'Küçük tercihler ve günlük hayat', count: '5 soru', intro: 'Küçük tercihler, günlük alışkanlıklar ve seni iyi hissettiren şeyler.' },
  { slug: 'orta', title: 'Orta', subtitle: 'Duygular ve ilişkiler', count: '5 soru', intro: 'İnsanlarla kurduğun bağları, güveni ve zor anlarda verdiğin tepkileri düşün.' },
  { slug: 'zor', title: 'Zor', subtitle: 'Derin karakter testi', count: '10 soru', intro: 'İkilemler, geçmişin izleri ve ilişkiler üzerine daha derin bir test.' }
];

const TAG_NOTES = {
  'dinginlik': 'Sakinlik ve kendi ritmini korumak senin için önemli olabilir.',
  'merak': 'Yeni şeyler keşfetmek ve hayatına hareket katmak sana iyi geliyor olabilir.',
  'bağ kurma': 'İnsanlarla gerçek bir bağ kurmak cevaplarında öne çıkıyor.',
  'içe dönüklük': 'Kendi alanında kalıp düşüncelerini toparlamaya ihtiyaç duyabiliyorsun.',
  'duygusal ifade': 'Duygularını kişisel yollarla ifade etmek sana iyi geliyor olabilir.',
  'kişisel alan': 'Yalnız kalabilmek ve kendine ait bir alanın olması senin için değerli görünüyor.',
  'denge': 'Hareket etmek ve zihnini tazelemek senin için denge sağlayan şeylerden biri olabilir.',
  'dürüstlük': 'İnsanlarda açıklık ve samimiyet aradığın anlaşılıyor.',
  'neşe': 'Mizah ve birlikte gülebilmek ilişkilerinde önemli bir yer tutuyor olabilir.',
  'şefkat': 'Nezaket ve ince düşünce senin için güçlü bir değer gibi görünüyor.',
  'kararlılık': 'Kendinden emin ve tutarlı duruşlara önem veriyor olabilirsin.',
  'sosyallik': 'Enerjini insanlarla bir aradayken topladığın zamanlar olabilir.',
  'yakınlık': 'Kalabalıktan çok samimi ve güvenli bağlara değer veriyor olabilirsin.',
  'emek': 'Birine değer vermeyi zaman ayırmak ve yanında olmakla gösteriyorsun.',
  'ifade': 'Duyguların sözlerle paylaşılması senin için anlam taşıyor.',
  'destek': 'Sevdiğin insanlara yardımcı olmak senin yakınlık kurma yollarından biri.',
  'dikkat': 'Küçük ayrıntıları hatırlamak ve önemsemek senin için değerli.',
  'açık iletişim': 'Kırgınlıkları konuşarak çözmeye eğilimli görünüyorsun.',
  'alan ihtiyacı': 'Yoğun duygularda önce kendine zaman tanımak sana iyi gelebilir.',
  'duyguyu saklama': 'Bazı duyguları hemen paylaşmak yerine içinde tartmayı seçiyor olabilirsin.',
  'karşılıklılık': 'İlişkilerde karşılıklı çabayı ve adım atılmasını önemsiyorsun.',
  'güven ihtiyacı': 'Güven duygusu ilişkilerinde temel bir yere sahip görünüyor.',
  'bağlılık': 'Sözünde durmak ve bağlılık senin için önemli değerler olabilir.',
  'empati': 'Anlaşılmak ve karşılıklı anlayış senin için güçlü bir ihtiyaç gibi duruyor.',
  'bağımsızlık': 'Yakın ilişkilerde bile kendi alanını korumayı önemsiyorsun.',
  'çözüm odaklılık': 'Belirsizliği uzatmak yerine sorunları konuşup çözmeye yatkınsın.',
  'duygusal denge': 'Konuşmadan önce sakinleşmek ve düşünmek senin için işe yarıyor olabilir.',
  'onarım ihtiyacı': 'Kırılan bağların özür ve telafiyle onarılmasını önemsiyorsun.',
  'eylem beklentisi': 'Sözlerden çok davranışların değişmesine dikkat ediyor olabilirsin.'
};

const PROFILE_TRAITS = {
  guven: {
    title: 'Güvenmeden Açılmayan',
    opening: 'herkese hemen kapılarını açmıyorsun. Birine gerçekten yaklaşman için sözlerden çok tutarlı davranışlar görmen gerekiyor.',
    relationship: 'İlişkilerde samimiyet ve güven arıyorsun. Küçük bir tutarsızlık bile aklında soru işareti bırakabilir.',
    strength: 'İnsanları ve davranışları dikkatle gözlemlemen; kolay etkilenmemen.',
    watch: 'Kendini korumak için duvarlarını fazla yükseltirsen, iyi niyetli insanlara da yaklaşmak zorlaşabilir.',
    support: 'Senin için güven, bir ilişkinin süsü değil temelidir.'
  },
  merhamet: {
    title: 'Kalbi Kolay Vazgeçmeyen',
    opening: 'insanların hatalarının arkasındaki nedenleri anlamaya çalışıyorsun. Kırıldığında bile karşındakinin hikâyesini düşünmen mümkün.',
    relationship: 'Sevdiğin insanlara ikinci şans verebilirsin; bağları hemen gözden çıkarmak sana kolay gelmez.',
    strength: 'Empati kurman ve insanlara değişme alanı tanıman.',
    watch: 'Anlayış göstermek, sürekli incinmeyi kabul etmek anlamına gelmez. Kendi ihtiyacını da hesaba kat.',
    support: 'Şefkatin güçlü; onu kendine de göstermeyi unutma.'
  },
  sinir: {
    title: 'Sevse de Sınır Çizebilen',
    opening: 'birini önemsemekle kendinden vazgeçmenin aynı şey olmadığını biliyorsun. Kırıldığın yerde bir noktadan sonra kendini korumayı seçiyorsun.',
    relationship: 'Karşılıklı saygı ve emek senin için önemli. Tek taraflı yük taşımak istemiyorsun.',
    strength: 'Neye razı olup olmayacağını zamanla daha net görebilmen.',
    watch: 'Sınır koyarken duygularını tamamen kapatmak yerine neye kırıldığını anlatmak bazen daha iyi sonuç verir.',
    support: 'Kendine verdiğin değer, kurduğun bağların niteliğini belirliyor.'
  },
  umut: {
    title: 'Yeniden Başlayabilen',
    opening: 'önünde belirsizlik olsa da ihtimalleri tamamen kapatmıyorsun. İçinde, bazı şeylerin daha iyi olabileceğine dair bir taraf var.',
    relationship: 'İlişkilerde gelişime ve yeni başlangıçlara alan açıyorsun; geçmişin geleceği bütünüyle belirlemesini istemiyorsun.',
    strength: 'Zor deneyimlerden sonra yeniden deneme cesaretin.',
    watch: 'Umut ederken gerçekleri ve karşındaki kişinin bugünkü davranışlarını da gör.',
    support: 'Yeni bir sayfa açmak güzel; bu kez kendi ihtiyaçlarını da yanında götür.'
  },
  baglilik: {
    title: 'Bağ Kurduğunda Sahiplenen',
    opening: 'önemsediğin insanları hayatının kenarında tutmuyorsun. Bir bağ kurduğunda emek vermeyi ve yanında durmayı önemsiyorsun.',
    relationship: 'Sadakat ve birlikte mücadele etmek senin için kıymetli. Kolay vazgeçmek yerine çözüm arayabilirsin.',
    strength: 'İnsanlara bağlılık ve zor zamanlarda destek olma isteğin.',
    watch: 'Birine bağlı olmak, onun bütün yükünü tek başına taşımak demek değildir.',
    support: 'Sadakatin güzel; karşılıklı olduğundan emin ol.'
  },
  ozgurluk: {
    title: 'Kendi Yolunu Çizen',
    opening: 'yakınlık kurarken bile kendi kararlarını verebilmek istiyorsun. Sevginin, kişiliğini ve hayallerini küçültmemesi gerektiğine inanıyorsun.',
    relationship: 'Sana alan tanıyan, seçimlerine saygı duyan insanlarla daha rahat hissedebilirsin.',
    strength: 'Bağımsız düşünmen ve kendi sorumluluğunu üstlenmen.',
    watch: 'Bazen destek istemek özgürlüğünü kaybetmek değil, hayatı paylaşmaktır.',
    support: 'Kendi yolunu seçerken yanında yürümek isteyenlere de yer açabilirsin.'
  },
  yuzlesme: {
    title: 'Konuşmadan Geçemeyen',
    opening: 'yarım kalmış meselelerin insanın içinde büyüdüğünü düşünüyorsun. Zor olsa bile konuşup netleşmeyi tercih edebiliyorsun.',
    relationship: 'Açık iletişim senin için önemli. Sorunları yok saymak yerine anlamaya ve çözmeye çalışırsın.',
    strength: 'Rahatsız edici konularla yüzleşebilmen.',
    watch: 'Her mesele hemen çözülemez; bazen doğru zamanı beklemek de sağlıklı bir seçimdir.',
    support: 'Netlik arayışın güçlü; kendine de düşünmek için zaman tanı.'
  },
  duyguyu_saklama: {
    title: 'Dışarıdan Sakin, İçeride Derin',
    opening: 'her duygunu herkesle paylaşmıyorsun. Özellikle kaybetmekten korktuğun konularda önce kendi içinde tartmayı seçiyorsun.',
    relationship: 'Güven oluştuğunda açılman kolaylaşabilir; baskı altında hissettiğinde geri çekilebilirsin.',
    strength: 'Duygularını gözlemleyip acele karar vermemeye çalışman.',
    watch: 'Sürekli güçlü görünmek zorunda değilsin. Duygunu paylaşmak yük olmak değildir.',
    support: 'Seni anlayacak kişilere kendini biraz daha gösterme hakkın var.'
  },
  anlasilma: {
    title: 'Görülmek ve Anlaşılmak İsteyen',
    opening: 'sadece dinlenmek değil, gerçekten anlaşılmak istiyorsun. Söylediklerinin arkasındaki duygunun fark edilmesi senin için önemli.',
    relationship: 'Yüzeysel iletişim bir süre sonra seni yorabilir. Dikkat, merak ve içtenlik ararsın.',
    strength: 'İlişkilerde duygusal derinliğe ve karşılıklı anlayışa değer vermen.',
    watch: 'Karşındaki insanın seni her zaman kendiliğinden anlamasını beklemek yerine ihtiyacını açıkça söyle.',
    support: 'Anlaşılma ihtiyacın gerçek; bunu istemekten çekinme.'
  },
  adalet: {
    title: 'Haksızlığa Sessiz Kalamayan',
    opening: 'bir olayın yalnızca sonucuna değil, nasıl yaşandığına da bakıyorsun. Adil davranılmak ve karar hakkına sahip olmak senin için önemli.',
    relationship: 'Açıklık ve eşitlik beklersin. Çifte standartlar güvenini zedeleyebilir.',
    strength: 'İlkelere bağlı kalman ve haksızlığı fark edebilmen.',
    watch: 'Her anlaşmazlığı kazanılması gereken bir mücadeleye çevirmemeye dikkat et.',
    support: 'Haklı olmanın yanında huzurunu da korumaya değer.'
  },
  bag_kurma: {
    title: 'Derin Bağların İnsanısın',
    opening: 'kalabalıktan çok anlamlı yakınlıklara önem veriyorsun. Birlikte yaşanan küçük şeylerin ve hatırlanmanın kıymetini biliyorsun.',
    relationship: 'Yakınlık, paylaşım ve duygusal emek ararsın. İlişkinin sadece adı değil, içi de dolu olsun istersin.',
    strength: 'İnsanlarla içten bağ kurabilmen ve ilişkileri önemsemen.',
    watch: 'Bir bağın sürmesi için gereken emeğin tamamını tek başına üstlenme.',
    support: 'Sana iyi gelen şey, sayıca çok insan değil; yanında gerçek olanlar.'
  },
  cesaret: {
    title: 'İhtimallerin Peşinden Giden',
    opening: 'konfor alanının dışına çıkmanın bazen gerekli olduğunu biliyorsun. İçinde kalan bir hayalin peşinden gitmek sana anlam verebilir.',
    relationship: 'Dürüstlük ve birlikte gelişmek istersin; seni olduğun yerde tutan ilişkilerde zorlanabilirsin.',
    strength: 'Belirsizliğe rağmen adım atabilmen.',
    watch: 'Cesaret, düşünmeden atlamak değil; riskleri görüp bilinçli seçim yapmaktır.',
    support: 'Kendine bir şans vermek için her şeyin kusursuz olmasını bekleme.'
  },
  sorumluluk: {
    title: 'Sonuçları Hesaba Katan',
    opening: 'kararlarının yalnızca seni değil, çevrendekileri de etkilediğini düşünüyorsun. Bir adım atmadan önce sonuçları tartman doğal.',
    relationship: 'Güvenilirlik ve sözünün arkasında durmak senin için kıymetli.',
    strength: 'Sorumluluk duygun ve uzun vadeyi düşünebilmen.',
    watch: 'Herkesin yükünü üstlenirsen kendi isteklerini sürekli erteleyebilirsin.',
    support: 'Sorumlulukların kadar kendi hayallerin de önemli.'
  },
  geri_cekilme: {
    title: 'Önce İçinde Çözen',
    opening: 'zorlandığında hemen tepki vermek yerine geri çekilip düşünmeyi seçiyorsun. Duygularını anlamlandırmak için zamana ihtiyaç duyabilirsin.',
    relationship: 'Tartışma anında sessizlik sana güvenli gelebilir; ancak karşı taraf bunu uzaklaşma olarak algılayabilir.',
    strength: 'Kendini gözlemleyebilmen ve ani tepkilerden kaçınman.',
    watch: 'Biraz zaman istiyorsan bunu söylemek, sessizce kaybolmaktan daha açıklayıcı olabilir.',
    support: 'Kendine alan tanı; ama seni önemseyenleri belirsizlikte bırakma.'
  },
  kontrol: {
    title: 'Belirsizlikte Güvence Arayan',
    opening: 'yaşananlardan ders çıkarmaya ve tekrar aynı duruma düşmemeye çalışıyorsun. Belirsizliği azaltmak sana güven verebilir.',
    relationship: 'Tutarlılık ve öngörülebilirlik ararsın; sürprizler her zaman kolay gelmeyebilir.',
    strength: 'Önlem alman ve ayrıntıları fark etmen.',
    watch: 'Hayatın her ayrıntısını kontrol etmek mümkün değil; bazen akışa da yer açmak gerekir.',
    support: 'Her şeyi önceden çözmek zorunda değilsin.'
  },
  durustluk: {
    title: 'Vicdanını Önde Tutan',
    opening: 'kimsenin görmediği yerde bile kendi doğrularınla baş başa kaldığını biliyorsun. İç huzuru ve dürüstlük senin kararlarında belirleyici olabilir.',
    relationship: 'Açık sözlülük ve güven beklersin; saklanan gerçekler seni derinden etkileyebilir.',
    strength: 'Hatanı kabul etme ve doğru olanı yapma isteğin.',
    watch: 'Kendine karşı da adil ol; sorumluluk almak kendini sürekli suçlamak değildir.',
    support: 'Dürüstlük, kendine de şefkat gösterebildiğinde daha sağlam bir değere dönüşür.'
  },
  kendini_koruma: {
    title: 'Kendini Korumayı Önceliklendiren',
    opening: 'her gerçeği herkesle paylaşmak zorunda olmadığını düşünüyorsun. Bazen kendi güvenliğini ve huzurunu öne alıyorsun.',
    relationship: 'Sana güvenli hissettiren ve sınırlarına saygı duyan insanlarla daha rahat açılırsın.',
    strength: 'Kendini tehlikeye atabilecek durumları fark etmeye çalışman.',
    watch: 'Korunmak adına her şeyi içine kapatmak, ihtiyacın olan desteğe ulaşmanı zorlaştırabilir.',
    support: 'Güvende olmak kadar, güvenli bir bağ kurabilmek de mümkün.'
  },
  karsilik: {
    title: 'Emeğin Karşılığını Önemseyen',
    opening: 'ilişkilerin tek kişinin çabasıyla yürümemesi gerektiğini düşünüyorsun. Verdiğin emeğin görülmesi ve karşılık bulması önemli.',
    relationship: 'Karşılıklı ilgi ve özen beklersin; sürekli veren taraf olmak istemezsin.',
    strength: 'İlişkide dengeyi fark edebilmen.',
    watch: 'Bazen insanların sevgiyi gösterme biçimleri farklı olabilir; ihtiyacını açıkça konuşmak işe yarayabilir.',
    support: 'Karşılıklılık istemek bencillik değildir.'
  },
  denge: {
    title: 'Dengeyi Arayan',
    opening: 'duygularını ve sorumluluklarını birlikte tartmaya çalışıyorsun. Tek bir uçta kalmak yerine sürdürülebilir bir yol arıyorsun.',
    relationship: 'Yakınlık ile kişisel alanın, hayaller ile sorumlulukların birlikte var olmasını istersin.',
    strength: 'Birden fazla tarafı görebilmen ve ortak çözüm araman.',
    watch: 'Herkesi memnun etmeye çalışırken kendi kararını ertelememeye dikkat et.',
    support: 'Denge, kendi sesini kısmak değil; ihtiyaçlara adil yer açmaktır.'
  },
  kendi_deger: {
    title: 'Kendi Değerini Hatırlayan',
    opening: 'hayatının sorumluluğunu başkasına bırakmak istemiyorsun. Kendi ayakların üzerinde durmak ve kendine saygını korumak senin için önemli.',
    relationship: 'Seni küçültmeyen, kararlarına ve emeğine saygı duyan ilişkilerde gelişirsin.',
    strength: 'Özsaygı ve bağımsızlık isteğin.',
    watch: 'Güçlü olmak, hiçbir zaman yardım istememek zorunda olduğun anlamına gelmez.',
    support: 'Bağımsızlığın kadar dayanışmaya da izin verebilirsin.'
  }
};

const TEXT_THEMES = [
  { key: 'özlem', words: ['özlem','özledim','özlüyorum','hasret','aklımda'] },
  { key: 'geçmiş', words: ['geçmiş','eskiden','çocukluk','hatıra','anı','o gün'] },
  { key: 'güven', words: ['güven','güvenmek','ihanet','yalan','aldat'] },
  { key: 'kırgınlık', words: ['kırgın','kırıldım','incindim','üzdü','üzüldüm'] },
  { key: 'sınırlar', words: ['sınır','uzaklaş','uzaklaştım','vazgeç','kendimi koru'] },
  { key: 'sevgi', words: ['sevgi','seviyorum','aşk','sevmek','değer'] },
  { key: 'pişmanlık', words: ['pişman','keşke','hata yaptım'] },
  { key: 'umut', words: ['umut','hayal','gelecek','istiyorum','olsaydı'] },
  { key: 'aile', words: ['anne','baba','aile','kardeş','evlat'] },
  { key: 'yalnızlık', words: ['yalnız','tek başıma','kimsem yok','anlaşılm'] },
  { key: 'özgürlük', words: ['özgür','kendi hayatım','kendi yolum','bağımsız'] },
  { key: 'affetme', words: ['affettim','affetmek','özür','barışmak'] }
];

function normalize(text) {
  return String(text || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function makeButton(label, className, onClick) {
  const button = el('button', className, label);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}
function renderHome() {
  app.replaceChildren();
  app.append(el('div', 'eyebrow', 'KENDİNİ TANIMA TESTİ'));
  app.append(el('h1', '', 'Bazen birkaç soru, kendine başka bir yerden bakmanı sağlar.'));
  app.append(el('p', 'lead', 'Sana uygun seviyeyi seç. Soruları cevapla; sonunda cevaplarında öne çıkan düşünce ve duygu temalarını içeren kişisel bir yorum gör.'));
  const grid = el('div', 'level-grid');
  LEVELS.forEach((level, index) => {
    const card = el('button', 'level-card');
    card.type = 'button';
    card.addEventListener('click', () => { location.search = '?level=' + level.slug; });
    card.append(el('span', 'level-number', 'SEVİYE 0' + (index + 1)));
    card.append(el('h3', '', level.title));
    card.append(el('p', '', level.subtitle + ' · ' + level.count));
    card.append(el('span', 'card-arrow', '→'));
    grid.append(card);
  });
  app.append(grid);
  app.append(el('div', 'notice', 'Yanıtların testi hazırlayan kişiye iletilir. İsim veya özel ayrıntı yazmak zorunda değilsin; zor seviyedeki açık uçlu soruları boş bırakabilirsin. Bu test psikolojik teşhis koymaz.'));
}
function renderError(message) {
  app.replaceChildren(el('div', 'error', message));
  app.append(makeButton('Ana sayfaya dön', 'secondary', () => { location.search = ''; }));
}

const TAG_PERSONALITY = {
  guven:{title:'Güven Arayan',identity:'güveni kolay dağıtmayan, sözden çok davranışa bakan birisin',relation:'Birine yaklaşman için tutarlılık görmen gerekiyor; güven oluştuğunda bağını ciddiye alıyorsun.',strength:'Tutarsızlıkları fark edip kendini koruyabilmen.',watch:'Geçmişte yaşanan bir kırgınlığın yeni insanlara otomatik olarak taşınmamasına dikkat et.'},
  merhamet:{title:'İkinci Şans Veren',identity:'insanların hatalarının arkasındaki nedeni anlamaya çalışan, değişime kapıyı hemen kapatmayan birisin',relation:'Sevdiğin kişinin çabasını ve yaşadığı zorlukları hesaba katıyorsun; anlayışlı davranmaya yatkınsın.',strength:'Empati kurman ve insanlara gelişme alanı tanıman.',watch:'Anlayış göstermek, sürekli incinmeyi kabul etmek anlamına gelmez.'},
  sinir:{title:'Sınırlarını Koruyan',identity:'sevgi ile kendinden vazgeçmeyi birbirinden ayırabilen, gerektiğinde mesafe koyan birisin',relation:'Yakınlık istiyorsun ama saygı ve karşılıklı emek görmediğin yerde sınır çekiyorsun.',strength:'Neye razı olup olmayacağını fark etmen.',watch:'Kendini korurken duygularını tamamen kapatmak yerine ihtiyacını anlatmayı dene.'},
  umut:{title:'Umudunu Kaybetmeyen',identity:'hayal kırıklıklarına rağmen yeni başlangıç ihtimalini tamamen silmeyen birisin',relation:'Bağlarda onarım ve yeniden deneme ihtimalini önemsiyorsun.',strength:'Zor deneyimlerden sonra yeniden adım atabilmen.',watch:'Umut ederken karşındaki kişinin bugünkü davranışlarını da gör.'},
  baglilik:{title:'Bağlı ve Destekleyici',identity:'sevdiğin insanların gelişimini desteklemeyi ve kurduğun bağa emek vermeyi önemseyen birisin',relation:'Sevdiğin kişinin kendi yolunu bulmasına alan tanırken bağın sürmesi için çaba gösteriyorsun.',strength:'Sadakat ve destek olma isteğin.',watch:'Bir ilişkiyi ayakta tutma sorumluluğunu tek başına üstlenme.'},
  ozgurluk:{title:'Özgür Alanına Değer Veren',identity:'yakınlık kurarken kendi kararlarını ve kişisel alanını da korumak isteyen birisin',relation:'Seni seven kişinin seçimlerine saygı duymasını ve seni olduğun gibi kabul etmesini beklersin.',strength:'Kendi kararlarının sorumluluğunu üstlenmen.',watch:'Bağımsız olmak, gerektiğinde destek almana engel olmasın.'},
  yuzlesme:{title:'Açık Konuşan',identity:'yarım kalan meseleleri içinde büyütmek yerine konuşup netleştirmeyi isteyen birisin',relation:'İletişimde açıklık arıyorsun; sorunların susarak kendiliğinden çözülmesini beklemiyorsun.',strength:'Zor konularla yüzleşebilmen.',watch:'Her şeyi hemen çözmek zorunda değilsin; bazen karşı tarafa da düşünme zamanı tanı.'},
  duyguyu_saklama:{title:'Duygularını İçinde Tartışan',identity:'duygularını hemen dışarıya göstermeyen, önce kendi içinde anlamlandırmaya çalışan birisin',relation:'Güven oluşmadan kırılgan tarafını açmayabilirsin; üzüntünü çoğu zaman kendin taşımayı seçiyorsun.',strength:'Düşünmeden tepki vermemeye çalışman.',watch:'Sürekli güçlü görünmek zorunda değilsin; hislerini paylaşmak yük olmak değildir.'},
  anlasilma:{title:'Anlaşılmayı Önemseyen',identity:'sadece dinlenmek değil, gerçekten görülmek ve anlaşılmak isteyen birisin',relation:'Yüzeysel ilgi seni tatmin etmeyebilir; karşılıklı açıklık ve duygusal dikkat arıyorsun.',strength:'İlişkilerde derinlik ve samimiyet araman.',watch:'Karşındaki insanın seni kendiliğinden anlamasını beklemek yerine ihtiyacını açıkça söyle.'},
  adalet:{title:'Adil Olmayı Önemseyen',identity:'karar hakkına, dürüstlüğe ve sana adil davranılmasına önem veren birisin',relation:'Bir ilişkide gerçeklerin saklanmasından çok, kendi karar hakkının elinden alınması seni rahatsız edebilir.',strength:'Eşitlik ve hakkaniyet duygun.',watch:'Her anlaşmazlığı kazanılması gereken bir mücadeleye çevirmemeye dikkat et.'},
  bag_kurma:{title:'Derin Bağlar Arayan',identity:'kalabalıktan çok gerçek, içten ve anlamlı bağlara değer veren birisin',relation:'Hatırlanmak, anlaşılmak ve zor zamanda yanında birinin olduğunu hissetmek senin için önemli.',strength:'İlişkilere içten emek verebilmen.',watch:'Bağın sürmesi için gereken çabayı yalnızca senin göstermemen gerektiğini unutma.'},
  cesaret:{title:'Risk Almaktan Çekinmeyen',identity:'içinde kalacak bir hayal için belirsizliği göze almaya yatkın birisin',relation:'Seni geliştiren, hayallerine alan açan ilişkilerde daha iyi hissedebilirsin.',strength:'Fırsatları değerlendirme cesaretin.',watch:'Cesaretini iyi bir planla birleştir; her riski tek başına taşımak zorunda değilsin.'},
  sorumluluk:{title:'Sorumluluk Sahibi',identity:'kararlarının yalnızca seni değil, çevrendeki insanları da etkilediğini hesaba katan birisin',relation:'Sözünde durmayı ve zor zamanda üzerine düşeni yapmayı önemsiyorsun.',strength:'Sonuçları düşünmen ve sorumluluk alabilmen.',watch:'Başkalarını düşünürken kendi isteklerini sürekli erteleme.'},
  denge:{title:'Dengeyi Arayan',identity:'heyecanını kaybetmeden güvenceyi de hesaba katan, ölçüp biçerek ilerleyen birisin',relation:'Yakınlık ile kişisel alanın, sevgi ile bireyselliğin bir arada olmasını istiyorsun.',strength:'Birden fazla ihtiyacı aynı anda görebilmen.',watch:'Herkesi memnun etmeye çalışırken kendi kararını ertelememeye dikkat et.'},
  karsilik:{title:'Karşılıklılık Bekleyen',identity:'ilişkilerde tek taraflı emeğe razı olmayan, verilen değerin karşılıklı olmasını isteyen birisin',relation:'İlgi, zaman ve desteğin iki taraftan da gelmesini önemsiyorsun.',strength:'İlişkilerde dengenin bozulduğunu fark edebilmen.',watch:'İnsanların sevgiyi farklı biçimlerde gösterebileceğini de hesaba kat; beklentini konuş.'},
  geri_cekilme:{title:'Önce Kendi İçinde Çözen',identity:'zorlandığında hemen tepki vermek yerine geri çekilip düşünerek toparlanan birisin',relation:'Tartışma anında sessizlik sana zaman kazandırabilir; ancak karşı taraf bunu uzaklaşma olarak görebilir.',strength:'Ani tepkiler yerine düşünmeye zaman ayırman.',watch:'Biraz zamana ihtiyacın varsa bunu söylemek, sessizce uzaklaşmaktan daha anlaşılır olur.'},
  kontrol:{title:'Belirsizliği Azaltan',identity:'yaşadıklarından ders çıkarıp benzer bir durumun tekrarlanmaması için önlem almaya çalışan birisin',relation:'Tutarlılık ve öngörülebilirlik sana güven verir; belirsiz ilişkiler seni yorabilir.',strength:'Ayrıntıları fark edip önlem düşünebilmen.',watch:'Her şeyi kontrol etmek mümkün değil; bazen belirsizliğe de alan bırak.'},
  durustluk:{title:'Vicdanını Önde Tutan',identity:'kimse görmese bile kendi doğrularına uygun davranmaya çalışan birisin',relation:'Açıklık ve dürüstlük beklersin; saklanan gerçekler güvenini zedeleyebilir.',strength:'Hatanı kabul edip sorumluluk alma isteğin.',watch:'Sorumluluk alırken kendine karşı da adil ve merhametli ol.'},
  kendini_koruma:{title:'Önce Güvenliğini Düşünen',identity:'her durumda kendi huzurunu ve güvenliğini de hesaba katan birisin',relation:'Sınırlarına saygı duyulan ve kendini güvende hissettiğin ilişkilerde daha rahat açılırsın.',strength:'Kendi ihtiyaçlarını göz ardı etmemeye çalışman.',watch:'Kendini korumak için her şeyi içine kapatmak, ihtiyaç duyduğun desteğe ulaşmanı zorlaştırabilir.'},
  kendi_deger:{title:'Özdeğerini Korumaya Çalışan',identity:'kendi ayakların üzerinde durmayı ve özsaygını korumayı önemseyen birisin',relation:'Seni küçültmeyen, kararlarına ve emeğine saygı duyan ilişkiler arıyorsun.',strength:'Kendi değerini ve bağımsızlığını önemsemen.',watch:'Güçlü olmak her şeyi tek başına yapmak zorunda olduğun anlamına gelmez.'}
};

const ANSWER_INSIGHTS = {
  1:{
    guven:'Kırılan güveni yalnızca özürle onarmıyorsun; sözün zaman içindeki davranışla doğrulanmasını bekliyorsun.',
    merhamet:'Bir insanın değişebileceğine alan tanıyorsun. İçinde kalanları konuşmak, senin için yeniden değerlendirme kapısı açabiliyor.',
    sinir:'Affetmek ile eski yakınlığa dönmeyi birbirinden ayırıyorsun. Birini affetsen bile kendini aynı koşula bırakmak istemiyorsun.',
    umut:'Kırgınlığa rağmen yeni bir başlangıç ihtimalini tamamen kapatmıyorsun. Geçmişi unutmadan yeniden denemeye açık olabilirsin.'
  },
  2:{
    baglilik:'Sevdiğin kişinin gelişimini kendi yanında kalmasından daha önemli görebiliyorsun. Bu, sevgide destek olmayı önemsediğini gösteriyor.',
    ozgurluk:'Sevginin birini kendi yolundan vazgeçirmemesi gerektiğini düşünüyorsun. Bağlılık ile özgürlüğün birlikte var olmasını istiyorsun.',
    yuzlesme:'Büyük kararları tek taraflı kabullenmek yerine ortak konuşmayı seçiyorsun. İlişkinin iki kişinin ihtiyacına da yer açmasını bekliyorsun.',
    duyguyu_saklama:'Kaybetme korkunu dışarıya göstermeyip kendi içinde taşımaya yatkınsın. Üzüntünü saklamak, o an için seni koruyor gibi gelebilir.'
  },
  3:{
    guven:'Seni en çok sarsan şey güvenin boşa çıkması. Bir ilişkide söyledikleriyle yaptıklarının birbirini tutmasını bekliyorsun.',
    anlasilma:'Saklanan gerçeği, sana açık konuşulmaya değer verilmemesi gibi algılıyorsun. Dürüst iletişim senin için yakınlığın parçası.',
    adalet:'Gerçeğin senden saklanması kadar, kendi kararını verme hakkının elinden alınması da seni rahatsız ediyor.',
    bag_kurma:'Olayın kendisinden çok aranızdaki bağın değişmesi canını yakıyor. İlişkinin duygusal tarafını önemsiyorsun.'
  },
  4:{
    cesaret:'İçinde kalacak bir ihtimali denememek sana daha ağır gelebiliyor. Hayallerin için kontrollü de olsa adım atmaya yatkınsın.',
    sorumluluk:'Kendi isteğinin yanında senden etkilenecek insanları da hesaba katıyorsun. Karar vermeden önce sonuçları tartıyorsun.',
    denge:'Sadece heyecanla hareket etmek istemiyorsun; önce zeminin sağlam olmasını arıyorsun. Risk ile güvenceyi birlikte düşünüyorsun.',
    umut:'Korku duysan bile küçük bir başlangıcın büyük bir değişime dönüşebileceğine inanıyorsun.'
  },
  5:{
    sinir:'Destek olmayı sürdürsen bile sınırını söylemeyi seçiyorsun. İyi niyetinin sürekli tek taraflı kullanılmasını istemiyorsun.',
    merhamet:'Karşı tarafın yaşadıklarını anlamaya çalışıp hemen hüküm vermiyorsun. Sabırlı olabilirsin; ancak kendi ihtiyacın da önemli.',
    karsilik:'İlişkide verdiğin emekle gördüğün emeğin dengeli olmasını bekliyorsun. Sürekli veren taraf olmak istemiyorsun.',
    geri_cekilme:'Karşılık göremediğinde tartışmak yerine sessizce geri çekilmeye yatkınsın. Bu, kırgınlığını anlatmanın zor geldiği anlarda ortaya çıkabilir.'
  },
  6:{
    yuzlesme:'Geçmişte söyleyemediklerin zihninde kalabiliyor. İçinde tamamlanmamış konuşmaları netleştirme ihtiyacın var.',
    geri_cekilme:'Zor duyguları önce kendi içinde işlemeyi seçiyorsun. Her şeyi herkesle paylaşmak yerine anlamlandırmak için zamana ihtiyaç duyabilirsin.',
    bag_kurma:'Yükünü güven duyduğun biriyle paylaşmanın sana iyi gelebileceğini düşünüyorsun. Anlaşılmak, senin için rahatlamanın bir yolu.',
    kontrol:'Yaşadıklarından bir ders çıkarmaya ve tekrarını önlemeye çalışıyorsun. Kontrol edebildiğin noktaları bulmak sana güven verebilir.'
  },
  7:{
    durustluk:'Kimse görmese bile gerçeği söylemeyi seçmen, vicdanen rahat olmayı ve dürüstlüğü önemsediğini gösteriyor.',
    sorumluluk:'Önce zararı telafi etmeyi düşünüyorsun. Hata karşısında yalnızca açıklama değil, somut sorumluluk da önemli.',
    merhamet:'Hatanı değerlendirirken koşulları ve insan olmanın yanılabilir tarafını da hesaba katıyorsun. Kendini acımasızca yargılamak istemiyorsun.',
    kendini_koruma:'Bazen gerçeği açmanın sonuçlarından korunmayı önceleyebiliyorsun. Bu seçimde kendi güvenliğini hesaba katıyorsun.'
  },
  8:{
    anlasilma:'Birinin seni gerçekten anlaması, yakınlığın temel parçalarından biri. Görülmediğin yerde kendini yalnız hissedebilirsin.',
    ozgurluk:'Kendi hayatının kararlarını kendin vermek istiyorsun. Sevgi uğruna kimliğinden vazgeçmek sana doğru gelmiyor.',
    denge:'Yakınlık ve kişisel alanı birbirinin düşmanı olarak görmüyorsun. Sağlıklı bir bağda ikisine de yer açılabileceğine inanıyorsun.',
    kendi_deger:'Önce kendi ayakların üzerinde durmayı seçiyorsun. Bir ilişkiyi hayatının tamamı değil, değerli bir parçası olarak görmeye yatkınsın.'
  }
};

const TEXT_THEME_NOTES = {
  özlem:'Yazında özlem teması hissediliyor. Belki de yalnızca bir kişiyi değil, onunla birlikte hissettiğin bir dönemi veya duyguyu da arıyorsun.',
  geçmiş:'Geçmişe yaptığın gönderme, yaşadıklarının bugünkü seçimlerinde hâlâ bir anlamı olabileceğini düşündürüyor.',
  güven:'Güven konusuna dönmen, ilişkilerde açıklık ve tutarlılığın senin için hassas bir başlık olabileceğini gösteriyor.',
  kırgınlık:'Kırgınlık temasının öne çıkması, bazı davranışların sende bıraktığı etkinin henüz tam olarak yerine oturmamış olabileceğini düşündürüyor.',
  sınırlar:'Sınırlarla ilgili ifadelerin, kendini korumak ve neye izin vereceğini belirlemek üzerine düşündüğünü gösteriyor.',
  sevgi:'Sevgiye yaptığın vurgu, bağların ve duygusal yakınlığın senin için önemli bir yer tuttuğunu düşündürüyor.',
  pişmanlık:'Keşke veya pişmanlık ifadeleri, geçmişte farklı yapmayı dilediğin bir durum üzerine düşündüğünü gösteriyor.',
  umut:'Umut ve gelecekten söz etmen, yaşadıklarının yanında hâlâ mümkün gördüğün ihtimaller bulunduğunu düşündürüyor.',
  aile:'Aileyle ilgili ifadelerin, aidiyet ve yakın çevrenle kurduğun bağların senin için anlam taşıdığını gösteriyor.',
  yalnızlık:'Yalnızlıkla ilgili kelimelerin, bazı duyguları tek başına taşımak yerine anlaşılma ihtiyacını düşündürüyor.',
  özgürlük:'Özgürlük vurgun, kendi kararlarını verebilmenin ve kendi hayatının yönünü belirlemenin önemli olduğunu gösteriyor.',
  affetme:'Affetme konusuna değinmen, bir yandan yaşananları unutmadan ilerlemenin nasıl mümkün olabileceğini düşündüğünü gösteriyor.'
};

function analyze(questions, savedAnswers) {
  const tagCounts = new Map();
  const firstSeen = new Map();
  const selectedInsights = [];
  const written = [];
  const answerByOrder = new Map();

  for (const question of questions) {
    const answer = savedAnswers[question.id];
    if (!answer) continue;
    if (answer.tag) {
      tagCounts.set(answer.tag, (tagCounts.get(answer.tag) || 0) + 1);
      if (!firstSeen.has(answer.tag)) firstSeen.set(answer.tag, question.sort_order);
    }
    if (answer.text) written.push(answer.text);
    answerByOrder.set(question.sort_order, answer);
    if (answer.tag && ANSWER_INSIGHTS[question.sort_order]?.[answer.tag]) {
      selectedInsights.push({
        number: question.sort_order,
        answer: answer.answer,
        insight: ANSWER_INSIGHTS[question.sort_order][answer.tag]
      });
    }
  }

  const rankedTags = [...tagCounts.entries()]
    .sort((a,b) => b[1] - a[1] || firstSeen.get(a[0]) - firstSeen.get(b[0]))
    .map(([tag]) => tag);
  const topTags = rankedTags.slice(0,4);
  const mainTraits = rankedTags.slice(0,3).map(tag => TAG_PERSONALITY[tag]).filter(Boolean);
  const joined = normalize(written.join(' '));
  const themes = TEXT_THEMES.filter(theme => theme.words.some(word => joined.includes(normalize(word)))).map(theme => theme.key);
  const themeNotes = themes.slice(0,4).map(theme => TEXT_THEME_NOTES[theme]).filter(Boolean);

  const primary = mainTraits[0];
  const secondary = mainTraits[1];
  let headline = primary ? primary.title : 'Kendi Yolunu Keşfeden';
  if (secondary) headline += ' ve ' + secondary.title.toLocaleLowerCase('tr');

  let summary = primary
    ? 'Sen aslında ' + primary.identity + '.'
    : 'Cevapların tek bir karakter kalıbına sığmıyor; farklı durumlarda neye önem verdiğini düşünerek seçim yapıyorsun.';
  if (secondary) summary += ' Bunun yanında ' + secondary.identity + '.';
  if (mainTraits[2]) summary += ' ' + 'Bir başka belirgin tarafın da şu: ' + mainTraits[2].identity + '.';
  summary += ' Bu üç eğilim, cevaplarında tekrar eden seçimlerden çıkarıldı; tek bir soruya bakılarak oluşturulmadı.';

  const relationshipAnswers = [2,3,5,8].map(n => answerByOrder.get(n)).filter(a => a?.tag);
  const relationshipTags = relationshipAnswers.map(a => a.tag);
  const relationCandidates = relationshipTags.map(tag => TAG_PERSONALITY[tag]?.relation).filter(Boolean);
  const relationship = relationCandidates.length
    ? relationCandidates.slice(0,2).join(' ')
    : 'İlişkilerde neye ihtiyaç duyduğunu anlamak için daha fazla cevap gerekir.';

  const strengths = mainTraits.slice(0,2).map(t => t.strength);
  const strength = strengths.length
    ? strengths.join(' ')
    : 'Bu testteki cevapların, güçlü yönlerini tek bir başlıkla tanımlamak için yeterli değil.';
  const watchNotes = mainTraits.slice(0,2).map(t => t.watch);
  const watch = watchNotes.length
    ? watchNotes.join(' ')
    : 'Kendi cevaplarını zaman içinde gözlemleyerek hangi durumlarda zorlandığını fark edebilirsin.';

  const decisionAnswer = answerByOrder.get(4);
  const ethicsAnswer = answerByOrder.get(7);
  const decisionInsight = decisionAnswer?.tag ? ANSWER_INSIGHTS[4]?.[decisionAnswer.tag] : '';
  const ethicsInsight = ethicsAnswer?.tag ? ANSWER_INSIGHTS[7]?.[ethicsAnswer.tag] : '';
  const textInsight = themeNotes.length
    ? themeNotes.join(' ')
    : written.length
      ? 'Yazdığın cevaplarda belirgin bir tema eşleşmedi. Bu nedenle söylediklerine fazladan anlam yüklemek yerine, kendi kelimelerini esas almak daha doğru.'
      : 'Son iki açık uçlu soruyu boş bırakmış olabilirsin. Bu bölümde yorum yapabilmek için yazılı cevap bulunmuyor.';

  return {
    analysis_version:'personalized-v2',
    top_tags:topTags,
    text_themes:themes,
    headline,
    kicker:'CEVAPLARININ BİRLİKTE OLUŞTURDUĞU KARAKTER PORTRESİ',
    summary,
    relationship,
    strength,
    watch,
    decision_insight:decisionInsight,
    ethics_insight:ethicsInsight,
    text_insight:textInsight,
    selected_insights:selectedInsights,
    answered_count:Object.keys(savedAnswers).length,
    disclaimer:'Bu portre, seçtiğin cevapların tamamındaki örüntülerden oluşturulmuş eğlence ve öz değerlendirme amaçlı bir yorumdur. Bilimsel kişilik testi veya psikolojik değerlendirme değildir; seni tek bir kalıba sokmaz.'
  };
}

function makeQuestion(question, index, total) {
  const card = el('section', 'question-card');
  card.append(el('div', 'question-index', 'SORU ' + String(index + 1).padStart(2,'0') + ' / ' + total));
  card.append(el('div', 'label', question.prompt));
  if (question.answer_type === 'choice') {
    const options = el('div', 'options');
    (question.options || []).forEach(option => {
      const label = el('label', 'option');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = question.id;
      radio.value = option.value;
      radio.required = Boolean(question.is_required);
      label.append(radio, el('span', '', option.label));
      options.append(label);
    });
    card.append(options);
  } else {
    const textarea = el('textarea', 'textarea');
    textarea.name = question.id;
    textarea.maxLength = 1200;
    textarea.placeholder = 'Aklından geçenleri, paylaşmak istediğin kadar yaz…';
    textarea.setAttribute('aria-label', question.prompt);
    card.append(textarea);
    card.append(el('div', 'question-hint', 'Bu açık uçlu soru isteğe bağlı. Cevaplamak istemiyorsan boş bırakabilirsin.'));
  }
  return card;
}
async function startQuiz(slug) {
  const level = LEVELS.find(item => item.slug === slug);
  if (!level) return renderError('Bu seviye bulunamadı.');
  app.replaceChildren();
  const loading = el('div', 'loading');
  loading.append(el('span', 'spinner'), el('p', '', 'Sorular yükleniyor…'));
  app.append(loading);
  const { data: quiz, error: quizError } = await supabase.from('quiz_sets').select('id,slug,title,difficulty,intro').eq('slug', slug).eq('is_active', true).single();
  if (quizError || !quiz) return renderError('Sorular şu anda yüklenemedi. Biraz sonra yeniden deneyebilirsin.');
  const { data: questions, error: questionError } = await supabase.from('quiz_questions').select('id,sort_order,prompt,answer_type,options,analysis_dimension,is_required').eq('quiz_id', quiz.id).order('sort_order');
  if (questionError || !questions?.length) return renderError('Bu testte henüz soru bulunmuyor.');
  renderForm(quiz, questions, level);
}
function renderForm(quiz, questions, level) {
  app.replaceChildren();
  const heading = el('div', 'heading-row');
  const titleBox = el('div');
  titleBox.append(el('div', 'eyebrow', level.title.toLocaleUpperCase('tr') + ' SEVİYE'));
  titleBox.append(el('h2', '', quiz.title));
  titleBox.append(el('p', 'lead', quiz.intro));
  heading.append(titleBox, makeButton('← Seviyeler', 'back', () => { location.search = ''; }));
  app.append(heading);
  const form = document.createElement('form');
  form.noValidate = false;
  const nameField = el('div', 'field');
  nameField.append(el('label', 'label', 'Sana nasıl hitap edelim?'));
  const nameInput = el('input', 'input');
  nameInput.name = 'participant_name';
  nameInput.required = true;
  nameInput.minLength = 2;
  nameInput.maxLength = 60;
  nameInput.autocomplete = 'nickname';
  nameInput.placeholder = 'Adın veya kullanmak istediğin isim';
  nameField.append(nameInput);
  form.append(nameField);
  const progressWrap = el('div', 'progress-wrap');
  const progressMeta = el('div', 'progress-meta');
  const progressLabel = el('span', '', 'Cevaplanan soru');
  const progressCount = el('span', '', '0 / ' + questions.length);
  const bar = el('div', 'progress');
  const barInner = el('span');
  bar.append(barInner);
  progressMeta.append(progressLabel, progressCount);
  progressWrap.append(progressMeta, bar);
  form.append(progressWrap);
  questions.forEach((question, index) => form.append(makeQuestion(question, index, questions.length)));
  const consent = el('label', 'consent');
  const consentCheck = document.createElement('input');
  consentCheck.type = 'checkbox';
  consentCheck.required = true;
  consent.append(consentCheck, el('span', '', 'Cevaplarımın testi hazırlayan kişiye iletileceğini biliyorum. Paylaşmak istemediğim açık uçlu soruları boş bırakabilirim.'));
  form.append(consent);
  const actions = el('div', 'actions');
  actions.append(el('span', 'small', 'Gönderdikten sonra cevapların kaydedilir ve yorumun oluşturulur.'));
  const submit = el('button', 'primary', 'Cevaplarımı gönder');
  submit.type = 'submit';
  actions.append(submit);
  form.append(actions);
  const countAnswered = () => questions.filter(question => {
    if (question.answer_type === 'choice') return Boolean(form.querySelector('input[name="' + question.id + '"]:checked'));
    return Boolean(form.querySelector('textarea[name="' + question.id + '"]')?.value.trim());
  }).length;
  form.addEventListener('change', () => {
    const answered = countAnswered();
    progressCount.textContent = answered + ' / ' + questions.length;
    barInner.style.width = (answered / questions.length * 100) + '%';
  });
  form.addEventListener('input', () => {
    const answered = countAnswered();
    progressCount.textContent = answered + ' / ' + questions.length;
    barInner.style.width = (answered / questions.length * 100) + '%';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const savedAnswers = {};
    questions.forEach(question => {
      if (question.answer_type === 'choice') {
        const selected = form.querySelector('input[name="' + question.id + '"]:checked');
        if (!selected) return;
        const option = (question.options || []).find(item => item.value === selected.value);
        if (option) savedAnswers[question.id] = { question: question.prompt, answer: option.label, tag: option.tag || null };
      } else {
        const value = form.querySelector('textarea[name="' + question.id + '"]')?.value.trim();
        if (value) savedAnswers[question.id] = { question: question.prompt, answer: value, text: value };
      }
    });
    if (!Object.keys(savedAnswers).length) {
      alert('Lütfen en az bir soruyu cevapla.');
      return;
    }
    const reflection = analyze(questions, savedAnswers);
    submit.disabled = true;
    submit.textContent = 'Kaydediliyor…';
    const payload = {
      quiz_id: quiz.id,
      participant_name: nameInput.value.trim(),
      answers: savedAnswers,
      reflection,
      client_token: crypto.randomUUID()
    };
    const { error } = await supabase.from('quiz_responses').insert(payload);
    if (error) {
      submit.disabled = false;
      submit.textContent = 'Cevaplarımı gönder';
      renderError('Cevaplar kaydedilemedi. İnternet bağlantını kontrol edip yeniden deneyebilirsin.');
      return;
    }
    renderResult(level, reflection);
  });
  app.append(form);
}
function renderResult(level, reflection) {
  app.replaceChildren();
  app.append(el('div', 'eyebrow', reflection.kicker || 'TAMAMLANDI'));
  app.append(el('h2', '', 'Senin karakter portren'));
  app.append(el('p', 'lead', 'Bu yorum, işaretlediğin cevapların tamamı birlikte değerlendirilerek hazırlandı. Farklı cevaplar farklı bir portre oluşturur.'));
  const card = el('section', 'result-card');
  card.append(el('div', 'eyebrow', 'SENİN PROFİLİN'));
  card.append(el('h3', '', reflection.headline || 'Kendi yolunu keşfeden'));
  card.append(el('p', 'result-text', reflection.summary));
  if (reflection.top_tags?.length) {
    const tags = el('div', 'tag-list');
    reflection.top_tags.forEach(tag => tags.append(el('span', 'tag', tag.replace(/_/g,' '))));
    card.append(tags);
  }
  app.append(card);

  const grid = el('div', 'profile-grid');
  [
    ['İlişkilerde nasıl birisin?', reflection.relationship],
    ['En güçlü tarafların', reflection.strength],
    ['Dikkat etmen gereken yönler', reflection.watch],
    ['Açık uçlu cevaplarının anlattığı', reflection.text_insight]
  ].forEach(([title, body]) => {
    const item = el('section', 'profile-item');
    item.append(el('h3', '', title));
    item.append(el('p', '', body || 'Bu bölüm için yeterli cevap bulunmuyor.'));
    grid.append(item);
  });
  app.append(grid);

  if (reflection.decision_insight || reflection.ethics_insight) {
    const extra = el('div', 'profile-grid');
    if (reflection.decision_insight) {
      const item = el('section', 'profile-item');
      item.append(el('h3', '', 'Hayaller ve kararlar'));
      item.append(el('p', '', reflection.decision_insight));
      extra.append(item);
    }
    if (reflection.ethics_insight) {
      const item = el('section', 'profile-item');
      item.append(el('h3', '', 'Vicdan ve sorumluluk'));
      item.append(el('p', '', reflection.ethics_insight));
      extra.append(item);
    }
    app.append(extra);
  }

  if (reflection.selected_insights?.length) {
    const section = el('section', 'answer-insights');
    section.append(el('h3', '', 'Cevapların tek tek ne anlatıyor?'));
    section.append(el('p', 'small', 'Aşağıdaki yorumlar, seçtiğin her cevabın ayrı ayrı etkisini gösterir.'));
    reflection.selected_insights.forEach(item => {
      const row = el('article', 'answer-insight');
      row.append(el('div', 'question-index', 'SORU ' + String(item.number).padStart(2,'0')));
      row.append(el('p', 'chosen-answer', item.answer));
      row.append(el('p', '', item.insight));
      section.append(row);
    });
    app.append(section);
  }

  app.append(el('p', 'small result-disclaimer', reflection.disclaimer || 'Bu yorum eğlence ve öz değerlendirme amaçlıdır.'));
  app.append(el('p', 'small', 'Yanıtların testin sahibine iletildi.'));
  app.append(makeButton('Başka bir seviye seç', 'secondary', () => { location.search = ''; }));
}
const params = new URLSearchParams(location.search);
const requestedLevel = params.get('level');
if (requestedLevel) startQuiz(requestedLevel).catch(() => renderError('Bir hata oluştu. Lütfen yeniden dene.'));
else renderHome();
