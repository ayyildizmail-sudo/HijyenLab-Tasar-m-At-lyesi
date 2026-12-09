# Çapraz denetim: Levant Digital → Carpathia Labs

İnceleyen: Levant Digital (Körfez / Orta Doğu, Arapça sağdan sola yazım, otel zincirleri)
İncelenen: Carpathia Labs firma raporu (06-carpathia/firma-raporu.md)
Tarih: 09.12.2026

## Nasıl kontrol ettik

Carpathia'nın her bulgusunu önizleme kopyasında ve teslim dosyalarında kendimiz açıp baktık. Gerektiğinde telefon boyutunda (360 ve 390 px) yeniden ekran görüntüsü aldık ve sayfalardaki düğmelerin yüksekliğini ölçtük. Kendi ekran görüntülerimiz şu klasörde:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/07-levant-capraz/`

Genel görüş: Carpathia'nın raporu özenli ve büyük ölçüde doğru. 27 bulgunun 19'una tamamen katılıyoruz. 7'sine kısmen katılıyoruz; bunlarda sorun gerçek ama ya önemi abartılmış ya da kanıtın bir bölümü yanlış. 1 bulguya katılmıyoruz. Ayrıca Arapça sayfalarda gözümüze çarpan, onların atladığı 2 konuyu ekledik.

## Bulgu bulgu kararlarımız

| No | Konu | Kararımız | Önerdiğimiz önem |
|---|---|---|---|
| 01 | 360 px'te alt şerit bozuluyor | Katılıyoruz | Yüksek |
| 02 | Özel koku: ana sayfa 2 palet, Oshibori 1 palet | Katılıyoruz | Yüksek |
| 03 | Ürün sayfası numune tıklaması ölçülmüyor | Kısmen | Orta |
| 04 | "Yazılı teklif" tıklaması "tekrar sipariş" sayılıyor | Katılıyoruz | Orta |
| 05 | Yayından sonra canonical/hreflang kontrolü | Katılıyoruz | Yüksek |
| 06 | Güven yalnız Türkiye üzerinden kuruluyor | Katılıyoruz | Orta |
| 07 | Yakınlık ve teslim süresi anlatılmıyor | Kısmen | Düşük |
| 08 | Ürün sayfası düğmeleri ürün bilgisini kaybediyor | Katılıyoruz | Orta |
| 09 | LinkedIn ve Facebook yok | Kısmen | Düşük |
| 10 | Paylaşım görseli yalnız tr/en | Kısmen | Düşük |
| 11 | Google metinlerinde Oshibori büyük harf, Bulgarcada karışık yazım | Katılıyoruz | Orta |
| 12 | Atölye farklı yazı tipi ve renk kullanıyor | Kısmen | Düşük |
| 13 | Şirket bilgisi iki dosyada farklı | Katılıyoruz | Orta |
| 14 | Rumence ana başlık iki anlama okunuyor | Katılıyoruz | Düşük |
| 15 | Rumencede "logoul" / "logo-ul" karışık | Katılıyoruz | Düşük |
| 16 | Yunancada "tekrar sipariş" yerine "yeni sipariş" | Katılıyoruz | Düşük |
| 17 | Pantone kodlarının kontrastı düşük | Katılıyoruz | Düşük |
| 18 | 21 blog yazısının tarihi aynı gün | Katılıyoruz | Düşük |
| 19 | Balkanlara özgü blog yazısı yok | Kısmen | Düşük |
| 20 | Tablette "tekrar sipariş" satırı başlığa yapışık | Katılıyoruz | Düşük |
| 21 | "Yukarı çık" düğmesi ürün kartı bağlantısını örtüyor | Katılıyoruz | Düşük |
| 22 | Telefon alanında ülke kodu ipucu yok | Katılıyoruz | Orta |
| 23 | llms.txt ısıtıcı sıcaklığı farklı | Katılıyoruz | Düşük |
| 24 | Görsel dosya adları Türkçe | Katılmıyoruz | Düşük |
| 25 | Ana içerik işareti yok, gizlilik metni H2 kalabalığı | Katılıyoruz | Düşük |
| 26 | Her dil sayfası aynı stil kodunu taşıyor | Katılıyoruz | Düşük |
| 27 | Önizlemede şema adresleri ve sekme başlıkları bozuk | Kısmen | Düşük |

