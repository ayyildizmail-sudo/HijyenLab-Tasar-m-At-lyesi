# 8 · Yayına hazırlık, kalite kontrol ve ölçüm (yayın kurulu toplantısı)

Tarih: 12.12.2026 · Bakış açısı: webmaster yarın sabah paketi açıp siteyi canlıya alacak.
İncelenenler: WEBMASTER_TALIMATI.txt, ATOLYE_CLOUDFLARE_KURULUM.md, MENU_LISTESI.txt, hijyenlab-kurulum.zip (eklenti kodu satır satır), HijyenLab_Webmaster_Paketi.zip (içindeki yedek-elle-kurulum/ ve arsiv/), arşivdeki EK_AYRINTILI_TALIMAT.txt, ELLE_KURULUM_TALIMATI.txt ve SUNUCU_IHTIYAC_LISTESI.txt. Bunlara ek olarak bugünkü canlı site (hijyenlab.com), DNS kayıtları, canlı GTM kapsayıcısı, atölye deposunun yayın dalı ve 11 dilin önizlemesi (2 ekran genişliği) incelendi.
İşaretler: **doğrulandı** = kendimiz gördük ya da ölçtük. **şüphe** = WordPress paneline girmeden kesinleştiremediğimiz tahmin.

Çalışma çıktıları (scratchpad):
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-yayin/` (açılmış eklenti ve paket, canlı site kopyaları, GTM kapsayıcısı, denetim betikleri, yayın günü test listesi: `yayin-gunu-test-listesi.md`).

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Atölye yarın çalışamaz (doğrulandı).** Talimat "atölye çalışmadan yayına alınmasın" diyor. Ama hijyenlab.com bugün hâlâ barındırma firmasının ad sunucularında (ns1/ns2.cprapid.com, TTL 24 saat). `atolye.hijyenlab.com` adresi yok (DNS "böyle bir ad yok" diyor). Alan adı Cloudflare'e bugün taşınsa bile, yayılması 24–48 saat sürer. Üstelik atölyenin yayın iş akışı ("Cloudflare yayını") GitHub'ın Actions ekranında görünmüyor. Sebebi: dosya varsayılan dalda değil, yalnız `yayin/hazirlik` dalında. O dalın son test çalıştırması da kırmızı (duman testi "worker restarted mid-request"; büyük olasılıkla geçici bir hata).
2. **Cloudflare'e geçiş e-postayı kesebilir (doğrulandı).** MX kaydı doğrudan `hijyenlab.com` adını gösteriyor. `mail` ve `www` de bu ada bağlı CNAME. Cloudflare kayıtları içe alırken kök kaydı "turuncu bulut" (proxy) yapar. Bu olursa info@hijyenlab.com'a gelen e-posta durur. Talimat yalnız "kayıtları aynen koruyun" diyor. "Proxy kapalı (gri bulut)" uyarısı yok. SSL modu ve e-posta gizleme ayarından da söz etmiyor.
3. **Google Ads dönüşümlerinin bir kısmı yayın anında durur (doğrulandı).** Canlı sitede GTM-N2ZGRNSZ çalışıyor. İçinde Google Ads hesabına (AW-16857503124) giden 3 dönüşüm etiketi var. Tetikleyicileri şunlar:
   - `callto` ya da `tel:` bağlantısı,
   - Joinchat düğmesi (`joinchat__button` / `JoinChat` olayı),
   - form gönderimi.

   Eklenti Joinchat'i kapatıyor. Sonuçta WhatsApp dönüşümü sıfıra düşer. Ayrıca GA4 iki kez yükleniyor: GTM içinde ve sayfada ayrıca gtag ile. Bu yüzden sayfa görüntülemeleri büyük olasılıkla iki kez sayılıyor (şüphe, DebugView ile kesinleşir). Talimatta GTM'den hiç söz edilmiyor.
4. **Eski adresler için yönlendirme planı yok; talimat sırası riskli (doğrulandı).** Bugün sitede olmayan her adres ana sayfaya 301 veriyor (/blog/, /oshibori/, /iletisim/, /urunler/, /hakkimizda/ … hepsi). Talimat 4.0 bu eklentiyi kapattırıyor; bu doğru. Ama önce eski adreslerin listesi çıkarılmıyor ve hiçbiri doğru yeni sayfaya yönlendirilmiyor. Ayrıca `/el/` bugün Yoast tarafından `/wp-content/uploads/2021/06/el.png` dosyasına 301 ile gidiyor; ortam kütüphanesinde adı "el" olan bir bayrak görseli var. Yunanca dili açıldığında bu çakışma ilk test edilecek yer olmalı.
5. **Talimatlar birbiriyle çelişiyor; yedek yol kırık (doğrulandı).**
   - Asıl talimat "toplam 1 saat" diyor. Atölye işi en az 2 gün sürüyor ve talimatın en sonunda, "Bitti." yazısının ALTINDA duruyor.
   - Arşivdeki belgelerde eski bilgiler var: WPForms, `hijyenlab-ana-sayfa` klasörü, atölyenin yalnız Türkçe olması, "dakikada 3 gönderim".
   - Elle kurulum (yedek yol), ana sayfa görsellerinin ve yazı tiplerinin durduğu `/wp-content/uploads/hijyenlab-site/` klasörünü hiç yükletmiyor. Eklenti çalışmazsa 11 ana sayfada görseller ve yazı tipi kırık çıkar.
   - Menü listesi EN/DE/FR/ES/AR/EL/BG/IT için "Ürünler" üst öğesini `/xx/#urunler` adresine bağlatıyor. Bu dillerde bölümün kimliği `product`; bağlantı boşa düşer.

