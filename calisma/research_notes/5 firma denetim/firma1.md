# HijyenLab yeni web sitesi: bağımsız denetim raporu (Firma 1)

**Denetleyen:** Firma 1. Üretici ve B2B sanayi firmalarına kurumsal site yapan ajans.
**Ekip:** Sanat yönetmeni (SY), UI/UX tasarımcı (UX), ön yüz geliştirici (ÖY), kıdemli metin yazarı (MY), SEO uzmanı (SEO)
**Tarih:** 6 Aralık 2026
**Kapsam:** `/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim/` klasöründeki teslim dosyaları. Hiçbir dosya değiştirilmedi. Canlı siteye (eski sürüm) yalnızca canonical, hreflang ve `<html dir>` kontrolü için bakıldı.
**Örneklem:** TR, EN ve AR tam olarak incelendi. DE ve RU ana sayfaları; 6 TR, 1 EN ve 1 AR ürün sayfası; 13 TR blog yazısı; EN ve AR blog örnekleri incelendi. Bağlantı, görsel yolu ve JSON-LD kontrolleri 231 HTML dosyasının hepsinde otomatik olarak yapıldı.
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f1/` (aşağıda kısaca `f1/` olarak geçiyor). Sayfalar, Elementor teması olmadan yalın bir `<html lang dir>` kabuğu içinde 1440×900 ve 390×844 boyutlarında açıldı.

---

## 1. Kısa özet ve genel not

Teslim, ortalama bir ajans işinin belirgin şekilde üstünde. Ürün bilgisi çok somut: ölçü, gramaj, en az sipariş adedi, koli içi adet ve süre veriliyor. Teklif akışı (Atölye, WhatsApp, numune) iyi düşünülmüş. Erişilebilirlik altyapısı (odak stilleri, hareket azaltma, aria etiketleri, kaydırmayı durdurma düğmesi) ve 11 dile yerelleştirilmiş paket görselleri güçlü yanlar. 231 dosyada kırık iç bağlantı ve eksik görsel bulunmadı.

Ancak satış açısından üç kritik açık var:
1. **Fiyat teklifinin asıl yolu (Tasarım Atölyesi) deneme sürümü.** Talepler kaydedilmiyor.
2. **Arapça sayfa telefonda yaklaşık 10.000 px yatay kaydırma üretiyor** (bal küpü alanı hatası).
3. **Güven iddiaları kanıtsız ya da riskli:** ıslak mendilde CE işareti, "Türkiye'nin en iyisi" iddiası, 40'tan fazla marka ve kamu kurumu logosu, üretim tesisi adresinin olmaması.

Ayrıca kurulum çok emek istiyor: 231 sayfa elle yapıştırılacak ve iki ayrı, birbiriyle çelişen talimat var. Bakımı da zor: bir telefon numarası 140 dosyada geçiyor.

| Alan | Not (10 üzerinden) | Kısa gerekçe |
|---|---|---|
| Görsel | 7,5 | Dile göre yerelleştirilmiş paketler, WebP, küçük dosyalar. Ancak görseller kişisel bir GitHub hesabında, referans logolarında izin riski var, emoji ikonlar kullanılmış. |
| Tasarım | 7 | Temiz, tutarlı mavi kimlik, iyi erişilebilirlik altyapısı. Ancak AR'de RTL taşması var, telefonda üst kısım kalabalık, kontrast eksikleri var. |
| Yazılım | 6 | Kırık bağlantı yok, JSON-LD geçerli. Ancak Atölye deneme sürümü, form WhatsApp'a bağımlı, satır içi CSS büyük, ürün sayfalarında lazy-load yok. |
| Metin | 7 | Somut ve satışa dönük. Ancak hukuki risk taşıyan iddialar, kanıtsız rakamlar, AR'de hitap tutarsızlığı ve dil sürümleri arasında farklı referans iddiası var. |
| SEO | 6,5 | Başlık, açıklama, adres ve hreflang planı iyi. Ancak canlıda canonical hatası sürüyor, şema iki kez ekleniyor, blogda tarih ve yazar yok, `inLanguage: ja` hatası var. |
| Yapay zekâ metni riski (yüksek not = düşük risk) | 7,5 | Rakam ve tablo yoğunluğu yüksek, kalıp dil az. Eksik olan: gerçek deneyim izi (müşteri vakası, kişi, tarih, fotoğraf). |
| **Genel** | **6,9** | |

---

## 2. Bulgular

### A) Kritik

**F1-01 · Yazılım · Kritik · Fiyat teklifinin ana yolu (Tasarım Atölyesi) talep kaydetmiyor**
- **Konum:** `SUNUCU_IHTIYAC_LISTESI.txt` satır 4–6 ve 46–48. `hijyenlab-ana-sayfa-tr.html`, `#tasarim-atolyesi` bölümü (iframe `data-src="https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/"`).
- **Kanıt:** Listede "Fiyat hesaplanıyor ama talep kaydı ve e-posta kapalı ('Yerel önizleme hazır. Gönderim yapılmadı.' yazıyor)" ve "drizzle/0003 yalnızca 3 ürünü kabul ediyor; 30×30, 30×35, mendil ve Oshibori talepleri reddediliyor" yazıyor. Canlı iframe kaynağında `<meta name="app-release" content="DENEME">` ve `noindex` var. Buna karşın ana sayfa "fiyat teklifiniz anında hazır" diyor; sayfadaki bütün "Fiyat al" düğmeleri bu kutuya iniyor.
- **Öneri:** Atölye `tasarim.hijyenlab.com` üzerinde, talep kaydı ve e-posta bildirimi açık şekilde canlıya alınmadan ana sayfa yayınlanmamalı. Ya da o zamana kadar Atölye bölümü "WhatsApp'tan logonuzu gönderin" akışıyla değiştirilmeli. Kabul testi: 7 ürünün hepsinde talep info@ adresine düşmeli.
- **Bulan:** Ön yüz geliştirici (UI/UX tasarımcı ile birlikte)

