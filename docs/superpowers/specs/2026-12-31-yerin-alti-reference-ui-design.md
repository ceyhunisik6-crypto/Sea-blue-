# YERİN ALTI — Referans Arayüz ve Oynanış Tasarımı

## Amaç
Kullanıcının sağladığı iki mobil oyun tasarım panosunu ürün standardı kabul ederek mevcut MİRAS Android/WebView oyununu YERİN ALTI'na dönüştürmek. Hedef, yalnızca renkleri değiştirmek değil; ana menüden kritik karara kadar görsel dili, gezinmeyi ve oynanış döngüsünü aynı tutarlı deneyime taşımaktır.

## Yaklaşım
- **Seçilen:** Mevcut `miras-android` WebView oyun motoru ve kayıt düzeni korunacak; sunum katmanı modüler bir YERİN ALTI arayüzü olarak yenilenecek.
- **Reddedilen:** Godot geçiş prototipini büyütmek; bu yol mevcut MİRAS sistemlerini ve kayıt temellerini taşımıyor.
- **Reddedilen:** Ekran görsellerini tek bir statik resim olarak oyuna koymak; menüler, harita, kararlar ve kaynaklar gerçek etkileşimli bileşenler olmalı.

## Görsel hedef
Kömür siyahı ve antrasit paneller, koyu kırmızı vurgu, sıcak altın metrikler, İstanbul gece görselleri, karakter portreleri, dosya/kanıt kartları, kontrollü gölgeler ve net tipografi. Mobil ekranlarda yatay taşma ve dar sütun yok; içerik kaydırılabilir, kaynak göstergeleri üstte ve beşli ana gezinme altta sabit.

## Ekranlar
1. Ana menü / kayıtlar / devam et.
2. Karakter oluşturma: ad, soyad, cinsiyet, portre, geçmiş ve başlangıç yolu.
3. Hikâye ve bölüm seçimi: 15 bölüm, 72 sahne, sahne portresi, üç kritik karar.
4. Şehir haritası: sekiz tıklanabilir bölge, nüfuz, halk desteği ve baskı.
5. Karargâh / ekip: karakter, ajan ve kaynak yönetimi.
6. İlişkiler ve ittifaklar: güven, sadakat, korku, yakınlık ve sırlar.
7. Telefon / mesajlar: karakterlerden gelen mesajlar, konuşmalar ve yanıtlar.
8. İstihbarat: Y-417 dosyası, delil durumu, şüphe ve bilgi seviyesi.
9. Şirketler / ekonomi: nakit, gelir, gider, borç ve yatırım kararları.
10. Operasyonlar / mini görevler: planla, uygula, sonuçları oyuna işle.
11. Kritik karar / sonuç: seçimlerin anlık ve gecikmeli etkileri.

## Oynanış döngüsü
Karakterini oluştur → hikâyeye gir → ekip ve kaynaklarını geliştir → şehir ve kurumlar arasında kararlar ver → görevleri tamamla → ilişkiler ve soruşturma sonuçlarını gör → sezon finaline ulaş. Her işlem aynı oyun durumunu kullanır ve yerel kayda yazılır.

## Korunacaklar
Mevcut 15 bölüm / 72 sahne hikâyesi, karakter hafızası ve konuşmaları, sekiz şehir bölgesi, altı güç odağı, Y-417 soruşturması, şirket ekonomisi, mini olay havuzu, eski MİRAS kayıt altyapısı ve çevrimdışı çalışma.

## Teknik sınırlar
- Var olan Android WebView kabuğu korunacak.
- İnternet izni normal oyun akışı için eklenmeyecek.
- Minimum Android sürümü API 24 (Android 7).
- Üretilen görseller yerel Android asset'lerinden yüklenecek; harici CDN bağımlılığı olmayacak.
- Godot geçiş dalı bu ürünün kaynak temeli olmayacak.

## Başarı ölçütleri
CI'da hikâye/oyun regresyonları ve yeni UI smoke testleri geçmeli; sekiz bölgenin tamamı etkileşimli olmalı; UI aksiyonları oyun durumunu ve kaydı güncellemeli; Android APK imza ve paket doğrulamasından geçmeli. Gerçek cihaz testi ayrıca yapılmalı.
