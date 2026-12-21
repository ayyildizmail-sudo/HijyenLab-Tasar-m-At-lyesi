# Yazılımcı gözü (Claude Opus): 6. tur denetim, 21 Aralık 2026

Denetçi: Claude Opus 5.5. Uzmanlık: kodun derinliği, mimari ve WordPress'e gidecek teslim paketi.
Neye baktım: sitenin bugünkü önizleme kopyası (11 dil, 321 adres), teslim paketi `HijyenLab_Webmaster_Paketi.zip` (21.12 13:51) ve 18 Aralık'taki raporum (`reports/denetim-5/denetciler/opus.md`).
Karşılaştırma için önizlemenin 18 Aralık akşamki hâlini (commit `087ba26`) ayrı bir klasöre çıkarıp aynı betiklerle ölçtüm. Böylece "önce" sayıları tahmin değil, ölçüm.
Hiçbir site, kaynak ya da teslim dosyasını değiştirmedim. Yazdığım tek dosya bu rapor.

- Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/opus/`
- Ölçüm betikleri ve ham sonuçlar: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/opus6/` (`sweep360.json`, `akis.jsonl`, `js/`)

Kapsam notları: Önizlemeye özgü şeyleri (github.io, noindex, önizleme notu) bulgu saymadım. KARARLAR.md'deki ve görevde sayılan kullanıcı kararlarını tartışmadım. Tasarım Atölyesi'nin içine bakmadım; yalnız ana sitedeki kutusuna ve ana sitenin onun üstüne koyduğu öğelere baktım.

---

## Kimiz

- HijyenLab logolu ıslak havlu, ıslak mendil ve oshibori üretiyor. Otel, restoran ve kurumlara B2B (firmadan firmaya) satış yapıyor. Site 11 dilde.
- Ben "yazılımcı gözü"yüm. Kod doğru mu, teslim paketi WordPress'e sorunsuz kurulur mu, sayfalar her ekran boyunda düzgün mü, ona bakıyorum.

## 18 Aralık'ta ne demiştik

- Puanım **8,5 / 10** idi.
- Tek cümlem: "Kod ve paket yayına çıkacak olgunlukta; telefonda ana düğmeyi örten iki katman (çerez şeridi ve 'Sayfaya devam et' balonu) düzeltilsin, paketin sürümü numaralansın."
- Önemli bulgularım:
  - **Y1 (orta):** 360×740 telefonda çerez şeridi "Logonuzla fiyat alın" düğmesini örtüyordu.
  - **Y2 (orta):** Eklenti sürümü hep `1.2.0`'dı, paket tarihi görünmüyordu.
  - **1.5 (orta):** Ana sitenin "Sayfaya devam et" balonu, açılan atölyenin kontrollerini örtüyordu.
  - **5.1 (orta):** "Ambalajı da içindeki havlu da geri dönüştürülebilir" iddiası.
  - Düşükler: Y3 (WhatsApp gönder düğmesi kobalt), Y4 (eklenti mesajında "turuncu"), Y5 (tablette sayfa 10.902 px), Y6 (ilk açılış ağırlığı), Y7 (rozet yazıları 11–11,5 px), Y8 (şirket şeması JavaScript ile basılıyor), 1.1 (görsel etiketi H1 altında alt başlık gibi), 1.4 ("Aşağı kaydır" kapsülü), 1.9 (alt bilgi bağlantıları), metin tutarlılığı (5.5 "yaklaşık 70–80°C", 3.5 Arapça Oshibori…).

---

## Bugün ne gördük (önce → sonra)

Tam tarama (bugün): 321 adresin hepsi 360 px'te açıldı. **Yatay kayma 0, H1 sayısı her sayfada 1, JavaScript hatası 0, açılamayan sayfa 0, tekrar eden sayfa başlığı 0** (`opus6/sweep360.json`). 18 Aralık'taki temiz tablo korunmuş.

