# Toplantı turu 2: Firma 4 (performans ve kod kalitesi stüdyosu) tutumu

Tarih: 6 Aralık 2026. Teslim dosyalarından hiçbiri değiştirilmedi. Bu turda yalnızca okuma amaçlı `grep` ile şu kontrolleri yaptık:
- `blog/02-oshibori-nedir.html` içinde `"inLanguage": "ja"` iki kez geçiyor.
- Numune satırı TR'de "Sheraton, Swissôtel, Rixos", EN'de "Sheraton, Swissôtel, Hilton".
- `hijyenlab-ana-sayfa-en.html` içinde `<iframe` sayısı 0, TR'de 1.
- 4 EN blog dosyası "Design Studio" ifadesini içeriyor.
- `rgba(255,255,255,.42)` TR ana sayfada geçiyor.
- `blog/09` içinde "dermatolog" ifadesi geçiyor.

Tutum kısaltmaları: **K** = KATILIYORUM, **KS** = KISMEN, **KM** = KATILMIYORUM.

---

## 1. Diğer firmaların bulgularına tutumumuz

### Firma 1

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F1-01 Atölye deneme sürümü (kritik) | K | `DENEME` meta etiketi ve `noindex` bizim F4-02 bulgumuzla aynı. Sunucu listesi de "talep kaydı kapalı" diyor. Dönüşüm etkisi nedeniyle kritik derecesini kabul ediyoruz. |
| F1-02 AR honeypot taşması | K | F4-01 ile aynı: telefonda 10.389 px. Masaüstü farkı (11.439 / 11.365) yalnızca görünüm genişliğinden geliyor. |
| F1-03 CE iddiası (SSS ve rulo sayfası dahil) | K | F4-18 ile aynı. F2-14'ün kozmetik tüzük gerekçesi bulguyu güçlendiriyor. |
| F1-04 40'tan fazla logo; diller arası "tercihi" farkı | K | Fark grep ile doğrulandı: TR'de Rixos, EN'de Hilton. Logo izni F4-30 ile aynı konu. |
| F1-05 "En iyi" iddiası | K | F4-17 ile aynı. |
| F1-06 GitHub barındırma | K | F4-03 ile aynı. |
| F1-07 GDPR ve Impressum yok | K | Bizim grep'imizde de "gdpr" yalnızca bir CSS sınıfında geçiyor. Hukuki zorunluluk derecesi hukukçuya ait. |
| F1-08 Fabrika adresi yok, yalnızca Levent | K | E-E-A-T eksiği (F4-39). |
| F1-09 "Sizi arayalım" düğmesi WhatsApp açıyor | K | Kod doğruluyor: `fetch` ve ardından `wa.me`. Bunu F4-22'de yalnızca güvenlik açısından ele almıştık; kullanıcı deneyimi açığını kabul ediyoruz. |
| F1-10 Canlı sitede canonical | K | F4-15 ve F4-16 ile örtüşüyor. |
| F1-11 Çelişkili talimatlar | K | F4-28 ile aynı. |
| F1-12 231 sayfa elle kurulacak | K | F4-36 ile aynı. Süre farkı 4. bölümde. |
| F1-13 `inLanguage:"ja"` | K | Doğrulandı: satır 101'de iki geçiş var. Bulgu bizden kaçmıştı. |
| F1-14 Blog yazılarında tarih yok | K | F4-09 ile aynı. |
| F1-15 Şema tekrarı | K | F4-11 ile aynı. |
| F1-16 Mikrodalga ifadesi (18 geçiş) | K | F4-20 ile aynı. Sayıyı ayrıca saymadık. |
| F1-17 "3 adet" ve "fiyat adede göre değişmez" için kaynak yok | K | Dayanağı yok. F5-08 ile örtüşüyor. |
| F1-18 İhracat koşulları eksik (Incoterms) | K | B2B ihracat sayfaları için makul bir eksik. |
| F1-19 AR'de tekil ve çoğul hitap karışık | KS | Ana dil denetimi yapmadık. F2 tutarlı çoğul hitap bulmuş. Bu yüzden düzeltme yapılmadan önce ana dil editörünün kontrolü gerekli. |
| F1-20 AR e-posta satırı kırılıyor; satır aralığı dar | KS | Görsel bir sorun ve olası. Ancak derecesi düşük; biz ayrıca ölçmedik. |
| F1-21 Telefonda ilk ekran kalabalık | K | F5-10 ve F2-27 de aynı şeyi söylüyor. |
| F1-22 Pasif sekmelerin kontrastı 3,44:1 | K | Bizim kontrast bulgumuz (F4-07) bu öğeyi atlamıştı. `.42` opaklık grep ile doğrulandı. |
| F1-23 Ürün sayfalarında tembel yükleme yok | K | F4-29 ile aynı. |
| F1-24 92 KB satır içi CSS; JS 20,9 KB | KS | CSS değeri doğru. JS'i JSON-LD hariç 16,9 KB ölçtük; aradaki fark JSON-LD'nin sayılıp sayılmamasından geliyor. |
| F1-25 Google Fonts uzaktan yükleniyor | K | F4-23 ile aynı. |
| F1-26 Uzun başlıklar; FR açıklaması 163 karakter | K | F4-13 ile aynı. |
| F1-27 Sayfa uzunluğu | K | Ölçümler birbirine çok yakın. Ayrıntı 4. bölümde. |
| F1-28 Consent Mode ifadesi | K | F4-24 ile aynı. |
| F1-29 SSS zengin sonuç beklentisi | K | F4-10 ile aynı. |
| F1-30 `llms.txt` 80°C diyor | K | Tutarsızlık doğru. F2-08 ve F3-19 da aynı tespiti yapmış. |
| F1-31 PHP form uç noktası | K | F4-22 ile aynı. |
| F1-32 Video | K | F4-06 ile aynı. |
| F1-33 Emoji ikonlar | K | Tutarlılık sorunu; düşük öncelik. |
| F1-34 AR paket ölçüsü "30×25" | KS | Sağdan sola yazımda sayı sırası nedeniyle bilinçli olabilir. Doğrulamadık. |
| F1-35 Görsel dosya adları Türkçe | KS | Görsel SEO etkisi küçük; düşük öncelik. |
| F1-36 Bölüm kimlikleri karışık | K | Bakım kolaylığı açısından doğru. |
| F1-37 `#cerez-ayarlari` çapası yok | K | F2-28 ile örtüşüyor. |
| F1-38 3 blog yazısında görsel yok | K | Bunu sayılarla kontrol etmedik, ancak çelişen bir veri de yok. |
| F1-39 Fotoğraf lisansları | K | F3-03 kanıtı somut: `kaynak.json` ve `NOTLAR.md` satır 305. |
| F1-40 "Sağlıklı, hijyenik çözümler" | K | Bilgi taşımayan bir kalıp. Bütün firmalar aynı görüşte. |
| F1-41 "Bu rehberde / Bu yazıda" girişleri | K | F4-38 ile örtüşüyor. |
| F1-42 Tekrarlanan cümleler | K | F5-12'deki sayılarla örtüşüyor. |
| F1-43 E-E-A-T | K | F4-39 ile aynı. |
| F1-44 Kurulum 27–30 saat | KS | Sayfa başına 6 dakika iyimser. Ayrıntı 4. bölümde. |
| F1-45 `unfiltered_html` ve WAF riski | K | Gerçek bir kurulum riski. F2-36 da aynı riski not etmiş. |
| F1-46 Telefon numarası 140 dosyada; üretim süresi değişikliği 8–12 saat | K | 140 dosya sayısına bölüm dosyaları ve diğer klasörler dahil. Bizim 77 dosya sayımız yalnızca yayına girecek sayfaları kapsıyor. İki sayı da doğru. |

