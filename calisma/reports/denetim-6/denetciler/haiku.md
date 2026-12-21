# Yazılımcı gözü (Claude Haiku): 6. tur denetim, 21 Aralık 2026

Denetçi: Claude Haiku 5.5, kod ve metin incelemesi (hızlı tarama).
Kapsam: sitenin bugünkü hali (yerel önizleme kopyası; ana sayfa TR ve EN, ürün sayfası TR rulo; telefon 390 px, 360 px, masaüstü 1280 px ve 1366 px), kaynak dosyaları (`calisma/kaynak/`), 18 Aralık'taki raporum (`calisma/reports/denetim-5/denetciler/haiku.md`) ve ortak rapor (`calisma/reports/denetim-5/ORTAK-RAPOR.md`).
Hiçbir site, kaynak veya teslim dosyası değiştirilmedi. Yazılan tek dosya bu rapor.

Etiketler:
- **[Ölçtüm]**: Tarayıcıda kendim ölçtüm (piksel, sayı), ekran görüntüsü var.
- **[Metin]**: Kaynak dosyada gördüm, ekranda ayrıca bakmadım.

Kapsam dışı tutulanlar (bulgu sayılmadı): KARARLAR.md'deki kesin kararlar (fiyat yok, WhatsApp ve telefon birinci kanal, yabancı dillerde e-posta, "2 saatte" sözü, rakam şeridi yok, müşteri logoları ve mevcut mockuplar aynen, süre vaatleri), hukuki konular, Tasarım Atölyesi'nin içi (yalnız ana siteden görünen kutusu değerlendirildi), önizlemeye özgü konular (github.io, noindex). Mikrodalga "10 saniye" iddiası kullanıcının kendi ürün bilgisine dayanıyor (NOTLAR.md), bu yüzden bulgu değil; yalnız güvenlik notu eksikliği not edildi.

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/haiku/` (ör. `tr390-844.png`, `tr390-ref-vp.png`, `tr360-ilk-cerez.png`, `tr390-baski.png`).

---

## Kimiz

HijyenLab: logolu ıslak havlu, ıslak mendil ve oshibori üreticisi. Otel, restoran ve kurumlara B2B satış yapıyor, site 11 dilde. Ben site kalitesine teknik ve metin açısından baktım.

## 18 Aralık'ta ne demiştik

- Puanım: **8/10**. (11 Aralık'taki ilk turda sayısal puan yoktu; o gün 6 olarak türetilmişti.)
- Öne çıkan bulgular: telefonda ana sayfa çok uzundu (7.818 px), çerez kutusu hero metnini kapatıyordu, Fransızca "Recommandez via WhatsApp" ve mikrodalga/ISO iddiaları duruyordu, Almanca terimler karışıktı.
- Güçlü bulduklarım: telefonda yatay kayma yoktu, başlıklar sayfa bazında ayrıydı, hreflang/canonical/Open Graph için webmaster adımları net yazılmıştı.

## Bugün ne gördük (önce → sonra)

| # | 18 Aralık bulgusu | 18 Aralık durumu | Bugün | Kanıt ve yorum |
|---|---|---|---|---|
| 1 | Canlıya geçiş engelleri (noindex, github.io) | Kapsam dışı | Kapsam dışı | Önizlemeye özgü. |
| 2 | Ürün/blog başlıkları ana sayfayla aynıydı | Düzeldi | Bu turda ölçmedim | Son turda düzeldi denmişti; yeniden ölçmedim. |
| 3 | Hreflang, canonical, Open Graph yoktu | Düzeldi (eklentiye bağlı) | Düzeldi (kaynakta) | [Metin] 11 ana sayfa kaynağında `hreflang` var. Canonical ve Open Graph eklentiye bağlı, bu turda canlıda ölçmedim. |
| 4 | JSON-LD görsel adresi bozuk (`hijyenlab.comhttps://`) | Düzeldi (paketten) | Düzeldi | [Metin] Kaynakta "comhttps" 0 dosya. |
| 5 | Yabancı dilde Türkçe "adet", "Ocak" | Atölye, kapsam dışı | Kapsam dışı | Atölye kodu. |
| 6 | Ana sayfa uzun (telefon 7.818 px, masaüstü 8.951 px) | Kısmen | **Kötüleşti** | [Ölçtüm] Telefon 390 px: **8.333 px** (9,9 ekran). Masaüstü 1280/1366 px: **19.345 px** (24 ekran). Masaüstünde 13 müşteri paneli alt alta dizilmiş, her biri ekran yüksekliğinde (800 px × 13 = 10.400 px). Bkz. Yeni bulgu Y1. |
| 7 | Telefonda ilk ekranda çok seçenek | Kısmen | Duruyor (kısmen) | [Ölçtüm] İlk ekranda WhatsApp, Ara, "Logonuzla fiyat alın", "Ücretsiz numune isteyin" var. Numune düğmesi ikinci sırada. |
| 8 | Çerez kutusu telefonda hero metnini kapatıyor | Duruyor | Duruyor | [Ölçtüm] 360 px'te kutu yaklaşık 709 px'ten başlıyor; hero'daki "en geç 2 saatte" cümlesi kutunun altında kalıyor (`tr360-ilk-cerez.png`). |
| 9 | Teklif süresi tutarsız ("anında" / "2 saat") | Düzeldi (küçük kalıntı) | **Kısmen, çelişki sürüyor** | [Metin] Hero: "en geç 2 saatte". Atölye kutusu: "fiyat teklifinizi anında görün" ve "Üç adımda fiyatınızı görün". Aynı sayfada iki farklı süre sözü var. Bkz. Y4. |
| 10 | Mikrodalga "100°C" ve güç/güvenlik notu | Duruyor | Kısmen | [Metin] "100°C" kaldırılmış. "10 saniye" 13 ürün/blog dosyasında duruyor. Kullanıcının kendi ürün bilgisine dayanıyor; buhar ve güç uyarısı yok. |
| 11 | ISO 14001:2026 iddiası | Duruyor (doğrulamada çürütüldü) | Kapsam dışı (kullanıcı onaylı) | [Metin] Rozette "ISO 14001:2026", altta metinde "ISO 14001 çevre yönetim" yazıyor. Kullanıcı onayladığı için bulgu değil. |
| 12 | Süre vaatleri (tekrar sipariş 20 gün, baskısız 5 gün) | Kapsam dışı | Kapsam dışı | KARARLAR.md'de onaylı. |
| 13 | Fransızca "Recommandez via WhatsApp" (anlamı "tavsiye et") | Duruyor | **Duruyor** | [Metin] `ana-sayfa/fr/` "Déjà client?" kutusunda. Müşteriye "bizi tavsiye edin" değil, "WhatsApp ile önerin" anlamı verebilir. |
| 14 | Fransızca "aucuns frais de cliché" | Duruyor | **Duruyor** | [Metin] Kaynak FR ana sayfa: "aucuns frais de cliché sur les nouvelles". Dilbilgisi hatası ("aucun frais"). |
| 15 | Almanca terim karışıklığı | Duruyor | **Duruyor** | [Metin] DE ana sayfa kaynağında "Erfrischungstuch" 39, "Feuchttuch" 18, "Feuchttücher" 13 kez geçiyor. Üç farklı ad aynı ürün için. |
| 16 | İtalyanca başlıklar İngilizce | Düzeldi | Bu turda ölçmedim | Son turda düzeldi. |
| 17 | Rusça meta açıklamada Kiril "осибори" | Düzeldi | Bu turda ölçmedim | Son turda düzeldi. |
| 18 | Türkçe görsel alt metni büyük harf | Kısmen | Bu turda ölçmedim | |
| 19 | Çerez kutusunda iki düğme eşit değil (telefon) | Kısmen | Duruyor (tasarım notu) | [Ölçtüm] 360 px'te "Kabul et" dolu mavi, "Reddet" çerçeveli (`tr360-ilk-cerez.png`). Hukuki yön kapsam dışı; yalnız görsel ağırlık notu. |
| 20 | Sitemap, robots.txt | Düzeldi (paketten) | Bu turda ölçmedim | Teslim paketinde talimat var. |
| 21 | Önizleme artıkları | Düzeldi (paketten) | Kapsam dışı | Önizlemeye özgü. |
| 22 | Özel koku minimumu 20.000 ve oshibori 10.000 farkı | Karar bekliyor | Bu turda ölçmedim | Kaynakta "20.000" metnini bulamadım; ürün sayfasının son hâli ayrıca kontrol edilmeli. |
| 23 | Bulgarca "15 g" birimi | Kontrol edilemedi | Bu turda ölçmedim | |
| 24 | Telefonda alt şerit ve çerez ilk ekranı kaplıyor | Duruyor (kısmen) | Kısmen | Alt sabit şerit (WhatsApp, Ara) telefonda her zaman görünür, bu iyi. Çerez kutusu ilk ekranın altını kapatıyor (madde 8). |
| 25 | Atölye, API 404, admin, iframe | Kapsam dışı | Kapsam dışı | Atölye kodu. |