---

## 2. Ortak görüşler (10 firmanın çoğu katılıyor)

### 2.1 Atölye için Cloudflare işini bugün başlatın; yayın tarihini buna göre koyun
- **Nerede:** WEBMASTER_TALIMATI "EK A", ATOLYE_CLOUDFLARE_KURULUM.md 1. ve 6. adımlar, atölye deposu.
- **Sorun (doğrulandı):**
  - Ad sunucuları hâlâ cprapid.com.
  - `atolye.hijyenlab.com` adı yok.
  - `deploy.yml` ("Cloudflare yayını") yalnız `yayin/hazirlik` dalında. GitHub, elle başlatılan iş akışlarını yalnız varsayılan daldan gösterir; varsayılan dal `claude/hijyenlab-tasarim-atolyesi-0x1tr1`. Webmaster "Actions → Cloudflare yayını" düğmesini bulamaz.
  - `yayin/hazirlik` dalının son "Test kapısı" çalıştırması başarısız (yerel duman testi, 503).
  - Olumlu taraf: `ozellik/cok-dil` dalı yayın dalına tamamen birleştirilmiş (0 ileride).
- **Öneri:**
  - Bugün alan adını Cloudflare'e alın.
  - `deploy.yml` dosyasını varsayılan dala da koyun ya da varsayılan dalı `yayin/hazirlik` yapın.
  - Testi yeniden çalıştırıp yeşil görün.
  - Talimatta "dal olarak `yayin/hazirlik` seçin" diye açık yazın.
  - EK A'yı talimatın en başına "0. adım, kurulumdan 2 gün önce" olarak taşıyın.
  - Atölye adresleri canlıda açılmadan eklentideki "Hepsini kur" düğmesine basılmasın. Bu düğme kurulumu yapar ve aynı anda siteyi yayına alır; ara bir "gizli" adım yok.
- **Öncelik:** yayın öncesi şart · **İş:** orta (bekleme süresi uzun)

### 2.2 Cloudflare'de ana site ve e-posta "gri bulut" kalsın
- **Nerede:** ATOLYE_CLOUDFLARE_KURULUM.md 1. adım.
- **Sorun (doğrulandı):**
  - MX kaydı `0 hijyenlab.com` adını gösteriyor. `www` ve `mail`, `hijyenlab.com` adına bağlı CNAME. SPF `ip4:31.210.57.74 +a +mx`. DKIM var, DMARC yok.
  - Kök kayıt proxy'ye alınırsa:
    - posta sunucusu Cloudflare'in IP'sine düşer ve e-posta durur;
    - SSL modu "Flexible" olursa, Really Simple Security'nin HTTPS yönlendirmesiyle sonsuz döngü çıkar;
    - Cloudflare'in "e-posta adresi gizleme" özelliği `mailto:info@…` bağlantılarını değiştirir;
    - form ucunda ziyaretçi IP'si yerine Cloudflare IP'si görünür ve "10 dakikada 5 gönderim" sınırı ortak IP'lere takılır (şüphe).
- **Öneri:**
  - Talimata şu satırı ekleyin: "hijyenlab.com, www, mail, ftp, cpanel, webmail, autodiscover: Proxy KAPALI (DNS only). Yalnız atölye Cloudflare'de."
  - İlk gün Rocket Loader ve e-posta gizleme kapalı kalsın.
  - Ad sunucusunu değiştirmeden önce kayıtları cPanel'deki DNS bölgesiyle tek tek karşılaştırın.
  - DMARC kaydını `p=none` ile ekleyin.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.3 GTM, GA4 ve Google Ads'i tek düzene getirin
- **Nerede:** canlı sitede `<head>` sonundaki GTM ve gtag kodu (The7 özel başlık kodu ya da bir başlık eklentisi; şüphe). GTM-N2ZGRNSZ kapsayıcısı ve GA4 yönetici ekranı.
- **Sorun (doğrulandı):**
  - GTM içinde GA4 Google etiketi (G-YTYTTW115Q) var. Aynı kimlik sayfada ayrıca gtag ile de yükleniyor.
  - Ads dönüşüm tetikleyicileri eski siteye göre kurulmuş: Joinchat düğmesi, `callto`, WPForms form gönderimi.
  - Yeni sayfalar ölçümü kendileri gönderiyor. Hem gtag olarak (`hl_whatsapp`, `hl_form` …) hem de GTM'in okuyabileceği `dataLayer.push({event:'hl_…'})` olarak.
  - Talimatta GTM ve Ads için hiçbir adım yok.
