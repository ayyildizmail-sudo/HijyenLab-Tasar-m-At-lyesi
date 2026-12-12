# 4 · Ulaşılabilirlik (WCAG 2.2 AA) ve firmaya ulaşma kolaylığı

Toplantı: 10 firmanın erişilebilirlik ve kullanılabilirlik uzmanları · 12.12.2026
İncelenen: yerel önizleme kopyası (wt-pages, son commit "Ürünler açılır menüsü ve Blog") ve teslim paketi (`calisma/teslim/`).
Ölçüm araçları: axe-core 4.10.2 (14 sayfa × telefon 390 px ve masaüstü 1366 px), Playwright ile klavye (Tab) yürüyüşleri, piksel ölçümüyle kontrast, 320 px yeniden akış ve metin aralığı testleri, teslim dosyalarının tamamında (319 HTML) alt metin taraması.
İşaretler: **doğrulandı** = ölçtük ya da gördük. **Şüphe** = tahmin; canlıda ya da deneme sitesinde kontrol edilmeli.
Önizleme kabuğu (üst menü taklidi, github.io adresleri) canlıda olmayacağı için bulgu sayılmadı. Yalnız yeni "Ürünler" menüsü için canlıdaki karşılığına (The7 menüsü) bakıldı.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Telefonda alttaki sabit şerit, klavyeyle seçilen öğeyi örtüyor (doğrulandı).**
   - Ana sayfada "Bize yazın →" bağlantısı seçildiğinde tamamen şeridin altında kalıyor. Bağlantı 797–844 px arasında, şerit 776–844 px arasında.
   - SSS'nin son sorusu da yarı yarıya örtülüyor.
   - Şeridin kendi düğmeleri ("Logonuzla fiyat alın", "Hızlı iletişim") ise seçildikleri anda ekranın dışında: 868 px'te, ekran 844 px.
   - Bu durum, ekranını büyüterek kullanan masaüstü ziyaretçide de aynı biçimde oluşur.
   - WCAG 2.4.11 ve 2.4.7 kurallarına aykırı.
2. **Erişilebilir adlar, ekranda yazanı saklıyor; 11 dilin hepsinde (doğrulandı).**
   - Ürün kartlarındaki "İncele →" bağlantısının ekran okuyucudaki adı "Ürün sayfası – Rulo ıslak havlu". Bu adda "İncele" kelimesi geçmiyor, bu yüzden sesli komutla "İncele'ye tıkla" demek çalışmıyor.
   - Hızlı iletişim panelinde telefon numarası "Telefonla arayın" diye okunuyor, numaranın kendisi okunmuyor. Yabancı dillerde e-posta adresi yalnız "E-mail" diye okunuyor.
   - Gizlilik penceresinin adı "Kapat" (EN "Close", DE "Schließen"…). Ekran okuyucu "Kapat iletişim kutusu" diyor.
3. **Telefondaki yatay kaydırmalı şeritler klavyeyle ve göze zor bulunuyor (doğrulandı).**
   - Şeritler: "Tasarımdan pakete" adımları, Pantone yıllar ve Belgeler.
   - axe bunları 5 dilin hepsinde telefonda "ciddi" hata olarak işaretledi. Safari'de klavyeyle kaydırılamıyorlar, adları da yok.
   - Pantone şeridi 2026 ve 2027'yi öne alıyor; 2021–2025 sola gizleniyor ve bunu gösteren bir işaret yok.
4. **Telefonda firmanın adresi hiçbir sayfada görünmüyor (doğrulandı).**
   - Alt bilgideki iletişim sütunu telefonda tamamen gizli: telefon, e-posta ve adres.
   - Türkçe iletişim kartlarında telefonda yalnız "Telefon" ve "E-posta" etiketleri var, numara ya da adres yazmıyor.
   - Yabancı dillerde telefonda hiçbir yerde telefon numarası görünmüyor.
   - Masaüstünde adres görünüyor ama haritaya bağlı değil.
