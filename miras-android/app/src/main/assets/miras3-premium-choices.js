/* Miras 3.2 — conditional, career-specific premium story choices. */
(function(root){
 'use strict';
 const routes=root.Miras3Content&&root.Miras3Content.ROUTES;
 if(!routes)throw new Error('Miras3Content must load before premium choices.');
 function chapter(routeId,n){
  const route=routes[routeId],scene=route&&route.chapters.find(x=>Number(x.chapter)===n);
  if(!scene)throw new Error('Missing premium-choice scene '+routeId+'/'+n);
  return scene;
 }
 function addWriter(routeId,n,index,flag){
  const scene=chapter(routeId,n),choice=scene.choices[index];
  if(!choice)throw new Error('Missing gate choice '+routeId+'/'+n+'/'+index);
  choice.effects=choice.effects||{};
  choice.effects.flags=Object.assign({},choice.effects.flags||{});
  choice.effects.flags[flag]=true;
 }
 function add(routeId,n,choice){
  const scene=chapter(routeId,n);
  if(scene.choices.some(x=>x.id===choice.id))return;
  const base=scene.choices[0],speaker=choice.storyEchoSpeaker;
  choice.worldPacketId=base.worldPacketId;
  choice.factionId=base.factionId;
  choice.critical=true;
  choice.effects=choice.effects||{flags:{},resources:{}};
  const sourceFlag=Object.keys(choice.effects.flags||{})[0];
  choice.exitSeal={opens:[routeId+':premium:'+choice.id],seals:[]};
  choice.pendingConsequences=[{
   id:choice.id+'_delayed_consequence',factionId:choice.factionId,
   dueAfterSceneAdvances:4,maxDeferral:2,
   condition:{flags:sourceFlag?{[sourceFlag]:true}:{}},
   event:{sceneId:choice.id+'_aftermath',cast:['player',speaker],turns:[{
    speaker,emotion:'guarded',
    line:choice.storyEchoLine+' Bu kararın kaydı kapanmadı; bir sonraki hesaplaşmada bu tercihin kime ne kaybettirdiği yeniden konuşulacak.'
   }]},
   effects:{flags:{[choice.id+'_consequence_fired']:true},relationships:{[speaker]:-2}},
   exitSeal:{opens:[routeId+':consequence:'+choice.id],seals:[]}
  }];
  scene.choices.push(choice);
 }
 // A sealed family letter is a persistent clue, not an automatic criminal path.
 add('underworld',11,{
  id:'uw11_secure_fathers_letter',title:'Babadan kalan mühürlü mektubu teslim al, açmadan sakla',
  detail:'Cem’in bulduğu zarfı teslim alırsın. Mührü bozmaz, kopyasını çıkarmadan aile kasasında korursun.',
  outcome:'Nesrin mektubun eve dönmesine razı oluyor; Sarp ise zarfın varlığını öğrendiğinde yüzünü değiştiriyor. Mektup artık senin sorumluluğunda ve sonraki hesaplaşmalarda açılabilecek bir kapı.',
  storyKind:'underworld_letter_seal',storyEchoSpeaker:'nesrin',storyEchoLine:'Mektubu saklamayı seçtin. Benden istediğin tek şey, onu aileyi yeniden borca sokacak bir silaha çevirmemen.',storyEchoDelay:2,
  effects:{flags:{underworld_father_letter_found:true},resources:{relationships:{nesrin:5,cem:4,sarp:-2},loyalty:{liman_ekibi:2}}}
 });
 // Opening the letter and weaponising its names is only possible after the player secured it.
 add('underworld',13,{
  id:'uw13_open_fathers_letter',title:'Mektubu aç, içindeki isimleri şantaj kozu yap',
  detail:'Mühürlü belgeyi açarsın. İsimleri doğrulamadan yaymak yerine, içerideki kişilere hesap soracağın kirli bir pazarlığın parçası hâline getirirsin.',
  outcome:'Sarp mektubun açıldığını öğreniyor ve aile kasasının anahtarını geri istiyor. Demirhan tarafı masaya oturuyor; fakat artık senden bağımsız bir hamle bekliyor. Aile güveni kırılırken yeraltındaki pazarlık gücün artıyor.',
  requires:{flags:{underworld_father_letter_found:true}},
  storyKind:'underworld_letter_blackmail',storyEchoSpeaker:'sarp',storyEchoLine:'Mektuptaki isimleri koz yaptın. Şimdi o isimlerden biri senin adını da kendi defterine yazdı.',storyEchoDelay:2,
  effects:{flags:{underworld_father_letter_opened:true},resources:{stainAdd:['underworld_letter_blackmail'],relationships:{sarp:-24,nesrin:-18,cem:-10},loyalty:{liman_ekibi:-8,demirhan:10}}}
 });
 // The opposing-table offer appears only after the player crosses the line in the expert-report scene.
 addWriter('law',12,1,'law_opposing_offer_open');
 add('law',13,{
  id:'law13_sell_client_file',title:'Müvekkilin dosyasını karşı masaya sat',
  detail:'Karşı tarafın temsilcisine, müvekkilin aleyhine kullanabileceği gizli bilgileri verirsin. Hızlı bir anlaşma ve yeni bir çevre kazanabilirsin; fakat vekâlet güvenini bilerek kırarsın.',
  outcome:'Baran vekâletini geri çekiyor. Selin, bürodaki erişimini kapatıp dosya hareketlerini kayıt altına alıyor. Karşı masa sana yeni bir teklif sunuyor; ancak artık mesleki itibarın ve müvekkilinin güveni bu kararın gölgesinde kalacak.',
  requires:{flags:{law_opposing_offer_open:true}},
  storyKind:'law_client_sale',storyEchoSpeaker:'baran',storyEchoLine:'Dosyamı sana emanet etmiştim. Karşı tarafa sattığın şey yalnızca bir belge değildi; sana duyduğum güvendi.',storyEchoDelay:2,
  effects:{flags:{law_client_sold:true},resources:{stainAdd:['law_client_sale'],relationships:{baran:-30,selin:-18,murat:8},loyalty:{baro_buro:-10,karsi_taraf_burosu:12}}}
 });
 // A compromised internal audit can unlock a bribery/cover-up route in the police career.
 addWriter('public',11,1,'police_compromised_record_open');
 add('public',13,{
  id:'pol13_bribe_close_case',title:'Rüşveti kabul et, dosyayı kapatıp ortağını hedef göster',
  detail:'İç denetimdeki açığı para ve nüfuz karşılığında örtbas edersin. Dosya kapanır; fakat ortağının siciline düşen leke ve soruşturmanın gerçek izi kalır.',
  outcome:'Leyla kapanan dosyanın kayıtlarını karşılaştırıyor ve imza zincirindeki tutarsızlığı fark ediyor. Erdem kısa süreliğine seni koruyor, sonra aynı pazarlığın kendisini de bağladığını söylüyor. Rüşvet dosyası artık senin ve ortağının arasında büyüyen bir sır.',
  requires:{flags:{police_compromised_record_open:true}},
  storyKind:'police_file_bribe',storyEchoSpeaker:'leyla',storyEchoLine:'Dosyayı kapattığını sanıyorsun. Ben kayıtların kaybolmadığını biliyorum; ortağının adını da bu işten ayıramazsın.',storyEchoDelay:2,
  effects:{flags:{police_file_bribed:true},resources:{stainAdd:['police_file_bribe'],relationships:{erdem:-25,leyla:-18,mert:-8},loyalty:{emniyet_birimi:8,savcilik:-12}}}
 });
 // A race-to-the-bottom pricing decision unlocks a shadow-company financing path.
 addWriter('entrepreneur',13,1,'trade_shadow_supplier_open');
 add('entrepreneur',14,{
  id:'ent14_shell_company',title:'Paravan şirket üzerinden gizli tedarik hattı kur',
  detail:'Gerçek maliyeti ve tedarik sorumluluğunu saklayan bir ortaklık kurarsın. Kısa vadede büyüme hızlanır; fakat tedarik zincirinin kime bağlı olduğu artık açık değildir.',
  outcome:'Esra sözleşme kayıtlarını isteyince Nihat iki ayrı defter tuttuğunu kabul ediyor. Yeni finansman kapısı açılıyor ama ilk denetimde açıklaman gereken bir şirket ilişkisi doğuyor. Bu büyüme, temiz tedarikçi güvenini kalıcı biçimde zedeliyor.',
  requires:{flags:{trade_shadow_supplier_open:true}},
  storyKind:'trade_shell_company',storyEchoSpeaker:'esra',storyEchoLine:'Şirket adını değiştirmek tedarik zincirini değiştirmiyor. Gerçek ortaklığı açıklamadığın sürece yeni sipariş vermeyeceğim.',storyEchoDelay:2,
  effects:{flags:{trade_shell_company_opened:true},resources:{stainAdd:['trade_shell_company'],relationships:{esra:-20,nihat:8},loyalty:{supplier_network:-10,shadow_supplier:12}}}
 });
 // A silent correction can unlock the option to sell source access to a sponsor network.
 addWriter('creator',13,1,'creator_sponsor_offer_open');
 add('creator',14,{
  id:'creator14_sell_source_access',title:'Kaynağı sponsor ağına sat, ayrıcalıklı erişim al',
  detail:'Kaynağın kimliğini ve görüşmenin kapsamını sponsor bağlantılarına verirsin. Yeni gelir ve özel erişim kazanabilirsin; fakat haber kaynağının güvenliğini ve kanalın editoryal bağımsızlığını riske atarsın.',
  outcome:'Eda sana güvenini kaybediyor ve kaynakla yaptığı görüşmeleri durduruyor. Mert sponsorun istediği özel erişimi sağlamaya çalışıyor. İzleyici henüz gerçeği bilmiyor; fakat kaynağın kimliği artık kontrol edemediğin bir çevrede dolaşıyor.',
  requires:{flags:{creator_sponsor_offer_open:true}},
  storyKind:'creator_source_sale',storyEchoSpeaker:'eda',storyEchoLine:'Bize konuşan kişinin kimliğini koruyacağına söz vermiştin. Sponsorun erişim talebi, o sözü ortadan kaldırmıyor.',storyEchoDelay:2,
  effects:{flags:{creator_source_sold:true},resources:{stainAdd:['creator_source_sale'],relationships:{eda:-28,deniz:-12,mert:6},loyalty:{editorial_team:-12,sponsor_network:10}}}
 });
 root.Miras3PremiumChoices={installed:true,choiceCount:6};
})(window);
