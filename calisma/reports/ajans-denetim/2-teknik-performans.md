# HijyenLab site denetimi · 2. Teknik ve performans

Tarih: 12.12.2026 · Moderatör: teknik ve performans masası · 10 firmanın kıdemli uzmanları (simülasyon)

İncelenen:
- Önizlemenin yerel kopyası: 320 sayfa (11 dilde ana sayfa, ürün ve blog).
- Teslim paketi `calisma/teslim/`: eklenti zip'i açıldı, 1.051 satırlık PHP kodu ve 319 sayfanın verisi okundu.
- Bugünkü canlı site hijyenlab.com (yalnız dışarıdan, okuma amaçlı).

"Doğrulandı" kendi ölçümümüz demektir. "Şüphe" tahmindir, WordPress'e kurulmadan kesinleşmez. Ölçüm betikleri ve çıktılar raporun sonundaki ekte.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Teslim edilen içerik teknik olarak temiz (doğrulandı).**
   - 320 önizleme sayfasında konsol hatası yok, kırık istek yok, 390 px'te yatay kayma yok.
   - Paketteki 6.074 bağlantının hiçbiri kırık değil. Sayfaların istediği 599 görselin hepsi eklentinin içinde.
   - 320, 360, 768 ve 1024 px'te taşma yok.
   - Chrome, Firefox 155 ve Safari motoru (WebKit 26.6; iPhone 13, iPad ve masaüstü) aynı sonucu verdi.
   - Atölye kutusu üç tarayıcıda da açıldı.
2. **Hızı belirleyecek olan WordPress/The7 kabuğu (doğrulandı).**
   - Bugünkü canlı ana sayfa telefonda Lighthouse'tan 100 üzerinden 8 aldı: 9,6 MB, 205 istek, LCP 10,5 sn, ana işlem kilidi (TBT) 2,4 sn.
   - Yeni ana sayfa slider'ı ve 7 MB görseli kaldırır. Tema ve eklenti yükü ise kalır: yaklaşık 470 KB JS, 190 KB CSS, 300 KB yazı tipi ve 350 KB Google etiketi.
   - Önbellekten gelmeyen bir sayfanın sunucuda hazırlanması 3,7–3,9 sn sürüyor, önbellekten gelen 0,7 sn.
   - Adresin sonunda reklam parametresi olunca (`?gclid=` gibi) önbellek hiç devreye girmiyor. Reklamdan gelen ziyaretçi her seferinde yaklaşık 4 sn bekliyor.
3. **The7'nin stilleri yeni sayfalara karışıyor (doğrulandı, benzetimle).**
   - Yeni Türkçe ana sayfayı canlı sitenin The7 kabuğuna yerleştirip önizlemeyle karşılaştırdık.
   - 351 öğenin 200'den fazlasında temel yazı boyu 16 px'ten 15 px'e indi, satır aralığı 27 px'e çıktı.
   - Masaüstünde iletişim formu 25 px, alt bilgi sütunları 111 px uzadı. Form kutularına 10 px alt boşluk geldi.
   - Temanın `i{margin-top:4px}` kuralı ikonları kaydırıyor. Bazı bağlantıların alt çizgisi kayboluyor.
   - Onaylanan önizleme, canlıda birebir aynı görünmeyecek.
4. **Atölye için Cloudflare'e geçiş WordPress'i de etkileyebilir (şüphe, kod okumasıyla).**
   - Talimat hijyenlab.com'un DNS'ini Cloudflare'e taşıtıyor.
   - Web sitesi kaydı Cloudflare üzerinden geçirilirse (turuncu bulut) formun ziyaretçi başına koyduğu sınır işini yapamaz. Bu sınır 10 dakikada 5 gönderim. Sunucu bütün ziyaretçileri birkaç Cloudflare adresinden gelmiş görür ve yoğun saatte gerçek talepler reddedilebilir.
   - Cloudflare'in Rocket Loader gibi otomatik hızlandırma ayarları sayfa içi kodu bozabilir.
   - Talimatta bu konuda tek satır yok.
