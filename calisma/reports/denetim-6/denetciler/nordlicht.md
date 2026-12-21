# Nordlicht Studio – 6. denetim (21.12.2026)

## Kimiz
- Nordlicht Studio (Berlin). Uzmanlığımız Almanca pazar (DACH: Almanya, Avusturya, İsviçre): sade ve bilgi öncelikli tasarım, Almanca metin, Alman B2B alıcısının beklentisi.
- Bu turda önce Almanca sayfalara baktık: ana sayfa `/ana-sayfa/de/`, 6 ürün/hizmet sayfası `/sayfa/de/...`, 2 blog yazısı, Almanca ürün bilgi PDF'i ve atölye kapağı. Kullanıcının ana sayfa sorusu için ayrıca Türkçe `/ana-sayfa/` ve İngilizce `/ana-sayfa/en/` sayfalarını ölçtük.
- Ölçüm: Playwright + Chromium; telefon 360×740 ve 390×844, tablet 768×1024, masaüstü 1280×800 (deviceScaleFactor 1). Yerel önizleme kopyası (`wt-pages`).
- Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/nordlicht/` (aşağıda yalnız dosya adları yazıldı).
- Kullanıcı kararları (fiyat yok, yabancı dilde iletişim e-posta, "recycelbar" cümlesi, logolar, renkler, yazı tipleri vb.) tartışmaya açılmadı. Önizlemeye özgü şeyler bulgu sayılmadı.

## 18 Aralık'ta ne demiştik
- **Puan: 8,6 / 10** (7,8'den yükselmişti).
- Önemli bulgularımız:
  - Y1 (yüksek): Almanca atölye kapağında "3 Preis sehen" yazıyordu, ama yabancı dildeki atölye fiyat göstermiyor.
  - Y2 (orta): `/sayfa/de/feuchte-rolltuecher/` sayfasında telefonda ilk ekranda hiç düğme yoktu (ilk düğmenin üst kenarı 843 px).
  - Y3 (orta): Almancada telefon yalnız alt bilgide.
  - Eski 02: "Lagern Sie sie, solange Sie möchten" cümlesi "2 Jahre" ile çelişiyordu (sıcak/soğuk sayfası).
  - Eski 04 / Y4 (düşük): Sayı ile birim arasında bölünmez boşluk (satır sonunda ayrılmayı engelleyen özel boşluk) yoktu.
  - Eski 17 / Y5: "Verpackung als auch das Tuch … recycelbar".
  - M1 / Y6 (düşük): Blog adresinde hâlâ "handtuchwaermer" vardı.
  - Y7 (düşük): Küçük Almanca metin rötuşları (ISO cümlesi, "Erfrischungstuch" alt başlığı, atölye kutusunda satır başında tek kalan "·").
  - Eski 25 / Y8 (düşük): Blog sayfalarında `<main>` bölgesi yok.
  - Eski 09: LinkedIn yok. Eski 11: ana sayfa ile mendil sayfası aynı arama terimi için yarışıyor (kanibalizasyon). Eski 21: görseller telefona göre büyük.

## Bugün ne gördük (önce → sonra)

| Bulgu | 18 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| Y1 Atölye kapağında "Preis sehen" | Kapak fiyat sözü veriyordu | Kapakta "1 Produkt wählen → 2 Logo hochladen → 3 Angebot erhalten", sonda "Angebot bereit". Kutu başlığı "Gestalten Sie Ihre Verpackung, erhalten Sie Ihr Angebot" | **Düzeldi** | `site-gorsel/atolye-onizleme-de-1140.webp`; de-390-atolye-kutu.png |
| Y2 Ürün sayfasında ilk ekranda düğme yok | İlk düğme 843 px'te, ekran dışında | WhatsApp / E-Mail şeridi açılışta görünüyor: 390 px'te üst kenarı 784, 360 px'te 680. Katlı, mendil ve oshibori sayfalarında "Angebot…" ve "Kostenlose Muster…" da ilk ekranda (692–747 px) | **Düzeldi** | de-360-rolltuecher-ilk.png, de-390-rolltuecher-ilk.png |
| Y3 Almancada telefon yalnız alt bilgide | Karar belirsizdi | Kullanıcı 18.12'de yabancı dilde iletişimin e-postayla olduğunu teyit etti | **Kapsam dışı (kullanıcı kararı)** | ORTAK-RAPOR madde 3 |
| Eski 02 "solange Sie möchten" ↔ "2 Jahre" | Çelişki vardı | "Lagern Sie sie im Kühlschrank, solange Sie möchten" ve "Verpackte Tücher behalten 2 Jahre lang ihre Feuchtigkeit und ihren Duft". Artık iki ayrı durum açıkça ayrılıyor | **Düzeldi** | `/sayfa/de/heisse-und-kalte-tuecher/` (SSS kodu dahil) |
| Eski 04 / Y4 Sayı–birim bölünmesi | Gövde metninde bölünme vardı | Hâlâ hiç `&nbsp;` yok (Almanca 8 dosyada 0). 390 px rulo sayfasında "25×30 cm", "70–80 °C", "36 Kartons", "1 Palette" ikiye bölünüyor; 360 px'te yeni "Verpackung und Versand" satırındaki "20×40×60 cm" de bölünüyor | **Duruyor** | Ölçüm betiği (Range satır sayısı); de-360-rolltuecher-ilk.png'de alt başlık "Erfrischungstuch ·" / "25×30 cm" |
| Eski 17 / Y5 "recycelbar" | Düzeltilsin demiştik | Cümle aynen duruyor; ortak raporda kullanıcının bilinçli kararı olarak çürütüldü | **Kapsam dışı (kullanıcı kararı)** | ORTAK-RAPOR bölüm 6 |
| M1 / Y6 Blog adresinde "handtuchwaermer" | Vardı | Klasör hâlâ `/sayfa/de/blog/handtuchwaermer-benutzen-und-reinigen/` | **Duruyor** | `wt-pages/sayfa/de/blog/` |
| Y7a ISO cümlesi | "Dank unserer ISO-zertifizierten Produktion liefern wir in jedes Land." | Aynı cümle | **Duruyor** | `ana-sayfa/de/index.html` |
| Y7b Ürün adı | Alt başlık "Gerolltes Erfrischungstuch" | Aynı; ürün PDF'ine de aynen geçmiş | **Duruyor** | `/sayfa/de/feuchte-rolltuecher/`, `logolu-rulo-islak-havlu-urun-bilgi-sayfasi-de.pdf` |
| Y7c Atölye kutusunda tek kalan "·" | Satır sonunda "→ ·" | Artık satır başında "· info@hijyenlab.com" | **Kısmen** | de-390-atolye-kutu.png |
| Eski 25 / Y8 Blogda `<main>` yok | Yoktu | `was-ist-oshibori` ve `…-mindestmenge-lieferzeit`'ta `main` 0 (ürün sayfalarında 1). WordPress teması canlıda kendi `<main>`'ini ekleyebilir; yayın günü bakılmalı | **Duruyor (düşük)** | Ölçüm |
| Eski 09 LinkedIn | Yok | Hâlâ yok; yayından sonra planlı | **Duruyor (planlı)** | DE ana sayfada yalnız reklam kodu tablosunda "linkedin" |
| Eski 11 Kanibalizasyon | Düşük | Başlıklar bilinçli olarak bırakıldı, talimata Search Console kontrol notu eklendi | **Kapsam dışı (kullanıcı kararı)** | ORTAK-RAPOR madde 24 |
| Eski 21 Görseller büyük | Referans paketleri 420 px'ten 105 px'e | 43 görsele telefon kopyası eklendi. Ama 20.12'de gelen 13 müşteri paneli görseli 1200 px genişlikte, telefonda 335 px gösteriliyor, srcset (ekrana göre küçük kopya seçimi) yok | **Kısmen** | `.mp-pack` naturalWidth 1200, ekranda 335×167 (390 px) |
| (Harbor ile ortak) Ürün sayfasında nakliye bilgisi | Yoktu | Almanca tabloda "Verpackung und Versand: Karton 20×40×60 cm, ca. 10 kg · 36 Kartons pro Palette" (oshibori 14 kg); koli ve palet görselleri ("1 Palette = 36 Kartons · 14.400 Stück · ca. 195 cm hoch"); 1 sayfalık Almanca "Produktdatenblatt" PDF'i | **Düzeldi** | `/sayfa/de/feuchte-rolltuecher/`, `/sayfa/de/oshibori-tuecher/` |

Önce/sonra yorumu: 18 Aralık'ta Almanca sitenin satışı en çok etkileyen iki sorunu (kapaktaki boş fiyat sözü, ürün sayfasında görünmeyen düğme) kapanmış. Raf ömrü cümlesi artık mantıklı. Ürün sayfaları Alman satın almacının ilk sorduğu bilgiyi (koli, ağırlık, palet, ürün bilgi föyü) veriyor. Kalan Almanca kusurlar küçük metin işleri. Buna karşılık ana sayfa masaüstü ve tablette, 20 Aralık'ta gelen müşteri panelleri yüzünden belirgin biçimde uzadı (aşağıda yeni bulgu 1).

## Yeni bulgular

1. **Masaüstü ve tablette ana sayfa iki katından fazla uzadı; ürünlere 15 ekran kaydırılıyor** — önem: **yüksek**
   - Sayfa: `/ana-sayfa/de/` (TR ve EN aynı).
   - Kanıt: 13 müşteri paneli (`section.mp-panel`) masaüstünde her biri tam ekran (`113-musteri-panelleri.css` satır 3: `height:calc(100svh - var(--hh))`). 1280×800'de panellerin toplamı 10.400 px, "Referenzen" bölümü 11.129 px. Sayfa boyu 19.469 px. "Unsere Produkte" 11.848 px'te (14,8 ekran), "Kontakt" 18.075 px'te (22,6 ekran). 768×1024 tablette sayfa 24.508 px, ürünler 15.026 px'te (14,7 ekran). Panel yüksekliği ekrana bağlı olduğu için bu "13 ekran" her monitörde aynı. 18 Aralık'ta masaüstü sayfası yaklaşık 8.951 px idi (ORTAK-RAPOR 5.2). (de-1280-y1781.png: tek paketli tam ekran Hilton paneli; de-768-y7000-panel.png)
   - DACH açısından: Alman satın almacı genellikle masaüstünden, iş saatinde ve hızlı karşılaştırma yaparak bakar. 13 ekranlık marka gösterisi önce etkileyici gelir, sonra "bilgi nerede?" sorusunu doğurur. "Sachlichkeit" (işe odaklı sadelik) beklentisine ters düşer.
   - Öneri: Logolara ve görsellere dokunmadan, masaüstü/tablette de paneller telefondaki gibi **tek ekranlık bir karusel** olsun (yükseklik en fazla ~560–640 px, ok ve nokta göstergesiyle) ya da tam ekran panel sayısı 3–4'e insin. Kalanlar zaten alttaki logo şeridinde görünüyor.

2. **Aynı müşteri paketleri arka arkaya üç kez gösteriliyor** — önem: **orta**
   - Sayfa: `/ana-sayfa/de/` (EN aynı; TR'de de benzer).
   - Kanıt (DE): açılış bölümünde 4 fotoğraf grubunda 16 marka paketi; hemen ardından 13 panel (12'si açılıştakiyle aynı marka; yalnız Rixos yeni); hemen ardından 3 sıralı kayan logo şeridi, 21 marka (13 panel markasının **13'ü de** burada). Hilton ayrıca atölye kapağında, böylece 4. kez görünüyor. Sayfanın ilk ~1.800 px'i (telefon) ya da ~11.800 px'i (masaüstü) aynı mesajı veriyor: "bu markalar bizden alıyor".
   - Öneri: Bu üç gösterimden biri yeterince güçlü. Açılış (gerçek müşteri işi, kullanıcı kararı) ve logo şeridi kalsın, paneller kısalsın (bulgu 1). Telefonda paneller zaten tek ekran olduğu için sorun küçük.

3. **Panel görselleri telefonda 3,6 kat büyük iniyor** — önem: **düşük**
   - Kanıt: 13 panel görseli 1200×597 px (28–38 KB), telefonda 335×167 px gösteriliyor; `srcset` yok. İlk iki panel (`marriott`, `hilton`) `loading="lazy"` taşımıyor, yani sayfa açılırken hemen iniyor. DE ana sayfa 390 px'te ilk açılış 1.184 KB.
   - Öneri: Diğer 43 görsele yapılan gibi 400–480 px telefon kopyası + `srcset/sizes`.

4. **İlk iki ekranda üç ayrı hareket var** — önem: **düşük**
   - Kanıt: açılışta fotoğraf/paket diyaşovu (yaklaşık 10 saniyede bir grup değişiyor), telefonda paneller 3 saniyede bir kendiliğinden kayıyor, altında logo şeridi sürekli akıyor (masaüstünde 3 saniyede ~200 px). Hepsinin durdurma düğmesi var ("Diashow anhalten", "Laufband anhalten"), "hareketi azalt" tercihine uyuluyor; erişilebilirlik açısından sorun yok.
   - DACH açısından: aynı anda üç hareketli öğe, sade sayfa bekleyen okuru yorar. Paneller kısaltılırsa (bulgu 1) bu da kendiliğinden azalır.

5. **Panel etiketlerinde tekrar ve bir kurum adı** — önem: **düşük**
   - "Unsere Referenzen" başlığının altında 13 panelin her birinde yine "AUS UNSEREN REFERENZEN" yazıyor (13 kez). Panel adı ve sırası ("Marriott · Hotel", "01 / 13") yeterli.
   - "Großstadtverwaltung Istanbul" anlaşılır, ama Almancada yerleşik değil. Basında "Istanbuler Stadtverwaltung" ya da "Großstadtgemeinde Istanbul" kullanılır. Logoya değil, yalnız panel ve şerit altındaki yazıya ait bir öneri.

6. **"Zum Inhalt springen" bağlantısı iki kez** — önem: **düşük**
   - DE ana sayfada iki ayrı "Zum Inhalt springen" (içeriğe atla) bağlantısı var (EN "Skip to content" ve TR "İçeriğe atla" de 2'şer). Ekran okuyucu kullanıcısı aynı bağlantıyı iki kez duyar. WordPress temasının kendi bağlantısıyla çakışıyorsa canlıda biri kaldırılmalı.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

### (a) Referanslar, müşteri panelleri ve açılıştaki kayan mockuplar fazla mı?
- **Telefonda: hayır, makul.** Açılış 816 px, "Referenzen" bölümü (tek ekranlık panel karuseli + 2 sıra logo şeridi) 943 px. Ürünler 2,2 ekranda başlıyor (de-390-y0.png, de-390-panel.png, de-390-logoduvar.png). Yine de aynı paketler art arda üç kez görünüyor (yeni bulgu 2).
- **Masaüstü ve tablette: evet, abartılmış.** 13 tam ekran panel 10.400 px tutuyor, sayfa 8.951 px'ten 19.469 px'e çıktı. Paneller açılıştaki paketleri (16 markanın 12'si aynı) ve hemen altındaki kayan şeridi (13 markanın 13'ü aynı) tekrarlıyor. Üç bölüm üst üste aynı şeyi söylüyor: "logolu paketlerimiz şu markalarda". Paneller tek tek güzel ve kurumsal duruyor (de-1280-y1781.png); sorun tasarımda değil, sayıda ve yükseklikte.

### (b) Ürünlere ve iletişime ulaşana kadar ne kadar kaydırılıyor?

| Sayfa / genişlik | "Ürünlerimiz" başı | Ekran sayısı | "İletişim" bölümü başı | Ekran sayısı | Sayfa boyu |
|---|---|---|---|---|---|
| DE 390×844 | 1.824 px | 2,2 | 7.120 px | 8,4 | 8.660 px |
| DE 360×740 | 1.717 px | 2,3 | 7.237 px | 9,8 | 8.797 px |
| TR 390×844 | 1.805 px | 2,1 | 6.768 px | 8,0 | 8.333 px |
| EN 390×844 | 1.790 px | 2,1 | 6.908 px | 8,2 | 8.334 px |
| DE 768×1024 | 15.026 px | 14,7 | 22.598 px | 22,1 | 24.508 px |
| TR 768×1024 | 15.174 px | 14,8 | 22.345 px | 21,8 | 24.372 px |
| DE 1280×800 | 11.848 px | 14,8 | 18.075 px | 22,6 | 19.469 px |
| TR 1280×800 | 11.975 px | 15,0 | 17.993 px | 22,5 | 19.345 px |
| EN 1280×800 | 11.848 px | 14,8 | 17.969 px | 22,5 | 19.362 px |

- Hafifletenler: telefonda alt şerit (WhatsApp/E-Mail) hep görünüyor, masaüstünde menüde "Angebot anfordern" düğmesi ve sağ altta yüzen sohbet düğmesi var. Yani iletişime her an ulaşılıyor. Açılıştaki aşağı ok (`.hl-asagi`) doğrudan `#produkte`'ye atlıyor. Ama bu oku fark etmeyen ve tekerlekle kaydıran masaüstü ziyaretçisi ürünleri 15. ekranda görüyor.

