# Boğaziçi Büyüme · 5. tur denetim (18 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/bogazici/` (raporda yalnız dosya adı yazılı). Ölçümler Playwright ile, tarayıcı dili tr-TR (aksi yazılmadıkça), çerez paneli kapatılarak yapıldı.

## Kimiz
- İstanbul merkezli web ajansı. Uzmanlığımız: Türkiye pazarında dönüşüm (ziyaretçiyi talebe çevirme), WhatsApp ile satış ve yerel arama (Google'da "İstanbul", "toptan" gibi yerel aramalarda görünme).
- Bu turda baktıklarımız: TR ana sayfa (390, 360, 768, 1280 px), TR ürün sayfaları (rulo, katlı, mendil, oshibori, sıcak-soğuk, ısıtıcı), 22 TR blog sayfası, EN/DE/AR ana sayfa (telefon), 210 yabancı blog sayfasının kaynağı, iletişim formu, atölye kutusu (yalnız ana siteden görünen kısmı), teslim paketindeki `sayfalar.json`, başlık kodu (`hijyenlab-baslik-kodu.html`) ve `WEBMASTER_TALIMATI.txt`.

## O gün ne demiştik
- 9 Aralık (2. tur) puanımız: **8,2 / 10**. 24 bulgu yazmıştık; en önemli üçü satış akışındaki kopukluklardı:
  - 01: Ürün sayfalarındaki WhatsApp mesajı ürünü söylemiyor ("Merhaba, bilgi almak istiyorum.").
  - 02: Blog yazılarında WhatsApp bağlantısı ve alttaki sabit şerit yok.
  - 03: Ürün sayfasındaki "Logonuzla fiyat alın" düğmesi ürünü atölyeye taşımıyor.
- Orta önemdekiler: paylaşım görseli yok (04), sayısal kanıt yok (05), H1'de "En iyilerin tercihi" (06), masaüstü üst menüde yeşil "Hemen Ara" (07), tablette ürün ilk ekranı fotoğrafla dolu (08), Arapçada "70–80°C" bölünüyor (09), Google Fonts bekletmesi (10), atölyede yükleme düğmesi aşağıda (11), LinkedIn yok (12), adres Haritalar'a bağlı değil (13).
- 12 Aralık uzmanlık masalarında (özellikle 3. Satış masası) bizim de katıldığımız ortak görüş: numune düğmesi numuneye özel yola gitsin, WhatsApp talebinin hangi reklamdan geldiği bilinsin, Google İşletme Profili açılsın.

## Bugün ne gördük (eski bulgu tablosu)

| # | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | Ürün sayfası WhatsApp mesajı ürünü söylemiyor | **Kısmen** | Rulo, katlı, mendil, oshibori, sıcak-soğuk sayfalarında mesaj ürünlü: "Merhaba, fiyat almak istiyorum: Logolu rulo ıslak havlu" (`sayfa/rulo-islak-havlu/`), EN "Hello, I would like a price quote: Custom-printed roll wet towels". **Isıtıcı sayfası 11 dilde hâlâ genel**: `sayfa/islak-havlu-isiticisi/` → "Merhaba, bilgi almak istiyorum.", `de/heisstuchwaermer/` → "Guten Tag, ich hätte gerne weitere Informationen.", `ar/hot-towel-warmer/` aynı. |
| 02 | Blogda WhatsApp ve alt şerit yok | **Düzeldi** | 22 TR blog sayfasının hepsinde 2 tıklanabilir wa.me bağlantısı + `hl-serit` (alt şerit) var; yabancı dillerde 210/210 blog sayfasında wa.me var. Mesaj konuya özel: "Merhaba, bilgi almak istiyorum: Logolu ıslak havlu: en az sipariş, fiyatı etkileyenler ve üretim süresi". Telefonda şerit 600 px kaydırınca açılıyor (ölçüm). |
| 03 | "Fiyat al" ürünü atölyeye taşımıyor | **Düzeldi** | Rulo `?urun=BM12`, katlı `?urun=BM545`, mendil `?urun=BM21`, oshibori `?urun=OSHIBORI`, ısıtıcı `?urun=BM41`; numune düğmesi `?numune=1&urun=…` ile atölye numune formunu açıyor. |
| 04 | Ürün/blog sayfalarına paylaşım görseli atanmamış | **Düzeldi** | `sayfalar.json`: 319 kaydın 319'unda `paylasim` dolu (ana 11, ürün 66, blog listesi 11, yazı 231). |
| 05 | Sayısal kanıt ve müşteri sözü yok | **Kapsam dışı (kullanıcı kararı)** | Rakam şeridi olmayacak; müşteri sözleri seçilmedi (KARARLAR.md). |
| 06 | H1 "En iyilerin tercihi" | **Düzeldi** | TR H1: "Logolu ıslak havlu, ıslak mendil ve oshibori üreticisi" (`tr-ana-390.png`). |
| 07 | Masaüstü üstte yeşil "Hemen Ara" | **Düzeldi** | 1280 px üst menüde "Hemen Ara" kobalt `rgb(22,56,196)`, yanında "Fiyat alın" petrol `rgb(0,124,145)` (`tr-ana-1280.png`, `tr-rulo1280.png`). Kullanıcı kararıyla uyumlu. |
| 08 | Tablette ürün ilk ekranı fotoğrafla dolu, düğme yok | **Duruyor** | 768×1024 `sayfa/oshibori/`: ilk ekranda fotoğraf ~690 px, başlık 885. pikselde; ilk ekranda tıklanabilir hiçbir düğme yok (ölçüm listesi boş) (`tr-oshibori-768.png`). |
| 09 | Arapçada "70–80°C" bölünüyor | **Düzeldi** | AR ana sayfada aralık artık 14 px metin içinde, tek satır (yükseklik 16 px); büyük rakam yok (`ar-ana-390-sicaklik.png`). |
| 10 | Google Fonts bekletmesi | **Düzeldi** | Sayfalarda `fonts.googleapis` 0 kez; Blinker siteden yükleniyor ve 3 dosya `preload` ile önceden çağrılıyor. |
| 11 | Atölyede yükleme düğmesi ilk ekranın altında | **Düzeldi** | Ana sayfada "Logonuzla fiyat alın"a basınca atölye kutusu açılıyor; "Logo veya görsel yükle" ilk ekranda, ~430. pikselde (`tr-ana-390-atolye-kutusu.png`). |
| 12 | LinkedIn bağlantısı yok | **Duruyor** | Başlık kodundaki şema `sameAs`: yalnız instagram.com/hijyenlab ve x.com/hijyenlab; sayfalarda linkedin.com bağlantısı yok. LinkedIn ölçümü yayın sonrasına planlı. |
| 13 | Adres Haritalar'a bağlı değil, İşletme Profili yok | **Duruyor (yayın sonrasına planlı)** | Alt bilgide "Esentepe Mah. … 34394 Şişli / İstanbul" düz metin; TR ana sayfada "maps" 0 kez. İşletme Profili KARARLAR.md'de yayın sonrası ilk ay (35). |
| 14 | Görseller gösterildiğinden büyük | **Kısmen** | TR ana sayfada 52 görselin 9'unda `srcset` (boyuta göre görsel seçimi) var. |
| 15 | İngilizce tarayıcıda dil şeridi + çerez paneli ilk ekranı kaplıyor | **Düzeldi** | en-US tarayıcıyla TR ana sayfa: WhatsApp/Arayın düğmeleri 547–619. pikselde, çerez paneli 768'den başlıyor; dil şeridi yok (`tr-ana-390-entarayici.png`). |
| 16 | Blog görselleri tekrar ediyor | **Düzeldi** | TR blog listesinde 22 görselin yalnız 2'si iki kez kullanılıyor; "kolonyalı mendil" ve "logo dosyası" yazılarında 2'şer görsel var. |
| 17 | Pantone yıl yazılarında kontrast 3,08:1 | **Düzeldi** | `.yr-m b` rengi artık `rgb(95,107,118)` (#5f6b76, beyaz üstünde 4,5:1 üstü). |
| 18 | Küçük dokunma alanları | **Düzeldi** | TR ana sayfada (390 px) 24 px altında bağlantı/düğme/onay kutusu: 0. Blog içerik yolu "Ana sayfa" 57×33, "Blog" 26×33 (eski 16 px). |
| 19 | Açıklama/başlık uzunlukları | **Kısmen** | 160 karakteri aşan açıklama: 0. Ama 60 karakteri aşan 4 yeni başlık: `/ru/oshibori/` 64, `/bg/oshibori/` 65, `/ru/blog/chto-takoe-oshibori/` 67, `/el/blog/ti-einai-to-oshibori/` 67 (oshibori yazım düzeltmesiyle uzamış). |
| 20 | "ve Oshibori" büyük harf | **Düzeldi** | TR ana sayfa açıklaması "…ıslak mendil ve oshibori." |
| 21 | Arapçada Oshibori iki yazım | **Duruyor** | AR ana sayfa metninde 7 kez Latin "Oshibori", menüde Arapça "أوشيبوري"; AR blog H1 "ما هو Oshibori؟". |
| 22 | Atölye farklı yazı tipi / ağır açılış | **Kapsam dışı** | Atölye içi başka ekibin işi. |
| 23 | Önizlemede İtalyanca sekme başlığı İngilizce | **Düzeldi** | `ana-sayfa/it/` başlığı "Salviette rinfrescanti con logo – produttore \| HijyenLab". |
| 24 | WhatsApp olayında ürün ayrışmıyor | **Kısmen** | Olay `bolum`, `dil`, `metin` parametreleriyle gidiyor; ayrı `urun` parametresi yok ama mesaj artık ürünlü ve sayfa adresi GA4'te ayrışıyor. Ayrıca reklam kaynak kodu eklendi: `?utm_source=instagram&utm_campaign=osh12` ile gelince mesaj "Merhaba, bilgi almak istiyorum. (#IG-OSH12)" oluyor (test edildi). |

## Yeni bulgular

1. **Telefonda ürün sayfalarının ilk ekranında WhatsApp ve telefon yok** · önem: **yüksek**
   - Sayfa: `sayfa/rulo-islak-havlu/` (390×844), `sayfa/oshibori/` (360×740); diğer ürün sayfaları aynı kalıpta.
   - Kanıt: İlk ekranda yalnız "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" var (`tr-rulo-390.png`). Alt şerit (Arayın + WhatsApp) sayfa açılışında ekranın altında gizli (`transform: translateY(84px)`), ancak 390 px'te **900 px**, 360 px'te **800 px** kaydırınca görünüyor (ölçüm). Üst menüde yalnız ☰ var.
   - Neden önemli: Google'dan gelen Türk ziyaretçinin çoğu doğrudan ürün sayfasına iner. Kararımız "WhatsApp ve telefon birinci kanal"; ana sayfada bu doğru kurulmuş (ilk ekranda 72 px yüksek yeşil WhatsApp ve telefon kartı), ürün sayfasında kurulmamış.
   - Öneri: Telefonda alt şerit ürün ve blog sayfalarında açılıştan itibaren görünsün; ya da ürün sayfası ilk ekranında iki düğmenin altına ana sayfadakine benzer ince "WhatsApp · Arayın" satırı eklensin. Mesajlar zaten ürünlü olduğu için tek değişiklik görünürlük.

2. **Tablet ve masaüstünde ürün/blog sayfalarında WhatsApp, lacivert "Hızlı iletişim" baloncuğunun arkasında** · önem: **orta**
   - Sayfa: `sayfa/oshibori/` 768×1024 ve 1280×800; `sayfa/rulo-islak-havlu/` 820×1180.
   - Kanıt: 600 px'in üstünde alt şeridin içindeki WhatsApp/Arayın bağlantıları 0×0 boyutta; yerine sağ altta lacivert bir sohbet baloncuğu (`aria-label="Hızlı iletişim"`) çıkıyor. WhatsApp'a ulaşmak için iki dokunuş gerekiyor (baloncuk → yeşil WhatsApp) (`tr-osh768-kaydir1600.png`, `tr-osh768-baloncuk-acik.png`). Tablette üst menüde de yalnız ☰ var; 768 px'te ilk ekranda hiçbir düğme yok (bkz. eski 08).
   - Öneri: Baloncuğu yeşil WhatsApp simgesiyle gösterin (tek dokunuşla WhatsApp, uzun basınca/yanındaki küçük düğmeyle telefon) ya da 600–1023 px arasında telefondaki iki düğmeli şeridi kullanın. Renk kuralıyla da uyumlu olur (WhatsApp yeşil).

3. **Isıtıcı sayfası WhatsApp mesajı 11 dilde ürünü söylemiyor** · önem: **orta**
   - Sayfa: `sayfa/islak-havlu-isiticisi/`, `en/hot-towel-warmer/`, `de/heisstuchwaermer/`, `ar/hot-towel-warmer/` (ve diğer diller).
   - Kanıt: Sayfadaki iki wa.me bağlantısı da "Merhaba, bilgi almak istiyorum." Diğer 5 ürün sayfasında ürün adı var. 9 Aralık'ta bu sayfada BM41'e özel ikinci bir mesaj vardı; bugün yok. Sayfada "%10 indirim" cümlesi var ama mesaj bunu taşımıyor.
   - Öneri: "Merhaba, ıslak havlu ısıtıcısı (BM41) için bilgi almak istiyorum." ve 10 dil karşılığı. (Eski 01'in kalan parçası.)

4. **Türkçe ürün ve blog sayfalarında yerel arama kelimeleri yok** · önem: **düşük**
   - Kanıt: 6 TR ürün + 22 TR blog sayfasının görünen metninde "İstanbul" 0, "toptan" 0 kez (ana sayfada 8 ve 8 kez). `sayfalar.json`'daki 29 TR başlık/açıklamada "toptan" ve "istanbul" 0 kez.
   - Öneri: Her TR ürün sayfasının "Nasıl sipariş verilir / teslim" bölümüne bir cümle: "İstanbul'daki üretimimizden Türkiye'nin her iline toptan gönderim." Başlık değişmeden metinde geçmesi yeter.

5. **Rus, Bulgar ve Yunan oshibori başlıkları 60 karakteri aştı** · önem: **düşük**
   - Kanıt: yukarıdaki tablo, satır 19 (64–67 karakter). Google sonuçta kesebilir; marka eki "| HijyenLab" görünmez.
   - Öneri: Parantez içindeki Latin "(oshibori)" başlıktan çıkarılıp açıklamaya taşınsın.

## Güçlü yönler
- **Ana sayfa ilk ekranı Türkiye için örnek düzeyde:** 360 ve 390 px'te yeşil WhatsApp kartı (158–173×72 px) ve telefon kartı yan yana, altında petrol "Logonuzla fiyat alın" ve numune; yatay taşma yok (scrollWidth = ekran genişliği) (`tr-ana-360.png`, `tr-ana-390.png`).
- **WhatsApp mesajları bağlama göre:** ürün, blog konusu, atölye logosu, tekrar sipariş ayrı mesajlarla açılıyor; 232 blog sayfasının tamamında WhatsApp var.
- **Reklam kaynak kodu** (Instagram/Google/Facebook'tan gelen talebin mesajına #IG-OSH12 gibi kod) çerezsiz kurulmuş; Türkiye'de WhatsApp satışının en büyük ölçüm boşluğunu kapatıyor.
- **Form çalışıyor:** ad + telefon zorunlu, otomatik doldurma (autocomplete) alanları doğru, onay kutusu 24 px; gönderince WhatsApp açılıyor.
- **Ürün → atölye geçişi kesintisiz:** fiyat ve numune düğmeleri ürünü seçili getiriyor.
- **Hız tarafı:** yazı tipi siteden ve önceden yükleniyor; dokunma alanı hatası kalmadı.
- **Webmaster talimatı ölçümü düşünmüş:** eski Google Ads dönüşümlerinin yeni olaylara (hl_whatsapp, hl_numune, hl_form, hl_telefon, hl_atolye_talep) bağlanması adım adım yazılı (`WEBMASTER_TALIMATI.txt` satır 105–110, 243–251).

## Puan: o gün → bugün
- **8,2 → 8,9 / 10**
- Neden yükseldi: O gün puanı kıran üç yüksek bulgudan ikisi tamamen (blogda WhatsApp, ürünü atölyeye taşıma), biri büyük ölçüde (ürünlü mesaj) kapandı; H1, yazı tipi, paylaşım görselleri, dokunma alanları, Arapça sıcaklık satırı düzeldi; reklam kaynak kodu eklendi.
- Neden 9'un üstüne çıkmadı: Ürün sayfaları Google'dan gelen ziyaretçinin ilk indiği yer; orada telefonda WhatsApp/telefon ilk ekranda yok (800–900 px kaydırma gerekiyor), tablette ise iki dokunuşluk lacivert baloncukta. Isıtıcı mesajı genel kaldı; yerel arama (İşletme Profili, harita, "İstanbul/toptan") hâlâ ana sayfaya sıkışık.

## Tek cümlelik görüş
Ana sayfa ve blog artık Türkiye'de WhatsApp'la satış için rakiplerinin önünde; son adım, ürün sayfalarında da WhatsApp ve telefonu telefonda ilk ekrandan, tablette tek dokunuşla göstermek.