5. **Blog yazılarında yazı tipi geç gelince sayfa kayıyor (doğrulandı).**
   - Yazı tipi 1,5 sn gecikmeli geldiğinde ölçülen kayma (CLS):
     - Türkçe blog 01: 0,32
     - Türkçe blog 07: 0,35
     - Türkçe blog 08: 0,19
     - İngilizce blog 07: 0,16
   - Google'ın "iyi" sınırı 0,1.
   - Ürün sayfaları ve ana sayfa bu testte sağlam: 0,002–0,055.
   - Sebep: makalenin üstündeki yol satırı ve başlık alanı yazı tipi değişince 23 px kısalıyor, 800 px'lik makale bloğu yukarı kayıyor.

---

## 2. Ortak görüşler (10 uzmanın çoğu katılıyor)

### 2.1 Reklam ve yeni ziyaretçi trafiğinde sunucu yavaş
- **Nerede:** canlı sunucu, bütün diller, özellikle reklamdan gelen ziyaretler.
- **Sorun (doğrulandı):**
  - WP Fastest Cache önbellekten verince ilk yanıt 0,7 sn geliyor.
  - Adreste `?gclid=`, `?utm_…` ya da `?fbclid=` olunca 3,7–3,9 sn geliyor.
  - Sayfanın kendi notunda da üretim süresi 4,26 sn yazıyor.
  - Eklentinin "önbellek temizlendi" adımından sonra 11 dilin ilk ziyaretçileri de bu bekleyişi yaşar.
  - Telefonda bu tek başına LCP'yi 4 sn'nin üstüne iter.
- **Öneri:**
  - Önbellek eklentisi pazarlama parametrelerini yok saysın. WP Rocket ve LiteSpeed Cache bunu hazır yapıyor. WP Fastest Cache'in ücretsiz sürümü yapmıyor (şüphe).
  - Ya da Cloudflare'de bu parametreleri önbellek anahtarından çıkaran bir kural kurulsun.
  - Önbellek "ön yükleme" (preload) açılsın.
- **Öncelik:** reklam açıksa ya da yayınla birlikte açılacaksa **yayın öncesi şart**. Değilse yayından sonraki 30 gün.
- **Tahmini iş:** orta.

### 2.2 The7 stilleri yeni sayfalara karışıyor
- **Nerede:** bütün diller; ana sayfa, ürün ve blog sayfaları. Masaüstünde ve telefonda.
- **Sorun (doğrulandı, benzetim):**
  - Yeni içerik temel yazı boyu ve satır aralığını sayfadan miras alıyor. The7 bunları 15 px / 27 px yapıyor.
  - Önizlemede 16 px / normal satır aralığı var. Bloklar uzuyor, form ve alt bilgi büyüyor.
  - Temanın elle eklenmiş CSS'i (`i{margin-top:4px}` ve liste ile form kuralları) içeriğe değiyor.
  - Görüntü bozulmuyor, ama onaylanan tasarımla birebir aynı değil.
- **Öneri:**
  - Her `hl-` bölümünün köküne yazı boyu, satır aralığı, form kutusu ve ikon için küçük bir sıfırlama kuralı eklensin.
  - Ardından deneme sitesinde (staging) 390 ve 1366 px'te ekran görüntüsü karşılaştırması yapılsın.
  - Talimatta staging "öneri" olarak geçiyor. Bu iş için zorunlu olmalı.
- **Öncelik:** **yayın öncesi şart**.
- **Tahmini iş:** küçük. Kural birkaç satır, kontrol yarım gün.

### 2.3 Cloudflare'e geçişin WordPress'e yan etkisi
- **Nerede:** WEBMASTER_TALIMATI Ek A ve ATOLYE_CLOUDFLARE_KURULUM.md. Etki form gönderimine ve bütün sayfalara.
- **Sorun (şüphe, kod incelemesi):**
  - Form kodu ziyaretçiyi `REMOTE_ADDR` ile tanıyor (`hijyenlab-form-eposta.php`, 57. satır).
  - Web sitesi kaydı Cloudflare vekili üzerinden geçerse bu değer Cloudflare'in adresi olur. Form sınırı ziyaretçi başına değil, birkaç Cloudflare adresi başına çalışır.
  - Talimat "kayıtlar AYNEN korunur" diyor ama bulut rengini (proxy açık/kapalı) söylemiyor.
