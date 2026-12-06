# Toplantı 2. tur: Firma 5 tutum raporu

**Firma 5 (UX araştırma, CRO ve metin yazarlığı) · 6 Aralık 2026**

Bu turda firma1–4 raporlarının tamamını okudum. Tartışmalı iddiaların bir kısmını teslim paketinde yeniden kontrol ettim. Hiçbir dosya değiştirilmedi, git komutu çalıştırılmadı.

Bu turda yeniden yapılan kontroller:

| Kontrol | Sonuç |
|---|---|
| AR ana sayfa, `<html dir="rtl">` kabuğuyla (390 px) | `scrollWidth` = **10.389 px**. Tuzak alan (`left:-9999px`) etkisizleştirilince 428 px. Yani tuzak alan dışında yaklaşık 38 px'lik bir taşma daha kalıyor; kaynağı **doğrulanmadı**. |
| Fotoğraf lisansı | `calisma/acilis/otel-dil/tum-adaylar-kaynaklar.txt` CC BY / BY-SA Flickr kaynaklarını listeliyor. `calisma/NOTLAR.md` satır 305: "fotoğrafçı adları sitede gösterilmeyecek; lisans sorumluluğunu kullanıcı üstlendi". |
| Logo izinleri | NOTLAR.md'de yazılı izin kaydı yalnızca Avrupa Parlamentosu için var (yaklaşık satır 249). |
| Telefon numarası geçen dosya | Teslim edilecek 231 HTML'in **77**'sinde geçiyor (11 ana sayfa + 66 ürün sayfası, blogda hiç yok). Bölüm dosyaları dahil tüm `teslim/` klasöründe 142. |
| İhracat listesi | TR ana sayfada "İran" var. |
| Ürün sayfalarında `gtag` olay çağrısı | 0 |
| Oshibori ürün sayfaları | 11 dilde `<div>` açılış 59, kapanış 58 (F4-25 doğru) |
| Oshibori TR blog şeması | `inLanguage: "ja"` (iki kez) |
| ES ana sayfa başlığı | Islak mendil ürün sayfasıyla aynı: "Toallitas húmedas personalizadas con logo \| HijyenLab" (F4-12 doğru) |
| Eski `hijyenlab-urunler-bolumu.html` | "Yakından tanıyın" bağlantısı 0, eski görsel yolu 17 kez (F4-28 doğru) |

---

## 1. Diğer firmaların bulgularına tutumum

Kısaltmalar:
- **K** = KATILIYORUM
- **KS** = KISMEN
- **KM** = KATILMIYORUM
- "(dğr.)" = bu turda kendim yeniden doğruladım
- "doğrulanmadı" = kanıt makul görünüyor ama kendim kontrol etmedim

