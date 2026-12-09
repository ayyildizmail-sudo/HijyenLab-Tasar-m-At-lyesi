# Çapraz denetim: Maison Pixel, Atlas Dijital'in raporunu inceledi

**İnceleyen:** Maison Pixel (Paris, marka tasarımı ve görsel hikâye)
**İncelenen:** Atlas Dijital, `calisma/reports/denetim/01-atlas/firma-raporu.md`
**Tarih:** 9 Aralık 2026

## Kısa sonuç

Atlas'ın raporu genel olarak sağlam ve kanıta dayalı. 31 bulgunun 31'ini de dosyalardan ve ekran görüntülerinden tek tek kontrol ettik.

- **Katılıyoruz:** 19 bulgu
- **Kısmen katılıyoruz:** 12 bulgu. Bunların bir kısmında önem fazla yüksek verilmiş, bir kısmında bilinçli bir karar hata gibi yazılmış ya da kanıtın bir parçası yanlış okunmuş.
- **Katılmıyoruz:** Yok.

Atlas'ın atladığı ve bizim önemli bulduğumuz 6 konu en altta "Eksik bulgular" bölümünde. Bunların en önemlisi Fransızca rulo sayfasındaki eğik yazı hatası: sayfa baştan sona eğik görünüyor ve aynı hata WordPress'e gidecek teslim dosyasında da var.

Kontrol için kullandığımız ekran görüntüleri:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/01-atlas/` (Atlas'ınkiler) ve `.../denetim-ss/03-maison/` (bizimkiler).

---

## Bulgu bulgu kararlarımız

| No | Atlas'ın başlığı | Kararımız | Önem (bizim önerimiz) |
|---|---|---|---|
| 01 | Telefonda ilk ekranı dil şeridi ve çerez penceresi kapatıyor | Kısmen | Orta |
| 02 | Ürün sayfası düğmeleri ana sayfaya gidiyor, ürün bilgisi kayboluyor | Kısmen | Orta |
| 03 | 308 sayfanın paylaşım görseli tanımlı değil | Kısmen | Orta |
| 04 | 10 yabancı ana sayfa aynı İngilizce paylaşım kartını kullanıyor | Katılıyorum | Orta |
| 05 | Kanıtı olmayan "en iyi" iddiası | Kısmen | Orta |
| 06 | Hakkımızda / fabrika sayfası yok | Katılıyorum | Orta |
| 07 | Ürün sayfası üst görseli yalnız ambalaj çizimi | Katılıyorum | Orta |
| 08 | Ölçü kutucukları düğme gibi ama tıklanmıyor | Katılıyorum | Düşük |
| 09 | Tasarım atölyesinin görsel kimliği ana siteden kopuk | Katılıyorum | Orta |
| 10 | Blog görselleri çok tekrar ediyor | Katılıyorum | Düşük |
| 11 | Blog listesi masaüstünde dar, kart görselleri tutarsız | Katılıyorum | Düşük |
| 12 | Özellik kartlarında emoji ikon | Katılıyorum | Düşük |
| 13 | Tablet (820 px) hero düzeni dağınık | Kısmen | Düşük |
| 14 | Ölçü kutuları telefonda 3+1 kırılıyor | Katılıyorum | Düşük |
| 15 | Paylaşım kartında "Oshibori" büyük harf | Katılıyorum | Düşük |
| 16 | Arapçada "Oshibori" Latin harfle, yüzde işareti tutarsız | Kısmen | Düşük |
| 17 | İspanyolca sıfat uyumu hatası | Kısmen | Düşük |
| 18 | Product şemasında offers/review/aggregateRating yok | Katılıyorum | Orta |
| 19 | Üst menüde ürün sayfaları ve Blog yok | Katılıyorum | Orta |
| 20 | 231 yazının tarihi aynı, yazar kurum | Kısmen | Düşük |
| 21 | TR başlıklarda marka eki tutarsız, açıklamalar uzun | Katılıyorum | Düşük |
| 22 | Ana sayfa HTML'i ağır, mobil LCP 3,3 sn | Kısmen | Düşük |
| 23 | Hero pasif sekmelerinin kontrastı yetersiz | Katılıyorum | Orta |
| 24 | Pantone yıl etiketlerinin kontrastı düşük | Katılıyorum | Düşük |
| 25 | Küçük dokunma hedefleri | Katılıyorum | Düşük |
| 26 | "İçeriğe atla" bağlantısı ve main bölgesi yok | Kısmen | Düşük |
| 27 | Ürün sayfası WhatsApp hazır mesajı genel | Katılıyorum | Orta |
| 28 | GA4 önemli etkinlik listesi eksik | Katılıyorum | Düşük |
| 29 | "Free samples" rozeti kargonun müşteriye ait olduğunu söylemiyor | Kısmen | Düşük |
| 30 | LinkedIn bağlantısı yok | Katılıyorum | Orta |
| 31 | Ürün sayfası ilk görselleri WebP ve standart dışı oranda | Kısmen | Düşük |

### Gerekçeler

**01 · Dil şeridi ve çerez paneli (kısmen, orta).** Çerez panelinin telefonda "Hemen arayın" ve "WhatsApp" kutularının üstüne bindiğini `01-atlas/ana-sayfa-m.png`'de biz de gördük; bu doğru. Ama dil şeridi her ziyaretçiye çıkmıyor: sayfa kodu tarayıcı dilini okuyor (`navigator.languages`) ve şeridi yalnız tarayıcısı Türkçe olmayan ziyaretçiye gösteriyor. Ekran görüntüsü İngilizce tarayıcıyla alınmış. Telefonu Türkçe olan bir otelci bu şeridi görmez. Çerez paneli de yalnız ilk girişte bir kez çıkıyor. Bu yüzden "yüksek" değil "orta" diyoruz. Çerez panelini telefonda daha alçak yapma önerisine katılıyoruz.

**02 · Ürün sayfası düğmeleri (kısmen, orta).** Düğmeler gerçekten `ana-sayfa/en/#hl-atolye-uygulama` ve `#ucretsiz-numune` adresine gidiyor, ürün bilgisi taşınmıyor (`sayfa/en/roll-wet-towels/index.html`). Ancak formun sade olması ve ürün seçiminin kaldırılması bilinçli bir karar. Forma alan eklemeden yapılabilecek iş şu: ürün adı WhatsApp mesajına ve atölyenin açılış ürününe arka planda taşınsın. Ziyaretçinin dolduracağı bir şey artmamalı. Bu yüzden önemi orta.

