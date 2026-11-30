# 03 — Dünya ölçütleri: Web Almanac verileri, Google SEO kontrol listesi, WCAG 2.2 AA

Derleme tarihi: 2026-11-30. Amaç: bir ana sayfayı (WordPress + WPML, çok dilli) "dünya ölçütlerine" göre sayısal olarak puanlamak.

## 0. Kaynak ve yöntem notları (önce okuyun)

- **Web Almanac verileri doğrudan okundu.** Bölüm dosyaları GitHub deposundan (`HTTPArchive/almanac.httparchive.org`, `main` dalı) `raw.githubusercontent.com` üzerinden indirildi. Rakamlar her bölümdeki grafik açıklamalarından (`description=`) ve metinden alındı. Dosya yolu biçimi şöyle: `https://raw.githubusercontent.com/HTTPArchive/almanac.httparchive.org/main/src/content/en/<YIL>/<bölüm>.md`
- **En güncel yıl 2025.** Kullanılan 2025 bölümleri: `performance.md`, `page-weight.md`, `seo.md`, `accessibility.md`, `cms.md`. 2025 `structured-data.md` dosyası yalnızca boş bir şablon (844 bayt). Ayrı yapılandırılmış veri oranları için bu yüzden **2024 `structured-data.md`** kullanıldı. 2025 için `javascript.md` ve `media.md` yok, 2024'tekiler kullanıldı. `mobile-web.md` iki yılda da yok (404).
- **Veri dönemi.** 2025 performans bölümü Temmuz 2025 HTTP Archive taraması ile CrUX verisini kullanıyor (`2025/performance.md`, "Data sources and methodology" bölümü). CWV oranları **site (origin) düzeyinde**, ayrıca belirtilmediyse. Sayfa ağırlığı rakamları **laboratuvar taraması**.
- **Google ve web.dev dokümanlarına doğrudan erişilemedi.** Bu oturumda `developers.google.com`, `developers.google.cn` ve `web.dev` alan adları çözülemedi (ağ izin listesinde değiller). Bölüm 2'deki Google bilgileri **WebSearch arama sonucu özetlerinden** alındı. Sayfaları kendim açıp okumadım. URL'ler bu sonuçlarda geçen resmi sayfalar. "Doğrulanamadı" işaretli maddeleri, sayfa açılıp teyit edilmeden kesin bilgi diye kullanmayın.
- **WCAG metinleri doğrudan okundu.** Kaynak, W3C'nin GitHub deposu `w3c/wcag` (`guidelines/sc/...`). Kanonik URL'ler w3.org adresleri olarak verildi.

---

## 1. HTTP Archive Web Almanac — sayısal karşılaştırma verisi

### 1.1 Core Web Vitals (CrUX, gerçek kullanıcı) — 2025

| Ölçüt | Mobil | Masaüstü | Kaynak |
|---|---|---|---|
| CWV'nin üçünü de "iyi" geçen siteler (tüm siteler) | **%48** (2024: %44, 2023: %36) | %56 | 2025/performance.md, "Core Web Vitals summary" |
| İlk 1.000 site, iyi CWV | **%51** | %59 | 2025/performance.md, "Websites with good CWV by rank" |
| İlk 10.000 site, iyi CWV | %42 | 55–57% aralığı | aynı grafik |
| İlk 100.000 site, iyi CWV | %37 | 55–57% aralığı | aynı grafik |
| **Ana sayfalar** (sayfa düzeyi), iyi CWV | **%45** | %47 | 2025/performance.md, "Good CWV for home pages and secondary pages" |
| İç sayfalar (sayfa düzeyi), iyi CWV | %56 | %61 | aynı grafik |
| İyi LCP (≤2,5 sn) | **%62** (orta %25, kötü %13) | %74 (18 / 7) | 2025/performance.md, "LCP performance by device" |
| İyi INP (≤200 ms), tüm siteler | **%77** (2024: %74; orta %21, kötü %3) | %97 | 2025/performance.md, "INP performance by device" |
| İyi INP, mobil, ilk 1.000 | %63 (2024: %53) | — | 2025/performance.md, "INP performance on mobile devices segmented by rank" |
| İyi INP, mobil, ilk 10.000 | %56 | — | aynı grafik |
| İyi INP, **mobil ana sayfa** | %80 | %97 | 2025/performance.md, "Good INP for home pages and secondary pages" |
| İyi CLS (≤0,1), tüm siteler | **%81** (orta %10, kötü %9) | %72 | 2025/performance.md, "CLS performance by device" |
| İyi CLS, **mobil ana sayfa** | %79 | %71 | 2025/performance.md, CLS sayfa türü grafiği |
| İyi FCP | %55 | %70 | 2025/performance.md, "FCP performance by year and device" |
| İyi TTFB (<0,8 sn), 2025 | 2024'e göre +2 puan (mutlak değer grafikte) | %55 | 2025/performance.md, "TTFB performance by year and device" |
| "Render-blocking resources" Lighthouse denetimini geçen | %15 | %13 | 2025/performance.md |
| WordPress siteleri, mobil iyi CWV | **%45** (Duda %85, TYPO3 %79, Wix %74) | — | 2025/cms.md, "Mobile year-over-year Core Web Vitals performance per CMS" |
| WordPress siteleri, mobil iyi LCP | %53 | — | 2025/cms.md, "Mobile year-over-year CMS LCP performance" |

