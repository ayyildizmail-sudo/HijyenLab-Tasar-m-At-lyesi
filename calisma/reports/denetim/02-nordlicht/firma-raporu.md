# Nordlicht Studio – HijyenLab Site Denetimi

**Firma:** Nordlicht Studio (Berlin). Hız, sade tasarım ve Almanca pazar konusunda uzman bir web ajansıyız.
**Denetim tarihi:** 8 Aralık 2026
**Odak diller:** Almanca (de) ve İngilizce (en). Karşılaştırma için Arapça (ar) da açıldı.
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/02-nordlicht/` (aşağıda yalnız dosya adları yazıldı)

## Genel puan: 7,8 / 10

Site sağlam ve hızlı. Bakımı da özenli yapılmış: 321 sayfanın hiçbirinde kırık iç bağlantı bulmadık, hiçbir sayfada konsol hatası yok, ürün ve blog sayfalarında Lighthouse performans puanı 97. Puanı düşüren tek bir büyük hata yok. Düşüren şey, Almanca pazar için bitmemiş birkaç ayrıntı: yalnız İngilizce paylaşım görseli var, Almanya'ya teslim süresi yazılmıyor, LinkedIn hesabı yok. Bunlara birkaç metin hatası, telefonda kötü yerden bölünen sayılar ve tasarım atölyesinin ilk ekranı ekleniyor.

## Güçlü yönler

- **Görseller pazara göre seçilmiş.** Almanca ana sayfanın açılış görseli Alp tarzı bir otel, Arapça sayfanınki Orta Doğu mimarisi (home-de-1280-ilk.png, home-ar-1280-ilk.png). Rakiplerde bu kadar ince bir yerelleştirme pek görülmüyor.
- **Dil önerisi şeridi var.** Tarayıcısı Almanca olan biri başka dilde bir sayfaya girerse üstte "Diese Seite gibt es auch auf Deutsch" yazıyor (home-ar-1280-ilk.png).
- **Teknik sağlık iyi.** Hiçbir sayfada kırık iç bağlantı ya da eksik görsel yok. Sayfa yüklenirken düzen kaymıyor (Lighthouse CLS değeri ana sayfada 0). Erişilebilirlik puanı 97–100.
- **Ölçüm altyapısı olgun.** Çerez izni Google'ın izin moduna bağlı. Form gönderimi (hl_form), WhatsApp, e-posta, telefon, numune, atölye ve dil seçimi tıklamaları ayrı olaylar olarak sayılıyor. Form denemesinde `hl_form {dil:"de"}` olayı düştü.
- **Almanca metin genel olarak doğal.** "Oshibori" her yerde büyük harfle yazılmış, ürün adları tutarlı. Sık sorulan sorularda teslim şekilleri (EXW/FCA/FOB/CIF/DAP) ve Euro palet ölçüsü gibi Alman satın almacının arayacağı bilgiler var.
- **Form gerçekten sade.** Yalnız ad ve telefon zorunlu, gerisi açılır bölümde. Gönderince WhatsApp mesajı hazır geliyor ve içinde ad ile telefon yazıyor.
- **Ürün sayfaları düzenli.** Ölçü seçimi, koku kartları, sıcak/soğuk bölümü ve teknik tablo var. Tablolar telefonda yana kayan bir kutunun içinde, yani sayfa taşmıyor.

---

## Departman toplantıları

### 1. Strateji ve marka konumlandırma

**Katılanlar:** Katrin Vogel (strateji direktörü), Jonas Albrecht (DACH pazarı), Mira Hoffmann (marka)
**Bakılan yerler:** ana sayfa (de, en, ar), Feuchte Rolltücher, Oshibori-Tücher, Handtuchwärmer, 3 Almanca blog yazısı, atölye (de)

**Toplantı notları**
- Jonas: "Alman satın almacının ilk sorusu 'Bize kaç günde gelir?' olur. Sitede yalnız 'zzgl. internationalen Versands' (uluslararası nakliye hariç) yazıyor." İhracat listesinde Avusturya, Fransa ve Belçika var ama **Almanya yok**. "Almanca sayfayı açan biri kendi ülkesini göremiyor."
- Mira: Açılış metni "…dem die führenden Hotels und Institutionen der Türkei vertrauen" diyor. Türkiye'deki güven iyi bir kanıt ama DACH ziyaretçisi için Mövenpick ve Swissôtel gibi İsviçre/Avrupa referansları öne çıkarılabilir.
- Katrin: Fiyat bilgisinin hiç olmamasını tartıştık. Jonas "B2B'de 'Richtpreis ab …' (yaklaşık fiyat) dönüşümü artırır" dedi. Mira "fiyat değişkenliği yüzünden riskli" diye karşı çıktı.
- **Anlaşılan:** Almanya'ya yaklaşık teslim süresi ve ihracat listesine Almanya eklenmeli.
- **Ayrışılan:** Fiyat göstergesi. Jonas ekleyelim diyor, Mira eklemeyelim diyor. Karar: yalnız öneri olarak yazılacak.

**Departman kararı:** 02-nordlicht-15 ve 02-nordlicht-16 bulgularına bakın.

### 2. UX/UI tasarım

**Katılanlar:** Lena Brandt (tasarım direktörü), Felix Krämer (arayüz), Sophie Lindner (görsel)
**Bakılan yerler:** ana sayfa de 1280/390, Gefaltete Feuchttücher, Feuchte Rolltücher, blog "Was ist Oshibori?", atölye

**Toplantı notları**
- Felix, ücretsiz numune bölümündeki yuvarlak rozette kelimenin bölündüğünü gösterdi. "KOSTENLOSE" sözcüğü "KOSTENLOS" + alt satırda tek "E" olarak görünüyor (kanit-de-kostenlose-rozet.png). Ekip bunu herkesin hemen fark edeceği bir hata olarak gördü.
- Lena: Ana sitenin görsel dili (Blinker yazı tipi, kobalt mavi, yuvarlak kartlar) çok tutarlı. Atölyeye geçince durum değişiyor: yazı tipi Arial/Helvetica, logo grimsi mavi, butonlar başka bir lacivertte (atelier-de-1280-ilk.png ile home-de-1280-ilk.png'yi karşılaştırın). "Kullanıcı başka bir siteye geçtiğini sanabilir."
- Sophie: Pantone bölümündeki yıl etiketleri açık gri ve küçük (erişilebilirlik bölümüne aktarıldı).
- **Anlaşılan:** Rozet düzeltilmeli. Atölyenin en azından yazı tipi ve logo rengi ana siteyle aynı olmalı.
- **Ayrışılan:** Felix, atölyedeki "Brauchen Sie Hilfe?" alt şeridini gereksiz buldu. Lena ise yardım butonunun dönüşüme katkı sağladığını söyledi. Şerit kalacak.

**Departman kararı:** 02-nordlicht-03 ve 02-nordlicht-06.

### 3. Mobil deneyim

**Katılanlar:** Tim Becker (mobil), Anna Schulz (test)
**Bakılan yerler:** ana sayfa de/en/ar 390 px, ürün sayfaları 390 px, 3 blog, form, atölye 390 px

**Toplantı notları**
- Anna: Sıcak/soğuk bölümünde büyük yazılan "70–80 °C" telefonda "70–" ve "80 °C" olarak iki satıra bölünüyor (kanit-de-390-70-80-kirilma.png). Ürün sayfası alt başlığında da "25×30" ile "cm" ayrı satırlara düşüyor (kanit-de-390-25x30-cm-kirilma.png).
- Tim: Atölyede asıl iş olan "Logo oder Bild hochladen" (logo yükle) butonu ilk ekranda görünmüyor. İlk ekranı örnek tasarım karuseli dolduruyor (atelier-de-390-ilk.png, atelier-de-1280-tam.jpg).
- Anna: "Zur Produktseite →" bağlantılarının yüksekliği 19 px, parmakla dokunmak için küçük (erişilebilirlik bölümüne aktarıldı).
- Tim: İlk ziyarette çerez şeridi açılış butonunu kapatıyor (home-de-390-ilk.png). Şerit kapatılınca buton ilk ekranda görünüyor (c-home-de-390-ilk.png). "Kabul edilebilir" dedi.
- **Anlaşılan:** Sayı ile birimin arasına bölünmeyen boşluk konmalı. Atölyede yükleme butonu yukarı alınmalı.
- **Ayrışılan:** Yok.

**Departman kararı:** 02-nordlicht-04 ve 02-nordlicht-05.

### 4. İçerik ve çok dilli metin

**Katılanlar:** Dr. Clara Weiß (Almanca editör), James Whitfield (İngilizce editör), Nora Engel (terminoloji)
**Bakılan yerler:** ana sayfa de/en metnin tamamı, SSS, Feuchte Rolltücher, Gefaltete Feuchttücher, blog "Was ist Oshibori?", "Mindestmenge", "Kebab"

**Toplantı notları**
- Clara: Soğuk servis kartında "Lagern Sie sie, solange Sie möchten" (istediğiniz kadar saklayın) yazıyor. Aynı bölümün altında ise "2 Jahre lang feucht wie am ersten Tag" (2 yıl ilk günkü gibi nemli) var. İkisi birbiriyle çelişiyor. James aynı cümleyi İngilizcede ("Keep them as long as you like"), Fransızcada, İtalyancada ve Romencede de buldu.
- Clara: "Sowohl die Verpackung als auch das Tuch darin sind recycelbar" (hem ambalaj hem içindeki havlu geri dönüştürülebilir). Kullanılmış ıslak havlu Almanya'da çöpe gider. Alman satın almacı bu cümleyi abartı olarak görür ve markaya güveni azalır.
- Nora: Ürün kartında "Handtuchwärmer BM41", alt menüde "Tuchwärmer BM41" yazıyor. Aynı ürüne iki ad verilmiş.
- James: Açılıştaki "Healthy, hygienic solutions." / "Gesunde, hygienische Lösungen." çok genel bir giriş. Somut bir faydayla değiştirilmeli.
- **Anlaşılan:** Çelişen saklama cümlesi 5 dilde düzeltilmeli. Ürün adı tek olmalı.
- **Ayrışılan:** Geri dönüşüm cümlesi. Clara tamamen kaldıralım diyor. Nora "ambalaj tek malzeme OPP, geri dönüştürülebilir" diye yalnız ambalajı söyleyelim diyor. Çoğunluk Nora'nın önerisini seçti.

**Departman kararı:** 02-nordlicht-02, 02-nordlicht-17, 02-nordlicht-18 ve 02-nordlicht-19.

### 5. SEO

**Katılanlar:** Markus Richter (SEO direktörü), Elif Kaya (teknik SEO), Paul Neumann (içerik SEO)
**Bakılan yerler:** önizleme sayfalarının sayfa başlıkları (title), teslim klasöründeki seo-basliklar dosyaları, yapılandırılmış veri (JSON-LD), blog yapısı, kurulum talimatı

**Toplantı notları**
- Elif: Önizlemede bütün Almanca ürün ve blog sayfalarının başlığı ana sayfayla aynı: "Erfrischungstücher mit Logo – Hersteller | HijyenLab". 35 dosyada kontrol edildi. Teslim klasöründe her sayfanın doğru başlığı var (yeni-sayfalar/seo-basliklar-ve-adresler.txt). Ama 11 dilde 28 sayfaya bu başlıkların elle girilmesi gerekiyor, yani yaklaşık 300 giriş. "Biri atlanırsa Google aynı başlıklı onlarca sayfa görür."
- Markus: Ürün sayfalarındaki "Product" yapılandırılmış verisinde fiyat/teklif (offers) yok. Search Console bu yüzden uyarı verir ve ürün zengin sonucu çıkmaz.
- Paul: Ana sayfanın başlığı "Erfrischungstücher mit Logo", /de/erfrischungstuecher-mit-logo/ sayfasının başlığı da "Erfrischungstücher & Feuchttücher mit Logo". İki sayfa aynı arama için yarışıyor.
- Paul: Talimatta blog yazıları "yazı (post) değil sayfa" olarak kuruluyor. Bu yüzden kategori, RSS ve tarihli arşiv olmayacak. Yeni yazı eklemek de her seferinde elle iş olacak.
- Elif: Önizlemedeki "noindex" ve eksik hreflang/canonical, önizlemeye özel olduğu için hata sayılmadı. Talimatta WPML ve Yoast ile kurulması anlatılmış.
- **Anlaşılan:** Kurulumdan sonra her dilde başlıklar tek tek kontrol edilmeli. Product verisi tamamlanmalı ya da sadeleştirilmeli.
- **Ayrışılan:** Blog yapısı. Paul "şimdi post'a geçelim" diyor, Markus "kurulum yükünü artırır, önce mevcut planla yayına çıkalım" diyor. Karar: orta öncelikli öneri.

**Departman kararı:** 02-nordlicht-01, 02-nordlicht-10, 02-nordlicht-11 ve 02-nordlicht-12.

### 6. Performans ve teknik altyapı

**Katılanlar:** Daniel Wolf (performans), Ina Kraus (ön yüz kodu)
**Bakılan yerler:** Lighthouse telefon ölçümü (canlı önizleme: ana sayfa de, Feuchte Rolltücher, blog Oshibori), 321 sayfada bağlantı taraması, konsol kayıtları, atölye

**Ölçüm sonuçları (telefon, Lighthouse)**

| Sayfa | Performans | Erişilebilirlik | İlk boyama (FCP) | En büyük görsel (LCP) | Toplam boyut |
|---|---|---|---|---|---|
| Ana sayfa (de) | 89 | 97 | 2,2 sn | **3,1 sn** | 782 KB |
| Feuchte Rolltücher | 97 | 100 | 2,0 sn | 2,0 sn | 238 KB |
| Blog: Was ist Oshibori? | 97 | 98 | 1,9 sn | 1,9 sn | 163 KB |

(SEO puanının 63 çıkmasının nedeni önizlemedeki "noindex" etiketi. Önizlemeye özel olduğu için dikkate alınmadı.)

**Toplantı notları**
- Daniel: Ana sayfada LCP 3,1 saniye, Google'ın 2,5 saniyelik "iyi" sınırının üstünde. Lighthouse en büyük engel olarak Google Fonts dosyasını gösteriyor: sayfa görünmeden önce bu dosya bekleniyor ve kayıp yaklaşık 0,72–0,78 saniye. Talimatta yazı tiplerinin siteden yüklenmesi zaten planlanmış, ekip bunun yapılmasının çok önemli olduğunu vurguladı.
- Ina: Ana sayfanın HTML'i 245 KB ve bunun yaklaşık 103 KB'ı sayfanın içine gömülü CSS. Bu kısım her ziyarette yeniden indiriliyor.
- Daniel: Bazı görseller ekranda gösterildiklerinden büyük indiriliyor. Lighthouse ana sayfada yaklaşık 397 KB tasarruf hesapladı (en büyükleri oshibori-otel.webp ve islak-havlu-kokusu-flambeau.webp).
- Ina: Atölye açılırken 1,3 MB'lık bm12-blank.png yükleniyor. Atölyenin toplam yükü 3,3 MB.
- **Anlaşılan:** Kırık bağlantı ve konsol hatası yok, kod temiz. Öncelik yazı tipi ve LCP.
- **Ayrışılan:** Ina gömülü CSS'i ayrı bir dosyaya almak istiyor. Daniel "WordPress'te HTML bileşeni olarak kurulduğu için bu zor, sıkıştırma (gzip) yeterli" diyor. Düşük öncelikli öneri olarak kaldı.

**Departman kararı:** 02-nordlicht-20, 02-nordlicht-21 ve 02-nordlicht-22.

### 7. Erişilebilirlik (WCAG 2.2)

**Katılanlar:** Sarah Fuchs (erişilebilirlik uzmanı), Ben Hartmann (ekran okuyucu testi)
**Bakılan yerler:** Lighthouse/axe sonuçları, dokunma alanı ölçümleri, Arapça RTL düzeni, form

**Toplantı notları**
- Sarah: Pantone bölümündeki yıl etiketlerinin (2021…2027) kontrastı yetersiz: açık gri #8a949e beyaz zeminde, 13 px. Oran 3,08:1, olması gereken en az 4,5:1.
- Ben: Ürün kartlarındaki "Zur Produktseite →" bağlantıları 19 px yüksekliğinde, blogdaki "Startseite / Blog" yol bağlantıları 16 px. WCAG 2.2 dokunma hedefi için en az 24 px öneriyor.
- Sarah: Blog sayfalarında `<main>` bölümü yok (Lighthouse "landmark-one-main"). Ekran okuyucu kullanan biri "içeriğe atla" yapamıyor.
- Ben: Arapça sayfada sağdan sola düzen doğru, menü ve sekmeler ters dönmüş (home-ar-1280-ilk.png). Formun zorunlu alan uyarısı tarayıcının kendi balonuyla çıkıyor (form-de-bos-gonder-390.png). İmleç ilk boş alana gidiyor, bu kabul edilebilir.
- **Anlaşılan:** Üçü de küçük ve kolay düzeltmeler.
- **Ayrışılan:** Yok.

**Departman kararı:** 02-nordlicht-23, 02-nordlicht-24 ve 02-nordlicht-25.

### 8. Dönüşüm ve analitik

**Katılanlar:** Julia Meier (dönüşüm), Tobias Lang (analitik)
**Bakılan yerler:** ana sayfa formu (gerçek gönderim denemesi), WhatsApp bağlantıları, numune yolu, atölye yolu, GA olay kodları

**Toplantı notları**
- Julia, formu "Max Mustermann / 0151 2345678" ile doldurup gönderdi. WhatsApp mesajına numara olduğu gibi, ülke kodu olmadan yazıldı (`Telefon: 0151 2345678`). Türkiye'den arayacak satış ekibi bu numaranın hangi ülkeye ait olduğunu bilemez. Telefon alanında "+49 …" gibi bir örnek ya da ülke kodu hatırlatması yok.
- Julia: Formun bilinçli olarak sade tutulduğunu ve WhatsApp'a gittiğini biliyoruz, bunu hata saymadık. Yalnız şu iyileştirmeyi öneriyoruz: Almanya'da masaüstündeki satın almacının çoğunun WhatsApp Web hesabı açık değildir. Gönderimden sonra "WhatsApp yoksa e-postayla gönderin" seçeneği de gösterilirse talep kaybolmaz.
- Tobias: Olay takibi iyi kurulmuş: hl_form, hl_whatsapp, hl_eposta, hl_telefon, hl_numune, hl_atolye, hl_tekrar_siparis. Çerez izni verilmeden etiket yüklenmiyor.
- **Anlaşılan:** Telefon alanına ülke kodu örneği eklenmeli.
- **Ayrışılan:** E-posta yedeği. Tobias "kanal bölünür, ölçmek zorlaşır" dedi, Julia "kayıp talep daha pahalı" dedi. Düşük öncelikli öneri olarak yazıldı.

**Departman kararı:** 02-nordlicht-13 ve 02-nordlicht-14.

### 9. Sosyal medya ve paylaşım

**Katılanlar:** Hannah Roth (sosyal medya), Leon Weber (içerik pazarlaması)
**Bakılan yerler:** teslim klasöründeki paylaşım görselleri (hijyenlab-paylasim-1200x630.jpg ve -en.jpg), kurulum talimatındaki Yoast "Sosyal" adımları, alt bilgideki sosyal bağlantılar, Organization verisindeki sameAs

**Toplantı notları**
- Hannah: Yalnız iki paylaşım görseli var, Türkçe ve İngilizce. Talimata göre Almanca dahil diğer 9 dil İngilizce görseli kullanacak ("Custom printed wet towels & Oshibori"). Almanca bir LinkedIn gönderisinde İngilizce kart görünür.
- Leon: Ürün sayfaları ve 21 blog yazısı için sayfaya özel paylaşım görseli ya da "öne çıkan görsel" adımı yok. Bu sayfalar paylaşıldığında hangi görselin çıkacağı belli değil, kart görselsiz bile çıkabilir.
- Hannah: Sosyal hesaplar yalnız Instagram ve X. B2B satışta, özellikle DACH bölgesinde, satın almacılar tedarikçiyi önce LinkedIn'de arar. Talimatta "LinkedIn şirket sayfası (açılınca)" deniyor ama sayfa henüz yok.
- **Anlaşılan:** En azından Almanca paylaşım görseli yapılmalı ve ürün/blog sayfalarına öne çıkan görsel atanmalı.
- **Ayrışılan:** Leon her dil için ayrı görsel istiyor. Hannah önce yalnız DE/FR/ES için yapalım diyor, maliyet yüzünden. Hannah'nın önerisi kabul edildi.

**Departman kararı:** 02-nordlicht-07, 02-nordlicht-08 ve 02-nordlicht-09.

---

## Bulgular (tam liste)

| ID | Departman | Bulgu | Önem | Kanıt |
|---|---|---|---|---|
| 02-nordlicht-01 | SEO | Önizlemede bütün ürün ve blog sayfalarının başlığı ana sayfayla aynı. Doğru başlıkların 11 dilde yaklaşık 300 kez elle girilmesi gerekiyor, atlanma riski yüksek | yüksek | sayfa/de/*/index.html ve sayfa/de/blog/*/index.html (35 dosya): `<title>Erfrischungstücher mit Logo – Hersteller | HijyenLab</title>`. EN'de de aynı durum var |
| 02-nordlicht-02 | İçerik | "İstediğiniz kadar saklayın" cümlesi "2 yıl nemli" bilgisiyle çelişiyor (de, en, fr, it, ro) | yüksek | ana sayfa de: "Lagern Sie sie, solange Sie möchten…". en: "Keep them as long as you like…". fr: "Gardez-les aussi longtemps que vous le souhaitez" |
| 02-nordlicht-03 | UX/UI | Numune rozetinde kelime bölünmüş: "KOSTENLOS / E" | orta | kanit-de-kostenlose-rozet.png (ana sayfa de, 1280) |
| 02-nordlicht-04 | Mobil | Sayı ile birim telefonda ayrı satırlara düşüyor | orta | kanit-de-390-70-80-kirilma.png ("70–" / "80 °C"), kanit-de-390-25x30-cm-kirilma.png |
| 02-nordlicht-05 | Mobil/Atölye | Atölyede "Logo oder Bild hochladen" butonu ilk ekranda görünmüyor (masaüstünde y≈1016 px, ekran 800 px) | orta | atelier-de-1280-tam.jpg, atelier-de-390-ilk.png |
| 02-nordlicht-06 | UX/UI | Atölyenin görünümü ana siteden farklı: yazı tipi Arial, logo rengi ve butonlar farklı | orta | atelier-de-1280-ilk.png ile home-de-1280-ilk.png |
| 02-nordlicht-07 | Sosyal | Almanca için paylaşım görseli yok, İngilizce kart kullanılacak | orta | teslim: yalnız hijyenlab-paylasim-1200x630.jpg ve -en.jpg. ELLE_KURULUM_TALIMATI.txt satır 83 |
| 02-nordlicht-08 | Sosyal | Ürün ve blog sayfaları için paylaşım/öne çıkan görsel adımı yok | orta | ELLE_KURULUM_TALIMATI.txt 2.1–2.2 adımlarında görsel atama geçmiyor |
| 02-nordlicht-09 | Sosyal | LinkedIn hesabı yok, sameAs'te yalnız Instagram ve X var | orta | hijyenlab-baslik-kodu.html: `"sameAs":["https://www.instagram.com/hijyenlab/","https://x.com/hijyenlab"]` |
| 02-nordlicht-10 | SEO | Product verisinde "offers" yok, Search Console uyarı verir | orta | yeni-sayfalar/de/hijyenlab-rulo-de.html: Product var, offers/review alanı yok |
| 02-nordlicht-11 | SEO | Ana sayfa ile /de/erfrischungstuecher-mit-logo/ aynı anahtar kelimeyle yarışıyor | orta | seo-basliklar: ana sayfa "Erfrischungstücher mit Logo – Hersteller", ürün sayfası "Erfrischungstücher & Feuchttücher mit Logo" |
| 02-nordlicht-12 | SEO | Blog yazıları "sayfa" olarak kuruluyor: kategori, RSS ve arşiv yok | orta | ELLE_KURULUM_TALIMATI.txt 2.2: "21 yazının her biri için yeni SAYFA (yazı/post değil)" |
| 02-nordlicht-13 | Dönüşüm | Telefon alanında ülke kodu örneği yok, numara ülke kodsuz iletiliyor | orta | form denemesi: `wa.me/…?text=…Telefon%3A%200151%202345678` (form-de-gonderildi-390.png) |
| 02-nordlicht-14 | Dönüşüm | (İyileştirme) Masaüstünde WhatsApp yoksa e-posta seçeneği gösterilmiyor | düşük | form yalnız `window.open(wa.me…)` açıyor |
| 02-nordlicht-15 | Strateji | Almanca sayfada Almanya'ya teslim süresi yok, ihracat listesinde Almanya yok | orta | ana sayfa de: "zzgl. internationalen Versands". Ülke listesi: Kanada…Polen, "Deutschland" yok |
| 02-nordlicht-16 | Strateji | (İyileştirme) Yaklaşık fiyat göstergesi yok | düşük | ana sayfa ve ürün sayfaları de/en: hiç fiyat bilgisi yok |
| 02-nordlicht-17 | İçerik | Kullanılmış havlunun da geri dönüştürülebilir olduğu iddiası Alman okur için inandırıcı değil | orta | ana sayfa de: "Sowohl die Verpackung als auch das Tuch darin sind recycelbar." en: "…recyclable" |
| 02-nordlicht-18 | İçerik | Aynı ürüne iki ad: "Handtuchwärmer BM41" ve "Tuchwärmer BM41" | düşük | ana sayfa de: ürün kartı ve alt menü (home-de-1280-parca4.jpg) |
| 02-nordlicht-19 | İçerik | Açılış cümlesi çok genel: "Gesunde, hygienische Lösungen." / "Healthy, hygienic solutions." | düşük | ana sayfa de/en açılış paragrafı |
| 02-nordlicht-20 | Performans | Ana sayfa LCP 3,1 sn (telefon). Google Fonts sayfayı ~0,75 sn bekletiyor | orta | lh-home: LCP 3,1 sn, render-blocking "fonts.googleapis.com…Blinker" ~780 ms |
| 02-nordlicht-21 | Performans | Görseller gösterildiklerinden büyük, ~397 KB fazlalık. HTML'e gömülü 103 KB CSS | düşük | Lighthouse image-delivery: oshibori-otel.webp (62 KB fazla), islak-havlu-kokusu-flambeau.webp (44 KB). ana-sayfa/de/index.html 245 KB |
| 02-nordlicht-22 | Performans | Atölye açılışta 1,3 MB bm12-blank.png yüklüyor, toplam 3,3 MB | düşük | cok-dil/assets/bm12-blank.png 1327 KB |
| 02-nordlicht-23 | Erişilebilirlik | Pantone yıl etiketlerinin kontrastı 3,08:1, olması gereken 4,5:1 | düşük | `.yr-m b` renk #8a949e beyaz zeminde, 13 px (ana sayfa, Pantone bölümü) |
| 02-nordlicht-24 | Erişilebilirlik | Dokunma alanları küçük: "Zur Produktseite →" 19 px, blog yol bağlantıları 16 px | düşük | ölçüm: A "Zur Produktseite →" 152×19 (390 px), A "Startseite" 57×16 |
| 02-nordlicht-25 | Erişilebilirlik | Blog sayfalarında `<main>` bölümü yok | düşük | Lighthouse landmark-one-main: sayfa/de/blog/was-ist-oshibori/ |

---

## Öncelik sırasına göre yapılacaklar

**Hemen (bu hafta)**
1. **02-nordlicht-02:** "Lagern Sie sie, solange Sie möchten" ve diğer 4 dildeki karşılığını düzeltin. Örnek: "Ungeöffnet bis zu 2 Jahre haltbar – jederzeit servierbereit." (Açılmadan 2 yıla kadar dayanır, her an servise hazır.)
2. **02-nordlicht-03:** Rozetteki yazıyı "GRATIS" yapın ya da yazı boyutunu küçültün.
3. **02-nordlicht-04:** "70–80 °C" ve "25×30 cm" gibi ifadelerde sayı ile birimin arasına bölünmeyen boşluk koyun. Büyük "70–80 °C" yazısını tek satırda tutun.
4. **02-nordlicht-13:** Telefon alanına örnek yazın (DE: "+49 …", EN: "+44 …" ya da "inkl. Ländervorwahl").
5. **02-nordlicht-18:** Ürüne her yerde aynı adı verin: "Handtuchwärmer BM41".

**Kurulum sırasında**
6. **02-nordlicht-01:** Her dil yayına çıktıktan sonra ürün ve blog sayfalarının başlıklarını tek tek kontrol edin. Daha güvenlisi: başlık ve açıklamayı sayfa dosyasının içine gömün, eklenti boş kalsa bile sayfanın kendi başlığı olsun.
7. **02-nordlicht-20:** Yazı tiplerini sitenin kendisinden yükleyin (talimattaki OMGF ya da tema seçeneği) ve sayfa açılırken önceden yüklensin (preload). Hedef: LCP 2,5 sn altı.
8. **02-nordlicht-07 / 08:** Almanca paylaşım görseli hazırlayın ("Erfrischungstücher mit Logo"). Her ürün ve blog sayfasına öne çıkan görsel atayın.
9. **02-nordlicht-10:** Product verisine fiyat aralığı ekleyin ya da bu sayfalarda Product yerine yalnız FAQ ve Organization kullanın.

**Bu ay**
10. **02-nordlicht-15:** Almanca sayfaya "Lieferung nach Deutschland: ca. X Tage ab Werk" ekleyin ve ihracat listesine Almanya'yı yazın.
11. **02-nordlicht-05 / 06:** Atölyede "Logo hochladen" butonunu karuselin üstüne alın. Yazı tipi ve logo rengini ana siteyle aynı yapın (atölye ekibine iletilecek).
12. **02-nordlicht-17:** Geri dönüşüm cümlesini yalnız ambalajla sınırlayın: "Monomaterial-Verpackung aus OPP, recycelbar." (Tek malzeme OPP ambalaj, geri dönüştürülebilir.)
13. **02-nordlicht-11:** Ana sayfa başlığını marka ve üretici odaklı yapın (ör. "Feuchttücher & Oshibori mit Logo – Hersteller"). "Erfrischungstücher mit Logo" anahtar kelimesini ürün sayfasına bırakın.
14. **02-nordlicht-09:** LinkedIn şirket sayfası açın, alt bilgiye ve sameAs'e ekleyin.
15. **02-nordlicht-12:** Bloga yeni yazı eklemek sıklaşırsa yazıları "post" yapısına taşıyın.

**Sonra (küçük iyileştirmeler)**
16. 02-nordlicht-23, 24, 25: kontrastı koyulaştırın, dokunma alanlarını en az 24 px yapın, bloglara `<main>` ekleyin.
17. 02-nordlicht-21, 22: görselleri ekranda gösterildikleri boyutta verin, atölyedeki 1,3 MB'lık PNG'yi WebP yapın.
18. 02-nordlicht-19: açılış cümlesini somut bir faydayla değiştirin (ör. "Einzeln verpackt, mit Ihrem Logo – Entwurf in 2 Stunden.").
19. 02-nordlicht-14, 16: e-posta yedeği ve yaklaşık fiyat göstergesi isteğe bağlı iyileştirmeler.

---

## Firma yönetiminin notu

Departmanların hepsi aynı sonuca vardı: site teknik olarak iyi kurulmuş, kalan işler küçük ve kolay. En büyük risk, kurulum sırasında sayfa başlıklarının ve paylaşım görsellerinin eksik kalması (01, 07, 08). En hızlı kazanç ise beş dildeki çelişkili saklama cümlesini ve telefonda bölünen sayıları düzeltmek (02, 04). Almanca pazar için en değerli ekleme, Almanya'ya teslim süresinin yazılması (15).
