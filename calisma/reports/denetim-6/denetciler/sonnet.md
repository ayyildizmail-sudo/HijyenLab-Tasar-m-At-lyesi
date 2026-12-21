# Yazılımcı gözü: Claude Sonnet — 21 Aralık 2026 denetimi (6. tur)

## Kimiz
- Yazılımcı gözü: Claude Sonnet. Uzmanlık: kod, çeviri ve metin incelemesi.
- 18 Aralık'ta (5. denetim) siteyi denetlemiştim; 26 maddenin hepsi ele alındı. Bugün aynı gözle, bugünkü haline yeniden baktım. Hiçbir dosyayı değiştirmedim.
- Yöntem: 11 dilin ana sayfasını 360, 390, 768 ve 1280 px'te açtım (yatay taşma, betik hatası, çerez kutusu, ilk ekran düğmeleri). Türkçe ve İngilizce ana sayfayı 390 ve 1280 px'te baştan sona ölçtüm (bölüm konumları, kaydırma uzunluğu, tekrar eden görseller ve düğmeler). Metin taramalarını sayfa kaynağında yaptım.
- Ekran görüntüleri: /tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/sonnet/

## 18 Aralık'ta ne demiştik
- O gün puanım 8,4 idi (rapor kendi içinde "bugün 8,4" diyordu; ortak rapor tablosunda puan sütunu boş kalmıştı).
- Ana bulgular: yabancı ilk ekranda telefon yok (orta); Arapçada "Oshibori" iki yazım (orta); `id="hl-icerik"` 254 sayfada iki kez (düşük); ana sayfada kurum şeması yok (düşük); rozet altı yazılar 7,5 px (düşük); küçük dokunma hedefleri (düşük); Rumencede "șervețel/prosop" karışık (düşük); ISO 14001:2026 ve Pantone 2027 iddiası doğrulanmamış; Bulgarca "Спрете" düğmesi.

## Bugün ne gördük (önce → sonra tablosu)

| Eski bulgu (18 Aralık) | Durum | Bugünkü kanıt |
|---|---|---|
| Yabancı ilk ekranda telefon yok | Kapsam dışı (kullanıcı kararı) | Yabancı dillerde ilk ekranda WhatsApp + e-posta, telefon yalnız altbilgide: bilinçli karar. Her yabancı ana sayfada tek `tel:` bağlantısı (EN 390 px'te y=8021). |
| Arapçada "Oshibori" iki yazım | Düzeldi | `ana-sayfa/ar/` H1: "…و أوشيبوري (Oshibori) بشعاركم". Başlık ve kart artık Arapça yazım + parantezde Latin; gövdede Latin "Oshibori" 2 yerde kaldı, ikisi de parantezli ürün adı. Eskiden 5 çıplak Latin geçiş vardı. |
| `id="hl-icerik"` iki kez | Duruyor | `ana-sayfa/index.html` içinde 2 adet (satır 49 `<span id="hl-icerik">` + ikincisi); 320 sayfada var, 254'ünde ikişer kez. Etkisi küçük (düşük). |
| Ana sayfada Organization/LocalBusiness şeması | Kısmen | Ana sayfa HTML'inde hâlâ yok; 21 Aralık kaydı "şirket şemasına İngilizce açıklama" eklentideki şemayı güçlendirmiş. Önizlemede göremiyorum; yayın günü Google "Zengin Sonuçlar Testi" ile bir kez bakılmalı. |
| Rozet altı yazılar 7,5 px | Düzeldi | 390 px'te ana sayfada 11 px altı görünür metin sıfır (taranan tüm yaprak öğeler). FR rozet çakışması da 20 Aralık'ta kapatılmış. |
| Küçük dokunma hedefleri | Kısmen | Eski 5 bağlantıdan 3'ü kaldı: "Nasıl sunulur →" 98×18, "Koku seçenekleri →" 123×18, "veya e-postayla isteyin" 153×19 (390 px). "Ayarlar" ve "Aydınlatma metni" düzelmiş. |
| Rumence "șervețel / prosop" karışık | Duruyor | `ana-sayfa/ro/index.html`: rulo için "șervețel umed rulat cu logo" ve "șervețel umed rulat HijyenLab" hâlâ var; ürün adı "prosop umed rulat". (Düşük.) |
| ISO 14001:2026 | Duruyor | TR ve EN ana sayfa: "ISO 14001:2026" ve rozet "14001:2026". Standardın bilinen sürümü 2015; yılın belge üzerindeki yıl olup olmadığı belgeyle teyit edilmeli (kapsam dışı hukuki iş değil, düz metin doğruluğu). |
| Pantone "2027 Aqua Splash" | Duruyor | TR ana sayfa görsel adı ve metinde "2027", "Cloud Dancer" geçiyor; bu bilgiyi ben doğrulayamıyorum. |
| Bulgarca "Спрете" | Duruyor (düşük) | 5 satırda: "Спрете слайдшоуто", "Спрете превъртането". Anlam hatası değil, kibar çoğul emir; yalnız üslup tercihi. |
| Çerez kutusu telefonda | Kısmen | 390 px'te kutu 83 px, y=761'den; TR/EN/FR/ES/IT/RO düğmeleri serbest. 360 px'te (kutu y=709) DE, RU, BG, EL'de "Ücretsiz numune" düğmesinin altı örtülüyor; 390 px'te yalnız Arapça numune düğmesi (alt kenar 793). Kullanıcı bir kez kabul edince kayboluyor, o yüzden düşük. |
| Ana sayfa uzunluğu (7.735 px) | Kötüleşti | 390 px'te TR 8.333 px (+≈600 px), 11 dilde 8.416–9.472 px (360 px'te). Masaüstü 1280 px'te 19.345 px; tablet 768 px'te 24.433 px. Sebep: 20 Aralık'ta eklenen 13 müşteri paneli (aşağıda). |
| Atölye kutusu | Düzeldi (korunuyor) | Her dilde kutu var; 11 dilde yatay taşma 0. |
| Yatay taşma / betik hatası | Düzeldi (korunuyor) | 11 dil × 360, 390, 768, 1280 px: taşma 0, betik hatası 0 (44 ölçüm). |
| Yapılandırılmış veri, başlıklar, canonical | Düzeldi (korunuyor) | Önceki turdaki durum; bu turda commit günlüğünde başlıklara dokunulmamış ("madde 24: başlıklar değiştirilmedi"). |
| Hero altındaki belirsiz "Logolu rulo ıslak havlu" satırı | Duruyor | TR 390 ve 1280 px ilk ekranda başlığın altında küçük satır (ss/tr390-y0.png, tr1280-y0.png). Slayt etiketi gibi okunmuyor. Düşük. |