Özet: 18 Aralık'taki bulguların önemli kısmı düzeldi (JSON-LD, hreflang kaynakta, İtalyanca, "100°C", telefonda ana sayfa daha kısa). Ama masaüstü akışı ciddi biçimde kötüleşti ve Fransızca/Almanca metin hataları aynen duruyor.

---

## Yeni bulgular (bugün)

**Y1. Masaüstünde müşteri panelleri 10.400 px yer kaplıyor (yüksek).**
- Nerede: ana sayfa, masaüstü (1280 px ve 1366 px), tüm diller.
- Ölçüm [Ölçtüm]: 13 panelin her biri 800 px yükseklikte, alt alta dizili (`.mp` 10.400 px). "Referanslarımız" bölümünün tamamı 11.256 px. Ürünlerimiz 11.975 px'ten başlıyor. Yani masaüstü ziyaretçi ürünlere ulaşmak için yaklaşık 15 ekran kaydırıyor.
- Kaynak: `kaynak/stil/parca/113-musteri-panelleri.css` içinde masaüstü için `.mp` düzeni; `.mp-panel` her biri `height: calc(100svh)`.
- Öneri (görüş): masaüstünde 13 paneli tek satırda ya da 3-4 sütunlu ızgarada, panel yüksekliği 320-360 px olacak şekilde göstermek; logolar ve paketler aynen kalır, yalnız yerleşim ve boy değişir.

