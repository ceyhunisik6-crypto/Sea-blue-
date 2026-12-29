/* Miras 3.2 authored depth pass C — premium branch aftermaths. */
(function(root){
 'use strict';
 const routes=root.Miras3Content&&root.Miras3Content.ROUTES;
 if(!routes)throw new Error('Miras3Content must load before depth pass C.');
 const TEXT={
  uw11_secure_fathers_letter:"Nesrin, zarfın açılmadan kasaya konulmasını şart koşuyor ve anahtarın kimde bulunduğunun iki kişi tarafından kayda alınmasını istiyor. Cem teslim anını doğrulayacak. Sarp mektubun içeriğini öğrenemediği için huzursuz; fakat mühür bozulmadığından henüz aile içinde bir suçlama başlayamıyor. Bu karar sana bir koz değil, daha sonra hangi bilginin ne zaman açılacağını belirleyen sorumluluk veriyor.",
  uw13_open_fathers_letter:"Mektuptaki isimlerin her biri ayrı bir kayıtla doğrulanmadan dışarı çıkarılmayacak. Sarp, aile kasasının erişimini sınırlandırmaya çalışırken Nesrin evdeki belgelerin kopyasını güvenli yerde tutuyor. Demirhan tarafı pazarlığı sürdürmek isteyecek; ancak mektupta adı geçen kişiler artık senin de kim olduğunu biliyor. Bir sonraki karşılaşma, yalnızca para pazarlığı değil, aile içindeki sadakatin de sınavı olacak.",
  law13_sell_client_file:"Verdiğin bilginin hangi tarihte ve hangi kanaldan aktarıldığı büro kayıtlarına yansıyor. Baran'ın vekâleti bırakmasıyla dosyanın yeni temsilcisi delil zincirini sorgulayacak. Selin erişim yetkilerini kapatıyor ve yazışmaları koruma altına alıyor. Karşı tarafın sunduğu menfaat kısa sürede mesleki riskin yerini tutmayacak. Bu tercih, sonraki dosyalarda güvenilirliğini ve hangi kurumların seninle çalışmak isteyeceğini değiştirecek.",
  pol13_bribe_close_case:"Ödeme kaydı ve imza zinciri iki farklı kayıtta iz bırakıyor. Leyla, kapatılan dosyanın neden yeniden açılabileceğini araştırıyor. Erdem, ortağının üzerine bırakılan sorumluluğun kendisini de korumadığını fark ediyor. Rüşvetin sağladığı geçici rahatlık, iç denetim raporu yayımlandığında sona erebilir. Bu aşamadan sonra saklanan her belge yeni bir soruşturma başlığına dönüşecek ve güvenilir tanıkların desteğini kaybedebilirsin.",
  ent14_shell_company:"Yeni tedarik hattı faturaları ve gerçek ortaklık yapısı incelendiğinde iki ayrı kayıt tutulduğu ortaya çıkabilir. Esra satın alma onayı vermeden önce tüm sözleşmeleri görmek istiyor. Nihat kısa vadeli fiyat avantajını savunsa da tedarik zincirinin gerçek sahibini açıklamadan güven kurmak mümkün değil. İlk denetimde bu ilişkiyi saklarsan finansman kapısı açılabilir; fakat işletmenin itibarı ve müşteriye verdiğin ürün garantisi ağır bir risk altına girer.",
  creator14_sell_source_access:"Kaynağın kimliği sponsor ağında dolaşmaya başlayınca Eda iletişim kanalını kapatıyor ve daha önce verdiğin gizlilik sözünü hatırlatıyor. Deniz, hangi dosyaların kopyalandığını tespit etmek için erişim kayıtlarını saklıyor. Mert sponsorun yeni taleplerini karşılamaya çalışsa da kaynağın güvenliği geri alınamayabilir. Bu karar bir gelir artışı değil, editoryal bağımsızlık ve kaynak koruma konusunda uzun süre taşınacak bir leke yaratıyor."
 };
 let applied=0,missing=[];
 Object.entries(TEXT).forEach(([id,extra])=>{
  let found=null;
  Object.values(routes).some(route=>route.chapters.some(scene=>scene.choices.some(choice=>{if(choice.id===id){found=choice;return true}return false})));
  if(!found){missing.push('missing premium choice '+id);return}
  if(!found.m32DepthOutcome){found.outcome+='\n\n'+found.detail+' '+extra;found.m32DepthOutcome=true;applied++;}
 });
 root.Miras3DepthAuthoredC={applied,missing};
 if(missing.length)throw new Error(missing.join('; '));
})(window);
