# Atlas Dijital · HijyenLab sitesi denetim raporu

**Firma:** Atlas Dijital. Premium otel ve lüks konaklama markalarına site yapan, Türkçe ve İngilizceye öncelik veren web ajansı.
**Denetim tarihi:** 8 Aralık 2026
**Bakılan yerler:** Önizleme sitesi (`wt-pages`), teslim dosyaları (`calisma/teslim`) ve WordPress kurulum eklentisinin içindeki sayfa listesi (`hijyenlab-kurulum.zip` → `veri/sayfalar.json`).
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/01-atlas/` (aşağıda yalnız dosya adı yazılıdır, hepsi bu klasördedir)

---

## Genel puan: 7,6 / 10

Site, sektöründeki rakiplerin çoğundan açıkça önde. Hızlı, 11 dilde düzgün ve tutarlı. Satın alma yolu da (WhatsApp, numune, atölye) net. Puanı aşağı çeken üç şey var:
1. Sayfalar **paylaşıldığında** nasıl görüneceği büyük ölçüde şansa bırakılmış: 319 sayfanın 308'inde paylaşım görseli tanımlı değil.
2. **Ürün sayfalarından teklife geçiş** bir adım fazla ve seçilen bilgi yolda kayboluyor.
3. **Telefonda ilk ekranı** çerez penceresi ve dil şeridi kapatıyor.

Premium bir otel alıcısının gözünden bakınca, ürün sayfalarında gerçek kullanım fotoğrafı az, fabrikayı ve ekibi anlatan bir sayfa da yok.

## Güçlü yönler

- **Hız:** Ürün sayfası Lighthouse mobil performansı 99 (LCP 1,8 sn, CLS 0,03). Ana sayfa 88. Görsellerin hepsi WebP, genişlik ve yükseklik bilgisi yazılı. Ekranın altında kalan görseller ancak sayfa kaydırılınca yükleniyor.
- **11 dilde tutarlılık:** Başlık yapısı (H1/H2) bütün dillerde aynı. Her sayfada tek H1 var, eksik alt metin yok (321 sayfa tarandı). Kırık iç bağlantı sıfır (935 farklı adres kontrol edildi).
- **Çeviri kalitesi yüksek:** DE, FR, ES, IT ve RU örneklerinde metin doğal ve sektöre uygun. Rusçada "Ваш", Almancada "Ihr" gibi resmî hitap doğru kullanılmış. Kiril ve Yunan harfleri için Commissioner, Arapça için Noto Sans Arabic yazı tipi doğru yükleniyor.
- **Dönüşüm altyapısı:** Form sade ve çalışıyor. Test ettik: ad ve telefon girilince WhatsApp hazır mesajla açılıyor. GA olayları zengin (hl_whatsapp, hl_numune, hl_telefon, hl_atolye, hl_form, hl_ic_baglanti…). Varsayılan çerez izni ayarı (Consent Mode v2) doğru.
- **Güven öğeleri:** Referans paketleri (Hyatt, Swissôtel, Divan, TÜBİTAK, Vestel…), ISO/GMP/IFRA rozetleri, "onay vermeden baskıya başlamıyoruz" sözü ve "2 saatte tasarım" vaadi ilk ekrana yakın yerde.
- **Erişilebilirlik temeli iyi:** axe denetiminde ürün ve blog sayfalarında hiç ihlal çıkmadı. Ana sayfada yalnız kontrast uyarısı var. Mobil menü yerleşik `details/summary` ile yapılmış, klavyeyle açılıp kapanıyor. Hero sekmelerinde `role="tab"` ve `aria-selected` doğru kullanılmış.
- **Blog kapsamı:** 21 konu × 11 dil, toplam 231 yazı. Her yazıda SSS bölümü, ürün sayfalarına iç bağlantı ve BlogPosting ile FAQPage yapılandırılmış verisi var.

---

## Departman toplantıları

### 1. Strateji ve marka konumlandırma

**Bakılanlar:** TR/EN/AR/DE ana sayfa (`tr-home-d-full.png`, `en-home-m-full.png`, `ar-home-m-full.png`), 4 ürün sayfası, blog listesi, atölye.

**Tutanak**
- *Strateji direktörü:* "Ürün yelpazesi ve 'kendi tesisimizde üretim' mesajı güçlü. Ama bu söz hiçbir yerde kanıtlanmıyor. Fabrika fotoğrafı, kuruluş yılı, kapasite ya da makine parkı yok. Menüde de footer'da da 'Hakkımızda' sayfası yok."
- *Marka stratejisti:* "Türkçe ana sayfada 'Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin' yazıyor. İngilizcesi daha akıllıca: 'Try the wet towel trusted by top hotels'. Otel satın alma müdürü kanıtı olmayan 'en iyi' sözüne güvenmez, referansa güvenir. Hero'daki 'Sağlıklı, hijyenik çözümler' de çok genel bir cümle."
- *Lüks segment danışmanı:* "Oshibori sayfası premium görünüyor, siyah tabakta yeşil çaylı fotoğraf iyi seçilmiş. Rulo, katlı ve mendil sayfalarında ise üst görsel yalnız beyaz bir ambalaj çizimi. Otel müşterisi ürünü masada, havuz başında görmek ister. Ana sayfada zaten bu tür sahne fotoğrafları var (otel, restoran)."
- *Strateji direktörü:* "Tasarım atölyesi markanın en farklı özelliği. Ama atölye ayrı bir siteymiş gibi görünüyor, kimlik bütünlüğü kopuyor." (UX bölümünde ayrıntı var.)

**Anlaşılan:** Üstünlük iddiası referansa dayalı bir cümleyle değiştirilmeli. Kısa bir "Fabrikamız / Hakkımızda" sayfası en çok güven kazandıracak iş.
**Ayrışılan:** Marka stratejisti H1'deki "En iyilerin tercihi" sloganının kalmasını istedi. Lüks danışmanı ise yerine somut bir cümle önerdi: "Sheraton'dan Divan'a, 500+ kurumun logolu havlusu". Karar: slogan kalsın, ama hemen altındaki genel cümle somutlaştırılsın.

**Departman kararı:** 3 bulgu (01-atlas-05, 01-atlas-06, 01-atlas-07).

---

### 2. UX/UI tasarım

**Bakılanlar:** Masaüstü ana sayfa bölümleri (`parca/tr-home-d-00…04.png`), ürün sayfaları (`sayfa_en_roll-wet-towels-d.png`, `sayfa_en_oshibori-towels-m.png`), blog listesi (`sayfa_en_blog-d.png`, `parca/en-blog-d-small.png`), atölye (`atolye-d.png`, `atolye-m.png`).

**Tutanak**
- *Kreatif direktör:* "Ana sayfanın ritmi çok iyi. Kobalt mavi ve beyaz dengeli, Blinker yazı tipi markaya karakter katıyor. Kokular bölümü ve 'Bir havlu, iki karşılama' bölümü premium düzeyde."
- *UI tasarımcı:* "Ürün sayfasında ölçü kutucukları (25×25, 25×30, 30×30, 30×35) seçilebilir düğme gibi görünüyor, 25×30 da 'seçili' gibi koyu mavi. Ama tıklanınca hiçbir şey olmuyor, çünkü kodda bunlar düz `span`. Kullanıcı seçim yaptığını sanıyor."
- *Kreatif direktör:* "Atölyeyi açınca logo başka bir mavi tonunda, yazı tipi Arial/Helvetica, başlık stili de farklı. Ziyaretçi başka bir siteye geçtiğini düşünebilir. Başlıkta 'mendil tasarımı' yazıyor, örnek ürün ise '25×30 cm Rulo Islak Havlu'."
- *UI tasarımcı:* "Blog listesi 1280 px ekranda yaklaşık 700 px genişlikte iki dar sütun olarak kalıyor. Kartlarda görsel çerçeveleri farklı: kimi açık mavi zeminde ambalaj, kimi beyaz kenarlıklı fotoğraf. 21 kartın 13'ünde aynı 5 görsel tekrar ediyor."
- *Kreatif direktör:* "Ürün sayfalarındaki özellik kartlarında ikon olarak emoji kullanılmış (✋, 🛵, ▢). Windows, iOS ve Android'de farklı görünüyor. Premium bir sitede tek tip çizgi ikon olmalı."

**Anlaşılan:** Ölçü kutucukları ya gerçekten seçilebilir yapılmalı ya da düğme görünümünden çıkarılmalı. Atölyeye ana sitenin logosu, rengi ve yazı tipi uygulanmalı.
**Ayrışılan:** UI tasarımcı blog listesine kategori filtresi istedi. Kreatif direktör 21 yazı için buna gerek görmedi. Karar: düşük öncelik, yazı sayısı 30'u geçince yapılsın.

**Departman kararı:** 5 bulgu (01-atlas-08, 01-atlas-09, 01-atlas-10, 01-atlas-11, 01-atlas-12).

---

### 3. Mobil deneyim (telefon ve tablet)

**Bakılanlar:** 390 px telefon: TR/EN/AR ana sayfa (ilk ekran ve tam sayfa), TR rulo, EN oshibori, AR oshibori, TR blog. 820 px tablet: ana sayfa (`tablet-820-ana-sayfa.png`). Mobil menü (`menu-index.html-m.png`) ve form (`form-gonder-tr-m.png`).

**Tutanak**
- *Mobil UX lideri:* "İlk açılışta (`ana-sayfa-m.png`) en üstte dil önerisi şeridi ('This page is also available in English'), altta ekranın üçte birini kaplayan çerez penceresi var. Arada hero sıkışıyor. 'Hemen arayın' ve 'WhatsApp' düğmeleri çerez penceresinin altında kalıyor, 'Logonuzla fiyat alın' hiç görünmüyor. En değerli ekran üç katmana bölünmüş."
- *Tablet uzmanı:* "820 px'de (`tablet-820-ana-sayfa.png`) 'Daha önce sipariş verdiniz mi? Tekrar sipariş →' satırı, en üstteki küçük başlık çizgisine yapışık duruyor. Düğmenin altındaki açıklama notu yarım genişlikte ortalanmış. Sekmeler (Otellerde, Kafe…) hero'nun en altına düşmüş. Telefon düzeni büyütülmüş gibi duruyor."
- *Mobil UX lideri:* "Rulo sayfasında dört ölçü kutusu 3+1 kırılıyor, 30×35 alt satırda tek başına kalıyor (`sayfa_rulo-islak-havlu-m.png`). Küçük bir iş ama göze batıyor."
- *Ön yüz geliştirici:* "Yatay taşma yok. 390 px'de bütün sayfalarda `scrollWidth` 390. Alttaki yapışkan çağrı çubuğu (telefon, fiyat al, WhatsApp) iyi çalışıyor. Menü düzgün açılıyor."

**Anlaşılan:** Çerez penceresi telefonda tek satırlık bir alt şeride indirilmeli. Dil önerisi şeridi, çerez seçimi yapılana kadar gösterilmemeli.
**Ayrışılan:** Ön yüz geliştirici dil şeridinin tamamen kaldırılmasını önerdi. Mobil UX lideri yabancı ziyaretçi için şeridin değerli olduğunu söyledi. Karar: şerit kalsın ama sırayla gösterilsin.

**Departman kararı:** 3 bulgu (01-atlas-01, 01-atlas-13, 01-atlas-14).

---

### 4. İçerik ve çok dilli metin

**Bakılanlar:** 11 dilin ana sayfa H1/H2 listesi, DE/FR/ES/IT/RU ürün metinleri, TR ve EN oshibori blogu, paylaşım kartları, Arapça ürün sayfası.

**Tutanak**
- *Baş editör (TR):* "Türkçe akıcı ve satış dili doğru. 'Oshibori' kuralına cümle içinde genelde uyulmuş. Kural dışı kalanların çoğu 'HijyenLab Oshibori' gibi ürün adı olarak kullanılmış, bu kabul edilebilir. Ama paylaşım kartında 'Logolu ıslak havlu ve Oshibori' yazıyor, kurala göre 'oshibori' olmalı. İngilizce kartta da '& Oshibori' var."
- *EN editör:* "İngilizce doğal. 'Free samples' iyi bir kanca. Ancak yurt dışında numune kargosu müşteriye ait. Kart ve ana sayfadaki rozet bunu yansıtmıyor, sayfa içi metin ise yansıtıyor ('shipping is paid by the customer')."
- *Arapça editör:* "RTL düzeni doğru, `dir="rtl"` var, menü ve logo yer değiştiriyor. Fakat 'Oshibori' Latin harfle hem H1'de ('Oshibori بشعاركم') hem de cümle içinde geçiyor. Bu, satır içinde yön karışıklığı yaratıyor. Arapça okurun alışık olduğu yazım 'أوشيبوري'. İlk geçtiği yerde parantez içinde Latin yazımı verilebilir. Ayrıca aynı sayfada rozet '100٪', alt başlık '100%' yazıyor."
- *İspanyolca editör:* "Rulo ve Oshibori sayfalarında özellik kartı başlığı 'Higiénico'. Söz konusu olan 'toalla' dişil, metin de 'Envasada' diye devam ediyor. 'Higiénica' olmalı."
- *Almanca editör:* "Oshibori her yerde büyük harfle yazılmış, doğru. 'Feuchte Rolltücher' kabul edilebilir. 'Erfrischungstücher' arama dilinde daha yaygın, ama başlıkta zaten var."

**Anlaşılan:** Kalite yüksek. Bulgular küçük ve noktasal.
**Ayrışılan:** EN editör "Free samples" ifadesine yıldız ve "shipping by customer" eklenmesini istedi. Baş editör bunun kancayı zayıflatacağını düşündü. Karar: kartta kalsın, form ve numune bölümünde açıkça yazsın (şu an öyle).

**Departman kararı:** 3 bulgu (01-atlas-15, 01-atlas-16, 01-atlas-17).

---

### 5. SEO

**Bakılanlar:** `sayfalar.json` içindeki 319 sayfanın başlık ve açıklaması, teslim dosyalarındaki JSON-LD, kurulum eklentisinin Yoast/WPML ayarları, blog tarihleri, menü yapısı, Lighthouse SEO denetimi.

**Tutanak**
- *Teknik SEO lideri:* "hreflang, canonical ve x-default işleri WPML/Yoast üzerinden eklentiyle kuruluyor (`WEBMASTER_TALIMATI.txt`, 9–14. satırlar). Önizlemede bu etiketlerin olmaması normal, önizleme bilerek noindex. Başlıklar 60 karakter civarında. Sadece bir başlık 63 karakter (FR mendil). Tekrar eden başlık yok."
- *Yapılandırılmış veri uzmanı:* "Ürün sayfalarında `Product` türü var, ama `offers`, `review` ya da `aggregateRating` alanlarının hiçbiri yok (`yeni-sayfalar/en/hijyenlab-rulo-en.html`). Google bu durumda Search Console'da 'Ürün snippet'leri: geçersiz öğe' hatası gösterir ve zengin sonuç vermez. 66 ürün sayfasının hepsinde aynı durum var."
- *İçerik SEO uzmanı:* "231 blog yazısının hepsinde `datePublished` ve `dateModified` 2026-12-06. Yazar olarak kurum gösterilmiş ('HijyenLab üretim ekibi'). Rehber türü içerikte deneyim sinyali için adı ve unvanı olan bir uzman yazar çok işe yarar. Yazılar 450–900 kelime arası, iyi bir başlangıç."
- *Teknik SEO lideri:* "Üst menüde yalnız Ürünler, Referanslar, Sertifikalar ve İletişim var, hepsi ana sayfa çapaları. Blog ve 6 ürün sayfası menüde yok, yalnız footer'da ve kartlarda. Ürün sayfaları için menüden gelen güçlü iç bağlantı kaçıyor."
- *İçerik SEO uzmanı:* "4 Türkçe ürün başlığında '| HijyenLab' eki yok, diğerlerinde var. Oshibori başlığında 'yüzde 100' yazıyor, sayfa içinde '%100'. 4 meta açıklama 160 karakteri aşıyor."

**Anlaşılan:** Product şeması ya teklif bilgisiyle tamamlanmalı ya da kaldırılmalı. Menüye ürün açılır listesi ve Blog eklenmeli.
**Ayrışılan:** İçerik SEO uzmanı blog yazılarının haftalara yayılarak yayınlanmasını önerdi. Teknik SEO lideri hepsinin bir kerede yayınlanmasında sakınca görmedi. Karar: yazılar bir kerede kalsın, ama her yeni güncellemede `dateModified` gerçekten güncellensin ve yazar profili eklensin.

**Departman kararı:** 4 bulgu (01-atlas-18, 01-atlas-19, 01-atlas-20, 01-atlas-21).

---

### 6. Performans ve teknik altyapı

**Bakılanlar:** Lighthouse (TR ana sayfa, EN rulo), Playwright ile 13 sayfada konsol hatası ve 400+ yanıt kontrolü, 321 sayfada kırık bağlantı taraması, sayfa ağırlığı dökümü.

**Tutanak**
- *Performans mühendisi:* "Ürün sayfası örnek gösterilecek kadar iyi: 265 KB, LCP 1,8 sn. Ana sayfa ise 237 KB'lık tek bir HTML dosyası. Bunun 99 KB'ı satır içi CSS, 38 KB'ı data-URI (başlıktaki logo bile 314×120 base64 PNG). Lighthouse mobil sonucu FCP 2,7 sn, LCP 3,3 sn. Bu da ana sayfayı 'iyi' sınırının (2,5 sn) üstüne çıkarıyor."
- *Altyapı uzmanı:* "WordPress'te sıkıştırma (gzip/brotli) açıksa HTML aktarımı yaklaşık 50 KB'a iner. Yine de CSS her ziyarette yeniden iniyor, önbelleğe alınmıyor. Logo SVG olarak zaten teslim klasöründe var (`hijyenlab-logo-kobalt.svg`)."
- *QA:* "Konsol hatası yok. Atölyedeki `/api/lead-capabilities` 404 hatası statik önizlemeden kaynaklanıyor, canlıda sunucu olacak. Kırık iç bağlantı yok. Yatay taşma yok."

**Anlaşılan:** Tek iş var: ana sayfa CSS'inin önbelleğe alınabilir bir dosyaya taşınması ve logonun SVG yapılması.
**Ayrışılan:** Yok.

**Departman kararı:** 1 bulgu (01-atlas-22).

---

### 7. Erişilebilirlik (WCAG 2.2)

**Bakılanlar:** axe-core (WCAG 2.0/2.1/2.2 AA) TR ana sayfa, AR ana sayfa, EN rulo, TR oshibori, TR blog, EN blog listesi. Klavye Tab sırası (`klavye-odak-d.png`), dokunma hedefi ölçümü, hero sekmelerinin renk ölçümü.

**Tutanak**
- *Erişilebilirlik uzmanı:* "axe ana sayfada yalnız 8 kontrast hatası buldu. Bunlar Pantone yıl etiketleri: `#8a949e` beyaz üzerinde 3,08:1, olması gereken 4,5:1. Asıl sorun axe'ın göremediği bir yerde: hero sekmelerinden pasif olanlar ('Kafe ve restoranlarda', 'Resmî kurumlarda', 'Şirketlerde') `rgba(255,255,255,0.42)` renginde, mavi degrade zemin üzerinde. Bu yaklaşık 2,3:1 eder, okunması zor."
- *Engelli kullanıcı testi sorumlusu:* "Klavyede ilk 9 Tab menüye, dil seçimine ve şeride gidiyor. 'İçeriğe atla' bağlantısı yok, sayfada `<main>` etiketi de yok. WordPress teması bunu sağlıyor olabilir, kurulumdan sonra kontrol edilmeli. Odak çerçevesi görünür, bu iyi."
- *Mobil erişilebilirlik:* "'Ürün sayfası →' bağlantıları 19 px, footer bağlantıları 18 px yüksekliğinde. WCAG 2.2'nin 2.5.8 maddesi en az 24 px istiyor. Footer'daki alt alta bağlantılar araya boşluk muafiyetine de girmiyor."
- *Erişilebilirlik uzmanı:* "Arapçadaki Latin 'Oshibori' kelimesi ekran okuyucuda dil değişimi olarak işaretlenmemiş (`lang="en"` yok). Arapça ses motoru kelimeyi bozuk okur." (İçerik bölümündeki 01-atlas-16 ile birleştirildi.)

