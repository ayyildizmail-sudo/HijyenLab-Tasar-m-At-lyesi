# HijyenLab yeni site denetimi: Firma 5 raporu
**Firma 5:** UX araştırması, dönüşüm optimizasyonu (CRO) ve içerik/metin yazarlığı ajansı
**Tarih:** 6 Aralık 2026
**İncelenen dosyalar:** `/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim/` (yalnızca okundu, hiçbir dosya değiştirilmedi)
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f5/`

---

## 1. Kısa özet

Teslim paketi düzenli hazırlanmış, ayrıntılı bir iş. Görseller WebP biçiminde ve iyi sıkıştırılmış, her dilin kendi dilinde paket görseli var. Ölçü, adet, süre ve koku bilgileri somut verilmiş. Yabancı dillerde ticari koşullar (palet bazlı en az sipariş, kargonun alıcıya ait olması) bilinçli olarak yerelleştirilmiş. Çeviriler akıcı ve doğal okunuyor. Pantone 2027 (Aqua Splash) ve ISO 14001:2026 gibi güncel bilgiler doğru çıktı.

B2B alıcı gözüyle bakınca dönüşümü en çok kesen sorunlar şunlar:
1. **Söz verilip tutulamayan teklif akışı.** Sitede "fiyat teklifiniz anında hazır" deniyor. Oysa Tasarım Atölyesi deneme sürümünde ve talep kaydetmiyor. Form da yalnızca WhatsApp'ı açıyor. Yabancı dil bloglarında ise sitede olmayan bir "Design Studio"ya yönlendiriliyor.
2. **Kanıtsız iddialar.** "Türkiye'nin en iyi ıslak havlusu", "2 yıl boyunca ilk günkü gibi nemli", "havlu da geri dönüştürülebilir", "bir dermatoloğa göre", "ortalama 100°C'de mikrodalga" gibi ifadelerin arkasında kanıt yok.
3. **E-E-A-T eksikliği.** Fabrika adresi, fotoğrafı, kuruluş yılı, yazar ya da tarih yok. Blog yazıları kısa ve tek kalıptan çıkmış gibi.

Ek kapsam (bölüm 6):
- **Uzunluk:** Ana sayfa telefonda yaklaşık 22 ekran; sosyal kanıt ve fiyat aracı çok aşağıda.
- **Hız:** Teslim edilen kod hızlı (kısıtlı telefonda LCP en fazla 1,4 sn), ama aralıklı CLS var ve tema yükü ölçülmedi.
- **Webmaster:** Kurulum 231 sayfanın elle yapıştırılması demek, yaklaşık 30–40 saat sürer. İki talimat çelişiyor ve eski bölüm dosyaları pakette duruyor; en ciddi kurulum riski bu.

Yapay zekâ sorusunun cevabı: Arama motorları metni yapay zekâyla yazıldığı için cezalandırmıyor. Hedef aldıkları şey, değer katmayan, ölçekli üretilmiş ve denetimsiz içerik. HijyenLab metinleri çoğunlukla somut ve ürüne özgü. Yine de kalıp girişler, sayfadan sayfaya kopyalanan cümle blokları, adı verilmeyen uzman alıntısı ve kişi/tarih izinin olmaması "şablon içerik" sinyali veriyor. Risk düşük ile orta arasında. Nasıl düzeltileceği raporun 5. bölümünde.

### Genel not (10 üzerinden)
| Alan | Not | Gerekçe |
|---|---|---|
| Görsel | 7,5 | WebP ve dile göre paket görselleri iyi. Gerçek kullanım/fabrika fotoğrafı yok, başka markaların logoları ön planda. |
| Tasarım | 7,5 | Temiz ve tutarlı kart sistemi, mobilde yatay kayma yok. İlk ekranda iki şerit üst üste biniyor, odak halkası zayıf, Arapçada düzen aynalanmamış. |
| Yazılım | 6,5 | Hata yok, iç bağlantılar tam. Teklif aracı ve form arka uca bağlı değil, Atölye kişisel bir github.io alan adında çalışıyor. |
| Metin | 7,0 | Somut ve akıcı. Kanıtsız üstünlük iddiaları, birkaç anlamsız ifade ve diller arası iddia farkları var. |
| SEO | 6,5 | Adres yapısı ve başlıklar iyi. H1 anahtar kelime içermiyor, 3 TR blog başlığı uzun, makale tarihi yok, SSS zengin sonuçları artık gösterilmiyor. |
| Yapay zekâ metni riski | 6,5 | Kalıp ve şablon izleri var, deneyim izi zayıf. Ceza riski değil, "yardımcı içerik" kalitesi açısından eksik. |
| Site uzunluğu (ek kapsam) | 6,5 | Ana sayfa telefonda 21 ekran uzunluğunda, referanslar 9. ekranda, fiyat aracı 15,5. ekranda. Ürün ve blog sayfaları ise kısa. |
| Hız (ek kapsam) | 7,0 | Görseller hafif ve lazy. Ana sayfa HTML'i 226 KB, satır içi CSS 92 KB. Aralıklı CLS 0,16–0,20. Tema yükü ölçülmedi. |
| Webmaster kolaylığı (ek kapsam) | 4,5 | 231 sayfa elle yapıştırılacak. İki talimat birbiriyle çelişiyor ve eski bölüm dosyaları pakette duruyor. Tek bir metin değişikliği onlarca dosyaya dokunmayı gerektiriyor. |
| **Genel** | **7,0** | (ek kapsam notları genel nota katılmadı) |

---

## 2. Bulgular

### F5-01: Teklif aracı "anında fiyat" sözü veriyor ama talep kaydedilmiyor
- **Alan:** yazılım / dönüşüm
- **Önem:** kritik
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 974 ve 1090 ("fiyat teklifiniz anında hazır"), satır 984 (iframe `data-src="https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/"`). `SUNUCU_IHTIYAC_LISTESI.txt` A bölümü.
- **Kanıt:** Sunucu listesi şöyle diyor: "Atölye GitHub'daki deneme sürümünden gösteriliyor. Fiyat hesaplanıyor ama talep kaydı ve e-posta kapalı ('Yerel önizleme hazır. Gönderim yapılmadı.' yazıyor)." Aynı belgeye göre "drizzle/0003 yalnızca 3 ürünü kabul ediyor; 30×30, 30×35, mendil ve Oshibori talepleri reddediliyor."
- **Etki:** En sıcak alıcı, yani logosunu yükleyip fiyat gören kişi, satış ekibine hiç ulaşmıyor. Bu, dönüşüm hunisinin tam en dar yerinde bir kayıp.
- **Öneri:** Atölye `tasarim.hijyenlab.com` üzerinde talep kaydıyla çalışana kadar iki yoldan biri seçilsin:
  - (a) Bölüm "Logonuzu WhatsApp/e-postayla gönderin, 2 saatte görsel ve fiyat" akışına çevrilsin (EN sayfası zaten böyle).
  - (b) Atölyenin son adımına zorunlu bir "Teklifi WhatsApp/e-posta ile gönder" düğmesi eklensin.
- **Bulan:** Dönüşüm optimizasyonu uzmanı (doğrulama: Ön yüz geliştirici)

### F5-02: Form "Sizi arayalım" diyor ama WhatsApp açıyor, e-posta gitmiyor
- **Alan:** yazılım / dönüşüm
- **Önem:** yüksek
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 1203 (düğme "Sizi arayalım"). Altındaki not: "WhatsApp açılıyor; mesajı göndermeniz yeterli." Arka planda `fetch('/wp-json/hijyenlab/v1/talep', …keepalive)` çağrılıyor, ama PHP parçası kurulmazsa sessizce boşa düşüyor (SUNUCU listesi B bölümü).
- **Kanıt:** Düğme metni ile davranışı uyuşmuyor. Kurumların satın alma birimleri ve otel zincirlerinde iş bilgisayarında WhatsApp çoğu zaman kullanılamıyor (bu bir UX araştırma gözlemi, bu sitede kullanıcı testiyle doğrulanmadı).
- **Öneri:** `hijyenlab-form-eposta.php` ve WP Mail SMTP, ana sayfayla aynı gün kurulsun. Düğme "Gönderin, sizi arayalım" olsun. WhatsApp ayrı ve isteğe bağlı bir düğme olarak kalsın. Gönderimden sonra sayfa içinde "Talebiniz alındı" onayı gösterilsin.
- **Bulan:** UX araştırmacısı

### F5-03: Yabancı dil blogları sitede olmayan "Design Studio"ya yönlendiriyor
- **Alan:** metin / dönüşüm
- **Önem:** yüksek
- **Konum:**
  - `blog-diller/en/12-how-many-wet-towels-per-month.html` satır 104: "Enter the quantity you calculated in the Design Studio; your quote is ready within 2 hours"
  - `blog-diller/en/05-…` (4 geçiş), `06-…` (4), `11-…` (3)
  - `blog-diller/de/06-…` "Designstudio", `blog-diller/es/06-…` "Estudio de diseño"
- **Kanıt:** EN, DE ve AR ana sayfalarında Atölye iframe'i yok (`grep '<iframe'` sonucu 0). EN ana sayfa bu bölümü "Send your logo on WhatsApp" olarak değiştirmiş. Bağlantı `/en/#hl-atolye-uygulama` adresine gidiyor ve orada araç yok.
- **Öneri:** Yabancı dil bloglarındaki "Design Studio" ifadeleri, ana sayfadaki "Send your logo (WhatsApp / e-mail)" akışıyla aynı ifadeye çekilsin. EN blog 06'daki "Design Studio is not binding and requires no sign-up" cümlesi kaldırılsın.
- **Bulan:** Baş metin yazarı / editör

