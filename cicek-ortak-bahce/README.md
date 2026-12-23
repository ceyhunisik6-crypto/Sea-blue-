# Birlikte Büyütelim 🌷

İki kişinin aynı çiçeği internet üzerinden, sırayla sulayarak 30 sulamada tam açtırdığı mobil uyumlu web uygulaması.

## Oyun kuralları

- Bahçeyi kuran kişi ilk sulamayı yapar.
- Sonraki başarılı sulama hakkı diğer kişiye geçer; sıra 1 ve 2 olarak dönüşümlüdür.
- İstanbul saatine göre bir takvim gününde en fazla bir sulama kabul edilir.
- Sulama yapılmayan gün için büyüme verilmez. Sıra, son başarılı sulamadan sonra bekleyen kişide kalır.
- Çiçek 30 başarılı sulamada tam açar.
- Bahçe en fazla iki katılımcı kabul eder.
- Katılımcı anahtarları tarayıcıda cihaz bazında saklanır; davet kodunu bilen üçüncü kişi ikinci yeri aldıktan sonra katılamaz.

## 1. Supabase veritabanı

Yeni bir Supabase projesi açın. SQL Editor içinden `supabase/schema.sql` dosyasının tamamını çalıştırın.

Bu şema:
- Bahçe ve sulama kayıtlarını kalıcı olarak saklar.
- Doğrudan tablo erişimini kapatıp yalnızca doğrulama yapan RPC fonksiyonlarını açar.
- Günlük tek sulama kuralını İstanbul takvim gününe göre kontrol eder.
- Eşzamanlı iki sulama isteğini satır kilidi ve benzersiz kısıtlarla engeller.
- Katılımcı erişimini sunucuda doğrulanan gizli katılımcı anahtarıyla sınırlar.

## 2. Uygulama bağlantısı

GitHub'da `cicek-ortak-bahce/config.js` dosyasını açın ve şu iki alanı doldurun:

```js
window.CICEK_CONFIG = {
  supabaseUrl: "https://PROJECT_REF.supabase.co",
  supabasePublishableKey: "sb_publishable_..."
};
```

Project URL ve publishable key, Supabase Dashboard > Connect bölümünden alınır. **Secret key veya service_role anahtarını tarayıcıya koymayın.**

## 3. GitHub Pages

Depo ayarlarında Settings > Pages bölümünden Build and deployment kaynağını **GitHub Actions** olarak seçin. `main` dalına bu klasörde yapılan değişiklikler `.github/workflows/deploy-cicek.yml` iş akışını çalıştırır.

Sayfa adresi şu biçimde olur:

`https://ceyhunisik6-crypto.github.io/Sea-blue-/cicek-ortak-bahce/`

Bu adres, GitHub Pages dağıtımı başarıyla tamamlandıktan sonra açılır.

## 4. İki kişinin kullanımı

1. İlk kişi sayfayı açar, kapıyı açar, ismini yazar ve bahçeyi kurar.
2. Uygulama özel bir davet bağlantısı üretir. İlk kişi bağlantıyı diğer kişiye gönderir.
3. İkinci kişi bağlantıyı açar ve kendi ismini yazarak bahçeye katılır.
4. İlk sulama kurucuya, sonraki sulama ikinci kişiye aittir. Her sulama iki telefondaki ortak kaydı günceller.

## Yerel önizleme

Statik dosyaları bir web sunucusu üzerinden açın. Supabase URL/key ve SQL şeması eklenmeden gerçek sulama kaydı yapılamaz; uygulama bu durumu açıkça gösterir.