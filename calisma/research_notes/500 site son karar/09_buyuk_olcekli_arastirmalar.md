# Büyük ölçekli araştırmalar (binlerce–milyonlarca site): 500 site benchmark'ına tamamlayıcı kanıt

> **Yöntem notu (önemli):** Oturumun ağ ayarları birincil kaynakların doğrudan açılmasını engelledi (`almanac.httparchive.org` ve `webaim.org` "ENOTFOUND" verdi). Bu yüzden aşağıdaki rakamlar **arama motoru özetlerinden** alındı. Her satırda kaynak URL'si var. **[DOĞRULANMADI]** etiketi, rakamın yalnız ikincil kaynakta görüldüğü ya da kaynakların çeliştiği yerleri gösterir. Yayından önce birincil sayfadan kontrol edilmeli.
>
> HijyenLab'ın yerel ölçümleri (karşılaştırma için): telefonda ≈13.600 px (~20 ekran), masaüstünde ≈11.250 px. Lighthouse mobil 61 (LCP 7,2 s), masaüstü 85. Sayfaya gömülü base64 görseller ~741 KB. Kendiliğinden hareket eden 3 öğe var. ~15 CTA.

## 1. HTTP Archive Web Almanac 2024/2025: sayfa ağırlığı, görseller, JS, performans, erişilebilirlik

### Takeaway
2025'te ortanca mobil ana sayfa ~2,36 MB. Bunun ~911 KB'ı görsel, ~632–697 KB'ı JS. Mobil sitelerin yalnız %48'i Core Web Vitals'ı geçiyor. HijyenLab'ın yalnız gömülü görselleri (741 KB) ortanca sitenin görsel bütçesine yakın. Base64 olduğu için HTML'in kendisini şişiriyor, bu da LCP'nin 7,2 s olmasının olası nedenlerinden biri.