### F5-04: Kanıtsız üstünlük iddiası ve referans markalarla ima edilen onay
- **Alan:** metin / güven
- **Önem:** yüksek
- **Konum:**
  - `hijyenlab-ana-sayfa-tr.html` satır 816 "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin", satır 817 "Sheraton, Swissôtel, Rixos ve Mövenpick'in tercihi."
  - Hero H1 "En iyilerin tercihi" ve hero görselinde Sheraton, Swissôtel, Rixos, Mövenpick logolu paketler (ekran görüntüsü `f5/kes-hijyenlab-ana-sayfa-tr-masa-00.jpg`)
- **Kanıt:** "En iyi" iddiası için kaynak yok. EN dosyasında aynı satır "Sheraton, Swissôtel, Hilton and Mövenpick" diyor, Arapça hero'da da Hilton var. Yani hangi markanın gösterileceği dile göre değişiyor. Referans duvarında T.C. valilikleri, Jandarma ve İletişim Başkanlığı gibi kamu kurumlarının logoları da var.
- **Öneri:**
  - Üstünlük iddiası ölçülebilir bir kanıtla değiştirilsin, örneğin "Sheraton, Swissôtel ve 40'tan fazla kurumun ıslak havlusunu üretiyoruz".
  - Marka listesi bütün dillerde aynı olsun.
  - Her marka ve kamu logosu için yazılı kullanım izni olduğu teyit edilsin. Ticari reklam mevzuatı açısından hukuki kontrol önerilir (bu bir hukuki görüş değildir; izin durumu doğrulanmadı).
- **Bulan:** Baş metin yazarı / editör (marka listesi farkı: Bilgi mimarı)

### F5-05: "Mikrodalgada ortalama 100°C'de 10 saniye" fiziksel olarak anlamsız ve güvenlik uyarısı yok
- **Alan:** metin
- **Önem:** yüksek
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 592, 1087, 1100. Aynı ifade bütün dillerde var: DE "bei rund 100 °C", FR "à environ 100 °C", RU "при температуре около 100°C".
- **Kanıt:** Mikrodalga fırınlarda sıcaklık ayarı yok, güç (watt) ayarı var. Kapalı OPP paketin ısınınca şişip patlama ve buharla yakma riski hiç anılmıyor. Ayrıca "Talep edilirse kolonyalı üretim" deniyor (9 sayfada geçiyor). Alkollü bir ürünün 70–80°C'lik ısıtıcıda ya da mikrodalgada ısıtılmasına dair bir uyarı da yok. Blog 09'un kendisi "Kolonyalı ürünler ısıtılmaz" diyor.
- **Öneri:** Cümle şöyle değiştirilsin: "Isıtıcı yoksa 800 W mikrodalgada 8–10 saniye (paketi delmeden, tek tek ısıtın; sıcaklığı elinizle kontrol edip sunun)". Bu değerler müşterinin kendi testleriyle doğrulanmalı. "Kolonyalı ürünler ısıtılmaz" uyarısı ürün sayfalarına da eklensin.
- **Bulan:** Baş metin yazarı / editör

### F5-06: Kanıt gerektiren ürün iddiaları
- **Alan:** metin / güven
- **Önem:** orta
- **Konum ve kanıt:**
  - "2 yıl boyunca ilk günkü gibi nemli": `hijyenlab-ana-sayfa-tr.html` satır 601. Blog 03, 06, 09 ve EN 12'de de var. Test raporuna ya da raf ömrü belgesine bağlantı yok.
  - "Ambalajı da içindeki havlu da geri dönüştürülebilir": satır 772. Kullanılmış, kirli ve nemli dokumasız havlunun pratikte geri dönüştürülebilir olduğu tartışmalı. Bu, yeşil aklama (greenwashing) olarak algılanabilir.
  - "Her ülkeye ihracat": "her" kelimesi mutlak bir iddia.
- **Öneri:** Raf ömrü test belgesi (laboratuvar adı ve tarihiyle) eklensin. Geri dönüşüm cümlesi "Ambalaj tek malzeme OPP; geri dönüşüm altyapısı olan bölgelerde ayrıştırılabilir" gibi doğrulanabilir bir ifadeye çekilsin. İhracat için "X ülkeye gönderdik" gibi gerçek bir sayı verilsin.
- **Bulan:** Baş metin yazarı / editör

### F5-07: Adı verilmeyen uzman alıntısı ("bir dermatoloğa göre")
- **Alan:** yapay zekâ metni / güven
- **Önem:** orta
- **Konum:** `blog/09-kolonyali-mendil-mi-kokulu-islak-havlu-mu.html` satır 71. Ayrıca `blog-diller/en/07-what-is-ifra-wet-towel-fragrances.html` ve `09-scented-wet-towels-vs-cologne-wipes.html`: "according to a dermatologist, high levels of alcohol and perfume can irritate the skin".
- **Kanıt:** Kim olduğu, kaynağı ve tarihi belli olmayan bir uzman alıntısı. Yapay zekâ metinlerinde sık görülen bir "otorite dolgusu" kalıbı, E-E-A-T'ye de zarar veriyor.
- **Öneri:** Ya gerçek ve adı verilen bir uzman görüşü kullanılsın ya da hakemli bir kaynak/kurum sayfasına bağlantı verilsin. İkisi de yoksa cümle çıkarılsın.
- **Bulan:** SEO içerik uzmanı

### F5-08: Blog 06 "açık rakamlarla" diyor ama fiyat rakamı vermiyor
- **Alan:** metin / dönüşüm
- **Önem:** orta
- **Konum:** `blog/06-logolu-islak-havlu-siparis-fiyat-sure.html` satır 53 ("Bu yazıda üçünü de açık rakamlarla yanıtlıyoruz"), satır 73 ("birim fiyatımız adede göre değişmez").
- **Kanıt:** Yazıda hiçbir fiyat ya da fiyat aralığı yok. Ayrıca "çok alırsam fiyat düşer mi? Hayır" cevabı otel ve kurum satın almacısı için itici: büyük alıcıyı ödüllendirmiyor ve hacim indirimi sorusunu kapatıyor.
- **Öneri:**
  - "Örnek: 25×30 beyaz zemin, 10.000 adet için birim fiyat X–Y TL aralığında (KDV hariç, [ay/yıl])" gibi bir aralık verilsin.
  - "Adede göre değişmez" ifadesi "şeffaf sabit birim fiyat: küçük işletme de büyük zincir de aynı fiyatı öder" diye olumlu bir dile çevrilsin.
  - Bu bir ticari karar olduğu için müşteriyle teyit edilmeli.
- **Bulan:** Dönüşüm optimizasyonu uzmanı