### Firma 2

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F2-01 Canlı sitede canonical Türkçe sayfayı gösteriyor (kritik) | K | Aynı durumu canlı sitede gördük. Kritik derecesi doğru: düzeltilmezse yabancı diller dizine girmiyor. |
| F2-02 x-default uygulanmıyor | K | F4-16 ile aynı. |
| F2-03 220 sayfanın hreflang'ı elle WPML bağlantısına bağlı | K | Kurulumdaki en büyük hata noktası budur. |
| F2-04 H1 genel bir ifade | K | Bu konuda bulgu yazmamıştık; kabul ediyoruz. |
| F2-05 Anahtar kelimeler Türkçeden aktarılmış | KS | Gerekçe makul. Ancak arama hacmi ölçülmedi; firma da bunu "doğrulanmadı" diye işaretlemiş. Değişiklikten önce anahtar kelime araştırması şart. |
| F2-06 "Handtuchwärmer" banyo radyatörüyle karışıyor | KS | Dil açısından doğru bir gözlem. Arama sonuçları analizi yapılmadığı için orta değil düşük-orta derece uygun. |
| F2-07 Product şeması ve blog tarihi yok; SSS beklentisi | K | F4-09, F4-10 ve F4-32 ile örtüşüyor. |
| F2-08 Organization şeması iki kaynaktan geliyor | K | F4-11 ile aynı. |
| F2-09 Başlıklar iki yerde tutuluyor ve uzun | K | F4-13 ile aynı. |
| F2-10 Dil şeridi ana sayfaya yönlendiriyor | K | Şimdilik etkisi yok; firmanın verdiği düşük derece doğru. |
| F2-11 AR adresleri İngilizce; konu planı her pazarda aynı | K | F4-14 ile aynı. Konu planı önerisi isabetli. |
| F2-12 Referans iddiası diller arasında çelişiyor | K | Grep ile doğrulandı. |
| F2-13 Geri dönüşüm iddiası (AB 2024/825) | K | F4-19 ile aynı. Derecesini yüksek olarak kabul ediyoruz. |
| F2-14 CE ve kozmetik tüzük | K | F4-18 ile aynı. Ürün sınıflandırması doğrulanmadı. |
| F2-15 Üstünlük iddiası ve Türkiye merkezli kanıt | K | F4-17 ile örtüşüyor. EL pazarı için yaptıkları uyarı yerinde. |
| F2-16 İhracat listesinde İran ve Rusya | KS | İtibar riski olabilir. Ancak bu bir ticari ve hukuki karar; teknik denetimin vereceği bir hüküm değil. |
| F2-17 Mikrodalga ifadesi | K | F4-20 ile aynı. Derecesini düşük değil orta görüyoruz: güvenlik uyarısı da eksik (F5-05). |
| F2-18 GDPR ve Impressum yok | K | F1-07 ile aynı. |
| F2-19 Küçük doğallık sorunları | KS | Terim sözlüğü önerisine katılıyoruz. Ana dil noktalarını biz doğrulayamadık. |
| F2-20 ISO 14001:2026 ve Pantone güncel | K | Bizim bulgumuzla aynı: standart gerçek, şirketin belgesi doğrulanmadı. |
| F2-21 Görseller GitHub Pages'te | K | F4-03 ile aynı. md5 karşılaştırmasının 0 fark vermesi faydalı bir ek bilgi. |
| F2-22 Referans alt metinleri aynı | K | Erişilebilirlik ve görsel SEO açısından küçük bir eksik. |
| F2-23 TR görselinde İngilizce ifade | K | Düşük öncelik. |
| F2-24 AR telefonda yatay taşma | K | F4-01 ile aynı. |
| F2-25 Kiril, Yunan ve Arap harflerinde yazı tipi; Commissioner talimatta yok | K | F4-27 ile örtüşüyor. Talimattaki eksik yeni bir bilgi; kabul ediyoruz. |
| F2-26 "En üste çık" düğmesi satış düğmesinin üstüne biniyor | K | Ekran görüntüsü kanıt olarak yeterli. |
| F2-27 Çerez şeridi ilk ekranı kaplıyor; sekme kontrastı | K | Kontrast değerini F1 ve F3 ölçmüş (3,4:1 ve altı). |
| F2-28 Onay altyapısı ikiye bölünmüş; çift sayım riski | K | GTM tarafını doğrulamadık. Kod mantığı firmanın tarif ettiği gibi. |
| F2-29 AB için "basic" mod | KS | Hukuki bir karar. Teknik olarak advanced mod belgelenmiş durumda. Önerinin değerlendirilmesine katılıyoruz, zorunlu olduğuna değil. |
| F2-30 Google Fonts uzaktan yükleniyor | K | F4-23 ile aynı. |
| F2-31 Form uç noktası zayıflıkları | K | F4-22 ile birebir aynı. |
| F2-32 AR yönü temaya bırakılmış | K | Sağlamlık açısından doğru bir öneri. |
| F2-33 Ana sayfa telefonda çok uzun | K | F4-34 ile aynı. |
| F2-34 Blog yazıları kısa, özgün bilgi az | K | E-E-A-T başlığıyla örtüşüyor. |
| F2-35 LCP sınırda; satır içi CSS ağır | K | 2,75–3,01 sn değerleri bizim ölçümümüze en yakın sonuç. Ayrıntı 4. bölümde. |
| F2-36 Kurulum 37–47 saat; bakım yükü | K | Bizim gözden geçirilmiş tahminimizle örtüşüyor. |

