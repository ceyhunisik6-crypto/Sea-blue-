# YERİN ALTI — Android

YERİN ALTI, mevcut MİRAS Android/WebView oyun projesi üzerine geliştirilmektedir. Bu ürün, Godot geçiş prototipinden ayrı olarak mevcut oyun motorunu, kayıt sistemini, hikâye verisini ve kariyer/dünya simülasyonunu korur.

## Ürün yönü
- Kömür siyahı ve antrasit paneller, koyu kırmızı vurgular, altın renkli kaynak göstergeleri.
- Tam ekran sinematik ana menü ve karakter oluşturma.
- Bölüm/hikâye akışı ve kalıcı kritik kararlar.
- Sekiz etkileşimli İstanbul bölgesi ve etki alanı.
- Karargâh, ekip üyeleri, ajanlar ve ilişkiler.
- Telefon/mesajlar ve Y-417 istihbarat dosyası.
- Şirketler, ekonomi, operasyonlar ve kısa karar tabanlı görevler.
- Çevrimdışı oyun ve cihaz üzerinde kayıt.

## Android
- Minimum sürüm: Android 7.0 (API 24).
- Oyun WebView içinde yerel HTML, CSS, JavaScript ve SVG görselleriyle çalışır.
- Normal oyun akışı için uzak CDN veya internet bağlantısı gerekmez.
- Paket kimliği: `com.miras.oyun`.

## Derleme
GitHub Actions üzerindeki **Build YERİN ALTI Android APK** iş akışı, hikâye bütünlük testlerini, UI regresyon testlerini, Android paket doğrulamasını ve APK imza kontrolünü çalıştırır.

Üretilen CI APK'sı test/debug imzalıdır. Play Store yayını öncesinde üretim anahtarıyla imzalama, gerçek Android cihazlarda görsel/işlevsel QA ve mağaza paket kontrolleri tamamlanmalıdır.

## Referans tasarım
`docs/superpowers/specs/2026-12-31-yerin-alti-reference-ui-design.md` ekran ve görsel yönünü; `docs/superpowers/plans/2026-12-31-yerin-alti-reference-ui-plan.md` uygulama sırasını tanımlar.