| # | Bulgu (18.12) | Bugün | Kanıt ve kısa yorum |
|---|---|---|---|
| Y1 | 360×740'ta çerez şeridi ana düğmeyi örtüyor | **Düzeldi** | Şerit y=669'dan başlıyor (71 px). "Logonuzla fiyat alın" TR 593–637, EN 582–626, RU 620–664: hepsi şeridin üstünde. Kalan küçük şey: ikinci düğme "Ücretsiz numune isteyin" TR'de 647–691 (alt 22 px'i şeridin altında), RU'da 674–718 (neredeyse tamamı). Önce: ana düğme örtülüydü. Sonra: ana düğme açık, ikinci düğme yarım. |
| Y2 | Paket sürümü belli değil | **Düzeldi** | `hijyenlab-kurulum.php` satır 5 ve 14: `1.2.20261221`; satır 15 `HLK_PAKET '21.12.2026'`; yönetim başlığında "sürüm … · paket 21.12.2026 · N sayfa" (satır 1128). Talimat 2.2'de "Yüklenenle değiştir" adımı var (zipteki talimat satır 193). Not: aynı gün iki paket üretilirse sürüm aynı kalır; bu küçük bir artık risk. |
| 1.5 | "Sayfaya devam et" balonu atölyenin kontrollerini örtüyor | **Duruyor** | Atölye açıldıktan sonra `.hl-devam` hâlâ `position:fixed`. 390×844'te y=780–828, 360×740'ta y=676–724, iframe'in (çerçeve içinde açılan atölye sayfasının) içine düşüyor (`atolye-acik-390.png`: "Baskısız" seçeneğinin ve atölyenin "Yardım ister misiniz?" çubuğunun üstünde). Balon ana sitenin kodu, atölyenin değil. |
| 5.1 | "Havlu da geri dönüştürülebilir" | **Duruyor** | TR: "Ambalajı da içindeki havlu da geri dönüştürülebilir"; EN: "Both the pack and the towel inside are recyclable". |
| Y3 | TR formdaki "WhatsApp ile gönder" kobalt | **Duruyor** | 1280 px'te arka plan `rgb(22,56,196)` (kobalt). EN/DE "Send via WhatsApp / Per WhatsApp senden" beyaz zemin, kobalt yazı. Açılıştaki WhatsApp kartı yeşil. |
| Y4 | Eklenti mesajı düğmeyi "turuncu" diyor | **Duruyor** | `hijyenlab-kurulum.php` satır 544: `… ve menüde turuncu "Fiyat alın" düğmesi açıldı.` Düğme petrol mavisi. |
| Y5 | Tablette ana sayfa çok uzun (10.902 px) | **Kötüleşti** | 768×1024'te bugün **24.372 px**. Sebep yeni müşteri panelleri (aşağıda Yeni bulgu N1). |
| 1.2 | Ana sayfanın uzunluğu | **Telefonda aynı, masaüstünde kötüleşti** | 390 px: 7.735 → 8.333 px (+598). 1280 px: 8.890 → **19.345 px**. 1366 px: 18.929 px. 1920 px: 23.127 px. |
| Y6 | İlk açılış ağırlığı | **Kısmen** | Açılış slaytının 2.–4. görselleri artık `data-src` ile sonradan yükleniyor (önerim uygulanmış). Ana sayfa görsellerinin çoğuna telefon kopyası + srcset eklenmiş. Ama 390 px ilk açılış bugün 73 istek / 1.359 KB (18.12: 59 istek / ~1.260 KB). Fark yeni içerikten: logo sıralarının 23 arka plan görseli (282 KB) ve ilk 5 panel görseli ekrandan çok aşağıda olsa da ilk açılışta iniyor. Bkz. N4. |
| Y7 | Rozet yazıları 11–11,5 px | **Kısmen** | 360 px'te ana sayfada 12 px altı yazı 11 → 2 öğe. Kalan: "En çok tercih edilen" etiketi ve içindeki "25×30" (11 px). |
| Y8 | Şirket şeması (Organization) JavaScript ile basılıyor | **Kısmen** | Açıklama artık dil etiketli TR + EN (madde 22). Ama blok hâlâ `var o={"@context":…}` ile JavaScript'ten ekleniyor (`veri/hijyenlab-baslik-kodu.html` satır 22). Bing ve bazı yapay zekâ tarayıcıları görmeyebilir. Düşük. |
| 2.5 | TR ürün sayfası ilk ekranında WhatsApp yok | **Düzeldi** | `sayfa/rulo-islak-havlu/` 360×740: alt şerit açılışta görünür, "WhatsApp" ve "Arayın" y=680. EN rulo 390 px: WhatsApp + E-mail y=784 (yabancı dil kararına uygun). |
| 1.1 | Görsel etiketi H1'in altında alt başlık gibi duruyor | **Duruyor** | "Logolu rulo ıslak havlu" 390 ve 1280 px'te H1'in hemen altında (`tr-390-0.png`, `tr-1280-0.png`). Düşük. |
| 1.4 | "Aşağı kaydır" kapsülü | **Duruyor** | 1280 px'te görselin sol alt köşesinde (`tr-1280-0.png`). Düşük. |
| 1.9 | Alt bilgi bağlantıları sırasız | **Duruyor** | Aynı 13–14 bağlantı tek listede. Düşük. |
| 3.5 | AR'de "و Oshibori" ve iki yazım | **Düzeldi** | AR ana sayfada "و Oshibori" 0, "أوشيبوري" 18; Latin "Oshibori" yalnız H1 ve ürün kartında parantez içinde (2), kullanıcı kararı. |
| 2.7 / 2.8 | "Flambeau çiçeği" adı; "FREE samples" rozeti | **Duruyor** | İkisi de 1'er kez yerinde. Düşük. |
| 3.6–3.8 | ES "tejido no tejido", EL "μη υφασμένο ύφασμα", FR "Réchauffeur de serviettes chaudes" | **Duruyor** | Ana sayfalarda 4'er kez. Dil zevki, düşük. |
| 5.3 / 5.5 | ISO 14001:2026 doğrulaması; "yaklaşık 70–80°C" tutarlılığı | **Duruyor** | "ISO 14001:2026" 1 kez. Isıtıcı kartında "termostatla 70–80°C'de" ("yaklaşık" yok), başka yerde "yaklaşık 70–80°C". Düşük. |
| 5.2, 2.6 | CE/EU; fiyat | **Kapsam dışı (kullanıcı kararı)** | — |