5. **Yeni "Ürünler" menüsü canlıda klavyeyle denenmeden yayına çıkmamalı (şüphe ve doğrulandı).**
   - Önizlemedeki menü Enter ile açılıyor. Ama Esc ile ve dışarı tıklayınca kapanmıyor; Tab ile menüden çıkınca da açık kalıyor (doğrulandı, önizleme).
   - Canlıdaki menüyü The7 kuracak. MENU_LISTESI.txt üst öğe için "#" adresine izin veriyor. "#" bağlantısı ekran okuyucuda boş bir bağlantı gibi okunur; klavye ve dokunmatik davranışı da temaya bağlıdır (şüphe).

**İyi haberler (doğrulandı):**
- 319 teslim dosyasındaki 2.089 görselin hepsinde alt etiketi var. Alt metinler her dilin kendi dilinde yazılmış; 516 görsel bilerek boş bırakılmış süs görseli.
- Masaüstünde axe ciddi hata bulmadı.
- Ölçülebilen metinlerin kontrastı AA'yı geçiyor (en düşük 4,85:1). Tek istisna aşağıda.
- "Hareketi azalt" ayarı tam uygulanıyor: slayt, logo kayması ve animasyonlar duruyor. Slayt ve kayma için durdurma düğmeleri var.
- Form alanlarının etiketleri var. Otomatik doldurma (ad, telefon, e-posta) doğru.
- Atölye çerçevesinin başlığı 11 dilde var. Atölyenin içinde de dil ve yön doğru; Arapça sağdan sola.
- 320 px genişlikte ve artırılmış metin aralığında yatay taşma ya da kırpılma yok.
- Gizlilik penceresi ve hızlı iletişim paneli klavyeyle doğru çalışıyor: odak içeri giriyor, Esc kapatıyor, odak geri dönüyor.

---

## 2. Ortak görüşler

**2.1 Sabit alt şerit odağı örtüyor**
- Nerede: Tüm sayfalarda, telefon genişliğinde (≤ 860 px). Ana sayfada "Bize yazın →" ve SSS'nin son sorusu; ürün sayfasında SSS'nin ilk sorusu; şeridin kendi iki düğmesi.
- Sorun: Klavyeyle gezen ya da ekranı büyüten ziyaretçi, seçili öğeyi göremiyor. Sayfanın sonunda şerit aşağı kayıp gizleniyor ama düğmeleri hâlâ Tab ile seçilebiliyor; seçilen düğme ekranın dışında kalıyor. Görüntü: `ajans-erisim/ortu-37.png`.
- Öneri:
  - Kaydırma payını (`scroll-padding-bottom`) şerit görünürken her zaman şerit yüksekliği kadar (≈ 90 px) tutun. Şu an bu ayar koşula bağlı ve ölçümde "auto" çıktı.
  - Şerit gizlenince düğmelerini Tab sırasından çıkarın (`inert`), ya da düğme seçilince şeridi geri gösterin.
- Öncelik: **yayın öncesi şart**
- Tahmini iş: küçük

**2.2 Erişilebilir adlar ekrandaki yazıyla uyuşmuyor**
- Nerede: 11 dilin ana sayfaları ve tüm sayfalardaki hızlı iletişim paneli. Hızlı iletişim paneli 308 dosyada var.
- Sorun:
  - Ürün kartlarında "İncele →", "Details →" ve diğer dillerdeki karşılıklarının adı "Ürün sayfası – …". Sesli komutla kullanan ziyaretçi bağlantıyı bulamıyor (WCAG 2.5.3).
  - Hızlı iletişim panelinde Türkçede numara, yabancı dillerde e-posta adresi ekran okuyucuya hiç okunmuyor.
  - Gizlilik penceresinin adı "Kapat" (4.1.2).
- Öneri:
  - "İncele: Rulo ıslak havlu" gibi, ekrandaki kelimeyle başlayan bir ad verin.
  - Panelde "Telefonla arayın: 0542 569 98 69" yazın ya da `aria-label`'ı tamamen kaldırın.
  - Pencerenin adı "KVKK Aydınlatma Metni" ve dillerdeki karşılığı olsun; adı içindeki başlığa bağlayın.