### Firma 3

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F3-01 AR boş ekran ve taşma | K | F4-01 ile aynı. `right:-9999px` ile yapılan düzeltme testi bizim sonucumuzla tutarlı. |
| F3-02 Ana çağrı talep kaydetmeyen deneme sürümüne gidiyor | K | F4-02 ile aynı. Reklamları bekletme önerisi isabetli. |
| F3-03 CC BY fotoğraflarda atıf yok (kritik) | K | Kanıt somut. Lisans ihlali yayın gününde başlar. |
| F3-04 Marka ve kurumların ilişki ima edecek şekilde kullanılması (kritik) | KS | Risk gerçek. Ancak izin durumu doğrulanmadı. İzin varsa derece yüksek, yoksa kritik. |
| F3-05 Gerçek fotoğraf yok | K | E-E-A-T açığı. |
| F3-06 Paylaşım görselleri | K | `og:` etiketinin olmaması Yoast'a bağlı. Dil başına kart önerisine katılıyoruz. |
| F3-07 Paylaşım görselinde ürün yok | KS | Pazarlama tercihi. Kırpma sorunu doğrulanmadı. |
| F3-08 "En iyi" iddiası | K | F4-17 ile aynı. |
| F3-09 "Her ülkeye ihracat" | K | Listeyle doğrudan çelişiyor. |
| F3-10 Görseller github.io'da | K | F4-03 ile aynı. |
| F3-11 `inLanguage: ja` | K | Doğrulandı. Derecesi tek dosya için yüksek değil orta. |
| F3-12 Alt sayfalarda olay ölçümü yok | K | `gtag('event'` alt sayfalarda yok. Bu bizden kaçmıştı. |
| F3-13 Pasif sekme ve Pantone etiket kontrastı | K | Pantone değeri bizim F4-07'deki 3,08:1 ölçümümüzle aynı. |
| F3-14 Blinker Kiril, Yunan ve Arap harflerini desteklemiyor | K | F4-27 ve F2-25 ile örtüşüyor. |
| F3-15 SSS beklentisi; Product ve Breadcrumb şeması yok | K | F4-10 ve F4-32 ile aynı. |
| F3-16 Yazar ve tarih yok | K | F4-09 ve F4-39 ile aynı. |
| F3-17 Mikrodalga ifadesi | K | F4-20 ile aynı. |
| F3-18 "2 yıl nemli", ISO, "3 adet" | K | F4-21 ile aynı. |
| F3-19 Teknik verilerde küçük çelişkiler | K | `availableLanguage` içinde "it" eksikliğini biz de bulduk (F4-11). |
| F3-20 H1 genel bir ifade | K | F2-04 ile aynı. |
| F3-21 Sahne fotoğraflarında ton uyumsuzluğu | KS | Sanat yönetimi görüşü. Teknik olarak doğrulanabilir bir kusur değil. |
| F3-22 İki farklı çerez şeridi | K | F2-28 ile aynı. |
| F3-23 Başlık ve açıklama uzunlukları | K | F4-13 ile birebir aynı: 26 başlık. |
| F3-24 H1 çakışması riski | KS | Tema doğrulanmadı. Talimata "başlığı gizle" adımının eklenmesi ucuz bir önlem. |
| F3-25 Okuma süreleri şişirilmiş | K | Kelime sayısı 2 dakikayı gösteriyor. |
| F3-26 Videonun kendiliğinden oynaması ve 650 KB boyutu | K | F4-06 ile aynı. Biz durdurma denetimi eksiğini, F3 boyutu ele almış. |
| F3-27 İniş sayfası yok; `sameAs` | KS | Pazarlama önerisi. `sameAs` düzeltmesi doğru. |
| F3-28 Sloganlar birebir çevrilmiş | K | F2-05 ile aynı yönde. |
| F3-29 Eski bölüm dosyaları duruyor | K | F4-28 ile aynı. |
| F3-30 AR blog adresleri İngilizce | K | F4-14 ile aynı. Düşük derece doğru. |
| F3-31 Küçük dokunma alanları | K | F4-31 ile aynı. |
| F3-32 Pantone bakımı | K | Bakım takvimine eklenmeli. |
| F3-33 Organization şeması iki kez | K | F4-11 ile aynı. |
| F3-34 Vaatler tekrar ediyor | K | F2-33 ile aynı. |
| F3-35 Ana sayfa 21–24 ekran | K | F4-34 ile aynı. |
| F3-36 HTML ağır; CSS 11 kopyada | K | Bizim ölçümümüzle aynı: 226 KB ve 92 KB. LCP değeri için 4. bölüme bakın. |
| F3-37 Kurulum 35–50 saat | K | Gözden geçirilmiş tahminimize en yakın değer. |
| F3-38 Bakım: tek değişiklik onlarca sayfaya dokunuyor | K | F4-37 ile aynı. |

