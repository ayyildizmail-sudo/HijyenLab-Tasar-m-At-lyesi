# HijyenLab yeni site denetimi: Firma 2 raporu
**Firma 2:** Avrupa merkezli, çok dilli siteler ve uluslararası SEO ajansı
**Denetim tarihi:** 6 Aralık 2026
**Kapsam:** `/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim/` klasöründeki dosyalar: 11 ana sayfa, 66 ürün sayfası, 154 blog sayfası (toplam 231 sayfa), başlık kodu, şema, SEO dosyaları, talimatlar. Canlı siteye yalnızca karşılaştırma için bakıldı.
**Ekip:** Teknik SEO lideri (TSL), Yerelleştirme müdürü ve anadil editörleri (YM), İçerik stratejisti (İS), Ön yüz geliştirici (ÖG), Görsel tasarımcı (GT)
**Ekran görüntüleri ve ölçüm dosyaları:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f2/` (aşağıda kısaca `f2/` diye geçer)

---

## 1. Kısa özet

Paket, Türkiye'deki B2B üreticilerin sitelerine göre çok daha olgun. Görseller her dil için ayrı hazırlanmış: paket yazıları, açılış fotoğrafları ve alt metinler yerelleştirilmiş. Ticari koşullar da pazara göre değişiyor: Türkiye'de adet bazlı en az sipariş, yurt dışında palet bazlı; Türkiye'de kargo ücretsiz, yurt dışında kargoyu alıcı ödüyor. Bu, gerçek bir yerelleştirme. İç bağlantıların hepsi geçerli (231 adres tanımlı, kırık bağlantı 0). Görseller WebP biçiminde ve iyi sıkıştırılmış (en büyüğü 160 KB).

Uluslararası başarıyı belirleyecek riskler şunlar:

1. **Canonical ve hreflang:** Canlı sitede bütün yabancı ana sayfalar canonical olarak Türkçe ana sayfayı gösteriyor. Yeni dosyalar bunu düzeltmiyor; düzeltme webmasterın elle yapacağı adımlara bırakılmış. 231 sayfanın WPML'de tek tek birbirine bağlanması gerekiyor.
2. **Arapça telefon görünümü bozuk:** Arapça ana sayfada formdaki gizli tuzak alanı (`left:-9999px`) sağdan sola düzende sayfayı yaklaşık 10.000 px genişletiyor. Telefon öykünmesinde sayfa 1.648 px genişliğe açılıyor ve uzaklaşmış görünüyor.
3. **AB pazarına uygunluk riskleri:** "Havlu da geri dönüştürülebilir" çevre iddiası, ıslak havlu için "CE" iddiası, gizlilik metninde GDPR'ın hiç geçmemesi, Google Fonts'un uzaktan yüklenmesi ve ihracat listesinde İran ile Rusya'nın yer alması.
4. **Pazar anahtar kelimesi yerine Türkçeden aktarılmış terimler:** Ürün adları Türkçeden birebir aktarılmış: "roll wet towel", "feuchtes Rolltuch", "serviette humide en rouleau". Isıtıcı için seçilen "Handtuchwärmer", "chauffe-serviettes" ve "scaldasalviette" ise o dillerde öncelikle banyo havlu radyatörü anlamına geliyor.
5. **Yapay zekâ izi:** Blog girişlerinde tekrar eden kalıplar var ("İyi haber:", "Bu yazıda…", "Peki…?"). Hiçbir yerde yazar, kuruluş yılı ya da gerçek deneyim izi yok. Google'ın sorunu metnin yapay zekâyla yazılmış olması değil; ama bu eksikler E-E-A-T açısından zayıf.

### Genel not (10 üzerinden)

| Alan | Not | Kısa gerekçe |
|---|---|---|
| Görsel | 8,5 | Dile özel paket görselleri ve fotoğraflar, iyi sıkıştırma, boyut tutarlılığı. Görseller kişisel GitHub Pages hesabına bağımlı. |
| Tasarım | 7,5 | Temiz, tutarlı bir kart sistemi. Arapça taşma hatası var. Kiril, Yunan ve Arap harflerinde yazı tipi tutarsız. Telefonda sayfa çok uzun. |
| Yazılım | 6,5 | Kod düzenli, görsellerde genişlik ve yükseklik verilmiş, tembel yükleme var. Ana sayfa parçası 220 KB satır içi kod. Onay yönetimi ve form uç noktasında zayıflıklar, ikiye bölünmüş çerez ve başlık kodu var. |
| Metin | 7 | Çeviriler akıcı, rakamlar dillerin çoğunda tutarlı. Çevre, CE ve "en iyi" iddiaları riskli. Diller arasında referans çelişkisi var. |
| SEO | 6 | URL yapısı, başlıklar, iç bağlantı ve SSS şeması iyi. Canonical ve hreflang uygulaması webmastera kalmış. H1 zayıf. Product şeması, tarih ve yazar bilgisi yok. Anahtar kelimeler pazara göre seçilmemiş. |
| Yapay zekâ metni (risk) | 6 | Bilgi yoğun ve özgün rakamlar var. Ama kalıplar tekrarlanıyor ve E-E-A-T izi zayıf. |
| **Genel** | **7** | |

---

## 2. Bulgular

### A. SEO ve uluslararası SEO

**F2-01: Yabancı ana sayfaların canonical'ı Türkçe sayfayı gösteriyor; çözüm webmasterın elle yapacağı adıma bırakılmış**
- Alan: SEO · Önem: **kritik**
- Konum: canlı site `/en/`, `/ar/` ve diğerleri; `WEBMASTER_TALIMATI.txt` 5. adım
- Kanıt: Canlı `/en/` ve `/ar/` kaynağında `<link rel="canonical" href="https://www.hijyenlab.com/" />` var. Canlıda yalnızca 8 hreflang satırı var (el, bg, it yok) ve `x-default` Türkçe sayfayı gösteriyor. Canonical başka bir sayfayı gösterdiğinde Google o sayfanın hreflang işaretlerini de yok sayar. Bu yüzden 10 yabancı dil şu an fiilen dizinde görünmüyor.
- Öneri: Yayın günü 11 ana sayfanın kaynağını tek tek kontrol edin: kendi adresini gösteren canonical olmalı, 11 dil ve x-default birbirini karşılıklı göstermeli. Yoast alanını boşaltmak sorunu çözmezse WPML'nin "ana sayfa çevirisi" ayarına ve The7 temasına bakılmalı (sorunun kaynağı doğrulanmadı). Kontrolü bir tarama aracıyla (Screaming Frog hreflang raporu) belgeleyin.
- Bulan: Teknik SEO lideri

**F2-02: x-default kararı uygulanmıyor**
- Alan: SEO · Önem: orta
- Konum: `hijyenlab-seo-basliklar.txt` "DİLLERİN BİRBİRİNİ GÖSTERMESİ" bölümü
- Kanıt: Dosya hedefi `hreflang="x-default" href="https://www.hijyenlab.com/en/"` olarak yazıyor ve "WPML kendisi ekler" diyor. Oysa canlıda x-default `/` gösteriyor. WPML varsayılan dili (tr) x-default yapar; /en/ için ayrı bir ayar ya da filtre gerekir. Talimatta bunun nasıl yapılacağı anlatılmamış.
- Öneri: x-default için bir karar verin. Uluslararası bir B2B site için /en/ doğru seçim. Ya WPML'deki x-default ayarı ya da küçük bir `wpml_hreflangs` filtresi talimata eklenmeli.
- Bulan: Teknik SEO lideri

**F2-03: 66 ürün ve 154 blog sayfasının hreflang'ı tamamen elle yapılacak WPML bağlantısına bağlı**
- Alan: SEO · Önem: yüksek
- Konum: `WEBMASTER_TALIMATI.txt` 6c ve 7e
- Kanıt: Dosyalarda hreflang yok (Elementor parçası olduğu için olamaz). 220 sayfanın her biri WPML'de "Türkçesinin çevirisi" olarak elle bağlanmalı. Blog yazıları "Blog" üst sayfasının altında açılıyor; her dilde çevrilmiş üst sayfa doğru seçilmezse adresler `/en/blog/...` biçiminde oluşmaz.
- Öneri: WPML'in CSV içe aktarımını ya da WP-CLI ile bir betik kullanın. Tablo hazır: adres, dosya ve çeviri grubu. Yayından sonra bir tarayıcıyla "karşılıksız hreflang" ve "hatalı dil" raporu alın.
- Bulan: Teknik SEO lideri

**F2-04: Ana sayfa H1'i anahtar kelime içermiyor ve 11 dilde aynı genel ifade kullanılıyor**
- Alan: SEO / metin · Önem: yüksek
- Konum: `hijyenlab-ana-sayfa-*.html`, açılış bölümü `<h1>`
- Kanıt: H1 metinleri şöyle: TR "En iyilerin tercihi", EN "The choice of the best", DE "Die Wahl der Besten", RU "Выбор лучших". Asıl anahtar kelime ("Logolu rulo ıslak havlu") H1'in altında küçük bir satırda kalıyor (`f2/ana-tr-masa-ilk.png`).
- Öneri: H1'e ürün ve pazar terimini koyun, slogan alt başlığa insin. Örnekler: "Logolu ıslak havlu ve Oshibori üreticisi", "Erfrischungstücher mit Logo – direkt vom Hersteller".
- Bulan: Teknik SEO lideri ve İçerik stratejisti

**F2-05: Anahtar kelimeler Türkçeden aktarılmış; pazarın arama diline uymuyor**
- Alan: SEO / metin (yerelleştirme) · Önem: yüksek
- Konum: `yeni-sayfalar/seo-basliklar-ve-adresler.txt`, ana sayfa ürün kartları, adresler
- Kanıt:
  - **EN:** "Roll wet towel", `/en/roll-wet-towels/`. İngilizce konuşulan pazarlarda yaygın terimler "refreshing towels/wipes", "individually wrapped wet towels", "moist towelettes", "hot towels"tır. "Roll wet towel", "rulo ıslak havlu"nun birebir çevirisi.
  - **DE:** "Feuchte Rolltücher", `/de/feuchte-rolltuecher/`. Pazarda kullanılan terim "Erfrischungstücher (mit Logo)". Sitede de bu terim var ama ürün sayfası adresi ve H1 aktarma terimde.
  - **FR:** "serviette humide en rouleau". Pazarda "lingette rafraîchissante" ya da "serviette rafraîchissante" kullanılıyor.
  - **ES:** "toalla húmeda en rollo". İspanya'da restoran bağlamında "toallita refrescante" daha doğal (YM editör görüşü).
  - **BG:** "навити мокри кърпи" aktarma bir ifade.
  - Arama hacimleri ölçülmedi; bu değerlendirme anadil editörlerinin görüşüdür (doğrulanmadı).
- Öneri: Her pazar için Google Ads Anahtar Kelime Planlayıcı ve Search Console ile anahtar kelime araştırması yapın. Bulunan terimi başlık, H1, adres ve alt metinlere yerleştirin. Aktarma terim, "auch bekannt als …" gibi eşanlamlı olarak metinde kalabilir.
- Bulan: Yerelleştirme müdürü ve anadil editörleri

**F2-06: Isıtıcı sayfasının DE, FR ve IT adları banyo havlu radyatörüyle karışıyor**
- Alan: SEO / metin · Önem: orta
- Konum: `/de/handtuchwaermer/`, `/fr/chauffe-serviettes/`, `/it/scaldasalviette/` (`yeni-sayfalar/seo-basliklar-ve-adresler.txt`, ısıtıcı bölümü)
- Kanıt: "Handtuchwärmer", "chauffe-serviettes" ve "scaldasalviette" bu dillerde öncelikle banyo havlu ısıtıcısı ya da radyatör aramalarına karşılık gelir. Bu sayfa o aramalarda alakasız tıklama alır, doğru alıcıyı kaçırır (YM editör görüşü; SERP analizi yapılmadı, doğrulanmadı).
- Öneri: DE "Heißtuchwärmer / Wärmer für Erfrischungstücher", FR "chauffe-serviettes chaudes professionnel / chauffe-lingettes", IT "scalda salviette professionale per ristoranti" gibi daha dar ifadeler test edilmeli.
- Bulan: Yerelleştirme müdürü ve anadil editörleri

**F2-07: Ürün sayfalarında Product şeması yok; blog şemasında tarih yok; SSS zengin sonucu beklentisi gerçekçi değil**
- Alan: SEO · Önem: orta
- Konum: `yeni-sayfalar/*/*.html` (yalnızca FAQPage var), `blog*/` (BlogPosting var ama datePublished ve dateModified yok), `WEBMASTER_TALIMATI.txt` 7f
- Kanıt: 66 ürün sayfasında yalnızca `FAQPage` şeması var. 154 blog sayfasında `BlogPosting` ve `Blog` var ama tarih yok. Talimat "SSS ve Makale hatasız görünmeli" diyor; oysa Google Ağustos 2023'ten bu yana SSS zengin sonucunu yalnızca yetkili devlet ve sağlık siteleri için gösteriyor.
- Öneri: Ürün sayfalarına `Product` şeması (marka, malzeme, ölçü, görsel) ve `BreadcrumbList` ekleyin. Fiyat yoksa `offers` vermeyin. Blog yazılarına `datePublished` ve `dateModified` ekleyin. SSS şeması kalabilir ama müşteriye zengin sonuç sözü verilmemeli.
- Bulan: Teknik SEO lideri

**F2-08: Organization şeması iki kaynaktan geliyor ve içerikleri tutarsız**
- Alan: SEO / yazılım · Önem: orta
- Konum: `hijyenlab-baslik-kodu.html` satır 17; `hijyenlab-google-sema.html`; `EK_AYRINTILI_TALIMAT.txt` 15f
- Kanıt:
  - Başlık kodu her sayfaya `Organization` şeması ekliyor. Kontrolü yalnızca `data-hl` işaretli bir şema bloğu var mı diye yapıyor.
  - `hijyenlab-google-sema.html` aynı kurumu ikinci kez ekletiyor. 6. satırdaki "LOGO-ADRESI" talimatı eski kalmış.
  - EK talimat (15f) üçüncü bir `LocalBusiness` bloğu öneriyor; bu blokta logo adresi farklı (`/wp-content/uploads/hijyenlab-ana-sayfa/logo.png`).
  - Başlık kodundaki `availableLanguage` listesinde "it" yok; şema dosyasında var.
  - Kurum açıklaması bütün dillerde Türkçe.
  - Isıtıcı sıcaklığı şemada "70–80°C", `llms.txt` dosyasında "80°C".
- Öneri: Şemayı tek kaynakta toplayın (başlık kodu). Diğer iki talimatı kaldırın. Logo adresini kendi alan adınıza taşıyın (bkz. F2-21).
- Bulan: Teknik SEO lideri

**F2-09: SEO başlıkları ve açıklamaları kaynak dosya ile başlık kodu arasında çift kayıtlı; bazıları uzun**
- Alan: SEO · Önem: düşük
- Konum: `hijyenlab-baslik-kodu.html` satır 14 (`BAS` nesnesi) ve `hijyenlab-seo-basliklar.txt`; blog SEO dosyaları
- Kanıt: Başlık kodu, Yoast boş kalırsa başlığı JavaScript ile yazıyor. Aynı metin iki yerde tutuluyor. Uzunluklar: blog/TR 11 başlığı 74 karakter, 12 başlığı 75 karakter, 13 başlığı 74 karakter; FR ana sayfa açıklaması 163 karakter; yeni sayfalarda TR sıcak-soğuk başlığı 68 karakter.
- Öneri: Başlık ve açıklama yalnızca Yoast'ta tutulsun; JavaScript ile başlık yazma kaldırılsın (Google JS ile değiştirilen başlığı her zaman kullanmaz). 60 karakteri geçen başlıklar kısaltılsın.
- Bulan: Teknik SEO lideri

**F2-10: Dil önerisi şeridi her sayfada ana sayfaya gönderiyor**
- Alan: SEO / yazılım · Önem: düşük
- Konum: `hijyenlab-ana-sayfa-*.html` satır 7 (`data-diller`)
- Kanıt: Şeridin adres listesi yalnızca ana sayfaları içeriyor (`{"tr":"/","en":"/en/",…}`). Şerit yalnızca ana sayfalarda bulunduğu için şimdilik sorun değil. İleride ürün ve blog sayfalarına eklenirse ziyaretçiyi eşdeğer sayfa yerine ana sayfaya götürür.
- Öneri: Adresleri WPML'in dil değiştiricisinden (`icl_get_languages`) ya da sayfadaki `link[rel=alternate][hreflang]` etiketlerinden okuyun.
- Bulan: Ön yüz geliştirici

**F2-11: Arapça adresler İngilizce; blog konu planı 11 pazarda aynı**
- Alan: SEO / içerik · Önem: düşük ve orta
- Konum: `/ar/towel-warmer/` ve diğer Arapça adresler; `blog-diller/*/09-*` (kolonya konusu)
- Kanıt: Arapça adresler İngilizce sözcüklerden oluşuyor (kabul edilebilir, ama tutarsız). 13 blog konusunun hepsi her dile çevrilmiş. "Kokulu ıslak havlu mu, kolonyalı mendil mi?" yazısı Türk misafirperverlik geleneğine dayanıyor; DE "Feuchttuch mit Duft oder Kölnisch Wasser" yazısının Almanya'da arama karşılığı zayıf (doğrulanmadı).
- Öneri: Her pazar için ayrı bir konu planı yapın. Örnek konular: DE'de "Erfrischungstücher Gastronomie Großhandel", Körfez'de hac ve umre sezonu ile havayolu hizmeti, Yunanistan'da ada otelleri için sezon stoku.
- Bulan: İçerik stratejisti

### B. Yerelleştirme ve metin

**F2-12: Referans iddiası diller arasında çelişiyor**
- Alan: metin · Önem: orta
- Konum: numune bölümü. TR: "Sheraton, Swissôtel, Rixos ve Mövenpick'in tercihi". EN, DE, FR, ES, RU, RO, AR, EL, BG ve IT: "…Hilton and Mövenpick"
- Kanıt: `f2/tr.txt` ile `f2/en.txt` ve diğer dillerin metin dökümleri. Açılış görselinde de dile göre Rixos ya da Hilton paketi gösteriliyor (`f2/ana-tr-masa-ilk.png` ile `f2/ana-ru-tel-p0.png`).
- Öneri: Bilinçli bir pazar seçimiyse sorun yok. Ama her iki marka için de yazılı kullanım izni ve tedarik kanıtı bulunmalı. Marka logolarının reklamda kullanımı izne tabidir (doğrulanmadı).
- Bulan: Yerelleştirme müdürü ve anadil editörleri

**F2-13: "Ambalajı da havlu da geri dönüştürülebilir" iddiası AB'de riskli**
- Alan: metin (hukuki) · Önem: yüksek
- Konum: sertifika bölümü, 11 dil. Örnek DE: "Sowohl die Verpackung als auch das Tuch darin sind recycelbar."
- Kanıt: Kullanılmış, nemli ve kokulu bir dokumasız havlunun geri dönüşüm akışına girdiğine dair bir kanıt sunulmamış. AB'nin 2024/825 sayılı yönergesi kanıtsız ve genel çevre iddialarını tüketici ticari uygulamalarında yasaklıyor; uygulama tarihi 27.09.2026. Site B2B olduğu için kapsamı hukukçu değerlendirmeli (doğrulanmadı).
- Öneri: İddiayı ambalajla sınırlayın ("Tek malzeme OPP ambalaj, OPP geri dönüşüm akışına uygundur") ve bir kanıt belgesi bağlayın. "Havlu da geri dönüştürülebilir" ifadesini kaldırın.
- Bulan: Yerelleştirme müdürü ve İçerik stratejisti

**F2-14: Islak havlu için "CE" iddiası ve AB kozmetik mevzuatı**
- Alan: metin (hukuki) · Önem: yüksek
- Konum: sertifika bölümü ve SSS ("GMP ve CE uygundur", "with GMP and CE compliance"); `llms.txt`
- Kanıt: CE işareti elektrikli ısıtıcı BM41 için geçerlidir. Kokulu ıslak mendil ve havlular AB'de genellikle kozmetik ürün sayılır (1223/2009 sayılı Tüzük): CPNP bildirimi, AB'de bir sorumlu kişi ve güvenlik değerlendirmesi gerekir; CE işareti taşımaz. Ürünün sınıflandırması doğrulanmadı.
- Öneri: CE ifadesini yalnızca ısıtıcıya bağlayın. AB sayfalarında kozmetik uygunluk bilgisini (sorumlu kişi, CPNP) verin ya da AB ithalatçısıyla çalışıldığını belirtin.
- Bulan: Yerelleştirme müdürü

**F2-15: "Türkiye'nin en iyi ıslak havlusu" gibi üstünlük iddiaları ve Türkiye merkezli sosyal kanıt**
- Alan: metin · Önem: orta
- Konum: TR numune başlığı "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin"; açılış bölümü bütün dillerde "…Türkiye'nin önde gelen kurumlarının tercih ettiği" (EL: "κορυφαία ξενοδοχεία και φορείς της Τουρκίας")
- Kanıt: Kanıtlanmamış bir üstünlük iddiası. Yabancı alıcı için "Türk kurumları" referansı zayıf bir kanıt; Yunanistan pazarında "Türk kamu kurumları" vurgusu ters etki yapabilir (YM editör görüşü).
- Öneri: Yabancı dillerde ihracat referanslarını, uluslararası zincirleri, üretim kapasitesini ve belgeleri öne çıkarın. EL sayfasında kamu kurumu vurgusunu çıkarın.
- Bulan: Yerelleştirme müdürü ve anadil editörleri

**F2-16: İhracat listesinde İran ve Rusya**
- Alan: metin (itibar ve uyum) · Önem: orta
- Konum: sertifika bölümü, ülke listesi, 11 dil
- Kanıt: AB, ABD ve Kanada alıcısına yönelik sayfalarda "İran" ve "Rusya" ihracat noktası olarak listelenmiş. Kurumsal satın alma ekiplerinin uyum kontrolünde olumsuz değerlendirilebilir (yaptırım yorumu yapılmadı).
- Öneri: Dile göre farklı liste kullanın ya da bölgeler halinde gösterin. Hukuki görüş alın.
- Bulan: Yerelleştirme müdürü

**F2-17: Mikrodalga talimatı teknik olarak hatalı**
- Alan: metin · Önem: düşük
- Konum: sıcak-soğuk bölümü ve SSS. "mikrodalga fırında ortalama 100°C'de 10 saniye" / "About 10 seconds in a microwave at around 100°C"
- Kanıt: Mikrodalga fırının sıcaklık ayarı yoktur; ifade kafa karıştırıyor. Ambalajın mikrodalgaya uygunluğu belirtilmemiş.
- Öneri: "Orta güçte (≈600–800 W) yaklaşık 10 saniye; ambalaj açılmadan, sıcaklığı elle kontrol ederek" gibi bir ifade kullanın.
- Bulan: İçerik stratejisti

**F2-18: Gizlilik metni yalnızca KVKK'ya dayanıyor; AB ziyaretçisi için GDPR yok, DE için Impressum yok**
- Alan: metin (hukuki) / SEO güveni · Önem: yüksek
- Konum: `en/hijyenlab-privacy-notice.html`; ana sayfadaki gizlilik penceresi (örn. `f2/de.txt` satır 439–507: "gemäß Artikel 10 des türkischen Gesetzes Nr. 6698")
- Kanıt: AB'deki kişilere mal sunulması ve Google Analytics ile davranış izlenmesi GDPR m. 3(2) kapsamına girebilir. Gizlilik metinlerinde GDPR, AB temsilcisi (m. 27) ve şikâyet hakkı geçmiyor. Almanya'ya yönelik sayfada Impressum yok. Hukuki değerlendirme yapılmadı.
- Öneri: AB dillerine kısa bir GDPR eki ekleyin (hukuki dayanak, AB temsilcisi, haklar) ve DE için Impressum sayfası açın. Hukukçu onayı alın.
- Bulan: Yerelleştirme müdürü

**F2-19: Çeviri kalitesi genel olarak yüksek; küçük doğallık sorunları**
- Alan: metin · Önem: düşük
- Konum ve kanıt:
  - RU ve BG'de "Ваш", "Вашето", "Ви" büyük harfle yazılmış. Mektup üslubu; web pazarlamasında genellikle küçük harf kullanılır.
  - IT: "Tessuto non tessuto cross-lapped". İngilizce terim karışmış; doğrusu "a falda incrociata".
  - DE paket görselinde "Feuchttuch", sayfa başlığında "Feuchte Rolltücher", metinde "Erfrischungstuch". Üç farklı terim kullanılıyor (`f2/urun-de-tel-p0.png`).
  - EN paket görselinde "Wet towel", tasarım görselinde "Refreshing towel".
  - AR blogda içerik haritasındaki "›" ayırıcısı sağdan sola düzende ters yönü gösteriyor (`f2/blog-ar-tel-p0.png`).
- Öneri: Terim sözlüğü (termbase) oluşturun: her dil için tek ana terim ve izinli eşanlamlılar. Görsel yazılarını bu sözlüğe göre güncelleyin.
- Bulan: Yerelleştirme müdürü ve anadil editörleri

**F2-20: ISO 14001:2026 ve Pantone 2027 bilgileri güncel; belgenin kendisi doğrulanmadı**
- Alan: metin · Önem: düşük
- Konum: sertifika bölümü ("ISO 14001:2026"), Pantone bölümü ("Yeni · 2027 Aqua Splash, PANTONE 14-4812 TCX")
- Kanıt: ISO 14001:2026 Nisan 2026'da yayımlandı ([ISO](https://www.iso.org/news/2026/04/iso-14001-2026-published)). Aqua Splash, 1 Aralık 2026'da Pantone'nin 2027 rengi olarak açıklandı ([Dezeen](https://www.dezeen.com/?p=2390397), [FashionUnited](https://fashionunited.com/news/fashion/what-is-pantones-color-of-the-year-2027-meet-aqua-splash/2026120176035)). Şirketin 2026 sürümüne geçmiş bir belgesi olup olmadığı doğrulanmadı.
- Öneri: Belgelerin PDF'leri ya da sertifika numaraları ve belgelendirme kuruluşunun adı siteye konulmalı. Bu hem güven hem de E-E-A-T için önemli.
- Bulan: İçerik stratejisti

### C. Görsel

**F2-21: Bütün ana sayfa görselleri ve kurum logosu kişisel bir GitHub Pages hesabından geliyor**
- Alan: görsel / yazılım · Önem: yüksek
- Konum: `hijyenlab-ana-sayfa-*.html` (332 görsel), `hijyenlab-baslik-kodu.html` satır 17 (`logo`)
- Kanıt: Görsel adresleri `https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/hl-gorsel/…` biçiminde. 332 görselin hepsi şu an erişilebilir ve yerel kopyalarla birebir aynı (md5 karşılaştırması: 0 fark). Ancak hizmet seviyesi taahhüdü yok, hesap kişiye ait, görseller başka bir alan adından geldiği için ek DNS ve TLS bağlantısı gerekiyor ve Google Görseller'deki değer hijyenlab.com'a değil github.io'ya gidiyor.
- Öneri: Görselleri `/wp-content/uploads/hijyenlab-ana-sayfa/` klasörüne taşıyın (ürün ve blog sayfaları zaten bu yöntemle çalışıyor). Adresleri toplu olarak değiştirin.
- Bulan: Görsel tasarımcı ve Teknik SEO lideri

**F2-22: Görseller dile özel hazırlanmış (güçlü yön) ama referans logolarının alt metinleri aynı**
- Alan: görsel / erişilebilirlik · Önem: düşük
- Konum: referans bölümü
- Kanıt: 16 referans paketinin hepsinde aynı alt metin var: TR "Logolu ıslak havlu paketi", EN "Custom printed wet towel pack". Hangi kurum olduğu söylenmiyor. Paket görselleri ise 11 dilde ayrı ayrı yerelleştirilmiş (`f2/kontakt-logolu-rulo-islak-havlu-25x30.png`, `f2/kontakt-islak-havlu-ambalaj-tasarimi.png`).
- Öneri: Alt metinde kurum adını verin, örneğin "Sheraton için üretilmiş logolu ıslak havlu paketi" (kullanım izni varsa).
- Bulan: Görsel tasarımcı

**F2-23: TR tasarım adımlarındaki paket görselinde İngilizce ifade**
- Alan: görsel · Önem: düşük
- Konum: `gorseller/islak-havlu-ambalaj-tasarimi.webp` (TR): "Islak havlu · Refreshing towel"
- Kanıt: `f2/kontakt-islak-havlu-ambalaj-tasarimi.png`. Diğer dillerde tek dil kullanılıyor.
- Öneri: TR görselinde de yalnızca Türkçe kullanın ya da iki dilli yazımı bilinçli bir marka tercihi olarak her yerde tutarlı hale getirin.
- Bulan: Görsel tasarımcı

### D. Tasarım ve erişilebilirlik

**F2-24: Arapça ana sayfa telefonda yatay taşıyor (gizli tuzak alanı yüzünden)**
- Alan: tasarım / yazılım · Önem: **kritik** (canlıda tema doğrulanmalı)
- Konum: `hijyenlab-ana-sayfa-ar.html` satır 1187: `<input type="text" name="hl-web" … style="position:absolute;left:-9999px;…">`
- Kanıt:
  - Playwright ölçümü: 390 px genişlikte `scrollWidth = 10.389 px`; masaüstünde 11.439 px. Sayfa sola doğru 5.000 px kaydırılabiliyor.
  - Pixel 7 öykünmesinde `innerWidth = 1.648` çıktı; sayfa uzaklaşmış açılıyor (`f2/w-ana-ar-pixel7.png`, `f2/ana-ar-tel-kaydirilmis.png` boş beyaz alan).
  - Bu alan nötralize edildiğinde genişlik 390 px'e iniyor. Taşmanın tek nedeni bu alan.
  - Tema `body{overflow-x:hidden}` uyguluyorsa etki sınırlı kalabilir; canlıda doğrulanmadı.
- Öneri: `left:-9999px` yerine yöne bağlı olmayan bir gizleme kullanın: `position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%)`. Aynı kod 11 dilin hepsinde var; hepsinde düzeltin.
- Bulan: Ön yüz geliştirici

**F2-25: Kiril, Yunan ve Arap harfli sayfalarda yazı tipi tutarsız; Commissioner yüklemesi kısa talimatta yok**
- Alan: tasarım · Önem: orta
- Konum: `hijyenlab-ana-sayfa-ru.html` (31 kez `font-family:Commissioner,Blinker,…`), `EK_AYRINTILI_TALIMAT.txt` 27b; `WEBMASTER_TALIMATI.txt` (Commissioner hiç geçmiyor)
- Kanıt: Google Fonts'taki Blinker yalnızca latin ve latin-ext alt kümelerini içeriyor (Google Fonts CSS yanıtı ile doğrulandı). Ana sayfa parçası Commissioner'ı kendisi yüklemiyor, yalnızca adını veriyor. Ürün sayfaları Commissioner'ı kendi `<link>` etiketiyle yüklüyor. Webmaster kısa talimatı izlerse RU, BG ve EL ana sayfaları Helvetica ya da Arial'a düşer; ürün sayfalarıyla aynı görünmez. Arapça için bir yazı tipi tanımlanmamış.
- Öneri: Commissioner'ı (ve Arapça için örneğin Noto Kufi Arabic ya da IBM Plex Sans Arabic'i) yerel olarak yükleyin ve kısa talimata ekleyin.
- Bulan: Ön yüz geliştirici ve Görsel tasarımcı

**F2-26: "En üste çık" düğmesi telefonda birincil satış düğmesinin üstüne biniyor**
- Alan: tasarım · Önem: düşük
- Konum: `yeni-sayfalar/de/hijyenlab-rulo-de.html` (diğer ürün sayfalarında da aynı yapı var)
- Kanıt: `f2/urun-de-tel-p0.png`: ↑ düğmesi "Angebot mit Ihrem Logo anfordern" düğmesinin sağ ucunu örtüyor.
- Öneri: Düğme ilk ekran boyunca gizli kalsın ya da `bottom` değeri sabit satış düğmesine göre ayarlansın.
- Bulan: Görsel tasarımcı

**F2-27: Telefonda çerez şeridi ilk ekranın yaklaşık dörtte birini kaplıyor; açılıştaki pasif sekmelerin kontrastı düşük görünüyor**
- Alan: tasarım / erişilebilirlik · Önem: düşük
- Konum: açılış bölümü (`f2/ana-ru-tel-p0.png`, `f2/ana-ar-tel-p0.png`)
- Kanıt: Şerit 390×844 ekranda yaklaşık 170 px yükseklikte. Lacivert zemin üzerindeki açık mavi pasif sekme yazılarının ("Cafe ve restoranlarda") kontrastı gözle düşük; kontrast oranı ölçülmedi (doğrulanmadı).
- Öneri: Telefonda şeridi kısa metin ve tek satır düğmelerle küçültün. Kontrastı WCAG 2.2 AA (4,5:1) ölçütüne göre ölçüp düzeltin.
- Bulan: Görsel tasarımcı

### E. Yazılım, güvenlik, çerezler

**F2-28: Çerez ve onay altyapısı ikiye bölünmüş; Analytics'in iki kez sayılma riski var**
- Alan: yazılım · Önem: orta
- Konum: `hijyenlab-baslik-kodu.html` satır 13–16 ve 21–32; ana sayfa içindeki `.hl-cerez` şeridi; `hijyenlab-cerez-head.html`; `EK_AYRINTILI_TALIMAT.txt` 28–29 (GTM-N2ZGRNSZ)
- Kanıt:
  - Ana sayfalarda bir şerit var (Reddet, Ayarlar, Kabul et); diğer sayfalarda başlık kodunun ürettiği ayrı bir şerit var (yalnızca Reddet ve Kabul et, ayar seçeneği yok).
  - Ürün ve blog sayfalarında onayı geri çekme bağlantısı yok ("çerez" araması: 0 sonuç).
  - Başlık kodu gtag'i yalnızca `script[src*="G-YTYTTW115Q"]` yoksa yüklüyor. Sitede GTM içinden bir GA4 etiketi çalışıyorsa bu kontrol onu görmez ve aynı ziyaret iki kez sayılır (GTM yapısı doğrulanmadı).
  - Onay varsayılanının GTM'den önce çalışacağı WPCode konumuna bağlı ve garanti değil.
- Öneri: Tek bir onay bileşeni kullanın (başlık kodu). Her sayfanın altbilgisine "Çerez ayarları" bağlantısı ekleyin. GA4'ü yalnızca GTM'den ya da yalnızca gtag'den yükleyin. GTM Önizleme ile "Consent" sekmesini test edin.
- Bulan: Ön yüz geliştirici ve Teknik SEO lideri

**F2-29: AB ziyaretçileri için Consent Mode "advanced" ve url_passthrough**
- Alan: yazılım (hukuki) · Önem: orta
- Konum: `hijyenlab-baslik-kodu.html` satır 10–11
- Kanıt: gtag onaydan önce yükleniyor ve çerezsiz sinyal gönderiyor; `url_passthrough:true` açık. KVKK metni bunu açıklıyor ("çerezsiz, kimliksiz sinyaller"). Ancak bazı AB denetim otoriteleri onay öncesi gönderilen sinyallere karşı temkinli (hukuki görüş doğrulanmadı).
- Öneri: AB dilleri (/de/, /fr/, /es/, /it/, /ro/, /el/, /bg/) için "basic" moda geçmeyi (onaydan önce etiket yüklememeyi) değerlendirin.
- Bulan: Teknik SEO lideri

**F2-30: Google Fonts sayfaya uzaktan bağlanıyor**
- Alan: yazılım (hukuki) / hız · Önem: orta
- Konum: `yeni-sayfalar/*/*.html` ikinci satır (`<link href="https://fonts.googleapis.com/css2?family=Blinker…">`), blog dosyaları
- Kanıt: EK talimat (27c) yazı tiplerinin "sitenin kendisinden" yüklenmesini istiyor; teslim edilen dosyalar ise Google'a bağlanıyor. Almanya'da LG München'in 20.01.2022 tarihli kararı (3 O 17493/20) Google Fonts'un uzaktan yüklenmesini GDPR ihlali saymıştı.
- Öneri: `<link>` etiketlerini kaldırın; yazı tiplerini OMGF eklentisiyle ya da tema üzerinden yerel olarak sunun.
- Bulan: Ön yüz geliştirici

**F2-31: Form uç noktasında küçük güvenlik ve işlev zayıflıkları**
- Alan: yazılım · Önem: düşük
- Konum: `hijyenlab-form-eposta.php`
- Kanıt:
  - Kaynak kontrolü `stripos($kaynak, host)` ile yapılıyor; "hijyenlab.com.example.org" gibi bir adres de geçer, başlık ayrıca taklit edilebilir.
  - IP sınırlaması `REMOTE_ADDR` üzerinden yapılıyor. Site Cloudflare ya da bir vekil sunucu arkasındaysa bütün ziyaretçiler aynı IP'den görünür ve dakikada 3 gönderimden sonra gerçek müşteriler de engellenir.
  - Uç nokta kurulmamışsa ana sayfa formu hatayı sessizce yutuyor ve yalnızca WhatsApp açılıyor; kullanıcıya e-postanın gidip gitmediği söylenmiyor.
- Öneri: Kaynak adını `wp_parse_url` ile tam eşleştirin. Gerçek IP'yi `CF-Connecting-IP` başlığından güvenli biçimde okuyun. Nonce ya da Cloudflare Turnstile ekleyin.
- Bulan: Ön yüz geliştirici

**F2-32: Arapça sayfa sağdan sola yönünü temaya bırakıyor**
- Alan: yazılım · Önem: düşük
- Konum: `hijyenlab-ana-sayfa-ar.html` (CSS `[dir=rtl]` atalarına bağlı; kökte `dir` yok, yalnızca 2 bölümde `dir="rtl"` var)
- Kanıt: Canlı `/ar/` sayfası `<html dir="rtl" lang="ar">` ile açılıyor, yani şu an çalışıyor. Ancak tema ya da WPML ayarı değişirse bütün Arapça yerleşim bozulur.
- Öneri: Parçanın en dış kapsayıcısına `dir="rtl" lang="ar"` ekleyin.
- Bulan: Ön yüz geliştirici

---

## 3. Ek kapsam: sayfa uzunluğu, hız, webmaster zorluğu

### Ölçümler

Playwright ile ölçüldü; ölçüm betikleri `f2/olc.js` ve `f2/hiz.js`.

| Sayfa | Kelime (görünür) | H2 | Masaüstü yükseklik | Telefon yükseklik (390 px) | Parça boyutu | Satır içi CSS / JS / base64 |
|---|---|---|---|---|---|---|
| Ana sayfa TR | 1.474 | 21 (9'u gizli KVKK penceresinde) | 14.092 px (≈15,7 ekran) | 18.150 px (≈21,5 ekran) | 221 KB (gzip 64 KB) | 90 / 17 / 30 KB |
| Ana sayfa EN | 1.772 | 21 | 14.138 px | 18.542 px | 216 KB | 91 / 15 / 30 KB |
| Ana sayfa DE | 1.658 | 21 | 14.731 px | 19.454 px | 220 KB | 91 / 15 / 30 KB |
| Ana sayfa RU | 1.662 | 21 | 15.107 px | 20.159 px | 246 KB | 91 / 15 / 30 KB |
| Ana sayfa EL | 1.881 | 21 | 15.188 px | 20.293 px | 246 KB | 91 / 15 / 30 KB |
| Ana sayfa AR | 1.610 | 21 | 14.071 px | 17.991 px | 236 KB | 92 / 15 / 30 KB |
| Ürün: rulo TR | 572 | 10 | 5.420 px | 9.694 px | 25 KB | 12 / 0 / 0 KB |
| Ürün: rulo EN | 695 | 10 | 5.372 px | 10.110 px | 25 KB | 12 / 0 / 0 KB |
| Ürün: sıcak-soğuk TR | 314 | 8 | 4.031 px | 7.411 px | 32 KB | 16 / 1 / 0 KB |
| Blog 01 TR | 406 | 6 | 2.546 px | 3.224 px | 14 KB | 6 / 0 / 0 KB |
| Blog 08 TR | 641 | 9 | 3.712 px | 4.708 px | 17 KB | 6 / 0 / 0 KB |
| Blog 08 EN | 831 | 9 | 3.771 px | 4.852 px | 17 KB | 6 / 0 / 0 KB |

**Hız (telefon koşulu):** Moto G4 öykünmesi, 150 ms gecikme, 1,6 Mbit/s indirme, işlemci 4 kat yavaşlatılmış, önbellek kapalı. Sayfalar yerel bir sunucudan verildi, görseller gerçek GitHub Pages'ten geldi. Her sayfa iki kez yüklendi; ikinci ölçüm alındı.

| Sayfa | FCP | LCP | CLS | load | İstek sayısı | Aktarım | Görsel |
|---|---|---|---|---|---|---|---|
| Ana sayfa TR | 0,52 s | **3,01 s** | 0,001 | 3,09 s | 28 | 564 KB | 22 adet / 298 KB |
| Ana sayfa EN | 0,50 s | **2,84 s** | 0,000 | 2,85 s | 23 | 531 KB | 22 adet / 315 KB |
| Ana sayfa AR | 1,01 s | **2,75 s** | 0,023 | 3,48 s | 27 | 544 KB | 22 adet / 272 KB |
| Ürün rulo TR | 0,91 s | 0,91 s* | 0 | 1,18 s | 20 | 97 KB | (*yerel görseller 404 verdi, LCP gerçek değil) |
| Blog 08 TR | 0,70 s | 0,70 s* | 0,011 | 1,17 s | 9 | 85 KB | (*aynı nedenle) |

Önemli not: Bu değerler **yalnızca parçayı** ölçüyor. The7 teması, Elementor, WPML ve eklentiler eklenmedi; canlı Türkçe ana sayfanın HTML'i tek başına 492–502 KB. Gerçek LCP daha kötü olacaktır (doğrulanmadı).

**F2-33: Ana sayfa telefonda çok uzun; satış mesajı tekrar ediyor**
- Alan: tasarım / içerik (uzunluk) · Önem: orta
- Konum: `hijyenlab-ana-sayfa-*.html`
- Kanıt:
  - Telefonda 18.000–20.300 px; bu yaklaşık 21–24 telefon ekranı ve 12 içerik bölümü demek.
  - TR metinde aynı mesajlar tekrar ediyor: "2 saat" 6 kez, "ücretsiz" 12 kez, "Ücretsiz numune" 5 kez, "onay vermeden" 3 kez geçiyor.
  - Fiyat almanın birincil yolu (Tasarım Atölyesi) sayfanın ortasında; ziyaretçi ancak 7. bölümde ona ulaşıyor.
  - B2B alıcısı için bilgi yoğunluğu iyi. Ama tekrarlar ve dekoratif bölümler (Pantone yılları, "Oshibori kimler için" kartları) karar yolunu uzatıyor.
- Öneri:
  - Ana sayfayı 8–9 bölüme indirin.
  - Tekrarlanan "2 saat / ücretsiz / onay" bloklarını tek bir güven şeridinde birleştirin.
  - Pantone ve baskı adımlarını ürün sayfasına ya da bloga taşıyın.
  - Telefonda SSS'yi 5 soruyla sınırlayıp "tümü" bağlantısı verin.
  - Sonra GA4'te kaydırma derinliği olayıyla ölçün.
- Bulan: İçerik stratejisti ve Görsel tasarımcı

**F2-34: Blog yazıları kısa; uzunluk tek başına sorun değil ama özgün bilgi az**
- Alan: içerik (uzunluk) · Önem: düşük
- Konum: `blog/01-rulo-islak-havlu-nedir.html` (406 kelime), `blog/08-…` (641 kelime)
- Kanıt: Ölçüm tablosu. Ürün sayfaları 550–700 kelimeyle yeterli. Blog yazıları büyük ölçüde ana sayfa ve ürün sayfalarındaki bilgileri (ölçü, en az adet, 2 saat, 70–80°C) tekrarlıyor.
- Öneri: Uzunluğu artırmak yerine her yazıya en az bir özgün katkı ekleyin: üretimden fotoğraf, ölçüm, müşteri örneği, maliyet karşılaştırması (bkz. Bölüm 5).
- Bulan: İçerik stratejisti

**F2-35: Hız: ana sayfa parçasında LCP sınırda; satır içi CSS ağır; görseller başka bir alan adından geliyor**
- Alan: yazılım (hız) · Önem: orta
- Konum: `hijyenlab-ana-sayfa-*.html`
- Kanıt:
  - Telefon koşulunda LCP 2,75–3,01 s. Google'ın "iyi" eşiği 2,5 s, ve bu değer temasız ölçüldü.
  - Her ana sayfada 90 KB satır içi CSS var. Bu CSS 11 dilde ve her sayfa açılışında tekrar iniyor; tarayıcı önbelleğinden yararlanamıyor.
  - 30 KB base64 görsel gömülü. 16 ayrı `<script>` bloğu var.
  - LCP görseli github.io'dan geliyor (ek DNS ve TLS bağlantısı). CLS çok iyi (≤0,023), çünkü bütün görsellerde genişlik ve yükseklik verilmiş ve görsellerin 53'ü/63'ü tembel yükleniyor.
- Öneri:
  - Ortak CSS ve JS'i tek bir harici dosyaya alın (WPCode ya da tema altında `hijyenlab.css`, önbelleklenebilir).
  - Görselleri kendi alan adınıza taşıyın, LCP görseline `<link rel="preload">` ekleyin.
  - Yazı tiplerini yerel olarak sunun.
  - Kullanılmayan The7 ve Slider Revolution varlıklarını ana sayfadan kaldırın.
  - Yayından sonra PageSpeed Insights ve CrUX ile ölçün.
- Bulan: Ön yüz geliştirici

**F2-36: Webmaster için kurulum yükü yüksek; süre ve hata riski hafife alınmış**
- Alan: yazılım / süreç · Önem: yüksek
- Konum: `WEBMASTER_TALIMATI.txt`, `EK_AYRINTILI_TALIMAT.txt`, 4 zip paketi
- Kanıt ve tahmin:
  - **Kapsam:** 7 ana adım. 11 ana sayfa, 66 ürün sayfası ve 154 blog sayfası, toplam **231 sayfa** tek tek elle açılacak.
  - **Sayfa başına yapılacaklar:** yeni sayfa açma, adres, üst sayfa, Elementor HTML bileşenine dosya yapıştırma, tam genişlik şablonu, Yoast başlığı ve açıklaması, WPML çeviri bağlantısı, yayınlama.
  - **Diğer işler:** 3 yeni dili WPML'e ekleme, başlık kodu, canonical düzeltmesi, iki klasöre FTP ile görsel yükleme, form PHP'si, SMTP, SPF ve DKIM kayıtları.
  - **Süre tahminimiz:**
    - Ana sayfalar: yaklaşık 2,5–3 saat.
    - Ürün sayfaları: 66 × 8–10 dakika ≈ 9–11 saat.
    - Blog: 154 × 7–9 dakika ≈ 18–23 saat.
    - Ayarlar, FTP, form ve e-posta: yaklaşık 3–4 saat.
    - Kontrol ve düzeltmeler: yaklaşık 4–6 saat.
    - **Toplam ≈ 37–47 iş saati, yani 5–6 iş günü.**
    - Talimat "ana sayfayla AYNI GÜN" yayını şart koşuyor; tek kişi için bu gerçekçi değil.
  - **Çelişkili belgeler:** EK talimat eski bölüm bölüm yöntemi anlatıyor ("Süre: yaklaşık 30–40 dakika. Yalnızca Türkçe ana sayfa"). Kök klasörde hem bölüm dosyaları (`hijyenlab-*-bolumu.html`, `en/`, `de/` … klasörleri) hem de birleşik sayfalar duruyor. Webmasterın yanlış dosyayı yapıştırma riski yüksek.
- **Hata riskinin yoğunlaştığı yerler:**
  - WPML bağlantıları ve blog üst sayfaları (hreflang ve adresler bozulur).
  - JSON-LD satırının kopyalarken atlanması.
  - `unfiltered_html` yetkisi olmayan bir kullanıcının yapıştırması (WordPress `<script>` etiketlerini siler).
  - Görsellerin yanlışlıkla Ortam Kütüphanesi'ne yüklenmesi.
  - Yoast canonical düzeltmesinin unutulması.
  - Commissioner yazı tipinin kısa talimatta hiç geçmemesi.
- **Bakım zorluğu:**
  - Bir metni değiştirmek için 11 dosyada (ana sayfa) ve ilgili ürün ve blog dosyalarında elle değişiklik yapmak, sonra her birini Elementor'a yeniden yapıştırmak gerekiyor. Elementor'da metin düzenlenebilir alan yok; bütün sayfa tek bir HTML bloğu.
  - Örnek: "25 gün" ifadesi Türkçe dosyalarda 14 dosyada 20 kez geçiyor; İngilizce karşılığı "25 days" 13 dosyada. Yani üretim süresi değiştiğinde yaklaşık 11 dil × 14 dosya ≈ 150 dosya düzenlenip ilgili sayfalara yeniden yapıştırılmalı.
  - Telefon numarası 140 dosyada 421 kez geçiyor.
  - "70–80" ifadesi 176 dosyada geçiyor.
  - Bunlara ek olarak `llms.txt`, başlık kodundaki `BAS` nesnesi ve şema da ayrıca güncellenmeli.
- **Öneri:**
  1. Ortak verileri (telefon, en az adet, süreler, sıcaklıklar) tek bir kaynaktan çekin: WordPress kısa kodu (`[hl tel]`) ya da ACF veya WPML "String Translation" ile sabit metin.
  2. Ortak CSS ve JS'i tek dosyaya alın; sayfalarda yalnızca içerik kalsın.
  3. 231 sayfayı WP-CLI ya da WP All Import ve WPML ile CSV'den toplu oluşturun: adres, üst sayfa, Yoast alanları, çeviri grubu.
  4. EK talimatı ve kök klasördeki bölüm dosyalarını arşive kaldırın; tek bir talimat bırakın.
  5. Yayını aşamalara bölün. Önce ana sayfa ve ürün sayfaları; ürün kartlarındaki blog bağlantıları blog yayına girene kadar gizli kalsın.
  6. Yayın sonrası bir kontrol listesi ve tarama raporu tanımlayın.
- Bulan: Teknik SEO lideri ve Ön yüz geliştirici

---

## 4. Güçlü yönler

1. **Gerçek yerelleştirme:** Yabancı dillerde ticari koşullar pazara göre değiştirilmiş: palet bazlı en az sipariş, kargoyu alıcının ödemesi, "uluslararası kargo süresi dahil değil" notu. Blog tabloları da yerelleştirilmiş: TR'deki "kebapçı, ocakbaşı, meyhane" DE'de "Grill- und BBQ-Restaurant, Taverne", ES'de "asador, parrilla, marisquería" olmuş (YM).
2. **Dile özel görseller:** Paket yazıları 11 dilde ayrı hazırlanmış. Açılış fotoğrafları pazara göre seçilmiş: RU'da Sankt Petersburg havasında bir bina, AR'da Orta Doğu mimarisi. Alt metinler de yerelleştirilmiş (TR karakterli alt metin: 0) (GT, YM).
3. **Kırık bağlantı yok:** 231 tanımlı adres var; ana sayfa, ürün ve blog dosyalarındaki bütün iç bağlantılar ve sayfa içi çapalar geçerli. 610 görsel başvurusunun hepsinin dosyası mevcut; GitHub kopyaları yerel kopyalarla birebir aynı (TSL, ÖG).
4. **Adres yapısı temiz:** Dil klasörleri ve her dilde o dilin sözcükleriyle (Arapça dışında) kısa adresler kullanılıyor (TSL).
5. **Görsel performansı iyi:** Görseller WebP, en büyüğü 160 KB. Görsellerde `srcset`, `width/height` ve `loading="lazy"` var, LCP görselinde `fetchpriority="high"` var. CLS ≤0,023 (ÖG).
6. **Onay yönetimi tasarımı:** Google Consent Mode v2 kullanılıyor; Reddet ve Kabul et düğmeleri eşit ağırlıkta ve 11 dilde. Ana sayfada kategori seçimi yapılabiliyor (ÖG).
7. **Çeviri dili akıcı ve hitap tutarlı:** DE'de "Sie", FR'de "vous", IT'de "voi" ve AR'da çoğul hitap tutarlı kullanılmış; teknik terimler doğru (YM).
8. **Bilgi yoğunluğu ve rakamların tutarlılığı:** Ölçüler, gramajlar, en az adetler ve süreler ana sayfa, ürün sayfası, blog ve SSS'de tutarlı (yalnızca F2-08'deki ısıtıcı sıcaklığı ayrık) (İS).
9. **Erişilebilirlik ayrıntıları:** Düğme yükseklikleri 44 px ve üzeri. Kayan referans bandında "Kaymayı durdur" düğmesi var. `role="dialog"` ve `aria-label` kullanılmış (GT, ÖG).
10. **Güncel bilgiler:** ISO 14001:2026 ve Pantone 2027 "Aqua Splash" bilgileri, kaynaklarla doğrulandığı üzere güncel (İS).

---

## 5. Özel soru: Arama motorları yapay zekâyla üretilmiş metne nasıl bakıyor, ve bu site nasıl görünüyor?

### 5.1 Resmi tutum (kaynaklar)

- **Google, Şubat 2023:** "Google Search's guidance about AI-generated content" başlıklı yazıda Google, metnin nasıl üretildiğine değil kalitesine baktığını söylüyor: *"Our focus on the quality of content, rather than how content is produced…"*. Yasak olan, sıralamayı manipüle etmek amacıyla otomasyonla (yapay zekâ dahil) içerik üretmek: *"Using automation—including AI—to generate content with the primary purpose of manipulating ranking in search results is a violation of our spam policies."* Google ödüllendirdiği içeriği *"original, high-quality content that demonstrates qualities of what we call E-E-A-T"* diye tanımlıyor. Yazarı makul olarak merak edilen içeriklerde doğru yazar bilgisi (byline) öneriyor ve içeriği "kim, nasıl, neden" sorularıyla değerlendirmeyi tavsiye ediyor. Kaynak: https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- **Google spam politikaları, Mart 2024 güncellemesi:** "Scaled content abuse" kuralı, değer katmayan çok sayıda sayfanın üretilmesini, *nasıl üretildiğinden bağımsız olarak* (insan, yapay zekâ ya da ikisi) spam sayıyor. Kaynak: https://developers.google.com/search/docs/essentials/spam-policies#scaled-content (bu sayfa denetim sırasında ayrıca açılıp okunmadı; ifade Google'ın Mart 2024 duyurusuna dayanıyor, doğrulanmadı).
- **Google "Helpful, reliable, people-first content" rehberi:** İçeriğin özgün bilgi, rapor ya da analiz sunup sunmadığı ve ilk elden deneyim gösterip göstermediği gibi soruları soruyor. Kaynak: https://developers.google.com/search/docs/fundamentals/creating-helpful-content (bu sayfa bu denetimde ayrıca açılmadı).
- **Bing:** Bing Webmaster Yönergeleri de yapay zekâ içeriğini yasaklamıyor; kalitesiz ve otomatik üretilmiş içeriği spam olarak ele alıyor (bu denetimde açılıp okunmadı, doğrulanmadı).

**Sonuç:** "Yapay zekâ metni Google'da başarısız olur" söylentisi resmi tutumla örtüşmüyor. Başarısız olan, değer katmayan, kalıp ve genel içerik; özellikle bu içerik çok sayıda sayfada çoğaltıldığında. HijyenLab için asıl risk, 11 dilde 13 yazının aynı şablonla çoğaltılması (154 sayfa) ve özgün deneyim izinin bulunmaması.

### 5.2 Sitedeki metinlerin değerlendirmesi

**Yapay zekâ kalıbı izleri** (İçerik stratejisti ve anadil editörlerinin tespiti):

| Kalıp | Sayı | Örnek ve dosya |
|---|---|---|
| "İyi haber: …" | 9 kez, 4 dosya | `blog/03-sicak-havlu-servisi-nasil-kurulur.html`: "Sıcak havlu, misafirin restoranınızı hatırlamasını sağlayan küçük ama etkili bir dokunuştur. İyi haber: kurmak sanıldığı kadar zor değil." · `blog/05-logolu-islak-mendil-logo-dosyasi.html`: "İyi haber: başlamak için kusursuz bir dosyaya ihtiyacınız yok." · `blog/10-sicak-havlu-mu-soguk-havlu-mu.html`: "…aynı şeyi söyler: "Sizi düşündük." İyi haber, ikisi için ayrı ürün almanız gerekmez." |
| "Bu yazıda / Bu rehberde …" | 9 + 6 kez | `blog/08-otel-restoran-islak-havlu-secimi.html`: "Doğru seçim; servis biçiminize, misafirinize ve markanızı nasıl göstermek istediğinize bağlıdır. Bu rehberde karar vermeyi kolaylaştıracak adımları sırayla anlatıyoruz." · `blog/06-…`: "Bu yazıda üçünü de açık rakamlarla yanıtlıyoruz." |
| Retorik "Peki …?" | 6 kez | `blog/01-rulo-islak-havlu-nedir.html`: "Peki ıslak mendilden farkı ne, hangi işletmeye hangisi uygun?" · `blog/07-ifra-nedir-islak-havlu-kokulari.html`: "Peki IFRA nedir, bir kokunun IFRA uyumlu olması ne anlama gelir…?" |
| "küçük ama etkili" | 3 kez | `blog/03-…` (yukarıda) |
| EN karşılıkları | "In this article/guide" 15 kez, "small but" 3 kez | `blog-diller/en/*` |
| Genel geçer açılış | ana sayfa 11 dil | "Sağlıklı, hijyenik çözümler." / "Healthy, hygienic solutions." / "Gesunde, hygienische Lösungen." (`hijyenlab-ana-sayfa-*.html` açılış bölümü) |
| İkili simetrik slogan | ana sayfa | "Bir havlu, iki karşılama." / "One towel, two welcomes." |

**E-E-A-T eksikleri:**
- Yazar yok: BlogPosting şemasında `author` yalnızca kuruma işaret ediyor; sayfada imza da yok.
- Yayın ve güncelleme tarihi yok.
- Kuruluş yılı, tesis, makine parkı, ekip ve üretimden fotoğraf yok. "since / yılından beri / years of experience" gibi ifadeler bütün dosyalarda yalnızca 2 kez geçiyor; bunlar da kuruluş bilgisi değil.
- Belgelerin numarası ve belgelendirme kuruluşu belirtilmemiş.
- Müşteri vakası ya da alıntı yok; referanslar yalnızca logo olarak gösteriliyor.

**Özgün bilgi ve gerçek uzmanlık izleri (olumlu):**
- Somut ve şirkete özgü rakamlar: "17 cm'lik paketten 25×30 cm havlu", "adet başına 15 g", "23 litre · 200 W", "Koli: 400 / 500 / 625 / 1.000 / 250 adet", "palet 36 koli · 14.400 adet".
- Uygulamaya dönük hesap: `blog/08-…`: "günde 100 misafir ağırlayan 4 şubeli bir işletme için … 100 × 3 × 30 × 4 = 36.000 adet".
- Yerel kültür bilgisi: `blog/09-kolonyali-mendil-mi-kokulu-islak-havlu-mu.html`: "Türkiye'de misafire kolonya ikram etmek köklü bir gelenek."
- Sektör ayrımı: steakhouse, balık restoranı, spa ve yat için ayrı öneri tablosu.

Bu rakamlar yapay zekânın kendi başına üretemeyeceği türden şirket bilgileri; içerik "tamamen genel" değil. Sorun, bu bilgilerin şablonlaşmış giriş ve kapanış kalıplarıyla sarılması ve aynı bilgilerin 154 sayfada tekrarlanması.

**Değerlendirmemiz:** Metinler, bir uzmanın yazmadığı ya da düzenlemediği izlenimini veren *yapay zekâ destekli şablon metin* görünümünde. Okuyucuya yararlı ama ayırt edici değil. Google'ın cezalandırma ölçütüne ("ölçekli, değer katmayan içerik") girmesi için açık bir neden görmüyoruz. Rakipler karşısında öne çıkarmak için ise E-E-A-T sinyalleri gerekiyor.

### 5.3 Öneriler

1. Her blog yazısına gerçek bir yazar ekleyin (adı, unvanı, kısa biyografi ve fotoğrafı; örneğin üretim müdürü ya da tasarımcı). `Person` şeması ve `datePublished` / `dateModified` alanlarını ekleyin.
2. Kalıp girişleri çıkarın ("İyi haber:", "Bu yazıda…", "Peki…?"); yazıya doğrudan bir olay ya da rakamla başlayın.
3. Her yazıya en az bir ilk elden kanıt ekleyin: üretim hattından fotoğraf ya da video, ısıtıcıda kaç dakikada kaç °C'ye ulaşıldığına dair kendi ölçümünüz, bir otel müşterisinin adlı kullanım hikâyesi (izinli).
4. Yabancı dillerde anadil editörü düzeltmesi yaptırın ve pazara özgü konular ekleyin (bkz. F2-11). Çeviri yoluyla çoğaltılan 154 sayfa yerine, pazar başına daha az ama daha özgün yazı yayınlayın.
5. "Hakkımızda" sayfası açın: kuruluş yılı, tesis adresi ve fotoğrafları, kapasite, belge PDF'leri. `Organization` şemasına `foundingDate` ekleyin.

---

### Kaynaklar
- Google Search Central Blog, "Google Search's guidance about AI-generated content" (8 Şubat 2023): https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- Google Search Central, Spam politikaları, "Scaled content abuse": https://developers.google.com/search/docs/essentials/spam-policies (bu denetimde açılmadı)
- Google Search Central, "Creating helpful, reliable, people-first content": https://developers.google.com/search/docs/fundamentals/creating-helpful-content (bu denetimde açılmadı)
- ISO, "ISO 14001:2026 published": https://www.iso.org/news/2026/04/iso-14001-2026-published
- Dezeen, Pantone 2027 Aqua Splash: https://www.dezeen.com/?p=2390397 · FashionUnited: https://fashionunited.com/news/fashion/what-is-pantones-color-of-the-year-2027-meet-aqua-splash/2026120176035
- Google Fonts CSS yanıtı (Blinker için yalnızca latin ve latin-ext alt kümeleri): https://fonts.googleapis.com/css2?family=Blinker:wght@400
- Canlı site kaynak kodu (canonical ve hreflang): https://www.hijyenlab.com/ , /en/ , /ar/ (6 Aralık 2026)
