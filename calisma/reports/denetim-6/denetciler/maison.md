# Maison Pixel · 6. denetim (21 Aralık 2026)

## Kimiz
- **Maison Pixel (Paris):** marka tasarımı ve görsel hikâye anlatımı yapan ajans. Bu sitede Fransızca (fr) ve İtalyanca (it) sayfalara, marka görünümüne, görsel akışa ve paylaşım görsellerine bakıyoruz.
- **Önceki denetimlerimiz:** 8–9 Aralık (puan 7,8), 12 Aralık tasarım masası, 18 Aralık 5. denetim (puan 8,6).
- **Bugün neye baktık:**
  - Önizlemenin yerel kopyası, Playwright (tarayıcıyı otomatik süren araç) ile 360 ve 390 px (telefon), 820 px (tablet), 1280, 1366 ve 1920 px (masaüstü).
  - Ana sayfa: tr, fr, it, en. Ürün: fr rulo. Blog: fr liste ve 4 fr yazı. Paylaşım kartı: `teslim/paylasim/paylasim-blog-05-fr.jpg`.
  - **18 Aralık ile birebir kıyas için** önizlemenin 18 Aralık akşamki hâlini (commit 087ba26, müşteri panellerinden önce) ayrı bir klasöre çıkarıp aynı ölçümleri onda da yaptık.