- **Öneri (yayından önce, ≈1 saat):**
  - a) Sayfadaki ikinci gtag bloğunu kaldırın; GA4 yalnız tek yerden yüklensin. Aynı bloktaki `google-site-verification` satırı SİLİNMEMELİ, yoksa Search Console doğrulaması düşer.
  - b) GTM'de WhatsApp dönüşümünü "Özel olay: `hl_whatsapp|hl_numune|hl_yazili_teklif`" ile tetikleyin. Form dönüşümü `hl_form` ile, atölye talebi `hl_atolye_talep` ile tetiklensin; atölye talebi için yeni bir Ads dönüşümü açın.
  - c) GTM'deki "Telefon Buton Tıklama", "Telefon Tıklama Form" ve "WhatsApp Button" GA4 olayları, yeni `hl_*` olaylarıyla aynı şeyi iki ad altında sayar. Birini kapatın.
  - d) GTM Önizleme ve GA4 DebugView ile 11 dilde birer tıklama deneyin.
- **Öncelik:** yayın öncesi şart (Ads kampanyası açıksa) · **İş:** orta

### 2.4 Yönlendirme haritası, sonra 404 eklentisini kapatma
- **Nerede:** WEBMASTER_TALIMATI 4.0.
- **Sorun (doğrulandı):**
  - Canlı site haritasında yalnız 8 adres var: ana sayfa ve 7 dilin eski ana sayfa adresi. Örnek: `/en/hijyenlab-wet-roll-towel-hot-towel/` → 301 → `/en/`; bunlar sorunsuz.
  - Google'ın, eski reklamların ya da QR kodların bildiği başka adresler olabilir (şüphe). 404 eklentisi kapanınca hepsi hata sayfasına düşer.
  - Yayımlanmış bir `test-anasayfa` sayfası var (200 dönüyor).
- **Öneri:**
  - Search Console → Sayfalar → "Dizine eklenmiş" listesini ve GA4'te son 16 ayın giriş sayfalarını dışa aktarın.
  - Ürün ve iletişim gibi anlamlı eski adresleri "Redirection" eklentisiyle yeni sayfalara 301 verin.
  - Ancak bundan sonra 404 eklentisini kapatın.
  - `test-anasayfa` sayfasını taslağa alın.
  - Yunanca etkinleşince `/el/` adresini açın. Görsele gidiyorsa ortam kütüphanesindeki `el.png` kaydının kısa adını değiştirin.
- **Öncelik:** yayın öncesi şart · **İş:** küçük–orta

### 2.5 Talimat paketini tek ve tutarlı hâle getirin
- **Nerede:** paket kökü ve arsiv/.
- **Sorun (doğrulandı):**
  - "1 saat" yazıyor; gerçekte menüler (11 dil × 9 öğe), testler ve GTM birlikte en az 1 iş günü tutar.
  - Eklenti 15 MB yazıyor; gerçek boyut 20,3 MB. Paylaşımlı sunucuda yükleme sınırına takılma olasılığı daha yüksek.
  - SUNUCU_IHTIYAC_LISTESI form ucunu "WPCode'a PHP yapıştırın" diye anlatıyor ve "dakikada 3, 4.'sü reddedilir" diyor. Eklentideki kod "10 dakikada 5, günde 150" uyguluyor. Bu kabul testi yanlış sonuç verir: 4. gönderim geçer.
  - Ayrıca 3 saniyeden hızlı gönderilen form sessizce "tamam" der ama e-posta gitmez. Hızlı deneme yapan biri bunu "form bozuk" diye okur.
  - ELLE_KURULUM EK A eski: GitHub deneme sürümü, `LOGO_VISION_API_KEY` (bir görsel tanıma servisi anahtarı), "tasarım" alt alanı, göçler 0000–0003.
  - EK_AYRINTILI tamamen eski: WPForms `[wpforms id="1388"]`, `hijyenlab-ana-sayfa` görsel klasörü, 10 dil, atölye yalnız Türkçe.
- **Öneri:**
  - Webmastere yalnız zip gitsin; teslim/ kökündeki eski txt'ler gitmesin.
  - Arşiv belgelerinin her birinin başına "GEÇERSİZ" yazın.
  - SUNUCU'nun kabul kontrolünü koda göre düzeltin: "6. gönderim reddedilir; formu en az 3 sn sonra gönderin".
  - ELLE 1.4'e `hijyenlab-site` klasörünü ekleyin ve klasörü yedek pakete koyun.
  - Menü listesinde üst öğeyi "#" yapın.
- **Öncelik:** yayın öncesi şart (kısa düzeltmeler) · **İş:** küçük