**Önce/sonra özeti:** 18 Aralık'ta istediğim üç şeyden ikisi yapıldı (çerez şeridi, paket sürümü). Telefonda ve pakette kod kalitesi korunmuş, hatta arttı (PDF'ler, koli/palet görselleri, srcset). Ama bu arada ana sayfaya eklenen 13 müşteri paneli, masaüstü ve tablette sayfanın akışını bozdu. Bu, 18 Aralık'ta olmayan ve bugünün en önemli konusu.

---

## Yeni bulgular

**N1. Masaüstü ve tablette 13 müşteri paneli 13 tam ekran kaplıyor; ürünler 15. ekranda başlıyor (yüksek).**
- Sayfa: `ana-sayfa/` ve 10 dilin ana sayfası; 761 px ve üstü bütün ekranlar.
- Kanıt: `kaynak/stil/parca/113-musteri-panelleri.css` satır 3: `.mp-panel{…height:calc(100svh - var(--hh))…}`. Telefonda (≤760 px, satır 16–19) paneller yana kayan tek bir şerit (560 px). Ama 761 px ve üstünde 13 panel alt alta diziliyor ve her biri ekranın tamamı kadar.
  - 1280×800: panellerin toplamı **10.400 px**. "Ürünlerimiz" y=11.975'te, yani **15,0 ekran** aşağıda (18.12'de 1.547 px, 1,9 ekran). İletişim 17.993 px'te, **22,5 ekran** (18.12'de 9,4 ekran).
  - 768×1024 (tablet): paneller **13.312 px**. Ürünler 14,8 ekran, iletişim 21,8 ekran aşağıda. Sayfa 24.372 px.
  - 1920×1080: paneller 14.040 px; ürünler 14,6 ekran aşağıda.
  - DE, AR ve EN'de aynı: ürünler 14,7–14,8 ekran aşağıda.
