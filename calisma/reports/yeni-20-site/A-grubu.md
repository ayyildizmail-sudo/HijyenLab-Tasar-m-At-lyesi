# HijyenLab ile daha önce incelenmemiş 10 sitenin karşılaştırması

Seçtiğim 10 alan adının hiçbiri `onceki_siteler.txt` listesinde yok; hepsini büyük-küçük harf duyarsız grep ile tek tek kontrol ettim. `calisma/reports` altındaki raporlarda da hiçbiri geçmiyor. Tek istisna "usm" dizisi: yalnızca birkaç PNG görselin ikili verisinde rastlantı olarak çıktı, hiçbir .md raporunda yok.

Her siteyi iki yoldan inceledim: WebFetch ile sayfa içeriğine baktım, curl ile ham HTML'den title, meta, hreflang, schema, yazı tipi, görsel biçimi, çerez aracı ve renk kodlarını çıkardım.

Bazı siteler aday olarak denendi ama elendi:
- **Hiç yanıt vermedi veya erişimi engelledi:** makito.es, spreadshirt.de, pakible.com, xindao.com, pfconcept.com.
- **Ölçütlere uymadı:** brandstar.com bir pazarlama ajansı çıktı.
- **Tekrara düşmemek için alınmadı:** saxoprint.de de bir online matbaa; bu türden zaten iki site var.

---

## 1. Site özet tablosu