### 1.2 Laboratuvar performans göstergeleri — 2025

| Ölçüt | Değer | Kaynak |
|---|---|---|
| Total Blocking Time, mobil (p10 / p25 / **p50** / p75) | 127 / 679 / **1.916** / 4.193 ms; p90 > 7,5 sn | 2025/performance.md, "Distribution of TBT per page" |
| TBT, masaüstü medyan | 92 ms | aynı |
| LCP öğesi görsel olan mobil sayfalar | %76 (masaüstü %85,3) | 2025/performance.md, "LCP content types" |
| LCP görsel biçimi | JPG %57, PNG %26, WebP %11, AVIF %0,7 | 2025/performance.md, "LCP image formats" |
| LCP görselinde `fetchpriority="high"` | mobil %17,3 (masaüstü %16,3) | 2025/performance.md, "Adoption of LCP prioritization techniques" |
| LCP görselini lazy-load eden mobil sayfalar (anti-desen) | **%17** (yerel `loading="lazy"` %10,4 + `data-src` %5,9) | 2025/performance.md, "LCP lazy loading" |
| En az bir görselde boyut (width/height) eksik, mobil | **%62** (2024: %66) | 2025/performance.md, "Fixed image sizes" |
| En az bir web fontu kullanan mobil sayfalar | %87 | 2025/performance.md, "Fonts" |
| Font `preload` kullanımı | %15–16 | 2025/performance.md, "Fonts resource hints usage" |
| Kompozit olmayan animasyonlu mobil sayfalar | %40 | 2025/performance.md |
| Medyan Lighthouse Performans puanı, WordPress | mobil **41**, masaüstü 63 (Wix 64 / 87) | 2025/cms.md, "Median Lighthouse Performance score" |
| Medyan Lighthouse SEO puanı, WordPress | 92 (Wix/Webflow 100) | 2025/cms.md, "Median Lighthouse SEO score" |

### 1.3 Sayfa ağırlığı ve istek sayısı — 2025 (laboratuvar, Temmuz 2025)

| Ölçüt | p10 (en hafif %10) | p50 medyan | p90 | Kaynak |
|---|---|---|---|---|
| **Mobil ana sayfa ağırlığı, medyan** | — | **2.559 KB** (masaüstü 2.862 KB) | — | 2025/page-weight.md, "Median home page weight over time" |
| Ana sayfa ağırlığı (cihazlar birlikte) | 589 KB | 2.710 KB | **11.406 KB** | 2025/page-weight.md, "Page weight distribution by page type" |
| Tüm mobil sayfalar (ana ve iç) | 516 KB | 2.164 KB | 8.337 KB | 2025/page-weight.md, "Page weight distribution by device" |
| Mobil ana sayfa, görsel baytı | 56 KB | **911 KB** | 6.288 KB | 2025/page-weight.md, "Mobile image size distribution…" |
| Mobil ana sayfa, JS baytı (medyan) | — | **632 KB** | — | 2025/page-weight.md, "Median mobile page weight by content type" |
| Ana sayfa JS baytı (cihazlar birlikte) | 87 KB | 664 KB | 1.979 KB | 2025/page-weight.md, "JavaScript size distribution by page type" |
| Mobil sayfa JS baytı (ana ve iç) | 89 KB | 646 KB | 1.910 KB | 2025/page-weight.md, "JavaScript size distribution by device" |
| Kullanılmayan JS, mobil | — | 251 KB | 931 KB | 2025/page-weight.md, "Distribution of unused JavaScript by device" |
| Mobil ana sayfa, CSS / font / HTML (medyan) | — | 77 / 122 / 22 KB | — | 2025/page-weight.md (içerik türüne göre medyan mobil) |
| Mobil ana sayfa HTML yanıtı | 5 KB | 33 KB | 155 KB | 2025/page-weight.md, "home page HTML response sizes by device type" |
| **Mobil ana sayfa istek sayısı** | **24** | **75** | **187** | 2025/page-weight.md, "Distribution of home page request volume by device type" |
| Mobil medyan sayfada istek dağılımı | — | 22 JS, 12 görsel, 8 CSS, 3 font, 3 HTML (toplam 68) | — | 2025/page-weight.md, "Median number of requests by content type…" |
| Mobil sayfada JS isteği | 4 | 22 | 65 | 2025/page-weight.md |
| Mobil sayfada görsel isteği | 4 | 15 | 52 | 2025/page-weight.md |

Not: Almanac ana sayfa ağırlığının p10/p90 değerlerini mobil için ayrı vermiyor, yalnızca "home vs inner" (cihazlar birlikte) olarak veriyor. Mobil ana sayfa medyanı (2.559 KB) ayrı bir zaman serisi grafiğinden geliyor.

2024 karşılaştırması: medyan JS 558 KB mobil / 613 KB masaüstü. Mobil JS isteği medyan 22, p90 68 (2024/javascript.md).

