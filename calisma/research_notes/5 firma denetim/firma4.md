# HijyenLab yeni site denetimi: Firma 4 raporu

**Firma:** Firma 4. Performans ve kod kalitesi odaklı web yazılım stüdyosu.
**Denetim tarihi:** 6 Aralık 2026
**Kapsam:** `/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim/` içindeki teslim dosyaları (11 ana sayfa, 66 ürün sayfası, 154 blog sayfası, başlık kodu, şema, çerez, PHP formu, SEO dosyaları, llms.txt, talimatlar). Canlı siteye yalnızca karşılaştırma için bakıldı.
**Ekip:** Baş yazılım mimarı (MİM), Performans mühendisi (PERF), Erişilebilirlik uzmanı (ERİŞ), Güvenlik uzmanı (GÜV), QA/test mühendisi (QA), Teknik SEO (SEO), UI tasarımcı ve içerik editörü (UI/İÇ).

## Yöntem (kısaca)

- **Test düzeneği:** Her HTML parçasını, WordPress'in vereceği kabuğun bir benzerine sardık. Kabukta `<html lang>` vardı; AR için ayrıca `dir="rtl"` vardı (canlı `/ar/` sayfasında WordPress bunu zaten veriyor, `curl` ile doğrulandı). Kabuğa viewport, Blinker yazı tipi ve `hijyenlab-baslik-kodu.html` de eklendi. `seo-basliklar-ve-adresler.txt` dosyalarındaki gerçek adreslerle 231 sayfalık yerel bir site kurduk. Playwright `page.route` ile bu siteyi `https://www.hijyenlab.com` adresinden sunduk.
- **Playwright ölçümleri:**
  - İki boyutta ölçtük: masaüstü 1366×800 ve telefon 390×844 (mobil kip).
  - Konsol hataları, başarısız istekler, istek sayısı ve bayt.
  - CLS (layout-shift gözlemcisi), LCP, yatay taşma ve küçük dokunma hedefleri.
  - axe-core ile WCAG 2.2 AA taraması.
  - Tam sayfa ve ilk ekran görüntüleri.
- **Yavaş telefon ölçümü:** Yavaş 4G benzeri koşul kullandık: RTT 150 ms, 1,6 Mbit/s ve CPU 4 kat yavaşlatılmış. Her sayfa 2 kez ölçüldü.
- **Statik incelemeler:**
  - Etiket dengesi, yinelenen kimlikler.
  - 374 JSON-LD bloğunun ayrıştırılması.
  - İç bağlantıların, 231 tanımlı adresle karşılaştırılması.
  - Görsel varlık kontrolü: 332 GitHub Pages görseli canlıda tek tek indirildi ve yerel kopyalarla bayt bayt karşılaştırıldı.
  - Kelime sayıları, satır içi CSS/JS boyutları, gzip boyutları.
- **Ölçülen sayfalar:**
  - Ana sayfalar: TR, EN, AR, DE, RU, EL, IT.
  - Ürün sayfaları: `/oshibori/`, `/en/oshibori-towels/`, `/ar/oshibori/`, `/rulo-islak-havlu/`.
  - Blog: `/blog/oshibori-nedir/`, `/ar/blog/what-is-oshibori/`, `/en/blog/`.
- **Çıktıların yeri:** Tüm çıktılar ve ekran görüntüleri `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f4/` klasöründe. Ekran görüntüleri `shots/` altında; ölçüm JSON dosyaları `olcum-ana.json`, `olcum-urun.json` ve `hiz-telefon.json`; statik ölçümler `statik.txt`.
- **Sınırlar:** Tema (The7), Elementor, WPML ve Yoast'ın sayfaya ekleyeceği yük ölçüme girmedi. Bu yüzden canlıdaki hız değerleri buradakinden **daha kötü** olacaktır. Gerçek iPhone ve Android cihazda test yapılmadı.

---

## 1. Kısa özet ve genel not

Teslim, içerik ve kod düzeni bakımından ortalamanın belirgin üstünde. Konsol hatası yok. Kırık iç bağlantı yok: 231 adresin hepsi tutarlı. Bütün görseller WebP ve iyi sıkıştırılmış; paket görselleri her dilde o dilin yazısıyla hazırlanmış. JSON-LD'lerin tamamı geçerli. İzin verilmeden çerez yazılmıyor.

Buna karşın yayından önce düzeltilmesi gereken birkaç ciddi sorun var:

- **(a) Arapça ana sayfa:** Formdaki gizli tuzak alanı RTL düzende sayfayı yaklaşık 10.000 px yana genişletiyor. Telefon testinde ilk ekran bembeyaz açıldı.
- **(b) Türkçe ana sayfanın ana satış düğmesi:** "Tasarım Atölyesi" ziyaretçiye "DENEME · Hiçbir gerçek sipariş alınmaz" yazan bir prototipi açıyor.
- **(c) Görsellerin ve atölyenin kaynağı:** Hepsi kişisel bir GitHub Pages hesabından geliyor (önbellek süresi 10 dakika).
- **(d) Masaüstünde açılışta düzen kayması:** CLS 0,18 ile 0,26 arasında.
- **(e) Kurulum yükü:** 231 sayfanın elle kurulması gerekiyor. Talimat bunun ana sayfayla "aynı gün" yapılmasını istiyor; bu gerçekçi değil.

Metinler bilgi yoğun ve büyük ölçüde özgün ürün verisine dayanıyor. Yapay zekâ metni izlenimi düşük-orta düzeyde. Asıl eksik kalıp ifadelerde değil, yazar, tarih ve gerçek deneyim izlerinde (E-E-A-T).

| Alan | Not (10 üzerinden) | Gerekçe |
|---|---|---|
| Görsel | 8,0 | Dile özel paket görselleri, WebP, en büyük dosya 160 KB. Ürün sayfalarında gecikmeli yükleme yok; bazı görseller gereğinden büyük. |
| Tasarım (düzen, tipografi, mobil) | 7,0 | Profesyonel ve tutarlı. AR'de yatay taşma kritik. Arapça yazı tipi yüklenmiyor. Ana sayfa çok uzun. |
| Erişilebilirlik (WCAG 2.2) | 7,0 | Genelde iyi (etiketli form, reduced-motion desteği, odak stilleri). Kontrast hataları, otomatik oynayan video, yanlış adlandırılmış diyalog var. |
| Yazılım (HTML/CSS/JS, Elementor uyumu) | 6,5 | Hatasız çalışıyor, iç bağlantılar tutarlı. AR taşması, CLS, kapanmamış div, 226 KB'lık tek parça HTML. |
| Güvenlik ve gizlilik | 7,0 | İzinden önce çerez yok, PHP'de tuzak alan ve hız sınırı var. Köken kontrolü zayıf, IP'ye dayalı sınır vekil sunucu arkasında sorunlu, Google Fonts dışarıdan yükleniyor. |
| Hız (Core Web Vitals) | 6,0 | Telefon LCP 4,1–4,5 sn (tema hariç). Masaüstü CLS 0,2. |
| Metin | 7,5 | Somut ve tutarlı (ihracat en az sipariş adedi 10 dilde aynı). Kanıtsız üstünlük iddiaları, CE ve geri dönüşüm iddiası, mikrodalga cümlesi sorunlu. |
| SEO | 7,0 | Adres planı, başlıklar ve şema iyi. BlogPosting'de tarih yok, şema çakışma riski var, canlıda soft-404, bir yinelenen başlık. |
| Yapay zekâ metni izlenimi (düşük daha iyi) | Düşük-orta | Bkz. bölüm 6. |
| Webmaster için uygulanabilirlik | 4,5 | 231 elle yapıştırma, paketler dağınık, eski talimatla çelişki var, bakım 11 kat iş. |
| **Genel** | **6,9** | Düzeltmelerden sonra 8+ olabilir. |

---

## 2. Bulgular

### F4-01 · Arapça ana sayfada formdaki tuzak alan sayfayı yaklaşık 10.000 px yana genişletiyor, telefonda ilk ekran boş
- **Alan:** yazılım / tasarım
- **Önem:** kritik
- **Konum:**
  - `hijyenlab-ana-sayfa-ar.html` satır 1187.
  - Aynı kod `hijyenlab-ana-sayfa-tr.html` satır 1203'te ve diğer bütün dillerde de var.
  - Ayrıca `ar/hijyenlab-iletisim-bolumu.html`.
  - Sorunlu kod: `<input type="text" name="hl-web" ... style="position:absolute;left:-9999px;...">`
- **Kanıt:**
  - RTL düzende `left:-9999px` sayfanın sol tarafında kaydırılabilir bir alan yaratıyor.
  - Ölçüm: `/ar/` sayfasının `scrollWidth` değeri telefonda **10.389 px** (görünür alan 390 px), masaüstünde **11.365 px** (görünür alan 1366 px).
  - Telefon emülasyonunda sayfa `scrollX=-1170` konumunda açıldı. Ekranın ortasındaki öğe `HTML` çıktı; ilk ekran tamamen beyaz. Görüntü: `shots/ar-telefon-olduğu-gibi-ilkekran.png`.
  - Aynı sayfaya yalnızca bu alanı düzelten bir CSS eklendiğinde genişlik 390 px'e indi ve kahraman görseli göründü. Görüntü: `shots/ar-telefon-honeypot-duzeltilmis-ilkekran.png`.
  - Canlı `/ar/` sayfası `<html dir="rtl" lang="ar">` döndürüyor; yani sorun yayında birebir oluşur.
  - Masaüstünde içerik görünüyor ama yatay kaydırma çubuğu çıkıyor. Masaüstü ekran görüntüsünün boş çıkması Playwright'ın RTL'deki davranışından kaynaklanıyor olabilir.
  - Gerçek iPhone ve Android cihazda ilk ekranın boş açıldığı **doğrulanmadı**. Taşma ise kesin.