- **Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/maison/` (aşağıda yalnız dosya adı).
- Kullanıcının kesin kararlarını (renkler, yazı tipleri, mockupların olduğu gibi kullanılması, müşteri logoları, iletişim kanalları vb.) sorun saymadık.

## 18 Aralık'ta ne demiştik
- **Puan: 8,6 / 10.** "Fransız ve İtalyan alıcıya güven veren tutarlı bir marka sitesi; son cila eksik."
- Önemli bulgularımız:
  - **Y1 (yüksek):** 10 yabancı dilde 40 blog sayfasında ve 30 paylaşım kartında Türkçe "Islak havlu" yazılı paket görseli.
  - **Y2 (orta):** fr telefonda belge rozeti yazıları birbirine giriyor ("Managementenvironnemental").
  - **Y3 (orta):** Petrol renkli ana düğme açılışın koyu mavi zemininde kayboluyor (2,2–2,8:1).
  - **Y4 (düşük):** °C işareti satır başına düşüyor (bölünmez boşluk yok).
  - **Y5 (düşük):** Ürün sayfası telefonda çok uzun (fr rulo 10.535 px).
  - Kalanlar: "Précieux même après usage" çeviri kalıbı, blogda paylaşma düğmesi yok, ürün sayfasında otomatik heceleme, 3 kısa dokunma alanı, "recyclable" cümlesi, ürün kartlarında paketler küçük (M-2), blog kartlarında düzensiz görsel boyu (M-3), "Tasarımdan pakete" 3. ve 4. adımda aynı görsel (M-4).

## Bugün ne gördük (önce → sonra)

| No | 18 Aralık bulgusu | Bugün | Kanıt ve kısa yorum |
|---|---|---|---|
| Y1 | Yabancı bloglarda ve paylaşım kartlarında Türkçe yazılı paket | **Düzeldi** | fr blog listesi ve 4 fr yazıda (`fichier-logo-…`, `…-commande-delais`, `conseils-design-…`, `oshibori-definition`) Türkçe yazılı görsel 0, boş alt metin (görselin yazılı açıklaması) 0. İlk görsel artık `fr-conception-emballage-serviette-humide.webp`. Paylaşım kartı `paylasim-blog-05-fr.jpg` "Serviette humide" yazılı. Önce: en göze batan kusurumuzdu. Sonra: tamamen temiz. |
| Y2 | fr telefonda rozet yazıları çakışıyor | **Düzeldi** | 390 px'te sertifika bölümünde çakışan yazı kutusu 0; "Management environ-nemental" düzgün bölünüyor. Ekran: `fr-390-sertifika.png` |
| Y3 | Ana düğme açılışta zemine karışıyor | **Düzeldi** | Düğmeye açık turkuaz kenar eklenmiş: `border:1px solid rgb(201,240,255)` + 1 px halka. Renk aynı kaldı, düğme koyu zeminden ayrılıyor. Ekran: `ana-fr-1280-0.png`, `ana-tr-390-0.png` |
| 04 | "Précieux même après usage" çeviri kalıbı | **Duruyor** | fr ana sayfada başlık olarak 1 kez (it: "Preziosa anche dopo l'uso"). Ekran: `fr-390-sertifika.png` |
| 26 | "Recyclable" cümlesi inandırıcı değil | **Duruyor** | Aynı cümle: "Le sachet comme la serviette qu'il contient sont recyclables". |
| Y4 | °C satır başına düşüyor | **Duruyor** | `sayfa/fr/serviettes-humides-rouleau/`: sayı ile °C arasında normal boşluk 7, bölünmez boşluk 3 (18 Aralık'la aynı). |
| 18 | Ürün sayfasında otomatik heceleme | **Duruyor** | Aynı sayfada `hyphens:auto` taşıyan 10 metin öğesi. |
| Y5 | Ürün sayfası telefonda çok uzun | **Duruyor (biraz uzadı)** | fr rulo 390 px: 10.535 → 11.098 px (+563 px). Artış koli/palet bilgisi eklenmesinden; içerik kullanıcı onaylı, bu yüzden önemini düşük tutuyoruz. |
| 20 | Kısa dokunma alanları | **Duruyor** | fr ana sayfa 390 px: "Comment servir →" 18, "Parfums disponibles →" 18, "ou demandez-les par e-mail" 19 px (öneri ≥24 px). |
| 10 | Blogda paylaşma düğmesi yok | **Duruyor** | 4 fr yazıda paylaşım bağlantısı 0. |
| 15 | Blog listesinde görsel tekrarı | **Kısmen (değişmedi)** | fr blog listesinde 2 görsel 2'şer kez (spada-oshibori, fr-lingette-7x12). |
| 16 | Bütün yazılar aynı tarihli | **Kısmen** | WordPress'te yayın günüyle yazılacak; düşük. |
| 22 | srcset (telefona küçük görsel) az | **Düzeldi** | Ortak rapor madde 20: 11 ana sayfada 43 görsele telefon kopyası. |
| 09 | LinkedIn yok | **Kapsam dışı (kullanıcı kararı)** | Yayından sonraki ilk aya planlı. |
| M-2 | Ürün kartlarında paketler çok küçük | **Duruyor, artık daha çok göze batıyor** | fr 1366 px: kart 215×542 px, paket görseli kartın üst ~%20'sinde küçük. Hemen yukarıdaki müşteri panellerinde paketler 660 px genişliğinde; kendi ürünlerimiz yanında "minyatür" kalıyor. Ekran: `fr-1366-urunler.png` |
| M-3 | Blog kartlarında düzensiz görsel boyu | **Duruyor** | fr blog 1366 px: 186 px (11 kart), 210 (7), 202, 312, 396 px. |
| M-4 | "Tasarımdan pakete" 3. ve 4. adımda aynı görsel | **Duruyor** | "Votre emballage est imprimé" ve "Emballé et expédié" aynı mavi paket. Ekran: `fr-1366-baski.png` |

**Önce/sonra özeti:** 18 Aralık'taki üç "yüksek/orta" bulgumuzun üçü de (Y1, Y2, Y3) kapandı; marka cilası açısından site bugün en temiz hâlinde. Kalanlar küçük tipografi ve görsel düzen işleri. Buna karşılık 20 Aralık'ta eklenen müşteri panelleri masaüstü ve tablette sayfanın ritmini bozan yeni ve büyük bir sorun getirdi (aşağıda).

## Yeni bulgular

### N1 · Masaüstü ve tablette 13 tam ekran müşteri paneli sayfayı ikiye katladı (yüksek)
- **Nerede:** bütün dillerin ana sayfası, 761 px ve üstü (tablet + masaüstü). `section.hl-ref` içindeki `.mp` (13 `section.mp-panel`).
- **Kanıt:**
  - Her panelin yüksekliği ekran yüksekliğine eşit (`kaynak/stil/parca/113-musteri-panelleri.css` satır 3: `height:calc(100svh - var(--hh))`). 13 panel = 13 ekran.
  - fr 1280×800: panel bloğu 10.400 px. "Nos produits" 1.420 px'ten (1,8 ekran) **11.848 px'e (14,8 ekran)** kaydı; sayfa 9.153 → 19.608 px (+%114).
  - tr 1280×800: ürünler 1.547 → 11.975 px; sayfa 8.890 → 19.345 px.
  - Tablet 820×1180 (fr): panel bloğu 15.340 px, ürünler 17.063 px (14,5 ekran), iletişim 24.649 px (20,9 ekran).
  - 1920×1080: panel bloğu 14.040 px, ürünler 14,5 ekranda.
  - Ekran: `ana-fr-1280-720.png`, `ana-fr-1280-1781.png`, `ana-fr-1280-5000.png`; 18 Aralık hâli `ESKI-18aralik-fr-1280-700.png`.
- **Neden önemli:** Lüks markalar tam ekran "vitrin" kullanır ama 2–3 kez, 13 kez değil. Satın alma kararını veren otel/restoran yöneticisi masaüstünde 15 ekran boyunca yalnız başka markaların paketini görüyor; ne ürettiğinizi (ürünler), nasıl çalıştığınızı (atölye, numune) göremeden çoğu ziyaretçi bırakır.
- **Öneri:** Aşağıdaki "Ana sayfa akışı" bölümüne bakın. Kısaca: masaüstünde de telefondaki gibi **tek panel yüksekliğinde, yana kayan** vitrin ya da en fazla 3 panel; logolar ve görseller aynen kalır.

### N2 · Aynı müşteri paketleri ilk birkaç ekranda üç kez gösteriliyor (orta)
- **Nerede:** ana sayfa, tüm diller.
- **Kanıt:**
  - fr: açılışta 16 paket (Sheraton, Marriott, Swissôtel, Hilton…), panellerde 13 paket, panellerin altındaki kayan sıralarda 21 paket. Panellerdeki 13 markanın 12'si açılışta da var; 13'ü de kayan sıralarda var.
  - tr: panellerdeki 13 markanın 9'u açılışta (Sheraton, Marriott, Swissôtel, Rixos, Akbank, Garson Şükrü, İBB, BOTAŞ, 7 Mehmet), en az 11'i kayan sıralarda (43 paket) da var.
  - Her panel markanın adını üç kez söylüyor: dev arka plan yazısı ("MARRIOTT", 1.228 px genişlik), paketin üstündeki logo ve alt yazı "Marriott · Hôtel".
  - Üç katmanın üçü de hareketli: açılışta paketler kayarak geliyor, panellerde paket 22 ekran-yüzdesi aşağıdan kayarak geliyor (CSS satır 13), sıralar sürekli kayıyor.
- **Öneri:** Aynı içerik bir kez "büyük", bir kez "toplu" gösterilsin: açılış (büyük, gerçek otel paketleri) + tek bir referans bölümü (toplu kayan sıralar). Paneller kalacaksa açılışta olmayan markalar seçilsin (ör. fr'de Parlement européen, Mandarin Oriental, Four Seasons; tr'de Hilton, Uluova, Petrol Ofisi, Garanti BBVA).

### N3 · Masaüstünde "Kaydırmayı durdur" düğmesi kontrol ettiği şeyden 10.000 px uzakta (orta)
- **Nerede:** `ana-sayfa/fr/` ve diğer diller, 1280 px. "Mettre le défilement en pause" (tr: "Kaymayı durdur").
- **Kanıt:** Düğme 915. px'te, panellerin hemen üstünde. Masaüstünde paneller kendiliğinden kaymıyor; sürekli kayan şey logo sıraları ve onlar 11.409. px'te başlıyor. 18 Aralık'ta düğme sıraların hemen üstündeydi (`ESKI-18aralik-fr-1280-700.png`). Ekran: `ana-fr-1280-720.png`.
- **Öneri:** Masaüstünde düğmeyi kayan sıraların hemen üstüne taşıyın (ya da N1 çözülünce kendiliğinden yerine döner).

### N4 · Masaüstünde sohbet düğmesi panel sayacını örtüyor (düşük)
- **Nerede:** müşteri panelleri, 1280 px, sağ alt köşe.
- **Kanıt:** "02 / 13" sayacının "/ 13" kısmı sabit yuvarlak sohbet düğmesinin altında kalıyor. Ekran: `ana-fr-1280-1781.png`, `ana-fr-1280-5000.png`.
- **Öneri:** Sayaç sağdan 100 px içeri alınsın ya da sola, "Parmi nos références" yazısının yanına taşınsın.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçüm: ana sayfa tr, fr, it, en; 360×740, 390×844, 820×1180, 1280×800, 1366×768, 1920×1080. "Ekran" = sayfa yüksekliğinin o cihazdaki pencere yüksekliğine bölümü.

### (a) Referanslar, büyük müşteri panelleri ve açılıştaki kayan mockuplar abartılı mı, üst üste mi?
- **Telefonda: kısmen.** Açılış (793 px) → referans başlığı → tek panel yüksekliğinde (560 px), 3 saniyede bir kendiliğinden geçen vitrin → 2 sıra kayan logo. Toplam referans bölümü 947 px (18 Aralık'ta 349 px). Abartılı değil ama ilk iki ekranda üç ayrı hareketli paket katmanı var ve çoğu aynı marka.
- **Masaüstü ve tablette: evet, açıkça abartılı.** Açılıştaki 16 paketin ardından 13 tam ekran panel (10.400–15.340 px) ve sonra 4 sıra kayan logo geliyor. Panellerin tek tek tasarımı güzel (marka rengi zemin, dev ad, gölgeli paket; lüks dergi sayfası gibi), ama arka arkaya 13 kez aynı kalıp, 2.–3. panelden sonra "hikâye" olmaktan çıkıp duvar olur.
- **Aynı şeyi tekrar tekrar mı gösteriyor? Evet.** fr'de panellerdeki 13 markanın 12'si açılışta, 13'ü kayan sıralarda da var (N2). Ziyaretçi Marriott'u masaüstünde ilk 2 ekranda 3 kez görüyor.

### (b) Ürünlere ve iletişime ulaşmak için ne kadar kaydırılıyor?

| Cihaz | Dil | "Ürünlerimiz" başlangıcı | "İletişim" başlangıcı | Sayfa boyu | 18 Aralık (ürünler / sayfa) |
|---|---|---|---|---|---|
| 390×844 | tr | 1.805 px · 2,1 ekran | 6.768 px · 8,0 ekran | 8.333 px · 9,9 ekran | 1.207 px / 7.735 px |
| 390×844 | fr | 1.790 px · 2,1 ekran | 7.143 px · 8,5 ekran | 8.628 px · 10,2 ekran | 1.192 px / 8.030 px |
| 390×844 | en | 1.790 px · 2,1 ekran | 6.908 px · 8,2 ekran | 8.334 px · 9,9 ekran | 1.192 px / 7.736 px |
| 360×740 | tr | 1.698 px · 2,3 ekran | 6.809 px · 9,2 ekran | 8.392 px | – |
| 820×1180 | fr | 17.063 px · 14,5 ekran | 24.649 px · 20,9 ekran | 26.639 px | – |
| 1280×800 | tr | 11.975 px · 15,0 ekran | 17.993 px · 22,5 ekran | 19.345 px · 24,2 ekran | 1.547 px / 8.890 px |
| 1280×800 | fr | 11.848 px · 14,8 ekran | 18.195 px · 22,7 ekran | 19.608 px · 24,5 ekran | 1.420 px / 9.153 px |
| 1280×800 | en | 11.848 px · 14,8 ekran | 17.969 px · 22,5 ekran | 19.362 px · 24,2 ekran | 1.420 px / 8.881 px |
| 1366×768 | fr | 11.432 px · 14,9 ekran | 17.779 px · 23,1 ekran | 19.253 px | – |
| 1920×1080 | fr | 15.630 px · 14,5 ekran | 21.977 px · 20,3 ekran | 23.451 px | – |

- Telefonda ürünler 18 Aralık'a göre ~600 px (yaklaşık 0,7 ekran) aşağı kaydı; kabul edilebilir.
- Masaüstünde ürünler ~1,8 ekrandan ~15 ekrana, iletişim ~9,7 ekrandan ~22,5 ekrana kaydı. Ana sayfa CSS sadeleştirmesinden bağımsız olarak bu, sitenin bugünkü en büyük akış sorunu.

### (c) Sıralamayı değiştirmek ya da araya bölüm koymak iyileştirir mi? Önerimiz
**Evet, iyileştirir.** "Böyle kalsın" diyemiyoruz; ama logolar, görseller, renkler ve yazı tipleri aynen kalıyor, yalnız sıra ve yoğunluk değişiyor:

1. **Açılış** (olduğu gibi: gerçek otel paketleri, kayan mockuplar). Tek "büyük gösterim" burası.
2. **Referanslarımız: başlık + kayan logo sıraları** (18 Aralık'taki gibi; masaüstünde 3 sıra yeterli). Güveni hemen verir, kısa tutar (~700 px).
3. **Ürünlerimiz** (masaüstünde ~1,8 ekranda yeniden görünür).
4. **Tasarım Atölyesi kutusu.**
5. **Müşteri vitrini (paneller), yeni yerinde ve kısaltılmış:** masaüstünde de telefondaki gibi tek panel yüksekliğinde, yana kayan/kendiliğinden geçen vitrin (13 panel kalabilir, ama dikeyde yalnız 1 ekran yer kaplar). İsterseniz başlığı "Sizin logonuz da böyle görünür" gibi bir köprü cümlesi olsun. Atölye ile numune arasına girince "tasarla → başkalarında nasıl durduğunu gör → numuneyi iste" hikâyesi kurulur. Burada açılışta olmayan markalar öne alınırsa tekrar da azalır.
6. **Ücretsiz numune.**
7. **Baskı süreci ("Tasarımdan pakete").**
8. **Sertifikalar.**
9. **Yılın renkleri.**
10. **SSS.**
11. **İletişim.**

- **Beklenen etki (tahmini, aynı bölüm boylarıyla):**
  - 1280×800 fr: ürünler 11.848 → ~1.420 px (14,8 → ~1,8 ekran); iletişim 18.195 → ~8.550 px (22,7 → ~10,7 ekran).
  - 820 tablet: ürünler 14,5 → ~1,5 ekran.
  - 390 telefon: ürünler 1.790 → ~1.190 px (2,1 → ~1,4 ekran); vitrin 560 px aşağıda, atölyeden sonra.
- **Araya yeni bir "güven/süreç" bölümü koymayı önermiyoruz:** sayfada zaten süreç (baskı), belge (sertifikalar) ve numune var; yeni bölüm sayfayı yine uzatır. Sorun eksik bölüm değil, fazla tekrar.
- Yalnız 13 panel dikey kalacaksa en az çözüm: masaüstünde panel sayısını 3'e indirmek (açılışta olmayan 3 marka) ve kalanları kayan sıralara bırakmak. Bu ürünleri ~3,8 ekrana getirir.

### (d) Sayfada başka tekrarlar
- **Aynı görsel:** "Tasarımdan pakete" 3. ve 4. adım aynı mavi paket (`fr-1366-baski.png`). 4. adım için ürün sayfalarına eklenen mevcut koli/palet görseli kullanılabilir; yeni çizim gerekmez.
- **Aynı marka, üç katman:** açılış + paneller + kayan sıralar (N2). Panel içinde de ad üç kez (dev yazı, logo, alt yazı).
- **Aynı mesaj:** "propre usine / kendi tesisimiz" fr'de 2, tr'de 3 kez (ürünler giriş cümlesi, baskı süreci giriş cümlesi, sertifikalar). Biri yeterli; baskı bölümündeki kalabilir.
- **Aynı düğme:** "Demandez vos échantillons gratuits / Ücretsiz numune isteyin" 2 kez (açılış + numune bölümü), e-posta kartı 2 kez (açılış + iletişim), "Devis → / Fiyat al →" 5 ürün kartında. Bunlar satış için doğru tekrarlar; dokunmayın.
- **İki ayrı durdur düğmesi** (açılış ve referanslar) ve masaüstünde ikincisinin kontrol ettiği şeyden uzak olması (N3).
- **Görsel ölçek dengesizliği:** 660 px'lik müşteri paketlerinden hemen sonra kendi ürün kartlarındaki paketler ~170 px genişlikte (M-2). Vitrin sıradaki öneriyle aşağı inerse bu karşıtlık da yumuşar.

## Güçlü yönler
- **Yabancı dillerde Türkçe yazı kalmadı.** 40 blog sayfası ve 30 paylaşım kartı o dilin paketiyle; boş alt metin yok. 18 Aralık'taki en büyük marka kusurumuz kapandı.
- **Açılış artık daha güçlü.** Ana düğme koyu zeminden ayrılıyor; Paris cephesi ve uluslararası otel paketleri fr/it alıcıya doğru ilk izlenimi veriyor.
- **fr telefon rozetleri temiz.** Çakışma 0.
- **Müşteri panellerinin tek tek tasarımı yüksek kalitede.** Marka rengi zemin, dev ad, gölgeli paket; telefonda tek ekranlık, dokununca duran, noktalı göstergeli vitrin olarak çok iyi çalışıyor. "Hareketi azalt" ayarı açıkken animasyonlar kapanıyor. Sorun tasarım değil, masaüstündeki adet ve konum.
- **Yabancı dillerde panel seçimi yerinde.** fr/it/en'de Parlement européen, Mandarin Oriental, Four Seasons, TotalEnergies gibi Avrupalı alıcının tanıdığı markalar, Avrupa Parlamentosu paketi her dilde kendi yazısıyla.
- **Taşma yok, kontrast iyi, srcset tamamlandı.**

## Puan: 18 Aralık → bugün
- **18 Aralık: 8,6 / 10 → bugün: 8,5 / 10 (−0,1)**
- **Yukarı çeken:** Y1, Y2, Y3 kapandı. 18 Aralık'ta "Y1 ve Y2 düzelirse 9" demiştik; o iki madde ve Y3 gerçekten düzeldi. Panelsiz hâliyle bugün 9,0 verirdik.
- **Aşağı çeken:** 20 Aralık'ta eklenen 13 tam ekran panel masaüstü ve tablette ürünleri ~15 ekran aşağı itti (N1) ve aynı paketleri üç kez gösteriyor (N2). Bu, B2B alıcının ürünlere ve iletişime ulaşma yolunu uzatan, görünür ve büyük bir akış sorunu. Ayrıca küçük tipografi işleri (°C, heceleme, "Précieux…", dokunma alanları) ve M-2/M-3/M-4 duruyor.
- **9'a çıkması için:** masaüstü/tablet panellerini tek ekranlık yana kayan vitrine çevirip atölyeden sonraya almak (N1–N3). Bu tek değişiklik puanı 9,0'a, M-4 ve "Précieux…" ile birlikte 9,2'ye çıkarır.

## Tek cümlelik görüş
Fransız ve İtalyan alıcı için marka cilası artık tamam; ama masaüstünde 13 tam ekran müşteri paneli ürünleri 15 ekran aşağı itiyor, bu yüzden paneller telefondaki gibi tek ekranlık bir vitrine dönüp Tasarım Atölyesi'nden sonraya alınmalı.
