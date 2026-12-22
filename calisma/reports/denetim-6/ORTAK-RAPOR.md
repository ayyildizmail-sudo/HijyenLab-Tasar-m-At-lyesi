# HijyenLab sitesi: 6. denetim, 18 denetçinin ortak raporu

**Tarih:** 21 Aralık 2026
**Hazırlayan:** Kurul sekreterliği. Bu rapor 18 denetçi raporunu ve yeni bulguların doğrulama kararlarını birleştiriyor; sekreterlik kendi görüşünü eklemedi.
**Karşılaştırılan rapor:** 5. denetim ortak raporu, 18 Aralık 2026 (`calisma/reports/denetim-5/ORTAK-RAPOR.md`), 26 öneri.
**Ayrıntılı raporlar:** `calisma/reports/denetim-6/denetciler/` (f1, f2, f3, f4, f5, atlas, nordlicht, maison, iberica, volga, carpathia, levant, bogazici, meridian, harbor, haiku, sonnet, opus).

> Not: Raporda adı geçen denetçiler gerçek firmalar değildir. Her biri ayrı çalıştırılan ve farklı bir uzmanlık rolü verilen yapay zekâ denetçisidir.

**Kapsam:** Kullanıcının kesin kararları ve bu turun dışında bırakılan konular değerlendirilmedi. Tasarım Atölyesi'nin içi başka bir ekibin işi olduğu için yalnız ana sitede görünen kutusuna bakıldı. Kullanıcının sorusu üzerine bu turda ana sayfa akışı, tasarım ve tekrarlar ayrıca incelendi (bölüm 4).

**Sık geçen terimler:**
- **Müşteri paneli:** 20 Aralık'ta Referanslarımız bölümüne eklenen 13 büyük kart. Her kartta bir müşterinin logolu paketi ve büyük harfle marka adı var.
- **Karusel / yana kayan kutu:** Kartların alt alta dizilmek yerine tek bir kutu içinde yana kaydırılarak gösterilmesi. Telefonda paneller bugün bu şekilde gösteriliyor.
- **Ekran:** Kaydırma mesafesi ölçüsü. "15. ekran", ziyaretçinin 14 kez tam ekran boyu aşağı kaydırması gerektiği anlamına gelir.
- **px:** Piksel, ekrandaki uzunluk birimi. 1280×800 yaygın bir dizüstü ekranını, 390×844 yaygın bir telefonu, 768×1024 bir tableti temsil eder.
- **LCP:** Sayfanın en büyük öğesinin ekrana gelme süresi. "İyi" sınırı 2,5 saniye.
- **CLS:** Sayfa açılırken içeriğin kayma miktarı. "İyi" sınırı 0,1.
- **srcset:** Tarayıcının ekran boyutuna göre küçük ya da büyük görsel kopyasını seçmesini sağlayan HTML özelliği.
- **WCAG:** Web erişilebilirliği için uluslararası kurallar. 2.2.2 maddesi, kendiliğinden hareket eden içeriğin durdurulabilmesini ister.
- **Kontrast oranı:** Yazı ile zemin arasındaki parlaklık farkı. Küçük yazıda en az 4,5:1 istenir.

---

## 1. Yönetici özeti

