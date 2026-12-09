# Harbor B2B → Boğaziçi Büyüme raporunun çapraz denetimi

**İnceleyen:** Harbor B2B (10)
**İncelenen:** Boğaziçi Büyüme (08) — /home/user/HijyenLab-Tasar-m-At-lyesi/calisma/reports/denetim/08-bogazici/firma-raporu.md
**Nasıl baktık:** Her bulguyu teslim dosyalarında (calisma/teslim), kurulum eklentisinin içindeki veri/sayfalar.json'da ve önizlemenin yerel kopyasında tek tek kontrol ettik. Telefon (390 px), tablet (768 px) ve masaüstü (1280 px) ekran görüntülerini kendimiz aldık.
Ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/harbor-*.png`

## Genel görüş

Boğaziçi'nin raporu sağlam. 24 bulgunun 24'ünü de sitede gördük, uydurma bulgu yok. Yine de bazılarının önemini düşürüyoruz. Bunların bir kısmı abartılmış, bazıları da yalnız önizlemeyi ilgilendiriyor ya da yalnız Türkçede geçerli. En güçlü üç bulgu şunlar: blog yazılarında WhatsApp hiç yok (02), ürün sayfasından atölyeye geçerken seçilen ürün kayboluyor (03), ürün ve blog sayfalarında paylaşım görseli yok (04).

## Kararlarımız

| No | Bulgu | Karar | Bizim önem önerimiz |
|---|---|---|---|
| 01 | WhatsApp mesajında ürün adı yok | Katılıyorum | orta (onlarınki yüksek) |
| 02 | Bloglarda WhatsApp ve alt şerit yok | Katılıyorum (sayı yanlış) | yüksek |
| 03 | "Logonuzla fiyat alın" ürünü atölyeye taşımıyor | Katılıyorum | orta |
| 04 | Ürün/blogda paylaşım görseli yok | Katılıyorum | orta |
| 05 | Sayısal kanıt ve müşteri sesi yok | Kısmen | orta |
| 06 | H1'in asıl kelimesi slogan | Kısmen | düşük |
| 07 | Masaüstünde yeşil "Hemen Ara" | Kısmen | düşük |
| 08 | Tablette ilk ekranda düğme yok | Katılıyorum | orta |
| 09 | Arapçada "70–80°C" bölünüyor | Katılıyorum | orta |
| 10 | Google Fonts sayfayı bekletiyor | Kısmen | orta |
| 11 | Atölyede telefonda yükleme düğmesi aşağıda | Katılıyorum | orta |
| 12 | LinkedIn yok | Katılıyorum | düşük |
| 13 | Adres haritaya bağlı değil | Katılıyorum | orta |
| 14 | Görseller gereğinden büyük | Katılıyorum | düşük |
| 15 | İngilizce tarayıcıda dil şeridi ve çerez paneli | Kısmen | düşük |
| 16 | Blog görselleri tekrar ediyor | Katılıyorum | düşük |
| 17 | Pantone yazılarında kontrast düşük | Katılıyorum | düşük |
| 18 | Dokunma alanları küçük | Katılıyorum | düşük |
| 19 | Uzun meta açıklamalar ve başlık | Katılıyorum | düşük |
| 20 | "ve Oshibori" büyük harf | Katılıyorum | düşük |
| 21 | Arapçada Oshibori iki yazımla geçiyor | Katılıyorum | düşük |
| 22 | Atölyenin yazı tipi farklı, logo dosyası çok büyük | Kısmen | düşük |
| 23 | Önizlemede İtalyanca sekme başlığı İngilizce | Katılıyorum | düşük |
| 24 | WhatsApp olayında ürün ayrışmıyor | Katılıyorum | düşük |

### Gerekçeler

**01 — Katılıyorum, önemi orta.** teslim/yeni-sayfalar/tr/hijyenlab-rulo-tr.html'de iki WhatsApp bağlantısının ikisi de "Merhaba, bilgi almak istiyorum." mesajını açıyor. Alt şeritteki (hl-serit-w) bağlantı da aynı. İngilizcede "Hello, I would like some information." yazıyor. Ürüne özel mesaj yalnız ısıtıcı sayfasında var ("…BM41 ıslak havlu ısıtıcısı hakkında bilgi…"). Bulgu doğru, öneri de yerinde. Yine de müşteri yazmaya başladıktan sonra satış ekibi ürünü sorup öğrenebilir, yani satış kaybolmuyor. Bu yüzden önemi "orta" diyoruz.

**02 — Katılıyorum, önemi yüksek; sayı yanlış.** TR blogların hiçbirinde tıklanabilir WhatsApp bağlantısı yok. Önizlemedeki 231 blog sayfasının hiçbirinde `href="https://wa.me` yok. Teslimdeki blog-diller klasöründeki 220 dosyanın hiçbirinde de yok. Boğaziçi "yabancı dillerde 186/210" demiş ama biz 24 istisnayı bulamadık; durum söylenenden de geniş. `hl-serit` alt şeridi bloglarda hiç yok, ürün sayfasında 10 kez geçiyor. Daha da kötüsü, iki yazı okuru açıkça WhatsApp'a yönlendiriyor ama bağlantı vermiyor. Bunu ayrı bir eksik bulgu olarak yazdık (ek-02). Ekran: harbor-blog-tr-siparis-m.png.