**Yorum (önce → sonra):** 18 Aralık'taki küçük kod/yazım işleri büyük oranda kapandı (Arapça başlık, rozet yazısı, e-posta boyu, srcset, şema, raf ömrü metni). Kalan işler hep düşük önemde ve aynı üç şey: çift `hl-icerik`, ISO/Pantone yıl doğrulaması, Rumence terim. Buna karşılık 20 Aralık'ta eklenen müşteri panelleri ana sayfanın ritmini belirgin biçimde değiştirdi; asıl yeni tartışma orada.

## Yeni bulgular

1. **Masaüstü ve tabletta 13 tam ekranlık panel: ürünlere ulaşmadan 15 ekran (yüksek, akış).**
   - Sayfa: `ana-sayfa/` ve `ana-sayfa/en/`, 1280×800 ve 768×1024.
   - Kanıt: `section.mp-panel` 13 adet, her biri tam ekran yüksekliğinde (1280 px'te 800 px, 768 px'te 1.024 px). "Referanslarımız" bölümü 1280 px'te 11.256 px yüksekliğinde. "Ürünlerimiz" y=11.975 (1280 px'te 15 ekran), İletişim y=17.993 (22,5 ekran). Tabletta ürünler y=15.174 (14,8 ekran), iletişim y=22.345.
   - Önemi: Üst menüde ürün/ara/fiyat düğmeleri hep görünüyor, o yüzden ziyaretçi tıkıkta kalmıyor; ama kaydırarak gezen alıcı 13 kez aynı biçimde bir ambalaj görüyor (ss/tr1280-y981.png, y11000).
   - Öneri: masaüstünde panelleri telefondaki gibi tek bir yatay karusel (≈560–640 px) yap ya da sayıyı 5'e indir; ya da panelleri Ürünlerimiz'in altına al (bölüm 5).
