# Maison Pixel · 5. tur yeniden denetim (18 Aralık 2026)

## Kimiz
- **Maison Pixel (Paris):** marka tasarımı ve görsel hikâye anlatımı yapan ajans. Bu sitede Fransızca (fr) ve İtalyanca (it) sayfalara, marka görünümüne ve paylaşım görsellerine bakıyoruz.
- **Önceki denetimlerimiz:** 8–9 Aralık firma raporu (2. tur, puan 7,8) ve 12 Aralık tasarım-görsel uzmanlık masası (4. tur, karar "şartlı evet").
- **Bugün neye baktık:**
  - Sitenin yerel kopyası (önizleme ile aynı), Playwright ile 390 ve 360 px (telefon), 820 px (tablet), 1366 px (masaüstü).
  - Sayfalar: fr ve it ana sayfa; fr rulo ürün sayfası; it rulo ve it oshibori ürün sayfası; fr blog listesi; fr blog yazısı "fichier-logo-lingettes-personnalisees".
  - Teslim paketi: `HijyenLab_Webmaster_Paketi.zip` (içindeki `hijyenlab-kurulum.zip` → `veri/sayfalar.json`, `veri/hijyenlab-baslik-kodu.html`), `teslim/paylasim/` (306 paylaşım görseli), `teslim/blog-diller/`.