### Cited Findings
- Ortanca mobil ana sayfa: **2.362 KB** (Temmuz 2025 taraması). On yılda %202,8 artış, yıllık ~%8,4. Masaüstü ortancası **2.862 KB**. Mobil iç sayfa ortancası **1.769 KB**. [DOĞRULANMADI: rakamlar arama özetinden, bölüm sayfası açılamadı] — [Web Almanac 2025 Page Weight](https://almanac.httparchive.org/en/2025/page-weight); [earezki özet](https://www.earezki.com/ai-news/2026-01-16-http-archive-2025-web-almanac/)
- Ortanca mobil sayfanın kırılımı: görsel **911 KB**, JS **632 KB**, font 122 KB, CSS 77 KB, HTML 22 KB. Başka bir ikincil kaynak JS'i **697 KB** veriyor, yani kaynaklar çelişiyor. [DOĞRULANMADI] — [Web Almanac 2025 Page Weight](https://almanac.httparchive.org/en/2025/page-weight)
- 2024 karşılaştırması: P50 mobil **2.311 KB** (Ekim 2024 verisi) — [CaptainDNS](https://www.captaindns.com/en/blog/median-web-page-weight-2025)
- Mobil Core Web Vitals geçme oranı: **2023'te %36, 2024'te %44, 2025'te %48**. Masaüstünde 2025'te **%56**. En popüler 1.000 mobil sitenin **%51**'i iyi CWV'ye sahip — [Web Almanac 2025 Performance](https://almanac.httparchive.org/en/2025/performance)
- Mobil sayfaların ~**%16**'sı LCP görselini hatalı biçimde `loading="lazy"` ile yüklüyor. [DOĞRULANMADI: ikincil blog Almanac'a atfediyor] — [DEV Community](https://dev.to/linou518/your-image-optimization-is-hurting-your-site-lazy-loading-vs-lcp-in-2026-iah)
- Chrome rehberi: LCP görseli asla `loading="lazy"` olmamalı ve HTML'den doğrudan keşfedilebilmeli (doğrudan HTML'de ya da preload ile). `fetchpriority="high"` lazy ile birlikte kullanılmamalı — [Chrome: Optimize image priority](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority); [Chrome: LCP request discovery](https://developer.chrome.com/docs/performance/insights/lcp-discovery)
- Eski HTTP Archive analizi: lazy loading kullanmayan ortanca sayfanın p75 LCP'si **2.922 ms**, kullananınki **3.546 ms**. Öneri: ilk ekrandaki görseller hemen, gerisi lazy yüklensin — [web.dev: lcp-lazy-loading](https://web.dev/articles/lcp-lazy-loading)
- Erişilebilirlik 2025: siteler yalnız **%30** oranında yeterli renk kontrastı denetimini geçiyor (mobil ve masaüstünde aynı). Bu oran 2024'e göre ~%1 iyileşti. Ortanca Lighthouse erişilebilirlik puanı **85'in üstünde** [DOĞRULANMADI: taslak belgeden] — [Web Almanac 2025 Accessibility](https://almanac.httparchive.org/en/2025/accessibility)

### Inferences
- HijyenLab'ın 741 KB gömülü görseli, ortanca bir sitenin bütün görsel bütçesinin (911 KB) ~%80'i. Üstelik base64 kodlama veriyi ~%33 büyütür (genel bilgi) ve görseller ayrı dosya olmadığı için HTML'in kendisi ağırlaşır. Hero görselini keşfetmek ve çizmek için tarayıcının bütün HTML'i indirmesi gerekebilir. 7,2 s LCP ile tutarlı bir tablo.
- Mobil 61 / LCP 7,2 s ile HijyenLab şu an mobil sitelerin CWV'yi **geçemeyen %52**'sinde. Hedef, en azından "iyi" eşiği olan LCP ≤ 2,5 s.

### Gaps
- Almanac 2025 SEO, Mobile Web ve Images bölümlerindeki spesifik oranlar (görsel formatı payı, `prefers-reduced-motion` kullanımı, `fetchpriority` benimsenmesi) arama özetlerinde çıkmadı. Doğrudan erişim de engellendi.

## 2. Chrome UX Report (CrUX): gerçek kullanıcı CWV geçme oranları

### Takeaway
Bütün cihazlarda originlerin ~%51–56'sı "iyi" CWV'ye sahip. Yani yarıya yakın site gerçek kullanıcıda hâlâ başarısız. Hızlı bir site, rakiplerin yarısına karşı somut bir avantaj.

### Cited Findings
- CrUX release notes: Ocak 2025'te originlerin **%51,0**'ı, Ağustos 2025'te **%53,7**'si, Ocak 2026'da **%55,8**'i iyi CWV'ye sahip (tüm cihazlar karışık). Aynı ay için aynalanmış sayfalarda farklı değerler görüldü (Kasım 2025: %52,9 / %54,6). [Ay bazında DOĞRULANMADI] — [CrUX release notes](https://developer.chrome.com/docs/crux/release-notes)
- CWV eşikleri p75'te ölçülür: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (Google'ın standart eşikleri, genel bilgi) — [CrUX release notes](https://developer.chrome.com/docs/crux/release-notes)

### Inferences
- HijyenLab gibi küçük bir site CrUX'te muhtemelen yeterli trafik verisine sahip değil. Bu yüzden laboratuvar ölçümü (Lighthouse mobil) asıl kontrol aracı olacak. Gerçek kullanıcıda p75 olarak ölçüleceği için laboratuvar hedefi eşiğin altında tutulmalı.

### Gaps
- CrUX için yalnız mobil origin oranı bulunamadı. Mobil özel rakam olarak Almanac'taki %48 kullanılmalı.

## 3. Hız ve dönüşüm: Google/Deloitte "Milliseconds make millions", Akamai, Portent, Think with Google

### Takeaway
Bütün büyük çalışmalar aynı yönü gösteriyor: mobilde 0,1 s bile ölçülebilir fark yaratıyor. 1 saniyede açılan B2B site, 5 saniyede açılana göre ~3 kat dönüşüyor. 7,2 s LCP, "en kötü" diliminde.

### Cited Findings
- Deloitte/Google (2020; 37 marka, Avrupa+ABD, 4 hafta): mobil hızda **0,1 s** iyileşme, perakende dönüşümünü **%8,4**, ortalama sepeti **%9,2** artırdı. **Lead generation** markalarında bilgi sayfalarındaki hemen çıkma (bounce) **%8,3** iyileşti. Lead-gen'de sayfa görüntüleme ~**%7** arttı. Lead-gen için doğrudan bir dönüşüm rakamı yok — [Deloitte: Milliseconds make millions](https://deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions); [WARC özeti](https://www.warc.com/en/article/milliseconds-make-millions%3A-a-study-on-how-improvements-in-mobile-site-speed-positively-affect-a-brand%E2%80%99s-bottom-line-4ce17b61c16949cbb961036aafa85dbb); [Rapor PDF](https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf)
- Akamai (2017; ~10 milyar ziyaret): **100 ms** gecikme dönüşümü "en fazla" **%7** düşürüyor. Cihaz kırılımı: **mobil −%7,1**, masaüstü −%2,4, tablet −%3,8. **2 s** gecikme hemen çıkma oranını **%103** artırıyor (göreli artış) — [Akamai basın bülteni 2017](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report)
- Portent (2022 güncellemesi; 20 B2B+B2C site, ~100 milyon sayfa görüntüleme): **1 s'de açılan site, 5 s'de açılana göre 3 kat** dönüşüyor (B2B için de bu rakam atfediliyor). E-ticarette fark **2,5 kat**. 10 s'ye göre ~5 kat [B2B'ye özgü 3x DOĞRULANMADI: Portent metninde grafikle verilmiş, HubSpot alıntılıyor] — [Portent](https://www.portent.com/blog/analytics/research-site-speed-hurting-everyone.htm); [HubSpot](https://blog.hubspot.com/marketing/page-load-time-conversion-rates)
- Think with Google (2017, Google/SOASTA): yükleme süresi 1 s'den 3 s'ye çıkınca hemen çıkma olasılığı **%32**, 1→5 s'de **%90**, 1→6 s'de **%106**, 1→10 s'de **%123** artıyor. 3 s'den uzun açılan mobil sayfaları ziyaretçilerin **%53**'ü terk ediyor (daha eski bir Google içeriği %40 diyor) — [Think with Google](https://thinkwithgoogle.com/data/page-load-time-statistics); [AMP Project](https://www.ampproject.org/latest/blog/new-industry-benchmarks-for-mobile-page-speed/)

### Inferences
- LCP 7,2 s'den 2,5 s'nin altına inmek, bu çalışmaların en büyük etki aralığını (1→5/6 s) kapsıyor. Telefon kullanıcısı HoReCa satın almacısı için en yüksek kaldıraç bu.
- Sayıların çoğu perakende/e-ticaretten. HijyenLab'ın "dönüşüm"ü form/WhatsApp. Lead-gen'e en yakın kanıt Deloitte'taki bounce ve sayfa görüntüleme iyileşmesi.

### Gaps
- 2024–2026 tarihli, B2B lead-gen'e özgü yeni ve bağımsız bir hız–dönüşüm çalışması bulunamadı. Rakamlar 2017–2022 tarihli.

## 4. Nielsen Norman Group: kaydırma, F-deseni, karuseller, B2B siteler

### Takeaway
Kullanıcılar kaydırır ama dikkat hızla düşer: bakma süresinin %57'si ilk ekranda, %74'ü ilk iki ekranda geçiyor. 20 ekranlık bir telefon sayfasında kritik mesajlar ilk 2 ekranda olmalı. Otomatik ilerleyen karuseller görmezden geliniyor. B2B alıcının bir numaralı bilgi ihtiyacı fiyat.

### Cited Findings
- 2018 göz izleme: sayfa bakma süresinin **%57**'si ilk ekranda (2010'da %80'di), **%74**'ü ilk iki ekranda geçiyor. Kıvrımdan sonra dikkatte keskin düşüş deseni değişmedi — [NN/g: Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- F-deseni 2017'de hem masaüstünde hem mobilde sürüyor. Göze çarpan bir düzen yoksa varsayılan davranış bu. İyi tasarım (anlamlı başlıklar, kalın anahtar kelimeler) F-taramasını önleyebilir. Mobilde "marking" (göz sabit, parmak kaydırıyor) daha sık — [NN/g: F-Shaped Pattern](https://www.nngroup.com/articles/F-shaped-pattern-reading-web-content/)
- Otomatik ilerleyen karuseller: kullanıcılar bunları reklama benzettiği için atlıyor (banner körlüğü). İçerik okunamadan değişiyor. NN/g'nin "Auto-Forwarding Carousels and Accordions Annoy Users and Reduce Visibility" makalesi [ikincil kaynaklar üzerinden; NN/g'nin kendi metni getirilemedi, DOĞRULANMADI] — [Yale Usability](https://usability.yale.edu/usability-best-practices/hero-imagescarousels); [Silktide](https://silktide.com/blog/stop-using-carousels-on-websites/)
- WCAG 2.2.2 (Pause, Stop, Hide): 5 saniyeden uzun süren ve kendiliğinden başlayan her hareket için durdurma/duraklatma kontrolü zorunlu. Klavyeyle erişilebilir bir duraklatma düğmesi önerilir — [WebAIM: Carousels](https://webaim.org/techniques/carousels/); [UW: Dynamic content](https://www.washington.edu/accessibility/checklist/dynamic-content/)
- B2B: **293 B2B sitesi** üzerinde ABD, İngiltere ve Singapur'dan kullanıcılarla test. Kullanıcılar B2B sitelerde hedefine **%58**, B2C e-ticarette **%66** oranında ulaşıyor. Fiyat bilgisi B2B alıcının **en çok ihtiyaç duyduğu** bilgi ama sıklıkla gizleniyor. Özelleştirilmiş ürünlerde NN/g'nin önerisi: birkaç temsili senaryo için maliyet göstermek — [NN/g B2B Websites Usability raporu](https://www.nngroup.com/reports/b2b-websites-usability/); [NN/g: Show prices for common scenarios](https://www.nngroup.com/articles/show-prices-for-common-scenarios/); [NN/g B2B konu sayfası](https://www.nngroup.com/topic/b2b-websites/)

### Inferences
- HijyenLab'ın hero'su 6,5 s'de otomatik ilerliyor. 5 s'yi aştığı için WCAG 2.2.2 kapsamında görünür bir duraklatma kontrolü gerekir; "tıklayınca durma" tek başına yetersiz ve keşfedilmesi zor. Marquee'nin duraklatma düğmesi var. Sıcak/soğuk anahtar 2 turda duruyor, uyumlu olabilir ama toplam süre kontrol edilmeli.
- "Fiyat sitede yok" kuralı NN/g bulgusuyla gerilim yaratır. Çözüm kurala uygun kalarak sağlanabilir: ana sayfada fiyatın nerede olduğunu açıkça söyleyen tek bir yol ("Fiyat ve teklif Tasarım Atölyesi'nde") ve "en az 1 koli / ücretsiz numune" gibi fiyat dışı satın alma bilgileri.

### Gaps
- NN/g'nin mobil okuma zorluğu ("mobilde içerik iki kat zor") rakamı bulunamadı. NN/g'nin güven (trust) ve B2B raporlarının ayrıntıları ücretli olduğu için görülemedi.

## 5. Baymard Institute: büyük ölçekli e-ticaret / B2B UX benchmark'ları

### Takeaway
Yüzlerce lider sitede bile ana sayfa ve kategori gezinmesi çoğunlukla "vasat–kötü". Mobilde durum daha da kötü. Form alanı sayısı, adım sayısından daha belirleyici. Gerçekten gerekli alan sayısı çoğu sitede kullanılanın altında.

### Cited Findings
- Ana sayfa ve kategori UX'i, 2025 benchmark: masaüstü sitelerin **%58**'i, mobil sitelerin **%67**'si "vasat–kötü". 2026 güncellemesinde lider ABD/Avrupa sitelerinin **%64**'üne kadarı "vasat–kötü" [2026 tarihi DOĞRULANMADI]. Kapsam: **344** en çok ciro yapan site. En zayıf alanlar: kategori taksonomisi, ana menü, ara kategori sayfaları — [Baymard Homepage & Category benchmark](https://baymard.com/homepage-and-category-usability/benchmark); [Baymard: Homepage UX](https://baymard.com/research-articles/ecommerce-homepage-ux)
- Checkout formu: ortalama alan sayısı **2024'te 11,3** (2021'de 11,8, 2019'da 12,7). Çoğu sitenin gerçekte ihtiyacı yalnız **~8 alan**. Form alanı sayısı kullanılabilirliği adım sayısından çok daha fazla etkiliyor. Kullanıcıların **%17–22**'si checkout karmaşıklığı yüzünden terk etmiş (kaynaklar ve yıllar farklı) — [Baymard: Checkout average form fields](https://baymard.com/blog/checkout-flow-average-form-fields); [Baymard: Checkout from 16 fields to 8](https://baymard.com/research-articles/checkout-optimization-from-16-fields-to-8)
- Baymard'ın ayrıca B2B e-ticaret araştırma alanı var [içerik ücretli, rakam alınamadı] — [Baymard B2B](https://baymard.com/research/business-to-business)

### Inferences
- Checkout'taki ~8 alan ödeme ve adres içerir. Numune/teklif talebinde ödeme ve adres yok, bu yüzden 4–5 alan yeterli olmalı (çıkarım).
- Ürün kategorisine giden net bir yol (rulo / katlı / mendil / Oshibori+ısıtıcı / baskısız) Baymard'ın en zayıf bulduğu alanı doğrudan hedefliyor.

### Gaps
- Baymard'ın B2B "teklif iste" formu için ölçülmüş bir alan sayısı bulunamadı. Mobil benchmark'ın 2025 ayrıntıları da ücretli.

## 6. WebAIM Million: ana sayfa erişilebilirlik hataları

### Takeaway
Milyon ana sayfanın %94,8'inde otomatik saptanabilen WCAG hatası var. Hataların %96'sı 6 türden geliyor; bunlar ucuz ve kontrol edilebilir.

### Cited Findings
- 2025: sayfa başına ortalama **51** hata (2024'te 56,8; **−%10,3**). WCAG 2 A/AA hatası saptanan ana sayfa oranı **%94,8** (2024'te %95,9). 2026 raporunda ortalama yeniden **56,1**'e çıktığı bildiriliyor [DOĞRULANMADI] — [WebAIM Million 2025](https://webaim.org/projects/million/2025); [DesignRush özeti](https://news.designrush.com/wcag-2-accessibility-failures-homepages-web-development-2025)
- Düşük kontrastlı metin en yaygın hata: ana sayfaların **%79,1**'inde, ortalama **29,6** örnek/sayfa [29,6 DOĞRULANMADI. Bazı kaynakların verdiği %83,9 aslında 2022 rakamı]. En yaygın 6 hata (düşük kontrast, eksik alt metni, etiketsiz form, boş bağlantı, boş düğme, eksik sayfa dili) **tüm hataların %96**'sı — [WebAIM Million 2025](https://webaim.org/projects/million/2025); [Common Crawl blog](https://commoncrawl.org/blog/measuring-web-accessibility-from-crawl-archives)

### Inferences
- HijyenLab'ın çok sayıdaki ikon düğmesi (WhatsApp, telefon, marquee duraklatma, hero okları) "boş düğme/boş bağlantı" riskini taşır. Hepsine erişilebilir ad (aria-label) verilmeli. Beyaz-üstü-açık-yeşil/mavi metinler kontrast açısından ölçülmeli.

### Gaps
- WebAIM 2025'in her hata türü için kesin yüzdeleri (eksik alt metni %, etiketsiz form % vb.) özetlerde çıkmadı.

## 7. Unbounce Conversion Benchmark Report (2024): metin, CTA, form

### Takeaway
Basit dille yazılmış (5.–7. sınıf okuma düzeyi) sayfalar, profesyonel dille yazılanlara göre yaklaşık iki kat dönüşüyor. Kelime sayısı ve zor kelimeler dönüşümle negatif ilişkili.

### Cited Findings
- 2024 raporu: **41.000** açılış sayfası, **464 milyon** ziyaret, **57 milyon** dönüşüm. Tüm sektörlerde ortanca dönüşüm **%6,6** — [Unbounce Conversion Benchmark Report](https://unbounce.com/conversion-benchmark-report/); [Search Engine Land](https://searchengineland.com/how-does-your-landing-page-performance-compare-453224)
- 5.–7. sınıf okuma düzeyindeki metin **%11,1** dönüşüyor. 8.–9. sınıf düzeyinde **%7,1** (5.–7. sınıf %56 daha iyi), profesyonel düzeyde **%5,3** — [PR Newswire: Unbounce 2024](https://prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html); [MediaPost](https://www.mediapost.com/publications/article/399080/conversion-touchstone-marketers-are-urged-to-simp)
- Dönüşümle korelasyon: zor kelimeler **−%24,3**, okuma süresi **−%19,4**, kelime sayısı **−%18,6**. Profesyonel hizmetler için ideal **275–745 kelime** [sektöre özgü, genel kural olarak DOĞRULANMADI] — [Unbounce Professional services](https://unbounce.com/conversion-benchmark-report/professional-services-conversion-rate/)

### Inferences
- Rakamlar tek amaçlı açılış sayfalarından. Çok bölümlü bir ana sayfaya doğrudan aktarılamaz ama yön açık: kısa cümle, az teknik terim, az kelime.

### Gaps
- 2024 raporunda form alanı sayısı ve CTA sayısıyla ilgili bir bulgu bulunamadı. Unbounce'un eski "form uzunluğu" verileri 2024 raporunda yer almıyor gibi görünüyor.

## 8. B2B alıcı anketleri 2024–2026: Gartner, TrustRadius

### Takeaway
B2B alıcıların çoğu temsilcisiz, kendi kendine ilerleyen bir satın alma istiyor (2025'te %61, 2026'da %67). Uygunluk sorularında ise satıcıya danışıyorlar. Alıcıların %69'u web sitesiyle satıcının söyledikleri arasında tutarsızlık görüyor. Yorumlar ve gerçek kullanıcı kanıtı, satıcı mesajından daha güvenilir bulunuyor.

### Cited Findings
- Gartner (Haziran 2025; Ağustos–Eylül 2024'te 632 alıcı): alıcıların **%61**'i temsilcisiz bir satın alma deneyimini tercih ediyor. Genel bilgi için self-servis isteniyor, "bu ürün bize uyar mı" gibi bağlam gerektiren işler için satıcı görüşü aranıyor. Alıcıların **%69**'u satıcının web sitesindeki bilgiyle satıcının verdiği bilgi arasında tutarsızlık bildiriyor — [Gartner basın bülteni 2025-06-25](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)
- Gartner (Mart 2026; Ağustos–Eylül 2025'te 646 alıcı): **%67** temsilcisiz deneyimi tercih ediyor. Mayıs 2026: **%70** tamamen dijital/self-servis satın almayı tercih ediyor, **%69** yapay zekâ kaynaklı bilgileri satış temsilcisiyle doğrulamak istiyor — [Gartner 2026-03-09](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience); [Gartner 2026-05-20](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights)
- TrustRadius/HG Insights 2026 B2B Buying Disconnect (Ocak 2026; 1.862 alıcı, 444 satıcı; **yazılım** alıcıları): alıcıların **%74**'ü kararında yorumları kullanıyor. **%63**'ü araştırmada yapay zekâ kullanmış, bunların **%94**'ü sonucu doğrulamış. **%79**'u ürünü araştırmaya başlamadan önce duymuş. Analist raporu kullanımı **%13**'e düşmüş — [HG Insights blog](https://hginsights.com/blog/trust-more-verify-everything-what-the-2026-b2b-buying-disconnect-report-says-about-where-buying-is-actually-heading/); [Digital Commerce 360](https://www.digitalcommerce360.com/2025/04/16/ai-disrupts-b2b-buying-trust-drives-tech-purchase-decisions/)
- TrustRadius 2025 ("Bridging the Trust Gap", 2.500+ alıcı ve satıcı): alıcılar satıcı mesajına değil gerçek kullanıcı geri bildirimine güveniyor — [TrustRadius media kit](https://solutions.trustradius.com/bridging-the-trust-gap-media-kit/)

### Inferences
- Tasarım Atölyesi (kendi logosunu görme, fiyat/teklif) = self-servis yol, birincil CTA olmalı. WhatsApp/telefon = "bize uyar mı" sorusu için satıcı yolu, ikincil CTA olmalı. İki yol birbirini tamamlıyor.
- %69 tutarsızlık bulgusu: ana sayfadaki koli içi adetleri, gramajlar ve ürün adları (ör. "ısıtıcı") WhatsApp'ta verilen bilgilerle birebir aynı olmalı.
- TrustRadius verisi yazılım alıcılarından geliyor. HoReCa sarf malzemesine aktarımı dolaylı, ancak "gerçek müşteri kanıtı" ilkesi genellenebilir.

### Gaps
- HoReCa / ambalaj / basılı sarf malzemesi alıcılarına özgü 2024–2026 tarihli büyük ölçekli bir anket bulunamadı.

## 9. Son sürüm için kanıta dayalı kararlar (8–10 madde)

### Takeaway
En yüksek kaldıraç mobil hız (LCP 7,2 s → ≤ 2,5 s). Bunu ana mesajın ve iki ana CTA'nın ilk iki ekranda olması, otomatik hareketin azaltılması, basit dil, kısa form ve temel erişilebilirlik kontrolleri izliyor.

### Cited Findings (karar + dayanak)
1. **Mobil LCP hedefi ≤ 2,5 s (laboratuvarda ≤ 2,0 s hedeflenmeli), Lighthouse mobil ≥ 90.** Mobil sitelerin yalnız %48'i CWV geçiyor. 1→3 s'de bounce +%32, 1→5 s'de +%90. Mobilde 100 ms dönüşümü −%7,1 etkiliyor. 0,1 s iyileşme perakendede +%8,4 dönüşüm, lead-gen'de −%8,3 bounce getiriyor — [Almanac 2025 Performance](https://almanac.httparchive.org/en/2025/performance); [Think with Google](https://thinkwithgoogle.com/data/page-load-time-statistics); [Akamai 2017](https://www.akamai.com/newsroom/press-release/akamai-releases-spring-2017-state-of-online-retail-performance-report); [Deloitte](https://deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions)
2. **Sayfa ağırlığı bütçesi: mobilde toplam ≤ ~1 MB (ortancanın 2,36 MB'ının yarısından az), ilk ekran (HTML+kritik CSS+hero) ≤ ~150 KB, hero görseli ≤ ~60–80 KB WebP.** Ortanca site 2.362 KB, görseller 911 KB. HijyenLab'ın gömülü görselleri tek başına 741 KB ve HTML'in içinde. Bütçe rakamları çıkarım, ortanca sitelerin altında kalacak biçimde seçildi — [Almanac 2025 Page Weight](https://almanac.httparchive.org/en/2025/page-weight)
3. **Base64'ü yalnız küçük/kritik görsellerle sınırla. LCP görseli lazy olmamalı, `fetchpriority="high"` almalı ve HTML'in başında keşfedilebilmeli. İlk ekran dışındaki görseller lazy yüklenen ayrı WebP dosyaları olmalı.** "Tek dosya" kuralıyla çelişirse ara yol: görseller ayrı bir klasörde, webmaster için tek bir zip. Kurala Hakan Bey karar verir — [Chrome: image priority](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority); [web.dev lazy-loading/LCP](https://web.dev/articles/lcp-lazy-loading)
4. **Otomatik hareket en fazla 1 öğe (tercihen marquee) olmalı. Hero otomatik ilerlememeli ya da ilerliyorsa görünür, klavyeyle erişilebilir bir duraklat düğmesi taşımalı. `prefers-reduced-motion` açıkken hepsi durmalı.** Hero 6,5 s > 5 s olduğu için WCAG 2.2.2 kapsamında. Otomatik karuseller görmezden geliniyor ve içerik okunmadan değişiyor — [WebAIM: Carousels](https://webaim.org/techniques/carousels/); [Yale Usability](https://usability.yale.edu/usability-best-practices/hero-imagescarousels)
5. **Ana değer önerisi (logolu ıslak mendil, numune, Atölye) ve 2 ana CTA ilk iki telefon ekranında olmalı. Sayfa ~20 ekrandan ~12–14 ekrana kısaltılmalı (çıkarım: tekrar eden blokları birleştir).** Bakma süresinin %57'si ilk ekranda, %74'ü ilk iki ekranda geçiyor — [NN/g Scrolling](https://www.nngroup.com/articles/scrolling-and-attention/)
6. **CTA mimarisi: 1 birincil eylem (Tasarım Atölyesi → logonu gör / fiyat al) ve 1 ikincil eylem (WhatsApp) olmalı. Bunlar bölüm sonlarında aynı etiketlerle tekrarlanabilir. Telefon ve form yalnız iletişim ve numune bölümünde yer almalı. ~15 farklı görünümlü CTA, 2 tutarlı CTA ailesine indirilmeli.** Alıcıların %61–67'si self-servis istiyor ama uygunluk soruları için satıcıya danışıyor — [Gartner 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience); [Gartner 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience)
7. **Numune/iletişim formu ≤ 5 alan: ad, firma, telefon/WhatsApp, ürün (seçim) ve isteğe bağlı mesaj. Adres numune onayından sonra istenmeli.** Checkout'ta bile gereken ~8 alan; ortalama 11,3 alan fazla. Alan sayısı adım sayısından daha belirleyici. ≤ 5 rakamı çıkarım — [Baymard form fields](https://baymard.com/blog/checkout-flow-average-form-fields)
8. **Metin basit olmalı: kısa cümle, az teknik terim, bölüm başına az kelime. Başlıklar anahtar kelimeyle başlamalı (F-taraması için).** 5.–7. sınıf düzeyi %11,1, profesyonel düzey %5,3. Kelime sayısı −%18,6, zor kelimeler −%24,3 korelasyon gösteriyor — [Unbounce 2024](https://prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html); [NN/g F-pattern](https://www.nngroup.com/articles/F-shaped-pattern-reading-web-content/)
9. **Erişilebilirlik kontrol listesi (WebAIM'in ilk 6 hatası): metin kontrastı ≥ 4,5:1, bütün görsellerde alt metni, her form alanında etiket, ikon düğme/bağlantılarda erişilebilir ad, `<html lang="tr">`.** Bu 6 tür hataların %96'sı. Ana sayfaların %79'unda düşük kontrast var. Siteler kontrast denetimini yalnız %30 oranında geçiyor — [WebAIM Million 2025](https://webaim.org/projects/million/2025); [Almanac 2025 Accessibility](https://almanac.httparchive.org/en/2025/accessibility)
10. **Fiyat ve güven: fiyat ana sayfada yok (kural), ama fiyatın yeri bir kez açıkça söylenmeli ("Fiyat ve teklif Atölye'de, anında"). Fiyat dışı satın alma bilgileri görünür olmalı (en az 1 koli, ücretsiz numune, koli içi adetler). Gerçek müşteri kanıtı (referans logoları, yorum/fotoğraf, belgeler) gösterilmeli. Site bilgileri satış ekibinin bilgileriyle birebir tutarlı olmalı.** B2B alıcının bir numaralı ihtiyacı fiyat. %74'ü yorumlara bakıyor. %69'u site ile satıcı arasında tutarsızlık görüyor — [NN/g Show price](https://www.nngroup.com/articles/show-price/); [HG Insights/TrustRadius 2026](https://hginsights.com/blog/trust-more-verify-everything-what-the-2026-b2b-buying-disconnect-report-says-about-where-buying-is-actually-heading/); [Gartner 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)

### Inferences
- Kararlar 2, 5, 6 ve 7'deki kesin eşikler (1 MB, 12–14 ekran, 2 CTA ailesi, ≤ 5 alan) doğrudan bir çalışmanın rakamı değil. Kaynaklardaki yönelimden türetilmiş çıkarımlar ve 500 site benchmark'ının bulgularıyla çapraz kontrol edilmeli.

### Gaps
- Birincil sayfalar (Almanac, WebAIM) bu oturumda açılamadı. [DOĞRULANMADI] etiketli rakamlar yayın öncesinde doğrudan kaynaktan kontrol edilmeli. Bunun için oturumun ağ ayarlarında `almanac.httparchive.org` ve `webaim.org` erişimine izin verilmesi gerekir.