2. **Aynı marka aynı sayfada 2–3 kez (orta, tekrar).**
   - Kanıt: TR'de açılışta 16 ambalaj görseli, panelde 13. Sheraton, Marriott, Swissôtel, Rixos, Akbank, Garson Şükrü, İBB, BOTAŞ hem açılışta hem panelde; panellerin altındaki logo duvarında da yine Marriott, Swissôtel, Divan, Mehmet, Tübitak vb. EN'de açılış ve panelde Marriott, Swissôtel, Hilton, Novikov, Sheraton, Mandarin, Edition, İBB, Total ortak.
3. **Telefonda 13 panel 3 saniyede bir otomatik kayıyor (orta, erişilebilirlik).**
   - Kanıt: "Kaymayı durdur" düğmesi var (iyi), dokununca duruyor. Hareketi azalt ayarı: açılış (`.hl-ac`) için var; `mp-panel` için kendi kuralını doğrulayamadım, ayrıca denetlenmeli.
4. **Çerez kutusu 360 px'te DE/RU/BG/EL numune düğmesini kısmen örtüyor, 390 px'te Arapçada (düşük).** Bölüm "Bugün ne gördük"te.
5. **Görseller ağır: panel görselleri toplam ≈980 KB, ilk ekran görselleri ≈440 KB (düşük).** Panel resimleri tembel yükleniyor (13'ünden yalnız 3–5'i ilk anda yüklü), bu iyi; yine de masaüstü kaydırmasında art arda iner.
6. **Hero alt etiketi (düşük):** başlığın altındaki küçük satır, slayt etiketi gibi okunmuyor (ss/tr390-y0.png).

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

**Ölçümler (TR; EN neredeyse aynı):**

| Bölüm | 390 px: üst konum (px) | ekran (844) | 1280 px: üst konum (px) | ekran (800) |
|---|---|---|---|---|
| Açılış | 65 | 0,1 | 77 | 0,1 |
| Referanslarımız + panel + logo duvarı | 858 (yük. 947) | 1,0 | 719 (yük. 11.256) | 0,9 |
| **Ürünlerimiz** | **1.805** | **2,1** | **11.975** | **15,0** |
| Atölye kutusu | 3.020 | 3,6 | 13.666 | 17,1 |
| Ücretsiz numune | 3.636 | 4,3 | 14.782 | 18,5 |
| Sertifikalar | 4.717 | 5,6 | 16.009 | 20,0 |
| SSS | 5.779 | 6,8 | 16.964 | 21,2 |
| **İletişim** | **6.768** | **8,0** | **17.993** | **22,5** |
| Sayfa toplamı | 8.333 | 9,9 | 19.345 | 24,2 |

Tablet 768 px: ürünler y=15.174 (14,8 ekran), iletişim y=22.345 (21,8 ekran), sayfa 24.433 px.

**(a) Fazla mı abartılmış, üst üste mi gelmiş, tekrar mı ediyor?**
- Telefonda: hayır, abartılı değil. 13 panel tek, 560 px yüksekliğinde bir karusel (üst konum hepsi y=1.003), altında logo duvarı; bütün "Referanslarımız" bölümü 947 px, yani 1 ekran. Ürünlere 2,1 ekranda ulaşılıyor. Bu iyi bir denge.
- Masaüstü ve tabletta: evet, abartılı. 13 tam ekran panel = 13 ekran kaydırma (10.400 px) ve hepsi aynı kalıp: büyük renkli zemin, ortada bir logolu paket. Kayma/örtüşme hatası yok ("üst üste" anlamında): paneller `position:relative`, taşma 0, hiçbir şey diğerinin üstüne binmiyor. Sorun "üst üste" değil "art arda ve çok".
- Tekrar: Evet. Açılışta 16 logolu ambalaj, referans panelinde 13 büyük ambalaj, altında bir duvar daha: aynı üç tür mesaj ("logolu paketler, büyük markalar") üç kez gösteriliyor ve 8 marka (TR) iki kez büyük boy geçiyor. Açılıştaki ve panellerdeki aynı markalar yalnız bir kez büyük boy olsa yeter.

**(b) Ürüne ve iletişime kadar kaydırma:** telefon 390 px: ürünler 1.805 px (2,1 ekran), iletişim 6.768 px (8,0 ekran). Masaüstü 1280 px: ürünler 11.975 px (15 ekran), iletişim 17.993 px (22,5 ekran). Tablet 768 px: ürünler 14,8 ekran. Not: üst menüde (masaüstü) "Ürünler ▾", "Hemen Ara", "Fiyat alın" ve telefonda alt şeritte WhatsApp/Arayın sürekli görünüyor; bu yüzden iletişim "uzakta" sayılmaz, asıl kayıp ürün listesine inen ziyaretçi.