1. **18 Aralık'taki 26 önerinin hepsi kapandı.** Her biri ya uygulandı ya da kullanıcı kararıyla gerekçesi yazılarak ertelendi. Denetçiler uygulananları ölçerek doğruladı: atölye kapağı yabancı dilde "teklifinizi alın" diyor, ürün sayfalarında WhatsApp şeridi telefonun ilk ekranında görünüyor, video durdurulabiliyor, Arapça yazı tipi, paylaşım kartı ve Oshibori yazımı düzeldi, ürün sayfalarına paketleme ve nakliye satırı eklendi, 55 ürün bilgi PDF'i hazırlandı.
2. **Ortalama puan 8,5'ten 8,4'e indi (−0,1).** Denetçiler aynı gerekçeyi gösteriyor: bu turdaki içerik düzeltmeleri puanı yaklaşık 9'a taşıyacaktı, ama 20 Aralık'ta eklenen müşteri panelleri masaüstü akışını bozdu. 7 denetçi puanını artırdı, 11'i düşürdü.
3. **Bu turun en büyük sorunu yeni ve tek:** masaüstü ve tablette 13 müşteri panelinin her biri tam ekran boyunda ve paneller alt alta diziliyor. 1280 px'te bu 10.400 px eder, sayfanın %54'ü. Ürünlerimiz 1,9. ekrandan 15. ekrana, İletişim 9,4. ekrandan 22,5. ekrana kaydı. 18 denetçinin 18'i bunu yüksek önemde buldu ve doğrulama da teyit etti.
4. **Telefonda durum iyi.** Paneller tek bir yana kayan kutuda gösteriliyor ve ürünlere 2,1. ekranda ulaşılıyor (18 Aralık'ta 1,4. ekran). Telefondaki çözümü denetçilerin hepsi başarılı buldu.
5. **Kullanıcının sorusuna kurulun cevabı:** Açılıştaki kayan paketler tek başına abartılı değil. Abartılı olan, aynı logolu paketlerin art arda üç kez gelmesi (açılış, 13 panel, logo şeritleri) ve masaüstünde panellerin 13 ekran tutması. Oylama: abartılı mı sorusuna 5 "evet", 13 "kısmen", 0 "hayır"; tekrar var mı sorusuna 18 "evet".
6. **Kurulun tek önerisi:** Yeni bir bölüm eklenmesin. Ürünlerimiz açılışın hemen altına alınsın, ardından Referanslarımız gelsin; paneller her cihazda telefondaki gibi tek ekranlık yana kayan kutuda gösterilsin. Logolar, görseller, renkler ve yazı tipleri olduğu gibi kalır. Tahmini etki: 1280 px'te ürünler 15. ekrandan yaklaşık 1. ekrana gelir, sayfa 24 ekrandan yaklaşık 12 ekrana iner.
7. **Panellerden gelen küçük sorunlar da doğrulandı:** "Kaymayı durdur" düğmesi panelleri durdurmuyor (WCAG 2.2.2). Masaüstünde fare tekerleği ve klavye panel panel atlamaya zorlanıyor. Panel görsellerinin telefon için küçük kopyası yok. Panel sayacı sohbet düğmesinin altında kalıyor. Bazı panellerde küçük yazıların kontrastı yetersiz. Rusça ve Bulgarca panellerde Kiril harfler yedek yazı tipiyle çiziliyor. Panellerin büyük kısmı, 1. madde uygulandığında kendiliğinden çözülür.
8. **Teknik sağlık korundu:** 320 sayfada konsol hatası, kırık bağlantı ve yatay taşma 0; masaüstünde CLS 0; paket bütünlüğü eksiksiz. Denetçilere göre paneller düzelirse puan 8,8–9,3 bandına çıkar.

---

## 2. Puan tablosu

Puanlar 10 üzerindendir. "18 Aralık" sütunu 5. denetimdeki puanı gösterir.

| # | Denetçi | Uzmanlık | 18 Aralık | Bugün | Fark |
|---|---|---|---|---|---|
| 1 | Firma 1 | B2B kurumsal site ajansı | 8,4 | 8,5 | +0,1 |
| 2 | Firma 2 | Çok dilli siteler, uluslararası SEO | 8,6 | 8,5 | −0,1 |
| 3 | Firma 3 | Sosyal medya ve marka | 8,3 | 8,4 | +0,1 |
| 4 | Firma 4 | Performans ve kod kalitesi | 8,4 | 8,3 | −0,1 |
| 5 | Firma 5 | UX, dönüşüm, metin yazarlığı | 8,4 | 8,2 | −0,2 |
| 6 | Atlas Dijital | Genel dijital ajans | 8,7 | 8,4 | −0,3 |
| 7 | Nordlicht Studio | Almanca pazar (DACH) | 8,6 | 8,5 | −0,1 |
| 8 | Maison Pixel | Marka tasarımı, Fransızca/İtalyanca | 8,6 | 8,5 | −0,1 |
| 9 | Ibérica Web | İspanyolca/İtalyanca pazar | 8,6 | 8,7 | +0,1 |
| 10 | Volga Interactive | Rusça/Bulgarca pazar | 8,3 | 8,1 | −0,2 |
| 11 | Carpathia Labs | Rumence/Yunanca, Balkanlar | 8,9 | 8,8 | −0,1 |
| 12 | Levant Digital | Arapça, Körfez, sağdan sola düzen | 8,6 | 8,7 | +0,1 |
| 13 | Boğaziçi Büyüme | Türkiye, WhatsApp ile satış | 8,9 | 9,0 | +0,1 |
| 14 | Meridian Erişim | Erişilebilirlik | 8,8 | 8,4 | −0,4 |
| 15 | Harbor B2B | İhracat, B2B satış | 8,6 | 8,8 | +0,2 |
| 16 | Yazılımcı gözü: Claude Haiku | Kod ve metin (hızlı tarama) | 8,0 | 7,5 | −0,5 |
| 17 | Yazılımcı gözü: Claude Sonnet | Kod, çeviri, metin | 8,4 | 8,5 | +0,1 |
| 18 | Yazılımcı gözü: Claude Opus | Derin kod, mimari, teslim paketi | 8,5 | 8,0 | −0,5 |

**Ortalamalar:**

| Grup | İlk denetim | 18 Aralık (5. denetim) | Bugün | 18 Aralık'a göre fark |
|---|---|---|---|---|
| 1. tur (6 Aralık, Firma 1–5) | 6,8 | 8,4 (8,42) | 8,4 (8,38) | −0,04 |
| 2. tur (8–12 Aralık, 10 firma) | 7,8 | 8,7 (8,66) | 8,6 (8,59) | −0,07 |
| Claude incelemesi (11 Aralık, 3 model) | puan yok | 8,3 (8,30) | 8,0 (8,00) | −0,30 |
| Puanı olan 16 denetçi | 7,4 | 8,5 | 8,4 | −0,1 |
| **18 denetçinin hepsi** | – | **8,5 (8,53)** | **8,4 (8,43)** | **−0,10** |

- En düşük puan 7,5 (Haiku), en yüksek 9,0 (Boğaziçi). Puanı artanlar 7 denetçi, düşenler 11 denetçi.
- En çok düşüş masaüstü akışına ve erişilebilirliğe bakan denetçilerde: Opus ve Haiku −0,5, Meridian −0,4, Atlas −0,3. Artışlar ise içerik ve satış bilgisine bakanlarda: Harbor +0,2; Boğaziçi, Ibérica ve Levant +0,1.
- Puan düşüren denetçilerin hepsi gerekçe olarak müşteri panellerini gösterdi. Paneller masaüstünde tek kutuya inerse verecekleri puanlar: Firma 1, 2, 3 ve 5 için 8,8; Atlas ve Maison için 9,0; Nordlicht ve Ibérica için 9,1; Carpathia için 9,1–9,2; Meridian için 9,2; Boğaziçi için 9,3.

---

## 3. Önce / sonra: 18 Aralık'taki 26 öneri ve önemli bulgular

Durumlar: **Düzeldi**, **Kısmen**, **Duruyor**. Bunlara ek olarak **Kötüleşti** (18 Aralık'tan beri daha kötü olan) ve **Ertelendi** (kullanıcı kararıyla yayından sonraya bırakılan) kullanıldı. Kullanıcının kesin kararıyla kapanan maddeler yalnız bu şekilde işaretlendi, değerlendirilmedi.

### 3.1 Yirmi altı öneri

| # | Öneri | 18 Aralık'ta ne denmişti | Bugün | Kanıt | Kısa yorum |
|---|---|---|---|---|---|
| 1 | Atölye kapağı yabancı dilde "teklifinizi alın" | Kapak yabancı alıcıya "fiyatınızı görün" diyor | **Düzeldi** | EN "Get your quote / Quote ready", DE "Angebot erhalten", ES "Pida presupuesto", IT "ricevete il preventivo" (Harbor, Nordlicht, Ibérica) | Yabancı alıcıya verilen söz artık atölyenin yaptığıyla aynı |
| 2 | Telefonda ürün sayfasında WhatsApp şeridi açılışta görünsün | Şerit 800–900 px kaydırınca çıkıyordu | **Düzeldi** | Rulo 390 px'te 784. pikselde, 360 px'te 680. pikselde; EN'de WhatsApp ve E-mail (Boğaziçi, Firma 5, Nordlicht, Opus, Firma 3) | Tablette ilk ekranda hâlâ düğme yok (yeni bulgu, bölüm 5) |
| 3 | Yabancı dillerde telefon düğmesi | – | Kullanıcı kararı | – | Değerlendirilmedi |
| 4 | 360 px'te çerez şeridi ana düğmeyi örtmesin | Ana düğme şeridin altında kalıyordu | **Düzeldi** | Şerit 669 px'te; ana düğme TR 593–637, EN 582–626, RU 620–664 px (Firma 5, Opus, Harbor) | İkinci düğme "Ücretsiz numune" RU'da tamamen, TR/EN'de kısmen şeridin altında kalıyor; önemi düşük |
| 5 | Atölye videosunu durdurma düğmesi | 26 saniyelik döngü, durdurulamıyor | **Düzeldi** | 11 dilde 32×32 px düğme, klavyeyle de çalışıyor, video 3 turdan sonra duruyor (Meridian, Firma 4) | Tam uygulanmış |
| 6 | Yabancı dillerde Türkçe yazılı paket görselleri | 40 sayfa, 30 paylaşım kartı | **Düzeldi** | Türkçe görsel 0, boş alt metin 0 (Maison, Firma 3) | |
| 7 | Arapça paylaşım kartı | Şablon dışı, yarım | **Düzeldi** | Logo, başlık, iki etiket ve paket kartta görünüyor (Firma 3, Levant) | |
| 8 | Arapça ana sayfada yazı tipi | Düz metin cihazın yazı tipiyle çiziliyordu | **Düzeldi** | Yedek yazı tipine düşen Arapça harf yaklaşık 2.000'den 0'a indi (Levant, Firma 3) | Levant'ın yeni gözlemi: kalın Latin harfler ve rakamlar Arial'e düşüyor (düşük önem, doğrulanmadı) |
| 9 | Arapça ana sayfada Oshibori tek biçimde | Aynı sayfada iki yazım | **Düzeldi** | H1 'أوشيبوري (Oshibori)', sayfada tek biçim (Atlas, Sonnet, Opus, Levant) | Diğer Arapça sayfalar bu maddenin dışında bırakılmıştı |
| 10 | E-posta adresi | – | Kullanıcı kararı | Adres her genişlikte doğru sırada (Levant) | Değerlendirilmedi |
| 11 | Isıtıcı WhatsApp mesajında ürün adı | 11 dilde genel mesaj | **Düzeldi** | 11 dilde "BM41 (RTD-23A)" geçiyor (Carpathia, Boğaziçi, Ibérica, Atlas) | |
| 12 | Numune tıklaması doğru ölçülsün | hl_atolye olarak sayılıyordu | **Düzeldi** | "numune=1" içeren bağlantılar hl_numune sayılıyor (Carpathia, Firma 5, Boğaziçi) | |
| 13 | Bulgarca "с Вашето лого" | Müşterinin ağzından yanlış bakış açısı | **Düzeldi** | Mesajlar "…с лого" (Volga) | |
| 14 | Rusça rulo ürününe tek ad | Üç farklı ad | **Düzeldi** | H1, menü ve mesaj aynı (Volga) | |
| 15 | Raf ömrü cümlesi | "İstediğiniz kadar" ile "2 yıl" çelişkisi | **Düzeldi** | Cümle yalnız buzdolabı kartında (Nordlicht, Ibérica) | |
| 16 | Belge rozetleri telefonda | fr'de çakışma, 360 px'te rozetlerin yarısı görünmüyor | **Kısmen** | fr çakışması giderildi (Maison). Izgara önerisi kullanıcı kararıyla uygulanmadı; 5. rozet ekranın dışında (Firma 1) | Kararlaştırılan kısım tamam |
| 17 | Açılışta telefondaki zıplama | 6 ölçümün 4'ünde CLS 0,10–0,21 | **Kısmen** | Bugün 4 ölçümün 1'inde 0,099, yani sınırın altında (Firma 4) | Büyük ölçüde düzeldi |
| 18 | Ana düğmeye açık kenar | Koyu zeminde karışıyordu | **Düzeldi** | 1 px açık kenar ve halka var (Maison, Firma 4) | Renk değişmeden okunurluk arttı |
| 19 | Dil bağlantıları en az 24 px | 19 px | **Düzeldi** | 25 px (Meridian, Firma 4) | |
| 20 | Telefon için küçük görsel kopyaları (srcset) | 52 görselin yalnız 9–12'sinde vardı | **Kısmen** | 43 görsel tamamlandı, dil başına yaklaşık 158 KB kazanç. Ancak yeni 13 panel görseli 1200 px boyunda ve srcset'siz; 335 px'te gösteriliyor (Firma 2, Firma 4, Nordlicht, Opus; doğrulandı) | Eksik kalan tek kısım yeni paneller |
| 21 | Ürün sayfasına "Paketleme ve nakliye" satırı | Nakliye bilgisi yalnız SSS'teydi | **Düzeldi** | Koli 20×40×60 cm, yaklaşık 10 kg (oshibori 14 kg), palette 36 koli; koli ve palet görselleri, 55 ürün bilgi PDF'i (Harbor, Nordlicht, Carpathia, Firma 1) | Bu turun en çok övülen eklemesi |
| 22 | Şirket şemasına İngilizce açıklama | Yalnız Türkçe | **Düzeldi** | Açıklama dil etiketli TR + EN (Firma 2, Ibérica, Harbor) | Levant Arapça açıklama da istiyor (düşük önem) |
| 23 | ES/IT yerel arama ifadeleri | "toallitas refrescantes monodosis", "salviettine al limone" yoktu | **Düzeldi** | Açıklama ve SSS'te yer alıyor, FAQPage kodunda da var (Ibérica, Firma 2) | |
| 24 | Ana sayfa ile ıslak mendil sayfasının aynı terimde yarışması | Search Console ile izlenmesi önerilmişti | **Düzeldi** | Talimatın 4.4. maddesine 4–6 hafta sonra yapılacak kontrol adımı eklendi (Firma 2) | Asıl sonuç yayından sonra görülecek |
| 25 | Paket sürümü, paket tarihi, "Yüklenenle değiştir" adımı | Sürüm hep 1.2.0'dı | **Düzeldi** | Sürüm 1.2.20261221, yönetim başlığında paket tarihi, talimatta "Yüklenenle değiştir" adımı (Opus, Firma 1, Firma 4) | Aynı gün üretilen iki paketin sürümü aynı çıkar (Opus) |
| 26 | Ana sayfa CSS'ini sadeleştirme | Yama üstüne yama | **Ertelendi** | Yayından sonraki ilk bakıma bırakıldı. Bilgi notu: TR CSS 142 KB'tan 151 KB'a, !important sayısı 437'den 462'ye çıktı (Firma 4) | Paneller büyümeyi sürdürdü |

**Özet:** Kullanıcı kararıyla kapanan 2 madde dışındaki 24 önerinin 20'si düzeldi, 3'ü kısmen düzeldi, 1'i ertelendi. Kısmen kalanlardan biri (20. madde) yeni panellerden kaynaklanıyor.

### 3.2 18 Aralık'ın önemli bulguları: bugün ne durumda?

| Konu | 18 Aralık | Bugün | Kanıt | Kısa yorum |
|---|---|---|---|---|
| Ana sayfa uzunluğu | Telefonda 9 ekran (güçlü yön olarak sayılmıştı), masaüstünde yaklaşık 11 ekran | **Kötüleşti** | Telefon 7.735 → 8.333 px (9,2 → 9,9 ekran); 1280 px'te 8.890 → 19.345 px (11,1 → 24,2 ekran); tablette 10.902 → 24.372 px. Ürünlerimiz 1280 px'te 1.547 → 11.975 px (13 denetçi, doğrulandı) | Bütün artışın kaynağı 13 panel |
| "Kaymayı durdur" metni ve işlevi | Yalnız logo şeridi vardı, sorun yoktu | **Kötüleşti** | Düğme panelleri durdurmuyor; masaüstünde durdurduğu şeritten yaklaşık 10.500 px uzakta (Firma 5 ve 8 denetçi, doğrulandı) | Yeni paneller ilişkiyi bozdu |
| Yavaş telefonda TR LCP | 2,24–2,49 sn, sınıra yakın | **Belirsiz** | Firma 4'ün ölçümü 2,50–2,63 sn. Doğrulama aynı koşulu kuramadı; ölçüm 2,5 sn sınırında oynuyor | Panel görselleri küçültülürse sınırın altına iner |
| Telefonda ürün sayfası ilk ekranı | WhatsApp yoktu | **Düzeldi** | Bkz. 2. madde | |
| Tablette ürün sayfası ilk ekranı | Düğme yok | **Duruyor** | oshibori 768×1024: ilk ekranda tek eylem sohbet balonu (Boğaziçi, doğrulandı) | |
| Blog tarihleri ve yazar | 231 yazı aynı gün, yazar kurum | **Duruyor** | 231/231 yazıda 2026-12-06; görseli değişen yazılarda da dateModified güncellenmemiş (Firma 1, Firma 2, Firma 3, Firma 4, Atlas, Ibérica, Carpathia, Harbor) | |
| Tesis kanıtı ("kendi tesisimizde") | Fotoğraf yok | **Duruyor** | Ana sayfada 3 kez geçiyor (Firma 1, Firma 2, Firma 5, Maison, Harbor) | Çekim yayından sonraya planlı |
| LinkedIn | Yok | **Duruyor** | sameAs'te yalnız Instagram ve X (9 denetçi) | Yayından sonraya planlı |
| RU/BG bloglarında Kiril yazı tipi | Yedek yazı tipiyle çiziliyordu | **Duruyor** | ru blogda 220, bg blogda 198 harf Liberation Sans ile çiziliyor (Volga) | 26 maddelik listeye alınmamıştı |
| Sayı ile birim arasında bölünmez boşluk | Yok | **Duruyor** | DE'de &nbsp; 0; "25×30 / cm", "70–80 / °C" bölünüyor (Nordlicht, Maison, Ibérica, Levant, Volga) | |
| Arapça BM41 kartında 70–80 ters | 14 ölçünün 1'i ters | **Duruyor** | Ana sayfada 1 ölçü ters (Levant) | |
| Ürün adının dillerde tek biçimde olması | 11 denetçi söylemişti | **Kısmen** | RU ve AR düzeldi. ES mesajında "en rollo", RO'da rulate/rulou, EL'de rulo adı H1'den farklı, RU/BG menüde oshibori iki adla (Ibérica, Carpathia, Volga) | Kalanlar yalnız WhatsApp mesajlarında ve menüde |
| Blogda "Bu yazıda…" kalıp girişleri | Yaygındı | **Kısmen** | TR'de 3–5 dosyaya indi (Firma 1, Firma 3, Firma 5) | |
| Küçük dokunma hedefleri | 16–19 px bağlantılar | **Kısmen** | "Nasıl sunulur →" ve "Koku seçenekleri →" 18 px (Firma 4, Atlas, Maison, Sonnet) | Metin içi bağlantı olduğu için aralık istisnasına giriyor |
| Teslim klasörünün kökünde eski dosyalar | Var | **Duruyor** | ELLE_KURULUM_TALIMATI.txt, hijyenlab-google-sema.html işaretsiz (Firma 1, Firma 2, Firma 5) | Zip temiz, risk düşük |
| "İçeriğe atla" hedefi iki kez | 254 sayfada | **Duruyor** | id="hl-icerik" iki kez (Sonnet; Harbor ve Nordlicht de gördü) | |
| Form hatası sessizce yutuluyor | Firma 1 söylemişti | **Duruyor** | fetch(...).catch(function(){}) (Firma 1) | |
| Atölyede "Sayfaya devam et" balonu seçenekleri örtüyor | Firma 5, Opus | **Duruyor** | 390 px'te y=780–828 (Opus, Firma 5) | Tam ekran atölye yayından sonraya planlı |
| Yazılı kanıtsız cümleler ("dermatoloğa göre", "1959", "her ülkeye") | Duruyordu | **Duruyor** | 12, 22 ve birkaç sayfada (Firma 5, Firma 3, Harbor) | |
| Masaüstü CLS ve genel sağlık | İyiydi | **Düzeldi (korundu)** | 320 sayfada hata, 404, taşma 0; CLS 0 (Firma 4, Opus, Sonnet) | |

---

## 4. Kullanıcının sorusu: ana sayfa akışı, tasarım ve tekrarlar

**Soru:** Referanslarımız bölümüne ve üstündeki büyük müşteri panellerine, ayrıca açılıştaki kayan mockuplara çok mu abarttık? Bunlar üst üste mi geldi? Sırayı değiştirmek ya da araya başka bir şey koymak daha mı iyi olur? Tekrarlar ne durumda?

### 4.1 Bugünkü sıra

Açılış (4 sahnede dönen 16 logolu paket) → **Referanslarımız** (başlık, "Kaymayı durdur" düğmesi, 13 müşteri paneli, 2–4 sıra kayan logolu paket şeridi) → Ürünlerimiz → Tasarım Atölyesi → Ücretsiz numune → Baskı (Tasarımdan pakete) → Sertifikalar → Yılın renkleri → SSS → İletişim.

Telefonda 13 panel tek bir 560 px'lik yana kayan kutuda duruyor; Referanslarımız bölümü toplam 947 px (yaklaşık 1,1 ekran). 761 px ve üstünde ise her panel tam ekran boyunda ve alt alta diziliyor (`113-musteri-panelleri.css` satır 3: `height: calc(100svh - var(--hh))`). Yana kaydırma yalnız 760 px ve altında tanımlı.

### 4.2 Ürünlere ve iletişime kadar kaydırma ölçümleri

| Cihaz | Ürünlerimiz başlıyor | İletişim başlıyor | Sayfa boyu | 18 Aralık'ta ürünler |
|---|---|---|---|---|
| Telefon TR 390×844 | 1.805 px (2,1. ekran) | 6.768 px (8,0. ekran) | 8.333 px (9,9 ekran) | 1.207 px (1,4. ekran) |
| Telefon TR 360×740 | 1.698 px (2,3. ekran) | 6.809 px (9,2. ekran) | – | – |
| Telefon EN 390 | 1.790 px (2,1. ekran) | 6.908 px (8,2. ekran) | – | – |
| Masaüstü TR 1280×800 | **11.975 px (15,0. ekran)** | **17.993 px (22,5. ekran)** | **19.345 px (24,2 ekran)** | 1.547 px (1,9. ekran) |
| Masaüstü EN/DE/FR/ES 1280 | 11.848 px (14,8. ekran) | 17.969–18.195 px (22,5–22,7. ekran) | 19.362–19.669 px | 1.420 px (1,8. ekran) |
| Masaüstü 1366×768 | 11.559 px (15,1. ekran) | – | 18.929–18.990 px | – |
| Masaüstü 1920×1080 | 15.757 px (14,6. ekran) | – | – | 1.689 px |
| Tablet TR 768×1024 | 15.174 px (14,8. ekran) | 22.345 px (21,8. ekran) | 24.372 px | 1,66. ekran |
| Tablet EN 820×1180 | 17.065 px (14,5. ekran) | 24.458 px (20,7. ekran) | – | 1.683 px |

- **Panel bloğunun boyu:** 1280 px'te 10.400 px (sayfanın %54'ü), 1440 px'te 11.700 px (%57), 768 px'te 13.312 px, 820 px'te 15.340 px, 1920 px'te 14.040 px.
- **Fare tekerleğiyle ürünlere ulaşmak** 36–49 tık ve yaklaşık 16 saniye sürüyor (Firma 5, Meridian). Normal bir sayfada bu yaklaşık 10 tıktır.
- **İletişime ulaşmak her cihazda kolay.** Telefonda WhatsApp ve telefon ilk ekranda, ayrıca alt şerit hep görünür. Masaüstünde menüde "Hemen Ara" ve "Fiyat alın", sağ altta yüzen sohbet düğmesi var. Ancak masaüstünde üst menü sabit değil ve 13 panelin içinde hiç bağlantı ya da düğme yok. Bu yüzden panelleri kaydıran ziyaretçi 13 ekran boyunca yalnız sohbet balonunu görüyor (Firma 4, Atlas, Carpathia, Boğaziçi, Harbor; doğrulandı).
- **Sorun yalnız masaüstünde ve tablette.** Telefondaki 600 px'lik gecikmeyi denetçilerin hepsi kabul edilebilir buldu.

### 4.3 Tekrarlar

| Tekrar | Ölçü | Değerlendirme |
|---|---|---|
| **Aynı logolu paketler, ürünlerden önce üç blokta** | Açılışta 16 paket, ardından 13 panel, ardından TR'de 43, EN'de 21 paketlik şerit. Ürünlerden önce TR'de 72, EN'de 50 paket görseli. TR'de 13 panelin 9'u açılışta, 12'si şeritte de var; açılıştaki 16 markanın 16'sı şeritte. EN, DE ve FR'de 13 panelin 12'si açılışta, 13'ü şeritte. Marriott, Sheraton ve Swissôtel ilk 15 ekranda üçer kez görünüyor. Telefonda açılış Marriott ile başlıyor, hemen altındaki ilk panel yine Marriott. Hilton, atölye kapağıyla birlikte DE ve EN'de 4 kez geçiyor. | **Asıl tekrar bu** (18/18 denetçi; 9 ayrı doğrulamada teyit edildi) |
| İlk iki ekranda üç kendiliğinden hareket eden alan | Açılış gösterisi (6,5 sn'de bir), paneller (telefonda 3 sn'de bir), sürekli kayan şerit. İki ayrı durdur düğmesi var, ikisi de panelleri durdurmuyor. | Fazla (10 denetçi; doğrulandı) |
| "Referanslarımızdan" etiketi | Bölüm başlığının hemen altında 13 panelde 13 kez; ekran okuyucu da 13 kez okuyor. Görünen metinde "referans" 16 kez. | Gereksiz tekrar (9 denetçi) |
| Her panelde marka adı üç kez | Dev arka plan yazısında, paket logosunda ve alt yazıda | Tek panel için doğru bir tasarım; 13 kez art arda gelince fark ediliyor (Maison) |
| "Kendi tesisimizde" | 3 kez (Ürünlerimiz girişi, Baskı, SSS) | Bir kez, Baskı bölümünde yeterli (Firma 1) |
| "Önde gelen otellerin tercih ettiği" | Referans alt başlığında ve numune başlığında | Önerilen sırada bu iki yer arka arkaya gelir ve tekrar olmaktan çıkıp köprüye dönüşür (Firma 5, Levant) |
| Düğme ve iletişim tekrarları | "Ücretsiz numune" 2–4 kez, her ürün kartında "İncele" ve "Fiyat al", 6–8 WhatsApp bağlantısı | **Kabul edilebilir.** Her biri farklı bir karar anına denk geliyor (17/18 denetçi; yalnız Haiku azaltılmasını istiyor) |

### 4.4 Oy dağılımı

**Abartılı mı?**

| Oy | Sayı | Denetçiler |
|---|---|---|
| Evet | 5 | Firma 4, Firma 5, Volga, Haiku, Opus |
| Kısmen | 13 | Firma 1, Firma 2, Firma 3, Atlas, Nordlicht, Maison, Ibérica, Carpathia, Levant, Boğaziçi, Meridian, Harbor, Sonnet |
| Hayır | 0 | – |

"Kısmen" diyen 13 denetçinin hepsi aynı ayrımı yapıyor: **telefonda abartılı değil, masaüstü ve tablette abartılı.** Böylece masaüstü ve tablet için sonuç 18/18 "abartılı", telefon için çoğunluk "kabul edilebilir".

**Tekrar var mı?**

| Oy | Sayı |
|---|---|
| Evet | 18 (hepsi) |
| Kısmen | 0 |
| Hayır | 0 |

**Açılıştaki kayan mockuplar:** Hiçbir denetçi açılışın değişmesini istemedi; 18/18 "açılış olduğu gibi kalsın" diyor. Ibérica ve Opus bunu açıkça yazıyor: açılış tek başına doğru iş yapıyor, ilk ekranda başlık, iletişim kartları ve düğmeler görünüyor. Sorun açılışın ardından aynı paketlerin iki kez daha gelmesi.

**Üst üste binme var mı?** Görsel bir çakışma yok; panellerde taşma ya da örtüşme ölçülmedi (Sonnet). Tek istisna, panel sayacının yüzen sohbet düğmesinin altında kalması (bölüm 5). "Üst üste" sorunu, aynı mesajın ("büyük markalar bizden logolu paket aldı") arka arkaya üç kez verilmesi anlamında var.

**Araya başka bir şey koymak ya da yeni bölüm eklemek:** 18/18 denetçi **yeni bölüm eklenmemesini** istiyor. Gerekçe: süreç ve güven işini Baskı ("Tasarımdan pakete"), Sertifikalar, numune ve atölye kutusu zaten görüyor; sorun eksik bölüm değil, fazla tekrar. "Araya bir şey koymak" fikrinin karşılığı, var olan **Ürünlerimiz** bölümünü açılış ile referanslar arasına taşımak.

### 4.5 Önerilen sıralar ve birleşilen noktalar

| Konu | Görüş | Sayı |
|---|---|---|
| Masaüstü ve tablette paneller tek ekranlık yana kayan kutuya (yaklaşık 560–700 px) insin, telefondaki yapı kullanılsın | 17 denetçi bunu istiyor. Haiku aynı amaçla 320–360 px'lik şerit ya da ızgara öneriyor. Maison, Volga, Harbor ve Nordlicht alternatif olarak 3–5 panele indirmeyi de kabul ediyor. | **18/18 panellerin kısalmasında birleşiyor** |
| Açılış aynen kalsın | | 18/18 |
| Yeni bölüm eklenmesin | | 18/18 |
| **Ürünlerimiz açılışın hemen altına gelsin**, Referanslarımız ondan sonra | Firma 2, Firma 3, Firma 4, Firma 5, Atlas, Levant, Boğaziçi, Meridian, Harbor, Opus, Haiku | **11/18 (çoğunluk)** |
| Önce kısa bir referans (başlık ve logo şeridi, yaklaşık 380–600 px), sonra Ürünlerimiz; paneller ya kısa referansın içinde ya da daha aşağıda | Firma 1, Nordlicht, Maison, Volga, Carpathia, Sonnet, Ibérica (Ibérica bunu yalnız paneller tam ekran kalırsa öneriyor) | 7/18 |
| Referanslardan sonra önce Ücretsiz numune, sonra Tasarım Atölyesi | Firma 4, Firma 5, Levant, Boğaziçi, Meridian, Volga, Carpathia, Nordlicht, Ibérica, Sonnet | 10/18 |
| Önce Tasarım Atölyesi, sonra Ücretsiz numune (bugünkü düzen) | Firma 1, Firma 2, Firma 3, Atlas, Maison, Harbor, Opus, Haiku | 8/18 |
| Telefonda sıra bugünkü gibi kalabilir | Firma 1, Nordlicht, Ibérica, Volga, Carpathia, Harbor, Sonnet, Meridian, Boğaziçi | 9/18 (geri kalanlar aynı sırayı telefona da uyguluyor) |
| En küçük adım: sıra aynı kalsın, yalnız masaüstü ve tablette paneller tek kutuya insin | Denetçilerin hepsi bunu asgari seçenek olarak kabul ediyor. Bu adımla 1280 px'te ürünler yaklaşık 2.000–2.300 px'e (2,5–2,9. ekran), sayfa yaklaşık 9.500 px'e iner. | 18/18 |

**Tahmini etki (kurulun önerisiyle, 1280×800):** Ürünler yaklaşık 720 px'te (0,9. ekran), İletişim yaklaşık 8.000–8.400 px'te (yaklaşık 10. ekran), sayfa 19.345 px'ten yaklaşık 9.500–9.800 px'e (yaklaşık 12 ekran). Telefonda ürünler yaklaşık 858 px'e (1,0. ekran) gelir. Bu tahminler Firma 2, Firma 3, Atlas, Levant, Boğaziçi, Meridian, Harbor ve Opus'un hesaplarında birbirine yakın çıktı.

### 4.6 Ayrı görüşler

- **Maison Pixel:** Panelleri Tasarım Atölyesi ile numune arasına almayı öneriyor. Böylece "tasarla, başkalarında nasıl durduğunu gör, numune iste" hikâyesi kurulur. Referanslar bölümünde ürünlerden önce yalnız logo şeridi kalır.
- **Sonnet ve Firma 1:** Ürünlerden önce kısa bir logo şeridi kalsın, büyük paneller ürünlerin ve numunenin altında tek karuselde gösterilsin.
- **Firma 1 ve Firma 2:** Telefonda panellerin kendiliğinden kaymasını tamamen kaldırıp yalnız parmakla kaydırılmasını öneriyor. Meridian ve Opus ise kaymanın kalabileceğini, ama durdur düğmesinin panelleri de durdurması gerektiğini söylüyor.
- **Firma 3, Firma 2, Boğaziçi, Atlas, Maison, Carpathia, Opus:** Panel sırası açılışta görünmeyen bir markayla başlasın (TR'de Hilton, Garanti BBVA, Petrol Ofisi, Uluova; FR'de Parlement européen, Mandarin, Four Seasons). Logolar değişmez, yalnız sıra değişir.
- **Harbor B2B:** Yabancı alıcı için panel alt yazısına doğru şehir bilgisi eklensin (ör. "European Parliament · Brussels"); bu, ihracat kanıtı işlevi görür.
- **Haiku:** Telefonda da panel yüksekliğinin 320–360 px'e inmesini istiyor. Bu ayrıntıda tek başına; "panelin üçte ikisi boş renk" gerekçesi doğrulamada yanlış çıktı (bölüm 7).
- **Nordlicht:** Sade sayfa bekleyen DACH okuru için hareketli alan sayısının sınırlanmasını istiyor. Ona göre sıralama tek başına sorunu çözmez; paneller mutlaka kısalmalı.
- **Ibérica:** Sırayı değiştirmeden yalnız panelleri tek kutuya almayı yeterli buluyor. Paneller tam ekran kalacaksa onları ürünlerin arkasına almayı öneriyor.

### 4.7 Kurulun tek önerisi

**Yeni bölüm eklemeyin. Ürünlerimiz'i açılışın hemen altına alın ve müşteri panellerini her cihazda telefondaki gibi tek ekranlık yana kayan kutuda gösterin.**

Önerilen sıra (bütün cihazlarda aynı):

1. **Açılış** (kayan paketler olduğu gibi)
2. **Ürünlerimiz**
3. **Referanslarımız:** başlık, tek ekranlık yana kayan 13 panel kutusu ve altında logo şeritleri; tek bir durdur düğmesi hem panelleri hem şeritleri durdurur
4. **Ücretsiz numune** ("Önde gelen otellerin tercih ettiği…" başlığı referansların ardından doğal bir köprü kurar)
5. Tasarım Atölyesi
6. Baskı (Tasarımdan pakete)
7. Sertifikalar
8. Yılın renkleri
9. SSS
10. İletişim

**Gerekçe:**
- Panellerin kısalması konusunda 18 denetçinin hepsi birleşiyor. Ürünlerin açılışın hemen altına gelmesini 11 denetçi istiyor; bu, sıra konusundaki en geniş çoğunluk.
- Ürünlerin araya girmesi, aynı paketlerin art arda üç kez görünmesini kırar. Açılıştaki paketler güveni ilk ekranda zaten veriyor. Ziyaretçi ardından "ne yapıyorsunuz" sorusunun cevabını görür, referanslar da bunun kanıtı olarak gelir.
- İki hareketli bölüm (açılış ve paneller) birbirinden ayrılır.
- Masaüstünde ürünler 15. ekrandan yaklaşık 1. ekrana, iletişim 22,5. ekrandan yaklaşık 10. ekrana gelir. Telefonda ürünler 2,1. ekrandan yaklaşık 1. ekrana iner.
- Panel kutusunun yapısı telefonda zaten hazır. Masaüstüne geçirmek için 760 px sınırının genişletilmesi yeterli (Opus). Bu adım sayaç, "Kaymayı durdur" uzaklığı, tekerleğin ele geçirilmesi ve 13 ekranlık boşluk sorunlarını da kendiliğinden çözer.
- Logolar, panel görselleri, renkler ve yazı tipleri değişmez.
- Numune ile atölyenin yer değiştirmesi isteğe bağlı; denetçiler bu konuda 10'a 8 bölündü. Kullanıcı yalnız en küçük adımı isterse sıra aynı kalabilir. Bu durumda masaüstü ve tablet panellerini tek kutuya almak sorunun büyük kısmını tek başına çözer.

> Bu bir tasarım değişikliği; uygulanması kullanıcı onayı gerektirir.

---

## 5. Ortak görüşler (yeni bulgular)

Bu bölümde en az 3 denetçinin birlikte söylediği ve doğrulamada "yanlış" çıkmamış yeni bulgular önem sırasıyla listeleniyor. **(D)** işareti, bulgunun doğrulamada "doğru" bulunduğunu gösterir.

| # | Bulgu | Önem | Destekleyenler |
|---|---|---|---|
| 1 | **Masaüstü ve tablette 13 müşteri paneli alt alta ve tam ekran.** 1280 px'te 10.400 px tutuyor; ürünler 15. ekranda, iletişim 22,5. ekranda, sayfa 2,2 kat uzun. Yana kaydırma yalnız 760 px ve altında. (D, 21 ayrı doğrulama) | Yüksek | 18/18 |
| 2 | **Aynı logolu paketler ürünlerden önce art arda üç kez gösteriliyor:** açılış, paneller ve logo şeritleri. TR'de 72, EN'de 50 paket görseli var; EN/DE/FR'de 13 panelin 12'si açılışta da var. (D) | Orta | 18/18 (Firma 2, Firma 3, Firma 5, Atlas, Nordlicht, Maison, Boğaziçi, Harbor, Haiku, Sonnet ve Opus ayrı bulgu olarak yazdı) |
| 3 | **"Kaymayı durdur" düğmesi panelleri durdurmuyor.** Telefonda paneller 3 saniyede bir, sonsuz döngüde kayıyor. Düğmeye basılınca logo şeritleri duruyor ama paneller 7 saniyede iki panel ilerliyor. Panel kutusu klavyeyle seçilemiyor, bu yüzden klavyeyle de durdurulamıyor (WCAG 2.2.2 ve 2.1.1). "Hareketi azalt" ayarı açıkken kayma doğru şekilde duruyor. (D) | Orta–yüksek | Firma 4, Firma 5, Atlas, Carpathia, Meridian, Opus (6) |
| 4 | **Masaüstünde "Kaymayı durdur" düğmesi, durdurduğu logo şeritlerinden yaklaşık 10.500 px uzakta** (düğme 915. pikselde, şeritler 11.409. pikselde). Masaüstünde paneller kendiliğinden kaymıyor, yani düğmenin yakınında durduracağı bir şey yok. (D) | Orta | Firma 1, Maison, Atlas, Meridian, Opus, Levant (6) |
| 5 | **İlk iki ekranda kendiliğinden hareket eden üç alan var:** açılış gösterisi, paneller ve logo şeridi; iki ayrı durdur düğmesi bulunuyor. (D, Firma 5'in bulgusu içinde) | Düşük–orta | Firma 1, Firma 2, Firma 3, Firma 5, Nordlicht, Maison, Volga, Atlas, Meridian, Opus (10) |
| 6 | **13 panel boyunca hiç bağlantı ya da düğme yok** ve masaüstünde üst menü sabit değil. Ziyaretçi 13 ekran boyunca yalnız sohbet balonunu görüyor. (D) | Orta | Firma 4, Atlas, Carpathia, Boğaziçi, Harbor (5) |
| 7 | **Panel görselleri telefonda 3,6 kat büyük.** Dosya 1200 px, ekranda 335 px gösteriliyor; srcset yok ve ilk iki panelde lazy yükleme yok. Telefonda kaydırmadan yaklaşık 157–159 KB iniyor; masaüstünde 13 görsel toplam yaklaşık 390–430 KB. (D) | Orta | Firma 2, Firma 4, Nordlicht, Atlas, Sonnet, Opus (6) |
| 8 | **Panel sayacının "/ 13" kısmı yüzen sohbet düğmesinin altında kalıyor.** Masaüstünde ve tablette görülüyor; Arapçada "02" de tamamen örtülüyor. (D) | Düşük (AR'de orta) | Firma 1, Atlas, Maison, Volga, Carpathia, Levant, Harbor (7) |
| 9 | **"Referanslarımızdan" etiketi 13 panelde 13 kez geçiyor;** hemen üstünde aynı anlamı taşıyan bölüm başlığı var. Ekran okuyucuda her panel ayrı bölge olarak duyuruluyor. (Sayım D) | Düşük | Firma 3, Firma 4, Nordlicht, Levant, Meridian, Carpathia, Atlas, Boğaziçi, Opus (9) |
| 10 | **Masaüstünde fare tekerleği ve klavye panel panel atlamaya zorlanıyor.** Tekerlek olayı engellenip 750 ms'lik bir animasyonla sonraki panele atlanıyor; ok tuşları, PageDown ve boşluk tuşu da ele geçiriliyor. "Hareketi azalt" açıkken de sürüyor. (D) | Orta | Firma 5, Meridian (2 denetçi; ama doğrulandığı ve 1. bulguyla aynı kökten geldiği için burada) |
| 11 | **Blog yazılarının hepsi aynı tarihli, yazar kurum;** görseli değişen yazılarda da dateModified güncellenmiyor. | Düşük–orta | Firma 1, Firma 2, Firma 3, Firma 4, Atlas, Ibérica, Carpathia, Harbor (8) |
| 12 | **"Kendi tesisimizde" ana sayfada 3 kez geçiyor, tesis kanıtı yok.** Çekim yayından sonraya planlı. | Orta (güven) | Firma 1, Firma 2, Firma 5, Maison, Harbor (5) |
| 13 | **Sayı ile birim arasında bölünmez boşluk yok.** | Düşük | Nordlicht, Maison, Ibérica, Levant, Volga (5) |
| 14 | **360 px'te "Ücretsiz numune" düğmesi çerez şeridinin altında kalıyor.** RU'da tamamen, TR/EN/DE/EL/BG'de kısmen örtülü. Ana düğme serbest. | Düşük | Firma 5, Opus, Sonnet (3) |
| 15 | **Ürün adı WhatsApp mesajında H1'den farklı:** ES "en rollo", RO "rulou", EL'de rulo ve oshibori; RU/BG menüde oshibori iki farklı adla. | Düşük | Ibérica, Carpathia, Volga (3) |
| 16 | **"İçeriğe atla" bağlantısı ya da hedefi iki kez tanımlı.** | Düşük | Sonnet, Nordlicht, Harbor (3) |
| 17 | **Teslim klasörünün kökünde eski, işaretsiz dosyalar var.** Zip temiz olduğu için risk düşük. | Düşük | Firma 1, Firma 2, Firma 5 (3) |
| 18 | **LinkedIn yok** (yayından sonraya planlı). | Düşük | Atlas, Nordlicht, Maison, Ibérica, Volga, Carpathia, Levant, Boğaziçi, Harbor (9) |

---

## 6. Ayrı görüşler

Her denetçinin kendine özgü önemli yorumları:

- **Firma 1 (B2B ajansı):**
  - Panellerin kendisi güçlü bir tasarım; sorun sayıları ve yerleri.
  - Telefonda 360 px'te 8 belge rozetinden 5.'si ekranın dışında kalıyor (ızgara önerisi kullanıcı kararıyla uygulanmamıştı).
  - Form hatası sessizce yutuluyor; telefon numarası 319 kaynak dosyada tekrar ediyor, bu da bakımı zorlaştırıyor.
- **Firma 2 (uluslararası SEO):**
  - 55 ürün bilgi PDF'i Google'da dizinlenebilir ve aramada ürün sayfası yerine PDF çıkabilir. Sunucuda PDF'lere noindex ya da ürün sayfasını gösteren canonical başlığı verilmeli. Yabancı PDF dosya adları Türkçe.
  - EN başlıktaki "Refresher Towels" ifadesi metinde yalnız 1 kez geçiyor.
  - Yabancı ana sayfalarda 62 görselin 43'ünün dosya adı Türkçe; bazı koku görsellerinin alt metni boş.
- **Firma 3 (sosyal medya):**
  - Telefondaki panel şeridi Instagram'daki kaydırmalı gönderiye benziyor; sosyal hesaplarda gönderi olarak da kullanılabilir.
  - Sosyal ekip için UTM kuralı hâlâ yazılı değil. Okuma süreleri şişkin: 389 kelimelik bir yazıya "4 dakika" yazılmış.
- **Firma 4 (performans/kod):**
  - TR ana sayfa yavaş telefonda 2,50–2,63 sn ölçüldü (doğrulamada belirsiz kaldı). Açılış yükü 869 KB'tan 901 KB'a, istek sayısı 53'ten 58'e çıktı.
  - Masaüstünde ve tablette paneller yarısı görünene kadar boş renk alanı gösteriyor (eşik 0,55; doğrulanmadı).
  - 320 sayfada hata 0 ve bütün genişliklerde CLS 0.
- **Firma 5 (UX/dönüşüm):**
  - Numune bölümünün başlığı ("Önde gelen otellerin tercih ettiği…"), referansların hemen arkasına gelirse doğal bir köprü kurar.
  - Koyu ilk ekranda klavye odak çizgisi zeminle aynı kobalt renginde; form alanında odak çizgisi yok.
  - "Mesaj formunu açın" yazısı form açıkken de değişmiyor.
- **Atlas Dijital (genel):**
  - Telefonda ilk ekran örnek düzeyde: WhatsApp, Arayın/E-posta, fiyat ve numune düğmeleri ilk 844 piksel içinde.
  - Ürün sayfaları telefonda uzadı (TR rulo 11,8 ekran), ama uzama istenen paketleme bilgisinden geliyor ve gerekçeli.
- **Nordlicht Studio (Almanca):**
  - DE panellerde "Großstadtverwaltung Istanbul" yerleşik bir ad değil; "Istanbuler Stadtverwaltung" daha doğal (logoya dokunulmadan).
  - DE blog adresinde eski "handtuchwaermer" kalmış. "Dank unserer ISO-zertifizierten Produktion liefern wir in jedes Land" cümlesi duruyor.
- **Maison Pixel (marka/FR-IT):**
  - "Tasarımdan pakete" bölümünün 3. ve 4. adımında aynı mavi paket görseli kullanılmış.
  - Ürün kartlarındaki paketler, hemen önceki 660 px'lik panel paketlerinin yanında çok küçük kalıyor.
  - "Précieux même après usage" birebir çevirisi ve °C öncesindeki normal boşluklar duruyor.
- **Ibérica Web (ES/IT):**
  - IT ısıtıcı sayfasındaki "per salviette per salviette" tekrarı yayın paketine giriyor.
  - ES atölye kapağında durdur düğmesi 3. adım yazısını ("Pida presupuesto") örtüyor.
  - ES/IT alıcısı çoğunlukla masaüstünde araştırdığı için panel sorunu bu pazarda daha ağır.
- **Volga Interactive (RU/BG):**
  - RU/BG panellerinde Kiril yazılar yedek yazı tipiyle çiziliyor (D: ru'da 99, bg'de 103 harf). Panelin yazı tipi listesine, sitenin geri kalanında kullanılan Kiril yazı tipinin eklenmesi yeterli; yeni bir yazı tipi gerekmiyor.
  - 18 Aralık'taki en ağır bulgusu, yani RU/BG bloglarında Kiril yazının yedek yazı tipiyle çizilmesi, 26 maddelik listeye girmediği için duruyor.
  - RU/BG'de Referanslar başlığının altında açıklama cümlesi yok.
- **Carpathia Labs (RO/EL):**
  - Logo şeridi masaüstünde 4 sıra yerine 2 sıraya inebilir.
  - Rumencede "logoul / logo-ul" karışıklığı 4 yerde sürüyor. Bulgarca numune düğmesi 360 px'te 3 satıra bölünüyor.
- **Levant Digital (Arapça):**
  - Arapça panellerde sıra numarası yüzen "تواصل سريع" düğmesinin tamamen altında kalıyor (D). Yalnız sağdan sola düzen için sayaca boşluk verilmeli.
  - Arapça sayfalarda kalın Latin harfler ve rakamlar Blinker yerine Arial ile çiziliyor (düşük, doğrulanmadı).
  - "14,400" binlik ayracı ondalık gibi okunuyor. فوطة kelimesi ve "alkolsüz" bilgisi hâlâ yok.
- **Boğaziçi Büyüme (Türkiye/WhatsApp):**
  - Tablette ürün sayfasının ilk ekranında düğme yok (D); telefondaki şerit 1023 px'e kadar gösterilebilir.
  - Ana sayfanın genel WhatsApp mesajı ürün ailesini söylemiyor ("Merhaba, bilgi almak istiyorum.").
  - TR ürün sayfalarında "İstanbul" ve "toptan" kelimeleri hiç geçmiyor.
- **Meridian Erişim (erişilebilirlik):**
  - Bazı panellerde küçük yazıların kontrastı yetersiz (D). 13 px yazılarda Rixos 2,47, Mandarin Oriental 2,31, Petrol Ofisi 2,85, BOTAŞ 2,95:1; EN'de Mandarin marka adı 2,92:1. axe aracı masaüstünde TR'de 14, EN'de 13 hata buldu. Eski bölümlerde hata 0.
  - Çerez şeridine klavyeyle 68.–69. Tab basışında ulaşılıyor; H1 içinde slayt alt yazısı okunuyor.
  - Yeni hataların hepsi panellerden geliyor; sitenin geri kalanında klavye ve odak örnek düzeyde (571 Tab adımında örtülen öğe 0).
- **Harbor B2B (ihracat):**
  - Yurt dışı alıcının istediği bilgi artık yerinde: fiyatsız teklif yolu, koli/palet ölçüsü, PDF.
  - EN'de 21 logoluk şerit yalnız 8 yeni ad ekliyor (TR'de 43 benzersiz logo var).
  - Teslim şekilleri hâlâ yalnız SSS'te; form telefon alanında ülke kodu örneği yok; alt menüde ürünlerin sırası dağınık.
- **Claude Haiku:**
  - Fransızca "aucuns frais" yazım hatası.
  - Bulduğu üç başka iddia doğrulamada yanlış çıktı (bölüm 7).
- **Claude Sonnet:**
  - Rumence ana sayfada "șervețel" ile "prosop" karışık kullanılıyor.
  - Panellerde örtüşme ya da taşma yok; sorun art arda gelmeleri.
- **Claude Opus:**
  - Paket bütünlüğü tam: 908 yolun hepsi paketteki dosyalarla eşleşiyor, 55 PDF yerinde.
  - Telefonda ilk açılışta, ekranın altında kalan 23 logo sırası arka plan görseli (282 KB) de iniyor; toplam 73 istek, 1.359 KB.
  - Atölye kutusunda iki ayrı "WhatsApp'tan gönderin" bağlantısı var.

---

## 7. Doğrulamada çürütülen iddialar

| İddia | Denetçi | Neden çürütüldü |
|---|---|---|
| Telefonda referans panelinin üçte ikisi boş renk | Claude Haiku | Ölçüler doğru (panel 390×560, paket 335×167), ama panel boş değil: arkada dikey, dev bir marka yazısı var, altta etiket ve sayaç duruyor. Bu bilinçli bir tasarım. |
| Almanca ürün adı üç farklı yazılıyor | Claude Haiku | Feuchttücher (rulo ve katlı ıslak havlu) ile Erfrischungstuch (tek paket kolonyalı mendil) farklı ürünlerin adları. Feuchttuch ve Feuchttücher aynı kelimenin tekili ve çoğulu. |
| Telefonda panel kayması "hareketi azalt" ayarına uymuyor olabilir | Claude Sonnet | Uyuyor. Zamanlayıcı yalnız hareket azaltılmamışsa çalışıyor; ayar açıkken 7 saniyede kayma 0. |
| "En geç 2 saatte" ile "anında görün" birbiriyle çelişiyor | Claude Haiku | İki farklı yolu anlatıyorlar: ekibin elle hazırladığı teklif 2 saat sürüyor, Tasarım Atölyesi'ndeki sonuç ise gerçekten anında. Öneri uygulansaydı atölye yanlış tanıtılmış olurdu. |
| Fransızca "Recommandez via WhatsApp" yanlış anlam veriyor | Claude Haiku | "Déjà client ?" sorusunun ardında "re-commander" (yeniden sipariş vermek) anlamında doğru kullanılmış; açılan mesaj da yeniden sipariş diyor. |

**Belirsiz kalan:** Firma 4'ün "TR LCP yeniden 2,5 saniyenin üstünde" bulgusu. LCP öğesi doğru tespit edilmiş, ama süre doğrulama ortamında aynı koşullarla ölçülemedi. Denetçinin kendi kaydında aynı sayfa 2,38–2,45 sn görünüyor; değer sınırda oynuyor.

**Küçük sayım düzeltmeleri:** Atlas ve Sonnet, EN açılışında panellerle ortak marka sayısını 11 ve 9 olarak verdi; doğrusu 12. Haiku TR için 8 dedi; doğrusu 9. Firma 3'ün EN panel sırası ayrıntısında küçük bir hata var. Hiçbiri bulguların özünü değiştirmiyor; tekrar, söylenenden biraz daha büyük.

---

## 8. Güçlü yönler

- **26 önerinin hepsi kapatıldı** ve her biri kayıtla birlikte. Uygulananlar 11 dilde ölçülerek doğrulandı.
- **B2B satın almacı için ürün sayfaları:** Paketleme ve nakliye satırı (koli ölçüsü, ağırlık, palet başına koli sayısı) var; koli ve palet görselleri eklendi; 11 dilde tek sayfalık ürün bilgi PDF'i (55 adet) hazırlandı. Satın almacının sorusu sayfada cevaplanıyor (Harbor, Nordlicht, Carpathia, Ibérica, Firma 1).
- **Telefon deneyimi:** Ana sayfada ürünler 2,1. ekranda. WhatsApp ve telefon ilk ekranda, alt şerit her zaman görünür. Ürün sayfalarında şerit açılıştan itibaren görünüyor. 360 px'te ana düğme çerez şeridinin üstünde.
- **Telefonda müşteri panelleri iyi tasarlanmış:** Paneller tek kutuda, noktalar ve sayaç var, dokununca duruyor, "hareketi azalt" ayarına uyuyor. Arapçada da doğru yönden kayıyor.
- **Panellerin tek tek tasarımı yüksek kalitede.** Yabancı dillerde o pazara uygun uluslararası markalar seçilmiş (Four Seasons, Mandarin Oriental, European Parliament, TotalEnergies); her dilde yerel adlar ve alt metinler kullanılmış.
- **Dil ve yön:** Arapça ana sayfa baştan sona Noto Sans Arabic ile çiziliyor. Ana sayfa ve ürün sayfalarında Kiril metin %100 Commissioner ile çiziliyor. Yabancı dillerde Türkçe paket görseli kalmadı. Bulgarca ve Rusça WhatsApp mesajları düzeldi.
- **Satış mesajları:** WhatsApp hazır mesajları 6 ürünün hepsinde ürün adını söylüyor (ısıtıcı dahil, model numarasıyla). Numune tıklamaları doğru ölçülüyor.
- **Teknik sağlık:** 320 sayfada konsol hatası, 404, yatay taşma ve bozuk şema 0; her sayfada tek H1; bütün genişliklerde CLS 0; ürün sayfaları yavaş telefonda 0,86–1,60 sn.
- **Erişilebilirlik:** Atölye videosu durdurulabiliyor. Dil bağlantıları 25 px. Eski bölümlerde kontrast ve ad hatası 0; 571 Tab adımında örtülen öğe 0.
- **Teslim paketi:** Sürüm ve paket tarihi yönetim ekranında görünüyor, talimatta "Yüklenenle değiştir" adımı var, zipte yalnız 2 dosya bulunuyor, 908 yolun hepsi eşleşiyor.
- **Uluslararası SEO altyapısı sağlam kaldı:** canonical, hreflang, x-default; ES/IT yerel arama ifadeleri eklendi; Search Console izleme adımı talimatta.

---

## 9. Önerilen yapılacaklar

Bu liste yalnız bu turda doğrulamada "doğru" çıkan bulgulardan, öncelik sırasıyla hazırlandı. Logolar, panel görselleri, renkler ve yazı tipleri hiçbir maddede değişmiyor.

1. Masaüstü ve tablette 13 müşteri panelini telefondaki gibi tek ekranlık yana kayan kutuda gösterin (760 px sınırını genişletin, yükseklik yaklaşık 560–700 px). **Tasarım değişikliği — kullanıcı onayı gerekir.**
2. Ana sayfa sırasını şöyle yapın: Açılış → Ürünlerimiz → Referanslarımız → Ücretsiz numune → Tasarım Atölyesi → Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim. Yeni bölüm eklemeyin. **Tasarım değişikliği — kullanıcı onayı gerekir.**
3. "Kaymayı durdur" düğmesi panelleri de durdursun; panel kutusu klavyeyle seçilebilsin ve odak gelince kayma dursun (WCAG 2.2.2).
4. Masaüstünde fare tekerleği ve klavye ele geçirmesini (panel panel atlama) kaldırın. 1. madde uygulanırsa kendiliğinden kalkar.
5. Panel görsellerine 480–800 px'lik telefon kopyaları ve srcset/sizes ekleyin; bütün panellere lazy yükleme verin.
6. Rusça ve Bulgarca panellerde yazı tipi listesine, sitenin geri kalanında kullanılan Kiril yazı tipini ekleyin (yeni yazı tipi değil, mevcut listenin aynısı).
7. Panel sayacını yüzen sohbet düğmesinden uzaklaştırın; Arapçada öncelikli. 1. madde uygulanırsa büyük olasılıkla kendiliğinden çözülür. **Tasarım değişikliği — kullanıcı onayı gerekir.**
8. Kontrastı yetersiz panellerde (Rixos, Mandarin Oriental, Petrol Ofisi, BOTAŞ) küçük yazının okunurluğunu artırın; logo ve zemin rengi aynı kalsın. **Tasarım değişikliği — kullanıcı onayı gerekir.**
9. Tablette ürün sayfalarının ilk ekranında WhatsApp ve telefon şeridini gösterin (telefondaki şerit 1023 px'e kadar). **Tasarım değişikliği — kullanıcı onayı gerekir.**
10. Panel sırasını açılışta görünmeyen bir markayla başlatın (TR'de örneğin Hilton); logolar aynı kalır, yalnız sıra değişir. **Tasarım değişikliği — kullanıcı onayı gerekir.**
11. 13 panelde tekrar eden "Referanslarımızdan" etiketini kaldırın ya da yalnız ilk panelde bırakın. **Tasarım değişikliği — kullanıcı onayı gerekir.**

Bu turda doğrulanmayan, ama 18 Aralık'tan beri duran işler (blog tarihleri, tesis fotoğrafı, LinkedIn, bölünmez boşluk, RU/BG blog yazı tipi, WhatsApp mesajlarındaki ürün adları) bölüm 3.2'de listelendi. Bunlar yayından sonraki bakıma bırakılabilir.

---

## 10. Uygulama durumu (22 Aralık 2026)

Bölüm 9'daki 11 maddenin hepsi ve masaüstü sabit menü bulgusu kullanıcı onayıyla ele alındı:

| # | Madde | Durum |
|---|---|---|
| 1 | Paneller her ekranda tek kutuda yana kayar | Kapandı (ff2892c) |
| 2 | Ana sayfa sırası: açılış → ürünler → referanslar | Kapandı (ff2892c) |
| 3 | "Kaymayı durdur" panelleri de durdurur; klavye, odakla durma | Kapandı (ff2892c, 0fb802b) |
| 4 | Fare tekerleği / klavye ele geçirmesi kaldırıldı | Kapandı (ff2892c) |
| 5 | Panel görsellerine 800 px kopya, srcset, tembel yükleme | Kapandı (0fb802b) |
| 6 | RU/BG/EL panellerde sitenin yazı tipi | Kapandı (24ced71) |
| 7 | Panel sayacı sohbet düğmesinden uzak | Kapandı (2f18e23) |
| 8 | Okunurluğu düşük 6 panelde altta hafif gölge | Kapandı (4c96748) |
| 9 | Tablette alt şerit (bütün sayfalar) | Kapandı (0352891) |
| 10 | İlk panel: TR Hilton, yabancı dillerde Four Seasons | Kapandı (36e82c2) |
| 11 | Tekrar eden "Referanslarımızdan" etiketi kaldırıldı | Kapandı (83c65fc) |
| – | Masaüstünde sabit üst menü (talimat 2.5 + önizleme) | Kapandı (f035ce4) |
