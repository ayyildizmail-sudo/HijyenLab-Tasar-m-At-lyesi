# Bağımsız webmaster / ön yüz teknik denetimi: HijyenLab yeni ana sayfa teslim paketi

Denetim tarihi: 29.11.2026. Denetçi projeyi ilk kez görüyor. Hiçbir proje dosyası değiştirilmedi, hiçbir şey yayınlanmadı.

**Yöntem ve kanıt kaynakları.** Bu notta iki tür kaynak var:
- **Yerel ölçüm.** Komut dosyaları ve çıktılar `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/webmaster-denetim/` klasöründe: `olc.js` (Playwright, LCP/CLS/long task), `axe.js` (axe-core 4.x + Tab sırası), `lh-mobile.json`, `lh-mobile-gz.json` ve `lh-desktop.json` (Lighthouse), `atl.js` (Atölye iframe ağırlığı) ve `strip/` (base64'leri kısaltılmış okunabilir kopyalar).
- **Web kaynakları.** Kaynak bağlantılı olarak verildi.

Birleşik sayfa (`pages-index.html`) `python3 -m http.server` ile, ayrıca gzip'li bir Node sunucusuyla (`gz.js`) servis edildi.

**Ağ kısıtı.** Bu oturumdan https://www.hijyenlab.com/ ve github.io'ya erişilemedi (proxy 403 ve bağlantı sıfırlandı). Ayrıca developers.google.com, w3.org ve web.dev için WebFetch engelli. Bu yüzden:
- Canlı site analizi, önceki oturumda kaydedilmiş canlı ana sayfa HTML'inden yapıldı: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/live.html` (WP Fastest Cache damgası 06/11/2026).
- Atölye iframe'i, depodaki `onizleme` dalından yerelde servis edilerek ölçüldü.
- Web kaynakları arama sonucu özetlerinden alındı.

## 1. Performans: sayfa ağırlığı, base64 maliyeti, LCP, CLS, JS, fontlar, lazy-load, iframe

### Takeaway
Bölümler toplam ~830 KB ham HTML ekliyor (gzip ile ~575 KB). Bunun ~741 KB'ı base64 görsel. Hepsi tek HTML belgesinin içinde.

The7 temasının sayfa yükleyicisi (`#load`, kaldırılması DOMContentLoaded + 300 ms'ye bağlı) bu şişkin belgeyle birleşince, mobilde açılış görseli fiilen **tüm HTML inene kadar** örtülü kalacak. Hız açısından en büyük tek risk bu.

JS maliyeti ihmal edilebilir: TBT 0 ms. CLS iyi: 0,004–0,011.

### Cited Findings
- **Bölüm başına ağırlık** (ham / gzip -9 / base64 payı):

  | Dosya | Ham | gzip | base64 |
  |---|---|---|---|
  | acilis | 115,6 KB | 78,5 KB | 101 KB (16 webp) |
  | urunler | 94,4 KB | 66,2 KB | 83 KB (5) |
  | sicak-soguk | 126,8 KB | 92,2 KB | 116 KB (4) |
  | referanslar | 225,5 KB | 165,5 KB | 215 KB (39 CSS arka planı) |
  | numune | 85,2 KB | 62,9 KB | 79 KB (4) |
  | atolye | 5,4 KB | 2,4 KB | 0 |
  | baskisiz | 28,5 KB | 19,0 KB | 22 KB (5) |
  | baski | 70,2 KB | 45,3 KB | 66 KB (3) |
  | sertifika | 52,7 KB | 35,2 KB | 42 KB (3) |
  | iletisim | 26,0 KB | 9,1 KB | 17 KB (1 SVG) |

  Toplam ≈ 830 KB ham / ≈ 575 KB gzip. — yerel ölçüm, `calisma/teslim/hijyenlab-*-bolumu.html`. ZIP içindeki kopyalar klasördeki dosyalarla bayt bayt aynı (`cmp`).

  Base64 sorunu daha önce "Rakip site analizi"nde de yazılmış. Bu tablo ölçümle teyit ediyor. — [Rakip site analizi.md](/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/reports/Rakip%20site%20analizi.md)

- **Birleşik sayfa** tek belge olarak 1.303.595 bayt. Ek olarak 100 KB font var, toplam 8 istek. DOM 738 düğüm. — yerel `olc.js`
- **Lighthouse (birleşik sayfa, yerel sunucu, Lantern simülasyonu):**

  | Ölçüm | Perf | FCP | LCP | SI | TBT | CLS |
  |---|---|---|---|---|---|---|
  | Mobil, sıkıştırmasız | 57 | 8,0 s | 9,0 s | – | 0 ms | 0 |
  | Mobil, gzip | 61 | 6,0 s | 7,2 s | 6,0 s | – | 0,005 |
  | Masaüstü | 85 | 1,5 s | 1,9 s | – | – | 0,011 |

  Mobil gzip'te "document latency" tasarrufu 853 KiB. Ana iş parçacığı mobilde 3,5 s; bunun 1,1 s'si stil ve yerleşim (büyük satır içi CSS ve base64 ayrıştırma). — yerel `lh-*.json`
- **LCP öğesi.** Masaüstünde `div.hl-cerceve > img.hl-f` (sektör fotoğrafı), 640 ms. Ondan önceki aday H1, 464 ms.

  Mobil Playwright ölçümü (CDP: 1,6 Mbps, 150 ms gecikme, 4× CPU) FCP'yi 508 ms buldu (H1). Ama DOMContentLoaded 6.938 ms, load 7.136 ms. Yani belge akarak boyanıyor, fakat **DCL tam belge inene kadar gecikiyor**. — yerel `olc.js`
- **The7 yükleyicisi.** Canlı sitede `<div id="load" class="spinner-loader">` ve `the7-loader-script` var. Script `DOMContentLoaded`'da `setTimeout(...,300)` ile `loader-removed` sınıfını ekliyor. — `scratchpad/live.html`, satır ~1858

  Bu ve bir önceki bulgu birlikte okununca: canlıda açılış görseli en erken "tüm HTML indi + 300 ms" anında görünür. Mobilde bu birkaç saniye demek.
- **Fade-in ile gelen LCP görseli.** Chromium, opaklığı 0 olan öğeleri LCP adayı saymaz. opacity 0→1 geçişi LCP kaydını, öğe sıfırdan büyük opaklıkla boyanana kadar erteler. Shopify ve DebugBear, LCP öğesine fade/reveal animasyonu uygulanmamasını öneriyor. — [Shopify.dev](https://shopify.dev/docs/storefronts/themes/best-practices/performance/dont-hide-lcp-image-behind-animations); [DebugBear](https://debugbear.com/blog/opacity-animation-poor-lcp)

  `hijyenlab-acilis-bolumu.html` içinde `.hl-f{opacity:0}` ve `.hl-f.on{transition:opacity 2s; animation:hlkb 10s}` tanımlı. İlk fotoğraf da 2 saniyelik fade ile geliyor.
- **Açılış fotoğrafları.** Dört fotoğraf canlıdan geliyor (`wp-content/uploads/2022/02/HijyenLab-*.jpg`), hepsi 1440×810 JPG:

  | Fotoğraf | Boyut |
  |---|---|
  | Otellerde (LCP) | 345.551 B |
  | Cafe-Restoran | 213.492 B |
  | ResmiKurum | 228.783 B |
  | Ofis | 149.978 B |

  `srcset`/`sizes` yok. Telefon da 1440 px dosyayı indiriyor. İlk fotoğrafta `fetchpriority="high"` var, iyi. Diğer ikisi yalnız sıradaki slayt için yükleniyor, o da iyi. — yerel ölçüm, `scratchpad/foto/`
- **Lazy-load etkisi.** Base64 görsellerde `loading="lazy"` ağ tasarrufu sağlamaz, çünkü baytlar HTML'in içinde ve belgeyle birlikte iniyor. Yalnız çözme (decode) ertelenebilir.

  `hijyenlab-sicak-soguk-bolumu.html` içindeki 4 görselde `loading` özelliği hiç yok. Bunlardan biri 2000×824 rulo görseli. Referanslardaki 39 logo CSS arka planı olduğu için hiç ertelenemiyor. — yerel kod incelemesi

  Chrome'un görsel lazy-load eşiği hızlı bağlantıda 1250 px, yavaşta 2500 px. iframe eşikleri resmi kaynakta bulunamadı. — [web.dev, lazy loading](https://web.dev/articles/lazy-loading-images); [Addy Osmani, iframe lazy loading](https://addyosmani.com/blog/native-iframe-lazy-loading)
- **JS.** Beş satır içi script var, toplam ~4 KB. Hepsi IIFE. `setInterval` görünmezken duruyor (IntersectionObserver + `visibilitychange`). Long task: masaüstünde yok; mobilde 4× CPU'da 59 ve 102 ms, bunlar ayrıştırma kaynaklı. — yerel `olc.js`
- **CLS.** Masaüstü 0,0042, mobil 0,0107. Kaynak `.hl-ilt` / `.hl-fiyat` kayması: font geç geliyor ve `.hl-grup` paket animasyonu başlıyor. Tüm `<img>` öğelerinde width/height var. — yerel `olc.js`; Lighthouse `unsized-images` = geçti
- **Fontlar.**
  - Bölümler font yüklemiyor, sitenin Blinker'ına güveniyor.
  - Canlı site Blinker'ı 300/400/700 ağırlıklarıyla Google Fonts'tan yüklüyor; Roboto 300/400 da geliyor.
  - Bölümlerde `font-weight:600` kullanılıyor (iletişim form etiketleri), bu ağırlık canlıda yok. Tarayıcı ya 700'e ya da sentetik kalına düşer.
  - Birleşik önizleme 5 ağırlık yüklüyor (300–800), bu da canlıyı temsil etmiyor. Lighthouse Google Fonts CSS'ini render-blocking buldu: mobilde 984 ms boşa.

  — `scratchpad/live.html`; yerel `lh-mobile.json`
- **Atölye iframe'i** (`hijyenlab-atolye-bolumu.html`). Yerelde servis edilen `onizleme` dalı ilk açılışta şunları yüklüyor:
  - 145 istek, 3,34 MB sıkıştırılmamış.
  - JS: 1,49 MB, 118 ayrı dosya.
  - Görsel: 1,73 MB. Tek `assets/bm12-blank.png` 1,33 MB.
  - Long task 1 adet (55–67 ms, CPU kısıtsız).

  Yani iframe yüklendiğinde ana sayfanın tamamından daha ağır. — yerel `atl.js`
- **GitHub Pages önbelleği.** Tüm içerik için `Cache-Control: max-age=600` gönderiyor ve bu değiştirilemiyor. Kaynaklar ikincil (GitHub Destek yanıtının alıntısı). — [WebApps StackExchange aynası](https://backiee.wasmer.app/http_webapps_stackexchange_com/questions/119286/caching-assets-in-website-served-from-github-pages)

### Inferences
- **Canlı LCP tahmini.** Canlıdaki WordPress HTML'i ~500 KB, buna ~830 KB bölüm ekleniyor (WPFC gzip ile ~650–700 KB aktarım). The7 yükleyicisi DCL'ye bağlı olduğu için tahmin şöyle:
  - Mobil "Slow 4G" profilinde LCP ≈ 6–8 s (Lighthouse gzip ölçümü 7,2 s ile tutarlı).
  - Masaüstünde ≈ 2 s.

  Yükleyici kapatılır ve base64'ler medya kütüphanesine taşınırsa belge ~120–150 KB gzip'e iner. Mobil LCP'nin 2,5 s'ye yaklaşması makul bir beklenti, ama ölçülmeli.
- Referans logoları (215 KB) sayfanın ortasında. Ama HTML'in parçası oldukları için DCL'yi ve dolayısıyla The7 yükleyicisini doğrudan geciktiriyorlar. En pahalı bölüm referanslar.
- iframe'deki 1,33 MB PNG ve 118 ayrı JS dosyası, ziyaretçi Atölye'ye 1–2 ekran yaklaştığında mobil veriyi ciddi tüketir. "Tıkla, başlat" cephesi (facade) bu yükü yalnız niyetli kullanıcıya bırakır.

### Gaps
- Canlı sitenin gerçek alan verisi (CrUX / Search Console CWV) ve TTFB ölçülemedi. hijyenlab.com'a erişim yok.
- WPFC'nin canlıda gzip/brotli verip vermediği doğrulanamadı.
- GitHub Pages'in iframe kaynaklarını gzip ile ne kadar küçülttüğü ölçülemedi. github.io engelli; yerel ölçüm sıkıştırmasız.
- Chrome'un iframe lazy-load eşiği için birincil kaynak bulunamadı.

## 2. Erişilebilirlik: axe, kontrast, alt metin, odak sırası, hareket (WCAG 2.2.2), form etiketleri, başlık sırası

### Takeaway
axe 2 kural ihlali buldu: 13 düğümde kontrast ve 1 adet "main landmark yok". Hesapla doğrulanan ek kontrast hataları var:
- Açılıştaki pasif sektör sekmeleri: ≈2,6–2,7:1.
- WhatsApp yeşil butonları: 1,98:1.
- Belge mühürleri: 2,45–3,85:1. Mühür alt yazısı mobilde 7,5 px.

Hareket tarafı:
- Referans şeridinde Durdur düğmesi var (2.2.2 karşılanıyor).
- Açılış slaytında görünür bir durdurma kontrolü yok.
- Aşağı kaydır göstergesi sonsuz animasyon.

Alt metinler ve başlık sırası genel olarak doğru.

### Cited Findings
- **axe-core** (wcag2a/aa, 21a/aa, 22aa, best-practice; masaüstü ve mobil aynı):
  - `color-contrast` serious, 13 düğüm:
    - `.hl-wa` beyaz / #25d366 = 1,98:1
    - ISO mühürleri: #5b8fc4 = 3,4; #5ea67a = 2,91 …
  - `landmark-one-main` moderate.
  - 99 düğüm "incomplete": sözde öğe yüzünden arka plan belirlenemedi; açılıştaki tüm metinler bu gruptaki.

  — yerel `axe.js`
- **Elle hesaplanan kontrast** (WCAG formülü; `scratchpad/webmaster-denetim` içinde Python):

  | Öğe | Renkler | Oran |
  |---|---|---|
  | Açılış pasif sekme, masaüstü | rgba(255,255,255,.42), ~#26507a üstünde | ≈2,69:1 |
  | Açılış pasif sekme, mobil (16 px kalın) | #375e84 zemin | ≈2,57:1 |
  | Atölye "WhatsApp'tan fotoğrafını gönderin" bağlantısı | #1a9e4b / #eef4fa | 3,14:1 |
  | İletişim "En hızlı yol" | #1d8f4a / #e9fbef | 3,84:1 |
  | Mühür | #d39a63 | 2,45:1 |

  Pasif sekmeler 21 px kalın (büyük metin, 3:1 eşiği) olsa bile eşiğin altında. İletişim etiketi 14 px, 4,5:1 gerekiyor.

  Öneri renkleri: beyaz yazı için #157a3e = 5,41:1 ve #1a7f45 = 5,04:1. — yerel hesap
- **Mühür yazı boyutu.** Mobilde ISO mühür alt yazısı 7,5 px, ana yazı 11 px (`hijyenlab-sertifika-bolumu.html`). — axe çıktısındaki font-size değerleri
- **WCAG 2.2.2.** Otomatik başlayan, 5 saniyeden uzun süren ve başka içerikle birlikte sunulan hareketli/kayan içerik için duraklatma, durdurma veya gizleme mekanizması gerekiyor. Bu Seviye A. Otomatik güncellenen içerik için de aynısı geçerli. — [W3C Understanding 2.2.2 (WCAG 2.2)](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide); [W3C Understanding 2.2.2 (WCAG 2.1)](https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide)
- **Bölüm bazında hareket kontrolü.**
  - `hijyenlab-referanslar-bolumu.html`: "Kaymayı durdur" düğmesi `aria-pressed` ile var, hover'da da duruyor. `prefers-reduced-motion`'da şerit statik ızgaraya dönüyor. Karşılıyor.
  - `hijyenlab-acilis-bolumu.html`: 6,5 s'de bir slayt geçiyor; hover'da ve bir sekmeye tıklanınca duruyor. Görünür bir duraklat düğmesi yok, klavye odağında (`focusin`) durmuyor. `.hl-asagi` göstergesi `animation:hlas 1.8s infinite`. Reduced-motion'da hepsi kapanıyor, ama 2.2.2 reduced-motion ayarına bağlı değil.
  - `hijyenlab-sicak-soguk-bolumu.html`: 5 s'de bir geçiyor ve 4 geçişten sonra (~20 s) kendiliğinden duruyor; düğmeye tıklanınca da duruyor.

  — yerel kod incelemesi
- **ARIA deseni.** Açılıştaki sektör listesi `role="tablist"` + `role="tab"` kullanıyor. Ama `tabpanel` yok, `aria-controls` yok ve ok tuşu gezinmesi yok. Dört sekmenin dördü de Tab ile tek tek odaklanıyor (Tab sırası 1–4). — yerel `axe.js` Tab sırası
- **Odak sırası** (masaüstü, 45 Tab): açılış → ürünler → sıcak/serin → numune → atölye iframe'i → baskısız → iletişim → alt bilgi. Mantıklı ve görsel sırayla aynı.
  - Form alanlarında `outline:none`. Yerine kenarlık rengi değişiyor ve `box-shadow` %12 opaklıkta.
  - iframe'in görünür odak halkası yok.

  — yerel `axe.js`
- **Alt metin.** Ürün, baskısız ve sertifika görsellerinde anlamlı alt metin var. Dekoratif paket görselleri `alt=""` ve `aria-hidden` taşıyor. Referans logoları `<span role="img" aria-label="Hilton">` vb.

  Açılıştaki dört sektör fotoğrafı `alt=""` olarak bırakılmış. Bilgi taşıyan etiket (`.hl-etk`) de `aria-hidden`. Ekran okuyucu yalnız sekme adını duyuyor, bu kabul edilebilir. Lighthouse `image-alt` = geçti. — yerel kod; `lh-desktop.json`
- **Başlıklar.** Tek H1 açılışta ("En iyilerin tercihi"). Her bölüm H2, alt başlıklar H3. Lighthouse `heading-order` = geçti.

  Canlı ana sayfada şu an hiç H1 yok. Yalnız 6 adet H2 var ve masaüstü/mobil kopyalardan ötürü çiftlenmiş. — `lh-desktop.json`; `scratchpad/live.html`
- **Form etiketleri.** Önizleme formundaki alanlar `<label>` ile sarılı. Zorunlu (*) alanlarda `required` / `aria-required` yok. Form WPForms ile değiştirileceği için bu, WPForms ayarında doğrulanmalı. — yerel kod

### Inferences
- **2.2.2 düzeltmesi.** Açılışa küçük bir "Durdur" düğmesi eklenmeli (referanslardaki deseninin aynısı), `focusin` olayında da durmalı. Sayfada üç hareketli bölüm olduğu için W3C'nin önerdiği tek global kontrol daha iyi olur, ama bölüm başına düğme de geçer.
- **Tablist yerine düz düğme.** Sekme deseni yerine `aria-pressed` taşıyan düz düğmeler daha doğru ve daha az iş. Sıcak/serin bölümü zaten bunu yapıyor.
- `landmark-one-main` uyarısı birleşik sayfaya özgü. The7'nin `<div id="main">` sarmalayıcısı `<main>` değilse canlıda da sürer. Tema düzeyinde çözülmeli.

### Gaps
- iframe içindeki Atölye uygulaması axe ile test edilmedi (`frame-tested` incomplete). Ayrı denetim gerekir.
- Gerçek ekran okuyucu testi (NVDA/VoiceOver) yapılmadı.

## 3. SEO: H1, başlıklar, meta, yapılandırılmış veri, görsel indekslenebilirliği, WPML hreflang

### Takeaway
Yeni yapı canlıdaki "H1 yok" sorununu çözüyor. Ama H1 metni ("En iyilerin tercihi") anahtar kelime taşımıyor.

Yoast yalnız WebSite/WebPage/Breadcrumb şeması üretiyor; Organization ve LocalBusiness yok. Meta description yok. og:description eski: "KISA BİR SÜRE İÇİN KARGO ÜCRETSİZ", "ekonomik fiyatıyla".

Görsel tarafı:
- CSS arka planı olan referans logoları Google Görseller'de indekslenmez.
- Base64 `<img>` görsellerin indekslenmesi Google tarafından açıkça teyit edilmiyor, image sitemap'e de konamaz.

### Cited Findings
- **Canlı ana sayfa:**
  - `<title>HijyenLab – Rulo Islak Havlu & Sıcak Havlu`
  - `<meta name="description">` yok
  - canonical `https://www.hijyenlab.com/`
  - Yoast SEO v28.8
  - JSON-LD türleri: WebPage, WebSite, BreadcrumbList, ImageObject, SearchAction. **Organization yok.**
  - og:description "KISA BİR SÜRE İÇİN KARGO ÜCRETSİZ! … ekonomik fiyatıyla her bütçeye uygun…"
  - og:image `2022/03/HijyenLab-Sicak-Rulo-Havlu.jpg`

  — `scratchpad/live.html`
- **hreflang.** WPML tr, en, ro, ru, de, fr, es, ar ve x-default için hreflang üretiyor. — `scratchpad/live.html`
- **Görsel indeksleme.** Google CSS görsellerini indekslemiyor ve anlamlı görseller için HTML `<img>` / `<picture>` öneriyor. Google, görselleri `<img src>` içinde Data URI olarak gömmeyi belgelenmiş bir seçenek olarak gösteriyor, ama bunun sayfa boyutunu belirgin artırabileceği uyarısını da yapıyor. Data URI görsellerin gerçekten indekslendiğini açıkça söyleyen bir kaynak bulunamadı. — [Google image SEO best practices](https://developers.google.com/search/docs/appearance/google-images); [SER: CSS background images not indexed](https://www.seroundtable.com/google-does-not-index-css-background-images-31239.html); [SEJ](https://www.searchenginejournal.com/google-warns-css-background-images-arent-indexed/552323/)
- **Product rich result.** Product snippet zengin sonucu fiyat, puan ve yorum gibi alanlarla gösteriliyor. offers, review veya aggregateRating alanlarından birinin eksik olması uygunluğu kaldırıyor; bu ikinci bilgi forum kaynaklı. Kurallar gereği sayfada fiyat yok. — [Google Product snippet](https://developers.google.com/search/docs/appearance/structured-data/product-snippet); [Shopify topluluk](https://community.shopify.com/t/google-merchant-review-missing-field-pricevaliduntil-or-review-or-aggregaterating/230268)
- **Lighthouse SEO 54.** Nedenleri `noindex` (önizlemede bilerek konmuş) ve `meta-description` eksikliği. — yerel `lh-desktop.json`
- **NAP verisi.** İletişim bölümünde açık adres ve telefon var: "Talatpaşa Cad. No:5, 34394 Levent / İstanbul", 0542 569 98 69, info@hijyenlab.com. Unvan: İKA Kurumsal Tedarik Hizmetleri Ltd. Şti. — `hijyenlab-iletisim-bolumu.html`

### Inferences
- **H1 önerisi.** "Logolu ıslak havlu ve mendil" üst satırı şu an `<div class="hl-ust">`. H1'in içine `<span>` olarak alınabilir: `<h1><span class="hl-ust">Logolu ıslak havlu ve mendil</span>En iyilerin<br>tercihi</h1>`. Görünüm değişmez, H1 anahtar kelimeyi taşır.
- **Şema.** Organization (logo, sameAs, contactPoint) Yoast "Site temsili" ayarından açılmalı. LocalBusiness / Organization adresi tek bir JSON-LD bloğuyla HTML bileşenine eklenebilir. Product şeması fiyatsız eklenirse zengin sonuç vermez, sahte offers eklemek de kurallara aykırı olur. Eklenmemeli; gerekirse ItemList kullanılabilir.
- **Logo şeridi.** Referans logolarının indekslenmemesi sorun değil. Ama müşteri adları metin olarak (aria-label) kalıyor, bu da iyi.
- **Ürün görselleri.** Görsel arama trafiği isteniyorsa 4–5 kahraman ürün görseli medya kütüphanesine alınmalı ve dosya adlarıyla birlikte (`logolu-rulo-islak-havlu-25x30.webp`) `<img>` olarak verilmeli.

### Gaps
- Search Console verisi (görsel trafiği, mevcut sorgular) yok.
- Data URI `<img>` görsellerin Google'da indekslenip indekslenmediği birincil kaynakta teyit edilemedi.

## 4. Kod kalitesi ve WordPress / Elementor / The7 / WPML entegrasyon riskleri

### Takeaway
CSS iyi kapsamlanmış: her kural `.hl-xx` önekli, global seçici yok. Bölümler arasında yinelenen id yok.

Asıl riskler kurulum talimatında ve ortamda:
- HTML bileşenini "ikiye bölme" talimatı dengesiz etiket üretiyor.
- The7 alt bilgisini "Tema Ayarları"ndan kapatmak tüm siteyi etkiliyor.
- `document.currentScript` kullanan iki script, Elementor editöründe veya JS geciktirme/birleştirme altında `null` olabilir. Açılış scriptinde null koruması da yok.
- WPML senkronizasyonu "diğer dillerde eski bölüm kalır" varsayımını bozabilir.

### Cited Findings
- **Kapsam ve id'ler.**
  - Tüm CSS seçicileri bölüm sınıfıyla önekli (`.hl-ac`, `.hl-ref` …).
  - Bölümler arasında id çakışması yok: `urunler`, `sicak-soguk`, `referanslar`, `ucretsiz-numune`, `tasarim-atolyesi`, `baskisiz`, `baski`, `sertifikalar`, `iletisim`, `hl-isitici` ve başlık id'leri.
  - Canlı sayfada WPForms 1388 iki kez basılıyor (masaüstü ve mobil kopya), bu yüzden `id="wpforms-1388-field_*"` yinelenen id'ler var. Yeni yapı tek form kullanırsa bu düzelir.

  — yerel kod; `scratchpad/live.html`
- **Elementor HTML bileşeni.** HTML, CSS, kısa kod (shortcode) ve JS kabul ediyor. Erişimi varsayılan olarak yöneticilerle sınırlı, Rol Yöneticisi'nden değiştirilebiliyor. — [Elementor Help: HTML widget](https://elementor.com/help/html-widget/); [Elementor Role Manager](https://elementor.com/help/role-manager)
- **Script'ler ve yetki.** WordPress'te `<script>` ekleyebilmek `unfiltered_html` yetkisi gerektiriyor; yönetici olmayan kullanıcıların scriptleri kayıtta silinebiliyor. Kaynaklar forum/üçüncü taraf düzeyinde. — [SiteOrigin thread](https://siteorigin.com/thread/script-tags-allowed-in-editor-widget); [WordPress.org destek](https://wordpress.org/support/?p=13978888)
- **`document.currentScript` bağımlılığı.**
  - `hijyenlab-acilis-bolumu.html`: `var k=document.currentScript.closest('.hl-ac');` Null kontrolü yok; sonraki `k.querySelector` TypeError atar.
  - `hijyenlab-referanslar-bolumu.html` ve `hijyenlab-sicak-soguk-bolumu.html`: aynı desen, `if(!k)return;` korumalı. Hata atmaz ama sessizce çalışmaz.

  `.hl-f.on` sınıfı yalnız script ile eklendiği için açılış scripti çalışmazsa sektör fotoğrafı opacity 0'da kalır, yani alan boş görünür. — yerel kod
- **WP Fastest Cache.** Canlıda aktif. JS'i `wpfc-minified/.../hkjwy.js` dosyalarına birleştiriyor: 27 birleşik dosya, sayfada toplam 62 `<script>`. Ayrıca sayfa yüklenirken `google.com/recaptcha/api.js` (WPForms) ve `googletagmanager.com/gtag/js?id=G-…` yükleniyor. — `scratchpad/live.html`
- **The7 alt bilgi.** Talimatın 11d adımı şöyle: "Temanın alt bilgisini (The7: Tema Ayarları > Alt bilgi / Alt çubuk) kapatın". Bu global bir ayar. — `WEBMASTER_TALIMATI.txt`
- **WPForms yerleştirme.** Talimatın 11c adımı: "HTML bileşenini bu noktada ikiye bölüp araya bir 'Kısa kod' bileşeni koyun". `.hl-form-yeri` ise iç içe `section > div.hl-ust > div.hl-ic > div.hl-alt2 > div` yapısının içinde. Bölmek, birinci bileşende kapanmamış 4–5 etiket, ikincisinde de sahipsiz kapanış etiketleri bırakır.

  Kısa kod HTML bileşeni içinde de çalıştığı için (Elementor Help) bölmeye gerek yok: `<form>…</form>` silinip yerine `[wpforms id="1388"]` yazılabilir. — `WEBMASTER_TALIMATI.txt`; [Elementor Help](https://elementor.com/help/html-widget/)
- **WPML + Elementor.** WPML Çeviri Editörü kullanılan kurulumlarda orijinal sayfanın Elementor yapısı çeviriye kopyalanıyor. Kopya (duplicate) sayfalar orijinal güncellenince eziliyor; "bağımsız çevrilmiş" olarak işaretlenmezlerse bu süregeliyor. Davranış sürüme ve ayara göre değişiyor; forum ve errata kaynaklı. — [WPML errata](https://wpml.org/errata/page-builders-translated-content-is-overwritten-with-the-original-when-updating-the-original-post); [WPML forum: duplicate overwritten](https://wpml.org/forums/topic/translating-content-overwritten-by-the-original-language-using-elementor-builder); [WPML forum: structure sync](https://wpml.org/forums/topic/elementor-structure-not-syncing-to-translations-for-existing-pages/)
- **WPML çeviri editörü.** Elementor HTML bileşeninin içeriği WPML'de tek bir çevrilecek alan olarak görünür. Referanslar bölümünde bu alan 225 KB'lık base64 dolu bir blob olur. — çıkarım; WPML'in HTML bileşenini çeviri alanı saydığına dair resmi belge bu oturumda alınamadı
- **Ölü kod ve küçük tutarsızlıklar.**
  - Atölye bölümündeki `data-js=""` / `data-css=""` yükleyici scripti hiçbir şey yapmıyor (öznitelikler boş). Kalan WEBMASTER yorumu da artık geçersiz.
  - İletişimdeki `.hl-form` CSS'i önizleme formuna göre yazılmış. WPForms'un kendi sınıflarını (`.wpforms-field`, `.wpforms-submit`) biçimlendirmiyor; "görünüm CSS'i WPForms'u da biçimlendirir" ifadesi doğrulanamadı.

  — yerel kod
- **Çapa bağlantıları ve The7 başlığı.** The7'nin sabit/yüzen başlığı ve "one page" menü davranışı var. Bölümlerde `scroll-margin-top` yok, bu yüzden `#tasarim-atolyesi` ve `#urunler` çapaları başlığın altında kalabilir. — yerel kod; The7 davranışı canlıda doğrulanamadı
- **Elementor revizyonları.** Her bölüm Elementor'un `_elementor_data` alanında JSON içinde saklanıyor. Her "Güncelle" ~0,9 MB'lık yeni bir revizyon kopyası oluşturur. — çıkarım; Elementor'un revizyonlarda veriyi sakladığı genel bilgi, bu oturumda birincil kaynakla teyit edilmedi

### Inferences
- **`currentScript` dayanıklılığı.** Elementor editörü önizlemesi HTML bileşenini jQuery `.html()` ile yeniden çizer. jQuery scripti geçici bir `<script>` olarak `<head>`'e ekleyip çalıştırır, bu durumda `currentScript.closest()` null döner. Aynı şey "JS'i geciktir / footer'a taşı" türü optimizasyonlarda da olur. Sonuç: editörde açılış boş görünür, webmaster "bozuk" sanabilir.

  Öneri: `var s=document.currentScript,k=(s&&s.closest('.hl-ac'))||document.querySelector('.hl-ac');` ve sonra `if(!k)return;`. Bölümlere benzersiz id vermek (`id="hl-acilis"`) daha da sağlam.
- **Alt bilgi.** Global kapatma yerine The7'nin sayfa ayarlarından (sayfa meta kutusu, "Footer" → gizle) yalnız ana sayfada kapatılmalı. Aksi halde tüm iç sayfalar alt bilgisiz kalır.
- **WPML.** Yayından önce diğer 7 dilin ana sayfaları yedeklenmeli. Bu sayfalar "bağımsız çevrilmiş" olarak işaretlenmeli, ya da TR güncellemesinden sonra açılan "çeviriyi güncelle" uyarısı bilinçli olarak ertelenmeli. Aksi halde Türkçe HTML bileşenleri EN, RU vb. sayfalara taşınabilir.

### Gaps
- The7 sürümü, "Beautiful loading" ayarının yeri ve sayfa bazlı alt bilgi seçeneğinin tam adı canlı panelde görülemedi.
- WP Fastest Cache Premium'un JS geciktirme veya satır içi JS birleştirme seçeneklerinin açık olup olmadığı bilinmiyor.
- Elementor editöründe `currentScript` davranışı gerçek bir WordPress kurulumunda test edilmedi. Kod okumasına ve jQuery davranışına dayanan bir çıkarım.

## 5. Güvenlik, gizlilik ve KVKK

### Takeaway
Dış bağlantıların hepsinde `target="_blank" rel="noopener"` var, iyi. Asıl riskler şunlar:
- Atölye iframe'i kişisel bir GitHub hesabındaki **deneme önizleme dalını** gösteriyor. Sunucu API'si yok, talep kaydetmiyor.
- iframe'de `sandbox` yok.
- KVKK bağlantıları `#kvkk` olarak ölü.
- Canlıda çerez onayı olmadan GA4 ve reCAPTCHA yükleniyor, Google Fonts da harici sunucudan geliyor. 1 Haziran 2024'ten beri geçerli yurt dışı aktarım rejimi açısından bunların aydınlatma metninde yer alması gerekiyor.

### Cited Findings
- **Dış bağlantılar.** wa.me ve Atölye bağlantılarının hepsi `target="_blank" rel="noopener"`. tel: ve mailto: bağlantıları düz. — yerel kod (tüm `hijyenlab-*-bolumu.html`)
- **iframe.** `<iframe src="https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/" title="HijyenLab Tasarım Atölyesi" loading="lazy" allow="clipboard-write" style="…height:100vh">`. `sandbox` ve `referrerpolicy` yok. — `hijyenlab-atolye-bolumu.html`
- **Atölye'nin durumu.** `onizleme` dalının notu: "Bu dal yalnızca **deneme** içindir; canlı site değildir… Statik sayfadır: sunucu API'leri (talep kaydı, koku istatistiği, logo arama) yoktur… Taslaklar yalnızca açan cihazın tarayıcısında saklanır." — `git show onizleme:ONIZLEME_NOTU.md`

  Teknik devir raporu da uygulamanın Cloudflare Worker + D1 kullanan bir sunucu uygulaması olduğunu söylüyor. Önerilen yerleşim alt alan adı (`tasarim.hijyenlab.com`); iframe'in Safari'de IndexedDB kısıtları yüzünden kayıt sorununu ağırlaştırabileceği not edilmiş. — `docs/TEKNIK_DEVIR_RAPORU.md` §J
- **KVKK bağlantıları.** İletişim bölümündeki iki "KVKK Aydınlatma Metni" bağlantısı `href="#kvkk"`. Sayfada bu id yok. Talimat bunu sonradan düzeltilecek iş olarak bırakıyor. — `hijyenlab-iletisim-bolumu.html`; `WEBMASTER_TALIMATI.txt` §11e
- **Canlıdaki üçüncü taraflar.**
  - GA4 (`gtag/js?id=G-…`), reCAPTCHA (`recaptcha/api.js`), Google Fonts.
  - Çerez onay eklentisi izi yok (complianz, cookieyes, cookie-law-info, borlabs aranıp bulunamadı).
  - KVKK veya gizlilik bağlantısı yok.

  — `scratchpad/live.html`
- **Yurt dışı aktarım rejimi.** KVKK m.9 değişikliği (7499 s. Kanun) 1 Haziran 2024'te yürürlüğe girdi. Aktarım için önce yeterlilik kararı, yoksa standart sözleşme gibi uygun güvenceler, o da yoksa arızi haller aranıyor. Standart sözleşmeler Kurul'a bildiriliyor. — [KVKK Yurt Dışına Aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim); [KVKK standart sözleşme duyurusu](https://www.kvkk.gov.tr/Icerik/7938/Standart-Sozlesmeler-ve-Baglayici-Sirket-Kurallarina-Iliskin-Dokumanlar-Hakkinda-Kamuoyu-Duyurusu); [KVKK bildirim modülü](https://www.kvkk.gov.tr/Icerik/8043/Standart-Sozlesme-Bildirim-Modulu-Hakkinda-Kamuoyu-Duyurusu)

### Inferences
- **Atölye iframe'i (yayın engelleyici).** Ana sayfanın birincil CTA'sı "Logonuzla fiyat alın" talep kaydetmeyen bir deneme dalına gidiyor. Bu, kaybolan müşteri talebi demek. iframe ya `tasarim.hijyenlab.com` gibi şirket alan adındaki canlı sürüme bağlanmalı, ya da yayına kadar bölüm WhatsApp/form CTA'sıyla geçici olarak değiştirilmeli.

  Kişisel hesap adının (`ayyildizmail-sudo`) ana sayfada görünmesi marka güveni ve hesap sürekliliği açısından da risk. Hesap kapanırsa veya yeniden adlandırılırsa bölüm boş kalır.
- **iframe sandbox.** Uygulama dosya yüklüyor ve WhatsApp'a çıkıyor, bu yüzden en az şu yetkiler gerekir: `sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"`. `allow-top-navigation` verilmemeli. Ayrıca `referrerpolicy="strict-origin-when-cross-origin"` eklenmeli.

  Kendi alt alan adına taşındığında `allow-same-origin` ile `allow-scripts` birlikte sandbox'ı fiilen zayıflatır. Bu iki yetkinin birlikte verilmesi ancak güvenilen kaynak için kabul edilebilir.
- **KVKK metni.** WhatsApp (Meta, ABD), reCAPTCHA, GA4 ve Google Fonts IP aktarımları aydınlatma metninde yurt dışı aktarım olarak açıklanmalı. Hukukçu onayı gerekir.

  reCAPTCHA yerine WPForms'un honeypot / Cloudflare Turnstile seçeneği ve Google Fonts'un yerelde barındırılması (The7 / Elementor'da "fontları yerel yükle" seçeneği) aktarım yükünü ve hız maliyetini birlikte azaltır.
- **Sayfa içi KVKK metni.** `#kvkk` ölü bağlantısıyla yayına çıkmak, form onay kutusunun hukuki dayanağını boşaltır. KVKK sayfası yayından önce hazır olmalı.

### Gaps
- Canlı Atölye'nin (V95 / Cloudflare) talep verisini nerede, ne kadar süre sakladığı bilinmiyor; devir raporu da bunu açık bırakmış.
- Canlıda bir çerez bandının JS ile sonradan eklenip eklenmediği statik HTML'den kesin anlaşılamaz.

## 6. Bakım kolaylığı: base64 ve medya kütüphanesi, içerik doğruluğu

### Takeaway
Base64 gömme kurulumu kolaylaştırıyor ama metin düzenlemeyi, çeviriyi, önbelleği ve görsel güncellemeyi zorlaştırıyor. Bu sorun daha önce raporlandı.

Yeni bulgular:
- Sertifika bölümündeki "ISO 14001:2026" ibaresi ancak firma yeni sürüme geçtiyse doğru. Standart 15.04.2026'da yayımlandı.
- Klişe görselinde 3 renk şeridi var. Metin renk sayısı vermiyor, ama görsel ima edebilir.

### Cited Findings
- **ISO 14001:2026.** 15 Nisan 2026'da yayımlandı. 2015 sertifikalarının geçiş süresi 36 ay, Nisan/Mayıs 2029'a kadar. — [DNV, New edition of ISO 14001 published](https://www.dnv.com/news/2026/new-edition-of-iso-14001-published/); [ANAB blog](https://blog.ansi.org/anab/iso-14001-2026-key-changes-and-how-to-prepare/?amp=1)

  Teslim dosyasında yazan: `ISO<small>14001:2026</small>`. Yanındaki diğer belgeler: 9001:2015, 22000:2018, 45001:2018. — `hijyenlab-sertifika-bolumu.html`
- **Fiyat ve renk sayısı kuralları.**
  - Sayfada fiyat yok: ₺, TL, $, € ve kuruş aramaları boş döndü.
  - Renk sayısı metinde verilmiyor ("Her renk için klişe bir kez hazırlanır").
  - Klişe görselinde üç renkli şerit var: `.hl-klise` içinde 3 `<span>`.

  — yerel grep, `hijyenlab-baski-bolumu.html`
- **Atölye ve fiyat kuralı.** Atölye uygulaması kendi içinde fiyat hesaplıyor (TCMB kuru, klişe bedeli). iframe sayfanın içinde olduğu için "sayfada fiyat yok" kuralının iframe'i kapsayıp kapsamadığı bir karar meselesi. — `docs/TEKNIK_DEVIR_RAPORU.md`
- **Görsel değiştirme.** Bölüm dosyalarının ~%89'u base64 (741 / 830 KB). Görsel değiştirmek için geliştirici gerekiyor; webmaster bir görseli medya kütüphanesinden değiştiremez. — yerel ölçüm

### Inferences
- Sertifika ibaresi, firmanın elindeki belge sürümüyle karşılaştırılmalı. Gerekiyorsa "ISO 14001" (sürümsüz) yazılmalı. Belgelerin PDF'ine bağlantı vermek hem güven hem SEO kazandırır.
- Klişe görseli 3'ten farklı sayıda (ör. 2 ya da 4) şeritle veya tek bir genel "klişe" ikonuyla çizilirse renk sayısı imasından tamamen kurtulunur.

### Gaps
- Firmanın gerçek ISO sertifika sürümleri dosyalarda bulunamadı.

## 7. Önceliklendirilmiş bulgular ve yeni öneriler

### Takeaway
Yayın öncesi kritik işler:
1. Atölye iframe'inin deneme dalına bağlı olması.
2. The7 yükleyicisi ile şişkin HTML'in birleşimi (mobil LCP).
3. `#kvkk` ölü bağlantısı.
4. Alt bilginin global kapatılması.
5. HTML bileşeni bölme talimatı.

Bunların hepsi tek bir düzeltme turuyla çözülebilir. Aşağıdaki 1–7, 9–11, 13 ve 15 numaralı maddeler mevcut raporlarda yok (yeni). 8, 12 ve 14 önceki raporlarla kısmen örtüşüyor.

### Cited Findings
Her madde için kanıt yukarıdaki bölümlerde kaynaklı olarak verildi. Madde başında dosya adı var.

**KRİTİK (yayından önce)**
1. **`hijyenlab-atolye-bolumu.html`: iframe deneme dalına bakıyor.** Talep kaydı yok, kişisel github.io hesabında (§5).
   - Düzeltme: `src` şirket alt alan adındaki canlı sürüme (`https://tasarim.hijyenlab.com/`) çevrilsin.
   - Hazır değilse iframe kaldırılsın; yerine "WhatsApp'tan logonuzu gönderin" ve form CTA'sı konsun.
   - **YENİ.**
2. **The7 "Beautiful loading" / `#load` kapatılsın** (The7 Tema Ayarları > Genel). DCL + 300 ms'ye bağlı yükleyici, ~1,3 MB HTML ile mobilde açılışı saniyelerce örtüyor (§1). **YENİ.**
3. **`hijyenlab-iletisim-bolumu.html`: `#kvkk` iki bağlantı ölü.** KVKK sayfası açılmadan ve form KVKK onayı bu sayfaya bağlanmadan yayına çıkılmamalı. Metin şunları da kapsamalı: WhatsApp, GA4, reCAPTCHA, Google Fonts, Atölye verisi ve yurt dışı aktarım (§5). **YENİ** (önceki raporda yalnız "KVKK kontrolü" deniyordu).
4. **`WEBMASTER_TALIMATI.txt` §11d: alt bilgi.** "Tema Ayarları > Alt bilgi"yi kapatmak tüm sayfaları etkiler. Düzeltme: The7 sayfa ayarlarından yalnız ana sayfada gizlensin (§4). **YENİ.**
5. **`WEBMASTER_TALIMATI.txt` §11c: HTML bileşenini bölme.** Dengesiz etiket üretir. Düzeltme: `.hl-form-yeri` içindeki `<form>…</form>` silinip yerine aynı HTML bileşenine `[wpforms id="1388"]` yazılsın (Elementor HTML bileşeni kısa kod çalıştırıyor). WPForms alan sınıfları için `.hl-il .wpforms-field input{…}` CSS'i eklensin (§4). **YENİ.**

**ÖNEMLİ**

6. **`hijyenlab-acilis-bolumu.html`, `hijyenlab-referanslar-bolumu.html`, `hijyenlab-sicak-soguk-bolumu.html`: `document.currentScript` dayanıklılığı.** `(s&&s.closest(...))||document.querySelector(...)` yedeği eklensin, açılışa `if(!k)return;` konsun. Editörde ve JS geciktirme altında boş açılış riski kalkar (§4). **YENİ.**
7. **`hijyenlab-acilis-bolumu.html`: LCP fade-in.** İlk sektör fotoğrafı script beklemeden görünür olsun: başlangıçta `class="hl-f on"` verilsin ve ilk görüntüde 2 s opacity geçişi kaldırılsın. Ken Burns yalnız `transform` ile kalabilir (§1). **YENİ.**
8. **Açılış görselleri için `srcset`/`sizes`.** WordPress'in ürettiği `-768x432` ve `-1024x576` boyutları kullanılsın. LCP JPG'si 345 KB ve telefon da 1440 px indiriyor. Önceki rapor WebP'yi önermişti; srcset kısmı yeni (§1).
9. **Kontrast (`hijyenlab-acilis-bolumu.html`, `hijyenlab-numune-bolumu.html`, `hijyenlab-iletisim-bolumu.html`, `hijyenlab-atolye-bolumu.html`, `hijyenlab-sertifika-bolumu.html`).**
   - WhatsApp butonlarında beyaz yazı + #25d366 (1,98:1) yerine #157a3e (5,41:1) kullanılsın, ya da koyu yazı (#0b2e1a) seçilsin.
   - Pasif sekmeler en az rgba(255,255,255,.72) olsun.
   - Mühür renkleri ≥4,5:1 için koyulaştırılsın.
   - Mobil mühür alt yazısı ≥11 px olsun.

   (§2) **YENİ.**
10. **`hijyenlab-acilis-bolumu.html`: WCAG 2.2.2.** Görünür bir "Durdur" düğmesi eklensin, `focusin`'de dursun. `.hl-asagi` animasyonu 3 döngüyle sınırlansın. `tablist` yerine `aria-pressed` düğmeler kullanılsın (§2). **YENİ.**
11. **WPML.** Yayından önce 7 dilin ana sayfaları yedeklensin ve "bağımsız çevrilmiş" olarak işaretlensin. TR güncellemesi sonrası "çeviriyi güncelle" uyarısına basılmasın (§4). **YENİ.**
12. **Base64 → medya kütüphanesi** (`hijyenlab-referanslar-bolumu.html` en öncelikli: 215 KB, 39 CSS arka planı). Logolar tek bir sprite WebP'ye (~40–60 KB) ya da `<img loading="lazy">` öğelerine dönüştürülsün. Önceki raporda var; buradaki yeni katkı ölçüm ve The7 yükleyici etkileşimi.
13. **`hijyenlab-atolye-bolumu.html`: iframe maliyeti ve kaydırma tuzağı.**
    - "Atölyeyi başlat" tıkla-yükle cephesi eklensin: iframe `src`'si tıklamada atansın. 3,34 MB / 145 istek yalnız niyetli kullanıcıya yüklenir.
    - Yükseklik `100vh` yerine `min(860px,100svh)` olsun.
    - Mobilde iç içe kaydırma yerine tam ekran bağlantısı öne alınsın.
    - `sandbox` ve `referrerpolicy` eklensin.
    - Ölü `data-js`/`data-css` scripti silinsin.

    (§1, §5) **YENİ.**

**İYİ OLUR**

14. **SEO.**
    - H1'e "Logolu ıslak havlu ve mendil" eklensin (span ile, görünüm aynı kalır).
    - Yoast'ta meta description yazılsın ve og:description güncellensin. Şu anki "KARGO ÜCRETSİZ" ve "ekonomik fiyatıyla" ifadeleri, sayfada fiyat söylemi olmaması kuralıyla da çelişiyor.
    - Organization + adresli LocalBusiness JSON-LD eklensin.
    - Fiyatsız Product şeması eklenmesin.

    (§3) Önceki raporlarda şema / meta / H1 yok: **YENİ.**
15. **Diğer küçük işler.**
    - **Sabit başlık ve çapalar.** Tüm bölümlere `scroll-margin-top:90px` (The7 sabit başlık yüksekliği kadar) eklensin. **YENİ.**
    - **Font.** Blinker 600 ya canlı font isteğine eklensin ya da CSS'te 700'e çekilsin.
    - **reCAPTCHA.** Yalnız formun bulunduğu bölüme yaklaşıldığında yüklensin, ya da yerine Turnstile/honeypot kullanılsın. **YENİ.**
    - **ISO 14001 sürümü** belgeyle doğrulansın. **YENİ.**
    - **Klişe görseli.** Şerit sayısı nötr hale getirilsin (renk sayısı iması).
    - **Revizyonlar.** `WP_POST_REVISIONS` sınırlansın; 0,9 MB'lık Elementor revizyonları veritabanını şişirir.
    - **Joinchat.** Kaldırılınca 119 `joinchat` referansı ve eklentinin CSS/JS'i de gider; ölçümle teyit edilmeli.

### Inferences
- 1–5 numaralı maddeler bir günlük iş. 2 ve 12 birlikte yapılırsa mobil LCP'de en büyük kazanç beklenir; tahmini 7 s düzeyinden 2,5–3 s düzeyine. Bu bir çıkarım, yayın sonrası PageSpeed ve CrUX ile ölçülmeli.
- Kurulum talimatı yeniden yazılırken üç düzeltme birlikte girmeli: §11c (bölme yok), §11d (sayfa bazlı alt bilgi), §12 (The7 yükleyicisini kapat).

### Gaps
- Canlı sitede gerçek kurulumdan sonra ölçüm (PageSpeed Insights, Search Console) yapılmalı. Bu oturumda ağ engeli yüzünden mümkün olmadı.
- Atölye'nin canlı (Cloudflare) sürümünün ağırlığı ve erişilebilirliği ölçülmedi. Burada yalnız `onizleme` dalı ölçüldü.