**03 — Katılıyorum, önemi orta.** 5 TR ürün sayfasının hepsinde `<a class="btn f" href="/#hl-atolye-uygulama">` var, ürün bilgisi taşınmıyor. Ana sayfa kartlarında `data-urun="OSHIBORI"`, `"BM12"`, `"BM21"`, `"BM545"` var. Bir not: atölye, ana sayfaya ayrı bir adresten (atolye.hijyenlab.com) gömülü olarak geliyor. Bu yüzden iş atölye ekibiyle birlikte yapılmalı. Müşteri atölyede ürünü yeniden seçebiliyor, akış kopmuyor. O yüzden önemi "orta".

**04 — Katılıyorum, önemi orta.** Kurulum eklentisindeki veri/sayfalar.json'da 319 kayıt var, yalnız 11'inde `paylasim` alanı dolu. `hlk_yoast_yaz` fonksiyonu paylaşım görselini yalnız bu alan doluysa yazıyor. Eklenti öne çıkan görsel de atamıyor; dosyada `_thumbnail_id` yok. Bir ürün sayfası WhatsApp'ta ya da Instagram'da paylaşıldığında önizleme görselsiz ya da genel görselle çıkar. Türkiye'de bağlantılar çoğunlukla WhatsApp'tan dolaştığı için bu önemli.

**05 — Kısmen, önemi orta.** Sayfa metninde kuruluş yılı, kapasite, işletme sayısı ya da müşteri yorumu yok; metni tarayarak kontrol ettik. "En iyilerin tercihi" başlığı ilk ekrandaki Sheraton ve Swissôtel paketleri ve referans logolarıyla kısmen destekleniyor, yani "desteksiz" demek abartı. Önerinin özü doğru, ama gerçek rakamlar ancak firmadan gelebilir.

**06 — Kısmen, önemi düşük.** H1 gerçekten "En iyilerin tercihi" ile başlıyor. Ama aynı H1'in içindeki `hl-h1-alt` satırında "Logolu rulo ıslak havlu" da var. Sekme başlığı ve açıklama da anahtar kelimeyi taşıyor. Arama motoru açısından kayıp küçük, iyileştirme olarak düşünülebilir.

**07 — Kısmen, önemi düşük.** Yalnız Türkçe sayfada var: önizlemede EN/DE/AR üst menüsünde `u-ara` düğmesi yok. Talimat da yabancı dillerde gizlenmesini istiyor (EK_AYRINTILI_TALIMAT 15k). "Tüm sayfalar" ifadesi yanlış. Türkiye'de B2B müşteri telefonu da sık kullanıyor, yani düğme tek başına hata sayılmaz. Renk karışıklığı küçük bir konu. Ekran: harbor-tr-ana-d.png.

**08 — Katılıyorum, önemi orta.** 768×1024 ekranda TR Oshibori sayfasının "Logonuzla fiyat alın" düğmesi 1.065. pikselde, yani ilk ekranın dışında. Ekranın üst bölümünü fotoğraf kaplıyor. Ekran: harbor-tablet-tr-oshibori.png.

**09 — Katılıyorum, önemi orta.** AR ana sayfada "70–80°C" 48 px puntoyla iki satıra bölünüyor (122×96 px kutu). Ekranda üst satırda "–70" görünüyor. Ekran: harbor-ar-sicaklik-yakin.png.

**10 — Kısmen, önemi orta.** Önizlemede fonts.googleapis.com'dan Blinker gerçekten sayfayı bekletecek biçimde yükleniyor. Teslimdeki ana sayfa, başlık kodu, ürün ve blog dosyalarında ise Google Fonts bağlantısı yok; WordPress'te yazı tipini tema yükleyecek. Yani 0,8 sn'lik ölçüm önizlemenin ölçümü, canlı site için kesin değil. Talimatta yazı tipinin siteden yüklenmesi "İSTEĞE BAĞLI" bölümünde duruyor. Bunu zorunlu adım yapma önerisine katılıyoruz.

**11 — Katılıyorum, önemi orta.** 390 px'de "Logo veya görsel yükle" düğmesi 1.001. pikselde. İlk ekranı başlık, teslim tarihi ve Hilton paketli örnek döngüsü kaplıyor. Ekran: harbor-atolye-tr-m.png. Bu, atölye ekibine bir öneri.

**12 — Katılıyorum, önemi düşük.** sameAs listesinde yalnız Instagram ve X var, sayfada LinkedIn bağlantısı yok. Türkiye'de otel ve restoran satın almacıları WhatsApp ve Instagram'da daha çok; yabancı pazar için faydalı olur.