### 2.6 Önbellek ve tema katmanını yayın anında sabitleyin
- **Nerede:** WP Fastest Cache, The7 ve Elementor ayarları.
- **Sorun:**
  - Canlıda WP Fastest Cache JS'leri küçültüp birleştiriyor: ana sayfada 34 `wpfc-minified` JS var (doğrulandı).
  - Önbellek dosyası TR'de 28.11, EN'de 06.11 tarihli, yani uzun süredir temizlenmemiş (doğrulandı).
  - Elementor'da Google Fonts açık (doğrulandı).
  - Eklentinin ön kontrolü "JS birleştir" için yalnız ⚠️ veriyor. Talimat ise yalnız ❌ için "önce düzeltin" diyor; webmaster ⚠️'yi geçebilir.
  - The7'nin alt bilgisi ürün ve blog sayfalarında görünecek. Şu an "© 2022" yazıyor. EL/BG/IT için alt bilgi ve üst menü çevirisi yoksa Yunanca sayfada Türkçe alt bilgi çıkar (şüphe).
- **Öneri:**
  - Kurulumdan önce WP Fastest Cache'te "Combine JS / Render Blocking JS" kapatılsın. İlk hafta yalnız HTML önbelleği ve sıkıştırma açık kalsın.
  - Kurulumdan sonra "Tüm önbelleği sil", ardından mobil önbelleği de silin.
  - The7 alt bilgi yılını güncelleyin ve WPML Dize Çevirisi'nde 3 yeni dili doldurun.
  - Elementor → Ayarlar → Google Fonts "Kapalı".
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.7 WPML'de otomatik çeviri kapalı olsun (şüphe ama yüksek etkili)
- **Nerede:** WPML → Ayarlar → Çeviri modu (canlıda Gelişmiş Çeviri Düzenleyicisi ATE yüklü; `wpml/ate/v1` doğrulandı).
- **Sorun:** "Her şeyi otomatik çevir" açıksa, eklenti 29 Türkçe sayfayı yayımlar yayımlamaz WPML kendi çevirilerini başlatabilir. Bunlar eklentinin kurduğu EN/DE… sayfalarıyla aynı çeviri grubuna yazılır; sonuç çakışma ve çeviri kredisi harcamasıdır.
- **Öneri:** kurulumdan önce "Yalnız seçtiklerimi çevir" moduna alın. Eklentinin kurduğu çevirilerde "WordPress düzenleyicisi" kalsın.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.8 Sitede yapay zekâ bağlantısı kalmasın
- **Nerede:** canlı sitenin REST listesi.
- **Sorun (doğrulandı):**
  - `/wp-json/mcp/mcp-adapter-default-server` (yapay zekâ ajanları için MCP sunucusu) açık.
  - `elementor-mcp-composer` eklentisi ve Elementor AI uçları var.
  - İş kuralı "site hiçbir yapay zekâ servisine bağlı olmamalı" diyor.
- **Öneri:**
  - MCP adaptörü ve Elementor MCP Composer eklentilerini devre dışı bırakın.
  - Elementor → Ayarlar'da AI özelliğini kapatın.
  - ELLE EK A'daki görsel tanıma anahtarı satırını silin.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.9 GA4 hazırlığı: yalnız "önemli etkinlik" işaretlemek yetmez
- **Nerede:** WEBMASTER_TALIMATI 4.4.
- **Sorun:**
  - Olaylar `bolum`, `dil`, `metin`, `urun`, `adim`, `yontem`, `icerik`, `hedef` parametreleriyle geliyor (doğrulandı). GA4'te "özel tanım" olarak kaydedilmezse raporda görünmez.
  - Yayın günü yapılan test tıklamaları gerçek dönüşüm gibi sayılır.
  - Deneme sitesinde (staging) başlık kodu GA4'ü de çalıştırır; deneme trafiği gerçek veriye karışır.
  - Yeni başlık kodu GA'yı ancak çerez izni verilince yükler. Eski kod izinsiz yüklüyordu (doğrulandı). Bu yüzden yayından sonra oturum sayısında belirgin bir düşüş beklenmeli; bu bir hata sayılmamalı.
- **Öneri:**
  - GA4 → Özel tanımlar: yukarıdaki 8 parametreyi etkinlik kapsamında kaydedin.
  - Veri saklama süresini 14 aya çıkarın.
  - Ofis IP'sini "iç trafik" olarak tanımlayın.
  - Deneme sitesinde başlık kodunun GA kısmını kapatın ya da `hostname` filtresi koyun.
  - Yayın günü için bir GA4 "not"u (annotation) ekleyin.
- **Öncelik:** yayın öncesi şart (tanımlar) · **İş:** küçük

---

## 3. Farklı düşünenler

- **Atölye olmadan yayın.**
  - Kod Atölyesi ve Nebula diyor ki: "Ana site paketi hazır, eklenti sağlam. Atölye kutusunun altında zaten WhatsApp/e-posta seçeneği var. Önce siteyi yayına alalım, atölye 2 gün sonra gelsin."
  - Sentinel QA ve Orbit UX karşı çıkıyor. 11 ana sayfanın her yerinde "Fiyat alın" atölyeye iniyor, kutu da boş görünüyor; iframe yüklenmezse gösterilen bir yedek mesaj yok (şüphe). İlk izlenim bozulur, ayrıca yayından hemen sonra ikinci bir kurulum turu gerekir.
  - Çoğunluk kararı: yayın tarihi atölyeye göre kaydırılsın.
