# Ibérica Web: 6. denetim (21 Aralık 2026)

## Kimiz

- **Ibérica Web:** İspanya ve İtalya'daki otel, restoran ve kafe sektörüne (HoReCa) firmadan firmaya (B2B) satış yapan siteler kuran ajans. Uzmanlığımız İspanyolca (ES) ve İtalyanca (IT) pazar: dil, yerel arama kelimeleri, alıcının güveni, telefonda ve masaüstünde kullanım.
- **Neye baktık:** Önizlemenin bugünkü yerel kopyası (`wt-pages`), teslim paketi (`teslim/HijyenLab_Webmaster_Paketi.zip` içindeki eklentinin `sayfalar.json` ve HTML dosyaları), `git log --since=2026-12-18` ile 18 Aralık'tan bu yana yapılan 45 iş.
- **Nasıl baktık:** Playwright (tarayıcıyı programla açıp ölçen araç) ile ana sayfa TR, ES, IT ve EN; 360, 390, 768, 1280, 1366 ve 1920 px genişlikte açıldı. Bölümlerin başladığı yer (px) ölçüldü, ekran görüntüleri alındı. ES ve IT'nin 29'ar sayfasının görünen metni çıkarılıp kelime sayıldı. Konsol hatası: 12 ölçümün hepsinde 0. Yatay taşma: 0.
- **Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/iberica/` (aşağıda yalnız dosya adıyla anılıyor). Ölçüm dökümü aynı klasörde `akis.json`.

## 18 Aralık'ta ne demiştik

- **Puan: 8,6 / 10** (bir önceki tur 7,6).
- Açık kalan önemli konular:
  - Atölye kapağı yabancı alıcıya fiyat sözü veriyordu ("Vea su precio / Vedete il prezzo").
  - Yerel arama kelimeleri zayıftı ("toallitas refrescantes monodosis", "salviettine al limone").
  - Şirket bilgisi kodu (şema: Google'a şirketi anlatan gizli kod) Türkçeydi, LinkedIn yoktu.
  - Isıtıcı sayfasının WhatsApp mesajı ürünü söylemiyordu; ES rulo mesajı eski adı ("en rollo") kullanıyordu.
  - Ürün sayfasında telefonda ilk ekranda hiçbir düğme yoktu.
  - Küçük kusurlar: IT ısıtıcıda "per salviette per salviette", ES şeritte "Correo electrónico" 360 px'e sığmıyor, "25×30 / cm" bölünmesi, IT masaüstünde 3 satırlık düğme, IT blog tablosu kesik, "kebab" vurgusu, aynı tarihli bloglar.

## Bugün ne gördük (önce → sonra)

| No | Bulgu (18 Aralık) | Bugün | Kanıt ve kısa yorum |
|---|---|---|---|
| Y1 | Atölye kapağı "Vea su precio / Vedete il prezzo" diyor (orta) | **Düzeldi** | ES kapağında 3. adım "Pida presupuesto", başlık "Diseñe su envase, reciba su presupuesto"; IT "ricevete il preventivo" (`es-390-atolye.png`). Önce: fiyat sözü veriliyordu. Sonra: söz ile gerçek aynı |
| 02 / Y6 | ES'de "toallitas refrescantes / monodosis" yok (yüksek) | **Düzeldi** | 29 ES sayfasında "toallitas refrescantes" 1 → 3, "monodosis" 0 → 2. Mendil sayfası SSS'i: "¿Son lo mismo las toallitas refrescantes monodosis y las toallitas húmedas?" |
| 05 / Y6 | IT'de "salviettine al limone" yok (orta) | **Düzeldi** | 0 → mendil sayfası açıklaması ve SSS'te "Fate anche le salviettine al limone con logo?" |
| 16 | Şirket bilgisi kodu bütün dillerde Türkçe (orta) | **Düzeldi** | `teslim/hijyenlab-baslik-kodu.html`: `"description":[{"@value":"İstanbul merkezli…","@language":"tr"}, …EN]`. ES/IT için İngilizce kayıt yeterli |
| 15 | LinkedIn yok (orta) | **Duruyor (planlı)** | `"sameAs":["…instagram…","https://x.com/hijyenlab"]`. Yayın sonrası ilk aya planlı; yayını engellemez |
| Y5 | Isıtıcı WhatsApp mesajı genel (düşük) | **Düzeldi** | ES: "Hola, quisiera información sobre el calentador de toallas húmedas BM41 (RTD-23A)." IT: "…sul riscaldatore per salviette BM41 (RTD-23A)." |
| Y5 | ES rulo WhatsApp mesajında eski ad "en rollo" (düşük) | **Duruyor** | `sayfa/es/toallas-humedas-rollo/` mesajı: "Hola, quisiera un presupuesto: Toallas húmedas **en rollo** con su logotipo". Görünen metinde "en rollo" 0, her yerde "enrolladas". Kaynak: `araclar/ceviri/es.json` satır 166 |
| Y8 | Ürün sayfasında telefonda ilk ekranda düğme yok (düşük) | **Kısmen** | 390×844 ES rulo: ilk ekranda artık WhatsApp + "Correo electrónico" şeridi görünüyor (madde 2). Sayfanın kendi teklif/numune düğmeleri hâlâ ekran altında; IT oshibori ve mendilde 4 düğme de ilk ekranda (`p390-sayfa_es_toallas-humedas-rollo_.png`). Yeterli |
| Y7 | "Puede guardarlas el tiempo que quiera" ile "2 años" çelişkisi | **Düzeldi** | Cümle artık yalnız buzdolabı kartında: "Puede tenerlas en el frigorífico el tiempo que quiera"; IT "Tenetele in frigorifero quanto volete". Paket için "2 años" ayrı. Çelişki kalmadı |
| Y2 | IT ısıtıcı: "Un riscaldatore per salviette per salviette rinfrescanti" (düşük) | **Duruyor** | `sayfa/it/scalda-salviette-calde/` "A cosa serve?". Teslim: `teslim/yeni-sayfalar/it/hijyenlab-isitici-it.html` satır 22 ve eklenti içi `veri/html/yeni-sayfalar/it/hijyenlab-isitici-it.html`. 26 maddelik listeye girmediği için kalmış |
| Y3 | ES şeritte "Correo electrónico" 360 px'te sığmıyor (düşük) | **Duruyor** | 360 px, ana sayfa ve rulo: içerik 151 px, kutu 150 px (`serit-360-es.png`). IT "E-mail" 150/150 sorunsuz |
| Y4 / 17 | "25×30 / cm" satır sonunda bölünüyor (düşük) | **Duruyor** | ES rulo 390 px alt başlık "…· 25×30 / cm y otras medidas", ilk paragraf "25×30 / cm." (`p390-sayfa_es_toallas-humedas-rollo_.png`). Sayfada bölünmez boşluk sayısı 0 |
| Y7b | IT masaüstünde teklif düğmesi 3 satır (düşük) | **Duruyor** | `ana-sayfa/it/` 1280 px: "Richiedete un preventivo con il vostro logo ↓" 213 px düğmede 3 satır, yanındaki 2 satır (`it-ana-1280-ilk.png`) |
| 17 | IT blog tablosu telefonda kesik, ipucu yok (düşük) | **Duruyor** | `sayfa/it/blog/quante-salviette-servono-al-mese/` 390 px: 2. tablo 433 px, kutu 350 px, gölge/ipucu yok (`it-blog-tablo-390.png`) |
| 19 | "El más solicitado / Il più richiesto" ve "25×30" rozeti 11 px (düşük) | **Duruyor** | Ana sayfa ürün kartında ES ve IT 11 px |
| 20 | Birebir çeviri "Valioso incluso después de usarlo" / "Preziosa anche dopo l'uso" (düşük) | **Duruyor** | Sertifika bölümünde 1'er kez. Anlamı geri dönüşüm; "Reciclable, envase y toalla" / "Riciclabile: confezione e salvietta" daha doğal |
| 08 | "Kebab" vurgusu (orta) | **Duruyor** | ES 15, IT 16 kez (çoğu blog başlığı ve bağlantısı). Blog planına (madde 39) bırakılabilir |
| 22 | Bütün blog yazıları aynı gün tarihli (düşük) | **Duruyor** | ES+IT 42 kayıt `"datePublished": "2026-12-06"` |
| 23 | SEO başlıklarında "\| HijyenLab" eki tutarsız (düşük) | **Duruyor, bilinçli** | `sayfalar.json`: ES 5, IT 4 başlıkta ek yok; hepsi ekle 60 karakteri aşan başlıklar. Kabul edilebilir |
| Masa-SEO | Kolonya yazısı "En Turquía…" diye açılıyor | **Duruyor (düşük)** | `sayfa/es/blog/…colonia…`. "Turquía" kalan 13 geçişin geri kalanı adres ve gizlilik metni, doğru yerde |
| Yeni (dış) | Ürün tablolarına paketleme/nakliye bilgisi | **Eklendi** | ES rulo: "Embalaje y envío: Caja 20×40×60 cm, aprox. 10 kg · 36 cajas por palé"; IT oshibori "circa 14 kg". ES/IT ürün bilgi PDF'leri (5+5) indirilebilir. İhracatçı alıcı için önemli artı |

**Özet:** 18 Aralık'taki 20 maddeden 6'sı düzeldi, 1'i kısmen, 1'i planlı, 12'si duruyor ("kebab" orta, diğerleri düşük önemde, metin düzeyinde; biri bilinçli). Telefonda ES/IT alıcının yolculuğu belirgin iyileşti.

## Yeni bulgular

1. **Masaüstü ve tablette ana sayfa 2,2 kat uzadı; ürünlere 15 ekran kaydırılıyor (yüksek)**
   - **Nerede:** `ana-sayfa/`, `ana-sayfa/es/`, `ana-sayfa/it/`, `ana-sayfa/en/`; 761 px ve üstü bütün genişlikler.
   - **Kanıt:** 20 Aralık'ta eklenen 13 müşteri paneli (`section.mp-panel`) masaüstünde alt alta, her biri tam ekran (`kaynak/stil/parca/113-musteri-panelleri.css` satır 3: `height:calc(100svh - var(--hh))`). Panellerin toplamı 1280×800'de 10.400 px. Sayfa boyu: 18 Aralık'ta 1366 px'te 8.890 px; bugün 1366×768'de 19.206 px. ES 1280×800'de "Nuestros productos" 11.848 px'te (14,8 ekran), iletişim 18.119 px'te (22,6 ekran). Tablet 768×1024: ürünler 15.039 px (14,7 ekran), sayfa 24.529 px (18 Aralık'ta 10.902).
   - **Neden önemli:** İspanya ve İtalya'da satın alma kararını çoğunlukla ofiste, masaüstünde, tedarikçi karşılaştırarak veren satın almacı ürün ve asgari sipariş bilgisine gelmeden 13 kez aynı tür ekranı (tek paket, büyük marka adı) geçiyor. Telefonda aynı paneller tek kutuda yana kayıyor (560 px) ve sorun yok.
   - **Öneri:** Masaüstü ve tablette de telefondaki gibi tek kutuda yana kayan panel düzeni (yükseklik 560–640 px). Logolar ve görseller aynı kalır; yalnız yerleşim değişir. Kazanç: 1280 px'te yaklaşık 9.800 px.

2. **IT ısıtıcı sayfasındaki tekrar eden ifade yayın paketine giriyor (düşük, ama metin hatası)**
   - Yukarıda Y2. Eklentinin içindeki dosyada da var; yayından önce tek kelime silinmeli: "Un riscaldatore per salviette rinfrescanti (detto anche armadietto per salviette calde)…".

3. **ES atölye kapağında 3. adım yazısı durdur düğmesinin altında kalıyor (düşük)**
   - **Nerede:** `ana-sayfa/es/#taller-diseno`, 390 px.
   - **Kanıt:** 3. adımın başlığı "Pida presupuesto" kartın sağ üstünde, durdur/oynat düğmesi (madde 5'te eklendi) "presupuesto" kelimesinin sonunu örtüyor (`es-390-atolye.png`).
   - **Öneri:** Düğmeyi kapağın sağ alt köşesine almak ya da 3. kartın başlık satırına sağdan boşluk bırakmak yeterli.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

**Ölçüm (bölümün başladığı yer, px; parantez içi ekran sayısı):**

| | TR 390×844 | ES 390×844 | ES 360×740 | ES 1280×800 | TR 1280×800 | ES 768×1024 |
|---|---|---|---|---|---|---|
| Referanslar | 858 (1,0) | 847 (1,0) | 809 (1,1) | 719 (0,9) | 719 (0,9) | 997 (1,0) |
| Ürünlerimiz | 1.805 (2,1) | 1.790 (2,1) | 1.696 (2,3) | **11.848 (14,8)** | **11.975 (15,0)** | **15.039 (14,7)** |
| Ücretsiz numune | 3.636 (4,3) | 3.671 (4,3) | 3.618 (4,9) | 14.768 (18,5) | 14.782 (18,5) | 18.232 (17,8) |
| İletişim | 6.768 (8,0) | 6.985 (8,3) | 7.128 (9,6) | **18.119 (22,6)** | **17.993 (22,5)** | 22.510 (22,0) |
| Sayfa boyu | 8.333 | 8.491 | 8.654 | 19.561 | 19.345 | 24.529 |

(18 Aralık: TR 390 px 7.735 px, masaüstü 1366 px 8.890 px.)

**(a) Referanslar, büyük paneller ve açılıştaki mockuplar abartılı mı, üst üste mi?**
- **Telefonda: hayır, dengeli.** Açılış 782 px, sonra başlık + tek kutuda kayan panel (560 px) + 3 sıra küçük paket (168 px). Ürünlere 2,1 ekranda ulaşılıyor; 18 Aralık'tan yalnız ~600 px uzun.
- **Masaüstü ve tablette: evet, abartılı.** 13 tam ekran panel alt alta; referanslar bölümü 11.129 px, yani sayfanın %57'si. Ziyaretçi 13 kez "büyük marka adı + tek paket + 01/13" düzenini görüyor.
- **Aynı şey üç kez art arda gösteriliyor.** ES ana sayfada:
  - Açılıştaki kayan mockuplar: 16 marka paketi (Sheraton, Marriott, Swissôtel, Hilton, DoubleTree, Novikov, Mandarin Oriental, Four Seasons, Parlamento Europeo, Estambul…).
  - Hemen ardından 13 büyük panel: bunların 12'si açılışta zaten var (yalnız Rixos yeni).
  - Panellerden sonra 3 sıra kayan küçük paket (21 marka): 13 panel markasının 13'ü burada yeniden var.
  - Sonuç: Marriott, Hilton, Sheraton, Four Seasons gibi 12 marka ilk 1.800 px içinde (telefonda) ya da ilk 11.800 px içinde (masaüstünde) üçer kez görünüyor. TR sayfada da durum aynı (açılış 16 paket, panel 13, sıralar 43 marka).
- Açılıştaki kayan mockuplar tek başına abartılı değil: ilk ekranda başlık, iki iletişim kartı ve iki düğme görünür, mockup yalnız sağda/üstte. Sorun açılış değil, açılışın hemen arkasından aynı paketlerin iki kez daha gelmesi.

**(b) Ürünlere ve iletişime ulaşmak için kaydırma:** Yukarıdaki tablo. Telefonda ürünler 2,1 ekran, iletişim 8–8,3 ekran (ama alt şerit sayesinde WhatsApp/e-posta her an elde). Masaüstünde ürünler ~15, iletişim ~22,5 ekran. Masaüstünde sağ alttaki yüzen düğme iletişimi kurtarıyor, ama ürün bilgisi (asgari palet, ölçüler) çok geç geliyor.

**(c) Sıralama ve araya bölüm koyma önerisi:**
- **Telefonda sıra böyle kalabilir.** Ürünler 2. ekranda; araya bölüm koymak ürünleri geciktirir.
- **Masaüstü/tablette asıl çözüm sıra değil yoğunluk:** panelleri telefondaki gibi tek kutuda yana kaydırmak (bkz. Yeni bulgu 1). Bu yapılınca ES 1280 px'te ürünler ~2.050 px'e (2,6 ekran), iletişim ~8.300 px'e (~10 ekran) iner.
- Panel düzeni masaüstünde aynı kalacaksa en az şu yapılmalı: panelleri ürünlerin ARKASINA almak. Önerilen sıra: Açılış → Referanslar (başlık + 3 sıra küçük paket, 367 px) → Ürünlerimiz → büyük müşteri panelleri → Ücretsiz numune → Tasarım Atölyesi → Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim. Böylece ürünler masaüstünde ~1.450 px'e (1,8 ekran) gelir, paneller "kimler için ürettik" vitrini olarak ürünlerden sonra güveni pekiştirir.
- **Numuneyi atölyenin önüne almak** ES/IT alıcı için daha doğal: yabancı alıcı önce dokunmak ister ("Pruebe gratis…"), sonra tasarlar. İki bölüm zaten yan yana, yer değiştirmek sayfayı uzatmaz.
- Ayrı bir "süreç/güven" bölümü eklemeyi önermiyoruz: palet, 25 gün + nakliye ve numune bilgisi zaten ürün kartlarında, atölye başlığında ve numune bölümünde var. Yeni bölüm sayfayı uzatır ve aynı bilgiyi dördüncü kez söyler.

**(d) Başka tekrarlar (ES ana sayfa görünen metin sayımı, altbilgi hariç):**
- **Marka paketleri:** yukarıda; en büyük tekrar bu.
- **"1 palé (36 cajas)":** 7–8 kez (ürün kartlarının her birinde + toptan kutusu + SSS). Kartlarda gerekli; diğerleri kabul edilebilir.
- **"Presupuesto":** 22 kez; "Detalles →" ve "Presupuesto →" 5'er kez (her ürün kartında iki bağlantı). Normal.
- **"info@hijyenlab.com":** 6 kez (açılış kartı, atölye yedek yolu, iletişim, alt şerit, altbilgi…). Yabancı dilde ana kanal e-posta olduğu için sorun değil.
- **"Pida presupuesto con su logotipo" ve "Solicite muestras gratis":** 2'şer kez (açılış ve iletişim). Doğru.
- **"2 horas":** 3 kez (açılış alt yazısı, atölye, SSS). Kabul edilebilir.
- **"Hotel / mejores hoteles":** 14 kez; numune başlığı "de los mejores hoteles" referans bölümündeki mesajı tekrarlıyor ama farklı bir eyleme (numune) bağlıyor. Sorun değil.
- **Sonuç:** Metin ve düğme tekrarları satış sayfası için normal düzeyde. Gereksiz tekrar yalnız görsel tarafta: aynı marka paketlerinin üç blokta art arda gösterilmesi.

## Güçlü yönler

- **Atölye kapağı artık doğru söz veriyor:** ES "reciba su presupuesto", IT "ricevete il preventivo"; kapak 3 turdan sonra duruyor ve durdurulabiliyor.
- **Yerel arama kelimeleri yerinde:** "toallitas refrescantes monodosis" ve "salviettine al limone" mendil sayfalarının açıklamasında ve SSS'inde (FAQ kodu dahil).
- **İhracatçı alıcının sorduğu bilgi tabloda:** koli ölçüsü, ağırlık, palette 36 koli; her ürün için ES/IT bilgi PDF'i. İspanyol/İtalyan satın almacı bu bilgiyi teklif istemeden görebiliyor.
- **Telefonda ürün sayfalarında WhatsApp ve e-posta şeridi açılıştan itibaren görünüyor.**
- **Isıtıcı mesajı, raf ömrü cümlesi, şema açıklaması** tutarlı hale geldi.
- **Telefonda ana sayfa dengeli:** referanslar tek kutuda kayıyor, dokununca duruyor, ürünler 2. ekranda. Yatay taşma ve konsol hatası 0.
- **Yabancı dillerde müşteri panelleri uluslararası markalarla** (Four Seasons, Mandarin Oriental, The London EDITION, Parlamento Europeo kendi dilinde); İspanyol ve İtalyan alıcı tanıdığı isimleri görüyor.

## Puan: 18 Aralık → bugün

- **8,6 → 8,7 / 10 (+0,1)**
- **Neden yükseldi:** O gün puanı en çok düşüren iki konu (atölye kapağındaki fiyat sözü ve yerel arama kelimeleri) tamamen çözüldü. Paketleme/nakliye satırı ve ES/IT ürün PDF'leri ihracat güvenini artırdı. Telefonda ürün sayfası şeridi, ısıtıcı mesajı, raf ömrü ve şema düzeldi. Bunlar tek başına 9,1–9,2 eder.
- **Neden daha fazla yükselmedi:** Masaüstü ve tablette ana sayfa 13 tam ekran panelle 2,2 kat uzadı; ürünlere ~15 ekran kaydırılıyor. ES/IT B2B alıcı çoğunlukla masaüstünde araştırdığı için bu, kazanılanın büyük kısmını geri alıyor. Ayrıca 18 Aralık'taki küçük metin kusurları (IT "per salviette per salviette", ES "en rollo" mesajı, "25×30 / cm", ES 360 px şerit, IT 3 satırlık düğme, IT tablo) hiç ele alınmamış; çünkü 26 maddelik ortak listeye girmemişlerdi.
- Masaüstünde panel düzeni telefondaki gibi tek kutuya alınır ve IT ısıtıcı cümlesi düzeltilirse puanımız **9,1**.

## Tek cümlelik görüş

İspanyol ve İtalyan alıcı için içerik artık yayına hazır ve dürüst; ama masaüstünde aynı marka paketleri açılış, 13 tam ekran panel ve logo sıralarında üç kez art arda geldiği için ürünlere 15 ekran kaydırılıyor: panelleri masaüstünde de telefondaki gibi tek kutuya alın (ya da ürünlerin arkasına taşıyın), sıranın geri kalanı böyle kalsın.
