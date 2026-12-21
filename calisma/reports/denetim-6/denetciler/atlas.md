# Atlas Dijital · 6. tur denetim (21 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/atlas/` (aşağıda kısaca `ss/atlas/`).
Bakılan yerler: önizleme sitesinin yerel kopyası (11 dil), teslim paketi (`HijyenLab_Webmaster_Paketi.zip` → `hijyenlab-kurulum.zip` → `veri/sayfalar.json`, `veri/html/`), kaynak (`kaynak/sayfalar`, `kaynak/stil/parca`), 18 Aralık'tan bu yana yapılan değişiklikler.
**Önce/sonra ölçümü için** önizlemenin 18 Aralık 19:12 sürümü (commit `087ba26`, 5. denetimin baktığı hal) geçici bir klasöre çıkarıldı ve bugünkü halle aynı tarayıcı, aynı genişliklerde ölçüldü. Genişlikler: 360 ve 390 px (telefon), 820 px (tablet), 1280, 1440 ve 1920 px (masaüstü). Hiçbir site, kaynak ya da teslim dosyası değiştirilmedi.

## Kimiz

- Genel dijital ajans: strateji, arayüz (UI) ve kullanıcı deneyimi (UX), mobil, içerik, SEO (arama motoru görünürlüğü), performans, erişilebilirlik ve dönüşüm (ziyaretçinin talebe dönmesi) masaları birlikte bakıyor.
- Sorumuz hep aynı: otel ya da kurum satın almacısı siteye girince güven duyuyor mu, ürünü bulup teklife kolay geçiyor mu?

## 18 Aralık'ta ne demiştik