**Y2. Telefonda müşteri panelleri büyük renk bloğu, paketin payı küçük (orta).**
- [Ölçtüm] Panel 390 × 560 px. İçindeki paket görseli 335 × 167 px. Geri kalan alan renkli zemin ve dev filigran yazı ("MARRIOTT").
- `tr390-ref-vp.png`: bir ekranın büyük kısmı tek renk. Ziyaretçi bir paketi görmek için 560 px kaydırmak zorunda değil, ama ekranın üçte ikisi boş renk.
- Telefonda 13 panel 3 saniyede bir kendiliğinden kayıyor (Kaymayı durdur düğmesi var). Bu tasarım kararı olarak kabul; yüksekliğin düşürülmesi öneriliyor.

**Y3. Aynı müşteri paketleri üç yerde tekrar ediyor (orta).**
- [Ölçtüm] Açılıştaki kayan görsel (hero) 20 slayt: 16 marka paketi (`…-ilk-ekran-…`). Referanslar panelinde 13 marka (`…-panel-…`). Bu iki listede 8 marka ortak: Sheraton, Marriott, Swissôtel, Rixos, Akbank, Garson Şükrü, BOTAŞ, İBB.
- Atölye kutusunun üç adımlı görselinde Hilton paketi bir üçüncü kez çıkıyor.
- Sonuç: aynı marka paketi, yukarıdan aşağı üç kez görünüyor. Bu, ziyaretçiye "bu site aynı şeyi tekrar ediyor" hissi verebilir.

