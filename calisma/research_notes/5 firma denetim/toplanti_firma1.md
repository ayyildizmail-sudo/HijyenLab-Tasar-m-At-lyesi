# Toplantı Turu: Firma 1'in Tutumu

**Hazırlayan:** Firma 1 (Sanat yönetmeni, UI/UX tasarımcı, Ön yüz geliştirici, Kıdemli metin yazarı, SEO uzmanı)
**Okunan raporlar:** firma2.md (F2-01…F2-36), firma3.md (F3-01…F3-38), firma4.md (F4-01…F4-39), firma5.md (F5-01…F5-33)
**Kural:** Hiçbir teslim dosyası değiştirilmedi ve git komutu çalıştırılmadı. Doğrulamalar salt okuma (grep) ve yerel Playwright ölçümüyle (`file://`) yapıldı. Ölçüm betikleri scratchpad'deki `denetim5/f1/` klasöründe duruyor.

## 0. Bu turda yaptığımız ek doğrulamalar

| Bulgu | Sonuç | Kanıt |
|---|---|---|
| F3-03 (CC BY fotoğraflar) | **Doğrulandı** | `calisma/acilis/otel-dil/tum-adaylar-kaynaklar.txt`: örneğin "ar_1.jpg Hilton Ras Al Khaimah \| greger.ravik \| CC BY 2.0". NOTLAR.md satır 305'te fotoğrafçı adlarının gösterilmeyeceği yazıyor. |
| F3-12 (alt sayfalarda olay izleme yok) | **Doğrulandı** | Ürün ve blog sayfalarında `dataLayer` ya da olay kodu yok (0 geçiş). |
| F3-22 / F2-28 (çerez şeridindeki gizlilik bağlantısı) | **Doğrulandı** | Başlık kodu `ev+'#gizlilik'` adresine, yani ana sayfaya bağlanıyor. Alt sayfalarda "Çerez ayarları" bağlantısı yok. |
| F4-12 (ES başlığı tekrarı) | **Doğrulandı** | ES ana sayfa ve ES ıslak mendil sayfasında başlık aynı: "Toallitas húmedas personalizadas con logo \| HijyenLab". |
| F4-25 (kapanmayan div) | **Doğrulandı** | Oshibori TR sayfasında 59 `<div>` açılıyor, 58'i kapanıyor. Rulo sayfası dengeli. |
| F2-16 (İran ve Rusya) | **Doğrulandı** | EN ülke listesinde ikisi de var. |
| F4-04 (masaüstü CLS) | **Doğrulandı, kök neden bulundu** | Yazı tipi ve başlık kodu olmadan CLS 0. Yalnızca başlık koduyla 0. Yalnızca Blinker yazı tipiyle 0,176–0,267. İkisi birlikte 0,20–0,258. Kayma 220–350 ms arasında, kaynak öğeler `hl-ic`, `hl-cerceve`, `hl-sol`, `hl-ilt`, `hl-guv`. Tetikleyici web yazı tipinin geç yüklenip yerine geçmesi (font swap). F4'ün "yazı tipi engellense de kayma sürüyor" notuyla bizim ölçümümüz çelişiyor. |

## 1. Diğer firmaların bulgularına tutumumuz