**F1-02 · Yazılım/Tasarım · Kritik · Arapça (RTL) sayfa telefonda yaklaşık 10.000 px yatay kaydırma üretiyor**
- **Konum:** `hijyenlab-ana-sayfa-ar.html` satır 1187. Aynı kod bütün ana sayfalarda var (TR'de satır 1203).
- **Kanıt:** `<input type="text" name="hl-web" ... style="position:absolute;left:-9999px;width:1px;...">`. RTL'de sola taşan öğe kaydırma alanına eklenir. Playwright ölçümü: `dir="rtl"` iken `scrollWidth = 10389 px` (390 px görünümde) ve 11.439 px (1440 px görünümde); LTR'de 390 px. Canlı `/ar/` sayfası `<html dir="rtl" lang="ar">` döndürüyor, yani hata canlıda da oluşacak. Ekran görüntüsünde sayfa bembeyaz açılıyor: `f1/home-ar-telefon.png`. Bal küpü alanı düzeltilince sayfa normal görünüyor: `f1/home-ar-telefon-balpotduzeltilmis.png`.
- **Öneri:** Bal küpü alanında `left:-9999px` yerine görsel olarak gizleyen bir sınıf kullanılmalı (`clip:rect(0 0 0 0);clip-path:inset(50%);overflow:hidden;position:absolute;width:1px;height:1px`), ya da form kapsayıcısına `position:relative;overflow:hidden` verilmeli. 11 dosyanın hepsinde düzeltilmeli.
- **Bulan:** Ön yüz geliştirici

### B) Yüksek

**F1-03 · Metin · Yüksek · Islak mendil ve havlu için CE işareti iddiası**
- **Konum:** `hijyenlab-ana-sayfa-tr.html`, sertifika şeridindeki "Avrupa uygunluk işareti" rozeti ve SSS'deki "GMP ve CE uygundur". `yeni-sayfalar/tr/hijyenlab-rulo-tr.html`, "CE ve GMP uygun". `llms.txt`, "Belgeler: … CE".
- **Kanıt:** AB'de ıslak mendil ve ıslak havlu kozmetik ürün sayılır (Tüzük 1223/2009). Kozmetik ürünler CE işareti kapsamında değildir. CE ancak BM41 ısıtıcı gibi elektrikli cihazlar için anlamlıdır. Hangi ürün için hangi CE uygunluk beyanının bulunduğu teslimde yok (**doğrulanmadı**).
- **Öneri:** CE yalnızca ısıtıcıya bağlanmalı ("BM41 ısıtıcı CE işaretlidir"). Islak ürünler için, belgesi varsa, ISO 22716 (kozmetik GMP) ve AB'ye ihracat için Sorumlu Kişi ve CPNP bildirimi yazılmalı. "GMP" ifadesi hangi standart olduğu belirtilerek açılmalı.
- **Bulan:** Kıdemli metin yazarı

**F1-04 · Görsel/Metin · Yüksek · 40'tan fazla marka ve kamu kurumu logosu izin kanıtı olmadan kullanılıyor; referans iddiası dillere göre değişiyor**
- **Konum:** `#referanslar` bölümündeki logolar (`hl-l-hilton`, `hl-l-hyatt`, `hl-l-fourseasons`, `hl-l-jandarma`, `hl-l-iletisim` [İletişim Başkanlığı], `hl-l-tubitak`, `hl-l-botas`, `hl-l-ibb` vb.). Açılış görselindeki Sheraton ve Swissôtel paketleri. Numune bölümündeki `<p class="hl-kanit">` (her dilde satır 817).
- **Kanıt:** TR: "Sheraton, Swissôtel, Rixos ve Mövenpick'in tercihi." EN/DE/AR/RU/IT: "Sheraton, Swissôtel, **Hilton** and Mövenpick." Aynı iddia dile göre farklı. EN'de TR'de olmayan `hl-l-ep` logosu da var. Ekran görüntüleri: `f1/tr-sec-hl-ref-baslik.png`, `f1/home-tr-masaustu.png`. Kamu kurumu amblemlerinin ve büyük otel zincirlerinin markalarının reklamda kullanımı yazılı izin gerektirebilir (**doğrulanmadı**: izinlerin olup olmadığı bilinmiyor).
- **Öneri:** Her logo için yazılı izin ya da fatura kanıtı dosyalanmalı. İzni olmayanlar çıkarılmalı. Kamu amblemleri (Jandarma, İletişim Başkanlığı, valilikler) için ayrıca hukuk görüşü alınmalı. "Tercihi" cümlesi bütün dillerde aynı dört marka olmalı. Kurumsal B2B sitelerinde en güçlü kanıt adı ve onayı olan 2–3 kısa müşteri görüşüdür.
- **Bulan:** Sanat yönetmeni (logo kullanımı), kıdemli metin yazarı (dil tutarsızlığı)

**F1-05 · Metin · Yüksek · Kanıtlanamayan üstünlük iddiası**
- **Konum:** `hijyenlab-ana-sayfa-tr.html`, `#ucretsiz-numune` başlığı.
- **Kanıt:** "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin". Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği'ne göre kanıtlanamayan "en iyi" iddiaları reklam kurulu yaptırımına konu olabilir. Hero'daki "En iyilerin tercihi" ve "Türkiye'nin önde gelen kurumlarının tercih ettiği" ifadeleri referanslara dayandığı için daha savunulabilir.
- **Öneri:** "Sheraton ve Swissôtel'in kullandığı ıslak havluyu ücretsiz deneyin" gibi, izne bağlı ve doğrulanabilir bir ifade kullanılmalı.
- **Bulan:** Kıdemli metin yazarı

**F1-06 · Yazılım/SEO · Yüksek · Bütün ana sayfa görselleri, logo ve Atölye kişisel bir GitHub hesabında**
- **Konum:** 11 ana sayfanın her birinde 59–61 adet `https://ayyildizmail-sudo.github.io/...` bağlantısı. `hijyenlab-baslik-kodu.html` ve `hijyenlab-google-sema.html` içindeki `"logo"` alanı.
- **Kanıt:** Dış ana makine sayımı (TR): `ayyildizmail-sudo.github.io: 61`. Depo silinir, adı değişir ya da hesap kapanırsa ana sayfa görselsiz kalır. Görsel arama değeri hijyenlab.com'a değil github.io'ya gider. Organization logosu da şirket alan adının dışında.
- **Öneri:** Görseller `/wp-content/uploads/hijyenlab-ana-sayfa/` altına taşınmalı (eski talimatta bu yol zaten var), Atölye `tasarim.hijyenlab.com`'a alınmalı. Depo şirket hesabına devredilmeli.
- **Bulan:** Ön yüz geliştirici, SEO uzmanı

**F1-07 · Metin/Yazılım · Yüksek · AB dillerinde yalnızca KVKK metni var; GDPR/DSGVO ve Impressum yok**
- **Konum:** `hijyenlab-ana-sayfa-de.html`, `-fr`, `-it`, `-ro`, `-bg`, `-el`, `-es` içindeki `<article class="hl-kvkk">`.
- **Kanıt:** DE/FR/IT/EN dosyalarında "DSGVO", "RGPD" ya da "2016/679" hiç geçmiyor. Tek "gdpr" eşleşmesi bir CSS sınıfı (`wpforms-field-gdpr-checkbox`). EN metni: "It is prepared under Article 10 of the Turkish Personal Data Protection Law No. 6698". DE sayfasında Impressum yok.
- **Öneri:** AB'ye mal teklif eden siteye GDPR 3(2). madde uygulanabilir (**doğrulanmadı**, hukuk görüşü gerekir). AB dillerinde GDPR'ye göre hazırlanmış bir aydınlatma metni, gerekirse 27. madde temsilcisi ve DE için Impressum eklenmeli.
- **Bulan:** Kıdemli metin yazarı, ön yüz geliştirici

**F1-08 · Metin/Güven · Yüksek · "Kendi tesisimizde üretiyoruz" iddiası var, tesis yok**
- **Konum:** Ana sayfa `#urunler` girişi ("Tüm ürünlerimizi kendi tesisimizde üretiyoruz"), alt bilgi, şema ve KVKK metni.
- **Kanıt:** Sitedeki tek adres "Talatpaşa Cad. No:5, 34394 Levent / İstanbul" (ofis bölgesi). Ticari unvan "İKA Kurumsal **Tedarik Hizmetleri** Ltd. Şti.". Tesis adresi, fotoğrafı, videosu, kapasite bilgisi ya da çalışan sayısı yok. Sertifikalar yalnızca rozet olarak gösteriliyor: belge numarası, belgelendirme kuruluşu ve PDF yok. "ISO 14001:2026" doğru bir standart (ISO, Nisan 2026'da yayımladı), ancak şirketin bu sürüme geçtiği **doğrulanmadı**.
- **Öneri:** Fabrika adresi, Google Haritalar bağlantısı, üretim ve baskı hattı fotoğrafları ya da 30 saniyelik bir video, kapasite (ör. "ayda X milyon paket") eklenmeli. Sertifikalar tıklanınca PDF açmalı ve kuruluş adı yazmalı. B2B satın almacılar ilk olarak bunu kontrol eder.
- **Bulan:** Kıdemli metin yazarı, sanat yönetmeni

**F1-09 · UX/Yazılım · Yüksek · "Sizi arayalım" formu aslında WhatsApp açıyor; e-posta sunucu tarafı kurulmazsa talep kayboluyor**
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 1203–1216. `hijyenlab-form-eposta.php`.
- **Kanıt:** Düğme metni "Sizi arayalım", ama tıklanınca `window.open('https://wa.me/905425699869?text=…')` çalışıyor. Arka planda gönderilen `fetch('/wp-json/hijyenlab/v1/talep')` isteği PHP parçası kurulmamışsa 404 alır ve hata `.catch(function(){})` ile yutulur. WhatsApp'ı olmayan masaüstü kullanıcısı (kurumsal satın almacı) mesajı göndermezse talep hiçbir yere düşmez.
- **Öneri:** Önce e-postaya gönderilmeli, başarı ekranı gösterilmeli, WhatsApp isteğe bağlı ikinci adım olmalı. Düğme metni yaptığı işle uyumlu olmalı ("Gönder" ya da "WhatsApp'tan gönder"). PHP parçası ana sayfayla aynı gün kurulmalı ve test edilmeli.
- **Bulan:** UI/UX tasarımcı, ön yüz geliştirici

**F1-10 · SEO · Yüksek · Canlı sitede yabancı dillerin canonical adresi Türkçe ana sayfayı gösteriyor (talimatla çözülüyor ama webmaster'a bağlı)**
- **Konum:** Canlı `/en/`, `/de/`, `/ar/` sayfaları. `WEBMASTER_TALIMATI.txt` madde 5.
- **Kanıt:** Üç sayfada da `rel="canonical" href="https://www.hijyenlab.com/"` görülüyor (curl ile doğrulandı). Canlıda `hreflang="x-default"` "/" iken `hijyenlab-seo-basliklar.txt` "/en/" istiyor, yani çelişki var. Yeni dosyalarda canonical yok; canonical tamamen Yoast ve WPML ayarına bağlı.
- **Öneri:** Yayın günü 11 dilin kaynağında canonical ve 11+1 hreflang satırı kontrol edilmeli. x-default için tek karar verilip talimata yazılmalı (TR ağırlıklı bir pazar için "/" savunulabilir). Ürün ve blog sayfalarında da her dilin kendi canonical adresini göstermesi kontrol edilmeli.
- **Bulan:** SEO uzmanı

**F1-11 · Yazılım/Webmaster · Yüksek · Birbiriyle çelişen iki kurulum yöntemi ve fazla paket**
- **Konum:** `EK_AYRINTILI_TALIMAT.txt` (1 Aralık) ile `WEBMASTER_TALIMATI.txt` (6 Aralık). `hijyenlab-*-bolumu.html` dosyaları (11 adet). 4 zip.
- **Kanıt:** EK talimat bölüm bölüm yapıştırma ve görselleri `/wp-content/uploads/hijyenlab-ana-sayfa/` klasörüne yükleme anlatıyor. Örneğin `hijyenlab-urunler-bolumu.html` bu yolu 17 kez kullanıyor. Yeni talimat ise tek HTML bileşeni ve GitHub görselleri anlatıyor. Bölüm dosyalarının bir kısmı 5 Aralık tarihli, tam sayfa 6 Aralık tarihli. `HijyenLab_Ana_Sayfa_Ayrintili_Paket.zip` 470 dosya ve 10 MB. EK talimat ayrıca eski "3 YIL" bölümünden söz ediyor; yeni metin "2 yıl boyunca ilk günkü gibi nemli" diyor (raf ömrü iddiası tutarlı mı, **doğrulanmadı**).
- **Öneri:** Tek bir talimat ve tek bir paket kalmalı. Eski bölüm dosyaları ve EK talimat "ARŞİV – kullanmayın" klasörüne taşınmalı.
- **Bulan:** Ön yüz geliştirici

**F1-12 · Webmaster/Bakım · Yüksek · Kurulum 231 sayfa elle yapılıyor; bakım için tek kaynak yok**
- Ayrıntı ve ölçüm bölüm 3.3'te (F1-44 ile F1-46 arası).
- **Bulan:** Ön yüz geliştirici, SEO uzmanı

### C) Orta

**F1-13 · SEO · Orta · Oshibori blog yazısının şemasında dil Japonca**
- **Konum:** `blog/02-oshibori-nedir.html` satır 101.
- **Kanıt:** `"inLanguage": "ja"` (FAQPage ve BlogPosting). Büyük olasılıkla üretici araç, satır 54'teki `<span lang="ja">おしぼり</span>` etiketini sayfa dili sandı. 231 dosyada başka dil hatası yok.
- **Öneri:** `"tr"` olarak düzeltilmeli. Üretici araç sayfa dilini klasörden almalı.
- **Bulan:** SEO uzmanı

**F1-14 · SEO/E-E-A-T · Orta · Blog yazılarında tarih ve insan yazar yok**
- **Konum:** `blog/*.html` ve `blog-diller/*/*.html`.
- **Kanıt:** `datePublished` ve `dateModified` alanları 0 dosyada var. `author` alanı `{"@id":"https://www.hijyenlab.com/#kurum"}`. Görünen kısımda yalnızca "Rehber · Okuma süresi: 4 dakika" yazıyor.
- **Öneri:** Gerçek bir kişi (ör. üretim müdürü ya da kurucu) kısa özgeçmiş ve fotoğrafla yazar olarak gösterilmeli. Yayın ve güncelleme tarihi görünür olmalı ve şemaya eklenmeli.
- **Bulan:** SEO uzmanı, kıdemli metin yazarı

**F1-15 · SEO · Orta · Şema iki kaynaktan eklenip ikileniyor; talimat eski**
- **Konum:** `hijyenlab-baslik-kodu.html` (JS ile Organization ve WebSite ekliyor). `hijyenlab-google-sema.html` (aynısını ayrıca ekletiyor).
- **Kanıt:** Başlık kodu `script[type="application/ld+json"][data-hl]` arıyor. Şema dosyasındaki bloklarda `data-hl` yok, bu yüzden ikisi birlikte kurulursa iki Organization ve iki WebSite oluşur. Şema dosyası hâlâ "'LOGO-ADRESI' kısmını değiştirin" diyor (zaten değiştirilmiş). Başlık kodundaki `availableLanguage` listesinde `"it"` yok, şema dosyasında var. Organization `description` alanı bütün dillerde Türkçe.
- **Öneri:** Şema tek kaynakta tutulmalı, tercihen Yoast'un Organization ayarı. `hijyenlab-google-sema.html` pakettan çıkarılmalı ya da "kurmayın" diye işaretlenmeli.
- **Bulan:** SEO uzmanı

**F1-16 · Metin · Orta · Mikrodalga talimatı teknik olarak yanlış ve güvenlik uyarısı yok**
- **Konum:** Ana sayfa `#sicak-soguk` ve SSS. Ürün sayfaları. Blog 02, 03, 08, 10. Toplam 18 geçiş.
- **Kanıt:** "Isıtıcı yoksa mikrodalga fırında ortalama **100°C'de** 10 saniye yeterli." Mikrodalga fırınlarda sıcaklık değil güç (W) ayarlanır. Kapalı paketin buhar yapması ve yanık riskine dair uyarı yok.
- **Öneri:** "800 W'ta yaklaşık 10 saniye; paketi açarken buhara dikkat edin, sıcaklığını elinizle kontrol edin" gibi bir ifade kullanılmalı.
- **Bulan:** Kıdemli metin yazarı

**F1-17 · Metin · Orta · Kaynaksız hesap varsayımı ve fiyat iddiası**
- **Konum:** `blog/12-restoran-aylik-islak-havlu-ihtiyaci.html`, `blog/08-otel-restoran-islak-havlu-secimi.html`.
- **Kanıt:** "Misafirleriniz bir ziyarette ortalama 3 adet ıslak havlu kullanır" (satıcı lehine, kaynağı yok). "Birim fiyatımız adede göre değişmez" (sektör alışkanlığına aykırı; Atölye fiyatlamasıyla tutarlı mı, **doğrulanmadı**).
- **Öneri:** Varsayım "müşterilerimizden aldığımız ortalama" gibi bir kaynağa bağlanmalı ya da 1–3 aralığı verilmeli. Fiyat iddiası Atölye'deki fiyat tablosuyla doğrulanmalı.
- **Bulan:** Kıdemli metin yazarı

**F1-18 · Metin/Satış · Orta · İhracat koşulları sessizce farklı; ihracat bilgisi eksik**
- **Konum:** `hijyenlab-ana-sayfa-en.html` (ve diğer yabancı diller), `llms.txt`, şema.
- **Kanıt:** TR'de en az sipariş 5.200 adet, "kargo bizden". EN'de "Min. 1 pallet (36 cartons) · 14,400 per pallet" ve "shipping is paid by the customer". Bu fark büyük olasılıkla bilinçli, ama metinde "ihracat siparişleri için" diye açıklanmıyor. `llms.txt` ve şema yalnızca TR koşullarını veriyor. Incoterms (EXW/FOB), ödeme şekli, GTİP/HS kodu, ihracat belgeleri, palet ölçüsü ve ağırlığı yok. Yabancı sayfalarda telefon yerine yalnızca e-posta ve WhatsApp var.
- **Öneri:** Yabancı dillerde "Export terms" kutusu eklenmeli: Incoterms, ödeme, palet bilgisi, belgeler, yanıt süresi. `llms.txt` her iki koşulu da vermeli.
- **Bulan:** Kıdemli metin yazarı (satış), SEO uzmanı

**F1-19 · Metin (AR) · Orta · Arapça metinde hitap tutarsızlığı**
- **Konum:** `hijyenlab-ana-sayfa-ar.html`, ıslak mendil kartı.
- **Kanıt:** Sayfanın genelinde saygılı çoğul hitap kullanılıyor ("بشعاركم", "ضيوفكم"), ama bu kartta tekil hitap var: "المنديل المبلل المطبوع بالشعار يحمل **علامتك** التجارية…". `Flambeau` Latin harfleriyle bırakılmış.
- **Öneri:** "علامتكم" olarak düzeltilmeli. Anadili Arapça olan bir editörün tam okuması yapılmalı.
- **Bulan:** Kıdemli metin yazarı

**F1-20 · Tasarım (AR) · Orta · Arapça açılış bölümünde e-posta kırılıyor, başlık satır aralığı dar**
- **Konum:** `hijyenlab-ana-sayfa-ar.html`, `.hl-ac`.
- **Kanıt:** Telefonda "info@hijyenlab.co / m" iki satıra bölünüyor. "اختيار / الأفضل" başlığında hemze ve elif üstteki satıra çok yaklaşıyor. Ekran görüntüleri: `f1/home-ar-telefon-balpotduzeltilmis.png`, `f1/home-ar-masaustu-balpotduzeltilmis.png`. Blinker yazı tipinde Arapça glif yok, metin Arial/Helvetica ile görüntüleniyor (`font-family:Blinker,Helvetica,Arial` 30 kez geçiyor).
- **Öneri:** E-posta için `white-space:nowrap` ya da yalnızca simge ve "البريد الإلكتروني" kullanılmalı. AR için `line-height:1.25` ve Noto Kufi/IBM Plex Sans Arabic gibi bir yazı tipi tanımlanmalı.
- **Bulan:** UI/UX tasarımcı, sanat yönetmeni

**F1-21 · Tasarım · Orta · Telefonda ilk ekran kalabalık ve ana çağrı ekranın altında kalıyor**
- **Konum:** Ana sayfa, 390×844.
- **Kanıt:** Çerez şeridi ve dil öneri şeridi açıkken "Logonuzla fiyat alın" düğmesi ilk ekranda görünmüyor (`f1/home-tr-telefon.png`). Ürün kartında yukarı çık düğmesi "En çok tercih edilen" rozetinin üstüne biniyor (`f1/trtel-sec-urunler.png`). Alttaki yapışkan çubuk, yukarı çık düğmesi ve çerez şeridi birlikte ekranın yaklaşık dörtte birini kaplıyor.
- **Öneri:** Telefonda yukarı çık düğmesi kaldırılmalı ya da çubuğun üstüne taşınmalı. Çerez şeridi daha kısa (tek satır ve düğmeler) olmalı. Hero görseli kısaltılıp ana çağrı ilk ekrana alınmalı.
- **Bulan:** UI/UX tasarımcı

**F1-22 · Tasarım/Erişilebilirlik · Orta · Hero'daki pasif sekmelerin kontrastı yetersiz**
- **Konum:** `.hl-ac` sekmeleri ("Cafe ve restoranlarda", "Resmi kurumlarda", "Şirketlerde").
- **Kanıt:** Ekran görüntüsünden piksel ölçümü: ön plan rgb(127,142,204), arka plan rgb(22,48,155), kontrast oranı **3,44:1**. WCAG AA normal metin için 4,5:1 istiyor.
- **Öneri:** Pasif renk en az #B9C4F0 düzeyine açılmalı.
- **Bulan:** UI/UX tasarımcı

**F1-23 · Yazılım/Hız · Orta · Ürün sayfalarında hiçbir görsel lazy-load değil**
- **Konum:** `yeni-sayfalar/*/*.html` (66 dosya). `blog/01`, `02`, `03`.
- **Kanıt:** `hijyenlab-oshibori-tr.html` 15 görsel içeriyor, `loading="lazy"` sayısı 0. Diğer 5 TR ürün sayfasında da 0. Ölçüm (390 px, 1,6 Mb/sn, 150 ms gecikme, CPU 4×): ilk yüklemede 22 istek ve **740 KB**. Ana sayfa (lazy-load var) ilk yüklemede 413 KB.
- **Öneri:** Ekranın altındaki bütün görsellere `loading="lazy" decoding="async"` eklenmeli. Hero görseline `fetchpriority="high"` verilmeli.
- **Bulan:** Ön yüz geliştirici

**F1-24 · Yazılım/Hız · Orta · 92 KB satır içi CSS her sayfada ve her dilde tekrarlanıyor**
- **Konum:** `hijyenlab-ana-sayfa-*.html`.
- **Kanıt:** TR ana sayfa: toplam 223.593 bayt; satır içi CSS 91.852 bayt; satır içi JS 20.902 bayt; base64 görsel 30.346 bayt; `!important` 63 kez. Gzip sonrası 65.648 bayt. Önbelleğe alınamıyor ve dil değiştiren ya da başka sayfaya geçen ziyaretçi her seferinde yeniden indiriyor. Elementor HTML bileşeni 226 KB'lık bir alanı veritabanında taşıyor.
- **Öneri:** Ortak CSS ve JS bir alt tema ya da küçük bir eklenti üzerinden tek dosya olarak (`hl.css`, `hl.js`) sunulmalı; sayfaya yalnızca içerik kalmalı.
- **Bulan:** Ön yüz geliştirici

**F1-25 · Yazılım/Hukuk · Orta · Google Fonts doğrudan Google'dan yükleniyor**
- **Konum:** RU, BG ve EL ana sayfaları (`Commissioner`). Bütün ürün ve blog sayfaları (`Blinker`, satır 3).
- **Kanıt:** `<link href="https://fonts.googleapis.com/css2?family=Blinker…">`. Canlı tema Blinker'ı zaten yerelden yüklüyor (`/wp-content/uploads/ele…/blinker.css`), yani çift yükleme oluyor. Ziyaretçi IP'sinin izinsiz Google'a gitmesi AB'de tartışmalı (Münih Bölge Mahkemesi, 2022).
- **Öneri:** Yazı tipleri yerelden sunulmalı (Elementor → Yerel Google Fonts).
- **Bulan:** Ön yüz geliştirici

**F1-26 · SEO · Orta · Başlıkların bir kısmı uzun**
- **Konum:** `blog/seo-basliklar-ve-adresler.txt`, `yeni-sayfalar/seo-basliklar-ve-adresler.txt`, `hijyenlab-seo-basliklar.txt`.
- **Kanıt:** "Restoran İçin Ayda Kaç Islak Havlu Gerekir? Hesaplama Örnekleri | HijyenLab" 75 karakter; "Paket Serviste Islak Mendil: Neden ve Sipariş Başına Kaç Tane? | HijyenLab" 74 karakter. Ürün sayfalarında 60 karakteri aşan 6'dan fazla başlık var. FR ana sayfa açıklaması 163 karakter.
- **Öneri:** Başlıklar 60 karakterin altına çekilmeli; "| HijyenLab" son eki uzun başlıklarda atılabilir.
- **Bulan:** SEO uzmanı

**F1-27 · Sayfa uzunluğu · Orta** (bölüm 3.1)

**F1-28 · Yazılım · Orta · Onay modu (Consent Mode) gelişmiş modda; metin kesin konuşuyor**
- **Konum:** `hijyenlab-baslik-kodu.html` (`gtag('consent','default',{…denied…})`, ardından gtag.js onaydan önce yükleniyor). KVKK metninin 9. maddesi.
- **Kanıt:** Metinde "İzin vermezseniz … Google'a yalnızca çerezsiz, kimliksiz sinyaller gider" yazıyor. Gelişmiş modda IP ve kullanıcı aracısı bilgisi yine Google'a gidiyor. AB'de bu tartışmalı (**doğrulanmadı**, hukuk görüşü gerekir).
- **Öneri:** AB dillerinde temel mod (onaydan önce gtag yüklenmez) değerlendirilmeli; metin daha temkinli yazılmalı.
- **Bulan:** Ön yüz geliştirici

### D) Düşük

**F1-29 · SEO · Düşük · FAQ zengin sonucu beklentisi yanlış.** `WEBMASTER_TALIMATI.txt` madde 7f'de "'SSS' ve 'Makale' hatasız görünmeli" yazıyor. Google, Ağustos 2023'ten beri FAQ zengin sonucunu yalnızca yetkili devlet ve sağlık sitelerine gösteriyor. Şema zararsız, ama müşteriye bu beklenti verilmemeli. *Bulan: SEO uzmanı*

**F1-30 · SEO · Düşük · `llms.txt` eksik ve tutarsız.** "Isıtıcı BM41: … **80°C**'de" yazıyor; sitenin geri kalanında "70–80°C". `https://www.hijyenlab.com/kvkk-aydinlatma-metni/` bağlantısı canlıda 301 ile ana sayfaya yönleniyor (talimat ayrı sayfa açılmayacağını söylüyor). 6 ürün sayfası, blog ve yabancı dil adresleri listede yok. *Bulan: SEO uzmanı*

**F1-31 · Yazılım · Düşük · Form PHP'sinde zayıf noktalar.** `hijyenlab-form-eposta.php`: Origin ya da Referer başlığı hiç yoksa kaynak kontrolü atlanıyor. `REMOTE_ADDR` Cloudflare veya ters vekil arkasında herkes için aynı IP olur; bu durumda dakikada 3 gönderim sınırı bütün ziyaretçileri birlikte etkiler. Nonce yok. Öneri: `CF-Connecting-IP` kullanılmalı ve REST nonce ya da Turnstile eklenmeli. *Bulan: Ön yüz geliştirici*

**F1-32 · Yazılım · Düşük · Isıtıcı sayfasındaki 650 KB video otomatik oynuyor.** `yeni-sayfalar/*/hijyenlab-isitici-*.html`: `<video … autoplay muted loop playsinline>`, `preload` belirtilmemiş, `islak-havlu-isiticisi-bm41-sepet.mp4` 649.831 bayt. Öneri: `preload="none"` ve görünür olunca oynatma. *Bulan: Ön yüz geliştirici*

**F1-33 · Tasarım · Düşük · Ürün sayfalarında emoji ikonlar.** `yeni-sayfalar/tr/hijyenlab-rulo-tr.html`: "✋ ✓ ★ ☀ 🍽 🏨 ☕ 🏢". Platforma göre farklı görünür ve kurumsal B2B görünümünü zayıflatır (`f1/osh-tr-masaustu-p0.jpg`). Öneri: ana sayfadaki SVG ikon setiyle değiştirilmeli. *Bulan: Sanat yönetmeni*

**F1-34 · Görsel · Düşük · Arapça paket görselinde ölçü ters okunuyor olabilir.** `gorseller/ar-logolu-rulo-islak-havlu-25x30.webp`: pakette "cm 30×25 · رول" yazıyor; ürün 25×30 cm (**doğrulanmadı**, RTL metin yönü kaynaklı olabilir). *Bulan: Sanat yönetmeni*

**F1-35 · SEO · Düşük · Görsel dosya adları bütün dillerde Türkçe.** Örnek: `en-otel-logolu-islak-havlu-1200.webp`, `de-logolu-katli-islak-havlu-20x25.webp`. Yabancı dillerde görsel aramada küçük bir kayıp; alt metinler doğru dilde. *Bulan: SEO uzmanı*

**F1-36 · Yazılım · Düşük · Bölüm kimlikleri dillere göre karışık.** AR'de `id="product"`, `"references"`, `"certificates"`, `"contact"` ile `"sicak-soguk"`, `"ucretsiz-numune"`, `"baski"` bir arada. Paylaşılan bağlantılarda tutarsızlık yaratıyor. *Bulan: Ön yüz geliştirici*

**F1-37 · Yazılım · Düşük · `#cerez-ayarlari` çapası sayfada yok.** 11 ana sayfanın hepsinde alt bilgideki "Çerez ayarları" bağlantısı (`href="#cerez-ayarlari" class="hl-cerez-ac"`) yalnızca JS ile çalışıyor; hedef kimlik yok. *Bulan: Ön yüz geliştirici*

**F1-38 · Görsel · Düşük · Üç blog yazısında hiç görsel yok.** `blog/05-…logo-dosyasi.html`, `09-…kolonyali…`, `10-sicak-havlu-mu-soguk-havlu-mu.html`. Logo dosyası yazısı için örnek bir "doğru ve yanlış logo" görseli satışa da katkı sağlar. *Bulan: Sanat yönetmeni*

**F1-39 · Görsel · Düşük · Fotoğrafların lisansı belirsiz.** `gorseller/*-otel-logolu-islak-havlu-1200.webp` gibi hero fotoğraflarında tanınabilir kişiler (havuzdakiler) ve belirli oteller var; kaynak ve lisans **doğrulanmadı**. Ambalaj maketleri yapay zekâ ile üretildiyse Google, IPTC `TrainedAlgorithmicMedia` etiketini öneriyor. *Bulan: Sanat yönetmeni*

**F1-40 · Metin · Düşük · Hero alt metni genel geçer.** "Sağlıklı, hijyenik çözümler." Hiçbir rakip bu cümleyi kullanmaktan çekinmez; somut bir bilgi taşımıyor. Öneri: "Kendi fabrikamızda, kendi baskı hattımızda; tasarımınız 2 saatte hazır." *Bulan: Kıdemli metin yazarı*

### E) Yapay zekâ metni ile ilgili bulgular

**F1-41 · Yapay zekâ metni · Düşük · Blog girişlerinde kalıp cümle**
- **Kanıt:**
  - `blog/04-islak-mendil-islak-havlu-olculeri.html` ve `blog/00-blog-ana-sayfa.html`: "Bu rehberde ikisini ayırıyor, hangi ölçünün nereye uyduğunu sade bir dille anlatıyoruz." (iki dosyada birebir aynı)
  - `blog/06-…`: "Bu yazıda üçünü de açık rakamlarla yanıtlıyoruz."
  - `blog/08-…`: "Bu rehberde karar vermeyi kolaylaştıracak adımları sırayla anlatıyoruz."
  - `blog/12-…`: "Bu yazıda aylık ihtiyacınızı … gösteriyoruz."
  - `blog/13-…`: "Bu yazıda paket serviste ıslak mendilin faydalarını … anlatıyoruz."
  - EN çevirilerde aynı kalıp sürüyor: "In this guide, we separate the two and explain in plain language…" (`blog-diller/en/04-…`).
- **Öneri:** Girişler soru, gerçek bir müşteri durumu ya da rakamla açılmalı. Örnek: "Geçen ay 3 şubeli bir kebapçı bize 'ayda kaç koli?' diye sordu…"
- **Bulan:** Kıdemli metin yazarı

**F1-42 · Yapay zekâ metni · Düşük · Aynı cümleler sayfalar arasında tekrarlanıyor**
- **Kanıt:** TR blog ve ürün sayfalarında (12.221 kelime) şu sayımlar çıktı:
  - "Talep edilirse kolonyalı üretim de yapılabilir." 8 sayfada birebir aynı
  - "IFRA uyumlu" 24 kez
  - "sıcak ya da soğuk" 23 kez
  - "mikrodalga" 18 kez
  - "en çok tercih edilen" 17 kez
  - "2 yıl boyunca" 12 kez
  - "Klişe bir kez hazırlanır; aynı tasarımla tekrar siparişte yeniden ücret alınmaz." 5 sayfada
- Bu tekrarlar kural ihlali değil, ama okuyucu ve arama motoru için sayfalar arasındaki farkı azaltıyor.
- **Öneri:** Ortak bilgiler (MOQ, koku, süre) her sayfada bir kez özet kutuda verilmeli; gövde metni sayfaya özgü olmalı.
- **Bulan:** SEO uzmanı, kıdemli metin yazarı

**F1-43 · Yapay zekâ metni / E-E-A-T · Orta · Deneyim izi zayıf**
- **Kanıt:** 13 blog yazısı ve 6 ürün sayfasında şunların hiçbiri yok: adı geçen bir kişi, gerçek müşteri vakası (izinli), kendi tesisinden fotoğraf, ölçüm ya da test sonucu (ör. "60 gr/m² kumaşı 70°C'de 30 dakika beklettik, sonuç…"), yıl ya da tarih.
- **Öneri:** Her yazıya en az bir "sahadan" öğe eklenmeli: üretim fotoğrafı, gerçek sipariş örneği (adet, süre), uzman alıntısı, yazar kutusu.
- **Bulan:** Kıdemli metin yazarı

---

## 3. Ek kapsam: uzunluk, hız, webmaster yükü

### 3.1 Site uzunluğu

Ölçüm yöntemi: Playwright ile, tema olmadan, `document.documentElement.scrollHeight` değeri okundu. Kelime sayısı görünür metinden hesaplandı; ana sayfalarda kapalı KVKK penceresi (yaklaşık 700 kelime) bu sayıya dahil.

| Sayfa | Kelime | Bölüm (`<section>`) | H2 | Masaüstü yükseklik (px) | Telefon yükseklik (px) | Telefonda ekran sayısı (844 px) |
|---|---|---|---|---|---|---|
| Ana sayfa TR | 2.662 (≈1.960 görünür) | 11 | 21 | 14.092 | 18.152 | ≈21,5 |
| Ana sayfa EN | 3.399 | 11 | 21 | 14.138 | 18.544 | ≈22 |
| Ana sayfa AR | 2.984 | 11 | 21 | 14.071 | 18.019 | ≈21 |
| Ana sayfa RU | 3.169 | 11 | 21 | 15.107 | 20.159 | ≈24 |
| Ürün: Oshibori TR | 611 | 9 | 10 | 5.322 | 9.837 | ≈11,5 |
| Ürün: Rulo AR | 780 | 9 | 10 | 5.505 | 9.846 | ≈11,5 |
| Ürün: Isıtıcı EN | – | 9 | 10 | 5.391 | 8.856 | ≈10,5 |
| Blog 01 TR | 456 | – | 6 | 2.692 | 3.532 | ≈4 |
| Blog 02 AR | – | – | 7 | 3.778 | 4.093 | ≈5 |
| TR blog yazıları aralığı | 360–810 | – | 6–11 | – | – | – |

**F1-27 · Uzunluk · Orta · Ana sayfa telefonda çok uzun; blog yazıları kısa tarafta**
- **Ana sayfa (bulan: UI/UX tasarımcı):** Telefonda yaklaşık 21–24 ekran ve 11 bölüm var. Ürünler, Oshibori, sıcak/soğuk servis, referanslar, belgeler ve ihracat, numune, baskı, Pantone, Atölye, baskısız ürünler, SSS ve iletişim hepsi tek sayfada. Üst üç bölüm satış için çok iyi. Ancak Pantone "Yılın renkleri" ve "Kendi bünyemizde baskı" bölümleri ana sayfada karar vermeyi yavaşlatıyor. Bu iki bölüm ve baskısız ürünler kendi sayfalarına taşınabilir. SSS 13 sorudan 6–7 soruya indirilebilir. Hedef: telefonda en fazla yaklaşık 14 ekran. Ürün sayfaları (5–6 bin px masaüstü, yaklaşık 600 kelime) B2B için uygun uzunlukta.
- **Blog (bulan: SEO uzmanı):** 360–810 kelime. "Nedir" sorgularında rakip içerikler genelde 900–1.500 kelime (**doğrulanmadı**, rakip ölçümü yapılmadı). Kısalık kalitesizlik demek değil; ancak `03-sicak-havlu-servisi-nasil-kurulur` (360 kelime) ve `01-rulo-islak-havlu-nedir` (456 kelime) uygulama örneği ve fotoğrafla zenginleştirilmeli.
- **Satış açısından (bulan: kıdemli metin yazarı):** İlgiyi tutan şey uzunluk değil, "sonraki adım"ın her ekranda görünmesi. Telefondaki yapışkan alt çubuk (Ara, Fiyat al, WhatsApp) bunu iyi karşılıyor. Fazla olan, aynı vaadin ("2 saatte ücretsiz görsel") sayfada 5 kez tekrarlanması.

### 3.2 Hız

**Ölçüm koşulları:** Playwright Chromium, 390×844, `isMobile`, DPR 2, ağ 1,6 Mb/sn ve 150 ms gecikme (yavaş 4G'ye yakın), CPU 4× yavaşlatılmış. HTML yerel diskten açıldı; görseller ağdan (GitHub Pages) geldi. WordPress teması, Elementor, eklentiler ve sunucu yanıt süresi (TTFB) **dahil değil**, bu yüzden gerçek değerler daha yüksek olacak.

| Sayfa | HTML (bayt) | İlk yükleme istek / KB | Tüm sayfa kaydırıldıktan sonra istek / KB | LCP (ms) | CLS | load (ms) |
|---|---|---|---|---|---|---|
| Ana sayfa TR | 226.343 | 20 / 413 | 99 / 1.284 | 1.256 | 0 | 1.306 |
| Ana sayfa EN | 221.072 | 20 / 416 | 78 / 1.196 | 288 | 0 | 1.253 |
| Ana sayfa AR | 241.354 | 28 / 579 | 78 / 1.185 | 1.204 | 0 | 1.228 |
| Ürün Oshibori TR | 23.751 | 22 / 740 | 22 / 740 | 608 | 0 | 1.251 |
| Blog 01 TR | 14.512 | 13 / 163 | 13 / 163 | 512 | 0,053 | 1.206 |

**Ek ölçümler:**
- Ana sayfa TR'de satır içi CSS 91,9 KB, satır içi JS 20,9 KB, base64 görsel 30,3 KB, 63 görsel (53'ü lazy), 1 adet `fetchpriority`.
- Gzip sonrası HTML 65,6 KB.
- Görsel klasörleri: `gorseller/` 6,0 MB / 332 dosya (en büyüğü 160 KB), `yeni-sayfalar/gorseller/` 4,3 MB (video dahil), `blog/gorseller/` 1,8 MB.

**Değerlendirme (bulan: ön yüz geliştirici):** Teslim edilen parça hızlı. LCP ve CLS değerleri iyi; görseller WebP ve küçük. Gerçek hız riski şuralarda:
1. Elementor, tema ve eklenti yükü (ölçülmedi).
2. Her sayfada önbelleğe alınamayan 92 KB CSS.
3. Ürün sayfalarında lazy-load olmaması (F1-23).
4. Isıtıcı videosu (F1-32).
5. Görsellerin üçüncü taraf bir alan adından gelmesi (ek DNS ve TLS bağlantısı).

**Önlemler:**
- CSS ve JS dış dosyaya alınmalı ve önbelleğe açılmalı.
- Ürün sayfalarında `loading="lazy"` kullanılmalı, hero için `fetchpriority="high"` ve `preload` eklenmeli.
- Görseller kendi alan adından ve bir CDN üzerinden sunulmalı.
- Yazı tipleri yerelden sunulmalı ve yalnızca kullanılan ağırlıklar yüklenmeli.
- Video için `preload="none"` kullanılmalı.
- Yayından sonra PageSpeed Insights ile telefonda gerçek LCP ölçülmeli; hedef ≤ 2,5 sn.

### 3.3 Webmaster için zorluk

**F1-44 · Webmaster · Yüksek · Kurulum yükü ve süre tahmini**
- **Kanıt (sayım):**
  - `WEBMASTER_TALIMATI.txt` 93 satır ve 7 ana adım. Buna `EK_AYRINTILI_TALIMAT.txt` (427 satır) ve `SUNUCU_IHTIYAC_LISTESI.txt` (69 satır) ekleniyor.
  - Elle oluşturulacak sayfa sayısı: 11 ana sayfa + 66 ürün sayfası + 154 blog sayfası (14 × 11) = **231 sayfa**.
  - Her sayfa için yapılacaklar: sayfa açmak, kalıcı bağlantı yazmak, Yoast başlığı ve açıklamasını girmek, Elementor'da HTML bileşenine 15–250 KB kod yapıştırmak, "Tam genişlik" seçmek, gerekiyorsa "Başlığı gizle" seçmek ve WPML'de Türkçe sayfaya bağlamak. Bu da yaklaşık 7 işlem ve sayfa başına 5–7 dakika demek.
  - Ayrıca: 3 yeni WPML dili, 10 canonical düzeltmesi, 11 Yoast sosyal ayarı, FTP ile 2 klasöre yaklaşık 500 dosya, WPCode başlık kodu, PHP parçası, WP Mail SMTP, SPF ve DKIM, test.
- **Tahmin:** 231 × 6 dk ≈ 23 saat, ayarlar ve testler 4–6 saat; toplam **yaklaşık 27–30 saat (3–4 iş günü)**. Atölyenin Cloudflare kurulumu buna dahil değil; o iş ayrıca 1–2 gün sürer. Talimat ana sayfa, ürün sayfaları ve blogun "aynı gün" yayına alınmasını istiyor; bu süreyle tek günde yapılması gerçekçi değil.
- **Bulan:** Ön yüz geliştirici

**F1-45 · Webmaster · Yüksek · Hata riskinin yoğunlaştığı yerler**
- **Kanıt ve riskler:**
  1. Elementor HTML bileşeni `<script>` için `unfiltered_html` yetkisi ister. Editör rolündeki bir kullanıcı ya da çoklu site (multisite) kurulumu betikleri sessizce siler (**doğrulanmadı**, sitenin rol yapısı bilinmiyor).
  2. WAF ve ModSecurity, 226 KB'lık ve `<script>` içeren bir kaydı engelleyebilir (**doğrulanmadı**).
  3. Kalıcı bağlantılar el ile yazılıyor; tek bir yazım hatası iç bağlantıları kırar (231 adres, hepsi otomatik doğrulanabilir değil).
  4. WPML eşlemesi yanlış yapılırsa dil değiştirici ve hreflang bozulur.
  5. İki çelişen talimat var (F1-11).
  6. Görselleri yanlışlıkla Ortam Kütüphanesi'ne yüklemek bütün görselleri kırar (talimat uyarıyor, ama risk yüksek).
  7. JSON-LD satırını yapıştırırken almayı unutmak (talimat 7f).
  8. Şema ikilenmesi (F1-15).
- **Öneri:** Kurulumu WP-CLI betiği ya da WP All Import ile CSV'den yapmak (231 sayfa için tek komut ve tek CSV: adres, başlık, açıklama, dil, eşleşme). Yayın öncesinde otomatik tarama: tüm adresler 200 dönmeli ve canonical/hreflang raporu alınmalı.
- **Bulan:** Ön yüz geliştirici, SEO uzmanı

**F1-46 · Webmaster/Bakım · Yüksek · Bir metni değiştirmek için 11 dilde ne yapmak gerekiyor**
- **Kanıt:**
  - Telefon numarası 140 dosyada geçiyor.
  - "25 gün" üretim süresi yalnızca TR'de 12 dosyada 16 kez geçiyor. Bütün dillerle birlikte yaklaşık 130 dosya ve ayrıca `llms.txt`, şema ve başlık kodu.
  - "Flambeau" 455 kez geçiyor.
  - Örnek: "Üretim süresi 25 günden 20 güne indi" değişikliği için webmaster'ın yaklaşık 130 sayfayı Elementor'da tek tek açması, 15–250 KB'lık ham HTML içinde metni bulması (görsel düzenleyici yok), 10 dilde çeviriyi kendisinin yapması ya da istemesi ve her sayfayı güncellemesi gerekiyor. Tahmini süre 8–12 saat ve bir yerin unutulma riski çok yüksek.
  - İçerik ekibi Elementor'un görsel düzenleyicisini kullanamıyor; her metin değişikliği teknik bir iş oluyor.
- **Öneri:**
  1. Ortak bilgiler (telefon, MOQ, süre, kokular, sertifikalar) için kısa kodlar kullanılmalı (`[hl_sure]`, `[hl_tel]`), değerler tek bir ayar sayfasından (ACF Options) ve WPML String Translation ile 11 dilde yönetilmeli.
  2. Ortak CSS ve JS bir alt tema ya da eklentide tutulmalı.
  3. Sayfa şablonları (ürün ve blog) PHP şablonu olarak yazılmalı; içerik WordPress alanlarında ya da Gutenberg bloklarında olmalı.
  4. Uzun vadede bu yaklaşım bakım süresini yaklaşık %80 azaltır (tahmin).
- **Bulan:** Ön yüz geliştirici

---

## 4. Güçlü yönler

1. **Somut ürün bilgisi** (MY): ölçü, gramaj, paket ölçüsü, koli içi adet, en az sipariş, üretim süresi ve "ürün görselleri gerçek boyut oranında" notu. B2B satın almacının sorduğu soruları önceden cevaplıyor.
2. **Satış akışı** (UX): her bölümde ürüne özel "Bu ürünle fiyat alın" düğmesi, hazır metinli WhatsApp bağlantıları (numune, tekrar sipariş, kurumsal teklif ve vergi no), telefonda yapışkan alt çubuk, "Daha az mı lazım? Baskısız: en az 1 koli" ile düşük adetli müşteriyi kaybetmeme.
3. **Yerelleştirme** (SY, MY): 11 dilde, o dilde yazılmış paket görselleri; ihracat pazarına göre palet bazlı MOQ ve kargo koşulu. DE ve EN metinleri doğal ("Lieber neutral? Zu den neutralen Produkten →").
4. **Teknik temizlik** (ÖY): 231 dosyada kırık iç bağlantı 0, eksik görsel 0, alt metni olmayan görsel 0, yinelenen kimlik 0, geçersiz JSON-LD 0. Her sayfada tek H1 var.
5. **Erişilebilirlik altyapısı** (UX): `prefers-reduced-motion` (10 kez), `:focus-visible` (10 kez), 80 aria etiketi, kayan logolarda "Kaydırmayı durdur" düğmesi, form alanlarında `autocomplete`.
6. **Çerez yönetimi** (ÖY): Reddet ve Kabul et eşit ağırlıkta, ayrıntılı ayarlar var, Consent Mode v2 varsayılanları "denied", seçim hatırlanıyor, ana sayfa dışındaki sayfalarda da çerez şeridi çıkıyor.
7. **Dil önerisi şeridi** (UX): otomatik yönlendirme yerine engellemeyen bir öneri gösteriyor; arama motoru tarayıcıları açısından doğru yaklaşım.
8. **Görsel ağırlık** (SY): WebP kullanımı, en büyük görsel 160 KB, `srcset` var, CLS 0.
9. **SEO planı** (SEO): her dil için yerel adres (`/de/oshibori-tuecher/`, `/fr/serviettes-oshibori/`), dile özel başlık ve açıklama, FAQPage ve BlogPosting şeması, iç bağlantı ağı (ana sayfa → ürün sayfaları → blog).
10. **Güncellik** (SY): Pantone 2027 rengi "Aqua Splash, 14-4812 TCX" doğru (1 Aralık 2026'da duyuruldu); TCX ve C kartela farkı dürüstçe yazılmış.
11. **Dürüst metin parçaları** (MY): "Ekrandaki renkler yaklaşıktır", "Islak mendilde sıcak servis önerilmez", "international shipping not included".

---

## 5. Özel soru: Yapay zekâ ile yazılmış metinler aramada başarısız mı olur?

### 5.1 Arama motorlarının resmi tutumu

- **Google:** İçeriğin nasıl üretildiğine değil kalitesine bakıyor. Google'ın Şubat 2023 tarihli resmi açıklamasına göre yapay zekâ kullanmak tek başına bir avantaj ya da ceza değil. Yararlı, özgün ve E-E-A-T (deneyim, uzmanlık, yetkinlik, güvenilirlik) niteliklerini taşıyan içerik iyi sıralanabilir. Yapay zekâyı esas olarak sıralamayı manipüle etmek için kullanmak ise spam politikalarının ihlalidir.
  Kaynak: Google Search Central, "Google Search's guidance about AI-generated content" — https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- **Google spam politikaları, "ölçekli içerik kötüye kullanımı" (Scaled content abuse):** Sorun, çok sayıda sayfanın esas olarak sıralamayı manipüle etmek amacıyla üretilmesi; üretim yöntemi önemli değil. Verilen örnek: "Using generative AI tools or other similar tools to generate many pages without adding value for users".
  Kaynak: https://developers.google.com/search/docs/essentials/spam-policies
- **Google, sitede üretken yapay zekâ kullanımı rehberi:** Üretken modeller "gerçekleri getirmez, olası kelime dizisini tahmin eder"; bu yüzden metin, başlık, açıklama, yapılandırılmış veri ve alt metin yayından önce kontrol edilmeli. Okura üretim süreci hakkında bilgi vermek öneriliyor. Yapay zekâyla üretilmiş görseller için IPTC `TrainedAlgorithmicMedia` etiketi isteniyor.
  Kaynak: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- **Google, "Creating helpful, reliable, people-first content":** İçeriğin "Kim, nasıl, neden" ürettiği soruları ve E-E-A-T.
  Kaynak: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **Bing:** Şubat 2026'da yenilenen Bing Webmaster Guidelines'ın, eski "makine tarafından üretilmiş içerik" uyarısını kaldırıp ölçütü içeriğin değer katması ve editoryal denetimden geçmesi olarak belirlediği bildiriliyor. Bunu yalnızca ikincil kaynaklardan gördük; Bing'in kendi sayfası **doğrulanmadı**.
  Kaynaklar: https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/ ve https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a
- **FAQ zengin sonuçları ile ilgili not:** https://developers.google.com/search/blog/2023/08/howto-faq-changes

**Sonuç:** Söylenti tam olarak doğru değil. Yapay zekâ metni yasaklanmıyor ya da cezalandırılmıyor. Cezalandırılan şey, değer katmayan, kontrol edilmemiş ve toplu üretilmiş içerik. Risk aracın kendisinde değil; deneyim izi taşımayan, birbirinin kopyası olan ve hatalı içerikte.

### 5.2 HijyenLab metinlerinin değerlendirmesi

**Genel kanı:** Metinler bir dil modelinin yardımıyla yazılmış ya da çevrilmiş olabilir. 11 dilde tutarlı yapı, 231 sayfa ve aynı cümlelerin tekrarı bunu düşündürüyor. Ancak tipik "yapay zekâ metni" kokusu zayıf. "Günümüzün hızlı dünyasında", "Sonuç olarak", "Kısacası", "önemli bir rol oynar" gibi dolgu kalıpları TR blog ve ürün metinlerinde **0 kez** geçiyor. Metin rakam ve tablo yoğun. Bu haliyle Google ölçütlerine göre risk **düşük**. Zayıf olan taraf "insan deneyimi izi".

**Olumlu örnekler (özgün bilgi ve uzmanlık izi):**
- `blog/12-restoran-aylik-islak-havlu-ihtiyaci.html`: "örneğin hafta içi 80, hafta sonu 200 misafir için (22 × 80 + 8 × 200) × 3 = 10.080 adet." Hesap doğru, uygulanabilir ve özgün.
- `blog/01-rulo-islak-havlu-nedir.html`: "Islak mendillerde bu kumaşın yoğunluğu genellikle 30–70 gr/m² arasındadır. HijyenLab rulo ıslak havlu 60 gr/m² ile bu aralığın üst tarafındadır." Karşılaştırmalı ve teknik.
- `hijyenlab-ana-sayfa-tr.html`: "Ölçüler açılmış havlunun ölçüsüdür. Görseldeki ürün 25×30 cm'dir; ürün görselleri birbirine göre gerçek boyut oranındadır." Bunu ancak ürünü bilen biri yazar.
- `blog/02-oshibori-nedir.html`: "おしぼり, 'sıkmak' anlamına gelen shiboru fiilinden ve saygı bildiren 'o' ön ekinden gelir." Doğru ve bilgi değeri var.

**Yapay zekâ izlenimi veren örnekler:**
- Kalıp girişler (F1-41): `blog/04-…` ve `blog/00-…` dosyalarında birebir aynı cümle: "Bu rehberde ikisini ayırıyor, hangi ölçünün nereye uyduğunu sade bir dille anlatıyoruz." Ayrıca `blog/08-…`: "Bu rehberde karar vermeyi kolaylaştıracak adımları sırayla anlatıyoruz."
- Genel geçer cümleler: `hijyenlab-ana-sayfa-tr.html`: "Sağlıklı, hijyenik çözümler." Koku açıklamaları: "Yumuşak, zarif bir çiçek ferahlığı" / "Temiz, dingin ve hafif" (`yeni-sayfalar/tr/hijyenlab-rulo-tr.html`). Üçlü sıfat ritmi tipik model çıktısına benziyor.
- Tekrar (F1-42): "Talep edilirse kolonyalı üretim de yapılabilir." 8 sayfada aynı; "IFRA uyumlu" 24 kez; "mikrodalgada ortalama 10 saniye" 18 kez.
- Kaynaksız genelleme (F1-17): "Misafirleriniz bir ziyarette ortalama 3 adet ıslak havlu kullanır" (`blog/12-…`).
- Teknik olarak yanlış ama akıcı cümle (F1-16): "mikrodalga fırında ortalama 100°C'de 10 saniye yeterli" (ana sayfa). Bu, Google'ın yayından önce kontrol edilmesini istediği türden bir hata.
- Çeviri tutarsızlığı (F1-19): AR'de çoğul ve tekil hitabın karışması. Toplu çeviride sık görülen bir iz.

**E-E-A-T eksikleri:** Yazar, tarih, tesis fotoğrafı, gerçek müşteri vakası ve test verisi yok (F1-08, F1-14, F1-43). Google'ın "Kim, nasıl, neden" sorularının "kim" kısmı boş.

**Öneriler (öncelik sırasıyla):**
1. Her blog yazısına gerçek bir yazar (adı, unvanı, fotoğrafı) ve tarih eklenmeli.
2. Her yazıya en az bir sahadan öğe eklenmeli: kendi fabrikadan fotoğraf, izinli müşteri örneği, ölçüm.
3. Kalıp girişler ve tekrarlanan cümleler yeniden yazılmalı; her yazının ilk paragrafı farklı bir durumla açılmalı.
4. Teknik iddialar (mikrodalga, "3 adet", raf ömrü, CE) bir uzman tarafından kontrol edilmeli.
5. 10 dil için en az AR, DE ve RU'da anadili konuşan bir editör okuması yapılmalı.
6. Toplu çeviri ile 154 blog sayfası "ölçekli içerik" sayılmaz, çünkü her biri gerçek bir soruya cevap veriyor ve değer katıyor. Yine de dil başına arama talebi düşük olan yazılar (ör. EL ve BG'de "ifra nedir") önce yayınlanmayabilir ya da `noindex` ile tutulabilir. Bu ayrıca webmaster yükünü de azaltır.

---

*Ölçüm betikleri ve ham çıktılar: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f1/` (shot.js, ar2.js, perf2.js, PNG ve JPG dosyaları). Ölçümlerde tema, Elementor ve sunucu bulunmadığı için hız değerleri iyimserdir.*