**Y4. Teklif süresi aynı sayfada iki farklı söz veriyor (orta).**
- [Metin] TR ana sayfa: hero'da "en geç 2 saatte" (KARARLAR: "2 saatte" tasarım sözü kalır). Atölye kutusunda "fiyat teklifinizi anında görün" ve "anında hazır. Üyelik gerekmez". EN ve diğer dillerde de benzer.
- Öneri: atölye kutusunda "anında" yerine "2 saat içinde" ile aynı cümle kullanılsın. Bu, kullanıcının "2 saatte" kararını değiştirmez; yalnız "anında" kelimesini çıkarır.

**Y5. Hero ile ürün kartları arasında "Fiyat al" ve "Ücretsiz" tekrarı (düşük).**
- [Metin] TR ana sayfada "Fiyat al/alın" metni 7 kez, "WhatsApp" 7 kez, "Ücretsiz numune" 4 kez geçiyor. Hero'daki iki düğme, ürün kartlarındaki "Fiyat al →" bağlantıları ve atölye düğmeleri aynı işi yapıyor. Menüdeki "Fiyat alın" kararı korunuyor.
- Üç yerde "ücretsiz" sözü: hero notu ("2 saatte ücretsiz hazırlıyoruz"), atölye ("ücretsiz hazırlıyoruz") ve numune bölümü ("Numuneler ücretsiz").

**Y6. Belge rozetleri telefonda yatay kayıyor, kaydırma ipucu yok (düşük–orta).**
- [Ölçtüm] 390 px'te 5 rozet görünüyor, altıncı kenardan kesilmiş. Kayma ipucu (ok, nokta) yok. (18 Aralık'taki "8 rozetin 4'ü görünmüyor" bulgusunun benzeri.)

**Y7. Ürün sayfası çok uzun, telefonda 11,8 ekran (düşük).**
- [Ölçtüm] Rulo TR ürün sayfası 390 px'te 9.958 px. "Teknik bilgiler" bölümü 1.805 px, "Kokusunu siz seçin" bölümü 1.298 px. Telefonda alt sabit şerit var, bu iyi. Ürün sayfasının uzunluğu, ürün bilgisi için kabul edilebilir; yine de ikinci bir sıralama ile kısaltılabilir.

**Y8. Tasarımdan pakete adım görselleri küçük ve kesik (düşük).**
- [Ölçtüm] Adım görselleri 158 × 63 px ve 213 × 107 px. İkinci kart sağdan kesiliyor (kaydırmalı). İlk adım kartında beyaz çerçeveli küçük bir görsel var; KARARLAR "beyaz zeminli/çerçeveli mockup yok" diyor. Bu bir süreç ikonu olabilir, kullanıcının onayına bakılmalı.

---

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçüm koşulları: Türkçe ana sayfa, telefon 390 × 844 px ve masaüstü 1280 × 800 px. "Ekran" = görünen alan yüksekliği (844 px telefon, 800 px masaüstü). Bölüm yükseklikleri sayfa üzerinden [Ölçtüm].

### Bölüm sırası ve konumları

| Sıra | Bölüm | Telefon (390) başlangıç | Telefon ekran sayısı | Masaüstü (1280) başlangıç | Masaüstü ekran sayısı |
|---|---|---|---|---|---|
| 1 | Açılış (hero, kayan paketler, iki iletişim, iki düğme) | 65 | 0,1 | 77 | 0,1 |
| 2 | Referanslarımız (başlık + 13 panel + logo şeridi) | 858 (yükseklik 947) | 1,0 | 719 (yükseklik 11.256) | 14,0 |
| 3 | Ürünlerimiz | 1.805 | 2,1 | 11.975 | 15,0 |
| 4 | Tasarım Atölyesi kutusu | 3.020 | 3,6 | 13.666 | 17,1 |
| 5 | Ücretsiz numune | 3.636 | 4,3 | 14.782 | 18,5 |
| 6 | Baskı süreci | 4.223 | 5,0 | 15.486 | 19,4 |
| 7 | Sertifikalar | 4.717 | 5,6 | 16.009 | 20,0 |
| 8 | Pantone | 5.338 | 6,3 | 16.555 | 20,7 |
| 9 | SSS | 5.779 | 6,8 | 16.964 | 21,2 |
| 10 | İletişim | 6.768 | 8,0 | 17.993 | 22,5 |

