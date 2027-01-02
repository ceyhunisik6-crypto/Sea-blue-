# Soru Cevap – Kendini Tanıma Testi

Bu klasör, RafTakip uygulamasının mevcut dosyalarına dokunmadan aynı depoya eklenmiş bağımsız bir web uygulamasıdır.

## Özellikler
- Kolay, orta ve zor seviyeleri için ayrı paylaşılabilir bağlantılar.
- Katılımcı adı, çoktan seçmeli cevaplar ve isteğe bağlı açık uçlu yanıtlar.
- Cevaplardan üretilen kısa, kural tabanlı tema yorumu.
- Yanıtlar ayrı Supabase veritabanına kaydedilir.
- Katılımcı tarayıcısı diğer kişilerin cevaplarını okuyamaz.
- Test sahibi, bağlı Supabase yönetim araçları üzerinden kayıtları sorgulayabilir.

## Canlı sayfa
Ana sayfa: https://soru-cevap-three.vercel.app/

Seviye bağlantıları:
- Kolay: https://soru-cevap-three.vercel.app/?level=kolay
- Orta: https://soru-cevap-three.vercel.app/?level=orta
- Zor: https://soru-cevap-three.vercel.app/?level=zor

## Veri güvenliği
Tarayıcıda yalnızca Supabase URL'si ve publishable key bulunur. Bu anahtar herkese açık istemciler içindir; erişim RLS politikalarıyla sınırlandırılmıştır. Secret/service-role anahtarı bu klasöre konulmamalıdır.
- Katılımcılar aktif testleri ve soruları okuyabilir.
- Katılımcılar yalnızca cevap gönderimi yapabilir.
- Cevap tablosu anonim istemcilerden okunamaz, güncellenemez veya silinemez.
- Açık uçlu cevaplar kişisel olabilir. Katılımcı bunu bilerek gönderir ve istediği soruyu boş bırakabilir.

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
Kaynak kodu GitHub deposundadır. Mevcut Vercel yayını GitHub içindeki bu klasörün bir kopyasından oluşturuldu; GitHub-Vercel otomatik bağlantısı bu hesapta henüz etkin değil. Kod değişirse yayına da ayrıca güncelleme yapılmalıdır.