### F5-09: Hero H1 "En iyilerin tercihi" genel geçer ve anahtar kelime içermiyor
- **Alan:** SEO / metin
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html` satır 120. EN "The choice of the best", DE "Die Wahl der Besten", FR "Le choix des meilleurs" (doğrudan çeviri).
- **Kanıt:** Sayfanın tek H1'inde "logolu ıslak havlu" ya da "ıslak mendil" geçmiyor. Anahtar kelime küçük bir alt satırda kalıyor ("Logolu rulo ıslak havlu"). Hero'daki "Sağlıklı, hijyenik çözümler." cümlesi hiçbir bilgi taşımıyor.
- **Öneri:** H1 "Logolu ıslak havlu ve ıslak mendil üreticisi" olsun. Slogan üst satıra (eyebrow) taşınsın. İlk paragraf kanıtla açılsın: "5.000 adetten başlayan logolu üretim, 2 saatte ücretsiz tasarım, ertesi gün numune".
- **Bulan:** SEO içerik uzmanı

### F5-10: Mobil ilk ekranı dil şeridi ve çerez kutusu kaplıyor
- **Alan:** tasarım
- **Önem:** orta
- **Konum:** Ana sayfa, 390 px genişlik. Ekran görüntüsü `f5/kes-hijyenlab-ana-sayfa-tr-tel-00.jpg` (ayrıca masaüstü `f5/kes-hijyenlab-ana-sayfa-tr-masa-00.jpg`).
- **Kanıt:** Üstte "This page is also available in English" şeridi, altta çerez kutusu var. Çerez kutusu hero'daki "Hemen arayın / WhatsApp" düğmelerinin üstüne biniyor. İlk gelen ziyaretçi ana eylem düğmelerini göremiyor.
- **Öneri:** Mobilde çerez bildirimi ince bir alt şerit olsun. Dil önerisi çerez seçimi yapıldıktan sonra gösterilsin. İkisi aynı anda çıkmasın.
- **Bulan:** UX araştırmacısı

### F5-11: E-E-A-T: üretici olduğunu kanıtlayan içerik yok
- **Alan:** metin / SEO / güven
- **Önem:** yüksek
- **Konum:** Bütün site. `llms.txt` ve şemadaki adres "Talatpaşa Cad. No:5, Levent" (ofis bölgesi).
- **Kanıt:** "Tüm ürünlerimizi kendi tesisimizde üretiyoruz" cümlesi en az 10 yerde geçiyor. Ancak tesisin adresi, fotoğrafı, makine parkı, kuruluş yılı, ekip ya da kapasite bilgisi hiçbir sayfada yok. `grep 'fabrika|kuruldu|yıldır|hakkımızda'` sonucu boş. Blogların hiçbirinde yazar adı ya da yayın/güncelleme tarihi yok; şemada `datePublished` da yok.
- **Öneri:**
  - Bir "Üretim tesisimiz" bölümü ya da sayfası eklensin: gerçek fotoğraf/video, adres, metrekare, günlük kapasite, kuruluş yılı.
  - Bloglara gerçek bir yazar (ör. üretim müdürü), kısa biyografi ve tarih eklensin.
  - Referanslardan 2–3 kısa vaka yazılsın ("X otel, yılda Y adet, şu sorunu çözdük").
- **Bulan:** SEO içerik uzmanı

### F5-12: Sayfalar arası kopya cümle blokları (şablon içerik izi)
- **Alan:** yapay zekâ metni / SEO
- **Önem:** orta
- **Konum:** TR blog + ürün + ana sayfa (21 dosya) üzerinde cümle tekrarı ölçüldü.
- **Kanıt:**
  - "Talep edilirse kolonyalı üretim de yapılabilir." 9 dosyada
  - "Klişe bir kez hazırlanır; aynı tasarımla tekrar siparişte yeniden ücret alınmaz." 6 dosyada
  - "Paketler mikrodalgada ortalama 10 saniyede ısınır.", "En az 20.000 adette markanıza özel koku hazırlıyoruz.", "Teslim Türkiye'nin her yerine ve dünyanın her ülkesine." 4'er dosyada
  - "2 yıl boyunca ilk günkü gibi nemli" en az 5 dosyada
  - Blog yazıları 367–828 kelime (navigasyon ve SSS dahil). Hepsi aynı iskelette: giriş, H2'ler, SSS, CTA, "Blog'daki diğer yazılar".
- **Öneri:** Ortak bilgiler (adet, koku, süre) ortak bir "Hızlı bilgiler" kutusuna taşınsın. Blog gövdeleri yazıya özgü bilgi ve deneyimle genişletilsin. Ürün sayfası (`/rulo…`) ile "Rulo ıslak havlu nedir?" blogunun aynı soruları cevapladığı yerler ayrıştırılsın; blog bilgilendirsin, ürün sayfası satsın.
- **Bulan:** SEO içerik uzmanı

### F5-13: Kalıp giriş cümleleri
- **Alan:** yapay zekâ metni
- **Önem:** düşük
- **Konum ve kanıt:**
  - `blog/03-sicak-havlu-servisi-nasil-kurulur.html` satır 53: "Sıcak havlu, misafirin restoranınızı hatırlamasını sağlayan küçük ama etkili bir dokunuştur. İyi haber: kurmak sanıldığı kadar zor değil."
  - `blog-diller/en/03-…`: "A hot towel is a small but powerful touch… The good news: it is easier to set up than you might think"
  - `blog-diller/en/05-…`: "The good news: you do not need a perfect file to get started"
  - `blog-diller/en/10-…`: "The good news is that you do not need a separate product for each…"
  - `blog-diller/en/02-what-is-oshibori.html`: "Have you ever been handed a hot towel…"
- **Öneri:** Girişler gerçek bir sahneyle ya da veriyle açılsın, örneğin "Kebapçıda 120 kişilik bir akşamda…". "İyi haber" kalıbı bütün yazılarda temizlensin.
- **Bulan:** Baş metin yazarı / editör

### F5-14: Oshibori tarihçesinde doğrulanamayan tarih
- **Alan:** metin
- **Önem:** düşük
- **Konum:** `blog-diller/en/02-what-is-oshibori.html` satır 59 ("In 1959, Japan Airlines began offering oshibori…"). TR karşılığı da benzer olabilir; ayrıca kontrol edilmedi.
- **Kanıt:** Wikipedia 1959'u veriyor. Business Traveller (DE) ise JAL'de oshiborinin muhtemelen 1960'ların sonunda başladığını söylüyor. "29 Ekim Oshibori Günü (2004'ten beri)" bilgisi Wikipedia ile uyumlu. 1959 tarihi **doğrulanmadı**.
- **Öneri:** "1960'larda havayolları da oshibori sunmaya başladı" gibi ihtiyatlı bir ifade kullanılsın ya da kaynak gösterilsin.
- **Bulan:** Baş metin yazarı / editör

### F5-15: Küçük Türkçe ve arayüz metni sorunları
- **Alan:** metin
- **Önem:** düşük
- **Konum ve kanıt:**
  - Satır 503 "Isıtıcıyı sorun": anlamı bulanık, "Isıtıcı için bilgi alın" daha net.
  - Satır 691 "Kaymayı durdur": "Kaydırmayı durdur" ya da "Logoları durdur" daha anlaşılır.
  - Satır 122 "Cafe ve restoranlarda", başka yerlerde "kafe" (TDK: kafe). Yazım tutarsız.
- **Öneri:** Üç ifade düzeltilsin ve bir yazım kılavuzu (kafe, Oshibori büyük harf vb.) belirlensin.
- **Bulan:** Baş metin yazarı / editör

### F5-16: Atölye ve bütün görseller kişisel bir github.io alan adından geliyor
- **Alan:** yazılım / güven
- **Önem:** orta
- **Konum:**
  - `hijyenlab-ana-sayfa-*.html`: görseller `ayyildizmail-sudo.github.io/.../hl-gorsel/`, Atölye iframe'i ve "tam ekranda açın" bağlantısı (satır 979–987)
  - `hijyenlab-google-sema.html` ve `hijyenlab-baslik-kodu.html` içindeki logo adresi
- **Kanıt:** Kurumsal bir alıcı logosunu `hijyenlab.com` dışında, kişisel adlı bir alan adına yüklüyor. Bu durum güven ve KVKK açısından soru işareti doğuruyor. Görsellerin denetimi ve sürekliliği de üçüncü taraf bir depoya bağlı. Organization şemasındaki logo da hijyenlab.com dışında.
- **Öneri:** Görseller `/wp-content/uploads/` altına, Atölye `tasarim.hijyenlab.com` adresine taşınsın. Şemadaki `logo` hijyenlab.com adresini göstersin.
- **Bulan:** Ön yüz geliştirici

### F5-17: Ana sayfa Blinker yazı tipini yüklemiyor, ürün ve blog sayfaları yüklüyor
- **Alan:** tasarım
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-tr.html` (0 adet `fonts.googleapis`, ama CSS'te 40'tan fazla `Blinker` çağrısı). `yeni-sayfalar/tr/hijyenlab-rulo-tr.html` ve `blog/01-…` Blinker'ı yüklüyor.
- **Kanıt:** Ekran görüntülerinde ana sayfa Helvetica/Arial ile (`f5/kes-hijyenlab-ana-sayfa-tr-masa-01.jpg`), ürün sayfası Blinker ile (`f5/kes-yeni-sayfalar_tr_hijyenlab-rulo-tr-masa-00.jpg`) görünüyor. Temanın canlıda Blinker yükleyip yüklemediği **doğrulanmadı**. Blinker'ın Kiril, Yunan ve Arap harfi desteği de yok; o dillerde yedek yazı tipine düşüyor.
- **Öneri:** Yazı tipi site genelinde tek yerden yüklensin, Kiril/Yunan/Arap için bilinçli bir yedek yazı tipi seçilsin (ör. Noto Sans ailesi).
- **Bulan:** Görsel tasarımcı

### F5-18: Odak göstergesi çok zayıf, ürün sayfalarında emoji ikonlar
- **Alan:** tasarım / erişilebilirlik
- **Önem:** düşük
- **Konum:**
  - `hijyenlab-ana-sayfa-tr.html` satır 1116 ve 793: form alanlarında `outline:none` ve yerine `box-shadow:0 0 0 3px rgba(22,56,196,.12)` (%12 opaklık)
  - `yeni-sayfalar/tr/hijyenlab-rulo-tr.html`: ✋ ✓ ★ ☀ 🍽 🏨 ☕ 🏢 ikonları
