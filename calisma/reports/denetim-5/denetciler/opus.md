# Yazılımcı gözü (Claude Opus): 5. tur denetim, 18 Aralık 2026

Denetçi: Claude Opus 5.5. Uzmanlık: kodun derinliği, mimari ve WordPress'e gidecek teslim paketi.
Neye baktım: sitenin bugünkü önizleme kopyası (319 sayfa, 11 dil), teslim paketi `HijyenLab_Webmaster_Paketi.zip` (içinde `hijyenlab-kurulum.zip` eklentisi ve `WEBMASTER_TALIMATI.txt`) ve 11 Aralık'taki raporum (`claude-inceleme/inceleme-opus.md`).
Hiçbir site, kaynak ya da teslim dosyasını değiştirmedim. Yazdığım tek dosya bu rapor.

Kapsam notları:
- Önizlemeye özgü konuları (github.io adresleri, noindex, önizleme notları) bulgu saymadım.
- KARARLAR.md'deki ve görevde sayılan kullanıcı kararlarını sorun diye yazmadım.
- Tasarım Atölyesi'nin (`cok-dil/`) içine bulgu yazmadım. Atölyeye yalnız ana sitedeki kutusu ve bağlantısı açısından baktım.

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/opus/` (dosya adları aşağıda geçiyor).
Ölçüm betikleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/opus5/js/`.

---

## Kimiz

- HijyenLab logolu ıslak havlu, ıslak mendil ve oshibori üretiyor. Otel, restoran ve kurumlara B2B (firmadan firmaya) satış yapıyor. Site 11 dilde.
- Ben bu turda "yazılımcı gözü"yüm. Kod doğru mu, paket WordPress'e sorunsuz kurulur mu, sayfalar her ekranda düzgün mü, ona bakıyorum.

## Nasıl ölçtüm

- **Tam tarama:** 319 sayfanın hepsini 360 px telefon genişliğinde açtım. Her sayfada yatay kaymaya (sayfanın yana taşmasına), H1 sayısına (sayfanın ana başlığı), JavaScript hatasına ve sayfa başlığının tekrarına baktım.
- **Ekran görüntüsü:** Türkçe ana sayfayı 390, 360, 768 (tablet) ve 1366 px'te açtım. Birkaç ürün sayfasını (TR, DE, AR) da açtım.
- **Teslim paketi:** Eklentiyi açıp PHP kodunu (sunucuda çalışan kod) satır satır okudum (`hijyenlab-kurulum.php`, 1165 satır; form kodu 91 satır). Paketteki 319 HTML dosyasının bütün iç bağlantılarını ve görsel yollarını paketteki dosyalarla karşılaştırdım. JSON-LD bloklarını (Google için yapılandırılmış veri) tek tek ayrıştırdım.
- **Önizleme ile paket karşılaştırması:** TR ana sayfa, DE ana sayfa ve TR rulo sayfasında önizlemedeki metinle paketteki metin aynı. Fark yalnız önizlemeye özgü üst menü ve başlık.

---

## O gün ne demiştik (11 Aralık, 3. tur)

- O gün sayısal puan **yazmamıştım**. Bugünkü gözle geriye dönük tahminim yaklaşık **6/10**. Bu tahmin o günkü rapora yazılmış bir puan değil.
- O günkü en önemli 5 bulgum şunlardı:
  1. Ürün ve blog sayfaları ana sayfanın başlığını ve açıklamasını taşıyordu. hreflang (dil eşleştirme etiketi) ve canonical (asıl adres etiketi) yoktu. **Yüksek.**
  2. Atölyede fiyat ancak iletişim bilgisi girilince görünüyordu. Teklif ekranında 4 büyük düğme vardı. **Yüksek.** (Bugün atölyenin içi kapsam dışı.)
  3. Bütün bağlantılar önizleme adresine sabitti. Dil menüsü ürün sayfasından o dilin ana sayfasına gidiyordu. **Yüksek.**
  4. Atölyede çeviri açıkları vardı ("23 litre", Almancada "Handtuchwärmer"). **Orta.**
  5. "Havlu da geri dönüştürülebilir" iddiası vardı. TR'de CE, yabancı dillerde EU yazıyordu. ISO 14001:2026 ve Pantone 2027 doğrulanmalıydı. **Orta-yüksek.**

---

