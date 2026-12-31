# MysteryK İngilizce

İngilizceyi başlangıçtan ileri seviyeye (A1-C1) kadar adım adım öğrenebileceğin bir uygulama. Gramer, kelime, oyunlar, seyahat diyalogları ve yapay zekâ ile sohbet bir arada. Tarayıcında çalışır, hesap açman gerekmez.

**▶️ [Uygulamayı tarayıcıda aç](https://gizemkarahanci.github.io/MysteryK-Ingilizce-Ogrenme/)** (kurulum gerekmez, telefonda da çalışır)

![MysteryK İngilizce ana sayfası](docs/ekranlar/ana-sayfa.png)

| Gramer | Etkinlikler | Yurt Dışında |
|---|---|---|
| ![Gramer konuları](docs/ekranlar/gramer.png) | ![Oyunlar ve testler](docs/ekranlar/etkinlikler.png) | ![Seyahat senaryoları](docs/ekranlar/seyahat.png) |

## Neler var?

- **Gramer:** 89 konu, 1.000'den fazla soru, Türkçe anlatım ve sık yapılan hatalar
- **Kelimeler:** Yaklaşık 4.000 kelime, örnek cümleler ve çevirileriyle
- **Fiil halleri:** 200 düzensiz, 362 düzenli fiil
- **Etkinlikler:** Testler, eşleştirme oyunu, hızlı tur ve seviye sınavı dahil 10 etkinlik
- **Yurt Dışında:** 20 seyahat senaryosu, hazır diyaloglar ve kalıplar
- **AI Sohbet:** Gemini ile İngilizce yazışma, hatalara Türkçe açıklama
- **Seslendirme:** Kelimeleri ve cümleleri tarayıcının İngilizce sesiyle dinleme
- **İlerleme takibi:** XP, günlük seri, yıldızlar ve seviye rozetleri

## Kendi bilgisayarında çalıştırma

[Node.js](https://nodejs.org) 22 veya üstü gerekir.

**Windows:** Projeyi indir ve `MysteryK Baslat.bat` dosyasına çift tıkla. İlk açılışta gerekli paketler yüklenir, sonra uygulama tarayıcıda açılır.

**Komut satırı:**

```bash
git clone https://github.com/gizemkarahanci/MysteryK-Ingilizce-Ogrenme.git mysteryk
cd mysteryk/app
npm install
npm run dev
```

Ardından tarayıcıda http://localhost:5173 adresini aç.

## AI Sohbet

Bu bölüm için kendi Gemini API anahtarın gerekir. Diğer bölümler anahtarsız çalışır.

1. [Google AI Studio](https://aistudio.google.com/api-keys) sayfasından bir anahtar oluştur.
2. Uygulamada **AI Sohbet** sayfasını aç, anahtarı yapıştır ve kaydet.

Anahtar yalnızca tarayıcında saklanır. Sohbete yazdıkların Google'a gönderilir, bu yüzden kişisel bilgi yazma.

## Gizlilik

Hesap açmak gerekmez. İlerlemen yalnızca kullandığın tarayıcıda saklanır, tarayıcı verilerini silersen ilerlemen de silinir.

## Geliştirme

React, TypeScript ve Vite ile yapıldı. Komutlar `app` klasöründe çalıştırılır:

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Uygulamayı başlatır |
| `npm run build` | Yayına hazır sürümü oluşturur |
| `npm run lint` | Kodu denetler |
| `npm run test:e2e` | Tarayıcı testlerini çalıştırır (Google Chrome gerekir) |
