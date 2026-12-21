# HijyenLab sitesi: 5. denetim, 18 denetçinin ortak raporu

**Tarih:** 18 Aralık 2026
**Hazırlayan:** Kurul sekreterliği. 18 denetçi raporu ve yeni bulguların doğrulama kararları birleştirildi; bu rapora yeni görüş eklenmedi.
**Ayrıntılı raporlar:** `calisma/reports/denetim-5/denetciler/` (f1, f2, f3, f4, f5, atlas, nordlicht, maison, iberica, volga, carpathia, levant, bogazici, meridian, harbor, haiku, sonnet, opus).

> Not: Bu raporda adı geçen denetçiler gerçek firmalar değil; her biri ayrı ayrı çalıştırılmış, farklı uzmanlık rolü verilmiş yapay zekâ denetçileridir.

**Kapsam:** Kullanıcının kesin kararları (ör. sitede fiyat olmaması, mevcut görsellerin aynen kullanılması, raf ömrü, ilk ekrandaki müşteri paketleri) ve bu turun kapsamı dışında bırakılan konular değerlendirilmedi. Tasarım Atölyesi'nin içi başka ekibin işi; yalnız ana siteden görünen kutusu ele alındı.

**Sık geçen terimler (kısaca):**
- **CLS:** Sayfa açılırken içeriğin kayma miktarı. Google'ın "iyi" sınırı 0,1.
- **LCP:** Sayfanın en büyük öğesinin ekrana gelme süresi. "İyi" sınırı 2,5 saniye.
- **Canonical:** Sayfanın Google'a "asıl adresim budur" dediği etiket.
- **hreflang / x-default:** Google'a bir sayfanın diğer dillerdeki karşılıklarını, x-default ise dil eşleşmeyen ziyaretçiye gösterilecek varsayılan sayfayı bildiren etiketler.
- **RTL:** Sağdan sola yazılan düzen (Arapça).
- **Şema (JSON-LD):** Google'a ürün, makale ve şirket bilgisini düzenli biçimde veren arka plan kodu.
- **Paylaşım kartı:** Sayfa WhatsApp, LinkedIn gibi yerlerde paylaşılınca çıkan önizleme görseli.
- **srcset:** Tarayıcının ekran boyutuna göre küçük ya da büyük görsel kopyasını seçmesini sağlayan HTML özelliği.
- **WCAG:** Web erişilebilirliği için uluslararası kurallar (A ve AA düzeyleri).
- **Kanibalizasyon:** Aynı sitedeki iki sayfanın Google'da aynı arama terimi için birbiriyle yarışması.
- **Bölünmez boşluk:** Sayı ile birimin (25×30 cm, 70–80 °C) satır sonunda ayrılmasını engelleyen özel boşluk karakteri.

---

## 1. Yönetici özeti

1. **Site yayına hazır; ortalama puan 7,4'ten 8,5'e çıktı.** 1. turun beş denetçisi ortalama 6,8'den 8,4'e, 2. turun on denetçisi 7,8'den 8,7'ye yükseldi. Hiçbir denetçi "yayına çıkamaz" demiyor; 18 denetçinin 18'i de puanını artırdı.
2. **O günkü kritik sorunların hepsi kapandı:** Arapça sayfanın 10.000 px yana taşması, yabancı dillerde yanlış canonical, 231 sayfanın elle kurulması (35–50 saat), görsellerin kişisel GitHub hesabında olması. Kurulum artık tek eklentiyle 15–25 dakika, site işi yaklaşık 1 iş günü; prova ve geri alma düğmesi var.
3. **En sık tekrarlanan yeni sorun: yabancı dillerde telefon yok.** Kullanıcının onayladığı "yabancı dillerde menüde telefon" kararı uygulanmamış; telefon yalnız alt bilgide, yabancı ürün sayfalarında hiç yok (6 denetçi, doğrulandı).
4. **Telefonda ürün sayfalarının ilk ekranında WhatsApp ve telefon yok;** alt şerit ancak 800–900 px kaydırınca çıkıyor. Rulo sayfasında küçük telefonda hiçbir düğme görünmüyor (5 denetçi, doğrulandı).
5. **Atölye kutusunun kapağı yabancı alıcıya "fiyatınızı görün" diyor,** oysa yabancı dil atölyesi fiyat göstermiyor. Yalnız 3. adımın yazısı değişmeli (3 denetçi, doğrulandı).
6. **360 px telefonda çerez şeridi ana "Logonuzla fiyat alın" düğmesini örtüyor;** 390 px'te sorun yok (4 denetçi, doğrulandı).
7. **Arapça ana sayfada üç küçük ama görünür iş kaldı:** düz metin Arapça yazı tipiyle çizilmiyor, paylaşım kartı diğer dillerin şablonunda değil, "Oshibori" aynı sayfada iki farklı yazımla geçiyor.
8. **Bundan sonraki kazanç koddan çok içerikten gelecek:** gerçek blog tarihleri, adı olan yazar, tesis fotoğrafı, LinkedIn, yerel arama kelimeleri ve ürün adlarının her dilde tek biçimde yazılması.

---

## 2. Puan tablosu

"O gün" puanı, denetçinin o turdaki puanıdır (10 üzerinden). Claude modelleri 11 Aralık'ta sayısal puan vermemişti.

| # | Denetçi | Uzmanlık | O gün | Bugün | Fark |
|---|---|---|---|---|---|
| 1 | Firma 1 | B2B kurumsal site ajansı | 6,9 | 8,4 | +1,5 |
| 2 | Firma 2 | Çok dilli siteler, uluslararası SEO | 7,0 | 8,6 | +1,6 |
| 3 | Firma 3 | Sosyal medya ve marka | 6,4 (toplantı sonrası 6,0) | 8,3 | +1,9 |
| 4 | Firma 4 | Performans ve kod kalitesi | 6,6 (ilk rapor 6,9) | 8,4 | +1,8 |
| 5 | Firma 5 | UX, dönüşüm, metin yazarlığı | 7,0 | 8,4 | +1,4 |
| 6 | Atlas Dijital | Genel dijital ajans | 7,6 | 8,7 | +1,1 |
| 7 | Nordlicht Studio | Almanca pazar (DACH) | 7,8 | 8,6 | +0,8 |
| 8 | Maison Pixel | Marka tasarımı, Fransızca/İtalyanca | 7,8 | 8,6 | +0,8 |
| 9 | Ibérica Web | İspanyolca/İtalyanca pazar | 7,6 | 8,6 | +1,0 |
| 10 | Volga Interactive | Rusça/Bulgarca pazar | 7,6 | 8,3 | +0,7 |
| 11 | Carpathia Labs | Rumence/Yunanca, Balkanlar | 8,2 | 8,9 | +0,7 |
| 12 | Levant Digital | Arapça, Körfez, RTL | 7,6 | 8,6 | +1,0 |
| 13 | Boğaziçi Büyüme | Türkiye, WhatsApp satış | 8,2 | 8,9 | +0,7 |
| 14 | Meridian Erişim | Erişilebilirlik | 8,0 | 8,8 | +0,8 |
| 15 | Harbor B2B | İhracat, B2B satış | 7,8 | 8,6 | +0,8 |
| 16 | Yazılımcı gözü: Claude Haiku | Kod ve metin (hızlı tarama) | ~6 (sonradan tahmin) | 8,0 | +2,0 |
| 17 | Yazılımcı gözü: Claude Sonnet | Kod, çeviri, metin | – | 8,4 | – |
| 18 | Yazılımcı gözü: Claude Opus | Derin kod, mimari, teslim paketi | – (sonradan tahmin ~6) | 8,5 | – |