- **Öneri:** talimata tek bir cümle eklenmeli. İki yol var:
  - "www ve kök kaydı ilk aşamada 'DNS only' (gri bulut) kalsın."
  - Ya da proxy açılacaksa form kodu `CF-Connecting-IP` başlığını okusun ve Rocket Loader kapalı kalsın.
- **Öncelik:** **yayın öncesi şart** (DNS taşıması atölye için zaten şart).
- **Tahmini iş:** küçük.

### 2.4 Eski ölçüm kodlarının akıbeti belirsiz
- **Nerede:** canlı sitenin `<head>` bölümü, bütün diller.
- **Sorun (doğrulandı):**
  - Canlıda iki kod var: GTM-N2ZGRNSZ ve elle eklenmiş bir GA etiketi (`gtag/js?id=G-YTYTTW115Q`). İkisi de The7'nin başlık kodu alanından geliyor.
  - Eklentinin başlık kodu GA'yı sayfada zaten varsa yüklemiyor. Bu yüzden ölçüm eski koddan gelmeye devam eder; şeritteki seçime göre ölçümü başlatan yeni düzen boşa çıkar.
  - GTM kapsayıcısında da GA4 etiketi varsa ziyaretler iki kez sayılır (şüphe; kapsayıcı görülmedi).
  - WEBMASTER_TALIMATI'nda bu iki kod hakkında hiçbir şey yok. Konu yalnız `arsiv/` içindeki eski talimatta geçiyor.
- **Öneri:** talimata net bir adım eklensin: "The7 → Theme Options → Advanced'taki GTM ve gtag kodları kaldırılsın ya da GTM'de tutulacaksa GA4 etiketi tek yerden yüklensin". Kurulum sonu kontrol adımı GA'nın iki kez yüklendiğini zaten arıyor.
- **Öncelik:** **yayın öncesi şart** (raporlama doğruluğu için).
- **Tahmini iş:** küçük.

### 2.5 Blog yazılarında yazı tipi kayması
- **Nerede:** blog yazıları, Türkçe ve Latin harfli diller, telefonda. Ölçüm: TR 01, 07, 08 ve EN 07.
- **Sorun (doğrulandı):**
  - Yazı tipi geç gelince CLS 0,16–0,35.
  - Başlık kodu yalnız Blinker 600 ve 700 "latin" dosyalarını önceden yüklüyor. Türkçe karakterler (ş, ğ, İ) "latin-ext" dosyasında, gövde yazısı ise 400 ağırlıkta; ikisi de önceden yüklenmiyor.
  - Yedek yazı tipi (Helvetica/Arial) Blinker'dan çok daha geniş.
- **Öneri:** üç yoldan biri:
  - Yol satırı ve üst bilgi satırına sabit yükseklik vermek.
  - Ya da Arial için `size-adjust` ayarlı uyumlu bir yedek yazı tipi tanımlamak.
  - Ya da blogda 400 latin ve latin-ext dosyalarını da önceden yüklemek.
- **Öncelik:** yayından sonraki 30 gün. Google'ın saha verisi 28 günde birikir.
- **Tahmini iş:** küçük.

### 2.6 Görsel boyutları: biçim doğru, ölçüler büyük
- **Nerede:** ana sayfa (bütün diller), blog yazıları, telefon.
- **Sorun (doğrulandı):**
  - Bütün sayfa görselleri WebP. Bu iyi.
  - Açılış görselinde yalnız 800 ve 1200 px'lik iki boyut var. iPhone (3× ekran) 1200'lüğü indiriyor: 148–160 KB. LCP öğesi bu görsel.
  - Pantone görseli 1282×580 px ama ekranda 104×47 px gösteriliyor.
  - Blogdaki koku görselleri 400×400 px ama ekranda 68×68 px gösteriliyor.
  - Lighthouse'un hesabıyla kazanç: ana sayfada 94–98 KB, blogda 120 KB, ürün sayfasında 131 KB.
  - Ana sayfada 38 görselden yalnız 9'unda `srcset` var.