- Ekran görüntüleri: `tr-1280-719.png` (Referanslarımız başlığı ve Marriott paneli), `tr-1280-981.png`, `tr-1280-1781.png`, `tr-1280-5781.png`, `tr-1280-10581.png`, `tr-1280-11300.png` (13/13 ve logo sıraları), `tr-1280-11975.png` (Ürünlerimiz başlığı ancak burada geliyor).
- Neden önemli: B2B alıcının büyük kısmı masaüstünde bakar. Ürünü, numuneyi ve atölyeyi görmeden önce 13 kez aynı kompozisyonu (renkli zemin + tek paket + büyük marka adı) geçmek zorunda.
- Öneri: 761 px ve üstünde de panelleri telefondaki gibi **tek ekranlık, yana kayan bir şerit** yapın. Bunun için yalnız CSS'te 760 px sınırındaki kuralı genişletmek yeter; yazı tipi ve renk değişmez. Beklenen kazanç: 1280 px'te ~9.600 px, 768 px'te ~12.300 px.

**N2. Aynı markalar art arda üç kez gösteriliyor: açılış → paneller → logo sıraları (orta).**
- Sayfa: `ana-sayfa/`, `ana-sayfa/en/`.
- Kanıt (dosya adlarından sayım):
  - TR: 13 panelin 9'u (Marriott, Swissôtel, Akbank, Rixos, Garson Şükrü, İBB, BOTAŞ, Sheraton, Yedi Mehmet) açılıştaki 16 pakette zaten var. 13 panelin 12'si alttaki logo sıralarında yeniden çıkıyor. Açılıştaki 16 markanın 16'sı da logo sıralarında var.
  - EN: 13 panelin **12'si** açılışta da, logo sıralarında da var (yalnız Rixos açılışta yok).
  - Telefonda Marriott ilk 2 ekranda üç kez görünüyor: açılışta (y≈300), panel 01'de (y≈1.000) ve logo sırasında (y≈1.650) (`tr-390-0.png`, `tr-390-panel-2100.png`).
- Öneri: Bkz. aşağıdaki "Ana sayfa akışı" bölümü. Logolara dokunmadan, yalnız sıra ve yoğunlukla çözülür.

**N3. "Kaymayı durdur" düğmesi panelleri durdurmuyor; masaüstünde de denetlediği şeritten 10.000 px uzakta (orta).**
- Sayfa: `ana-sayfa/` (11 dil).
- Kanıt:
  - 390 px'te düğmeye bastım. Logo sıraları durdu (`animationPlayState: paused`). Ama panel şeridi 7 saniyede 0. panelden 2. panele kaydı. Paneller yalnız dokununca ya da "hareketi azalt" ayarı açıkken duruyor (ölçtüm: hareketi azalt açıkken 7 saniyede 0 → 0, doğru).
  - 1280 px'te düğme y=915'te. Denetlediği logo sıraları ise y=11.409'da başlıyor. Kayan logoları gören ziyaretçi düğmeyi göremez.
- Öneri: Düğme panel şeridini de durdursun. Masaüstünde N1 uygulanırsa uzaklık sorunu kendiliğinden kalkar.

**N4. Ekranın çok altındaki görseller ilk açılışta iniyor (düşük).**
- Sayfa: `ana-sayfa/`, 390 px.
- Kanıt: İlk açılışta, hiç kaydırmadan 23 logo sırası görseli iniyor (282 KB). Bunlar CSS arka planı olduğu için tembel yüklenemiyor (tembel yükleme: görseli ekrana yaklaşınca indirmek). Ayrıca 5 panel görseli de iniyor. Bunların hepsi y≈1.000'in altında. Panel görsellerinde srcset yok, telefonda 1200 px'lik dosya ~330 px gösteriliyor. Panellerin 13'ünden 11'inde `loading="lazy"` var.
- Öneri: Logo sıralarına `content-visibility:auto` verin ya da arka plan görselini sıra ekrana yaklaşınca bir sınıfla açın. Panel görsellerine 480/800 px kopya ve srcset ekleyin.

