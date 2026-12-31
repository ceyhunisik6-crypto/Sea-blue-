# YERİN ALTI Referans Arayüz Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Mevcut MİRAS Android/WebView oyun sistemlerini koruyarak YERİN ALTI'nı sağlanan sinematik mobil tasarım ve oynanış akışına dönüştürmek.

**Architecture:** Mevcut HTML/JavaScript durum motoru ve yerel kayıtlar korunur. Yeni bir son-kat UI patch'i tek ortak mobil kabuk ve ekran render işlevleri sağlar; tüm butonlar mevcut YERİN ALTI durum motoruna bağlanır. Yerel WebP/SVG art asset'leri kullanılır; ayrı Godot prototipi kaynak alınmaz.

**Tech Stack:** Android WebView, HTML/CSS, vanilla JavaScript, Python build patch scripts, Node.js VM regression tests, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-31-yerin-alti-reference-ui-design.md`

## Global Constraints
- 15 bölüm ve 72 hikâye sahnesi korunacak.
- Sekiz şehir bölgesi ve altı güç odağı korunacak.
- Y-417, karakter ilişkileri/hafızası, ekonomi, ajan simülasyonu ve yerel kayıtlar aynı state motorunda kalacak.
- Minimum Android API 24.
- Normal oyun akışı çevrimdışı kalacak; CDN bağımlılığı eklenmeyecek.
- Beşli alt gezinme mobil ekranda sabit kalacak; içerik tek sütunda daralmayacak.

## Review Focus
- 320–390 px dar ekranlarda harita/ekip kartları harf harf dikey akmayacak.
- Uzun Türkçe karakter adları ve mesajlar kart dışına taşmayacak.
- Boş kayıt ve dolu kayıt menüleri doğru davranacak.
- Yetersiz nakit ve kilitli kararlar yanlışlıkla uygulanmayacak.
- Mesaj/operasyon/harita aksiyonları yalnızca görsel değişiklik değil, kalıcı oyun durumu değişikliği yapacak.

---

### Task 1: Build pipeline regressions
**Files:**
- Create: `miras-android/tests/yerin_alti_story_patch_smoke.py`
- Create: `miras-android/tests/yerin_alti_ui_regressions.cjs`
- Modify: `.github/workflows/miras-android.yml`
- Modify: `miras-android/patches/yerin_alti_story.py`

- [ ] Story patch smoke test: geçerli küçük HTML fixture üzerinde patch'i çalıştır ve exit code 0 bekle.
- [ ] UI regression: 11 ekran, 8 bölge, Y-417, portrait art ve state persistence davranışını gerçek render fonksiyonlarıyla test et.
- [ ] Workflow bu testleri art arda çalıştırmalı; testler tamamlanmadan APK derlenmemeli.
- [ ] Story patch'in Python log satırını gerçek Python değişkenleriyle düzelt.

### Task 2: Local art pack and Android constraints
**Files:**
- Create: `miras-android/visual/yerin-art-pack.zip`
- Modify: `miras-android/app/build.gradle`
- Modify: `miras-android/README.md`
- Modify: `.github/workflows/miras-android.yml`

- [ ] Asset paketini build sırasında `app/src/main/assets/art` altına çıkar.
- [ ] Kapak, dört portre ve İstanbul gece arka planını asset doğrulamasına ekle.
- [ ] minSdk değerini 24 yap ve README'yi güncelle.

### Task 3: Shared cinematic mobile shell
**Files:**
- Create: `miras-android/patches/yerin_alti_reference_ui.py`
- Modify: `.github/workflows/miras-android.yml`

- [ ] Üst kaynak çubuğu, tam ekran içerik alanı ve beşli alt navigasyonu oluştur.
- [ ] Ana menüde kapak art'ı, yeni kariyer, devam et, kayıtlar ve son gelişmeleri göster.
- [ ] Mobil CSS'te `min-width:0`, taşma kırma, tek sütun fallback ve safe-area desteklerini uygula.

### Task 4: Core reference screens
**Files:**
- Modify: `miras-android/patches/yerin_alti_reference_ui.py`
- Modify: `miras-android/tests/yerin_alti_ui_regressions.cjs`

- [ ] Karakter oluşturma ve bölüm listesi ekranlarını bağla.
- [ ] Sekiz bölge haritasını tıklanabilir yap.
- [ ] Ekip/karargâh ve ilişkiler ekranlarını portreler ve metriklerle çiz.
- [ ] Telefon/mesaj ve Y-417 istihbarat ekranlarını mevcut mesaj ve soruşturma durumuna bağla.
- [ ] Şirketler/ekonomi ekranında yatırım ve gelir işlemlerini state'e yaz.

### Task 5: Gameplay loop and decisions
**Files:**
- Modify: `miras-android/patches/yerin_alti_reference_ui.py`
- Modify: `miras-android/tests/yerin_alti_ui_regressions.cjs`

- [ ] Operasyon planı ve dört kısa kurgu görevi ekle.
- [ ] Her görev oyun kaynaklarını, ilişkileri, nüfuzu veya soruşturmayı değiştirip kaydetmeli.
- [ ] Kritik karar ekranı hikâye motorunun üç seçeneğine bağlanmalı.
- [ ] Gecikmeli sonuçlar ve karakter konuşmaları mevcut dünya motorunda kalmalı.

### Task 6: Full verification and APK
**Files:**
- Modify: `miras-android/README.md`
- Verify: `.github/workflows/miras-android.yml`

- [ ] Story patch smoke, legacy, career/world, story and UI regressions pass.
- [ ] APK source hash, local assets, package ID and signature verified.
- [ ] APK generated from the main MİRAS Android project and Release link verified.
- [ ] 360x800, 393x873 and 430x932 responsive screenshots reviewed before claiming visual completion.