Telefonda ilk ürün bağlantısı ("İncele →") yaklaşık 2.226 px'te, yani 2,6 ekran. Ürün başlığı 1.805 px'te başlıyor. Masaüstünde ilk ürün bağlantısı yaklaşık 12.000 px'te.

İletişim: Telefonda WhatsApp ve Ara düğmeleri hero'da (547 px civarı) ve alt sabit şeritte her zaman görünür. Masaüstünde üst şeritte telefon ve WhatsApp var. Yani iletişime ulaşmak için kaydırma gerekmiyor; sorun ürünlere ulaşmak.

### (a) Referanslar ve açılış mockupları abartılmış mı, üst üste mi geliyor?

**Evet, abartılmış ve üst üste geliyor.**
- Açılıştaki kayan paketler (16 marka) ile Referanslar bölümünün 13 paneli aynı markaları (8 ortak marka) tekrar gösteriyor. Ziyaretçi açılışta Sheraton ve Marriott'u görüyor, bir ekran sonra Marriott panelini tam ekranda görüyor.
- Telefonda referans bölümü 947 px, yani bir ekrandan fazla. Masaüstünde 10.400 px, bu hatalı bir yoğunluk. Bu bir tasarım sorunu değil, bir yerleşim ve tekrar sorunu.
- Logolar aynen kalsın; sorun markaların sayısı ve panel boyu.

### (b) Ziyaretçi ürünlere ve iletişime ulaşmadan önce ne kadar kaydırıyor?

- İletişim: 0 kaydırma (üst bar ve alt sabit şerit).
- Ürünlere, telefon: yaklaşık 1.805 px başlık, ilk kart "İncele" 2.226 px. Yani 2,1 ile 2,6 ekran. Bu sürede bir kişi bir referans paneli ve iki-üç kayan paket görür.
- Ürünlere, masaüstü: yaklaşık 12.000 px, 15 ekran. Bu ciddi bir sorun. Masaüstü ziyaretçinin büyük kısmı 3-4 ekrandan sonra ayrılır.
- Atölye (fiyat ve tasarım) telefonda 3.020 px (3,6 ekran), masaüstünde 13.666 px.
- Numune: telefonda 3.636 px (4,3 ekran), masaüstünde 14.782 px.

### (c) Sıralama değişikliği önerisi

Böyle kalmamalı, özellikle masaüstü için. Yeni bölüm eklemek gerekmiyor; mevcut bölümlerin sırası ve yoğunluğu yeterli.