- **Öneri:** Tuzak alanı yön bağımsız biçimde gizleyin. Örnek: `position:absolute; inset-inline-start:0; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); opacity:0`. Alternatif: alanı `overflow:hidden` bir kapsayıcıya alın. Düzeltmeden sonra 11 dili tekrar ölçün.
- **Bulan:** QA/test mühendisi (kök neden: Baş yazılım mimarı)

### F4-02 · Türkçe ana sayfanın ana satış düğmesi "DENEME" yazan, talep almayan bir prototipi açıyor
- **Alan:** yazılım / metin (satış)
- **Önem:** yüksek
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 932–1004. İlgili kod: `iframe data-src="https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/"`. Ayrıca `SUNUCU_IHTIYAC_LISTESI.txt` bölüm A.
- **Kanıt:**
  - Sayfadaki 10 "fiyat al" bağlantısı bu bölüme gidiyor. Başlık "Ambalajınızı tasarlayın, fiyat teklifinizi hemen alın" diyor.
  - Playwright ile açılan atölye sayfasında şu yazılar var: "DENEME" ve "Özel prototip · Hiçbir gerçek sipariş veya ödeme alınmaz." Görüntü: `shots/atolye-telefon.png`.
  - Sunucu listesi de talep kaydının ve e-postanın kapalı olduğunu yazıyor.
  - Atölye 146 istek ve yaklaşık 2,5 MB veriyle 4,2 saniyede açıldı. Konsolda bir 404 hatası var.
  - Diğer 10 dilde bu bölüm doğru biçimde WhatsApp ve e-posta yönlendirmesine çevrilmiş. Örnek: `hijyenlab-ana-sayfa-en.html` satır 982.
- **Öneri:** `tasarim.hijyenlab.com` hazır olana kadar TR'de de EN'deki gibi "Logonuzu WhatsApp'tan gönderin" akışını kullanın. Prototip yalnızca kabul kontrolleri geçtikten sonra yayına girsin.
- **Bulan:** Baş yazılım mimarı

### F4-03 · Ana sayfa görselleri, logo ve atölye kişisel bir GitHub Pages hesabına bağlı
- **Alan:** yazılım / performans / SEO
- **Önem:** yüksek
- **Konum:**
  - 11 ana sayfanın tamamı (98 görsel isteği, `ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/hl-gorsel/`).
  - `hijyenlab-baslik-kodu.html` ve `hijyenlab-google-sema.html` içindeki `logo` alanı.
- **Kanıt:**
  - Yanıt başlıkları: `cache-control: max-age=600`, yani 10 dakikalık önbellek.
  - Görseller ayrı bir alan adından geliyor; bu da ek DNS ve TLS bağlantısı demek.
  - Depo adındaki bozuk karakterler ("Tasar-m-At-lyesi") adreslerde görünüyor.
  - Hesap kapanır ya da depo adı değişirse ana sayfanın tüm görselleri ve şemadaki logo bir anda kırılır.
  - Bugünkü durum iyi: 332 görselin tamamı canlıda 200 dönüyor ve yerel kopyalarla bayt bayt aynı.
- **Öneri:** Görselleri `/wp-content/uploads/hijyenlab-ana-sayfa/` gibi şirketin kendi alanına taşıyın; ürün sayfalarında zaten böyle yapılıyor. Uzun önbellek süresi verin (`max-age=31536000, immutable`, dosya adında sürüm). Logoyu kendi alan adından sunun.
- **Bulan:** Baş yazılım mimarı, Performans mühendisi

### F4-04 · Masaüstünde açılışta yüksek düzen kayması (CLS 0,18–0,26)
- **Alan:** yazılım / performans
- **Önem:** yüksek
- **Konum:** Açılış bölümü (`.hl-ac .hl-ic`, `.hl-sol`, `.hl-cerceve`), `hijyenlab-ana-sayfa-*.html` satır 36–289.
- **Kanıt:**
  - Masaüstü CLS: TR 0,20 / 0,28 (kaydırma dahil), EN 0,21, DE 0,25, RU 0,22, EL 0,26, IT 0,23, AR 0,16.
  - Kayma sayfa yüklenirken (150–500 ms), kaydırma olmadan oluşuyor: `.hl-ic` 32 px yukarı kayıyor, değeri 0,18–0,20.
  - Web fontları engellendiğinde de aynı kayma ölçüldü (0,18), yani neden font değil.
  - Telefonda CLS 0–0,05.
  - Kök neden tam olarak ayrıştırılamadı (**doğrulanmadı**): açılış betiğinin sınıf veya stil değişikliği ya da dil önerisi şeridi olabilir.
  - "İyi" eşiği 0,1 (Core Web Vitals).
- **Öneri:** Açılıştaki betiklerin ilk boyamadan önce düzen değiştirmesini engelleyin (gerekli sınıfı HTML'de baştan verin). Dil şeridi için alanı önceden ayırın ya da şeridi `position:fixed` yapın. Düzeltmeden sonra PageSpeed Insights ve Search Console CrUX ile doğrulayın.
- **Bulan:** Performans mühendisi

### F4-05 · Telefonda ana sayfa LCP'si 4,1–4,5 saniye (tema yükü hariç)
- **Alan:** performans
- **Önem:** orta-yüksek
- **Konum:** 11 ana sayfa.
- **Kanıt:** Ölçüm koşulu yavaş 4G ve 4 kat yavaş CPU; her sayfa 2 kez ölçüldü (`hiz-telefon.json`).

  | Sayfa | Yükleme | FCP | LCP | CLS | İstek | Görsel |
  |---|---|---|---|---|---|---|
  | `/` (TR) | 5,0–5,3 sn | 1,8–2,1 sn | **4,1–4,5 sn** | 0,02–0,05 | 30 | 284 KB |
  | `/en/` | 5,0 sn | 1,8–1,9 sn | **4,1–4,2 sn** | 0,03–0,06 | 28 | 301 KB |
  | `/ar/` | 5,8 sn | 1,8–2,0 sn | 3,4–3,6 sn | 0 | 36 | 426 KB |
  | `/oshibori/` | 2,8 sn | 0,8 sn | 1,0 sn | 0,00 | 25 | 636 KB |
  | `/blog/oshibori-nedir/` | 2,7 sn | 0,7 sn | 0,7 sn | 0,00–0,05 | 13 | 101 KB |

  - HTML boyutu: TR ana sayfa 226 KB (gzip ile 65 KB), AR 241 KB (gzip ile 68 KB).
  - Satır içi yük: CSS 92 KB, JS 16,9 KB, base64 görsel 30 KB, satır içi SVG 18 KB.
  - Google Tag Manager betiği 193 KB, web fontları 98 KB.
  - Toplam görsel ağırlığı: ana sayfa görsel klasörü 6,0 MB (332 dosya, ama sayfa başına yalnızca 77–98 görsel). Ürün sayfası görselleri 4,3 MB, blog görselleri 1,8 MB.
  - LCP öğesi açılış görseli (`otel-logolu-islak-havlu-800/1200.webp`). Görselde `fetchpriority="high"` var.
  - Masaüstünde (kısıtlama yok) LCP 0,4–0,75 sn.
  - "İyi" eşiği 2,5 sn. Canlıda tema CSS'i de eklenecek; EK talimat 15b'ye göre bu yaklaşık 2 saniye ek gecikme demek.
- **Öneri:**
  - LCP görselini kendi alan adına taşıyın ve `<link rel="preload" as="image" imagesrcset=...>` ekleyin.
  - Satır içi CSS'teki tekrarları temizleyin; her bölüm kendi `.hl-ic`, buton ve rozet kurallarını yeniden tanımlıyor. Ortak CSS'i tek, önbelleklenebilir bir dosyaya alın.
  - Base64 logoları ve tekrarlayan SVG'leri `<symbol>` ile yeniden kullanın.
  - GA'yı `requestIdleCallback` ile ya da izin verildikten sonra yükleyin.
  - Tema tarafında kritik olmayan CSS'i erteleyin.
- **Bulan:** Performans mühendisi

### F4-06 · Isıtıcı sayfalarında durdurulamayan, otomatik oynayan döngü video
- **Alan:** tasarım / erişilebilirlik
- **Önem:** orta
- **Konum:** `yeni-sayfalar/*/hijyenlab-isitici-*.html` satır 28 (11 dil). Kod: `<video ... autoplay muted loop playsinline>`, `controls` yok.
- **Kanıt:** 5 saniyeden uzun ve kendiliğinden oynayan hareketli içerik için durdurma imkânı yok (WCAG 2.2.2 Duraklat, Durdur, Gizle). Video 650 KB ve `preload` belirtilmemiş.
- **Öneri:** Bir duraklat düğmesi ekleyin. `prefers-reduced-motion` açıkken otomatik oynatmayın. `preload="none"` ve gecikmeli yükleme kullanın.
- **Bulan:** Erişilebilirlik uzmanı

### F4-07 · Renk kontrastı ve bağlantı ayırt edilebilirliği hataları
- **Alan:** tasarım / erişilebilirlik
- **Önem:** orta
- **Konum:**
  - Ana sayfa Pantone kartları: `.hl-yr .yr-m b{color:#8a949e}` (`hijyenlab-ana-sayfa-tr.html` satır 902; 11 dilde aynı).
  - Ürün sayfalarında koku etiketleri: `.kk .ai`.
  - Blog: metin içi bağlantılar.
- **Kanıt (axe-core):**
  - `#8a949e` beyaz zeminde 13 px yazı: **3,08:1**. 8 öğede, bütün ana sayfalarda.
  - Ürün sayfaları: `#4f8a3c` için 4,17:1, `#d6457a` için 4,2:1 (13 px yazı).
  - Blog `link-in-text-block`: bağlantı ile çevresindeki metin arasında **1,47:1**. Bağlantı yalnızca renkle ayrılıyor.
  - Hedef: 4,5:1 (WCAG 1.4.3) ve 1.4.1.
- **Öneri:** Gri yazıyı `#5f6b76` veya daha koyu bir renge çekin. Etiket renklerini koyulaştırın. Metin içi bağlantılara alt çizgi ekleyin.
- **Bulan:** Erişilebilirlik uzmanı

### F4-08 · Gizlilik diyaloğunun erişilebilir adı "Kapat"
- **Alan:** erişilebilirlik
- **Önem:** düşük-orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 1227: `<dialog class="hl-gizlilik" id="gizlilik" aria-label="Kapat">`. EN'de "Close", AR'de "إغلاق", DE'de "Schließen".
- **Kanıt:** Ekran okuyucu diyaloğu açınca "Kapat iletişim kutusu" diye okur; içeriğin KVKK metni olduğu anlaşılmaz.
- **Öneri:** `aria-labelledby` ile diyaloğu içindeki başlığa bağlayın. "Kapat" adı yalnızca kapatma düğmesinde kalsın.
- **Bulan:** Erişilebilirlik uzmanı

### F4-09 · BlogPosting şemasında tarih yok, yazar şirket; sayfada da görünür yazar ve tarih yok
- **Alan:** SEO / yapay zekâ metni (E-E-A-T)
- **Önem:** orta
- **Konum:** `blog/*.html` ve `blog-diller/*/*.html` sonundaki JSON-LD (143 BlogPosting).
- **Kanıt:**
  - 143 BlogPosting'in **143'ünde** `datePublished` ve `dateModified` yok. 33'ünde `image` yok.
  - `author` alanı her yazıda `{"@id":"https://www.hijyenlab.com/#kurum"}`.
  - Sayfalarda yalnızca "Rehber · Okuma süresi: 4 dakika" yazıyor. Yazar adı, uzmanlık ya da güncelleme tarihi yok.
- **Öneri:** Gerçek bir yazar ekleyin (ör. üretim veya kalite sorumlusu: ad, unvan, kısa özgeçmiş, fotoğraf). Yayın ve güncelleme tarihini hem sayfada hem şemada verin. Her yazıya bir görsel bağlayın.
- **Bulan:** Teknik SEO

### F4-10 · 220 sayfada FAQPage şeması var, ama Google SSS zengin sonucunu artık yalnızca devlet ve sağlık sitelerinde gösteriyor
- **Alan:** SEO
- **Önem:** orta (beklenti yönetimi)
- **Konum:** Ürün ve blog sayfalarının JSON-LD'leri (220 FAQPage). `WEBMASTER_TALIMATI.txt` 7f: "SSS ve Makale hatasız görünmeli".
- **Kanıt:** Google, 8 Ağustos 2023'te SSS zengin sonuçlarının "yalnızca tanınmış, yetkili devlet ve sağlık sitelerinde" gösterileceğini duyurdu (kaynak bölüm 6'da). İşaretleme zararsız ve geçerli, ama arama sonucunda görünür bir SSS kutusu beklenmemeli.
- **Öneri:** Talimattaki "SSS görünmeli" beklentisini düzeltin. İşaretleme kalabilir; yapay zekâ özetleri ve Bing için faydalı olabilir (**doğrulanmadı**).
- **Bulan:** Teknik SEO

