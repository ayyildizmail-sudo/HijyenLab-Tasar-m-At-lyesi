# Atlas Dijital · 5. tur denetim (18 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/atlas/` (aşağıda kısaca `ss/atlas/`).
Bakılan yerler: önizleme sitesinin yerel kopyası (11 dil, 320 sayfa), teslim paketi `teslim/HijyenLab_Webmaster_Paketi.zip` (içindeki eklenti `hijyenlab-kurulum.zip` → `veri/sayfalar.json` ve `veri/html/`), `WEBMASTER_TALIMATI.txt`, değişiklik geçmişi. Ölçüm genişlikleri: 360 ve 390 px (telefon), 820 px (tablet), 1280/1366 px (masaüstü). Hiçbir site, kaynak ya da teslim dosyası değiştirilmedi.

## Kimiz

- Genel dijital ajans: strateji, arayüz (UI) ve kullanıcı deneyimi (UX), mobil, içerik, SEO (arama motoru görünürlüğü), performans, erişilebilirlik, dönüşüm (ziyaretçinin talebe dönmesi) ve sosyal paylaşım masaları birlikte çalışır.
- Bakış açımız: premium otel ve kurum alıcısı siteye girince güven duyuyor mu, ürünü bulup teklife kolay geçiyor mu, link WhatsApp'ta paylaşılınca düzgün görünüyor mu?

## O gün ne demiştik

- **8–9 Aralık (2. tur), puan 7,6 / 10.** Puanı en çok üç şey düşürmüştü:
  - 319 sayfanın 308'inde paylaşım görseli yoktu (01-atlas-03).
  - Ürün sayfasındaki düğmeler ana sayfaya gidiyor, ürün bilgisi yolda kayboluyordu (01-atlas-02).
  - Telefonda ilk ekranı çerez penceresi ve dil şeridi kapatıyordu (01-atlas-01).
- Diğer önemli bulgular: yabancı dillerde tek İngilizce paylaşım kartı (04), kanıtsız "Türkiye'nin en iyi" sözü (05), Hakkımızda/fabrika sayfası yok (06), ürün sayfalarında yalnız ambalaj çizimi (07), tıklanmayan ölçü kutuları (08), atölyenin kimliği siteden kopuk (09), menüde ürün sayfaları ve Blog yok (19), Product şemasında teklif alanı yok (18), ana sayfa ağır (237 KB, LCP 3,3 sn) (22), soluk hero sekmeleri (23), genel WhatsApp mesajı (27), LinkedIn yok (30), Arapçada Latin "Oshibori" (16).
- **12 Aralık (4. tur, uzmanlık masaları):** sayısal puan vermedik. Notlarımız: yabancı alıcı için distribütör/ihracat bilgisi eksik; LinkedIn açılmadan yurt dışı kampanyası başlamamalı; yabancı dillerde telefonda numara görünmüyor; 10 dilin kendi paylaşım kartı var (doğrulandı); atölye `/yd/?lang=xx` bağlantıları doğru.

## Bugün ne gördük (eski bulgu tablosu)

| # | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | Telefonda ilk ekranı çerez paneli ve dil şeridi kapatıyor | **Düzeldi** | Çerez paneli artık 83 px'lik ince alt şerit (390 px'de üst kenarı 761). WhatsApp, Arayın, Fiyat alın ve Numune düğmelerinin dördü de ilk ekranda, şeridin üstünde (547–697 px). Dil şeridi çerez seçimi yapılmadan ve tarayıcı dilleri arasında sayfanın dili varsa hiç çıkmıyor (`ana-sayfa/index.html` dil betiği: `cs()` ve `if(...===su)return`). `ss/atlas/tr-ilk-390.png`, `tr-ilk-390-en-tarayici.png`, `tr-ilk-360.png` |
| 02 | Ürün sayfası düğmeleri ürün bilgisini taşımıyor | **Düzeldi** | TR rulo: `ana-sayfa/?urun=BM12#hl-atolye-uygulama`, numune: `?numune=1&urun=BM12`. EN rulo da aynı. Ölçü taşınmıyor; ölçü kutuları seçilebilir olmadığı için bu tutarlı. |
| 03 | 308 sayfanın paylaşım görseli yok | **Düzeldi** | `sayfalar.json`: 319/319 sayfada `paylasim` dolu, 308 farklı dosya, hepsi JPG ve 1200×630 (dosyalardan okundu), eksik dosya 0. |
| 04 | Yabancı ana sayfalar aynı İngilizce kartı kullanıyor | **Düzeldi** | 11 ana sayfanın her biri kendi dilinde kart: `hijyenlab-paylasim-1200x630-de.jpg`, `-ar.jpg` … |
| 05 | "Türkiye'nin en iyi" sözü, genel slogan | **Düzeldi** | Teslim paketinde "Türkiye'nin en iyi" ve "Sağlıklı, hijyenik" 0 kez. TR H2: "Önde gelen otellerin tercih ettiği ıslak havluyu ücretsiz deneyin". |
| 06 | Hakkımızda / fabrika sayfası yok | **Kapsam dışı (kullanıcı kararı)** | KARARLAR.md: "10 Hakkımızda sayfası" seçilmedi. Fotoğraf/video çekimi yayından sonraki ilk ayda. |
| 07 | Rulo, katlı, mendil sayfalarında üst görsel yalnız ambalaj çizimi | **Düzeldi** | İlk görseller artık sahne fotoğrafı: rulo `restoran-logolu-islak-mendil-800.webp`, katlı `otel-logolu-islak-havlu-800.webp`, mendil `restoran-servis-logolu-islak-mendil-800.webp`. `ss/atlas/sayfa_rulo-islak-havlu_1366.png` |
| 08 | Ölçü kutuları düğme gibi görünüyor ama tıklanmıyor | **Kısmen** | Hâlâ düz `span`, `cursor: default`. Görünüm bilgi etiketine yaklaşmış (sol çizgili kutu, "cm" alt satırı), ama 25×30 koyu zeminle "seçili" gibi duruyor. `ss/atlas/tr-rulo-390-olcu.png` |
| 09 | Atölye kimliği siteden kopuk | **Kapsam dışı** | Atölyenin içi başka ekibin işi. Ana siteden görünen kutu artık site yazı tipi ve renkleriyle, "Tasarım Atölyesi'ni başlatın", tam ekran bağlantısı ve "WhatsApp'tan gönderin" yedek yolu var. `ss/atlas/tr-ana-390-A.png` (orta sütun) |
| 10 | Blog görselleri çok tekrar ediyor | **Düzeldi** | TR ve EN blog listesi: 22 görselde 20 farklı dosya (yalnız 2 dosya ikişer kez). Eskiden 21 kartta 13 tekrar vardı. |
| 11 | Blog listesi masaüstünde dar | **Düzeldi** | 1280 px'de 3 sütun, kartlar 315–339 px. `ss/atlas/sayfa_en_blog_1280.png` |
| 12 | Özellik kartlarında emoji ikon | **Düzeldi** | Ürün sayfası `.ikon` içeriklerinin 8/8'i çizgi SVG. |
| 13 | Tablet (820 px) hero dağınık | **Düzeldi** | İletişim kartları ve iki düğme tam genişlik, açıklama notu tek blokta. `ss/atlas/tr-ilk-820.png` |
| 14 | Ölçü kutuları telefonda 3+1 kırılıyor | **Düzeldi** | 390 px'de 2×2 (satır başları 640 ve 710 px). |
| 15 | Paylaşım kartında büyük harf "Oshibori" | **Düzeldi** | TR kart "Logolu ıslak havlu ve oshibori", EN kart "& oshibori" (`teslim/hijyenlab-paylasim-1200x630*.jpg`). |
| 16 | Arapçada Latin "Oshibori", yüzde işareti karışık | **Kısmen** | Yüzde işareti tek tip (AR oshibori sayfasında "100%" 11 kez, "٪" 0). Ama Latin yazım duruyor: AR ana sayfa H1 "مُصنِّع المناشف والمناديل المبللة و Oshibori بشعاركم", AR oshibori H1 "Oshibori بشعاركم"; ana sayfada 11, oshibori sayfasında 17 kez. 15.12 final kararındaki "yerel yazım (oshibori)" RU/EL/BG'de uygulanmış (RU H1 "Осибори (oshibori) с логотипом"), AR'de uygulanmamış. `ss/atlas/ar-ilk-390.png` |
| 17 | İspanyolca "Higiénico" uyumu | **Düzeldi** | Rulo: "Higiénica". Oshibori: "Higiénico … envasado individualmente" (cümle kendi içinde tutarlı). |
| 18 | Product şemasında `offers`/`review` yok | **Duruyor** | `veri/html/yeni-sayfalar/tr/hijyenlab-rulo-tr.html`: Product düğümünde name, image, brand, manufacturer var; `offers`, `review`, `aggregateRating` yok. 55 sayfada Product var, `offers` geçen ürün sayfası 0. |
| 19 | Menüde ürün sayfaları ve Blog yok | **Düzeldi** | Masaüstü menü: "Ürünler ▾ · Blog · Referanslar · Sertifikalar · İletişim · Hemen Ara · Fiyat alın · Türkçe ▾". `ss/atlas/tr-ilk-1366.png` |
| 20 | Blog tarihleri aynı, yazar kurum | **Duruyor** | 231/231 yazıda `datePublished` ve `dateModified` "2026-12-06"; 15.12'de görselleri değişen yazılarda da. Yazar `{"@id": ".../#kurum"}`. |
| 21 | TR başlıklarda marka eki tutarsız, uzun açıklamalar | **Kısmen** | 160 karakteri aşan açıklama 0 (düzeldi). Ama "Islak Havlu Isıtıcısı BM41 · Sıcak Havlu Makinesi", "Logolu Rulo Islak Havlu · Rulo Islak Mendil 25×30" gibi 4 TR ürün başlığında "\| HijyenLab" yok; oshibori başlığı hâlâ "yüzde 100". 60 karakteri aşan 4 başlık var (RU/BG/EL, 64–67 karakter). |
| 22 | Ana sayfa ağır, stil satır içinde | **Düzeldi** | Teslim ana sayfası 116 KB, satır içi stil 0; stil ayrı ve önbelleğe alınabilir dosyada (`hl-ana-tr-69f458ac.css`, 141 KB). Sıkıştırılmış HTML yaklaşık 46 KB. Alt bilgideki logo hâlâ 17 KB base64 SVG (küçük kalıntı). Lighthouse bu ortamda kurulu değil; LCP yeniden ölçülemedi. |
| 23 | Hero'daki soluk pasif sekmeler | **Düzeldi** | Sekme satırı kalktı; yerine görselin üstünde koyu zeminli tek etiket ("Otellerde"). `ss/atlas/tr-ilk-390.png` |
| 24 | Pantone yıl etiketi kontrastı | **Düzeldi** | `.yr-m b` rengi `rgb(95,107,118)` = `#5f6b76` (önerdiğimiz ton). |
| 25 | Küçük dokunma hedefleri | **Kısmen** | Ana sayfada 24 px altında yalnız 3 bağlantı kaldı: "Nasıl sunulur →" 98×18, "Koku seçenekleri →" 123×18, "veya e-postayla isteyin" 153×19 (TR, EN, AR aynı). |
| 26 | "İçeriğe atla" ve `main` yok | **Düzeldi** (kurulumda doğrulanacak) | İlk bağlantı "İçeriğe atla → #hl-icerik" (TR/EN/AR). `main` bölgesini canlıda betik veriyor; önizlemede yok, deneme sitesinde bakılmalı. |
| 27 | Ürün sayfası WhatsApp mesajı genel | **Düzeldi** | TR rulo: "Merhaba, fiyat almak istiyorum: Logolu rulo ıslak havlu". EN: "Hello, I would like a price quote: Custom-printed roll wet towels". |
| 28 | GA önemli etkinlik listesi eksik | **Düzeldi** | `WEBMASTER_TALIMATI.txt` 243–244. satır: hl_form, hl_numune, hl_whatsapp, hl_telefon, hl_eposta, hl_atolye, hl_yazili_teklif, hl_atolye_talep, hl_atolye_numune, hl_atolye_whatsapp. |
| 29 | "Free samples" kargo notu yok | **Düzeldi** | EN numune bölümü ve SSS: "The samples are free; shipping is paid by the customer." |
| 30 | LinkedIn bağlantısı yok | **Duruyor** | Alt bilgide yalnız WhatsApp, Instagram, X. Talimat 302. satır: "LinkedIn şirket sayfası açılınca adresini bize iletin". Sitenin değil, firmanın açacağı hesaba bağlı. |
| 31 | Ürün ilk görselleri WebP, paylaşımda bozuk önizleme | **Düzeldi** | 03 ile birlikte kapandı: her sayfada 1200×630 JPG paylaşım görseli. |

