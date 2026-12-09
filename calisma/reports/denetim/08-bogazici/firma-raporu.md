# Boğaziçi Büyüme · HijyenLab sitesi denetim raporu

**Biz kimiz:** İstanbul merkezli web ajansı. Uzmanlık alanımız Türkiye pazarında dönüşüm (ziyaretçiyi müşteriye çevirme), WhatsApp ile satış ve yerel SEO.

**Denetim tarihi:** 9 Aralık 2026
**Neye baktık:** canlı önizleme (https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/ana-sayfa/, yerel kopyayla aynı olduğunu dosya karşılaştırmasıyla doğruladık) ve WordPress'e kurulacak teslim paketi (`calisma/teslim`, kurulum eklentisinin `sayfalar.json` ve başlık kodu dahil).
**Bakılan sayfalar:** 11 dilin ana sayfası (ayrıntılı: TR, EN, DE, AR), ürün sayfaları (TR rulo, TR Oshibori, TR ısıtıcı, EN rulo, DE ıslak mendil), bloglar (TR blog listesi, TR "Oshibori nedir", TR "sipariş, fiyat, süre", TR "kolonyalı mendil mi", EN "roll wet towel", AR "Oshibori"), form (doldurup gönderdik), Tasarım Atölyesi (TR, telefon ve masaüstü). Telefon 390 px, tablet 768 px, masaüstü 1280 px.
**Araçlar:** Playwright ile ekran görüntüsü ve tıklama testi, Lighthouse (hız, SEO, erişilebilirlik), axe (WCAG 2.2 AA otomatik tarama), 308 sayfanın kaynak kodunun toplu taranması.