- **Puan: 8,7 / 10** (8 Aralık'taki 7,6'dan +1,1).
- Açık bıraktığımız başlıca konular:
  - Arapça başlıkta Latin harfli "Oshibori" (16).
  - Product şemasında (Google'a ürünü anlatan kod) `offers` yok (18).
  - 231 blog yazısının hepsinde aynı tarih (20).
  - Bazı TR ürün başlıklarında "| HijyenLab" eki yok, 4 başlık 60 karakteri aşıyor (21).
  - Ana sayfada 3 metin bağlantısı 18–19 px (25).
  - Ölçü kutuları seçilebilir düğme gibi görünüyor (08).
  - LinkedIn yok (30).
  - Yeni bulgular: Y1 yabancı dilde e-posta adresi ikiye bölünüyor, Y2 telefonda belge rozetlerinin yarısı görünmüyor, Y3 ürün sayfaları telefonda yaklaşık 11 ekran.
- Güçlü bulduğumuz: telefonda ilk ekran, 319 sayfada paylaşım kartı, ürün sayfasından teklife geçiş ve **ana sayfanın telefonda 9 ekrana inmiş olması**.

## Bugün ne gördük (önce → sonra)

| # | 18 Aralık'taki bulgu | Bugün | Kanıt ve kısa yorum |
|---|---|---|---|
| 16 | Arapçada Latin "Oshibori" | **Düzeldi** | `ana-sayfa/ar/` H1: "مُصنِّع المناشف والمناديل المبللة و أوشيبوري (Oshibori) بشعاركم". Sayfa içinde tek biçim var. Arapça metin artık Noto Sans Arabic yazı tipiyle çiziliyor. |
| Y1 | Yabancı dilde e-posta adresi "info@ / hijyenlab.com" diye ikiye bölünüyor | **Kapsam dışı (kullanıcı kararı)** | Bölünme hâlâ var (`ss/atlas/en-ilk-390-cerezli.png`), ama 5. denetimin 10. maddesinde kullanıcı iki satırı kabul etti (360 px kartta tek satır sığmıyor). Adres artık WhatsApp yazısıyla aynı boyda. |
| Y2 | Telefonda belge rozetlerinin 4'ü görünmüyor, kaydırma ipucu yok | **Kapsam dışı (kullanıcı kararı)** | 16. maddede tasarım değişikliği olduğu için uygulanmadı. Fransızcadaki yazı çakışması giderildi. |
| 08 | Ölçü kutuları düğme gibi görünüyor | **Kısmen** (değişmedi, önemi azaldı) | `sayfa/rulo-islak-havlu/`: kutular düz `span`, `cursor: default`. 25×30 kutusunun açık mavi zemini "en çok tercih edilen" yazısıyla birlikte geliyor; bu yüzden artık "seçili" değil "öne çıkan" olarak okunuyor. İş açmaya gerek yok. |
| 18 | Product şemasında `offers` yok | **Kapsam dışı (kullanıcı kararı)** | Pakette 55 Product düğümü var, `offers` içeren sayfa 0. Google `offers` için fiyat ister, sitede fiyat olmaması da kesin karar. Bu yüzden bulgu kapandı. |
| 20 | Blog tarihleri hep aynı | **Duruyor** | `veri/html`: 231/231 yazıda `datePublished` ve `dateModified` = "2026-12-06". 20–21 Aralık'ta blog görselleri değişti (koli/palet, saklama görselleri), ama `dateModified` güncellenmedi. |
| 21 | TR başlıklarda marka eki tutarsız | **Kısmen** (değişmedi) | `sayfalar.json`: "Islak Havlu Isıtıcısı BM41 · Sıcak Havlu Makinesi", "Logolu Rulo Islak Havlu · Rulo Islak Mendil 25×30", "Logolu Islak Mendil · Restoran ve Paket Servis İçin", "Sıcak Havlu ve Soğuk Havlu Servisi · …" başlıklarında "\| HijyenLab" yok. 60 karakteri aşan 4 başlık duruyor (RU 64/67, BG 65, EL 67). 160 karakteri aşan açıklama 0. Kullanıcı 24. maddede başlıkları bilerek değiştirmedi; bu bir düşük öncelikli not. |
| 25 | Küçük dokunma hedefleri | **Kısmen** (değişmedi) | 390 px: "Nasıl sunulur →" 98×18, "Koku seçenekleri →" 123×18, "veya e-postayla isteyin" 153×19 (EN, DE, AR'de aynı). Bunlar metin içi bağlantı; 19. madde ölçümüyle aralık istisnasına giriyor. Kabul edilebilir. |
| Y3 | Ürün sayfaları telefonda uzun (~11 ekran) | **Kötüleşti (hafif, gerekçeli)** | 390 px: TR rulo 9.387 → 9.958 px (11,8 ekran), EN rulo 9.806 → 10.368 px (12,3 ekran), oshibori 10.638 px. Uzama istenen "Paketleme ve nakliye" satırından, koli/palet görsellerinden ve PDF bağlantısından geliyor; bilgi değerli. SSS (rulo 9 soru) telefonda hâlâ tamamen açık listede. |
| 30 | LinkedIn yok | **Kapsam dışı** (planlı) | Talimatın 308. satırı: "LinkedIn şirket sayfası … açılınca adreslerini bize iletin". Firmanın açacağı hesaba bağlı. |
| 06, 09 | Hakkımızda sayfası; atölye kimliği | **Kapsam dışı** | Kullanıcı kararı; atölye başka ekibin işi. |
| — | Ana sayfa telefonda 9 ekran (güçlü yön) | **Kötüleşti (hafif)** | 390 px: toplam 7.735 → 8.333 px (9,2 → 9,9 ekran). Ürünlere ulaşma 1.207 → 1.805 px. |
| — | Ana sayfa masaüstü ve tablet uzunluğu | **Kötüleşti (belirgin)** | 1280 px: 8.890 → 19.345 px (11,1 → 24,2 ekran). 820 px tablet: 10.889 → 26.387 px. Ayrıntı aşağıda, Yeni bulgu Y4. |

Kısaca: 18 Aralık'ta açık kalan küçük maddelerin çoğu ya düzeldi ya da kullanıcı kararıyla kapandı. Yalnız 20 Aralık'ta eklenen müşteri panelleri, ana sayfanın masaüstü ve tablet akışını 18 Aralık'a göre belirgin biçimde uzattı.

Bunlara ek olarak 18 Aralık'tan beri yapılanlar, örneklemde temiz çıktı. 11 örnek sayfada (6 ana sayfa, 5 ürün sayfası) 846 iç bağlantı tarandı: kırık bağlantı 0, JavaScript hatası 0, 390 px'te yatay taşma 0. Ürün sayfalarında PDF indirme bağlantısı ve "Paketleme ve nakliye" satırı var (TR: "Koli 20×40×60 cm, yaklaşık 10 kg"; oshibori 14 kg). EN rulo sayfasında `palet-36-koli.webp` görseli var, TR'de palet görseli yok (karara uygun).

## Yeni bulgular

| # | Önem | Bulgu | Sayfa | Kanıt | Öneri |
|---|---|---|---|---|---|
| Y4 | **yüksek** | **Masaüstü ve tablette 13 müşteri paneli, ürünleri 10–15 ekran aşağı itiyor.** Her panel `height: calc(100svh - üst menü)`, yani tam bir ekran boyu (`kaynak/stil/parca/113-musteri-panelleri.css` 3. satır). Telefona özgü yatay kaydırma yalnız 760 px ve altında çalışıyor. | `ana-sayfa/` ve 10 dil, 820 px ve üstü | "Ürünlerimiz" başlığının yeri: 1280 px'te **1.547 → 11.975 px (1,9 → 15,0 ekran)**, 1920 px'te 1.689 → 15.757 px, 820 px tablette 1.683 → 17.181 px. "İletişim"in yeri 1280 px'te 7.539 → 17.993 px. 13 panel boyunca ekranda düğme yok, yalnız sağ alttaki yüzen düğmeler var. `ss/atlas/tr-1280-y1781.png`, `tr-1280-y10581.png`, `en-820-panel5.png`, `en-820-tam.png` | Telefondaki biçimi (tek panel, yana kayan, noktalı gösterge) masaüstü ve tablete de uygulayın, panel boyunu 560–640 px ile sınırlayın. Ya da masaüstünde 13 yerine 3–4 panel gösterin. Logolar değişmeden kalır. |
| Y5 | orta | **"Kaymayı durdur" düğmesi müşteri panellerini durdurmuyor.** Düğme yalnız alttaki logo şeritlerini durduruyor. Panellerin telefondaki 3 saniyelik otomatik geçişi yalnız panele dokununca duruyor. | `ana-sayfa/`, 390 px | Düğmeye basıldıktan 7 sn sonra panel kutusunun `scrollLeft` değeri 0'dan 780'e çıktı (iki panel geçti). Logo şeritleri `paused` oldu. Masaüstünde düğme 915 px'te, durdurduğu logo şeritleri 11.409 px'te: aralarında yaklaşık 10.500 px var. | Düğme `.durdu` olunca panel zamanlayıcısını da durdursun (WCAG 2.2.2: hareketli içerik durdurulabilmeli). Masaüstünde düğmeyi logo şeritlerinin yanına alın. |
| Y6 | orta | **Aynı müşteri paketleri arka arkaya üç kez gösteriliyor** (açılış, panel, logo şeridi). | `ana-sayfa/`, `ana-sayfa/en/` | TR: 13 panel markasının 12'si logo şeridinde de var, 9'u açılışta da var (Marriott, Swissôtel, Sheraton, Rixos, Akbank, Garson Şükrü, İBB, BOTAŞ, 7 Mehmet). Açılıştaki 16 paketin 16'sı da logo şeridinde. EN: 13 panelin 13'ü şeritte, 11'i açılışta da var. Ürün kartlarına gelmeden ekranda yaklaşık 72 paket görseli (16 + 13 + 43) geçiyor. | Ayrıntı aşağıdaki "Ana sayfa akışı" bölümünde. Kısaca: panellerde açılışta görünmeyen markaları öne alın (TR: Hilton, Garanti BBVA, Petrol Ofisi, Uluova, Four Seasons, Çırağan gibi) ve panel sayısını azaltın. |
| Y7 | düşük | Masaüstünde sağ alttaki yüzen sohbet düğmesi panel sayacını ("02 / 13", "13 / 13") örtüyor. | `ana-sayfa/`, 1280 px | `ss/atlas/tr-1280-y1781.png`, `tr-1280-y10581.png`: "02" ve "13" sayılarının sağ yarısı düğmenin altında. | Sayaca sağdan yaklaşık 88 px iç boşluk verin. |
| Y8 | düşük | Masaüstünde 13 panel yaklaşık 430 KB ek görsel indiriyor. | `ana-sayfa/` | `site-gorsel/logolu-islak-havlu-panel-*.webp` 21–51 KB, TR'deki 13 dosya ≈ 430 KB. | Y4'teki yana kayan biçimle yalnız görünen panel ve bir sonraki yüklenir; kendiliğinden çözülür. |
| Y9 | düşük | Blog içerikleri 20–21 Aralık'ta değişti, ama `dateModified` güncellenmedi (eski 20. maddenin devamı). | 231 blog | `veri/html/blog/21-islak-havlu-raf-omru-ve-saklama.html`: "dateModified": "2026-12-06" | Paket üretilirken değişen yazının `dateModified` alanı paket tarihini alsın. |

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

### Ölçümler (önce: 18 Aralık, sonra: bugün)

"Ekran", o genişlikteki pencere yüksekliğidir (390×844, 820×1180, 1280×800, 1920×1080).

| Ana sayfa | Genişlik | Ürünlerimiz başlar | Ücretsiz numune başlar | İletişim başlar | Sayfa boyu |
|---|---|---|---|---|---|
| TR, 18 Aralık | 390 | 1.207 px (1,4 ekran) | 3.038 | 6.170 px (7,3) | 7.735 px (9,2) |
| TR, bugün | 390 | **1.805 px (2,1 ekran)** | 3.636 | **6.768 px (8,0)** | 8.333 px (9,9) |
| TR, bugün | 360 | 1.698 px (2,3 ekran) | 3.536 | 6.809 px (9,2) | 8.392 px (11,3) |
| TR, 18 Aralık | 820 | 1.683 px (1,4) | 4.826 | 8.881 px (7,5) | 10.889 px (9,2) |
| TR, bugün | 820 | **17.181 px (14,6)** | 20.324 | **24.379 px (20,7)** | 26.387 px (22,4) |
| TR, 18 Aralık | 1280 | 1.547 px (1,9) | 4.354 | 7.539 px (9,4) | 8.890 px (11,1) |
| TR, bugün | 1280 | **11.975 px (15,0)** | 14.782 | **17.993 px (22,5)** | 19.345 px (24,2) |
| TR, bugün | 1920 | 15.757 px (14,6) | 18.564 | 21.775 px (20,2) | 23.127 px (21,4) |
| EN, 18 Aralık | 1280 | 1.420 px (1,8) | 4.251 | 7.488 px (9,4) | 8.881 px (11,1) |
| EN, bugün | 390 | 1.790 px (2,1) | 3.632 | 6.908 px (8,2) | 8.334 px (9,9) |
| EN, bugün | 1280 | **11.848 px (14,8)** | 14.679 | **17.969 px (22,5)** | 19.362 px (24,2) |

Bugünkü 1280 px TR sırası (üst kenar / yükseklik):
- Açılış: 77 / 642
- "Referanslarımız" başlığı: 783 / 176
- 13 panel: 981 → 11.381 (13 × 800 px)
- Logo şeritleri: 11.409 / 494
- Ürünlerimiz: 11.975
- Tasarım Atölyesi: 13.666
- Ücretsiz numune: 14.782
- Baskı: 15.486
- Sertifikalar: 16.009
- Yılın renkleri: 16.555
- SSS: 16.964
- İletişim: 17.993

### (a) Referanslar, büyük paneller ve açılıştaki kayan mockup'lar abartılı mı, üst üste mi geliyor?

- **Telefonda (390 px): hayır, büyük ölçüde dengeli.**
  - Paneller tek bir 560 px'lik, yana kayan kutuda duruyor. Referans bölümünün tamamı 947 px, yani yaklaşık 1,1 ekran.
  - Maliyeti: ürünlere ulaşma yaklaşık 600 px (0,7 ekran) gecikti.
  - Bu, "logolu paketi gerçek müşterilerde göster" amacı için kabul edilebilir bir bedel.
- **Masaüstü ve tablette: evet, açıkça abartılı.**
  - Açılıştan hemen sonra 13 tane tam ekran panel geliyor. Her panelde aynı düzen var: dev marka adı, ortada paket, altta "REFERANSLARIMIZDAN".
  - Ziyaretçi ürün görmeden 13 ekran boyunca yalnız marka paketlerini kaydırıyor. Toplam 10.400 px, `ss/atlas/tr-1280-y1781.png`, `tr-1280-y10581.png`.
  - Paneller tek tek güzel ve premium duruyor. Sorun sayıda ve yerde.
- **Üç hareketli bölüm art arda geliyor:**
  - Açılışta fotoğraf yavaş yakınlaşma ve kararma (Ken Burns etkisi) ile değişiyor, paketler ekrana "pop" ederek geliyor (`hlkb`, `hlpop` animasyonları).
  - Ardından paneller geliyor: telefonda 3 saniyede bir kendiliğinden geçiyor, masaüstünde her biri ekrana gelince canlanıyor.
  - Ardından 4 sıra, 33–37 saniyelik döngüyle kayan logo şeridi geliyor.
  - Bunlara iki ayrı durdur düğmesi eşlik ediyor (açılıştaki ⏸ ve "Kaymayı durdur"). İkincisi panelleri durdurmuyor (Y5).
- **Aynı şeyi tekrar tekrar gösteriyor mu? Evet.**
  - TR'de Marriott, Swissôtel, Sheraton, Rixos, Akbank, Garson Şükrü, İBB, BOTAŞ ve 7 Mehmet üç kez görünüyor: açılış, panel ve şerit.
  - EN'de 11 marka üç kez görünüyor (Marriott, Hilton, Sheraton, Swissôtel, DoubleTree, Novikov, Mandarin Oriental, Four Seasons, İBB, TotalEnergies, London EDITION).
  - Ürün kartlarına gelmeden yaklaşık 72 paket görseli geçiyor (açılış 16 + panel 13 + şerit 43).
  - Telefonda Marriott, açılışın ilk karesinde ve hemen altındaki panel kutusunun ilk panelinde arka arkaya çıkıyor (`ss/atlas/tr-390-y0.png`, `tr-390-y844.png`).

### (b) Ürünlere ve iletişime ulaşmadan önce ne kadar kaydırılıyor?

- **Telefon 390 px:**
  - Ürünler: 1.805 px (2,1 ekran). 18 Aralık'ta 1.207 px idi.
  - İletişim: 6.768 px (8,0 ekran).
  - Telefonda alttaki sabit WhatsApp/Arayın şeridi sayesinde iletişim her an bir dokunuş uzakta. Bu yüzden asıl ölçü "ürünlere ulaşma".
- **Telefon 360 px:** ürünler 1.698 px (2,3 ekran), iletişim 6.809 px (9,2 ekran).
- **Masaüstü 1280 px:**
  - Ürünler: 11.975 px (15 ekran). 18 Aralık'ta 1.547 px idi.
  - Numune: 14.782 px (18,5 ekran).
  - İletişim: 17.993 px (22,5 ekran).
- **Tablet 820 px:** ürünler 17.181 px (14,6 ekran), iletişim 24.379 px (20,7 ekran).

Masaüstünde ürünler 18 Aralık'a göre **yaklaşık 8 kat** aşağıda.

### (c) Sıralamayı değiştirmek ya da araya bir şey koymak iyileştirir mi? Önerimiz

**Önerimiz: sıra değişsin ve referanslar sıkışsın. "Böyle kalsın" demiyoruz.**

Açılış zaten müşteri paketleriyle güven veriyor ("Müşterilerimiz için ürettiklerimizden"). Ziyaretçinin bir sonraki sorusu "ne satıyorsunuz?" oluyor. Önerdiğimiz sıra:

1. **Açılış:** olduğu gibi; gerçek müşteri işi, karar gereği.
2. **Ürünlerimiz:** öne alınsın.
3. **Referanslarımız:** tek blok olsun. Masaüstü ve tablette de telefondaki gibi tek, yana kayan panel kutusu (560–640 px), altında logo şeritleri kalsın. Panellerde açılışta görünmeyen markalar öne gelsin (Y6).
4. Tasarım Atölyesi
5. Ücretsiz numune
6. Baskı ("Tasarımdan pakete, hepsi bizde"): kısa süreç/güven bölümü işini zaten bu görüyor, yeni bölüm eklemeye gerek yok.
7. Sertifikalar
8. Yılın renkleri
9. SSS
10. İletişim

Gerekçe ve tahmini ölçüm (bugünkü bölüm yüksekliklerinden hesaplandı):

- **1280 px:**
  - Ürünler 11.975 → yaklaşık **720 px** (ilk kaydırmada).
  - Referans bloğu 11.200 px'ten yaklaşık 1.300–1.400 px'e iner.
  - İletişim 17.993 → yaklaşık **8.000–8.300 px** (10 ekran, 18 Aralık'taki 9,4 ekrana yakın).
- **390 px:**
  - Ürünler 1.805 → yaklaşık **860 px** (1,0 ekran).
  - Toplam boy değişmez, iletişim yine yaklaşık 6.770 px.
  - Referanslar ürünlerin hemen altında, ikinci kaydırmada görünür.
- **Araya yeni bölüm koymayın.** Sayfaya yeni bir "güven/süreç" bölümü eklemek uzunluğu artırır. Aynı işi Baskı ve Sertifikalar bölümleri zaten yapıyor.
- **Daha az değişiklik isteyen seçenek:** sırayı hiç değiştirmeyip yalnız masaüstü/tablet panellerini telefondaki gibi tek kutuya almak. Bu tek başına 1280 px'te ürünleri yaklaşık 2.300 px'e (2,9 ekran) çeker. Akışın en büyük sorununu çözer, sıra değişikliği ise üstüne ek kazanç sağlar.

### (d) Sayfada başka tekrarlar var mı?

- **Durdur düğmeleri:** iki ayrı durdur düğmesi var, yan yana iki hareketli bölümde. Biri de beklenen şeyi durdurmuyor (Y5).
- **"REFERANSLARIMIZDAN" etiketi:** 13 panelin her birinde tekrar ediyor, üstünde de "Referanslarımız" başlığı var. Tek kutuya geçince sorun kalmaz.
- **Düğmeler** (TR, 390 px, görünür bağlantılar):
  - WhatsApp 7 kez (açılış 1, atölye kutusu 1, iletişim 2, alt bilgi 2, sabit şerit 1).
  - Telefon 5 kez.
  - Fiyat/atölye 6 kez (üst menü 1, açılış 1, ürünler 2, atölye 2).
  - Numune 3 kez.
  - Bunlar akış boyunca dağılmış ve her biri farklı bir karar anına denk geliyor. Bu tekrar sorun değil, satış sitesi için doğru.
- **"Ücretsiz numune":** TR metninde 4 kez geçiyor (açılış düğmesi, numune bölümü başlığı/düğmesi, SSS, alt bilgi). Kabul edilebilir.
- **"2 saatte tasarım" sözü:** sayfa metninde 1 kez (açılış altı). Tekrar yok.
- **Asıl tekrar görsel:** müşteri paketleri üç ayrı biçimde (açılış, panel, şerit) arka arkaya geliyor (Y6). Logolar ve görseller değişmeden kalmalı. Öneri yalnız hangi markanın nerede gösterileceği ve kaç panel olacağı üzerine.

## Güçlü yönler

- 18 Aralık'ta açık kalan küçük maddelerin hemen hepsi kapanmış: Arapça Oshibori tek biçim, Arapça yazı tipi, ısıtıcı ve RU/BG WhatsApp mesajları, numune ölçümü, raf ömrü cümleleri, ES/IT yerel arama ifadeleri, eklenti sürümü ve paket tarihi.
- Ürün sayfalarına yurt dışı alıcısının istediği bilgi eklenmiş: "Paketleme ve nakliye" satırı, koli görseli ve (yalnız yabancı dillerde) 36 koli palet görseli, tek sayfalık ürün bilgi PDF'i. Bu, B2B satın almacının "teklif isteyebilir miyim?" sorusunu sayfada yanıtlıyor.
- Teknik sağlık korunuyor: örneklemde kırık bağlantı 0, JavaScript hatası 0, telefonda yatay taşma 0.
- Panellerin kendisi iyi tasarlanmış: marka renginde zemin, büyük paket, sade etiket. Telefonda tek kutuda, dokununca duruyor, "hareketi azalt" açıkken kendiliğinden geçmiyor (`prefers-reduced-motion` kontrolü kaynakta var).
- Telefonda ilk ekran örnek düzeyde kalmaya devam ediyor: WhatsApp, Arayın/E-posta, petrol renkli "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" düğmeleri ilk 844 px içinde (`ss/atlas/tr-390-y0.png`).

## Puan: 18 Aralık → bugün

**8,7 → 8,4 / 10 (−0,3)**

- **Yukarı çeken (+):** Arapça Oshibori, ısıtıcı WhatsApp mesajı, numune ölçümü, nakliye bilgisi, ürün PDF'leri, Arapça yazı tipi. 18 Aralık'ta puanı 9'un altında tutan maddelerin çoğu kapandı ya da kullanıcı kararıyla gerekçelendi. Bu kendi başına puanı yaklaşık 9,0'a taşırdı.
- **Aşağı çeken (−):** müşteri panelleri masaüstü ve tablette ana sayfa akışını bozdu (Y4).
  - 1280 px'te ürünler 1,9 ekrandan 15 ekrana, iletişim 9,4 ekrandan 22,5 ekrana indi.
  - Otel ve kurum satın almacısı siteye çoğunlukla masaüstünden bakıyor.
  - Buna durdur düğmesinin panelleri durdurmaması (Y5) ve aynı markaların üç kez tekrarı (Y6) ekleniyor.
- Y4, panelleri telefondaki tek kutu biçimine almakla tek adımda çözülür. Bu yapıldığında puanımız 9,0 olur.

## Tek cümlelik görüş

Site 18 Aralık'taki küçük açıklarını kapatmış ve telefonda hâlâ çok iyi, ama 13 tam ekran müşteri paneli masaüstü ve tablette ürünleri 15 ekran aşağı itiyor: panelleri telefondaki gibi tek kutuya alıp Ürünlerimiz'i referansların önüne koymak akışı 18 Aralık'taki kısalığına geri getirir.