### 1.1 Firma 2

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F2-01 canonical | KATILIYORUM | Bizim F1-10 ile aynı. Kritik derecesine katılıyoruz: yabancı ana sayfalar TR'ye canonical verirse dizine girmez. |
| F2-02 x-default yok | KATILIYORUM | WPML'de x-default dili açıkça seçilmeli. F4-16 ile aynı. |
| F2-03 220 WPML bağlantısı | KATILIYORUM | Elle bağlama en büyük hata kaynağı. Ayrıntısı F5-32'de. |
| F2-04 H1'de anahtar kelime yok | KATILIYORUM | Biz kaçırmıştık. F3-20 ve F5-09 da aynı tespiti yapıyor. |
| F2-05 harf çevirisiyle yazılmış anahtar kelimeler | KISMEN | Yön doğru, "feuchte Rolltücher" gibi ifadeler yerel değil. Ancak arama hacmi verisi hiçbir firmada yok (**doğrulanmadı**). Anadil SEO kontrolüyle karar verilmeli. |
| F2-06 "Handtuchwärmer" | KATILIYORUM | Almancada yaygın anlamı banyo havlu radyatörü, yani yanlış ürün aramasına çeker. Önerilecek terimin hacmi doğrulanmadı. |
| F2-07 Product şeması, tarih ve SSS | KATILIYORUM | F1-14 ve F1-29 ile örtüşüyor. |
| F2-08 şema üç kaynaktan | KATILIYORUM | F1-15 ile aynı. EK 15f'deki LocalBusiness ek bir çakışma. |
| F2-09 başlıkların JS ile de yazılması, uzun başlıklar | KATILIYORUM | F1-26 ile aynı. Yoast başlığıyla JS başlığının çelişmesi riski gerçek. |
| F2-10 dil şeridi yalnızca ana sayfalara gidiyor | KISMEN | Tarafımızca ayrıca doğrulanmadı. WPML dil değiştiricisi kurulunca kısmen çözülür. Yine de şerit sayfanın karşılığına gitmeli. |
| F2-11 AR'de İngilizce adres, tüm pazarlara aynı blog planı | KATILIYORUM | F3-30 ve F4-14 de aynı tespiti yapıyor. Önemi orta. |
| F2-12 referanslar dillere göre farklı | KATILIYORUM | Bizim F1-04'teki "Rixos/Hilton" tutarsızlığıyla aynı kök. |
| F2-13 "geri dönüştürülebilir havlu" iddiası (2024/825) | KATILIYORUM | Biz kaçırmıştık. Yeşil iddia direktifi AB dillerinde yaptırım riski taşıyor. Önemi yüksek. |
| F2-14 CE | KATILIYORUM | F1-03 ile aynı. 1223/2009'da kozmetiğe CE işareti yok. |
| F2-15 "en iyi" ve Türkiye odaklı sosyal kanıt | KATILIYORUM | F1-05 ile aynı. EL pazarı için yerel referans eksikliği yerinde bir tespit. |
| F2-16 İhracat listesinde İran ve Rusya | KATILIYORUM | Doğrulandı. Yaptırım ve itibar riski. Listede kalıp kalmayacağı hukuki bir şirket kararı. |
| F2-17 mikrodalga | KATILIYORUM | F1-16 ile aynı. |
| F2-18 GDPR ve Impressum | KATILIYORUM | F1-07 ile aynı. DE için Impressum zorunlu. |
| F2-19 küçük çeviri sorunları | KISMEN | RU "Ваш", IT "cross-lapped" ve DE'de terim dağınıklığı tespitlerine katılıyoruz. Ancak F2'nin "AR'de çoğul hitap tutarlı" görüşüne katılmıyoruz: AR metninde tekil "علامتك" geçiyor (F1-19). |
| F2-20 ISO ve Pantone doğru | KATILIYORUM | Olumlu tespit. Pantone her yıl güncellenmeli (F3-32). |
| F2-21 github.io | KATILIYORUM | F1-06 ile aynı. |
| F2-22 referans logolarında aynı alt metin | KATILIYORUM | Erişilebilirlik ve görsel SEO kaybı. |
| F2-23 TR görselde İngilizce "Refreshing towel" yazısı | KISMEN | Görseli tarafımızca açıp doğrulamadık. Doğruysa önemi düşük. |
| F2-24 AR taşması | KATILIYORUM | F1-02 ile aynı. Kritik. |
| F2-25 Kiril, Yunan ve Arap yazı tipi | KATILIYORUM | F3-14 ve F4-27 de aynı. Blinker bu alfabeleri desteklemiyor. |
| F2-26 yukarı çık düğmesi CTA'yı örtüyor | KISMEN | Tarafımızca doğrulanmadı. Telefon ekranında kontrol edilmeli. |
| F2-27 çerez şeridi ve kontrast | KATILIYORUM | F1-22 ile aynı. |
| F2-28 bölünmüş onay, GA'nın çift sayma riski | KATILIYORUM | Gizlilik bağlantısının ana sayfaya gittiği doğrulandı. Çift sayma GTM yapılandırmasına bağlı (**doğrulanmadı**). |
| F2-29 advanced mode ve url_passthrough | KATILIYORUM | F1-28 ile aynı. |
| F2-30 Google Fonts | KATILIYORUM | F1-25 ile aynı. |
| F2-31 PHP'de stripos ile köken atlatma | KATILIYORUM | F1-31'i güçlendiriyor. Köken denetimi tam eşleşmeyle yapılmalı. |
| F2-32 AR'de dir yönü temaya bırakılmış | KATILIYORUM | HTML bileşeninin kendi `dir="rtl"` değeri olmalı. |
| F2-33 ana sayfa uzunluğu | KATILIYORUM | F1-27 ile aynı. 8–9 bölüm önerisi makul. |
| F2-34 blog kısa | KATILIYORUM | F5-26 de aynı tespiti yapıyor. Asıl sorun kelime sayısı değil, deneyim eksikliği. |
| F2-35 LCP 2,75–3,01 sn | KISMEN | Yerel sunucu yöntemi geçerli. Ürün sayfası LCP'si 404'ler yüzünden geçersiz, bunu F2 de kabul ediyor. Ayrıntısı 4. bölümde. |
| F2-36 kurulum 37–47 saat, tekrar eden bilgi sayıları | KATILIYORUM | Süreye katılıyoruz. Geçiş sayıları firmalar arasında farklı çünkü grep kalıbı farklı (telefon için F2 421, F4 246). Sonuç aynı: bakım maliyeti yüksek. |