**Anlaşılan:** Pasif sekme rengi en az %75 opaklığa çıkarılmalı. Küçük bağlantılara dokunma alanı eklenmeli.
**Ayrışılan:** Yok.

**Departman kararı:** 4 bulgu (01-atlas-23, 01-atlas-24, 01-atlas-25, 01-atlas-26).

---

### 8. Dönüşüm ve analitik

**Bakılanlar:** Form (boş gönderim ve dolu gönderim testi: `form-bos-tr-m.png`, `form-gonder-tr-m.png`, `form-gonder-en-m.png`), ürün sayfası düğmelerinin gittiği adresler, WhatsApp hazır mesajları, GA olay kodları, webmaster talimatındaki "önemli etkinlik" adımı.

**Tutanak**
- *Dönüşüm stratejisti:* "Form kusursuz çalışıyor. Ad ve telefonla gönderince WhatsApp 'Merhaba, beni arar mısınız? Ad soyad: … Telefon: …' mesajıyla açılıyor. İngilizcesi de doğru."
- *CRO uzmanı:* "Ürün sayfasındaki 'Logonuzla fiyat alın' ve 'Ücretsiz numune isteyin' düğmeleri ziyaretçiyi ana sayfaya (`/ana-sayfa/en/#hl-atolye-uygulama`, `#ucretsiz-numune`) götürüyor. Ziyaretçi rulo sayfasında 30×30'u düşünmüşken ana sayfada baştan ürün seçiyor. Adresle ürün ya da ölçü bilgisi taşınmıyor."
- *Dönüşüm stratejisti:* "Ürün sayfasındaki WhatsApp düğmesinin hazır mesajı genel kalmış: 'Hello, I would like some information.' / 'Merhaba, bilgi almak istiyorum.' Ana sayfadaki ısıtıcı bağlantısında ürün adı geçiyor ('…about the BM41 towel warmer'). Aynı yöntem ürün sayfalarına da uygulanmalı. Satış ekibi mesajı açar açmaz hangi ürün olduğunu bilir."
- *Analitik uzmanı:* "Olay altyapısı çok iyi. Talimatta yalnız hl_numune ve hl_whatsapp 'önemli etkinlik' yapılıyor (`WEBMASTER_TALIMATI.txt` 4.4). hl_form, hl_telefon ve hl_atolye de birer potansiyel müşteri sinyali. Bunlar işaretlenmezse dönüşüm raporu eksik çıkar."