**03 · 308 sayfanın paylaşım görseli (kısmen, orta).** Doğruladık: kurulum paketindeki `veri/sayfalar.json`'da 319 kaydın yalnız 11 ana sayfasında `paylasim` alanı dolu (66 ürün, 11 blog ana sayfası, 231 yazı boş). `hijyenlab-kurulum.php` içindeki `hlk_yoast_yaz` görseli yalnız bu alan doluysa yazıyor. Yalnız bu, paylaşımda hiç görsel çıkmayacağı anlamına gelmiyor: Yoast böyle durumlarda sayfadaki ilk görseli kullanır. Sonuç kontrol dışı oluyor ama boş kalmıyor. Ürün sayfaları için 6 kart (önce TR/EN) yapılmasına katılıyoruz, blog için dil başına tek şablon kart yeterli. Önem orta.

**04 · Yabancı ana sayfalarda İngilizce kart (katılıyorum, orta).** `sayfalar.json`'da 10 yabancı ana sayfanın hepsinde `hijyenlab-paylasim-1200x630-en.jpg` var. Kendi raporumuzda da aynı tespiti yaptık. Bir Fransız otelci bağlantıyı WhatsApp'ta paylaştığında İngilizce kart görüyor.

**05 · "En iyi" iddiası (kısmen, orta).** TR numune başlığı gerçekten "Türkiye'nin en iyi ıslak havlusunu…" (`ana-sayfa/index.html`, `hl-nm-baslik`) ve hero metni "Sağlıklı, hijyenik çözümler." ile başlıyor. Bu ikisinin zayıf olduğuna katılıyoruz. Ama hero başlığı "En iyilerin tercihi" Sheraton ve Swissôtel ambalajlı görselle desteklendiği için orada iddia boşta kalmıyor. Sorun yalnız numune başlığındaki kanıtsız "en iyi" sözü ve genel slogan. Öneri olarak markaları başlığa yazmak yerine "büyük otellerin tercih ettiği" gibi bir ifade daha esnek olur. Görsel zaten markaları gösteriyor.