- **Öneri:** açılış görseline 480 ve 640 px'lik boyutlar ekleyin, küçük gösterilen görsellerin küçük kopyasını yapın.
- **Öncelik:** yayından sonraki 30 gün.
- **Tahmini iş:** küçük–orta.

### 2.7 Atölye kutusu ağır açılıyor
- **Nerede:** ana sayfadaki "Tasarım Atölyesi'ni başlatın" düğmesi, bütün diller.
- **Sorun (doğrulandı, yerel kopya):**
  - Düğmeye basınca 166–171 istek gidiyor: 130 ayrı JS, 29 CSS dosyası. Toplam sıkıştırılmamış 2,1–2,2 MB, sıkıştırılmış JS+CSS yaklaşık 600 KB.
  - Yavaş 4G ve 4× yavaş işlemciyle açılış süreleri:
    - Türkçe: 5,1 sn
    - İngilizce: 4,8 sn
    - Arapça: 10,9 sn (Arapça dil dosyası tek başına 220 KB)
  - Normal bağlantıda iPhone motorunda 1,3–1,4 sn, masaüstü Firefox'ta 0,5–0,7 sn.
  - Gömülü kutu Chrome, Firefox ve Safari motorunda sorunsuz.
  - Ana sayfa ile atölye arasındaki ileti alışverişinde adres kontrolü var (`e.origin` ve `e.source`). Bu iyi.
- **Öneri:**
  - Atölye derlemesinde JS dosyaları birleştirilip küçültülsün.
  - Dil dosyaları yalnız gereken metinleri yüklesin.
  - Ana sayfada düğme görünür olunca `atolye.hijyenlab.com`'a önden bağlantı (preconnect) kurulsun.
- **Öncelik:** yayından sonraki 30 gün. Arapça için de 30 gün.
- **Tahmini iş:** orta.

### 2.8 Kullanılmayan tema yükleri
- **Nerede:** bütün sayfalar.
- **Sorun:**
  - Doğrulandı:
    - Canlıda Google Fonts'tan Roboto ve Blinker ayrıca yükleniyor.
    - "Use Any Font" eklentisinin Noteworthy yazı tipi var.
    - Slider Revolution'ın CSS, JS ve 122 KB'lık yazı tipi yükleniyor.
    - The7'nin mobil üst menüsü geç yerleşiyor: bugünkü canlı sayfada da, benzetimde de telefonda 0,078'lik kayma ölçüldü.
  - Şüphe: bu kayma yeni sayfalarda da sürerse ürün sayfaları toplamda 0,1 sınırına dayanır.
  - Talimat Slider Revolution'ı kapatmayı ve Google Fonts'u kapatmayı "isteğe bağlı" sayıyor.
- **Öneri:**
  - Bu üç kapatma yayın gününe alınsın.
  - The7'de mobil üst menüye sabit yükseklik verilsin. Theme Options'ta bu ayar var (şüphe).
- **Öncelik:** yayından sonraki 30 gün. Slider ve Google Fonts kapatma yayın günü yapılabilir.
- **Tahmini iş:** küçük.

### 2.9 Teslim paketinin bakımı
- **Nerede:** `calisma/teslim/` ve `hijyenlab-kurulum.zip`.
- **Güçlü yanlar (doğrulandı):**
  - Kurulum tek eklentiyle yapılıyor ve ikinci kez çalıştırmak bir şey çoğaltmıyor.
  - Elle değiştirilmiş sayfaya dokunmuyor. "Her şeyi geri al" düğmesi var.
  - Ön kontrol listesi WP Fastest Cache'te "JS birleştir" ayarının açık olduğunu yakalıyor.
  - Kurulum sonunda her sayfayı açıp başlığı, canonical'ı, çift GA'yı ve yakınlaştırma kilidini denetliyor.
  - PHP söz dizimi kontrolünden temiz geçti. PHP 7.4 uyumlu.