## Bugün ne gördük (eski bulgu tablosu)

| # | Eski bulgu (11.12) | Bugün | Kanıt |
|---|---|---|---|
| 4.1 | Ürün ve blog başlıkları ana sayfayla aynıydı | **Düzeldi** | Paketteki `sayfalar.json`: 319 sayfa, tekrar eden başlık 0, tekrar eden açıklama 0, 160 karakteri aşan açıklama 0. Önizlemede 319 sayfanın taramasında da tekrar eden başlık yok. |
| 4.2 | hreflang, canonical, paylaşım kartı (Open Graph), robots.txt ve site haritası yoktu | **Düzeldi (paketle)** | Eklenti Yoast'a başlık, açıklama ve paylaşım görselini yazıyor (`hlk_yoast_yaz`). Yoast kapalıysa kendisi basıyor (`hlk_seo_yedek`). WPML'de hreflang'ı açıyor, x-default'u İngilizceye bağlıyor. robots.txt'ye `Sitemap:` satırını yazıyor. Ayrıca görsel site haritası ekliyor. |
| 4.3 | Bağlantılar önizleme adresine (github.io) sabitti | **Düzeldi** | Paketteki 319 HTML'de github.io sayısı 0. İç bağlantılar `/de/...` gibi kök göreli (alan adı yazmadan, köke göre). Bütün iç bağlantılar ve `/wp-content/...` görsel ve CSS yolları paketteki dosyalarla eşleşiyor: kırık sayfa bağlantısı 0, kırık görsel 0. |
| 4.4 | Dil menüsü ürün sayfasından ana sayfaya gidiyordu | **Düzeldi** | Önizlemede `sayfa/de/feuchte-rolltuecher/` sayfasında "English" bağlantısı `sayfa/en/roll-wet-towels/` sayfasına gidiyor. WordPress'te eklenti her sayfayı aynı çeviri grubuna (WPML trid) bağlıyor (`hlk_dil_ata`). Böylece WPML'in dil seçicisi aynı ürüne gider. |
| 4.6 | Telefonda yatay kayma yoktu, tek H1 vardı (o gün olumlu) | **Korundu** | 360 px'te 319 sayfanın 319'unda kayma yok, her sayfada tek H1 var, JavaScript hatası 0 (`opus5/sweep360.json`). |
| 4.7 | Hız: ana sayfa HTML'i 220 KB'tı | **Kısmen** | Paketteki TR ana sayfa artık 116 KB. Önizlemede yerel ölçümde LCP (en büyük öğenin ekrana gelme süresi) 120 ms, CLS (sayfa kayması) 0. Ama ilk açılışta yüklenen toplam boyut büyüdü. Bkz. yeni bulgu Y6. |
| 4.8 | Dış yapay zekâ servisine çağrı yoktu | **Korundu** | Pakette dış alan adı olarak yalnız `www.hijyenlab.com`, `wa.me`, `schema.org`, `atolye.hijyenlab.com`, `x.com` ve `instagram.com` var. Talimat 1.3'te MCP ve Elementor AI kapatılıyor. |
| 1.1 | İlk ekranda 5 eylem vardı. H1 altındaki "Logolu rulo ıslak havlu" alt başlık gibi duruyordu | **Kısmen** | Eylemler artık 4: WhatsApp, Ara, "Logonuzla fiyat alın", "Ücretsiz numune". WhatsApp ve telefonun önde olması kullanıcı kararı. Ama dönen görselin etiketi "Logolu rulo ıslak havlu" hâlâ H1'in hemen altında, alt başlık gibi duruyor. 390, 768 ve 1366 px'te aynı (`ana-t390-ilk.png`, `ana-tab-ilk.png`, `ana-mas-ilk-cerezli.png`). |
| 1.2 | Ana sayfa uzundu (telefonda 9.200 px) | **Kısmen** | Telefon 390 px: 7.735 px. 360 px: 7.900 px. Diğer dillerde 7.983–9.048 px. Masaüstü 1366 px: 8.890 px (o gün 7.800). Tablet 768 px: 10.902 px. Bkz. Y5. |
| 1.3 | ISO numaraları masaüstünde rozet dairesinden taşıyordu | **Düzeldi** | Numara artık dairenin altında (`ana-mas-sertifikalar.png`). |
| 1.4 | Hero'da anlamsız "aşağı kaydır" kapsülü vardı | **Duruyor** | 1366 px'te "Aşağı kaydır" düğmesi y=659'da, görselin sol alt kenarında (`ana-mas-ilk-cerezli.png`). Önem düşük. |
| 1.5 | Gömülü atölyede ikinci başlık vardı. "Sayfaya devam et" balonu bir düğmeyi örtüyordu | **Kısmen** | Kutu artık kapak görseli, "Başlatın" düğmesi, yedek WhatsApp/e-posta yolu ve "tam ekranda açın" bağlantısıyla geliyor. Bu iyi. Ama ana sitenin `.hl-devam` balonu ("Sayfaya devam et", `position:fixed`) atölyenin kontrollerini hâlâ örtüyor. 390 px'te altında "Baskısız" seçeneği, 360 px'te ürün seçme kutusu kalıyor (`atolye-acik-t390.png`, ölçüm `m11.js`). Bu balon ana sitenin kodu, atölyenin değil. **Orta.** |
| 1.9 | Alt bilgide "Sayfa" altında 14 bağlantı sırasız duruyordu | **Duruyor** | "Sayfa" altında hâlâ 14 bağlantı var. Ürünler, blog ve belgeler karışık (`ana-mas-footer.png`). Önem düşük. |
| 1.10 | Çerez kutusu hero'yu örtüyordu | **Kısmen** | Masaüstünde ince şerit oldu (61 px). Telefonda kutu 83 px. 360×740'ta ana düğmeyi örtüyor. Bkz. Y1. |
| 2.5 | TR ürün sayfası hero'sunda WhatsApp yoktu | **Kısmen** | Telefonda altta sabit "Arayın / WhatsApp" şeridi var (70 px). Masaüstünde sağ altta "Hızlı iletişim" balonu var. Hero'nun kendisinde hâlâ yalnız "Fiyat al" ve "Numune" düğmeleri duruyor (`urun-rulo-t390.png`). |
| 2.7 | "Flambeau çiçeği" koku adı alıcıya bir şey anlatmıyor | **Duruyor** | TR ana sayfada ve `llms.txt`'de aynen duruyor. Önem düşük. |
| 2.8 | "FREE samples" rozeti, kargo ücretinin müşteriye ait olduğunu söylemiyor | **Duruyor** | EN ana sayfada rozet "FREE samples". Kargo bilgisi yalnız alttaki cümlede var. Önem düşük. |
| 3.2 | Almanca ısıtıcı adı ve adresi "Handtuchwärmer"dı | **Düzeldi (site)** | Adres `/de/heisstuchwaermer/`. Pakette "Handtuchwärmer" 0 kez, "Heißtuchwärmer" 61 kez geçiyor. Eski adres eklentide 301 (kalıcı yönlendirme) ile yeni adrese gidiyor (`hijyenlab-kurulum.php` satır 92–100). Atölyedeki kısım kapsam dışı. |
| 3.3 | Rusçada "паллета / паллет" karışıktı | **Düzeldi** | RU ana sayfada "1 паллета" tutarlı. |
| 3.5 | Arapçada "و Oshibori" ayrık yazılıyordu, iki yazım vardı | **Duruyor** | AR ana sayfada "و Oshibori" 4 kez geçiyor. Latin "Oshibori" 13 kez, Arapça "أوشيبوري" 2 kez. Önem düşük. |
| 3.6 / 3.8 | İspanyolca "tejido no tejido", Yunanca "μη υφασμένο ύφασμα" ifadeleri | **Duruyor** | ES'de toplam 14 kez, EL'de 10 kez. Önem düşük, dil zevki. |
| 3.7 | Fransızca ısıtıcı başlığı aynı şeyi iki kez söylüyordu | **Duruyor** | "Réchauffeur de serviettes chaudes" 15 kez geçiyor, adres de `rechauffeur-serviettes-chaudes`. Adres bilerek seçilmiş (yapı 12). Önem düşük. |
| 3.9 | Açıklama etiketlerinde cümle ortasında "Oshibori" büyük harfle yazılıyordu | **Düzeldi** | `sayfalar.json`'da DE dışında cümle ortasında büyük "Oshibori" yalnız Arapça açıklamalarda var. Orada Latin harfli ad olduğu için doğal. |
| 3.10 | İtalyanca başlıklar İngilizceydi | **Düzeldi** | Örnek: IT ısıtıcı sayfası "Riscaldatore BM41 per salviette calde \| HijyenLab". |
| 5.1 | "Ambalaj da havlu da geri dönüştürülebilir" iddiası | **Duruyor** | TR: "Ambalajı da içindeki havlu da geri dönüştürülebilir". EN: "Both the pack and the towel inside are recyclable" (`ana-mas-sertifikalar.png`). Kullanıcı kararlarında bu konu yok. Kullanılmış ıslak havlu için alıcı yine şüpheyle bakar. **Orta.** |
| 5.2 | TR'de CE, yabancı dillerde EU yazıyordu | **Kapsam dışı (kullanıcı kararı)** | Bu bilinçli bir karar: 06.12 kaydında "CE → AB mevzuatı (yabancı)" yazıyor. Uygunluk ve mevzuat konusu kapsam dışı. |
| 5.3 | ISO 14001:2026 ve Pantone 2027 "Aqua Splash" doğrulanmalıydı | **Duruyor (doğrulama)** | TR ana sayfada "ISO 14001:2026" 1 kez, "Aqua Splash" 2 kez geçiyor. Belge kopyasını görmedim. Önem düşük. |
| 5.5 | Isıtıcı kartında "yaklaşık" yoktu | **Duruyor** | TR ana sayfada "Islak havluyu termostatla 70–80°C'de sıcak tutar." yazıyor. `llms.txt` ve şirket bilgisinde "yaklaşık 70–80°C" var. Tutarsızlık küçük. |
| 2.1–2.4, 1.6–1.8, 3.1 | Atölye içi (fiyat adımı, teklif düğmeleri, sen/siz dili, 23 litre) | **Kapsam dışı** | Atölye başka ekibin işi. |
| 2.6 | Isıtıcı sayfasında fiyat yoktu | **Kapsam dışı (kullanıcı kararı)** | Sitede fiyat yok kararı. Pakette fiyat taraması: 319 sayfada TL, ₺, $ ve € 0. |