**N5. Her panel ayrı bir `<section aria-label>`: ekran okuyucuda 13 ek "bölge" (düşük).**
- Kanıt: `<section class="mp-panel" … aria-label="Marriott · Otel">` ×13, hepsi `section.hl-ref`'in içinde. Ekran okuyucunun bölge listesi 13 marka adıyla doluyor. Her panelde "Referanslarımızdan" etiketi de 13 kez okunuyor.
- Öneri: Panelleri `<div role="group">` (ya da `<li>`) yapın. "Referanslarımızdan" etiketini görsel olarak bırakıp `aria-hidden` verin.

**N6. Atölye kutusunda iki ayrı "WhatsApp'tan gönderin" bağlantısı var (düşük).**
- Sayfa: `ana-sayfa/#tasarim-atolyesi`.
- Kanıt: Kutuda "WhatsApp'tan gönderin" ve "WhatsApp'tan gönderin, biz yük…" diye iki `wa.me` bağlantısı var, aynı hazır mesajla. TR ana sayfada toplam 8 WhatsApp bağlantısı var. TR'de WhatsApp birinci kanal olduğu için sayı sorun değil; ama aynı kutuda iki kez gereksiz.
- Öneri: Kutuda tek WhatsApp bağlantısı kalsın.

---

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçtüğüm sayfalar: `ana-sayfa/` ve `ana-sayfa/en/`; 360, 390, 768, 1280, 1366 ve 1920 px. "Önce" sütunu 18 Aralık önizlemesinin ölçümü.

**Bölüm başlangıçları (px):**

| Bölüm | TR 390 bugün | TR 1280 bugün | EN 390 bugün | EN 1280 bugün |
|---|---|---|---|---|
| Açılış | 65 (793 yük.) | 77 (642) | 65 (782) | 77 (642) |
| Referanslarımız (+13 panel + logo sıraları) | 858 (947 yük.) | 719 (**11.256** yük.) | 847 (943) | 719 (**11.129**) |
| Ürünlerimiz | 1.805 | **11.975** | 1.790 | **11.848** |
| Tasarım Atölyesi | 3.020 | 13.666 | 3.002 | 13.563 |
| Ücretsiz numune | 3.636 | 14.782 | 3.632 | 14.679 |
| Baskı | 4.223 | 15.486 | 4.206 | 15.336 |
| Sertifikalar | 4.717 | 16.009 | 4.691 | 15.940 |
| Yılın renkleri | 5.338 | 16.555 | 5.365 | 16.504 |
| SSS | 5.779 | 16.964 | 5.859 | 16.914 |
| İletişim | 6.768 | 17.993 | 6.908 | 17.969 |
| Sayfa boyu | 8.333 | 19.345 | 8.334 | 19.362 |

**(a) Referanslar, paneller ve kayan mockuplar abartılı mı, üst üste mi?**
- **Telefonda kısmen.** Paneller tek bir yana kayan şerit (560 px) olduğu için yükü küçük. Ama açılıştaki 4 kayan paket, hemen altında tam genişlikte tek paketli panel ve onun altında logolu paket sıraları üç kez arka arkaya geliyor. Üçü de aynı şeyi gösteriyor: logolu paket. Marriott ilk iki ekranda üç kez görünüyor.
- **Masaüstünde ve tablette evet, açıkça abartılı.** 13 panel 13 tam ekran (10.400–14.040 px). Panellerde marka adı ve sektör dışında bilgi yok. Ziyaretçi 15 ekran boyunca aynı düzeni görüyor. Sonra gelen logo sıraları aynı markaları bir kez daha gösteriyor (EN'de 13 panelin 12'si hem açılışta hem logo sıralarında var).
- Açılıştaki kayan mockuplar tek başına abartılı değil. İlk ekranda doğru işi yapıyorlar: "bu firmalar bizden alıyor" diyorlar. Sorun, hemen arkasından aynı mesajın iki kez daha gelmesi.