- **Sorunlar (doğrulandı):**
  - Talimat "dosya 15 MB" diyor, zip 21,3 MB. Açılmış hâli 32 MB.
  - Eklenti sürümü 9 Aralık'tan beri 1.1.0. 11 Aralık'taki içerik değişikliği sürüme yansımamış, hangi paketin kurulu olduğu anlaşılmıyor.
  - Logo görselleri sunucuya kopyalanıyor ama Ortam Kütüphanesi'ne eklenmiyor. The7'nin logo seçicisi oradan seçtirir. WordPress varsayılanda SVG yüklemeye de izin vermez.
  - Pakette kare site simgesi yok. Mevcut logo 1200×459 px, WordPress'in istediği 512×512.
  - `teslim/` kökünde birbiriyle çelişen 5 talimat dosyası ve eski bölüm dosyaları duruyor:
    - SUNUCU_IHTIYAC_LISTESI form sınırını "dakikada 3" yazıyor. Kodda "10 dakikada 5, günde 150" var.
    - Aynı liste formu WPCode ile kurdurmak istiyor. Oysa eklenti formu kendisi kuruyor.
- **Öneri:**
  - Webmaster'a yalnız `HijyenLab_Webmaster_Paketi.zip` gitsin.
  - Talimattaki dosya boyu düzeltilsin.
  - Eklenti başlığına paket tarihi ve yeni sürüm yazılsın.
  - Kurulum logoyu Ortam Kütüphanesi'ne de eklesin ya da talimat "PNG'yi bilgisayara indirip yükleyin" desin.
  - 512×512 px'lik kare bir simge eklensin.
- **Öncelik:** zip ve talimat düzeltmesi **yayın öncesi şart**. Simge ve sürüm yayından sonraki 30 gün.
- **Tahmini iş:** küçük.

### 2.10 İçerik düzenlemesi geliştirici gerektiriyor
- **Nerede:** 319 sayfanın tamamı.
- **Sorun (doğrulandı):**
  - Her sayfa tek bir Elementor HTML kutusu: ana sayfa 205–233 KB, ürün sayfası yaklaşık 48 KB.
  - CSS her sayfanın içinde. Toplam 7,2 MB satır içi CSS var, 109 farklı blok.
  - Ana sayfada 206 `!important` var. Bu, temayla yapılmış bir "özgüllük savaşı"nın izi.
  - Telefon numarası 319 dosyada tekrar ediyor.
  - Webmaster Elementor'da tek bir kelimeyi değiştirirse o sayfa sonraki paket güncellemelerinden çıkar ("elle değiştirilmiş, dokunulmadı"). Bu bilerek yapılmış bir tasarım, ama işletme sahibine söylenmeli.
  - Ziyaretçi sayfadan sayfaya geçerken aynı CSS'i her seferinde yeniden indiriyor. Ana sayfa sıkıştırılınca 53 KB HTML; bunun yaklaşık 20 KB'ı CSS.
- **Öneri:**
  - Kısa vadede: "Metin değişikliği bize gelsin" kuralı yazıya geçirilsin.
  - İleride: ortak CSS tek bir önbelleğe alınabilen dosyaya taşınsın.
- **Öncelik:** ileride.
- **Tahmini iş:** büyük.

---

## 3. Farklı düşünenler

- **Nebula Web Engineering ile Kod Atölyesi Yazılım: yayın kararı.**
  - Nebula: deneme sitesinde gerçek Core Web Vitals ölçülmeden ve parametreli trafikteki 4 sn düzeltilmeden yayına çıkılmasın.
  - Kod Atölyesi: bugünkü site 8/100. Yeni içerik nasıl olsa çok daha iyi. Yayın ertelenmesin, hız işi 30 günde bitsin.
  - Moderatörün kararı: reklam açıksa Nebula, kapalıysa Kod Atölyesi.