### 1.1 Firma 1

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F1-01 | K | Benim F5-01 ile aynı: Atölye "DENEME" sürümü, talep kaydetmiyor. |
| F1-02 | K | (dğr.) `dir="rtl"` kabuğunda 10.389 px. İlk turda bunu kaçırdım, çünkü AR dosyasını rtl kabuğu olmadan test etmiştim. Kritik olduğu doğru. Ek olarak, tuzak alan düzeltilince de yaklaşık 38 px taşma kalıyor; ayrıca bakılmalı. |
| F1-03 | K | Islak mendil kozmetik ürün (AB 1223/2009); CE işareti bu ürün grubuna uygulanmaz. "CE · Avrupa uygunluk işareti" yanıltıcı. Benim raporumda yoktu. |
| F1-04 | K | (dğr.) Yazılı izin kaydı yalnızca AB Parlamentosu için var. Referans listesi dillere göre değişiyor (TR'de Rixos, EN'de Hilton; benim F5-04). Önemi "Kritik"e yükseltilmeli. |
| F1-05 | KS | "Türkiye'nin en iyi…" kanıtsız, bunda hemfikiriz; NOTLAR.md satır 230'da da değiştirileceği yazıyor. Ama F1 "En iyilerin tercihi" sloganını savunulabilir buluyor; bence bu da logo duvarıyla birleşince örtük bir üstünlük ve referans iddiasına dönüşüyor. |
| F1-06 | K | Benim F5-16 ile aynı. Kişisel github.io hesabı hem süreklilik hem güven riski. |
| F1-07 | K | Benim F5-23 ile aynı. Impressum eksikliğini ben yazmamıştım, eklenmeli. |
| F1-08 | K | Benim F5-11 ile aynı: "kendi tesisimiz" deniyor, ama tek adres Levent'teki ofis. |
| F1-09 | K | Benim F5-02 ile aynı: buton "Sizi arayalım" diyor, yalnızca WhatsApp açıyor. |
| F1-10 | K | Canlı sitede canonical hatası var, çözüm webmasterın elle yapacağı adıma bırakılmış. F2-01 ile aynı. |
| F1-11 | K | Benim F5-30 ile aynı (iki talimat birbiriyle çelişiyor). |
| F1-12 | K | Benim F5-31/F5-33 ile örtüşüyor. |
| F1-13 | K | (dğr.) `blog/02-oshibori-nedir.html` içinde `inLanguage: "ja"` iki kez geçiyor. |
| F1-14 | K | Benim F5-21 ile aynı (blog şemasında tarih yok). |
| F1-15 | K | Organization şeması başlık kodundan ve şema dosyasından ayrı ayrı geliyor. |
| F1-16 | K | Benim F5-05 ile aynı. Güvenlik uyarısı eksikliği de doğru. |
| F1-17 | K | Benim F5-08 ile aynı ("fiyat adede göre değişmez", hesap varsayımı). |
| F1-18 | K | Benim F5-06'daki "her ülkeye" iddiasıyla örtüşüyor. |
| F1-19 | K | Arapça hitap tutarsızlığı: anadil kontrolü gerekir (doğrulanmadı). |
| F1-20 | K | E-posta kırılması ve sıkışık satır aralığı ekran görüntüsünde görülüyor (doğrulanmadı). Düşük-orta önem uygun. |
| F1-21 | K | Benim F5-10 ile aynı (telefonda ilk ekran kalabalık). |
| F1-22 | K | Benim F5-18'deki kontrast notuyla örtüşüyor. |
| F1-23 | K | Benim F5-24 ile aynı (ürün sayfalarında lazy-load yok). |
| F1-24 | K | Benim F5-28 ile aynı (92 KB satır içi CSS). |
| F1-25 | K | Uzaktan Google Fonts (Münih mahkemesi 2022). AB pazarı için yerel barındırma gerekli. |
| F1-26 | K | Benim F5-20 ile aynı (uzun başlıklar). |
| F1-27 | K | Benim F5-25/F5-26 ile aynı. Ölçümler örtüşüyor (bkz. bölüm 4). |
| F1-28 | K | Consent Mode gelişmiş modda; metin "izin vermeden veri gönderilmez" diye kesin konuşuyor. Bu, metinle davranış arasında bir uyumsuzluk. |
| F1-29 | KS | Sonuç doğru: SSS zengin sonucu beklenmemeli. Ama gerekçe eski: Ağustos 2023 kısıtını gösteriyor. Google'ın belge değişiklik kaydına göre SSS zengin sonucu 7 Mayıs 2026'dan beri hiçbir sitede gösterilmiyor (benim F5-21). |
| F1-30 | K | `llms.txt`'deki 80°C ile sitenin geri kalanındaki 70–80°C çelişiyor. |
| F1-31 | K | Origin/Referer yoksa kaynak kontrolü atlanıyor. F4-22 ile aynı. |
| F1-32 | K | 650 KB video otomatik oynuyor. F3-26 ve F4-06 ile aynı. |
| F1-33 | K | Benim F5-18 ile aynı (emoji ikonlar). |
| F1-34 | KS | Ölçünün RTL'de "30×25" okunması Arap okur için doğal da olabilir. Hata sayılmadan önce anadil kontrolü yapılmalı (doğrulanmadı). |
| F1-35 | K | Görsel dosya adları bütün dillerde Türkçe. Etkisi düşük; düşük önem uygun. |
| F1-36 | K | Dillere göre karışık bölüm kimlikleri bakım zorluğu yaratıyor. Düşük önem. |
| F1-37 | K | Sayfada olmayan bir çapaya bağlantı var; çerez ayarlarına geri dönüş yolu kırık. Bunu Düşük değil Orta bulurum, çünkü izni geri çekme yolu yasal bir gereklilik. |
| F1-38 | K | Üç blog yazısında görsel yok. |
| F1-39 | K | F3-03 bunu kanıtla ağırlaştırıyor (CC BY atıf yok). Bence önemi Düşük değil **Kritik**. |
| F1-40 | K | F4-38'deki "Sağlıklı, hijyenik çözümler" tespitiyle aynı. Benim F5-09 ile de örtüşüyor. |
| F1-41 | K | Benim F5-13 ile aynı ("İyi haber" kalıbı). |
| F1-42 | K | Benim F5-12 ile aynı (sayfalar arası tekrar eden cümleler). |
| F1-43 | K | Benim F5-11 ile aynı (E-E-A-T zayıf). |
| F1-44 | KS | Yükün yüksek olduğu doğru. Ama 27–30 saat iyimser: deneme ve kontrol, WPML eşleştirme ve hata düzeltme süresi eksik (bkz. bölüm 4). |
| F1-45 | K | Benim F5-32 ile aynı (kurulum hata riskleri). |
| F1-46 | KS | Sorunun tespiti doğru. Ama "telefon numarası 140 dosyada" sayısı teslim edilmeyen bölüm dosyalarını da sayıyor. Teslim edilecek sayfalarda doğru sayı **77** (dğr.). |