- Öncelik: **yayın öncesi şart**
- Tahmini iş: küçük (yalnız metin, 11 dil)

**2.3 Telefondaki yatay şeritler**
- Nerede: Ana sayfa, 11 dil, telefon genişliği. Üç şerit: "Tasarımdan pakete" adımları (`.hl-hat`), Pantone yıllar (`.yr-iz`) ve Belgeler (`.hl-belgeler`). Ayrıca alt bilgi menüsü.
- Sorun:
  - Şeritlerin içinde seçilebilir öğe yok. Chrome bunları kendisi seçilebilir yapıyor, Safari yapmıyor; iPhone'a klavye bağlayan ya da Safari'de ekranı büyüten ziyaretçi içeriği kaydıramıyor.
  - Şeritlerin adı yok; ekran okuyucu yalnız "liste" diyor.
  - Kaydırma çubukları gizlenmiş, ok ya da nokta işareti de yok. Ürün kartlarında ikinci kart %42, adımlarda %56 görünüyor; bu yeterli bir ipucu. Belgelerde ise kenarlarda yalnız %3'lük şerit kalıyor, Pantone'de sola doğru hiçbir ipucu yok.
  - Pantone kartlarının ekrandaki sırası, ekran okuyucunun okuduğu sıradan farklı.
  - Alt bilgi menüsünde "Belgeler" bağlantısı seçildiğinde ekranın dışında kalıyor.
- Öneri:
  - Her şeride `tabindex="0"`, `role="region"` ve "Üretim adımları, yana kaydırın" gibi bir ad verin.
  - Kenarlara yumuşak bir solma ya da küçük "→" ipucu ekleyin.
  - Pantone şeridini en sondan başlatmak yerine baştan başlatın ve sırayı yeniden düzenlemeyin.
  - Alt bilgi menüsünü telefonda iki satıra sarın.
- Öncelik: **yayın öncesi şart** (ilk üç madde) / **30 gün** (görsel ipucu)
- Tahmini iş: küçük

**2.4 Telefonda firmaya ulaşma bilgisi eksik**
- Nerede: Tüm sayfalar, telefon genişliği.
- Ölçüm (doğrulandı; görünen / toplam):

  | Sayfa | Adres | Numara | E-posta |
  |---|---|---|---|
  | TR ana sayfa | 0/2 | 1/4 | 0/2 |
  | EN ve DE ana sayfa | 0/2 | 0/1 | 3/6 |
  | TR ürün sayfası | 0/0 | 0/1 | 0/0 |
  | EN ürün sayfası | 0/0 | 0/0 | 0/1 |

- Sorun:
  - Alt bilgideki iletişim sütunu (`.hl-alt-k`) telefonda tamamen gizli.
  - İletişim kartlarında telefonda yalnız etiketler var.
  - B2B alıcısı, özellikle yurt dışındaki otel satın alma yöneticisi, "gerçek bir fabrika mı?" sorusunun cevabını telefonda göremiyor.
  - Tıklayınca arama çalışıyor: Türkçe sayfalarda `tel:` bağlantısı var, kısayol olarak "Hemen arayın" ilk ekranda.
- Öneri:
  - Alt bilgide telefonda en az numara (+90 542 569 98 69), e-posta ve adres tek satırlık metin olarak görünsün.
  - TR kartlarının altına numarayı ve e-postayı küçük yazıyla ekleyin.
  - Adres masaüstünde de bir harita aramasına bağlansın (Google İşletme Profili beklenmeden düz bir harita araması olabilir).
- Öncelik: **30 gün** (alt bilgi), **ileride** (harita)
- Tahmini iş: küçük

**2.5 "Ürünler" açılır menüsü (canlıdaki The7 menüsü)**
- Nerede: Üst menü, 11 dil. MENU_LISTESI.txt ve talimatın 4.5 adımı.
- Sorun:
  - Önizlemede menü açık kalıyor; Esc ile ya da dışarı tıklayınca kapanmıyor (doğrulandı). Görüntü: `ajans-erisim/menu-urunler-acik.png`.
  - Canlıda üst öğe "#" olursa, ekran okuyucuda hiçbir yere gitmeyen bir bağlantı olur. Telefonda ilk dokunuş menüyü açmazsa ziyaretçi ürünlere ulaşamaz (şüphe).
