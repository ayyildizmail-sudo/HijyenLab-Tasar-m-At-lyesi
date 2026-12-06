# HijyenLab yeni web sitesi: 5 firmanın bağımsız denetimi, ortak karar raporu

**Tarih:** 6 Aralık 2026
**Hazırlanış:** Beş denetim raporu ve beş toplantı notu birleştirildi. Bu rapora yeni görüş eklenmedi; her iddia bir firma raporuna dayanıyor.

> Not: Bu raporda "Firma 1–5" diye geçen denetçiler gerçek firmalar değil; her biri ayrı ayrı çalıştırılmış, farklı uzmanlık rolü verilmiş yapay zekâ denetçileridir.

**Firmalar:**
- **Firma 1 (F1):** B2B ve üretici firmalara kurumsal site yapan web ajansı
- **Firma 2 (F2):** Avrupa merkezli, çok dilli ve uluslararası SEO ajansı
- **Firma 3 (F3):** Sosyal medya ve marka ajansı
- **Firma 4 (F4):** Performans ve kod kalitesi odaklı yazılım stüdyosu
- **Firma 5 (F5):** UX, dönüşüm optimizasyonu ve metin ajansı

**Sık geçen terimler (kısaca):**
- **RTL:** Sağdan sola yazılan diller (Arapça).
- **Canonical:** Bir sayfanın Google'a "asıl adresim budur" dediği etiket.
- **hreflang / x-default:** Google'a "bu sayfanın diğer dillerdeki karşılıkları şunlar" diyen etiketler. x-default, dil eşleşmeyen ziyaretçiye gösterilecek varsayılan sayfa.
- **WPML:** Sitedeki çok dilliliği yöneten WordPress eklentisi.
- **LCP:** Sayfanın ana görselinin ya da en büyük öğesinin ekrana gelme süresi. Google'ın "iyi" sınırı 2,5 saniye.
- **CLS:** Sayfa açılırken içeriğin kayma miktarı. Google'ın "iyi" sınırı 0,1.
- **E-E-A-T:** Google'ın içerik kalitesinde baktığı deneyim, uzmanlık, yetkinlik ve güvenilirlik.
- **Şema (JSON-LD):** Sayfanın arka planında Google'a ürün, makale ve şirket bilgisini düzenli biçimde veren kod.
- **OG görseli:** Sayfa WhatsApp, LinkedIn gibi yerlerde paylaşıldığında çıkan önizleme görseli.
- **Tuzak alan (honeypot):** Formda insanlara görünmeyen, robotları yakalamak için konan gizli alan.
- **Lazy-load:** Görselin ancak ekrana yaklaşınca yüklenmesi.

---

## 1. Özet

- **Genel notlar (10 üzerinden), 1. tur:** F1 6,9 · F2 7,0 · F3 6,4 · F4 6,9 · F5 7,0.
- **Toplantıdan sonra güncellenen notlar:** F3 6,4 → **6,0**, F4 6,9 → **6,6**. F1, F2 ve F5 yeni bir genel not vermedi.
- Beş firma da teslimi ortalama bir ajans işinin üstünde buluyor: somut ürün bilgisi, 11 dilde ayrı paket görselleri, 231 sayfada kırık bağlantı yok, hafif görseller.
- **En kritik 5 konu (beş firmanın ortak kararı):**
  1. Arapça ana sayfa telefonda yaklaşık 10.000 px yana taşıyor; ilk ekran beyaz açılıyor.
  2. Türkçe ana sayfadaki ana fiyat aracı (Tasarım Atölyesi) "DENEME" sürümü; talep kaydetmiyor.
  3. Açılış fotoğrafları CC BY / CC BY-SA lisanslı, ama sitede fotoğrafçı adı ve lisans gösterilmiyor (lisans ihlali).
  4. Otel zinciri ve kamu kurumu logoları yazılı izin kanıtı olmadan, ilişki ima eden sahnelerle kullanılıyor.
  5. Canlı sitede yabancı dillerin canonical etiketi Türkçe sayfayı gösteriyor; düzeltme webmasterın elle yapacağı adıma bırakılmış.
- **Genel kanaat:** Teknik temel sağlam; ama yayından önce hukuki riskler (lisans, logo, CE, "en iyi", geri dönüşüm, GDPR), satış akışı ve kurulum düzeni düzeltilmeli. Kurulum 231 sayfanın elle yapıştırılması demek; firmaların ortak tahmini **35–50 saat**. Yapay zekâ metni konusunda ceza riski düşük, asıl eksik deneyim izi (yazar, tarih, fabrika fotoğrafı).

---

## 2. Nasıl yapıldı

- **1. tur:** Beş firma `calisma/teslim/` klasöründeki 231 HTML sayfasını (11 ana sayfa, 66 ürün sayfası, 154 blog sayfası), başlık kodunu, şema ve SEO dosyalarını, talimatları birbirinden habersiz denetledi. Hiçbiri dosya değiştirmedi. Ölçümler Playwright ile yapıldı; hiçbir hız ölçümüne WordPress teması (The7), Elementor ve WPML yükü dahil değil.
- **2. tur (toplantı):** Her firma diğer dördünün bulgularına KATILIYORUM / KISMEN / KATILMIYORUM dedi, kendi bulgularını güncelledi ve 15 maddelik bir öncelik listesi önerdi.
- **Bu rapordaki ölçüt:** En az 4 firmanın kendi bulgusuyla ya da toplantıda KATILIYORUM diyerek desteklediği konu "ortak karar" sayıldı. KISMEN destek sayılmadı. Önem derecesi çoğunluğun verdiği derecedir.

---

## 3. Ortak kararlar

Her maddede: **Önem** (çoğunluk) · **Destek** (5 firmadan kaçı) · **Bulgular** (kimlikler), ardından sorun, kanıt ve önerilen çözüm.

### 3.1 Görsel

**3.1.1 Açılış fotoğraflarında lisans atfı yok**
- **Önem:** Kritik · **Destek:** 5/5 · **Bulgular:** F3-03, F1-39, F4-44, F5-35
- **Sorun ve kanıt:** Açılış fotoğrafları (`gorseller/*-otel-logolu-islak-havlu-*.webp`) Flickr'dan CC BY ve CC BY-SA lisanslı. Kaynak listesi `calisma/acilis/otel-dil/tum-adaylar-kaynaklar.txt` ve `kaynak.json`. Sayfalarda "CC BY", fotoğrafçı adı ya da kaynak hiç geçmiyor. `NOTLAR.md` satır 305'te fotoğrafçı adlarının bilerek gösterilmeyeceği yazıyor. Bu lisanslar atıf şartı koyar; atıf yoksa kullanım lisans ihlalidir. "Sorumluluğu kullanıcı üstlendi" notu ihlali ortadan kaldırmaz (F3, F5).
- **Çözüm:** Fotoğrafın köşesine küçük bir "Foto: ad · lisans" atfı eklenmeli (`kaynak.json` bu metinleri zaten içeriyor) ya da fotoğraflar lisanslı veya HijyenLab'ın kendi çekimleriyle değiştirilmeli.

**3.1.2 Otel zinciri ve kamu kurumu logoları izin kanıtı olmadan kullanılıyor; referans iddiası dillere göre değişiyor**
- **Önem:** Kritik (F1, F3, F5 kritik; F2 yüksek; F4 ilk turda düşük dedi, ayrıntı 4. bölümde) · **Destek:** 5/5 · **Bulgular:** F1-04, F2-12, F2-22, F3-04, F4-30, F4-42, F5-04
- **Sorun ve kanıt:**
  - Referans şeridinde 40'tan fazla logo var: Hilton, Hyatt, Four Seasons, Jandarma, İletişim Başkanlığı, TÜBİTAK, BOTAŞ, İBB, valilikler vb.
  - Açılış görselinde Sheraton, Swissôtel, Rixos, Mövenpick paketleri tanınabilir otel fotoğraflarının üzerinde; AR'de Hilton paketi bir Hilton otel fotoğrafının üzerinde. "Resmi kurumlarda" karesinde Avrupa Parlamentosu salonu var. Bu kurgu "bu otel bizim müşterimiz" algısı yaratıyor (F3-04).
  - `NOTLAR.md` satır 249'da yazılı izin kaydı yalnızca Avrupa Parlamentosu için var (F3, F5 doğruladı).
  - Numune bölümünde TR "Sheraton, Swissôtel, Rixos ve Mövenpick'in tercihi", EN ve diğer 9 dilde "…Hilton and Mövenpick" yazıyor (F4 ve F5 grep ile doğruladı).
- **Çözüm:** Her marka ve kurum için yazılı izin ya da tedarik kanıtı dosyalanmalı; izni olmayanlar çıkarılmalı. Kamu amblemleri için ayrıca hukuk görüşü alınmalı. Paket, aynı markaya ait olmayan otel fotoğrafıyla eşleştirilmemeli. "Tercihi" cümlesi bütün dillerde aynı markaları saymalı.

**3.1.3 Ürünün, tesisin ve ekibin gerçek fotoğrafı yok**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F3-05, F1-08, F4-39, F5-11
- **Sorun ve kanıt:** Ürün görselleri 3B paket maketi. "Tüm ürünlerimizi kendi tesisimizde üretiyoruz", "Flekso baskı hattımız" denen bölümlerde fotoğraf yok. Oshibori sahne fotoğraflarında oshibori görünmüyor (boş uçak koltuğu, yelkenli, otel lobisi).
- **Çözüm:** Baskı hattı, klişe, paketleme, numune kutusu, ısıtıcıdan çıkan sıcak havlu ve müşteri masaları için gerçek çekim (F3 yarım günlük çekim öneriyor). Bu çekim, lisanslı fotoğraf sorununu (3.1.1) da çözer.

**3.1.4 Bütün ana sayfa görselleri, logo ve Atölye kişisel bir GitHub Pages hesabından geliyor**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F1-06, F2-21, F3-10, F4-03, F5-16, F5-29
- **Sorun ve kanıt:** Her ana sayfada 59–61 (F1) ya da 104–105 (F3) GitHub adresi var; şemadaki şirket logosu da aynı yerde. Bugün 332 görselin hepsi açılıyor ve yerel kopyalarla birebir aynı (F2, F4). Ancak hesap kişiye ait; depo silinir ya da adı değişirse ana sayfa görselsiz kalır. Önbellek süresi 10 dakika (`max-age=600`, F4 ölçtü). Görsel arama değeri hijyenlab.com'a değil github.io'ya gidiyor. Kurumsal alıcı logosunu kişisel adlı bir alan adına yüklüyor (F5).
- **Çözüm:** Görseller `/wp-content/uploads/hijyenlab-ana-sayfa/` altına, Atölye `tasarim.hijyenlab.com` adresine taşınmalı, uzun önbellek süresi verilmeli. Taşınana kadar `preconnect` eklenebilir (F5).

**3.1.5 Yabancı diller için paylaşım (OG) görseli eksik**
- **Önem:** Yüksek (F3); F2 orta-yüksek diyor · **Destek:** 5/5 · **Bulgular:** F3-06
- **Sorun ve kanıt:** Talimat 9 yabancı dile İngilizce paylaşım görseli veriyor; 220 alt sayfa için paylaşım görseli tanımlanmamış; HTML'lerde `og:` etiketi yok.
- **Çözüm:** 11 dilde ana sayfa kartı; ürün başına şablondan üretilmiş kart; blog için öne çıkan görsel kuralı.

**3.1.6 Küçük görsel konuları (hepsi düşük önem)**
- **Referans logolarının alt metni hep aynı** ("Logolu ıslak havlu paketi"): F2-22 · Destek 5/5. Kurum adı (izin varsa) alt metne yazılmalı.
- **Ürün sayfalarında emoji ikonlar** (✋ ✓ ★ ☀ 🍽 🏨): F1-33, F5-18 · Destek 5/5. Ana sayfadaki SVG ikon setiyle değiştirilmeli.
- **Üç blog yazısında hiç görsel yok** (blog 05, 09, 10): F1-38 · Destek 5/5.
- **TR tasarım görselinde İngilizce "Refreshing towel" yazısı:** F2-23 · Destek 4/5 (F1 kısmen).

### 3.2 Tasarım

**3.2.1 Arapça ana sayfa telefonda yana taşıyor, ilk ekran beyaz**
- **Önem:** Kritik · **Destek:** 5/5 · **Bulgular:** F1-02, F2-24, F3-01, F4-01, F5-34
- **Sorun ve kanıt:** `hijyenlab-ana-sayfa-ar.html` satır 1187'deki gizli tuzak alan `left:-9999px` ile gizlenmiş. Sağdan sola düzende bu alan sayfayı sola doğru genişletiyor. Ölçüm: telefonda `scrollWidth` 10.389 px (görünür alan 390 px), masaüstünde 11.439 px (F4'te 1366 px genişlikte 11.365 px). Canlı `/ar/` sayfası `<html dir="rtl">` döndürüyor, yani sorun yayında birebir oluşur. Aynı kod 11 dilin hepsinde var. F5 başta "mobilde yatay kayma yok" demişti; rtl kabuğuyla yeniden ölçünce hatayı doğruladı. F5, tuzak alan düzeltildikten sonra da yaklaşık 38 px taşma kaldığını ölçtü (kaynağı doğrulanmadı).
- **Çözüm:** `left:-9999px` yerine yöne bağlı olmayan gizleme (`position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%)`) ya da form kapsayıcısına `position:relative;overflow:hidden`. 11 dosyada düzeltilip gerçek telefonda test edilmeli. Tek satırlık bir değişiklik.