### 1.2 Firma 2

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F2-01 | K | F1-10 ile aynı (canonical). |
| F2-02 | K | x-default'ta talimat ile canlı ayar farklı. F4-16 ile aynı. |
| F2-03 | K | 220 alt sayfanın hreflang bağlantısı elle WPML eşleştirmesine bağlı. Kurulum riski yüksek. |
| F2-04 | K | Benim F5-09 ile aynı (H1 zayıf slogan). |
| F2-05 | KS | Yön doğru: pazarın arama diliyle uyum kontrol edilmeli. Ama önerilen kelimeler anadil görüşüne dayanıyor ve arama hacmi verisi gösterilmemiş (doğrulanmadı). Karar vermeden önce anahtar kelime aracıyla doğrulanmalı. |
| F2-06 | KS | DE "Handtuchwärmer" gibi adların banyo radyatörüyle karışabileceği makul. Ama arama sonucu (SERP) kanıtı yok (doğrulanmadı). |
| F2-07 | KS | Product şeması ve tarih eksikliğinde hemfikiriz. SSS kısmının gerekçesi ise eski (bkz. F1-29). Ayrıca fiyatsız Product şeması ürün zengin sonucu üretmeyebilir; bunu "fırsat" olarak değil "isteğe bağlı" olarak görüyorum. |
| F2-08 | K | F1-15 ile aynı. |
| F2-09 | K | Başlıklar iki yerde kayıtlı (kaynak dosya ve başlık kodu); bu bakım riski. Uzun başlık kısmı benim F5-20 ile aynı. |
| F2-10 | K | Dil önerisi şeridi kullanıcıyı alt sayfadan ana sayfaya düşürüyor; bu bir UX kaybı. |
| F2-11 | K | AR blog adresleri İngilizce. Blog konuları 11 pazarda aynı; bu benim AI ve içerik değerlendirmemle örtüşüyor. |
| F2-12 | K | Benim F5-04 ile aynı (referans iddiası dillere göre çelişiyor). |
| F2-13 | K | Benim F5-06 ile aynı. AB 2024/825 yeşil iddia direktifi açısından risk var. |
| F2-14 | K | F1-03 ile aynı (CE). |
| F2-15 | K | Benim F5-04 ile aynı (üstünlük iddiası). |
| F2-16 | K | (dğr.) TR ana sayfa ihracat listesinde "İran" var. AB ve ABD alıcısı için itibar riski, yaptırım bakımından da hukuki kontrol gerekli. |
| F2-17 | K | Benim F5-05 ile aynı (mikrodalga). |
| F2-18 | K | Benim F5-23 ve F1-07 ile aynı. |
| F2-19 | K | Genel değerlendirme makul. Küçük doğallık örnekleri anadil görüşü (doğrulanmadı). |
| F2-20 | K | F4'ün güçlü yönler bölümünde de doğrulandı. Belgenin kendisi doğrulanmadı uyarısı yerinde. |
| F2-21 | K | Benim F5-16 ile aynı (github.io). |
| F2-22 | K | Referans logolarının alt metinleri dillere göre değişmiyor. Düşük önem. |
| F2-23 | K | TR tasarım adımlarında İngilizce ifadeli görsel kullanılmış. Düşük önem. |
| F2-24 | K | F1-02 ile aynı (dğr.). |
| F2-25 | K | F3-14 ve F4-27 ile aynı. Blinker yalnızca Latin harflerini destekliyor. |
| F2-26 | K | "En üste çık" düğmesi satış düğmesine biniyor; ekran görüntüsü makul (doğrulanmadı). |
| F2-27 | K | Benim F5-10 ile aynı. |
| F2-28 | K | Çerez altyapısı ikiye bölünmüş. F3-22 ile aynı. Analytics'in çift sayım riski ölçüm güvenilirliği için önemli. |
| F2-29 | K | F1-28 ile aynı. |
| F2-30 | K | F1-25 ile aynı (uzaktan Google Fonts). |
| F2-31 | K | F1-31 ve F4-22 ile aynı. |
| F2-32 | KS | Temanın RTL desteğine bağımlılık doğru tespit. Ama asıl kırılma tuzak alandan kaynaklanıyor (F2-24). Rtl kabuğunda düzen doğru aynalanıyor; bu yüzden ben kendi F5-19'umu geri çekiyorum. |
| F2-33 | K | Benim F5-25 ile aynı (ana sayfa çok uzun). |
| F2-34 | K | Benim F5-26 ile aynı. "Uzunluk tek başına sorun değil" ayrımı doğru. |
| F2-35 | KS | Ölçüm yöntemi (yerel sunucu + Moto G4) benimkinden gerçekçi. Ama WP teması, GTM ve fontlar dahil değil. F4'ün 4,1–4,5 s ölçümü gerçeğe daha yakın (bkz. bölüm 4). |
| F2-36 | K | 37–47 saat, bence uzlaşma aralığına en yakın tahmin. |