### (c) Sıra değişmeli mi, araya bir şey girmeli mi?
- **Yeni bir bölüm eklemeyin.** "Güven/süreç" işini zaten "Vom Entwurf bis zur Verpackung" (baskı/süreç), "Zertifizierte Produktion" ve atölye kutusundaki "drei Schritten" yapıyor. Bir süreç bölümü daha üçüncü bir tekrar olur.
- **Asıl çözüm sıra değil, panel yüksekliği.** Ürünler zaten referanslardan hemen sonra geliyor. Paneller masaüstünde de tek ekranlık karusel olursa "Referenzen" ~1.300 px'e iner. Tahminen ürünler ~2.000 px'te (yaklaşık 2,5 ekran) başlar, sayfa ~10.000 px olur.
- Önerdiğimiz sıra (bütün diller; renkler, yazı tipleri ve logolar aynı kalır):
  1. Açılış (aynen)
  2. Referenzen, kısa hali: başlık + tek ekranlık panel karuseli + logo şeridi (masaüstünde 3 sıra yerine 2 sıra da yeter)
  3. Produkte
  4. Kostenlose Muster
  5. Design-Studio
  6. Druck (süreç) → Zertifikate
  7. Farben des Jahres
  8. FAQ
  9. Kontakt
- Tek sıra değişikliği numune ile atölyenin yer değiştirmesi. Gerekçe (DACH): yabancı dilde atölyenin sonucu da "Angebot", yani ilk ekrandaki "Angebot mit Ihrem Logo anfordern" düğmesiyle aynı. Ürünlerden hemen sonra Alman alıcının en sık attığı adım geliyor: malzemeyi elle görmek ("Muster"). Bu değişiklik isteğe bağlı. Panel kısaltması yapılmazsa yalnız sırayı değiştirmek tek başına bir şey kazandırmaz.
- **Telefon için:** böyle kalsın. Ürünler 2,1–2,3 ekranda başlıyor, bu iyi bir değer.

