# Harbor B2B: 6. denetim (21 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/harbor/`. Aşağıda yalnız dosya adları yazıldı. Ölçüm betikleri aynı klasörün yanındaki `d6/harbor/` içinde (akis.js, ref.js, kume.js, m2.js, tek.js).

## Kimiz

- Harbor B2B, ihracat yapan üreticilere yurt dışından müşteri adayı (lead, yani teklif isteyen olası alıcı) getiren bir web ajansı.
- Bakış açımız şu: Almanya, Fransa, İspanya ya da Körfez'deki bir otel zincirinin satın almacısı ya da bir distribütör bu siteye gelirse güvenip teklif ister mi?
- Bu turda baktıklarımız:
  - Ana sayfa TR ve EN: 390, 360, 820 (tablet), 1280, 1440 ve 1920 px. DE ana sayfa: 360 px.
  - Ürün sayfaları: EN rulo, oshibori, mendil, ısıtıcı ve DE rulo. EN rulo ürün bilgi PDF'i.
  - EN blog listesi ve yazıları.
  - Teslim paketi: eklenti (`hijyenlab-kurulum.php`), `hijyenlab-baslik-kodu.html` (şirket şeması), paylaşım kartları, `WEBMASTER_TALIMATI.txt`.
  - Atölyeye yalnız ana sitedeki kutusu ve kapak görseli açısından bakıldı.

## 18 Aralık'ta ne demiştik