Özet: 31 eski bulgunun 22'si düzeldi, 4'ü kısmen, 3'ü duruyor, 2'si kapsam dışı.

## Yeni bulgular

Eski bulgulardan açık kalanlar (Arapça "Oshibori" 16, Product şeması 18, blog tarihleri 20) yukarıdaki tabloda; burada yalnız bugün ilk kez gördüklerimiz var.

| # | Önem | Bulgu | Sayfa | Kanıt | Öneri |
|---|---|---|---|---|---|
| Y1 | düşük | Yabancı dillerde ilk ekrandaki e-posta kartında adres ikiye bölünüyor ("info@" / "hijyenlab.com") | `ana-sayfa/en/`, `/de/`, `/ar/` ve diğer yabancı diller, 360 ve 390 px | `ss/atlas/en-ilk-390.png`, `de-ilk-360.png`, `ar-ilk-390.png`: kartın ikinci satırı "info@", üçüncü satırı "hijyenlab.com" | Adresi bölünmez yapın (`white-space: nowrap`) ve kartta yazı boyunu bir kademe küçültün; ya da kartta yalnız "E-mail" yazıp adresi alt satırda tek parça verin. |
| Y2 | düşük | Telefonda belge rozeti satırında 8 rozetten 4'ü görünüyor, kaydırma ipucu yalnız kesik 5. rozet | Ana sayfa, 390 px | `.hl-belgeler` scrollWidth 678 / görünen 358 px; `ss/atlas/tr-sertifika-390.png` | Telefonda 4×2 ızgara yapın ya da satırın sonuna küçük bir "kaydırın" oku koyun. |
| Y3 | düşük | Ürün sayfaları telefonda hâlâ uzun (yaklaşık 11 ekran) | `sayfa/rulo-islak-havlu/` 9.387 px, `sayfa/en/roll-wet-towels/` 9.806 px, katlı 9.193, mendil 9.345 (390 px) | Ölçüm: `document.documentElement.scrollHeight` | Ana sayfadaki gibi telefonda kısa sürüm: SSS'yi 4 soruyla sınırlayıp "Tüm sorular" ile açın, tekrar eden "2 saatte / numune" bloklarından birini telefonda gizleyin. |