### 1.2 Firma 3

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F3-01 AR taşması | KATILIYORUM | F1-02 ile aynı. |
| F3-02 Atölye | KATILIYORUM | F1-01 ile aynı. |
| F3-03 CC BY / BY-SA fotoğraflarda atıf yok | KATILIYORUM | Doğrulandı (bkz. 0. bölüm). Lisans ihlali. Bizim F1-39'u yükseltiyoruz. |
| F3-04 marka logolarının ilgisiz otel fotoğraflarına konması, Avrupa Parlamentosu fotoğrafı | KATILIYORUM | Bizim F1-04'ten daha keskin bir tespit. Logo ile fotoğraf eşleşmesi, ilişki varmış izlenimi veriyor. Kritik. |
| F3-05 gerçek ürün ve fabrika fotoğrafı yok | KATILIYORUM | F1-08 ile aynı. |
| F3-06 OG görselleri | KATILIYORUM | Biz kaçırmıştık. 9 dilde İngilizce görsel kullanılması ve alt sayfalarda og etiketi olmaması paylaşım görünümünü bozuyor. |
| F3-07 paylaşım görselinde paketli ürün yok | KATILIYORUM | Sanat yönetmenimizin görüşü de aynı. |
| F3-08 "en iyi" | KATILIYORUM | F1-05 ile aynı. |
| F3-09 "her ülkeye" iddiası ile 25 ülkelik liste | KATILIYORUM | İç tutarsızlık var. "25'ten fazla ülke" denmeli. |
| F3-10 github.io | KATILIYORUM | F1-06 ile aynı. |
| F3-11 `ja` dil kodu | KISMEN | Bulgu doğru, F1-13 ile aynı. Ancak Google sayfa dilini metinden çıkardığı için önemini yüksek değil orta görüyoruz. |
| F3-12 alt sayfalarda olay izleme yok | KATILIYORUM | Doğrulandı. Dönüşüm ölçümü alt sayfalarda kör kalıyor. |
| F3-13 kontrast 2,6–3,4, Pantone grisi 3,08 | KATILIYORUM | F1-22 ile örtüşüyor. |
| F3-14 Blinker'de Kiril, Yunan ve Arap harfi yok | KATILIYORUM | F2-25 ile aynı. |
| F3-15 FAQ, Product ve Breadcrumb şemaları | KATILIYORUM | F1-29 ile aynı. |
| F3-16 yazar yok | KATILIYORUM | F1-14 ile aynı. |
| F3-17 mikrodalga | KATILIYORUM | F1-16 ile aynı. |
| F3-18 "2 yıl", ISO, "3 adet" | KATILIYORUM | F1-17 ile aynı. |
| F3-19 tutarsızlıklar (80°C, UV lamba, "it", "Ayrıca satılır", RU Осибори) | KISMEN | Sıcaklık tutarsızlığı bizim bulgularımızla uyumlu. Diğer kalemleri tek tek doğrulamadık. |
| F3-20 H1 | KATILIYORUM | F2-04 ile aynı. |
| F3-21 sahne fotoğraflarının tonu tutarsız | KATILIYORUM | Sanat yönetmenimizin gözlemiyle aynı. Ortak bir renk düzeltmesi gerekli. |
| F3-22 farklı çerez şeritleri, gizlilik bağlantısı /#gizlilik | KATILIYORUM | Doğrulandı. |
| F3-23 60 karakteri aşan 26 başlık | KATILIYORUM | F1-26 ve F4-13 ile aynı sayı. |
| F3-24 temadan gelen çift H1 riski | KISMEN | Risk gerçek ama temaya bağlı. Kurulumdan sonra kontrol edilmeli (**doğrulanmadı**). |
| F3-25 şişirilmiş okuma süresi | KATILIYORUM | 346 kelime yaklaşık 1,5–2 dakika eder, "4 dakika" değil. |
| F3-26 video | KATILIYORUM | F1-32 ile aynı. |
| F3-27 açılış sayfası yok, sameAs'te LinkedIn yok | KISMEN | LinkedIn hesabı varsa sameAs'e eklenmeli. Ayrı açılış sayfası ihtiyacı reklam planına bağlı, şimdilik zorunlu değil. |
| F3-28 sloganlar birebir çevrilmiş | KATILIYORUM | Metin yazarımızın görüşü de aynı. Pazara uyarlama gerekiyor. |
| F3-29 eski bölüm dosyaları | KATILIYORUM | F1-11 ve F5-30 ile aynı. |
| F3-30 AR adresleri | KATILIYORUM | F2-11 ile aynı. |
| F3-31 küçük dokunma hedefleri | KATILIYORUM | F4-31 ile aynı. |
| F3-32 Pantone'un yıllık bakımı | KATILIYORUM | Bakım yükü kalemi. |
| F3-33 şema tekrarı | KATILIYORUM | F1-15 ile aynı. |
| F3-34 vaatlerin tekrarı | KATILIYORUM | F5-12 ile aynı. |
| F3-35 uzunluk (yüksek) | KISMEN | Tespit doğru. Önemi ise yüksek değil orta, çünkü içerik dolgu değil. Sorun bölüm sırası (F5-25). |
| F3-36 LCP: TR 1.996 ms, AR 1.528 ms | KISMEN | Ölçüm tema ve GTM içermiyor, bu yüzden alt sınır. Ayrıntısı 4. bölümde. |
| F3-37 kurulum 35–50 saat, blog için WP yazısı önerisi | KATILIYORUM | Blogun WordPress yazısı olarak kurulması önerisini destekliyoruz. Tarih ve yazar sorununu da çözer. |
| F3-38 bakım ("70–80°C" 175 dosyada) | KATILIYORUM | Bakım maliyetinin somut kanıtı. |