**3.2.2 Ana sayfa telefonda çok uzun; satış akışı aşağıda kalıyor**
- **Önem:** Orta (F3 yüksek diyor) · **Destek:** 5/5 · **Bulgular:** F1-27, F2-33, F3-35, F4-34, F5-25
- Ayrıntı ve rakamlar bölüm 6b'de.

**3.2.3 Telefonda ilk ekranı çerez kutusu ve dil şeridi kaplıyor**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-21, F2-27, F5-10
- **Sorun ve kanıt:** Çerez kutusu yaklaşık 170 px (F2). "Logonuzla fiyat alın" ve "Hemen arayın / WhatsApp" düğmeleri ilk ekranda görünmüyor. Alt şerit, yukarı çık düğmesi ve çerez kutusu birlikte ekranın yaklaşık dörtte birini kaplıyor (F1).
- **Çözüm:** Telefonda ince, tek satırlık çerez şeridi; dil önerisi çerez seçiminden sonra gösterilsin; ikisi aynı anda çıkmasın.

**3.2.4 "Yukarı çık" düğmesi satış düğmesinin ve rozetin üstüne biniyor**
- **Önem:** Düşük · **Destek:** 5/5 · **Bulgular:** F2-26, F1-21
- **Çözüm:** Düğme ilk ekranda gizli kalsın ya da alt şeridin üstüne taşınsın.

**3.2.5 Renk kontrastı yetersiz**
- **Önem:** Orta (F3 yüksek, F2 düşük diyor) · **Destek:** 5/5 · **Bulgular:** F1-22, F2-27, F3-13, F4-07
- **Sorun ve kanıt:** Açılıştaki pasif sekmeler ("Cafe ve restoranlarda") 3,44:1 (F1) ya da 2,6–3,4:1 (F3); WCAG AA 4,5:1 istiyor. Pantone yıl etiketleri `#8a949e` beyaz üzerinde 3,08:1 (F3, F4). Blogda metin içi bağlantılar çevre metinle 1,47:1 (F4).
- **Çözüm:** Pasif sekme rengini açmak (en az `rgba(255,255,255,.75)`), gri yazıyı `#5f6b76` ya da daha koyuya çekmek, metin içi bağlantılara alt çizgi.

**3.2.6 Marka yazı tipi Blinker Kiril, Yunan ve Arap harflerini desteklemiyor**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F2-25, F3-14, F4-27, F5-17
- **Sorun ve kanıt:** RU, BG, EL ve AR'de başlıklar Arial/Helvetica'ya düşüyor. Arapça için yazı tipi yüklenmiyor (`Noto Sans Arabic` yalnızca 2 kuralda adı geçiyor). Ana sayfa parçası Blinker'ı kendisi yüklemiyor, temaya güveniyor; ürün ve blog sayfaları yüklüyor.
- **Çözüm:** Arapça için Noto Kufi / IBM Plex Sans Arabic, Kiril ve Yunan için bilinçli bir yedek yazı tipi; hepsi yerel olarak ve tek yerden yüklenmeli.