### Firma 5

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F5-01 Teklif aracı talep kaydetmiyor (kritik) | K | F4-02 ile aynı. |
| F5-02 Form WhatsApp açıyor | K | F1-09 ile aynı. |
| F5-03 Yabancı dil blogları olmayan "Design Studio"ya yönlendiriyor | K | Doğrulandı: EN ana sayfada iframe yok, 4 EN blog dosyası "Design Studio" diyor. Bu bizden kaçmıştı. |
| F5-04 Üstünlük iddiası ve markalar | K | F1-04 ve F4-17 ile aynı. |
| F5-05 Mikrodalga; kolonyalı ürünü ısıtma uyarısı yok | K | Güvenlik uyarısının eksikliği bulguyu güçlendiriyor. |
| F5-06 "2 yıl", geri dönüşüm, "her ülke" | K | F4-19 ve F4-21 ile aynı. |
| F5-07 Adı verilmeyen dermatolog | K | Doğrulandı (`blog/09`). |
| F5-08 Blog 06'da fiyat rakamı yok | K | Şablon vaadi tutulmuyor. Fiyat vermek ticari bir karar. |
| F5-09 H1 genel bir ifade | K | F2-04 ile aynı. |
| F5-10 Telefonda ilk ekranı şeritler kaplıyor | K | F1-21 ile aynı. |
| F5-11 Üretim tesisi kanıtı yok | K | F4-39 ile aynı. |
| F5-12 Kopya cümle blokları | K | Ölçüm somut. |
| F5-13 Kalıp girişler | K | F4-38 ile aynı. |
| F5-14 1959 tarihi | K | Firma "doğrulanmadı" diye işaretlemiş. İhtiyatlı bir ifade önerisi doğru. |
| F5-15 Küçük metin sorunları | K | Düşük öncelik. |
| F5-16 Atölye ve görseller github.io'da | K | F4-03 ile aynı. Kurumsal alıcının logosunu kişisel bir alan adına yüklemesi önemli bir güven noktası. |
| F5-17 Ana sayfa Blinker'ı yüklemiyor | K | F4-27 ile örtüşüyor. Canlı temada doğrulanmadı. |
| F5-18 Zayıf odak halkası; emoji | K | %12 opaklıktaki halka WCAG 2.4.7 açısından zayıf. |
| F5-19 AR'de açılış bölümü aynalanmamış | KS | F3 düzeltilmiş ekranda aynalı bir düzen görmüş. F5'in ekranı taşma yüzünden yanıltıcı olabilir. Taşma düzeltildikten sonra yeniden kontrol edilmeli. |
| F5-20 3 uzun TR blog başlığı | K | F4-13'ün bir alt kümesi. |
| F5-21 SSS zengin sonucu 7 Mayıs 2026'dan beri gösterilmiyor | KS | Yön doğru. Tam kaldırılma tarihini biz ayrıca doğrulamadık (doğrulanmadı). |
| F5-22 Başlıklar JS ile yazılıyor | K | F2-09 ile aynı. |
| F5-23 AB metni yalnızca KVKK'ya dayanıyor | K | F1-07 ile aynı. Derece düşük değil yüksek olmalı. |
| F5-24 Ürün sayfalarında tembel yükleme yok | K | F4-29 ile aynı. |
| F5-25 Ana sayfa uzun; fiyat aracı 15,5. ekranda | K | Bölüm konumu ölçümü faydalı. |
| F5-26 Ürün sayfaları kısa | KS | "Satın alma bilgileri" tablosu önerisi doğru. Ancak kelime sayısı tek başına sorun değil. |
| F5-27 Aralıklı CLS 0,16–0,20 | K | F4-04 bulgumuzu bağımsız olarak doğruluyor: aynı öğe (`hl-ic`). Kök neden iki firmada da doğrulanmadı. |
| F5-28 HTML ağır; CSS tekrarı | K | Bizim ölçümümüzle aynı. |
| F5-29 Görseller başka alan adında; tema yükü bilinmiyor | K | `max-age=600` değerini biz ölçtük (F4-03). F5'in "yaklaşık 10 dakika, doğrulanmadı" ifadesi bu ölçümle doğrulanmış oluyor. |
| F5-30 Çelişkili talimatlar (kritik) | KS | İçerik doğru (F4-28). Derece olarak yüksek görüyoruz, kritik değil: eski dosyayı yapıştırmak geri alınabilir bir hata. Atölye ve AR taşması kadar acil değil. |
| F5-31 Bakım maliyeti | K | 77 dosya ve 246 geçiş, bizim sayımımızla birebir aynı. |
| F5-32 Kurulum hata noktaları | K | F2-36 ve F3-37 ile aynı. |
| F5-33 Paket yapısı karışık | K | F4-28 ile aynı. |

