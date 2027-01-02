# Soru Cevap – Kendini Tanıma Testi

Bu klasör, ana depodaki diğer uygulama dosyalarına dokunmadan eklenmiş bağımsız bir web uygulamasıdır.

## Özellikler
- Kolay, orta ve zor seviyeleri için ayrı paylaşılabilir bağlantılar.
- Katılımcı adı ve cevaplarının Supabase veritabanına kaydedilmesi.
- Zor seviye: 10 soru. Sekiz uzun senaryolu çoktan seçmeli soru ve iki isteğe bağlı açık uçlu soru.
- Zor seviyenin sonunda her seçilmiş cevabı ayrı yorumlayan kişiselleştirilmiş karakter portresi. Sekiz senaryolu seçimin tamamı; ana profil, ilişki yaklaşımı, güçlü yanlar, dikkat noktaları ve soru bazlı yorumlara katkı verir.
- Açık uçlu cevaplarda görülen temalar da yoruma eklenir.
- Katılımcı tarayıcısı diğer kişilerin cevaplarını okuyamaz.
- Test sahibi, bağlı Supabase yönetim araçları üzerinden katılımcıları ve cevapları görüntüleyebilir.

## Canlı sayfa
Ana sayfa: https://soru-cevap-three.vercel.app/

Seviye bağlantıları:
- Kolay: https://soru-cevap-three.vercel.app/?level=kolay
- Orta: https://soru-cevap-three.vercel.app/?level=orta
- Zor: https://soru-cevap-three.vercel.app/?level=zor

## Yorumun niteliği
Zor seviye sonucu seçilen sekiz senaryolu cevabın her biri için özel yorumlar, cevaplardan oluşan eğilim profili ve açık uçlu yanıtlardaki tema eşleşmeleriyle kurallı olarak oluşturulur. Cevap seti değiştiğinde ana profil ve soru bazlı yorumlar da değişir. Eğlence ve öz değerlendirme amaçlıdır; bir yapay zekâ klinik değerlendirmesi, bilimsel kişilik testi veya kesin kişilik tanımı değildir.

## Veri güvenliği
Tarayıcıda yalnızca Supabase URL'si ve publishable key bulunur. Bu anahtar herkese açık istemciler içindir; erişim RLS politikalarıyla sınırlandırılmıştır. Secret/service-role anahtarı bu klasöre konulmamalıdır.
- Katılımcılar aktif testleri ve soruları okuyabilir.
- Katılımcılar yalnızca cevap gönderimi yapabilir.
- Cevap tablosu anonim istemcilerden okunamaz, güncellenemez veya silinemez.
- Açık uçlu cevaplar kişisel olabilir. Katılımcı gönderimden önce cevaplarının test sahibine iletileceğini görür; paylaşmak istemediği soruyu boş bırakabilir.

## Veritabanı
Supabase projesi: `soru-cevap-anket` (EU Central).
Tablolar: `quiz_sets`, `quiz_questions`, `quiz_responses`.

Test sahibi sonuçları bu sohbet üzerinden istediğinde bağlı Supabase yönetim bağlantısıyla okunabilir. Örnek SQL:
```sql
select
  r.participant_name,
  q.slug as seviye,
  r.created_at,
  r.answers,
  r.reflection
from public.quiz_responses r
join public.quiz_sets q on q.id = r.quiz_id
order by r.created_at desc;
```

## Yayınlama notu
Kaynak kodu GitHub deposundadır. Vercel yayını bu klasördeki kaynak dosyaların bir kopyasından oluşturulur; GitHub-Vercel otomatik bağlantısı henüz etkin değil. Kod değişirse yayına ayrıca güncelleme yapılmalıdır.