**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/08-bogazici/` (raporda yalnız dosya adı yazılı).

---

## Genel puan: 8,2 / 10

Site, Türkiye'de B2B hijyen ürünü satan firmaların çok büyük kısmından açık ara önde: hızlı, temiz, telefonda rahat, form tek dokunuşla WhatsApp'a düşüyor, 11 dilde metinler ve SEO başlıkları tek tek hazırlanmış. Puanı 9'un altında tutan şeyler tasarım değil, **satış akışındaki küçük kopukluklar**: ürün sayfasından gelen WhatsApp mesajı hangi üründen gelindiğini söylemiyor, blog okuru WhatsApp'a tek dokunuşla ulaşamıyor, ürün sayfasındaki "fiyat al" düğmesi seçilen ürünü atölyeye taşımıyor. Bunlar birkaç saatlik işle kapanır ve doğrudan talep sayısına yansır.

## Güçlü yönler

1. **Telefonda ilk ekran çok iyi kurulmuş.** Türk ziyaretçi (tr-TR dili) çerezi kabul ettikten sonra ilk ekranda "Hemen arayın", "WhatsApp" ve "Logonuzla fiyat alın" üçü birden görünüyor (`akis-tr-ilk-ekran-cerezsiz-m.png`).
2. **Form gerçekten çalışıyor ve sade.** Ad soyad + telefon girip "Gönder"e bastık; WhatsApp "Merhaba, beni arar mısınız? Ad soyad: … Telefon: …" mesajıyla açıldı (`akis-tr-form-gonderildi-m.png`). Boş gönderimde uyarı veriyor (`akis-tr-form-bos-gonder-m.png`). Otomatik doldurma (autocomplete) alanları doğru.
3. **Hız iyi.** Lighthouse telefon ölçümü: ana sayfa performans 92, rulo ürün sayfası 98, Oshibori blog yazısı 98. Sayfa kayması (CLS) neredeyse sıfır, ana iş parçacığı engellemesi 0 ms.
4. **Erişilebilirlik çok temiz.** axe taraması TR ürün sayfası, TR Oshibori sayfası ve TR blogda **sıfır** WCAG ihlali buldu; ana sayfada tek tür ihlal var (küçük gri yazı, aşağıda). Lighthouse erişilebilirlik 97–100.
5. **SEO altyapısı bilinçli kurulmuş.** Kurulum eklentisi 319 sayfanın her birine ayrı Yoast başlığı ve açıklaması yazıyor; tekrar eden başlık ya da açıklama yok. Bloglarda BlogPosting + FAQPage yapılandırılmış verisi, ana sayfada şirket bilgisi var.
6. **Olay takibi kapsamlı.** Sayfalarda hl_whatsapp, hl_numune, hl_telefon, hl_form, hl_atolye, hl_tekrar_siparis, hl_ic_baglanti gibi olaylar tanımlı; çerez izni Google'ın izin moduna bağlı.
7. **WhatsApp hazır mesajları bağlama göre yazılmış** (ana sayfada numune, tekrar sipariş, kurumsal teklif, BM41 için ayrı mesajlar). Bu, Türkiye'deki rakiplerin neredeyse hiçbirinde yok.
8. **Pazar farkı doğru kurgulanmış.** TR'de adet bazlı en az sipariş ve "kargo bizden"; EN/DE/FR'de "1 palet (36 koli)" ve "kargo müşteriden" metinleri tutarlı.
9. **Paylaşım görseli (1200×630) temiz ve markalı** (`calisma/teslim/hijyenlab-paylasim-1200x630.jpg`).

---

## Departman toplantıları

Her departman sayfalara kendisi baktı, sonra 30–45 dakikalık bir toplantı yaptı. Aşağıda kısa tutanakları ve kararları var.

### 1. Strateji ve marka konumlandırma

**Katılanlar:** Selin (strateji direktörü), Murat (B2B pazarlama), Ece (marka).

**Baktıkları:** TR/EN/DE ana sayfa, ürün sayfaları, numune bölümü, referanslar.

**Tutanak:**
- *Murat:* "Mesaj net: logolu ıslak havlu üreticisi, ücretsiz numune, 2 saatte ücretsiz tasarım. Rakiplerde böyle somut bir söz yok."
- *Selin:* "Ama ana başlık 'En iyilerin tercihi'. Kim, ne kadar? Ziyaretçi bunu her sitede okuyor. Altta da 'Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin' var (`akis-tr-kaydir-04-m.png`). İddia büyük, rakam yok."
- *Ece:* "Logolar güçlü (Sheraton, Swissôtel, Rixos, Mövenpick, Hilton, Vestel, TÜBİTAK…). Ama sitede tek bir müşteri cümlesi, tek bir vaka, tek bir sayı yok: kaç yıldır üretiyoruz, yılda kaç milyon paket, kaç işletme."
- *Murat:* "Logolar bence yeterli güven veriyor, sayı şart değil." *Selin:* "Otel satın almacısı için yeterli; küçük restoran sahibi için 'bunlar beni de ciddiye alır mı' sorusu kalıyor. Bir-iki kısa vaka şart."
- **Anlaştılar:** sayısal kanıt ve 2-3 kısa müşteri cümlesi eklenmeli. **Ayrıştılar:** Murat "En iyilerin tercihi" başlığını korumak istiyor (kısa ve akılda kalıcı); Selin ve Ece başlığa ürün adını koymak istiyor. Karar: başlık kalabilir ama ürün adı H1'in içinde daha görünür olmalı (SEO departmanının önerisiyle birleştirildi).

**Departman kararı:** Konumlandırma doğru. Eksik olan "kanıt katmanı": sayı ve müşteri sesi.

### 2. UX/UI tasarım

**Katılanlar:** Deniz (tasarım lideri), Kaan (arayüz), Zeynep (görsel içerik).

**Baktıkları:** masaüstü ana sayfa baştan sona (`dsk-tr-01.png` … `dsk-tr-15.png`), ürün sayfaları, blog listesi, atölye.

**Tutanak:**
- *Deniz:* "Renk sistemi (kobalt + açık mavi + yeşil WhatsApp) tutarlı, Blinker yazı tipi markaya oturmuş. Kartlar, rozetler, SSS düzeni temiz."
- *Kaan:* "Masaüstü üst menüdeki tek renkli düğme 'Hemen Ara' ve yeşil (`tr-ana-d.png`). Yeşil sitenin her yerinde WhatsApp'ın rengi; masaüstünde kimse arama düğmesine tıklayıp telefonu eline almaz."
- *Zeynep:* "Blog listesinde 21 yazı var ama 13 farklı görsel: aynı rulo paketi ve aynı sıcak havlu fotoğrafı üçer kez dönüyor. 'Kolonyalı mendil mi' ve 'logo dosyası' yazılarında hiç görsel yok (`blog-tr-kolonyali-gorselsiz-m-tam.png`)."
- *Deniz:* "Atölye ayrı ekipten, anlıyorum; ama ana siteden atölyeye geçince yazı tipi Blinker'dan Arial/Helvetica'ya dönüyor (`atolye-tr-d.png`). Kullanıcı başka siteye geçtiğini sanabilir."
- **Anlaştılar:** üst menü düğmesi ve blog görselleri. **Ayrıştılar:** Kaan atölyenin ayrı görünmesinin "uygulama hissi" verdiğini, sorun olmadığını savundu; Deniz ve Zeynep marka tutarlılığı için yazı tipinin aynı olmasını istedi. Karar: düşük öncelikli öneri olarak yazıldı.

**Departman kararı:** Görsel kalite yüksek; düzeltilecekler küçük ama satışa dokunuyor (masaüstü düğmesi).

### 3. Mobil deneyim (telefon ve tablet)

**Katılanlar:** Burak (mobil lider), İrem (test), Can (ön yüz).

**Baktıkları:** TR ana sayfa telefonda baştan sona (`akis-tr-kaydir-01-m.png` … `08`), TR rulo ürün sayfası (`urun-tr-rulo-m-01.png` … `12`), TR blog (`blog-tr-siparis-m-01.png` … `07`), tablet (`tablet-tr-ana.png`, `tablet-tr-oshibori.png`), Arapça (`ar-m-01.png` … `17`).

**Tutanak:**
- *İrem:* "Hiçbir sayfada yatay kaydırma yok; 390, 768 ve 1280 px'te sayfa genişliği ekran genişliğine eşit."
- *Burak:* "Ana sayfa ve ürün sayfalarında alttaki yapışkan şerit (telefon + 'Logonuzla fiyat alın' + WhatsApp) mükemmel. Ama blog yazılarında bu şerit yok. Blogdan gelen kişi yazının sonuna kadar inmeden kimseye ulaşamıyor (`blog-tr-siparis-m-03.png`)."
- *Can:* "Tablette ürün sayfasının ilk ekranı neredeyse tamamen fotoğraf. Oshibori sayfasında 768 px'te başlık ilk ekranın en altına sıkışıyor, düğmeler görünmüyor (`tablet-tr-oshibori.png`). Telefonda sorun yok (`tr-oshibori-m.png`)."
- *İrem:* "Arapçada '70–80°C' iki satıra bölünüyor ve sağdan sola yazımda '–70' / '80°C' gibi görünüyor; eksi 70 derece gibi okunuyor (`ar-sicaklik-yakin.png`)."
- *Burak:* "Tarayıcısı İngilizce olan biri TR sayfayı açınca 'View in English' şeridi ve çerez paneli ilk ekranın yarısını kaplıyor, arama/WhatsApp düğmeleri çerez panelinin altında kalıyor (`tr-ana-m.png`)."
- **Anlaştılar:** blog şeridi en önemli iş. **Ayrıştılar:** Can İngilizce dil önerisi şeridinin hiç gösterilmemesini istedi; Burak bunun yabancı turist/yönetici için faydalı olduğunu, yalnız çerez kararından sonra gösterilmesinin yeteceğini söyledi. Karar: Burak'ın önerisi.

**Departman kararı:** Telefon deneyimi güçlü; blog şeridi, tablet ürün ilk ekranı ve Arapça sıcaklık satırı düzeltilmeli.

### 4. İçerik ve çok dilli metin

**Katılanlar:** Aylin (içerik direktörü, TR), Thomas (DE/EN editör), Rania (AR editör), Elena (RO/BG/EL kontrol).

**Baktıkları:** TR ana sayfanın tüm metni, TR ürün ve bloglar, EN/DE/FR ana sayfa metinleri, AR ana sayfa ve blog; yabancı dil sayfalarında unutulmuş Türkçe kelime taraması.

**Tutanak:**
- *Aylin:* "Türkçe çok iyi: kısa cümle, 'siz' dili, teknik terimler açıklanmış (nonwoven, gr/m², IFRA). Adetler, süreler (25 gün / 20 gün), 70–80°C her yerde aynı."
- *Thomas:* "EN/DE/FR'de palet, kargo ve 'AB mevzuatına uygun' ifadeleri tutarlı. Almancada Oshibori hep büyük, doğru."
- *Elena:* "Yabancı dil sayfalarında unutulmuş Türkçe metin aradık; yalnız adres (Talatpaşa, Şişli) ve şirket unvanı çıktı, bunlar olması gereken şeyler."
- *Aylin:* "Oshibori kuralına iki yerde uyulmamış: TR ana sayfa meta açıklaması '…ıslak mendil ve Oshibori.' ve TR paylaşım görselindeki 'Logolu ıslak havlu ve Oshibori'. Sayfa içi metinler doğru."
- *Rania:* "Arapça başlıkta 'ما هو Oshibori؟' Latin harfle, meta açıklamada ise 'الأوشيبوري' Arapça harfle yazılmış. İkisi de anlaşılır ama tek yazım seçilmeli." (Bu konuda Aylin "marka gibi dursun, Latin kalsın" dedi; Rania okunuş için Arapça harfi savundu. Ayrışma kaldı, yalnız tutarlılık önerisi yazıldı.)
- **Anlaştılar:** metin kalitesi yüksek, düzeltmeler küçük.

**Departman kararı:** İçerik denetimden geçti; iki Oshibori yazımı ve Arapça yazım tutarlılığı düzeltilsin.

### 5. SEO (teknik, yerel, blog)

**Katılanlar:** Oğuz (SEO lideri), Melis (yerel SEO), Hakan (teknik SEO).

**Baktıkları:** 308 sayfanın kaynağı, teslim paketindeki `sayfalar.json` (319 kayıt), `hijyenlab-baslik-kodu.html`, `hijyenlab-seo-basliklar.txt`, Lighthouse SEO.

**Tutanak:**
- *Hakan:* "Önizlemede her sayfa 'noindex' ve hepsinin başlığı ana sayfa başlığı; bu önizlemeye özgü, WordPress'te Yoast'a doğru başlıklar yazılıyor. Lighthouse SEO 63 çıkmasının tek nedeni noindex. Yayında sorun değil."
- *Oğuz:* "Ana sayfa H1'i: 'En iyilerin tercihi' + küçük satırda 'Logolu rulo ıslak havlu'. Google için H1'in asıl kelimesi 'En iyilerin tercihi' oluyor. Ürün adı başta olmalı."
- *Melis:* "Yerel SEO açısından: adres metin olarak var ama Google Haritalar'a bağlantı yok; şema 'Organization', konum (geo) yok; Google İşletme Profili'ne bağlantı yok. 'Şişli ıslak havlu üreticisi', 'İstanbul logolu ıslak havlu' gibi aramalarda harita sonuçlarına girmek için bu üçü önemli."
- *Hakan:* "4 açıklama 160 karakteri aşıyor: TR 'restoran-aylik-islak-havlu-ihtiyaci' (166), TR 'islak-mendil-paket-tasarimi-ipuclari' (162), BG 'topli-karpi-v-samoleta-i-na-yahtata' (161), FR ana sayfa (163). FR ana sayfa başlığı 63 karakter. Kesilir, ama küçük iş."
- *Oğuz:* "Blog stratejisi iyi: 21 yazı, satın alma niyetli konular (en az sipariş, fiyat, teklif kontrol listesi). Her yazıdan ürün sayfasına iç bağlantı var."
- **Ayrıştılar:** Melis LocalBusiness şemasına geçilmesini istedi; Hakan üretim tesisi ziyaretçi kabul etmiyorsa Organization'da kalıp yalnız Haritalar bağlantısı eklemenin yeteceğini söyledi. Karar: önce Haritalar bağlantısı ve İşletme Profili, şema sonra.

**Departman kararı:** Teknik SEO sağlam; H1 ve yerel SEO iyileştirmesi öneriliyor.

### 6. Performans ve teknik altyapı

**Katılanlar:** Emre (performans), Sinan (altyapı).

**Baktıkları:** Lighthouse (ana sayfa, rulo, Oshibori blog), Playwright ağ kaydı, konsol hataları, görsel boyutları.

**Tutanak:**
- *Emre:* "Ana sayfa telefonda: ilk içerik 2,0 sn, en büyük içerik (LCP) 3,1 sn, toplam 834 KB. Ürün ve blog sayfaları 2,0 sn. Gecikmenin ana nedeni Google Fonts dosyasının sayfayı ~0,8 sn bekletmesi (her üç sayfada aynı)."
- *Sinan:* "Görsel tasarrufu ana sayfada 441 KB. Örnek: `site-gorsel/oshibori-otel.webp` 640×480 indiriliyor, 141 px gösteriliyor (62 KB boşa). Ürün sayfalarında 900–1400 px görseller 150–360 px kutuda."
- *Emre:* "Kırık iç bağlantı bulmadık. Konsoldaki tek hata önizlemedeki favicon (GitHub kökü) ve atölyedeki `/api/lead-capabilities` 404; ikisi de statik önizlemeye özgü."
- *Sinan:* "Atölye ilk açılışta ~2 MB indiriyor; `cok-dil/assets/hijyenlab-logo.png` 3334 px genişliğinde, 132 px gösteriliyor. Ürün kalıp PNG'leri tanesi 1,2–1,6 MB."
- **Anlaştılar:** yazı tipini siteden yüklemek (webmaster talimatında "isteğe bağlı" olarak geçen OMGF adımı) zorunlu hale getirilmeli; tek başına LCP'yi ~0,8 sn iyileştirir.

**Departman kararı:** Hız iyi seviyede; yazı tipi ve görsel boyutlarıyla "çok iyi"ye çıkar.

### 7. Erişilebilirlik (WCAG 2.2)

**Katılanlar:** Gizem (erişilebilirlik uzmanı), Ali (ekran okuyucu testi).

**Baktıkları:** axe taraması (7 sayfa), Lighthouse, dokunma alanı ölçümü, Arapça sağdan sola düzen.

**Tutanak:**
- *Gizem:* "axe, ürün ve blog sayfalarında sıfır ihlal verdi. Ana sayfada 8 öğe kontrast hatası: Pantone kartlarındaki yıl yazıları #8a949e gri, beyaz zeminde 3,08:1 (gerekli 4,5:1), 9,8 pt."
- *Ali:* "Görsellerin hepsinde alt metin var ve anlamlı (ör. 'Siyah tabakta %100 pamuklu Oshibori havlular ve yeşil çay yaprakları'). Form alanları etiketli, gizli bot tuzağı ekran okuyucudan saklanmış."
- *Gizem:* "Dokunma alanı (WCAG 2.5.8, en az 24 px): 'Ürün sayfası →' bağlantıları 19 px yüksek, form onay kutusu 18×18 px, blog içerik yolu 'Ana sayfa' 16 px. Yanlarında boşluk olduğu için ağır değil ama büyütülmeli."
- *Ali:* "Arapçada sayfa yönü (dir=rtl) doğru, menü ve kartlar aynalanmış. Tek sorun 70–80°C satırı (Mobil departmanıyla aynı bulgu)."
- **Anlaştılar:** iki küçük düzeltme yeterli.

**Departman kararı:** Erişilebilirlik ortalamanın çok üstünde.

### 8. Dönüşüm ve analitik (bizim ana uzmanlığımız)

**Katılanlar:** Ozan (CRO direktörü), Seda (WhatsApp satış danışmanı), Tolga (analitik).

**Baktıkları:** ana sayfa → form → WhatsApp akışı, ürün sayfalarındaki tüm bağlantılar, bloglardaki çağrılar, atölye akışı, olay takibi kodu.

**Tutanak:**
- *Seda:* "Ürün sayfalarındaki WhatsApp düğmesi her yerde aynı mesajı açıyor: 'Merhaba, bilgi almak istiyorum.' Rulo, katlı, mendil, Oshibori, sıcak-soğuk servis sayfalarında hep bu. 11 dilde de aynı ('Hello, I would like some information.'). Satış temsilcisi ilk soruyu 'hangi ürün?' diye sormak zorunda kalıyor; bu, cevap süresini ve kaybı artırır. Ana sayfada bu iş çok iyi yapılmış, ürün sayfalarında unutulmuş."
- *Ozan:* "Ürün sayfasındaki 'Logonuzla fiyat alın' düğmesi ana sayfadaki atölyeye gidiyor (`/#hl-atolye-uygulama`) ama hangi üründen gelindiğini taşımıyor. Ana sayfadaki kartlarda 'Bu ürünle fiyat alın' ürünü seçiyor (data-urun="OSHIBORI"); Oshibori sayfasından gelen kişi atölyede yeniden ürün seçmek zorunda."
- *Tolga:* "Bloglarda: 21 Türkçe yazının hiçbirinde WhatsApp bağlantısı yok (yalnız takip kodunda geçiyor), yapışkan şerit de yok. Yabancı dillerde 210 yazıdan 186'sında yok. Bloglar 'Fiyat alın' ve 'Ücretsiz numune isteyin' ile ana sayfaya yönlendiriyor; WhatsApp'a hazır mesajla gitmiyor."
- *Ozan:* "Atölyede telefonda 'Logo veya görsel yükle' düğmesi ilk ekranın ~1,5 ekran altında; ilk ekranı tasarım örnekleri döngüsü kaplıyor (`atolye-tr-m.png`, `atolye-tr-m-tam.png`)."
- *Tolga:* "Olay takibi örnek düzeyde: hl_whatsapp, hl_numune, hl_form, hl_atolye, hl_tekrar_siparis ayrı ayrı. Önerimiz: WhatsApp olayına 'hangi sayfa/ürün' bilgisini de ekleyin; ürün bazlı mesajlar gelince bu kendiliğinden ölçülür."
- *Seda:* "Masaüstünde üst menüdeki tek düğme 'Hemen Ara'. Masaüstü ziyaretçi WhatsApp Web ya da teklif ister."
- **Ayrıştılar:** Ozan bloglara tam yapışkan şerit istedi; Aylin (içerik) okuma deneyimini bozmasın diye yalnız yazı ortasına bir WhatsApp kutusu önerdi. Karar: yapışkan şerit (ürün sayfasındakiyle aynı) + yazı sonundaki kutuya WhatsApp düğmesi; ikisi birlikte.