### Ayrıntılı gerekçeler

**01 – Alt şerit (katılıyoruz, yüksek).** Kendimiz ölçtük: 360 px'te Rumence, Yunanca, Bulgarca ve Rusça ana sayfada alt şeritteki düğmeler 65 px yüksekliğe çıkıyor, 390 px'te 48 px. Carpathia'nın ekran görüntüsünde "WhatsAp / p" bölünmesi açıkça görülüyor (yapiskan-serit-ro-360.png). Telefon trafiği bu sitenin ana trafiği olacağı için önemi yüksek kalmalı.

**02 – Özel koku çelişkisi (katılıyoruz, yüksek).** Rumence ana sayfada "pentru toate produsele, de la minimum 2 paleți", Oshibori sayfasında "de la minimum 1 palet" yazıyor. Aynı çelişki Yunanca ("ελάχιστη παραγγελία 1 παλέτα") ve Bulgarca Oshibori sayfalarında da var; İngilizce, Almanca ve İtalyanca ana sayfalar da "bütün ürünler 2 palet" diyor. Bilinçli kararlarda özel koku "2 palet" olarak geçiyor, bu yüzden Oshibori sayfalarındaki "1 palet" büyük ihtimalle hatadır. Müşteriye iki farklı şart yazılı olarak verilmiş oluyor.

**03 – Numune tıklaması (kısmen, orta).** Teslim dosyasında ürün sayfasındaki numune düğmesi gerçekten "/ro/#ucretsiz-numune" adresine gidiyor ve ana ölçüm kodu bunu "numune" olarak saymıyor. Ancak "hiç ölçülmüyor" demek doğru değil: aynı sayfada ikinci bir ölçüm kodu var ve site içi bağlantıları "hl_ic_baglanti" adıyla, tıklanan adresle birlikte kaydediyor. Yani veri kayboluyor değil, yanlış başlıkta duruyor. Önizlemedeki "hl_atolye" sonucu ise önizlemeye özgü: orada adres GitHub adresine çevrildiği için atölye sayılıyor; WordPress'te böyle olmaz. Öneri yerinde, önem orta.

**04 – Yazılı teklif tıklaması (katılıyoruz, orta).** Kontrol ettik: "Solicitați o ofertă scrisă pe WhatsApp" bağlantısı "hl-tekrar hl-kurumsal" kutusunun içinde duruyor; ölçüm kodu bu kutudaki her WhatsApp bağlantısını "tekrar sipariş" sayıyor. Hata gerçek. Ancak bu ziyaretçinin gördüğü bir sorun değil, yalnızca raporlamayı etkiliyor; bu yüzden yüksek yerine orta öneriyoruz.

**05 – Canonical/hreflang (katılıyoruz, yüksek).** Önizlemenin bilerek arama motoruna kapalı olduğunu doğru not etmişler; bunu hata saymamışlar. Yayından sonraki kontrol önerisi, 11 dilli bir sitede yabancı dillerin görünürlüğünü belirleyen en önemli adım.

**06 – Türkiye merkezli güven (katılıyoruz, orta).** Rumence ana sayfada "Turcia" 13 kez geçiyor, "România" hiç geçmiyor. Biz bunun Balkanlarla sınırlı olmadığını da gördük: Arapça ana sayfada da aynı cümle var ("أبرز الفنادق والمؤسسات في تركيا", yani "Türkiye'nin önde gelen otelleri ve kurumları"). Ayrıntısı ek bulgu 01'de.

**07 – Yakınlık ve süre (kısmen, düşük).** Ürün sayfasında "~25 de zile de la aprobare" (onaydan sonra yaklaşık 25 gün) zaten yazıyor; yani üretim süresi anlatılıyor. Eksik olan yalnızca nakliye süresi. "Tırla X gün" gibi bir rakam yazılırsa tutulması gereken bir söz olur; işletme bu süreyi kesin veremiyorsa yazmamak da makul. İyileştirme önerisi olarak değerli ama bir hata değil.

