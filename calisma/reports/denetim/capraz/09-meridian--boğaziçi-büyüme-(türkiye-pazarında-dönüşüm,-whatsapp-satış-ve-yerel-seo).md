# Meridian Erişim, Boğaziçi Büyüme raporunu inceledi

İncelenen rapor: `calisma/reports/denetim/08-bogazici/firma-raporu.md` (24 bulgu)
İnceleyen: Meridian Erişim kıdemli denetim ekibi
Kendi ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/09-meridian-capraz/`

## Kısaca

Boğaziçi'nin raporu genel olarak sağlam ve kanıtlı. En değerli üç bulgusuna tamamen katılıyoruz: ürün sayfalarındaki WhatsApp mesajı ürünü söylemiyor (01), bloglarda hiç WhatsApp bağlantısı ve alt şerit yok (02), "Logonuzla fiyat alın" ürünü atölyeye taşımıyor (03). Bu üçü gerçek satış kaybı demek.

Bazı bulgularda önemi abartılı bulduk. Örneğin ana sayfa başlığında ürün adı zaten var (06). Masaüstündeki "Hemen Ara" düğmesi Türkiye için makul bir seçim (07). Tablet sorunu da küçük bir kitleyi etkiliyor (08). Hiçbir bulgu bilinçli kararları hata saymıyor. Uydurma bulgu görmedik.

Sayılarla: 17 katılıyoruz, 7 kısmen, 0 katılmıyoruz. Ayrıca 1 eksik bulgu ekledik.

## Bulgu bulgu kararlarımız

| No | Konu | Karar | Bizce önem | Gerekçe ve kendi kontrolümüz |
|---|---|---|---|---|
| 01 | WhatsApp mesajında ürün adı yok | Katılıyoruz | Yüksek | Teslimdeki 6 TR ürün dosyasının 5'inde mesaj aynı: "Merhaba, bilgi almak istiyorum." Yalnız ısıtıcıda BM41'e özel mesaj var. EN rulo sayfası da "Hello, I would like some information." diyor. Satış ekibi müşterinin hangi ürünü sorduğunu bilmiyor. |
| 02 | Bloglarda WhatsApp ve alt şerit yok | Katılıyoruz | Yüksek | Teslimdeki 21 TR blog dosyasında `hl-serit` 0 kez geçiyor, `wa.me` içeren bağlantı da yok. Yabancı dillerde 220 dosyanın yalnız 26'sında var. Önizlemede `sayfa/blog/rulo-islak-havlu-nedir/` sayfasında şerit yok, WhatsApp bağlantısı 0 (blog-tr-rulo-m.png). Rulo ürün sayfasında şerit var (urun-tr-rulo-m.png). |
| 03 | "Logonuzla fiyat alın" ürünü taşımıyor | Katılıyoruz | Yüksek | Bütün TR ürün sayfalarında bağlantı `href="/#hl-atolye-uygulama"`, EN'de `/en/#hl-atolye-uygulama`. Ana sayfa kartlarında `data-urun="OSHIBORI"`, `BM12` ve diğerleri var. Bir not: teslim talimatına göre atölye şimdilik yalnız Türkçe. Bu yüzden bu iş öncelikle TR için geçerli. |
| 04 | Ürün ve bloglarda paylaşım görseli yok | Kısmen | Orta | Doğru: sayfalar.json'daki 319 kaydın yalnız 11'inde (ana sayfalar) `paylasim` dolu. `hlk_yoast_yaz` görseli yalnız bu alan doluysa yazıyor, öne çıkan görsel de atanmıyor. Ancak WhatsApp ve LinkedIn önizlemesinde ne görüneceğini kurulumdan sonra denemek gerekir, çünkü Yoast bazen sayfadaki ilk görseli kullanıyor. Önemi doğru, kanıtın bir kısmı ise tahmine dayanıyor. |
| 05 | Sayısal kanıt ve müşteri sesi yok | Kısmen | Orta | "Türkiye'nin en iyi ıslak havlusunu" ve "En iyilerin tercihi" ifadeleri metinde var. Sayı ya da müşteri cümlesi yok. Ama "kanıt yok" demek fazla, çünkü hero'da ve referanslarda Sheraton, Swissôtel gibi büyük markaların paketleri gösteriliyor (dsk-tr-ust.png). Öneri iyi. |
| 06 | H1'in asıl kelimesi slogan | Kısmen | Düşük | H1'in içinde `<span class="hl-h1-alt">Logolu rulo ıslak havlu</span>` zaten var, yani ürün kelimesi başlıkta. "Asıl kelime" demek abartılı. "Islak mendil" ve "üretici" kelimelerinin eklenmesi küçük bir iyileştirme olur. |
| 07 | Masaüstünde tek düğme "Hemen Ara" | Kısmen | Düşük | Önizlemede doğru (dsk-tr-ust.png), ama bu düğme WordPress temasından geliyor. Teslim talimatı (EK, 17k) yabancı dillerde gizlenmesini zaten istiyor. Türkiye'deki otel ve restoran alıcısı için telefon makul bir seçim. Hero'da WhatsApp düğmesi de hemen göze çarpıyor. Renk karmaşası gerçek ama küçük. |
| 08 | Tablette fotoğraf ilk ekranı kaplıyor | Kısmen | Düşük | 768×1024'te Oshibori sayfasında başlık 865. pikselde başlıyor. Düğme ilk ekranda yok (tablet-tr-oshibori.png). Bulgu doğru, ama telefonda ve masaüstünde sorun yok. B2B'de tablet trafiği az olduğu için önemi düşük. |
| 09 | AR'de "70–80°C" bölünüyor | Katılıyoruz | Orta | AR ana sayfada büyük rakam iki satıra bölünüyor: üstte "–70", altta "80°C" (ar-sicaklik-m.png). Ölçümde öğe 48 px yazıyla 96 px yükseklikte, yani iki satır. Okuyan "eksi 70" anlayabilir. Bu bir sıcaklık bilgisi olduğu için önemi orta. |
| 10 | Google Fonts sayfayı bekletiyor | Kısmen | Düşük | Önizlemede Blinker, sayfayı bekleten normal bir stil dosyası olarak yükleniyor. Teslimdeki ana sayfa ve başlık dosyasında yazı tipi bağlantısı yok, yazı tipini temanın yüklemesi gerekiyor. Talimatta bu adım "İSTEĞE BAĞLI" bölümünde. Ölçüm önizlemede yapılmış; WordPress'te tema ve önbellek eklentisi sonucu değiştirir. Adımı zorunlu yapma önerisi yerinde. |
| 11 | Atölyede logo yükleme ilk ekranın altında | Katılıyoruz | Orta | Telefonda ilk ekranı başlık, teslim tarihi ve "Tasarım örnekleri" döngüsü kaplıyor. Yükleme alanı görünmüyor (atolye-tr-m.png). Atölye ayrı ekibin işi; öneri olarak iletilmeli. |
| 12 | LinkedIn yok | Katılıyoruz | Orta | Ana sayfada yalnız instagram.com/hijyenlab/ ve x.com/hijyenlab var. sameAs da yalnız bu ikisi. Kurumsal satın almacılara ulaşmak için LinkedIn mantıklı. |
| 13 | Adres haritaya bağlı değil | Katılıyoruz | Orta | Teslim dosyalarında `google.com/maps` bağlantısı da, şemada `hasMap` ya da `geo` alanı da yok. Yerel aramada görünmek için gerekli. |
| 14 | Görseller büyük | Katılıyoruz | Düşük | `oshibori-otel.webp` 640×480, `logolu-oshibori.webp` 1400×1139 boyutunda. Raporda verilen gösterim boyutlarıyla karşılaştırınca fazladan yük taşıdıkları açık. |
| 15 | İngilizce tarayıcıda şerit ve çerez paneli | Katılıyoruz | Düşük | Önizlemede doğruladık: üstte "View in English" şeridi, altta çerez paneli var. Arama ve WhatsApp düğmeleri panelin altında kalıyor (tr-ana-m-en-tarayici.png). |
| 16 | Blog görselleri tekrar ediyor | Katılıyoruz | Düşük | TR blog listesinde üç görsel üçer kez, iki görsel ikişer kez kullanılmış. |
| 17 | Pantone yazılarında kontrast düşük | Katılıyoruz | Düşük | `.yr-m b{font-size:13px;color:#8a949e}`: beyaz zeminde 13 px boyutunda açık gri. Erişilebilirlik ölçütünü (4,5:1) karşılamıyor. |
| 18 | Dokunma alanları küçük | Katılıyoruz | Düşük | Ölçümümüz: "Ürün sayfası →" bağlantıları 19 px, form onay kutusu 18×18 px. |
| 19 | Meta açıklama ve başlık uzunlukları | Katılıyoruz | Düşük | Dört açıklamanın uzunluklarını aynen doğruladık (166, 162, 161, 163) ve FR başlığı 63 karakter. Atladıkları bir nokta: TR ana sayfa başlığı da 61 karakter (ek bulgu 01). |
| 20 | "ve Oshibori" büyük harf | Katılıyoruz | Düşük | TR ana sayfa açıklamasında "…ıslak mendil ve Oshibori. Ücretsiz numune…" yazıyor. Şirket şemasında da "ıslak mendil ve Oshibori üreticisi" var. Bilinçli kurala göre cümle içinde küçük harf olmalı. |
| 21 | AR'de iki farklı yazım | Katılıyoruz | Düşük | AR blog başlığı "ما هو Oshibori؟" (Latin harf), ana sayfa açıklaması "والأوشيبوري" (Arapça harf). |
| 22 | Atölyenin yazı tipi ve logo boyutu | Katılıyoruz | Düşük | Logo dosyası 3334×1272 px ama yalnız 64 KB, yani yük etkisi sınırlı. Yazı tipi farkı tutarlılık açısından gerçek. Atölye ekibine öneri olarak iletilmeli. |
| 23 | Önizlemede IT sekme başlığı İngilizce | Katılıyoruz | Düşük | `ana-sayfa/it/`, `sayfa/it/oshibori/` ve `sayfa/it/blog/` sayfalarında başlık "Custom Printed Wet Wipes & Refreshing Towels". Yayını etkilemiyor. |
| 24 | WhatsApp olayında ürün ayrışmıyor | Katılıyoruz | Orta | Takip kodu yalnız `hl_whatsapp`, `hl_numune` ve `hl_tekrar_siparis` ayrımı yapıyor. 01 ile birlikte düzeltilirse hangi ürünün satış getirdiği görülür. Bu yüzden önemi bizce bir kademe yukarıda. |

## Boğaziçi'nin atladığı bulgular

**09-meridian-ek-01 · TR ana sayfa SEO başlığı da 60 karakteri aşıyor (düşük)**
Kanıt: sayfalar.json'da `/` kaydının seo_baslik alanı 61 karakter. Boğaziçi yalnız FR'yi yazmış.
Öneri: Başlık 60 karakterin altına indirilsin.

Not: Blog yazısı sonlarına konuya özel WhatsApp düğmesi ve AR'deki rakam bölünmesi de önemli, ama bunlar Boğaziçi'nin 02 ve 09 numaralı bulgularında zaten var. Tekrar etmemek için ayrı bulgu olarak yazmadık.