**Anlaşılan:** Ürün sayfası düğmelerine ürün ve ölçü bilgisini taşıyan parametre eklenmeli, WhatsApp mesajları ürüne özel olmalı.
**Ayrışılan:** CRO uzmanı ürün sayfasına kısa bir numune formu konmasını istedi. Dönüşüm stratejisti formun bilerek tek yerde tutulduğunu hatırlattı. Karar: form eklenmesin, yalnız bağlam taşınsın.

**Departman kararı:** 4 bulgu (01-atlas-02, 01-atlas-27, 01-atlas-28, 01-atlas-29).

---

### 9. Sosyal medya ve paylaşım

**Bakılanlar:** Kurulum eklentisinin Yoast paylaşım ayarları (`hijyenlab-kurulum.php` 274–285. ve 474–481. satırlar), `sayfalar.json` içindeki `paylasim` alanı, iki paylaşım kartı görseli, footer sosyal bağlantıları, blog görsel çeşitliliği.

**Tutanak**
- *Sosyal medya direktörü:* "Bu şirketin satış kanalı WhatsApp. Satış ekibi müşteriye günde onlarca ürün ve blog linki gönderecek. Ama `sayfalar.json` içinde paylaşım görseli yalnız 11 ana sayfaya tanımlı. 66 ürün sayfası, 11 blog ana sayfası ve 231 yazı, yani 308 sayfa boş. Yoast bu durumda sayfadaki ilk görseli almaya çalışır. O görsel de WebP ve 766×436 gibi standart dışı oranlarda. LinkedIn ve bazı WhatsApp sürümleri WebP önizlemeyi göstermeyebilir. Önizleme ya görselsiz ya da kırpılmış çıkar."
- *İçerik tasarımcısı:* "10 yabancı ana sayfanın hepsi aynı İngilizce kartı kullanıyor (`hijyenlab-paylasim-1200x630-en.jpg`). Bir Alman ya da Arap otelciye link gönderildiğinde önizleme İngilizce çıkıyor. Kartın kendisi güzel: logo, başlık, iki rozet ve oshibori fotoğrafı."
- *B2B sosyal uzmanı:* "Footer'da Instagram ve X var. Yoast'a da yalnız Instagram ekleniyor. Otel satın alma müdürleri ve F&B direktörleri LinkedIn'de. B2B bir üretici için LinkedIn şirket sayfası ve bağlantısı en önemli sosyal kanal."
- *Sosyal medya direktörü:* "Blog görselleri sosyal paylaşım için tekrar ediyor: EN blog listesinde 21 kartın 13'ü aynı 5 görseli kullanıyor (ör. `en-islak-mendil-paketi.webp` 3 kez, `sicak-havlu-rulo-islak-havlu.webp` 3 kez). Arka arkaya paylaşılınca akışta aynı görsel tekrar eder."