**Katılmadığımız bulgu yok.** Yalnızca derece ya da doğrulama düzeyi konusunda KISMEN dedik. F5'in "mobilde yatay kayma yok" genel tespitine katılmıyoruz: AR sayfasında, `viewport` verilerek yapılan testte taşma 4 firmada yeniden üretildi. F5 kendi notunda telefon öykünmesini `viewport` olmadan yaptığını yazıyor.

---

## 2. Kendi bulgularımızda yaptığımız değişiklikler

| Bulgu | Değişiklik | Neden |
|---|---|---|
| F4-02 Atölye deneme sürümü | Yüksekten **kritiğe** çıkarıldı | F1, F3 ve F5 dönüşüm kaybını gösterdi. F5-03 ile yabancı dillerde de bozuk yönlendirme olduğu ortaya çıktı. |
| F4-04 Masaüstü CLS | Yüksekten **ortaya** indirildi | F5 aralıklı olarak 0,16–0,20 ölçtü. F1, F2 ve F3 ise 0–0,023 ölçtü. Sorun gerçek ama aralıklı, ve tema ile ölçülmedi. |
| F4-05 Telefon LCP 4,1–4,5 sn | Derece aynı (orta); **aralık genişletildi** | Bağımsız ölçümler 1,2–3,0 sn arasında. Bizim değerimiz en kötümser koşulu temsil ediyor. Ayrıntı 4. bölümde. |
| F4-36 Kurulum 45–60 saat | **35–50 saate** indirildi | Ayrıntı 4. bölümde. |
| F4-22 PHP form uç noktası | Kapsam genişletildi | Kullanıcı deneyimi açığı eklendi: "Sizi arayalım" düğmesi WhatsApp açıyor (F1-09, F5-02). |
| F4-07 Kontrast | Kapsam genişletildi | Pasif açılış sekmeleri (`.42` opaklık, yaklaşık 2,6–3,4:1) ve %12 opaklıktaki odak halkası (F5-18) eklendi. |
| **Yeni F4-40** `inLanguage:"ja"` (orta) | Eklendi | F1-13 ve F3-11 doğrulandı. |
| **Yeni F4-41** GDPR ve Impressum yok (yüksek) | Eklendi | F1-07, F2-18 ve F5-23. |
| **Yeni F4-42** Diller arası referans çelişkisi (orta) | Eklendi | Grep ile doğrulandı. |
| **Yeni F4-43** Yabancı dil bloglarında "Design Studio" yönlendirmesi (yüksek) | Eklendi | F5-03 doğrulandı. |
| **Yeni F4-44** CC BY atıf eksikliği (kritik) | Eklendi | F3-03 ve F1-39. |
| **Yeni F4-45** Alt sayfalarda olay ölçümü yok (orta) | Eklendi | F3-12. |

