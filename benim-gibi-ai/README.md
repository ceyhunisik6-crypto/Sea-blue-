# Benim Gibi AI — Android

Onaylı cevap taslağı hazırlayan yerel Android WhatsApp asistanı.

## İlk sürüm
- WhatsApp / WhatsApp Business bildirimlerini Android NotificationListenerService ile algılar.
- Bildirim hızlı yanıt eylemi mevcutsa kullanıcı onayından sonra yanıtı göndermeyi dener.
- Kullanıcı mesaj taslağını göndermeden önce düzenleyebilir.
- Kullanıcı örnek mesaj/cevap çiftleri ekleyebilir; onaylanmış cevaplar da yerel üslup örneği olur.
- Mesaj taslakları ve üslup örnekleri uygulamanın özel SharedPreferences alanında cihazda tutulur.

## Sınırlar
- Bu ilk sürüm büyük dil modeli değildir; tamamen cihazda çalışan kural tabanlı bir taslak üreticisidir.
- Yalnızca Android bildiriminde gösterilen mesaj metnine erişir; WhatsApp sohbet veritabanını okumaz.
- Bildirimde hızlı yanıt eylemi yoksa gönderim düğmesi kapalı kalır; kullanıcı taslağı kopyalayıp WhatsApp'tan elle gönderebilir.
- Android/WhatsApp sürümleri hızlı yanıt davranışını değiştirebilir. Gerçek telefonda test zorunludur.
- Uygulama kullanıcı onayı olmadan mesaj göndermez.

## APK
APK, GitHub Actions iş akışının başarılı olması halinde `app-debug.apk` adıyla Actions artifact olarak yayınlanır.