**(b) Ürünlere ve iletişime ulaşmadan önce ne kadar kaydırılıyor?**
- Telefon 390 px: ürünler **1.805 px (2,1 ekran)**, iletişim 6.768 px (8,0 ekran). 18.12'de: 1.207 px (1,4 ekran) ve 6.170 px (7,3 ekran).
- Telefon 360 px: ürünler 1.698 px (2,3 ekran), iletişim 6.809 px (9,2 ekran).
- Masaüstü 1280 px: ürünler **11.975 px (15,0 ekran)**, iletişim **17.993 px (22,5 ekran)**. 18.12'de: 1.547 px (1,9 ekran) ve 7.539 px (9,4 ekran).
- Tablet 768 px: ürünler 15.174 px (14,8 ekran), iletişim 22.345 px (21,8 ekran). 18.12'de: 1.704 px (1,7 ekran).
- Not: TR'de WhatsApp ve telefon, yabancı dillerde WhatsApp ve e-posta ilk ekranda zaten var. Telefonda alt şerit ve masaüstünde sağ alttaki balon da her an erişilebilir. Yani "iletişim"e ulaşmak zor değil; zor olan, **ürünleri görmek**.

**(c) Sıra değişirse ya da araya bir şey girerse akış iyileşir mi? Önerim:**

1. **Açılış** (kayan paketler olduğu gibi kalsın)
2. **Ürünlerimiz** (yukarı alınsın)
3. **Referanslarımız**: başlık + panel şeridi (masaüstünde de telefondaki gibi **tek ekran, yana kayan**) + logo sıraları
4. Tasarım Atölyesi
5. Ücretsiz numune
6. Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim (aynı kalsın)

- Gerekçe 1: Açılış zaten referans gösteriyor. Hemen arkasına ürün gelince göz farklı bir şey görür (ürün fotoğrafı, ölçü, koku). "Ne satıyorsunuz?" sorusu 1. ekranda cevaplanır. Referanslar ikinci kez geldiğinde de tekrar gibi değil, ürünün kanıtı gibi okunur.
- Gerekçe 2: Masaüstünde 13 tam ekran yerine tek ekranlık şerit, panellerin etkisini (renk, büyük paket) korur ve sayfayı yarıya indirir.
- Beklenen ölçüler (tahmin, bugünkü bölüm yüksekliklerinden hesap):
  - Telefon 390 px: ürünler 1.805 → ~858 px (**1,0 ekran**). Sayfa boyu aynı kalır.
  - Masaüstü 1280 px: ürünler 11.975 → ~719 px (**0,9 ekran**). İletişim 17.993 → ~8.400 px (~10,5 ekran). Sayfa ~19.345 → ~9.750 px.
  - Tablet 768 px: sayfa ~24.372 → ~12.000 px.