Geri çektiğimiz bulgu yok. Genel notumuzu 6,9'dan **6,6'ya** indiriyoruz: lisans, GDPR ve teklif akışı açıkları kod kalitesinin dışında kalıyor ama yayın riskini artırıyor.

---

## 3. Ortak öncelik listesi (15 madde)

| # | Derece | İş | İlgili bulgular |
|---|---|---|---|
| 1 | Kritik | AR honeypot taşmasını 11 dilde düzeltin (`clip-path:inset(50%)` ile gizleme) ve gerçek telefonda test edin. | F1-02, F2-24, F3-01, F4-01 |
| 2 | Kritik | Canlı sitede yabancı ana sayfaların canonical'ını düzeltin; 11 dil ve x-default birbirini karşılıklı göstermeli; tarama aracıyla belgeleyin. | F2-01, F2-02, F1-10, F4-15, F4-16 |
| 3 | Kritik | Atölye talep kaydedene kadar ana çağrıyı WhatsApp ya da e-posta akışına çevirin. Yabancı dil bloglarındaki "Design Studio" ifadelerini düzeltin. | F1-01, F3-02, F5-01, F5-03, F4-02 |
| 4 | Kritik | CC BY fotoğraflara atıf ekleyin ya da fotoğrafları değiştirin. Marka ve kamu logoları için yazılı izinleri dosyalayın. | F3-03, F3-04, F1-04, F4-30 |
| 5 | Yüksek | Form uç noktasını (PHP ve SMTP) ana sayfayla aynı gün kurun. Düğme metnini düzeltin. Kaynak kontrolünü tam eşleşme yapın ve gerçek IP'yi okuyun. | F5-02, F1-09, F2-31, F4-22 |
| 6 | Yüksek | Hukuki risk taşıyan iddiaları düzeltin: "en iyi", CE (yalnızca ısıtıcı için), havlunun geri dönüştürülebilirliği, "her ülke", "2 yıl nemli". | F1-03, F1-05, F2-13, F2-14, F3-08, F3-09, F4-17–19, F4-21 |
| 7 | Yüksek | AB dilleri için GDPR eki ve DE için Impressum ekleyin; Google Fonts'u yerelde barındırın. | F1-07, F2-18, F2-30, F4-23 |
| 8 | Yüksek | Tek ve geçerli bir talimat bırakın; eski bölüm dosyalarını ve EK talimatı arşive taşıyın. | F5-30, F3-29, F1-11, F4-28 |
| 9 | Yüksek | Kurulumu CSV ve WP-CLI ya da WP All Import ile toplu yapın. Yayın sırası: önce alt sayfalar, sonra ana sayfa. Ardından hreflang ve 404 taraması yapın. | F2-03, F2-36, F3-37, F5-32, F4-36 |
| 10 | Yüksek | Görselleri, logoyu ve atölyeyi hijyenlab.com'a taşıyın; uzun süreli önbellek tanımlayın; LCP görselini ön yükleyin. | F2-21, F3-10, F5-16, F5-29, F4-03 |
| 11 | Orta | Şemayı düzeltin: tek kaynak, `inLanguage:"ja"` → `"tr"`, blog tarihleri, Product ve BreadcrumbList; müşteriye SSS zengin sonucu sözü vermeyin. | F1-13, F3-11, F2-07, F2-08, F4-09–11, F4-32 |
| 12 | Orta | Erişilebilirlik: pasif sekme, Pantone ve blog bağlantısı kontrastı; odak halkası; video durdurma düğmesi; dokunma alanları. | F1-22, F3-13, F5-18, F4-06, F4-07, F4-31 |
| 13 | Orta | Hız: ortak CSS ve JS'i önbelleğe alınabilir bir dosyaya taşıyın; ürün sayfalarına tembel yükleme ekleyin; videoya `preload="none"` verin; hero CLS'inin kök nedenini PageSpeed ile bulun. | F2-35, F3-36, F5-27, F5-28, F4-04, F4-05, F4-29 |
| 14 | Orta | H1'e anahtar kelime koyun; pazar bazlı anahtar kelime araştırması yapın; 60 karakteri aşan başlıkları kısaltın; alt sayfalara olay ölçümü ekleyin. | F2-04, F2-05, F3-12, F4-13 |
| 15 | Orta | E-E-A-T: yazar ve tarih ekleyin, gerçek üretim fotoğrafları kullanın, "Hakkımızda" ve tesis sayfası açın; kalıp girişleri ve adı verilmeyen uzman alıntısını temizleyin; ana sayfayı 8–9 bölüme indirin. | F3-05, F3-16, F5-07, F5-11, F2-33, F4-34, F4-38, F4-39 |

