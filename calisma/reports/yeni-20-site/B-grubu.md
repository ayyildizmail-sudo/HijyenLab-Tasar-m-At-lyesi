## HijyenLab ve sektör dışı 10 site: B grubu karşılaştırması

On sitenin hiçbiri `onceki_siteler.txt` listesinde yok ve `reports/*.md` raporlarında adı geçmiyor; ikisini de grep ile kontrol ettim. Diğer ajanın alanlarından (ambalaj, promosyon, etiket, kahve, tekstil, hediye, mobilya) da site seçmedim.

Bu kontrollerde elenen markalar:
- Listede olduğu için: rational, kaercher, linear, aesop, bellroy, ramp, tork, stripe, notion, framer, hilti, festo.
- Raporlarda geçtiği için: smeg, wilo.
- Erişilemediği için (403): aramex, duravit, miele, rimowa, toasttab.
- İçerik zayıf çıktığı için: lingoking ve zolar (gerçek bir hesaplayıcı yok), teenage.engineering (ana sayfada yalnızca advent takvimi var).

**Yöntem:** Her site WebFetch ile incelendi. Title, meta, hreflang, schema, H1, görsel biçimi, yazı tipi ve çerez aracı için ham HTML'i ayrıca curl ile okudum. Renk değerleri HTML/CSS'te en sık geçen hex kodlarıdır; JavaScript ile yüklenen sitelerde bu değerler eksik kalabilir.

**HijyenLab'ın durumu (canlı önizleme ve yerel kaynak):**
- **SEO:**
  - Title iyi: "Erfrischungstücher mit Logo – Hersteller | HijyenLab".
  - Meta description var, `lang` doğru.
  - Ana sayfada FAQPage, ürün sayfalarında Product + Brand + FAQPage schema'sı var.
  - hreflang yok: ana sayfada yalnızca 1 eşleşme var, ürün sayfasında 0. Canonical da yok.
- **Teknik:**
  - 119 WebP görsel, 52 `loading="lazy"`, 1 `fetchpriority="high"`, 12 srcset var.
  - Blinker, Google Fonts'tan yükleniyor; preload yok.
  - Tasarım Atölyesi iframe'i `data-src` ile geç yükleniyor.
  - Çerez paneli kendi yapımı, üç kategorili.
- **Güven ve çağrılar:**
  - 4 ISO belgesi, GMP, IFRA; otel zinciri ve kurum referansları; 23 ülkeye ihracat.
  - 2 saatte tasarım, yaklaşık 25 günde üretim, en az 1 palet sipariş.
  - Çok sayıda WhatsApp çağrısı.
- **Eksikler:**
  - Fiyat ya da fiyat aralığı hiçbir yerde görünmüyor.
  - Breadcrumb yok.

### 1. Siteler

| # | Alan adı | Sektör ve grup | Öne çıkan 2–3 özellik |
|---|---|---|---|
| 1 | winterhalter.com | HoReCa, endüstriyel bulaşık makinesi | 33 hreflang; ülke seçicide yaklaşık 80 ülke; "dört sütunlu sistem" anlatımı (makine, su arıtma, kimyasal, sepet) |
| 2 | meiko.com | Çok dilli hijyen ve temizlik makinesi üreticisi | 53 hreflang; ana sayfada "Product finder"; referanslar bölümü; usercentrics |
| 3 | rakceramics.com | Çok dilli seramik üreticisi (BAE) | 231 hreflang; `/usa/en/` gibi bölge/dil URL'leri; 3D oda görselleştirici ("See our tiles in your room"); proje kartlarında yer, uygulama ve yıl |
| 4 | zwilling.com | Üretici ve tüketici mağazası (Solingen) | Türkçe dahil 16 hreflang; Futura woff2 preload; sarı #ffc402 ve sıcak gri #9e9186 ile #efecea paleti |
| 5 | enpal.de | Teklif hesaplayıcılı enerji hizmeti | "2 dakikada Haus-Check" ve "Ersparnis berechnen"; 6 haftalık süreç zaman çizelgesi; yaklaşık 60 gerçek müşteri yorumu (sistem büyüklüğü ve tarih ile); FAQPage schema |
| 6 | wise.com | Çevrim içi fiyat hesaplayıcısı olan finans hizmeti | Hesaplayıcı ilk ekranın kendisi; ücret, kur ve teslim süresi anında görünüyor; büyük sayılarla güven bandı ("18,9 milyon müşteri", "24/7") |
| 7 | helpling.de | Hizmet rezervasyonu (temizlik) | İlk adım tek alan (posta kodu), ardından tarih ve sıklık; LocalBusiness ve AggregateRating schema; 19 `fetchpriority` |
| 8 | attio.com | B2B SaaS (CRM) | Logo şeridi, ürün arayüzü, metrikler, vaka çalışmaları sıralaması; her yerde iki çağrı ("Talk to sales" ve "Start for free"); SoftwareApplication + Offer schema |
| 9 | foodics.com | Arapça/RTL B2B SaaS, restoranlara yönelik | `dir="rtl"` ve IBM Plex Sans Arabic; Arapça slug; "40.000+ restoran" ve tanınmış restoran logoları; ülke bazlı ayrı fiyat sayfaları |
| 10 | nothing.tech | Güçlü ürün görseli kullanan tüketici markası | Kare kategori karoları; video ile ürün anlatımı; açık gri #f4f4f4 zemin; "Why buy on nothing.tech" beşli güven listesi |