- Öneri:
  - MENU_LISTESI'nde yalnız "/#urunler" seçeneği kalsın, "#" seçeneği çıkarılsın.
  - Talimatın 4.5 adımındaki "Deneme" satırına şunu ekleyin: "Klavyeyle Tab → Enter: alt menü açılmalı, Esc kapatmalı; telefonda ilk dokunuş alt menüyü açmalı."
  - The7'de alt menü "tıklayınca aç" ayarı kontrol edilmeli.
- Öncelik: **yayın öncesi şart** (deneme sitesinde 5 dakikalık test)
- Tahmini iş: küçük

**2.6 Tek kontrast hatası**
- Nerede: Ana sayfa, "Kullanıldıktan sonra da değerli" kutusundaki "Ambalaj" ve "Havlu" küçük başlıkları. 11 dil, telefon ve masaüstü.
- Sorun: Açık camgöbeği yazı, yarı saydam mavi kart üstünde 3,8–4,0:1 oranında. 14 px kalın yazı için en az 4,5:1 gerekiyor. Görüntü: `ajans-erisim/cevre-tel.png`.
- Öneri: Yazıyı beyaz yapın ya da kart zeminini koyulaştırın.
- Öncelik: **30 gün**
- Tahmini iş: küçük

**2.7 Çerez şeridi Tab sırasında en sonda**
- Nerede: Ana sayfalar (çerez kodu canlıda tüm siteye eklentiyle gelir).
- Sorun:
  - Klavye kullanıcısı şeride telefonda 55. Tab'da, masaüstünde 70'ten sonra ulaşıyor. Bu sırada şerit ekranın altını kapatıyor: telefonda 88 px, masaüstünde 182 px.
  - Önizlemede ürün ve blog sayfalarında şerit görünmüyor. Canlıda eklenti her sayfaya koyacak; talimattaki 4.2 göz kontrolü bunu yakalar.
- Öneri: Şeridi sayfa kodunun başına alın ya da göründüğünde "İçeriğe atla"dan hemen sonra gelsin. Odağı şeride zorla taşımayın.
- Öncelik: **30 gün**
- Tahmini iş: küçük

**2.8 Odak görünürlüğü tarayıcıya bırakılmış**
- Nerede: Bağlantıların çoğu: üst menü, kartlar, alt bilgi.
- Sorun:
  - Yalnız bazı düğmelerin kendi odak çizgisi var: SSS, çerez, atölye başlat, hızlı iletişim.
  - Geri kalanlar tarayıcının varsayılan çizgisini kullanıyor. Chrome'da iki renkli halka görünüyor (doğrulandı, `odak-birlesik.png`).
  - Safari'nin mavi halkası lacivert alt bilgi ve mavi kahraman alanında zor seçilir (şüphe).
- Öneri: Tüm siteye tek bir `:focus-visible` kuralı (3 px açık mavi ve beyaz çift halka) ekleyin.
- Öncelik: **30 gün**
- Tahmini iş: küçük

---

## 3. Farklı düşünenler

- **Mavi Kare Medya:**
  - Telefonda klavye kullanan neredeyse yok. 2.1 maddesi (şerit odağı örtüyor) 30 güne kalabilir.
  - **Sentinel QA** ve **Orbit UX** karşı çıktı. Aynı düzen, ekranı %200–400 büyüten masaüstü ziyaretçisinde de oluşuyor ve WCAG AA'nın açık bir maddesi. Düzeltmesi bir CSS satırı. Çoğunluk "yayın öncesi" dedi.
- **Pera Social:**
  - Yurt dışı sayfalarda telefon numarasını öne çıkarmak, WhatsApp dönüşümünü bölebilir. Numara alt bilgide kalsın, kart olarak eklenmesin.
  - **Atlas Creative** karşı görüşte: Uluslararası B2B'de satın almacı önce adres ve sabit iletişim arar; en azından alt bilgide görünmeli.
  - Uzlaşma: telefonda alt bilgide görünür metin; WhatsApp ana düğme olarak kalsın.
