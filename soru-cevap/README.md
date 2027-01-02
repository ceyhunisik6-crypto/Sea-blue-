# Soru Cevap – Kendini Tanıma Testi

Bu klasör, RafTakip uygulamasının mevcut dosyalarına dokunmadan aynı depoya eklenmiş bağımsız bir web uygulamasıdır.

## Özellikler
- Kolay, orta ve zor seviyeleri için ayrı paylaşılabilir bağlantılar.
- Katılımcı adı, çoktan seçmeli cevaplar ve isteğe bağlı açık uçlu yanıtlar.
- Cevaplardan üretilen kısa, kural tabanlı tema yorumu.
- Yanıtlar Supabase veritabanına kaydedilir.
- Katılımcı tarayıcısı diğer kişilerin cevaplarını okuyamaz.
- Test sahibi, bağlı Supabase yönetim araçları üzerinden kayıtları sorgulayabilir.

## Bağlantılar
Yayınlandıktan sonra ana sayfa:
`https://<github-kullanici>.github.io/<repo-adi>/soru-cevap/`

Seviye bağlantıları:
- `?level=kolay`
- `?level=orta`
- `?level=zor`

## Veri güvenliği
Tarayıcıda yalnızca Supabase URL'si ve publishable key bulunur. Bu anahtar herkese açık istemciler içindir; erişim RLS politikalarıyla sınırlandırılmıştır. Secret/service-role anahtarı bu klasöre konulmamalıdır.
- Katılımcılar aktif testleri ve soruları okuyabilir.
- Katılımcılar yalnızca cevap gönderimi yapabilir.
- Cevap tablosu anonim istemcilerden okunamaz, güncellenemez veya silinemez.
- Açık uçlu cevaplar kişisel olabilir. Katılımcı bunu bilerek gönderir ve istediği soruyu boş bırakabilir.

## Veritabanı
Bağlı Supabase projesi: `soru-cevap-anket` (EU Central).
Tablolar: `quiz_sets`, `quiz_questions`, `quiz_responses`.

Sahibinin sonuçları incelemesi için Supabase SQL Editor / bağlı Supabase MCP kullanılabilir. Örnek:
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

## GitHub Pages
Bu klasör için workflow `.github/workflows/soru-cevap-pages.yml` dosyasındadır. GitHub deposu ayarlarında Pages kaynağı **GitHub Actions** olmalıdır. İlk yayın sonrası Actions çalışma sonucunda sayfa adresini doğrulayın.