**Departman kararı:** Ana sayfa akışı çok iyi. Ürün ve blog sayfalarında WhatsApp satış akışı **kopuk**; en yüksek getirili iş burası.

### 9. Sosyal medya ve paylaşım

**Katılanlar:** Pınar (sosyal medya), Barış (LinkedIn B2B).

**Baktıkları:** paylaşım görselleri, kurulum eklentisinin Yoast paylaşım alanları, sosyal bağlantılar, şirket şemasındaki sameAs.

**Tutanak:**
- *Pınar:* "Paylaşım görseli yalnız 11 ana sayfaya atanıyor (`sayfalar.json`: 10 ana sayfada `-en.jpg`, 1'de TR görsel). 66 ürün sayfası ve 242 blog/yazı kaydında paylaşım görseli boş. Temsilci WhatsApp'tan Oshibori sayfasını gönderdiğinde önizleme görseli Yoast'ın genel ayarına ya da tema neyse ona kalıyor."
- *Barış:* "Müşteri otel, restoran, kurum; yani satın almacı LinkedIn'de. Sitede yalnız Instagram ve X var (alt bilgi ve şema). LinkedIn şirket sayfası bağlantısı yok."
- *Pınar:* "Instagram için iyi haber: ürün fotoğrafları (yeşil çaylı Oshibori, sıcak havlu tepsisi) Instagram'a hazır kalitede. Bloglardaki görseller tekrar edince paylaşımda da aynı görsel döner."
- **Ayrıştılar:** Pınar X bağlantısının aktif kullanılmıyorsa kaldırılmasını istedi; Barış zarar vermediğini söyledi. Hesabın aktifliğini biz göremediğimiz için bulgu yazmadık.

