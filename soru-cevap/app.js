import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://twohwcjhqbuwixcuskou.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_PfqnvpX8ZaVl_qGfAG2xtw_WS7_8Ozs';
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const app = document.querySelector('#app');

const LEVELS = [
  { slug: 'kolay', title: 'Kolay', subtitle: 'Küçük tercihler ve günlük hayat', count: '5 soru', intro: 'Küçük tercihler, günlük alışkanlıklar ve seni iyi hissettiren şeyler.' },
  { slug: 'orta', title: 'Orta', subtitle: 'Duygular ve ilişkiler', count: '5 soru', intro: 'İnsanlarla kurduğun bağları, güveni ve zor anlarda verdiğin tepkileri düşün.' },
  { slug: 'zor', title: 'Zor', subtitle: 'Derin ve düşündürücü sorular', count: '5 soru', intro: 'Daha kişisel ve düşündürücü sorular. İstemediğin soruyu boş bırakabilirsin.' }
];

const TAG_NOTES = {
  'dinginlik': 'Sakinlik ve kendi ritmini korumak senin için önemli olabilir.',
  'merak': 'Yeni şeyler keşfetmek ve hayatına hareket katmak sana iyi geliyor olabilir.',
  'bağ kurma': 'İnsanlarla gerçek bir bağ kurmak cevaplarında öne çıkıyor.',
  'içe dönüklük': 'Kendi alanında kalıp düşüncelerini toparlamaya ihtiyaç duyabiliyorsun.',
  'duygusal ifade': 'Duygularını müzik veya başka kişisel yollarla ifade etmek sana iyi geliyor olabilir.',
  'kişisel alan': 'Yalnız kalabilmek ve kendine ait bir alanın olması senin için değerli görünüyor.',
  'denge': 'Hareket etmek ve zihnini tazelemek senin için denge sağlayan şeylerden biri olabilir.',
  'dürüstlük': 'İnsanlarda açıklık ve samimiyet aradığın anlaşılıyor.',
  'neşe': 'Mizah ve birlikte gülebilmek ilişkilerinde önemli bir yer tutuyor olabilir.',
  'şefkat': 'Nezaket ve ince düşünce senin için güçlü bir değer gibi görünüyor.',
  'kararlılık': 'Kendinden emin ve tutarlı duruşlara önem veriyor olabilirsin.',
  'sosyallik': 'Enerjini insanlarla bir aradayken topladığın zamanlar olabilir.',
  'yakınlık': 'Kalabalıktan çok samimi ve güvenli bağlara değer veriyor olabilirsin.',
  'emek': 'Birine değer vermeyi zaman ayırmak ve yanında olmakla gösteriyorsun.',
  'ifade': 'Duyguların sözlerle paylaşılması senin için anlam taşıyor olabilir.',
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

const TEXT_THEMES = [
  { key: 'özlem', words: ['özlem','özledim','özlüyorum','hasret'] },
  { key: 'geçmiş', words: ['geçmiş','eskiden','çocukluk','hatıra','anı'] },
  { key: 'güven', words: ['güven','güvenmek','ihanet','yalan'] },
  { key: 'kırgınlık', words: ['kırgın','kırıldım','incindim','üzdü','üzüldüm'] },
  { key: 'sınırlar', words: ['sınır','uzaklaş','uzaklaştım','vazgeç','kendimi koru'] },
  { key: 'sevgi', words: ['sevgi','seviyorum','aşk','sevmek','değer'] },
  { key: 'pişmanlık', words: ['pişman','keşke','hata yaptım'] },
  { key: 'umut', words: ['umut','hayal','gelecek','istiyorum','olsaydı'] },
  { key: 'aile', words: ['anne','baba','aile','kardeş','evlat'] },
  { key: 'yalnızlık', words: ['yalnız','tek başıma','kimsem yok','anlaşılm'] }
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
  app.append(el('p', 'lead', 'Sana uygun seviyeyi seç. Soruları cevapla; sonunda cevaplarında öne çıkan düşünce ve duygu temalarını içeren kısa bir yorum gör.'));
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
  app.append(el('div', 'notice', 'Yanıtların testi hazırlayan kişiye iletilir. İsim veya özel ayrıntı yazmak zorunda değilsin; özellikle zor seviyedeki soruları boş bırakabilirsin. Bu test psikolojik teşhis koymaz.'));
}
function renderError(message) {
  app.replaceChildren(el('div', 'error', message));
  app.append(makeButton('Ana sayfaya dön', 'secondary', () => { location.search = ''; }));
}
function getShareUrl(slug) {
  const url = new URL(location.href);
  url.search = '?level=' + slug;
  url.hash = '';
  return url.toString();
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
  const sentences = topTags.map(tag => TAG_NOTES[tag]).filter(Boolean);
  let opening = 'Bu testteki cevapların, kendine ve ilişkilerine hangi noktalardan baktığına dair küçük ipuçları veriyor.';
  if (topTags.length) opening = 'Cevaplarında özellikle ' + topTags.join(', ') + ' temaları öne çıktı. ' + sentences.join(' ');
  if (themes.length) opening += ' Açık uçlu yanıtlarında ' + themes.join(', ') + ' konularına da değinmişsin. Bunlar üzerinde düşündüğün veya senin için anlam taşıyan başlıklar olabilir.';
  if (!topTags.length && !themes.length) opening += ' Açık uçlu yanıtların kişisel; bu nedenle onları tek bir kalıba sokmak yerine kendi anlattıkların üzerinden değerlendirmek daha doğru.';
  opening += ' Bu yorum yalnızca bu testte verdiğin cevaplara dayanır; kesin bir kişilik analizi veya psikolojik değerlendirme değildir.';
  return { top_tags: topTags, text_themes: themes, summary: opening };
}
function makeQuestion(question, index) {
  const card = el('section', 'question-card');
  card.append(el('div', 'question-index', 'SORU ' + String(index + 1).padStart(2,'0')));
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
    textarea.placeholder = 'Aklından geçenleri yazabilirsin…';
    textarea.setAttribute('aria-label', question.prompt);
    card.append(textarea);
    card.append(el('div', 'question-hint', 'Bu soru isteğe bağlı. Cevaplamak istemiyorsan boş bırak.'));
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
  const progressLabel = el('span', '', 'Sorular');
  const progressCount = el('span', '', '0 / ' + questions.length);
  const bar = el('div', 'progress');
  const barInner = el('span');
  bar.append(barInner);
  progressMeta.append(progressLabel, progressCount);
  progressWrap.append(progressMeta, bar);
  form.append(progressWrap);
  const qNodes = [];
  questions.forEach((question, index) => {
    const card = makeQuestion(question, index);
    qNodes.push(card);
    form.append(card);
  });
  const consent = el('label', 'consent');
  const consentCheck = document.createElement('input');
  consentCheck.type = 'checkbox';
  consentCheck.required = true;
  consent.append(consentCheck, el('span', '', 'Cevaplarımın testi hazırlayan kişiye iletileceğini biliyorum. Paylaşmak istemediğim soruları boş bırakabilirim.'));
  form.append(consent);
  const actions = el('div', 'actions');
  actions.append(el('span', 'small', 'Gönderdikten sonra cevapların kaydedilir.'));
  const submit = el('button', 'primary', 'Cevaplarımı gönder');
  submit.type = 'submit';
  actions.append(submit);
  form.append(actions);
  form.addEventListener('change', () => {
    const answered = questions.filter(question => {
      if (question.answer_type === 'choice') return Boolean(form.querySelector('input[name="' + question.id + '"]:checked'));
      return Boolean(form.querySelector('textarea[name="' + question.id + '"]')?.value.trim());
    }).length;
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
  app.append(el('div', 'eyebrow', 'TAMAMLANDI'));
  app.append(el('h2', '', 'Cevapların kaydedildi.'));
  app.append(el('p', 'lead', 'Katıldığın için teşekkürler. Aşağıdaki yorum, verdiğin cevaplarda öne çıkan temaları özetliyor.'));
  const card = el('section', 'result-card');
  card.append(el('h3', '','Cevaplarından çıkan kısa yorum'));
  card.append(el('p', 'result-text', reflection.summary));
  if (reflection.top_tags.length) {
    const tags = el('div', 'tag-list');
    reflection.top_tags.forEach(tag => tags.append(el('span', 'tag', tag)));
    card.append(tags);
  }
  app.append(card);
  app.append(el('p', 'small', 'Yanıtların testin sahibine iletildi. Bu ekranı kapatabilirsin.'));
  app.append(makeButton('Başka bir seviye seç', 'secondary', () => { location.search = ''; }));
}
const params = new URLSearchParams(location.search);
const requestedLevel = params.get('level');
if (requestedLevel) startQuiz(requestedLevel).catch(() => renderError('Bir hata oluştu. Lütfen yeniden dene.'));
else renderHome();
