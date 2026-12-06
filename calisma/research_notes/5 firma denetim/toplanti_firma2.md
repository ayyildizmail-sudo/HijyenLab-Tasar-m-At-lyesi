# Toplantı turu (2. tur): Firma 2'nin görüşü

**Firma 2:** Avrupa merkezli, çok dilli ve uluslararası SEO ajansı
**Tarih:** 6 Aralık 2026
**Yöntem:** Firma 1, 3, 4 ve 5'in raporları okundu. Kritik ve yüksek önemdeki iddiaların çoğu teslim dosyalarında (`calisma/teslim/`) yeniden kontrol edildi; bir kısmı Playwright ile ölçüldü (betikler: `denetim5/f2/`). Hiçbir teslim dosyası değiştirilmedi, git komutu çalıştırılmadı. Kendimiz kontrol etmediğimiz iddialar "doğrulanmadı" diye işaretlendi.

**Tutum kısaltmaları:** K = Katılıyorum · KS = Kısmen katılıyorum · KM = Katılmıyorum

---

## 1. Diğer firmaların bulgularına tutumumuz

### 1.1 Firma 1

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F1-01 (Atölye talep kaydetmiyor) | K | Bunu kaçırmıştık. Kritik. Kontrol ettik: TR ana sayfadaki iframe "DENEME" sürümünü açıyor ve talep hiçbir yere gitmiyor. Diğer 10 dilde bu bölüm WhatsApp akışına çevrilmiş, yani sorun yalnızca TR'de var (F3-02, F4-02 ve F5-01 ile aynı konu). |
| F1-02 (AR'de 10.000 px yatay kaydırma) | K | Bizim F2-24 ile aynı. Neden AR satır 1187'deki tuzak alanı `left:-9999px`. Bu alanı yalnızca kendi test sarmalayıcımızda nötralize edince ilk ekran düzeldi. |
| F1-03 (CE iddiası) | K | Bizim F2-14 ile aynı. Islak havlu kozmetik ürün sayılır (1223/2009); CE işareti bu ürüne uygulanmaz. |
| F1-04 (40'tan fazla logo, izin yok) | K | Bizim F2-12 ve F2-22 ile örtüşüyor. Kamu kurumu logoları ayrıca risk taşıyor. |
| F1-05 (üstünlük iddiası) | K | Bizim F2-15 ile aynı. AB 2024/825 sayılı yönerge ve Türk reklam mevzuatı kanıt istiyor. |
| F1-06 (görseller kişisel GitHub hesabında) | K | Bizim F2-21 ile aynı. |
| F1-07 (GDPR ve Impressum yok) | K | Bizim F2-18 ile aynı. |
| F1-08 ("kendi tesisimiz" var, tesis görseli yok) | K | Doğru, E-E-A-T açısından en zayıf nokta. Bizim F2-34 ve F2-36'da da geçiyor. |
| F1-09 ("Sizi arayalım" WhatsApp açıyor) | K | Kontrol ettik. Formun gönderim JS'i WhatsApp'a gidiyor; PHP uç noktası kurulmazsa e-posta kaydı da yok. |
| F1-10 (canonical TR'yi gösteriyor) | K | Bizim F2-01 ile aynı. |
| F1-11 (çelişen iki kurulum yöntemi) | K | F3-29, F4-28 ve F5-30 ile aynı konu. Kontrol ettik: `EK_AYRINTILI_TALIMAT.txt` bölüm bölüm yapıştırmayı ve uploads klasörünü tarif ediyor; bu, `WEBMASTER_TALIMATI.txt` ile çelişiyor. |
| F1-12 (231 sayfa elle kurulum, tek kaynak yok) | K | Bizim F2-36 ile aynı. |
| F1-13 (oshibori şemasında `inLanguage ja`) | K | Doğruladık. TR blog dosyasında `"inLanguage":"ja"` var. Bunu kaçırmıştık. |
| F1-14 (blogda tarih ve insan yazar yok) | K | Bizim F2-07 ile aynı; `datePublished` yok. |
| F1-15 (şema iki kaynaktan) | K | Bizim F2-08 ile aynı. |
| F1-16 (mikrodalga talimatı) | K | Bizim F2-17 ile aynı. |
| F1-17 (kaynaksız hesap varsayımı ve fiyat) | KS | Hesaplar örnek olarak işaretlenirse sorun azalır. "Kaynaksız" demek fazla sert; varsayım olduğu belirtilmeli. |
| F1-18 (ihracat koşulları farklı) | K | En az sipariş ve palet bilgisi dillere göre değişiyor. Bizim F2-16'yı tamamlıyor. |
| F1-19 (AR'de hitap tutarsızlığı) | K | Doğruladık: "علامتك" tekil hitap, metnin geri kalanı çoğul ya da resmî. Anadil editörümüz de aynı görüşte. |
| F1-20 (AR'de e-posta kırılıyor, satır aralığı dar) | KS | Satır aralığını biz de dar gördük. E-posta kırılmasını tuzak alanı düzeltildikten sonra yeniden ölçmek gerekiyor; şu an taşma her şeyi bozuyor. Doğrulanmadı. |
| F1-21 (telefonda ilk ekran kalabalık) | K | Bizim F2-27 ile aynı (çerez şeridi ve dil şeridi). |
| F1-22 (pasif sekme kontrastı) | K | Ölçtükleri 3,44:1 değeri bizim F2-27'deki gözlemimizi rakamla teyit ediyor. |
| F1-23 (ürün sayfalarında lazy yükleme yok) | K | Doğruladık: ürün sayfalarında `loading="lazy"` hiç yok. |
| F1-24 (92 KB satır içi CSS tekrarı) | K | Bizim F2-35 ile aynı. |
| F1-25 (Google Fonts dışarıdan) | K | Bizim F2-30 ile aynı (LG München kararı). |
| F1-26 (başlıkların bir kısmı uzun) | K | Bizim F2-09 ile aynı. |
| F1-27 (ana sayfa uzun, blog kısa) | K | Bizim F2-33 ve F2-34 ile aynı. Rakam farkları için 4. bölüme bakın. |
| F1-28 (Consent Mode gelişmiş kipte) | K | Bizim F2-29 ile aynı. |
| F1-29 (FAQ zengin sonuç beklentisi) | KS | Konu doğru ama önemi düşük değil: 7 Mayıs 2026'dan beri FAQ zengin sonucu hiçbir sitede gösterilmiyor. Talimat webmastera "hatasız görünmeli" dediği için yanlış bir kabul ölçütü veriyor. Önemi orta. |
| F1-30 (`llms.txt` eksik ve tutarsız) | K | "80°C" ile sitedeki "70–80°C" farkını biz de gördük. |
| F1-31 (form PHP zayıflıkları) | K | Bizim F2-31 ile aynı. |
| F1-32 (otomatik oynayan video) | K | Hareket hassasiyeti ve veri tüketimi açısından doğru. Önemi düşük. |
| F1-33 (ürün sayfalarında emoji ikon) | K | Platforma göre farklı görünür; marka tutarlılığını bozar. |
| F1-34 (AR paket görselinde ölçü yönü) | KS | Olası bir sorun. Görseli kontrol etmedik, doğrulanmadı. |
| F1-35 (görsel dosya adları Türkçe) | KS | Doğru, ama SEO etkisi çok küçük. Alt metinler dile özel olduğu için öncelik değil. |
| F1-36 (bölüm kimlikleri karışık) | K | Düşük önem; bakımda kafa karıştırır. |
| F1-37 (`#cerez-ayarlari` çapası yok) | K | Doğru. Bu bağlantı onay tercihini değiştirmenin tek yolu olduğu için GDPR açısından düşükten biraz daha önemli. |
| F1-38 (üç blog yazısında görsel yok) | K | Düşük önem. |
| F1-39 (fotoğraf lisansı belirsiz) | KS | Lisans belirsiz değil, belli: kaynak dosyalarda (`calisma/acilis/otel-dil/kaynak.json`) CC BY ve CC BY-SA yazıyor, ve `NOTLAR.md` satır 305 atfın bilerek gösterilmediğini söylüyor. Bu yüzden önem düşük değil, kritik (F3-03). |
| F1-40 (hero alt metni genel geçer) | K | Bizim F2-04 ile uyumlu. |
| F1-41 (blog girişlerinde kalıp cümle) | K | F4-38 ve F5-13 ile aynı. |
| F1-42 (sayfalar arası tekrar eden cümleler) | K | F5-12 ile aynı. |
| F1-43 (deneyim izi zayıf) | K | Bizim yapay zekâ bölümümüzle aynı sonuç. |
| F1-44 (kurulum yükü, 27–30 saat) | KS | Tespit doğru, ama süre düşük tahmin edilmiş. 4. bölüme bakın. |
| F1-45 (hata riskinin yoğun olduğu yerler) | K | F5-32 ile aynı ve kapsamlı. |
| F1-46 (11 dilde metin değiştirmek) | K | F3-38, F4-37 ve F5-31 ile aynı. |

### 1.2 Firma 3

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F3-01 (AR'de boş ilk ekran, yatay kayma) | K | Bizim F2-24 ile aynı. |
| F3-02 (ana çağrı deneme sürümüne gidiyor) | K | F1-01 ile aynı. Kritik. |
| F3-03 (CC BY fotoğraflarda atıf yok) | K | Doğruladık ve bu toplantının en önemli yeni bulgusu. Kaynak listesinde Flickr CC BY ve CC BY-SA lisansları yazıyor; sayfalarda atıf yok. `NOTLAR.md` satır 305 atfın bilerek kaldırıldığını gösteriyor. CC BY, atıf olmadan kullanılırsa lisans sona erer. Kritik. |
| F3-04 (marka sahneleri ilişki ima ediyor) | K | Bizim F2-12 ile örtüşüyor; ilişki ima eden sahne riski artırıyor. |
| F3-05 (gerçek ürün, tesis ve ekip fotoğrafı yok) | K | E-E-A-T için en önemli eksik. |
| F3-06 (9 dil İngilizce OG görseli alıyor, 220 sayfada yok) | K | Sosyal paylaşım için doğru tespit. Arama sıralamasına etkisi yok; önemi orta-yüksek. |
| F3-07 (OG görseli ürünü göstermiyor) | KS | Pazarlama açısından doğru, ama bu bir tercih konusu. Önemi orta. |
| F3-08 ("Türkiye'nin en iyi" iddiası) | K | Bizim F2-15 ile aynı. |
| F3-09 ("her ülkeye ihracat" listeyle çelişiyor) | K | Doğru. Bizim F2-16 ile birlikte düzeltilmeli. |
| F3-10 (görseller github.io'dan) | K | Bizim F2-21 ile aynı. |
| F3-11 (`inLanguage ja`) | K | F1-13 ile aynı; doğruladık. |
| F3-12 (ürün ve blogda olay ölçümü yok) | K | Doğruladık: olay kodu yalnızca ana sayfada var. 220 sayfadaki WhatsApp ve telefon tıklamaları GA4'e düşmüyor. Bunu kaçırmıştık. |
| F3-13 (pasif sekme kontrastı) | K | F1-22 ile aynı (2,6–3,4:1). |
| F3-14 (Blinker'da Kiril, Yunan, Arap harfi yok) | K | Bizim F2-25 ile aynı. |
| F3-15 (SSS beklentisi, Product ve Breadcrumb yok) | K | Bizim F2-07 ile aynı. |
| F3-16 (blogda yazar, tarih, uzman yok) | K | F1-14 ile aynı. |
| F3-17 (mikrodalga talimatı) | K | Bizim F2-17 ile aynı. |
| F3-18 (doğrulanması gereken ürün iddiaları) | K | F4-21 ve F5-06 ile aynı. |
| F3-19 (teknik verilerde küçük çelişkiler) | K | `llms.txt`'deki 80°C örneği bunlardan biri. |
| F3-20 (H1 genel ve anahtar kelimesiz) | K | Bizim F2-04 ile aynı. |
| F3-21 (sahne fotoğrafları tonal bağlanmıyor) | KS | Tasarım görüşü, kanıtı öznel. CC fotoğraflar zaten değişmek zorunda olabilir (F3-03); bu düzeltme o sırada yapılabilir. |
| F3-22 (ana sayfa ile diğer sayfalarda farklı çerez şeridi) | K | Bizim F2-28 ile aynı. |
| F3-23 (26 başlık uzun, 2 açıklama uzun) | K | F4-13 ile aynı rakam. |
| F3-24 (H1 çakışma riski) | K | Tema başlığı H1 basarsa çift H1 olur. Tema görülmeden doğrulanamaz; risk olarak doğru. |
| F3-25 (okuma süreleri şişirilmiş) | K | Doğruladık: blog 01 yaklaşık 406 kelime, ama okuma süresi gerçek süreden yaklaşık 4 dakika uzun yazılmış. |
| F3-26 (otomatik oynayan video) | K | F1-32 ile aynı. |
| F3-27 (Instagram için iniş sayfası yok) | KS | İş açısından iyi öneri, ama bu bir eksik iş kalemi, site hatası değil. |
| F3-28 (çeviriler Türkçe sloganları birebir taşıyor) | K | Bizim F2-05 ve F2-19 ile aynı. |
| F3-29 (eski bölüm dosyaları pakette) | K | F1-11 ile aynı. |
| F3-30 (AR blog adresleri İngilizce) | K | Bizim F2-11 ile aynı. |
| F3-31 (küçük dokunma hedefleri) | K | F4-31 ile aynı. |
| F3-32 (Pantone 2027 bakım isteyecek) | K | Bizim F2-20 ile aynı. |
| F3-33 (Organization iki kez) | K | Bizim F2-08 ile aynı. |
| F3-34 (vaatler çok tekrar ediyor) | K | Bizim F2-33 ile aynı. |
| F3-35 (ana sayfa 21–24 ekran) | K | Bizim ölçümümüzle uyumlu. |
| F3-36 (HTML ağır, CSS tekrarı) | K | Bizim F2-35 ile aynı. |
| F3-37 (35–50 saatlik kurulum) | K | Bizim tahminimize en yakın değer; 4. bölüme bakın. |
| F3-38 (tek metin değişikliği 50'den fazla sayfa) | K | F5-31 ile aynı. |

### 1.3 Firma 4

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F4-01 (AR tuzak alanı, 10.000 px) | K | Bizim F2-24 ile aynı. |
| F4-02 (TR ana çağrı "DENEME" prototipini açıyor) | K | Bir ayrıntı ekliyoruz: sorun yalnızca TR'de var; diğer 10 dilde bu bölüm WhatsApp akışına çevrilmiş. |
| F4-03 (görseller kişisel GitHub Pages'te) | K | Bizim F2-21 ile aynı. |
| F4-04 (masaüstü CLS 0,18–0,26) | K | Biz TR'yi en-US yerel ayarıyla ölçtük ve 0,267 bulduk. Kayan öğeler `hl-dil-a/hl-dil-m` (dil öneri şeridi) ile `hl-ic/hl-cerceve/hl-sol`. EN'de aynı ölçüm 0 çıktı. Yani nedeni büyük olasılıkla dil öneri şeridinin sonradan eklenmesi (bizim F2-10). |
| F4-05 (telefonda LCP 4,1–4,5 s) | K | Başlık kodu, GTM ve fontlar dahil edildiği için en gerçekçi ölçüm bu. 4. bölüme bakın. |
| F4-06 (otomatik oynayan video) | K | F1-32 ile aynı. |
| F4-07 (kontrast ve bağlantı ayırt edilebilirliği) | K | F1-22 ve F3-13 ile uyumlu. |
| F4-08 (gizlilik diyaloğunun adı "Kapat") | K | Doğru; ekran okuyucu diyaloğun ne olduğunu anlamıyor. |
| F4-09 (BlogPosting'de tarih yok, yazar şirket) | K | Bizim F2-07 ile aynı. |
| F4-10 (FAQPage yalnızca devlet ve sağlık sitelerinde) | KS | Bilgi eski. Google 7 Mayıs 2026'dan beri FAQ zengin sonucunu hiçbir sitede göstermiyor; devlet ve sağlık istisnası da kalktı (F5-21 doğru). Şemanın kendisi zarar vermez, ama "zengin sonuç" beklentisi tamamen bırakılmalı. |
| F4-11 (kurum şeması üç kaynaktan) | K | Bizim F2-08'i genişletiyor (`llms.txt` de dahil). |
| F4-12 (ES ana sayfa ve ıslak mendil başlığı aynı) | K | Doğruladık. Aynı başlık iki sayfayı birbirine rakip yapar. Bunu kaçırmıştık. |
| F4-13 (26 başlık 60 karakteri aşıyor) | K | F3-23 ile aynı. |
| F4-14 (AR blog adresleri İngilizce) | K | Bizim F2-11 ile aynı. |
| F4-15 (canlıda soft-404; `llms.txt` olmayan sayfaya bağlanıyor) | K | Doğruladık: canlı sitede olmayan bir adres 301 ile ana sayfaya gidiyor. Bu, kurulum sırasındaki hatalı bağlantıları gizler ve Google bunu soft-404 olarak işaretler. Bunu kaçırmıştık. |
| F4-16 (x-default talimat ile canlı farklı) | K | Bizim F2-02 ile aynı. |
| F4-17 (kanıtsız üstünlük iddiaları) | K | F1-05 ile aynı. |
| F4-18 (CE işareti yanıltıcı) | K | Bizim F2-14 ile aynı. |
| F4-19 (geri dönüşüm iddiası) | K | Bizim F2-13 ile aynı. |
| F4-20 (mikrodalga cümlesi) | K | Bizim F2-17 ile aynı. |
| F4-21 (kanıt bekleyen teknik iddialar) | K | F3-18 ile aynı. |
| F4-22 (form PHP zayıflıkları) | K | Bizim F2-31 ile aynı. Vekil sunucu arkasında IP sınırının yanlış çalışması iyi bir ek tespit. |
| F4-23 (Google Fonts dışarıdan, iki kez) | K | Bizim F2-30 ile aynı. |
| F4-24 (izinden önce çerezsiz ölçüm isteği) | K | Bizim F2-29 ile aynı (advanced kip). |
| F4-25 (oshibori sayfalarında kapanmamış div) | K | Doğruladık: 59 açılış, 58 kapanış div. Elementor bileşeninde düzeni bozabilir. |
| F4-26 (iletişim formunda iç içe kapsayıcı) | KS | Düşük önem. Görsel etkisini doğrulamadık. |
| F4-27 (AR yazı tipi yüklenmiyor) | K | Bizim F2-25 ile aynı. |
| F4-28 (paketler dağınık; `seo-basliklar.txt` ve `llms.txt` ana zip'te yok) | KS | Dağınıklık ve çelişki konusunda katılıyoruz (F1-11). Bu iki dosyanın ana zip'te olmadığı iddiasını kontrol etmedik; doğrulanmadı. |
| F4-29 (büyük görseller, ürünlerde lazy yok) | K | F1-23 ile aynı; doğruladık. |
| F4-30 (başka marka ve kamu logoları maketlerde) | K | F1-04 ile aynı. |
| F4-31 (küçük dokunma hedefleri) | K | F3-31 ile aynı. Bizim F2-26 da (yukarı çık düğmesi) aynı grupta. |
| F4-32 (BreadcrumbList yok) | K | Bizim F2-07 ile aynı. |
| F4-33 (kurum şeması yalnızca Türk pazarı) | K | AB pazarları için bizim de görüşümüz bu; F1-18 ile birlikte düzeltilmeli. |
| F4-34 (21–24 ekran) | K | Bizim ölçümümüzle aynı. |
| F4-35 (hız özeti) | K | Önlemler bizimkilerle örtüşüyor. |
| F4-36 (kurulum yükü, "aynı gün" gerçekçi değil) | K | Bizim F2-36 ile aynı. 45–60 saat tahminini üst sınır olarak görüyoruz. |
| F4-37 (bakım 11 kat iş) | K | F5-31 ile aynı. |
| F4-38 (kalıp ifadeler, tek tip iskelet) | K | Kanıtlar ("İyi haber:" 3 dilde) ve karşı kanıtlar (ürün verisi) dengeli. İngilizcede kısaltma oranının çok düşük olması (151'e 2) bizim İngilizce editörümüzün gözlemiyle aynı. |
| F4-39 (E-E-A-T zayıf) | K | Bizim yapay zekâ bölümümüzle aynı. |

### 1.4 Firma 5

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F5-01 (teklif aracı talep kaydetmiyor) | K | F1-01 ile aynı. |
| F5-02 ("Sizi arayalım" WhatsApp açıyor) | K | F1-09 ile aynı. |
| F5-03 (yabancı bloglar olmayan "Design Studio"ya yönlendiriyor) | K | Doğruladık: EN blogda "Design Studio" sırasıyla 5, 4, 3 ve 1 kez geçiyor; yabancı ana sayfalarda böyle bir bölüm yok. Bunu kaçırmıştık. |
| F5-04 (üstünlük iddiası, referanslarla ima edilen onay) | K | F1-04 ve F1-05 ile aynı. |
| F5-05 (mikrodalga "100°C'de 10 saniye") | K | Bizim F2-17 ile aynı. |
| F5-06 (kanıt gerektiren ürün iddiaları) | K | F4-21 ile aynı. |
| F5-07 (adı verilmeyen dermatolog alıntısı) | K | Doğruladık. Uzman alıntısı kaynaksız olunca E-E-A-T açısından zarar verir. Ya kaynak verilmeli ya da cümle kaldırılmalı. |
| F5-08 (blog 06 "açık rakamlarla" diyor ama fiyat yok) | KS | Başlık ile içerik arasındaki uyumsuzluk doğru. Fiyat yayımlamak ise müşterinin ticari kararı; başlığın değiştirilmesi de yeterli. |
| F5-09 (H1 genel geçer) | K | Bizim F2-04 ile aynı. |
| F5-10 (mobil ilk ekranı şeritler kaplıyor) | K | Bizim F2-27 ile aynı. |
| F5-11 (üretici olduğunu kanıtlayan içerik yok) | K | F3-05 ile aynı. |
| F5-12 (kopya cümle blokları) | K | F1-42 ile aynı. |
| F5-13 (kalıp giriş cümleleri) | K | F4-38 ile aynı. |
| F5-14 (oshibori tarihçesinde doğrulanamayan tarih) | KS | Kaynaksız tarih riskli, katılıyoruz. Tarihin yanlış olduğunu ise kendimiz doğrulamadık; doğrulanmadı. |
| F5-15 (Türkçe ve arayüz metni sorunları) | K | Küçük ama düzeltilmesi kolay. |
| F5-16 (görseller github.io'dan) | K | Bizim F2-21 ile aynı. |
| F5-17 (ana sayfa Blinker yüklemiyor, alt sayfalar yüklüyor) | K | Bizim F2-25 ile aynı; temaya bağımlılık. |
| F5-18 (zayıf odak göstergesi, emoji ikon) | K | Erişilebilirlik açısından doğru. |
| F5-19 (AR'de hero aynalanmamış) | KS | Dosya tek başına, `dir` olmadan açılırsa aynalanmıyor. Ama html öğesinde `dir="rtl"` olduğunda hero doğru aynalanıyor (görüntümüz: `f2/ana-ar-masa-ilk.png`). Asıl sorun, yönün temaya ve WPML'e bırakılması (bizim F2-32). Kurulum kontrol listesine "AR'de `<html dir="rtl">` var mı" maddesi eklenmeli. |
| F5-20 (üç TR blog başlığı uzun) | K | F3-23 ile aynı. |
| F5-21 (FAQ beklentisi güncel değil, tarih eksik) | K | Doğru ve en güncel bilgi bu: FAQ zengin sonucu 7 Mayıs 2026'dan beri tamamen kalktı. |
| F5-22 (başlıklar JS ile yazılıyor) | K | Bizim F2-09 ile aynı. Google JS'i işler, ama başka arama motorları ve sosyal önizlemeler işlemeyebilir. |
| F5-23 (AB'de yalnızca KVKK) | K | Bizim F2-18 ile aynı. |
| F5-24 (ürünlerde lazy yok) | K | F1-23 ile aynı. |
| F5-25 (ana sayfa uzun; sosyal kanıt ve fiyat aracı aşağıda) | K | Bizim F2-33 ile aynı. |
| F5-26 (ürün ve bazı blog sayfaları kısa) | K | Bizim F2-34 ile aynı. |
| F5-27 (hero'da CLS 0,16–0,20) | K | F4-04 ile aynı konu; nedeni dil öneri şeridi (yukarıya bakın). |
| F5-28 (HTML ağır, CSS tekrarı) | K | Bizim F2-35 ile aynı. |
| F5-29 (görseller dış alan adında, tema yükü bilinmiyor) | K | Doğru: tema görülmeden kesin hız sonucu verilemez. |
| F5-30 (iki talimat çelişiyor) | K | F1-11 ile aynı. Çift çerez kodu riski bizim F2-28 ile örtüşüyor. |
| F5-31 (bakım maliyeti yüksek) | K | Senaryo ve öneri (tek değişken nesnesi, kısa kodlar, yerel bloklar) bizim görüşümüzle aynı. |
| F5-32 (yüksek hata riskli noktalar) | K | CSV ile toplu içe aktarma ve "önce alt sayfalar, sonra ana sayfa" önerisi bizce en doğru yol. |
| F5-33 (paket yapısı karışık) | K | F1-11 ile aynı. |

---

## 2. Kendi bulgularımızda yaptığımız değişiklikler

**Güncellenenler:**
- **F2-07:** SSS kısmı güncellendi. Google FAQ zengin sonucunu 7 Mayıs 2026'dan beri hiçbir sitede göstermiyor. Talimattaki "SSS hatasız görünmeli" kabul ölçütü kaldırılmalı. Önem: orta, değişmedi.
- **F2-24:** Kritik olarak kalıyor. Dört firma da aynı sonuca vardı.
- **F2-27:** Kontrast bulgusu F1 ve F3'ün ölçümleriyle teyit edildi (3,44:1 ve 2,6–3,4:1).
- **F2-35:** LCP değerlendirmemiz F4'ün ölçümüyle güncellendi. Bizim 2,75–3,0 saniyelik değerimiz başlık kodunu, GTM'i ve temayı içermiyordu. Gerçek telefon LCP'si büyük olasılıkla 4 saniyenin üstünde. Önemi ortadan yükseğe çıktı.
- **F2-10:** Önemi yükseldi. Dil öneri şeridi, masaüstündeki 0,18–0,27'lik CLS'in de ana nedeni.
- **F2-21:** Önemi değişmedi (yüksek). CC fotoğrafların değiştirilmesi gerekirse görseller zaten yeniden yükleneceği için bu iş F3-03 ile birlikte yapılmalı.
- **F2-15 ve F2-17:** Değişmedi.

**Kaçırdığımız ve kabul ettiğimiz konular:**
- CC BY fotoğraflarda atıf yok (F3-03). **Kritik.**
- TR Atölye'nin talep kaydetmemesi (F1-01 ve diğerleri). **Kritik.**
- `inLanguage ja` (F1-13 ve F3-11).
- Ürün sayfalarında lazy yükleme yok (F1-23).
- Ürün ve blogda olay ölçümü yok (F3-12).
- ES başlık yinelemesi (F4-12).
- Canlı sitede soft-404 (F4-15).
- "Design Studio" tutarsızlığı (F5-03).
- Div dengesizliği (F4-25).
- Adı verilmeyen dermatolog alıntısı (F5-07).

**Geri çektiğimiz bulgu:** Yok.

---

## 3. Ortak öncelik listesi (15 madde)

| # | Önem | Madde | İlgili bulgular |
|---|---|---|---|
| 1 | Kritik | AR'deki tuzak alanı yatay taşmayı düzeltin: `left:-9999px` yerine `clip` veya `inset-inline-start` kullanın. Tuzak alanı 11 dilde aynı, düzeltme hepsine uygulanmalı. | F2-24, F1-02, F3-01, F4-01 |
| 2 | Kritik | TR Atölye'yi talep kaydeden bir akışa çevirin. Kısa vadede diğer dillerdeki gibi WhatsApp ve e-posta akışına geçin; "DENEME" sürümünü yayından kaldırın. | F1-01, F3-02, F4-02, F5-01 |
| 3 | Kritik | CC BY ve CC BY-SA fotoğraflara fotoğrafçı adı, lisans ve bağlantı ekleyin ya da bu fotoğrafları lisanslı veya kendi fotoğraflarınızla değiştirin. | F3-03, F1-39 |
| 4 | Kritik | Canonical, hreflang ve x-default'u düzeltin. WPML'de 231 sayfanın bağlandığını yayından sonra tarama aracıyla kontrol edin. | F2-01, F2-02, F2-03, F1-10, F4-16 |
| 5 | Yüksek | Marka ve kamu kurumu logoları için yazılı izin alın ya da logoları kaldırın. Referans iddialarını dillerde tutarlı hâle getirin. | F1-04, F3-04, F4-30, F5-04, F2-12 |
| 6 | Yüksek | CE, geri dönüşüm ve "en iyi" iddialarını kaldırın ya da kanıtlayın. Mikrodalga talimatını düzeltin ve güvenlik uyarısı ekleyin. Dermatolog alıntısına kaynak verin. | F2-13, F2-14, F2-15, F2-17, F4-17…F4-21, F5-07 |
| 7 | Yüksek | Formu önce e-postaya bağlayın (PHP ve SMTP kurulumu), WhatsApp'ı ikinci seçenek yapın. PHP'deki köken ve IP zayıflıklarını kapatın. | F1-09, F5-02, F2-31, F4-22 |
| 8 | Yüksek | Görselleri ve logoyu kişisel GitHub Pages'ten kendi alan adına taşıyın. | F2-21, F1-06, F3-10, F4-03, F5-16 |
| 9 | Yüksek | AB için GDPR gizlilik eki, DE için Impressum, AB için basic Consent Mode. Google Fonts'u yerelden sunun. `#cerez-ayarlari` bağlantısını çalışır hâle getirin. | F2-18, F2-29, F2-30, F1-07, F1-37, F4-24 |
| 10 | Yüksek | Dil öneri şeridinin yol açtığı CLS'i giderin (yer ayırın ya da şeridi alta alın). LCP için hero görselini preload edin, ortak CSS'i tek dosyaya taşıyın, ürün sayfalarında lazy yükleme ekleyin. | F2-10, F2-35, F4-04, F4-05, F5-27, F1-23 |
| 11 | Yüksek | Tek talimat, tek paket, eski dosyaları arşive alın. Yayını aşamalı yapın: önce alt sayfalar, sonra ana sayfa ("aynı gün" şartı kalkar). Canlıdaki soft-404 yönlendirmesini kapatın. | F1-11, F5-30, F5-32, F4-15, F4-36 |
| 12 | Orta | Şema temizliği: `inLanguage` düzeltmesi, blogda tarih ve yazar, Product ve BreadcrumbList, tek Organization kaynağı. Oshibori sayfalarındaki div dengesizliğini giderin. | F1-13, F2-07, F2-08, F4-09, F4-25 |
| 13 | Orta | H1'e ve başlıklara pazara göre anahtar kelime koyun. ES başlık yinelemesini, "Design Studio" bağlantılarını ve uzun başlıkları düzeltin. Başlıkları JS'e bırakmayın. | F2-04, F2-05, F4-12, F5-03, F3-23, F5-22 |
| 14 | Orta | Olay ölçümünü site geneline taşıyın. Kiril, Yunan ve Arap harfleri için yazı tiplerini (Commissioner, Arapça font) talimata ekleyin. AR'de `dir="rtl"` kontrolünü kurulum listesine ekleyin. | F3-12, F2-25, F3-14, F4-27, F2-32 |
| 15 | Orta | E-E-A-T: tesis ve ürün fotoğrafları, insan yazar, belge PDF'leri. Kalıp ifadeleri temizleyin, okuma sürelerini düzeltin, ana sayfayı kısaltın. | F3-05, F4-39, F4-38, F3-25, F2-33 |

---

## 4. Rakam farkları: hangisi daha doğru?

**Telefonda LCP**

| Kaynak | Değer | Yöntem |
|---|---|---|
| F4 | 4,1–4,5 s | Başlık kodu, GTM ve fontlar dahil; ağ kısıtlı |
| F2 (biz) | 2,75–3,0 s | HTML ağ kısıtıyla sunuldu; başlık kodu yok |
| F1, F5 | 1,2–1,4 s | `file://` ile açıldı |

- **En gerçekçi değer F4'ünki.** Gerçek sayfada başlık kodu, GTM ve fontlar da yüklenecek.
- `file://` ölçümleri HTML'in iniş süresini hiç saymadığı için iyimser. Ana sayfa HTML'i 226–252 KB; yavaş 4G'de yalnızca bu bile yaklaşık 1 saniye.
- Üç ölçümün hiçbiri WordPress temasını içermiyor (F5-29). Bu yüzden gerçek değer muhtemelen 4,5 saniyenin de üstünde. Kesin rakam yayından sonra sahadan ölçülmeli (CrUX veya PageSpeed Insights).

**Kurulum süresi**

| Kaynak | Değer |
|---|---|
| F1 | 27–30 saat |
| F3 | 35–50 saat |
| F4 | 45–60 saat |
| F5 | 30–40 saat |

- **Uzlaşma önerimiz 35–50 saat.**
- F1'in tahmini düşük: sayfa başına yaklaşık 6 dakika hesaplıyor; WPML bağlama, kalıcı bağlantılar, SEO alanları ve kontrol süresi dahil değil.
- F4'ün 45–60 saati, hatasız kontrol ve düzeltme turunu da sayıyor. Bunu gerçekçi bir üst sınır olarak görüyoruz.
- CSV ile toplu içe aktarma yapılırsa (F5-32) süre belirgin şekilde kısalır. Bu, tahmin olarak işaretlenmeli; doğrulanmadı.

**Telefon numarası geçişleri (bakım yükü örneği)**

- Bizim değerimiz 140 dosya ve 421 geçiş. F4 ve F5'in değeri 77 dosya ve 246 geçiş.
- Fark arama deseninden geliyor: biz boşluklu yazımları da (ör. `0 5xx xxx xx xx`) saydık; 77/246 yalnızca bitişik deseni sayıyor.
- **Bakım yükü için doğru rakam daha kapsamlı olanı (140/421).** Çünkü numara değişirse bütün yazım biçimleri değiştirilmek zorunda.

**Sayfa uzunluğu**

- Ekran yüksekliğinde firmalar uyumlu: telefonda yaklaşık 18–20 bin px, yani yaklaşık 21–24 ekran boyu.
- Kelime sayılarındaki fark, KVKK penceresinin sayıma dahil edilip edilmemesinden kaynaklanıyor. KVKK metni gizli bir diyalogda duruyor.
- **Okuyucunun gördüğü uzunluk için KVKK hariç sayım daha doğru.** Toplam HTML ağırlığı için ise KVKK dahil sayım anlamlı.

---

## 5. Yapay zekâ metni sonucu

**Katılıyoruz.** Dört firma da aynı sonuca vardı:
- Arama motorları bir metni "yapay zekâ ile yazıldı" diye cezalandırmıyor. Google'ın Şubat 2023 açıklaması ve "scaled content abuse" politikası bunu açıkça söylüyor.
- Cezalandırılan şey, insan katkısı ve özgün bilgi olmadan toplu üretilmiş içerik.
- HijyenLab metinlerinde gerçek ürün verisi çok (ölçüler, gramajlar, koli ve palet adetleri, klişe politikası). Bu yüzden şu an doğrudan bir ceza riski düşük.
- Risk iki yerde: 231 sayfalık şablon yapı (tek tip iskelet, sayfalar arası kopya cümleler) ve deneyim izinin olmaması (yazar, tarih, tesis, gerçek müşteri vakası yok).

**Yapılması gerekenler:**
1. Her blog yazısına gerçek bir yazar adı, kısa biyografi ve yayın ile güncelleme tarihi ekleyin. Bunları şemaya da yazın.
2. Tesis, üretim hattı, ekip ve gerçek ürün fotoğrafları çekin; özellikle "kendi tesisimizde üretiyoruz" iddiasının yanına koyun.
3. Kalıp ifadeleri ("İyi haber:", soru ile açılış, "Sağlıklı, hijyenik çözümler") her yazıda farklı ve somut bir cümleyle değiştirin. Sayfalar arası kopya blokları azaltın.
4. Kaynaksız alıntıları (dermatolog) ve doğrulanamayan tarihleri ya kaynaklandırın ya da kaldırın.
5. Çevirileri anadil editörlerine okutun. Özellikle İngilizcede kısaltmalarla doğal tonu sağlayın. Blog konularını her pazarın arama diline göre uyarlayın (bizim F2-05 ve F2-11).
6. Okuma sürelerini gerçek kelime sayısına göre yeniden hesaplayın.
7. Her yazıya en az bir "sahadan" bölüm ekleyin: gerçek bir müşteri örneği ya da kendi test verisi.