- **Atlas Creative Network ile Kod Atölyesi: Cloudflare vekili.**
  - Atlas: yurt dışı ziyaretçi (Almanya, Arap ülkeleri) için Cloudflare vekili (turuncu bulut) ve önbellek açılsın, uzak ülkelerden gecikme düşer.
  - Kod Atölyesi: ilk gün gri bulut. Form IP ayarı ve WP Fastest Cache ile çakışma test edilince turuncuya geçilsin.
  - İki görüş, aşamalı plan olarak birleşebilir.
- **Nebula ile Kod Atölyesi: satır içi CSS.**
  - Nebula: tek ve önbelleğe alınan bir CSS dosyası istiyor.
  - Kod Atölyesi: satır içi CSS'in, temanın güncellemelerine karşı sayfayı yalıttığını, eklentiyle kurulumu da tek dosyaya indirdiğini savunuyor.
  - Bugün için Kod Atölyesi'nin görüşü kabul edildi.
- **Orbit UX Lab ile Polyglot Web Solutions: atölye açılış süresi.**
  - Orbit: ziyaretçi düğmeye basmadan, düğme göründüğünde atölyeye önden bağlantı kurulmasını istiyor.
  - Polyglot: asıl kazancın Arapça, Rusça, Bulgarca ve Yunanca dil dosyalarını (220–280 KB) küçültmekte olduğunu söylüyor.
  - Bu iki iş birbirini dışlamaz.
- **Sentinel QA & Launch: staging tartışmaya açık değil.**
  - Sentinel'e göre staging "öneri" değil "şart" olmalı. Eklenti sayfa yazıyor, eklenti kapatıyor, robots.txt değiştiriyor.
  - Lighthouse Social Group "geri al düğmesi var" diyerek daha rahat. Sentinel, geri almanın Yoast ve WPML önbelleklerinde iz bırakabileceğini hatırlattı (şüphe).
- **Mavi Kare Medya: AVIF.**
  - Mavi Kare, WebP yerine AVIF ile %20–30 daha küçük görsel önerdi.
  - Diğerleri bunu "ileride" saydı. Önce görsel ölçüleri düzeltilmeli.

---

## 4. Firma firma kısa notlar

**Kuzey Dijital (marka hikâyesi)**
- The7 kabuğunda ilk ekran düzgün; logo, başlık ve iki düğme yerinde (benzetim ekran görüntüsü). Ama satır aralığının açılması başlığın "sıkı" duruşunu biraz gevşetiyor.
- Ürün sayfalarındaki görseller ve ısıtıcı videosu (635 KB, yalnız masaüstünde iniyor) markayı taşıyor. Telefonda video inmiyor, poster görseli kalıyor. Doğru tercih.

**Pera Social (performans pazarlama)**
- Reklam tıklaması `?gclid=` ile gelir. Bu adreste ilk yanıt 3,7–3,9 sn, normali 0,7 sn. Reklam bütçesinin bir kısmı bekleme ekranına gider.
- Başlık kodundaki `url_passthrough` ve olay ölçümü (hl_form, hl_whatsapp, hl_atolye_talep) teknik olarak hazır. Eski gtag kaldırılmadan rakamlara güvenmek zor.

**Atlas Creative Network (uluslararası B2B)**
- Sunucu Türkiye'de, Apache (şüphe: barındırma yeri doğrulanmadı). Avrupa ve Körfez ziyaretçisi için Cloudflare önbelleği gerçek bir kazanç olur.
- `/yd/` atölyesinin güvenlik başlıkları (frame-ancestors) Türkçe sürümle aynı. Yabancı dil sayfalarında kutu boş kalma riski görmedik.

**Mavi Kare Medya (görsel üretim)**
- 694 WebP, 77 JPG (yalnız paylaşım görselleri) ve 1 MP4. Sayfadaki her `<img>` WebP.
- Pantone görseli 1282 px genişlikte ama 104 px gösteriliyor. Blogda 400 px'lik koku görselleri 68 px gösteriliyor. Küçük kopyaları üretmek bir saatlik iş.