**08 – Ürün bilgisinin kaybolması (katılıyoruz, orta).** Rumence rulo sayfasında WhatsApp mesajı genel ("Bună ziua, aș dori câteva informații."); teklif ve numune düğmeleri ana sayfaya dönüyor. Ürün sayfasından gelen müşterinin hangi ürünü istediğini satış ekibi ayrıca sormak zorunda kalıyor.

**09 – LinkedIn / Facebook (kısmen, düşük).** Doğru gözlem; talimat dosyası da LinkedIn sayfasını "açılınca" diye bekliyor. Ancak bu bir site hatası değil, sosyal medya hesabı açma kararı. Körfez otel zincirlerinde satın alma kararını verenlere ulaşmak için LinkedIn bizce de faydalı olur, ama önem düşük.

**10 – Paylaşım görseli (kısmen, düşük).** İngilizce görselin bütün yabancı dillerde kullanılması bir hata değil, bilinçli bir sadeleştirme gibi duruyor. Rumence/Yunanca/Arapça görsel hazırlamak güzel bir iyileştirme olur ama "orta" önem fazla.

**11 – Oshibori yazımı (katılıyoruz, orta).** Rumence blog Google metinlerinde "Ce este Oshibori?", "în plic și Oshibori" gibi cümle içinde büyük harfle yazılmış örnekler var. Bulgarcada durum Carpathia'nın yazdığından da karışık: Bulgarca ürün sayfasının ana başlığı "Oshibori с лого" (Latin harfiyle), ana sayfa Google açıklaması "осибори", ana sayfadaki alt menü "Ошибори". Yani üç ayrı yazım var.

**12 – Atölyenin görünümü (kısmen, düşük).** Fark gerçek ama atölye ayrı bir ekip tarafından geliştiriliyor ve tam ekran açılan ayrı bir araç. Önem düşük, istenirse sonradan uyumlanabilir.

**13 – İki şirket bilgisi dosyası (katılıyoruz, orta).** Doğruladık: başlık kodunda logo adresi tam ("https://www.hijyenlab.com/wp-content/…"), google-sema dosyasında yarım ("/wp-content/…"). İkisi birden kurulursa Google iki çelişen kayıt görür.

**14, 15, 16 – Rumence ve Yunanca dil inceliği (katılıyoruz, düşük).** Rumence H1 "Alegerea hotelurilor și restaurantelor de top" gerçekten iki anlama çekilebiliyor. "logo-ul" yazımı atölyenin Rumence dil dosyasında ve ana sayfadaki WhatsApp mesajında geçiyor, sayfa metninde ise "logoul" (15 kez). Yunanca ana sayfa kapağında "Νέα παραγγελία →" (yeni sipariş) yazıyor; tekrar sipariş anlamı kayboluyor. Tablet ekran görüntüsünde de görülüyor.

**17 – Pantone kontrastı (katılıyoruz, düşük).** #8a949e rengi ro, el ve ar ana sayfalarında kullanılıyor.

**18 – Aynı yayın tarihi (katılıyoruz, düşük).** Rumence bloglarda 42 tarih alanının hepsi "2026-12-06", sayfalarda 21 kez "decembrie 2026" geçiyor.

**19 – Yerel blog yazıları (kısmen, düşük).** Bu bir hata değil, içerik planı önerisi. Aynı öneri Körfez için de geçerli (Ramazan iftarları, sıcak iklimde soğuk havlu servisi gibi), ama siteyi bugün bozan bir şey değil.

**20 – Tablet yerleşimi (katılıyoruz, düşük).** Yunanca ana sayfada 768 px'te "Έχετε ήδη παραγγείλει…" satırı küçük başlığın hemen üstüne yapışık duruyor; ekran görüntüsünde net.

**21 – Yukarı çık düğmesi (katılıyoruz, düşük).** Carpathia'nın Rumence 360 px görüntüsünde de mavi ok, ürün kartındaki "Cereți ofertă pentru acest produs" düğmesinin üstüne biniyor.