- **Puanımız 8,6 / 10'du** (2. turda 7,8).
- Öne çıkardığımız bulgular:
  - **Y-H1 (yüksek):** Atölye kapağı yabancı alıcıya "See your price / Preis sehen" diyordu, oysa sitede fiyat yok.
  - **Y-H2 (orta):** Ürün sayfalarında nakliye için gereken koli ölçüsü, ağırlık ve palet bilgisi yoktu.
  - **Y-H3 (orta):** Şirket şemasının (Google'a şirketi tanıtan gizli kod) açıklaması yalnız Türkçeydi. Yabancı iletişim kaydında telefon yoktu.
  - **Y-H4 (düşük):** Yabancı dillerde telefon yalnız alt bilgideydi.
  - **Y-H5 (düşük):** Eklentinin mesajında düğme rengi "turuncu" yazıyordu.
  - Eski açık maddeler: referanslarda ülke kanıtı yok (01), alt menü sırası dağınık (05), 360 px'te çerez şeridi ana düğmeyi örtüyor (12), EN paylaşım kartında "Custom printed" yazıyor (14), blog tarihleri hep aynı (19), form telefon alanında örnek yok (28), LinkedIn yok (29), blogda paylaş düğmesi yok (31).

## Bugün ne gördük (önce → sonra)

| No | Bulgu | 18 Aralık | Bugün | Kanıt |
|---|---|---|---|---|
| Y-H1 | Atölye kapağı yabancıya fiyat vaat ediyor | "See your price" | **Düzeldi** | `site-gorsel/atolye-onizleme-en.webp` 3. adım artık "Get your quote", altında "Quote ready" yazıyor (atolye-onizleme-en.png). DE görselinde de değişmiş (atolye-onizleme-de.png). |
| Y-H2 | Ürün sayfasında nakliye bilgisi yok | Tabloda koli ve palet yoktu | **Düzeldi** | EN rulo tablosunda "Packing and shipping: Carton 20×40×60 cm, approx. 10 kg · 36 cartons per pallet". Oshibori'de 14 kg. Ayrıca "Carton and pallet" görsel kartı ve indirilebilir ürün bilgi PDF'i var. PDF'te "1 pallet = 36 cartons, 14,400 pcs · approx. 195 cm high" yazıyor. Teslim şekilleri (EXW/FOB…) hâlâ yalnız ana sayfa SSS'inde. Bu küçük bir eksik. |
| Y-H3 | Şema yabancı dillere uygun değil | Açıklama yalnız TR | **Kısmen (telefon kısmı kullanıcı kararı)** | `hijyenlab-baslik-kodu.html`: `description` alanı TR + EN dil etiketli. Yabancı `contactPoint` kaydında yalnız e-posta var. Bu bilinçli karar, bulgu saymıyoruz. |
| Y-H4 | Yabancı dilde telefon yalnız alt bilgide | — | **Kapsam dışı (kullanıcı kararı)** | Yabancı dillerde iletişim e-postayla yapılıyor (18.12 teyidi). |
| Y-H5 | Eklenti mesajında "turuncu" düğme | 543. satır | **Duruyor** | `eklenti/hijyenlab-kurulum/hijyenlab-kurulum.php` 544. satır: "… menüde turuncu "Fiyat alın" düğmesi açıldı." Düğme petrol mavisi. |
| 01 | "Her ülkeye ihracat" sözünün kanıtı yok | Ülke yok | **Kısmen** | EN panellerde artık European Parliament, The London EDITION, Mandarin Oriental, Four Seasons, TotalEnergies gibi yabancı markalar var. Bu, uluslararası iş yapıldığını dolaylı gösteriyor. Panellerde ülke ya da şehir yok ("Marriott · Hotel"). Sertifika başlığında hâlâ yalnız "exported worldwide" yazıyor. |
| 05 | Alt menüde ürün sırası dağınık | Rulo en sonda | **Duruyor** | EN alt bilgi sırası: Products, References, Plain products, Free samples, Certificates, Oshibori, Hot towel warmer BM41, Hot and cold service, Blog, Rolled wet towel, Folded wet towel, Wet wipe. |
| 06 | Blog listesinde aynı görsel | 2 görsel 2'şer kez | **Duruyor (önemsiz)** | `spada-oshibori-sicak-havlu.webp` ×2 ve `en-custom-printed-wet-wipe-7x12.webp` ×2. |
| 12 | 360 px'te çerez şeridi ana düğmeyi örtüyor | Düğme 667–711, şerit 697'den başlıyor | **Düzeldi** | 360×740 telefonda çerez şeridi y=669'da başlıyor. DE "Angebot mit Ihrem Logo anfordern" 617–661, EN "Get a quote with your logo" 582–626, TR "Logonuzla fiyat alın" 593–637. Üçü de şeridin üstünde. |
| 14 | EN paylaşım kartı "Custom printed" | Çizgisiz | **Duruyor** | `teslim/hijyenlab-paylasim-1200x630-en.jpg`: "Custom printed wet towels & oshibori". Sitede "custom-printed" yazılıyor. |
| 19 | Blog tarihleri hep aynı | 6 Aralık | **Duruyor** | `sayfa/en/blog/` altındaki 21 yazının hepsinde `"datePublished": "2026-12-06"`. |
| 28 | Form telefon alanında ülke kodu örneği yok | `placeholder` boş | **Duruyor** | EN ana sayfa: `<input type="tel" autocomplete="tel" inputmode="tel">`. Örnek metin yok. |
| 29 | LinkedIn yok | — | **Duruyor (yayın sonrası planlı)** | Şemadaki `sameAs` alanında yalnız Instagram ve X var. Talimatın 308. satırında "açılınca … iletin" yazıyor. |
| 31 | Blogda paylaş düğmesi yok | — | **Duruyor** | `sayfa/en/blog/` içinde "Copy link", `navigator.share` ya da LinkedIn paylaşım bağlantısı içeren sayfa sayısı 0. |
| 15, 25 | Fiyat alanı (offers), sertifika belgesi | — | **Kapsam dışı (kullanıcı kararı)** | Değişmedi. Puandan düşülmedi. |

**Önce → sonra yorumu:**
- 18 Aralık'ta en çok önemsediğimiz iki satış engeli kapandı:
  - Atölye kapağındaki fiyat sözü kalktı.
  - Ürün sayfasına koli ve palet bilgisi geldi.
- Ürün bilgi PDF'i (11 dilde 50 dosya) yurt dışı satın almacının iç onay sürecinde elden ele geçecek "spec sheet" ihtiyacını karşılıyor. Bu, 18 Aralık'ta istediğimizden de fazlası.
- Açık kalanların hepsi düşük önemli metin ya da teslim paketi işi. LinkedIn yayından sonraya planlı.
- Bu turdaki asıl değişiklik ana sayfaya eklenen 13 müşteri paneli. Panellerin masaüstündeki etkisi aşağıda ayrı anlatılıyor.

## Yeni bulgular

### Y6-H1. Masaüstü ve tablette 13 müşteri paneli ana sayfayı ikiye katladı; ürünler 15. ekrana itildi (yüksek)
- **Sayfa:** `ana-sayfa/` ve `ana-sayfa/en/`, ekran genişliği 820 px ve üstü.
- **Ölçüm:**
  - Her panel bir ekran boyunda: 1280×800'de 800 px, 1440×900'de 900 px, 820×1180 tablette 1180 px.
  - 13 panel toplam 10.400 px tutuyor (1440'ta 11.700, tablette 15.340 px).
  - Sayfa boyu 18 Aralık'ta masaüstünde yaklaşık 8.900 px'ti (5. turda başka denetçilerin ölçümü 8.890–8.951 px). Bugün 1280'de TR 19.345 px, EN 19.362 px, yani +%117.
- **Ürünlere ve iletişime ulaşma mesafesi:**

  | Görünüm | "Ürünlerimiz" başlangıcı | İletişim başlangıcı |
  |---|---|---|
  | 1280×800 | 11.848 px = 14,8 ekran | 17.969 px = 22,5 ekran |
  | 1440×900 | 13.148 px = 14,6 ekran | 19.269 px = 21,4 ekran |
  | 820×1180 tablet | 17.065 px = 14,5 ekran | 24.458 px = 20,7 ekran |

- **Panellerde düğme yok:** Panel alanında bağlantı ya da düğme sayısı 0. Üst menü masaüstünde sabit değil. 13 ekran boyunca ekranda yalnız "Hızlı iletişim" balonu ve "yukarı" düğmesi kalıyor.
- **Neden önemli:**
  - Yurt dışı satın almacılar siteye çoğunlukla masaüstünden, iş saatinde bakar.
  - Bu kişi ilk ekranda zaten 4 marka paketini görüyor. Ardından 13 ekran boyunca tek tek marka görüyor ve neyin üretildiğini (ürün, en az sipariş, palet) ancak 15. ekranda öğreniyor.
  - Ana düğme ("Get a quote with your logo ↓") atölyeye atladığı için düğmeye basan ziyaretçi panelleri atlıyor. Sayfayı kendisi kaydıran ziyaretçi ise yarı yolda bırakabilir.
- **Kanıt:**
  - en-1280-y1300.png (Marriott paneli)
  - en-1280-y5200.png (European Parliament, 06/13)
  - en-820-y6000.png (tablette ekranı dolduran gri Sheraton paneli)
  - Ölçüm betiği: akis.js, m2.js
- **Öneri:** Telefondaki düzen masaüstü ve tablette de kullanılsın: tek panel görünür, kendiliğinden kayar, yaklaşık 1 ekran yer kaplar. Böylece paneller kalır, logolar değişmez, yalnız yoğunluk azalır. Tahmini etki (1280×800): ürünler yaklaşık 2.250 px'e (2,8 ekran), iletişim yaklaşık 8.370 px'e (10,5 ekran) gelir.

### Y6-H2. EN ana sayfada aynı 12 marka üç kez art arda gösteriliyor (orta)
- **Sayfa:** `ana-sayfa/en/`.
- **Ölçüm (kume.js):** 13 panelin 12'si (Marriott, Hilton, Swissôtel, Novikov, Sheraton, European Parliament, Mandarin, London EDITION, Total, DoubleTree, İBB, Four Seasons) üç yerde birden var:
  - açılıştaki 16 kayan paket,
  - panellerin kendisi,
  - panellerin hemen altındaki 21 logoluk kayan paket şeritleri.
- Şeritler panellere yalnız 8 yeni ad ekliyor (Çırağan, Hyatt, Mövenpick, Maxx Royal, TUI, Titanic, İstanbul Valiliği, Novikov Cafe). Bunların üçü de açılışta zaten var.
- Hilton paketi atölye kapak görselinde de var. Böylece Hilton sayfada 4. kez görünüyor.
- TR'de durum daha iyi: şeritlerde 43 benzersiz logo var. Şeritler panellere 30'dan fazla yeni ad ekliyor. Panel ile açılışın ortak markası 9 tane.
- **Öneri:** Logolar değişmeden yalnız seçim ve sıra değişebilir:
  - EN panellerde açılışta görünmeyen markalara öncelik verilsin ya da panel sayısı 5–6'ya insin.
  - Şeritler "daha fazlası" işlevi gördüğü için kalsın.

### Y6-H3. Tablette sohbet balonu panel numarasını örtüyor (düşük)
- **Sayfa:** `ana-sayfa/en/`, 820×1180.
- **Kanıt:** en-820-y6000.png. Sağ alttaki "Hızlı iletişim" balonu "05 / 13" sayacının üstüne biniyor.
- Y6-H1'deki öneri uygulanırsa bu sorun kendiliğinden kalkar.

### Y6-H4. Panellerde ülke ya da şehir bilgisi yok (düşük, Y-01'in devamı)
- Paneller "Marriott · Hotel" gibi yalnız marka ve sektör veriyor.
- Yabancı alıcı için en güçlü kanıt "European Parliament · Brussels" ya da "The London EDITION · London" gibi bir satır olur.
- Logoya dokunmadan, yalnız alt yazıya şehir eklenebilir. Bu, eldeki doğru bilgiyle yapılmalı.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

**(a) Referanslar, paneller ve açılış fazla mı, üst üste mi geliyor?**
- **Telefonda (390 px): hayır, dengeli.**
  - Açılış 793 px, Referanslarımız bölümünün tamamı 947 px (başlık, tek panelli kayan karusel ve logo şeritleri birlikte).
  - Paneller 3 saniyede bir kayıyor, dokununca duruyor.
  - Yaklaşık 1,1 ekranda biten bir güven bölümü ihracatçı sitesi için uygun (en-390-y800.png, en-390-y1450.png).
- **Masaüstü ve tablette: evet, abartılı.**
  - Açılışta 4 marka paketi var (16 paket dönüşümlü).
  - Ardından 13 tam ekran panel geliyor (10.400 px), ardından aynı paketlerin 21 ya da 43 logoluk kayan şeritleri.
  - Üç bölüm de aynı şeyi gösteriyor: logolu paket mockup'ı. Art arda dizildikleri için tekrar hissi artıyor.
  - Panel görselleri tek başına güzel ve etkili. Sorun sayıları ve masaüstünde her birinin bir ekran kaplaması.
- **EN'de tekrar daha belirgin:** 13 panel markasının 12'si hem açılışta hem şeritlerde var (Y6-H2).

**(b) Ürünlere ve iletişime kadar ne kadar kaydırılıyor?**

| Görünüm | Ürünlerimiz | İletişim | Sayfa boyu |
|---|---|---|---|
| TR 390×844 | 1.805 px = 2,1 ekran | 6.768 px = 8,0 ekran | 8.333 px (9,9 ekran) |
| EN 390×844 | 1.790 px = 2,1 ekran | 6.908 px = 8,2 ekran | 8.334 px (9,9 ekran) |
| DE 360×740 | 1.717 px = 2,3 ekran | 7.237 px = 9,8 ekran | 8.797 px (11,9 ekran) |
| TR 1280×800 | 11.975 px = 15,0 ekran | 17.993 px = 22,5 ekran | 19.345 px (24,2 ekran) |
| EN 1280×800 | 11.848 px = 14,8 ekran | 17.969 px = 22,5 ekran | 19.362 px (24,2 ekran) |
| EN 820×1180 | 17.065 px = 14,5 ekran | 24.458 px = 20,7 ekran | 26.343 px (22,3 ekran) |

- Telefonda ürünler 2. ekranda başlıyor. Bu çok iyi.
- Masaüstünde ürünler 15. ekranda başlıyor. 18 Aralık'taki sayfanın tamamı bugünkü masaüstü sayfasının yarısından kısaydı.

**(c) Sıra değişmeli mi, araya bir şey girmeli mi?**
- **Telefon: büyük ölçüde böyle kalsın.** Ürünler 2,1 ekranda, paneller tek karusel. İstenirse aşağıdaki sırayla aynı yapılabilir ama acil değil.
- **Masaüstü ve tablet için önerimiz:**
  1. **Panellerin yoğunluğunu azaltın.** Masaüstü ve tablette de telefondaki gibi tek görünür, kendiliğinden kayan panel olsun (yaklaşık 1 ekran). Bu tek değişiklik ürünleri 14,8 ekrandan yaklaşık 2,8 ekrana çeker.
  2. **Ürünlerimiz açılışın hemen arkasına gelsin.** Açılış zaten 4 marka paketiyle güven veriyor. Hemen ardından yine paket göstermek yerine "ne yapıyoruz" sorusu cevaplanmalı: ürün, en az sipariş, palet. İhracat alıcısının ilk sorusu bu.
  3. **Referanslar (kısaltılmış panel ve şeritler) ürünlerden sonra gelsin.** Ürünü gören alıcıya "bunu kimler kullanıyor" kanıtı bu noktada daha anlamlı.
- **Önerilen sıra:**
  - Açılış → Ürünlerimiz → Referanslarımız (tek panel karusel ve logo şeritleri) → Tasarım Atölyesi → Ücretsiz numune → Baskı ("Tasarımdan pakete", süreç bölümü) → Sertifikalar → SSS → Yılın renkleri → İletişim
  - Yılın renkleri ihracat alıcısı için karar verdiren bir bölüm değil. SSS'nin arkasına alınması iletişimi biraz öne çeker.
- **Yeni bölüm eklemeyin.** "Baskı" bölümü zaten kısa bir süreç ve güven bölümü işlevi görüyor. Yeni bölüm eklemek sayfayı uzatır.
- **Beklenen sonuç (1280×800, tahmini):** ürünler yaklaşık 0,9 ekranda (açılışın hemen altında), iletişim yaklaşık 10 ekranda. Sayfa yaklaşık 9.800 px olur.
- **Panelleri sıra değişmeden tutmak isterseniz:** En az yapılması gereken, 13 tam ekran paneli masaüstünde 4–5 panele indirmek ya da tek karusel yapmak. Sırayı değiştirmek tek başına yetmez. Ürünler öne alınsa bile iletişim yine 20 ekranın üstünde kalır.

**(d) Başka tekrarlar (EN, 1280 px, tek.js):**
- **Aynı paket görselleri:**
  - Marriott, Sheraton ve Swissôtel açılışta 1, referans bölümünde 3 kez geçiyor (büyük yazı, alt yazı, şerit).
  - Hilton atölye kapağıyla birlikte 4 kez görünüyor.
  - Bu sayfadaki asıl tekrar bu (Y6-H2).
- **"Free sample(s)":** açılış 1, numune bölümü 5, SSS 1, iletişim 1. Numune bölümü içindeki 5 tekrar bölümün konusu olduğu için normal.
- **"Get a quote":** üst menü 1, açılış 1, ürün kartları 7 (kart başına bir düğme, olması gereken), iletişim 1. Tekrar değil, yerinde.
- **WhatsApp ve e-posta kartları:** açılış, atölye yedek yolu ve iletişim bölümünde. Üçü farklı amaçla konmuş, sorun yok.
- **"Own facility / in-house":** Ürünlerimiz giriş cümlesi ve Baskı başlığı ("From design to package, all in-house"). Hafif tekrar. Sıra önerisi uygulanırsa iki bölüm arası açılır, his azalır.
- **"2 hours":** açılış ve atölye. Kabul edilebilir, satış sözü.
- **Teknik not:** Sayfada `id="hl-icerik"` iki kez var. Görünür bir etkisi yok.

## Güçlü yönler

- **Yurt dışı alıcıya fiyat sözü verilmiyor.** Atölye kapağı her dilde "teklifinizi alın" diyor. Bu, ilk temastaki güven açığını kapattı.
- **Nakliye bilgisi ürün sayfasında ve PDF'te.**
  - Koli 20×40×60 cm, yaklaşık 10 kg (oshibori 14 kg), palette 36 koli.
  - Palet yüksekliği yaklaşık 195 cm, palette kaç adet olduğu ve "international shipping not included".
  - 11 dilde, yalnız yurt dışı sayfalarda palet var. Satın almacının nakliye teklifi alabilmesi için gereken bilgi artık tek sayfada.
- **İndirilebilir ürün bilgi PDF'i.** Tek sayfa: ölçü, malzeme, en az sipariş, paket, servis, sertifikalar, iletişim. B2B'de satın almacının iç onay dosyasına doğrudan girer.
- **Telefonda akış iyi.** Ürünler 2,1 ekranda, referans bölümü 1,1 ekran. 360 px'te ana düğme çerez şeridinin üstünde.
- **Paneller görsel olarak güçlü kanıt.** EN'de European Parliament, London EDITION, Mandarin Oriental, TotalEnergies gibi uluslararası adlar "her ülkeye ihracat" sözünü dolaylı olarak destekliyor.
- **Şirket şeması artık İngilizce açıklama da taşıyor.** Yabancı aramalarda Google'ın bilgi panelinde Türkçe metin görünme riski azaldı.

## Puan: 18 Aralık → bugün

**8,6 → 8,8 / 10 (+0,2)**

- **Puanı artıranlar:**
  - Y-H1 (fiyat sözü) ve Y-H2 (nakliye bilgisi) kapandı.
  - Ürün PDF'leri eklendi.
  - 360 px çerez sorunu çözüldü.
  - Şemaya İngilizce açıklama geldi.
  - Bu değişiklikler tek başına puanı yaklaşık 9,1'e taşırdı.
- **Puanı aşağı çekenler:**
  - Masaüstü ve tablette 13 tam ekran panel ürünleri 15. ekrana, iletişimi 21–23. ekrana itti. Ana sayfa iki katına çıktı (Y6-H1).
  - EN'de aynı markalar üç kez art arda gösteriliyor (Y6-H2).
  - Yurt dışı alıcının ağırlıkla masaüstünden geldiğini düşünürsek bu, akış açısından geri adım.
- **Küçük açıklar duruyor:** Eklenti mesajındaki "turuncu" kelimesi, EN paylaşım kartındaki "Custom printed", alt menü sırası, telefon alanında örnek metin olmaması, blog paylaş düğmesi, LinkedIn (planlı).
- **9'un üstüne çıkmak için:** Masaüstü ve tablette paneller tek karusele insin ya da 4–5 panele düşsün, ve Ürünlerimiz açılışın arkasına alınsın.

## Tek cümlelik görüş

Yurt dışı alıcının istediği her bilgi (fiyatsız teklif yolu, koli/palet ölçüsü, ürün PDF'i) artık yerinde; masaüstünde 13 tam ekran müşteri paneli tek karusele indirilir ve ürünler açılışın hemen arkasına alınırsa site ihracat için 9'un üstüne çıkar.