**Ortalamalar:**

| Grup | O gün | Bugün | Fark |
|---|---|---|---|
| 1. tur (6 Aralık, Firma 1–5) | **6,8** (6,78) | 8,4 (8,42) | +1,6 |
| 2. tur (8–12 Aralık, 10 firma) | **7,8** (7,82) | 8,7 (8,66) | +0,8 |
| Claude incelemesi (11 Aralık) | puan yok | 8,3 (8,30) | – |
| Puanı olan 16 denetçi (Haiku tahmini dahil) | 7,4 (7,38) | 8,5 (8,52) | +1,1 |
| **Bugün, 18 denetçinin hepsi** | – | **8,5** (8,53) | – |

En düşük bugünkü puan 8,0 (Haiku), en yüksek 8,9 (Carpathia Labs, Boğaziçi Büyüme). En büyük artış, o gün en sert eleştiriyi yapan 1. tur denetçilerinde.

---

## 3. O gün / bugün karşılaştırması

Eski ortak raporlardaki (6.12 beş firma, 9.12 on firma, 11.12 Claude incelemesi, 12.12 toplantı özeti) en önemli konular. Durum: **Düzeldi / Kısmen / Duruyor**.

| # | Konu | O gün ne denmişti | Bugün | Kanıt |
|---|---|---|---|---|
| 1 | Arapça ana sayfa telefonda yana taşıyor | ~10.000 px yatay kayma, ilk ekran beyaz (kritik, 5/5) | **Düzeldi** | 321 adres 360 ve 390 px'te taşma 0 (F1); 11 dil × 4 genişlik taşma 0 (F3, Sonnet) |
| 2 | Ana fiyat aracı DENEME sürümüne gidiyor | Atölye talep kaydetmiyor (kritik) | **Kısmen** | Kutu atolye.hijyenlab.com'u açıyor, altında WhatsApp yedek yolu var (F1, F3, F4). Atölyenin kendi kaydı başka ekibin doğrulamasında |
| 3 | Yabancı dillerde canonical Türkçe sayfayı gösteriyor | Düzeltme webmastera bırakılmış (kritik) | **Düzeldi** | Eklenti yanlış canonical'ı siliyor, x-default'u İngilizceye bağlıyor, kurulum sonunda kontrol ediyor (F2, F4, Opus) |
| 4 | 231 sayfanın elle kurulumu | 35–50 saat, yüksek hata riski | **Düzeldi** | Tek eklenti 319 sayfayı, başlıkları, dil bağlarını ve görselleri kuruyor; 15–25 dk, prova ve "Her şeyi geri al" var (bütün denetçiler) |
| 5 | Görseller kişisel GitHub hesabında | Bağımlılık riski | **Düzeldi** | Pakette github.io 0; her şey sitenin kendi alanından (F1, F2, F4, Opus) |
| 6 | Birbiriyle çelişen talimatlar | İki talimat, dağınık paket | **Düzeldi** | Zipte yalnız eklenti ve tek talimat; eskiler "GEÇERSİZ (ARŞİV)". Teslim kökünde eski dosyalar kalmış (F1, F2, F5) |
| 7 | ~300 Google başlığı elle girilecek, alt sayfalar ana sayfa başlığını taşıyor | Kurulumun en riskli adımı | **Düzeldi** | 319 başlığın hepsi farklı, 315'i 60 karakter altında; eklenti kendisi yazıyor (F2, Nordlicht, Opus) |
| 8 | Ana sayfa telefonda çok uzun | ~21–22 ekran (18.150 px) | **Düzeldi** | 390 px'te 7.735 px, yaklaşık 9 ekran; referanslar ilk kaydırmada (F2, F5) |
| 9 | Ana sayfa ağır, gömülü stil, Google Fonts beklemesi | 92–103 KB gömülü stil, uzak yazı tipi | **Düzeldi** | Stil ayrı ve önbelleğe alınabilir dosyada; yazı tipleri yerelde; HTML 226 KB'tan 116 KB'a (F1, F2, F4) |
| 10 | Masaüstünde sayfa kayması (CLS) | 0,18–0,26 | **Düzeldi** | Masaüstünde CLS 0. Telefonda yavaş bağlantıda yeni, aralıklı bir zıplama bulundu (F4, doğrulandı) |
| 11 | Yavaş telefonda LCP | 4,1–4,5 sn | **Kısmen** | 2,1–2,5 sn; Türkçe ana sayfa sınıra çok yakın (F4) |
| 12 | Arapça ana sayfada ölçüler ters | "30×25" gibi, 30/30 ters | **Kısmen** | Ana sayfada 14'te 1 kaldı (BM41 kartı); ürün ve blogda 0 (Levant) |
| 13 | Fransızca rulo sayfası baştan sona eğik | Bozuk ölçü kutusu (yüksek) | **Düzeldi** | Eğik öğe 0, seçici 4 ayrı kutu (Maison) |
| 14 | Özel koku için en az sipariş çelişkili | Sayfadan sayfaya farklı | **Düzeldi** | Ana sayfada rakam yok, ürün sayfaları kendi kuralını yazıyor (Maison, Ibérica, Carpathia) |
| 15 | Ürün sayfası WhatsApp mesajı ürünü söylemiyor | "Merhaba, bilgi almak istiyorum." | **Kısmen** | 5 üründe ürün adı var; ısıtıcı sayfası 11 dilde hâlâ genel (Carpathia, Boğaziçi, doğrulandı) |
| 16 | Fiyat/numune düğmeleri ürünü atölyeye taşımıyor | Ürünsüz ana sayfaya dönüş | **Düzeldi** | ?urun=BM12, ?numune=1&urun=… (Atlas, Boğaziçi) |
| 17 | Blogda WhatsApp ve alt şerit yok | Yüksek önem | **Düzeldi** | 22/22 TR, 210/210 yabancı blog sayfasında WhatsApp (Boğaziçi) |
| 18 | Ölçüm boşlukları | Form önemli etkinlik değil, yazılı teklif yanlış sayılıyor, atölyede ölçüm yok | **Kısmen** | Hepsi düzeldi; ama ürün sayfası numune tıklaması hâlâ hl_atolye sayılıyor (Carpathia, doğrulandı) |
| 19 | Paylaşım kartları | 319 sayfanın yalnız 11'inde, yabancılar İngilizce kart | **Kısmen** | 319/319 sayfada kendi dilinde kart; ama AR ana sayfa kartı yarım ve 30 yabancı kartta Türkçe yazılı paket var (F3, Maison, doğrulandı) |
| 20 | "Türkiye'nin en iyi" ve Türkiye'ye dayanan güven cümlesi | Kanıtsız iddia, yabancıya Türkiye vurgusu | **Düzeldi** | Pakette 0 kez; "Önde gelen otellerin tercih ettiği" (F1, F5, Ibérica, Carpathia) |
| 21 | H1 genel slogan ("En iyilerin tercihi") | Anahtar kelime yok | **Düzeldi** | 11 dilde H1 ürünü ve üreticiyi söylüyor (F2, F3, F5) |
| 22 | Mikrodalgada 100°C | Teknik olarak yanlış, güvenlik notu yok | **Kısmen** | "100°C" kalktı; "ortalama 10 saniye" cümlesinde güç (watt) ve buhar uyarısı yok (F1, F3, F5) |
| 23 | Blogda tarih ve insan yazar yok | Deneyim izi zayıf | **Kısmen** | Tarih var ama 231 yazının hepsi 6 Aralık; yazar kurum (10 denetçi) |
| 24 | Tesis, ekip, vaka kanıtı yok | "Kendi tesisimizde" kanıtsız | **Duruyor** | Tek adres ofis; tesis fotoğrafı yok. Çekim yayından sonraki ilk aya planlı (F1, F5) |
| 25 | Çerez kutusu telefonda ilk ekranı kaplıyor | ~170 px, düğmeyi örtüyor | **Kısmen** | 83 px'lik şerit; 390 px'te düğmeler serbest, 360 px'te ana düğme örtülü (F5, Opus, doğrulandı) |
| 26 | 70–80 °C ve 360 px alt şerit ("WhatsAp/p") bölünüyor | 11 dilde görünüm hatası | **Düzeldi** | Büyük yazı tek satır; şerit 50 px tek satır. Gövde metninde sayı-birim bölünmesi sürüyor (Carpathia, Nordlicht, Maison) |
| 27 | Isıtıcı adı "banyo havlupanı" anlamında | 5 dilde yanlış adres | **Düzeldi** | /de/heisstuchwaermer/ vb., eski adresler 301 ile yönleniyor (F2, Nordlicht). DE blog adresinde eski ad kalmış |
| 28 | Oshibori yazım karışıklığı | Latin/Kiril/Arap karışık, cümle ortası büyük harf | **Kısmen** | RU/BG/EL ve SEO dosyalarında kural uygulanmış; AR ana sayfada iki yazım (Sonnet, doğrulandı) |
| 29 | Kontrast hataları (sekme, Pantone, Hemen Ara, alt şerit) | 2,42–3,44:1 | **Düzeldi** | axe 28 ölçümde kontrast hatası 0 (Meridian, F4) |
| 30 | Dil seçici ana sayfaya gidiyor | Ürün karşılığına gitmiyor | **Düzeldi** | Aynı ürünün diğer dildeki sayfasına gidiyor (F2, Ibérica, Opus) |
| 31 | Menüde ürünler ve Blog yok | Gezinme eksik | **Düzeldi** | Ürünler ▾, Blog, teklif düğmesi (Atlas, Harbor) |
| 32 | Küçük dokunma alanları | 16–19 px bağlantılar | **Kısmen** | Telefonda büyük ölçüde düzeldi; alt bilgi dil bağlantıları ve 3 metin bağlantısı 18–19 px (Meridian, doğrulandı) |
| 33 | "İstediğiniz kadar saklayın" ile "2 yıl" çelişkisi | Ana sayfada | **Kısmen** | Ana sayfadan kalktı, sıcak/soğuk sayfasına taşınmış (Nordlicht, doğrulandı) |
| 34 | Kiril harfler yedek yazı tipiyle | Marka yazı tipi yok | **Kısmen** | Ana ve ürün sayfalarında düzeldi; RU/BG bloglarında Kiril hâlâ yedek yazı tipiyle (Volga) |
| 35 | Kanıtsız metin cümleleri ("dermatoloğa göre", "1959", "her ülkeye") | Doğrulanmalı | **Duruyor** | 10, 22 ve birçok sayfada duruyor (F5, F3) |
| 36 | LinkedIn ve bölgesel kanallar yok | Yurt dışı güveni eksik | **Duruyor** | Talimatta "açılınca eklenecek"; yayından sonraya planlı (9 denetçi) |
| 37 | ISO numaraları rozetten taşıyor | Görünüm hatası | **Düzeldi** | Numara dairenin altında (Opus); ama fr'de telefonda rozet yazıları çakışıyor (Maison, doğrulandı) |
| 38 | Yabancı bloglar olmayan "Design Studio"ya yönlendiriyor | Kırık akış | **Düzeldi** | Atölye her dilde açık (/yd/) (F4, F5) |