### (d) Sayfadaki diğer tekrarlar
- Aynı marka paketleri: açılış 16, panel 13, şerit 21. 13 marka üçünde de var, Hilton atölye kapağında da (4. kez).
- "AUS UNSEREN REFERENZEN" etiketi 13 kez, hemen üstünde "Unsere Referenzen" başlığı.
- "Kostenlose Muster anfordern" 2 kez (açılış + numune bölümü). Bu yerinde, sorun değil.
- "E-Mail info@hijyenlab.com" kartı 2 kez (açılış + iletişim). Bu yerinde.
- Ürün kartlarında "Details →" ×5 ve masaüstünde "Angebot →" ×5. Kart düzeni gereği, sorun değil.
- Metin: "kostenlos" 11, "Muster" 9, "ISO" 10, "Palette" 12 kez geçiyor. ISO hem sertifika bölümünde hem SSS'de; SSS'deki tekrar doğal. "2 Stunden" yalnız 2 kez; abartı yok.
- "Zum Inhalt springen" 2 kez (yeni bulgu 6).
- Sonuç: gerçek tekrar sorunu yalnız marka paketlerinin üçlü gösterimi. Diğerleri dönüşüm için kasıtlı ve ölçülü.

## Güçlü yönler
- **Almanca metin ana dilde yazılmış gibi** ve yeni gelen her şey (koli/palet satırı, raf ömrü, PDF) aynı kalitede: "Verpackte Tücher behalten 2 Jahre lang ihre Feuchtigkeit und ihren Duft", "zzgl. internationalen Versands", "Versandkosten trägt der Kunde".
- **Satın almacının bilgisi ürün sayfasında:** koli ölçüsü, ağırlık, palette 36 koli, palet yüksekliği, en az 1 palet, 25 gün + nakliye, 20 gün tekrar sipariş. Hepsi tek sayfalık Almanca "Produktdatenblatt" PDF'inde de var. DACH'ta teklif dosyasına eklenecek bir föy çok işe yarar.
- **Atölye sözü artık tutarlı:** kapak "Angebot erhalten / Angebot bereit", kutu "erhalten Sie Ihr Angebot".
- **Ürün sayfalarında telefonda iletişim ilk ekranda** (şerit 680–784 px).
- **Teknik sağlık:** DE ana, ürün ve blog sayfalarında 4 genişlikte yatay taşma 0, sayfa hatası 0. LCP (en büyük öğenin ekrana gelme süresi) yerel ölçümde 0,12–0,14 sn.
- **Paneller tek başına güzel:** kurumsal renk zeminli, büyük ve net paketler. Telefondaki tek ekranlık karusel, durdurma düğmesi ve nokta göstergesi iyi çözülmüş. Sorun yalnız masaüstündeki sayı ve yükseklik.
- **Uluslararası referans seçimi doğru:** Almanca sayfada Marriott, Hilton, Four Seasons, Mandarin Oriental, Avrupa Parlamentosu ("Europäisches Parlament" yazılı paket), Alman alıcıya tanıdık markalar.