### F4-11 · Kurum şeması üç ayrı kaynaktan geliyor; çakışma ve tutarsızlık riski
- **Alan:** SEO
- **Önem:** orta
- **Konum:**
  - `hijyenlab-baslik-kodu.html`: Organization ve WebSite JS ile ekleniyor.
  - `hijyenlab-google-sema.html`: aynı bloklar elle ekleniyor; satır 4'te artık geçersiz "LOGO-ADRESI'ni değiştirin" notu kalmış.
  - `EK_AYRINTILI_TALIMAT.txt` 15f: farklı logo adresiyle (`/wp-content/uploads/hijyenlab-ana-sayfa/logo.png`) bir `LocalBusiness` daha.
  - Yoast da kendi Organization şemasını üretiyor.
- **Kanıt:**
  - Başlık kodu yalnızca `data-hl` işaretli bir şema var mı diye bakıyor. `google-sema.html` bu işareti taşımadığı için iki kaynak birlikte eklenirse Organization iki kez yazılır.
  - `hijyenlab-baslik-kodu.html` satır 17'de `availableLanguage` listesinde "it" yok; `google-sema.html` dosyasında var.
  - Şema JS ile eklendiği için Google dışındaki motorların okuyup okumadığı **doğrulanmadı**.
- **Öneri:** Tek kaynak seçin: Yoast'ın Organization şemasını başlık kodundaki bilgilerle doldurun ya da başlık kodunu tek kaynak yapıp `google-sema.html` dosyasını ve EK 15f'yi paketten çıkarın. "it" dilini ekleyin. Şemayı JS yerine sunucu tarafında verin.
- **Bulan:** Teknik SEO

### F4-12 · İspanyolca ana sayfa ile ıslak mendil sayfasının başlığı aynı
- **Alan:** SEO
- **Önem:** orta
- **Konum:** `hijyenlab-seo-basliklar.txt` satır 23 ve `yeni-sayfalar/seo-basliklar-ve-adresler.txt` satır 259. İkisi de: "Toallitas húmedas personalizadas con logo | HijyenLab".
- **Kanıt:** 231 başlıkta tek yinelenen başlık bu. Ana sayfa ile ürün sayfası aynı sorgu için birbirine rakip olur.
- **Öneri:** Ana sayfayı genel tutun (ör. "Fabricante de toallas húmedas con logo"); ürün sayfası "toallitas 7×12" odaklı kalsın.
- **Bulan:** Teknik SEO

### F4-13 · 231 başlığın 26'sı 60 karakteri aşıyor
- **Alan:** SEO
- **Önem:** düşük
- **Konum:** En uzunlar `blog/seo-basliklar-ve-adresler.txt` içinde. Örnek: "Restoran İçin Ayda Kaç Islak Havlu Gerekir? Hesaplama Örnekleri | HijyenLab" (75 karakter).
- **Kanıt:** Ölçüm. Açıklamaların yalnızca 2'si 160 karakteri aşıyor.
- **Öneri:** Uzun başlıklarda "| HijyenLab" ekini kaldırın ya da başlığı kısaltın.
- **Bulan:** Teknik SEO

### F4-14 · Arapça blog adresleri İngilizce, diğer dillerde ise yerel
- **Alan:** SEO
- **Önem:** düşük
- **Konum:** `blog-diller/ar/seo-basliklar-ve-adresler.txt`. Örnek: `/ar/blog/what-is-a-roll-wet-towel/`. Karşılaştırma: DE `/de/blog/was-ist-ein-feuchtes-rolltuch/`, RU `/ru/blog/chto-takoe-...`.
- **Kanıt:** Dosya içeriği.
- **Öneri:** Kabul edilebilir bir tercih, ama tutarlılık için Arapçada da Latin harfli okunuş ya da Arapça adres düşünülebilir. Yayından sonra adres değiştirmeyin.
- **Bulan:** Teknik SEO

### F4-15 · Canlı site bilinmeyen her adresi 301 ile ana sayfaya yönlendiriyor (soft-404); llms.txt eksik ve var olmayacak bir sayfaya bağlanıyor
- **Alan:** SEO / yazılım
- **Önem:** orta
- **Konum:** Canlı sunucu; `llms.txt` "Sayfalar" bölümü.
- **Kanıt:**
  - `curl` sonuçları: `/llms.txt`, `/kvkk-aydinlatma-metni/` ve `/bu-sayfa-yok-xyz/` adreslerinin hepsi `301 → https://www.hijyenlab.com/` dönüyor.
  - Bu durum, yeni sayfalar eksik kurulursa kırık bağlantıları gizler: ziyaretçi sessizce ana sayfaya düşer. Google bunu soft-404 sayar.
  - `llms.txt` `/kvkk-aydinlatma-metni/` adresine bağlanıyor, oysa talimat "ayrı sayfa açmak gerekmez" diyor.
  - `llms.txt` yeni ürün sayfalarını, blogu ve yabancı dilleri listelemiyor.
  - `llms.txt` ana zip'te (`HijyenLab_Ana_Sayfa_Yenileme.zip`) yok; yalnızca "Ayrıntılı Paket" içinde.
- **Öneri:** "404'ü ana sayfaya yönlendir" eklentisini ya da ayarını kapatın; gerçek bir 404 sayfası kullanın. `llms.txt`'yi güncelleyin (ürün sayfaları, blog, diller) ve ana pakete koyun.
- **Bulan:** Teknik SEO, QA/test mühendisi