**Anlaşılan:** Ürün sayfaları için 6 ürün × en az TR/EN olmak üzere 1200×630 JPG kart hazırlanmalı. Blog için tek tip bir şablon kart (başlık + marka bandı) yeterli.
**Ayrışılan:** İçerik tasarımcısı 11 dilin hepsine ayrı kart istedi. Direktör önce DE, FR, ES, RU ve AR'nin yapılmasını önerdi. Karar: önce bu beş dil.

**Departman kararı:** 4 bulgu (01-atlas-03, 01-atlas-04, 01-atlas-30, 01-atlas-31).

---

## Bulgular (önem sırasına göre)

| ID | Önem | Departman | Bulgu | Kanıt | Öneri |
|---|---|---|---|---|---|
| 01-atlas-01 | yüksek | Mobil | Telefonda ilk ekranı dil şeridi ve çerez penceresi kapatıyor | `ana-sayfa-m.png`: üstte "This page is also available in English" şeridi, altta 3 düğmeli çerez paneli. "Hemen arayın" ve "WhatsApp" panelin altında, "Logonuzla fiyat alın" görünmüyor | Çerez panelini telefonda tek satırlık alt şeride indirin. Dil şeridini çerez seçimi yapılana kadar göstermeyin |
| 01-atlas-02 | yüksek | Dönüşüm | Ürün sayfası düğmeleri ana sayfaya gidiyor, ürün ve ölçü bilgisi kayboluyor | EN rulo: `href=".../ana-sayfa/en/#hl-atolye-uygulama"` ve `#ucretsiz-numune`. Adreste ürün parametresi yok | Düğmelere `?urun=rulo&olcu=25x30` gibi bir parametre ekleyin, atölye ve numune bölümü bunu ön seçili açsın |
| 01-atlas-03 | yüksek | Sosyal | 308 sayfanın paylaşım görseli tanımlı değil | `sayfalar.json`: yalnız 11 "ana" sayfada `paylasim` var. Ürün (66), blog ana sayfası (11) ve yazılarda (231) yok. `hlk_yoast_yaz()` görsel yalnız bu alan doluysa yazılıyor | Her ürün için 1200×630 JPG kart (önce TR/EN), bloglar için ortak şablon kart hazırlayıp `paylasim` alanına ekleyin |
| 01-atlas-04 | orta | Sosyal | 10 yabancı ana sayfa aynı İngilizce paylaşım kartını kullanıyor | `sayfalar.json`: 10 ana sayfada `hijyenlab-paylasim-1200x630-en.jpg` | DE, FR, ES, RU ve AR için kendi dilinde kart hazırlayın |
| 01-atlas-05 | orta | Strateji | Kanıtı olmayan üstünlük iddiası ve genel slogan cümlesi | TR ana sayfa H2: "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin". Hero: "Sağlıklı, hijyenik çözümler." (`parca/tr-home-d-02.png`). EN: "Try the wet towel trusted by top hotels" | TR'de de referansa dayalı ifade kullanın: "Sheraton ve Swissôtel'in tercih ettiği ıslak havluyu ücretsiz deneyin" |
| 01-atlas-06 | orta | Strateji | Fabrikayı ve ekibi anlatan "Hakkımızda" sayfası yok | Menüde ve footer'da hakkımızda/fabrika bağlantısı yok (`parca/tr-home-d-04.png`). "Kendi tesisimizde üretim" sözü fotoğrafla ya da rakamla desteklenmiyor | Kısa bir "Fabrikamız" sayfası açın (üretim hattı ve baskı makinesi fotoğrafları, kuruluş yılı, aylık kapasite), menüye ve footer'a ekleyin |
| 01-atlas-07 | orta | Strateji/UX | Rulo, katlı ve mendil sayfalarında üst görsel yalnız ambalaj çizimi | `sayfa_en_roll-wet-towels-d.png` ve `sayfa_rulo-islak-havlu-m.png`: beyaz zeminde tek paket. Oshibori sayfasında gerçek sahne fotoğrafı var (`sayfa_en_oshibori-towels-m.png`) | Üst görselde ana sayfadaki otel ve restoran sahne fotoğraflarını (ör. `otel-logolu-islak-havlu`, `restoran-logolu-islak-mendil`) kullanın, ambalaj çizimini ikinci sıraya alın |
| 01-atlas-08 | orta | UX | Ölçü kutucukları seçilebilir düğme gibi görünüyor ama tıklanmıyor | EN rulo HTML: `<div class="olcu"><span>25×25…<span class="on">25×30…`. Düz `span`, tıklama işlevi yok | Ya tıklanabilir yapıp seçimi teklif düğmesine aktarın (01-atlas-02 ile birlikte) ya da düz bilgi etiketi görünümüne çevirin |
| 01-atlas-09 | orta | UX | Tasarım atölyesinin görsel kimliği ana siteden kopuk | `atolye-d.png`: logo başka bir mavi tonunda, yazı tipi Arial/Helvetica, başlık "Elinizdeki her logo görselinden mendil tasarımı", örnek ürün "25×30 cm Rulo Islak Havlu" | Atölyeye kobalt logo, Blinker yazı tipi ve sitenin renk değişkenleri uygulansın. Başlık ürünü kapsayacak şekilde değişsin ("ambalaj tasarımı") |
| 01-atlas-10 | düşük | UX | Blog görselleri çok tekrar ediyor | EN blog listesi: 21 kartın 13'ü 5 görseli kullanıyor (`en-islak-mendil-paketi.webp` ×3, `sicak-havlu-rulo-islak-havlu.webp` ×3, `en-logolu-rulo-islak-havlu-beyaz-renkli.webp` ×3, `restoranda-islak-havlu-servisi.webp` ×2, `en-rulo-islak-havlu-paketi.webp` ×2). `parca/en-blog-d-small.png` | Her yazıya konusuna uygun tek bir kapak görseli verin (havuz, uçak, kebapçı, kongre sahneleri) |
| 01-atlas-11 | düşük | UX | Blog listesi masaüstünde dar, kart görselleri tutarsız | `sayfa_en_blog-d.png`: 1280 px'de yaklaşık 700 px'lik 2 sütun. Bir kartta açık zeminli ambalaj, yanındakinde çerçeveli fotoğraf. Kart başlıkları farklı yükseklikte başlıyor | Masaüstünde 3 sütun, sabit 3:2 görsel oranı ve tam kaplayan görsel kullanın |
| 01-atlas-12 | düşük | UX | Özellik kartlarında ikon olarak emoji kullanılmış | Ürün sayfası kartları: `<div class="ikon">✋</div>`, FR mendil sayfasında "🛵", "▢" | Tek çizgi stilinde SVG ikon seti kullanın |
| 01-atlas-13 | orta | Mobil | Tablet (820 px) hero düzeni dağınık | `tablet-820-ana-sayfa.png`: "Tekrar sipariş" satırı küçük başlık çizgisine yapışık, düğme altındaki not yarım genişlikte ortalanmış, sekmeler en altta | 768–1024 px aralığına ayrı bir düzen yazın: tekrar sipariş satırı düğmelerin altında kalsın, not tam genişlikte olsun |
| 01-atlas-14 | düşük | Mobil | Ölçü kutuları telefonda 3+1 kırılıyor | `sayfa_rulo-islak-havlu-m.png`: 30×35 alt satırda tek başına | Telefonda 2×2 ızgara ya da tek satır yatay kaydırma kullanın |
| 01-atlas-15 | düşük | İçerik | Paylaşım kartında "Oshibori" cümle içinde büyük harfle yazılmış | `hijyenlab-paylasim-1200x630.jpg`: "Logolu ıslak havlu ve Oshibori". EN kart: "Custom printed wet towels & Oshibori" | Kartlardaki metni "ve oshibori" / "& oshibori" olarak düzeltin |
| 01-atlas-16 | orta | İçerik/Erişilebilirlik | Arapça sayfalarda "Oshibori" Latin harfle yazılmış, yüzde işareti tutarsız | `sayfa_ar_oshibori-m.png`: H1 "Oshibori بشعاركم". Ana sayfa: "…مناديل مبللة، أو Oshibori". Rozet "قطن 100٪", alt başlık "100%". Latin kelimede `lang` işareti yok | "أوشيبوري" yazımını kullanın (ilk geçişte "(Oshibori)" eklenebilir). Yüzde işaretini tek tipe getirin |
| 01-atlas-17 | düşük | İçerik | İspanyolca sıfat uyumu hatası | `sayfa/es/toallas-humedas-rollo/` ve `sayfa/es/oshibori/`: kart başlığı "Higiénico", metin "Envasada individualmente: una toalla…" | "Higiénica" olarak düzeltin |
| 01-atlas-18 | orta | SEO | Product yapılandırılmış verisi eksik alanlı, 66 sayfada geçersiz öğe uyarısı verecek | `yeni-sayfalar/en/hijyenlab-rulo-en.html`: Product düğümünde `offers`, `review` ve `aggregateRating` yok | Fiyat yayınlanmayacaksa Product düğümünü kaldırıp FAQPage ve Organization'ı bırakın. Yayınlanacaksa `offers` ekleyin |
| 01-atlas-19 | orta | SEO | Üst menüde ürün sayfaları ve Blog yok | Menü: Ürünler, Referanslar, Sertifikalar, İletişim, hepsi ana sayfa çapası (`menu-index.html-m.png`, `ana-sayfa-d.png`). Ürün sayfaları yalnız kartlarda ve footer'da | "Ürünler" altında 6 ürün sayfasına giden açılır liste ve ayrı bir "Blog" bağlantısı ekleyin |
| 01-atlas-20 | düşük | SEO | 231 yazının yayın tarihi aynı, yazar kişi değil kurum | Bütün bloglarda `"datePublished": "2026-12-06"` ve `"dateModified": "2026-12-06"` (231/231). `author: {"@id": ".../#kurum"}` | Adı, unvanı ve kısa özgeçmişi olan bir uzman yazar profili ekleyin. Güncellemelerde `dateModified` değeri gerçekten değişsin |
| 01-atlas-21 | düşük | SEO | TR başlıklarda marka eki tutarsız, bazı açıklamalar uzun | `sayfalar.json`: "Islak Havlu Isıtıcısı BM41 · Sıcak Havlu Makinesi", "Logolu Rulo Islak Havlu · Rulo Islak Mendil 25×30" gibi 4 başlıkta "\| HijyenLab" yok. Oshibori başlığında "yüzde 100". Açıklama uzunlukları: TR 166 ve 162, FR ana 163, BG 161 | Ekleri tutarlı hale getirin, "%100" yazın, açıklamaları 155 karaktere indirin |
| 01-atlas-22 | orta | Performans | Ana sayfa HTML'i ağır, mobil LCP 3,3 sn | Ana sayfa 237 KB: 99 KB satır içi CSS, 38 KB data-URI (logo 314×120 base64 PNG). Lighthouse mobil: FCP 2,7 sn, LCP 3,3 sn. Ürün sayfası: 1,7 / 1,8 sn | CSS'i önbelleğe alınabilen ayrı bir dosyaya taşıyın, logoyu SVG yapın (`hijyenlab-logo-kobalt.svg` hazır), sunucuda brotli/gzip'i doğrulayın |
| 01-atlas-23 | orta | Erişilebilirlik | Hero'daki pasif sekmelerin kontrastı yetersiz | Ölçülen renk: "Kafe ve restoranlarda" ve "Resmî kurumlarda" `rgba(255,255,255,0.42)`, mavi degrade zemin üzerinde (yaklaşık 2,3:1). `ana-sayfa-d.png` | Pasif sekme yazısını en az %75 opaklığa çıkarın (4,5:1) |
| 01-atlas-24 | düşük | Erişilebilirlik | Pantone yıl etiketlerinin kontrastı düşük | axe, 11 dilde 8 öğe: `.yr-m > b`, `#8a949e` beyaz üzerinde 3,08:1 | Rengi `#5f6b76` ya da daha koyu bir tona çekin |
| 01-atlas-25 | düşük | Erişilebilirlik | Küçük dokunma hedefleri (WCAG 2.2, 2.5.8) | 390 px'de "Ürün sayfası →" 19 px, footer bağlantıları ve "Aydınlatma metni" 16–18 px yüksekliğinde | Bağlantılara dikey dolgu verin, en az 24 px yükseklik |
| 01-atlas-26 | düşük | Erişilebilirlik | "İçeriğe atla" bağlantısı ve `<main>` bölgesi yok (ana sayfa) | Klavye testi: ilk 9 Tab menüye, dil seçimine ve şeride gidiyor (`klavye-odak-d.png`). Ana sayfada `main` yok | Ana sayfa bloğunu `<main id="icerik">` içine alın ve görünmez bir "İçeriğe atla" bağlantısı ekleyin (WordPress temasında varsa kurulumdan sonra doğrulayın) |
| 01-atlas-27 | orta | Dönüşüm | Ürün sayfasındaki WhatsApp hazır mesajı genel | EN rulo: `wa.me/…?text=Hello, I would like some information.` TR rulo: "Merhaba, bilgi almak istiyorum." | Mesaja ürün adını ekleyin: "Merhaba, logolu rulo ıslak havlu (25×30) için bilgi almak istiyorum." |
| 01-atlas-28 | düşük | Analitik | Önemli etkinlik listesi eksik | `WEBMASTER_TALIMATI.txt` 4.4: yalnız hl_numune ve hl_whatsapp. Sitede hl_form, hl_telefon, hl_atolye olayları da gönderiliyor | Bu üç olayı da GA4'te "önemli etkinlik" olarak işaretleyin |
| 01-atlas-29 | düşük | Dönüşüm | Yurt dışında "Free samples" rozeti numune kargosunun müşteriye ait olduğunu söylemiyor | EN paylaşım kartı ve ana sayfa rozeti "Free samples". Numune bölümü ise "shipping is paid by the customer" diyor | Rozet kalsın, numune düğmesinin yanına küçük not ekleyin: "Samples free · shipping by customer" |
| 01-atlas-30 | orta | Sosyal | LinkedIn bağlantısı yok | Footer: yalnız Instagram ve X (`parca/tr-home-d-04.png`). Eklenti Yoast `other_social_urls` alanına yalnız Instagram ekliyor | LinkedIn şirket sayfası açılıp footer'a ve Yoast'a eklensin |
| 01-atlas-31 | düşük | Sosyal | Ürün sayfası ilk görselleri WebP ve standart dışı oranda; paylaşım görseli olmayınca önizleme bozuk çıkabilir | Teslim EN rulo ilk görseli: `en-rulo-islak-havlu-paketi.webp` 766×436 | 01-atlas-03 ile birlikte JPG 1200×630 kart kullanın |