### 1.3 Firma 4

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F4-01 AR taşması | KATILIYORUM | F1-02 ile aynı. |
| F4-02 Atölyede "DENEME" yazısı (yüksek) | KISMEN | Tespite katılıyoruz. Önemini kritik görüyoruz: TR ana sayfa yayında müşteriye "gerçek sipariş alınmaz" diyor. Diğer 10 dilde WhatsApp'a çevrilmiş olması TR'yi kurtarmıyor. |
| F4-03 github.io, max-age=600 | KATILIYORUM | F1-06 ile aynı. |
| F4-04 masaüstü CLS 0,18–0,26 | KATILIYORUM | Doğrulandı. Kök neden Blinker yazı tipinin yerine geçmesi. Çözüm: `font-display: optional` ya da `size-adjust` ile eşlenmiş yedek yazı tipi, ve yazı tipinin önceden yüklenmesi (preload). |
| F4-05 telefonda LCP 4,1–4,5 sn | KATILIYORUM | Başlık kodu, yazı tipi ve GTM'yi içeren tek ölçüm bu, en gerçekçi değer (4. bölüm). |
| F4-06 duraklatma düğmesi olmayan otomatik video | KATILIYORUM | WCAG 2.2.2 gereği. |
| F4-07 kontrast | KATILIYORUM | #8a949e değeri bizimle aynı. Blog içi bağlantılardaki 1,47:1 değerini ayrıca ölçmedik. |
| F4-08 iletişim kutusunda `aria-label="Kapat"` | KATILIYORUM | Yabancı dillerde Türkçe etiket kalmış. Biz kaçırmıştık. |
| F4-09 143 BlogPosting'de tarih yok | KATILIYORUM | F1-14 ve F1-38 ile aynı. |
| F4-10 FAQ | KATILIYORUM | F1-29 ile aynı. |
| F4-11 üç şema kaynağı | KATILIYORUM | F2-08 ile aynı. |
| F4-12 aynı ES başlığı | KATILIYORUM | Doğrulandı. Ana sayfa ile ürün sayfası birbiriyle yarışıyor (yamyamlaşma). |
| F4-13 26 uzun başlık | KATILIYORUM | F3-23 ile aynı. |
| F4-14 AR adresleri | KATILIYORUM | F2-11 ile aynı. |
| F4-15 soft-404, llms.txt ana zip'te yok | KISMEN | llms.txt'nin ana zip'te olmaması paket karmaşasıyla uyumlu. Canlı sitedeki 301 davranışını, dış istek yapmadığımız için doğrulamadık. |
| F4-16 x-default | KATILIYORUM | F2-02 ile aynı. |
| F4-17 "en iyi" | KATILIYORUM | F1-05 ile aynı. |
| F4-18 CE | KATILIYORUM | F1-03 ile aynı. |
| F4-19 geri dönüşüm | KATILIYORUM | F2-13 ile aynı. |
| F4-20 mikrodalga | KATILIYORUM | F1-16 ile aynı. |
| F4-21 "2 yıl" ve ISO | KATILIYORUM | F1-17 ile aynı. |
| F4-22 PHP | KATILIYORUM | F1-31 ile aynı. |
| F4-23 yazı tiplerinin iki kez yüklenmesi | KATILIYORUM | EK 15c'de de yazıyor. |
| F4-24 onay öncesi istekler | KISMEN | Advanced mode tasarım gereği çerezsiz ping gönderiyor. Teknik tespit doğru. AB için hukuki değerlendirme gerekli, ihlal olduğu kesin değil. |
| F4-25 Oshibori sayfasında kapanmayan div | KATILIYORUM | Doğrulandı (59/58). |
| F4-26 çift hl-form-yeri sarmalayıcısı | KISMEN | Tarafımızca doğrulanmadı. Makul görünüyor. |
| F4-27 Arapça yazı tipi yok | KATILIYORUM | F2-25 ile aynı. |
| F4-28 dağınık paketler, 11 bölüm dosyasının 11'i de tam sayfadan farklı | KATILIYORUM | F1-11 ile aynı. |
| F4-29 büyük görseller, ürün sayfalarında lazy-load yok | KATILIYORUM | F1-23 ile aynı. |
| F4-30 logolar (düşük) | KATILMIYORUM | Tespite değil önemine katılmıyoruz. İzin belgesi olmadan otel ve kurum logolarını kullanmak, özellikle ilgisiz fotoğraflarla birlikte (F3-04), kritik bir marka ve hukuk riski. |
| F4-31 dokunma hedefleri | KATILIYORUM | F3-31 ile aynı. |
| F4-32 BreadcrumbList yok | KATILIYORUM | F3-15 ile aynı. |
| F4-33 llms.txt ve şemada yalnızca TR pazar verisi | KATILIYORUM | F1-30'u genişletiyor. |
| F4-34 uzunluk | KATILIYORUM | Sayım yöntemi KVKK'yı dışarıda bırakıyor. Fark 4. bölümde açıklanıyor. |
| F4-35 hız özeti | KATILIYORUM | |
| F4-36 kurulum 45–60 saat | KISMEN | Sorun giderme ve tema işini sayarsak üst sınır olası. Bir ve iki numaralı öneriler uygulanırsa (tek paket, toplu içe aktarım) süre bunun altına iner. |
| F4-37 bakım | KATILIYORUM | F3-38 ve F5-31 ile aynı. |
| F4-38 yapay zekâ kalıpları | KATILIYORUM | F1-41 ve F1-42 ile aynı. İngilizce metinde neredeyse hiç kısaltma kullanılmaması (151'e 2) iyi bir gözlem. |
| F4-39 E-E-A-T | KATILIYORUM | F1-43 ile aynı. |

### 1.4 Firma 5

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F5-01 Atölye | KATILIYORUM | F1-01 ile aynı. |
| F5-02 form | KATILIYORUM | F1-09 ile aynı. |
| F5-03 yabancı bloglarda var olmayan "Design Studio"ya yönlendirme | KATILIYORUM | Biz kaçırmıştık. EN ana sayfada iframe olmaması bu tespiti destekliyor. Bağlantılar WhatsApp ya da forma çevrilmeli. |
| F5-04 "en iyi" ve markalar | KATILIYORUM | F1-04 ve F1-05 ile aynı. |
| F5-05 mikrodalga, kolonyalı ürün uyarısı | KATILIYORUM | Kolonyalı (alkollü) paketin ısıtılmaması uyarısı önemli bir güvenlik eki. |
| F5-06 "2 yıl", geri dönüşüm, "her ülke" | KATILIYORUM | |
| F5-07 adı verilmeyen uzman ("bir dermatoloğa göre") | KATILIYORUM | Biz kaçırmıştık. E-E-A-T açısından zayıf, ya isim verilmeli ya da cümle çıkarılmalı. |
| F5-08 blog 06'da "açık rakamlarla" denip fiyat verilmemesi | KATILIYORUM | Başlık verdiği sözü tutmuyor. |
| F5-09 H1 | KATILIYORUM | F2-04 ile aynı. |
| F5-10 telefonda ilk ekranda dil şeridi ve çerez kutusu | KATILIYORUM | F1-21 ile aynı. |
| F5-11 E-E-A-T, fabrika yok | KATILIYORUM | F1-08 ve F1-43 ile aynı. |
| F5-12 tekrar eden cümle blokları | KATILIYORUM | F3-34 ile aynı. |
| F5-13 şablon girişler | KATILIYORUM | F1-41 ile aynı. |
| F5-14 JAL 1959 tarihi | KISMEN | Tarihi tarafımızca doğrulamadık. Kaynakta tarih yoksa "1950'lerin sonunda" gibi yumuşatılmalı. |
| F5-15 "Isıtıcıyı sorun", "Kaymayı durdur", "Cafe"/"kafe" | KATILIYORUM | Metin yazarımız da çeviri kokan ifadeleri onaylıyor. |
| F5-16 github.io | KATILIYORUM | F1-06 ile aynı. |
| F5-17 ana sayfa Blinker'i yüklemiyor | KISMEN | Teslim HTML'i Blinker'i kendisi yüklemiyor, bu doğru. Canlı sitede tema yüklüyor (EK 15c), ve bu yükleme masaüstü CLS'nin kaynağı (F4-04). |
| F5-18 zayıf odak halkası, emoji simgeler | KATILIYORUM | Emoji kısmı F1-33 ile aynı. Odak halkasını biz kaçırmıştık. |
| F5-19 AR hero aynalanmamış | KATILMIYORUM | Bizim AR masaüstü ekran görüntümüzde metin sağda, görsel solda; yani aynalanmış. Yalnızca taşma (F1-02) yüzünden yatay kaydırma bozuk görünebilir. |
| F5-20 uzun başlıklar | KATILIYORUM | F1-26 ile aynı. |
| F5-21 FAQ (7 Mayıs 2026'da tamamen kaldırıldığı iddiası) | KISMEN | Öneriye katılıyoruz: SSS zengin sonucu beklenmemeli. Tamamen kaldırılma tarihini tarafımızca doğrulamadık. 2023'ten beri yalnızca yetkili sağlık ve devlet sitelerine gösteriliyordu, bu yüzden pratik sonuç aynı. |
| F5-22 başlıkların JS ile yazılması | KATILIYORUM | F2-09 ile aynı. |
| F5-23 GDPR (düşük) | KATILMIYORUM | Tespite değil önemine katılmıyoruz. DE, FR, IT, ES, EL ve BG sayfalarında GDPR uyumlu gizlilik metni ve Impressum yok. Bu yüksek bir hukuki risk. |
| F5-24 lazy-load | KATILIYORUM | F1-23 ile aynı. |
| F5-25 ana sayfa uzun, sosyal kanıt ve fiyat aracı aşağıda | KATILIYORUM | En iyi gerekçelendirilmiş uzunluk analizi bu. Hero altına logo bandı önerisini destekliyoruz (logo izinleri alındıktan sonra). |
| F5-26 kısa ürün sayfaları | KATILIYORUM | "Satın alma bilgileri" tablosu (koli, palet, raf ömrü, MSDS) B2B alıcı için doğru bir öneri. |
| F5-27 aralıklı CLS, kaynak bulunamadı | KISMEN | Kaymanın kaynağını bulduk: yazı tipi değişimi (0. bölüm). "Aralıklı" görünmesi yazı tipinin önbellekte olup olmamasından kaynaklanıyor. |
| F5-28 satır içi CSS | KATILIYORUM | F1-24 ile aynı. |
| F5-29 dış alan adı, tema yükü | KATILIYORUM | Kalıcı çözüm gelene kadar preconnect eklenmesi iyi bir ara çözüm. |
| F5-30 çelişen talimatlar (kritik) | KATILIYORUM | F1-11 ile aynı. EK talimat izlenirse eski ana sayfa yayına girer. Bu yüzden F1-11'i kritiğe yükseltiyoruz. |
| F5-31 bakım maliyeti | KATILIYORUM | F1-44 ve F1-46 ile aynı. |
| F5-32 yüksek riskli kurulum adımları | KATILIYORUM | Önce alt sayfaları yayınlama ve CSV ile toplu içe aktarım önerilerini destekliyoruz. |
| F5-33 paket yapısı | KATILIYORUM | F4-28 ile aynı. |

## 2. Kendi bulgularımızda yaptığımız değişiklikler

| Bulgu | Değişiklik | Neden |
|---|---|---|
| F1-39 fotoğraf lisansı | "doğrulanmadı" iken **kritik** yapıldı | CC BY ve BY-SA lisansı kaynak dosyada doğrulandı. Atıf gösterilmemesi lisans ihlali (F3-03). |
| F1-04 logolar ve referans tutarsızlığı | Yüksekten **kritiğe** yükseltildi | Logoların ilgisiz otel ve kurum fotoğraflarıyla eşleştirilmesi (F3-04). |
| F1-11 çelişen talimatlar | Yüksekten **kritiğe** yükseltildi | Eski bölüm dosyaları izlenirse eski ana sayfa yayına girer (F5-30, F4-28). |
| F1-24 hız / CLS | **Düzeltildi** | İlk raporda yazdığımız "CLS 0" değeri yazı tipi olmadan ölçülmüştü. Blinker ile masaüstü CLS 0,18–0,27 çıkıyor. Bu yeni bir alt kalem olarak eklendi (önem: orta–yüksek). |
| F1-13 `ja` dil kodu | Değişmedi (orta) | F3'ün "yüksek" derecesine katılmadık. |
| F1-19 AR'de tekil hitap | Korundu | F2'nin "AR tutarlı" görüşüne rağmen metinde "علامتك" var. Anadil editörü son kararı vermeli. |
| F1-29 FAQ | **Metin güncellendi** | Zengin sonuç beklentisi sıfır. Tamamen kaldırılma tarihi doğrulanmadı, ama sonuç değişmiyor. |
| F1-34 AR paket ölçüsünün "30×25" okunması | **Düşüğe indirildi, "doğrulanmadı" olarak işaretlendi** | Başka bir firma teyit etmedi. RTL içinde sayıların okunma sırası tarayıcıda doğru olabilir. |
| F1-44 kurulum süresi (27–30 saat) | **35–45 saate revize edildi** | WPML bağlama, kontrol ve sorun giderme süresini eksik saymıştık. |
| Eklenenler (kaçırdığımız kalemler) | Yeni | Geri dönüştürülebilir havlu iddiası (F2-13), OG görselleri (F3-06), alt sayfalarda olay izleme (F3-12), yabancı bloglardaki "Design Studio" bağlantıları (F5-03), adı verilmeyen dermatolog (F5-07), H1 anahtar kelimesi (F2-04), Handtuchwärmer (F2-06), ES başlık tekrarı (F4-12), kapanmayan div (F4-25), `aria-label="Kapat"` (F4-08), İran ve Rusya'nın listede olması (F2-16), odak halkası (F5-18), otomatik video (F4-06), Oshibori'de kolonya uyarısı (F5-05). |
| Geri çektiğimiz bulgu | Yok | |

## 3. Ortak öncelik listesi (ilk 15)

| # | Kalem | Önem | İlgili bulgular |
|---|---|---|---|
| 1 | Atölye demo durumda. TR'deki "DENEME" yazısı kaldırılmalı, teklif akışı gerçek bir kanala (WhatsApp ya da form) bağlanmalı. Yabancı bloglardaki "Design Studio" bağlantıları düzeltilmeli. | Kritik | F1-01, F3-02, F4-02, F5-01, F5-03 |
| 2 | AR sayfasındaki RTL taşması (honeypot alanının `left:-9999px` değeri). `left` yerine `clip` ya da `inset-inline-start` kullanılmalı. | Kritik | F1-02, F2-24, F3-01, F4-01 |
| 3 | CC BY ve BY-SA fotoğraflara atıf eklenmeli ya da bu fotoğraflar lisanslı veya kendi çekimimizle değiştirilmeli. | Kritik | F3-03, F1-39 |
| 4 | Otel ve kurum logoları için yazılı izin alınmalı. Logoların ilgisiz fotoğraflarla eşleşmesi kaldırılmalı. Referanslar diller arasında tutarlı hale getirilmeli. | Kritik | F1-04, F3-04, F2-12, F4-30, F5-04 |
| 5 | Hukuki riskli iddialar: CE, "en iyi", "geri dönüştürülebilir", "her ülke". İhracat listesinde İran ve Rusya'nın kalıp kalmayacağı kararlaştırılmalı. | Kritik | F1-03, F1-05, F2-13, F2-14, F2-16, F3-09, F4-17…19 |
| 6 | Tek kurulum paketi ve tek talimat dosyası. Eski bölüm dosyaları arşive taşınmalı. Önce alt sayfalar, sonra ana sayfa yayınlanmalı (soft-404 ve 404 riskini önler). | Kritik | F1-11, F3-29, F4-28, F5-30, F5-32, F5-33 |
| 7 | Canonical, hreflang ve x-default ayarları ile 220 WPML bağlantısı. Yayından sonra tarama aracıyla kontrol edilmeli. | Kritik | F1-10, F2-01…03, F4-16 |
| 8 | Form gerçek e-posta göndermeli (PHP ve SMTP), düğme metni dürüst olmalı. PHP'deki köken denetimi sıkılaştırılmalı. | Yüksek | F1-09, F1-31, F2-31, F4-22, F5-02 |
| 9 | AB dilleri için GDPR uyumlu gizlilik metni ve Impressum. Çerez ayarları bağlantısı her sayfada olmalı. Yazı tipleri yerelden yüklenmeli. | Yüksek | F1-07, F1-25, F1-28, F2-18, F2-28…30, F3-22, F4-24 |
| 10 | Görseller ve Atölye github.io'dan hijyenlab.com'a taşınmalı ve uzun önbellek süresi tanımlanmalı. Geçiş süresince preconnect eklenmeli. | Yüksek | F1-06, F2-21, F3-10, F4-03, F5-16, F5-29 |
| 11 | Mikrodalga talimatı ve güvenlik metni (100°C ifadesi, kolonyalı paketin ısıtılmaması), "2 yıl", "3 adet" ifadeleri ve sıcaklık tutarlılığı. | Yüksek | F1-16, F1-17, F2-17, F3-17…19, F4-20, F4-21, F5-05 |
| 12 | Hız: yazı tipi değişiminden kaynaklanan CLS (preload ve `font-display`/`size-adjust`), Kiril, Yunan ve Arap alfabesi için yazı tipi, harici CSS dosyası, ürün sayfalarında lazy-load. | Yüksek | F4-04, F4-05, F5-27, F1-23, F1-24, F2-25, F3-14, F5-28 |
| 13 | E-E-A-T: fabrika, sertifika ve gerçek ürün fotoğrafları. Blog için adı belli yazar ve tarih eklenmeli, blog WordPress yazısı olarak kurulmalı. Adı verilmeyen uzman alıntıları kaldırılmalı. | Yüksek | F1-08, F1-14, F1-43, F3-05, F3-16, F3-37, F4-09, F4-39, F5-07, F5-11 |
| 14 | Şema ve başlık temizliği: şema tek kaynaktan gelmeli, `ja` düzeltilmeli, Product ve Breadcrumb eklenmeli, ES başlık tekrarı giderilmeli, başlıklar 60 karakterin altına inmeli, H1'e anahtar kelime eklenmeli, OG görselleri yerelleştirilmeli. | Orta | F1-13, F1-15, F2-04, F2-08, F3-06, F3-23, F4-11…13, F4-32 |
| 15 | Erişilebilirlik ve ölçüm: kontrast, video duraklatma düğmesi, odak halkası, dil başına `aria-label`, dokunma hedefleri, AR'de `dir` değeri, kapanmayan div, alt sayfalarda olay izleme. | Orta | F1-22, F4-06…08, F4-25, F4-31, F5-18, F2-32, F3-12 |

Listeye girmeyen ama yayından sonraki ilk ay içinde yapılması gerekenler:
- Ana sayfa bölümlerinin sırası (F5-25)
- Paylaşılan değerlerin tek yerden yönetilmesi, yani bakım yükü (F5-31)
- Anadil editörü kontrolü (F2-05, F2-06, F2-19, F5-15)
- Blog derinliği (F5-26)

## 4. Sayısal farklar: hangisi daha doğru?

### 4.1 Kurulum süresi

| Firma | Tahmin |
|---|---|
| F1 (ilk) | 27–30 saat |
| F5 | 30–40 saat |
| F3 | 35–50 saat |
| F2 | 37–47 saat |
| F4 | 45–60 saat |

**Görüşümüz: Mevcut paketle en gerçekçi aralık 35–45 saat.** F2 ve F3'ün aralıkları buna en yakın.

Gerekçe:
- 231 sayfa × 6–8 dakika ≈ 23–31 saat (F5'in sayfa başına adım sayımı doğru).
- Bunun üzerine WPML bağlama ve dil kurulumu, iki ayrı görsel klasörü, tema hız ayarları, Yoast ayarları ve kontrol için 8–12 saat gelir.
- Talimat çelişkileri yüzünden kaçınılmaz sorun giderme süresi de eklenmeli.
- Bizim ilk tahminimiz (27–30 saat) kontrol ve sorun giderme süresini eksik sayıyordu.
- F4'ün 45–60 saati, Atölye ve SMTP gibi geliştirici işini de kapsıyorsa makul, ama yalnızca webmaster işi için fazla.
- CSV ile toplu içe aktarım uygulanırsa sayfa işi birkaç saate iner (F5-32, tahmin).

### 4.2 LCP

| Firma | Ölçüm | Neyi içeriyor |
|---|---|---|
| F1 | TR 1.256 ms | `file://`, ağ kısıtlı; yazı tipi, GTM ve başlık kodu yok |
| F5 | ≤ 1,4 sn | Benzer yöntem |
| F3 | TR 1.996 ms | Benzer yöntem |
| F2 | 2,75–3,01 sn | Yerel sunucu, HTML de ağdan iniyor |
| F4 | 4,1–4,5 sn | Başlık kodu, yazı tipi ve GTM dahil |

**Görüşümüz: Canlı ortamı en iyi F4'ün değeri temsil ediyor**, çünkü yazı tipi, GTM ve başlık kodu gerçekte yüklenecek. Bu değer bile tema ve Elementor yükünü içermiyor; EK 15b'ye göre bu yük yaklaşık 2 sn ekliyor. Sonuç olarak telefonda "iyi" eşiği olan 2,5 sn büyük olasılıkla aşılacak.

- Bizim, F3'ün ve F5'in değerleri yalnızca teslim kodunun kendi hızını gösteriyor. Bunlar alt sınır. Teslim kodunun kendisinin hızlı olduğu konusunda bütün firmalar hemfikir.
- F2'nin ürün sayfası LCP'si 404 hataları yüzünden geçersiz.
- Kesin değer yalnızca yayından sonra PageSpeed Insights ve CrUX verisiyle belirlenebilir (**doğrulanmadı**).

### 4.3 CLS

- Bizim ilk değerimiz (0) yazı tipi olmadan ölçüldüğü için yanlıştı.
- F4'ün değeri (0,18–0,26) ve F5'in aralıklı değeri (0,16–0,20) doğru.
- Neden: Blinker yazı tipinin yerine geçmesi. Yazı tipi önbellekte olduğunda kayma olmuyor, bu yüzden "aralıklı" görünüyor.

### 4.4 Sayfa uzunluğu

**Yükseklikler bütün firmalarda tutarlı:**

| Sayfa | F1 | F5 |
|---|---|---|
| TR telefon | 18.152 px | 18.531 px (≈ 22 ekran) |
| TR masaüstü | 14.092 px | 14.103 px |

Küçük farklar görünüm alanı genişliğinden kaynaklanıyor.

**Kelime sayılarındaki fark yöntemden kaynaklanıyor:**

| Firma | TR kelime | Yöntem |
|---|---|---|
| F2 | 1.474 | Görünen metin |
| F5 | 1.522 | Görünen metin |
| F1 | ≈ 1.960 | Görünen metin, farklı ayıklama |
| F4 | 2.025 | KVKK hariç kaynak metin |
| F5 | 2.465 | Gizli metin dahil |
| F1 | 2.662 | Ham kaynak |

**Görüşümüz: Kullanıcının okuduğu uzunluk için doğru ölçü görünen metin (`innerText`), yani yaklaşık 1.500 kelime.** F2 ve F5 bu yüzden en doğru değeri veriyor. Bizim ham sayımımız KVKK ve alt bilgi metnini de içerdiği için şişkin.

## 5. Yapay zekâ metni sonucu

**Diğer firmaların sonucuna katılıyoruz.** Beş firmanın ortak noktaları:

1. Google içeriği nasıl üretildiğine göre değil, kalitesine göre değerlendiriyor. Metinlerin yapay zekâyla yazılmış olması tek başına bir ceza nedeni değil.
2. Asıl risk, deneyim kanıtı olmayan, kalıp yapılı içeriğin "düşük değerli" sayılması. Somut göstergeler:
   - Yazar ve tarih yok.
   - Fabrika ya da saha kanıtı yok.
   - Bloklar sayfadan sayfaya kopyalanmış.
   - Şablon girişler var ("İyi haber", "Bu yazıda").
   - Adı verilmeyen uzman alıntıları var.
   - Doğrulanmamış kesin tarihler var (1959).
   - İngilizce metin neredeyse hiç kısaltma kullanmıyor ve bu yüzden robotik okunuyor.
3. Metinlerde gerçek sektör bilgisi de var ve korunmalı: hesap örnekleri, Pantone TCX ile C kartelası farkı, "açık ölçü mü, paket ölçüsü mü?" uyarısı.

**F2 ve F3'ün daha yüksek gördüğü risk konusunda:** Bu iki firma 154 blog sayfasının 11 dile klonlanmasını ölçekli içerik kötüye kullanımına yakın görüyor. Biz bunu meşru yerelleştirme olarak görüyoruz, çünkü her dil kendi pazarına hizmet ediyor. Ancak bütün pazarlarda aynı konu planının kullanılması (F2-11) yerelleştirmenin değerini düşürüyor. Bu yüzden riski **düşük–orta** olarak değerlendiriyoruz.

**Yapılması gerekenler (öncelik sırasıyla):**
1. Her yazıya adı, görevi ve deneyim süresi belli gerçek bir yazar ile yayın ve güncelleme tarihi eklenmeli. Şemada `Person` ve `datePublished` yer almalı. Bunu kolaylaştırmak için blog WordPress yazısı olarak kurulmalı.
2. Her yazıya en az bir birinci el kanıt girmeli: tesisten fotoğraf, gerçek bir tüketim verisi ya da bir müşteri vakası.
3. Kalıp girişler, adı verilmeyen uzman alıntıları ve kanıtlanamayan iddialar ("en iyi", "2 yıl", "1959") temizlenmeli ya da kaynakla desteklenmeli.
4. Her dil bir anadil editöründen geçmeli: EN tonu, DE terimleri, AR hitap biçimi, RU "Ваш" kullanımı.
5. Her pazara en az 2–3 kendine özgü konu verilmeli; örneğin DE için AB yönetmelikleri, AR için Körfez otelciliği.
6. Yapay zekâyla üretilen her metin yayından önce bir insan editörün olgu kontrolünden geçmeli. Google ve Bing'in yönergeleri de bunu istiyor.