---

## Yeni bulgular

**Y1. 360×740 telefonda çerez kutusu ilk ekrandaki ana düğmeyi örtüyor (orta).**
- Sayfa: `ana-sayfa/` (TR). 11 dilde aynı yapı.
- Kanıt: 360×740'ta çerez kutusu y=657'den başlıyor, yüksekliği 83 px. "Logonuzla fiyat alın" düğmesi y≈643'te. Kutu düğmenin neredeyse tamamını kapatıyor (`ana-t360-ilk-cerezli.png`). 390×844'te kutu y=761'de ve hero'nun açıklama satırını örtüyor (`ana-t390-ilk-cerezli.png`).
- Öneri: Telefonda kutuyu tek satır yapın (yalnız "Kabul et", "Reddet" ve "Ayarlar"). Kutu açıkken hero'nun altına kutu yüksekliği kadar boşluk verin.

**Y2. Teslim paketinin sürümü belli değil (orta).**
- Dosya: `hijyenlab-kurulum.php` satır 4 ve 13.
- Kanıt: Eklenti sürümü `1.2.0` olarak sabit kalmış. Paket 18.12 11:43'te yeniden üretilmiş ama numara aynı. Yönetim sayfasında yalnız "sürüm 1.2.0 · 319 sayfa" yazıyor; paketin tarihi ya da kimliği görünmüyor. Webmaster deneme sitesinde (1.10) bir paket, canlıda başka bir paket kurarsa ikisini ayırt edemez. Destek sırasında "hangi paket sizde?" sorusunun cevabı da olmaz. WordPress aynı sürüm numarasında yüklemeyi "Yüklenenle değiştir" onayına bağlıyor. Talimat 2.2'de bu adım anlatılmıyor.
- Öneri: Her pakette sürümü artırın (1.2.1, 1.2.2 …). Yönetim sayfasına paket tarihini ya da kısa bir kimlik kodunu yazın. Talimata tek satır ekleyin: "Eski sürüm kuruluysa 'Yüklenenle değiştir'i seçin."