- **Nebula Web Engineering:** Şeritlere ok düğmeleri için ek JavaScript istemiyor; yalnız CSS ile kenar solması yeterli. **Orbit UX** ok düğmelerini A/B test etmek istiyor. Karar ileriye bırakıldı.
- **Kuzey Dijital:** Üretim adımlarının telefonda yatay şerit olması marka hikâyesini parçalıyor; dikey liste daha iyi okunur. Diğerleri: tasarım kararı, ulaşılabilirlik zorunluluğu değil.
- **Lighthouse Social Group:** Adresin telefonda hiç görünmemesini en ciddi güven sorunu sayıyor ve yayın öncesine almak istiyor. Çoğunluk 30 gün dedi, çünkü ana sayfada WhatsApp, telefon ve e-posta kanalları zaten tek dokunuşla çalışıyor.

---

## 4. Firma firma kısa notlar

**Kuzey Dijital (marka hikâyesi)**
- H1'in içinde slayt alt yazısı da var: "…oshibori üreticisi Logolu rulo ıslak havlu". Ekran okuyucu başlığı iki kez "logolu" diye okuyor. Alt yazı H1'in dışına alınabilir (ileride).
- Referans logoları `role="img"` ve marka adıyla etiketlenmiş; marka güveni ekran okuyucuya da ulaşıyor (doğrulandı).

**Pera Social (performans, dönüşüm)**
- Hızlı iletişim paneli iyi kurulmuş: `aria-expanded`, Esc ve odak geri dönüşü var. Yalnız etiketler numarayı ve adresi saklıyor (2.2).
- Form boş gönderilince odak ilk hatalı alana gidiyor. Hata, tarayıcının balonuyla gösteriliyor (doğrulandı). AA için yeterli ama balon birkaç saniyede kayboluyor; alanın altında kalıcı kırmızı satır daha çok form tamamlatır (ileride).

**Atlas Creative Network (uluslararası B2B)**
- Yabancı dil ana sayfalarında telefonda telefon numarası 0/1; e-posta 3 yerde görünüyor (doğrulandı).
- Arapça sayfada numara yön işaretleriyle doğru sarılmış (⁦+90 542…⁩). Sağdan sola düzende bozulmuyor (doğrulandı).

**Mavi Kare Medya (görsel içerik)**
- 2.089 görselin hiçbirinde alt etiketi eksik değil. Blog kapak görselleri bilerek boş bırakılmış; hemen altında aynı konuyu anlatan başlık olduğu için kabul edilebilir.
- "Otellerde" ve "Kafe ve restoranlarda" etiketleri fotoğraf üstünde, ortanca oran 8,6:1. En açık piksel noktasında 3,3'e düşüyor ama koyu etiket zemini bunu taşıyor (doğrulandı, sınırda).

**Lighthouse Social Group (güven)**
- Adres yalnız masaüstünde görünüyor (2/2). Telefonda 0/2 (doğrulandı).
- Gizlilik penceresinin adı "Kapat". KVKK metnini arayan ekran okuyucu kullanıcısı pencereyi "Kapat" diye duyuyor (doğrulandı).

**Kod Atölyesi Yazılım (WordPress)**
- "İçeriğe atla" bağlantısı, içerikteki betikle sayfanın en başına taşınıyor. The7'nin de kendi "skip" bağlantısı varsa canlıda iki tane olabilir (şüphe). Deneme sitesinde ilk Tab'a bakılmalı.
- Blog önizlemesinde `main` bölgesi oluşmuyor. Sebep, önizleme kabuğunun ikinci "atla" bağlantısı. Canlıda betik içerik kabına `role="main"` veriyor; yine de deneme sitesinde axe ile bir kez bakılmalı (şüphe).

**Nebula Web Engineering (performans)**
- "Hareketi azalt" açıkken çalışan animasyon sayısı 0, kapalıyken 12'den fazla (doğrulandı). Ek iş gerekmiyor.
- 320 px'te ve WCAG metin aralığı testinde taşma yok; ürün ve blog sayfaları temiz (doğrulandı).