---

## 4. Rakamların uzlaştırılması

### Kurulum süresi

| Firma | Tahmin | Sayfa başına süre |
|---|---|---|
| F1 | 27–30 saat | 6 dakika |
| F5 | 30–40 saat | 6–8 dakika |
| F2 | 37–47 saat | 7–10 dakika |
| F3 | 35–50 saat | 8–12 dakika |
| F4 (önceki) | 45–60 saat | 10–12 dakika |

- **Daha doğru aralık 35–45 saat.** F2 ve F3'ün tahminleri en gerçekçi olanlar.
- Bir sayfa için yapılması gerekenler: sayfayı açmak, kalıcı bağlantı, üst sayfa, Elementor'a yapıştırma, şablon, Yoast'ta iki alan, WPML bağlantısı, yayınlama ve kontrol. Bunlar 6 dakikaya sığmaz. 220 KB'lık yapıştırma Elementor editörünü yavaşlatır.
- F1'in tahmini WPML'e 3 dil eklemeyi, ilk sayfalardaki öğrenme süresini ve düzeltme turlarını kapsamıyor.
- Bizim önceki 45–60 saatlik tahminimiz düzeltme turlarını iki kez saymıştı; bu yüzden aralığı aşağı çektik.
- CSV ile toplu içe aktarım kullanılırsa sayfa işleri 8–12 saate inebilir (tahmin).
- Atölye sunucusu ve SMTP kurulumu bu sürelere dahil değil; ayrıca 1–3 gün sürer.

### LCP (telefon, kısıtlı koşul, ana sayfa TR)

| Firma | LCP | Yöntem |
|---|---|---|
| F1 | 1,26 sn | HTML yerel diskten, ağ kısıtı tutarsız |
| F5 | 1,2–1,4 sn | `file://`, HTML ağdan inmiyor |
| F3 | 2,0 sn | Yerel sunucu |
| F2 | 3,01 sn | Yerel sunucu, 1,6 Mbit/s, ikinci yükleme |
| F4 | 4,1–4,5 sn | HTML de kısıtlı yoldan geliyor, gtag dahil, önbellek kapalı |