**Y3. TR iletişim formundaki "WhatsApp ile gönder" düğmesi kobalt mavi (düşük).**
- Sayfa: `ana-sayfa/#iletisim` (TR).
- Kanıt: Düğmenin rengi `rgb(22,56,196)`, yani kobalt (`ana-mas-footer.png`, ölçüm `m5.js`). Kullanıcı kararı şöyle: WhatsApp yeşil, telefon kobalt. Hero'daki WhatsApp kartı yeşil (`rgb(18,140,72)`). EN ve DE'de "Send via WhatsApp" düğmesi beyaz zeminli, kobalt yazılı.
- Öneri: WhatsApp'a giden gönder düğmeleri hero'daki yeşili kullansın.

**Y4. Eklentinin kurulum mesajı düğmeyi hâlâ "turuncu" diye anlatıyor (düşük).**
- Dosya: `hijyenlab-kurulum.php` satır 543.
- Kanıt: Mesaj şöyle: `... ve menüde turuncu "Fiyat alın" düğmesi açıldı.`. Oysa düğmeyi basan CSS `background:#007c91` kullanıyor, yani petrol mavisi (satır 166). Talimat ve MENU_LISTESI ise "petrol mavisi" diyor.
- Öneri: Mesajdaki "turuncu" kelimesini "petrol mavisi" yapın.