---

## Öncelik sırasına göre yapılacaklar listesi

**Yayın öncesi ya da ilk hafta**
1. Ürün sayfaları ve bloglar için 1200×630 JPG paylaşım kartları hazırlayıp `paylasim` alanına eklemek (01-atlas-03, 01-atlas-31).
2. Telefonda çerez panelini tek satıra indirmek, dil şeridini sırayla göstermek (01-atlas-01).
3. Ürün sayfası düğmelerine ürün ve ölçü parametresi eklemek, ölçü kutularını işlevli yapmak (01-atlas-02, 01-atlas-08).
4. Ürün sayfası WhatsApp mesajlarını ürüne özel yapmak (01-atlas-27).
5. Product şemasını kaldırmak ya da teklif bilgisiyle tamamlamak (01-atlas-18).

**İlk ay**
6. Ana sayfa CSS'ini ayrı dosyaya taşımak, logoyu SVG yapmak (01-atlas-22).
7. Pasif sekme kontrastını düzeltmek (01-atlas-23).
8. Menüye ürün açılır listesi ve Blog eklemek (01-atlas-19).
9. TR üstünlük cümlesini referansa dayalı hale getirmek (01-atlas-05).
10. Rulo, katlı ve mendil sayfalarında üst görseli sahne fotoğrafıyla değiştirmek (01-atlas-07).
11. Atölyeye ana sitenin logosunu, rengini ve yazı tipini uygulamak (01-atlas-09).
12. Arapça "Oshibori" yazımı ve yüzde işareti (01-atlas-16).
13. Yabancı dillerde paylaşım kartları: DE, FR, ES, RU, AR (01-atlas-04).
14. LinkedIn şirket sayfası ve bağlantısı (01-atlas-30).
15. Tablet hero düzeni (01-atlas-13).