- **Ana sitenin de Cloudflare proxy'sine alınması.**
  - Nebula hız ve önbellek için "turuncu bulut" istiyor.
  - Sentinel, Kod Atölyesi ve Polyglot ilk ay gri bulutta kalmayı istiyor: e-posta, SSL döngüsü, form IP sınırı, Wordfence ve WP Fastest Cache etkileşimi aynı gün test edilemez.
  - Ortak nokta: proxy kararı yayından 2–4 hafta sonraya bırakılsın.
- **GTM mi, sayfadaki gtag mi?**
  - Pera Social GTM'de kalmayı istiyor; Ads dönüşümleri orada.
  - Sentinel GTM'in tamamen kaldırılmasını ve Ads dönüşümlerinin GA4'ten içe aktarılmasını savunuyor; daha az parça, daha az çift sayım.
  - İkisi de kabul ediyor: GA4 yalnız tek yerden yüklenmeli.
- **Elle kurulum yedeği.**
  - Kod Atölyesi'ne göre bu yedek yol zaten kullanılmayacak; düzeltmek zaman kaybı.
  - Sentinel, eklenti sunucuda çalışmazsa (eski PHP, yükleme sınırı) elde tek yol bu olduğu için en azından görsel klasörü eksikliğinin kapatılmasını istiyor.

---

## 4. Firma firma kısa notlar

- **Kuzey Dijital (marka hikâyesi)**
  - Yayın günü sosyal medya paylaşımı atölye açılmadan yapılmasın; paylaşım görselleri "Tasarım Atölyesi" vaat ediyor.
  - Ürün ve blog sayfalarında görünen tema alt bilgisi "© 2022" diyor (doğrulandı); yeni marka diliyle çelişiyor.
- **Pera Social (performans ve reklam)**
  - Ads hesabındaki 3 dönüşüm (AW-16857503124) eski tetikleyicilere bağlı. WhatsApp dönüşümü yayın anında durur (doğrulandı).
  - Akıllı teklif kullanılıyorsa kampanyalar 1–2 hafta "öğrenme" moduna düşer. Yayından önce dönüşümleri yeni olaylara bağlayın ve Ads'te yayın günü için not düşün.
  - Gelişmiş dönüşümler (otomatik e-posta toplama) açık; yeni formda e-posta alanı WhatsApp mesajına gidiyor, bu yüzden eşleşme düşebilir (şüphe).
- **Atlas Creative Network (uluslararası B2B)**
  - Yabancı dillerde atölye `/yd/?lang=xx` olarak doğru bağlanmış (11 dosyada doğrulandı). `/yd/?lang=tr` girilirse İngilizce açılması doğru bir koruma.
  - Yayın günü her dilde bir "teklif talebi" deneyip yönetim panelinde dil etiketini görün.
- **Mavi Kare Medya (görsel üretim)**
  - 686 görsel adresinin tamamı eklentideki dosyalarla eşleşiyor; eksik dosya 0 (doğrulandı). 101 dosya hiç kullanılmıyor ama zararsız.
  - Paylaşım görselleri eklentiyle `/hijyenlab-site/` klasörüne gidiyor. Yayından sonra Facebook Paylaşım Hata Ayıklayıcı ile 11 ana sayfayı "yeniden kazıyın"; yoksa eski "KARGO ÜCRETSİZ" kartı önbellekte kalır.
- **Lighthouse Social Group (itibar ve güven)**
  - Form 3 saniyeden önce gönderilirse sessizce "tamam" diyor ama e-posta gitmiyor (doğrulandı, kod). Gerçek bir müşteri buna takılmaz ama ekip kendi denemesinde "form çalışmıyor" alarmı verir.
  - Talep e-postası info@hijyenlab.com'a gidiyor ve atölye taleplerinin e-posta bildirimi yok. Yayın günü panel ve WhatsApp için bir "nöbetçi" belirleyin.
- **Kod Atölyesi Yazılım (WordPress)**
  - Eklenti kodu düzgün: PHP sözdizimi hatası yok. Tekrar çalıştırmak bir şeyi çoğaltmıyor. Elle değiştirilen sayfaya dokunmuyor. Yarıda kalanı taslakta tutuyor. "Geri al" ayarları da geri yüklüyor.
  - Kontrol adımı sunucunun kendi sayfasını açmasıyla (loopback) çalışıyor; Wordfence bunu kısıtlarsa "⚠️ açılamadı" satırları çıkar (şüphe).
  - Ön kontrolde ⚠️ satırları da "önce düzelt" listesine alınmalı.
- **Nebula Web Engineering (performans)**
  - WP Fastest Cache birleştirme ayarı açık. Önbellek dosyaları haftalardır yenilenmemiş (doğrulandı).
  - Yayın günü PageSpeed ölçümünü önbellek ısındıktan sonra, her dilin ana sayfası için bir kez yapın.
  - Elementor "arka plan görselini geç yükle" ve "kapsayıcı" özellikleri açık. Eklenti tek kapsayıcı kurduğu için sorun beklemiyoruz (şüphe düşük).