**Departman kararı:** Ürün ve blog sayfalarına ayrı paylaşım görseli, LinkedIn eklensin.

---

## Yönetim toplantısı: birleşik değerlendirme

Departman raporlarını firma yönetimi (Selin, Ozan, Deniz, Oğuz) birleştirdi.

- **Ortak görüş:** Site "temel" sorunları çözmüş; kalanlar satış akışında ve kanıt katmanında. En çok getiri, Türkiye'de satışın asıl kanalı olan WhatsApp'ın ürün ve blog sayfalarında da ana sayfadaki kadar akıllı çalışmasından gelir.
- **Önem sıralamasında tartışma:** Oğuz H1 değişikliğini yüksek önemde istedi; Ozan "trafik zaten marka ve ürün sayfalarından gelecek, satış akışı önce" dedi. Sonuç: H1 orta önemde kaldı.
- **Bilinçli kararlara saygı:** Sade form, pazar farkları, Oshibori yazım kuralı ve atölyenin ayrı ekip işi olması hata sayılmadı. Atölye için yalnız deneyim önerisi yazıldı.

---

## Bulgular (önem sırasıyla)

| No | Departman | Bulgu | Önem |
|---|---|---|---|
| 08-bogazici-01 | Dönüşüm | Ürün sayfalarındaki WhatsApp mesajı ürün adını içermiyor | yüksek |
| 08-bogazici-02 | Dönüşüm / Mobil | Blog yazılarında WhatsApp bağlantısı ve alt şerit yok | yüksek |
| 08-bogazici-03 | Dönüşüm | Ürün sayfasındaki "fiyat al" düğmesi ürünü atölyeye taşımıyor | yüksek |
| 08-bogazici-04 | Sosyal medya | Ürün ve blog sayfalarına paylaşım görseli atanmamış | orta |
| 08-bogazici-05 | Strateji | Sayısal kanıt ve müşteri sesi yok; "en iyi" iddiası desteksiz | orta |
| 08-bogazici-06 | SEO | Ana sayfa H1'inin asıl kelimesi "En iyilerin tercihi" | orta |
| 08-bogazici-07 | UX / Dönüşüm | Masaüstü üst menüdeki tek düğme "Hemen Ara" (yeşil) | orta |
| 08-bogazici-08 | Mobil | Tablette ürün sayfası ilk ekranı fotoğrafla dolu, düğme görünmüyor | orta |
| 08-bogazici-09 | Mobil / Erişilebilirlik | Arapçada "70–80°C" satırı "–70 / 80°C" gibi bölünüyor | orta |
| 08-bogazici-10 | Performans | Google Fonts sayfayı ~0,8 sn bekletiyor; LCP 3,1 sn | orta |
| 08-bogazici-11 | Dönüşüm (atölye) | Atölyede telefonda yükleme düğmesi ilk ekranın altında | orta |
| 08-bogazici-12 | Sosyal medya | LinkedIn bağlantısı yok | orta |
| 08-bogazici-13 | SEO (yerel) | Adres Haritalar'a bağlı değil, İşletme Profili bağlantısı yok | orta |
| 08-bogazici-14 | Performans | Görseller gösterildiği boyuttan 2–6 kat büyük | düşük |
| 08-bogazici-15 | Mobil | İngilizce tarayıcıda dil şeridi + çerez paneli ilk ekranı kaplıyor | düşük |
| 08-bogazici-16 | UX / İçerik | Blog görselleri tekrar ediyor, iki yazıda görsel yok | düşük |
| 08-bogazici-17 | Erişilebilirlik | Pantone yıl yazılarında kontrast 3,08:1 | düşük |
| 08-bogazici-18 | Erişilebilirlik | Küçük dokunma alanları (16–19 px) | düşük |
| 08-bogazici-19 | SEO | 4 meta açıklama 160, FR başlık 60 karakteri aşıyor | düşük |
| 08-bogazici-20 | İçerik | Meta açıklama ve paylaşım görselinde "ve Oshibori" büyük harf | düşük |
| 08-bogazici-21 | İçerik (AR) | Arapçada Oshibori iki farklı yazımla | düşük |
| 08-bogazici-22 | UX (atölye) | Atölye ana siteden farklı yazı tipi; ilk açılış ~2 MB | düşük |
| 08-bogazici-23 | Önizleme | Önizlemede İtalyanca sayfaların sekme başlığı İngilizce | düşük |
| 08-bogazici-24 | Analitik | WhatsApp olayında sayfa/ürün bilgisi ayrışmıyor | düşük |