**Sonraki dönem**
16. "Fabrikamız" sayfası (01-atlas-06).
17. Yazar profili ve gerçek güncelleme tarihleri (01-atlas-20).
18. Blog görsellerini çeşitlendirmek, liste düzenini 3 sütun yapmak (01-atlas-10, 01-atlas-11).
19. Küçük düzeltmeler: emoji ikonlar, ölçü kutularının kırılması, İspanyolca "Higiénica", kart metninde "oshibori", başlık ekleri, Pantone etiket rengi, dokunma hedefleri, "İçeriğe atla", GA önemli etkinlikleri, "Free samples" notu (01-atlas-12, 14, 15, 17, 21, 24, 25, 26, 28, 29).

---

## Yönetim notu

Dokuz departman ayrı ayrı çalıştı. Bulgular birleştirilirken iki çakışma tek maddeye indirildi: Arapça Latin yazım (İçerik + Erişilebilirlik) ve WebP önizleme görseli (Sosyal + Performans). Ölçü kutucuğu konusu UX ve Dönüşüm'de ayrı maddeler olarak kaldı, ama birlikte yapılmaları öneriliyor. Puan ağırlığını en çok paylaşım (WhatsApp'ın satış kanalı olması nedeniyle) ve ürün sayfasından teklife geçiş belirledi. Bu iki iş yapılırsa yönetimin tahmini puanı 8,5'in üzerine çıkıyor.