Önerilen sıra:
1. Açılış (aynen; kayan paketler kalır)
2. Ürünlerimiz (ürün kartları, telefonda ~850 px'te başlar)
3. Tasarım Atölyesi kutusu
4. Referanslarımız (kompakt: masaüstünde 13 paneli ızgara ya da şerit, telefonda yükseklik 320-360 px; logolar ve paketler aynen)
5. Ücretsiz numune (referanstan sonra, numune istemeden önce güven)
6. Baskı süreci
7. Sertifikalar
8. Pantone
9. SSS
10. İletişim

Gerekçe ve ölçüm:
- Telefonda ürünlere ulaşma: 2.226 px'ten yaklaşık 850 px'e (1 ekran). Masaüstünde: 11.975 px'ten yaklaşık 720 px'e.
- Referanslar bu sırada hero'daki paketlerin hemen sonrasında değil; ürün ve atölyeden sonra gelir. Böylece aynı markalar yakın yerde iki kez görünmez.
- Üst sıradaki ürün ve atölye, "ne satıyorsunuz" ve "nasıl başlarım" sorusuna cevap verir. Referans da B2B alıcının güven aradığı yerde (numuneden hemen önce) durur.

Alternatif (sıra aynı kalsın): Referanslar bölümü kalsın ama masaüstünde 800 px panel yerine 360 px'lik şerit yapılsın ve 13 panel yerine 6-8 panel gösterilsin. Bu yapılırsa sıra değişmeden toplam yükseklik masaüstünde yaklaşık 10.400 px'ten 2.000-2.500 px'e iner. Ama ürünlere ulaşma sırası hâlâ ikinci olmaz.

Yeni güven veya süreç bölümü eklemeyi önermiyorum: sayfada zaten "Baskı süreci" ve "Sertifikalar" var, ekleme uzunluğu artırır.

### (d) Sayfadaki diğer tekrarlar

- Aynı mesaj, üç kez: "Ücretsiz", "2 saatte" ve "numune" (hero notu, atölye kutusu, numune bölümü).
- Aynı çağrı, yedi kez: "Fiyat al/alın" (menü, hero, ürün kartları, atölye).
- Aynı iletişim, yedi kez: WhatsApp (hero, alt şerit, atölye yedek yolu, numune, altbilgi).
- Aynı marka paketleri, üç yerde: açılış, referanslar, atölye (Hilton).
- Aynı "tasarım" başlığı, üç kez: "Ambalajınızı tasarlayın, fiyatınızı hemen görün", "Tasarımdan pakete, hepsi bizde", "Tasarım Atölyesi'ni başlatın".
- Teklif süresi iki farklı söz: "en geç 2 saatte" ve "anında görün".

---

## Güçlü yönler

- Telefonda (390 ve 360 px) yatay kayma yok. [Ölçtüm] `scrollWidth = clientWidth = 390`.
- Telefonda alt sabit şerit (WhatsApp, Ara) her zaman görünür; iletişim hiçbir zaman kaybolmuyor.
- Masaüstü ilk ekranı sade: başlık, iki iletişim, iki düğme, hepsi bir ekranda.
- JSON-LD bozukluğu kalmadı, hreflang 11 dilde kaynakta var.
- Düzeltilen metinler: "100°C" kalktı, İtalyanca ve Rusça oshibori düzeldi, Arapça ana sayfa yazım tutarlı.
- Atölye kutusu telefonda yedek yol sunuyor ("Logonuzu yükleyemiyor musunuz? WhatsApp'tan gönderin"). Bu iyi bir kurtarma yolu.

## Puan: 18 Aralık → bugün

- **18 Aralık: 8/10.**
- **Bugün: 7,5/10.**
- Fark (-0,5): Telefondaki teknik ve metin düzeltmeleri devam ediyor (JSON-LD, hreflang, İtalyanca, "100°C"). Ama iki şey puanı düşürüyor: (1) masaüstünde referans bölümünün 10.400 px olması, ziyaretçinin ürüne ulaşmasını 15 ekrana çıkarıyor; (2) Fransızca "Recommandez" ve "aucuns frais", Almanca üç farklı ürün adı ve "anında / 2 saatte" çelişkisi aynen duruyor. Bunlar kolay düzeltmeler.
- Tahmini değil, ölçülmüş. Telefonda puan tek başına 8 olurdu; masaüstü akış sorunu nedeniyle 7,5.

## Tek cümlelik görüş

Telefonda ana sayfa sağlam ama ürüne ulaşmak için 2 ekran kaydırmak gerekiyor; masaüstünde referans panelleri (10.400 px) yüzünden ürüne 15 ekran kaydırılıyor, bu yüzden referansları ürünlerin ve atölyenin arkasına alıp panelleri kısaltmak, ardından Fransızca "Recommandez" ve Almanca terim karışıklığını düzeltmek, puanı 9'a taşıyacak en somut adım.