- Değerler yöntemle birlikte sırayla büyüyor. Bu nedenle bir firmanın ölçümü "yanlış" değil; her biri farklı bir şeyi ölçüyor.
- `file://` ölçümleri HTML'in iniş süresini (gzip ile 65 KB, 1,6 Mbit/s hızda yaklaşık 0,4 sn ve buna ek gecikme) hiç saymıyor. Bu yüzden 1,2–1,4 sn bir alt sınır, gerçekçi bir değer değil. F1'in EN için ölçtüğü 288 ms bu koşulda fiziksel olarak mümkün değil.
- Gerçeğe en yakın değerler F2'nin 2,8–3,0 sn'si ve bizim 3,4–4,5 sn'miz. İkisi de temasız ölçüldü. Canlı The7 ve Elementor yükü eklenince (canlı HTML 492–502 KB) LCP'nin 2,5 sn'nin üstünde kalması beklenir (doğrulanmadı).
- Ortak sonuç: yayından sonra PageSpeed Insights ve CrUX ile ölçülmeli. Hedef LCP 2,5 sn'nin altı.

### CLS

- F1, F2 ve F3 0–0,023 ölçtü. F5 0–0,2 ölçtü. Biz masaüstünde 0,16–0,28 ölçtük.
- İki firma aynı öğede (`hl-ic`) aralıklı kayma buldu. Bu, rastlantı olmadığını gösteriyor.
- Kayma her yüklemede çıkmıyor; bu yüzden bulgunun derecesi orta.

### Sayfa uzunluğu (TR ana sayfa)

| Ölçü | Değer aralığı | Değerlendirme |
|---|---|---|
| Masaüstü yükseklik | 13.987–14.103 px | Firmalar arasında %1 fark var; ölçüm sağlam. Bizim değerimiz en düşük; muhtemelen yazı tipi yedeği ve 1366 px genişlikten kaynaklanıyor. |
| Telefon yükseklik | 17.787–18.531 px | Yaklaşık 21–22 ekran. Herkes aynı sonuca varıyor. |
| Kelime sayısı | 1.474–2.662 | Fark tamamen tanımdan kaynaklanıyor. |

Kelime sayılarının açıklaması:
- 1.474–1.522: yalnızca görünür metin (F2, F5).
- 1.727–2.025: menü veya gizli öğeler dahil (F3, F4).
- 2.465–2.662: KVKK penceresi dahil (F5'in parantez içi değeri, F1).

Karar verirken görünür kelime sayısı (yaklaşık 1.500) ve telefon yüksekliği (yaklaşık 18.000 px) kullanılmalı. Ortak yargı: ana sayfa uzun; kelime sayısı makul; sorun bölümlerin sırası ve görsel blokların yer kaplaması.

---

## 5. Yapay zekâ metni konusunda tutumumuz

**Diğer firmalarla katılıyoruz.**
- Google ve Bing metni yapay zekâyla yazıldığı için cezalandırmıyor. Hedef aldıkları şey, ölçekli üretilmiş, değer katmayan ve denetimden geçmemiş içerik ("scaled content abuse").
- HijyenLab metinleri şirkete özgü rakamlar içeriyor: koli adetleri, palet hesapları, blog 12'deki tüketim formülü. Bu yüzden spam sayılma riski **düşük**.
- Sıralama potansiyeli ise **orta**. Bunun nedenleri:
  - kalıp girişler ("İyi haber:" / "The good news", "Bu yazıda", "Peki…?");
  - adı verilmeyen dermatolog alıntısı;
  - fiziksel olarak anlamsız mikrodalga cümlesi;
  - sayfadan sayfaya kopyalanan cümle blokları;
  - 11 dilde aynı 13 yazı;
  - yazar, tarih ve gerçek fotoğrafın olmaması.
- Bizim ek ölçümümüz: İngilizce metinlerde 151 açık yazılmış biçime karşılık yalnızca 2 kısaltma var ("do not" yerine "don't" neredeyse hiç kullanılmamış). Bu da yazılı bir makine tonu veriyor.

**Ne yapılmalı:**
1. Her metin bir insan editörün olgu kontrolünden geçmeli. Öncelik: mikrodalga, 1959 tarihi, dermatolog alıntısı, "2 yıl nemli", CE ve geri dönüşüm iddiaları.
2. Kalıp girişler temizlenmeli; yazılar somut bir sahne ya da rakamla açılmalı.
3. Yazar (`Person`), `datePublished` ve `dateModified` eklenmeli. Blog, WordPress "yazı" (post) türünde kurulmalı.
4. Her yazıya en az bir birinci elden öğe eklenmeli: üretim fotoğrafı, izinli müşteri verisi ya da kendi yapılan bir test.
5. Pazar başına 2–3 yerel konu yazılmalı. 154 sayfanın birebir çevirisi zamanla azaltılmalı.
6. Kopyalanan bilgi blokları ortak bir "hızlı bilgiler" bileşenine alınmalı. Bu bakım yükünü de azaltır (F4-37).