### F4-16 · hreflang x-default için talimat ile canlı ayar farklı
- **Alan:** SEO
- **Önem:** düşük
- **Konum:** `hijyenlab-seo-basliklar.txt` (x-default → `/en/`). Canlı `/en/` sayfası: `hreflang="x-default" href="https://www.hijyenlab.com/"`.
- **Kanıt:** `curl` çıktısı. Ayrıca canlıda `canonical` hâlâ TR'yi gösteriyor; talimat 5 bunu düzeltiyor.
- **Öneri:** x-default için bir karar verin (uluslararası hedef için `/en/` mantıklı) ve WPML'de ayarlayın.
- **Bulan:** Teknik SEO

### F4-17 · Kanıtsız üstünlük iddiaları
- **Alan:** metin
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 120 ("En iyilerin tercihi") ve satır 816 ("Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin"). Çevirilerde de var: "Die Wahl der Besten", "Le choix des meilleurs".
- **Kanıt:**
  - Alıntılar yukarıda. "En iyi" iddiasını destekleyen bir ödül, test ya da bağımsız karşılaştırma sayfada yok.
  - Türkiye'de reklam mevzuatı üstünlük iddialarının ispatlanabilir olmasını ister (madde ayrıntısı **doğrulanmadı**; hukuk danışmanına sorulmalı).
  - Çevirilerdeki kalıplar, Türkçe sloganın birebir çevirisi gibi duruyor.
- **Öneri:** Ölçülebilir iddia kullanın: "Sheraton, Rixos ve Mövenpick'in tercih ettiği", "X yıldır Y otel". Ya da iddiayı kanıtlayın.
- **Bulan:** UI tasarımcı ve içerik editörü

### F4-18 · "CE · Avrupa uygunluk işareti" ıslak havlu için yanıltıcı olabilir
- **Alan:** metin
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 765 (belge rozetleri), `llms.txt` "Belgeler" satırı.
- **Kanıt:** CE işareti yalnızca ilgili AB mevzuatı kapsamındaki ürünlerde (elektrikli cihazlar, tıbbi cihazlar vb.) kullanılır. Islak mendil ve havlu AB'de genellikle kozmetik mevzuatı kapsamındadır ve CE taşımaz. Isıtıcı BM41 için CE anlamlı olabilir. Şirketin elindeki belge **doğrulanmadı**.
- **Öneri:** CE'yi yalnızca ısıtıcıya bağlayın ya da kaldırın. Belgelerin taranmış kopyalarını veya belge numaralarını gösterin.
- **Bulan:** UI tasarımcı ve içerik editörü (mevzuat kontrolü: Güvenlik uzmanı)

### F4-19 · "Ambalajı da içindeki havlu da geri dönüştürülebilir" iddiası
- **Alan:** metin
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 772, tüm dillerde.
- **Kanıt:** Kullanılmış, ıslak ve kirli dokumasız havlunun pratikte geri dönüştürülebilirliği tartışmalı. AB'de çevre iddiaları için kanıt şartı sıkılaşıyor. Teknik dayanak sayfada yok.
- **Öneri:** İddiayı "tek malzeme OPP ambalaj, geri dönüştürülebilir malzeme" ile sınırlayın ya da kaynak gösterin.
- **Bulan:** UI tasarımcı ve içerik editörü

### F4-20 · Mikrodalga cümlesi tutarsız ve teknik olarak hatalı
- **Alan:** metin
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 592 ("Isıtıcı yoksa mikrodalga fırında ortalama 100°C'de 10 saniye yeterli.") ve satır 1087 (SSS ile JSON-LD). Diğer 15 yerde ise "mikrodalgada ortalama 10 saniyede ısınır" yazıyor.
- **Kanıt:** Mikrodalga fırında sıcaklık ayarı yoktur; güç (W) ayarı vardır. Kapalı paketin mikrodalgada ısıtılmasıyla ilgili güvenlik uyarısı (şişme, yanık) yok.
- **Öneri:** Örnek: "Isıtıcı yoksa paketi ambalajıyla 800 W'ta yaklaşık 10 saniye ısıtın; açmadan önce sıcaklığı kontrol edin." Gerçek değerler üreticiden alınmalı.
- **Bulan:** UI tasarımcı ve içerik editörü

### F4-21 · Kanıt bekleyen teknik iddialar
- **Alan:** metin
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 601 ("2 yıl boyunca ilk günkü gibi nemli"; 9 sayfada tekrar ediyor) ve satır 761 ("ISO 14001:2026").
- **Kanıt:**
  - ISO 14001:2026 gerçekten 15 Nisan 2026'da yayımlandı (DNV kaynağı bölüm 6'da). Ancak şirket belgesinin bu baskıya göre yenilenip yenilenmediği **doğrulanmadı**; 2015 baskısıyla kalmışsa yanlış beyan olur.
  - "2 yıl nemli" iddiası için test raporu yok.
- **Öneri:** Belge yıllarını belgelerin üzerindekiyle karşılaştırın. Raf ömrü için "son kullanma tarihi 24 ay" gibi ürün etiketindeki ifadeyi kullanın.
- **Bulan:** UI tasarımcı ve içerik editörü

### F4-22 · Form PHP'si: köken kontrolü zayıf, IP'ye dayalı sınır vekil sunucu arkasında hatalı çalışır, uç nokta kurulmadan da istek gidiyor
- **Alan:** yazılım / güvenlik
- **Önem:** orta
- **Konum:**
  - `hijyenlab-form-eposta.php` satır 24: `stripos($kaynak, host) === false`.
  - Aynı dosya satır 34: `$_SERVER['REMOTE_ADDR']`.
  - `hijyenlab-ana-sayfa-tr.html` satır 1215: `fetch('/wp-json/hijyenlab/v1/talep', …)`.
- **Kanıt:**
  - Kontrol "içerir" mantığıyla yapılıyor: `hijyenlab.com.saldirgan.com` gibi bir köken geçer. Origin ve Referer başlığı hiç yoksa (bot veya curl) kontrol tamamen atlanır.
  - Site Cloudflare veya başka bir vekil sunucu arkasındaysa `REMOTE_ADDR` her istekte vekil sunucunun IP'si olur. O zaman dakikada 3 sınırı tüm ziyaretçiler için ortak işler ve gerçek müşteriler reddedilir.
  - PHP parçası isteğe bağlı olduğu hâlde form her gönderimde bu adrese POST yapıyor; parça kurulmazsa her gönderim 404 alır.
  - Olumlu: veri veritabanına yazılmıyor ve `Reply-To` başlığına enjeksiyon yapılamıyor (is_email ile denetleniyor).
- **Öneri:**
  - Köken kontrolünde `wp_parse_url($kaynak, PHP_URL_HOST) === $host` ile tam eşleşme yapın.
  - Bir nonce ya da basit bir imzalı belirteç ekleyin.
  - Vekil sunucu varsa güvenilir başlıktan (`CF-Connecting-IP`) IP alın.
  - JS'te uç noktanın varlığını bir bayrakla kontrol edin.
- **Bulan:** Güvenlik uzmanı

### F4-23 · Google Fonts dışarıdan yükleniyor ve yazı tipi iki kez geliyor
- **Alan:** güvenlik (gizlilik) / performans
- **Önem:** düşük-orta
- **Konum:** 220 ürün ve blog sayfası (`<link href="https://fonts.googleapis.com/css2?family=Blinker...">`); RU, EL ve BG ana sayfalarında Commissioner.
- **Kanıt:**
  - Ağ ölçümünde her sayfada `fonts.googleapis.com` ve `fonts.gstatic.com` istekleri görüldü.
  - EK talimat 15c'ye göre tema Blinker'ı zaten yerel olarak yüklüyor, yani yazı tipi iki kez geliyor.
  - AB'de Google Fonts'un dışarıdan yüklenmesi IP aktarımı nedeniyle mahkeme kararlarına konu oldu (Almanya, 2022). Hukuki ayrıntı **doğrulanmadı**.
- **Öneri:** Blinker'ı yerelde barındırın (`woff2`, `font-display:swap`) ve dış bağlantıyı kaldırın.
- **Bulan:** Güvenlik uzmanı, Performans mühendisi

### F4-24 · İzinden önce Google'a çerezsiz ölçüm isteği gidiyor
- **Alan:** güvenlik (gizlilik)
- **Önem:** düşük
- **Konum:** `hijyenlab-baslik-kodu.html` satır 9–15 (Consent Mode v2, "advanced" kip).
- **Kanıt:**
  - Olumlu: Playwright ile izin verilmeden önce `context.cookies()` sonucu **boş**. Çerez yazılmıyor.
  - Ancak `www.googletagmanager.com` (193 KB), `www.google-analytics.com` ve `pagead2.googlesyndication.com` istekleri izin öncesinde de gidiyor.
- **Öneri:** Bu durum Consent Mode'un tasarımı gereği. Ama KVKK aydınlatma metninde açıkça belirtin ya da "basic" kipe geçin (GA yalnızca izinden sonra yüklenir). Bu karar şirketindir.
- **Bulan:** Güvenlik uzmanı

### F4-25 · Oshibori sayfalarında kapanmamış `<div>` (11 dil)
- **Alan:** yazılım
- **Önem:** düşük
- **Konum:** `yeni-sayfalar/*/hijyenlab-oshibori-*.html` satır 58 ("Kimler için" bölümü): `</div></section>`. `.ic` kapsayıcısı kapanmıyor.
- **Kanıt:** Bu dosyalarda 59 `<div>` açılıyor, 58'i kapanıyor. Diğer 220 sayfada denge doğru. Tarayıcı `</section>` ile kapsayıcıyı kapattığı için görünür bir etkisi ölçülmedi, ama Elementor HTML bileşeninde ileride yapılacak düzenlemelerde risk oluşturur.
- **Öneri:** Satır 58'e bir `</div>` daha ekleyin.
- **Bulan:** QA/test mühendisi

