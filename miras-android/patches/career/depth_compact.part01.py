from pathlib import Path
import re
import sys

p = Path(sys.argv[1])
s = p.read_text(encoding='utf-8')
marker = '<!-- MIRAS CAREER DEPTH COMPACT -->'
if marker in s:
    print('Compact career depth already applied')
    raise SystemExit(0)

js = r'''<script>
/* MIRAS CAREER WORLD — compact, authored event and world layer */
(function(){
  if(typeof CAREERS==='undefined'||typeof CAREER_STORY==='undefined'||typeof initialCareerState!=='function') throw new Error('Career base layer missing');
  CAREERS.underworld={name:'Yeraltı Dünyası',summary:'Aileler, ittifaklar, bölge nüfuzu ve hukuki baskı.',salary:18000,startCash:9000,skill:'Strateji',skillValue:55,ranks:['Sokak Bağlantısı','Ekip Lideri','Bölge Yöneticisi','Aile Masası','Yeraltı Patronu']};
  CAREERS.politics={name:'Siyaset ve Güç',summary:'Kamuoyu, siyasi masa, ittifaklar ve itibar.',salary:24000,startCash:16000,skill:'İkna',skillValue:58,ranks:['Danışman','İlçe Temsilcisi','Meclis Üyesi','Bakanlık Ekibi','Güç Odağı']};

  const storyArcs=[
    ['Kırılgan İttifak','Ortaklık masasında şartlar ağırlaştı.','İş dünyası'],['Mahallede Gerilim','Rakip grup sınırını zorlamaya başladı.','Yerel yönetim'],['Gizli Dosya','Eski bir kayıt yeniden gündeme geldi.','Adliye'],['Aile Sınavı','Aileden biri verdiğin karara karşı çıktı.','Aile konseyi'],['Kamuoyu Krizi','Şehirde adın manşetlere taşındı.','Basın merkezi'],['Sermaye Baskısı','Yatırımcılar kararını bekliyor.','Şirket merkezi'],['Kayıp Güven','En yakınındaki kişi senden açıklama bekliyor.','Şehir'],['Büyük Pazarlık','Masadaki taraflar son tekliflerini sundu.','Konsey']
  ];
  const scenePlaces=['İstanbul','Liman bölgesi','Merkez plaza','Eski mahalle','Belediye binası','Özel hastane','Aile konağı','Gece kulübü','Adliye koridoru','Sanayi bölgesi'];
  const sceneSpeakers=['Danışman','Aile büyüğü','Gazeteci','Avukat','Ortak','Komiser','Sevgilin','Bölge temsilcisi'];
  const sceneTexts=['Bu karar yalnızca bugünü değil, önümüzdeki yılları da etkileyecek.','Masadaki herkes senden bir şey bekliyor; kimse karşılıksız destek vermiyor.','Geçmişte yaptıkların unutulmadı. Şimdi sonuçlarıyla yüzleşmen gerekiyor.','Şehirde dengeler değişiyor. Bir taraf güç kazanırken diğeri geri adım atmayacak.','Yakınların başarılarını izliyor; fakat kayıpların bedelini de birlikte ödüyor.','Önünde üç yol var. Her biri farklı bir kapı açarken başka bir kapıyı kapatacak.','Güçlü görünmek kolay; güveni korumak çok daha zor.'];
  for(let i=0;i<56;i++){
    const arc=storyArcs[i%storyArcs.length],age=31+Math.floor(i*14/55),district=['merkez','liman','sanayi','eskiMahalle','geceHayati','zenginSemt','disMahalle','yonetim'][i%8];
    CAREER_STORY.push({age,place:scenePlaces[i%scenePlaces.length],speaker:sceneSpeakers[i%sceneSpeakers.length],title:\`\${arc[0]} · Dosya \${String(i+1).padStart(2,'0')}\`,text:\`\${arc[1]} \${sceneTexts[i%sceneTexts.length]} \${arc[2]} bu gelişmenin merkezinde.\`,choices:[
      {title:'Ağırlığını koy ve masayı yönet',outcome:'Güç kazandın; ancak rakiplerin seni daha yakından izliyor.',effects:{stats:{itibar:2,baski:2},career:{xp:20},law:{heat:2},districts:{[district]:{influence:5,heat:2}}}},
      {title:'Anlaşma yap, uzun vadeli güven kur',outcome:'Kısa vadeli kazancın azaldı; yeni bir müttefik kazandın.',effects:{stats:{guven:4,adalet:2},relations:{ally:5},career:{xp:16},districts:{[district]:{publicSupport:5}},factions:{civic:{trust:3}}}},
      {title:'Geri çekil ve kayıpları sınırla',outcome:'Bir fırsatı kaçırdın; fakat kaynaklarını ve güvenliğini korudun.',effects:{career:{xp:10,security:5},life:{stress:-4},law:{heat:-3},districts:{[district]:{heat:-5}}}}
    ]});
  }

  const districtData=[