**Lighthouse Social Group (güven, itibar)**
- Önizlemede erişilebilirlik puanı her sayfada 100, en iyi uygulamalar puanı 96.
- Çerez seçimi tarayıcıda saklanıyor. Özel pencerede (localStorage kapalı) kodlar hata vermeden çalışıyor; okuma ve yazma işlemleri korumalı.

**Kod Atölyesi Yazılım (WordPress)**
- Eklenti, kesilirse yeniden başlayabiliyor: sayfalar önce taslak açılıyor, işaretleniyor, en son yayımlanıyor. Bir isteğe 7 sayfa düşüyor, zaman aşımına karşı küçük tutulmuş.
- Kontrol adımı her sayfayı `?hlk=` ile açıyor. Bu önbelleği atladığı için sayfa başına yaklaşık 4 sn sürer. 319 sayfada yalnız kontrol 20 dakikayı geçebilir (şüphe). Talimattaki "15–25 dk" toplam süre iyimser; 45–60 dk denmeli.
- `sayfalar.json` zip içinde 0600 izinli. WordPress üzerinden yüklemede sorun olmaz. FTP yolunda izin korunursa dosya okunamaz ve "0 sayfa" görünür (şüphe). Ön kontrol bu dosyanın okunabilirliğine bakmıyor.

**Nebula Web Engineering (Core Web Vitals)**
- Önizleme, telefon ayarlı Lighthouse:
  - Ana sayfa TR, EN, RU: 80, 86, 80. LCP 3,5–4,2 sn, TBT 0 ms, CLS 0,002.
  - Rulo ürün sayfası: 98 (LCP 2,3 sn).
  - Blog: 83 (CLS 0,31).
  - Yerel sunucu sıkıştırma yapmadığı için ana sayfanın 205 KB HTML'i tam iniyor. Gerçekte bu 53 KB olur, ana sayfa puanı 90'a yaklaşır (şüphe).
- WordPress'te tahmin (şüphe):
  - Telefonda ana sayfa LCP 3–4,5 sn ("iyileştirme gerekli" bandı). Temanın 4 engelleyici CSS dosyası tek başına 1,5 sn kaybettiriyor.
  - CLS: ana ve ürün sayfaları 0,08–0,1, blog 0,2–0,4.
  - INP: yeni içeriğin JS'i hafif. Risk temada.
- Statik dosyalar 120 gün önbellekte kalıyor. Paket bir görseli aynı adla güncellerse eski ziyaretçi 120 gün eski görseli görür. Görsel değişince dosya adı da değişmeli.

**Orbit UX Lab (dönüşüm)**
- Telefonda iletişim formunun kutuları 16 px. iPhone'da dokununca sayfa büyümüyor (WebKit ile doğrulandı).
- Atölye telefonda açılınca kutu 366×564 px oluyor. "Sayfaya devam et" düğmesi görünür kalıyor, kullanıcı atölyede sıkışmıyor.

**Polyglot Web Solutions (çok dil)**
- Arapça atölyede yavaş ağda açılış 10,9 sn; Türkçede 5,1 sn. Fark Arapça dil dosyasından geliyor.
- Rusça, Bulgarca ve Yunanca sayfalarda Commissioner yazı tipi yalnız gerektiğinde iniyor (unicode-range). Rusça ana sayfada 153 KB yazı tipi var; Türkçede 98 KB.

**Sentinel QA & Launch (yayın kalitesi)**
- Kırık bağlantı ve eksik görsel denetimi sıfır hatayla geçti: 6.074 bağlantı, 599 görsel.
- Bugünkü canlıda `/llms.txt` ve olmayan adresler ana sayfaya 301 veriyor. Eklenti birincisini, talimatın 4.0 maddesi ikincisini düzeltiyor. Yayın günü iki adres de elle denenmeli.
- Canlı sayfanın kendisinde bir JS söz dizimi hatası var ("Unexpected end of input", temadan ya da eklentiden). Yeni içerikten gelmiyor. Yayın sonrası konsol kontrolünde yanlış alarm vermemesi için not edilmeli.