## Puan: 18 Aralık → bugün
- **8,6 → 8,5**
- Yukarı çekenler: Y1 (kapaktaki fiyat sözü) ve Y2 (ürün sayfası ilk ekranı) kapandı. Raf ömrü çelişkisi giderildi. Nakliye/palet bilgisi ve Almanca ürün föyü eklendi. Bu kalemler tek başına puanı ~9,0'a taşıyordu.
- Aşağı çekenler: masaüstü ve tablette ana sayfa 8.951 px'ten 19.469 px'e uzadı, ürünler 15. ekrana itildi, aynı marka paketleri üç kez art arda gösteriliyor. DACH'ın masaüstünde bakan B2B alıcısı için bu, kazanılanın büyük kısmını geri alıyor. Ayrıca küçük Almanca kalıntılar (bölünmez boşluk, blog adresi, ISO cümlesi, "Erfrischungstuch" alt başlığı) duruyor.
- Paneller masaüstünde tek ekranlık karusele inerse puanımız 9,1 olur.

## Tek cümlelik görüş
Almanca site içerik ve satış bilgisi olarak 18 Aralık'tan daha iyi; ama masaüstünde 13 tam ekranlık müşteri paneli ana sayfayı ikiye katladı ve aynı paketleri üçüncü kez gösteriyor; paneller telefondaki gibi tek ekranlık karusel olursa sayfa en iyi halini alır.
