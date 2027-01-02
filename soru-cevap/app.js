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
function analyze(questions, savedAnswers) {
  const tagCounts = new Map();
  const written = [];
  for (const question of questions) {
    const answer = savedAnswers[question.id];
    if (!answer) continue;
    if (answer.tag) tagCounts.set(answer.tag, (tagCounts.get(answer.tag) || 0) + 1);
    if (answer.text) written.push(answer.text);
  }
  const topTags = [...tagCounts.entries()].sort((a,b) => b[1] - a[1]).slice(0,3).map(([tag]) => tag);
  const joined = normalize(written.join(' '));
  const themes = TEXT_THEMES.filter(theme => theme.words.some(word => joined.includes(normalize(word)))).map(theme => theme.key);
  const profile = PROFILE_TRAITS[topTags[0]] || {
    title: 'Kendi Yolunu Arayan',
    opening: 'kendini tek bir kalıpla açıklamıyorsun. Cevapların, farklı durumlarda farklı ihtiyaçlarının öne çıkabildiğini gösteriyor.',
    relationship: 'İlişkilerde sana neyin iyi geldiğini anlamak ve bunu açıkça paylaşmak önemli.',
    strength: 'Kendi cevapların üzerine düşünmeye istekli olman.',
    watch: 'Tek bir test sonucunu kendinle ilgili kesin bir hüküm gibi görme.',
    support: 'İnsan tek bir sıfata sığmaz; seni en iyi zaman içindeki seçimlerin anlatır.'
  };
  const secondary = topTags.slice(1,3).map(tag => PROFILE_TRAITS[tag]).filter(Boolean);
  let summary = 'Sen aslında ' + profile.opening;
  if (secondary[0]) summary += ' Bunun yanında ' + secondary[0].support.toLocaleLowerCase('tr');
  if (secondary[1]) summary += ' ' + secondary[1].support;
  summary += ' Cevapların, özellikle hangi durumlarda kendini güvende, anlaşılmış ve kendi kararlarının sahibi hissetmek istediğine dair ipuçları veriyor.';
  const textInsight = themes.length
    ? 'Yazdığın açık uçlu cevaplarda ' + themes.join(', ') + ' temaları dikkat çekiyor. Bu konular senin için anlam taşıyor olabilir; burada önemli olan başkalarının yorumu değil, senin bu duygulara verdiğin anlam.'
    : 'Açık uçlu cevaplarını kısa tutmuş veya boş bırakmış olabilirsin. Bu yüzden o bölümlere dair varsayım üretmek yerine seçtiğin cevaplara odaklandık.';
  return {
    top_tags: topTags,
    text_themes: themes,
    headline: 'Senin profilin: ' + profile.title,
    kicker: 'CEVAPLARINDAN ÇIKAN KARAKTER PORTRESİ',
    summary,
    relationship: profile.relationship,
    strength: profile.strength,
    watch: profile.watch,
    text_insight: textInsight,
    disclaimer: 'Bu sonuç, seçtiğin cevaplardan ve yazdığın ifadelerdeki temalardan oluşturulan eğlence ve öz değerlendirme amaçlı bir yorumdur. Bilimsel kişilik testi, psikolojik değerlendirme veya kesin bir tanım değildir.'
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
  app.append(el('h2', '', reflection.headline || 'Cevapların kaydedildi.'));
  app.append(el('p', 'lead', 'Bu portre, verdiğin cevaplarda tekrar eden seçimlerden ve paylaştığın düşüncelerden hazırlandı.'));
  const card = el('section', 'result-card');
  card.append(el('h3', '', 'Sen aslında nasıl birisin?'));
  card.append(el('p', 'result-text', reflection.summary));
  if (reflection.top_tags?.length) {
    const tags = el('div', 'tag-list');
    reflection.top_tags.forEach(tag => tags.append(el('span', 'tag', tag.replace(/_/g,' '))));
    card.append(tags);
  }
  app.append(card);
  const grid = el('div', 'profile-grid');
  [
    ['İlişkilerde sen', reflection.relationship],
    ['En güçlü tarafın', reflection.strength],
    ['Dikkat etmen gereken', reflection.watch],
    ['Yazdıklarının bıraktığı iz', reflection.text_insight]
  ].forEach(([title, body]) => {
    const item = el('section', 'profile-item');
    item.append(el('h3', '', title));
    item.append(el('p', '', body || 'Bu bölüm için yeterli cevap bulunmuyor.'));
    grid.append(item);
  });
  app.append(grid);
  app.append(el('p', 'small result-disclaimer', reflection.disclaimer || 'Bu yorum kesin bir kişilik analizi değildir.'));
  app.append(el('p', 'small', 'Yanıtların testin sahibine iletildi. Bu ekranı kapatabilirsin.'));
  app.append(makeButton('Başka bir seviye seç', 'secondary', () => { location.search = ''; }));
}
const params = new URLSearchParams(location.search);
const requestedLevel = params.get('level');
if (requestedLevel) startQuiz(requestedLevel).catch(() => renderError('Bir hata oluştu. Lütfen yeniden dene.'));
else renderHome();