### 1.4 SEO — 2025 (`2025/seo.md`)

| Ölçüt | Mobil | Masaüstü | Grafik / bölüm |
|---|---|---|---|
| `<title>` mevcut | %98,5 | %98,6 | "title tag and meta description" |
| **Meta description mevcut** | **%67,2** | %67,7 | aynı (2022: %71, 2024: %66,4) |
| Title uzunluğu, medyan / p90 | 79 / ~150 karakter (12 kelime) | 77 karakter | "Title characters by percentile" |
| Meta description uzunluğu, medyan | 274 karakter (40 kelime) | 274 | "Meta description characters by percentile" |
| **H1 mevcut** | **%70** | %71 | "Presence of heading elements" |
| Boş olmayan H1 | %66 | %66 | "Non-empty heading elements" |
| `canonical` etiketi | **%67** | %68 | "canonical usage" |
| Ana sayfa HTTPS | %86,6 | %84,6 | "HTTPS usage" |
| `meta viewport` | %95,2 | %93,1 | "meta viewport usage" |
| Okunaklı yazı boyutu (≥16 px), mobil ana sayfa | %92,07 | — | "Legible font size used (mobile)" |
| `robots.txt` 200 döndürüyor | %84,9 | %84,9 | "robots.txt status codes" |
| `llms.txt` | %2,10 | %2,13 | "Valid llms.txt" |
| `hreflang` içeren sayfalar | ~%19,7 ham (%20,2 render edilmiş) | %20,3 / %20,8 | "hreflang implementation" (metin). 2024'te ~%9–10. Grafik açıklamasındaki etiketler metinle çelişiyor, metin esas alındı |
| `x-default` içeren ana sayfalar | %6,9 | %7,2 | "Hreflang link usage – home page" |
| Ana sayfada yapılandırılmış veri (herhangi biri) | %50 | %50 | metin, "Home pages' structured data" |
| Ana sayfada JSON-LD | %43 | %43 | "Home page use of structured data by format" |
| Ana sayfada `WebSite` | %36 | %37 | "Home page structured data use" |
| **Ana sayfada `Organization`** | **%26** | %26,74 | aynı |
| Ana sayfada `BreadcrumbList` / `ImageObject` | %21 / %21 | %21 / %21 | aynı |
| Medyan sayfada `alt` özniteliği olan görsel oranı | %60 (p75 %93, p90 %100) | %60 | "Percentage of image alt attributes present" |
| Ana sayfada görsel sayısı, medyan / p90 | 19 / 80 | 20 / 85 | "Home page images per device" |
| Ana sayfada `loading` özniteliği olmayan görseller | %66,67 (lazy %27,66, eager %5,43) | %66,97 | "Home page Image loading properties" |
| Açıklayıcı bağlantı metni denetimini geçen ana sayfalar | %86,64 | %84,64 | "Pages passing links have descriptive text" |
| Ana sayfada görünür kelime, medyan (render edilmiş) | 378 | 413 | "Home page rendered visible words by percentile" |

### 1.5 Yapılandırılmış veri ayrıntısı — 2024 (`2024/structured-data.md`)

Yöntem farkı: 2024 yapılandırılmış veri bölümü JSON-LD tiplerini **tüm sayfalar** üzerinden sayıyor. 2025 SEO bölümü ise ana sayfada **herhangi bir biçimdeki** tipleri sayıyor. Bu yüzden Organization oranları (%7 ile %26) doğrudan karşılaştırılamaz.

| Ölçüt | Değer | Bölüm |
|---|---|---|
| JSON-LD kullanan sayfalar | %41 (2022: %34) | "Comparison of JSON-LD, Microdata, and RDFa usage" |
| JSON-LD `WebSite`, mobil sayfalar | %12,73 | JSON-LD bölümü, satır ~670 |
| JSON-LD **`Organization`**, mobil | **%7,16** | aynı |
| JSON-LD **`LocalBusiness`**, mobil | **%3,97** | aynı |
| JSON-LD `BreadcrumbList` | %5,66 | aynı |
| JSON-LD **`Product`** | **%0,77** (Microdata `schema.org/product` %1,50) | aynı, satır ~653 ve ~678 |
| Open Graph `og:image` | ~%48–50 | "Open Graph usage by device" |
| `og:image:width` / `height` | ~%23,8 | aynı |
| `og:image:alt` | %5,78 mobil | aynı |
| Open Graph (herhangi biri) | %59 (2024) | "Structured data usage by year" |

### 1.6 Erişilebilirlik — 2025 (`2025/accessibility.md`)