| Alan adı | Sektör | Öne çıkan 2-3 özellik |
|---|---|---|
| **prodir.com** (+ configurator.prodir.com) | İsviçre üretimi logolu promosyon kalemi, B2B | Ayrı alan adında tam bir yapılandırıcı: 1) Yapılandır (gövde rengi ve dolum), 2) Baskı (logoyu sürükle-bırak, 3 baskı alanı ölçü ve teknikle birlikte), 3) Kalem özeti (ön, yan ve arka önizleme, en az sipariş adedi). "Başlangıç fiyatı" baştan görünüyor, adet aralığı 500'den 100.000'in üstüne kadar, CHF/EUR seçilebiliyor. Butonlar: "Get a quote", "Download" (tasarımı yüksek çözünürlükte indirme), "Login & Save". Ana sayfada müşteri referansları var (Audi, Guess, UniCredit, MAPEI); site 6 dilde (hreflang). |
| **mank.de** | Peçete ve masa üstü ürünleri üreticisi, logolu baskı (HijyenLab'a en yakın sektör) | Ana sayfa sektörlere göre bölünmüş ve teklif formları kitleye göre ayrılmış (kamu ve sağlık / bayi ve sanayi). ProvenExpert puanı 4,91/5 (13.901 değerlendirme). Sertifika logoları: FSC, PEFC, Sedex, TÜV SÜD ISO 9001, EU Ecolabel. Schema'da Organization, Product, AggregateRating ve SearchAction var. Yapılandırıcı yok, katalog ve "Kontakt aufnehmen" üzerinden çalışıyor. |
| **packmojo.com** | Özel baskılı kutu ve ambalaj, B2B | Ana sayfa sırası: Hero → 4 fayda → 3 adımda nasıl çalışır (Seç ve kişiselleştir / Numune ve onay / Üretim ve teslim, 12-16 iş günü) → kurumsal müşteriler → ürünler → platform (anında teklif, farklı adetlerin fiyatını yan yana görme) → sürdürülebilirlik → müşteri yorumları → "Get a sample kit". Ayrıca bir maliyet hesaplayıcı var. Next.js altyapısı, 83 WebP görsel. |
| **boxup.com** | Logolu kargo ve hediye kutusu | Ürün sayfasında "Customize and Check Prices" bloğunda üç yol var: online tasarım (3D araç), hazır şablon, Canva veya PDF yükleme. Tek adetlik prova, renk testi ve numune seçenekleri, ürün garantisi. Tema rengi #F15A29 (turuncu). Schema zengin: FAQPage, Service, BreadcrumbList, Brand. |
| **usm.com** (us.usm.com) | Modüler mobilya, yapılandırıcılı | Menüde "Configurator" doğrudan ana öğe. "Design Your Own" bölümünde 3D yapılandırıcı açılıyor ve tasarım sepete gidiyor ("Edit design" ile sepetten yeniden açılabiliyor). 18 hreflang ve x-default var. Neredeyse tamamen siyah-beyaz-gri palet (#000, #fff, #e8e8e8). Mimari iç mekân fotoğrafları kullanılıyor. |
| **hem.com** | Tasarım mobilya, kontrat (B2B) ve perakende | Siteye ilk girişte "Bireysel mi, profesyonel müşteri mi?" ve bölge seçimi soruluyor. Profesyonellere ayrı bir program var (Hem Pro): anlık stok, teslim süresi, indirim, müşteri temsilcisi. Kendi yazı tipi (HemSans woff2), CookieYes çerez aracı. Vurgu rengi mavi #2326de, ikinci vurgu turuncu-kırmızı #f35f4b. |
| **flyeralarm.com** | Online matbaa ve promosyon, B2B | 14 hreflang ile ülke ve dil sürümleri (de-AT, fr-CH, it-CH, nl-BE...). Sektörlere göre gezinme ("für Ihre Branche"). Kendi yazı tipi EuclidFA ve 4 yazı tipi dosyası önden yükleniyor (preload). Çerez aracı iubenda; kodda çerez bandının ilk ziyarette LCP öğesi olduğuna dair bir not var. Kırmızı #e6001e ve koyu lacivert #101828. Trusted Shops var. |
| **onlineprinters.de** | Online matbaa, Avrupa çapında | 19 hreflang. Usercentrics çerez aracı. Trusted Shops ve Trustpilot birlikte. Kâğıt ve malzeme numune setleri. Online tasarım aracı (şablon, görsel yükleme, CMYK/HKS renk). Canlı sohbet, telefon ve e-posta. 137 WebP ile 72 lazy-load görsel. Doğal, toprak tonlu palet (#ded8ca, #284020). |
| **midocean.com** | Promosyon ürünleri toptancısı ve baskı, yalnızca B2B | Ana sayfada güçlü kapasite iddiası ("Over 16 million prints per month", her yıl 400'ü aşkın yeni ürün). "Become a customer", "Quick Order", "Create your own unique products". Görseller Contentful üzerinden WebP dönüşümüyle (?fm=webp) geliyor. Zayıf yanı: meta description şablon metin olarak kalmış ("Home description ..."). |
| **stanleystella.com** | Baskıya uygun organik tekstil, B2B toptan | Ülke ve dil seçimi tek bir açılır kutuda ("Save" ile). Hesap açma ve iş ortaklığı akışı ("Become a partner"). Sürdürülebilirlik raporu hero'nun hemen altında. "Engineered for superior decoration" ile ürünün baskıya uygunluğu öne çıkarılıyor. Aeonik yazı tipi, gri tonlar. |

---

## 2. Kategori bazında karşılaştırma

### 2.1 Renk
- **HijyenLab'ın güçlü olduğu yer:** Lacivert #0b2286, açık mavi #c9f0ff ve vurgu #a8420c üçlüsü hijyen ve güven duygusuna uygun. Rakiplerin çoğundan daha karakterli. USM, Stanley/Stella ve Prodir ağırlıkla siyah, beyaz ve gride yaslanıyor.
- **Geride kaldığı yer:** BoxUp (#F15A29) ve Flyeralarm (#e6001e) vurgu rengini yalnızca çağrı düğmelerinde kullanıyor, bu yüzden göz doğrudan butona gidiyor. HijyenLab'da birincil eylem için bu kadar tutarlı bir renk kuralı yok. "Fiyat alın", WhatsApp ve telefon butonları birbiriyle yarışıyor. Hem ve Prodir tek bir canlı mavi vurgu kullanıyor (#2326de, #201cfc).

### 2.2 Tasarım ve tipografi
- **HijyenLab'ın güçlü olduğu yer:** Blinker kendi sunucusunda barındırılıyor ve font-display:swap ile yükleniyor; bu doğru bir tercih. Başlık hiyerarşisi de net: tek H1, ardından ürünler için H2 ve H3.
- **Geride kaldığı yer:** Hem (HemSans), Flyeralarm (EuclidFA) ve Stanley/Stella (Aeonik) yazı tipini preload ile önden yüklüyor. HijyenLab'da Blinker için preload yok. Ayrıca canlı önizlemede H1'in ikinci satırı ("Logolu rulo ıslak havlu,") metin olarak birinciye yapışık okunuyor; bu ekran okuyucu ve arama motoru açısından düzeltilmeli.

### 2.3 Sayfa içindeki uygulama / yapılandırıcı
- **HijyenLab'ın güçlü olduğu yer:** Tasarım Atölyesi ana sayfanın içine gömülü ve sadece üç adım (ürün seç, logo yükle, fiyat al). Prodir ve USM yapılandırıcıyı ayrı bir alan adında açıyor, yani kullanıcı siteden çıkıyor. Logoyu yükleyemeyenler için WhatsApp alternatifi var; bu rakiplerin hiçbirinde yok.
- **Geride kaldığı yer:**
  - Prodir fiyatı ilk ekranda "starting from" olarak, adet aralıklarıyla gösteriyor. HijyenLab'da fiyat ancak atölyenin sonunda görünüyor.
  - Prodir'de oluşturulan görsel indirilebiliyor ve kaydedilebiliyor ("Download", "Login & Save"). Müşteri bunu kendi ekibine iletebiliyor; B2B'de satın alma kararı genelde birkaç kişiden geçtiği için bu çok değerli.
  - Prodir baskı alanını ölçüsü ve tekniğiyle birlikte gösteriyor (40×8 mm, tampon baskı, 6 renk). HijyenLab ambalajın baskı alanını ve flekso renk sayısını atölyede açıkça yazmıyor.
  - BoxUp üç giriş yolu sunuyor: online tasarım, hazır şablon, Canva/PDF. HijyenLab'da "logo yok" senaryosu sayfanın aşağısında ayrı bir bölüm olarak duruyor ("Logo şart değil").
  - Atölye ana sayfada 15. bölümde, yani çok aşağıda. Hero'daki "Logonuzla fiyat alın ↓" butonu oraya götürüyor ama atölyenin kendisi ilk ekrandan uzakta.

### 2.4 Bölüm sıralaması
- HijyenLab ana sayfasında 19 bölüm var. PackMojo 10 bölümle aynı mesajı veriyor: fayda → nasıl çalışır → ürün → kanıt → kapanış çağrısı. Mank ve Hem ana sayfayı kısa tutup derin içeriği alt sayfalara bırakıyor.
- **HijyenLab'ın güçlü olduğu yer:** Müşteri logo şeridi hemen hero'nun altında. Kitle sekmeleri (otel, kafe, kurum, şirket) var; Hem'in bireysel/profesyonel ayrımına ve Mank'in sektör yapısına benziyor ama daha zahmetsiz.
- **Geride kaldığı yer:** Kanıt ve fayda bölümleri (koku, oshibori, sıcak/soğuk servis, Pantone, baskısız ürün) atölyeden önce geliyor. Baskısız ürün iki kez geçiyor: 5. bölümde kısa tanıtım, 16. bölümde tam hâli. PackMojo'nun "How it works" 3 adım bloğu ikinci ekranda; HijyenLab'da süreç anlatımı ("Tasarımdan pakete") 13. sırada.

### 2.5 SEO
- **HijyenLab'ın güçlü olduğu yer:**
  - Title ve meta description anahtar kelime odaklı.
  - Ana sayfada FAQPage, ürün sayfasında Product, Brand ve FAQPage schema'sı var.
  - 11 dil hedefleniyor. Prodir 6, Mank 2 dilde.
  - Midocean'ın meta description'ı "Home description ..." diye kalmış; Hem ve Midocean'da hreflang hiç yok.
- **Geride kaldığı yer:**
  - Önizlemede hreflang etiketi yok. USM 18, Onlineprinters 19, Flyeralarm 14 hreflang kullanıyor (USM'de x-default da var). WordPress kurulumunda her dil için hreflang ve x-default mutlaka eklenmeli.
  - Ürün sayfası (logolu-islak-mendil) ana sayfayla birebir aynı title'ı taşıyor ("Logolu Islak Mendil, Rulo Islak Havlu Üreticisi | HijyenLab"). Bu bir yamyamlaşma riski (iki sayfa aynı aramada birbirine rakip olur).
  - Ana sayfada Organization/LocalBusiness ve AggregateRating schema'sı yok. Mank'te Organization, ContactPoint, SearchAction ve AggregateRating var.
  - BoxUp ürün sayfalarında BreadcrumbList ve Service kullanıyor.

### 2.6 Teknik
- **HijyenLab'ın güçlü olduğu yer:**
  - 118 WebP görsel ve 52 lazy-load. USM ve Mank hâlâ çoğunlukla JPG/PNG kullanıyor; Midocean'da lazy-load hiç yok.
  - Atölye iframe'i data-src ile ve kullanıcı istediğinde yükleniyor, yani sayfa açılışını yavaşlatmıyor.
  - Çerez bandı kategori bazında (Zorunlu, Analiz, Reklam) ve kendi kodu; Usercentrics veya iubenda gibi ağır bir üçüncü taraf script'i yok.
- **Geride kaldığı yer:**
  - Bazı ürün görselleri ve logo base64 olarak HTML'nin içine gömülü. Bu HTML'yi şişiriyor (241 KB) ve tarayıcının görseli önbelleğe almasını engelliyor.
  - Brandstar'da AVIF kullanımı gördüm ama o site A grubunda değil. A grubunda AVIF yok, WebP yeterli.
  - Flyeralarm kodundaki not önemli bir ders: çerez bandı ilk ziyarette LCP öğesi olabiliyor. HijyenLab bandı hafif tutmalı ve görsel değil metin olarak bırakmalı.

### 2.7 Görsel dil
- **HijyenLab'ın güçlü olduğu yer:** Gerçek ürün ve ambalaj fotoğrafları, kullanım adımı görselleri (ısıtıcı 70-80°C, buzdolabı +4°C). Sektördeki çoğu siteden daha somut.
- **Geride kaldığı yer:**
  - USM ve Stanley/Stella ürünü bağlamında, tutarlı ışık ve arka planla, yaşam tarzı fotoğrafı olarak gösteriyor. HijyenLab'da otel masası veya restoran servisi sahnesi az.
  - PackMojo müşteri markalarının gerçek ambalajlarını vitrin kartlarıyla gösteriyor. HijyenLab'da referans logoları var ama "bu otelin havlusu böyle oldu" türünden önce/sonra ya da gerçek ürün örneği yok.
  - Prodir aynı ürünü ön, yan ve arka açıdan gösteriyor. HijyenLab'ın atölye çıktısı tek açıda kalıyor.

### 2.8 Güven öğeleri ve çağrı düğmeleri
- **HijyenLab'ın güçlü olduğu yer:**
  - Çok güçlü bir referans listesi (Sheraton, Swissôtel, Rixos, Mövenpick, kamu kurumları).
  - Dört ISO belgesi, GMP, CE, IFRA.
  - 25 ihracat ülkesi.
  - Somut süreler: logo görseli 2 saatte, üretim yaklaşık 25 gün.
  - Ücretsiz numune.
  
  Bu kadar zengin bir set Hem, USM ve Stanley/Stella'da yok.
- **Geride kaldığı yer:**
  - Bağımsız müşteri puanı yok. Mank'te ProvenExpert 4,91/5 (13.901 değerlendirme), Onlineprinters ve Flyeralarm'da Trusted Shops, Onlineprinters'ta ayrıca Trustpilot var.
  - Yazılı müşteri yorumu yok; PackMojo'da 3 isimli yorum var.
  - Kapasite iddiası rakamla verilmiyor; Midocean "ayda 16 milyon baskı" diyor.
  - Çağrı düğmeleri çok fazla ve dağınık: sayfada 15'i aşkın farklı metin var. PackMojo'da yalnızca iki tane var: "Explore products" ve "Get a sample kit".
  - BoxUp'taki gibi yazılı bir ürün garantisi yok.

---

## 3. Uygulanabilir en önemli 10 öneri (önem sırasıyla)

1. **WordPress'te 11 dil için hreflang ve x-default ekleyin; her dilin kendi canonical'ı olsun.** Önizlemede hiç hreflang yok, oysa çok dillilik HijyenLab'ın en büyük avantajı. Ülke varyantları da düşünülmeli (de-AT, fr-BE, ar-QA gibi). İlham: usm.com (18 hreflang ve x-default), onlineprinters.de (19), flyeralarm.com (14).

2. **Ürün sayfası title'larını ana sayfadan ayırın.** Örnek: "Logolu Islak Mendil – Otel ve Restoranlar İçin | HijyenLab". Ayrıca BreadcrumbList schema'sı ekleyin. İlham: boxup.com (her ürün sayfasında özgün title, BreadcrumbList ve Service).

3. **Atölyenin girişinde fiyat aralığını önceden gösterin.** Örnek: "10.000 adetten itibaren birim fiyat ≈ X". Atölyenin içine adet aralığı seçici koyun. Fiyatın en sonda çıkması B2B alıcıyı yolda kaybettiriyor. İlham: prodir.com (yapılandırıcı açılışında "starting from" fiyatı ve 500'den 100.000'in üstüne kadar adet aralıkları).

4. **Atölye çıktısını indirilebilir ve paylaşılabilir yapın.** PDF/PNG indirme ya da "bağlantıyı satın alma ekibine gönder" seçeneği olsun. Otelde kararı genelde satın alma, pazarlama ve müdür birlikte veriyor. Ambalajın ön ve arka görünümünü ekleyin. İlham: prodir.com ("Download" yüksek/düşük çözünürlük, "Login & Save", ön/yan/arka önizleme).

5. **Atölyeyi sayfada yukarı taşıyın ve ana sayfayı kısaltın.** Önerilen sıra: Hero → referans logoları → 3 adımda nasıl çalışır → Tasarım Atölyesi → ürünler → belgeler ve ihracat → numune → SSS → iletişim. Koku, Pantone ve sıcak/soğuk servis gibi bölümler ürün sayfalarına taşınabilir. Baskısız ürün tek bölümde birleşsin. İlham: packmojo.com (10 bölüm; "How it works" ikinci ekranda).

6. **Bağımsız bir müşteri puanı ve isimli müşteri yorumları ekleyin.** Google İşletme puanı gibi bir kaynağı AggregateRating schema'sıyla bağlayın, otel ve restoran yöneticilerinden 3 kısa yorum koyun. Referans logoları var ama sosyal kanıt eksik. İlham: mank.de (ProvenExpert 4,91/5 ve AggregateRating schema), packmojo.com (3 isimli yorum), onlineprinters.de (Trusted Shops ve Trustpilot).

7. **Çağrı düğmelerini sadeleştirin ve tek bir vurgu rengi kuralı koyun.** Birincil eylem "Logonuzla fiyat alın" her zaman koyu turuncu #a8420c olsun. İkincil eylem "Ücretsiz numune" lacivert çerçeveli olsun. WhatsApp ve telefon sabit küçük ikonlarda dursun. 15'i aşkın farklı buton metnini 3-4'e indirin. İlham: boxup.com (#F15A29 yalnızca butonlarda), packmojo.com (yalnızca iki ana buton).

8. **Atölyede baskı alanını ve teknik sınırları gösterin.** Örnek: "Ön yüz baskı alanı 60×40 mm, flekso, en fazla 4 renk". Ayrıca "logom yok" kullanıcısı için hazır şablon seçeneğini atölyenin içine alın. İlham: prodir.com (baskı alanları ölçü, teknik ve renk sayısıyla), boxup.com ("Design Online / Choose Template / Canva or PDF" üçlü giriş).

9. **Ana sayfaya Organization (ve ContactPoint) schema'sı ekleyin; base64 görselleri ayrı WebP dosyalarına çıkarın.** Blinker 600 ve 700 ağırlıklarını preload ile önden yükleyin. HTML 241 KB, gömülü görseller önbelleğe alınamıyor. Çerez bandını metin tabanlı ve hafif tutun. İlham: mank.de (Organization, ContactPoint ve SearchAction schema'sı), hem.com ve flyeralarm.com (woff2 yazı tipi preload; Flyeralarm'ın çerez bandının LCP olduğuna dair kod notu).

10. **Kapasiteyi rakamla gösterin, gerçek müşteri ambalajlarını vitrin kartlarında sunun ve kurumsal alıcı için ayrı bir yol açın.** Örnek rakam: "Yılda X milyon adet, 25 ülkeye ihracat". Vitrine otel logolu havlu ambalajı ve servis sahnesi gibi gerçek örnekler koyun. Kurumsal alıcı yolu olarak "Toplu ve tekrar sipariş" alanı açın: tekrar siparişte ambalajın hazır saklanması ve müşteri temsilcisi. İlham: midocean.com ("Over 16 million prints per month", "Quick Order", "Become a customer"), packmojo.com (müşteri marka vitrinleri), hem.com (Hem Pro: müşteri temsilcisi, anlık stok ve teslim süresi).

---

## 4. İncelenen 10 alan adı

- prodir.com
- mank.de
- packmojo.com
- boxup.com
- usm.com
- hem.com
- flyeralarm.com
- onlineprinters.de
- midocean.com
- stanleystella.com