- Araya yeni bir "güven/süreç" bölümü eklemeyi **önermiyorum**. Sayfa zaten 10 bölüm. "Baskı" (tasarımdan pakete) ve "Ücretsiz numune" süreci anlatıyor. Yeni bölüm, kısalttığımızı geri uzatır.
- Sıra değiştirilmeyecekse en azından şunlar yapılsın: (i) masaüstünde panelleri tek ekranlık şeride çevirmek (N1; tek başına 15 ekranı ~3 ekrana indirir); (ii) panel şeridini, açılışta görünmeyen markalarla başlatmak (TR'de Hilton, Uluova, Petrol Ofisi, Garanti BBVA açılışta yok). Logolar aynı kalır, yalnız sıraları değişir.

**(d) Başka tekrarlar:**
- **Aynı görsel:** Logolu paketler üç blokta art arda (yukarıda). TR'de 16 açılış markasının 16'sı logo sıralarında da var.
- **Aynı etiket:** "Referanslarımızdan" yazısı 13 panelde 13 kez, sayfa metninde "referans" 15 kez geçiyor.
- **Aynı düğme:** Atölye kutusunda iki "WhatsApp'tan gönderin" bağlantısı (N6). Ürün kartlarında 5 "İncele →" ve 5 "Fiyat al →" var; bu kart düzeni için normal.
- **Aynı kontrol:** Sayfada iki ayrı durdur düğmesi var: açılış slaytı ve "Kaymayı durdur". İkincisi panelleri durdurmuyor (N3). Masaüstünde sağ altta "yukarı" ve "hızlı iletişim" balonları her ekranda duruyor. Bunlar sorun değil, ama 13 panel boyunca 13 kez aynı köşede görünüyorlar.
- **Mesajlar:** "2 saatte", "25 gün" ve "önde gelen oteller" 1'er kez geçiyor. "Ücretsiz" 10 kez geçiyor (açılış, numune, SSS, alt bilgi); bu kabul edilebilir.

---

## Güçlü yönler

- **Tam tarama yine temiz.** 321 adreste 360 px'te yatay kayma 0, JavaScript hatası 0, her sayfada tek H1, tekrar eden başlık 0.
- **Paket bütünlüğü tam.** Pakette 319 sayfa var ve 908 farklı `/wp-content/uploads/…` yolunun hepsi paketteki 1.220 dosyayla eşleşiyor (eksik 0). Bunlara 55 PDF ve 6 koli/palet görseli de dahil. github.io sayısı 0. Paketteki TR ana sayfa metni önizlemeyle aynı (fark yalnız `<head>`).
- **Sürüm izlenebilir oldu.** `1.2.YYYYMMDD` + paket tarihi + talimatta "Yüklenenle değiştir" adımı. Destekte "hangi paket sizde?" sorusunun artık cevabı var.
- **Çerez şeridi düzeltmesi akıllıca.** Yalnız ≤380 px'te ilk ekran görseli kısaldı, 390 px ve üstü olduğu gibi kaldı. 11 dilde ana düğme şeridin üstünde.
- **Hareket kontrolü doğru kurulmuş.** "Hareketi azalt" açıkken paneller kendiliğinden kaymıyor. Atölye kapak videosunda durdur düğmesi var ve video 3 turdan sonra duruyor. Açılış slaytında da durdur düğmesi var.
- **Ürün sayfaları zenginleşti, kural da korundu.** TR rulo sayfasında "Paketleme ve nakliye" satırı (koli 20×40×60 cm, yaklaşık 10 kg) ve koli görselleri var; palet yok. EN'de "36 cartons per pallet" ve palet görseli var. İki sayfada da ürün bilgi PDF'i var, 404 yok.
- **Açılış görselleri doğru ertelenmiş.** 2.–4. slayt görselleri `data-src` ile sonradan iniyor. Önceki raporumdaki öneri uygulanmış.

---

## Puan: 18 Aralık → bugün

- **18 Aralık:** 8,5 / 10
- **Bugün: 8,0 / 10** (−0,5)
- Neden yükselebilirdi:
  - Y1 (çerez) ve Y2 (sürüm) kapandı.
  - Arapça Oshibori tek biçime geldi.
  - Paket bütünlüğü sıfır hatayla korundu, üstüne PDF ve koli/palet bilgisi eklendi.
  - Bu kadarıyla puanım 8,8–9 olurdu.
- Neden düştü:
  - Yeni eklenen müşteri panelleri masaüstü ve tablette ana sayfayı 8.890 px'ten 19.345 px'e (768 px'te 24.372 px'e) çıkardı. Ürünler 1,9 ekrandan 15. ekrana itildi (N1).
  - Aynı markalar art arda üç kez gösteriliyor (N2).
  - Görünür "Kaymayı durdur" düğmesi panelleri durdurmuyor (N3).
  - Bu tek bir CSS sınırı ve bir sıra değişikliğiyle çözülür. Ama bugünkü hâliyle masaüstü ziyaretçisi için 18 Aralık'tan daha kötü bir sayfa var.
- Değişmeyenler: 1.5 ("Sayfaya devam et" balonu), 5.1 (havlunun geri dönüştürülmesi iddiası), Y3/Y4 (renk ve metin tutarsızlıkları).

## Tek cümlelik görüş

Kod ve teslim paketi 18 Aralık'tan daha olgun; ama yeni 13 müşteri paneli masaüstü ve tablette ürünleri 15. ekrana itti, bu yüzden yayından önce paneller masaüstünde de tek ekranlık şeride çevrilmeli ve "Ürünlerimiz" açılışın hemen altına alınmalı.