**06 · Hakkımızda sayfası (katılıyorum, orta).** Menüde ve footer'da hakkımızda ya da fabrika bağlantısı yok. Ana sayfada "kendi tesisimizde üretiyoruz" yazıyor ama bunu gösteren bir fotoğraf ya da rakam yok. Bizim gözümüzde bu marka hikâyesinin en büyük boşluğu. Sayfada 3D çizim değil, üretim hattından gerçek fotoğraflar kullanılmalı.

**07 · Ürün sayfası üst görseli (katılıyorum, orta).** `01-atlas/sayfa_en_roll-wet-towels-d.png` ve `sayfa_rulo-islak-havlu-m.png`'de üst görsel beyaz zeminde tek paket çizimi. Oshibori sayfasında ise gerçek sahne fotoğrafı var (`sayfa_ar_oshibori-m.png`). Kendi raporumuzda da gerçek kullanım fotoğraflarının eksik olduğunu yazdık. Katılıyoruz.

**08 · Ölçü kutucukları (katılıyorum, düşük).** Kodda `.olcu span` düz yazı, tıklama işlevi yok. Ama kenarlıklı, yuvarlak köşeli ve bir tanesi "seçili" (`.on`) renkte, yani düğme gibi görünüyor. Ziyaretçi tıklar, hiçbir şey olmaz. Küçük ama gerçek bir sorun.

**09 · Atölyenin görsel kimliği (katılıyorum, orta).** `01-atlas/atolye-d.png`: logo farklı ve soluk bir mavi tonda, yazı tipi Arial/Helvetica, başlık "Elinizdeki her logo görselinden mendil tasarımı". Sitenin kobalt mavisi ve Blinker yazı tipiyle aynı aile gibi görünmüyor. Atölye ayrı bir ekibin işi olsa da ziyaretçi için tek bir marka var.

**10 · Blog görsel tekrarı (katılıyorum, düşük).** `sayfa/en/blog/index.html`'de saydık: üç görsel 3'er kez, iki görsel 2'şer kez kullanılmış; 21 kartın 13'ü 5 görselle dönüyor. Atlas'ın sayısı doğru.

**11 · Blog listesi dar (katılıyorum, düşük).** `01-atlas/sayfa_en_blog-d.png`: 1280 px ekranda içerik yaklaşık 700 px'lik bir sütunda. İlk kartta açık mavi zemin üstünde küçük paket çizimi, ikinci kartta tam kaplayan fotoğraf var. Kartlar aynı ailedenmiş gibi görünmüyor.

**12 · Emoji ikonlar (katılıyorum, düşük).** `sayfa/es/toallas-humedas-rollo/index.html`'de `class="ikon"` içinde ✋ ☀ ☕ 🍽 🏢 🏨 ★ ✓, `sayfa/fr/lingettes-personnalisees`'te ▢ var. Emojiler her telefonda farklı çizildiği için marka görüntüsü tutarsız oluyor. Kendi raporumuzda da aynı şeyi yazdık.

**13 · Tablet hero (kısmen, düşük).** `01-atlas/tablet-820-ana-sayfa.png`'de "Tekrar sipariş" satırı küçük başlık çizgisine yapışık ve düğme altındaki not yarım genişlikte; bunlar doğru. Ama sayfa okunuyor ve bir şey kırılmıyor. B2B ziyaretçide tablet payı da düşük. Ayrı bir tablet düzeni yazmaya gerek yok, bu iki boşluğu düzeltmek yeter.