---

## 4. Ortak görüşler

En az 3 denetçinin birlikte söylediği ve doğrulamada "yanlış" çıkmamış bulgular, önem sırasıyla. "(D)" doğrulamada "doğru" bulunduğunu gösterir.

| # | Bulgu | Önem | Destekleyenler |
|---|---|---|---|
| 1 | **Yabancı dillerde telefon yalnız alt bilgide.** Üst menüde ve ilk ekranda yok, 66 yabancı ürün sayfasında tel: bağlantısı 0. KARARLAR.md satır 15'teki "yabancı dillerde telefon" uygulanmamış; kararı geri alan kayıt yok. Şirket şemasının yabancı iletişim kaydında da telefon yok. (D) | Orta–yüksek | Firma 3, Firma 5, Nordlicht, Volga, Sonnet, Harbor (6) |
| 2 | **Telefonda ürün sayfalarının ilk ekranında WhatsApp ve telefon yok.** Alt şerit açılışta ekran dışında (translateY 84 px); rulo sayfasında küçük telefonda hiçbir düğme görünmüyor. Masaüstünde de ürün sayfası ilk ekranında WhatsApp yok. (D) | Yüksek | Boğaziçi, Firma 5, Nordlicht, Ibérica, Firma 1, Opus (6) |
| 3 | **Atölye kapağı yabancı alıcıya fiyat vaat ediyor** ("See your price", "Preis sehen", "Vea su precio"…); yabancı atölye fiyatsız ve kutu metni "teklifiniz 2 saatte" diyor. (D) | Yüksek | Harbor, Nordlicht, Ibérica (3) |
| 4 | **360 px telefonda çerez şeridi ana düğmeyi örtüyor;** "Ücretsiz numune" tamamen altta kalıyor. 390 px'te düğmeler serbest, yalnız destek satırı örtülüyor. (D) | Orta | Firma 5, Opus, Haiku, Harbor (4) |
| 5 | **Ürün adı ve terimler dillerde tek biçimde değil:** RU rulo için üç ad, DE'de Feuchttuch/Erfrischungstuch karışık, RO rulate/rulou, ES WhatsApp mesajında eski ad, AR'de Oshibori iki yazım. (RU ve AR maddeleri D) | Orta | Volga, Firma 2, Haiku, Nordlicht, Carpathia, Sonnet, Ibérica, Opus, Atlas, Levant, Boğaziçi (11) |
| 6 | **Arapça ana sayfa Oshibori'yi aynı sayfada hem Latin hem Arapça harfle yazıyor;** H1'de Latin büyük harf, meta açıklamada Arapça. (D) | Orta | Sonnet, Opus, Atlas, Levant, Boğaziçi (5) |
| 7 | **Isıtıcı sayfasının WhatsApp mesajı 11 dilde ürünü söylemiyor;** diğer 5 ürün sayfasında ürün adı var. (D) | Orta | Carpathia, Boğaziçi, Ibérica (3) |
| 8 | **Yabancı dillerde ilk ekrandaki e-posta adresi ikiye bölünüyor** (info@ / hijyenlab.com). Arapçada "@" işaretinin sola kayıp kaymadığı konusunda iki doğrulama farklı sonuç verdi (aşağıda bölüm 6). Bölünme her durumda var. (F3 maddesi D) | Düşük–orta | Firma 1, Firma 3, Atlas, Carpathia, Levant (5) |
| 9 | **Yerel yazı tipi her yere bağlanmamış:** AR ana sayfada düz metnin büyük kısmı cihazın yazı tipiyle; RU/BG bloglarında Kiril yedek yazı tipiyle. (AR maddesi D) | Orta | Levant, Firma 3, Volga (3) |
| 10 | **Telefonda görseller gereğinden büyük, srcset az:** referans paketleri 420 px indirilip 105 px'te gösteriliyor; ana sayfada 52 görselin yalnız 9–12'sinde srcset var. (D) | Orta | Firma 4, Nordlicht, Boğaziçi, Maison, Opus (5) |
| 11 | **Belge rozeti bölümü telefonda sorunlu:** 360 px'te 8 rozetin 4'ü görünmüyor ve kaydırma ipucu yok; fr'de rozet yazıları birbirine giriyor; alt yazılar 7,5–11 px. (F1 ve Maison maddeleri D) | Orta | Firma 1, Atlas, Maison, Sonnet, Opus (5) |
| 12 | **Küçük dokunma hedefleri:** alt bilgideki dil bağlantıları 19 px (WCAG 2.5.8'in 24 px sınırı altında), "Nasıl sunulur →" gibi bağlantılar 18 px. (D) | Düşük–orta | Meridian, Firma 4, Atlas, Maison, Sonnet, Firma 3 (6) |
| 13 | **Şirket şeması yabancı dillere uygun değil:** açıklama Türkçe (yalnız TR/EN), yabancı iletişim kaydında telefon yok, blok JavaScript ile ekleniyor. (Harbor maddesi D) | Düşük–orta | Harbor, Ibérica, Firma 2, Levant, Opus (5) |
| 14 | **Yerel arama kelimeleri zayıf:** ES "toallitas refrescantes/monodosis" 0–1, IT "salviettine al limone" 0, AR "فوطة" 0, TR ürün sayfalarında "İstanbul/toptan" 0; anahtar kelimeler arama verisine dayanmıyor. (Ibérica maddesi D) | Orta | Ibérica, Firma 2, Levant, Boğaziçi (4) |
| 15 | **Blog yazılarının hepsi aynı tarihli (6 Aralık), yazar kurum.** Gerçek yayın tarihi ve adı olan yazar yok. | Düşük–orta | Firma 1, Firma 2, Firma 3, Firma 4, Firma 5, Atlas, Maison, Ibérica, Carpathia, Harbor (10) |
| 16 | **LinkedIn yok** (sameAs'te yalnız Instagram ve X). Talimatta "açılınca eklenecek". | Düşük (planlı) | Atlas, Nordlicht, Maison, Ibérica, Volga, Carpathia, Levant, Boğaziçi, Harbor (9) |
| 17 | **Sayı ile birim arasında bölünmez boşluk yok;** "25×30 / cm", "70–80 / °C", "14 400" dar ekranda bölünüyor. | Düşük | Nordlicht, Maison, Ibérica, Volga, Levant (5) |
| 18 | **Tesis ve deneyim kanıtı yok** ("Her adım kendi tesisimizde" yazıyor, tek adres ofis, tesis fotoğrafı ve özgün üretim verisi yok). Çekim yayından sonraya planlı. | Orta (güven) | Firma 1, Firma 2, Firma 5 (3) |
| 19 | **"Her ülkeye ihracat" sözünün sitede kanıtı yok** (referanslarda ülke yok). | Düşük–orta | Firma 3, Firma 5, Harbor (3) |
| 20 | **Teslim klasörünün kökünde eski, yarım, işaretsiz dosyalar** (hijyenlab-google-sema.html, ELLE_KURULUM_TALIMATI.txt; kökte 48 öğe). Zip temiz olduğu için risk düşük. | Düşük | Firma 1, Firma 2, Firma 5 (3) |
| 21 | **Blogda "Bu yazıda…" kalıp girişler sürüyor.** | Düşük | Firma 1, Firma 3, Firma 5 (3) |

---

## 5. Ayrı görüşler

### 5.1 Denetçilere özgü önemli yorumlar

- **Firma 1 (B2B ajansı):** Bakım hâlâ kaynaktan derleyip yeniden kurarak yapılıyor; telefon numarası 319 dosyada geçiyor. Masaüstü ürün sayfalarının ilk ekranında WhatsApp yok. Arapça sayfa sorununun bütünüyle kapandığını 321 adreste tarayarak gösterdi.
- **Firma 2 (uluslararası SEO):** Ana sayfa başlığı ile ıslak mendil sayfası 7 dilde aynı terim için yarışıyor (kanibalizasyon, doğrulandı); yayından 4–6 hafta sonra Search Console'da izlenmeli. Yayın ertesi 319 sayfada hreflang taraması yapılmalı (bugün yalnız örnek sayfada kontrol var). AR adresleri İngilizce kalmış.
- **Firma 3 (sosyal medya):** Arapça ana sayfanın paylaşım kartı diğer 10 dilin şablonunda değil (doğrulandı). Etiketsiz Instagram bağlantısı "#FB" kodu alıyor; sosyal ekibe tek sayfalık UTM kuralı verilmeli. Okuma süreleri şişkin (359 kelimeye "4 dakika").
- **Firma 4 (performans/kod):** Telefonda yavaş bağlantıda açılış bölümü aralıklı olarak 286 px zıplıyor; nedeni HTML sırası ile görsel sıranın farklı olması, bu da klavye sırasını bozuyor (doğrulandı). Ana sayfa CSS'i yama üstüne yama: 437 !important, 11 neredeyse aynı dosya, toplam 1,55 MB (doğrulandı). Türkçe ana sayfanın LCP'si 2,5 sn sınırına çok yakın.
- **Firma 5 (UX/dönüşüm):** Metinde kanıtsız cümleler duruyor: "dermatoloğa göre" 10 sayfada, "1959" 22 sayfada. Klavye odak çizgisi koyu mavi ilk ekranda görünmüyor. TR formda "Mesaj formunu açın" düğmesi form açıkken de aynı yazıyı taşıyor.
- **Atlas Dijital (genel):** Ölçü kutuları hâlâ tıklanır düğme gibi görünüyor. Ürün sayfaları telefonda yaklaşık 11 ekran; SSS telefonda 4 soruyla sınırlanabilir.
- **Nordlicht Studio (Almanca):** "Lagern Sie sie, solange Sie möchten" cümlesi sıcak/soğuk sayfasına taşınmış ve aynı sayfadaki "2 Jahre" ile çelişiyor; doğrulamaya göre TR dahil büyük olasılıkla bütün dillerde var (doğrulandı). DE blog adresinde eski "handtuchwaermer" kalmış. Blog sayfalarında `<main>` bölgesi yok.
- **Maison Pixel (marka/FR-IT):** 10 yabancı dilde 40 sayfada ve 30 paylaşım kartında Türkçe "Islak havlu · Refreshing towel" yazılı paket görseli var (doğrulandı). Petrol renkli ana düğme açılıştaki koyu mavi zeminle 3:1'in altında karşıtlıkta; doğrulama bunun EN ve TR'de de olduğunu buldu. "Précieux même après usage" birebir çeviri kalıbı duruyor.
- **Ibérica Web (ES/IT):** Kebab vurgusu ES/IT'de 15–16 kez; İspanyol/İtalyan alıcıya uymayabilir. IT ısıtıcı sayfasında "per salviette per salviette" tekrarı. IT blog tablosu telefonda kesik ve kaydırma ipucu yok.
- **Volga Interactive (RU/BG):** Bulgarca WhatsApp hazır mesajı müşterinin ağzından "с Вашето лого" (sizin logonuzla) diyor (doğrulandı). "стек ресторанти" ifadesi 1 sayfadan 2 sayfaya çıktı (kötüleşti). Bulgarcada Viber yok.
- **Carpathia Labs (RO/EL/Balkanlar):** Ürün sayfası numune tıklamaları "hl_numune" yerine "hl_atolye" sayılıyor; numune talepleri raporlarda görünmeyecek (doğrulandı). Rumencede "logoul / logo-ul" karışıklığı 4 yerde kaldı.
- **Levant Digital (Arapça/Körfez):** Körfez'in arama dili (فوطة) ve "alkolsüz" bilgisi hâlâ yok. Arapçada binlik ayracı ondalık gibi okunabiliyor ("14,400").
- **Boğaziçi Büyüme (Türkiye/WhatsApp):** Ana sayfa ve blog WhatsApp'la satışta örnek düzeyde; asıl açık ürün sayfalarının ilk ekranı. Adres Haritalar'a bağlı değil, İşletme Profili yayından sonraya planlı. Tablette ürün sayfası ilk ekranında düğme yok.
- **Meridian Erişim (erişilebilirlik):** Atölye kapak videosu 26 saniyelik döngüde sürekli dönüyor, durdurma düğmesi yok (WCAG 2.2.2, A düzeyi; doğrulandı). Çerez şeridi kaynakta öne alınmış ama açılışta sayfa sonuna taşınıyor; klavyeyle 68.–98. adımda ulaşılıyor (o günkü 55–70'ten kötüleşti). Sıcak/soğuk kart odak gelince durmuyor.
- **Harbor B2B (ihracat):** Ürün sayfalarında nakliye bilgisi yok (teslim şekli, palet ölçüsü, ağırlık); bunlar yalnız ana sayfa SSS'inde (doğrulandı). Alt menüde ürün sırası dağınık; blogda paylaş düğmesi yok.
- **Claude Haiku:** Masaüstü ana sayfa 7.900 px'ten 8.951 px'e uzadı. Fransızca "Recommandez via WhatsApp" (tavsiye edin) yanlış anlam taşıyor; asıl kastedilen tekrar sipariş. "aucuns frais" yazım hatası.
- **Claude Sonnet:** 254 sayfada "içeriğe atla" hedefi (id="hl-icerik") iki kez tanımlı. Ana sayfada Organization şeması önizlemede görünmüyor; yayın günü Zengin Sonuçlar Testi ile bakılmalı.
- **Claude Opus:** Teslim paketinin sürümü belli değil; 18.12'de yeniden üretilmiş ama eklenti hâlâ 1.2.0, talimatta "Yüklenenle değiştir" adımı yok (doğrulandı). Telefonda sayfa içinde açılan atölyede "Sayfaya devam et" balonu seçenekleri örtüyor (Firma 5 de aynı şeyi gördü). Ana sayfa ilk açılış ağırlığı 1,26 MB'a çıktı.

### 5.2 Denetçilerin birbirinden ayrıldığı konular

- **Atölye kapak videosu:** Meridian ve Firma 4 videonun durdurulamamasını yayın öncesi iş sayıyor; diğer denetçiler bu konuya hiç değinmedi. İkisi de doğrulandı; bu yüzden yapılacaklar listesinde yer alıyor.
- **Arapça Oshibori yazımı hangi yöne çekilmeli:** Atlas ve Sonnet, Latin büyük harfli "Oshibori"nin Arapça satırda yönü bozduğunu söyleyip Arapça yazımı ya da RU/BG/EL'deki kuralı öneriyor; Levant ise kalan 3 Arapça yazımın da Latin "Oshibori"ye çekilmesini öneriyor. Maison, 12 Aralık masasında Latin yazımın kural gereği bırakıldığını hatırlatıyor. Ortak nokta: aynı sayfada tek biçim olmalı.
- **Mikrodalga cümlesi:** Firma 1, 3 ve 5 "ortalama 10 saniyede ısınır" cümlesine güç (watt) değeri ve buhar uyarısı eklenmesini istiyor. Haiku cümleyi kaynaksız saydı; doğrulama bunun kullanıcının kendi ürün bilgisi olduğunu buldu (bölüm 6). Uyarı ekleme önerisi ayrı bir öneri olarak duruyor, doğrulamaya girmedi.
- **Ana sayfa uzunluğu:** Telefonda bütün denetçiler kısalmayı olumlu buluyor; Haiku masaüstünde uzadığını, Opus tablette 10.902 px olduğunu söylüyor.
- **Arapça e-posta kartı:** Firma 3 "@info" diye ters göründüğünü söyledi ve doğrulandı; Levant aynı iddiayı yaptı ama ikinci doğrulama ekranda "info@" doğru sırada gördü. Sonuç: adresin ikiye bölündüğü kesin, "@" işaretinin yeri ekrana ve tarayıcıya göre değişebiliyor. `<bdi dir="ltr">` + bölünmeme iki durumu da çözer.
- **Kanibalizasyon:** Firma 2 ve Nordlicht ana sayfa ile mendil sayfasının aynı terimde yarıştığını söylüyor; Nordlicht önemini düşük buluyor, Firma 2 yayından sonra Search Console verisiyle karar verilmesini istiyor.
- **Yabancı dillerde e-posta kartı:** Atlas ve Carpathia ilk ekranda e-posta kartını olumlu ya da nötr görüyor; Sonnet, Firma 5 ve Volga onaylı karar gereği yerine telefon kartı istiyor. Firma 5, e-posta bilinçli seçildiyse KARARLAR.md'nin güncellenmesini öneriyor.

---

## 6. Doğrulamada çürütülen iddialar

| İddia | Denetçi | Neden çürütüldü |
|---|---|---|
| "Mikrodalgada ortalama 10 saniyede ısınır" kaynaksız bir iddia | Claude Haiku | Kaynak var: NOTLAR.md 50. satırda kullanıcının kendi ürün bilgisi. Yalnız "100°C" kısmı sonradan çıkarılmış. |
| "ISO 14001:2026" belge yılı kontrol edilmemiş | Claude Haiku | Kullanıcı açıkça onaylamış (NOTLAR.md satır 41, 158, 372). |
| Elle düzenlenen sayfa güncellemede sessizce atlanıyor | Firma 1 | Atlama sessiz değil: eklenti uyarı satırı veriyor, talimat 2.3c ne yapılacağını anlatıyor. Ayrı bir "yayından sonra güncelleme" başlığı yok, ama asıl iddia karşılanmış. |
| Almanca "recycelbar" cümlesi düzeltilmeli | Nordlicht Studio | Cümle kullanıcının bilinçli kararıyla duruyor (NOTLAR.md satır 158, 329); bu turun kapsamı dışında. |
| Tablet/masaüstünde WhatsApp'a iki dokunuşla ulaşılıyor, bu bir sorun | Boğaziçi Büyüme | Ölçüm doğru, ama sağ alttaki tek yüzen düğme kullanıcının Denetim 4'te onayladığı tasarım (NOTLAR.md satır 434-440). |
| Arapça e-posta kartında "@info" görünüyor | Levant Digital | İkinci doğrulamada 390, 360 ve 1280 px'te ilk satır "info@", ikinci satır "hijyenlab.com" doğru sırada görüldü. (Firma 3'ün aynı iddiası ise kendi doğrulamasında doğru çıktı; bkz. bölüm 5.2.) |

Kısmen düzeltilen ayrıntılar: Arapça paylaşım kartında paketin üstünde Arapça yazı var (eksik olan başlık ve şablon); İngilizce rulo sayfasının tablosunda palet başına koli sayısı var (eksik olan ölçü, ağırlık ve teslim şekli); Opus'un "390 px'te çerez kutusu açıklama satırını örtüyor" ek iddiası ölçülmedi, ama Haiku'nun aynı iddiası ekran görüntüsüyle doğrulandı.

---

## 7. Güçlü yönler

- **Kurulum eklentisi:** 319 sayfa, başlıklar, dil bağları ve görseller tek düğmeyle; ön kontrol, prova, ikinci basışta çoğaltmadan güncelleme, elle değiştirilen sayfaya dokunmama, iki seviyeli geri alma, kurulum sonunda canonical/başlık/çift Analytics kontrolü. 35–50 saatlik iş yaklaşık 1 iş gününe indi.
- **Teknik sağlık:** 320 sayfada konsol hatası, kırık bağlantı, kırık görsel ve bozuk şema 0; her sayfada tek H1; 11 dil × 4–5 genişlikte yatay taşma 0; masaüstü CLS 0.
- **Hız:** Yavaş telefonda LCP 4,1–4,5 sn'den 2,1–2,5 sn'ye; ürün sayfaları 1,2–1,6 sn, blog 0,8 sn. Stil ve yazı tipleri sitenin kendi alanında ve önbelleğe alınabilir.
- **Uluslararası SEO:** Canonical temizliği, x-default → İngilizce, 319 benzersiz başlık, dil seçici aynı ürünün karşılığına gidiyor, ısıtıcı adresleri düzeltilip eski adresler yönlendirildi.
- **Paylaşım:** 319 sayfanın hepsinde kendi dilinde 1200×630 paylaşım kartı (308 farklı görsel).
- **Satışa dönük ilk ekran (ana sayfa):** Ürünü söyleyen H1, önde WhatsApp ve telefon, petrol renkli "Logonuzla fiyat alın" ve "Ücretsiz numune"; ana sayfa telefonda 22 ekrandan 9 ekrana indi.
- **WhatsApp akışı:** Mesajlar bağlama göre değişiyor (ürün, blog konusu, tekrar sipariş); reklam kaynak kodu (#IG/#FB) çerezsiz olarak mesaja ekleniyor; blogların hepsinde WhatsApp var.
- **Yabancı alıcı:** E-postayla giden, ülke soran form; Incoterms, palet ve karışık palet bilgisi; Türkiye'ye dayanan güven cümlesi kalktı; dile göre kapak görselleri.
- **Erişilebilirlik:** axe 28 ölçümde kontrast ve ad hatası 0; 1.200'ü aşkın Tab adımında örtülen öğe 0; hareketi azalt tercihine uyuluyor.
- **Ölçüm:** Ürün, blog ve atölye olayları Analytics'e gidiyor; talimat önemli etkinlikleri tek tek yazıyor.
- **Dil kalitesi:** Almanca, Fransızca, İtalyanca, Rumence metin ana dilde yazılmış gibi; hitap ve birimler yerel kurala uygun.

---

## 8. Önerilen yapılacaklar

Yalnız doğrulamada "doğru" çıkan bulgulardan, öncelik sırasıyla. İlk 10 madde yayından önce önerilir.

1. ~~Yabancı dil atölye kapaklarında (görsel ve video) 3. adımı "fiyatınızı görün" yerine "teklifinizi alın" yapın; çizim aynı kalsın.~~ **Kapatıldı:** yabancı dillerde 3. adım "teklifinizi alın" (11 dil görsel + video, commit f56e803).
2. ~~Telefonda ürün sayfalarında alt WhatsApp/telefon şeridini açılıştan itibaren gösterin (rulo sayfası 360 px dahil).~~ **Kapatıldı:** 66 ürün sayfasında şerit telefonda açılıştan itibaren görünür (commit 68d024c).
3. ~~Yabancı dillerin üst menüsüne, ilk ekranına ve ürün sayfalarına kobalt telefon düğmesi ekleyin.~~ **Kapatıldı (18.12.2026):** kullanıcı 30.11 kararını teyit etti; yabancı dillerde e-posta ile devam.
4. ~~360×740 telefonda çerez şeridini tek satıra indirin ya da ilk ekran görselini kısaltın; dört düğme ve destek satırı şeridin üstünde kalsın.~~ **Kapatıldı (18.12.2026):** ≤380 px telefonda ilk ekran fotoğrafı kısaldı (paketler orantılı), çerez şeridi inceldi; "Logonuzla fiyat alın" 11 dilde şeridin üstünde. 390 px ve üstü değişmedi.
5. ~~Atölye kapak videosuna durdur/oynat düğmesi ekleyin ya da birkaç turdan sonra son karede durdurun.~~ **Kapatıldı (19.12.2026):** kapak köşesinde durdur/oynat düğmesi (klavyeyle de, 11 dilde ekran okuyucu adı); video 3 turdan sonra son karede durur; "hareketi azalt" açıkken hiç oynamaz.
6. ~~Yabancı dillerdeki üç Türkçe yazılı paket görselini (40 sayfa) ve 30 paylaşım kartını her dilin çevrilmiş paket görseliyle değiştirin, boş alt metni doldurun.~~ **Kapatıldı (19.12.2026):** 10 yabancı dilde 40 blog sayfasındaki 60 görsel o dilin paket görseliyle değişti (30 yeni 480 px boy), 60 boş alt metin dolduruldu, 30 paylaşım kartı yeniden üretildi. Not: araclar/uzman_d2_icerik.py hâlâ Türkçe adları yazıyor; yeniden çalıştırılırsa düzeltilmeli.
7. ~~Arapça ana sayfa paylaşım kartını diğer dillerin şablonuyla (logo, başlık, iki etiket) yeniden üretin.~~ **Kapatıldı (19.12.2026):** Sebep: sağdan sola düzende yazı sağ yarıya düşüyor, paket de sağ yarıya konduğu için yazıyı örtüyordu. araclar/paylasim_paket.py Arapçada paketi sol yarıya koyuyor; kart logo, başlık, alt satır ve iki etiketle yeniden üretildi. Diğer 10 dilin kartı değişmedi.
8. ~~Arapça ana sayfada yazı tipi sırasına "Noto Sans Arabic"i ekleyin ve ölçümle doğrulayın.~~ **Kapatıldı (19.12.2026):** kaynak/stil/parca/097-mockup-zemin.css'e lang="ar" alanlar için Blinker → Noto Sans Arabic sırası eklendi. Ölçüm (390 px, Arapça ana sayfa): yedek yazı tipine (DejaVu) düşen harf 3.791 → 4; Noto Sans Arabic 4.341 → 9.603. Japonca .jp yazısı hariç tutuldu.
9. ~~Arapça ana sayfada Oshibori'yi tek biçimde yazın (H1, gövde, menü ve meta açıklama aynı).~~ **Kapatıldı (19.12.2026, kullanıcı kararı):** Arapça ana sayfada her yerde "أوشيبوري"; ana başlıkta ve ürün kartı başlığında "أوشيبوري (Oshibori)". Ürünler menüsü (MENU_LISTESI) da "أوشيبوري". 360 px telefonda başlık uzadığı için Arapça H1 30 px (≤380 px); fiyat düğmesi alt kenarı 632, çerez şeridi 669. Dönüştürücü: reports/denetim-5/madde9_oshibori_ar.py. Not: diğer Arapça sayfalar (ürün, blog) bu maddenin dışında, Latin "Oshibori" geçen yerler var.
10. ~~Arapça e-posta kartındaki adresi `<bdi dir="ltr">` içine alıp bölünmez yapın (aynı düzeltmeyi bütün yabancı dillerin kartına uygulayın).~~ **Kapatıldı (19.12.2026, kullanıcı kararı):** 19.12 ölçümünde Arapça dahil adres doğru sırada ("info@" üstte, "hijyenlab.com" altta). Tek satır 360 px kartta sığmıyor (yer 94 px, adres 113–127 px), bu yüzden iki satır kaldı. Kullanıcı isteğiyle telefonda adres WhatsApp yazısıyla aynı boy (14 → 15 px); RU/EL/BG'de 380 px altında 14 px (geniş yazı tipi, fiyat düğmesi çerez şeridinin üstünde kalsın). Kart boyları ve 360 px fiyat düğmesi 10 dilde ölçüldü.
11. ~~Isıtıcı sayfasının WhatsApp mesajını 11 dilde ürün adlı yapın.~~ **Kapatıldı (20.12.2026):** 11 dilde mesaj ürün adı ve BM41 (RTD-23A) ile; ad her dilin ısıtıcı sayfası başlığından.
12. ~~Ürün sayfası numune bağlantılarına data-hl-numune ekleyin ya da "numune=1" içeren adresleri hl_numune sayın.~~ **Kapatıldı (20.12.2026):** ölçüm kodunda adresinde "numune=1" olan bağlantılar hl_numune sayılıyor (319 sayfa ve araclar/uzman_d10_numune.py). Önizlemede TR/EN rulo sayfasında numune → hl_numune, fiyat → hl_atolye doğrulandı.
13. ~~Bulgarca WhatsApp mesajlarında "с Вашето лого"yu "с лого" yapın.~~ **Kapatıldı (20.12.2026):** BG rulo, katlı ve mendil sayfalarının hazır mesajı "… с лого" (sayfa metnindeki "Вашето лого" bilerek kaldı).
14. ~~Rusça rulo ürününe tek ad verin (H1, menü ve WhatsApp mesajında aynı).~~ **Kapatıldı (20.12.2026):** WhatsApp mesajı da "Свёрнутые влажные полотенца" (H1 ve menüyle aynı). Adres ve blogdaki "рулонное" açıklaması bilerek kaldı.
15. ~~Sıcak/soğuk sayfasındaki "dilediğiniz sürece saklayın" cümlesini bütün dillerde 2 yıllık raf ömrüyle uyumlu yazın.~~ **Kapatıldı (20.12.2026, kullanıcı açıklaması):** ürün paketinde 2 yıl ıslaklığını ve kokusunu korur; buzdolabında dilendiği kadar bekletilir. +4°C kartı "Buzdolabında dilediğiniz kadar…"; 11 dilde 158 cümle / 367 yer "ıslaklığını ve kokusunu korur" oldu.
16. ~~Telefonda belge rozetlerini 4×2 ızgaraya alın ya da kaydırma ipucu koyun; fr rozet alt yazısının çakışmasını giderin.~~ **Kapatıldı (21.12.2026):** fr çakışması giderildi ("environ&shy;nemental" heceleme noktası; 360/390 px çakışma 1 → 0). Izgara/kaydırma ipucu tasarım değişikliği olduğu için kullanıcı kararıyla uygulanmadı.
17. ~~Telefonda açılış bölümünde HTML sırasını görsel sırayla aynı yapın (zıplama ve klavye sırası birlikte düzelir).~~ **Kapatıldı (21.12.2026, ölçüldü, sorun kalmadı):** 390 px, 3 yavaş bağlantı hızı, TR/EN/AR ana sayfa: CLS 0,00–0,04 (yalnız önizleme menü şeridinden; ilk ekranda zıplama yok). Tab sırası WhatsApp → telefon → fiyat → numune ekranla aynı; yalnız "slaytı durdur" düğmesi sonda. Kullanıcı kararıyla değişiklik yapılmadı.
18. ~~Açılıştaki petrol renkli ana düğmeye ince açık kenar ekleyerek koyu zeminle karşıtlığı 3:1'in üstüne çıkarın.~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** kaynak/stil/parca/114-ana-dugme-kenar.css (11 ana sayfa paketi): #c9f0ff kenar 1 px + 1 px gölge halkası; zeminle 4,7–11:1; düğme boyu ve alttaki düğmenin yeri değişmedi.
19. ~~Alt bilgideki dil bağlantılarının yüksekliğini en az 24 px yapın.~~ **Kapatıldı (21.12.2026, ölçüldü, zaten karşılanıyor):** dil bağlantıları masaüstünde 25 px (AR dahil), telefonda liste gizli; diğer alt bilgi bağlantıları telefonda 44 px, masaüstünde 19 px ama satır aralığı 27 px (WCAG 2.5.8 aralık istisnası). Değişiklik yapılmadı.
20. ~~Telefon için görsellerin 240–320 px'lik kopyalarını üretip srcset/sizes ekleyin (önce referans paketleri ve atölye kapağı).~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** 11 ana sayfada srcset kullanmayan 43 görsele telefon kopyası + srcset/sizes; 390 px'te sayfa sonuna kadar görsel yükü dil başına ~158 KB az (TR 1364 → 1203 KB); görünüm aynı. (Referans paketlerinde ve atölye kapağında zaten küçük kopya vardı.)
21. ~~Ürün sayfalarının teknik tablosuna "Paketleme ve nakliye" satırı ekleyin (palet ölçüsü, ağırlık, teslim şekilleri).~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** rulo, katlı, mendil ve oshibori sayfalarına 11 dilde "Paketleme ve nakliye" satırı: koli 20×40×60 cm, yaklaşık 10 kg (oshibori 14 kg), palette 36 koli; TR'de ek olarak "Türkiye'nin her yerine anlaşmalı kargo firmalarıyla, uygun fiyatlı gönderim". Koli/palet görselleri hazırlanınca ayrıca eklenecek.
22. ~~Şirket şemasının yabancı iletişim kaydına telefon, Organization'a İngilizce açıklama ekleyin.~~ **Kapatıldı (21.12.2026, kullanıcı kararı):** yabancı iletişim kaydına telefon eklenmedi (kalıcı kural: yabancı müşteriyle iletişim e-posta ile; telefon yalnız alt bilgide). Organization açıklaması dil etiketli TR + EN yapıldı (hijyenlab-baslik-kodu.html; kurulum paketinde). Ziyaretçinin gördüğü sayfa değişmedi.
23. ~~ES/IT mendil sayfalarının açıklama ve SSS'ine yerel arama ifadelerini ekleyin ("toallitas refrescantes monodosis", "salviettine al limone").~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** ES: meta/ürün açıklaması "Toallitas refrescantes monodosis…" + SSS "¿Son lo mismo las toallitas refrescantes monodosis y las toallitas húmedas?"; IT: meta "Salviettine al limone e rinfrescanti…" + SSS "Fate anche le salviettine al limone con logo?" (FAQPage kodu dahil).
24. ~~Ana sayfa başlığını "üretici + ürün ailesi"nde tutup mendil terimini mendil sayfasına bırakın; yayından 4–6 hafta sonra Search Console'da kontrol edin.~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** başlıklar şimdilik değiştirilmedi (8 dilde ortak terim var, ama terim çoğu dilde ürün ailesinin genel adı); WEBMASTER_TALIMATI 4.4'e "4–6 hafta sonra Search Console'da ana sayfa ile ıslak mendil sayfasını karşılaştırın, sonucu iletin" notu eklendi.
25. ~~Her pakette eklenti sürümünü artırın, yönetim sayfasına paket tarihini yazın, talimata "Yüklenenle değiştir" adımını ekleyin.~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** eklenti_paketle.py sürümü paket günüyle yazar (1.2.YYYYMMDD) ve HLK_PAKET tarihini koyar; yönetim başlığı "sürüm … · paket GG.AA.YYYY · N sayfa"; WEBMASTER_TALIMATI 2.2'ye "Yüklenenle değiştir" adımı eklendi.
26. ~~Yayından sonraki ilk bakımda ana sayfa CSS'ini tek ortak dosya + dile özel küçük ek olarak sadeleştirin.~~ **Kapatıldı (21.12.2026, kullanıcı onayı):** yayından önce yapılmayacak; yayından sonraki ilk bakım işine bırakıldı (11 ana sayfaya birden dokunduğu ve görünür kazancı küçük olduğu için).