**13 — Katılıyorum, önemi orta.** Sayfada Google Haritalar bağlantısı yok (sayım: 0). Şemada yalnız `Organization` ve `PostalAddress` var, `hasMap`/`geo` yok. Yerel aramada işletme profiliyle bağ kurmak kolay ve faydalı bir iş.

**14 — Katılıyorum, önemi düşük.** site-gorsel/oshibori-otel.webp 640×480, sayfa-gorsel/logolu-oshibori.webp 1400×1139 boyutunda. İkisi de çok daha küçük gösteriliyor.

**15 — Kısmen, önemi düşük.** Gördük: tarayıcı dili İngilizce olunca TR sayfada üstte "View in English" şeridi, altta çerez paneli var ve WhatsApp düğmesi panelin altında kalıyor (harbor-tr-ana-m-en.png). Bunu yaşayan kitle, Türkçe sayfaya gelen İngilizce tarayıcılı ziyaretçiyle sınırlı. Türkçe tarayıcıda düğme görünüyor (harbor-tr-ana-m-tr.png).

**16 — Katılıyorum, önemi düşük.** TR blog listesinde üç görsel üçer kez, iki görsel ikişer kez kullanılmış. "Kolonyalı mendil mi" ve "logo dosyası" yazılarında içerik görseli yok; tek `<img>` küçük bir gömülü PNG.

**17 — Katılıyorum, önemi düşük.** `.yr-m b` rengi rgb(138,148,158) (#8a949e), 13 px, şeffaf/beyaz zemin üzerinde. 3,08:1 oranı bu değerlerle tutarlı.

**18 — Katılıyorum, önemi düşük.** Telefonda "Ürün sayfası →" bağlantısı 19 px, form onay kutusu 18×18 px ölçüldü.

**19 — Katılıyorum, önemi düşük.** sayfalar.json'da dört açıklama ölçüldü: TR restoran 166, TR paket tasarımı 162, BG uçak/yat 161, FR /fr/ 163 karakter. FR başlık 63 karakter. Atladıkları bir tane de var: TR ana sayfa başlığı 61 karakter.

**20 — Katılıyorum, önemi düşük.** hijyenlab-seo-basliklar.txt ve hijyenlab-baslik-kodu.html'de "…ıslak mendil ve Oshibori. Ücretsiz numune…" geçiyor. Başlık kodunda ayrıca "ve Oshibori üreticisi" var. Bu, cümle içinde küçük harf kuralına aykırı.

**21 — Katılıyorum, önemi düşük.** AR sayfalarda Latin harfli "Oshibori" 196 kez, Arapça harfli yazımlar ("الأوشيبوري", "أوشيبوري") 68 kez geçiyor. AR blog başlığı "ما هو Oshibori؟", açıklamada "الأوشيبوري".

**22 — Kısmen, önemi düşük.** cok-dil/assets/hijyenlab-logo.png 3334×1272 boyutunda; bu doğru. Yazı tipi farkı ekranda belli. "2 MB" ölçümünü biz yapmadık. Atölye ayrı ekipte olduğu için bu bir öneri olarak kalmalı.

**23 — Katılıyorum, önemi düşük.** Önizlemede ana-sayfa/it/ ve 28 IT alt sayfasının sekme başlığı İngilizce ("Custom Printed Wet Wipes & Refreshing Towels"). Teslim paketi doğru, yayını etkilemiyor.

**24 — Katılıyorum, önemi düşük.** Takip kodu WhatsApp tıklamasını yalnız hl_whatsapp / hl_numune / hl_tekrar_siparis olarak ayırıyor. 01 düzelirse bu da birlikte çözülür.

## Boğaziçi'nin atladığı bulgular

**10-harbor-ek-01 — Bloglar okuru WhatsApp'a gönderiyor ama bağlantı vermiyor (orta).**
TR "logolu ıslak mendil logo dosyası" yazısında hem metinde hem SSS'de "Yükleyemezseniz WhatsApp'tan gönderin, biz yükleyelim." yazıyor. "Logolu ıslak havlu sipariş, fiyat, süre" yazısında da "WhatsApp'tan gönderin; elinizdeki her logo görseli işe yarar." yazıyor. İkisinde de tıklanabilir bağlantı yok; okur numarayı kendisi aramak zorunda.
Öneri: Bu cümlelerdeki "WhatsApp'tan" kelimesi, konuya özel mesajlı bir wa.me bağlantısı olsun (ör. "Merhaba, logomu göndermek istiyorum"). Aynı ifadenin diğer dillerdeki karşılıkları da kontrol edilsin.

**10-harbor-ek-02 — TR ana sayfa sekme başlığı 61 karakter (düşük).**
sayfalar.json'da TR "/" kaydının seo_baslik alanı 61 karakter. Boğaziçi yalnız FR'yi saymış. Google bu başlığı kesebilir.
Öneri: 60 karakterin altına indirilsin.