**Y5. Tablette ana sayfa çok uzun (düşük).**
- Sayfa: `ana-sayfa/`, 768×1024.
- Kanıt: Sayfa yüksekliği 10.902 px. Telefonda 7.735 px, masaüstünde 8.890 px. Tablet, telefonun tek sütunlu düzenini geniş ekrana yayıyor (`ana-tab-ilk.png`).
- Öneri: 700–1000 px aralığında ürün, koku ve referans ızgaralarını iki sütuna geçirin.

**Y6. Ana sayfanın ilk açılış ağırlığı arttı (düşük).**
- Sayfa: `ana-sayfa/`.
- Kanıt: Yerel ölçüm, kaydırmadan. Telefonda 59 istek ve yaklaşık 1,26 MB yükleniyor; bunun 885 KB'ı görsel. Masaüstünde 71 istek, 1,5 MB. 11 Aralık'ta toplam 0,55–0,85 MB ölçmüştüm. Ölçüm yöntemleri birebir aynı olmayabilir. En büyük görseller: `otel-logolu-islak-havlu-800.webp` 75 KB, `atolye-onizleme-tr.webp` 53 KB, koku görselleri 22–45 KB. Tembel yükleme (görseli ekrana yaklaşınca indirme) çalışıyor: 52 görselin 42'si `loading=lazy`. LCP 120 ms ve CLS 0 iyi değerler.
- Öneri: Hero slaytındaki 2. ve sonraki görselleri ilk geçişte yükleyin. Koku kartlarının görsellerini kartlar ekrana yaklaşınca indirin.

**Y7. Rozet yazıları telefonda küçük (düşük).**
- Sayfa: 11 dilin ana sayfası. IFRA blog yazılarında 2 öğe.
- Kanıt: 360 px'te belge rozetlerinin yazısı 11,5 px, "EN ÇOK TERCİH EDİLEN" etiketi 11 px. Her ana sayfada 11 öğe 12 px'in altında (`sweep360.json`, `m6.js`).
- Öneri: En az 12–13 px kullanın.

**Y8. Şirket bilgisi (Organization) Google'a JavaScript ile veriliyor (düşük).**
- Dosya: `veri/hijyenlab-baslik-kodu.html`.
- Kanıt: Bu blok sayfaya düz JSON-LD olarak yazılmıyor. `var o={"@context":...}` diye JavaScript ile ekleniyor ve dile göre değişiyor. Google JavaScript'i çalıştırır ama Bing ve bazı yapay zekâ tarayıcıları çalıştırmayabilir. Ürün ve SSS JSON-LD'leri ise düz yazılmış: 319 blok ayrıştırıldı, hata 0.
- Öneri: Eklenti bu bloğu `wp_head`'de PHP ile, dile göre düz JSON-LD olarak bassın.

---

## Güçlü yönler

