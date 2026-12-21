# Meridian Erişim — 6. tur denetimi (21 Aralık 2026)

## Kimiz

- Meridian Erişim, erişilebilirlik denetçisi. Klavyeyle gezen, ekran okuyucu (ekrandaki yazıyı sesli okuyan program) kullanan, ekranı büyüten, az gören ve telefonda parmakla dokunan ziyaretçinin gözünden bakıyoruz.
- Ölçtüğümüz yer: önizlemenin yerel kopyası (canlıyla aynı, 11 dil) ve kaynak dosyalar (`calisma/kaynak/sayfalar/`, `kaynak/stil/parca/`).
- Araçlar:
  - axe-core 4.10 (otomatik erişilebilirlik testi, WCAG 2.2 AA kuralları): 18 Aralık'taki 14 sayfa, telefon 390 px ve masaüstü 1366 px.
  - Playwright ile klavye yürüyüşü (Tab tuşuyla sayfanın sonuna kadar gidip her adımda seçili öğenin görünüp görünmediğini ölçme): TR ana sayfa 390 px, EN ana sayfa 1280 px, TR rulo ürün sayfası 390 px.
  - Ana sayfa bölüm ölçümü: TR, EN, AR × 390, 360, 768, 1280 px.
  - Müşteri panellerinde (20 Aralık'ta eklendi) kendiliğinden kayma, durdurma, fare tekerleği / dokunmatik yüzey / klavye testi ve piksel kontrast hesabı.
- Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/meridian/`
- Ölçüm betikleri ve ham çıktı: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/meridian/` (`axe6.txt`, `axe-sonuc6.json`, `akis.js`, `mp.js`, `mas.js`, `kon.js`, `eski.js`)
- Bulgu saymadıklarımız (önizlemeye özgü): github.io adresleri, önizleme kabuğunun ikinci "İçeriğe atla" bağlantısı, blog sayfalarında önizleme kabuğundan kaynaklanan `main` eksikliği (axe "landmark-one-main" ve "region").

## 18 Aralık'ta ne demiştik

- Puan: **8,8 / 10**. Görüş: "Site erişilebilirlik açısından yayına hazır; atölye videosuna durdurma düğmesi, alt bilgideki dil bağlantılarına aralık, çerez şeridi Tab sırasında öne alınmalı."
- Önemli bulgular:
  - Y1 (yüksek): Atölye kapak videosu 26 sn döngüyle durmadan dönüyor, durdurma düğmesi yok (WCAG 2.2.2, A düzeyi).
  - Y2 (orta): Masaüstü/tablette alt bilgideki "Diller" bağlantıları 19 px yüksek, aralık 2 px (WCAG 2.5.8).
  - Y3 / 2.7 (düşük): Çerez şeridi kaynakta öne alınmış ama açılışta sayfa sonuna taşınıyor; klavyeyle 68.–98. adımda ulaşılıyor.
  - Y4 (düşük, bilgi): Sıcak/soğuk kart kendiliğinden değişiyor; odak gelince durmuyor.
  - Küçük notlar: H1'in içinde slayt alt yazısı; durdur düğmesinde hem değişen ad hem "basılı" durumu; yabancı ana sayfalarda yardım satırındaki WhatsApp ve e-posta bağlantılarının üst üste binmesi (axe `target-size`); yabancı dilde telefon alanında ipucu yok.

## Bugün ne gördük (önce → sonra tablosu)

| Eski bulgu | 18 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| Y1 Atölye kapak videosu durdurulamıyor | 26 sn döngü, düğme yok | Köşede 32×32 px durdur/oynat düğmesi; video 3 turdan sonra son karede duruyor | **Düzeldi** | `ana-sayfa/`, `/en/`, `/ar/` 390 px: düğme "Animasyonu durdur" / "Pause animation" / "إيقاف الحركة مؤقتًا", Enter ile video duruyor (`paused=true`). Kaynak: `.hl-kapak-dur`, `tur>=3` durdurma. `tel390-atolye-dugme.png` |
| Y2 Alt bilgi "Diller" bağlantıları sık | 19 px yükseklik, axe masaüstünde 10–11 hata | 25 px yükseklik; axe masaüstünde `target-size` hatası 0 | **Düzeldi** | 768 ve 1366 px: "English 49×25, Deutsch 55×25" (commit 6a74092) |
| Y3 / 2.7 Çerez şeridi Tab sırasının sonunda | TR 68., EN 68.–98. adım | TR 68., EN 69. adım; şerit hâlâ `body`'nin son öğesi ("Yukarı çık" düğmesinden sonra) | **Duruyor** | `eski.js`: `cerezIndex 36/37`, `cerezPrev: hl-yukari` |
| Y4 Sıcak/soğuk kart kendiliğinden değişiyor | 6–9 sn'de bir, sınırsız | 5 sn'de bir, en çok 8 geçişten (~40 sn) sonra kendiliğinden duruyor; dokununca duruyor | **Kısmen (yeterli)** | Kaynak satır 296: `n<=8 … setInterval(…,5000)` |
| H1'de slayt alt yazısı | "…oshibori üreticisi Logolu rulo ıslak havlu" | Aynı | **Duruyor** | TR H1 okunuşu: "Logolu ıslak havlu, ıslak mendil ve oshibori üreticisi Logolu rulo ıslak havlu"; EN aynı yapı |
| Durdur düğmelerinde çift durum | Slayt düğmesi | Slayt, atölye ve "Kaymayı durdur" düğmelerinin üçü de hem adını değiştiriyor hem `aria-pressed` kullanıyor | **Duruyor** | Atölye: Enter sonrası "Animasyonu oynat, pressed=true" → ekran okuyucu "Animasyonu oynat, basılı" diyor |
| Yardım satırında WhatsApp / e-posta üst üste | axe EN, DE, RU telefonda `target-size` | Aynı | **Duruyor** | axe tel EN: ".hl-yardim > a … 236,9 × 18 px" (DE 273 × 18, RU 353,4 × 18) |
| Yabancı dilde telefon alanı ipucu | Alan isteğe bağlı, ipucu yok | Aynı (`type="tel"`, `autocomplete="tel"`) | **Kısmen** | Önemi düşük; alan zorunlu değil |
| Klavye odağı ve alt şerit | 1.200+ adımda örtülen öğe 0 | TR 390 (257 adım), EN 1280 (198 adım), TR rulo (116 adım): örtülen / çizgisi görünmeyen öğe 0 | **Düzeldi, korunuyor** | `tab.js` çıktısı |
| Kontrast (eski ölçümler) | axe 28 ölçümde 0 | Eski bölümlerde hâlâ 0; yeni hatalar yalnız müşteri panellerinde (aşağıda Y5) | **Korunuyor** | `axe6.txt` |

Kısa yorum: 18 Aralık'ta istediğimiz iki "küçük iş" (atölye videosu durdurma düğmesi ve dil bağlantılarının aralığı) tam ve 11 dilde yapılmış; klavye, odak ve eski kontrast düzeltmeleri bozulmamış. Ancak 20 Aralık'ta eklenen 13 müşteri paneli, siteye o gün kapattığımız türden yeni bir hareket sorunu, yeni kontrast hataları ve masaüstünde çok uzun bir sayfa getirdi.

## Yeni bulgular

**Y5 — Telefonda müşteri panelleri 3 saniyede bir kendiliğinden kayıyor; hemen üstündeki "Kaymayı durdur" düğmesi onları durdurmuyor, klavyeyle durdurmanın yolu yok (önem: yüksek)**
- Nerede: Ana sayfa, 11 dil, telefon (≤760 px). `ana-sayfa/`, `ana-sayfa/en/` 390 px.
- Ölçüm:
  - Kayma (yatay konum, 1,5 sn'de bir): 0 → 0 → 338 → 390 → 728 → 780 → 1131 → 1170 → 1521 px. 13. panelden sonra başa dönüp sürüyor (sınırsız döngü).
  - "Kaymayı durdur" düğmesi panellerin hemen 58 px üstünde (TR y=945, paneller y=1003). Tıklandıktan sonra 7 sn: konum 1560 → 2340, **durmadı**. Düğme yalnız bölümün en altındaki logo şeritlerini durduruyor (kaynak: `.hl-ref` üzerindeki `durdu` sınıfı; panel betiği yalnız kendi `dur` değişkenine bakıyor).
  - Paneller ancak kutuya parmakla dokununca/tekerlek çevrilince duruyor. Kutu klavyeyle seçilemiyor (`tabindex` yok, içinde seçilebilir öğe 0); axe telefonda 5 ana sayfada `scrollable-region-focusable` (ciddi) hatası veriyor. Klavye kullanıcısı paneller arasında ne gezebiliyor ne de kaymayı durdurabiliyor.
  - İyi tarafı: "hareketi azalt" açıkken kayma hiç yok (7 sn'de 0 → 0).
  - Ekran görüntüsü: `tel390-tr-ekran-844.png` (düğme panelin hemen üstünde, sanki onu yönetiyormuş gibi).
- Neden önemli: WCAG 2.2.2 (A düzeyi): 5 saniyeden uzun süren, kendiliğinden başlayan hareketin görünür bir durdurma yolu olmalı. Düğme yanlış şeyi durduruyor, bu da kullanıcıyı yanıltıyor. WCAG 2.1.1 (klavye): yana kaydırılan içerik klavyeyle de gezilebilmeli.
- Öneri: "Kaymayı durdur" düğmesi panelleri de durdursun (aynı tıklama panel betiğindeki `dur` değişkenini de açsın). Panel kutusuna `tabindex="0"`, `role="region"` ve "Müşteri panelleri, yana kaydırın" gibi bir ad verin (üretim adımları şeridinde yapılan gibi); odak kutuya gelince kayma dursun. Ya da kendiliğinden kaymayı birkaç turdan sonra bitirin (atölye videosundaki 3 tur kuralı gibi).

**Y6 — Panellerdeki küçük yazılar bazı renklerde okunmuyor (önem: orta)**
- Nerede: Ana sayfa müşteri panelleri, sol alttaki "REFERANSLARIMIZDAN / Marka · Sektör" yazısı ve sağ alttaki "01 / 13" sayacı.
- Ölçüm (telefonda yazı 17 px kalın, yani "büyük yazı" sayılmıyor; en az 4,5:1 gerekir):
  - Marka adı: Mandarin Oriental 2,92:1, Rixos 3,17:1, Petrol Ofisi 4,29:1 (EN'de Rixos 3,17, TotalEnergies 4,76).
  - Üstteki küçük "REFERANSLARIMIZDAN" (13 px, %75 saydam): Rixos 2,48, Mandarin 2,31, Petrol Ofisi 2,86, BOTAŞ 2,95, TotalEnergies 3,31, Garanti 3,77, Akbank 4,34, Sheraton 4,36:1.
  - axe masaüstünde TR'de 14, EN/DE/RU'da 13 `color-contrast` hatası (ör. "Rixos … 2,47", "Akbank sayaç 3,15", "Hilton sayaç 3,82"). Telefonda axe bunları görmüyor, çünkü paneller ekranın yanında saklı; piksel hesabıyla aynı sonuç çıktı (`kon.js`). `tel390-tr-panel-rixos.png`
- Neden önemli: WCAG 1.4.3 (AA). Az gören ziyaretçi müşterinin adını ve sektörünü okuyamıyor.
- Öneri: Logolara ve panel zeminine dokunmadan yalnız yazının altına hafif koyu bir geçiş (gölge şeridi) koyun ya da küçük yazının saydamlığını kaldırın (opacity .75 → 1). Sayaçtaki "/ 13" kısmı da tam opak olsun.

**Y7 — Masaüstü ve tablette 13 panel sayfanın yarısından fazlasını kaplıyor; tekerlek ve ok tuşları ele geçiriliyor (önem: orta)**
- Nerede: Ana sayfa, 11 dil, 761 px ve üstü.
- Ölçüm:
  - 1280×800: paneller 10.400 px (13 tam ekran), sayfa 19.345 px'in %54'ü. 768×1024 tablet: 13.312 px.
  - Sayfa betiği fare tekerleğini ve klavyedeki ↓, PageDown, Boşluk tuşlarını durdurup her harekette bir panel atlatıyor ("kaydırma ele geçirme"). Ölçüm: fare tekerleğiyle ürünlere 49 tık; dokunmatik yüzeyle (1 sn'lik sürekli kaydırma = 1 hareket) 14 hareket, normal sayfada ~10; PageDown ile 16 basış.
  - Bir hareketten sonra 260 ms beklemeden gelen tekerlek olayları yok sayılıyor; dokunmatik yüzeyde sayfa "takılıyor" hissi veriyor.
  - "Hareketi azalt" açıkken geçiş anlık (iyi).
- Neden önemli: Ekranı büyüten ve klavyeyle gezen ziyaretçi için 13 ekranlık, içinde tıklanacak hiçbir şey olmayan bir bölüm çok uzun. Tekerlek/ok tuşunun beklenmedik büyüklükte atlaması (her basışta 800 px) yön kaybettirir. Doğrudan bir WCAG ihlali değil ama kullanılabilirlik ve erişilebilirlik açısından ağır.
- Öneri: Masaüstünde de telefondaki gibi tek ekran yüksekliğinde, yana geçen bir kutu kullanın (önceki/sonraki düğmeleriyle, klavyeyle). Ya da panel sayısını masaüstünde 3–4'e indirin. Kaydırma ele geçirmeyi kaldırın.

**Y8 — Ekran okuyucuda her marka art arda 3–4 kez okunuyor (önem: düşük)**
- Nerede: Ana sayfa müşteri panelleri ve logo şeritleri.
- Ölçüm: Her panel `section` + `aria-label` olduğu için sayfaya 13 ayrı "bölge" (yer imi) ekleniyor; sayfadaki toplam bölge sayısı 23. Bir panelde ekran okuyucu sırayla "Marriott · Otel bölgesi", "Marriott logolu ıslak havlu paketi, görsel", "Referanslarımızdan", "Marriott · Otel" diyor; aynı marka logo şeridinde bir kez daha ("Marriott, görsel"). "Referanslarımızdan" kelimesi 13 kez okunuyor.
- Öneri: Panellerden `aria-label`'ı kaldırın (ya da `section` yerine `div` kullanın), küçük "Referanslarımızdan" yazısını ve tekrarlanan marka satırını `aria-hidden` yapın; görselin alt metni tek başına yeterli. Bölge listesinde 13 marka yerine tek "Referanslarımız" kalır.

**Y9 — "Kaymayı durdur" düğmesi, durdurduğu logo şeritlerinden masaüstünde ~10.400 px uzakta (önem: düşük)**
- Nerede: Ana sayfa, masaüstü/tablet. `mas1280-en-720.png`
- Ölçüm: Düğme ilk ekranın hemen altında (1280 px'te y≈935); durdurduğu logo şeritleri 13 panelden sonra (y≈11.400).
- Neden önemli: Düğmeyle kontrol ettiği şey arasında 13 ekran var; ziyaretçi düğmenin neyi durdurduğunu anlayamıyor (WCAG 3.3.2 / 2.4.6 ruhu: kontrol, etkilediği içeriğin yanında olmalı).
- Öneri: Y5'teki düzeltmeyle düğme panelleri de durdurursa sorun kendiliğinden çözülür; yoksa düğmeyi logo şeritlerinin hemen üstüne taşıyın.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçüm: TR, EN ve AR ana sayfa; 390×844, 360×740, 768×1024, 1280×800; çerez şeridi kapalı. "Ekran" = o cihazın bir ekran yüksekliği.

| Bölüm başlangıcı | 390 px TR | 360 px TR | 768 px TR (tablet) | 1280 px TR | 1280 px EN |
|---|---|---|---|---|---|
| Referanslarımız | 858 px (1,0 ekran) | 808 (1,1) | 1.006 (1,0) | 719 (0,9) | 719 (0,9) |
| bunun içinde 13 panel | 560 px (yana kayıyor) | 503 | **13.312** | **10.400** | **10.400** |
| Ürünlerimiz | **1.805 px (2,1 ekran)** | 1.698 (2,3) | **15.174 (14,8)** | **11.975 (15,0)** | **11.848 (14,8)** |
| İletişim | **6.768 px (8,0 ekran)** | 6.809 (9,2) | 22.345 (21,8) | **17.993 (22,5)** | 17.969 (22,5) |
| Sayfa toplamı | 8.333 px (9,9 ekran) | 8.392 (11,3) | 24.372 (23,8) | 19.345 (24,2) | 19.362 (24,2) |

(Arapça da aynı: 390 px'te ürünler 2,2 ekran, 1280 px'te 14,8 ekran.)

**(a) Abartılmış mı, üst üste mi, aynı şey tekrar mı?**
- Telefonda: Kısmen. Paneller yana kaydığı için dikeyde yalnız ~1 ekran yer kaplıyor; sorun uzunluk değil, kendiliğinden kayma (Y5). Ama ilk iki ekranda aynı içerik üç kez geliyor: açılıştaki kayan paketlerde Sheraton, Marriott, Swissôtel, Rixos; hemen arkasından panel 1–5'te Marriott, Hilton, Swissôtel, Akbank, Rixos; aynı bölümün sonunda logo şeridinde yine Marriott, Hilton, Swissôtel, Rixos, Sheraton. Erişilebilirlik ağacında her marka 3–4 kez geçiyor (Y8).
- Masaüstü ve tablette: **Evet, abartılı.** 13 panel 13 tam ekran (sayfanın %54'ü), içinde tıklanacak hiçbir şey yok, üstelik tekerlek ve ok tuşları ele geçiriliyor (Y7). Açılış (kayan mockuplar) → 13 dev panel → logo şeridi art arda geliyor; üç ayrı hareketli öğe (açılış slaytı, paneller, logo şeridi) ilk iki ekranda üst üste duruyor ve bunlar için iki ayrı "durdur" düğmesi var, biri yanlış şeyi durduruyor (Y5, Y9).

**(b) Ürünlere ve iletişime ulaşmak için kaydırma**
- Telefon 390 px: ürünler 1.805 px (2,1 ekran), iletişim 6.768 px (8,0 ekran). Kabul edilebilir.
- Masaüstü 1280 px: ürünler 11.975 px (**15 ekran**), iletişim 17.993 px (**22,5 ekran**). Tablet 768 px: ürünler 14,8 ekran.
- Klavyeyle (masaüstü): PageDown ile ürünlere 16 basış; ↓ okuyla 118 basış. Fare tekerleğiyle 49 tık.
- Not: Açılıştaki "Aşağı kaydır" oku zaten doğrudan `#urunler`e gidiyor; yani tasarımın kendisi de ziyaretçinin ilk ekrandan sonra ürünleri görmesini bekliyor.

**(c) Sıra önerisi**
- Önerim (yalnız sıra ve yoğunluk; renk, yazı tipi ve logolar aynı kalır):
  1. Açılış (değişmesin)
  2. **Ürünlerimiz** (bir basamak öne)
  3. **Referanslarımız: kısa hali** — masaüstünde de telefondaki gibi tek ekran yüksekliğinde yana geçen panel kutusu (ya da 3–4 panel) + logo şeridi; tek "durdur" düğmesi ikisini birden yönetsin
  4. Ücretsiz numune (Tasarım Atölyesi'nden önce; açılıştaki ikinci düğmenin vaadini hemen karşılar)
  5. Tasarım Atölyesi kutusu
  6. Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim (değişmesin)
- Ölçümle beklenen etki: Ürünlerimiz 1280 px'te 15. ekrandan ~0,9. ekrana iner (bugün referansların başladığı 719 px'e). Panel kutusu tek ekran (~800 px) olursa sayfa 19.345 px'ten ~9.700 px'e, yani ~24 ekrandan ~12 ekrana iner; iletişim ~22,5. ekrandan ~10. ekrana gelir. Telefonda ürünler 2,1 ekrandan ~1,0 ekrana iner; toplam uzunluk değişmez.
- Erişilebilirlik gerekçesi: Açılıştaki kayan mockuplarla müşteri panelleri arasına hareketsiz, tıklanabilir bir bölüm (Ürünlerimiz) girince iki hareketli bölüm art arda gelmez; dikkat dağınıklığı yaşayan ve ekranı büyüten ziyaretçi önce ne satıldığını görür, sonra kime satıldığını. Klavye kullanıcısı için de ürün kartları Tab sırasında öne gelir.
- "Böyle kalsın" diyebileceğim tek durum telefon: orada sıra kabul edilebilir; yine de Y5 (kayma durdurma) mutlaka düzeltilmeli.

**(d) Başka tekrarlar**
- Aynı markalar: açılış paketleri + 13 panel + logo şeridi (yukarıda). Görsel olarak üç ayrı biçimde aynı mesaj: "büyük markalar bizi seçti".
- Aynı yazı: "Referanslarımızdan" 13 kez (her panelde), ekran okuyucuda da 13 kez.
- Durdur düğmeleri: açılışta "Slaytı durdur", referanslarda "Kaymayı durdur", atölyede "Animasyonu durdur" — üç ayrı hareket, üç ayrı düğme; biri amacına uymuyor.
- İletişim düğmeleri (TR, telefon görünümü, görünür bağlantı sayısı): WhatsApp 6, telefon 3, e-posta 2, "Ücretsiz numune isteyin" 2, fiyat düğmesi 2 (+ alt şerit). EN: WhatsApp 6, e-posta 4. Bunlar bölümlere dağıldığı için yük değil, aksine iyi; ama alt şerit de açıkken ekranda aynı anda iki WhatsApp düğmesi görünebiliyor. Erişilebilirlik açısından sorun değil (adları aynı ve tutarlı).

## Güçlü yönler

- **Geçen turdaki iki işin ikisi de tam yapıldı:** Atölye videosu 11 dilde kendi dilinde adlı, klavyeyle çalışan durdur/oynat düğmesine kavuştu ve 3 turdan sonra kendiliğinden duruyor; dil bağlantıları 25 px oldu, axe'de dokunma hedefi hatası (masaüstü) 0.
- **Klavye ve odak örnek düzeyde kaldı:** 571 Tab adımında örtülen, ekran dışında kalan ya da odak çizgisi görünmeyen öğe 0. Alt şerit hâlâ odağı örtmüyor.
- **Eski bölümlerde otomatik testte temiz:** Kontrast, eksik ad, eksik alt metin ve ARIA hatası eski bölümlerde 0; yeni hataların hepsi yeni eklenen panellerden geliyor.
- **"Hareketi azalt" ayarına her yerde saygı:** Paneller kaymıyor, atölye videosu oynamıyor, açılış slaytı duruyor, masaüstü panel geçişi anlık.
- **Sıcak/soğuk kart artık 8 geçişten sonra kendiliğinden duruyor.**
- **Panel görsellerinin alt metinleri anlamlı ve her dilde kendi dilinde** ("Marriott logolu ıslak havlu paketi").

## Puan: 18 Aralık → bugün

- **18 Aralık: 8,8 / 10 → bugün: 8,4 / 10** (−0,4)
- Artıya yazılanlar: Y1 ve Y2 düzeldi; o gün "bunlar yapılırsa 9,3" demiştik ve ikisi de yapıldı.
- Neden düştü:
  - Yeni müşteri panelleri, atölye videosunda kapattığımız A düzeyi kuralı (2.2.2) başka bir yerde yeniden bozuyor; üstelik yanındaki durdur düğmesi yanıltıcı ve klavyeyle hiçbir yol yok (Y5).
  - Panellerde 8–14 yeni kontrast hatası (Y6).
  - Masaüstünde 13 ekranlık bölüm ve kaydırma ele geçirme (Y7).
  - Çerez şeridinin Tab sırası, H1'deki slayt alt yazısı, çift durumlu düğmeler ve yardım satırındaki çakışma 18 Aralık'tan beri duruyor.
- Y5 ve Y6 düzelirse (birkaç satırlık iş) puan 9,2'ye; Y7 de çözülürse 9,4'e çıkar.

## Tek cümlelik görüş

Geçen turdaki erişilebilirlik işleri eksiksiz kapandı, ama yeni eklenen 13 müşteri paneli telefonda durdurulamayan bir kayma, okunmayan küçük yazılar ve masaüstünde 13 ekranlık bir uzunluk getirdi; panelleri ürünlerin arkasına alıp tek ekranlık bir kutuya indirmek ve "Kaymayı durdur" düğmesini panellere de bağlamak hem erişilebilirliği hem akışı düzeltir.