- **Orbit UX Lab (dönüşüm)**
  - Önizlemede 11 dil × 2 genişlik (390 ve 1440 px) denendi: JS hatası yok, yatay kayma yok, Arapça sağdan sola, iframe dil parametreleri doğru (doğrulandı).
  - Atölye olayları yalnız ana sayfaya gömülü atölyeden ölçülüyor. "Tam ekranda açın" ile açılan atölyede talep GA4'e düşmez, bu yüzden dönüşüm eksik sayılır (doğrulandı, kod: olay dinleyicisi yalnız gömülü sayfada). Raporlamada bu not edilmeli.
- **Polyglot Web Solutions (çok dil)**
  - Menü listesinde 8 dilde üst öğe yanlış çapaya gidiyor: ana sayfa kimliği `product` (doğrulandı).
  - `/el/` adresi bugün `el.png` dosyasına yönleniyor (doğrulandı).
  - Yeni dillerde (el, bg, it) The7 başlık düğmesi, alt bilgi ve dil seçici metinleri WPML Dize Çevirisi'nde boş kalabilir (şüphe).
- **Sentinel QA & Launch (kalite ve ölçüm)**
  - Atölye yayın iş akışı GitHub ekranında görünmüyor. Son test kırmızı. Alan adı Cloudflare'de değil (üçü de doğrulandı).
  - GA4 iki kaynaktan yükleniyor (doğrulandı), dolayısıyla büyük olasılıkla çift sayım var (şüphe).
  - Talimattaki form kabul testi koda uymuyor (doğrulandı).

---

## 5. Talimatlar: tam mı, açık mı, sırası doğru mu?

**İyi olanlar**
- Tek eklenti yaklaşımı.
- Ön kontrol listesi.
- Parça parça kurulum (zaman aşımına dayanıklı).
- "Geri al" düğmesi.
- 404 testi.
- 6 elle işin net yazılması.

**Eksik ya da yanlış sırada olanlar** (önerilen yeni sıra):
- **−2 gün:** alan adını Cloudflare'e alın (gri bulut), DMARC, atölye yayını ve kabul testi, `deploy.yml` sorunu. (Şu an talimatın en sonunda.)
- **−1 gün:** eski adres listesi ve Redirection kuralları. GTM/Ads değişiklikleri hazırlanır ama yayımlanmaz. GA4 özel tanımları. WPML çeviri modu. WP Fastest Cache birleştirmeyi kapatma. MCP ve AI eklentilerini kapatma. Deneme sitesinde provadan geçirme.
- **Yayın günü:** sabah, düşük trafik saatinde yedek; "Hepsini kur"; 404 eklentisini kapatma; logo; menüler; GTM sürümünü yayımlama; önbelleği temizleme; test listesi; Search Console.
- **+1 gün:** GA4 önemli etkinlikleri işaretleme, Ads dönüşüm kontrolü, paylaşım önbelleğini yenileme.
- Talimatta hiç yok: GTM/Ads, Cloudflare proxy/SSL/MX uyarısı, yönlendirme haritası, The7 alt bilgi çevirisi, WPML otomatik çeviri, yayın sorumlusu ve "geri dön" karar kuralı.

---

## 6. Yayın günü ne ters gidebilir? (kısa liste)

- **WPML:**
  - el/bg/it eklenince `/el/` adresi görsele gidebilir.
  - Otomatik çeviri açıksa çift sayfa oluşabilir.
  - Yeni dillerde menü yoktur; 11 dilin menüsü elle kurulana kadar "Ürünler" açılmaz.
- **The7:**
  - Yükleme ekranı ve "yukarı çık" düğmesi eklentinin CSS'iyle gizleniyor.
  - Tema "Sayfa başlığı" alanı ürün sayfalarında ikinci bir başlık gösterebilir (şüphe; bir ürün sayfasında kontrol edin).
  - Alt bilgide 2022 yılı ve çevrilmemiş metin görünebilir.
- **Önbellek:**
  - WP Fastest Cache birleştirme açık kalırsa ana sayfa kodları (sıcak/serin geçişi, referans kayması, atölye başlat, form) bozulabilir.
  - Mobil önbellek ayrı tutulur ve unutulursa telefonda eski sayfa görünür.
  - Cloudflare proxy açılırsa ikinci bir önbellek katmanı eklenir.
- **Görseller:** eklenti dosyaları `/wp-content/uploads/hijyenlab-site|hijyenlab-yeni-sayfalar|hijyenlab-blog/` klasörlerine kopyalıyor (toplam 787 dosya). Klasör yazma izni yoksa ❌ çıkar. Elle yolda `hijyenlab-site` hiç yükletilmiyor.
- **Atölye:**
  - Alan adı hazır değilse 11 dilde kutu boş kalır.
  - Atölye yalnız `www.hijyenlab.com` ve `hijyenlab.com` içinde açılır (frame-ancestors doğrulandı), bu yüzden deneme sitesinde boş görünür.
  - Ölçüm yalnız `https://atolye.hijyenlab.com` kaynağından kabul edilir. Geçici olarak workers.dev adresi kullanılırsa atölye olayları GA4'e düşmez.