- **Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/maison/` (aşağıda yalnız dosya adı yazıldı).
- Kullanıcının kesin kararlarını (petrol ana düğme, mevcut mockupların aynen kullanılması, mesai saati yazılmaması, fiyat yok vb.) sorun saymadık.

## O gün ne demiştik
- **Puan: 7,8 / 10.** "Sektörün çok üstünde, ama lüks marka gözüyle son cila eksik."
- En önemli bulgularımız:
  - (01) fr rulo sayfası baştan sona eğik yazı, ölçü seçici bozuk (kapatılmamış `<em>` etiketi). **yüksek**
  - (02) Baskısız ürünler bölümünde fr/it ürün adları çizginin altında kalıyor. **yüksek**
  - (03) "70–80 °C" telefonda ikiye bölünüyor.
  - (04) Türkçeden birebir çevrilmiş marka cümleleri ("Précieux même après usage", "saines et hygiéniques"), "grands hôtels" tekrarı.
  - (05) Özel koku: ana sayfa 2 palet, oshibori sayfası 1 palet.
  - (06–07) fr sayfa başlığı ile metin uyumsuz; ürün/blog başlıkları için yedek sistem yok.
  - (08–10) Yabancı dillerde İngilizce paylaşım görseli; LinkedIn yok; blogda paylaşma düğmesi yok.
  - (11–12) Açılış sekmelerinde ve Pantone yıl yazılarında düşük kontrast.
  - (14) Atölyeden dönüş bağlantısı Türkçe sayfaya gidiyor.
  - (15–20) Blog görsel tekrarı, emoji simgeler, otomatik heceleme, "yukarı çık" düğmesi metne biniyor, küçük dokunma alanları.
  - (21) Yabancı dillerde güven cümlesi "Türkiye'nin kurumları" üzerine kurulu.
  - (25–26) Gerçek kullanım fotoğrafı az; "geri dönüştürülebilir" iddiası açıklamasız.
- 12 Aralık masasından bizim alanımızı ilgilendirenler: yabancı bloglarda Türkçe yazılı paket görseli, ürün kartlarında paketlerin çok küçük kalması, blog kartlarında düzensiz görsel boyları, "Tasarımdan pakete" 3. ve 4. adımda aynı görsel, renk kalabalığı (rozetler).

## Bugün ne gördük (eski bulgu tablosu)

| No | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | fr rulo sayfası eğik, ölçü seçici bozuk | **Düzeldi** | `sayfa/fr/serviettes-humides-rouleau/`: `<em>` 4 açılış / 4 kapanış; seçici dört ayrı kutu (`25×25 cm · 25×30 le plus demandé · 30×30 cm · 30×35 cm`). Eğik yazılı öğe sayısı 0. Ekran: `parca-fr-rulo-d-tam-0.png` |
| 02 | Baskısız bölümünde ad kırpılıyor | **Düzeldi** | Bölüm tek kutuya dönmüş ("Pas besoin de logo : …"), kart başlığı yok. Ekran: `parca-fr-ana-d-tam-1.png`, `parca-fr-ana-m-tam-1.png` |
| 03 | "70–80 °C" telefonda bölünüyor | **Düzeldi** | Ana sayfada sayı artık cümle içinde ("environ 70–80 °C"), 390 px'te tek satır. Ekran: `parca-fr-ana-m-tam-1.png` |
| 04 | Birebir çeviri marka cümleleri | **Kısmen** | "saines et hygiéniques" kalktı; "grands hôtels" 3 → 1 kez. Ama "Précieux même après usage" (fr) ve "Preziosa anche dopo l'uso" (it) duruyor: `ana-sayfa/fr/index.html` ve `ana-sayfa/it/index.html`'de 1'er kez. Ekran: `iso-fr-390.png` |
| 05 | Özel koku palet çelişkisi | **Düzeldi** | Ana sayfada artık rakam yok ("un parfum propre à votre marque est aussi possible"). Her ürün sayfası kendi kuralını yazıyor (rulo "à partir de 2 palettes", oshibori "à partir d'1 palette"); "tüm ürünler" iddiası kalmadı |
| 06 | fr başlık–metin uyumsuz | **Düzeldi** | H1 "Fabricant de serviettes humides, lingettes et oshibori à votre logo"; metinde "lingette" 12, "serviette" 36 kez; başlık "Lingettes rafraîchissantes avec logo – fabricant" |
| 07 | Ürün/blog başlıkları için yedek yok | **Düzeldi** | Eklentinin `veri/sayfalar.json`'unda 319 kaydın hepsinde `seo_baslik` ve `seo_aciklama` dolu (ör. fr oshibori "Serviettes oshibori personnalisées · 100 % coton \| HijyenLab") |
| 08 | Yabancı dillerde İngilizce paylaşım görseli | **Düzeldi** (yeni bir sorunla, bkz. Y1) | `teslim/paylasim/`: 11 dilde ana görsel + 6 ürün + 21 blog görseli; `sayfalar.json`'da 319 kaydın 319'unda `paylasim` dolu. Ekran: `paylasim-ornekleri.png` |
| 09 | LinkedIn yok | **Kısmen** | Sitede ve `hijyenlab-baslik-kodu.html` sameAs'te hâlâ yalnız Instagram ve X. Ama `WEBMASTER_TALIMATI.txt` 302. satır sayfa açılınca alt bilgiye ekleme yolunu yazıyor; KARARLAR'da LinkedIn ölçümü yayından sonraki ilk aya alınmış |
| 10 | Blogda paylaşma düğmesi yok | **Duruyor** | `sayfa/fr/blog/oshibori-definition/`: wa.me paylaşım veya LinkedIn paylaşım bağlantısı 0 |
| 11 | Açılış sekmelerinde düşük kontrast | **Düzeldi** | Sekmeler kalktı; yerine koyu zeminli tek etiket ("Dans les hôtels"). Ekran: `fr-ana-d-ilk.png` |
| 12 | Pantone yıl yazıları soluk | **Düzeldi** | Yıl rengi #8a949e → rgb(95,107,118) = #5f6b76; beyaz zeminde yaklaşık 5,3:1 (gereken 4,5:1) |
| 13 | Atölyenin görsel kimliği farklı | **Kapsam dışı** (atölye içi) / ana siteden görünen kutu **Düzeldi** | Ana sayfadaki atölye kutusu site yazı tipi ve renkleriyle, üç adımlı canlanan kapakla geliyor (fr: "Choisissez le produit → Importez votre logo → Voyez votre prix"). Ekran: `atolye-fr-1366-10000.png` |
| 14 | Atölyeden dönüş Türkçe sayfaya | **Düzeldi** | Ana sayfa bağlantısına `&geri=<sayfa adresi>` ekleniyor (fr ana sayfadaki "ATÖLYE GERİ DÖN" betiği); doğrudan gelişte dil başına `/<dil>/` kullanılıyor |
| 15 | Blog görselleri tekrarlanıyor | **Kısmen** | fr blog listesinde 21 kartta artık yalnız 2 görsel 2'şer kez (spada-oshibori, fr-lingette-7x12); eskiden 5 görsel 2–3 kez |
| 16 | Aynı yayın tarihi, "mer" bağlantısı | **Kısmen** | Bağlantı düzeldi ("fruits de mer et les restaurants asiatiques" tamamı). 21 fr yazıda `datePublished` hâlâ 2026-12-06 (WordPress'te yayın günü yazılacağı için düşük) |
| 17 | Emoji simgeler | **Düzeldi** | fr/it 14 ürün ve blog sayfasında emoji yok (yalnız menü ☰); "Pour qui ?" kartlarında çizgi simgeler. Ekran: `parca-fr-rulo-d-tam-2.png` |
| 18 | Otomatik heceleme | **Kısmen** | Ana sayfada heceleme yok; düğme ve tablo düzeldi ("Mandarine de Bodrum" tek parça). Ürün sayfasındaki "Sachets à l'échelle réelle" kutusunda hâlâ `hyphens:auto`: "lin-gette 16×18 cm" bölünüyor. Ekran: `parca-fr-rulo-d-tam-2.png` |
| 19 | "Yukarı çık" düğmesi metne biniyor | **Düzeldi** | Telefonda kaydırınca yalnız alt şerit (390×70 px, WhatsApp + E-mail) sabit; yukarı çık düğmesi telefonda yok |
| 20 | Küçük dokunma alanları | **Kısmen** | "Détails →/Devis →" sorunu kalktı. fr ana sayfada 3 bağlantı hâlâ 24 px'ten kısa: "Comment servir →" 18, "Parfums disponibles →" 18, "ou demandez-les par e-mail" 19 px (it'de de aynı üç bağlantı) |
| 21 | Güven cümlesi Türkiye'ye dayalı; cevap dili yok | **Kısmen** | "choisi par … de Turquie" ve it karşılığı kalktı (Turquie/Turchia yalnız gizlilik metninde). Cevap dili hâlâ yazmıyor (mesai saati kullanıcı kararıyla yazılmıyor, bu kısmı saymadık) |
| 22 | Görsel boyutu, satır içi CSS | **Kısmen** | Satır içi stil 23 blok / 100 KB → 7 blok / 9,6 KB. srcset 52 görselin 12'sinde |
| 23 | Önizleme teslimden farklı | **Kapsam dışı** | Önizlemeye özgü |
| 24 | Arapçada "Oshibori" yazımı | **Kapsam dışı** | 12 Aralık masasında kural gereği Latin yazımla bırakıldı |
| 25 | Gerçek kullanım fotoğrafı az | **Kapsam dışı** (kullanıcı kararı) | Mevcut görseller ve mockuplar olduğu gibi kullanılıyor; fotoğraf çekimi KARARLAR'da yayın sonrası ilk aya alınmış |
| 26 | "Recyclable" açıklamasız | **Kısmen** | Artık "OPP mono-matériau, emballage individuel" ve ISO 14001 ile açıklanıyor. Ama cümle "Le sachet comme la serviette qu'il contient sont recyclables" diyor; kullanılmış ıslak havlunun geri dönüşümü Avrupalı alıcıya hâlâ inandırıcı gelmeyebilir |
| 27 | Telefon alanında uluslararası örnek yok | **Düzeldi** | Yabancı dil formunda "Pays *" alanı var, telefon "(facultatif)" |
| M-1 | (12.12 masası) Yabancı bloglarda Türkçe yazılı paket görseli | **Kısmen** | Liste kapağındaki ilk kart artık fr ("Serviette humide · Blanc/Coloré"). Ama başka üç Türkçe yazılı görsel duruyor, bkz. Y1 |
| M-2 | (12.12) Ürün kartlarında paketler çok küçük | **Duruyor** | fr ana sayfa 1366 px: kart 215×542 px, paket görseli 193×79 px (kart yüksekliğinin %15'i); "Blanc/Coloré" yazısı görselin içinde ve çok küçük. Ekran: `parca-fr-ana-d-tam-1.png` |
| M-3 | (12.12) Blog kartlarında düzensiz görsel boyu | **Duruyor** | fr blog 1366 px: görsel yükseklikleri 186 (11 kart), 210 (7), 202, 312, 396 px. Ekran: `parca-fr-blog-d-tam-0.png` |
| M-4 | (12.12) "Tasarımdan pakete" 3. ve 4. adımda aynı görsel | **Duruyor** | "Votre emballage est imprimé" ve "Emballé et expédié" aynı mavi paket. Ekran: `parca-fr-ana-d-tam-4.png` |
| M-5 | (12.12) Renk kalabalığı, rozetler | **Düzeldi** | Belge rozetleri tek renk (yalnız IFRA logosu farklı), "en çok tercih edilen" rozeti sakin hap etiket. Ekran: `parca-fr-ana-d-tam-4.png`, `parca-fr-ana-m-tam-0.png` |

## Yeni bulgular

### Y1 · Yabancı dillerde Türkçe yazılı paket görseli: blogda ve paylaşım kartlarında (yüksek)
- **Nerede:**
  - Sitede: her yabancı dilde 4 sayfa (blog listesi + 3 yazı), 10 dil, toplam 40 sayfa. fr örnekleri: `sayfa/fr/blog/`, `…/fichier-logo-lingettes-personnalisees/`, `…/serviettes-humides-personnalisees-commande-delais/`, `…/conseils-design-sachet-lingette/`; it: `…/file-del-logo-per-salviette-personalizzate/`, `…/salviette-personalizzate-ordine-prezzo-tempi/`, `…/design-confezione-salviettine-7-consigli/`.
  - Teslimde: `teslim/blog-diller/<dil>/00, 05, 06, 17` dosyaları (de, en, ro örnekleri görüldü).
  - Paylaşım kartı: `teslim/paylasim/paylasim-blog-05/06/17-<dil>.jpg`, 10 yabancı dil → 30 kart.
- **Kanıt:**
  - Görseller `site-gorsel/selefonlu-baskili-islak-havlu-paketi.webp`, `renkli-baskili-islak-havlu-paketi.webp`, `islak-havlu-ambalaj-tasarimi.webp`. Hepsinin üstünde "Islak havlu · Refreshing towel" yazıyor. Ekran: `blog-tr-yazili-gorseller.png`.
  - fr yazısında bu görsel yazının ilk görseli; sayfanın 601. px'inde, 314×161 px, alt metni boş. Ekran: `fr-blog-fichier-logo-tr-gorsel-m.png`.
  - fr blog listesinde 5. ve 6. kartlarda görünüyor. Ekran: `parca-fr-blog-d-tam-0.png`.
  - Paylaşım kartları: fr blog-05/06/17, it blog-17, de blog-05, ar blog-06, es blog-17 kartlarında aynı yazı. Ekran: `paylasim-ornekleri.png`, `paylasim-ornekleri-2.png`.
- **Neden önemli:** Fransız ya da İtalyan alıcı bunu "çeviri yarım kalmış" diye okur. WhatsApp ya da LinkedIn'de paylaşılan kartta ilk görülen şey bu yazı oluyor. 15 Aralık'ta yapılan çeviri işi (Yapı 18) bu üç dosyayı atlamış.
- **Öneri:** Yeni görsel çizmeye gerek yok. Sitede zaten dile çevrilmiş paket görselleri var (ör. `fr-serviette-humide-roulee-personnalisee-25x30.webp`, ana sayfadaki "Serviette humide" yazılı mavi paket). Bu üç dosyanın geçtiği yerlere o dilin mevcut paket görselini bağlayın, 30 paylaşım kartını aynı şablonla yeniden üretin. Boş alt metni de doldurun.

### Y2 · fr ana sayfada belge rozeti yazıları telefonda birbirine giriyor (orta)
- **Nerede:** `ana-sayfa/fr/`, "Production certifiée, export dans le monde entier" bölümü, 390 ve 360 px.
- **Kanıt:** Her rozet sütunu yaklaşık 76 px genişliğinde. "ISO 14001:2026 / Management environnemental" yazısı 100 px'e yayılıyor (sol 90, sağ 190). Yandaki "Management de la qualité" ile aradaki boşluk kayboluyor, ekranda "Managementenvironnemental" diye okunuyor. Ölçüm aracı "ISO 9001:2015" ile "ISO 14001:2026" kutularının çakıştığını da buldu. it'de yazı 65 px, orada sorun yok. Ekran: `iso-fr-390.png`.
- **Öneri:** Telefonda rozet sütununu en az 100 px yapın ya da alt yazıya `overflow-wrap` ve sütun içi kırma verin. Alternatif: fr'de "Management environnemental" yerine "Environnement" gibi kısa bir alt yazı.

### Y3 · Ana düğme açılışta mavi zemine karışıyor (orta)
- **Nerede:** `ana-sayfa/fr/` ve `ana-sayfa/it/` açılışı, bütün genişlikler.
- **Kanıt:** "Obtenez un devis avec votre logo" düğmesi petrol #007C91. Hemen arkasındaki açılış zemini masaüstünde rgb(26,51,154), telefonda rgb(12,33,125). Düğme ile zemin arasındaki kontrast masaüstünde 2,16:1, telefonda 2,81:1. Arayüz öğesinin sınırı için önerilen en az 3:1. Yanındaki beyaz e-posta kartı ekranın en parlak öğesi; göz önce ona gidiyor. Ekran: `fr-ana-d-ilk.png`, `fr-ana-m-ilk.png`.
- **Öneri:** Renk kullanıcının kararı, ona dokunmuyoruz. Yalnız açılıştaki bu düğmeye 2 px'lik açık bir kenar (ör. %60 beyaz) ya da hafif açık bir gölge eklenirse düğme koyu mavi zeminden ayrılır. Beyaz sayfa zemininde (menü, ürün sayfası) böyle bir sorun yok.

### Y4 · °C işareti satır başına düşüyor (düşük)
- **Nerede:** `sayfa/fr/serviettes-humides-rouleau/`, masaüstü. "Service chaud ou froid" kartı ve "Caractéristiques techniques" tablosu.
- **Kanıt:** Kaynakta 10 sıcaklık ifadesinden 7'sinde sayı ile °C arasında normal boşluk var (yalnız 3 tanesinde bölünmez boşluk). Ekranda "environ 70–80 / °C" ve "froid (+4 / °C)" diye bölünüyor. Ekran: `parca-fr-rulo-d-tam-1.png`, `parca-fr-rulo-d-tam-2.png`.
- **Öneri:** Bütün dillerde sayı ile birim arasına bölünmez boşluk (`&nbsp;`, fr'de dar bölünmez boşluk) konsun. Ana sayfada bu zaten yapılmış.

### Y5 · Ürün sayfası telefonda çok uzun, masaüstünde boşluk dengesiz (düşük)
- **Nerede:** fr rulo ve it oshibori ürün sayfaları.
- **Kanıt:** Telefonda sayfa yüksekliği fr rulo 10.535 px, it oshibori 10.752 px; ana sayfa 8.030 px. Masaüstünde "Sachets à l'échelle réelle" kutusunun altında yaklaşık 250 px boşluk kalıyor (12 Aralık masasında da yazılmıştı). Ekran: `parca-fr-rulo-d-tam-2.png`.
- **Öneri:** Yayından sonra. "Pourquoi", "Pour qui" ve "Comment commander" bölümlerinden birini sadeleştirin ya da telefonda yatay kaydırılan şeride çevirin.

## Güçlü yönler
- **Görünür kusurlar kapandı.** fr rulo sayfasının eğik yazısı, baskısız başlıkları, 70–80 °C bölünmesi, emojiler, heceleme ve "yukarı çık" çakışması düzeldi. 8 Aralık'taki iki "yüksek" bulgumuzun ikisi de yok.
- **Paylaşım tarafı en zayıf alandı, şimdi en güçlü alanlardan biri.** 11 dilde ana kart, 6 ürün kartı ve 21 blog kartı hazır; 319 sayfanın 319'una eklentiyle bağlanıyor. Kartlar marka diliyle tutarlı (Blinker, kobalt, sade düzen), Arapça kart sağdan sola doğru dizilmiş.
- **Sayfa başlıkları eksiksiz.** 319 sayfanın hepsinin başlığı ve açıklaması eklentide hazır; elle 300 kayıt girme riski kalktı.
- **Yabancı alıcıya doğru konumlanma.** "Türkiye'nin kurumları seçti" cümlesi gitti. Açılışta ülkeye göre seçilmiş görsel (Paris cephesi) ile Sheraton, Swissôtel ve Hilton paketleri güçlü bir ilk izlenim veriyor.
- **Daha sakin renk.** Belge rozetleri tek renk, ürün rozeti sade hap etiket. Renkli kalabalık yalnız koku ve Pantone bölümünde kaldı; orada anlamlı.
- **Atölye kutusu artık bir hikâye anlatıyor.** "Choisissez → Importez → Voyez votre prix" kapağı tek bakışta ne olacağını gösteriyor. Dönüş bağlantısı dile göre çalışıyor.
- **Fransızca tipografi özenli.** Soru işaretinden ve iki noktadan önce bölünmez boşluk, Fransız tırnağı (« bon »). İtalyanca "voi" hitabı ve "Cos'è" kesme işareti doğru.
- **Taşma yok.** 360, 390, 820 ve 1366 px'te sayfa genişliği ekran genişliğine eşit.

## Puan: o gün → bugün
- **8 Aralık: 7,8 / 10 → bugün: 8,6 / 10 (+0,8)**
- **Neden yükseldi:**
  - İki "yüksek" bulgumuz (eğik sayfa, kırpılan başlıklar) ve "orta" bulgularımızın çoğu (70–80 °C, koku çelişkisi, fr başlık uyumu, başlık yedeği, paylaşım görselleri, sekme kontrastı, atölye dönüşü, Türkiye cümlesi) kapandı.
  - Eski 27 bulgunun 13'ü düzeldi, 9'u kısmen düzeldi, 1'i duruyor, 4'ü kapsam dışı (13 numaranın ana siteden görünen kutusu da düzelmiş durumda).
  - 12 Aralık masasının renk sadeleştirme önerisi de uygulandı.
- **Neden 9 değil:**
  - Bizim alanımızda en çok göze batan şey hâlâ duruyor: 10 dilde 40 sayfada ve 30 paylaşım kartında Türkçe "Islak havlu" yazılı paket (Y1).
  - fr telefonda belge rozetleri birbirine giriyor (Y2).
  - Açılışta ana düğme zemine karışıyor (Y3).
  - "Précieux même après usage" hâlâ çeviri kokuyor.
  - Ürün kartlarındaki küçük paketler ile blog kartlarındaki düzensiz görsel boyları sitenin "premium" görünmesini engelliyor.
  - Y1 ve Y2 düzelirse puanımız 9'a çıkar.

## Tek cümlelik görüş
Site iki haftada "özenli ama cilasız" olmaktan çıkıp Fransız ve İtalyan alıcıya güven veren tutarlı bir marka sitesine dönüştü; yayından önce yabancı dillerdeki son Türkçe yazılı paket görselleri ve fr telefondaki rozet çakışması temizlenmeli.