### Bulgu ayrıntıları

**08-bogazici-01 · Ürün sayfalarındaki WhatsApp mesajı ürün adını içermiyor (yüksek)**
- **Kanıt:** TR rulo, katlı, mendil, Oshibori, sıcak-soğuk servis sayfalarında tüm WhatsApp bağlantıları `wa.me/905425699869?text=Merhaba, bilgi almak istiyorum.` (yalnız ısıtıcı sayfasında BM41'e özel ikinci bir mesaj var). Teslim dosyalarında aynı: `yeni-sayfalar/en/hijyenlab-rulo-en.html` → "Hello, I would like some information.", DE "Guten Tag, ich hätte gerne weitere Informationen." 10 dilde aynı yapı. Ekran: `urun-tr-rulo-m-10.png` (WhatsApp'tan yazın düğmesi).
- **Öneri:** Her ürün sayfasında mesaj ürünü söylesin: "Merhaba, logolu rulo ıslak havlu (25×30) için fiyat almak istiyorum. Adet: ", "Merhaba, logolu Oshibori için bilgi almak istiyorum." Alt şeritteki WhatsApp da aynı mesajı kullansın. 11 dilde aynı mantık.

**08-bogazici-02 · Blog yazılarında WhatsApp bağlantısı ve alt şerit yok (yüksek)**
- **Kanıt:** 21 TR blog yazısının hiçbirinde `href="…wa.me…"` bağlantısı yok (yalnız takip kodunda geçiyor); yabancı dillerde 210 yazıdan 186'sında yok. Ürün sayfalarındaki yapışkan alt şerit (`hl-serit`) bloglarda yok; teslimdeki `blog/01-rulo-islak-havlu-nedir.html` içinde 0 kez geçiyor, `yeni-sayfalar/tr/hijyenlab-rulo-tr.html` içinde 10 kez. Ekran: `blog-tr-siparis-m-01.png` … `07` (alt şerit yok), karşılaştırma `urun-tr-rulo-m-05.png` (şerit var).
- **Öneri:** Ürün sayfasındaki alt şeridi bloglara da koyun; yazı sonundaki "Logonuzla fiyat alın" kutusuna konuya özel mesajlı bir WhatsApp düğmesi ekleyin (ör. sipariş-fiyat yazısında "Merhaba, en az sipariş ve fiyat için bilgi almak istiyorum").

