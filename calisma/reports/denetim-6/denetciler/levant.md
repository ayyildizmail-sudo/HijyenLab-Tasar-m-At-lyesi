# Levant Digital · 6. denetim (21 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/levant/`. Aşağıda yalnız dosya adları yazılı.
Ölçüm betikleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/levant/`. Başlıcaları:
- `olcu.js`: ters duran ölçüler
- `font2.js`, `fontkar.js`, `blk.js`: hangi harfin hangi yazı tipiyle çizildiği
- `ep2.js`: e-posta adresinin sırası
- `akis.js`, `akis2.js`: bölüm konumları
- `ref.js`, `pan.js`, `ort2.js`: müşteri panelleri
- `tekrar.js`, `ust.js`: tekrarlar
- `tasma.js`: yana taşma
- `perf.js`: sayfa ağırlığı

## Kimiz

- Körfez ve Orta Doğu pazarı için Arapça siteler yapan bir ajansız. Sağdan sola (RTL: yazının sağdan başlayıp sola aktığı düzen) sayfalar uzmanlık alanımız.
- Bu turda baktığımız sayfalar:
  - Arapça ana sayfa
  - 6 Arapça ürün sayfası
  - Arapça blog listesi ve 21 yazı
  - 5 Arapça ürün bilgi PDF'i
  - Karşılaştırma için Türkçe ve İngilizce ana sayfa
- Ekran genişlikleri: telefon 360 ve 390 px, tablet 820 px, masaüstü 1024, 1280 ve 1440 px.
- Ölçümleri tarayıcıdaki gerçek harf ve kutu konumlarıyla yaptık. Örneğin "70–80"de 70'in ekranda 80'in solunda mı durduğunu, bir rakamın üstünde başka bir düğme olup olmadığını tek tek kontrol ettik.

## 18 Aralık'ta ne demiştik

- **Puan: 8,6 / 10** (9 Aralık'ta 7,6 idi).
- Asıl kazanımlar şunlardı: Arapça ölçülerin ters görünmesi neredeyse bitmişti, 29 Arapça sayfada Arapça paylaşım kartı vardı, satış dili artık Türkiye'ye dönük değildi.
- Yeni bulgularımız:
  - **Y1 (orta):** Arapça ana sayfada düz metnin yaklaşık %40'ı Noto Sans Arabic yerine cihazın yazı tipiyle görünüyordu.
  - **Y2 (orta):** İlk ekrandaki e-posta kartında adres "@info" diye görünüyordu. Ortak raporun doğrulaması bunu çürüttü; yalnız adresin iki satıra bölündüğü kesindi.
  - **Y3 (düşük):** BM41 kartında "70–80" yalıtılmamıştı ve ters görünüyordu.
  - **Y4 (düşük):** Bazı ölçü aralıkları satır sonunda ikiye bölünüyordu.
  - **Y5 (düşük):** Oshibori iki farklı yazımla geçiyordu.
  - **Y6 (düşük):** "14,400" gibi binlik ayraçlı sayılar Arapçada ondalık sayı gibi okunabiliyordu.
- Eski turlardan kalanlar: Körfez'de aranan "فوطة" kelimesi yoktu, "alkolsüz" bilgisi yoktu, LinkedIn yoktu, 11–12 px'lik birkaç küçük Arapça yazı vardı, şirket şeması tek dildeydi.
- Ortak rapor bu konuları 26 maddelik listeye aldı. Arapçayı ilgilendiren maddeler: 7 (paylaşım kartı), 8 (yazı tipi), 9 (Oshibori), 10 (e-posta kartı), 22 (şema). Arapça arama kelimeleri (madde 23) yalnız İspanyolca ve İtalyanca için uygulandı.

## Bugün ne gördük (önce → sonra)

| Bulgu | 18 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| Y1 · Ana sayfada Arapça düz metin cihaz yazı tipinde | Yaklaşık 2.000 Arapça harf sistem yazı tipiyle | Arapça harflerin tamamı Noto Sans Arabic ile çiziliyor (5.660 harf). Sistem yazı tipine düşen tek karakter "▾" işareti | **Düzeldi** | `font2.js`, `fontkar.js`; `kaynak/stil/parca/097-mockup-zemin.css` satır 113. Yan etkisi için Y-B1'e bakın |
| Y2 · E-posta kartında "@info" | Adres iki satır, "@" konumu tartışmalı | 360/390/1280 px'te iki satır, ama sıra doğru: üstte "info@", altta "hijyenlab.com". 820 px'te tek satır | **Düzeldi** (iki satır kalması kullanıcı kararı, madde 10) | `ep2.js` ("atSolda": false, 4 genişlik); `ar-hero-eposta-1280.png`, `ar-hero-eposta-kirp-1280.png` |
| Y3 · BM41 kartında "70–80" ters | Ana sayfadaki 14 ölçüden 1'i ters | Aynı: 14'te 1 ters ("نحو 70–80 درجة"); kaynakta hâlâ `<bdi>` yok | **Duruyor** | `olcu.js` 360 ve 390 px; `ana-sayfa/ar/index.html` içinde "نحو 70–80" |
| Y4 · Ölçü aralıkları satır sonunda bölünüyor | 6 sayfada | 390 px'te 5 yer: oshibori "60–70", 4 blog ("8 × 200", "3 × 30", "60–70", "70–80"). 360 px'te ayrıca rulo ve katlı sayfasında "70–80" | **Duruyor** | `olcu.js` ("bolunmus") |
| Y5 · Oshibori iki yazım | Ana sayfada Latin ve Arapça yazım karışık | Ana sayfa tek biçimde: "أوشيبوري" 16 kez, H1'de ve kart başlığında parantez içinde "(Oshibori)". Ürün ve blog sayfalarında Latin yazım ağırlıkta (blog 135 Latin, 43 Arapça) | **Düzeldi** (ana sayfa; kullanıcı kararıyla öteki sayfalar kapsam dışı) | `grep` sayımı; ORTAK-RAPOR madde 9 |
| Y6 · "14,400" binlik ayracı | Ondalık gibi okunabiliyor | Aynı: ana sayfada "14,400", "22,500", "36,000", "9,000" gibi 7 farklı sayı. Arapça PDF'te de "14,400 قطعة" var | **Duruyor** | `ana-sayfa/ar/index.html` sayımı; `pdf-rulo-ar90-1.png` |
| AR paylaşım kartı yarım (ortak rapor madde 7) | Paket yazının üstüne biniyordu | Paket sol yarıda; logo, başlık ve etiketler görünüyor | **Düzeldi** | Commit "madde 7", 19.12 |
| 08 · "فوطة / مناديل معطرة" arama kelimeleri | 0 | 0 (29 Arapça sayfa) | **Duruyor** | `grep -o 'فوط'` → 0 |
| 09 · Alkolsüz bilgisi | 0 | 0 ("خالية من الكحول" / "بدون كحول") | **Duruyor** | `grep` → 0 |
| 11 · LinkedIn | Yok | Yok. Yalnız reklam kaynağı kodunda "linkedin:'LI'" geçiyor | **Duruyor** (yayından sonraya planlı) | `ana-sayfa/ar/index.html` |
| 12 · 11–12 px Arapça yazılar | 3 öğe | Aynı 3 öğe: "الأكثر طلبًا" 11 px, "جديد" 12 px, Pantone notu 12 px. Ürün ve blog sayfasında 0 | **Kısmen** (değişmedi) | `kucuk.js` 390 px |
| 22 · Şema | Şirket açıklaması yalnız Türkçe | Açıklama Türkçe ve İngilizce. Arapça yok; Körfez alıcısı için İngilizce yeterli | **Kısmen → büyük ölçüde düzeldi** | ORTAK-RAPOR madde 22 |
| 24 · Sayfa ağırlığı | AR ana sayfa 1,28 MB, 56 istek | 1,38 MB, 67 istek (müşteri panelleri eklendi); LCP 0,11 sn, CLS 0,002, konsol hatası 0. Ürün sayfası 564 KB, blog 328 KB | **Kısmen** (az artış, sorun değil) | `perf.js` 360 px |
| 14 · "Yukarı çık" düğmesi solda | Düzelmişti | Hâlâ solda (x=20) | **Düzeldi** (korunuyor) | `pan.js` |
| Genel · Yana taşma | 0 | 29 Arapça sayfa × 4 genişlikte taşma 0, konsol hatası 0 | **Düzeldi** (korunuyor) | `tasma.js` |

**Kısa yorum (önce → sonra):**
- Ortak raporda Arapçaya ayrılan dört iş (yazı tipi, paylaşım kartı, Oshibori yazımı, e-posta kartı) kapandı.
- Arapça ana sayfa artık baştan sona tek yazı tipiyle okunuyor. 18 Aralık'ta en görünür kusur buydu.
- Yeni eklenenler de doğru yapılmış:
  - Ürün tablolarındaki "التعبئة والشحن" (paketleme ve nakliye) satırında ve koli kartlarında "20×40×60" `<bdi dir="ltr">` içinde ve doğru sırada.
  - Arapça ürün bilgi PDF'leri sağdan sola düzgün dizilmiş ve Noto Sans Arabic gömülü (`pdffonts`, `pdf-rulo-ar90-1.png`).
- Kalanlar küçük işler: üç düşük önemli RTL ayrıntısı (Y3, Y4, Y6) ve Körfez'in arama dili ("فوطة", alkolsüz).

## Yeni bulgular

### Y-B1 · Ana sayfa ve tablet/masaüstü: 13 müşteri paneli sayfayı 2–2,5 kat uzattı (yüksek; ayrıntısı akış bölümünde)

- **Nerede:** `ana-sayfa/ar/`. TR ve EN'de de aynı.
- **Ölçüm** (`akis.js`, `akis2.js`, `ref.js`):
  - **Masaüstü (1280×800):** Her panel 800 px, yani tam bir ekran. 13 panel toplam 10.400 px ediyor. "Referanslar" bölümü 11.129 px uzunlukta. "Ürünlerimiz" 11.848 px'te, yani 14,8. ekranda başlıyor. Sayfanın tamamı 19.884 px (24,9 ekran). 5. denetimde masaüstü sayfası 8.951 px idi.
  - **Tablet (820×1180):** Her panel 1.180 px. "Referanslar" 16.069 px, "Ürünlerimiz" 17.068 px'te (14,5. ekran). Sayfa 26.881 px (22,8 ekran). 5. denetimde tablette sayfa 10.902 px idi.
  - **Telefon:** Paneller yana kayan tek bir şerit (560 px), sorun yok.
- **Öneri:** Bölüm 5'teki sırayı ve masaüstünde/tablette tek panel yüksekliğinde kayan şeridi uygulayın. Logolar ve paneller aynen kalır.

### Y-B2 · Arapça panellerde sıra numarası masaüstünde "تواصل سريع" düğmesinin altında kalıyor (orta)

- **Nerede:** `ana-sayfa/ar/`, 13 müşteri panelinin her biri; 1024, 1280 ve 1440 px.
- **Ölçüm** (`ort2.js`):
  - 1280 px'te panel numarası "02" x=1199–1240 aralığında duruyor.
  - O noktada en üstteki öğe sağ alttaki yüzen "تواصل سريع" (hızlı iletişim) düğmesi (`button.hl-yz-b`). 1024 ve 1440 px'te sonuç aynı.
  - İngilizcede numara görünüyor (o noktada en üstte panelin kendisi var).
  - Arapçada ayrıca açıklama ("Hilton · فندق", sağ kenarı 1160) ile sayaç ("/ 13", sol kenarı 1164) arasında yalnız 4 px boşluk var. İkisi birbirine yapışık görünüyor.
- **Neden:** Sağdan sola düzende açıklama ve sayaç sağ alta, yani yüzen düğmenin bulunduğu köşeye toplanıyor. Soldan sağa düzende açıklama solda, numara sağda duruyor.
- **Kanıt:** `kirp-panel-ar-1280.png` (Arapça), `kirp-panel-en-1280.png` (İngilizce), `panel-ar-1280.png`.
- **Öneri:** Yalnız `[dir=rtl]` için panel alt satırını yüzen düğmenin genişliği kadar içeri alın, örneğin `padding-inline-end: 80px`. Ya da sayacı panelin öbür köşesine alın. Renk ve yazı tipi değişmez.

### Y-B3 · Arapça sayfalarda kalın Latin harfler ve rakamlar Blinker yerine Arial ile çiziliyor (düşük)

- **Nerede:** `ana-sayfa/ar/` (654 harf) ve `sayfa/ar/roll-wet-towels/` (204 harf). Örnek: H1'deki "(Oshibori)", ürün kartlarındaki kalın rakamlar (`p.hl-adet`, `b`), "@" işareti.
- **Ölçüm** (`fontkar.js`, `blk.js`):
  - Arapça sayfada Blinker'in 700 kalınlığındaki Latin dosyası hiç yüklenmiyor; durumu "unloaded".
  - İngilizce sayfada aynı dosya yükleniyor ("Blinker/700/loaded").
  - Bu yüzden 700 kalınlıktaki Latin harfler yedek yazı tipine düşüyor: Linux'ta Liberation Sans, Windows'ta Arial.
- **Nedeni:**
  - Madde 8 için eklenen `@font-face{font-family:'Blinker';font-weight:600 800;…noto-sans-arabic-600.woff2}` tanımı, 700 kalınlıkta Chrome'un Blinker'in 700 Latin dosyası yerine bu Arapça dosyayı seçmesine yol açıyor.
  - O dosyada Latin harf olmadığı için Latin harfler Arial'e düşüyor.
- **Etki:** Küçük. Ama H1'de "(Oshibori)" kelimesi, menüdeki ve ürün kartlarındaki rakamlar İngilizce sayfadan farklı bir yazı tipiyle görünüyor (`ar-h1-oshibori-390.png`).
- **Öneri:** Arapça `Blinker` takma adının kalınlık aralığını 700'ü içermeyecek biçimde daraltın (örneğin `600`, ayrıca `800`). Ya da bu takma adı tamamen kaldırın: kaynak satır 113 zaten `"Noto Sans Arabic"`i ikinci sıraya koyuyor. Ardından `blk.js` ile "Blinker/700/loaded" sonucunu doğrulayın. Yazı tipleri değişmez, yalnız doğru dosya yüklenir.

### Y-B4 · Masaüstünde "إيقاف التمرير / Kaymayı durdur" düğmesinin durduracağı bir hareket yok (düşük)

- **Nerede:** `ana-sayfa/ar/` (TR ve EN'de de var), 1280 px, "Referanslar" başlığının altı.
- **Ölçüm** (`dsk.js`):
  - Masaüstünde ilk panele gelip 5 saniye bekledik. Sayfa konumu (981 px) ve etkin panel değişmedi.
  - Kodda otomatik geçiş yalnız telefonda var ("telefon: görünürken birkaç saniyede bir sıradaki panele geç").
- **Öneri:** Düğmeyi yalnız telefonda gösterin. Masaüstünde Y-B1'deki kayan şerit uygulanırsa düğme orada işe yarar hale gelir.

### Y-B5 · "من عملائنا" aynı ekranda iki kez, sayfada 14 kez (düşük)

- **Nerede:** `ana-sayfa/ar/`. Bölüm başlığı "من عملائنا" ve 13 panelin her birindeki küçük etiket aynı metin (`grep` → 14). Menüde de "عملاؤنا" var. TR'de "Referanslarımızdan" 13 kez, EN'de "From our references" 13 kez geçiyor.
- **Ekran:** `ar-390-1.png`. Telefonda başlık ile ilk panelin etiketi aynı ekranda görünüyor.
- **Öneri:** Panel içindeki etiketi kaldırın. Sektör bilgisi ("فندق", "مطعم") zaten açıklama satırında var.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçüm: `ana-sayfa/` (TR), `ana-sayfa/en/`, `ana-sayfa/ar/`; telefon 390×844 ve 360×740, tablet 820×1180, masaüstü 1280×800. Çerez şeridi kapalı. "Ekran" = bölümün başladığı yükseklik ÷ ekran yüksekliği.

**Bölüm konumları (px · ekran)**

| Bölüm | TR 390 | EN 390 | AR 390 | TR 1280 | EN 1280 | AR 1280 | AR 820 |
|---|---|---|---|---|---|---|---|
| Açılış | 65 | 65 | 65 | 77 | 77 | 77 | 65 |
| Referanslar + 13 panel | 858 · 1,0 (947 px uzun) | 847 · 1,0 | 891 · 1,1 | 719 · 0,9 (**11.256 px uzun**) | 719 · 0,9 (11.129) | 719 · 0,9 (11.129) | 999 · 0,85 (**16.069**) |
| Ürünlerimiz | **1.805 · 2,1** | 1.790 · 2,1 | 1.838 · 2,2 | **11.975 · 15,0** | 11.848 · 14,8 | 11.848 · 14,8 | **17.068 · 14,5** |
| Tasarım Atölyesi | 3.020 · 3,6 | 3.002 · 3,6 | 3.086 · 3,7 | 13.666 · 17,1 | 13.563 · 17,0 | 13.699 · 17,1 | – |
| Ücretsiz numune | 3.636 · 4,3 | 3.632 · 4,3 | 3.789 · 4,5 | 14.782 · 18,5 | 14.679 · 18,4 | 14.865 · 18,6 | 20.392 · 17,3 |
| İletişim | **6.768 · 8,0** | 6.908 · 8,2 | 7.037 · 8,3 | **17.993 · 22,5** | 17.969 · 22,5 | 18.174 · 22,7 | 24.620 · 20,9 |
| Sayfanın tamamı | 8.333 (9,9) | 8.334 (9,9) | 8.639 (10,2) | 19.345 (24,2) | 19.362 (24,2) | 19.884 (24,9) | 26.881 (22,8) |

### (a) Fazla mı abartılmış, art arda mı gelmiş, aynı şeyi mi tekrarlıyor?

- **Telefonda: hayır, ölçülü.**
  - Açılış (793–826 px) ve tek panellik kayan şerit (560 px) toplam yaklaşık 2 ekran tutuyor.
  - Paneller 3 saniyede bir kendiliğinden geçiyor. Arapçada sıradaki panel doğru yönden, soldan geliyor (`kay.js`: 2. panelin konumu −390 → 0). Etkin nokta sağda, numara "02 / 13" doğru sırada (`ar-390-1.png`).
- **Tablet ve masaüstünde: evet, abartılı.**
  - 13 panelin her biri tam bir ekran: masaüstünde 800 px, tablette 1.180 px.
  - Ziyaretçi açılıştan sonra art arda 13 ekran boyunca yalnız tek bir paket ve dev bir marka adı görüyor (`ar-1280-2.png`, `tr-1280-1.png`).
  - Masaüstü sayfası 5. denetimdeki 8.951 px'ten 19.345–19.884 px'e çıktı.
- **Aynı içerik tekrar ediyor:**
  - Arapça ve İngilizcede açılıştaki kayan mockuplarda 16 paket var. Panellerdeki 13 markanın 12'si bu 16 paketin içinde de var; yalnız Rixos farklı (`ust.js`). Türkçede bu sayı 13'te 9.
  - Arapça ve İngilizcede açılışın ilk grubu Sheraton, Marriott, Swissôtel ve Hilton. Hemen ardından gelen ilk üç panel Marriott, Hilton ve Swissôtel. Yani aynı üç marka telefonda yaklaşık bir ekran içinde iki kez görünüyor.
  - Panel görselleri ayrı dosyalar (`…-panel-…webp`), ama gösterdikleri aynı logolu paketler.

### (b) Ürünlere ve iletişime kadar ne kadar kaydırılıyor?

- **Telefon (390 px):**
  - Ürünlerimiz 1.790–1.838 px'te, yani 2,1–2,2 ekran sonra.
  - İletişim bölümü 6.768–7.037 px'te, 8,0–8,3 ekran sonra.
  - Ama WhatsApp ve e-posta ilk ekranda var, alttaki şeritte de sürekli görünüyor. Bu yüzden iletişime ulaşmak telefonda sorun değil.
- **Telefon (360 px, AR):** Ürünler 2,3 ekran, iletişim 9,6 ekran sonra.
- **Masaüstü (1280 px):**
  - Ürünlerimiz 11.848–11.975 px'te, yani **yaklaşık 15 ekran** sonra.
  - Ücretsiz numune 18,5 ekran, İletişim 22,5 ekran sonra.
  - Menüde "Ürünler ▾" bağlantısı olduğu için ürünlere oradan ulaşılabiliyor. Ama sayfayı kaydırarak gezen satın almacı ürünlere 13 marka ekranını geçtikten sonra varıyor.
- **Tablet (820 px, AR):** Ürünler 14,5 ekran, iletişim 20,9 ekran sonra.

### (c) Sıra değişirse ya da araya bölüm girerse akış iyileşir mi? Önerimiz

Evet, iyileşir. Önerimiz şu sıra:

1. **Açılış:** Olduğu gibi. Kayan paketler ilk güven kanıtını zaten veriyor. Körfez'deki otel satın almacısı için Marriott, Hilton ve Four Seasons adları en güçlü kanıt, ve bu kanıt ilk ekranda.
2. **Ürünlerimiz:** Yukarı alınsın. Açılış "kimler için ürettik" sorusunu yanıtladıktan sonra ziyaretçinin sıradaki sorusu "ne satıyorsunuz".
3. **Referanslar (13 panel):** Bütün ekranlarda telefondaki gibi **tek panel yüksekliğinde kayan şerit** olsun. Masaüstünde yaklaşık 600–700 px. 13 panel, logolar ve sıraları aynen kalır, yalnız alt alta değil yan yana dizilir.
4. **Ücretsiz numune:** Referanslardan sonra gelsin. "Önde gelen otellerin güvendiği ıslak havluyu deneyin" başlığı referansların hemen ardından doğal bir devam oluyor.
5. **Tasarım Atölyesi**
6. Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim. Bu kısım olduğu gibi kalsın.

**Tahmini etki** (bugünkü ölçülerden hesaplandı):
- **Masaüstü:**
  - Ürünler 719 px'te başlar (0,9 ekran; bugün 14,8).
  - Sayfa yaklaşık 19.900 − 10.400 + 700 ≈ **10.200 px** olur (yaklaşık 13 ekran; bugün 24,9).
- **Telefon:** Ürünler yaklaşık 860 px'te başlar (1,0 ekran; bugün 2,1). Sayfa boyu değişmez.

**Ek bölüme gerek yok.** Ayrı bir "süreç" bölümü eklemeyin. Tasarım Atölyesi kutusundaki 3 adımlık görsel (logo → tasarım → teklif) ve ilk ekrandaki "2 saatte tasarım" cümlesi bu işi görüyor. Yeni bölüm eklemek sayfayı yeniden uzatır.

**Sıra değişmeyecekse en azından şunu yapın:** Referanslar açılışın hemen altında kalabilir. Ama o durumda da masaüstünde ve tablette paneller tek panellik kayan şeride dönsün. Böylece Ürünler masaüstünde yaklaşık 1.600 px'e, yani 2 ekrana gelir. Kazancın büyük kısmı bu tek değişiklikten geliyor.

### (d) Başka tekrarlar

- **Aynı markalar:** Açılıştaki paketler ile paneller arasında Arapça ve İngilizcede 12/13, Türkçede 9/13 marka ortak (yukarıda). Hangi bölümün öne çıkacağı ve hangi markaların seçileceği kullanıcının işi. Logolara dokunulmasını önermiyoruz, yalnız aynı markanın üst üste gelmemesi için panel sırası değiştirilebilir. Örneğin Arapçada Marriott, Hilton ve Swissôtel panellerini sona almak, açılışın ilk grubuyla art arda gelmelerini önler.
- **Aynı yazı:** "من عملائنا" bölüm başlığı + 13 panel etiketi = 14 kez (Y-B5).
- **Aynı mesaj:** Numune bölümünün başlığı da "büyük oteller güveniyor" diyor ("التي تثق بها كبرى الفنادق"). Referansların hemen ardından gelirse bu bir tekrar değil, köprü olur. Bugünkü sırada ise referanslardan 4 bölüm sonra geldiği için üçüncü kez aynı mesaj gibi okunuyor.
- **Düğmeler** (`tekrar.js`, AR 1280):
  - "عرض سعر" (fiyat/teklif) 15 bağlantı: menü 2, açılış 2, ürün kartları 7, atölye 1, altbilgi 3.
  - WhatsApp 6, e-posta 6, numune 3.
  - Ürün kartlarında her ürünün kendi düğmesi olması doğal. Tek başına bir sorun saymıyoruz.
- **Görsel:** Sayfada aynı görselin iki kez kullanıldığı tek yer, sıcak/soğuk kartındaki süs amaçlı buhar görseli (`sicak-havlu-buhar-2.webp`, alt metni boş). Gerçek bir tekrar değil.

## Güçlü yönler

- **Tek yazı tipi:** Arapça ana sayfa artık baştan sona Noto Sans Arabic ile çiziliyor. Arapça harflerde sistem yazı tipine düşen harf 2.000'den 0'a indi.
- **Panellerde sağdan sola düzen doğru:** Telefonda paneller sağdan sola doğru yönde kayıyor, noktalar ve "02 / 13" sırası doğru. "Avrupa Parlamentosu" ve "İstanbul Büyükşehir" panelleri Arapça yazılı.
- **Yeni nakliye bilgileri doğru kurulmuş:** 6 ürün sayfasında "التعبئة والشحن" satırı ve koli/palet kartları var. Bütün ölçüler `<bdi dir="ltr">` içinde ve 29 sayfada ters ölçü yok (ana sayfadaki eski BM41 satırı hariç).
- **Arapça PDF'ler:** 5 ürün bilgi PDF'i sağdan sola, Noto Sans Arabic gömülü. Altbilgide WhatsApp ve e-posta var. Körfez'de WhatsApp'la paylaşılacak en kullanışlı belge bu.
- **E-posta kartı:** "info@" doğru sırada, 4 genişlikte de bozulma yok.
- **Teknik sağlık:** 29 Arapça sayfa × 4 genişlikte yana taşma 0, konsol hatası 0. LCP 0,07–0,11 sn (en büyük öğenin ekrana gelme süresi), CLS 0,002 (sayfa kayması).
- **Oshibori:** Ana sayfada kullanıcının seçtiği tek biçim ("أوشيبوري (Oshibori)") tutarlı uygulanmış.

## Puan: 18 Aralık → bugün

**8,6 → 8,7 (+0,1)**

- **Puanı artıranlar (yaklaşık +0,4):**
  - Arapçanın en görünür iki kusuru kapandı: yazı tipi ve e-posta kartı.
  - Paylaşım kartı yeniden yapıldı, ana sayfada Oshibori tek biçimde yazılıyor.
  - Yeni eklenen nakliye satırları, koli kartları ve PDF'ler sağdan sola kurallarına baştan uygun yapılmış.
- **Puanı düşürenler (yaklaşık −0,3):**
  - 13 tam ekranlık müşteri paneli masaüstünde ve tablette ürünleri 15. ekrana itti; sayfa 2–2,5 kat uzadı (Y-B1).
  - Arapçaya özgü bir çakışma çıktı: panel numarası yüzen düğmenin altında kalıyor (Y-B2).
- **Değişmeyenler:** Y3, Y4, Y6, "فوطة" ve "alkolsüz" bilgisi. Hepsi birkaç satırlık işler.
- **9'a çıkması için:** Paneller masaüstünde ve tablette tek şeride dönmeli, Y-B2 ve Y-B3 düzeltilmeli, "70–80" yalıtılmalı (Y3).

## Tek cümlelik görüş

Arapça site artık dil ve yön bakımından temiz; bugünkü en büyük sorun Arapçaya özgü değil, akışla ilgili: masaüstünde ve tablette 13 tam ekranlık müşteri paneli ürünleri 15. ekrana itiyor, bu panelleri telefondaki gibi tek bir kayan şeride çevirip Ürünlerimiz'i açılışın hemen altına almak sayfanın yarısını kazandırır.