- **Eklenti iyi tasarlanmış.** İkinci kez çalıştırmak bir şeyi çoğaltmıyor. Yarıda kalan kurulum taslaktan tamamlanıyor. Elle değiştirilmiş sayfaya dokunmuyor; bunu yazdığı HTML'in md5 özetiyle (içeriğin kısa parmak izi) anlıyor (`hlk_icerik_durumu`). "Her şeyi geri al", Hazırlığın değiştirdiği her ayarın ilk değerini saklıyor ve geri yüklüyor. Kurulum parça parça yapılıyor (7'şer sayfa), böylece zaman aşımı riski azalıyor.
- **Eklenti kendi işini kontrol ediyor.** Kontrol adımı her sayfayı gerçekten açıyor. Başlığa, canonical'a, GA'nın iki kez yüklenmesine, telefonda yakınlaştırmanın kapalı olmasına ve eski "KARGO ÜCRETSİZ" yazısına bakıyor. Ayrıca 404 testi yapıyor ve soft 404'ü (olmayan adresin hata yerine ana sayfaya gitmesi) yakalıyor.
- **Paketin bütünlüğü tam.** 319 sayfa var, kırık iç bağlantı 0, kırık görsel ve CSS yolu 0. 38 CSS dosyasının 38'i kullanılıyor. github.io 0. Fiyat sızıntısı 0. `llms.txt`'deki 321 bağlantının 321'i pakette karşılığı olan adrese gidiyor.
- **Küçük ama önemli bir tuzak önceden görülmüş.** WordPress başlık ve açıklamada "%10" gibi dizileri siliyor; ekip Google başlığı ve açıklamasında "%100"ü "yüzde 100" yapmış (`eklenti_paketle.py` satır 82–83). Bugün hiçbir başlıkta bu kalıp kalmamış.
- **Güvenlik ve sağlamlık önlemleri doğru.** Form ucunda kaynak kontrolü, tuzak alan, süre kontrolü ve IP başına sınır var; IP özetlenerek tutuluyor (`hijyenlab-form-eposta.php`). Atölyeden gelen mesajlarda kaynak (origin) kontrolü ve olay beyaz listesi var. Yabancı dillerin atölyesi fiyatsız `/yd/` adresine gidiyor.
- **Telefon düzeni temiz.** 319 sayfanın hiçbirinde 360 px'te yatay kayma yok. Her sayfada tek H1 var, JavaScript hatası yok. Arapça sağdan sola düzgün.
- **Renk kararı her yerde aynı.** Ana düğme her yerde `#007c91`, üzerine gelince `#00687a` (paketteki dosyalarda 219 ve 50 kez). Kalan turuncu (`#a8420c`) yalnız hata mesajı ve "sıcak mod" adımlarında; bu bilinçli.
- **Talimat gerçekçi.** Yayın planı yayından 2 gün önce, 1 gün önce, yayın günü ve 1 gün sonra diye bölünmüş. Cloudflare'de gri bulut uyarısı, deneme sitesinde prova, geri dönüş kuralı ve "bu düğmenin geri almadıkları" listesi var. Eski talimatların üstüne "GEÇERSİZ (ARŞİV)" yazılmış.

---

## Puan: o gün → bugün

- **O gün:** sayısal puan yazılmamıştı (bugünkü gözle geriye dönük tahmin yaklaşık 6/10).
- **Bugün: 8,5 / 10.**
- Neden yükseldi:
  - O günkü üç "yüksek" teknik bulgunun üçü de kapandı: aynı başlıklar, eksik hreflang ve canonical, sabit önizleme adresleri ve yanlış dil menüsü.
  - Teslim paketi tek düğmeyle kurulan, kendini kontrol eden ve geri alınabilen bir eklentiye dönüştü. Ölçtüğüm her bütünlük testinden (bağlantı, görsel, JSON-LD, fiyat, başlık) sıfır hatayla geçti.
- Neden 10 değil:
  - Telefonda iki şey hâlâ asıl eylemin önüne geçiyor: çerez kutusu 360 px'te ana düğmeyi örtüyor (Y1), "Sayfaya devam et" balonu atölyenin kontrollerini örtüyor (1.5).
  - Paketin sürümü belli değil (Y2).
  - "Havlu da geri dönüştürülebilir" iddiası duruyor (5.1).
  - Birkaç küçük renk ve metin tutarsızlığı var (Y3, Y4, 5.5).

## Tek cümlelik görüş

Kod ve teslim paketi artık yayına çıkacak olgunlukta; yayından önce telefonda ana düğmeyi örten iki katman (çerez kutusu ve "Sayfaya devam et" balonu) düzeltilsin ve paketin sürümü numaralansın.