- **Kanıt:** %12 opaklıktaki halka beyaz zeminde neredeyse görünmüyor (WCAG 2.4.7 / 1.4.11; kontrast oranı ölçülmedi, görsel gözlem). Emojiler işletim sistemine göre farklı görünüyor ve ana sayfadaki SVG ikon diliyle uyuşmuyor. Hero'daki pasif sekmelerin ("Cafe ve restoranlarda") koyu mavi üzerinde kontrastı düşük görünüyor (ölçülmedi).
- **Öneri:** Odak halkası en az 2 px ve tam opak olsun (ör. `outline:2px solid #1638c4; outline-offset:2px`). Emojiler ana sayfadaki SVG setiyle değiştirilsin.
- **Bulan:** Görsel tasarımcı (erişilebilirlik kontrolü: Ön yüz geliştirici)

### F5-19: Arapça sayfada hero düzeni aynalanmamış
- **Alan:** tasarım
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-ar.html`. Ekran görüntüsü `f5/kes-ar-masa-00.jpg`.
- **Kanıt:** `dir="rtl"` var, metin sağa hizalı. Ama hero'da metin sütunu solda, görsel sağda kalmış; RTL okur önce görsele bakıyor. "Oshibori" kelimesi bazı yerlerde Latin harfle yazılmış.
- **Öneri:** RTL'de hero sütun sırası ters çevrilsin (`[dir=rtl] .hero{direction:rtl}` ya da grid'de `order` ile). Terim için tek bir Arapça yazım seçilsin (أوشيبوري).
- **Bulan:** Ön yüz geliştirici

### F5-20: Üç TR blog başlığı çok uzun, bir açıklama 160 karakteri aşıyor
- **Alan:** SEO
- **Önem:** düşük
- **Konum:** `blog/seo-basliklar-ve-adresler.txt`
- **Kanıt:**
  - 11: "Islak Havlu Teklifi İsterken Neler Gönderilir? Kontrol Listesi | HijyenLab" (74 karakter)
  - 12: "Restoran İçin Ayda Kaç Islak Havlu Gerekir? Hesaplama Örnekleri | HijyenLab" (75 karakter)
  - 13: "Paket Serviste Islak Mendil: Neden ve Sipariş Başına Kaç Tane? | HijyenLab" (74 karakter)
  - Blog 12 açıklaması 166 karakter. FR ana sayfa açıklaması 163 karakter.
  - Yabancı dillerdeki blog başlıklarının hepsi 65 karakterin altında.
- **Öneri:** Örnekler: "Islak Havlu Teklifi İçin Kontrol Listesi | HijyenLab", "Restorana Ayda Kaç Islak Havlu Gerekir? | HijyenLab".
- **Bulan:** SEO içerik uzmanı

### F5-21: SSS zengin sonucu beklentisi güncel değil, makale şemasında tarih eksik
- **Alan:** SEO
- **Önem:** orta
- **Konum:** `WEBMASTER_TALIMATI.txt` 7f ("'SSS' ve 'Makale' hatasız görünmeli"). Blog JSON-LD'si (`blog/*.html`, `"author": {"@id": …#kurum}`, `datePublished`/`dateModified` yok).
- **Kanıt:** Google'ın FAQPage belgelerine göre: "This feature will no longer appear in Google Search starting May 7, 2026" ve "The FAQ rich result feature is no longer shown in Google Search results" (değişiklik günlüğü, Haziran 2026). Kaynak: https://developers.google.com/search/docs/appearance/structured-data/faqpage
- **Öneri:** Müşteriye SSS'den görsel bir arama sonucu beklenmemesi gerektiği söylensin. SSS şeması zarar vermez, kalabilir. Makale şemasına `datePublished`, `dateModified` ve mümkünse bir kişi yazar (`Person`) eklensin.
- **Bulan:** SEO içerik uzmanı

### F5-22: Sayfa başlıkları JavaScript ile yazılıyor
- **Alan:** SEO
- **Önem:** düşük
- **Konum:** `hijyenlab-baslik-kodu.html` (`var BAS={…}`). SEO eklentisi boşsa başlık ve açıklama JS ile ekleniyor.
- **Kanıt:** Google JS çalıştırıyor, ama diğer arama motorları ve sosyal önizleme botları her zaman çalıştırmıyor. Yoast alanları doldurulmazsa paylaşım önizlemesi yanlış çıkabilir.
- **Öneri:** Başlık ve açıklamalar mutlaka Yoast alanlarına girilsin. JS kodu yalnızca yedek olarak kalsın; talimatta "Yoast doldurulduysa bu kısım devre dışı" diye açıkça yazılsın.
- **Bulan:** SEO içerik uzmanı

### F5-23: AB dillerinde gizlilik metni yalnızca KVKK'ya dayanıyor
- **Alan:** metin / güven
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-de.html`, `-fr`, `-it`, `-en`: gizlilik penceresinde 9 kez "KVKK/6698" geçiyor, GDPR/DSGVO/RGPD hiç anılmıyor (tek "gdpr" eşleşmesi bir CSS sınıf adı).
- **Kanıt:** AB'deki alıcı kendi mevzuatına (GDPR m.13) atıf görmüyor. Bu bir güven sinyali eksikliği (hukuki görüş değildir).
- **Öneri:** Yabancı dil metinlerine GDPR'a uygun kısa bir bölüm eklensin; hukuk danışmanına teyit ettirilsin.
- **Bulan:** UX araştırmacısı

### F5-24: Ürün sayfalarında görsellerde lazy loading yok
- **Alan:** yazılım
- **Önem:** düşük
- **Konum:** `yeni-sayfalar/tr/hijyenlab-rulo-tr.html`: 12 `<img>`, hiçbirinde `loading="lazy"` yok. Blog 01'de 5 görsel, aynı durum. Ana sayfada 63 görselin 53'ü lazy ve bir tanesinde `fetchpriority` var; burada sorun yok.
- **Öneri:** İlk ekranın altındaki görsellere `loading="lazy"` eklensin.
- **Bulan:** Ön yüz geliştirici

---

## 3. Güçlü yönler

1. **Somut, alıcının sorusunu cevaplayan bilgi.** Ölçüler (25×30, 17 cm paket), gramaj (60 gr/m²), en az adet, koli içi adet, üretim süresi (25/20 gün) ve sıcaklıklar her yerde net. B2B alıcının ilk 5 sorusu ilk ekranlarda cevaplanıyor. (Dönüşüm optimizasyonu uzmanı)
2. **Pazara göre yerelleştirilmiş ticari koşullar.** Yabancı dillerde palet bazlı en az sipariş, "shipping paid by the customer" ve "international shipping not included" ana sayfa, ürün sayfaları ve bloglarda tutarlı. Bu, gerçekten pazar bilgisiyle yazılmış bir içerik izi. (Bilgi mimarı)
3. **Hesaplanabilir içerik.** Blog 12'deki "günlük misafir × 3 × gün × şube" formülü, şube tablosu ve "1 palet kaç gün yeter" tablosu özgün ve işe yarar bir içerik; arama motorlarının "orijinal analiz" ölçütüne uyuyor. (SEO içerik uzmanı)
4. **Görsel üretimi ve sıkıştırma çok iyi.** 610 WebP dosyası, toplam 11,4 MB, en büyüğü 160 KB. Bütün `<img>` etiketlerinde width/height var (CLS riski yok). Her dilin kendi dilinde paket görseli var. (Görsel tasarımcı)
5. **Güncel ve doğru bilgiler.** Pantone 2027 "Aqua Splash (14-4812)" doğru; 1 Aralık 2026'da açıklandı (Dezeen, FashionUnited). ISO 14001:2026 doğru; 15 Nisan 2026'da yayımlandı (iso.org, DNV, TÜV SÜD). (SEO içerik uzmanı)
6. **Çeviri kalitesi yüksek.** DE, FR, RU ve EN metinleri doğal: "Großes Tuch aus kleinem Päckchen", "Un petit sachet, une grande serviette", RU'da hitap için büyük harfli "Вы". (Baş metin yazarı / editör)
7. **Teknik temizlik.** İncelenen 14 sayfa ve ekranda JS hatası ya da 404 yok, mobilde yatay kayma yok. 231 tanımlı adresin hepsine giden iç bağlantılar geçerli. Tekrarlanan `id` yok, sayfa başına tek H1 var. Consent Mode v2 varsayılanı "denied". `prefers-reduced-motion` desteği var, referans kaydırmasında durdurma düğmesi bulunuyor. (Ön yüz geliştirici)
8. **Risk azaltıcı mesajlar.** "Siz onay vermeden baskıya başlamıyoruz", "onaylayana kadar değişiklik ücretsiz", "klişe bir kez" ve "teklif bağlayıcı değil" ifadeleri satın alma kaygısını iyi karşılıyor. (UX araştırmacısı)
9. **Referans duvarı güçlü.** 40'tan fazla otel, zincir ve kurum logosu bu sektörde güçlü bir sosyal kanıt (izin teyidi şartıyla, bkz. F5-04). (Dönüşüm optimizasyonu uzmanı)

---

## 4. Ekran görüntüleri (seçilmiş)
- TR ana sayfa masaüstü / telefon (tam sayfa): `f5/hijyenlab-ana-sayfa-tr-masa.png`, `f5/hijyenlab-ana-sayfa-tr-tel.png` (bölümlere ayrılmış hâlleri `f5/kes-hijyenlab-ana-sayfa-tr-*.jpg`)
- EN ve AR ana sayfa: `f5/hijyenlab-ana-sayfa-en-*.png`, `f5/hijyenlab-ana-sayfa-ar-*.png`, `f5/kes-ar-masa-00.jpg`
- TR rulo ürün sayfası, DE Oshibori sayfası, TR blog 06, RU blog 02: `f5/yeni-sayfalar_*`, `f5/blog_06-*`, `f5/blog-diller_ru_*`

Not: `f5/ilk-ekran-tel-*.png` dosyaları dikkate alınmamalı. Bunlar mobil öykünmesiyle çekildi; parçada `<meta viewport>` olmadığı için (tema sağlıyor) 980 px düzeniyle göründü ve temsil edici değiller.

---

## 5. Özel soru: "Arama motorlarında yapay zekâ metinleri başarılı olmuyor" söylentisi

### 5.1 Resmi tutum (kaynaklı)

**Google**
- *Google Search's guidance about AI-generated content* (8 Şubat 2023): "Appropriate use of AI or automation is not against our guidelines." Google, içeriğin nasıl üretildiğine değil kalitesine odaklandığını söylüyor ("focus on the quality of content, rather than how content is produced"). Sıralamayı manipüle etmek için üretilen içerik ise spam sayılıyor.
  https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
- *Using generative AI content*: Yapay zekâyla "generate many pages without adding value for users" yapmak, ölçekli içerik kötüye kullanımı (scaled content abuse) politikasını ihlal edebilir. "It is critical to manually factcheck and review all AI-generated content." Bu inceleme başlık, meta açıklama, yapılandırılmış veri ve alt metni de kapsıyor.
  https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- *Spam policies*: Scaled content abuse = "many pages are generated for the primary purpose of manipulating search rankings". Örnek olarak "Using generative AI tools or other similar tools to generate many pages without adding value for users" veriliyor.
  https://developers.google.com/search/docs/essentials/spam-policies
- *Creating helpful, reliable, people-first content*: Sorulan sorular arasında "Does the content provide original information, reporting, research, or analysis?" ve "Does your content clearly demonstrate first-hand expertise…" var. "Who, How, Why" bölümünde de otomasyonun okura açıklanması öneriliyor.
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content

**Microsoft Bing**
- Bing Webmaster Guidelines 26–27 Şubat 2026'da güncellendi. İkincil kaynağa göre yeni ifade şu: "Large-scale content generated without oversight, quality control, or editorial review … often lacks usefulness, accuracy, and originality, and may be excluded from indexing." Yani hedef tüm makine üretimi içerik değil, denetimsiz ve ölçekli üretim. Kaynak: Search Engine Journal, https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/. Bing'in kendi resmi sayfası araçla okunamadı; ifade **birincil kaynaktan doğrulanmadı**.

**Sonuç:** Söylenti yanlış yönlendirici. Hiçbir büyük arama motoru "yapay zekâyla yazıldığı için" bir içeriği düşürdüğünü söylemiyor. Düşürülen içerik şu özelliklere sahip olan içerik:
- ölçekli üretilmiş ve değer katmayan,
- insan denetiminden geçmemiş,
- yanlış bilgi içeren,
- deneyim ve uzmanlık izi taşımayan.

### 5.2 HijyenLab metinleri yapay zekâ metni gibi görünüyor mu?

**Genel değerlendirme:** Kısmen görünüyor. Ama asıl sorun "yapay zekâ izi" değil, "deneyim izi eksikliği". Metinlerin büyük bölümü ürüne özgü somut veriyle dolu; jenerik yapay zekâ metninin tipik dolgu dili ("günümüzün hızlı dünyasında", "seamless", "elevate" vb.) neredeyse hiç yok. EN dosyalarında böyle kalıplar arandı ve bulunmadı. Buna karşılık şu sinyaller var:

| Sinyal | Örnek (dosya) | Değerlendirme |
|---|---|---|
| Kalıp giriş | "Sıcak havlu, misafirin restoranınızı hatırlamasını sağlayan küçük ama etkili bir dokunuştur. İyi haber: kurmak sanıldığı kadar zor değil." (`blog/03-sicak-havlu-servisi-nasil-kurulur.html`, satır 53). EN karşılığı "small but powerful touch… The good news" (`blog-diller/en/03-…`), ayrıca "The good news" 05 ve 10'da. | Tipik LLM giriş kalıbı |
| Adı verilmeyen otorite | "bir dermatoloğa göre yüksek alkol ve parfüm ciltte tahrişe yol açabilir" (`blog/09-…`, satır 71); "according to a dermatologist" (`blog-diller/en/07-…`, `09-…`) | Güven kırıcı; ya kaynak verilmeli ya çıkarılmalı |
| Tutulmayan söz | "Bu yazıda üçünü de açık rakamlarla yanıtlıyoruz" ama fiyat rakamı yok (`blog/06-…`, satır 53) | Şablon vaadi |
| Sayfadan sayfaya kopya | "Talep edilirse kolonyalı üretim de yapılabilir." (9 dosya), "2 yıl boyunca ilk günkü gibi nemli" (5'ten fazla dosya), "Paketler mikrodalgada ortalama 10 saniyede ısınır." (4 dosya) | Şablon içerik izi |
| Tek tip iskelet | 13 blog yazısının hepsi giriş, H2, SSS, CTA, 3 ilgili yazı düzeninde ve 367–828 kelime | Ölçekli üretim izlenimi |
| Doğrulanmamış tarih | "In 1959, Japan Airlines began offering oshibori" (`blog-diller/en/02-what-is-oshibori.html`, satır 59): kaynaklar çelişiyor | LLM'lerin tipik "kesin görünen tarih" hatası olabilir; doğrulanmadı |
| Anlamsız teknik ifade | "mikrodalga fırında ortalama 100°C'de 10 saniye" (`hijyenlab-ana-sayfa-tr.html`, satır 592) ve 10 dilde aynısı | Alanı bilen birinin yazmayacağı bir cümle |
| Kişi ve tarih yok | Bloglarda yazar, tarih ve deneyim anekdotu yok; şemada `datePublished` yok | E-E-A-T'de "Experience" boş |

**Gerçek uzmanlık izi taşıyan, korunması gereken örnekler:**
- "Günde 50 paket sipariş çıkaran bir işletmeye ise ayda 50 × 2 × 30 = 3.000 ıslak mendil yeter." (`blog/06-…`)
- "(22 × 80 + 8 × 200) × 3 = 10,080 towels" ve şube tablosu (`blog-diller/en/12-how-many-wet-towels-per-month.html`)
- "teklifte yazan ölçü havlunun açık ölçüsü mü, paketin ölçüsü mü?" (`blog/06-…`, teklif karşılaştırma listesi): sektörü bilen birinin uyarısı.
- Pantone TCX kodu ile flekso baskıda C kartelası arasındaki farkın açıklanması (ana sayfa, Pantone bölümü).

### 5.3 Öneriler (yapay zekâ sorusu için)
1. Her blog yazısına gerçek bir yazar (adı, görevi, kaç yıllık deneyimi), yayın ve güncelleme tarihi eklensin; şemaya `Person` ve `datePublished` yazılsın.
2. Her yazıya en az bir birinci el öğe girsin: tesisten fotoğraf, bir müşterinin aylık tüketim verisi, bir hata hikâyesi ("en sık gelen logo dosyası sorunu…").
3. Kalıp girişler ("İyi haber", "küçük ama etkili dokunuş", "The good news") ve adı verilmeyen uzman alıntıları temizlensin.
4. İddialar kanıtlansın ya da yumuşatılsın: "en iyi", "2 yıl nemli", "geri dönüştürülebilir havlu", "1959".
5. Sayfalar arasında kopyalanan bloklar ortak bir bileşene alınsın. Blog gövdesi yazıya özgü bilgiyle 1.000–1.500 kelimeye çıkarılsın (uzunluk tek başına hedef değil, cevaplanmamış soruları cevaplamak hedef).
6. Yapay zekâyla üretim sürecinde her metin bir insan editörün olgu kontrolünden geçsin. Bu hem Google'ın ("manually factcheck and review") hem de Bing'in ("editorial review") açıkça istediği şey.

### 5.4 Ek kaynaklar (doğrulama için kullanıldı)
- ISO 14001:2026 yayımı: https://www.iso.org/news/2026/04/iso-14001-2026-published ; https://www.dnv.com/news/2026/new-edition-of-iso-14001-published/
- Pantone 2027 Aqua Splash: https://www.dezeen.com/?p=2390397 ; https://fashionunited.com/news/fashion/what-is-pantones-color-of-the-year-2027-meet-aqua-splash/2026120176035
- Oshibori tarihçesi: https://en.wikipedia.org/wiki/Oshibori ; https://www.businesstraveller.com/mobil/service-trend-bei-airlines-das-comeback-des-hot-towels/
- Google FAQPage değişikliği: https://developers.google.com/search/docs/appearance/structured-data/faqpage

---

## 6. Ek kapsam: site uzunluğu, hız ve webmaster için zorluk

### 6.0 Ölçüm yöntemi ve sınırları
- **Araç:** Playwright/Chromium. Betikler `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/olc.js` ve `pos.js`.
- **Masaüstü:** 1366×900.
- **Telefon:** 390×844, CDP ile ağ kısıtlı (150 ms gecikme, 1,6 Mbit/s indirme, 750 kbit/s yükleme) ve 4 kat CPU yavaşlatma.
- **Sınırlar:**
  - Sayfalar `file://` üzerinden açıldı. HTML'in ağdan iniş süresi, WordPress teması (The7), Elementor, WPML ve eklenti CSS/JS'i ölçüme **girmedi**. EK talimat 15b'ye göre temanın 4 CSS dosyası sayfayı yaklaşık 2 sn geciktiriyor. Bu yüzden aşağıdaki süreler **alt sınırdır**; canlı ortamda daha yüksek çıkacak.
  - Ana sayfa görselleri github.io'dan gerçek ağ üzerinden geldi.
  - Ürün ve blog görselleri yerel dosyadan verildi. Bunlarda ağ kısıtı görsellere uygulanmadı.
  - Kesin değerler için yayından sonra PageSpeed Insights ve Search Console CWV raporu kullanılmalı (**doğrulanmadı**).
- **Kelime sayısı:** Görünen metin (`innerText`). KVKK penceresi gizli olduğu için görünen sayıya girmiyor; parantez içinde gizli metin dahil toplam verildi.

### 6.1 Uzunluk ölçümleri

| Sayfa | Görünen kelime | Bölüm (`section`) / H2 | Kaydırma yüksekliği masaüstü | Kaydırma yüksekliği telefon |
|---|---|---|---|---|
| Ana sayfa TR | 1.522 (2.465) | 11 / 12 görünür (+9 KVKK) | 14.103 px ≈ 15,7 ekran | 18.531 px ≈ 22 ekran |
| Ana sayfa EN | 1.832 (3.197) | 11 / 12 | 14.217 px | 18.813 px |
| Ana sayfa RU | 1.734 (2.970) | 11 / 12 | 15.092 px | 20.421 px |
| Ürün: rulo TR | 596 | 9 / 10 | 5.209 px | 9.484 px |
| Ürün: sıcak-soğuk TR | 331 | 7 / 8 | 4.048 px | 7.405 px |
| Blog 06 TR | 732 | 0 / 8 | 3.864 px | 5.157 px |
| Blog 03 TR | 343 | 0 / 7 | 2.981 px | 3.299 px |

TR blog yazılarının toplam metin uzunluğu 367–828 kelime arasında (navigasyon ve SSS dahil, bkz. F5-12).

**Ana sayfada bölümlerin telefondaki yeri** (ekran = 844 px):

| Bölüm | Konum |
|---|---|
| Ürünler | 1,4. ekran (tek başına 5.541 px, yaklaşık 6,6 ekran) |
| Sıcak/soğuk | 7,9 |
| Referanslar | 9,3 |
| İhracat/belgeler | 10,2 |
| Ücretsiz numune | 11,6 |
| Baskı süreci | 12,8 |
| Tasarım Atölyesi (fiyat) | 15,5 |
| Baskısız | 16,5 |
| SSS | 18,1 |
| İletişim/form | 19,5 |
| Alt bilgi | 21,1 |

### F5-25: Ana sayfa uzun; sosyal kanıt ve fiyat aracı çok aşağıda
- **Alan:** tasarım / dönüşüm (uzunluk)
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html`. Ölçümler yukarıdaki tablolarda.
- **Kanıt:** Telefonda sayfa 22 ekran uzunluğunda. Referans duvarı ancak 9,3. ekranda, "fiyat al" aracı 15,5. ekranda, form 19,5. ekranda çıkıyor. Ürünler bölümü tek başına 6,6 ekran tutuyor (koku kartları, Oshibori ve ısıtıcı, "kimler için" alt bölümleri dahil). Telefonda yapışkan bir hızlı iletişim şeridi var (`hl-serit`, satır 155), bu sayede arama ve WhatsApp her an erişilebilir; bu durumu yumuşatıyor. B2B alıcı uzun sayfayı sorun etmez, ama aradığını hızlı bulmak ister. "Kime üretiyorsunuz?" sorusunun cevabı (referanslar) bu sayfada çok geç geliyor.
- **Değerlendirme:** Uzunluk kendi başına bir kusur değil, içerik dolgu değil ve her bölüm bir soruyu cevaplıyor. Sorun bölümlerin sırası ve yoğunluğu.
- **Öneri:**
  - Hero'nun hemen altına tek satırlık bir logo bandı (6–8 marka) eklensin; tam referans duvarı yerinde kalsın.
  - Ürünler bölümünde koku kartları ve "Oshibori kimler için" alt bölümü ürün sayfalarına taşınsın, ana sayfada kısa bir özet kalsın. Bu telefonda yaklaşık 3 ekran kazandırır (tahmin).
  - Sabit bir "Logonuzla fiyat alın" düğmesi yapışkan şeride eklensin.
  - Pantone bölümü baskı sürecinin altında açılır bir alana alınabilir.
- **Bulan:** UX araştırmacısı (yerleşim ölçümü: Bilgi mimarı)

### F5-26: Ürün sayfaları ve bazı blog yazıları kısa, bilgi derinliği az
- **Alan:** metin / SEO (uzunluk)
- **Önem:** orta
- **Konum:** `yeni-sayfalar/tr/hijyenlab-sicak-soguk-tr.html` (331 kelime), `blog/03-sicak-havlu-servisi-nasil-kurulur.html` (343 kelime), `yeni-sayfalar/tr/hijyenlab-rulo-tr.html` (596 kelime).
- **Kanıt:** Ana sayfa 1.500'ü aşkın kelimeyle her şeyi anlatırken, alt sayfalar ana sayfadaki bilgiyi büyük ölçüde tekrarlıyor (F5-12). Otel satın almacısının sorduğu sorular (koli ve palet ölçüsü/ağırlığı, raf ömrü belgesi, ambalajın sızdırmazlık testi, fatura ve ödeme koşulları, teslim şekli) cevapsız kalıyor.
- **Öneri:** Ürün sayfalarına bir "Satın alma bilgileri" tablosu eklensin (koli ölçüsü/ağırlığı, palet dizilimi, raf ömrü, belge indirme bağlantıları: MSDS, ISO sertifika PDF'i). Blog 03'e gerçek servis senaryosu ve fotoğraf eklensin. Hedef kelime sayısı değil, cevaplanmamış soruları kapatmak.
- **Bulan:** Bilgi mimarı

### 6.2 Hız ölçümleri

| Sayfa | HTML (ham / gzip) | Satır içi CSS / JS | Yüklemede istek / aktarım | Görsel (yüklemede) | Telefon load / LCP | CLS |
|---|---|---|---|---|---|---|
| Ana sayfa TR | 226 KB / 65 KB | 92 KB / 21 KB (+30 KB base64 görsel) | masaüstü 30 / 710 KB · telefon 20 / 413 KB | masaüstü 29 adet 489 KB · telefon 19 adet 192 KB | 1,6–1,7 sn / 1,2–1,4 sn | 0–0,165 (aralıklı) |
| Ana sayfa EL | 252 KB / 70 KB | – | – | – | – | – |
| Ana sayfa RU | 252 KB | – | masaüstü 34 / 819 KB | 481 KB | 2,0–2,4 sn / 1,2–1,3 sn | masaüstü 0,2 (bir ölçümde), telefon 0,016 |
| Ürün: rulo TR | 25 KB / 7 KB | 12 KB / 2 KB | 20 / 357 KB | 12 adet 239 KB, hiçbiri lazy değil | 1,4 sn / 0,7 sn | ≤0,034 |
| Ürün: sıcak-soğuk TR | 33 KB | – | 25 / 648 KB | 17 adet 522 KB | 1,4 sn / 0,7 sn | ≤0,066 |
| Blog 06 TR | 18 KB / 6 KB | 6,6 KB / 2,9 KB | 9 / 122 KB | 1 adet 11 KB | 1,1 sn / 0,4 sn | ≤0,049 |
| Başlık kodu (her sayfa) | 13,6 KB / 6,3 KB | – | – | – | – | – |

- Ana sayfanın tamamı kaydırıldığında 104 görsel yükleniyor, toplam yaklaşık 1,49 MB (yerel dosya boyutlarından hesaplandı).
- 63 `<img>` etiketinin 53'ü `loading="lazy"`, bir tanesinde `fetchpriority` var. Bütün görsellerde width/height tanımlı.
- Bütün paketteki görseller WebP biçiminde: 610 dosya, toplam 11,4 MB, en büyüğü 160 KB.

**Değerlendirme:** Teslim edilen kod tek başına hızlı. LCP, kısıtlı telefon koşulunda 1,4 sn'nin altında ve hedef 2,5 sn'nin oldukça altında. Asıl risk WordPress, tema ve eklenti yükü (ölçülmedi) ile aşağıdaki kalemler.

### F5-27: Aralıklı düzen kayması (CLS 0,16–0,20) hero bölümünde
- **Alan:** yazılım (hız)
- **Önem:** orta
- **Konum:** `hijyenlab-ana-sayfa-tr.html` ve `-ru.html`, hero bölümü. Kayan öğeler: `hl-ic`, `hl-cerceve`, `hl-sol`, `hl-ilt`, `hl-guv`.
- **Kanıt:** TR telefonda bir ölçümde 0,165, aynı koşulda tekrar ölçümde 0. RU masaüstünde 0,2; bunun 0,193'ü hero'dan geliyor. Google'ın "iyi" eşiği 0,1. Kaymanın kaynağı kesin olarak bulunamadı: hero slayt geçişi, dil öneri şeridinin sonradan eklenmesi (`hl-dil-a`, `hl-dil-m` kaynaklarda görüldü) ya da yazı tipi değişimi olabilir (**doğrulanmadı**).
- **Öneri:**
  - Dil öneri şeridi ve çerez kutusu, içeriği itmeyecek şekilde `position:fixed` ile ya da önceden ayrılmış yükseklikle gösterilsin.
  - Hero kapsayıcısına `min-height` ve görsele `aspect-ratio` verilsin.
  - Yayından sonra PageSpeed'in "Avoid large layout shifts" teşhisiyle kaynak doğrulansın.
- **Bulan:** Ön yüz geliştirici

### F5-28: Ana sayfa HTML'i ağır; CSS her sayfada satır içi tekrarlanıyor
- **Alan:** yazılım (hız)
- **Önem:** düşük
- **Konum:** `hijyenlab-ana-sayfa-*.html`: 19 `<style>` ve 16 `<script>` bloğu, 92 KB CSS, 30 KB base64 görsel. Ürün ve blog sayfalarında aynı iki CSS bloğu 154 dosyada, bir başkası 66 dosyada birebir tekrarlanıyor (MD5 karşılaştırmasıyla).
- **Kanıt:** HTML önbelleğe alınamıyor. Ziyaretçi her sayfada aynı CSS'i yeniden indiriyor. Ana sayfa gzip ile 65–70 KB; mobil ağda ilk bayt ve ayrıştırma süresine eklenir.
- **Öneri:** Ortak CSS tek bir `hijyenlab.css` dosyası olarak `/wp-content/uploads/` ya da bir alt tema üzerinden yüklensin (önbelleğe alınır). Base64 görseller ayrı dosya yapılsın. KVKK metni sayfa gövdesinden çıkarılıp ayrı bir sayfa ya da istek anında yüklenen içerik olsun. Ana sayfa HTML'inden yaklaşık 15–20 KB tasarruf sağlar (tahmin).
- **Bulan:** Ön yüz geliştirici

### F5-29: Görseller ana alan adı dışından geliyor; tema yükü bilinmiyor
- **Alan:** yazılım (hız)
- **Önem:** orta
- **Konum:** Ana sayfa görselleri `ayyildizmail-sudo.github.io`. `EK_AYRINTILI_TALIMAT.txt` 15b ve 15c (tema CSS'i yaklaşık 2 sn gecikme, yazı tipleri iki kez yükleniyor).
- **Kanıt:** Ayrı bir alan adı ek DNS, TLS ve bağlantı süresi getiriyor; `preconnect` yok. Önbellek başlıkları GitHub Pages'in kontrolünde (yaklaşık 10 dakika; **doğrulanmadı**). Tema ve eklenti yükü teslim kodundan büyük olabilir.
- **Öneri:** Görseller hijyenlab.com'a taşınsın ve uzun süreli `Cache-Control` tanımlansın. Taşıma yapılana kadar `<link rel="preconnect" href="https://ayyildizmail-sudo.github.io">` eklensin. Tema tarafındaki 15b/15c adımları yayından önce yapılsın, ardından PageSpeed ölçümü alınsın.
- **Bulan:** Ön yüz geliştirici

### 6.3 Webmaster için zorluk

**Kurulumun boyutu (`WEBMASTER_TALIMATI.txt` esas alındı):**

| İş | Sayfa | Sayfa başına adım |
|---|---|---|
| Ana sayfa (11 dil, EL/BG/IT dilleri WPML'de ayrıca kurulacak) | 11 | Elementor aç → eskiyi sil → HTML bileşeni → yapıştır → tam genişlik → Yoast başlık/açıklama/sosyal görsel → canonical kontrolü |
| Ürün sayfaları (6 × 11) | 66 | Yeni sayfa → kalıcı bağlantı → Yoast başlık + açıklama → Elementor HTML → yapıştır → tam genişlik → yayınla → WPML'de çeviri olarak bağla |
| Blog (11 dil × 13 yazı + blog ana sayfası) | 154 | Yukarıdakilere ek olarak üst sayfa seçimi ve "başlığı gizle" |
| **Toplam** | **231** | sayfa başına yaklaşık 8–10 el işlemi |

Bunlara ek olarak: WPCode başlık kodu, FTP ile yaklaşık 610 görsel ve 1 video yükleme (iki ayrı klasöre), Yoast sosyal ayarları, WPML hreflang ve canonical düzeltmesi, robots.txt, tema hız ayarları (EK 15), Atölye için Cloudflare kurulumu ve form e-postası için SMTP + PHP (SUNUCU listesi A ve B).

**Süre tahmini (deneyimli bir WordPress/WPML yöneticisi için, tahmin):**
- Sayfa başına 6–8 dakika × 231 sayfa ≈ 23–31 saat
- Görseller, eklentiler, WPML dil kurulumu ve SEO ayarları ≈ 3–4 saat
- Kontrol (11 dil × 3 sayfa türü, telefon ve masaüstü) ≈ 4–6 saat
- **Toplam yaklaşık 30–40 saat** (4–5 iş günü)
- Atölyenin Cloudflare kurulumu ve SMTP bu süreye dahil değil (geliştirici işi, ayrıca 1–2 gün)
- Talimattaki "6. ve 7. adımları ana sayfayla AYNI GÜN yapın" şartı bu iş yüküyle gerçekçi değil.

### F5-30: İki talimat birbiriyle çelişiyor ve eski bölüm dosyaları pakette duruyor
- **Alan:** yazılım (webmaster)
- **Önem:** kritik
- **Konum:** `WEBMASTER_TALIMATI.txt` ile `EK_AYRINTILI_TALIMAT.txt` karşılaştırması. Kök klasördeki `hijyenlab-*-bolumu.html` dosyaları (11 adet).
- **Kanıt:**
  - **Kurulum yöntemi:** WEBMASTER "tek HTML bileşeni + tam sayfa dosyası" diyor. EK ise bölüm bölüm 10 ayrı dosya yapıştırmayı tarif ediyor ("Süre: yaklaşık 30–40 dakika. Yalnızca Türkçe ana sayfa").
  - **Görsel yolu:** WEBMASTER'a göre görseller GitHub Pages'ten geliyor ("Ana sayfada görsel yüklemek … GEREKMEZ"). EK 0. adım `/wp-content/uploads/hijyenlab-ana-sayfa/` klasörüne yükleme istiyor.
  - **Çerez kodu:** EK 28b `hijyenlab-cerez-head.html` dosyasının eklenmesini istiyor. WEBMASTER tek başlık kodunu (`hijyenlab-baslik-kodu.html`) tarif ediyor. İkisi birden eklenirse consent kodu çift çalışabilir (**doğrulanmadı**).
  - **Dil listesi:** EK 17 "EL, BG (yeni)" diyor ve İtalyancayı saymıyor.
  - **Eski dosyalar:** `hijyenlab-urunler-bolumu.html` (5 Aralık) ürün sayfalarına giden "yakından tanıyın" bağlantılarını içermiyor (0 geçiş; `hijyenlab-ana-sayfa-tr.html`'de 4). Görselleri 17 yerde `hijyenlab-ana-sayfa/` klasörüne bağlı. `hijyenlab-iletisim-bolumu.html` alt bilgisinde Blog bağlantısı yok. EK izlenirse eski bir ana sayfa yayına girer.
- **Öneri:** EK talimat ve bölüm dosyaları pakette kalacaksa `_arsiv/` klasörüne taşınsın, dosya adının başına "ESKİ – KULLANMAYIN" yazılsın. WEBMASTER talimatına tek bir "geçerli dosyalar listesi" (dosya adı ve tarih) eklensin. Çerez/başlık kodu için tek bir doğru kaynak bırakılsın.
- **Bulan:** Bilgi mimarı (dosya karşılaştırması: Ön yüz geliştirici)

### F5-31: Bakım maliyeti yüksek; tek bir bilgi değişikliği onlarca sayfaya dokunuyor
- **Alan:** yazılım (webmaster)
- **Önem:** yüksek
- **Konum:** 231 HTML dosyası. Her biri Elementor HTML bileşenine elle yapıştırılıyor; metinler WordPress düzenleyicisinde değil, kodun içinde duruyor.
- **Kanıt (geçiş sayıları, `grep`):**
  - Telefon numarası 77 dosyada, toplam 246 kez.
  - Palet adedi "14,400 / 14.400 / 14 400" 78 dosyada (yabancı diller).
  - TR en az sipariş "5.200" 8 dosyada.
  - Özel koku eşiği "20.000" 8 dosyada.
  - "Aqua Splash" (Pantone, her yıl değişecek) 11 ana sayfada.
  - Aynı bilgi ayrıca şema JSON-LD'sinde (SSS cevapları), `llms.txt`'de ve `hijyenlab-google-sema.html`'de tekrar ediyor.
- **Örnek senaryo:** "Üretim süresi 25 günden 30 güne çıktı." Yapılması gerekenler:
  1. Kaynak dosyalarda bütün dillerde metin ve SSS JSON-LD'sini değiştirmek (11 ana sayfa ve süreyi anan ürün ve blog dosyaları).
  2. Her birini Elementor'da açıp HTML bileşenini silip yeniden yapıştırmak.
  3. `llms.txt` ve şemayı güncellemek.
  4. Her dilde kontrol etmek.
  Bu senaryo için dosya sayısı ayrıca sayılmadı. Telefon numarası örneğinde 77 sayfa yeniden yapıştırılmak zorunda. Kod bilmeyen bir pazarlama çalışanının küçük bir metin düzeltmesi yapması pratikte mümkün değil; kod içinde bir yazım hatası bölümü kırabilir.
- **Öneri:**
  - **Kısa vade:** Sık değişen değerler (telefon, en az adet, süre, Pantone yılı) bir yerden okunsun. Örneğin başlık kodunda tek bir `window.HL={tel:…, sure:…}` nesnesi ve sayfalarda `data-hl="sure"` yer tutucuları; ya da WordPress kısa kodları (`[hl_sure]`).
  - **Orta vade:** Ürün ve blog sayfaları Elementor HTML bileşeni yerine yerel Elementor/Gutenberg bloklarıyla ve ortak bir global şablonla kurulsun; metinler WPML çeviri düzenleyicisinden yönetilsin. Blog yazıları WordPress "yazı" (post) olarak açılsın; tarih, yazar ve kategori kendiliğinden gelir (F5-11 ve F5-21 ile de uyumlu).
  - **Değişiklik günlüğü:** Hangi bilginin hangi dosyalarda geçtiğini gösteren bir "bilgi–dosya tablosu" paketle birlikte verilsin.
- **Bulan:** Ön yüz geliştirici (bakım senaryosu: Bilgi mimarı)

### F5-32: Kurulumda yüksek hata riski taşıyan noktalar
- **Alan:** yazılım (webmaster)
- **Önem:** yüksek
- **Konum:** `WEBMASTER_TALIMATI.txt` adım 2, 5, 6, 7.
- **Kanıt ve riskler:**
  1. **WPML bağlama:** 220 çeviri sayfasının her biri Türkçe aslına elle bağlanacak. Tek bir bağlantı unutulursa o sayfanın hreflang kümesi ve dil değiştiricisi kırılır.
  2. **Kalıcı bağlantılar:** 231 adres elle yazılacak (ör. `/de/oshibori-tuecher/`). İç bağlantılar bu adreslere sabit kodlanmış. Bir harf hatası kırık bağlantı demek; teslim dosyalarındaki bütün iç bağlantılar tanımlı adreslerle eşleşiyor, ama yazım hatasına karşı bir koruma yok.
  3. **JSON-LD satırı:** 7f'de "Yapıştırırken bunu da alın, silmeyin" deniyor. Elementor'da kopyalarken sonundaki `<script type="application/ld+json">` atlanabilir.
  4. **Görsel klasörleri:** Görseller üç ayrı yere gidiyor: GitHub Pages, `/hijyenlab-yeni-sayfalar/`, `/hijyenlab-blog/`. "Ortam Kütüphanesi'ne YÜKLEMEYİN" uyarısı gözden kaçarsa bütün görseller kırılır.
  5. **Canonical:** Yabancı ana sayfalardaki eski canonical hatası (adım 5) elle temizlenecek. Atlanırsa yabancı diller Google'da yine çıkmaz.
  6. **Aynı gün şartı:** Ana sayfa yayına girip ürün ve blog sayfaları yetişmezse kart ve menü bağlantıları 404 verir.
- **Öneri:**
  - Bütün adres, başlık, açıklama ve dosya eşleşmeleri tek bir CSV olarak verilsin; WP All Import ya da WPML "Translation Management" ile toplu içe aktarım yapılsın. Bu, 30–40 saatlik işi birkaç saate indirebilir (tahmin).
  - Yayın sırası şöyle olsun: önce ürün ve blog sayfaları (taslak/gizli), sonra ana sayfa. "Aynı gün" şartı ortadan kalkar.
  - Yayından sonra bir tarama aracıyla (Screaming Frog vb.) 404, hreflang ve canonical kontrol listesi çalıştırılsın.
  - Kurulum sırasında ana sayfa kartlarına geçici bir koşul konsun: hedef sayfa yoksa bağlantı gizlensin.
- **Bulan:** Bilgi mimarı

### F5-33: Paket yapısı karışık; aynı içerik birden fazla zip'te
- **Alan:** yazılım (webmaster)
- **Önem:** düşük
- **Konum:** `teslim/` kökü. 4 zip dosyası:
  - `HijyenLab_Ana_Sayfa_Ayrintili_Paket.zip`: 470 dosya, 10,2 MB
  - `HijyenLab_Ana_Sayfa_Yenileme.zip`: 17 dosya
  - `HijyenLab_Yeni_Sayfalar.zip`: 251 dosya
  - `HijyenLab_Blog.zip`: 288 dosya
  Ayrıca açılmış klasörler, `onizleme-*.jpg` (30 Kasım tarihli eski önizleme) ve eski bölüm dosyaları da aynı yerde.
- **Kanıt:** Webmaster hangi zip'in geçerli olduğunu talimattan çıkarmak zorunda. "Ana Sayfa Yenileme" ile "Ayrıntılı Paket" adları ayırt edici değil. Önizleme görselleri yeni tasarımı yansıtmıyor olabilir (**doğrulanmadı**).
- **Öneri:** Kökte yalnızca üç numaralı klasör kalsın: `1_ana-sayfa/`, `2_urun-sayfalari/`, `3_blog/`. Her birinde bir `OKUBENI.txt` ve güncel önizleme bulunsun. Eski paketler `_arsiv/` altına taşınsın.
- **Bulan:** Bilgi mimarı

### 6.4 Neler kolaylaştırılabilir (özet)
1. **Tek doğru kaynak:** Eski talimat ve bölüm dosyaları arşive taşınsın, geçerli dosya listesi verilsin (F5-30, F5-33).
2. **Toplu içe aktarım:** CSV + WPML ile 231 sayfa elle değil toplu kurulsun (F5-32).
3. **Ortak CSS/JS dosyası ve değişken yer tutucular:** Telefon ve adet gibi değerler tek yerden yönetilsin (F5-28, F5-31).
4. **Blog'u WordPress yazısı (post) yapmak:** Tarih, yazar, kategori, RSS ve site haritası kendiliğinden gelir (F5-11, F5-21, F5-31).
5. **Yayın sırasını tersine çevirmek:** Önce alt sayfalar, sonra ana sayfa (F5-32).
6. **Görselleri tek alan adında toplamak:** Önce hijyenlab.com, sonra CDN (F5-16, F5-29).