- **Form (WPForms yok):**
  - Form WhatsApp'ı dolu mesajla açar ve arka planda e-posta ucunu çağırır.
  - WP Mail SMTP canlıda kurulu (doğrulandı), ama bağlı olup olmadığı bilinmiyor (şüphe).
  - 3 saniye kuralı ve "10 dakikada 5 gönderim" sınırı nedeniyle test sonuçları yanlış okunabilir.
- **Çerez şeridi ve GA4:** GA4 izin verilmeden yüklenmez (yeni kod). Ama eski gtag bloğu sayfada kalırsa GA4 yine izinsiz yüklenir (izin varsayılanı "reddedildi" olduğu için çerezsiz çalışır). Ayrıca GTM'deki Ads etiketleri çalışmaya devam eder.
- **Yönlendirme ve 404:** 404 eklentisi kapanınca bilinmeyen eski adresler gerçek 404 verir. Bu doğru davranış, ama harita yoksa trafik kaybı olur.
- **Zamanlama:** "Hepsini kur" 10–20 dakika sürer. Bu sürede bazı diller yeni, bazıları eski görünür. Düşük trafik saatinde yapın.

---

## 7. Geri dönüş (rollback) planı

1. **Karar kuralı (yayın sorumlusu verir, 15 dakika içinde).** Şunlardan biri varsa geri dönülür:
   - TR ya da EN ana sayfa açılmıyor veya düzeni bozuk;
   - form ya da WhatsApp çalışmıyor;
   - 3 ya da daha fazla dilde atölye boş;
   - e-posta gelmiyor.

   Tek dilde küçük bir sorun geri dönüş sebebi değildir; o dil eski hâliyle düzeltilir.
2. **1. seviye, birkaç dakika: eklentide "Her şeyi geri al".** Kurulan sayfalar çöp kutusuna gider. Ana sayfalar, Joinchat, çerez eklentisi, Yoast, WPML dilleri, robots ve llms dosyaları eski hâline döner.

   Kendiliğinden DÖNMEYENLER, elle yapılacaklar:
   - "All 404 Redirect" eklentisini yeniden açın, yoksa eski adresler 404 verir;
   - menülere eklenen 8 öğeyi silin, yoksa çöpe giden sayfalara bağlantı kalır;
   - logoyu eski hâline getirin;
   - GTM'de önceki sürümü geri yayımlayın (GTM → Sürümler → önceki sürüm → Yayınla);
   - WP Fastest Cache'te tüm önbelleği temizleyin.
3. **2. seviye: UpdraftPlus ya da panel yedeğinden tam geri yükleme.** WordPress'te sipariş tutulmadığı için veri kaybı riski düşük. Atölye talepleri ayrı veritabanında (D1) durur, bu adımdan etkilenmez.
4. **Atölye ve Cloudflare geri alınmaz.** Ad sunucusunu geri çevirmek yine 24–48 saat sürer. Bu yüzden Cloudflare kalıcı altyapı sayılmalı. Gri bulut kararı da bunun için önemli.
5. **Hazırlık:** yayından önce menülerin ekran görüntüsü ve GTM'in mevcut sürüm numarası not edilir. Yedeğin geri yüklenebildiği deneme sitesinde bir kez denenir.

---

## 8. Yayından sonra izleme

- **İlk 2 saat:**
  - GA4 Gerçek zamanlı: `hl_*` olayları 11 dilden gelmeli.
  - GTM Önizleme: Ads dönüşümleri tetiklenmeli.
  - info@ adresine form e-postası gelmeli.
  - Atölye panelinde deneme talebi görünmeli.
- **İlk hafta, her gün:**
  - GA4 olay sayıları (`hl_form`, `hl_whatsapp`, `hl_atolye_talep`) eski Joinchat/form dönemiyle karşılaştırılır. Oturum düşüşü beklenir (izin şeridi), tıklama oranlarına bakılır.
  - Ads → Dönüşümler: "kayıt yok" uyarısı olmamalı.
- **Search Console:**
  - Mümkünse alan adı (DNS) mülkü ekleyin; www, kök ve atolye alt alanının hepsini kapsar.
  - `sitemap_index.xml` gönderin. 11 ana sayfa ile birer ürün ve blog sayfası için "URL denetimi → Dizine eklenmesini iste".
  - Her hafta "Sayfalar" raporunda 404, "yönlendirmeli sayfa", "Google başka bir standart seçti" satırlarına bakın.
  - 28. günde Core Web Vitals raporu.
  - Bing Webmaster'a Search Console'dan içe aktarma yapın; küçük bir iş.
- **Kesintisiz çalışma izleme (UptimeRobot / Better Stack ücretsiz):** 5 dakikada bir şunlar denetlensin:
  - `https://www.hijyenlab.com/` (sayfada "hl-atolye-uygulama" metni aranır);
  - `/en/` ve `/ar/`;
  - `https://atolye.hijyenlab.com/?lang=tr`;
  - `https://atolye.hijyenlab.com/yd/?lang=en`;
  - `https://www.hijyenlab.com/wp-json/hijyenlab/v1` (form ucunun yüklü olduğunu gösterir);
  - SSL ve alan adı bitiş tarihi uyarıları.

  Uyarılar e-posta ve telefona gelsin.