## Güçlü yönler

- Telefonda ilk ekran örnek düzeyde: WhatsApp (yeşil), Arayın (TR) ya da e-posta (yabancı dil), petrol rengi "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" hepsi ilk 844 px içinde ve ince çerez şeridinin üstünde. Kaydırınca alttan WhatsApp + Arayın/E-posta şeridi geliyor (ürün sayfasında 900 px sonra `.hl-serit.on`).
- Paylaşım altyapısı tamam: 319 sayfanın hepsinde kendi dilinde, 1200×630 JPG kart. WhatsApp'ta link gönderen satış ekibi için en büyük açığımız kapandı.
- Ürün sayfasından teklife yol kısaldı: düğmeler ürünü (`?urun=`) taşıyor, numune düğmesi doğrudan numune formunu açıyor, WhatsApp mesajı ürün adını söylüyor.
- Menü artık ürün sayfalarına ve Blog'a doğrudan gidiyor; 320 sayfada 913 farklı iç adres tarandı, kırık bağlantı 0. 360 ve 390 px'de yatay taşma yok.
- Ürün sayfalarının ilk görseli artık sahne fotoğrafı; çizgi SVG ikonlar, 2×2 ölçü düzeni ve 3 sütunlu blog listesi siteyi daha premium gösteriyor.
- Webmaster talimatında önemli etkinlik listesi eksiksiz; Facebook ve LinkedIn önizleme araçlarıyla "yeniden kazıma" adımı da yazılı.

## Puan: o gün → bugün

**7,6 → 8,7 / 10 (+1,1)**

- Yukarı çeken: o gün puanı en çok düşüren üç bulgunun üçü de kapandı (paylaşım görselleri, ürün sayfasından teklife geçiş, telefonda ilk ekran). Menü, tablet hero, ürün üst görselleri, blog listesi, ikonlar ve stil dosyası da düzeldi. 31 bulgunun 22'si kapandı.
- 9'un altında tutan: Arapça başlıktaki Latin "Oshibori" (kararı verilmiş ama uygulanmamış), fiyatsız Product şeması, blog tarihleri, yabancı dilde bölünen e-posta adresi ve ürün sayfalarının telefondaki uzunluğu. Hakkımızda sayfası ve LinkedIn kullanıcı kararı ya da firmanın açacağı hesaba bağlı olduğu için puandan düşülmedi.

## Tek cümlelik görüş

Site, 8 Aralık'ta işaret ettiğimiz büyük açıkları kapatmış ve yayına hazır; yayın öncesi yalnız Arapça "Oshibori" başlığı ve Product şeması gibi birkaç küçük düzeltme kalıyor.