**(c) Sıralamayı değiştirmek akışı iyileştirir mi?** Telefonda: böyle kalsın (ürünler 2,1 ekranda, referans kısa). Masaüstü/tablette: evet, değiştirmeyi öneririm. Somut sıra (renk, yazı tipi, logo aynı kalır; yalnız sıra ve yoğunluk):
1. Açılış (aynı)
2. Kısa güven şeridi: "Referanslarımız" başlığı + logo duvarı (≈380 px, 1 ekranın altı)
3. **Ürünlerimiz** (tahmini y≈1.300; şimdi 11.975, yani ≈10.600 px / 13 ekran kısalır)
4. Ücretsiz numune
5. Atölye kutusu
6. Müşteri panelleri (13), masaüstünde tek ekranlık yatay karusel (≈640 px, bugün 10.400 px)
7. Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim
- Gerekçe: karar verici ilk önce "ne satıyorsunuz, nasıl isterim"i görür, sonra gösteriş paneline geçer. Panelleri büyük tutmak istenirse en az sayıyı 5–6'ya düşürmek ve açılışla ortak 8 markayı panelden çıkarmak gerekir (ama müşteri logoları hiçbir durumda değiştirilmez; yalnız hangi markanın nerede gösterileceği).
- Tabletta en az bu: panelleri 13 yerine tek karusel (telefonla aynı) yap.

**(d) Başka tekrarlar:**
- "İncele →" 5, "Fiyat al →" 5 (ürün kartları, normal).
- "Ücretsiz numune isteyin" 2 kez (açılış + numune bölümü); numune bölümü zaten kendi başlığında "Önde gelen otellerin tercih ettiği…" diyor, açılıştaki "Numune de ücretsiz" cümlesiyle aynı vaat.
- WhatsApp bağlantısı 8, `tel:` TR'de 7 (menü, açılış, sabit şerit, İletişim, altbilgi); EN'de e-posta 4, "E-mail info@hijyenlab.com" 2. İletişim kanalının tekrarı kabul edilebilir; yeni alıcı bir düğmeyi bulamaz demek zor.
- Aynı ana mesaj ("logolu paket, otel, restoran") açılış başlığı + hero etiketi + panel + numune başlığında dört kez geçiyor.
- "Referanslar" kelimesi iki kez: üst menüde ve bölüm başlığında (normal).

## Güçlü yönler
- 11 dil × 4 genişlik: yatay taşma sıfır, betik hatası sıfır (44 ölçüm).
- Çerez kutusu 390 px'te ana düğmeleri örtmüyor; 360 px'te de TR/EN/FR/ES/IT/RO'da serbest.
- 11 px altında görünür yazı yok (390 px ana sayfa).
- Arapça başlık ve ürün adı artık tek biçim; yan yana düğme düzeni doğru.
- Panel görselleri tembel yükleniyor ve "Kaymayı durdur" düğmesi var; panel yüksekliği telefonda 560 px ile sınırlı.
- Başlıklara ve yapılandırılmış veriye dokunulmamış; önceki özgün başlık/açıklama kazanımı korunuyor.

## Puan: 18 Aralık → bugün
- 18 Aralık: 8,4.
- Bugün: **8,5 / 10** (+0,1).
- Gerekçe: Arapça Oshibori, rozet yazısı, hero görselleri, raf ömrü metni ve ürün adlandırma düzeldi; teknik sağlamlık korunuyor (taşma ve betik hatası sıfır). Ama 20 Aralık'ta eklenen 13 tam ekran panel masaüstü ve tabletta ürünü 15 ekran öteye itti (kullanıcının sorusu), aynı markalar açılış+panel+duvarda tekrarlıyor ve telefonda sayfa ≈600 px uzadı. ISO 14001:2026, Pantone 2027, çift `hl-icerik` ve Rumence terim hâlâ duruyor. Akış toparlanırsa puan 8,8 civarına çıkar.

## Tek cümlelik görüş
Teknik taraf temiz ve telefonda denge iyi; masaüstü ve tabletta 13 ekranlık panel akışını gereksiz uzatıyor ve aynı markaları tekrarlıyor, panelleri tek karusele indirip Ürünlerimiz'i yukarı almak (ISO/Pantone yılını doğrulamakla birlikte) sitenin en değerli son düzeltmesi olur.