**08-bogazici-03 · Ürün sayfasındaki "fiyat al" düğmesi ürünü atölyeye taşımıyor (yüksek)**
- **Kanıt:** Teslim dosyalarında tüm TR ürün sayfalarında `<a class="btn f" href="/#hl-atolye-uygulama">Logonuzla fiyat alın` (rulo, katlı, mendil, Oshibori, sıcak-soğuk; alt şeritte de aynı). Ana sayfadaki ürün kartlarında ise `data-urun="OSHIBORI"`, `data-urun="BM12"` ile ürün seçili geliyor.
- **Öneri:** Ürün sayfası bağlantısı ürünü taşısın (ör. `/?urun=OSHIBORI#hl-atolye-uygulama`) ve atölye bu bilgiyle açılsın. Bu, atölye ekibiyle birlikte yapılacak küçük bir iş.

**08-bogazici-04 · Ürün ve blog sayfalarına paylaşım görseli atanmamış (orta)**
- **Kanıt:** Kurulum eklentisindeki `veri/sayfalar.json`: 319 kaydın yalnız 11'inde (ana sayfalar) `paylasim` alanı dolu; 66 ürün sayfası ve 242 blog kaydında boş. Eklenti (`hlk_yoast_yaz`) paylaşım görselini yalnız bu alan doluysa yazıyor.
- **Öneri:** Her ürün sayfasına o ürünün fotoğrafından 1200×630 paylaşım görseli, her bloga kendi kapak görseli atanmalı. Satış temsilcisi WhatsApp'tan ürün sayfası gönderdiğinde doğru görsel çıkar.

**08-bogazici-05 · Sayısal kanıt ve müşteri sesi yok; "en iyi" iddiası desteksiz (orta)**
- **Kanıt:** TR ana sayfa H1 "En iyilerin tercihi", numune başlığı "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin" (`akis-tr-kaydir-04-m.png`). Sayfanın tüm metninde kuruluş yılı, üretim kapasitesi, hizmet verilen işletme sayısı ya da müşteri yorumu yok; referanslar yalnız logo (`dsk-tr-05.png`).
- **Öneri:** Hero altına 3 sayı ("…yıldır üretim", "yılda … milyon paket", "… işletme") ve referans bölümüne 2-3 kısa müşteri cümlesi (unvan + işletme) ekleyin. Bir otel ve bir restoran için kısa vaka (sorun, ürün, adet, sonuç) blogda yayımlanabilir.

**08-bogazici-06 · Ana sayfa H1'inin asıl kelimesi "En iyilerin tercihi" (orta)**
- **Kanıt:** `<h1>En iyilerin<br>tercihi<span class="hl-h1-alt">Logolu rulo ıslak havlu</span></h1>` (önizleme ve `hijyenlab-ana-sayfa-tr.html`). Diğer dillerde de aynı yapı ("Trusted by leading hotels and restaurants" + küçük satır).
- **Öneri:** Görünüm aynı kalsın ama H1 sırası değişsin: "Logolu rulo ıslak havlu ve ıslak mendil üreticisi" H1 olsun, "En iyilerin tercihi" üst slogan (H1 dışı) olarak dursun.

**08-bogazici-07 · Masaüstü üst menüdeki tek düğme "Hemen Ara" (orta)**
- **Kanıt:** `tr-ana-d.png`: üst menüde yeşil "Hemen Ara" düğmesi (`tel:+905425699869`). Sitede yeşil renk her yerde WhatsApp'ı temsil ediyor.
- **Öneri:** Masaüstünde düğmeyi "WhatsApp'tan yazın" (WhatsApp Web açar) ya da "Fiyat alın" yapın; telefon numarası yanında metin olarak kalsın. Telefonda mevcut düzen doğru.