### 2. Kategori bazında karşılaştırma

**Renk**
- **HijyenLab önde:**
  - Lacivert #0b2286, açık mavi #c9f0ff ve turuncu #a8420c üçlüsü, Meiko (#0e151a koyu, #009fe4 mavi, #d40000 kırmızı) ve Winterhalter (#00a6eb) kadar "hijyen mavisi" etkisi veriyor.
  - Turuncu vurgu, rakiplerin tek renkli mavisine göre çağrıları daha belirgin yapıyor.
- **HijyenLab geride:**
  - Zwilling ve Nothing geniş nötr yüzey kullanıyor (#efecea, #f4f4f4) ve renge çok az yer veriyor.
  - Attio da gri tonlarla (#e6e7ea, #242629) çalışıyor; tek vurgu mavisi #266df0 ve başarı yeşili #00d17e.
  - HijyenLab'da açık mavi zemin bölümleri sık değişiyor. Turuncunun yalnızca birincil çağrıya ayrılmadığı yerler var.

**Tasarım ve tipografi**
- **HijyenLab önde:** Blinker kendine özgü bir yazı tipi. Winterhalter ve Meiko'nun Helvetica türevlerinden daha akılda kalıcı.
- **HijyenLab geride:**
  - Zwilling ve Attio birkaç ağırlıkla ve büyük başlık–küçük gövde ölçeğiyle çalışıyor; bölüm başlıkları kısa ("Make it yours." – Nothing).
  - HijyenLab'da H2'ler iki parçalı ve uzun ("Design your pack, …", "No logo needed: …").
  - Foodics'te Arapça için ayrı yazı tipi tanımlı. HijyenLab'ın AR sürümünde Blinker'ın Arapça glifi yok, bu yüzden metin sistem yazı tipine düşüyor; ayrı bir Arapça yazı tipi gerekli.

**Uygulama, hesaplayıcı ve etkileşim**
- **HijyenLab önde:**
  - Logo yükleyip ambalaj görselini görmek, Enpal, Helpling ve RAK'ın sunduğundan daha somut bir değer.
  - RAK'ın oda görselleştiricisi ayrı bir sayfada duruyor; HijyenLab'ınki ana sayfaya gömülü.
  - "Ürün seç → logo yükle → teklif al" üç adımı açıkça anlatılıyor.
- **HijyenLab geride:**
  - **Wise:** Hesaplayıcı ilk ekranda ve varsayılan değerlerle dolu. Kullanıcı hiçbir şey yazmadan ücret, kur ve süre görüyor.
  - **Helpling:** İlk adım tek bir alan (posta kodu).
  - **Enpal:** "2 dakika" süresini önceden söylüyor.
  - **HijyenLab:** Atölye sayfanın ortasında ve iframe'e tıklanana kadar yüklenmiyor. Fiyat hiç görünmüyor; teklif WhatsApp'a ya da sonraki adıma bırakılıyor. Meiko'daki gibi bir "hangi ürün bana uygun" sihirbazı da yok.

**Bölüm sıralaması**
- **HijyenLab önde:** Ürünler, sıcak/soğuk, referanslar, ihracat, numune, üretim, atölye, nötr ürün, SSS sırası B2B karar sürecine uygun. Winterhalter'ın kampanya karoları ve CEO sözüyle açılan sırasından daha işlevsel.
- **HijyenLab geride:**
  - Attio ve Foodics müşteri logosunu hero'nun hemen altına koyuyor. HijyenLab'da referanslar 3. bölümde.
  - Enpal ve Helpling "nasıl çalışır" adımlarını üst sıralara koyuyor. HijyenLab'da atölye 7. bölümde.
  - Wise'ta hesaplayıcı 2. sırada.

**SEO**
- **HijyenLab önde:**
  - Ürün sayfalarında Product + Brand + FAQPage schema'sı var. Winterhalter'da yalnızca Organization var; Meiko'da ana sayfa H1'i yok; Nothing'de schema yok.
  - Title'larda anahtar kelime ve marka dengeli.
- **HijyenLab geride:**
  - hreflang ve canonical yok, oysa 11 dil var. Winterhalter (33), Meiko (53), Zwilling (16) ve Foodics (en/ar) hreflang kullanıyor; RAK'ta 231 hreflang var.
  - Breadcrumb ve BreadcrumbList schema'sı yok. Meiko, Enpal, Foodics ve Helpling'de var.
  - Organization ve WebSite schema'sı ana sayfada yok. Bu dokuz sitenin hepsinde var; Nothing'de hiç schema yok.
  - URL yapısı karışık: ana sayfada `/ana-sayfa/de/` gibi Türkçe kök + dil, alt sayfalarda `/sayfa/en/roll-wet-towels/`. RAK `/usa/en/`, Foodics `/ar/` gibi tutarlı bir dil öneki kullanıyor.
  - EN ana sayfa H1'i "Manufacturer of custom-printed…", DE H1'i ise "Gerollte Feuchttücher…". Diller arasında H1 anlamı tutarlı değil.

**Teknik**
- **HijyenLab önde:**
  - Görsellerin hemen hepsi WebP. Winterhalter (jpg/png), Meiko (334 jpg), Zwilling (jpg/png) ve RAK (jpg) bu açıdan geride.
  - `decoding="async"`, srcset ve `fetchpriority` var.
  - iframe geç yükleniyor.
- **HijyenLab geride:**
  - Blinker Google Fonts'tan preload olmadan yükleniyor. Zwilling (4) ve Attio (10) woff2 preload kullanıyor; Enpal Inter'i kendi sunucusundan servis ediyor. WordPress'te yazı tipi kendi sunucudan, preload ile verilmeli.
  - Ana sayfa yaklaşık 240–270 KB inline HTML/CSS, Attio'nun 1 MB'ından iyi ama büyük. Bayrak SVG'leri sayfada inline duruyor ve 25'ten fazla `<title>` etiketi üretiyor.
  - Çerez paneli: Winterhalter, Meiko ve Zwilling usercentrics kullanıyor. HijyenLab'ın kendi paneli hafif ve üç kategorili; bu iyi. WordPress'e geçişte de hafif kalmalı.

**Görsel dil**
- **HijyenLab önde:** Ürün ölçeği, ambalaj gösterimi ve sıcak/soğuk servis adımları kullanımı somut anlatıyor. Winterhalter ve Meiko yalnızca makine render'ı gösteriyor.
- **HijyenLab geride:**
  - Nothing ve Zwilling'de tek zemin rengi ve tutarlı kare ya da 4:3 kırpma var.
  - Enpal ve RAK gerçek kullanım ortamı fotoğrafı kullanıyor (kurulumcu ve ev; otel ve restoran projeleri).
  - HijyenLab'da masada servis edilen havlu, otel lobisi ya da restoran masası gibi bağlam fotoğrafları az. Ürün kartlarındaki ambalaj görsellerinin zemin ve açıları da değişken.

**Güven öğeleri ve çağrılar**
- **HijyenLab önde:**
  - Sertifika seti (4 ISO, GMP, IFRA) Foodics, Attio ve Nothing'den daha güçlü.
  - Otel zinciri ve kurum referansları ciddi.
  - Yeniden sipariş çağrısı ("reorder with same design") diğer sitelerde olmayan akıllı bir dokunuş.
- **HijyenLab geride:**
  - Sayısal güven bandı yok. Wise "18,9 milyon", Foodics "40.000+ restoran", Enpal "140.000+ müşteri", Helpling "10.000+ / 200 şehir" kullanıyor.
  - Müşteri yorumu ya da vaka çalışması yok. Enpal'da yaklaşık 60 yorum, Attio'da 4 vaka çalışması var.
  - Çağrılar fazla ve eşit ağırlıkta: teklif, WhatsApp, numune, atölye, yeniden sipariş. Attio ve Foodics her yerde aynı iki çağrıyı tekrarlıyor (birincil ve ikincil).
  - Nothing'deki gibi "neden bizden alınır" kısa listesi yok (ücretsiz numune, 2 saatte tasarım, 25 günde teslim, ihracat).

### 3. Uygulanabilir en önemli 10 öneri (önem sırasına göre)

1. **11 dil için hreflang, x-default ve canonical ekle; URL'yi `/en/…`, `/de/…`, `/ar/…` önekiyle tekleştir.** WordPress'te Polylang veya WPML hreflang'ı otomatik üretir. Türkçe "ana-sayfa" ve "sayfa" köklerini kaldır. *İlham: rakceramics.com (`/usa/en/`, 231 hreflang), meiko.com, winterhalter.com.*
2. **Atölyeyi hero'ya taşı ve ilk adımı tek tıka indir.** Hero'da "Logonu yükle" düğmesi ya da ürün seçili bir mini önizleme olsun. iframe tıklamayla açılabilir, ama giriş noktası ilk ekranda görünmeli. *İlham: wise.com (hesaplayıcı 2. sırada), helpling.de (tek alanla başlama).*
3. **Atölyede ya da yanında gösterge fiyat aralığı ver.** Örneğin "1 palet / 14.400 adet için yaklaşık … – … €/adet". Kesin teklif yine sonra gelir. Fiyatı adres ve iletişim bilgisi istemeden göster. *İlham: wise.com (önceden dolu, anında ücret), enpal.de ("Ersparnis berechnen").*
4. **Hero'nun hemen altına sayısal güven bandı ve otel logo şeridi koy.** Yıl, ihracat yapılan ülke sayısı, yıllık üretim adedi, otel sayısı; ardından Hilton/Sheraton logoları. Referanslar 3. bölümden yukarı çıksın. *İlham: foodics.com ("40.000+ restoran" ve logolar), attio.com, wise.com.*
5. **Çağrı hiyerarşisini sadeleştir.** Birincil çağrı turuncu "Logolu teklif al" (atölyeye gider), ikincil "Ücretsiz numune". WhatsApp sabit tek bir yüzen düğmede dursun. Yeniden sipariş müşteri alanında ya da SSS'de kalsın. *İlham: attio.com ("Talk to sales" ve "Start for free" ikilisi), foodics.com.*
6. **Organization (logo, sameAs, contactPoint), WebSite ve BreadcrumbList schema'sı ile görünür breadcrumb ekle.** Product schema'sına kategori ve görsel ekle; fiyat aralığı verilirse AggregateOffer kullan. *İlham: foodics.com, meiko.com, enpal.de, helpling.de.*
7. **Kısa vaka çalışmaları ve müşteri yorumları ekle.** Örneğin "X otel zinciri: yıllık 500.000 adet, sıcak servis". Sektör, adet ve kullanım biçimi belirtilsin; kişi adı gerekmez. *İlham: enpal.de (sistem büyüklüklü yorumlar), attio.com (vaka çalışmaları).*
8. **Blinker'ı kendi sunucundan woff2 olarak servis et, 2 ağırlığı preload et; Arapça için ayrı bir Arapça yazı tipi tanımla.** Örneğin IBM Plex Sans Arabic, `:lang(ar)` ile ve `dir="rtl"` kontrol edilerek. *İlham: zwilling.com (Futura preload), enpal.de (kendi sunucusunda Inter), foodics.com (Plex Arabic ve RTL).*
9. **Bağlam fotoğrafı seti ve tutarlı ürün kırpması kullan.** Otel resepsiyonu, restoran masası, uçak ya da etkinlik servisinde havlu; ürün kartlarında tek zemin rengi ve aynı açı. *İlham: nothing.tech (#f4f4f4 zemin, kare karolar), rakceramics.com (proje fotoğrafları).*
10. **"Neden HijyenLab" beşli listesi ve 25 günlük süreç zaman çizelgesi ekle.** Liste: ücretsiz numune, 2 saatte tasarım, kendi fabrikada baskı, 25 günde teslim, 23 ülkeye ihracat. Zaman çizelgesi: tasarım, onay, kalıp, baskı, sevkiyat. Bunlara bir de "hangi ürün size uygun" sihirbazı eklenebilir: otel, restoran, kurum, sıcak/soğuk seçimine göre ürün önerir. *İlham: nothing.tech ("Why buy on…"), enpal.de (6 haftalık süreç), meiko.com (Product finder).*

### 4. İncelenen 10 alan adı

winterhalter.com
meiko.com
rakceramics.com
zwilling.com
enpal.de
wise.com
helpling.de
attio.com
foodics.com
nothing.tech