### 1.3 Firma 3

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F3-01 | K | F1-02 ile aynı (dğr.). |
| F3-02 | K | Benim F5-01 ile aynı. |
| F3-03 | K | (dğr.) NOTLAR.md satır 305 ve kaynak listesi bunu kanıtlıyor. CC BY lisansı atıf zorunluluğu getirir; "sorumluluğu kullanıcı üstlendi" notu yasal sorunu çözmüyor. Kritik. İlk turda kaçırdım. |
| F3-04 | K | F1-04 ile aynı. Gerçek otel sahneleri ilişki ima ediyor; marka hukuku riski kritik. |
| F3-05 | K | Benim F5-11 ile aynı. |
| F3-06 | K | 9 dil İngilizce paylaşım görseli alıyor, alt sayfaların OG görseli yok. Benim raporumda yoktu; paylaşımla gelen trafik için önemli. |
| F3-07 | K | Paylaşım görseli logolu paketi göstermiyor. Orta-yüksek önem. |
| F3-08 | K | F2-15 ile aynı. |
| F3-09 | K | Benim F5-06 ile aynı ("her ülkeye"). |
| F3-10 | K | F2-21 ile aynı. |
| F3-11 | K | F1-13 ile aynı (dğr.). Ama "Yüksek" fazla; tek sayfayı etkiliyor, bence Orta. |
| F3-12 | K | (dğr.) Ürün sayfalarında `gtag` olay çağrısı 0. CRO açısından önemli: dönüşüm ölçülemezse iyileştirme de yapılamaz. |
| F3-13 | KS | Kontrast sorunu var. Ama bence önem Orta: etkilenen öğeler pasif sekmeler, ana çağrı değil. |
| F3-14 | K | F2-25 ile aynı. |
| F3-15 | KS | F2-07 ile aynı (SSS gerekçesi eski). |
| F3-16 | K | Benim F5-11/F5-21 ile aynı. |
| F3-17 | K | Benim F5-05 ile aynı. |
| F3-18 | K | Benim F5-06/F5-14 ile aynı (doğrulanması gereken ürün iddiaları). |
| F3-19 | K | F1-30'daki 70–80°C çelişkisiyle örtüşüyor. |
| F3-20 | K | Benim F5-09 ile aynı. |
| F3-21 | KS | Öznel bir estetik yargı; ölçülebilir kanıtı yok. Ama F3-03'teki lisans sorunu nedeniyle bu fotoğraflar zaten değişmeli; konu böylece kendiliğinden çözülür. |
| F3-22 | K | F2-28 ile aynı. |
| F3-23 | K | F4-13 ile aynı sayılar (26 başlık 60 karakteri aşıyor). |
| F3-24 | K | Bir H1 çakışma riski var (temanın başlığı ile içerik H1'i). Tema yüklü olmadan doğrulanmadı. |
| F3-25 | K | Oshibori yazısı 516 kelime, okuma süresi "4 dakika" yazıyor. Bu, dakikada yaklaşık 130 kelimeye denk geliyor; olağan 200–230 hızına göre şişirilmiş. |
| F3-26 | K | F1-32 ile aynı. |
| F3-27 | K | Sosyal kampanyalar için iniş sayfası yok; CRO açısından yerinde bir öneri. Önemi Orta-düşük. |
| F3-28 | K | Benim F5-12/F5-13 ile örtüşüyor (Türkçe sloganlar birebir taşınmış). |
| F3-29 | K | Benim F5-30/F5-33 ile aynı. |
| F3-30 | K | F2-11 ile aynı. |
| F3-31 | K | F4-31 ile aynı (küçük dokunma hedefleri). |
| F3-32 | K | Pantone 2027 ve "Yeni" etiketi bakım isteyecek. Düşük önem. |
| F3-33 | K | F1-15 ile aynı. |
| F3-34 | K | Benim F5-12/F5-25 ile aynı. |
| F3-35 | K | Benim F5-25 ile aynı. |
| F3-36 | K | Benim F5-28 ile aynı. |
| F3-37 | K | 35–50 saat makul (bkz. bölüm 4). |
| F3-38 | K | Benim F5-31 ile aynı. |

### 1.4 Firma 4

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F4-01 | K | F1-02 ile aynı (dğr.). |
| F4-02 | K | Benim F5-01 ile aynı. |
| F4-03 | K | F2-21 ile aynı. |
| F4-04 | K | Ben CLS'yi aralıklı olarak 0,16–0,20 ölçtüm. F4'ün WP benzeri kabukta tutarlı 0,18–0,26 ölçümü daha güvenilir. Benim F5-27'yi Yüksek önem derecesine çıkarıyorum. |
| F4-05 | K | Bulunan değerler arasında en gerçekçi ölçüm bu (bkz. bölüm 4). Tema yükü hariç olduğu için gerçek değer daha da yüksek olabilir. |
| F4-06 | K | F1-32 ile aynı. Durdurma düğmesi olmaması WCAG 2.2.2 açısından ek bir sorun. |
| F4-07 | K | F1-22 ile aynı. |
| F4-08 | K | Gizlilik diyaloğunun erişilebilir adı "Kapat". Ekran okuyucu için yanlış ad. |
| F4-09 | K | Benim F5-21 ile aynı. |
| F4-10 | KS | F1-29 ile aynı (SSS gerekçesi eski). |
| F4-11 | K | F1-15 ile aynı. Üçüncü kaynak (Yoast) da eklenince risk daha net. |
| F4-12 | K | (dğr.) ES ana sayfa ile ıslak mendil sayfasının başlığı birebir aynı. Yamyamlık (cannibalization) riski. |
| F4-13 | K | F3-23 ile aynı. |
| F4-14 | K | F2-11 ile aynı. |
| F4-15 | K | Soft-404 ve llms.txt'teki bozuk bağlantı. Canlı site için doğrulanmadı (benim tarafımdan). |
| F4-16 | K | F2-02 ile aynı. |
| F4-17 | K | F2-15 ile aynı. |
| F4-18 | K | F1-03 ile aynı. |
| F4-19 | K | F2-13 ile aynı. |
| F4-20 | K | Benim F5-05 ile aynı. |
| F4-21 | K | Benim F5-06 ile aynı. |
| F4-22 | K | F1-31 ile aynı. Vekil sunucu arkasında IP'ye dayalı sınır tespiti ayrıca doğru. |
| F4-23 | K | F1-25 ile aynı. Yazı tipinin iki kez gelmesi benim F5-17 ile ilişkili. |
| F4-24 | K | F1-28 ile aynı (izinden önce çerezsiz ölçüm isteği). |
| F4-25 | K | (dğr.) 11 dilde `<div>` açılış 59, kapanış 58. |
| F4-26 | K | İletişim formunda iç içe yinelenen kapsayıcı. Düşük önem. |
| F4-27 | K | F2-25 ile aynı. |
| F4-28 | K | (dğr.) Benim F5-30 ile aynı. Eski bölüm dosyasında "yakından tanıyın" bağlantısı 0. |
| F4-29 | K | Benim F5-24 ile aynı. |
| F4-30 | KS | Tespit doğru, ama F4 önemi "düşük" vermiş. Paket maketlerinde başka markaların ve kamu kurumlarının logolarını kullanmak bence Yüksek, çünkü yalnızca AB Parlamentosu izni belgeli. |
| F4-31 | K | F3-31 ile aynı. |
| F4-32 | K | F3-15'in BreadcrumbList kısmıyla aynı. |
| F4-33 | K | Kurum şeması ve llms.txt yalnızca TR pazarının verisini veriyor; ihracat pazarı için eksik. |
| F4-34 | K | Benim F5-25 ile aynı. |
| F4-35 | K | Benim F5-24, F5-28 ve F5-29 ile örtüşüyor. |
| F4-36 | KS | "Aynı gün" şartının gerçekçi olmadığında hemfikiriz. Ama 45–60 saat üst sınıra yakın; CSV veya WP-CLI ile toplu kurulum yapılırsa süre düşer (bkz. bölüm 4). |
| F4-37 | K | Benim F5-31 ile aynı. Tek kaynaktan derleme önerisini destekliyorum. |
| F4-38 | K | Benim F5-13 ile aynı. İngilizce metinlerde kısaltma yok tespiti (151'e 2) değerli; benim raporumda yoktu. |
| F4-39 | K | Benim F5-11 ile aynı. |

---

## 2. Kendi bulgularımdaki değişiklikler

| Bulgu | Değişiklik | Neden |
|---|---|---|
| **F5-34 (yeni)** | **Eklendi, Kritik.** AR ana sayfa telefonda 10.389 px yana taşıyor. | İlk testi rtl kabuğu olmadan yaptığım için kaçırdım; F1/F2/F3/F4 haklı. Tuzak alan düzeltildikten sonra kalan yaklaşık 38 px taşma da ayrıca incelenmeli. |
| **F5-35 (yeni)** | **Eklendi, Kritik.** CC BY / BY-SA fotoğraflarda fotoğrafçı adı ve lisans gösterilmiyor. | F3-03 ve NOTLAR.md satır 305 ile kanıtlandı. |
| **F5-36 (yeni)** | **Eklendi, Yüksek.** Islak mendil için "CE" iddiası; ihracat listesinde İran. | F1-03, F2-14, F2-16. İran'ı kendim doğruladım. |
| **F5-37 (yeni)** | **Eklendi, Yüksek.** Ürün ve blog sayfalarında dönüşüm olayı ölçülmüyor. | F3-12, `gtag` 0 olarak doğrulandı. |
| F5-04 | Yüksek → **Kritik** | Logo izni yalnızca AB Parlamentosu için belgeli. Gerçek otel sahneleri ilişki ima ediyor (F3-04). |
| F5-27 | Orta → **Yüksek** | F4'ün masaüstünde tutarlı ölçtüğü CLS 0,18–0,26. |
| F5-19 | **Geri çekildi** | "AR açılış aynalanmıyor" tespiti, rtl kabuğu olmadan test etmemden kaynaklanan bir yanılgıydı. |
| F5-25 / Hız bölümü | **Düzeltildi** | Benim 1,2–1,4 s LCP ölçümüm `file://` üzerinden yapıldı; HTML kısıtlanmadığı için iyimser. Gerçekçi değer için F4'ün ölçümünü kabul ediyorum. |
| F5-21 | Korundu | SSS zengin sonucunun Mayıs 2026'da tamamen kaldırıldığı bilgisi diğer firmaların 2023 gerekçesinden daha güncel. Ortak metne bu tarih yazılmalı. |
| F5-31 | Korundu, sayı netleştirildi | Teslim edilecek sayfalarda 77 dosya, 246 geçiş. |

---

## 3. Ortak öncelik listesi önerisi (ilk 15)

| # | Konu | İlgili bulgular | Neden bu sırada |
|---|---|---|---|
| 1 | AR sayfasındaki tuzak alan taşması (`left:-9999px` yerine `clip` yöntemi) ve kalan yaklaşık 38 px | F1-02, F2-24, F3-01, F4-01, F5-34 | Bir dil pazarı telefonda tamamen kullanılamıyor. Düzeltmesi tek satır. |
| 2 | Atölye deneme sürümü: talep kaydı olmadan yayına alınmamalı; ana çağrı forma yönlendirilmeli | F1-01, F3-02, F4-02, F5-01 | Ana satış yolu talep kaybediyor. |
| 3 | Tek ve güncel talimat; eski bölüm dosyaları paketten çıkarılmalı | F1-11, F3-29, F4-28, F5-30 | Yanlış dosyanın kurulması diğer her düzeltmeyi boşa çıkarır. |
| 4 | Fotoğraf lisansı: CC BY atıfı eklenmeli ya da fotoğraflar lisanslı veya kendi çekimimizle değiştirilmeli | F3-03, F1-39, F5-35 | Hukuki risk; düzeltmesi kolay. |
| 5 | Marka ve kamu kurumu logoları: yazılı izin alınmalı ya da kaldırılmalı; referans listesi dillere göre tutarlı olmalı | F1-04, F2-12, F3-04, F4-30, F5-04 | Marka hukuku ve güven riski. |
| 6 | Canlı sitede canonical, hreflang ve x-default ayarı; ES başlık çakışması | F1-10, F2-01, F2-02, F2-03, F4-12, F4-16 | 10 dilin dizine girmesi buna bağlı. |
| 7 | Uyum ve iddia temizliği: CE, "geri dönüştürülebilir", "en iyi", "her ülkeye", İran | F1-03, F1-05, F2-13–16, F3-08, F3-09, F4-17–19, F5-06 | AB'de tüketici ve kozmetik mevzuatı riski. |
| 8 | Form önce e-posta göndermeli (sunucu tarafı kurulu olmalı), WhatsApp ikinci seçenek olmalı; buton metni davranışla uyumlu olmalı | F1-09, F5-02, F1-31, F4-22 | Talep kaybı ve kullanıcının güveni. |
| 9 | Görseller ve Atölye github.io'dan kendi alan adına taşınmalı | F1-06, F2-21, F3-10, F4-03, F5-16 | Süreklilik, SEO ve güven. |
| 10 | Hız ve CLS: açılış alanı için sabit yükseklik, ortak CSS'nin tek dosyaya alınması, ürün sayfalarında lazy-load | F4-04, F4-05, F1-23, F1-24, F5-27, F5-28 | Core Web Vitals değerleri sınırda veya kötü. |
| 11 | AB hukuku: GDPR metni, Impressum, yerel fontlar, Consent Mode ayarı ve tek çerez altyapısı | F1-07, F1-25, F1-28, F2-18, F2-28, F2-29, F4-23, F4-24 | AB pazarına açılmadan önce zorunlu. |
| 12 | E-E-A-T: yazar, tarih, fabrika fotoğrafı, belge numaraları, vaka çalışmaları | F1-08, F1-14, F1-43, F3-05, F3-16, F4-09, F4-39, F5-11 | Sıralama ve güven için asıl eksik. |
| 13 | Mikrodalga talimatı ve güvenlik notu; 70–80°C tutarlılığı | F1-16, F2-17, F3-17, F4-20, F1-30, F5-05 | Güvenlik ve sorumluluk riski. |
| 14 | Kurulum CSV veya WP-CLI ile toplu yapılmalı; yayına aşamalı geçilmeli (önce alt sayfalar ve kontrol listesi) | F1-44, F2-36, F3-37, F4-36, F5-32 | Hata riski ve süre düşer. |
| 15 | Tek kaynak: ortak veri için kısa kodlar, tek CSS, blog WordPress yazısı olarak; ayrıca dönüşüm ölçümü, ana sayfanın kısaltılması, `inLanguage: ja` düzeltmesi | F1-12, F1-46, F3-12, F3-38, F4-37, F2-33, F3-35, F1-13, F5-25, F5-31 | Bakım yükü ve ölçülebilirlik. |

---

## 4. Firmalar arasında farklı çıkan sayılar

| Konu | Firmaların değerleri | Daha doğru değer ve neden |
|---|---|---|
| **Telefonda LCP** | F1: 1,26 s (`file://`). F5: 1,2–1,4 s (`file://`). F3: 1,5–2,0 s (yerel sunucu). F2: 2,75–3,0 s (yerel sunucu, Moto G4). **F4: 4,1–4,5 s** (WP benzeri kabuk, başlık kodu, GTM 193 KB, fontlar). | **F4'ün değeri en gerçekçi.** HTML'i ağ üzerinden kısıtlı hızla indiriyor ve üçüncü taraf yükünü dahil ediyor. F1, F3 ve benim ölçümüm HTML'i kısıtlamadığı için iyimser. Tema (The7) ve Elementor yükü hiçbir ölçümde yok; canlı değer 4,5 s'nin de üzerinde olabilir. Kesin değer ancak canlı kurulumdan sonra PageSpeed/CrUX ile ölçülebilir. |
| **Masaüstü CLS** | F5: aralıklı 0,16–0,20. **F4: tutarlı 0,18–0,26.** | **F4.** Gerçek kabuk ve fontlarla tekrarlı ölçüm yapmış. Bulgunun "aralıklı" değil gerçek olduğunu kabul ediyorum. |
| **Kurulum süresi** | F1: 27–30 sa. F5: 30–40 sa. F3: 35–50 sa. F2: 37–47 sa. F4: 45–60 sa. | **Ortak tahmin olarak 35–50 saat.** F1 test, WPML eşleştirme ve hata düzeltme süresini eksik saymış. F4 her sayfayı elle yapıştırma senaryosunu temel almış; toplu kurulumda bu süre kısalır. Önerilen yöntemle (CSV/WP-CLI ve ortak CSS) 25–35 saate inebilir (tahmin, doğrulanmadı). |
| **Telefon numarası geçen dosya** | F1, F2: 140 dosya (421 geçiş). F4, F5: 77 dosya (246 geçiş). | **77.** 140–142 sayısı teslim edilmeyen bölüm dosyalarını da sayıyor. Webmasterın bakım yükü için anlamlı olan 77 dosya (dğr.). |
| **TR ana sayfa uzunluğu** | Masaüstü 14,0–14,1 bin px, telefon 18,0–18,5 bin px; telefonda 21–24 ekran boyu. Kelime sayısı firmalara göre farklı. | **Piksel değerlerinde fark yok**, bütün firmalar aynı aralıkta. Kelime farkı sayım yönteminden geliyor: KVKK penceresinin dahil olup olmaması, `innerText` ile `textContent` farkı. Ortak metinde görünür metin (`innerText`, KVKK hariç) temel alınmalı; benim ölçümüm 1.522 kelime. |
| **Uzun başlık sayısı** | F3 ve F4: 26 başlık. | Aynı sayı, tutarlı. |

---

## 5. Yapay zekâ metni sonucu

**Diğer dört firmanın ana sonucuna katılıyorum.**
- Google ve Bing, metnin yapay zekâ ile yazılmış olmasını tek başına cezalandırmıyor. Hedef, değer katmadan toplu üretilen içerik ("scaled content abuse").
- HijyenLab'da ceza riski düşük, yapay zekâ izlenimi düşük-orta.

Kaynaklar:
- Google Search Central, 8 Şubat 2023: https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- Google spam politikaları: https://developers.google.com/search/docs/essentials/spam-policies
- Bing yönergelerinin Şubat 2026 güncellemesi yalnızca ikincil kaynaklardan biliniyor (doğrulanmadı).

Ortak metinde düzeltilmesi gereken bir nokta:
- Bazı firmalar SSS zengin sonucu için Ağustos 2023 kısıtını gösteriyor. Güncel durum, Google'ın belge değişiklik kaydına göre 7 Mayıs 2026'dan beri SSS zengin sonucunun hiçbir sitede gösterilmemesi. Bu, yapay zekâ ile ilgili değil, ama aynı bölümde geçtiği için düzeltilmeli.

Asıl risk ceza değil, rakiplerin gerisinde kalmak. Firmaların ortak bulduğu zayıflıklar:
1. "İyi haber" / "The good news" / "Die gute Nachricht" kalıbı ve soruyla açılan tek tip yazı girişleri (F1-41, F4-38, F5-13).
2. Sayfalar arasında tekrar eden cümle blokları (F1-42, F5-12).
3. Yazar, tarih ve fabrika kanıtı yok (F1-43, F3-16, F4-39, F5-11).
4. Doğrulanmamış bilgiler: JAL 1959, "bir dermatoloğa göre", "2 yıl nemli" (F5-07, F5-14, F3-18).
5. Aynı 13 yazı 11 dilde birebir çevrilmiş; pazara özel konu yok (F2-11).
6. İngilizcede kısaltma yok, ton katı (F4-38).

Lehte olan kanıt da güçlü: metinlerde ölçü, gramaj, koli adedi ve palet bilgisi gibi siteye özgü çok veri var (F4-38).

**Yapılması gerekenler:**
1. Her yazıyı bir insan uzman olgu kontrolünden geçirmeli. Doğrulanamayan bilgi (JAL 1959, adı verilmeyen dermatolog) kaldırılmalı ya da kaynak gösterilmeli.
2. Gerçek bir yazar adı ve unvanı, yayın ve güncelleme tarihi eklenmeli; `datePublished` ve `dateModified` şemaya yazılmalı.
3. Her yazıya en az bir sahadan bölüm eklenmeli: fabrika fotoğrafı, müşteri vakası, gerçek sayılar.
4. Kalıp girişler yeniden yazılmalı; tekrar eden blokların her biri tek sayfada kalmalı.
5. Her pazar için 2–3 yerel konu yazılmalı (ör. DE için mevzuat ve ihale, AR için Körfez otel segmenti); 11 dilde birebir kopya yerine bunlar öne çıkarılmalı.
6. Yayından önce anadil editörü okumalı (özellikle EN, DE, AR).
7. Bunların hepsi E-E-A-T yatırımıdır. Önceliği yukarıdaki listede 12. sırada; hukuki ve teknik kritik konulardan sonra.