**08-bogazici-08 · Tablette ürün sayfası ilk ekranı fotoğrafla dolu (orta)**
- **Kanıt:** `tablet-tr-oshibori.png` (768×1024): ilk ekranın ~%75'i fotoğraf, "Logolu oshibori" başlığı en altta, "Logonuzla fiyat alın" ve "Ücretsiz numune" düğmeleri görünmüyor. Telefonda sorun yok (`tr-oshibori-m.png`).
- **Öneri:** 600–1000 px arasında fotoğraf ve metni yan yana iki sütun yapın ya da fotoğraf yüksekliğini ekranın en fazla %40'ı ile sınırlayın.

**08-bogazici-09 · Arapçada "70–80°C" satırı bölünüyor (orta)**
- **Kanıt:** `ar-sicaklik-yakin.png` (AR ana sayfa, sıcak/soğuk bölümü, telefonda): büyük rakam "70–" ve "80°C" iki satıra ayrılıyor; sağdan sola yazımda tire başa geçip "–70" (eksi 70) gibi okunuyor.
- **Öneri:** Aralığı bölünmez yapın (tireyi bölünmez tire ile ve tüm ifadeyi soldan sağa yönlü tek parça olarak işaretleyin) ya da AR'de punto küçültüp tek satıra sığdırın.