**22 – Telefon ülke kodu (katılıyoruz, orta).** Doğruladık: Rumence, İngilizce ve Arapça formlarda telefon alanında hiçbir örnek/ipucu yok. Yabancı müşteri ülke kodunu yazmazsa satış ekibi WhatsApp'tan geri dönemeyebilir. Körfez müşterileri için (+971, +966, +974) bu daha da önemli; bu yüzden düşük yerine orta öneriyoruz. Form sade kalsın; yalnızca alanın içinde soluk bir örnek yeterli.

**23 – llms.txt sıcaklık (katılıyoruz, düşük).** llms.txt 10. satır: "80°C'de sıcak tutar"; site her yerde "70–80°C" diyor.

**24 – Görsel dosya adları (katılmıyoruz).** Görsel dosya adının dili, aramada çok küçük bir etki yapar; görselin açıklama metni (alt metin) zaten her dilde çevrilmiş. 11 dil için her görseli yeniden adlandırmak büyük iş yükü getirir, karşılığı çok azdır. Hata olarak sayılmamalı.

**25 – Ana içerik işareti (katılıyoruz, düşük).** Teslim dosyasında Rumence ana sayfada `<main>` yok, Oshibori sayfasında var; ana sayfada toplam 22 adet ikinci düzey başlık var. Ekran okuyucu kullananlar için küçük bir düzeltme.

**26 – Gömülü stil kodu (katılıyoruz, düşük).** Doğru gözlem; acil olmadığını kendileri de söylemiş.

**27 – Önizlemedeki bozukluklar (kısmen, düşük).** Gözlemler doğru: önizlemede ürün ve blog sayfalarının sekme başlığı hep "Șervețele umede personalizate cu logo | HijyenLab", şemadaki görsel adresi "https://www.hijyenlab.comhttps://ayyildizmail-sudo…" biçiminde bozuk. Ancak bunlar yalnız önizlemede; teslim dosyaları doğru. Gerçek siteyi etkilemediği için bunu bir hata değil, kurulumda dikkat edilecek bir not olarak görüyoruz.

## Carpathia'nın atladığı, bizim eklediğimiz bulgular

**Ek 01 – Arapça ana sayfada da güven yalnız Türkiye üzerinden kuruluyor (orta).**
Arapça ana sayfanın kapak metni: "مصنّع المناشف والمناديل المبللة المطبوعة بالشعار الذي تختاره أبرز الفنادق والمؤسسات في تركيا" ("Türkiye'nin önde gelen otel ve kurumlarının tercih ettiği logolu havlu üreticisi"). Körfez'deki bir otel zinciri satın almacısı için bu cümle "biz yerel bir Türk tedarikçisiyiz" anlamına geliyor. Oysa referanslarda Sheraton, Swissôtel, Hilton, Mövenpick gibi Körfez'de de bilinen zincirler var. Öneri: Arapça (ve diğer yabancı dillerde) cümleyi "Türkiye'de ve uluslararası otel zincirlerinin tercih ettiği" gibi genişletin.
Kanıt: ana-sayfa/ar/index.html kapak metni; ekran görüntüsü `denetim-ss/07-levant-capraz/ar-ana-tel-tam.png`.

**Ek 02 – Özel koku çelişkisi Yunanca ve Bulgarca Oshibori sayfalarında da var; düzeltme bütün dillerde birlikte yapılmalı (yüksek, 02'nin kapsamını genişletir).**
Carpathia çelişkiyi ro, en, de, fr, ru, bg için yazmış; Yunanca Oshibori sayfasında da "Για τα oshibori δημιουργούμε άρωμα … με ελάχιστη παραγγελία 1 παλέτα" yazıyor; İtalyanca ana sayfa da "per tutti i prodotti, a partire da un minimo di 2 pallet" diyor. Yalnız birkaç dilde düzeltilirse çelişki diğerlerinde kalır.
Kanıt: sayfa/el/oshibori/index.html, sayfa/bg/oshibori/index.html, ana-sayfa/it/index.html.

## Olumlu not (Arapça yönünden)

Arapça sayfalar sağdan sola düzgün kurulmuş: `dir="rtl"` var, bağlantı okları doğru yöne ("←") bakıyor, telefon numarası Arapça metin içinde bozulmadan soldan sağa gösteriliyor, 390 px'te sayfa yana taşmıyor. Carpathia da Arapça alt şeritte sorun olmadığını doğru tespit etmiş.