| Ölçüt | Değer | Bölüm |
|---|---|---|
| Medyan Lighthouse erişilebilirlik puanı | **%85** (2024: %84) | "Lighthouse audit improvements year-over-year" |
| **Yeterli renk kontrastına sahip siteler** | **%30** (yani ~%70'i başarısız). Metinde "mobilin yalnızca %31'i" ifadesi de var | "Sites with sufficient color contrast" |
| Görsel `alt` Lighthouse denetimini geçen | %69 | "Percentage of images passing the Lighthouse audit for images with alt text" |
| `alt` özniteliği hiç olmayan görseller / boş `alt=""` | ~%13–14 / %30 | "alt attribute lengths" |
| Geçerli `lang` özniteliği | ~%86 | "Language identification" |
| Yakınlaştırmayı engelleyen sayfalar (mobil) | %19 (user-scalable=no veya max-scale=1) | "Pages with zooming and scaling disabled" |
| `:focus { outline: 0 }` ile odak çerçevesini kaldıran | %67 | "Pages overriding browser focus styles" |
| `:focus-visible` kullanan | %24 (mobil) | aynı |
| Doğru sıralı başlık denetimini geçen (mobil) | %59 | "properly ordered heading" |
| Skip link | %26,23 mobil | "Yearly growth in pages with skip links" |
| `<main>` landmark | %47 | "Yearly growth in pages with element role" |
| Erişilebilir adı olmayan input / button | %24,9 / %11 (mobil) | "Where inputs get their accessible names from", "Button accessible name source" |
| `prefers-reduced-motion` | %50,55 mobil | "User preference media queries" |
| WordPress ortalama erişilebilirlik puanı | %85,58 (Wix %94,19) | "Most accessible traditional CMS" |
| Klasik CMS'lerde en sık Lighthouse hataları | color-contrast, link-name, heading-order. Ardından image-alt ve **target-size** (4.–5. sıra) | CMS bölümü, satır ~1035–1039 |

### 1.7 Medya — 2024 (`2024/media.md`)

| Ölçüt | Değer |
|---|---|
| `loading="lazy"` kullanan sayfalar | ~%33–35 (Haziran 2024) |
| LCP `<img>` öğesinde yerel lazy-load (mobil) | %9,5 |
| Boş olmayan `alt` taşıyan görseller | %55 |
| `srcset` kullanan mobil sayfalar | %42 |
| `<picture>` kullanan mobil sayfalar | %9,3 |
| Hem `width` hem `height` verilmiş `<img>` (mobil) | %32 |
| Görsel biçimi payı | JPEG %32,4, PNG %28,4, GIF %16,8, WebP %12, SVG %6,4, AVIF %1,0 |

---

## 2. Google teknik SEO kontrol listesi (2026)

> Erişim uyarısı: Aşağıdaki maddeler, Google'ın resmi sayfalarına ait **arama sonucu özetlerinden** alındı. Sayfalar doğrudan açılamadı (bkz. §0). URL'ler resmi sayfaların kendisi.

### 2.1 Core Web Vitals ve sayfa deneyimi
- **Eşikler** (75. yüzdelik, mobil ve masaüstü için aynı). **LCP** ≤2,5 sn iyi, >4 sn kötü. **INP** ≤200 ms iyi, >500 ms kötü. **CLS** ≤0,1 iyi, >0,25 kötü. Bir sayfa, üç metriğin üçünde de 75. yüzdelikte hedefi tutturursa "geçti" sayılır. Kaynak: https://web.dev/articles/defining-core-web-vitals-thresholds , https://web.dev/vitals/
- **Search Console'da "Good page experience" için:** CLS ve LCP "Good", INP ise "Good" ya da "yetersiz veri" olmalı. Kaynak: https://developers.google.com/search/docs/appearance/page-experience
- Core Web Vitals sıralama sistemlerinde kullanılır. Ama sayfa deneyimi tek bir sinyal değildir ve iyi CWV iyi sıralamayı garanti etmez. Değerlendirme sayfa bazındadır. Öz değerlendirme soruları: iyi CWV, HTTPS, mobilde düzgün görünüm, aşırı ya da araya giren reklam olmaması. Kaynaklar: https://developers.google.com/search/docs/appearance/page-experience , https://developers.google.com/search/docs/appearance/core-web-vitals
- Pratik bir ek: LCP görseline `loading="lazy"` koymayın (web.dev'e verilen bağlantı Almanac 2025 performans bölümünde: https://web.dev/articles/lcp-lazy-loading). LCP görseline `fetchpriority="high"` verin ve tüm görsellere `width`/`height` yazın (Almanac 2025 performance, "Fixed image sizes").

### 2.2 Başlık (title) ve meta açıklama
- Google, title link'i otomatik üretir. Kaynak olarak `<title>`, sayfadaki ana görsel başlık ve heading öğelerini kullanır, sayfanın birincil diline uygun bir başlık göstermeye çalışır. Kaynak: https://developers.google.com/search/docs/appearance/title-link
- Meta description için **resmi bir uzunluk sınırı yok**. Snippet cihaz genişliğine göre kesilir. Her sayfaya benzersiz bir açıklama yazın, anahtar kelime dizilerinden kaçının. Ürün sayfalarında açıkça etiketlenmiş olgular (ör. fiyat) eklenebilir. Kaynak: https://developers.google.com/search/docs/appearance/snippet
- (Önerilen pratik hedef, Google kuralı değil: ~50–60 karakterlik title ve ~150–160 karakterlik açıklama genelde kesilmeden görünür. Bu bir sektör uygulamasıdır. Almanac medyanları 79 ve 274 karakter, yani çoğu site bu uzunluğun üzerinde.)

### 2.3 H1 ve başlık hiyerarşisi
- Heading öğeleri title link kaynakları arasında (yukarıdaki title-link sayfası). Ana sayfada boş olmayan tek bir H1 ve sıralı H2/H3 kullanın. Bu aynı zamanda erişilebilirlik ölçütü: Lighthouse "heading-order" denetimini mobillerin yalnızca %59'u geçiyor (Almanac 2025 a11y).

### 2.4 Kanonik URL
- Kanonikleştirme, yinelenen sayfaları Google'a bildirip aşırı taramayı önlemenin yoludur. Kaynak: https://developers.google.com/search/docs/crawling-indexing/canonicalization (yalnızca konu özeti görüldü, ayrıntılı metin **doğrulanamadı**)
- Pratik denetim: her dil sürümünde kendine işaret eden `rel=canonical` olsun. Ham HTML ile render edilmiş HTML'deki kanonik aynı olsun. Almanac 2025'e göre "render sonrası değişen kanonik" sorunu mobillerin %3,02'sinde görülüyor.

### 2.5 hreflang (WPML çok dilli site)
- Her dil ya da bölge varyantı `<head>` içinde `<link rel="alternate" hreflang="…">` ile listelenir. `x-default`, listelenmeyen diller için geri dönüş URL'sidir. Yalnızca ana içerik çevrilmemişse yerelleştirilmiş sürümler kopya sayılır. Kaynaklar: https://developers.google.com/search/docs/specialty/international/localized-versions , https://developers.google.com/search/blog/2023/05/x-default
- Ayrı mobil URL varsa mobil URL'lerin hreflang'ı mobil URL'lere işaret etmeli (mobile-first sayfası).
- **Doğrulanamadı** (sayfa açılamadı): "her sürüm kendini de listelemeli" ve "karşılıklı (return) bağlantı zorunlu" kuralları. Bunlar bilinen gereklilikler, ama bu çalışmada resmi metinden teyit edilmedi.
- Dünya karşılaştırması: sayfaların ~%20'si hreflang kullanıyor, ana sayfaların ~%7'si `x-default` taşıyor (Almanac 2025 SEO).

### 2.6 Yapılandırılmış veri
- **Organization:** Google'a göre **zorunlu özellik yok**. Kurumla ilgili olabildiğince çok özellik eklenmesi öneriliyor (`name`, `url`, `logo`, `sameAs`…). En iyi yeri **ana sayfa**: kurumun idari bilgilerini netleştirir ve arama sonuçlarında ayırt edilmesine yardım eder. Kaynaklar: https://developers.google.com/search/docs/appearance/structured-data/organization , https://developers.google.com/search/blog/2023/11/introducing-organization-markup
- **LocalBusiness:** Zorunlu özellik tablosunda `address` (PostalAddress) var. Örneklerde `name` ile birlikte kullanılıyor. Tam zorunlu liste **doğrulanamadı**, üçüncü taraf kaynaklar `name` ve `address`'i zorunlu sayıyor. Önerilenler: `telephone`, `openingHoursSpecification`, `geo`, `url`. Kaynak: https://developers.google.com/search/docs/appearance/structured-data/local-business
- **Product, fiyatsız ürün (B2B / "teklif isteyin"):** Google iki deneyimi ayırıyor. **Merchant listing**, satın alınabilen ürünler içindir ve `offers`/fiyat gerektirir. **Product snippet** ise "kullanıcının ürünü doğrudan satın alamadığı" ürün sayfaları içindir ve değerlendirme bilgisi için daha fazla seçenek sunar. Kaynaklar: https://developers.google.com/search/docs/appearance/structured-data/product , https://developers.google.com/search/docs/appearance/structured-data/product-snippet , https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
  - **Doğrulanamadı:** product snippet'in zorunlu özellikleri. Bilinen kural şöyle: `name`, artı `review`, `aggregateRating` veya `offers` özelliklerinden en az biri. Bu çalışmada resmi tablodan teyit edilmedi.
  - Fiyatsız ürün için seçenekler: (a) Rich result beklemeden `Product` işaretlemesi (`name`, `image`, `description`, `brand`, `sku`/`mpn`, `manufacturer`) varlığı tanımlamak için yine de kullanılabilir. (b) Gerçek ve sayfada görünen müşteri yorumları varsa `review`/`aggregateRating` eklenebilir (değerlendirme snippet'i için ortalama puan zorunlu: https://developers.google.com/search/docs/appearance/structured-data/review-snippet). (c) Sahte ya da görünmeyen fiyat veya puan **eklemeyin**. Bu, Google'ın genel yapılandırılmış veri yönergelerine aykırıdır. Rich Results Test ile doğrulayın.
- Google JSON-LD'yi önerir. JS ile eklenen işaretleme işlenebilir, ama ilk HTML'de olması tercih edilir (Almanac 2025 SEO, Google'ın intro-structured-data sayfasına bağlantıyla: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).

### 2.7 Görsel SEO
- `alt`, bir görsel için "en önemli" meta veri özniteliğidir. Örnek: `alt=""` kötü, "puppy" daha iyi, "Dalmatian puppy playing fetch" en iyi. Dosya adları kısa ve açıklayıcı olmalı (`IMG00023.JPG` değil). Görseller standart `<img>` içinde verilmeli, çünkü CSS arka plan görselleri dizinlenmez. Görsel site haritası kullanılabilir ve başka alan adındaki (CDN) görselleri de içerebilir. Altyazı ve çevre metin de kullanılır. Kaynak: https://developers.google.com/search/docs/appearance/google-images

### 2.8 Mobil öncelikli dizinleme
- Google, dizinleme ve sıralama için akıllı telefon tarayıcısıyla taranan **mobil sürümü** kullanır. Mobil ve masaüstü içeriği eşdeğer olmalı (akordeon ve sekme serbest). Mobilde farklı robots meta (noindex/nofollow) kullanmayın. Birincil içeriği kullanıcı etkileşimine bağlı lazy-load ile yüklemeyin. Fragment URL'ler genellikle dizinlenmez. Kaynak: https://developers.google.com/search/mobile-sites/
- Yapılandırılmış veri ve meta verinin mobilde de aynı olması gerektiği bilinen bir kural, ama bu oturumda arama özetinde **görülmedi**.

### 2.9 E-E-A-T ve yararlı içerik
- Google'ın sistemleri insanlar için yazılmış, yararlı ve güvenilir içeriği önceliklendirir. E-E-A-T (deneyim, uzmanlık, otorite, güvenilirlik) içinde **en önemlisi güvendir**. E-E-A-T tek başına bir sıralama faktörü değildir. Sağlık, finans ve güvenlik konularında daha fazla ağırlık verilir. İçeriği kimin ve nasıl ürettiği açık olmalı. Kaynaklar: https://developers.google.com/search/docs/fundamentals/creating-helpful-content , https://developers.google.com/search/blog/2022/12/google-raters-guidelines-e-e-a-t
- Hijyen ve sağlık bağlamında: firma kimliği, adres, sertifikalar, uzman ve yazar bilgisi ile iletişim bilgileri görünür olmalı.

### 2.10 Site haritası ve robots
- Site haritası başına sınır 50 MB (sıkıştırılmamış) **veya** 50.000 URL. Google `priority` ve `changefreq` değerlerini **yok sayar**. `lastmod` yalnızca tutarlı ve doğrulanabilir biçimde doğruysa kullanılır. Kaynak: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- robots.txt esas olarak siteyi aşırı istekten korumak içindir. Bir sayfayı Google dışında tutma mekanizması **değildir**. Bunun için `noindex` (meta ya da başlık), parola koruması veya sayfayı kaldırma kullanılmalı. Kaynak: https://developers.google.com/search/docs/crawling-indexing/robots/intro

### 2.11 Open Graph
- ogp.me'ye göre her sayfada zorunlu dört özellik: `og:title`, `og:type`, `og:image`, `og:url` (`og:url` kanonik URL olmalı). Kaynak: https://ogp.me/ (arama özetinden). Facebook rehberi: https://developers.facebook.com/docs/sharing/webmasters/
- Dünya karşılaştırması: `og:image` ~%48–50, `og:image:alt` ~%5,8 (Almanac 2024 structured-data). WPML sitelerinde dil başına `og:locale` ve `og:locale:alternate` eklemek iyi bir uygulamadır (sektör pratiği, resmi kaynaktan teyit edilmedi).

---

## 3. Erişilebilirlik ölçütü — WCAG 2.2 AA temel maddeleri

Metinler W3C'nin `w3c/wcag` GitHub deposundan doğrudan okundu.

| SC | Düzey | Gereklilik (özet) | Kanonik URL |
|---|---|---|---|
| 1.1.1 Non-text Content | A | Metin dışı tüm içerik eşdeğer amaca hizmet eden bir metin alternatifine sahip olmalı. Kontrollerin amacını anlatan bir adı olmalı | https://www.w3.org/WAI/WCAG22/Understanding/non-text-content |
| 1.4.3 Contrast (Minimum) | AA | Metin için **≥4,5:1**, büyük metin için **≥3:1** (pasif, dekoratif ve logo metni hariç) | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum |
| 1.4.11 Non-text Contrast | AA | UI bileşenleri, durumları ve anlam taşıyan grafikler bitişik renge karşı **≥3:1** | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast |
| 1.4.10 Reflow | AA | 320 CSS px genişlikte (1280 px'te %400 yakınlaştırma) iki yönlü kaydırma gerekmemeli | https://www.w3.org/WAI/WCAG22/Understanding/reflow |
| 2.4.7 Focus Visible | AA | Klavye odak göstergesi görünür olmalı | https://www.w3.org/WAI/WCAG22/Understanding/focus-visible |
| 2.4.11 Focus Not Obscured (Minimum) — **2.2'de yeni** | AA | Odak alan bileşen, yazarın eklediği içerik (ör. sabit header, çerez bandı) tarafından **tamamen** gizlenmemeli | https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum |
| 2.4.13 Focus Appearance — 2.2'de yeni | **AAA** | Odak göstergesi en az 2 CSS px kalınlıkta bir çevre alanı kadar olmalı ve odaklı ile odaksız durum arasında ≥3:1 kontrast sağlamalı | https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance |
| 2.5.8 Target Size (Minimum) — **2.2'de yeni** | AA | İşaretçi hedefi **≥24×24 CSS px**. İstisnalar: 24 px çaplı daireler başka bir hedefle kesişmiyorsa (boşluk), aynı işlevi gören eşdeğer bir kontrol varsa, satır içi bağlantı, kullanıcı aracı kontrolü veya zorunlu sunum | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum |
| 2.5.5 Target Size (Enhanced) | **AAA** | Hedef **≥44×44 CSS px** | https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced |
| 3.1.1 Language of Page | A | Sayfanın dili programatik olarak belirlenebilmeli (`<html lang>`). WPML'de her dil sürümünde doğru değer olmalı | https://www.w3.org/WAI/WCAG22/Understanding/language-of-page |

Yeni maddelerin özeti için bkz. https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ (arama özetinden). Deque 44×44'ü mümkün olduğunda hedeflemeyi öneriyor: https://dequeuniversity.com/resources/wcag-2.2

---

## 4. Puanlama tablosu önerisi

Okuma rehberi:
- **Dünya medyanı:** Almanac'taki tüm sitelerin ortası ya da genel geçme oranı.
- **En iyi %10:** bayt ve istek ölçütlerinde p10 (en hafif %10). Oran ölçütlerinde Almanac'ta "en iyi %10" yok. Bunun yerine ilk 1.000 sitenin oranı ya da p90 dağılım değeri verildi, hangisi olduğu belirtildi.
- **Google / standart eşiği:** resmi eşik. Yoksa "—" ya da sektör pratiği diye işaretlendi.

Önerilen puanlama: her ölçüt 0–10 puan. Google ya da WCAG eşiğini karşılamak 7 puan. Bayt ölçütlerinde "en iyi %10" düzeyine ulaşmak 10 puan. Dünya medyanından kötüyse 0–4 puan.

| # | Ölçüt (mobil ana sayfa) | Dünya medyanı | En iyi %10 / üst grup | Google / standart eşiği | Kaynak |
|---|---|---|---|---|---|
| 1 | LCP (p75, saha) | Sitelerin %62'si iyi | İlk 1.000 sitenin LCP oranı ayrı verilmemiş. Duda sitelerinin %94'ü iyi | **≤2,5 sn** | 2025/performance, 2025/cms; web.dev |
| 2 | INP (p75, saha) | %77 iyi (mobil ana sayfa %80) | İlk 1.000: %63 (büyük siteler daha kötü) | **≤200 ms** | 2025/performance; web.dev |
| 3 | CLS (p75, saha) | %81 iyi (mobil ana sayfa %79) | — | **≤0,1** | 2025/performance; web.dev |
| 4 | CWV'nin üçü birden | Siteler %48, mobil ana sayfalar %45, WordPress %45 | İlk 1.000 sitenin %51'i | Üçü de iyi (75. yüzdelik) | 2025/performance, 2025/cms |
| 5 | TBT (laboratuvar) | 1.916 ms | p10: 127 ms | Lighthouse "iyi" ≤200 ms (Lighthouse puanlaması, bu çalışmada resmi kaynaktan teyit edilmedi) | 2025/performance |
| 6 | Lighthouse Performans (mobil) | WordPress medyanı 41 | Wix medyanı 64 | 90+ "iyi" (Lighthouse renk bandı, teyit edilmedi) | 2025/cms |
| 7 | Toplam sayfa ağırlığı | 2.559 KB | p10 ~589 KB (ana sayfalar, cihazlar birlikte) | Resmi eşik yok | 2025/page-weight |
| 8 | İstek sayısı | 75 | p10: 24 (p90: 187) | — | 2025/page-weight |
| 9 | JS baytı | 632 KB (ana sayfa) | p10: 87 KB | — | 2025/page-weight |
| 10 | Görsel baytı | 911 KB | p10: 56 KB | — | 2025/page-weight |
| 11 | HTML yanıtı | 33 KB | p10: 5 KB | — | 2025/page-weight |
| 12 | LCP görseli lazy-load **değil** | %83 doğru yapıyor (%17 hatalı) | — | LCP lazy-load edilmemeli (web.dev) | 2025/performance |
| 13 | LCP görselinde `fetchpriority="high"` | %17 | — | Önerilir (web.dev pratiği) | 2025/performance |
| 14 | Tüm görsellerde width/height | %38 eksiksiz (%62'sinde en az biri eksik) | — | CLS için önerilir | 2025/performance |
| 15 | Modern görsel biçimi (LCP) | WebP %11, AVIF %0,7 | — | — | 2025/performance |
| 16 | `<title>` | %98,5 var. Medyan 79 karakter | — | Var, benzersiz, açıklayıcı. Uzunluk sınırı yok | 2025/seo; Google title-link |
| 17 | Meta description | %67 var. Medyan 274 karakter | — | Benzersiz. Uzunluk sınırı yok, kesilir | 2025/seo; Google snippet |
| 18 | Boş olmayan tek H1 | %66 | — | — (title kaynağı ve erişilebilirlik) | 2025/seo |
| 19 | Başlık sırası (heading-order) | %59 geçiyor | — | WCAG 1.3.1 ile ilişkili (Lighthouse) | 2025/accessibility |
| 20 | `rel=canonical` | %67 | — | Kendine işaret eden kanonik önerilir | 2025/seo |
| 21 | hreflang + x-default | hreflang %20, x-default %7 | — | Tüm dil sürümleri + x-default | 2025/seo; Google localized-versions |
| 22 | Yapılandırılmış veri (ana sayfada herhangi biri) | %50 | — | JSON-LD önerilir | 2025/seo |
| 23 | Organization şeması | Ana sayfaların %26'sı (2024 JSON-LD tüm sayfalar: %7,16) | — | Zorunlu alan yok. Ana sayfaya konmalı | 2025/seo, 2024/structured-data; Google |
| 24 | LocalBusiness şeması | %3,97 (JSON-LD, 2024) | — | `address` (+ `name`) | 2024/structured-data; Google |
| 25 | Product şeması | %0,77 (JSON-LD, 2024) | — | Fiyat yoksa merchant listing değil, product snippet | 2024/structured-data; Google |
| 26 | Open Graph (og:image) | ~%48–50. og:image:alt %5,8 | — | 4 zorunlu og: özelliği | 2024/structured-data; ogp.me |
| 27 | HTTPS (ana sayfa) | %86,6 | — | HTTPS (sayfa deneyimi) | 2025/seo; Google page-experience |
| 28 | Yeterli renk kontrastı (sitenin tamamı) | **%30** geçiyor | — | **4,5:1** metin / 3:1 büyük metin ve UI | 2025/accessibility; WCAG 1.4.3 / 1.4.11 |
| 29 | Görsel alt metni | Görsellerin %69'u Lighthouse alt denetimini geçiyor. Medyan sayfada görsellerin %60'ında alt var | p75 sayfa %93, p90 sayfa %100 alt | Her anlamlı görselde alt, dekoratifte `alt=""` | 2025/accessibility, 2025/seo; WCAG 1.1.1 |
| 30 | Dokunma hedefi | Lighthouse `target-size` hatası CMS'lerde 4.–5. en sık hata | — | **≥24×24 px (AA)**, ideal **44×44 (AAA)** | 2025/accessibility; WCAG 2.5.8 / 2.5.5 |
| 31 | Görünür odak | %67 outline'ı kaldırıyor, %24 `:focus-visible` kullanıyor | — | Görünür odak (2.4.7), gizlenmeyen odak (2.4.11) | 2025/accessibility; WCAG |
| 32 | `lang` özniteliği | %86 | — | Zorunlu (WCAG 3.1.1, A) | 2025/accessibility |
| 33 | Yakınlaştırma engellenmemiş | %81 (%19 engelliyor) | — | Engellenmemeli (1.4.4 / reflow) | 2025/accessibility |
| 34 | Lighthouse Erişilebilirlik | Medyan 85. WordPress ortalaması 85,6 | Wix 94,2. İngiltere hükümet siteleri 94,3 | — (90+ iyi bandı, teyit edilmedi) | 2025/accessibility |
| 35 | Lighthouse SEO | WordPress medyanı 92 | 100 (Wix / Webflow) | — | 2025/cms |
| 36 | robots.txt | %84,9'u 200 döndürüyor | — | 200 döndürmeli. noindex amacıyla kullanılmamalı | 2025/seo; Google robots intro |
| 37 | XML site haritası | (Almanac'ta oran bulunamadı) | — | ≤50.000 URL / 50 MB. Doğru `lastmod` | Google build-sitemap |

---

## 5. Doğrulanamayan ve eksik kalanlar

1. `developers.google.com` ve `web.dev` doğrudan açılamadı. Bölüm 2'deki ifadeler arama özetlerinden alındı. Ağ izni verilirse şu sayfalar birebir doğrulanmalı: product-snippet zorunlu özellikleri, local-business zorunlu listesi, hreflang'ın kendine ve karşılıklı bağlantı kuralları, canonicalization ayrıntısı.
2. Almanac mobil ana sayfa ağırlığının p10/p90 değerlerini ayrıca vermiyor. Tabloda "ana sayfa (cihazlar birlikte)" dağılımı kullanıldı.
3. 2025 yapılandırılmış veri bölümü yayımlanmamış (boş şablon), bu yüzden LocalBusiness ve Product oranları 2024'ten. 2025 SEO bölümünde LocalBusiness ve Product oranları metinde yok, yalnızca grafikte olabilir. Grafik görüntüsü açılmadı.
4. 2025 SEO bölümündeki hreflang grafik açıklaması metinle çelişiyor (HTML %0,2 ile HTTP başlığı %20 etiketleri ters görünüyor). Metin esas alındı.
5. Lighthouse puan bantlarının (90+ iyi) ve TBT ≤200 ms eşiğinin resmi kaynağı bu çalışmada açılmadı.