**14 · Ölçü kutuları 3+1 (katılıyorum, düşük).** `sayfa_rulo-islak-havlu-m.png`'de 30×35 alt satırda tek başına kalıyor. 2×2 düzen daha derli toplu görünür.

**15 · Paylaşım kartında "Oshibori" (katılıyorum, düşük).** Kartları açıp baktık: TR "Logolu ıslak havlu ve Oshibori", EN "Custom printed wet towels & Oshibori". Kelime cümlenin başında değil, bu yüzden kendi yazım kuralınıza göre küçük harf olmalı. Ek bir not: EN kartta "Custom printed" tiresiz, sitede ise "Custom-printed" yazıyor. Kart yeniden yapılırken ikisi birlikte düzeltilebilir.

**16 · Arapça "Oshibori" ve yüzde işareti (kısmen, düşük).** H1'in "Oshibori بشعاركم" olduğu doğru. Kendi raporumuzda da Latin ve Arap harfli yazımın karışık olduğunu (meta açıklamada "الأوشيبوري") yazdık, tek biçim seçilmeli. Ancak yüzde işareti kısmı yanlış okunmuş: `sayfa/ar/oshibori/index.html` içinde Arapça yüzde işareti (٪) hiç yok, 20 yerin hepsinde aynı "%" karakteri kullanılmış. Ekran görüntüsünde farklı görünmesinin nedeni, Arapçada yazının sağdan sola dizilmesi. Önem düşük.

**17 · İspanyolca sıfat uyumu (kısmen, düşük).** Rulo sayfasında hata var: metin "Envasada individualmente: una toalla…" (dişil), kart başlığı "Higiénico" (eril). Oshibori sayfasında ise metin "Envasado individualmente" ve başlık "Higiénico", yani uyum doğru; orada hata yok. Düzeltilecek tek yer rulo sayfası.

**18 · Product şeması (katılıyorum, orta).** `teslim/yeni-sayfalar/en/hijyenlab-rulo-en.html`'deki Product kaydında yalnız ad, açıklama, görsel ve marka var. Google bu türde fiyat, yorum ya da puan bilgisi istiyor. Biri yoksa Search Console'da "geçersiz öğe" uyarısı çıkar. Atlas'ın "fiyat yoksa Product kaydını kaldırın" önerisi yerinde.

**19 · Menüde ürün sayfaları ve Blog yok (katılıyorum, orta).** Ana sayfa menüsünün dört bağlantısının hepsi ana sayfa içi çapa (`#urunler`, `#referanslar`, `#sertifikalar`, `#iletisim`). 66 ürün sayfasına ve bloga menüden ulaşılmıyor. Hem ziyaretçi hem Google için önemli.

**20 · Blog tarihleri ve yazar (kısmen, düşük).** 231 yazının hepsinde `datePublished` 2026-12-06 ve yazar kurum (`#kurum`); bunlar doğru. Ama yeni açılan bir sitede yazıların aynı gün yayınlanması doğal, bir hata değil. Tarihleri geriye doğru dağıtmak doğru olmaz. Bundan sonra düzenli yayın ve gerçek güncelleme tarihi yeterli. Uzman yazar profili iyi bir iyileştirme olur.

**21 · TR başlık ve açıklamalar (katılıyorum, düşük).** `sayfalar.json`'da 4 TR ürün başlığında "| HijyenLab" yok (rulo, mendil, BM41, sıcak-soğuk servis), Oshibori başlığında "yüzde 100" yazıyor. TR açıklamalarından biri 166, biri 162 karakter. Doğru.

**22 · Ana sayfa HTML'i ağır (kısmen, düşük).** `ana-sayfa/index.html` 246 KB ve içinde base64 olarak gömülü bir PNG ile dört WebP var; bunlar doğru. Ancak bizim ölçümümüzde FR ana sayfanın en büyük görseli 0,44 saniyede çıktı ve kayma olmadı. Atlas'ın 3,3 sn rakamı yavaşlatılmış mobil ağ testine ait olmalı. WordPress'te CSS'in ayrı dosyaya alınması iyi bir iyileştirme olur, ama acil bir sorun değil.