**3.2.7 Erişilebilirlik ayrıntıları**
- **Isıtıcı videosu otomatik ve döngüyle oynuyor, durdurma düğmesi yok** (WCAG 2.2.2; video 650 KB, `preload` yok): F4-06, F1-32, F3-26 · Destek 5/5 · Önem orta–düşük (F3, F4 orta; F1, F2 düşük). Duraklat düğmesi, `preload="none"`, hareket azaltma tercihinde otomatik oynatmama.
- **Form alanlarında odak halkası neredeyse görünmüyor** (`outline:none` yerine %12 opaklıkta gölge): F5-18 · Destek 5/5 · Düşük. En az 2 px, tam opak odak çizgisi.
- **Gizlilik penceresinin ekran okuyucudaki adı "Kapat"** (`aria-label="Kapat"`): F4-08 · Destek 5/5 · Düşük-orta. Pencere kendi başlığına bağlanmalı.
- **Küçük dokunma alanları** (telefonda 8–10, masaüstünde 22–23 öğe 24 px'in altında): F3-31, F4-31 · Destek 5/5 · Düşük.

**3.2.8 Arapça sayfa yönü temaya bırakılmış**
- **Önem:** Düşük · **Destek:** 4/5 (F5 kısmen) · **Bulgular:** F2-32
- **Sorun:** Parçanın kendisinde kökte `dir="rtl"` yok; canlıda tema veriyor. Tema ya da WPML ayarı değişirse Arapça düzen bozulur.
- **Çözüm:** HTML parçasının en dış kapsayıcısına `dir="rtl" lang="ar"`; kurulum listesine "AR'de `<html dir="rtl">` var mı" kontrolü.

### 3.3 Yazılım ve hız

**3.3.1 Ana fiyat aracı (Tasarım Atölyesi) deneme sürümü, talep kaydetmiyor**
- **Önem:** Kritik (F4 başta yüksek dedi, toplantıda kritiğe çıkardı) · **Destek:** 5/5 · **Bulgular:** F1-01, F3-02, F4-02, F5-01
- **Sorun ve kanıt:** TR ana sayfadaki iframe deneme sürümünü açıyor. Açılan sayfada "DENEME" ve "Özel prototip · Hiçbir gerçek sipariş veya ödeme alınmaz" yazıyor (F4). `SUNUCU_IHTIYAC_LISTESI.txt`: "talep kaydı ve e-posta kapalı ('Yerel önizleme hazır. Gönderim yapılmadı.')" ve "yalnızca 3 ürünü kabul ediyor; 30×30, 30×35, mendil ve Oshibori talepleri reddediliyor". Buna karşın sayfa "fiyat teklifiniz anında hazır" diyor ve 10 "fiyat al" bağlantısı bu bölüme iniyor. Sorun yalnızca TR'de; diğer 10 dilde bu bölüm WhatsApp ve e-posta akışına çevrilmiş (F2, F3, F4 doğruladı).
- **Çözüm:** Atölye kendi alt alan adında talep kaydı ve e-posta bildirimiyle çalışana kadar TR'de de "Logonuzu WhatsApp'tan / e-postayla gönderin" akışı kullanılmalı. F1 kabul testi öneriyor: 7 ürünün hepsinde talep info@ adresine düşmeli. F3, sosyal medya reklamlarının bu düzeltmeden önce başlatılmamasını öneriyor.

**3.3.2 Yabancı dil blogları sitede olmayan "Design Studio"ya yönlendiriyor**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F5-03, F4-43
- **Sorun ve kanıt:** EN blog 05, 06, 11, 12 ve DE, ES blog 06 "Design Studio / Designstudio / Estudio de diseño" diyor. EN, DE ve AR ana sayfalarında iframe yok (`<iframe` sayısı 0); bağlantı `/en/#hl-atolye-uygulama` adresine gidiyor ve orada araç yok.
- **Çözüm:** Bu ifadeler ana sayfadaki "Send your logo (WhatsApp / e-mail)" akışıyla aynı dile çekilmeli.

**3.3.3 "Sizi arayalım" formu aslında WhatsApp açıyor; e-posta kurulmazsa talep kayboluyor**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F1-09, F5-02, F2-31, F4-22
- **Sorun ve kanıt:** Düğme "Sizi arayalım" diyor, tıklanınca `wa.me` açılıyor. Arka plandaki `fetch('/wp-json/hijyenlab/v1/talep')` isteği PHP parçası kurulmamışsa 404 alıyor ve hata sessizce yutuluyor. WhatsApp kullanmayan kurumsal masaüstü kullanıcısının talebi hiçbir yere düşmüyor.
- **Çözüm:** `hijyenlab-form-eposta.php` ve WP Mail SMTP ana sayfayla aynı gün kurulmalı; form önce e-posta göndermeli, "Talebiniz alındı" onayı göstermeli; WhatsApp ayrı ve isteğe bağlı ikinci düğme olmalı; düğme metni yaptığı işle uyumlu olmalı.

**3.3.4 Form PHP'sinde güvenlik zayıflıkları**
- **Önem:** Düşük (F4 orta diyor) · **Destek:** 5/5 · **Bulgular:** F1-31, F2-31, F4-22
- **Sorun:** Kaynak kontrolü "içerir" mantığıyla yapılıyor (`hijyenlab.com.example.org` de geçer); Origin/Referer yoksa kontrol atlanıyor. IP sınırı `REMOTE_ADDR` ile; Cloudflare ya da vekil sunucu arkasında bütün ziyaretçiler aynı IP görünür ve dakikada 3 gönderimden sonra gerçek müşteriler de engellenir. Nonce yok.
- **Çözüm:** Tam eşleşmeli kaynak kontrolü (`wp_parse_url`), gerçek IP için `CF-Connecting-IP`, nonce ya da Cloudflare Turnstile.

**3.3.5 Masaüstünde açılışta içerik kayıyor (CLS)**
- **Önem:** Yüksek (F3, F5 ve F2 yüksek; F1 orta-yüksek; F4 ortaya indirdi) · **Destek:** 5/5 · **Bulgular:** F4-04, F5-27, F3-39, F2-10
- **Sorun ve kanıt:** Masaüstü CLS 0,16–0,28 (F4 0,16–0,28; F5 aralıklı 0,16–0,20; F3 yeniden ölçünce 0,21–0,28; F1 yazı tipiyle 0,176–0,267; F2 TR'de 0,267). Kayan öğeler açılıştaki `hl-ic`, `hl-cerceve`, `hl-sol`. "İyi" sınır 0,1. Telefonda CLS 0–0,05. Kök neden konusunda firmalar ayrışıyor (bölüm 4).
- **Çözüm:** Yazı tipini önceden yükleme ve `font-display`/`size-adjust` ayarı; dil şeridi ve çerez kutusu için önceden yer ayırma ya da `position:fixed`; açılış kapsayıcısına sabit yükseklik. Yayından sonra PageSpeed ile doğrulama.

**3.3.6 92 KB satır içi CSS her sayfada ve her dilde yeniden iniyor**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-24, F2-35, F3-36, F4-05, F5-28
- **Sorun ve kanıt:** TR ana sayfa 226 KB (gzip ile 65 KB): satır içi CSS 92 KB, JS 17–21 KB, gömülü base64 görsel 30 KB. Tarayıcı önbelleğinden yararlanamıyor. F4'e göre CSS'in tahminen %30–40'ı tekrar (doğrulanmadı).
- **Çözüm:** Ortak CSS ve JS tek, önbelleklenebilir bir dosyaya (`hl.css`, `hl.js`) alınmalı; sayfaya yalnızca içerik kalmalı.

**3.3.7 Ürün sayfalarında lazy-load yok, bazı görseller gereğinden büyük**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-23, F4-29, F5-24
- **Sorun ve kanıt:** 66 ürün sayfasında `loading="lazy"` sayısı 0. Oshibori sayfası ilk açılışta 740 KB (F1), telefonda 1,34 MB (F4). 640 px görsel 201 px alanda gösteriliyor (F4).
- **Çözüm:** Ekranın altındaki görsellere `loading="lazy" decoding="async"`, `srcset/sizes` (400, 640, 800), açılış görseline `fetchpriority="high"`.

**3.3.8 Google Fonts dışarıdan ve iki kez yükleniyor**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-25, F2-30, F4-23
- **Sorun:** Ürün ve blog sayfaları Blinker'ı `fonts.googleapis.com`'dan çekiyor; tema zaten yerelden yüklüyor (EK talimat 15c), yani çift yükleme. AB'de Google Fonts'un uzaktan yüklenmesi Münih Bölge Mahkemesi'nin 20.01.2022 kararında GDPR ihlali sayılmıştı.
- **Çözüm:** Yazı tipleri yerel olarak ve tek kaynaktan sunulmalı.

**3.3.9 Ürün ve blog sayfalarında tıklamalar ölçülmüyor**
- **Önem:** Yüksek (F3, F5 yüksek; F4 orta) · **Destek:** 5/5 · **Bulgular:** F3-12, F4-45, F5-37
- **Sorun ve kanıt:** Ürün ve blog sayfalarında `dataLayer` ve `gtag('event'` sayısı 0 (F1, F2, F5 doğruladı). WhatsApp, telefon ve numune tıklamaları Analytics'e düşmüyor.
- **Çözüm:** Ana sayfadaki olay ölçüm kodu site geneline (başlık koduna) taşınmalı; sosyal bağlantılar için UTM standardı belirlenmeli.

**3.3.10 Çerez altyapısı ikiye bölünmüş**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F2-28, F3-22, F1-37
- **Sorun ve kanıt:** Ana sayfada ayarlı çerez şeridi, diğer sayfalarda başlık kodunun ürettiği yalnızca "Reddet / Kabul et" şeridi var. Alt sayfalarda "Çerez ayarları" bağlantısı yok; gizlilik bağlantısı ziyaretçiyi ana sayfaya (`/#gizlilik`) götürüyor. Alt bilgideki `#cerez-ayarlari` bağlantısının hedefi sayfada yok (F1-37; F2 ve F5 bunu orta önemde görüyor, çünkü izni geri çekmenin yolu). GTM içinden de GA4 çalışıyorsa ziyaretlerin iki kez sayılma riski var (doğrulanmadı).
- **Çözüm:** Tek onay bileşeni; her sayfada "Çerez ayarları" bağlantısı; GA4'ü tek yoldan yükleme; GTM Önizleme ile test.

**3.3.11 Küçük kod hataları (düşük önem)**
- **Oshibori ürün sayfalarında kapanmamış `<div>`** (11 dilde 59 açılış, 58 kapanış): F4-25 · Destek 5/5.
- **Bölüm kimlikleri dillere göre karışık** (AR'de `id="product"` ile `id="sicak-soguk"` yan yana): F1-36 · Destek 5/5.
- **Dil önerisi şeridi her zaman ana sayfaya gönderiyor:** F2-10 · Destek 4/5 (F1 kısmen). Şerit şimdilik yalnızca ana sayfalarda olduğu için etkisi sınırlı.

### 3.4 Metin

**3.4.1 Mikrodalga talimatı teknik olarak yanlış, güvenlik uyarısı yok**
- **Önem:** Orta (F5 yüksek, F2 düşük; ayrıntı 4. bölümde) · **Destek:** 5/5 · **Bulgular:** F1-16, F2-17, F3-17, F4-20, F5-05
- **Sorun ve kanıt:** "Isıtıcı yoksa mikrodalga fırında ortalama 100°C'de 10 saniye yeterli." Mikrodalgada sıcaklık değil güç (W) ayarlanır. Kapalı paketin şişmesi ve buhar yanığı için uyarı yok. Aynı ifade bütün dillerde var (DE "bei rund 100 °C"); F1 toplam 18 geçiş saydı. F5 ayrıca kolonyalı (alkollü) paketin ısıtılmaması uyarısının ürün sayfalarında olmadığını, oysa blog 09'un "Kolonyalı ürünler ısıtılmaz" dediğini tespit etti.
- **Çözüm:** "800 W'ta yaklaşık 10 saniye; paketi açarken buhara dikkat edin, sıcaklığı elinizle kontrol edin" gibi bir ifade; değerler üreticinin kendi testiyle doğrulanmalı; "Kolonyalı ürünler ısıtılmaz" uyarısı ürün sayfalarına eklenmeli.

**3.4.2 Kanıt bekleyen ürün iddiaları**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-17, F3-18, F4-21, F5-06
- **Sorun ve kanıt:** "2 yıl boyunca ilk günkü gibi nemli" (ana sayfa satır 601; 9 sayfada tekrar ediyor, F4) için test raporu yok. "Misafirleriniz bir ziyarette ortalama 3 adet ıslak havlu kullanır" (blog 12) kaynaksız. "ISO 14001:2026" standardı gerçek (Nisan 2026'da yayımlandı), ama şirket belgesinin bu sürüme geçtiği doğrulanmadı.
- **Çözüm:** Raf ömrü test belgesi (laboratuvar ve tarih), kişi başı tüketim için gerçek müşteri verisinden 1–3 aralığı, sertifika numarası ve belgelendirme kuruluşu.

**3.4.3 Adı verilmeyen uzman alıntısı: "bir dermatoloğa göre"**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F5-07
- **Kanıt:** `blog/09-kolonyali-mendil-mi-kokulu-islak-havlu-mu.html` satır 71; EN blog 07 ve 09'da "according to a dermatologist".
- **Çözüm:** Adı verilen gerçek bir uzman ya da kurum kaynağına bağlantı; ikisi de yoksa cümle çıkarılmalı.

**3.4.4 Açılış başlığı (H1) genel ve anahtar kelimesiz; alt cümle bilgi taşımıyor**
- **Önem:** Orta (F2 yüksek diyor) · **Destek:** 5/5 · **Bulgular:** F2-04, F3-20, F5-09, F1-40
- **Kanıt:** H1 TR "En iyilerin tercihi", EN "The choice of the best", DE "Die Wahl der Besten". "Logolu rulo ıslak havlu" küçük bir alt satırda. Alt metin "Sağlıklı, hijyenik çözümler." her sektöre uyan bir cümle.
- **Çözüm:** H1'e ürün ve pazar terimi (ör. "Logolu ıslak havlu ve ıslak mendil üreticisi"); slogan alt başlığa ya da üst satıra.

**3.4.5 Sloganlar diğer dillere birebir çevrilmiş**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F3-28
- **Kanıt:** "The choice of the best", "La scelta dei migliori", "Gesunde, hygienische Lösungen". Dil bilgisi hatası yok, ama ton her pazarda aynı Türkçe pazarlama tonu.
- **Çözüm:** Ana mesajın büyük pazarlar (DE, EN, AR, RU) için yerel metin yazarına uyarlatılması.

**3.4.6 Arapça metinde hitap tutarsızlığı**
- **Önem:** Orta (F1) · **Destek:** 4/5 (F4 kısmen) · **Bulgular:** F1-19
- **Kanıt:** Sayfa genelinde saygılı çoğul hitap, ıslak mendil kartında tekil "علامتك". F2'nin anadil editörü toplantıda bunu doğruladı (F2 ilk turda "AR'de çoğul hitap tutarlı" demişti).
- **Çözüm:** "علامتكم" olarak düzeltme ve anadil editörü okuması.

**3.4.7 İhracat koşulları açıklanmamış, ihracat bilgisi eksik**
- **Önem:** Orta · **Destek:** 4/5 (F3 kısmen) · **Bulgular:** F1-18, F4-33
- **Kanıt:** TR'de en az 5.200 adet ve "kargo bizden"; yabancı dillerde "1 palet (36 koli)" ve kargo alıcıya ait. Fark muhtemelen bilinçli ama açıklanmıyor. Incoterms, ödeme şekli, HS kodu, palet ölçü ve ağırlığı yok. Kurum şeması ve `llms.txt` yalnızca Türkiye koşullarını veriyor (ör. "Oshibori en az 3.000 adet"; yabancı dillerde 1 palet, 9.000 adet).
- **Çözüm:** Yabancı dillerde "Export terms" kutusu; `llms.txt` ve şemaya ihracat koşullarının eklenmesi.

**3.4.8 Diğer metin konuları**
- **Okuma süreleri şişirilmiş** (blog 03 346 kelime ama "4 dakika"): F3-25 · Destek 5/5 · Orta. Kelime sayısından hesaplanmalı ya da kaldırılmalı.
- **Aynı vaatler ana sayfada çok tekrar ediyor** ("2 saat" 6 kez, "ücretsiz" 12 kez, "numune" 23 kez): F2-33, F3-34, F4-34, F5-12 · Destek 5/5 · Düşük. Vaatler tek bir güven şeridinde toplanmalı.
- **Sıcaklık bilgisi tutarsız** (`llms.txt` "80°C", diğer yerlerde "70–80°C"): F1-30, F2-08, F3-19 · Destek 5/5 · Düşük.
- **Küçük Türkçe arayüz sorunları** ("Isıtıcıyı sorun", "Kaymayı durdur", "Cafe"/"kafe"): F5-15 · Destek 5/5 · Düşük.

### 3.5 SEO

**3.5.1 Canlı sitede yabancı ana sayfaların canonical'ı Türkçe sayfayı gösteriyor**
- **Önem:** Kritik · **Destek:** 5/5 · **Bulgular:** F1-10, F2-01, F4-16
- **Sorun ve kanıt:** Canlı `/en/`, `/de/`, `/ar/` sayfalarında `rel="canonical" href="https://www.hijyenlab.com/"` (F1, F2, F4 canlıda gördü; F3 ve F5 canlıyı ölçmedi). Canlıda yalnızca 8 hreflang satırı var (el, bg, it yok). Canonical başka sayfayı gösterince Google o sayfanın hreflang işaretlerini de yok sayar; F2'ye göre 10 yabancı dil şu an fiilen dizinde görünmüyor. Yeni dosyalarda canonical yok; düzeltme tamamen Yoast ve WPML ayarına bağlı (talimat madde 5).
- **Çözüm:** Yayın günü 11 ana sayfanın kaynağında kendi adresini gösteren canonical ve 11 dil + x-default kontrolü; bir tarama aracıyla (Screaming Frog hreflang raporu) belgeleme.

**3.5.2 220 alt sayfanın dil bağlantısı tamamen elle yapılacak WPML eşlemesine bağlı**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F2-03, F1-45, F5-32
- **Sorun:** Dosyalarda hreflang yok. 220 sayfanın her biri WPML'de Türkçesine elle bağlanacak; tek bağlantı unutulursa o sayfanın dil kümesi ve dil değiştiricisi bozulur. Blog üst sayfası her dilde doğru seçilmezse `/en/blog/...` adresleri oluşmaz.
- **Çözüm:** WPML CSV içe aktarımı ya da WP-CLI betiği; yayından sonra "karşılıksız hreflang" taraması.

**3.5.3 x-default kararı uygulanmıyor**
- **Önem:** Orta (F4 düşük diyor) · **Destek:** 5/5 · **Bulgular:** F2-02, F4-16
- **Kanıt:** `hijyenlab-seo-basliklar.txt` x-default için `/en/` istiyor; canlıda `/` gösteriyor; talimatta bunun nasıl yapılacağı yok. Hangi adresin seçileceği konusunda görüş farkı var (bölüm 4).
- **Çözüm:** Tek bir karar verilip WPML ayarı ya da `wpml_hreflangs` filtresi talimata eklenmeli.

**3.5.4 Blog yazılarında tarih ve insan yazar yok**
- **Önem:** Orta (F3 yüksek diyor) · **Destek:** 5/5 · **Bulgular:** F1-14, F2-07, F3-16, F4-09, F5-21
- **Kanıt:** 143 BlogPosting şemasının 143'ünde `datePublished` ve `dateModified` yok; 33'ünde görsel yok (F4). `author` her yazıda şirket. Sayfada yalnızca "Rehber · Okuma süresi: 4 dakika" yazıyor.
- **Çözüm:** Gerçek bir yazar (ad, unvan, kısa özgeçmiş, fotoğraf), görünür yayın ve güncelleme tarihi; şemada `Person`, `datePublished`, `dateModified`.

**3.5.5 SSS (FAQ) zengin sonucu beklentisi yanlış**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-29, F2-07, F3-15, F4-10, F5-21
- **Sorun:** `WEBMASTER_TALIMATI.txt` 7f "'SSS' ve 'Makale' hatasız görünmeli" diyor. Beş firma da Google'da SSS kutusu beklenmemesi gerektiğinde hemfikir. Tarih konusunda ayrışma var (bölüm 4).
- **Çözüm:** SSS şeması zararsız, kalabilir; müşteriye zengin sonuç beklentisi verilmemeli; talimattaki kabul ölçütü düzeltilmeli.

**3.5.6 Şema birden fazla kaynaktan ekleniyor**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-15, F2-08, F3-33, F4-11
- **Kanıt:** Başlık kodu JS ile Organization ve WebSite ekliyor; `hijyenlab-google-sema.html` aynısını ayrıca ekletiyor (içindeki "LOGO-ADRESI'ni değiştirin" notu eski kalmış); EK talimat 15f üçüncü bir `LocalBusiness` bloğu öneriyor; Yoast da kendi Organization şemasını üretiyor. Başlık kodundaki `availableLanguage` listesinde "it" yok. Kurum açıklaması bütün dillerde Türkçe.
- **Çözüm:** Tek kaynak (Yoast ya da başlık kodu); diğer dosya ve talimatların paketten çıkarılması; "it" eklenmesi.

**3.5.7 Ürün sayfalarında Product ve BreadcrumbList şeması yok**
- **Önem:** Orta (Breadcrumb için F4 düşük) · **Destek:** BreadcrumbList 5/5, Product 4/5 (F5 Product'ı "isteğe bağlı" görüyor) · **Bulgular:** F2-07, F3-15, F4-32
- **Çözüm:** Görünen içerik iziyle aynı BreadcrumbList; marka, malzeme ve ölçüyle Product (fiyat yoksa `offers` verilmeden).

**3.5.8 Oshibori blog yazısının şemasında dil "Japonca"**
- **Önem:** Orta (F3 yüksek diyor) · **Destek:** 5/5 · **Bulgular:** F1-13, F3-11, F4-40
- **Kanıt:** `blog/02-oshibori-nedir.html` satır 101: `"inLanguage": "ja"` (iki kez). Sayfadaki `<span lang="ja">おしぼり</span>` aracı yanıltmış olabilir. Diğer dosyalarda dil doğru.
- **Çözüm:** İki yerde `"tr"`.

**3.5.9 Başlık konuları**
- **İspanyolca ana sayfa ile ıslak mendil sayfasının başlığı aynı** ("Toallitas húmedas personalizadas con logo | HijyenLab"): F4-12 · Destek 5/5 · Orta. İki sayfa aynı arama için birbirine rakip olur.
- **231 başlığın 26'sı 60 karakteri aşıyor**, 2 açıklama 160 karakteri aşıyor (en uzunu 75 karakter): F1-26, F2-09, F3-23, F4-13, F5-20 · Destek 5/5 · Düşük.
- **Başlıklar Yoast boşsa JavaScript ile yazılıyor** (başlık kodundaki `BAS` nesnesi): F2-09, F5-22 · Destek 5/5 · Düşük. Başlıklar Yoast alanlarına girilmeli; sosyal önizleme botları JS çalıştırmayabilir.

**3.5.10 Arapça adresler İngilizce; blog konu planı 11 pazarda aynı**
- **Önem:** Düşük (adresler) / orta (konu planı) · **Destek:** 5/5 · **Bulgular:** F2-11, F3-30, F4-14
- **Kanıt:** `/ar/blog/what-is-a-roll-wet-towel/`; diğer diller kendi dilinde. Firmalar Arapça adresi kabul edilebilir buluyor, ama tutarsız. 13 blog konusunun hepsi 11 dile çevrilmiş; örneğin kolonya yazısının Almanya'da arama karşılığı zayıf (doğrulanmadı).
- **Çözüm:** Adresler yayından sonra değiştirilmemeli. Her pazar için 2–3 yerel konu.

**3.5.11 Canlı site bilinmeyen adresleri ana sayfaya yönlendiriyor (soft-404); `llms.txt` eksik**
- **Önem:** Orta · **Destek:** 4/5 (F1 kısmen; canlıyı F2 ve F4 doğruladı) · **Bulgular:** F4-15, F1-30
- **Kanıt:** `/llms.txt`, `/kvkk-aydinlatma-metni/` ve `/bu-sayfa-yok-xyz/` 301 ile ana sayfaya gidiyor. Kurulumda eksik kalan sayfalar sessizce ana sayfaya düşer. `llms.txt` var olmayacak bir KVKK sayfasına bağlanıyor, ürün sayfalarını, blogu ve yabancı dilleri listelemiyor.
- **Çözüm:** Gerçek 404 sayfası; `llms.txt` güncellenmeli.

### 3.6 Hukuki ve güven

**3.6.1 Islak mendil ve havlu için "CE" işareti iddiası**
- **Önem:** Yüksek (F4 orta diyor) · **Destek:** 5/5 · **Bulgular:** F1-03, F2-14, F4-18, F5-36
- **Kanıt:** Sertifika şeridinde "CE · Avrupa uygunluk işareti" rozeti, SSS'de "GMP ve CE uygundur", `llms.txt` "Belgeler: … CE". AB'de kokulu ıslak mendil ve havlu genellikle kozmetik ürün sayılır (Tüzük 1223/2009) ve CE işareti taşımaz; CE ancak BM41 ısıtıcı gibi elektrikli cihazda anlamlı. Ürün sınıflandırması ve elde hangi belgenin olduğu doğrulanmadı.
- **Çözüm:** CE yalnızca ısıtıcıya bağlanmalı. AB sayfalarında, belge varsa, ISO 22716 ve kozmetik uygunluk bilgisi (AB sorumlu kişi, CPNP bildirimi) verilmeli.

**3.6.2 Kanıtlanamayan "en iyi" iddiası**
- **Önem:** Yüksek (F2, F4 orta diyor) · **Destek:** 5/5 · **Bulgular:** F1-05, F2-15, F3-08, F4-17, F5-04
- **Kanıt:** "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin" (TR ana sayfa satır 816). `NOTLAR.md` satır 230'da bunun değiştirileceği yazıyor, TR'de kalmış. Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği kanıtlanabilir iddia istiyor (madde ayrıntısı doğrulanmadı). F2'ye göre yabancı alıcı için "Türkiye'nin önde gelen kurumları" zayıf bir kanıt, EL pazarında ters etki yapabilir.
- **Çözüm:** Doğrulanabilir ve izne bağlı ifade: ör. "Sheraton ve Swissôtel'in kullandığı ıslak havluyu ücretsiz deneyin" (izin alındıysa).

**3.6.3 "Ambalajı da havlu da geri dönüştürülebilir" iddiası**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F2-13, F4-19, F5-06
- **Kanıt:** Sertifika bölümü, 11 dil (ana sayfa satır 772). Kullanılmış, nemli ve kokulu dokumasız havlunun geri dönüştürülebildiğine dair kanıt yok. AB 2024/825 sayılı yönerge kanıtsız genel çevre iddialarını yasaklıyor; uygulama tarihi 27.09.2026 (B2B kapsamı hukukçuya sorulmalı).
- **Çözüm:** İddia ambalajla sınırlanmalı ("tek malzeme OPP ambalaj") ve kanıt belgesi bağlanmalı; "havlu da geri dönüştürülebilir" kaldırılmalı.

**3.6.4 "Her ülkeye ihracat" iddiası listeyle çelişiyor**
- **Önem:** Yüksek (F3) · **Destek:** 5/5 · **Bulgular:** F3-09, F5-06
- **Kanıt:** "Her ülkeye ihracat" / "We export to every country" yazıyor, hemen altında 25 ülkelik liste var.
- **Çözüm:** "25 ülkeye ihracat" gibi gerçek bir sayı.

**3.6.5 AB dillerinde yalnızca KVKK metni var; GDPR ve Almanca Impressum yok**
- **Önem:** Yüksek (F5 ilk turda düşük demişti; F1 bu dereceye katılmadı) · **Destek:** 5/5 · **Bulgular:** F1-07, F2-18, F5-23, F4-41
- **Kanıt:** DE, FR, IT, EN dosyalarında "DSGVO", "RGPD", "2016/679" hiç geçmiyor; tek "gdpr" eşleşmesi bir CSS sınıfı. EN metin "Turkish Personal Data Protection Law No. 6698" diyor. DE sayfasında Impressum yok. GDPR'nin uygulanabilirliği hukuk görüşü gerektiriyor (doğrulanmadı).
- **Çözüm:** AB dillerinde GDPR'ye göre kısa bir aydınlatma eki (hukuki dayanak, AB temsilcisi, haklar), DE için Impressum, hukukçu onayı.

**3.6.6 Onay öncesi Google'a çerezsiz sinyal gidiyor; metin kesin konuşuyor**
- **Önem:** Orta · **Destek:** 5/5 (metinde açıkça anlatılması ve hukuki değerlendirme için) · **Bulgular:** F1-28, F2-29, F4-24, F3-22
- **Kanıt:** Consent Mode "gelişmiş" kipte; gtag onaydan önce yükleniyor; `url_passthrough:true` açık. İzin öncesi çerez yazılmıyor (F4 ölçtü), ama Google'a istekler gidiyor. KVKK metni "Google'a yalnızca çerezsiz, kimliksiz sinyaller gider" diye kesin konuşuyor.
- **Çözüm:** AB dilleri için "temel" kipin değerlendirilmesi ve metnin daha temkinli yazılması. "Temel kip zorunlu mu" konusunda firmalar ayrışıyor (bölüm 4); karar şirketin ve hukukçunun.

**3.6.7 "Kendi tesisimizde üretiyoruz" deniyor, tesis ve sertifika kanıtı yok**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F1-08, F5-11, F4-39, F3-05, F2-20
- **Kanıt:** Tek adres "Talatpaşa Cad. No:5, Levent / İstanbul" (ofis bölgesi). Ticari unvan "Tedarik Hizmetleri" içeriyor. Tesis adresi, fotoğrafı, kapasite, kuruluş yılı yok (`grep 'fabrika|kuruldu|yıldır|hakkımızda'` boş, F5). Sertifikalar yalnızca rozet; numara, kuruluş adı ve PDF yok.
- **Çözüm:** "Üretim tesisimiz" bölümü ya da sayfası (adres, harita, fotoğraf veya video, kapasite, kuruluş yılı); tıklanınca açılan sertifika PDF'leri.

### 3.7 Webmaster ve bakım

**3.7.1 Kurulum 231 sayfanın elle yapıştırılması; "aynı gün" şartı gerçekçi değil**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F1-12, F1-44, F2-36, F3-37, F4-36, F5-32
- **Kanıt:** 11 ana sayfa + 66 ürün sayfası + 154 blog sayfası = 231 sayfa; her biri için sayfa açma, kalıcı bağlantı, Yoast başlığı ve açıklaması, Elementor HTML bileşenine 13–252 KB yapıştırma, tam genişlik, WPML bağlantısı. Talimat ürün ve blog sayfalarının ana sayfayla "AYNI GÜN" yayına alınmasını istiyor. Süre tahminleri bölüm 6d'de.
- **Çözüm:** CSV ile toplu kurulum (WP All Import ya da WP-CLI ve WPML), yayın sırasının tersine çevrilmesi (önce alt sayfalar taslak olarak, sonra ana sayfa), yayından sonra tarama.

**3.7.2 İki çelişen talimat ve eski bölüm dosyaları pakette duruyor**
- **Önem:** Yüksek (F2, F3, F4 yüksek; F1 ve F5 kritik) · **Destek:** 5/5 · **Bulgular:** F1-11, F3-29, F4-28, F5-30
- **Kanıt:** `WEBMASTER_TALIMATI.txt` (6 Aralık) tek HTML bileşeni ve GitHub görselleri anlatıyor; `EK_AYRINTILI_TALIMAT.txt` (1 Aralık) bölüm bölüm yapıştırma ve görselleri `/wp-content/uploads/hijyenlab-ana-sayfa/` klasörüne yüklemeyi anlatıyor. Kökteki 11 bölüm dosyasının hiçbiri tam ana sayfayla aynı değil (F4: 11/11 farklı). Eski `hijyenlab-urunler-bolumu.html` ürün sayfalarına giden "yakından tanıyın" bağlantısını içermiyor (0 geçiş) ve eski görsel yolunu 17 kez kullanıyor (F5, F1). EK talimat izlenirse eski bir ana sayfa yayına girer. EK ayrıca `hijyenlab-cerez-head.html` eklemeyi istiyor; ikisi birden eklenirse onay kodu çift çalışabilir (doğrulanmadı).
- **Çözüm:** Tek talimat ve tek paket; eski dosyalar "ARŞİV – kullanmayın" klasörüne; talimata geçerli dosya listesi.

**3.7.3 Paket yapısı karışık**
- **Önem:** Düşük · **Destek:** 5/5 (F2, zip içeriği iddiasını doğrulamadığı için o kısma kısmen) · **Bulgular:** F5-33, F4-28
- **Kanıt:** 4 zip: `HijyenLab_Ana_Sayfa_Ayrintili_Paket.zip` (470 dosya, 10,2 MB), `HijyenLab_Ana_Sayfa_Yenileme.zip` (17 dosya), `HijyenLab_Yeni_Sayfalar.zip` (251), `HijyenLab_Blog.zip` (288). F4'e göre talimatın istediği `hijyenlab-seo-basliklar.txt` ve `llms.txt` ana zip'te yok.
- **Çözüm:** Kökte yalnızca `1_ana-sayfa/`, `2_urun-sayfalari/`, `3_blog/` ve her birinde bir OKUBENI dosyası.

**3.7.4 Kurulumda hata riskinin yoğunlaştığı yerler**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F1-45, F2-36, F3-37, F4-36, F5-32
- Liste bölüm 6d'de.

**3.7.5 Bakım: tek bir bilgi değişikliği onlarca sayfaya dokunuyor**
- **Önem:** Yüksek · **Destek:** 5/5 · **Bulgular:** F1-46, F2-36, F3-38, F4-37, F5-31
- **Kanıt:** Metinler WordPress düzenleyicisinde değil, HTML kodunun içinde. Telefon numarası 77 ya da 140 dosyada (bölüm 4), "70–80" 175–176 dosyada (F3: 688 geçiş), SSS hem görünen metinde hem şemada ayrı ayrı yazılı. Kod bilmeyen biri küçük bir metin düzeltmesi yapamıyor.
- **Çözüm:** Bölüm 6d'deki kolaylaştırma önerileri.

**3.7.6 Pantone "Yeni · 2027" etiketi her yıl elle güncellenmeli**
- **Önem:** Düşük · **Destek:** 5/5 · **Bulgular:** F3-32
- **Çözüm:** Yıllık bakım takvimine eklenmeli.

### 3.8 Yapay zekâ metni

**3.8.1 Ceza riski düşük; asıl eksik deneyim izi**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-43, F3-16, F4-39, F5-11
- Beş firma da Google'ın metni yapay zekâyla yazıldığı için cezalandırmadığını, asıl riskin yazar, tarih, fabrika kanıtı ve gerçek müşteri vakası olmaması olduğunu söylüyor. Ayrıntı bölüm 6a'da.

**3.8.2 Blog girişlerinde kalıp cümleler**
- **Önem:** Düşük (F1, F5) / orta-düşük (F4) · **Destek:** 5/5 · **Bulgular:** F1-41, F4-38, F5-13
- Örnekler bölüm 6a'da. Çözüm: girişler somut bir sahne ya da rakamla açılmalı.

**3.8.3 Aynı cümle blokları sayfadan sayfaya kopyalanmış; 13 yazı aynı iskelette**
- **Önem:** Orta · **Destek:** 5/5 · **Bulgular:** F1-42, F5-12, F4-38
- Çözüm: ortak bilgiler (adet, koku, süre) tek bir "Hızlı bilgiler" kutusunda; blog gövdesi yazıya özgü.

**3.8.4 İngilizce metinlerde kısaltma neredeyse hiç yok (151'e 2)**
- **Önem:** Düşük · **Destek:** 5/5 · **Bulgular:** F4-38
- "do not / is not" gibi açık yazım 151 kez, "don't / it's" 2 kez. Ton katı ve çeviri kokuyor. Çözüm: anadili İngilizce editör.

---

## 4. Kısmi uzlaşma ve anlaşmazlıklar

### 4.1 KATILMIYORUM denen her nokta

| Konu | Kim ne diyor | Sonuç |
|---|---|---|
| F4-30 logolar (F4 "düşük" önem verdi) | F1: KATILMIYORUM; tespite değil önemine; izinsiz logo, özellikle ilgisiz otel fotoğraflarıyla, kritik risk. F5: kısmen, "yüksek" olmalı. F2, F3 katılıyor. F4: toplantıda F3-04 için "izin varsa yüksek, yoksa kritik" dedi ve öncelik listesinde konuyu "Kritik" maddeye koydu. | Çoğunluk kritik. F4 kendi bulgusunun derecesini resmen değiştirmedi. |
| F5-19 Arapça açılış aynalanmamış | F1: KATILMIYORUM, kendi ekranında metin sağda, görsel solda. F2, F3, F4: kısmen; `dir="rtl"` verilince aynalanıyor, F5'in görüntüsü taşma ve eksik kabuk yüzünden yanıltıcı. | F5 bulguyu geri çekti. |
| F5-23 GDPR "düşük" önem | F1: KATILMIYORUM; tespite değil önemine; 6 AB dilinde GDPR metni ve Impressum yok, yüksek risk. F4: "derece yüksek olmalı". F2, F3 katılıyor. | Çoğunluk yüksek. F5 toplantıda F5-23'ün derecesini değiştirmedi. |
| F5'in güçlü yönlerindeki "mobilde yatay kayma yok" ifadesi | F3: KATILMIYORUM (doğruladı); AR'de yaklaşık 10.000 px kayma var. F4 de bu genel tespite katılmıyor (F5'in testi `viewport` olmadan yapılmış). | F5 hatayı doğrulayıp F5-34'ü ekledi; ifade fiilen düzeltildi. |

### 4.2 Önem derecesi farkları

| Konu | Farklı görüşler | Toplantı sonucu |
|---|---|---|
| Atölye (F4-02) | F4 ilk turda yüksek; diğerleri kritik. F1 kısmen katıldı, kritik olmalı dedi. | F4 kritiğe çıkardı. Uzlaşıldı. |
| Çelişen talimatlar (F5-30, F1-11) | F5 kritik; F1 kritiğe çıkardı. F3 ve F4 kısmen: yüksek, çünkü ziyaretçiye doğrudan zarar vermiyor ve geri alınabilir. F2 yüksek. | Sonuçsuz: 3 firma yüksek, 2 firma kritik. |
| Logolar (F3-04) | F3, F1, F5 kritik; F2 yüksek; F4 koşullu (izin yoksa kritik). | Çoğunluk kritik. |
| `inLanguage: ja` (F3-11) | F3 yüksek; F1, F4, F5 orta (tek dosyayı etkiliyor, Google dili metinden çıkarıyor). | Çoğunluk orta. |
| Mikrodalga (F2-17, F5-05) | F5 yüksek; F1 ve F3 orta; F2 ve F4 ilk turda düşük. F4 toplantıda F2-17 için "orta" dedi. | Çoğunluk orta. |
| Masaüstü CLS (F4-04, F5-27) | F4 yüksekten ortaya indirdi (aralıklı ve temasız ölçüldü diye). Aynı turda F5 ortadan yükseğe çıkardı (F4'ün ölçümünü daha güvenilir bularak). F3 yeni bulguyu yüksek ekledi. F2 ilgili F2-10'un önemini yükseltti. | Çoğunluk yüksek. |
| Ana sayfa uzunluğu (F3-35) | F3 yüksek; F1 kısmen, orta (içerik dolgu değil, sorun bölüm sırası). Diğerleri orta. | Çoğunluk orta. |
| Pasif sekme kontrastı (F3-13) | F3 yüksek; F5 kısmen, orta (etkilenenler ana çağrı değil). F2 ilk turda düşük. | Çoğunluk orta. |
| Kiril/Yunan/Arap yazı tipi (F3-14) | F3 yüksekten ortaya indirdi; RU, BG, EL sayfalarının Commissioner'ı kendisi yüklediğini tespit etti. | Orta. |
| SSS beklentisi (F1-29) | F1 düşük; F2 orta (talimat yanlış kabul ölçütü veriyor). | Orta (F2, F4, F5). |
| `#cerez-ayarlari` çapası (F1-37) | F1 düşük; F2 ve F5 orta (izni geri çekmenin tek yolu). | Sonuçsuz (düşük–orta). |
| Handtuchwärmer (F2-06) | F2 orta; F4 düşük-orta (arama sonucu analizi yok). | Sonuçsuz. |
| LCP bulgusu (F2-35) | F2 kendi bulgusunu ortadan yükseğe çıkardı. | Yüksek (F2). |
| OG görselinde ürün yok (F3-07) | F3 yüksek; F2 orta; F4 kısmen, pazarlama tercihi. | Kısmi uzlaşma (3 firma destekliyor). |

### 4.3 Rakam farkları

**Telefonda LCP (TR ana sayfa)**

| Firma | Değer | Yöntem |
|---|---|---|
| F1 | 1.256 ms (EN 288 ms) | `file://`, HTML yerel diskten |
| F5 | 1,2–1,4 sn | `file://` |
| F3 | 1.996 ms (1,5–2,0 sn) | Yerel sunucu |
| F2 | 2,75–3,01 sn | Yerel sunucu, HTML ağdan iniyor |
| F4 | 4,1–4,5 sn | WordPress benzeri kabuk, başlık kodu, GTM (193 KB) ve yazı tipleri dahil |

- **Sonuç:** F1, F2, F3 ve F5 toplantıda F4'ün değerini en gerçekçi buldu. F4 kendisi "her firma farklı bir şey ölçüyor; gerçeğe en yakınları F2'nin 2,8–3,0 ve bizim 3,4–4,5 sn" dedi ve F1'in EN 288 ms değerinin bu koşulda fiziksel olarak mümkün olmadığını yazdı. Hiçbir ölçüme tema dahil değil; EK talimat 15b'ye göre tema yaklaşık 2 sn ekliyor. Ortak karar: "LCP iyi" denmemeli; gerçek değer yayından sonra PageSpeed Insights ve CrUX ile ölçülmeli (doğrulanmadı).

**Masaüstü CLS**
- İlk turda F1, F2, F3 telefonda veya yazı tipi olmadan 0–0,023 ölçtü; F4 0,18–0,26 (kaydırma dahil 0,28), F5 aralıklı 0,16–0,20.
- Toplantıda F1, F2, F3 yeniden ölçtü ve kaymayı doğruladı (0,176–0,283 arası).
- **Kök neden sonuçsuz:** F1'e göre Blinker yazı tipinin geç yüklenip yerine geçmesi (yazı tipsiz 0, yalnızca yazı tipiyle 0,176–0,267). F2'ye göre dil öneri şeridinin sonradan eklenmesi (TR en-US yerel ayarla 0,267, EN'de 0). F4 ilk turda "yazı tipi engellense de kayma sürüyor (0,18)" demişti; bu F1'in ölçümüyle çelişiyor. F4 ve F5 kök nedeni doğrulanmamış sayıyor.

**Kurulum süresi**

| Firma | 1. tur | Toplantıdan sonra |
|---|---|---|
| F1 | 27–30 saat | 35–45 saat |
| F2 | 37–47 saat | Uzlaşma önerisi 35–50 saat |
| F3 | 35–50 saat | 35–50 saat (Atölye için ayrıca 1–2 gün) |
| F4 | 45–60 saat | 35–50 saat (değişiklik tablosu); bölüm 4'te "daha doğru aralık 35–45 saat" |
| F5 | 30–40 saat | Ortak tahmin 35–50 saat |

- **Sonuç:** Uzlaşıldı. Beş firmanın da toplantı sonrası aralığı 35–50 saatin içinde; F1 ve F4 35–45 saati daha doğru buluyor. Atölye sunucusu ve SMTP bu süreye dahil değil (ayrıca 1–3 gün). "Aynı gün" şartının gerçekçi olmadığında beş firma hemfikir.

**Telefon numarası geçen dosya sayısı**
- F1 ve F2: 140 dosya (F2: 421 geçiş). F4 ve F5: 77 dosya, 246 geçiş. F5: bölüm dosyaları dahil bütün `teslim/` klasöründe 142.
- Açıklamalar farklı: F5 ve F4'e göre 140, teslim edilmeyecek bölüm dosyalarını da sayıyor; yayına girecek sayfalarda doğru sayı 77 (11 ana sayfa + 66 ürün sayfası, blogda yok). F2'ye göre fark arama deseninden; F2 boşluklu yazımları da saydı ve bakım için doğru rakamın 140/421 olduğunu söylüyor. F4 "iki sayı da doğru" diyor. F3 "hangisinin doğru olduğu doğrulanmadı" diyor.
- **Sonuç:** Kısmen uzlaşıldı: yayına girecek sayfalarda bitişik yazımla 77 dosya; tüm biçimler ve tüm klasörle 140'a yakın. Numara değişirse bütün biçimleri kapsayan bir arama yapılmalı (F3).

**Diğer sayı farkları**
- **"25 gün" üretim süresi:** F1 TR'de 12 dosyada 16 kez, bütün dillerle yaklaşık 130 dosya; F2 TR'de 14 dosyada 20 kez, toplam yaklaşık 150 dosya; F4 39 dosya. Sayım yöntemi farklı; sonuç aynı (bakım yükü yüksek).
- **Ana sayfa kelime sayısı:** 1.474 (F2) ile 2.662 (F1) arasında. Fark yöntemden: yalnızca görünen metin, gizli sekmeler dahil, KVKK penceresi dahil. F1, F2, F4 ve F5 "kullanıcının okuduğu uzunluk için görünen metin, yaklaşık 1.500 kelime" diyor; F3 iki sayının birlikte verilmesini öneriyor (Google gizli metni de dizine alıyor).
- **Satır içi JS:** F1 20,9 KB, F4 16,9 KB; fark JSON-LD'nin sayılıp sayılmamasından (F4).
- **Kontrast:** F1 3,44:1 ölçtü, F3 mavi tonuna göre 2,6–3,4:1 hesapladı. Uyumlu.
- **EN "In this guide/article":** F2 15 kez, F3 "In this guide" 6 kez saydı (farklı kalıp).
- **Kopya cümle:** "Talep edilirse kolonyalı üretim de yapılabilir." F1'de 8 sayfa, F5'te 9 dosya; "Klişe bir kez hazırlanır…" F1'de 5, F5'te 6.

**Yapay zekâ metni riski: düşük mü orta mı?**
- F1: düşük (7,5/10, yüksek not düşük risk); toplantıda "düşük–orta". F2: tabloda 6/10, toplantıda "doğrudan ceza riski düşük". F3: orta. F4: izlenim düşük-orta, ceza riski düşük, sıralama potansiyeli orta. F5: düşük–orta (6,5/10).
- F2 ve F3, 154 blog sayfasının 11 dile çoğaltılmasını "ölçekli içerik" görüntüsüne yakın görüyor. F1 ve F4 bunu hreflang ile bağlandığı sürece meşru yerelleştirme sayıyor.
- **Sonuç:** Ceza riskinin düşük olduğunda beşi hemfikir. Genel risk derecesinde 4 firma düşük–orta, F3 orta diyor. Kısmi uzlaşma.

**Sayfa uzunluğu (piksel):** Telefonda 17.787–18.531 px (TR), masaüstünde 13.987–14.103 px. Firmalar arası fark yaklaşık %1–4; uzlaşıldı.

### 4.4 Diğer kısmi uzlaşmalar ve açık kalan konular

- **SSS zengin sonucunun tarihi:** F1 (ilk tur), F3 (ilk tur) ve F4 Ağustos 2023 kısıtını (yalnızca devlet ve sağlık siteleri) kaynak aldı. F5, Google'ın FAQPage belgesine dayanarak 7 Mayıs 2026'dan beri SSS zengin sonucunun hiç gösterilmediğini yazdı. F2 ve F3 bunu doğruladı. F1 ve F4 tarihi kendileri doğrulamadı, ama pratik sonucun aynı olduğunu söyledi.
- **x-default hangi adres olmalı:** F2 ve F4 uluslararası B2B site için `/en/` öneriyor. F1 Türkiye ağırlıklı pazar için `/` adresinin savunulabilir olduğunu söylüyor. Sonuçsuz; tek bir karar verilmesi ortak öneri.
- **AB için "temel" Consent Mode:** F1, F2, F3 değerlendirilmesini öneriyor. F4 kısmen: hukuki bir karar, zorunlu değil. F1, F4-24'e kısmen katıldı: ihlal olduğu kesin değil.
- **İhracat listesinde İran ve Rusya (F2-16):** F1 ve F5 katılıyor (F5 TR listesinde İran'ı doğruladı). F3 ve F4 kısmen: risk gerçek ama listede kimin olacağı müşterinin hukuki ve ticari kararı. Destek 3/5; ortak karar değil, müşteriye soru olarak kalıyor.
- **Pazar anahtar kelimeleri Türkçeden aktarılmış (F2-05):** Yalnızca F3 tam katıldı; F1, F4, F5 kısmen: yön doğru, ama arama hacmi verisi yok. Ortak öneri: değişiklikten önce anahtar kelime araştırması.
- **"Handtuchwärmer" (F2-06):** F1 ve F3 katılıyor; F4 ve F5 kısmen (arama sonucu kanıtı yok). Destek 3/5.
- **Blog 06 "açık rakamlarla" diyor ama fiyat yok (F5-08):** F1 ve F4 katılıyor; F2 ve F3 kısmen: fiyat yayımlamak müşterinin ticari kararı, başlığı değiştirmek de yeterli. Destek 3/5.
- **Sahne fotoğraflarının tonu uyumsuz (F3-21):** F1 katılıyor; F2, F4, F5 kısmen: öznel bir yargı, ayrıca lisans sorunu yüzünden fotoğraflar zaten değişebilir. Destek 2/5.
- **OG görselinde paketli ürün yok (F3-07):** F1 ve F5 katılıyor; F2 ve F4 kısmen. Destek 3/5.
- **Instagram için iniş sayfası (F3-27):** F5 katılıyor; F1, F2, F4 kısmen: eksik bir iş kalemi, site hatası değil. Destek 2/5.
- **Temadan gelen çift H1 riski (F3-24):** F2 ve F5 katılıyor; F1 ve F4 kısmen (tema görülmeden doğrulanamaz). Destek 3/5.
- **Arapça e-posta kırılması ve dar satır aralığı (F1-20):** F3 ve F5 katılıyor; F2 ve F4 kısmen (taşma düzeltildikten sonra yeniden ölçülmeli). Destek 3/5.
- **Küçük çeviri sorunları (F2-19):** F3 ve F5 katılıyor; F1 ve F4 kısmen. Destek 3/5.
- **JAL 1959 tarihi (F5-14):** F3 ve F4 katılıyor; F1 ve F2 kısmen (tarihi kendileri doğrulamadı). Destek 3/5.
- **Görsel dosya adları Türkçe (F1-35):** F3 ve F5 katılıyor; F2 ve F4 kısmen (etkisi çok küçük). Destek 3/5.
- **İletişim formunda iç içe kapsayıcı (F4-26):** F3 ve F5 katılıyor; F1 ve F2 kısmen. Destek 3/5.
- **Arapça paket görselinde "30×25" (F1-34):** Diğer dört firma kısmen; RTL sayı sırasından kaynaklanıyor olabilir. F1 bulguyu düşüğe indirdi.
- **Commissioner yazı tipi:** F2 "ana sayfa parçası Commissioner'ı kendisi yüklemiyor" dedi; F3 kontrolde RU, BG ve EL ana sayfalarının Commissioner'ı kendisi yüklediğini buldu (F1-25 ve F4-23 de bu sayfalarda Commissioner'ın Google'dan yüklendiğini yazıyor). Çelişki toplantıda açıkça kapanmadı.
- **Şema kaynak sayısı (2 mi 3 mü):** F3 toplantıda kapattı: Yoast da sayılırsa F4'ün "üç kaynak" tespiti doğru.
- **Kalan 38 px taşma:** Yalnızca F5 ölçtü; kaynağı doğrulanmadı.

---

## 5. Geri çekilen ya da düzeltilen bulgular

**Geri çekilen**
- **F5-19** (Arapça açılış aynalanmamış): F5, testi `dir="rtl"` kabuğu olmadan yaptığı için yanıldığını kabul edip geri çekti.

**Düzeltilen ölçümler**
- **İlk CLS = 0 ölçümleri:** F1 ("CLS 0", yazı tipi olmadan ölçülmüştü; Blinker ile 0,18–0,27), F3 ("CLS 0", yalnızca telefon ve yazı tipsiz; yeniden 0,21–0,28, yeni bulgu F3-39 eklendi). F2 ilk turda ≤0,023 ölçmüştü; toplantıda TR'de 0,267 ölçtü.
- **F5'in "mobilde yatay kayma yok" tespiti:** rtl kabuğuyla yeniden ölçülünce 10.389 px taşma doğrulandı; F5-34 (kritik) eklendi.
- **F5'in LCP 1,2–1,4 sn ölçümü:** `file://` üzerinden ve HTML kısıtlanmadan yapıldığı için iyimser kabul edildi; F5 F4'ün ölçümünü benimsedi.
- **F2-35 LCP:** F2, 2,75–3,0 sn değerinin başlık kodu, GTM ve temayı içermediğini kabul edip önemini yükseltti.
- **F4-05 LCP:** Aralık genişletildi (bağımsız ölçümler 1,2–3,0 sn; F4'ün değeri en kötümser koşul).

**Düzeltilen süreler ve sayılar**
- **F1-44:** 27–30 saat → 35–45 saat.
- **F4-36:** 45–60 saat → 35–50 saat (düzeltme turları iki kez sayılmıştı).
- **F5-31:** Telefon numarası sayısı 77 dosya / 246 geçiş olarak netleştirildi.

**Değişen önem dereceleri**
- F1-39 (fotoğraf lisansı): düşük ve "doğrulanmadı" → kritik.
- F1-04 (logolar): yüksek → kritik. F1-11 (çelişen talimatlar): yüksek → kritik.
- F1-34 (AR paket ölçüsü): düşüğe indirildi, "doğrulanmadı".
- F2-35 (LCP): orta → yüksek. F2-10 (dil şeridi): önemi yükseldi (CLS'nin nedeni olarak).
- F3-14 (yazı tipleri): yüksek → orta.
- F4-02 (Atölye): yüksek → kritik. F4-04 (CLS): yüksek → orta.
- F5-04 (marka ve "en iyi"): yüksek → kritik. F5-27 (CLS): orta → yüksek.

**Daraltılan ya da güncellenen bulgular**
- **F3-02:** Kapsam yalnızca TR ana sayfaya daraltıldı (diğer 10 dilde iframe yok); yabancı bloglardaki "Design Studio" alt madde olarak eklendi.
- **SSS kaynağı:** F2-07, F1-29 ve F3'ün kaynağı Ağustos 2023'ten 7 Mayıs 2026 değişikliğine güncellendi (F1 tarihi doğrulamadığını belirtti).
- **F4-22 ve F4-07:** Kapsam genişletildi (form kullanıcı deneyimi açığı; pasif sekmeler ve odak halkası).

**Genel notlar:** F3 6,4 → 6,0; F4 6,9 → 6,6.

**Toplantıda yeni eklenen bulgular (başka firmalardan kabul edilen):** F3-39 (CLS); F4-40 (`ja`), F4-41 (GDPR), F4-42 (referans çelişkisi), F4-43 (Design Studio), F4-44 (CC BY), F4-45 (olay ölçümü); F5-34 (AR taşma), F5-35 (CC BY), F5-36 (CE ve İran), F5-37 (olay ölçümü). F1 ve F3 kaçırdıkları konuları kendi listelerine ekleyeceklerini yazdı.

---

## 6. Özel sorular

### 6a. Yapay zekâ metni ve Google

**Resmî tutum (firmaların gösterdiği kaynaklar):**
- **Google, Şubat 2023, "Google Search's guidance about AI-generated content":** Google içeriğin nasıl üretildiğine değil kalitesine bakıyor ("Appropriate use of AI or automation is not against our guidelines"). Yasak olan, otomasyonu "öncelikle sıralamayı manipüle etmek için" kullanmak. Beş firma da gösterdi. https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- **Google spam politikaları, "Scaled content abuse":** Kim üretirse üretsin, değer katmadan çok sayıda sayfa üretmek spam sayılıyor; örneklerden biri "Using generative AI tools or other similar tools to generate many pages without adding value for users". https://developers.google.com/search/docs/essentials/spam-policies (F2 bu sayfayı denetim sırasında ayrıca açmadığını not etti.)
- **Google, "Using generative AI content":** Yapay zekâ içeriği yayından önce elle olgu kontrolünden geçmeli ("It is critical to manually factcheck and review all AI-generated content"); başlık, açıklama, şema ve alt metin de dahil. Yapay zekâyla üretilmiş görseller için IPTC `TrainedAlgorithmicMedia` etiketi öneriliyor (F1). https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- **Google, "Creating helpful, reliable, people-first content":** Özgün bilgi ve ilk elden deneyim soruları; "Kim, nasıl, neden" yaklaşımı. https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **SSS zengin sonucu:** https://developers.google.com/search/blog/2023/08/howto-faq-changes ve https://developers.google.com/search/docs/appearance/structured-data/faqpage (7 Mayıs 2026 değişikliği, bölüm 4.4).
- **Bing:** Şubat 2026'da güncellenen Bing Webmaster Yönergeleri'nin "makine üretimi" yerine "editoryal denetimden geçmemiş büyük ölçekli içeriği" hedef aldığı bildiriliyor. Bilgi yalnızca ikincil kaynaklardan; Bing'in kendi sayfası **doğrulanmadı**. https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/ · https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html · https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a

**Ortak sonuç:** "Yapay zekâ metni arama motorlarında başarısız olur" söylentisi resmî tutumla örtüşmüyor. Cezalandırılan şey, insan katkısı olmadan seri üretilmiş, değer katmayan, doğruluğu kontrol edilmemiş içerik. HijyenLab'da ceza riski düşük; risk sıralama gücünde (rakiplerin gerisinde kalmak).

**Sitede firmaların gösterdiği somut kalıp örnekleri:**

| Kalıp | Örnek ve dosya | Kaynak |
|---|---|---|
| "İyi haber:" girişi (9 kez, 4 dosya) | "Sıcak havlu, misafirin restoranınızı hatırlamasını sağlayan küçük ama etkili bir dokunuştur. İyi haber: kurmak sanıldığı kadar zor değil." (`blog/03-…`); "İyi haber: başlamak için kusursuz bir dosyaya ihtiyacınız yok." (`blog/05-…`); "İyi haber, ikisi için ayrı ürün almanız gerekmez." (`blog/10-…`) | F2, F3, F4, F5 |
| Aynı kalıp diğer dillerde | EN "The good news: …" (03, 05, 10); DE "Die gute Nachricht: …" (`blog-diller/de/03-…`) | F4, F5 |
| "Bu yazıda / Bu rehberde…" (9 + 6 kez) | "Bu rehberde ikisini ayırıyor, hangi ölçünün nereye uyduğunu sade bir dille anlatıyoruz." `blog/04-…` ve `blog/00-…` dosyalarında birebir aynı; "Bu yazıda üçünü de açık rakamlarla yanıtlıyoruz." (`blog/06-…`, ama yazıda fiyat rakamı yok) | F1, F2, F5 |
| Retorik "Peki…?" (6 kez) | "Peki ıslak mendilden farkı ne, hangi işletmeye hangisi uygun?" (`blog/01-…`) | F2, F3 |
| Genel geçer açılış | "Bugün dünyanın dört bir yanında otellerde, restoranlarda ve hatta havayollarında…" (`blog/02-…`) | F3, F4 |
| Duygusal klişe | "…aynı şeyi söyler: 'Sizi düşündük.'" (`blog/10-…`) | F2, F3 |
| Her firmaya uyan cümle | "Sağlıklı, hijyenik çözümler." (ana sayfa, 11 dil) | F1, F2, F3, F4, F5 |
| Simetrik slogan | "Bir havlu, iki karşılama." | F2, F3 |
| Adı verilmeyen otorite | "bir dermatoloğa göre…" (`blog/09-…` satır 71; EN 07, 09) | F5 |
| Kesin görünen, doğrulanmamış tarih | "In 1959, Japan Airlines began offering oshibori" (`blog-diller/en/02-…`) | F5 |
| Teknik olarak anlamsız cümle | "mikrodalga fırında ortalama 100°C'de 10 saniye" | F1, F3, F5 |
| Kopya cümle blokları | "Talep edilirse kolonyalı üretim de yapılabilir." 8–9 sayfada; "IFRA uyumlu" 24 kez; "70–80°C" 175 dosyada 688 kez | F1, F3, F5 |
| Tek tip iskelet | 13 yazının hepsi: okuma süresi, kanca, madde listesi, SSS, CTA kutusu, "diğer yazılar" | F4, F5 |
| Katı İngilizce | Açık yazım 151 kez, kısaltma 2 kez | F4 |

**Lehte kanıt (korunması gerekenler):** "Günümüzün hızlı dünyasında", "Sonuç olarak" gibi dolgu kalıpları TR metinlerde 0 kez (F1); "seamless, elevate" gibi kelimeler neredeyse yok (F4, F5). Şirkete özgü veri çok: "17 cm'lik paketten 25×30 cm havlu", "adet başına 15 g", "23 litre · 200 W", koli adetleri (400 / 500 / 625 / 1.000 / 250), "palet 36 koli · 14.400 adet", blog 12'deki "(22 × 80 + 8 × 200) × 3 = 10.080 adet" hesabı, Pantone TCX ile C kartelası farkı, "teklifteki ölçü açık ölçü mü, paket ölçüsü mü?" uyarısı.

**Ortak eylem listesi (beş firmanın önerileri):**
1. Her blog yazısına gerçek bir yazar (ad, unvan, kısa biyografi, fotoğraf) ve yayın/güncelleme tarihi; şemada `Person`, `datePublished`, `dateModified`. Bunu kolaylaştırmak için blogun WordPress "yazı" türünde kurulması (F1, F3, F4, F5).
2. Her yazıya en az bir birinci elden öğe: tesisten fotoğraf, izinli müşteri verisi ya da vakası, kendi test sonucu.
3. Kalıp girişlerin ("İyi haber", "Bu yazıda", "Peki…?", "küçük ama etkili") yeniden yazılması; yazının somut bir sahne ya da rakamla açılması.
4. Kaynaksız alıntı ve tarihlerin (dermatolog, 1959) ve kanıtsız iddiaların (en iyi, 2 yıl nemli, CE) kaynaklandırılması ya da kaldırılması.
5. Her metnin yayından önce bir insan editörün olgu kontrolünden geçmesi (Google ve Bing'in açıkça istediği).
6. Anadil editörü okuması: özellikle EN (ton, kısaltmalar), DE (terimler), AR (hitap).
7. Her pazara 2–3 yerel konu; 11 dilde birebir aynı 13 yazının zamanla azaltılması.
8. Sayfalar arası kopya blokların ortak bir "Hızlı bilgiler" kutusuna alınması (F1, F4, F5).
9. Okuma sürelerinin gerçek kelime sayısıyla hesaplanması (F2).
10. Ek öneriler (tek firma): 154 blog sayfasının aynı gün değil, haftalık partilerle yayınlanması (F3); arama talebi düşük dillerdeki bazı yazıların önce yayınlanmaması ya da `noindex` tutulması (F1, 1. tur).

### 6b. Site uzunluğu

| Sayfa | Görünen kelime | Telefon yüksekliği | Telefon ekranı (844 px) |
|---|---|---|---|
| TR ana sayfa | yaklaşık 1.500 (1.474–1.522) | 17.787–18.531 px | yaklaşık 21–22 |
| Diğer dillerin ana sayfaları | 1.610–1.881 (F2) | 17.899–20.421 px | 21–24 (RU ve EL en uzun) |
| Ürün sayfaları | 297–800 | 7.405–11.042 px | 9–13 |
| Blog yazıları | 343–873 | 3.224–5.459 px | 4–6,5 |

- **Ana sayfa (5/5):** Uzun. 11 bölüm, 21 başlık (9'u gizli KVKK penceresinde). Firmalar kelime sayısını makul buluyor; sorun bölüm sırası, yer kaplayan görsel bloklar ve tekrarlar. F5'in ölçümüne göre telefonda referanslar 9,3., ücretsiz numune 11,6., Tasarım Atölyesi 15,5., iletişim formu 19,5. ekranda; ürünler bölümü tek başına yaklaşık 6,6 ekran.
- **Ürün sayfaları:** F1, F2, F4 uzunluğu B2B için yeterli buluyor; F3 "kelime olarak kısa-yeterli, ama az metin büyük kartlara dağılmış"; F5 bilgi derinliğini az buluyor (palet ölçüsü, raf ömrü belgesi, ödeme koşulu gibi satın alma soruları cevapsız).
- **Blog:** F1, F2, F3, F5 kısa buluyor; F4 amaca uygun, ama derinliği sınırlı (13 yazının 4'ü 550 kelimenin altında). Ortak görüş: sorun kelime sayısı değil, özgün bilgi eksikliği.
- **Firmaların önerileri:**
  - Pantone "yılın renkleri" bölümünü tek karta indirmek ya da başka sayfaya taşımak (F1, F2, F3, F4, F5).
  - Baskı süreci, baskısız ürünler, ülke listesi gibi bölümleri kendi sayfalarına taşımak ya da özetlemek (F1, F2, F3, F4).
  - Ana sayfayı 8–9 bölüme indirmek (F2; F1 ve F4 destekliyor), yaklaşık %25–30 kısaltmak (F4), telefonda hedef en fazla yaklaşık 14 ekran (F1).
  - SSS'yi 13 sorudan 5–7 soruya indirmek (F1, F2).
  - Açılışın hemen altına 6–8 markalık tek satır logo bandı (F5; F1 ve F3 logo izinleri alındıktan sonra destekliyor).
  - Tekrarlanan "2 saat / ücretsiz / onay" vaatlerini tek güven şeridinde toplamak (F2, F3, F4).
  - Telefondaki yapışkan alt şeridi korumak, "Logonuzla fiyat alın" eklemek; aynı şeridi ürün ve blog sayfalarına da koymak (F3, F5).
  - Ürün sayfalarına "Satın alma bilgileri" tablosu (koli, palet, raf ömrü, belge indirme) eklemek (F5; F1 destekliyor).
  - Yayından sonra kaydırma derinliğini ölçmek (F2, F4).

### 6c. Hız

- **Teslim edilen kodun kendisi hızlı (5/5):** Görseller WebP, en büyüğü 160 KB; görsellerde genişlik ve yükseklik var; ana sayfada 63 görselin 53'ü lazy; açılış görselinde `fetchpriority="high"`; konsol hatası yok (F4, F5).
- **Ölçümler (ayrıntı 4.3):** Telefonda ana sayfa LCP 1,2 sn ile 4,5 sn arasında, yönteme göre. Dört firma F4'ün 4,1–4,5 sn değerini en gerçekçi buluyor. Ürün sayfası LCP 0,6–1,4 sn, blog 0,3–0,7 sn. Masaüstü CLS 0,16–0,28 ("iyi" sınır 0,1); telefonda 0–0,05.
- **Sınır (5/5):** Hiçbir ölçümde The7 teması, Elementor, WPML ve eklentiler yok. Canlı Türkçe ana sayfanın HTML'i tek başına 492–502 KB (F2). EK talimat 15b'ye göre tema CSS'i yaklaşık 2 sn ekliyor. Canlıda telefon LCP'sinin 2,5 sn'yi aşması bekleniyor (doğrulanmadı).
- **Ağırlık kalemleri:** Ana sayfa HTML 220–252 KB (gzip 65–70 KB); satır içi CSS 92 KB; base64 görsel 30 KB; GTM betiği 193 KB, web fontları 98 KB (F4); görseller ayrı bir alan adından (ek DNS ve TLS); GitHub önbelleği 10 dakika; ısıtıcı videosu 650 KB; ürün sayfalarında lazy-load yok.
- **Firmaların önlemleri (ortak):**
  1. AR taşma ve CLS düzeltmesi (yazı tipi önyükleme, `font-display`/`size-adjust`, dil şeridine yer ayırma).
  2. Görselleri ve logoyu hijyenlab.com'a taşımak, uzun önbellek, açılış görselini `preload` etmek.
  3. Ortak CSS ve JS'i tek, önbelleklenebilir dosyaya almak.
  4. Yazı tiplerini yerel ve tek kaynaktan sunmak.
  5. Ürün sayfalarında lazy-load ve doğru görsel boyutları; videoya `preload="none"`.
  6. GA ve GTM'yi izinden sonra ya da boşta yüklemek (F4).
  7. Tema tarafında kullanılmayan The7, Slider Revolution ve Elementor varlıklarını kapatmak; Brotli/gzip ve HTTP/2–3.
  8. Yayından sonra PageSpeed Insights ile TR, EN ve AR için mobil ölçüm; 28 gün sonra Search Console Core Web Vitals raporu. Hedef LCP 2,5 sn'nin altı.

### 6d. Webmaster için zorluk

**Kurulum saati:** Toplantı sonrası ortak aralık **35–50 saat** (yaklaşık 5–6 iş günü). F1 ve F4 35–45 saati daha doğru buluyor. Atölye sunucusu (Cloudflare) ve SMTP bu süreye dahil değil; ayrıca 1–3 gün. Toplu kurulum yapılırsa tahminler: sayfa işleri 8–12 saat (F4), toplam 25–35 saat (F5), "birkaç saat" (F1, F5); hepsi tahmin, doğrulanmadı.

**Neden bu kadar uzun:**
- 231 sayfa; her sayfada yaklaşık 7–10 el işlemi (sayfa açma, kalıcı bağlantı, blogda üst sayfa, Elementor HTML bileşeni, 13–252 KB yapıştırma, tam genişlik, Yoast başlık ve açıklama, WPML bağlantısı, yayınlama, kontrol).
- Ek işler: WPML'e 3 yeni dil (EL, BG, IT), 10 canonical düzeltmesi, Yoast sosyal ayarları, FTP ile iki ayrı klasöre yaklaşık 500–611 dosya, WPCode başlık kodu, PHP form kodu, WP Mail SMTP, SPF ve DKIM, tema hız ayarları.

**Hata riskinin yoğunlaştığı yerler (firmaların ortak listesi):**
1. WPML çeviri bağlantıları ve blog üst sayfaları: tek bağlantı unutulursa dil değiştirici ve hreflang bozulur (5/5).
2. Çelişen iki talimat ve eski bölüm dosyaları: eski ana sayfa yayına girebilir (5/5).
3. "Aynı gün" şartı: alt sayfalar yetişmezse ana sayfadaki bağlantılar 404 verir ya da canlıdaki yönlendirme yüzünden sessizce ana sayfaya düşer (F3, F4, F5).
4. Görsellerin yanlışlıkla Ortam Kütüphanesi'ne yüklenmesi ya da klasör adının yanlış yazılması; görseller üç ayrı yere gidiyor (F1, F2, F4, F5).
5. Sayfa sonundaki JSON-LD satırının kopyalarken atlanması (F1, F2, F4, F5).
6. Kalıcı bağlantıların elle yazılması: tek harf hatası iç bağlantıyı kırar (F1, F5).
7. Yanlış dil dosyasını yapıştırmak: dosya adları birbirine çok benziyor (F4).
8. `unfiltered_html` yetkisi olmayan kullanıcının yapıştırması `<script>` etiketlerini siler; güvenlik duvarı 226 KB'lık kaydı engelleyebilir (F1, F2; doğrulanmadı).
9. Canonical düzeltmesinin unutulması (F2, F3, F5).
10. Şema ikilenmesi ve çift çerez kodu (F1, F5).
11. Kısa talimatta Commissioner yazı tipinin hiç geçmemesi (F2).
12. Elementor'a 250 KB yapıştırmak editörü yavaşlatır, kısmi kopyalama riski var (F3, F4).

**Bakım yükü:**
- Telefon numarası 77 dosyada 246 kez (yayına girecek sayfalar) ya da 140 dosyada 421 kez (tüm biçimler ve klasörler).
- "25 gün" 39 dosyada (F4) ya da bütün dillerle yaklaşık 130–150 dosyada (F1, F2).
- "70–80°C" 175–176 dosyada; palet adedi 78 dosyada (F5).
- Örnekler: Üretim süresi değişikliği yaklaşık 130 sayfa ve 8–12 saat (F1). Ana sayfadaki tek bir SSS cümlesini 11 dilde değiştirmek, çeviri hazırsa 1,5–2 saat ve 22 düzenleme (F4). Yeni bir blog yazısı 11 yeni sayfa ve 11 blog ana sayfasının elle güncellenmesi demek (F4).
- Elementor'da metin düzenlenebilir alan yok; bütün sayfa tek HTML bloğu. Kod bilmeyen biri küçük bir düzeltme yapamıyor (5/5).

**Kolaylaştırma önerileri (firmaların ortak önerileri):**
1. **Tek paket, tek talimat:** Eski talimat ve bölüm dosyaları arşive; geçerli dosya listesi; dosya adlarında sürüm numarası ve değişiklik listesi (5/5).
2. **Toplu kurulum:** Adres, başlık, açıklama, dil ve çeviri grubu tek bir CSV'de; WP All Import / WP-CLI ve WPML ile içe aktarım (5/5).
3. **Aşamalı yayın:** Önce ürün ve blog sayfaları taslak olarak, sonra ana sayfa; ya da hedef sayfa yayına girene kadar bağlantıyı gizlemek (5/5).
4. **Ortak CSS ve JS tek dosyada:** Her yapıştırma 226 KB yerine 30–40 KB olur (F4).
5. **Ortak bilgiler tek yerden:** Telefon, en az adet, süre, sıcaklık, Pantone yılı için kısa kodlar (`[hl_tel]`, `[hl_sure]`), ACF ayar sayfası ya da WPML String Translation; F5 ayrıca başlık kodunda tek bir değişken nesnesi öneriyor (5/5). F1'e göre uzun vadede bakım süresini yaklaşık %80 azaltır (tahmin).
6. **Blog WordPress "yazı" türünde:** Tarih, yazar, kategori, RSS ve site haritası kendiliğinden gelir (F1, F3, F4, F5).
7. **Tek kaynaktan derleme:** Metinleri dil başına bir veri dosyasında tutup HTML'i ve şemayı betikle üretmek (F3, F4).
8. **Yayın sonrası tarama:** Screaming Frog ile 404, canonical ve hreflang raporu; 231 satırlık kontrol listesi (5/5).
9. **Bilgi–dosya tablosu:** Hangi bilginin hangi dosyalarda geçtiğini gösteren tablo (F5).
10. **Orta vadede:** Ürün ve blog sayfalarını Elementor/Gutenberg'in kendi bloklarıyla ve ortak şablonla kurmak (F1, F3, F5).

---

## 7. Ortak öncelik listesi

**Sıralama yöntemi:** Önce maddenin kaç firmanın 15'lik listesinde geçtiği, sonra o listelerdeki ortalama sırası. "Sıralar" sütunu F1 / F2 / F3 / F4 / F5 listelerindeki yerini gösterir; "–" listede yok demektir. Bazı firmalar iki konuyu tek maddede birleştirdi; bu durumda aynı sıra iki konuya da yazıldı (\* ile işaretli).

| # | Madde | Liste sayısı | Sıralar (F1 / F2 / F3 / F4 / F5) | Ort. sıra |
|---|---|---|---|---|
| 1 | Arapça sayfadaki yatay taşmayı 11 dilde düzeltmek | 5/5 | 2 / 1 / 1 / 1 / 1 | 1,2 |
| 2 | Atölyeyi talep kaydedene kadar WhatsApp / e-posta akışına çevirmek; "DENEME" sürümünü yayından kaldırmak | 5/5 | 1 / 2 / 2 / 3 / 2 | 2,0 |
| 3 | CC BY fotoğraflara atıf eklemek ya da fotoğrafları değiştirmek | 5/5 | 3 / 3 / 4\* / 4\* / 4 | 3,6 |
| 4 | Canonical, hreflang ve x-default'u düzeltmek; WPML bağlantılarını tarama aracıyla kontrol etmek | 5/5 | 7 / 4 / 3 / 2 / 6 | 4,4 |
| 5 | Marka ve kamu logoları için yazılı izin; izin yoksa kaldırmak; referansları dillerde tutarlı yapmak | 5/5 | 4 / 5 / 4\* / 4\* / 5 | 4,4 |
| 6 | Hukuki riskli iddialar: CE, "en iyi", "geri dönüştürülebilir", "her ülke" | 5/5 | 5 / 6 / 5 / 6 / 7 | 5,8 |
| 7 | Formu önce e-postaya bağlamak (PHP + SMTP), düğme metnini düzeltmek, PHP güvenlik açıklarını kapatmak | 5/5 | 8 / 7 / 2\* / 5 / 8 | 6,0 |
| 8 | Tek talimat, tek paket; eski bölüm dosyalarını arşive almak | 5/5 | 6\* / 11\* / 7 / 8 / 3 | 7,0 |
| 9 | AB için GDPR eki, DE için Impressum, tek çerez altyapısı, yerel yazı tipleri | 5/5 | 9 / 9 / 9 / 7 / 11 | 9,0 |
| 10 | Görselleri, logoyu ve Atölyeyi hijyenlab.com'a taşımak; uzun önbellek | 5/5 | 10 / 8 / 11 / 10 / 9 | 9,6 |
| 11 | Toplu kurulum (CSV / WP-CLI) ve aşamalı yayın: önce alt sayfalar, sonra ana sayfa | 5/5 | 6\* / 11\* / 8 / 9 / 14 | 9,6 |
| 12 | Hız ve CLS: yazı tipi / açılış kayması, ortak CSS dosyası, ürün sayfalarında lazy-load | 5/5 | 12 / 10 / 10 / 13 / 10 | 11,0 |
| 13 | H1 ve başlıklar: anahtar kelime, uzun başlıklar, ES başlık tekrarı | 5/5 | 14 / 13 / 15 / 14 / 6\* | 12,4 |
| 14 | Şema temizliği: tek kaynak, `ja` → `tr`, blog tarihleri, Product ve BreadcrumbList, SSS beklentisini kaldırmak | 5/5 | 14 / 12 / 14 / 11 / 15 | 13,2 |
| 15 | E-E-A-T: gerçek fabrika ve ürün fotoğrafları, blogda yazar ve tarih, tesis bilgisi, kaynaksız alıntıların temizliği | 5/5 | 13 / 15 / 13 / 15 / 12 | 13,6 |
| 16 | Ürün ve blog sayfalarına olay ölçümü (WhatsApp, telefon, numune tıklamaları) | 5/5 | 15 / 14 / 15 / 14 / 15 | 14,6 |
| 17 | Yabancı dil bloglarındaki "Design Studio" yönlendirmelerini düzeltmek | 4/5 | 1\* / 13 / 15 / 3\* / – | 8,0 |
| 18 | Mikrodalga talimatı, güvenlik ve kolonya uyarısı, sıcaklık tutarlılığı | 4/5 | 11 / 6\* / 6 / – / 13 | 9,0 |
| 19 | Kiril, Yunan ve Arap harfleri için yazı tipi; AR'de `dir="rtl"` kontrolü | 3/5 | 12\* / 14 / 15 / – / – | 13,7 |
| 20 | Erişilebilirlik: kontrast, odak halkası, video durdurma, dokunma alanları, diyalog adı | 3/5 | 15 / – / 15 / 12 / – | 14,0 |

**Listeye girmeyen ama birden fazla firmanın önerdiği maddeler:** Ana sayfayı kısaltmak (3 liste: F2, F4, F5), paylaşım (OG) görselleri (2 liste: F1, F3), canlıdaki soft-404'ü kapatmak (2 liste: F2, F3), blogu WordPress yazısı olarak kurmak ve tek kaynaktan bakım (2 liste: F1, F5). F1 ayrıca ana sayfa bölüm sırasını, ortak bilgilerin tek yerden yönetimini, anadil editörü kontrolünü ve blog derinliğini "yayından sonraki ilk ay" işleri olarak not etti.

---

## 8. Güçlü yönler

Beş firmanın da ortak bulduğu iyi taraflar:

1. **Dile özel paket görselleri:** 11 dilde paket yazıları o dilde (AR "منشفة مبللة", RU "Влажное полотенце", EL "Υγρή πετσέτα"); açılış fotoğrafları pazara göre seçilmiş; alt metinler yerelleştirilmiş (5/5).
2. **Hafif görseller:** 610 WebP dosyası, en büyüğü 160 KB; `srcset`, genişlik/yükseklik ve ana sayfada lazy-load var; telefonda CLS yaklaşık 0 (5/5).
3. **Kırık bağlantı yok:** 231 sayfadaki bütün iç bağlantılar tanımlı 231 adresle eşleşiyor; eksik görsel yok; GitHub kopyaları yerel kopyalarla birebir aynı (5/5).
4. **Somut ürün bilgisi:** Ölçü, gramaj, en az adet, koli içi adet, üretim süresi, sıcaklık; sayfalar ve diller arasında tutarlı (5/5).
5. **Pazara göre ticari koşullar:** Yabancı dillerde palet bazlı en az sipariş, kargonun alıcıya ait olması, "uluslararası kargo süresi dahil değil" notu; blog tabloları bile yerelleştirilmiş (5/5).
6. **Çerez izni doğru kurulmuş:** Consent Mode v2 varsayılanı "denied", Reddet ve Kabul et eşit ağırlıkta, izin öncesi çerez yazılmıyor (5/5).
7. **Erişilebilirlik altyapısı:** Hareket azaltma desteği, odak stilleri, aria etiketleri, kayan logolarda durdurma düğmesi, etiketli form alanları (5/5).
8. **Özgün, işe yarar içerik:** Blog 12'deki şube bazlı aylık tüketim hesabı ve tabloları, blog 04'teki paket/açık ölçü ayrımı, BM41 teknik tablosu, Pantone kodları (5/5).
9. **Güncel ve doğru bilgiler:** Pantone 2027 "Aqua Splash, 14-4812 TCX" (1 Aralık 2026'da duyuruldu) ve ISO 14001:2026 (Nisan 2026'da yayımlandı) doğru; şirket belgesi ayrıca doğrulanmadı (5/5).
10. **Akıcı çeviriler:** DE, FR, RU, EN metinleri doğal okunuyor (F1, F2, F5; F3 ve F4 genel akıcılığı iyi buluyor).
11. **Temiz yapı:** Her sayfada tek H1, geçerli JSON-LD (F4: 374 bloğun tamamı), konsol hatası yok (F1, F4, F5).
12. **Satış akışı fikri:** Hazır mesajlı WhatsApp bağlantıları, telefonda yapışkan alt şerit, "Siz onay vermeden baskıya başlamıyoruz" gibi kaygı giderici mesajlar (F1, F3, F4, F5).
13. **Kibar dil önerisi:** Otomatik yönlendirme yok, yalnızca kapatılabilen bir öneri şeridi; arama motorları için doğru yaklaşım (F1, F4).
14. **Disiplinli SEO dosyaları:** 231 sayfanın her biri için dile özel adres, başlık ve açıklama (F1, F2, F3).

---

## 9. Doğrulanamayanlar

Firmaların "doğrulanmadı" diye işaretlediği ya da kendileri kontrol etmediğini belirttiği konular:

**Hukuki ve belge**
- Otel zinciri ve kamu kurumu logolarının kullanım izni (yazılı kayıt yalnızca Avrupa Parlamentosu için var).
- Islak ürünlerin AB'de kozmetik sayılıp sayılmadığı ve hangi ürün için hangi CE beyanının olduğu.
- Şirketin ISO 14001 belgesinin 2026 sürümüne geçip geçmediği; sertifika numaraları ve kuruluşları.
- "2 yıl nemli" raf ömrü testi; eski talimattaki "3 yıl" ile yeni metindeki "2 yıl" farkı.
- GDPR'nin siteye uygulanıp uygulanmadığı, Consent Mode gelişmiş kipinin AB'de hukuki durumu, geri dönüşüm direktifinin B2B kapsamı, reklam yönetmeliğinin madde ayrıntısı, İran ve Rusya için yaptırım yorumu.
- GitHub Pages kullanım koşullarının ticari siteyi kapsayıp kapsamadığı.

**Teknik**
- Gerçek iPhone ve Android cihazda Arapça ilk ekranın boş açılması (taşma kesin); temanın `overflow-x:hidden` verip vermediği.
- Tuzak alan düzeltildikten sonra kalan yaklaşık 38 px taşmanın kaynağı (F5).
- Tema, Elementor ve WPML dahil gerçek LCP; kesin değer ancak yayından sonra PageSpeed / CrUX ile.
- Masaüstü CLS'nin kök nedeni (yazı tipi mi, dil şeridi mi).
- GTM yapısı ve Analytics'in çift sayılma riski; çift çerez kodu riski.
- Temanın sayfa başlığını H1 olarak basıp basmadığı (çift H1 riski).
- `unfiltered_html` yetkisi ve güvenlik duvarının büyük kaydı engelleyip engellemediği.
- Canlıdaki soft-404 davranışı (F2 ve F4 doğruladı; F1, F3, F5 kendisi ölçmedi).
- Canlıdaki canonical hatası (F1, F2, F4 gördü; F3 ve F5 ölçmedi).
- Yazı tiplerinin canlıda temadan yüklenip yüklenmediği; Commissioner'ın RU/BG/EL ana sayfalarında yüklenme durumu.
- Paylaşım görselinin WhatsApp ve LinkedIn'de kare kırpılması.
- `llms.txt` ve `hijyenlab-seo-basliklar.txt` dosyalarının ana zip'te olmadığı (F2 kontrol etmedi).
- Önizleme görsellerinin yeni tasarımı yansıtıp yansıtmadığı.
- Satır içi CSS'in %30–40'ının tekrar olduğu tahmini; toplu kurulumla süre tahminleri; bakım süresinde %80 azalma tahmini.

**İçerik ve pazar**
- Pazar anahtar kelimelerinin arama hacimleri; "Handtuchwärmer" için arama sonucu analizi; kolonya yazısının Almanya'daki arama karşılığı.
- Blog yazıları için rakip uzunlukları (900–1.500 kelime).
- Oshibori tarihçesindeki tarihler (JAL 1959; "29 Ekim Oshibori Günü" bilgisinin kaynağı).
- Arapça hitap ve "30×25" ölçüsünün Arap okur için doğru olup olmadığı (anadil kontrolü gerekli).
- "Birim fiyat adede göre değişmez" ifadesinin Atölye fiyatlamasıyla tutarlılığı.
- WhatsApp'ın kurumsal satın alma birimlerinde kullanılamadığı gözlemi (F5, kullanıcı testi yapılmadı).
- SSS zengin sonucunun 7 Mayıs 2026'da tamamen kaldırıldığı tarih (F1 ve F4 kendisi doğrulamadı; F2, F3, F5 doğruladı).
- Bing'in Şubat 2026 yönerge metni (yalnızca ikincil kaynaklar).

---

## 10. Kaynak dosyalar

Klasör: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/`

**1. tur denetim raporları**
- `firma1.md` (F1-01 … F1-46)
- `firma2.md` (F2-01 … F2-36)
- `firma3.md` (F3-01 … F3-38)
- `firma4.md` (F4-01 … F4-39)
- `firma5.md` (F5-01 … F5-33)

**2. tur toplantı notları**
- `toplanti_firma1.md`
- `toplanti_firma2.md` (yeni bulgu kimliği yok, mevcutlar güncellendi)
- `toplanti_firma3.md` (yeni: F3-39)
- `toplanti_firma4.md` (yeni: F4-40 … F4-45)
- `toplanti_firma5.md` (yeni: F5-34 … F5-37; F5-19 geri çekildi)

**Firmaların ekran görüntüsü ve ölçüm klasörleri** (aynı klasörün altında): `f1/`, `f2/`, `f3/`, `f4/`, `f5/`.

**Firmaların kanıt olarak gösterdiği teslim ve çalışma dosyaları:** `calisma/teslim/` (231 HTML, `WEBMASTER_TALIMATI.txt`, `EK_AYRINTILI_TALIMAT.txt`, `SUNUCU_IHTIYAC_LISTESI.txt`, `hijyenlab-baslik-kodu.html`, `hijyenlab-google-sema.html`, `hijyenlab-form-eposta.php`, `llms.txt`, SEO başlık dosyaları, 4 zip), `calisma/NOTLAR.md`, `calisma/acilis/otel-dil/tum-adaylar-kaynaklar.txt` ve `kaynak.json`.