**Orbit UX Lab (kullanılabilirlik)**
- Telefonda dokunma hedeflerinin hepsi 24 px'in üstünde, ana düğmeler 44–50 px (doğrulandı).
- Yabancı ana sayfalarda "WhatsApp'tan gönderin" ve e-posta bağlantılarının tıklama alanları üst üste biniyor (axe target-size; EN, DE ve RU'da 1'er yer). Aralarına 4–6 px boşluk yeter (30 gün, küçük).

**Polyglot Web Solutions (çok dil)**
- `lang` ve `dir` her sayfada doğru. Dil menüsündeki her dil adı kendi `lang` etiketini taşıyor. Atölye çerçevesinin içi de doğru dilde (doğrulandı).
- Yabancı dillerdeki TÜBİTAK BİLGEM paketinin alt metninde marka adı yok, Türkçede var. Bilinçli bir karar olabilir (şüphe); değilse eklenmeli.
- Türkçe sayfadaki dil öneri şeridinin kapatma düğmesi "Close" diye etiketli. Şerit yabancı tarayıcıya çıktığı için anlaşılır, ama düğmeye `lang="en"` verilmeli (ileride).

**Sentinel QA & Launch (yayın kontrolü)**
- Masaüstünde 14 sayfada axe ciddi hatası 0. Telefonda yalnız 5 ana sayfada şerit hatası (3 adet) ve 3 sayfada dokunma alanı uyarısı var (doğrulandı, `axe-sonuc.json`).
- Durdur düğmeleri hem `aria-pressed` hem değişen ad kullanıyor. Ekran okuyucu "Slaytı başlat, basılı" diyor, bu kafa karıştırır; ikisinden biri seçilmeli (ileride).
- Yayın öncesi kontrol listesine şu satırı ekleyin: "Deneme sitesinde telefonda ve masaüstünde Tab ile baştan sona gezin: Ürünler menüsü, çerez şeridi, form, hızlı iletişim."

---

## 5. "Yayına hazır mı?" kararı

**ŞARTLI.**

Temel yapı iyi: alt metin, dil, yön, kontrast, hareket ayarı, form etiketleri ve masaüstünde klavye. Yayından önce şu dört küçük iş yapılmalı:

1. Sabit alt şerit odağı örtmesin, gizliyken düğmeleri seçilemesin (2.1).
2. "İncele" kartları, hızlı iletişim etiketleri ve gizlilik penceresinin adı düzeltilsin, 11 dilde (2.2).
3. Telefondaki üç yatay şeride ad ve klavye erişimi verilsin; Pantone şeridi baştan başlasın (2.3).
4. Canlıdaki The7 "Ürünler" menüsü deneme sitesinde klavyeyle ve telefonla denensin; üst öğe "#" değil "/#urunler" olsun (2.5).

Kalanlar ilk 30 günde yapılabilir: telefonda adres ve numara, kontrast, çerez sırası, ortak odak stili.

---

### Çıktılar
Scratchpad klasörü: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-erisim/`

- axe sonuçları: `axe.txt`, `axe-sonuc.json`, `kontrast.txt`
- Tab yürüyüşleri: `tab-tel-kabul.txt`, `tab-tel-cerezli.txt`, `tab-mas-kabul.txt`, `tab-tel-rulo.txt`
- Görüntüler:
  - şerit odağı örtüyor: `ortu-37.png`
  - yatay şeritler: `seritler-birlesik.png`
  - kontrast hatası: `cevre-tel.png`
  - Ürünler menüsü: `menu-urunler-acik.png`
  - telefonda alt bilgi: `footer-tel-ana-sayfa_.png`
  - hızlı iletişim paneli: `yz-*.png`
  - odak çizgileri: `odak-birlesik.png`
- Betikler: `axe.js`, `tab.js`, `tab2.js`, `serit.js`, `lin.js`, `menu.js`, `adres.js`, `piksel.js`, `reflow.js`, `hare.js`, `dlg.js`