**08-bogazici-10 · Google Fonts sayfayı ~0,8 sn bekletiyor (orta)**
- **Kanıt:** Lighthouse "render-blocking" denetimi: `fonts.googleapis.com/css2?family=Blinker…` ana sayfada 837 ms, rulo sayfasında 740 ms, blogda 843 ms gecikme. Ana sayfa telefon LCP 3,1 sn (Google'ın "iyi" sınırı 2,5 sn). Webmaster talimatında yazı tipinin siteden yüklenmesi "İSTEĞE BAĞLI" bölümünde.
- **Öneri:** Blinker'ı sitenin kendisinden yükleme adımını isteğe bağlıdan zorunlu adıma taşıyın ve en önemli yazı tipi dosyasını önceden yükletin. Tek başına LCP'yi 2,5 sn altına indirmesi beklenir.

**08-bogazici-11 · Atölyede telefonda yükleme düğmesi ilk ekranın altında (orta)**
- **Kanıt:** `atolye-tr-m.png`: ilk ekran logo, başlık, teslim tarihi ve "Tasarım örnekleri" döngüsüyle (Hilton paketi) dolu. "Logo veya görsel yükle" düğmesi sayfanın yaklaşık 1.000. pikselinde (`atolye-tr-m-tam.png`).
- **Öneri:** (Atölye ekibine öneri) Telefonda "Logo veya görsel yükle" düğmesini başlığın hemen altına alın; örnek döngüsünü küçültün ya da yüklemenin altına taşıyın.

**08-bogazici-12 · LinkedIn bağlantısı yok (orta)**
- **Kanıt:** Ana sayfadaki sosyal bağlantılar yalnız `instagram.com/hijyenlab/` ve `x.com/hijyenlab` (`akis-tr-kaydir-08-m.png`, alt bilgi). Şirket şemasındaki `sameAs` da yalnız bu ikisi.
- **Öneri:** LinkedIn şirket sayfası açılıp alt bilgiye ve `sameAs`'a eklensin. Otel/kurum satın almacıları için en etkili kanal.

**08-bogazici-13 · Adres Haritalar'a bağlı değil (orta)**
- **Kanıt:** Ana sayfa iletişim ve alt bilgide "Esentepe Mah. Talatpaşa Cad. No:5/6, 34394 Şişli / İstanbul" düz metin; sayfada `google.com/maps` bağlantısı yok. Şema türü `Organization`, konum (geo) bilgisi yok.
- **Öneri:** Adresi Google İşletme Profili'ne bağlayın; şemaya `hasMap` ve İşletme Profili adresini `sameAs` olarak ekleyin. İşletme Profili'nde ürün fotoğrafları ve "logolu ıslak havlu üreticisi" kategorisi kullanılsın.

**08-bogazici-14 · Görseller gösterildiği boyuttan büyük (düşük)**
- **Kanıt:** Lighthouse: ana sayfada 441 KB, rulo sayfasında 131 KB tasarruf. Örnekler: `site-gorsel/oshibori-otel.webp` 640×480, 141 px gösteriliyor; Oshibori sayfasındaki kullanım alanı görselleri 900 px, 208 px kutuda; `sayfa-gorsel/logolu-oshibori.webp` 1400 px, 350–359 px kutuda.
- **Öneri:** Her görselin 400 ve 800 px sürümünü üretip `srcset` ile sunun.

**08-bogazici-15 · İngilizce tarayıcıda dil şeridi ve çerez paneli ilk ekranı kaplıyor (düşük)**
- **Kanıt:** `tr-ana-m.png` (tarayıcı dili İngilizce): üstte "This page is also available in English" şeridi, altta çerez paneli; "Hemen arayın / WhatsApp" düğmeleri çerez panelinin altında kalıyor. Türkçe tarayıcıda sorun yok (`akis-tr-ilk-ekran-m.png`).
- **Öneri:** Dil önerisi şeridini çerez kararı verildikten sonra gösterin.

**08-bogazici-16 · Blog görselleri tekrar ediyor (düşük)**
- **Kanıt:** TR blog listesinde 21 kartta 13 farklı görsel; `sicak-havlu-rulo-islak-havlu.webp`, `logolu-rulo-islak-havlu-beyaz-renkli.webp`, `islak-mendil-paketi.webp` üçer kez (`tr-blog-index-d-tam.png`). "Kolonyalı mendil mi" ve "logo dosyası" yazılarında içerikte hiç görsel yok (`blog-tr-kolonyali-gorselsiz-m-tam.png`).
- **Öneri:** Her yazıya konusuna özel bir görsel (ör. kolonyalı mendil yazısında koku seçenekleri, logo dosyası yazısında logo-ambalaj karşılaştırması).

**08-bogazici-17 · Pantone yıl yazılarında kontrast düşük (düşük)**
- **Kanıt:** axe, TR ve AR ana sayfada 8 öğe: `.yr-m b` (2021…2027 yıl etiketleri) #8a949e beyaz üzerinde 3,08:1, 9,8 pt (`dsk-tr-09.png`).
- **Öneri:** Rengi en az #6b7580'e koyulaştırın (4,5:1).

**08-bogazici-18 · Küçük dokunma alanları (düşük)**
- **Kanıt:** Telefonda ölçüm: "Ürün sayfası →" bağlantıları 19 px yüksek (ana sayfa ürün kartları, 11 dil), form onay kutusu 18×18 px, blog içerik yolundaki "Ana sayfa" 57×16 px, "Blog" 26×16 px.
- **Öneri:** Bu bağlantılara üst-alt dolgu verip en az 24 px (tercihen 44 px) yüksekliğe çıkarın.

**08-bogazici-19 · Açıklama ve başlık uzunlukları (düşük)**
- **Kanıt:** `sayfalar.json`: TR `/blog/restoran-aylik-islak-havlu-ihtiyaci/` 166, TR `/blog/islak-mendil-paket-tasarimi-ipuclari/` 162, BG `/bg/blog/topli-karpi-v-samoleta-i-na-yahtata/` 161, FR `/fr/` 163 karakter açıklama; FR ana sayfa başlığı 63 karakter.
- **Öneri:** Açıklamaları 155 karakterin altına, FR başlığı 60'ın altına kısaltın.

**08-bogazici-20 · "ve Oshibori" cümle içinde büyük harf (düşük)**
- **Kanıt:** TR ana sayfa meta açıklaması: "…ıslak mendil ve Oshibori. Ücretsiz numune…" (`hijyenlab-seo-basliklar.txt`, `hijyenlab-baslik-kodu.html`); TR paylaşım görseli `hijyenlab-paylasim-1200x630.jpg`: "Logolu ıslak havlu ve Oshibori".
- **Öneri:** İkisinde de "oshibori" küçük harf.

**08-bogazici-21 · Arapçada Oshibori iki farklı yazımla (düşük)**
- **Kanıt:** AR blog başlığı "ما هو Oshibori؟" (Latin harf, `ar-blog-oshibori-m.png`); AR ana sayfa açıklamasında "الأوشيبوري" (Arapça harf).
- **Öneri:** Tek yazım seçin (öneri: ilk geçişte "الأوشيبوري (Oshibori)", sonra hep Arapça harf).

**08-bogazici-22 · Atölye farklı yazı tipi ve ağır ilk açılış (düşük)**
- **Kanıt:** `atolye-tr-d.png`: atölye Arial/Helvetica, ana site Blinker. İlk açılışta ~2 MB indiriliyor; `cok-dil/assets/hijyenlab-logo.png` 3334 px genişliğinde, 132–150 px gösteriliyor.
- **Öneri:** (Atölye ekibine) Blinker kullanılsın, logo 300 px'e küçültülsün.

**08-bogazici-23 · Önizlemede İtalyanca sayfaların sekme başlığı İngilizce (düşük)**
- **Kanıt:** `ana-sayfa/it/index.html` ve 29 IT sayfasının tamamında `<title>Custom Printed Wet Wipes & Refreshing Towels | HijyenLab</title>`. Teslim paketinde İtalyanca başlık doğru ("Salviette rinfrescanti personalizzate con logo | HijyenLab"). Önizlemedeki diğer sayfalar da ana sayfa başlığını taşıyor.
- **Öneri:** Yayına etkisi yok; yalnız önizlemeye bakanlar yanılmasın diye önizleme başlıkları düzeltilebilir.

**08-bogazici-24 · WhatsApp olayında sayfa/ürün bilgisi ayrışmıyor (düşük)**
- **Kanıt:** Takip kodu WhatsApp tıklamasını yalnız `hl_whatsapp` / `hl_numune` / `hl_tekrar_siparis` olarak ayırıyor; ürün sayfalarındaki mesajlar aynı olduğu için GA4'te "hangi ürün WhatsApp getirdi" raporu çıkmaz.
- **Öneri:** WhatsApp olayına `urun` parametresi ekleyin (rulo, katli, mendil, oshibori, isitici). 01 numaralı bulgu düzelince bu ölçüm anlam kazanır.

---

## Yapılacaklar listesi (öncelik sırası)

**Bu hafta (satışı doğrudan artırır)**
1. Ürün sayfalarında WhatsApp mesajlarını ürüne özel yapın, 11 dil (01).
2. Bloglara alt şerit + yazı sonuna konuya özel WhatsApp düğmesi (02).
3. Ürün sayfasındaki "Logonuzla fiyat alın" ürünü atölyeye taşısın (03).
4. Masaüstü üst menü düğmesini WhatsApp ya da "Fiyat alın" yapın (07).

**Yayından sonraki 2 hafta**
5. Ürün ve blog sayfalarına paylaşım görseli atayın (04).
6. Yazı tipini siteden yükleme adımını zorunlu yapın (10), görselleri küçültün (14).
7. Tablet ürün ilk ekranı (08), Arapça 70–80°C satırı (09).
8. LinkedIn şirket sayfası + alt bilgi bağlantısı (12); Google İşletme Profili + Haritalar bağlantısı (13).
9. Ana sayfa H1 sırası (06).

**İlk ay**
10. Sayısal kanıt ve 2-3 müşteri cümlesi, bir otel bir restoran vakası (05).
11. Atölyede yükleme düğmesini yukarı alma ve yazı tipi (11, 22; atölye ekibiyle).
12. Küçük düzeltmeler: kontrast (17), dokunma alanları (18), açıklama uzunlukları (19), Oshibori yazımı (20, 21), blog görselleri (16), dil şeridi zamanlaması (15), WhatsApp olayına ürün bilgisi (24), önizleme başlıkları (23).