---

## 5. "Yayına hazır mı?" kararı: **ŞARTLI**

Teslim edilen içerik ve kurulum eklentisi teknik olarak yayına hazır. Hata, kırık bağlantı ve tarayıcı uyumsuzluğu bulmadık. Şartlar, içeriğin oturacağı WordPress, The7 ve Cloudflare ortamıyla ilgili.

**Yayın öncesi şartlar:**
1. Eklenti önce deneme sitesinde (staging) çalıştırılsın. The7 içindeki görünüm önizlemeyle 390 ve 1366 px'te karşılaştırılsın. `hl-` bölümlerine yazı boyu, satır aralığı, form ve ikon sıfırlaması eklensin. (2.2)
2. Cloudflare'e geçişte www ve kök kaydı gri bulut kalsın; ya da form kodu `CF-Connecting-IP` okusun ve Rocket Loader kapalı olsun. Bu, talimata yazılsın. (2.3)
3. Eski GTM ve elle eklenmiş gtag kodunun ne olacağı talimata yazılsın, GA tek yerden yüklensin. (2.4)
4. Reklam açıksa önbellek `gclid`/`utm`/`fbclid` parametrelerini yok saysın ve ön yükleme açılsın. (2.1)
5. Webmaster'a yalnız zip gitsin. Talimattaki dosya boyu ve süre düzeltilsin. (2.9)

**Yayından sonraki 30 gün:**
- Blog yazı tipi kayması (2.5).
- Açılış görseline 480 ve 640 px boyutları ve küçük görsel kopyaları (2.6).
- Atölye JS'inin birleştirilmesi, dil dosyaları ve önden bağlantı (2.7).
- Slider Revolution, Use Any Font ve Google Fonts kapatma; The7 mobil üst menü kayması (2.8).
- Kare site simgesi ve eklenti sürümü (2.9).
- 28. gün Search Console'daki Core Web Vitals raporunun okunması.

**İleride:** ortak CSS dosyası ve içerik düzenleme düzeni (2.10), AVIF.

---

### Ek: ölçüm yöntemi ve dosyalar

Hepsi `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-teknik/` içinde:

- `olc.js`: Playwright ile sayfa ağırlığı, LCP, CLS ve konsol hatası. Telefon: 390 px, yavaş 4G, 4× yavaş işlemci. Çıktılar `out/olc-*.json`.
- `lh/`: Lighthouse 12. Önizleme çıktıları `out/lh-*.json`, canlı sitenin taban ölçümü `out/lh-canli-tr.json`.
- `tarama.js`: 320 önizleme sayfasında hata, kırık istek ve taşma taraması.
- `tasma.js`: 320, 360, 768 ve 1024 px'te taşma denetimi.
- `linkler.py`: paketteki bağlantıların ve görsel dosyalarının denetimi.
- `tarayici.js`, `gomulu.js`, `atolye_tarayici.js`, `atolye.js`: WebKit (iPhone 13, iPad, masaüstü), Firefox ve Chrome'da sayfalar ve atölye. Ekran görüntüleri `out/br-*.png`, `out/gomulu-*.png`.
- `wp_sim_yap.py`, `wp_sim.js`, `wp_sim2.js`, `css_fark.js`: canlı The7 kabuğuna yeni içeriğin yerleştirilmesi ve hesaplanmış stil farkları. Ekran görüntüleri `out/wpsim-*.png`, `out/the7-*.png`.
  - Benzetimin sınırları: WPML'in sağdan sola CSS'i, Elementor'un sayfaya özel CSS'i ve eklentilerin altbilgi kodları gerçek kurulumdan farklı olabilir. Slider Revolution kaynaklı `prepareModuleHeight` hataları bu yüzden benzetimin yan ürünü sayılmıştır.
- `yalin_cls*.js`: başlık kodu ile içeriğin tek başına, yazı tipi 1,5 sn geciktirilerek ölçülen kayması.
- `css_kapsam.py`, `html_analiz.py`: CSS ve HTML'nin statik çözümlemesi.