**23 · Pasif sekme kontrastı (katılıyorum, orta).** Hero'daki seçili olmayan sekmeler %42 saydam beyaz. `tablet-820-ana-sayfa.png`'de "Kafe ve restoranlarda", "Resmî kurumlarda" zor okunuyor. Kendi raporumuzda da aynı sonuca vardık (yaklaşık 2,5:1).

**24 · Pantone yıl yazıları (katılıyorum, düşük).** Kendi axe taramamızda da #8a949e, 3,08:1, 8 öğe çıktı.

**25 · Küçük dokunma hedefleri (katılıyorum, düşük).** "Ürün sayfası →" bağlantısının 19 px olduğunu biz de ölçtük.

**26 · İçeriğe atla ve main (kısmen, düşük).** Ana sayfada `<main>` gerçekten yok, ama ürün sayfasında var. WordPress teması bu yapıyı çoğu zaman kendi sağlar, kurulumdan sonra kontrol etmek yeterli. Atlas da bunu not etmiş.

**27 · WhatsApp hazır mesajı (katılıyorum, orta).** Ürün sayfalarında mesaj "Hello, I would like some information." / "Merhaba, bilgi almak istiyorum." Mesaja ürün adını eklemek formu hiç büyütmez, satış ekibine de hangi üründen gelindiğini gösterir. Bu kolay ve etkili bir iş.

**28 · GA4 önemli etkinlikler (katılıyorum, düşük).** `WEBMASTER_TALIMATI.txt` 4.4'te yalnız hl_numune ve hl_whatsapp var.

**29 · "Free samples" rozeti (kısmen, düşük).** Kargonun yurt dışında müşteriye ait olması bilinçli bir karar. EN ana sayfada "shipping is paid by the customer" 4 kez açıkça yazıyor. Rozetin yanına kısa bir not eklemek küçük bir iyileştirme olur, ama müşteri yanıltılmıyor.

**30 · LinkedIn yok (katılıyorum, orta).** Sitede yalnız `instagram.com/hijyenlab/` ve `x.com/hijyenlab` var. Eklenti Yoast'a yalnız Instagram ekliyor (`hijyenlab-kurulum.php` 478. satır). Kendi raporumuzda da otel satın alma müdürlerinin LinkedIn'de olduğunu yazdık.

**31 · WebP ve oran (kısmen, düşük).** `en-rulo-islak-havlu-paketi.webp` gerçekten 766×436. WhatsApp ve LinkedIn WebP'yi genelde gösterir, ama oran 1200×630 olmadığı için kenarlardan kırpılabilir. Ayrı bir bulgu değil, 03'ün parçası.

---

## Eksik bulgular (Atlas'ın atladıkları)

### ek-01 · Fransızca rulo sayfası baştan sona eğik, ölçü kutuları birleşmiş (yüksek)
- **Yer:** `sayfa/fr/serviettes-humides-rouleau/` ve teslim dosyası `teslim/yeni-sayfalar/fr/hijyenlab-rulo-fr.html`, 11. satır.
- **Kanıt:** Kodda `<div class="olcu"><span>25×25<em> cm25×30le plus demandé30×30 cm30×35 <em>cm</em></span></div>` yazıyor. Açılan bir eğik yazı etiketi kapatılmamış, bu yüzden başlığın altından itibaren sayfanın neredeyse tamamı eğik görünüyor. Dört ölçü kutusu da "cm25×30le plus demandé30×30 cm30×35 cm" diye tek kutuda birleşmiş. Ekran görüntüsü: `denetim-ss/03-maison/kirpik-fr-rulo-boyut-secici-italik-d.png`.
- **Öneri:** İngilizce ve İtalyanca sayfalardaki gibi dört ayrı kutu yazılmalı. Hem teslim dosyasında hem önizlemede düzeltilmeli.

