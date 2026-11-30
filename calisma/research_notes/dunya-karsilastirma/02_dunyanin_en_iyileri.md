# 02 — Dünyanın en iyi ana sayfaları: tasarım, hız, içerik, dönüşüm, SEO

Hazırlanma tarihi: 30 Kasım 2026
Amaç: HijyenLab'ın yeni ana sayfasını (logolu ıslak havlu; ana sayfada fiyat yok; logo yükleyip fiyat alınan "Tasarım Atölyesi"; telefonda yaklaşık 24 ekran boyu; yaklaşık 1,9 MB) dünya ölçütleriyle karşılaştırmak için "en iyi uygulama" listesi çıkarmak.

---

## 0. Yöntem ve dürüstlük notu (önce bunu okuyun)

Bu ortamda sitelerin çoğuna doğrudan erişim **kapalıydı**. apple.com, stripe.com, linear.app, web.dev, httparchive.org, nngroup.com, web.archive.org ve teardown siteleri (uirip.pages.dev, anthonyhobday.com) açılmadı. PageSpeed Insights API'si de günlük kota dolduğu için yanıt vermedi. **Bu yüzden hiçbir ana sayfayı kendim açıp ölçmedim.** Ekran sayısı, bayt ve Lighthouse gibi rakamları ben ölçmedim; hepsi aşağıdaki kaynaklardan alındı.

Kullanılan yollar:
1. **raw.githubusercontent.com** erişilebildi. Bu sayede şu birincil metinler **ham hâliyle okundu**:
   - web.dev vaka çalışmalarının kaynak dosyaları (`GoogleChrome/web.dev` deposu, `src/site/content/en/blog/<vaka>/index.md`).
   - HTTP Archive **Web Almanac 2025** bölümleri (`HTTPArchive/almanac.httparchive.org`, `src/content/en/2025/*.md`).
   - Topluluk tarafından hazırlanan "DESIGN.md" marka çözümlemeleri (`VoltAgent/awesome-design-md`). Bunlar üçüncü taraf yorumudur.
2. **WebSearch** arama özetleri (makaleler, ajans vaka çalışmaları, Baymard, NN/g, Gartner, Google). Bunların sayfalarını açamadım; bilgi arama motorunun çıkardığı özetten geliyor.

**Etiketler:**
- **[D] Doğrulanmış:** Birincil kaynağın ham metnini okudum (web.dev kaynak dosyası, Web Almanac kaynak dosyası).
- **[İ] İkincil:** Arama özetinden alındı. Kaynak güvenilir olabilir (ör. Google, Gartner, NN/g, Baymard) ama sayfayı kendim açmadım.
- **[Ü] Üçüncü taraf / zayıf:** Teardown blogu, ajansın kendi vaka sayfası, yapay zekâyla üretilmiş tasarım dosyası, tarihi belirsiz ya da kendi içinde çelişen rakamlar.
- **[T] Tahmin:** Benim çıkarımım; kaynakta açıkça yazmıyor.

Bulunamayan bilgiler "bilinmiyor" diye yazıldı. Boşluk doldurmak için rakam uydurulmadı.

---

## 1. Önce zemin: dünyada "ortalama" ana sayfa ne durumda? (Web Almanac 2025) [D]

Kaynak: https://raw.githubusercontent.com/HTTPArchive/almanac.httparchive.org/main/src/content/en/2025/page-weight.md (yayın adresi: https://almanac.httparchive.org/en/2025/page-weight)

| Ölçüt (Temmuz 2025, HTTP Archive taraması) | Değer |
|---|---|
| Medyan **mobil ana sayfa** ağırlığı | **2.559 KB (yaklaşık 2,56 MB)**; masaüstünde 2.862 KB |
| Mobil sayfa dağılımı (tüm sayfalar) | %25'lik dilim 1.127 KB · medyan 2.164 KB · %75'lik dilim 4.119 KB · %90'lık dilim 8.337 KB |
| Medyan mobil ana sayfada türlere göre ağırlık | Görsel 911 KB · JS 632 KB · font 122 KB · CSS 77 KB · HTML 22 KB |
| 2015'ten 2025'e medyan mobil ana sayfa | 845 KB'den 2.362 KB'ye (+%202,8) |

Kaynak: https://raw.githubusercontent.com/HTTPArchive/almanac.httparchive.org/main/src/content/en/2025/performance.md

| Core Web Vitals (CrUX saha verisi) | Değer |
|---|---|
| CWV'nin üçünde de "iyi" olan siteler (2025) | **Mobilde %48**, masaüstünde %56 (2021'de mobil %32 idi) |
| En popüler 1.000 site | Mobilde %51, masaüstünde %59 iyi CWV |
| **Ana sayfalar ile iç sayfalar** | Ana sayfaların mobilde yalnızca **%45**'i iyi; iç sayfalarda bu oran %56. Yani ana sayfa genelde sitenin en yavaş sayfası |
| LCP "iyi" oranı | Masaüstünde %74, mobilde %62 |
| LCP öğesi görsel olan sayfalar | Masaüstünde %85,3, mobilde %76 |
| LCP görselinde `fetchpriority="high"` kullanımı | Mobilde %17; preload kullanımı %2,1–2,2 |
| INP iyi (ana sayfa) | Masaüstünde %97, **mobilde %80** |
| CLS iyi | Masaüstünde %72, mobilde %81 |

Kaynak: https://raw.githubusercontent.com/HTTPArchive/almanac.httparchive.org/main/src/content/en/2025/seo.md

- `<title>` sayfaların %98,5'inde var. Meta description ise yalnızca **%67**'sinde var.
- Ana sayfaların %50'sinde yapılandırılmış veri var; JSON-LD kullanımı %43. En yaygın türler: WebSite %36, SearchAction %28, Organization %26.
- `hreflang` sayfaların yaklaşık %20'sinde kullanılıyor ve en çok ana sayfada.

Kaynak: https://raw.githubusercontent.com/HTTPArchive/almanac.httparchive.org/main/src/content/en/2025/accessibility.md

- Medyan Lighthouse Erişilebilirlik puanı yaklaşık 85.
- Yeterli renk kontrastına sahip mobil site oranı yalnızca **%30–31**.
- Görsellerin yaklaşık %50'sinde alt metni ya boş ya da 10 karakterden kısa. Alt metinlerin %8,5'i ".jpg/.png" gibi dosya uzantısıyla bitiyor.

**HijyenLab için anlamı [T]:** 1,9 MB, dünya medyan mobil ana sayfasının (2,56 MB) **altında**, %25'lik dilim (1,1 MB) ile medyan arasında. Bu yüzden ağırlık başlı başına sorun değil. Asıl belirleyici, ilk ekranın (LCP) ne kadar sürede çizildiği ve JS'in ana iş parçacığını ne kadar meşgul ettiği.

---