- **Atölye:**
  - Cloudflare Workers → Metrikler'de hata oranı izlenir.
  - D1 yedeği için depodaki `docs/YEDEK_VE_GOC.md` haftalık uygulanır.
  - `admin-spoof-check` betiği yayından sonra bir kez çalıştırılır.

---

## 9. Yayın günü test listesi (11 dil)

Tam liste: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-yayin/yayin-gunu-test-listesi.md`

Özeti: her dil (tr en de fr es ru ro ar el bg it) için gizli pencerede, telefonda (390 px) ve bilgisayarda (1440 px) 12 kontrol yapılır:
1. Ana sayfa açılıyor (200) ve dil seçici aynı dile gidiyor.
2. Çerez şeridi çıkıyor. "Reddet" seçilince GA isteği gitmiyor, "Kabul et" seçilince gidiyor.
3. "Ürünler" menüsünde 6 sayfa var ve her biri açılıyor.
4. Blog açılıyor ve 21 kart var.
5. Atölye başlıyor. TR'de fiyat görünüyor, diğer dillerde TL hiçbir yerde yok. AR sağdan sola.
6. Form: 3 saniyeden sonra gönderiliyor, WhatsApp açılıyor ve info@ adresine e-posta geliyor (her dilde değil; TR, EN ve AR'de).
7. WhatsApp, e-posta ve telefon bağlantıları çalışıyor. Telefon yalnız TR'de üstte görünüyor.
8. Sayfa kaynağı: başlık ve açıklama Yoast'taki gibi; canonical kendi adresi; hreflang 11 dil ve x-default → /en/; viewport'ta `maximum-scale` yok.
9. Görsellerde kırık yok, yatay kayma yok.
10. `/olmayan-xyz/`, `/xx/olmayan-xyz/` adresleri 404 veriyor; eski adresler doğru yere 301 veriyor.
11. GA4 DebugView'da `hl_dil_secimi` ve `hl_whatsapp` olayları doğru `dil` değeriyle görünüyor.
12. Paylaşım kartı (og:image) o dilin görseli.

Dile özel ek kontroller:
- EL: `/el/` görsele gitmemeli.
- RU, BG, EL: Commissioner yazı tipi yüklenmeli.
- DE: alt bilgide Impressum bağlantısı olmalı.
- IT: başlıklar İtalyanca olmalı.

---

## 10. Canlıya çıkmadan önce hâlâ eksik olanlar

1. hijyenlab.com'un Cloudflare'e alınması (gri bulut), `atolye.hijyenlab.com` yayını ve atölyenin kabul testi.
2. `deploy.yml` dosyasının varsayılan dala alınması ve yayın dalında yeşil test.
3. GTM: tek GA4 yüklemesi, Ads dönüşümlerinin yeni olaylara bağlanması, eski GA4 olaylarının kapatılması.
4. Eski adres listesi ve Redirection kuralları. `test-anasayfa` sayfasının kapatılması.
5. WPML çeviri modu. The7 alt bilgisi ve başlığının el/bg/it çevirisi. Alt bilgi yılı.
6. WP Fastest Cache'te birleştirmenin kapatılması. Elementor Google Fonts kapalı.
7. MCP ve Elementor AI bağlantılarının kapatılması.
8. GA4 özel tanımları, iç trafik filtresi, 14 ay saklama.
9. Talimat düzeltmeleri: sıra, süre, zip boyutu, form kabul testi, menü çapası, elle yoldaki `hijyenlab-site` klasörü, arşivdeki eski belgelerin "GEÇERSİZ" diye işaretlenmesi.
10. Yayın sorumlusu ve nöbetçi (WhatsApp, panel, e-posta), geri dönüş karar kuralı, yayın saati.

---

## 11. "Yayına hazır mı?" kararı

**ŞARTLI. Yarın için HAYIR.** Ana site paketi teknik olarak sağlam:
- kırık görsel ve bağlantı yok;
- 319 sayfa 11 dilde tutarlı;
- eklenti güvenli biçimde tekrar çalıştırılabiliyor ve geri alınabiliyor.

Ama talimatın kendisi atölyeyi şart koşuyor ve atölyenin altyapısı bugün yok. En erken yayın, alan adı Cloudflare'e taşındıktan 2–3 gün sonra.

Şartlar:
- (1) atölye canlı ve 11 dilde kabul testi geçti;
- (2) e-posta kayıtları gri bulutta, deneme e-postası geliyor;
- (3) GTM ve Ads dönüşümleri yeni olaylara bağlı, GA4 tek kaynaktan yükleniyor;
- (4) yönlendirme haritası kuruldu, sonra 404 eklentisi kapatıldı;
- (5) WP Fastest Cache birleştirme kapalı ve WPML otomatik çeviri kapalı;
- (6) MCP ve AI eklentileri kapalı;
- (7) talimat düzeltilmiş tek zip olarak gönderildi ve deneme sitesinde provadan geçti.