### F4-26 · İletişim formunda iç içe yinelenen kapsayıcı
- **Alan:** yazılım
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 1194–1195: `<div class="hl-form-yeri">` iki kez iç içe; tüm dillerde aynı.
- **Kanıt:** Kaynak kod.
- **Öneri:** Birini kaldırın.
- **Bulan:** QA/test mühendisi

### F4-27 · Arapça yazı tipi yüklenmiyor; Latin dillerde de Blinker temaya bağlı
- **Alan:** tasarım
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-ar.html` (`font-family:Blinker,"Noto Sans Arabic",...` yalnızca 2 kuralda geçiyor, yazı tipi hiç yüklenmiyor). Ana sayfalarda Blinker için `<link>` yok; yalnızca RU, EL ve BG'de Commissioner yükleniyor.
- **Kanıt:**
  - Blinker'da Arapça harfler yok. Arapça metin cihazın varsayılan yazı tipiyle gösteriliyor, bu yüzden markanın görünümü cihaza göre değişiyor.
  - Tema yazı tipi yüklemesini kapatırsa (EK 15c bunu öneriyor) TR, EN, DE gibi dillerde de Helvetica veya Arial'a düşülür.
- **Öneri:** AR için Noto Sans Arabic veya IBM Plex Sans Arabic'i yerelde barındırıp yükleyin; tüm `font-family` kurallarına ekleyin. Blinker'ın tek kaynaktan yüklendiğini garanti edin.
- **Bulan:** UI tasarımcı ve içerik editörü

### F4-28 · Paketler dağınık, eski talimat yeni dosyalarla çelişiyor
- **Alan:** yazılım (webmaster süreci)
- **Önem:** orta
- **Konum:** `HijyenLab_Ana_Sayfa_Yenileme.zip`, `HijyenLab_Ana_Sayfa_Ayrintili_Paket.zip`, kök klasördeki `hijyenlab-*-bolumu.html` dosyaları, `EK_AYRINTILI_TALIMAT.txt`.
- **Kanıt:**
  - Talimatın 4. adımı `hijyenlab-seo-basliklar.txt` dosyasını istiyor; bu dosya talimatın bulunduğu ana zip'te **yok**, yalnızca "Ayrıntılı Paket"te var. `llms.txt` de öyle.
  - Kök klasörde ve dil klasörlerinde 11 bölüm dosyası duruyor (açılış, ürünler, iletişim…). Bunların **hiçbiri** tam ana sayfadaki hâliyle aynı değil (karşılaştırıldı: 11/11 "FARKLI").
  - `EK_AYRINTILI_TALIMAT.txt` hâlâ WPForms, Slider Revolution ve bölüm bölüm kurulumu anlatıyor.
  - Webmaster eski bir bölüm dosyasını yapıştırırsa yeni sayfanın bazı kısımları geri gider.
- **Öneri:** Tek bir paket yapın; içinde yalnızca güncel dosyalar ve tek bir talimat olsun. Eski bölüm dosyalarını ve EK talimatı "arşiv" klasörüne taşıyın ya da çıkarın. Dosya adlarına sürüm ekleyin.
- **Bulan:** Baş yazılım mimarı, QA/test mühendisi

### F4-29 · Ana sayfa ve ürün sayfalarında gereğinden büyük görseller; ürün sayfalarında gecikmeli yükleme yok
- **Alan:** görsel / performans
- **Önem:** orta
- **Konum:**
  - Ana sayfa Oshibori kartları (`oshibori-restoran.webp` vb.).
  - `yeni-sayfalar/*/*.html`: 15 görselin hiçbirinde `loading="lazy"` yok.
- **Kanıt:**
  - Masaüstünde 640 px genişliğindeki görsel 201 px'lik alanda gösteriliyor.
  - Numune görseli 641 px, 236 px'lik alanda.
  - Telefonda ürün görselleri 800 px ve 332 px'lik alanda (DPR 1'de).
  - `/oshibori/` telefonda 1,34 MB yüklüyor (görseller 636 KB).
  - Ana sayfada ise 36 görselde gecikmeli yükleme var (iyi).
- **Öneri:** `srcset` ve `sizes` ekleyin (400, 640 ve 800 genişlikler). Ürün sayfalarında ilk ekranın altındaki görsellere `loading="lazy" decoding="async"` verin.
- **Bulan:** Performans mühendisi

### F4-30 · Başka markaların ve kamu kurumlarının logoları paket maketlerinde
- **Alan:** görsel / metin
- **Önem:** düşük (hukuki kontrol)
- **Konum:**
  - Açılış görselleri (Sheraton, Swissôtel, Rixos paketleri; `hijyenlab-ana-sayfa-tr.html` satır 694 ve 817).
  - Referans şeridi (Hilton, Four Seasons, Jandarma, İstanbul Valiliği, İletişim Başkanlığı vb.).
- **Kanıt:** `shots/tr-telefon-serit.jpg`.
- **Öneri:** Her marka ve kurum için yazılı kullanım izni olduğundan emin olun; durum **doğrulanmadı**. Kamu kurumlarının logolarında ayrıca dikkat edilmeli.
- **Bulan:** UI tasarımcı ve içerik editörü

### F4-31 · Küçük dokunma hedefleri
- **Alan:** erişilebilirlik
- **Önem:** düşük
- **Konum:** Ürün kartlarındaki "… yakından tanıyın →" bağlantıları (320×19 px) ve alt bilgideki üst üste bağlantılar (358×18 px, telefonda).
- **Kanıt:** Playwright ölçümü: telefonda 8–9 öğe, masaüstünde 22 öğe 24 px'in altında. Aralık istisnası (WCAG 2.5.8) bir kısmını kurtarabilir; tam değerlendirme **doğrulanmadı**.
- **Öneri:** `padding-block:6px; display:inline-block` ile en az 24 px yükseklik verin.
- **Bulan:** Erişilebilirlik uzmanı

### F4-32 · Görsel olarak içerik izi var ama BreadcrumbList şeması yok
- **Alan:** SEO
- **Önem:** düşük
- **Konum:** Blog sayfaları ("Ana sayfa › Blog › …") ve ürün sayfaları.
- **Kanıt:** 374 JSON-LD bloğunda BreadcrumbList yok.
- **Öneri:** Görünen içerik iziyle birebir aynı bir BreadcrumbList ekleyin.
- **Bulan:** Teknik SEO

### F4-33 · Kurum şeması ve llms.txt yalnızca Türk pazarının verilerini veriyor
- **Alan:** SEO / metin
- **Önem:** düşük
- **Konum:** `hijyenlab-baslik-kodu.html` (OfferCatalog yalnızca Türkçe), `llms.txt` ("Oshibori en az 3.000 adet").
- **Kanıt:** Yabancı dil sayfalarında Oshibori için en az sipariş "1 palet (36 koli, 9.000 adet)" (10 dilde tutarlı). Yapay zekâ özetleri yabancı kullanıcıya Türkiye adedini aktarabilir.
- **Öneri:** `llms.txt`'ye "ihracat: en az 1 palet" satırını ekleyin; mümkünse İngilizce bir llms bölümü de hazırlayın.
- **Bulan:** Teknik SEO

---

## 3. Ek kapsam: site uzunluğu, hız ve webmaster için zorluk

### F4-34 · Ana sayfa çok uzun; telefonda yaklaşık 21–24 ekran boyu
- **Alan:** tasarım / metin
- **Önem:** orta
- **Konum:** 11 ana sayfa.
- **Kanıt (ölçüm):**

  | Sayfa | Kelime (KVKK hariç) | Bölüm / H2 | Masaüstü yükseklik | Telefon yükseklik |
  |---|---|---|---|---|
  | TR ana sayfa | 2.025 | 11 / 21 | 13.987 px | 17.787 px (yaklaşık 21 ekran) |
  | EN ana sayfa | 2.481 | 11 / 21 | 14.015 px | 18.129 px |
  | AR ana sayfa | 2.339 | 11 / 21 | 13.834 px | 17.899 px |
  | DE ana sayfa | 2.306 | 11 / 21 | 14.296 px | 18.893 px |
  | RU ana sayfa | 2.253 | 11 / 21 | 15.072 px | 20.159 px |
  | EL ana sayfa | 2.567 | 11 / 21 | 15.179 px | 20.311 px (yaklaşık 24 ekran) |
  | IT ana sayfa | 2.603 | 11 / 21 | 14.272 px | 19.085 px |
  | Ürün sayfası (Oshibori TR / EN) | 643 / 800 | 9 / 10 | 5.328 / 5.467 px | 9.837 / 10.141 px |
  | Rulo ıslak havlu TR | 724 | 9 / 10 | 5.305 px | 9.247 px |
  | Blog yazısı (TR, 13 yazı) | 378–873 | – / 6–11 | yaklaşık 3.800 px | yaklaşık 4.100 px |
  | EN blog ana sayfası | 847 | – / 13 | 4.557 px | 7.902 px |

  - Ana sayfadaki tekrarlar: "numune" 23 kez, "WhatsApp" 16, "ücretsiz" 12, "fiyat al" 10, "2 saat" 6 kez geçiyor; 12 ayrı WhatsApp bağlantısı var.
- **Değerlendirme:**
  - B2B tedarik sitesi için ana sayfanın uzun olması kendi başına kusur değil: bölümler açık başlıklı, kartlı ve taranabilir. Alt menü ve "Ürünler / Fiyat al / Numune" çipleri gezinmeyi kolaylaştırıyor.
  - Ancak telefonda 20 ekranı aşan sayfada son bölümler (form, SSS, iletişim) ziyaretçilerin küçük bir kısmına ulaşır.
  - Aynı vaatlerin (2 saatte ücretsiz tasarım, ücretsiz numune) 6–12 kez tekrarlanması güven yerine "ısrar" izlenimi verebilir.
  - Pantone 2021–2026 tarihçesi (7 kart) satışa katkısı düşük ama yer kaplayan bir bölüm.
  - Ürün sayfaları (650–870 kelime) ve blog yazıları (400–870 kelime) amaca uygun uzunlukta. "Kısa" sayılmazlar, ama rakip rehber içeriklerine göre derinlik sınırlı; 13 yazıdan 4'ü 550 kelimenin altında.
- **Öneri:**
  - Ana sayfayı yaklaşık %25–30 kısaltın: Pantone tarihçesini tek karta indirin (yalnızca 2027), "Kendi bünyemizde baskı" ile "Her ülkeye ihracat" bölümlerini birleştirin, tekrarlanan güvence satırlarını açılışta ve formda bırakıp aradakileri kaldırın.
  - Telefonda yapışkan bir "WhatsApp / Fiyat al" çubuğu yeterli; her bölüme ayrıca düğme koymaya gerek yok.
  - Isı haritası (ör. Microsoft Clarity, izinle) ile gerçek kaydırma derinliğini ölçün.
- **Bulan:** UI tasarımcı ve içerik editörü, QA/test mühendisi

### F4-35 · Hız özeti ve alınabilecek önlemler
- **Alan:** performans
- **Önem:** orta-yüksek (F4-04 ve F4-05 ile birlikte)
- **Konum:** Bütün sayfalar.
- **Kanıt (ölçüm):**
  - **HTML:**
    - Ana sayfalar 220–252 KB (gzip ile 65–68 KB).
    - Ürün sayfaları 21–32 KB (gzip ile yaklaşık 7 KB).
    - Blog yazıları 13–19 KB (gzip ile yaklaşık 5 KB).
  - **Satır içi CSS / JS:**
    - Ana sayfa: CSS 92–94 KB, JS 15,6–16,9 KB, JSON-LD 4–4,8 KB, base64 30 KB, SVG 18 KB.
    - Ürün sayfası: CSS 11–17 KB, JS 0,3–0,8 KB.
    - Blog: CSS 6,5 KB, JS 0,3 KB.
  - **İstek sayısı:**
    - Ana sayfa: kaydırarak tamamı yüklendiğinde 86–110 istek (77–98 görsel). İlk açılışta (gecikmeli yüklemeyle) 28–36 istek.
    - Ürün sayfası: 23–29 istek.
    - Blog: 10–18 istek.
  - **Toplam aktarım:** Ana sayfa kaydırmayla 1,9–2,1 MB, ilk açılışta yaklaşık 1,2 MB. Ürün sayfası 0,96–1,56 MB. Blog yaklaşık 0,8 MB.
  - **Telefon (yavaş 4G, 4 kat yavaş CPU):** ana sayfa LCP 3,4–4,5 sn, ürün sayfası 1,0 sn, blog 0,7 sn. CLS telefonda 0–0,05.
  - **Masaüstü (kısıtlama yok):** LCP 0,4–0,75 sn, **CLS 0,16–0,28**.
  - Konsol hatası ve başarısız istek: 0.
- **Önlemler (öncelik sırasıyla):**
  1. F4-01 ve F4-04'ü düzeltin; CLS'yi 0,1'in altına indirin.
  2. Ana sayfa görsellerini kendi alan adına taşıyın, uzun önbellek verin ve LCP görselini preload edin (F4-03).
  3. Ana sayfa CSS'ini ortak bir dosyaya alın; tekrarları temizleyin (92 KB'ın tahminen %30–40'ı tekrar; tahmin **doğrulanmadı**). Dosya önbelleğe alınabilir olsun.
  4. GA ve Tag Manager'ı izinden sonra ya da boşta yükleyin (193 KB JS).
  5. Fontları yerelde barındırın; tek kaynak kullanın (F4-23).
  6. Ürün sayfalarında gecikmeli yükleme kullanın; görsel boyutlarını düzeltin (F4-29). Videoya `preload="none"` verin.
  7. Tema tarafında: kullanılmayan The7 CSS ve JS'i sayfa bazında kapatın; sunucuda Brotli veya gzip ve HTTP/2 ya da HTTP/3 açın.
  8. Yayından sonra PageSpeed Insights ile ölçün; 28 gün sonra Search Console CWV raporuna bakın.
- **Bulan:** Performans mühendisi

### F4-36 · Webmaster için kurulum yükü yüksek; "aynı gün" şartı gerçekçi değil
- **Alan:** yazılım (süreç)
- **Önem:** yüksek
- **Konum:** `WEBMASTER_TALIMATI.txt` adım 2, 6 ve 7 ("6. ve 7. adımları ana sayfayla AYNI GÜN yapın").
- **Kanıt (sayım):**
  - Talimatta 7 ana adım var (başlık kodu, 11 ana sayfa, 3 yeni WPML dili, Yoast ×11, canonical ×10, 66 ürün sayfası, 154 blog sayfası). Ayrıca 2 FTP görsel klasörü ve isteğe bağlı PHP ile SMTP var.
  - **231 sayfa** elle oluşturulacak. Her biri için: sayfa aç, kalıcı bağlantı gir, (blogda) üst sayfa seç, Elementor aç, HTML bileşeni ekle, 13–252 KB metni yapıştır, Tam Genişlik seç, Yoast başlığı ve açıklamasını gir, WPML çeviri bağlantısını kur, yayınla, kontrol et.
  - Tahmini süre (sayfa başına 10–12 dakika): ana sayfalar ve WPML yaklaşık 6 saat, ürün sayfaları yaklaşık 12–13 saat, blog yaklaşık 26–31 saat, görsel yükleme ve kontroller 3–5 saat. **Toplam yaklaşık 45–60 saat (6–8 iş günü)**. Tahmin; webmasterın hızına göre değişir.
  - **Hata riskinin yoğunlaştığı yerler:**
    - (1) Yanlış dil dosyasını yapıştırmak. 231 dosyanın adları birbirine çok benziyor, AR blog adları İngilizce.
    - (2) WPML çeviri bağlantısını kurmayı unutmak; dil değiştirici yanlış sayfaya gider.
    - (3) Eski bölüm dosyalarını kullanmak (F4-28).
    - (4) Görselleri Ortam Kütüphanesi'ne yüklemek (talimat uyarıyor) ya da klasör adını yanlış yazmak.
    - (5) JSON-LD satırını silmek.
    - (6) Bütün sayfalar aynı gün bitmezse ana sayfadaki bağlantılar canlıdaki "404 → ana sayfa" yönlendirmesi yüzünden **sessizce** ana sayfaya döner; kimse fark etmez (F4-15).
- **Öneri:**
  - Kurulumu iki aşamaya ayırın. Önce ürün sayfalarını ve blogu taslak olarak kurun ve kontrol edin; ana sayfayı en son yayınlayın.
  - Ya da ana sayfadaki bağlantıları, ilgili sayfa yayına girene kadar ana sayfanın içindeki bölümlere (#urunler vb.) verin.
  - Bir kontrol listesi (231 satır, her biri: adres, dosya, Yoast, WPML, test) ve otomatik bir bağlantı tarayıcı (ör. Screaming Frog) kullanın.
- **Bulan:** Baş yazılım mimarı, QA/test mühendisi

### F4-37 · Bakım ve güncelleme 11 kat iş; içerik tek kaynaktan yönetilmiyor
- **Alan:** yazılım (bakım)
- **Önem:** yüksek
- **Konum:** Bütün teslim.
- **Kanıt:**
  - **Telefon numarası:** 77 dosyada 246 kez geçiyor (`905425699869`). Numara değişirse 77 dosya düzeltilip 77 sayfaya yeniden yapıştırılmalı.
  - **En az sipariş adedi:** 5.200, 8 dosyada 17 yerde geçiyor. "25 gün" üretim süresi 39 dosyada.
  - **SSS metinleri:** Hem görünen HTML'de hem JSON-LD'de ayrı ayrı yazılı; ikisi birlikte güncellenmezse Google'a uyumsuz veri gider.
  - **Ana sayfa yapısı:** Ana sayfa 226 KB ve en uzun satırı 17.081 karakter. Elementor'da görsel düzenleme yok; metin, HTML kodunun içinde aranıp değiştirilecek.
  - **Örnek: ana sayfadaki bir SSS cümlesini 11 dilde değiştirmek:**
    - 11 kaynak dosyada cümleyi HTML'de ve JSON-LD'de bulup çevirisini girin (22 düzenleme).
    - 11 sayfayı Elementor'da açıp 220–250 KB'lık içeriğin tamamını silip yeniden yapıştırın.
    - Önbelleği temizleyin, 11 dili kontrol edin.
    - Tahmin: çeviri hazırsa 1,5–2 saat. Hata riski yüksek: yanlış dili yapıştırmak, eski sürümü yapıştırmak.
  - **Yeni bir blog yazısı eklemek:** 11 yeni sayfa açılmalı. Ayrıca 11 blog ana sayfası ve ilgili yazılardaki "diğer yazılar" listeleri elle güncellenmeli. WordPress'in yazı ve kategori sistemi, RSS ve otomatik site haritası tarihleri kullanılmıyor (yazılar "sayfa" olarak açılıyor).
- **Öneri (kolaylaştırma):**
  1. **Tek kaynak:** Metinleri dil başına bir JSON veya YAML dosyasında tutup HTML'leri bir derleme betiğiyle üretin. Aynı betik JSON-LD'yi de görünen metinden üretsin. Teslim ekibinin iş akışı zaten dosya üretimine dayanıyor gibi görünüyor (**doğrulanmadı**).
  2. **Ortak parçalar:** Telefon, adres, en az sipariş adedi ve üretim süresi gibi değerleri WordPress tarafında kısa koda (`[hl_tel]`) ya da Elementor "Global Widget" ve "Dynamic Tags" yapısına bağlayın.
  3. **Ortak CSS ve JS:** WPCode ile site geneline bir kez yükleyin; sayfalara yalnızca içerik HTML'i yapıştırılsın (her yapıştırma 226 KB yerine 30–40 KB olur).
  4. **Blog:** Yazıları WordPress "yazı" (post) türünde açın; kategori, tarih, yazar ve otomatik "ilgili yazılar" bedavaya gelir.
  5. **Sürüm takibi:** Teslim dosyalarına sürüm numarası ve değişiklik listesi ekleyin; webmaster neyin değiştiğini görsün.
- **Bulan:** Baş yazılım mimarı

---

## 4. Yapay zekâ metni bulguları (somut örneklerle)

### F4-38 · Kalıp ifadeler ve tek tip blog iskeleti
- **Alan:** yapay zekâ metni
- **Önem:** orta-düşük
- **Konum ve kanıt:**
  - **"İyi haber:" kalıbı üç yazıda tekrar ediyor:**
    - `blog/03-sicak-havlu-servisi-nasil-kurulur.html`: "İyi haber: kurmak sanıldığı kadar zor değil".
    - `blog/05-logolu-islak-mendil-logo-dosyasi.html`: "İyi haber: başlamak için kusursuz bir dosyaya ihtiyacınız yok".
    - Bir başka yazıda: "İyi haber, ikisi için ayrı ürün almanız gerekmez".
    - İngilizcede aynı kalıp "The good news: …" olarak 3 kez geçiyor (`blog-diller/en/03-…`, `05-…`). Almancada da aynı: "Die gute Nachricht: Der Service ist einfacher einzurichten, als man denkt." (`blog-diller/de/03-…`).
  - **Genel geçer açılışlar:**
    - `blog/02-oshibori-nedir.html` ve `blog/00-blog-ana-sayfa.html`: "Japon restoranlarında masaya oturur oturmaz sunulan sıcak havluyu gördünüz mü? İşte ona oshibori denir. Bugün dünyanın dört bir yanında otellerde, restoranlarda ve hatta havayollarında…". Soru ile başlayıp "dünyanın dört bir yanında" ile genişleyen kalıp, dil modellerinin sık kullandığı bir açılış.
    - `blog-diller/de/03-…`: "Ein heißes Tuch ist eine kleine, aber wirkungsvolle Geste, die dafür sorgt, dass sich Gäste an Ihr Restaurant erinnern."
    - Ana sayfa (`hijyenlab-ana-sayfa-tr.html` satır 121): "Sağlıklı, hijyenik çözümler." İçi boş, her firmaya uyan bir cümle.
  - **İngilizce metinlerde kısaltma kullanılmıyor:**
    - EN ana sayfa, ürün ve blog metinlerinde "do not / is not / you are" gibi açık yazımlar **151 kez**, "don't / it's" gibi kısaltmalar yalnızca **2 kez** geçiyor.
    - Örnek: "you do not need a perfect file to get started".
    - Pazarlama İngilizcesi için bu katı ve makine çevirisi gibi bir ton. İçerik kaynağının Türkçeden çeviri olduğunu da gösteriyor.
  - **Tek tip blog iskeleti:** 13 yazının hepsi aynı sırayı izliyor: "Rehber · Okuma süresi", soru veya kanca ile açılış, madde listesi, SSS, CTA kutusu, "Blog'daki diğer yazılar". Kullanıcı için kötü değil, ama yazıların aynı şablondan üretildiği izlenimini güçlendiriyor.
- **Karşı kanıt (özgün bilgi, insan uzmanlığı izi):**
  - Metinlerde genel bir yapay zekâ metninde bulunmayacak, sahaya özgü çok sayıda bilgi var:
    - "17 cm'lik paketten 25×30 cm havlu", "14 cm'lik küçük paketinden… 20×25 cm".
    - "Oshibori %100 pamuk · adet başına 15 g".
    - "BM41 · 23 litre · 200 W · Dış ölçü 45,2×28,5×35 cm".
    - Koli adetleri (400, 500, 625, 1.000, 250).
    - İhracatta "1 palet (36 koli, 9.000 adet)".
    - "Klişe bir kez hazırlanır; tekrar siparişte yeniden ücret alınmaz".
  - Blog 06 ve 12'de hesap örnekleri var: "50 × 2 × 30 = 3.000".
  - 5 kelimelik tekrar taramasında en sık tekrarlanan diziler hep ürün verisi çıktı ("yaklaşık 70–80°C'de", "en geç ertesi gün kargoda"); dolgu cümlesi değil.
  - Yapay zekâya özgü kelimeler ("kusursuz, eşsiz, benzersiz, sonuç olarak, delve, elevate, seamless, in today's") neredeyse hiç yok.
- **Öneri:** "İyi haber" ve benzeri kalıpları her yazıda farklı, somut bir cümleyle değiştirin. İngilizce metinleri anadili İngilizce bir editöre okutun (kısaltmalar ve doğal ton). Her yazıya en az bir "sahadan" bölüm ekleyin; F4-39'a bakın.
- **Bulan:** UI tasarımcı ve içerik editörü (sayımlar: QA/test mühendisi)

### F4-39 · Deneyim izi (E-E-A-T) zayıf: yazar, tarih, fabrika ve ekip görseli yok
- **Alan:** yapay zekâ metni / SEO
- **Önem:** orta
- **Konum:** Blog, ürün sayfaları, ana sayfa "Ürünlerimiz" ("Tüm ürünlerimizi kendi tesisimizde üretiyoruz").
- **Kanıt:**
  - Hiçbir sayfada yazar adı, uzman, tarih ya da müşteri yorumu yok.
  - Ürün görsellerinin çoğu render edilmiş paket maketi (`shots/kontakt-gorseller.jpg`). Üretim hattı, flekso baskı makinesi, ekip ya da depo fotoğrafı yok.
  - "Kendi tesisimizde üretiyoruz" deniyor, ama tek adres Levent'teki bir ofis adresi. Tesisin yeri ve büyüklüğü belirtilmemiş.
  - Referans logoları var, ama hiçbir müşteriden alıntı veya vaka çalışması yok.
- **Öneri:**
  - Üretim tesisinin gerçek fotoğraflarını ve videosunu ekleyin.
  - Ürün sayfalarına "Kalite sorumlusu X'in notu" gibi imzalı bölümler koyun.
  - 2–3 müşteri vaka çalışması ekleyin (ör. "Otel Y'de günlük 600 havlu, sıcak servis kurulumu").
  - Belge numaralarını ve belgelendirme kuruluşunu yazın.
  - Blogda yazar kutusu ve güncelleme tarihi kullanın.
- **Bulan:** Teknik SEO, UI tasarımcı ve içerik editörü

---

## 5. Güçlü yönler

1. **Hatasız çalışma:** 15 sayfa × 2 boyutta konsol hatası, JS hatası ve başarısız istek **sıfır** (QA).
2. **Kırık iç bağlantı yok:** 231 sayfadaki tüm göreli bağlantılar, SEO dosyalarında tanımlı 231 adresle birebir eşleşiyor. Eksik görsel dosyası yok (QA).
3. **Görseller:** Uzak ana sayfa görsellerinin 332'si de canlıda 200 dönüyor ve yerel kopyayla bayt bayt aynı. Tamamı WebP; en büyük görsel 160 KB, ortalama 15–40 KB (PERF).
4. **Dile özel paket görselleri:** Paket görselleri her dilde o dilin yazısıyla hazırlanmış (örn. AR "منشفة مبللة", "أبيض / ملوّن"; EL "Υγρή πετσέτα"; RU "Влажное полотенце"). Bu, uluslararası pazarlama için nadir görülen bir özen (UI/İÇ).
5. **Geçerli yapılandırılmış veri:** 374 JSON-LD bloğunun tamamı geçerli JSON. FAQPage, BlogPosting ve Blog doğru kurulmuş (SEO).
6. **Sayfa yapısı:** Her sayfada tek H1, görsellerde `width` ve `height` var (telefonda CLS yaklaşık 0). Ana sayfada 36 görselde gecikmeli yükleme, açılış görselinde `fetchpriority="high"` (PERF).
7. **Çerez davranışı:** İzinden önce çerez yazılmıyor (ölçüldü). Ana sayfada Ayarlar seçenekli, ayrıntılı bir çerez şeridi var. Diğer sayfalarda başlık kodu 11 dilde çerez şeridi çıkarıyor (GÜV).
8. **Kibar dil önerisi:** Tarayıcı diline göre otomatik yönlendirme yapılmıyor, yalnızca kapatılabilen bir öneri şeridi gösteriliyor. Google'ın önerdiği yaklaşım bu (SEO).
9. **Tutarlı ihracat bilgisi:** Yabancı dillerde ihracat için en az sipariş bilgisi (1 palet) 10 dilde, ürün sayfalarında ve blogda tutarlı. Uluslararası kargo süresinin üretim süresine dahil olmadığı açıkça yazılmış (UI/İÇ).
10. **Hareket ve erişilebilirlik:** `prefers-reduced-motion` desteği, kaydırmayı durdur düğmesi (referans şeridi), odak stilleri, etiketli form alanları, `autocomplete` nitelikleri (ERİŞ).
11. **Form koruması:** Formda tuzak alan ve hız sınırı fikri var. Kişisel veri veritabanına yazılmıyor. WhatsApp akışı sunucu olmadan da çalışıyor (GÜV).
12. **Talimat kalitesi:** Kısa talimat net ve kontrol adımları içeriyor ("Kontrol: … açılmalı"). Canlıdaki canonical hatası doğru teşhis edilmiş (MİM).
13. **Güncel ve doğru tarih bilgileri:** Pantone 2027 "Aqua Splash 14-4812" (1 Aralık 2026'da duyuruldu) ve ISO 14001:2026 (15 Nisan 2026'da yayımlandı) kontrol edildi ve doğru (SEO).

---

## 6. Özel soru: Arama motorları yapay zekâ metnini cezalandırıyor mu?

### 6.1 Resmî tutum (kaynaklı)

**Google:** "Yapay zekâ metni başarısız olur" söylentisi resmî tutumla örtüşmüyor. Google içeriğin **nasıl** üretildiğine değil **kalitesine** bakıyor; yasakladığı şey, sıralamayı manipüle etmek için toplu ve değersiz içerik üretmek.

- Google Search Central Blog, 8 Şubat 2023, "Google Search's guidance about AI-generated content": "Our focus on the quality of content, rather than how content is produced, is a useful guide…". Aynı yazıya göre otomasyonu "primary purpose of manipulating ranking in search results" amacıyla kullanmak spam politikalarına aykırı. Kalite ölçütü olarak E-E-A-T sayılıyor: "expertise, experience, authoritativeness, and trustworthiness".
  Kaynak: https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- Google spam politikaları, "Scaled content abuse": "many pages are generated for the primary purpose of manipulating search rankings and not helping users… no matter how it's created". Örnekler arasında: "Using generative AI tools or other similar tools to generate many pages without adding value for users".
  Kaynak: https://developers.google.com/search/docs/essentials/spam-policies
- Google, "Using generative AI content" rehberi: "Generative AI can be particularly useful when researching a topic, and to add structure to original content." Rehber "accuracy, quality, and relevance" konularına odaklanılmasını istiyor ve bu incelemenin `<title>`, meta açıklama, yapılandırılmış veri ve alt metinler için de geçerli olduğunu belirtiyor.
  Kaynak: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- SSS zengin sonuç kısıtı, 8 Ağustos 2023: "will only be shown for well-known, authoritative government and health websites".
  Kaynak: https://developers.google.com/search/blog/2023/08/howto-faq-changes

**Bing:** Bilgi ikincil kaynaklardan geldi. Bu kaynaklara göre Bing Webmaster Guidelines Şubat 2026'da yeniden yazıldı. Yeni metin, makine üretimi içeriği topyekûn yasaklamak yerine "editoryal denetim olmadan üretilen" ve değer katmayan içeriği hedefliyor; bu Google'ın yaklaşımıyla örtüşüyor. Bing'in kendi sayfasından **doğrulanmadı**.
  Kaynaklar: https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/ · https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html

**Sonuç:** Yapay zekâ ile yazılmış ya da yapay zekâ yardımıyla düzenlenmiş metin, doğru, faydalı ve özgün bilgi içeriyorsa cezalandırılmıyor. Risk iki durumda doğar:

- (a) Çok sayıda sayfanın değer katmadan, kalıpla üretilmesi (scaled content abuse).
- (b) Deneyim ve güven sinyallerinin (E-E-A-T) eksik olması nedeniyle rakiplerin gerisinde kalmak. Bu bir ceza değil, sıralama zayıflığıdır.

### 6.2 HijyenLab metinlerinin değerlendirmesi

**Genel kanı: yapay zekâ metni izlenimi düşük-orta. Ceza riski düşük. Asıl iyileştirme alanı E-E-A-T.**

**Özgünlük lehine:**
- Metinler, sitenin dışında bulunamayacak ürün verisiyle dolu: paket ve açık ölçüler, gramaj, koli adetleri, ısıtıcının litre, watt ve dış ölçüsü, klişe ücreti politikası, ihracatta palet adedi.
- Kalıp kelime taraması neredeyse temiz çıktı.
- En sık tekrarlanan diziler ürün bilgisi.
- Ürün verisi on dilde ve sayfalar arasında tutarlı.

**Yapay zekâ izlenimi verenler (bkz. F4-38):**
- Yazılar arasında tekrar eden "İyi haber:" ve "The good news:" kalıbı (TR 3, EN 3, DE de var).
- Soru ile açılıp "Bugün dünyanın dört bir yanında…" ile genişleyen açılış (`blog/02-oshibori-nedir.html`).
- Her firmaya uyan cümleler: "Sağlıklı, hijyenik çözümler." (`hijyenlab-ana-sayfa-tr.html` satır 121).
- İngilizcede 151'e 2 oranla kısaltmasız, katı bir ton.
- 13 yazının tamamının aynı iskeleti izlemesi.

**Ölçek riski:** 13 yazı × 11 dil = 143 yazı ve 66 ürün sayfası birlikte yayına girecek. Yazılar çeviri olduğu ve hreflang ile bağlandığı sürece bu, "scaled content abuse" değil, meşru yerelleştirmedir. Yine de makine çevirisi kokan dillerde (EN'deki katı ton) anadili kontrolü yapılmalı.

**E-E-A-T açığı (bkz. F4-09 ve F4-39):** Yazar yok, tarih yok, gerçek üretim fotoğrafı yok, müşteri hikâyesi yok. Google'ın "Who, How, Why" yaklaşımında "kim yazdı, nasıl üretildi" sorularının cevabı sayfada görünmüyor. Bu ifade Google'ın "Creating helpful content" sayfasından; sayfa bu denetimde ayrıca açılmadı: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

### 6.3 Somut öneriler (öncelik sırasıyla)
1. Her blog yazısına gerçek bir yazar (ad, unvan, fotoğraf, kısa özgeçmiş), yayın ve güncelleme tarihi ekleyin. Aynı bilgiyi BlogPosting şemasına `datePublished`, `dateModified` ve `author: Person` olarak yazın.
2. Her yazıya en az bir "sahadan" paragraf ekleyin. Örnekler: "Geçen yaz bir Bodrum otelinde soğuk havlu servisini kurarken…"; üretim hattından bir fotoğraf; bir test sonucu (ör. ısıtıcıda 30 dakikada ulaşılan sıcaklık).
3. "İyi haber", "dünyanın dört bir yanında", "Sağlıklı, hijyenik çözümler" gibi kalıpları somut cümlelerle değiştirin.
4. İngilizce metinleri anadili İngilizce bir editöre okutun. Diğer diller de birer kez anadili kontrolünden geçirilmeli; DE, FR, AR ve RU örneklerinde akıcılık iyi, ama sloganlar Türkçeden birebir çevrilmiş ("Die Wahl der Besten", "Le choix des meilleurs").
5. Kanıtsız iddiaları (F4-17 ile F4-21) düzeltin. Güvenilirlik, E-E-A-T'nin en ağır bileşeni.

---

## 7. Ekler: ölçüm dosyaları ve ekran görüntüleri

Kök klasör: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f4/`

- **Ölçüm çıktıları:**
  - `olcum-ana.json`: TR, EN, AR, RU ve DE ana sayfalarının masaüstü ve telefon ölçümleri, axe sonuçları.
  - `olcum-urun.json`: ürün sayfaları, blog sayfaları, EL ve IT ana sayfaları.
  - `hiz-telefon.json`: yavaş 4G ve 4 kat yavaş CPU ile ölçümler.
  - `statik.txt`: dosya boyutu, satır içi CSS/JS, kelime ve bölüm sayıları.
  - `links.txt`: iç bağlantı ve varlık kontrolü.
- **Ekran görüntüleri** (`shots/` altında):
  - Her ölçülen sayfa için `*-masaustu.png`, `*-telefon.png` ve `*-ilkekran.png`.
  - `ar-telefon-olduğu-gibi-ilkekran.png` ile `ar-telefon-honeypot-duzeltilmis-ilkekran.png`: F4-01'in kanıtı.
  - `atolye-telefon.png`: F4-02'nin kanıtı.
  - `kontakt-gorseller.jpg`: görsel örnekleri (siyah zeminler PNG'ye dönüştürmedeki saydamlıktan kaynaklanıyor).
  - `tr-telefon-serit.jpg`: TR telefon sayfasının tamamı, şeritler hâlinde.
- **Betikler:** `build.py` (test düzeneği), `olc.js`, `cls.js`, `hiz.js`, `ar2.js`, `ar3.js`, `atolye.js`.
