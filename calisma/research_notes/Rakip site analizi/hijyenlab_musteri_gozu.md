# HijyenLab yeni ana sayfa: B2B müşteri gözüyle ve en iyi uygulamalara göre değerlendirme

Kapsam: calisma/teslim/ içindeki 11 bölüm dosyası, ekranlar/ ve ekranlar-telefon/ görüntüleri, onizleme-masaustu.jpg (1440×11.339 px) ve onizleme-telefon.jpg (390×15.692 px), NOTLAR.md, canlı site (www.hijyenlab.com, 27.11.2026'da curl ile çekildi).
Yöntem notu: Bu oturumda nngroup.com, w3.org ve web.dev sayfaları ağ kısıtı yüzünden açılamadı (ENOTFOUND). Bu kaynaklardaki bulgular arama motoru özetlerinden alındı; kaynak bağlantısı olarak asıl sayfa verildi, ama metinler birebir doğrulanmadı. Yerel dosyalara dayanan ölçümler (boyut, kelime, piksel) doğrudan hesaplandı.

## 1. Sayfa ne kadar uzun, kalabalık ve yorucu? (ölçümler)

### Takeaway
Metin az (görünen metin toplam ~960 kelime), ama sayfa çok uzun: telefonda ~15.300–15.700 px, yaklaşık 20–23 ekran boyu. Fiyat alınacak tek yer olan Tasarım Atölyesi telefonda ~11.700 px'te, yani ~16. ekranda başlıyor. Uzunluğun nedeni metin değil: büyük görseller, kart boşlukları ve aynı mesajın birkaç bölümde tekrarlanması.

### Cited Findings
- NN/g'nin 2018 göz izleme çalışmasına göre görüntüleme süresinin %57'si ekranın ilk görünen kısmında, %74'ü ilk iki ekranda geçiyor. Kullanıcı sayfanın üst %20'sinde sürenin %42'sinden fazlasını, üst %40'ında %65'inden fazlasını harcıyor. 2010'da ilk ekranın payı %80'di. Kaydırdıktan sonraki düşüş 2018'de de 2010'daki kadar sert. — [NN/g, Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/) (arama özetinden; sayfa açılamadı)
- Uzun ve kısa açılış sayfası testlerinin sonuçları birbirini tutmuyor. Crazy Egg'in testinde uzun sayfa %30 daha fazla talep getirdi; 37signals testinde kısa sayfada dönüşüm %102,5 arttı. Sayfa uzunluğunun istenen taahhüdün büyüklüğüne ve ziyaretçinin hangi aşamada olduğuna uyması öneriliyor. — [CXL](https://cxl.com/blog/long-form-or-short-form/); [Crazy Egg](https://www.crazyegg.com/blog/long-copy-landing-pages/); [Instapage](https://instapage.com/blog/short-vs-long-form-landing-pages); [QuickSprout](https://quicksprout.com/how-long-should-your-landing-page-be) (pazarlama blogları, ikincil kaynak)
- Yerel ölçüm. Bölümlerin telefondaki yüksekliği (CSS px, ekran görüntüsü yüksekliği ÷3) ve başladığı yer:
  - açılış 664 (0)
  - Ürünlerimiz 2.177 (664)
  - Oshibori ve ısıtıcı 1.569 (2.841)
  - Referanslar 624 (4.410)
  - Sıcak/serin 1.443 (5.034)
  - Baskısız 1.340 (6.477)
  - Numune 957 (7.817)
  - İhracat ve belgeler 855 (8.774)
  - Baskı 998 (9.629)
  - Çevre 1.103 (10.627)
  - Atölye ~941 (11.730; önizlemede uygulama yer tutucu kutu)
  - İletişim ve alt bilgi 2.649 (12.671)
  - Toplam ~15.300 px. Görünür alan ~750 px kabul edilirse 20–21 ekran eder. Masaüstünde 11.339 px, ~800 px görünür alanla ~14 ekran. (onizleme-telefon.jpg, ekranlar-telefon/*.png)
- Yerel ölçüm. Bölümlerdeki görünen kelime sayısı:
  - açılış 39
  - ürünler 267
  - referanslar 15
  - sıcak/serin 139
  - baskısız 81
  - numune 49
  - belgeler 97
  - baskı 67
  - çevre 55
  - atölye 30
  - iletişim ve alt bilgi 123

### Inferences
- Sayfanın yorucu olmasının nedeni okuma yükü değil, kaydırma yükü. Ürün bölümleri tek başına telefonda ~3.750 px tutuyor (~5 ekran). Ürün başına bir kart, büyük görsel ve tam genişlikte "Bu ürünle tasarla" butonu var.
- NN/g'nin dikkat dağılımına göre sayfanın en güçlü satış argümanları (ücretsiz numune, 2 saatte ücretsiz görsel, kendi baskı hattı, anında teklif) en az bakılan bölgede, yani üst %40'ın altında kalıyor. Numune %51'de, baskı %63'te, atölye %77'de başlıyor.
- Satın alma yöneticisinin asıl işi "fiyat ve görsel almak". Bu iş sayfanın sonuna konduğu için sayfa, kullanıcıyı ortalarda kaybetme riski taşıyan bir huni gibi çalışıyor.

### Gaps
- Gerçek kaydırma derinliği verisi yok (canlı sitenin analitiği veya ısı haritası incelenmedi). Kaç ziyaretçinin atölyeye kadar indiği bilinmiyor.

## 2. Bölüm bölüm: 5 saniyede ne anlaşılıyor, ne ikna ediyor, ne fazla?

### Takeaway
Açılış görseli (Sheraton, Swissôtel, Rixos, Mövenpick logolu paketler) "otellere logolu paket yapıyorlar" mesajını 5 saniyede görsel olarak veriyor. Başlık ve alt metin ise genel kalıyor ("En iyilerin tercihi", "Sağlıklı, hijyenik çözümler"). Sıcak/serin, geri dönüştürülebilirlik, 60 gr/m², ISO 14001 ve "2 saatte ücretsiz görsel" gibi iddialar 2–5 kez tekrar ediyor. B2B alıcının temel soruları ise hiç yanıtlanmıyor: baskılı üründe en az sipariş miktarı, teslim süresi, üretim kapasitesi, kaç yıldır üretildiği.

### Cited Findings
Yerel inceleme: bölüm dosyalarından çıkarılan metin, başlıklar ve bağlantılar.

- **1. Açılış** (h1 "En iyilerin tercihi")
  - Logolu paketler görsel olarak çok net.
  - "Logolu ıslak havlu ve mendil" küçük bir üst satır olarak duruyor; h1 bir kategori söylemiyor.
  - Sektör sekmeleri her 6,5 sn'de kendiliğinden değişiyor.
  - Telefon ve WhatsApp butonları var. Masaüstünde sağ üstteki "Hemen Ara" butonuyla aynı numara iki kez görünüyor.
- **2. Ürünlerimiz**
  - Rulo, katlı ve mendil kartlarının her birinde "Bu ürünle tasarla" butonu var.
  - Kartlarda gramaj, ölçüler, paketin cm'si ve kokular yazıyor.
  - İyi yanı: ölçüler gerçek oranda, açıklamalar net.
  - Fazla olan:
    - Rulo kartında "Görseldeki ürün 25×30 cm'dir; ürün görselleri birbirine göre gerçek boyut oranındadır" gibi teknik dipnotlar.
    - Rulo, katlı ve Oshibori kartlarının her birinde "sıcak veya serin servis edilebilir".
- **3. Oshibori ve ısıtıcı** (lacivert blok)
  - Ayrı bir bölüm olarak 1.569 px tutuyor.
  - Isıtıcı kartında buton yok.
- **4. Referanslar**
  - 39 logolu paket, 4 sıra halinde sürekli kayıyor. Yalnız fare üstüne gelince duruyor, telefonda durdurulamıyor.
  - Güçlü bir güven unsuru. Fakat açılıştaki 16 logolu paketle aynı mesajı veriyor: "Türkiye'nin önde gelen kurumları" ifadesi hem açılışta hem burada geçiyor.
- **5. Sıcak ya da serin servis**
  - Her 5 sn'de kendiliğinden değişiyor.
  - Üçer adım: ısıtıcıya yerleştirin, 80°C, sunun / buzdolabı, +4°C, sunun.
  - "60 gr/m²" ve "sıcak ya da serin" bilgileri tekrar ediyor.
  - Alıcıya yeni bilgi olarak yalnız mikrodalga (10 sn) ve "2 yıl nemli kalır" ekleniyor.
- **6. Baskısız ürünler**
  - Koli adetleri, "Klişe ücreti yok", "En az 1 koli" ve "Baskısız fiyatı gör" butonu var.
  - Alıcı için çok somut ve değerli.
- **7. Ücretsiz numune**
  - "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin" başlığı, 3 adım, WhatsApp ve "Formla iste".
  - Güçlü bir teklif ama sayfanın ortasında kalıyor.
- **8. Her ülkeye ihracat ve belgeler**
  - Harita ve 8 rozet: ISO 9001, 14001, 22000, 45001, GMP, CE, IFRA, MSDS.
  - "Bütün ürünlerimiz geri dönüştürülebilir" maddesi burada da var.
  - Gizli ülke listesi HTML'de duruyor (25 ülke).
- **9. Kendi bünyemizde baskı**
  - 4 adım: tasarım, klişe, flekso, selefon.
  - "2 saatte ücretsiz görsel" ve "klişe tekrar ücretlendirilmez" bilgileri alıcı için değerli. "2 saat" iddiası iletişim bölümünde tekrar ediyor.
- **10. Çevre**
  - "Bütün ürünlerimiz geri dönüştürülebilir" bu bölümde 3 yerde geçiyor: giriş, madde ve iki rozet. Sertifika bölümüyle birlikte toplam 4 kez.
  - ISO 14001 de bu bölümde ve sertifika bölümünde tekrar ediyor.
- **11. Tasarım Atölyesi** (uygulama, fiyat burada)
  - Başlık güçlü: "Ambalajınızı tasarlayın, fiyat teklifinizi hemen alın". Sayfanın satış açısından en önemli bölümü.
- **12. İletişim**
  - Üç kanal kartı (WhatsApp, telefon, e-posta), 7 alanlı form ve tam alt bilgi. Telefonda 2.649 px tutuyor.
- **Hiç geçmeyen bilgiler:**
  - Teslim süresi ("teslim", "gün" araması yalnız "sıcak günlerde" ve "ilk günkü gibi" sonuçlarını veriyor)
  - Baskılı ürün için en az sipariş adedi ("en az" yalnız baskısız bölümde: "En az 1 koli")
  - Fatura ve ödeme koşulları
  - Kuruluş yılı, üretim kapasitesi, fabrika veya üretim fotoğrafı
- Fiyat gösterme konusundaki araştırmalar:
  - NN/g'ye göre fiyat, ziyaretçinin bir sitede aradığı 1 numaralı bilgi. B2B siteler fiyatı sık sık saklıyor. Karmaşık fiyatlarda hesaplayıcı yerine tipik örnek senaryo öneriliyor. — [NN/g, Show Price](https://www.nngroup.com/articles/show-price/) (arama özetinden)
  - KoMarketing/Huff 2014 araştırmasında alıcılar, iletişim bilgisinden sonra en önemli içeriğin fiyat olduğunu söylemiş; %43'ü "olmazsa olmaz" demiş. Başka bir alıcı raporunda %74 baştan net fiyat istiyor. HubSpot'a göre ise alıcılar fiyatı genellikle ilk olarak görmek istemiyor. — [MarketingProfs](https://www.marketingprofs.com/charts/2014/24654/what-b2b-buyers-want-from-vendor-websites); [DesignRush](https://news.designrush.com/b2b-pricing-transparency); karşı görüş [HubSpot](https://blog.hubspot.com/marketing/how-b2b-vendors-can-generate-trust-with-website)

### Inferences
- **Otel satın alma müdürü 5 saniyede şunu anlar:** "Büyük otellerin logosunu basan bir ıslak havlu üreticisi." Bunu başlıktan değil, görselden anlar.
  - Anlamadıkları: kendi logosuyla fiyat alabileceği ve 2 saatte ücretsiz görsel alabileceği.
  - Açılışta "fiyat" veya "teklif" kelimesi geçmiyor. Butonlar yalnız "Hemen arayın" ve "Yazın".
  - Fiyat sitede gösterilmeyeceği için fiyatın nerede olduğu baştan söylenmeli; atölye bu yüzden açılıştan görünür olmalı.
- **Kurumsal alıcıyı en çok ikna edenler:**
  1. Referans logoları (açılış ve referans bölümü)
  2. Belgeler
  3. Ücretsiz numune
  4. Klişenin bir kez ücretlendirilmesi
  5. Anında teklif
  - Satın almacı karşılaştırma yaparken teslim süresi ve en az sipariş adedi bilgisi olmadığı için yine telefona yönelecek.
- **Fazlalık veya birleştirilebilir olanlar:**
  - Sıcak/serin bölümü ile Oshibori ve ısıtıcı bölümü aynı hikâyeyi anlatıyor (ısıtıcı, 80°C, sıcak servis).
  - Çevre bölümü ile belgeler bölümü aynı iddiaları taşıyor (geri dönüştürülebilir, ISO 14001).
  - Baskı bölümü ile iletişim alt metni aynı iddiayı taşıyor (2 saat).
  - Açılıştaki referans paketleri ile referans bölümü aynı mesajı veriyor.
- **Kullanıcının ayrılabileceği yerler:**
  1. Ürün kartlarından sonra, Oshibori ve ısıtıcı bölümünde (ekran 4–5): yalnız otel ve restoranları ilgilendiriyor.
  2. Sıcak/serin bölümü (ekran 7–8): kurumsal veya ofis alıcısı için alakasız.
  3. Belgeler, baskı ve çevre üçlüsü (ekran 12–15): fiyata ulaşmadan önce üç "biz kimiz" bölümü üst üste geliyor.

### Gaps
- Teslim süresi, en az sipariş adedi ve üretim kapasitesinin sitede bilerek mi yazılmadığı NOTLAR.md'de geçmiyor; işletme sahibine sorulmalı.
- Gerçek kullanıcılarla 5 saniye testi yapılmadı. Yukarıdaki çıkarımlar uzman değerlendirmesi.

## 3. CTA (çağrı butonları) netliği ve tekrarı

### Takeaway
Sayfada ~15 çağrı var ve 5 farklı yere gidiyor: telefon, WhatsApp, atölye, form, e-posta. Bu yüzden "ana eylem" belirsiz. Önerilen yapı: tek bir birincil eylem (atölye: "Logonuzla fiyat alın"), tutarlı ifadelerle tekrar edilsin; WhatsApp veya telefon ikincil eylem olarak kalsın.

### Cited Findings
- Yerel sayım. Telefon numarası 4 yerde görünüyor: başlık çubuğu, açılış, iletişim, alt bilgi. Çağrıların dağılımı:

  | Bölüm | Çağrılar | Sayı |
  |---|---|---|
  | Başlık çubuğu | Hemen Ara (masaüstü) | 1 |
  | Açılış | Hemen arayın, WhatsApp "Yazın" | 2 |
  | Ürünler | "Bu ürünle tasarla" (atölyeye gider) | 4 |
  | Sıcak/serin | "Isıtıcıyı inceleyin" (#urunler'e gider) | 1 |
  | Baskısız | "Baskısız fiyatı gör" (atölyeye gider) | 1 |
  | Numune | "WhatsApp'tan iste", "Formla iste" | 2 |
  | Atölye | Uygulamanın kendisi | – |
  | İletişim | WhatsApp, telefon, e-posta kartları, form "Gönder" | 4 |
  | Alt bilgi | Telefon, e-posta | 2 |

- Uzun sayfalarda tek bir çağrının her yerde aynı ifadeyle tekrarlanması ve çağrının sayfa boyunca görünür kalması öneriliyor. — [SitePoint](https://www.sitepoint.com/is-your-landing-page-too-busy/); [QuickSprout](https://quicksprout.com/how-long-should-your-landing-page-be) (ikincil kaynak)

### Inferences
- "Bu ürünle tasarla" ifadesi alıcıya bir fayda söylemiyor. Atölyenin asıl vaadi fiyat. Öneri: "Logonuzla görün ve fiyat alın". "Baskısız fiyatı gör" butonunun dili daha net; ifadeler bu yönde birleştirilmeli.
- Sabit WhatsApp düğmesi (Joinchat) kaldırılacak. Telefonda 16 ekran boyunca kullanıcının elinde sürekli görünen bir eylem kalmayacak. Kaldırılan düğmenin yerine ince, sabit bir alt şerit konabilir ("Fiyat al" ve WhatsApp). Bu, sayfanın uzunluğunun zararını en ucuza azaltır. Webmasterın tek bir sabit öğe eklemesi yeterli.
- Numune bölümündeki "Formla iste" butonu iletişim formuna gidiyor. Formun ürün listesinde "Numune" seçeneği yok (seçenekler: Rulo, Katlı, Mendil, Oshibori, Isıtıcı, Baskısız). Alıcı formda numune istediğini nasıl belirteceğini bilemez.

### Gaps
- NN/g'nin CTA tekrarı üzerine doğrudan bir yazısı bulunamadı. Bu konudaki kaynaklar ikincil pazarlama blogları.

## 4. Kendiliğinden dönen ve hareket eden içerik (carousel ve marquee)

### Takeaway
Sayfada üç ayrı otomatik hareket var:
- Açılış: sektörler 6,5 sn'de bir değişiyor.
- Referanslar: sürekli kayan 4 sıra.
- Sıcak/serin: 5 sn'de bir değişiyor.

Araştırmalar otomatik dönen içeriğin gözden kaçtığını ve erişilebilirliği bozduğunu gösteriyor. Referans şeridi telefonda durdurulamıyor; bu, WCAG 2.2.2 (Seviye A) ile çelişiyor. "Hareketi azalt" tercihine uyulması olumlu.

### Cited Findings
- NN/g'nin 2013 testinde kullanıcılar, otomatik dönen bir carousel'deki belirgin içeriği bulamadı. Carousel'ler reklam gibi görünüp atlanıyor (banner körlüğü). Telefonda otomatik ilerleme önerilmiyor, çünkü kullanıcı hızlı kaydırıyor. Hareketli öğeler motor becerisi sınırlı kullanıcılar için zorluk yaratıyor. — [Texas A&M](https://web.tamu.edu/?p=1845); [Yale Usability](https://usability.yale.edu/usability-best-practices/hero-imagescarousels); [NN/g, Designing Effective Carousels](https://www.nngroup.com/articles/designing-effective-carousels/) (özetler)
- Otomatik dönüşte okuma süresi kuralı olarak her 3 kelime için 1 saniye öneriliyor; fare üstüne gelince durması da öneriliyor. — [Adobe XD Essentials: Carousels](https://blog.adobe.com/en/publish/2017/04/10/xd-essentials-carousels) (NN/g'ye atfen, ikincil)
- WCAG 2.2.2 Pause, Stop, Hide (Seviye A): kendiliğinden başlayan, 5 saniyeden uzun süren ve başka içerikle birlikte gösterilen hareketli veya kayan içerik için durdurma, gizleme veya duraklatma mekanizması olmalı. Gerekli olmayan bir hareketi durdurma imkânı vermeden kaydırmak tanımlı bir hata türü. — [W3C, Understanding SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) (arama özetinden)
- Yerel kod incelemesi:
  - Referanslar: CSS `animation: hl-kay … infinite` kullanılıyor ve yalnız `:hover` ile duruyor. Görünür bir durdurma düğmesi yok; dokunmatik ekranda hover olmadığı için telefonda durdurulamıyor.
  - Açılış: tıklanınca otomatik geçiş duruyor, ama ayrı bir duraklat düğmesi yok.
  - Sıcak/serin: düğmeye basınca geçiş duruyor (`aria-pressed` kullanılmış).
  - Üç bölümde de `prefers-reduced-motion` desteği var.

### Inferences
- Açılış ve sıcak/serin bölümlerinde sekmeye tıklamak otomatik geçişi durduruyor. Bu, 2.2.2'yi kısmen karşılıyor ama görünür bir duraklat simgesi daha güvenli olur.
- Referans şeridinde içerik tekrar ettiği için görünür bir duraklat düğmesi eklemek, ya da telefonda şeridi durağan bir ızgaraya çevirmek en az değişiklikle hem erişilebilirliği hem okunabilirliği çözer. Sayfada üç ayrı hareket kaynağının bulunması "yorucu" hissini artırıyor.
- Sıcak/serin bölümü 5 sn'de değişiyor ama her durumda ~40 kelime var. 3 kelime/sn kuralına göre bu ~13 sn gerektirir; 5 sn okumaya yetmez.

### Gaps
- w3.org ve nngroup.com sayfaları ağ kısıtı yüzünden doğrudan okunamadı.

## 5. Erişilebilirlik ve okunabilirlik

### Takeaway
Temel yapı iyi: bölümlerde `aria-labelledby` var, ürün görsellerinde anlamlı `alt` metni var, referans logoları `role="img"` ve `aria-label` ile tanımlanmış, hareket azaltma tercihine uyuluyor. Sorunlar şunlar: açılıştaki 20 görselin hepsinde `alt=""` var (logolu paketler bilgi taşıyor), lacivert ve yeşil zeminlerde küçük açık renkli yazılar var, telefonda bazı yazılar çok küçük.

### Cited Findings
- Yerel inceleme:
  - Açılış: 20 `<img>`, hepsi `alt=""`.
  - Numune görselleri (4), sertifika haritası ve baskı bölümündeki iki görsel boş alt metinli.
  - Ürün görsellerinin alt metinleri açıklayıcı (ör. "HijyenLab baskılı 25×30 cm rulo ıslak havlu ambalajı").
  - Form alanlarında etiketler görünür. KVKK onay kutusu var; bağlantı `#kvkk`'ya gidiyor, ama NOTLAR.md'ye göre "KVKK Aydınlatma Metni sayfası yok".
- Görsel inceleme (ekranlar-telefon):
  - Belge rozetlerinin altındaki yazılar ("Kalite yönetimi" vb.) telefonda çok küçük ve açık mavi zemin üstünde.
  - Sıcak/serin bölümündeki dipnot satırı küçük ve gri.
  - Ürün kartlarındaki dipnot ("Ölçüler açılmış havlunun ölçüsüdür…") küçük ve gri.

### Inferences
- Açılıştaki paketler "bu markalar bizim müşterimiz" bilgisini taşıyor. Ekran okuyucu ve arama motoru için en azından sektör başına bir alt metin verilmeli (ör. "Sheraton logolu HijyenLab ıslak havlu paketi").
- KVKK bağlantısı boş giderse form yasal olarak eksik kalır ve güven unsuru zarar görür. Yayından önce metin hazır olmalı.

### Gaps
- Renk kontrastı ölçüm aracıyla ölçülmedi. Sorunlu yerler göz kararı belirlendi.

## 6. Performans (sayfa ağırlığı, base64, Core Web Vitals)

### Takeaway
11 bölüm dosyası toplam ~836 KB HTML ediyor; bunun ~751 KB'ı base64 görsel. Base64 iyi sıkışmıyor, %33 şişiyor, ayrı önbelleğe alınamıyor. Ayrıca `loading="lazy"` data URI'de işe yaramıyor, çünkü baytlar HTML ile birlikte zaten iniyor. Açılıştaki LCP görseli 345 KB JPEG; telefonda ~360 px genişlikte gösterilmesine rağmen 1440 px genişliğinde. NOTLAR.md'deki "en fazla 2 katı, WebP" kuralıyla çelişiyor.

### Cited Findings
- Yerel ölçüm. Dosya boyutu / base64 karakter sayısı / gömülü görsel sayısı:

  | Bölüm | Dosya boyutu | Base64 karakter | Gömülü görsel |
  |---|---|---|---|
  | açılış | 114 KB | 101 KB | 16 (+4 dış JPG) |
  | ürünler | 92 KB | 83 KB | 5 |
  | referanslar | 224 KB | 215 KB | 39 (CSS arka planı olarak) |
  | sıcak/serin | 126 KB | 116 KB | 4 |
  | baskısız | 28 KB | 22 KB | 5 |
  | numune | 85 KB | 79 KB | 4 |
  | sertifika | 19 KB | 11 KB | 1 |
  | baskı | 70 KB | 66 KB | 3 |
  | çevre | 47 KB | 42 KB | 2 |
  | atölye | 3 KB | 0 | 0 (uygulama ayrıca yüklenecek) |
  | iletişim | 26 KB | 17 KB | 1 |

- Canlı sunucu ölçümü (curl HEAD):
  - HijyenLab-Otellerde.jpg 345.551 bayt (image/jpeg), HijyenLab-Cafe-Restoran.jpg 213.492 bayt, Cache-Control max-age=10368000.
  - Açılış kodunda ilk fotoğraf `fetchpriority="high"` ile, diğerleri `data-src` ile sonradan yükleniyor (iyi).
  - Canlı ana sayfa HTML'i 501.742 bayt; 109 `<img>`, 62 `<script>`, 46 stylesheet içeriyor.
- Base64 kodlama dosyayı ~%33 büyütür. Satır içi veri ayrı önbelleğe alınamaz; HTTP/2'de satır içine almanın getirdiği kazanç azalır. Telefonda normal görseller base64'ten 2,05 kat hızlı çözülmüş; masaüstünde base64 1,23 kat hızlı. 2013 tarihli bir deneyde data URI'nin telefonda ortalama 6 kat yavaş olduğu ölçülmüş (eski veri). Data URI yalnız küçük görseller için öneriliyor. — [DebugBear](https://www.debugbear.com/blog/base64-data-urls-html-css); [http.dev](https://http.dev/data-url); [CSS Wizardry](https://raw.githubusercontent.com/csswizardry/csswizardry.github.com/refs/heads/master/_posts/2017-02-12-base64-encoding-and-performance-part-2.md); [Catchpoint](https://www.catchpoint.com/blog/data-uri)
- Google'ın görsel SEO sayfası base64 `src` biçimini gösteriyor ve satır içine almanın sayfa boyutunu belirgin artırabileceği uyarısını yapıyor. — [Google Search Central, Image SEO](https://developers.google.com/search/docs/appearance/google-images) (arama özetinden)
- Core Web Vitals eşikleri (75. yüzdelik): LCP ≤2,5 sn iyi, >4 sn kötü; INP ≤200 ms iyi, >500 ms kötü; CLS ≤0,1 iyi, >0,25 kötü. — [web.dev, Defining Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds)

### Inferences
- **LCP riski (en önemli):** 345 KB JPEG telefon bağlantısında LCP'yi 2,5 sn eşiğine yaklaştırabilir. 720–800 px genişliğinde WebP'ye (~40–70 KB) çevirmek ve `srcset` eklemek en büyük ve en ucuz kazanç olur. Bu ölçüm değil, tahmin; Lighthouse ile doğrulanmalı.
- **HTML ağırlığı:** Bölümler tek WordPress sayfasına yapıştırılınca ~0,8 MB ek HTML gelir. Bu baytlar, kullanıcı aşağı inmese de ilk istekle iner. Referans şeridinin 215 KB'ı CSS arka planı olduğu için ertelenemiyor.
- **Önerilen yol:** Webmasterın iş yükünü artırmadan, yalnız en büyük üç dosyadaki (referanslar, sıcak/serin, açılış) görselleri WordPress medya kütüphanesine yükleyip `<img loading="lazy">` ile çağırmak. Toplamın yarısından fazlası bu şekilde ertelenebilir.
- **Ölçüm önemli:** Tek dosya ve gömülü görsel kararı webmasterın işini kolaylaştırmak için alınmış. Önce sayfanın yayından önceki bir kopyasında PageSpeed Insights ile ölçmek gerekir; sorun çıkarsa yalnız büyük bölümler dışarı alınır.
- **INP:** Üç animasyon IntersectionObserver ile ekrandayken çalışıyor; INP riski düşük görünüyor.
- **CLS:** Görsellerde `width/height` var; CLS riski düşük.

### Gaps
- Bölümler gerçek WordPress ve tema ortamında birleştirilmiş hâliyle ölçülmedi: Lighthouse yok, alan verisi yok, atölye uygulamasının boyutu bilinmiyor. Gzip sonrası aktarım boyutu hesaplanmadı.
- web.dev'in lazy loading ve LCP rehberleri ağ kısıtı yüzünden okunamadı.

## 7. SEO riskleri

### Takeaway
Yeni h1 ("En iyilerin tercihi") anahtar kelime içermiyor; canlı sitede de h1 yok. Kategori kelimeleri ("logolu ıslak havlu", "rulo ıslak havlu", "oshibori") yalnız h2/h3 ve küçük üst satırlarda geçiyor. Base64 görseller Google Görseller'de dosya adı, URL ve önbellek avantajı sağlamıyor. Tek uzun sayfada ürünlerin ayrı sayfaları yoksa ürün sorgularına ana sayfanın tek başına sıralanması gerekiyor.

### Cited Findings
- Canlı site (27.11.2026):
  - Başlık "HijyenLab – Rulo Islak Havlu & Sıcak Havlu".
  - meta description bulunamadı.
  - Yakalanan başlıklar yalnız h2: "BİZE ULAŞIN", "Hemen işe koyulalım.", "HijyenLab'i tercih edenler arasında neden sizi de görmeyelim?". h1 yok.
- Yeni tasarımın başlık yapısı:
  - h1: "En iyilerin tercihi"
  - h2'ler: "Ürünlerimiz", "Oshibori ve ısıtıcı", "Referanslarımız", "Bir havlu, iki karşılama.", "Logo şart değil: koli koli baskısız", "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin", "Her ülkeye ihracat", "Tasarımdan pakete, hepsi bizde", "Kullanıldıktan sonra da değerli", "Ambalajınızı tasarlayın, fiyat teklifinizi hemen alın", "Bize en kolay yoldan ulaşın"
- Google, yanlış uygulanan lazy loading'in içeriği Google'dan gizleyebileceğini söylüyor. Görüntüye giren içeriğin yüklenmesini ve hemen görünen içeriğin ertelenmemesini öneriyor. Data URI'lerin dizinden dışlandığını söyleyen resmî bir kaynak bulunamadı. — [Google, Fix lazy-loaded content](https://developers.google.com/search/docs/guides/lazy-loading); [Google, Image SEO](https://developers.google.com/search/docs/appearance/google-images)

### Inferences
- **h1 önerisi:** Görsel başlık "En iyilerin tercihi" kalsın, h1 kategoriyi söylesin. Örnek: h1 "Logolu ıslak havlu ve mendil", büyük yazı ise h1'in altında ayrı bir öğe olarak "En iyilerin tercihi". Bu, tasarımı değiştirmeden SEO'yu düzeltir.
- **meta description:** Eklenmeli (ör. "Logonuzla basılı rulo, katlı ıslak havlu, mendil ve Oshibori. Ücretsiz numune, 2 saatte ücretsiz görsel, anında teklif.").
- **Görsel arama:** Base64 görsellerin dosya adı yok, Görseller'de görünme şansı düşük. Ürün görsellerinin (5 adet) medya kütüphanesinden URL ile verilmesi, ürün aramaları için en değerli görselleri dizine açar.
- **İddia uyumu:** "Her ülkeye ihracat" başlığı, gizli ülke listesi (25 ülke) ve "Türkiye'nin en iyi ıslak havlusu" ifadesi doğrulanamayan üstünlük iddiaları. Kurumsal alıcının güvenini zedeleyebilir ve Türk reklam mevzuatında kanıt gerektirebilir. Hukuki değerlendirme bu çalışmanın kapsamı dışında.
- **CE rozeti:** CE işareti yalnız belirli AB mevzuatına giren ürünlere uygulanır. Islak havlunun bu kapsamda olup olmadığı belge sahibine sorulmalı; yanlışsa rozet güveni azaltır. Kaynakla doğrulanmadı.
- **Geri dönüştürülebilirlik:** NOTLAR.md'ye göre havlu için belge henüz bekleniyor, ama iddia 4 kez kullanılıyor. Oshibori (pamuk) ve mendil için de "bütün ürünlerimiz" kapsamı kanıt gerektirir.

### Gaps
- Ürünlerin ayrı sayfaları olup olmadığı, site haritası ve hreflang (7 dil planı) bu çalışmada incelenmedi. Google'ın data URI görselleri dizine nasıl aldığına dair resmî bir açıklama bulunamadı.

## 8. Önceliklendirilmiş öneriler (mevcut site korunarak, yalnız belirli yerler değiştirilerek)

### Takeaway
En büyük kazançlar şunlar: açılışa "fiyat/teklif" yolunu koymak, tekrar eden üç bölüm çiftini birleştirmek, telefonda sabit küçük bir CTA şeridi eklemek ve LCP görselini küçültmek. Bunlarla sayfa telefonda ~%25–35 kısalır (tahmin) ve fiyat yolu ilk ekrana çıkar.

### Cited Findings
- Dikkat sayfanın üstünde yoğunlaşıyor (%57 ilk ekranda, %74 ilk iki ekranda). — [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)
- Otomatik dönen içerik gözden kaçıyor ve 5 sn'den uzun hareket için duraklatma gerekli. — [Yale](https://usability.yale.edu/usability-best-practices/hero-imagescarousels); [W3C 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)
- LCP ≤2,5 sn hedefi. — [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)

### Inferences
Öncelik sırası; her maddenin yanında yerel ölçümle tahmini telefon kazancı:

**P1: Hemen, küçük değişiklikler**
1. **Açılış butonları.** Telefon ve WhatsApp yanına (veya yerine) birincil buton "Logonuzla fiyat alın" eklensin (#tasarim-atolyesi). Altına tek satır güven cümlesi: "Ücretsiz numune · 2 saatte ücretsiz görsel". Sayfa uzamaz, en büyük dönüşüm etkisi buradan beklenir.
2. **h1 ve meta description.** h1 kategori kelimesini taşısın; meta description eklensin. Görünüm değişmez.
3. **LCP görseli.** Açılış fotoğrafları WebP'ye çevrilsin, `srcset` ile 800 ve 1440 px sürümleri verilsin (şu an 345 KB JPEG).
4. **Referans şeridi.** Görünür bir duraklat düğmesi eklensin, ya da telefonda şerit durağan 2 sütunlu ızgaraya çevrilip 12–16 logoyla sınırlansın. Açılıştaki "Türkiye'nin önde gelen kurumları" tekrarı referans alt metninden çıkarılsın.
5. **Buton dili.** "Bu ürünle tasarla" yerine "Logonuzla fiyat alın" (veya "Bu ürünle fiyat al") kullanılsın. Forma "Numune" seçeneği eklensin.

**P2: Birleştir ve kısalt**

6. **Sıcak/serin bölümünü Oshibori ve ısıtıcı bloğuna kat.** Isıtıcı kartı zaten 80°C anlatıyor. Sıcak/serin geçişi ısıtıcı kartının yanında küçük bir sekme olarak kalsın ya da bölüm 3 adımlı tek satıra insin. Kartlardaki "sıcak veya serin servis edilebilir" tekrarı tek rozete dönsün. Kazanç ~1.000–1.400 px.
7. **Çevre bölümünü belgeler bölümüne kat.** "Bütün ürünlerimiz geri dönüştürülebilir" ve ISO 14001 orada zaten var. Ambalaj ve havlu görseli küçük bir şerit olarak kalabilir. Kazanç ~800–1.100 px. Bu, belge beklenen geri dönüştürülebilirlik iddiasının tekrarını da azaltır.
8. **Ürün kartları telefonda sıkılaştırılsın.** Görsel küçültülsün, teknik dipnotlar ("görsellerin gerçek oranı" vb.) kaldırılsın veya katlanır "Teknik bilgi" alanına alınsın. Kazanç ~600–900 px.
9. **Numune bölümü yukarı taşınsın.** Referanslardan hemen sonra gelsin: ücretsiz ve risksiz teklif, tereddüt eden alıcıyı yakalar. Baskısız ürünler ile numune yan yana düşünülebilir: ikisi de "önce deneyin" mesajı veriyor.
10. **Atölye yukarı alınsın.** Ürünlerin hemen altına, ya da en azından belgeler, baskı ve çevreden önceye. Tanıtım ve güven bölümleri atölyeden sonra gelsin. Atölyenin kendi JS'i bölüme yaklaşınca yüklendiği için bu değişiklik hızı etkilemez; açılış sonrası yükleme kuralının korunduğu kontrol edilmeli.

**P3: Yayından önce kontrol**

11. Teslim süresi ve baskılı ürün için en az sipariş adedi bilgisi, tek satır olarak ürünler veya baskı bölümüne eklensin. Bunlar B2B alıcının ilk sorduğu bilgiler; atölye bunları veriyorsa açılıştaki güven cümlesine "anında teklif" ifadesiyle bağlansın.
12. KVKK metni, CE rozeti, "Her ülkeye ihracat" ve "Türkiye'nin en iyi" iddiaları için kanıt ve hukuk kontrolü yapılsın. Geri dönüştürülebilirlik belgesi gelmeden iddia tek yerde kalsın.
13. Sayfanın yayından önceki bir kopyası PageSpeed Insights ile ölçülsün (LCP, toplam bayt). Sorun çıkarsa yalnız en büyük üç bölümdeki (referanslar, sıcak/serin, açılış) base64 görseller medya kütüphanesine taşınsın.
14. Sabit alt şerit eklensin. Joinchat kaldırılınca telefonda sürekli görünür bir eylem kalmıyor; ince, sabit, iki butonlu bir şerit konsun ("Fiyat al" ve "WhatsApp").

- Tahmini toplam: P2 ile telefon sayfası ~15.300 px'ten ~11.000–12.000 px'e iner (6–8 ekran daha az), atölye ise ~4.–8. ekrana çıkar. Bu, bölüm yüksekliklerinden yapılmış kaba bir tahmindir.

### Gaps
- Önerilerin dönüşüme etkisi ölçülmedi; A/B testi veya kaydırma analitiği ile doğrulanmalı.
- Atölyenin teklif akışında teslim süresi ve en az sipariş adedi gösterilip gösterilmediği incelenmedi (atölye önizlemede yer tutucu).