### ek-02 · Yabancı dillerde açılış cümlesi referans olarak "Türkiye'nin kurumları"nı gösteriyor (orta)
- **Yer:** FR ana sayfa (ve it gibi diğer yabancı diller), hero açıklaması.
- **Kanıt:** `ana-sayfa/fr/index.html`: "… avec logo choisi par les grands hôtels et institutions de Turquie." Paris'teki bir otel müdürü için "Türkiye'nin kurumları" bir referans sayılmaz. Oysa referans şeridinde uluslararası adlar var.
- **Öneri:** Yabancı dillerde bu cümle uluslararası otel referanslarına ve ihracata dayansın. Üretim yeri ayrıca "kendi fabrikamız, İstanbul" diye üretim bilgisi olarak kalsın.

### ek-03 · Türkçeden birebir çevrilmiş iki cümle (orta)
- **Yer:** FR ve IT ana sayfa (diğer dillerde de aynı cümleler olabilir).
- **Kanıt:** `ana-sayfa/fr/index.html`: "Précieux même après usage" (Fransız okuyucu için anlamsız) ve "Des solutions saines et hygiéniques" (havlu için "saine" denmez). İtalyancada "Preziosa anche dopo l'uso" ve "Soluzioni sane e igieniche".
- **Öneri:** Bu iki cümle her dilde o dilin doğal ifadesiyle yeniden yazılsın, çeviri gibi durmasın.

### ek-04 · Özel koku için en az sipariş iki yerde farklı (orta)
- **Yer:** FR ana sayfa ve `sayfa/fr/serviettes-oshibori/` (aynı durum de, en, it'de de var).
- **Kanıt:** Ana sayfa: "… parfum exclusif pour votre marque à partir de 2 palettes". Oshibori sayfası: "… pour les oshibori, nous créons un parfum exclusif … à partir d'1 palette". Bilinçli karar 2 palet olduğuna göre müşteri bunu çelişki olarak görür.
- **Öneri:** Oshibori için 1 palet gerçekten bir istisnaysa ana sayfada da yazılsın, değilse oshibori sayfası 2 palete çekilsin.

### ek-05 · Atölyeden dönüş şeridi her dilde Türkçe ve çoğu zaman Türkçe siteye götürüyor (orta)
- **Yer:** Tasarım atölyesi, tam ekran açılış (`cok-dil/`, `site-return.js`).
- **Kanıt:** Şeridin yazısı kodda sabit: "← HijyenLab'a dön". Bağlantı, ziyaretçi siteden gelmediyse (paylaşılan bağlantı, reklam, doğrudan giriş) `https://www.hijyenlab.com/#tasarim-atolyesi` adresine, yani Türkçe ana sayfaya gidiyor. Fransızca ya da İngilizce atölyeyi kullanan biri Türkçe yazı görüyor, tıklayınca da Türkçe sayfaya düşüyor (`01-atlas/atolye-d.png`'de şerit görünüyor).
- **Öneri:** Şeridin yazısı ve gideceği adres atölyenin diline göre seçilsin (ör. `?lang=fr` ise FR ana sayfa ve "← Retour à HijyenLab").

### ek-06 · Baskısız ürün kartlarında iki satıra taşan ad gri çizginin altında kalıyor (orta)
- **Yer:** FR ve IT ana sayfa, "Pas besoin de logo / Non vi serve il logo" bölümü.
- **Kanıt:** "Serviette humide en rouleau" (fr, 2 kart) ve "Salvietta rinfrescante in rotolo / piegata" (it, 3 kart) iki satıra taşıyor, ilk satır kırpılıyor. Almanca ve İngilizcede adlar kısa olduğu için sorun yok. Ekran görüntüleri: `denetim-ss/03-maison/kirpik-fr-baskisiz-baslik-d.png`, `kirpik-it-baskisiz-baslik-d.png`.
- **Öneri:** Başlık alanı iki satıra göre yükseklik alsın ya da kartta kısa ad kullanılsın.