## 2. Dikkat ve sayfa uzunluğu araştırmaları

| Bulgu | Kaynak | Etiket |
|---|---|---|
| Kullanıcılar sayfa görüntüleme süresinin **%57'sini ilk ekranda**, **%74'ünü ilk iki ekranda** (2160 px'e kadar) geçiriyor. İkinci ekrana %17, geri kalan tüm sayfaya %26 düşüyor. Ekranın altına inince dikkatin keskin düştüğü örüntü 2010'dan 2018'e değişmedi. | NN/g, "Scrolling and Attention" (2018): https://www.nngroup.com/articles/scrolling-and-attention/ | [İ] |
| Baymard'ın mobil ana sayfa testlerinde katılımcıların **%70'i ana sayfanın neredeyse tamamını aşağı-yukarı kaydırarak hızla taradı**. Yani mobilde "ekranın altı" masaüstündeki kadar keskin bir sınır değil. | https://baymard.com/research-articles/mobile-homepage-usability | [İ] |
| Ana sayfa karuselleri: yaklaşık yarısı pratikte başarısız; %46'sında UX sorunu var. Kullanıcılar tam tur dönmeden ya tıklıyor ya da geçip gidiyor. Baymard mobilde otomatik döndürmeyi önermiyor. | https://baymard.com/research-articles/homepage-carousel | [İ] |
| NN/g kaynaklı alıntılar: otomatik dönen karuseldeki içerik bulunamıyor (2013); "banner körlüğü" etkisi var. | Smashing Magazine üzerinden: https://smashingmagazine.com/2016/07/ten-requirements-for-making-home-page-carousels-work-for-end-users | [İ] (NN/g'nin asıl metni açılamadı) |

**Sonuç [T]:** Uzun sayfa tek başına hata değil, çünkü mobil kullanıcı tarıyor (Baymard %70). Ama dikkat ilk 2 ekranda toplanıyor (NN/g %74). Bu yüzden değer önerisi, kanıt ve ana eylem ilk 2 ekranda **tamamlanmalı**. 24 ekranın geri kalanı "isteyen için derinlik" olmalı, satışın taşıyıcısı olmamalı.

---

## 3. Site site inceleme

> Uyarı: "Bölüm sayısı" ve "uzunluk" için hiçbir sitede güvenilir, tarihli, ölçülmüş bir kaynak bulamadım. Yalnızca kaynağın açıkça belirttiği yerlerde rakam verildi. Ana sayfalar haftalık değişir; aşağıdakiler kaynağın tarihindeki durumu yansıtır.

### 3.1 Apple (apple.com)
- **İlk ekran / yapı:** Uçtan uca ürün "karoları" art arda diziliyor; açık ve koyu zeminler sırayla geliyor. Her karoda ortalanmış bir başlık, kısa bir slogan ve iki küçük mavi hap biçimli düğme var. [Ü] Kaynaklar: https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/apple/DESIGN.md · https://webflow.com/blog/apple-homepage-history
- **Düğme stratejisi:** Tek bir etkileşim rengi (mavi) kullanılıyor; karo başına iki eylem var (bilgi al / satın al). Düğme metinlerinin "Learn more / Buy" olduğu kaynaklarda kesin teyit edilmedi. [Ü]
- **Ağırlık ve hız:** Rakamlar çelişkili. Harvv teardown'unun Ağustos 2026 PDF'i **4,5 MB** medyan ağırlık ve küçük dokunma hedefi oranı %11 diyor. Ekim 2026 web sürümü **1,7 MB**, mobil lab LCP 224 ms ve küçük dokunma hedefi oranı %6 diyor. [Ü] https://harvv.com/research/apple-com · Ayrıca daha eski bir SEO denetiminde apple.com/sg için 54 istek ve yaklaşık 7,99 MB ölçülmüş (tarihi belirsiz). [Ü] https://seositecheckup.com/seo-audit/www.apple.com/sg
- **Mobil:** Yerleşim telefon ve masaüstü genişliğinde bozulmuyor (Harvv). [Ü]
- **SEO / yapılandırılmış veri / çok dillilik:** Kaynaklı bilgi bulunamadı. Apple'ın 100'ü aşkın ülke sitesi var [T].
- **Ders:** Ürün başına "bir karo, bir mesaj, en fazla iki eylem". Fotoğraf her şeyi taşıyor, metin çok kısa.

### 3.2 Stripe (stripe.com)
- **İlk ekran:** İmza niteliğinde, animasyonlu bir "gradient mesh" arka plan sayfanın üst üçte birini kaplıyor. [Ü] Bunun WebGL ile ("minigl" adlı küçük bir kütüphane) çizildiği tersine mühendislikle gösterildi. [İ] https://www.bram.us/2021/10/13/how-to-create-the-stripe-website-gradient-effect
- **Düğme stratejisi:** "Her bantta tek bir dolu (filled) indigo düğme". Pazarlama yüzeylerindeki tek dolu düğme bu. [Ü] (DESIGN.md çözümlemesi: https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/stripe/DESIGN.md). Teardown'lara göre iki eylem var: kendi kendine başlama (self-serve) ve kurumsal satış. [Ü] https://swipefiles.com/teardowns/stripes-homepage
- **Hız / erişilebilirlik:** Stripe'ın kendi mühendislik yazısı istemci tarafı performansa, erişilebilirlik ihtiyaçlarına ve eski tarayıcılar için yedek çözümlere dikkat ettiklerini söylüyor. [İ] https://stripe.com/en-br/blog/connect-front-end-experience · Etkileşimli küre yazısında en büyük teknik zorluğun "canlı küre ile tarayıcıyı çökertmemek arasındaki denge" olduğu belirtiliyor. [İ] https://stripe.com/fr-cz/blog/globe · CWV rakamı bulunamadı.
- **Çok dillilik:** URL'de dil-ülke öneki var (ör. /en-br/, /fr-cz/). Bu, arama sonuçlarındaki adreslerde görülüyor. [İ]
- **Ders:** Görsel gösteri tek bir yerde; geri kalan sayfa sakin. Tek dolu düğme kuralı uygulanıyor. Ağır animasyon için yedek düşünülmüş.

### 3.3 Shopify (shopify.com)
- **Tasarım:** İki ayrı "iz" var. Pazarlama tarafı siyah zeminde, tam genişlik fotoğrafla sinematik. İşlem tarafı (fiyat, kayıt) açık zeminde. Tüm düğmeler hap biçiminde. [Ü] https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/shopify/DESIGN.md
- **Hız (platform olarak):** Shopify'a göre Ocak–Şubat 2026'da satış yapan mağazaların %93'ünün vitrini "hızlı". Shopify bunun nedensellik değil korelasyon olduğunu kendisi belirtiyor. [İ] https://www.shopify.com/enterprise/blog/shopify-site-speed · Üçüncü taraf bir örneklemde tüm CWV'yi geçme oranı: Shopify %76, Wix %66, WooCommerce %35. [Ü] https://branvas.com/blogs/news/ecommerce-site-speed-benchmarks
- **Ders:** Pazarlama sayfası duygusal ve sinematik, dönüşüm sayfası sade ve açık. İkisi ayrılmış.

### 3.4 Airbnb
- **İlk ekran:** Ana sayfanın kendisi bir arama aracı. 2025 Yaz Sürümü'yle Konaklama / Deneyimler / Hizmetler sekmeleri geldi; "Ara" düğmesi tek marka rengiyle (Rausch #ff385c) öne çıkıyor. [İ] https://news.airbnb.com/product-releases/airbnb-2025-summer-release/ · [Ü] DESIGN.md
- **Hız ölçümü:** Airbnb kendi bileşik puanını kullanıyor: "Page Performance Score" (0–100, gerçek kullanıcı verisinden). Ağırlıklar: TTFCP %35, FID %30, TTFMP %15, TBT %15, CLS %5. FID artık yerini INP'ye bıraktı. [İ] https://medium.com/airbnb-engineering/measuring-web-performance-at-airbnb-122da8d3ea3f · HTTP streaming ile yükleme süresini iyileştirdiler. [İ] https://medium.com/airbnb-engineering/improving-performance-with-http-streaming-ba9e72c66408
- **Ders:** Ana sayfa = ürünün ilk adımı. HijyenLab'da bunun karşılığı, Tasarım Atölyesi'nin (logo yükleme) ana sayfada ilk eylem olması [T].

### 3.5 Amazon
- **Yapı:** Kişiselleştirilmiş ana sayfa; son alışveriş ve gezinme geçmişine göre ilgili ürünleri öne çıkarıyor. [İ] https://www.aboutamazon.com/md/news/retail/amazon-homepage-redesign-features · Baymard 92 Amazon sayfa tasarımını incelemiş; ayrıntılar ücretli. [İ]
- **Hız efsanesi:** "Her 100 ms gecikme %1 satış kaybettirdi" (Greg Linden, yaklaşık 2006). **Ham verisi hiç yayımlanmadı.** Web Performance Calendar bunu en sık alıntılanan ama en zayıf dayanaklı çalışmalardan biri sayıyor. [Ü] https://calendar.perfplanet.com/the-inconvenient-truth · https://www.conductor.com/academy/page-speed-resources/faq/amazon-page-speed-study
- **Ders:** Bu rakamı sunumda "kanıt" diye kullanmayın. Yerine 5. bölümdeki A/B testli web.dev vakalarını kullanın.

### 3.6 IKEA
- **Hız:** Resmî bir IKEA CWV vaka çalışması **bulunamadı**. IKEA Digital ve Akamai'nin ortak webinarında gerçek kullanıcı verisi, mobil/masaüstü farkı ve üçüncü taraf JS ödünleşimi anlatılıyor; rakam verilmiyor. [İ] https://www.brighttalk.com/webcast/13169/364903 · Bir kişisel Notion sayfasında "LCP 41,58 sn'den 1,84 sn'ye" gibi iddialar var; yöntemi belirsiz, **kullanmayın**. [Ü]
- **UX:** Baymard'da IKEA için ayrıntılı vaka ve tasarım örnekleri var (ücretli). [İ] https://baymard.com/ux-benchmark/case-studies/ikea
- Bölüm sayısı ve ağırlık: bilinmiyor.

### 3.7 Dyson
- **Yaklaşım:** Site, "neden farklı göründüğünü" anlatan bir ürün eğitimi alanı olarak kullanılıyor. Doğrudan satış (DTC) ile Demo Store'lar birlikte yürütülüyor. Sanal mağazada ürünler üç boyutlu inceleniyor. [İ] https://nogood.io/2025/05/06/dyson-marketing/ · https://www.dyson.com/discover/innovation/rethinking-technology/reinventing-retail-virtual-dyson-demo-store
- **Ölçek:** Global yeniden markalamada 2.000'i aşkın sayfa var. [Ü] https://contra.com/p/YFcMFOeW-dyson-website-launch
- **Eleştiri:** Mühendislik öncelikli; estetik ve sayısal metrikler UX'in önüne geçiyor (görüş yazısı). [Ü] https://core77.com/posts/123610/Dyson-Bad-Design-Incredible-Revenues · Bir SEO denetiminde dyson.co.uk 72/100 aldı, render-blocking kaynak uyarısı var. [Ü] https://seositecheckup.com/seo-audit/www.dyson.co.uk
- **Ders:** Teknik farkı görsel olarak kanıtlamak (kesit, demo videosu). HijyenLab'da bunun karşılığı kumaş, nem ve baskı kalitesinin yakın çekimi [T].

### 3.8 Nike
- **Tasarım:** Fotoğraf öncelikli. Kampanya görselinin üstüne dev, büyük harfli Futura başlık; altında nötr ve neredeyse tek renkli perakende arayüzü; hap biçimli siyah düğmeler. [Ü] https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/nike/DESIGN.md
- **Mobil:** Navigasyon sadeleştirilmiş; bazı kategorilere ulaşmak daha çok dokunuş gerektiriyor. Görsel ve tipografi güçlü, site hızlı yükleniyor (2023 görüş yazısı). [Ü] https://medium.com/marketing-in-the-age-of-digital/unleashing-the-power-of-nikes-digital-realm-a-journey-through-desktop-and-mobile-ux-excellence-ebba69178b04
- CWV ve bölüm sayısı: bilinmiyor.

### 3.9 Linear (linear.app)
- **Tasarım:** Neredeyse siyah zemin (#010102), tek kromatik vurgu rengi (lavanta-mavi #5e6ad2). [Ü] DESIGN.md: https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/linear.app/DESIGN.md
- **İçerik yapısı:** Sayfa bir makale gibi ilerliyor; her bölüm tek bir fikri işliyor ve gücünü "dışarıda bıraktıklarından" alıyor. İkonlar mesajı taşımıyor, ritmi belirliyor. [Ü] https://iconic.iconbuddy.com/p/iconic-07-how-linears-landing-page-uses-icons · Landing Doctor 86/100 puan vermiş ve "sonucu adlandırma" eksikliğine dikkat çekmiş (kendi tanıtım aracı). [Ü] https://landingdoctors.com/teardowns/linear-app
- Hız rakamı: güvenilir kaynak yok.
- **Ders:** "Bir bölüm = bir fikir" kuralı. Bölüm sayısını azaltmak için en etkili ölçüt bu.

### 3.10 Notion
- **İlk ekran:** Koyu lacivert bir kahraman bandı ve marka renkli illüstrasyonlar var. [Ü] DESIGN.md. Ana düğme "Get Notion free" ve e-posta alanı yok; doğrudan kayıt bağlantısı veriyor. [Ü] https://uirip.pages.dev/blog/teardowns/notion (sayfa açılamadı, arama özeti)
- "Request a demo" düğmesinin ana sayfada olduğu teyit edilemedi.
- Çok dillilik: notion.com/fr, /de, /da, /nb, /sv, /fi gibi dil önekli yollar arama sonuçlarında görülüyor. [İ]
- **Ders:** Ana eylemde sürtünme yok (form alanı yok). HijyenLab'da bunun karşılığı "logonu yükle", kayıt formu değil [T].

### 3.11 Tesla
- **İlk ekran:** Tam ekran (100vh) sinematik araç fotoğrafı, çok az arayüz katmanı. [Ü] https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/tesla/DESIGN.md
- **Düğme stratejisi:** Tek kromatik renk (mavi #3E6AE1) **yalnızca ana eylem** için kullanılıyor ("Order Now"). İkincil düğme beyaz: "View Inventory". Finansman/promosyon satırı da aynı mavide, böylece teşvik ile eylem görsel olarak bağlanıyor. [Ü] https://www.plerdy.com/blog/tesla-homepage-web-design-review
- **Yapı:** Tam ekran bölümler; kahramanda nokta göstergeli karusel kullanılıyor. [Ü]
- **Ders:** Renk = eylem. Ana eylem rengi başka hiçbir yerde kullanılmamalı.

### 3.12 Hermès / LVMH (lüks)
- **Hermès:** Ocak 2026'da "Venture Beyond" kampanyasıyla ana sayfada her bölüm için bir el çizimi illüstrasyon kullanıldı (toplam 12; 2–15 Ocak). Sitede ilk kez illüstrasyon kullanıldı; navigasyon bir "keşfe" dönüştürüldü. [İ] https://domusweb.it/en/news/2026/01/07/herms-new-website.html · https://fastcompany.com/91471305/hermes-hand-illustrated-website-is-the-u
- **Hız:** 2026 öncesine ait bir kişisel analizde Lighthouse performans puanı 38. [Ü] UX Collective'e göre lüks markaların UX'i "kötü ama işi görüyor" (Mayıs 2025). [Ü] https://uxdesign.cc/you-cant-sit-with-us-why-luxury-brands-are-so-desperately-bad-at-ux-0a9d945ae88d
- **Lüks için hızın değeri [D]:** Deloitte/Google "Milliseconds Make Millions" çalışmasında hız etkisinin **en yüksek olduğu dikey lüks**: 0,1 sn iyileşme "İletişim" sayfasına geçişi %20,6, ürün sayfasından sepete geçişi %40,1 artırdı. https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/milliseconds-make-millions/index.md
- **Farfetch (lüks perakende) [D]:** LCP'deki her +100 ms, dönüşümü ortalama **−%1,3** etkiliyor. CLS'deki her −0,01, çıkış oranını **−%3,1** düşürüyor. TTI'deki her 1 sn azalma dönüşümü %2,8 artırıyor. Ürün sayfasında 600 ms'den fazla kazanç sağlandı; A/B testinde dönüşüm +%1–5. https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/farfetch/index.md

### 3.13 Patagonia
- **Yapı:** Ana sayfa sık sık çevre kampanyaları ve aktivizm içeriğiyle açılıyor. Ürün arayan ziyaretçi misyon içeriğini kaydırıp geçmek zorunda kalıyor: "misyon inananları dönüştürür, ürün alıcıları ürünler dönüştürür" (Landing Doctor, Temmuz 2026). İade politikası yalnızca alt bilgide; daha görünür olması öneriliyor. [Ü] https://landingdoctors.com/de/teardowns/patagonia-com
- **Ajansın anlatımı:** E-ticaret sitesi aktivizm ve içerik için bir marka merkezi olarak tasarlanmış. Bağlama duyarlı, kayan bir eylem düğmesi her sayfada en belirgin çağrı. [Ü] https://basicagency.com/case-studies/patagonia-ecommerce-website
- **Ders:** Değer ve misyon anlatısı ile satın alma yolunun dengesi. HijyenLab'da sürdürülebilirlik ve sertifika bölümleri ana eylemin önüne geçmemeli [T].

### 3.14 Salesforce (B2B yazılım)
- **İlk ekran:** Bölgeye ve tarihe göre değişen kahraman mesajları var (ör. "Hey, AI. Meet the #1 CRM"; "Watch demo"). Agentforce bir ürün kartı ve "Digital Workforce" bölümü olarak yer alıyor. Bu durum, kahramanın sürekli test edildiğini ya da döndürüldüğünü düşündürüyor; kaynaklar bunu teyit etmiyor. [İ] https://www.salesforce.com/
- **Ücretsiz deneme:** Demo sayfasında "Try Salesforce for free. No credit card required, no software to install." yazıyor. [İ] https://www.salesforce.com/ca/products/demos/
- **B2B alıcı davranışı [İ]:** Gartner'a göre B2B alıcıların **%67'si satış temsilcisiz bir deneyimi tercih ediyor** (Ağustos–Eylül 2025, 646 alıcı). Önceki ölçüm %61'di (2024, 632 alıcı). Mayıs 2026 açıklamasına göre alıcıların %70'i tamamen dijital, self-servis satın almayı tercih ediyor. https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience · https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights
- **Ders:** "Demo izle / ücretsiz dene / kart gerekmez" gibi sürtünmeyi düşüren mikro metin. Ayrıca self-servis yol (HijyenLab: atölyede anında fiyat) B2B'de artık beklenti.

### 3.15 Siemens ve Bosch (B2B sanayi)
- **Siemens:** Ana sayfa ve bölge sayfaları Siemens Xcelerator (açık dijital iş platformu, Haziran 2022) ve Building X gibi platformları öne çıkarıyor. [İ] https://press.siemens.com/global/en/pressrelease/siemens-launches-siemens-xcelerator-open-digital-business-platform-accelerate-digital · siemens.com'da bir **`llms.txt`** dosyası var ve "tüm sayfalar yapay zekâ için temiz Markdown olarak mevcut" diyor. Ana bölümler: Products & Services, Company, Partner Ecosystem, Press & IR. [İ] https://www.siemens.com/llms.txt · Siemens marka yenilemesi (MetaDesign) 2024'te tasarım ödülleri aldı. [İ] https://metadesign.com/en/work/siemens · Çok dillilik: ülke-dil yolları (ör. /at/de, /sl-SI, /il/he). [İ]
- **Bosch:** bosch.com'da ön yüzün baş ajansı yeniden yazım yerine **framework göçünü** savunmuş. Sonuç: Lighthouse puanında +20 puan ve mobil performansta +%35; uygulama 6 aydan kısa sürmüş (ajansın kendi beyanı). [Ü] https://experienceone.com/en/projects/bosch-com-migration
- **Ders:** Sanayi devleri ana sayfayı bir "kapı" olarak kullanıyor: segmentlere ayırma, platformlar, yatırımcı ve basın. Yapay zekâ ile aranabilirlik (llms.txt) yeni bir başlık oldu. HijyenLab için `llms.txt` ucuz ve hızlı bir kazanım [T].

### 3.16 Mercedes-Benz
- **Yapı:** mercedes-benz.com yeniden lansmanında site "premium marka dergisi" (e-zine) tarzında kurgulanmış; Mercedes-Benz.tv ve Reporter siteye katılmış (Red Dot). [İ] https://www.red-dot.org/project/mercedes-benzcom-19060
- **Hız:** Ajans vakasında Lighthouse puanının bir yılda **30'dan 91'e** çıktığı söyleniyor. Ancak sayfa "One smart Web" başlıklı ve metin smart platformundan bahsediyor; hangi markaya ait olduğu belirsiz. [Ü] https://experienceone.com/en/projects/one-smart-web · Vans platformu: 60'tan fazla pazara 1 yılda global yayın, 77 canlı pazar, "+%90 performans". [Ü] https://www.experienceone.com/en/projects/mercedes-benz-vans-marketing-platform
- **Erişilebilirlik:** Grup sitesinde ayrı bir erişilebilirlik sayfası var. [İ] https://group.mercedes-benz.com/accessibility
- **Otomotiv kıyası, Renault [D]:** 10 milyon ziyaretlik açılış sayfası verisinde **LCP'deki 1 sn iyileşme hemen çıkma oranını 14 puan düşürüyor, dönüşümü (tamamlanan potansiyel müşteri formu) %13 artırıyor**. İlk 5 Avrupa pazarında hızlı LCP'li ziyaretçi oranı %51'den %73'e çıktı. https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/renault/index.md

---

## 4. Hız vakaları (web.dev ve diğerleri): ayrıntı tablosu

Tüm [D] satırlarının ham kaynağı: `https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/<ad>/index.md`. Yayındaki adresleri parantez içinde verildi.

| Şirket (sektör) | Ne yaptı | Teknik ölçüt değişimi | İş sonucu | Yöntem | Etiket |
|---|---|---|---|---|---|
| **Vodafone İtalya** (telekom) — web.dev/case-studies/vodafone | Widget'ı sunucu tarafında çizdi, kritik HTML'i SSR yaptı, kahraman görseli yeniden boyutlandırıldı, SVG optimize edildi, kritik olmayan kaynaklar ertelendi | LCP %31 daha iyi (8,3 sn → 5,7 sn) | **Satış +%8**, potansiyel müşteri/ziyaret +%15, sepet/ziyaret +%11 | Sunucu tarafı A/B testi, %50/%50; günde ~100 bin tıklama ve ~34 bin ziyaret; görsel ve işlevsel fark yok | [D] |
| **Rakuten 24** (e-ticaret) — web.dev/case-studies/rakuten | CWV optimizasyonu (görsel farkı olmayan sürüm) | Mobil yük testinde 0,4 sn daha erken; CLS %92,72 daha iyi; TTFB %18 daha iyi | **Ziyaretçi başına gelir +%53,37**, dönüşüm +%33,13, ortalama sepet +%15,2, süre +%9,99, çıkış oranı −%35,12 | 1 ay A/B testi, %50/%50 | [D] |
| Rakuten 24 (korelasyon) | — | İyi LCP (≤1 sn) | Dönüşüm en fazla +%61,13, ziyaretçi başına gelir +%26,09 | Saha verisi (web-vitals kütüphanesi) | [D] |
| **Yahoo! JAPAN News** (yayın) — web.dev/case-studies/yahoo-japan-news | CLS düzeltmesi | CLS 0,2 iyileşti; zayıf URL sayısı −%98 | **Oturum başına sayfa görüntüleme +%15**, oturum süresi +%13, hemen çıkma −1,72 puan | Korelasyon | [D] |
| **The Economic Times** (yayın) — web.dev/case-studies/economic-times-cwv | Reklam alanı için yer tutucu, font-display: swap, Brotli (JS %15, HTML %18 daha küçük) | LCP 4,5 sn → 2,5 sn; CLS 0,25 → 0,09 | **Hemen çıkma oranı genel olarak −%43** | Origin genelinde CrUX | [D] |
| **Tokopedia** (e-ticaret) — web.dev/case-studies/tokopedia | LCP öğesi SSR, preload, WebP, lazy load | LCP 3,78 sn → 1,72 sn (−%55) | Ortalama oturum süresi +%23; ayrı vakada **TO +%35, dönüşüm +%8** | Performans panosu ve kültür | [D] |
| **redBus** (seyahat) — web.dev/case-studies/redbus-inp | Kaydırma işleyicisine debounce, uzun görevleri bölme | Sayfa INP'si %72 daha iyi | **Satış +%7** | RUM (p95 INP) | [D] |
| redBus (önceki dönem) | CLS'yi sıfırlama, üçüncü taraf script düzenleme | CLS 1,65 → 0; TTI ~8 sn → ~4 sn; TBT ~1200 → ~700 ms | Mobil dönüşüm +%80–100, alan sıralamasında artış | — | [D] |
| **Swappie** (e-ticaret) — web.dev/case-studies/swappie | CWV odaklı 3 aylık çalışma | — | Göreli mobil dönüşüm %24 → %34; **mobil gelir +%42** | — | [D] |
| **NDTV** (yayın) — web.dev/case-studies/ndtv | LCP optimizasyonu | LCP 3,0 sn → 1,6 sn (−%55) | Hemen çıkma −%50 (diğer ürün değişiklikleriyle birlikte) | — | [D] |
| **Agrofy** (B2B tarım pazaryeri) — web.dev/case-studies/agrofy | Kod tabanı yenileme, render-blocking JS %100 azaldı | LCP %70, CLS %72, uzun görevler %72 daha iyi | **Yükleme sırasında terk %3,8'den %0,9'a (−%76)** | Trafiğin %20'sinde kademeli açılış | [D] |
| **Renault** (otomotiv, potansiyel müşteri formu) — web.dev/case-studies/renault | LCP ölçümü ve optimizasyonu | 1 sn LCP iyileşmesi | **Hemen çıkma −14 puan, form dönüşümü +%13** | 10 milyon ziyaret, korelasyon | [D] |
| **Farfetch** (lüks) — web.dev/case-studies/farfetch | Ana iş parçacığını rahatlatma | Ürün sayfasında 600 ms'den fazla kazanç | +100 ms LCP başına dönüşüm −%1,3; A/B testinde **dönüşüm +%1–5** | Korelasyon ve A/B | [D] |
| **Nikkei** (yayın, PWA) — web.dev/case-studies/nikkei | Prefetch, PWA | %75 daha hızlı yükleme | Abonelik dönüşümü +%58, günlük aktif kullanıcı +%49 | — | [D] |
| iCook (yemek) | Sabit reklam alanları | CLS %15 daha iyi | Reklam geliri +%10 | — | [D] (web.dev/vitals-business-impact) |
| Lazada / GYAO | Hızlı kazanımlar | LCP 3 kat / 3,1 kat | Mobil dönüşüm +%16,9 / TO +%108 | — | [D] (aynı derleme) |
| Nykaa, Cdiscount, Tencent Video, AliExpress, Flipkart, GEDI, NIKKEI STYLE | — | — | Nykaa: LCP %40 → organik trafik +%28 (2. ve 3. kademe şehirler) · Cdiscount: Black Friday'de gelir +%6 · Tencent Video: TO +%70 · AliExpress: CLS 10 kat, LCP 2 kat → hemen çıkma −%15 · Flipkart: hemen çıkma −%2,6 · GEDI: CLS −%77 → hemen çıkma −%8 · NIKKEI STYLE: LCP %18 → oturum başına sayfa +%9 | — | [D] (derleme listesi; tek tek vaka metni okunmadı) |

**Genel araştırmalar**
- **Deloitte/55 için Google "Milliseconds Make Millions" (37 marka, Avrupa ve ABD, mobil) [D]:** 0,1 sn iyileşmeyle perakendede ürün sayfasından sepete geçiş +%9,1 ve harcama +%9,2. Lükste sepete geçiş +%40,1. Seyahatte rezervasyon +%10. **Potansiyel müşteri (lead gen) sitelerinde form gönderim sayfasına ilerleme +%21,6**, sayfa görüntüleme +%7. https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/milliseconds-make-millions/index.md · Rapor: https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf
- **Google/SOASTA 2017 [İ]:** Yükleme süresi 1 sn'den 3 sn'ye çıkınca hemen çıkma olasılığı +%32; 1 sn'den 10 sn'ye çıkınca mobilde +%123. https://thinkwithgoogle.com/data/page-load-time-statistics · https://business.google.com/uk/think/marketing-strategies/mobile-page-speed-load-time/
- **CWV eşikleri [D]:** Saha verisinde %75'lik dilime göre: LCP ≤2,5 sn, CLS ≤0,1, INP ≤200 ms "iyi". https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/defining-core-web-vitals-thresholds/index.md

---

## 5. Karşılaştırma matrisi (özet)

| Site | İlk ekran | Ana eylem stratejisi | Görsel/video | Hız verisi | Not |
|---|---|---|---|---|---|
| Apple | Ürün karosu, tam genişlik fotoğraf | Karo başına 2 küçük mavi düğme | Fotoğraf ağırlıklı | Çelişkili (1,7 ile 4,5 MB arası) [Ü] | Metin minimum |
| Stripe | Animasyonlu gradient + net değer cümlesi | Bant başına tek dolu düğme; self-serve ve satış | WebGL, tek gösteri alanı | Yok | Performans ve yedek çözüm vurgusu [İ] |
| Shopify | Siyah zemin, sinematik | Hap düğme | Tam genişlik fotoğraf/video | Platform: %93 "hızlı" [İ] | Pazarlama ve işlem ayrı |
| Airbnb | Arama aracı = ana sayfa | "Ara" (tek renk) | Fotoğraf | Kendi PPS puanı [İ] | Ürün ilk ekranda |
| Amazon | Kişiselleştirilmiş raflar | Ara / satın al | Ürün görselleri | 100 ms = %1 efsanesi [Ü] | — |
| IKEA | Bilinmiyor | Bilinmiyor | Oda sahneleri [T] | RUM, rakam yok [İ] | — |
| Dyson | Büyük panel ve kısa iddia | Kategoriye yönlendirme | Ürün eğitimi, 3B, video | SEO 72/100 [Ü] | Teknik kanıt |
| Nike | Kampanya görseli + dev başlık | Siyah hap düğme | Tam genişlik fotoğraf | Yok | Mobil menü sade |
| Linear | Koyu, ürün ekranı | Tek vurgu rengi | Ürün arayüzü görselleri | Yok | Bölüm başına tek fikir |
| Notion | Lacivert bant, illüstrasyon | "Get Notion free", form yok | İllüstrasyon | Yok | Sürtünmesiz başlangıç |
| Tesla | 100vh araç fotoğrafı | Tek mavi = ana eylem; beyaz = ikincil | Sinematik fotoğraf, karusel | Yok | Renk = eylem |
| Hermès | El çizimi illüstrasyon (2026) | Keşif odaklı | İllüstrasyon + ürün | Lighthouse 38 (eski) [Ü] | Lükste hız etkisi en yüksek [D] |
| Patagonia | Aktivizm kampanyası | Kayan bağlama duyarlı düğme | Belgesel fotoğraf | Yok | Misyon–satış gerilimi |
| Salesforce | Dönen kahraman mesajları | Demo izle / ücretsiz dene | Video/demo | Yok | B2B'de self-servis beklentisi [İ] |
| Siemens / Bosch | Platform ve segment kapısı | Segmente yönlendirme | Kurumsal görsel | Bosch: Lighthouse +20, mobil +%35 [Ü] | llms.txt [İ] |
| Mercedes-Benz | E-zine / dergi | Model ve konfigüratör [T] | Video + fotoğraf | Lighthouse 30 → 91 (belirsiz) [Ü] | Otomotivde Renault verisi [D] |

---

## 6. En iyi sitelerin ortak 12 ilkesi (kaynaklı)

1. **İlk iki ekran satışı tek başına taşır.** Dikkatin %57'si ilk ekranda, %74'ü ilk iki ekranda (NN/g [İ]). Değer önerisi, kanıt ve ana eylem ilk 2 ekranda tamamlanmalı. Mobil kullanıcı sayfanın geri kalanını tarar (Baymard %70 [İ]); orası derinlik içindir.
   *HijyenLab:* 24 ekranın ilk 2'si "logolu ıslak havlu + Atölye'de logonu yükle + kanıt (referans logoları, numune)" olmalı.
2. **Tek ana eylem, tek eylem rengi.** Tesla'da mavi yalnızca "Order Now" için; Stripe'ta bant başına tek dolu düğme; Airbnb'de tek marka rengi "Ara" düğmesinde (DESIGN.md çözümlemeleri [Ü], Plerdy [Ü]). İkincil eylem görsel olarak geri planda kalır.
   *HijyenLab:* "Logonu yükle, fiyatını gör" tek dolu düğme olmalı; "Numune iste / WhatsApp" ikincil.
3. **Ürünün kendisi ana sayfada başlar.** Airbnb'de arama, Notion'da formsuz "ücretsiz başla", Salesforce'ta "kart gerekmez". B2B alıcıların %67'si temsilcisiz, %70'i tamamen self-servis satın almayı tercih ediyor (Gartner 2025–2026 [İ]).
   *HijyenLab:* Atölye'nin ilk adımı (logo yükleme) ana sayfaya gömülü olmalı. Fiyatın ana sayfada olmaması kabul edilebilir, ama fiyata **tek adımda** ulaşılmalı.
4. **Bir bölüm = bir fikir; az şeyle anlat.** Linear'ın gücü dışarıda bıraktıklarında; Apple'da karo başına tek mesaj ([Ü]). Bölüm sayısını belirleyen şey içerik envanteri değil, karar adımlarıdır.
5. **Görsel gösteri tek yerde, gerisi sakin ve hafif.** Stripe gösteriyi gradient'e ve küreye ayırmış, yedek çözümleri de düşünmüş ([İ]). Mobil medyan ana sayfada görsel 911 KB, JS 632 KB (Almanac [D]); bütçe bunun altında tutulmalı.
6. **LCP öğesini keşfedilebilir ve öncelikli yap.** LCP kaynağı HTML'de görünmeli, `fetchpriority="high"` verilmeli, CDN kullanılmalı (web.dev top-cwv [D]). Mobil sayfaların yalnızca %17'si bunu yapıyor (Almanac [D]). Vodafone, Tokopedia ve Renault kazançlarını büyük ölçüde kahraman görsel ve SSR üzerinden aldı [D].
7. **Yer ayır, kayma olmasın (CLS ≤0,1).** Görsel, video ve dinamik içeriğe açık boyut verilmeli. Yahoo! JAPAN, Economic Times, iCook ve redBus CLS düzeltmesinden doğrudan kazanç gördü [D]. Bu, HijyenLab'daki dinamik atölye önizlemeleri için kritik.
8. **Etkileşim anında yanıt versin (INP ≤200 ms).** Mobil ana sayfaların %20'si INP'de iyi değil (Almanac [D]). redBus INP düzeltmesiyle satışı %7 artırdı [D]. Logo yükleme ve önizleme gibi ağır işler ana iş parçacığını kilitlememeli.
9. **Karuselden kaçın, statik ve net mesaj kullan.** Karusellerin yaklaşık yarısı başarısız; mobilde otomatik döndürme önerilmiyor (Baymard [İ]). Tesla gibi karusel kullanan büyük markalar istisna; kanıt bunlardan yana değil.
10. **Kanıt ve güven sinyali eylemin hemen yanında olsun.** Dyson teknik farkı gösteriyor, Patagonia eleştirisinde iade politikasının görünmezliği ve misyonun ürün yolunu tıkaması öne çıkıyor ([İ]/[Ü]). Güven sinyali (sertifika, iade/numune, referans) ana eylemi desteklemeli, önüne geçmemeli.
11. **Arama motoru ve yapay zekâ için makine okunur kimlik.** Ana sayfada Organization JSON-LD (logo, url, sameAs, contactPoint) önerilen yapı (Google Search Central [İ]); ana sayfaların yalnızca %26'sında var (Almanac [D]). Meta description sayfaların %33'ünde eksik [D]. Siemens `llms.txt` ile yapay zekâya temiz Markdown sunuyor [İ].
12. **Erişilebilirlik ve çok dillilik baştan tasarlanır.** Mobil sitelerin yalnızca %30–31'i kontrast eşiğini geçiyor; görsellerin yarısında alt metin yok ya da yetersiz (Almanac [D]). Hareket için `prefers-reduced-motion` desteklenmeli (MDN [İ]). Dil ve ülke yolları (Stripe /en-br/, Siemens /at/de) ile `hreflang` kullanılmalı; `hreflang` sayfaların yalnızca ~%20'sinde var [D]. Ayrıca **ölç ve A/B test et:** Vodafone, Rakuten ve Farfetch kanıtı sunucu tarafı A/B testiyle elde etti [D].

---

## 7. Core Web Vitals iyileştirmesinin iş sonuçlarına etkisi (kaynaklı vaka rakamları)

> Hepsi web.dev kaynak dosyalarından ham metin olarak okundu [D]. "A/B" etiketli olanlar nedensellik, diğerleri korelasyon gösterir.

**Gelir ve satış**
- Vodafone (A/B): LCP %31 daha iyi → **satış +%8**, potansiyel müşteri/ziyaret +%15, sepet/ziyaret +%11.
- Rakuten 24 (A/B): CWV optimizasyonu → **ziyaretçi başına gelir +%53,37, dönüşüm +%33,13**, ortalama sepet +%15,2, çıkış −%35,12.
- Swappie: CWV çalışması → **mobil gelir +%42** (göreli mobil dönüşüm %24 → %34).
- redBus: INP %72 daha iyi → **satış +%7**. Önceki dönemde TTI ve TBT düşüşüyle mobil dönüşüm +%80–100.
- Farfetch (A/B ve korelasyon): +100 ms LCP = dönüşüm −%1,3; ürün sayfasında 600 ms'den fazla kazanç → dönüşüm +%1–5.
- Cdiscount: üç metrik iyileşti → Black Friday'de gelir +%6. iCook: CLS %15 daha iyi → reklam geliri +%10.
- Nikkei: %75 daha hızlı → abonelik +%58.

**Potansiyel müşteri / form (HijyenLab'a en yakın model)**
- **Renault:** 1 sn LCP iyileşmesi → **form dönüşümü +%13, hemen çıkma −14 puan** (10 milyon ziyaret).
- **Deloitte/Google, lead gen dikeyi:** 0,1 sn iyileşme → **form gönderim sayfasına ilerleme +%21,6**, sayfa görüntüleme +%7.
- **Agrofy (B2B pazaryeri):** LCP %70 daha iyi → yükleme sırasında terk %3,8'den %0,9'a (−%76).
- Vodafone: potansiyel müşteri/ziyaret oranı +%15.

**Etkileşim ve hemen çıkma**
- Economic Times: LCP 4,5 → 2,5 sn ve CLS 0,25 → 0,09 → **hemen çıkma −%43**.
- NDTV: LCP 3,0 → 1,6 sn → hemen çıkma −%50.
- Yahoo! JAPAN News: CLS 0,2 daha iyi → oturum başına sayfa +%15, süre +%13.
- Tokopedia: LCP 3,78 → 1,72 sn → oturum süresi +%23; ayrıca TO +%35 ve dönüşüm +%8.
- AliExpress: hemen çıkma −%15 · GEDI: −%8 · Flipkart: −%2,6 · Tencent Video: TO +%70 · Nykaa: organik trafik +%28 · Lazada: mobil dönüşüm +%16,9 · GYAO: TO +%108.

**Nasıl yaptılar (ortak teknikler) [D]**
- Kritik HTML ve LCP öğesi sunucu tarafında çizildi (Vodafone, Tokopedia).
- Kahraman görsel yeniden boyutlandırıldı, WebP kullanıldı, preload ve `fetchpriority` verildi, kritik olmayan görseller tembel yüklendi.
- Render-blocking ve üçüncü taraf JS ertelendi ya da kaldırıldı (Agrofy'de blocking JS %100 azaldı).
- Reklam ve dinamik içerik için sabit yer ayrıldı (Economic Times, iCook, redBus).
- `font-display: swap` ve Brotli kullanıldı (Economic Times).
- Saha ölçümü yapıldı (web-vitals kütüphanesi, RUM) ve sunucu tarafı A/B testleri kuruldu.

**Uyarı:** "Amazon: 100 ms = %1 satış" alıntısının ham verisi hiç yayımlanmadı [Ü]. Sunumda ana kanıt olarak kullanılmamalı.

---

## 8. HijyenLab için hızlı mukayese ölçütü [T] (yukarıdaki kaynaklara dayanan önerim)

| Ölçüt | Dünya referansı | HijyenLab hedefi |
|---|---|---|
| Mobil ana sayfa ağırlığı | Medyan 2,56 MB [D] | ≤1,5 MB (şu an ~1,9 MB, medyanın altında). İlk ekran için ≤300–500 KB |
| LCP (p75, mobil) | ≤2,5 sn "iyi"; Rakuten ve Renault verisinde ≤1 sn'de dönüşüm belirgin artıyor [D] | ≤2,0 sn, ideal ≤1,2 sn |
| CLS | ≤0,1 [D] | ≤0,05 (atölye önizleme kutularına sabit boyut) |
| INP | ≤200 ms [D] | ≤150 ms (logo yükleme işi ana iş parçacığı dışında) |
| Ana eylem | Tek dolu düğme / tek renk (Tesla, Stripe) [Ü] | "Logonu yükle, fiyatını gör" ilk ekranda; aynı düğme sayfa boyunca tekrar eder |
| İlk 2 ekran | Dikkatin %74'ü burada [İ] | Değer önerisi + atölye girişi + kanıt (referans logoları, numune, teslim süresi) |
| Toplam uzunluk | Sabit bir norm yok; tarama davranışı var [İ] | 24 ekran → her bölüm tek bir karar sorusuna yanıt vermeli; tekrar edenler birleştirilmeli (hedef 10–14 ekran [T]) |
| Karusel | Yaklaşık yarısı başarısız [İ] | Kahramanda karusel olmamalı |
| SEO | Organization JSON-LD %26, meta description %67 [D] | Organization + WebSite JSON-LD (ana sayfada fiyat olmadığı için Offer/fiyat işaretlemesi yok); benzersiz title/description; `llms.txt` |
| Erişilebilirlik | Kontrast geçme oranı %30 [D] | WCAG AA kontrast, anlamlı alt metin, `prefers-reduced-motion` |
| Çok dillilik | Dil-ülke yolları + hreflang ~%20 [D] | TR birincil; EN/AR için /en/, /ar/ yolları + hreflang (ihracat hedefi varsa) |

---

## 9. Kaynak listesi (ana)

**Birincil, ham metin okundu [D]**
- web.dev vakaları (kaynak depo): https://raw.githubusercontent.com/GoogleChrome/web.dev/main/src/site/content/en/blog/ altında `vodafone`, `rakuten`, `yahoo-japan-news`, `economic-times-cwv`, `tokopedia`, `redbus-inp`, `swappie`, `ndtv`, `agrofy`, `farfetch`, `renault`, `nikkei`, `vitals-business-impact`, `milliseconds-make-millions`, `defining-core-web-vitals-thresholds`, `top-cwv-2023` (/index.md)
- Web Almanac 2025: https://raw.githubusercontent.com/HTTPArchive/almanac.httparchive.org/main/src/content/en/2025/ altında `page-weight.md`, `performance.md`, `seo.md`, `accessibility.md`

**İkincil (arama özeti) [İ]**
- NN/g: https://www.nngroup.com/articles/scrolling-and-attention/
- Baymard: https://baymard.com/research-articles/mobile-homepage-usability · https://baymard.com/research-articles/homepage-carousel
- Google/SOASTA: https://thinkwithgoogle.com/data/page-load-time-statistics
- Gartner: https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
- Google Organization yapılandırılmış veri: https://developers.google.com/search/docs/appearance/structured-data/organization
- Airbnb mühendislik: https://medium.com/airbnb-engineering/measuring-web-performance-at-airbnb-122da8d3ea3f
- Airbnb 2025: https://news.airbnb.com/product-releases/airbnb-2025-summer-release/
- Stripe: https://stripe.com/en-br/blog/connect-front-end-experience · https://stripe.com/fr-cz/blog/globe · https://www.bram.us/2021/10/13/how-to-create-the-stripe-website-gradient-effect
- Shopify: https://www.shopify.com/enterprise/blog/shopify-site-speed
- Hermès: https://domusweb.it/en/news/2026/01/07/herms-new-website.html
- Siemens: https://www.siemens.com/llms.txt · https://press.siemens.com/global/en/pressrelease/siemens-launches-siemens-xcelerator-open-digital-business-platform-accelerate-digital
- Mercedes-Benz: https://www.red-dot.org/project/mercedes-benzcom-19060
- Amazon: https://www.aboutamazon.com/md/news/retail/amazon-homepage-redesign-features

**Üçüncü taraf / zayıf [Ü]**
- DESIGN.md çözümlemeleri (Apple, Stripe, Tesla, Linear, Notion, Airbnb, Nike, Shopify): https://raw.githubusercontent.com/VoltAgent/awesome-design-md/664b3e78fd1a298ba11973822da988483256d4b4/design-md/<marka>/DESIGN.md
- Harvv apple.com teardown: https://harvv.com/research/apple-com
- Plerdy Tesla: https://www.plerdy.com/blog/tesla-homepage-web-design-review
- Landing Doctor (Linear, Patagonia): https://landingdoctors.com/teardowns/linear-app · https://landingdoctors.com/de/teardowns/patagonia-com
- Experience One (Bosch, Mercedes/smart): https://experienceone.com/en/projects/bosch-com-migration · https://experienceone.com/en/projects/one-smart-web
- Amazon 100 ms eleştirisi: https://calendar.perfplanet.com/the-inconvenient-truth

**Erişilemeyenler (ağ izni gerekir):** web.dev, apple.com, stripe.com, linear.app, httparchive.org, nngroup.com, web.archive.org, uirip.pages.dev, anthonyhobday.com. PageSpeed Insights API'si kota dolduğu için yanıt vermedi. Bu ortamda canlı CrUX/Lighthouse ölçümü yapılamadı. Ağ izni ya da bir PSI API anahtarı verilirse, 16 sitenin canlı mobil CWV değerleri bu dosyaya eklenebilir.
