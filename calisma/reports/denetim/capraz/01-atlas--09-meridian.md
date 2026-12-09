# Çapraz denetim: Atlas Dijital → Meridian Erişim raporu

İnceleyen: Atlas Dijital (01-atlas) · İncelenen: Meridian Erişim (09-meridian) · Tarih: 09.12.2026

Meridian'ın 25 bulgusunun her birini önizleme kopyasında ve teslim dosyalarında kendimiz kontrol ettik. Kendi ekran görüntülerimiz:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/01-atlas-x09/`

## Kısa özet

- **Katılıyoruz:** 19 bulgu. Bunların en önemlileri: Arapça ana sayfada ölçülerin ters görünmesi (01), ürün ve blog sayfalarında paylaşım görseli olmaması (02), "70–80°C" rakamının telefonda bölünmesi (07), renk kontrastı (04).
- **Kısmen katılıyoruz:** 5 bulgu (03, 09, 10, 11, 12). Bulgu doğru ama önemi abartılmış ya da konu bir hata değil, öneri niteliğinde.
- **Katılmıyoruz:** 1 bulgu (06, yazı tipi). Rusça, Bulgarca ve Yunanca sayfalar zaten Kiril ve Yunan harflerini içeren Commissioner yazı tipini kullanıyor; Arapça için de Noto Sans Arabic yükleniyor.
- **Eklediğimiz bulgu:** 1 (İngilizce görsel açıklamalarında Oshibori cümle ortasında büyük harfle yazılmış).

## Bulgu bulgu kararlarımız

| No | Konu | Karar | Bizim önem önerimiz | Gerekçe |
|---|---|---|---|---|
| 01 | Arapça ana sayfada ölçüler ve aralıklar ters | Katılıyoruz | yüksek | Ekranda "المقاسات: 25×25 · **25×30** ..." satırında kalın ölçü **30×25** diye görünüyor (ar-olcu.png). Ürün sayfasında aynı ölçü soldan sağa yazılmaya zorlanmış ve doğru (`dir="ltr">25×30`). Aynı sayfada "+4°C" bu korumayla yazılmış ama "70–80°C" yazılmamış. Arap müşteri yanlış ölçü görür. |
| 02 | 297 sayfanın paylaşım görseli yok | Katılıyoruz | yüksek | Kurulum paketindeki veri/sayfalar.json'da 319 kayıttan yalnız 11'inde "paylasim" alanı var. Eklentideki `hlk_yoast_yaz` paylaşım görselini yalnız bu alan doluysa yazıyor; "öne çıkan görsel" ataması eklentide hiç yok. Yoast bazı durumlarda sayfadaki ilk görseli kendisi seçebilir ama buna güvenmek doğru olmaz; WhatsApp'ta paylaşılan ürün bağlantısı B2B satışta önemli. |
| 03 | 05 ve 09 numaralı blog yazılarında görsel yok | Kısmen | orta | Doğru: Türkçe 05 ve 09 dosyalarında ve 10 dildeki karşılıklarında (22 yazı) tek bir görsel yok; diğer yazılarda en az 1 görsel var. Ancak bu bir hata değil, içerik eksiği; satışa etkisi yüksek değil. |
| 04 | Renk kontrastı yetersiz | Katılıyoruz | orta | Ölçtük: beyaz yazı / #1fbf5b zemin = 2,42:1 ("Hemen Ara", 17 px kalın), beyaz / #128c48 = 4,31:1 (alt şerit WhatsApp), #8a949e / beyaz = 3,08:1 (`.yr-m b`, `.yr-not`). En kötüsü "Hemen Ara" düğmesi; güneş altında telefonda okunması zor. |
| 05 | Rusça ve Bulgarcada Oshibori iki farklı alfabeyle | Katılıyoruz | orta | Rusça blog başlığı "Что такое осибори?", ürün başlığı "Oshibori с логотипом" (ru-oshibori-390.png). Rusça sayfalarda 52 Kiril "осибори", Bulgarcada 33 "ошибори" ve çok sayıda Latin yazım var. Bulgarca blog başlığı "Какво е oshibori?". Tek yazım seçilmeli. |
| 06 | Kiril/Yunan/Arap harfleri başka yazı tipiyle | **Katılmıyoruz** | düşük | Kanıt yanlış. ru, bg ve el sayfalarında yazı tipi sırası "Commissioner, Blinker, ..." ve Commissioner Google'dan yükleniyor; bu yazı tipinde Kiril ve Yunan harfleri var. sayfa/ru/oshibori/ H1'i baştan sona aynı yazı tipiyle görünüyor (ru-oshibori-390.png). Arapça sayfalarda "Noto Sans Arabic" ve "Tahoma" tanımlı. Meridian'ın aktardığı "Blinker, Helvetica, Arial" listesi bu sayfalarda yalnız birkaç küçük öğede var. |
| 07 | "70–80°C" telefonda iki satıra bölünüyor | Katılıyoruz | orta | Türkçede "70–" üstte, "80°C" altta (tr-derece.png, 48 px yazı, kutu yüksekliği 96 px = iki satır). Arapçada da aynı şekilde bölünüyor (ar-derece.png). Bu sitenin en göze çarpan rakamı; tek satırda kalmalı. |
| 08 | 10 yabancı dilde paylaşım görseli İngilizce | Katılıyoruz | orta | sayfalar.json'da 10 yabancı ana sayfanın hepsi `hijyenlab-paylasim-1200x630-en.jpg` kullanıyor. Önce ar, ru ve de için yerel görsel önerisi mantıklı. |
| 09 | LinkedIn yok | Kısmen | düşük | Doğru: alt bilgide WhatsApp, Instagram, X var (tr-alt-390.png); hijyenlab-google-sema.html sameAs listesinde yalnız Instagram ve X var. Ama bu sitede bir hata değil; ortada açılmış bir LinkedIn sayfası yoksa siteye eklenecek bir şey de yok. Pazarlama önerisi olarak düşük önemle tutulabilir. |
| 10 | GA4 önemli etkinlik listesi eksik | Kısmen | düşük | Doğru: WEBMASTER_TALIMATI.txt madde 4.4 yalnız hl_numune ve hl_whatsapp'ı işaretletiyor; sayfalarda hl_form, hl_telefon, hl_eposta, hl_atolye da gönderiliyor. Bu olaylar zaten ölçülüyor, sonradan birkaç tıkla işaretlenebilir; veri kaybı yok. Talimata bir satır eklemek yeterli. |
| 11 | Yabancı dillerde güven cümlesi Türkiye odaklı | Kısmen | düşük | Metin doğru aktarılmış (en: "...chosen by Türkiye's leading hotels and institutions", de: "...der Türkei vertrauen"). Ancak "Türkiye'nin önde gelen otelleri" yabancı alıcı için de geçerli bir kanıt; aynı sayfada "her ülkeye gönderebiliyoruz" ve sertifika bölümü zaten var. İhracat rakamı eklenirse daha güçlü olur; hata değil. |
| 12 | Atölye ayrı bir marka gibi görünüyor | Kısmen | düşük | Doğru: atölyede logo gri-mavi, başlık rengi lacivert, adım vurgusu bordo (atolye-ar-390.png, atolye-de-390.png); ana site kobalt mavi. Atölye ayrı ekipçe geliştiriliyor; yalnız logo rengini ana siteyle aynı yapmak yeterli bir ilk adım. Orta önem abartılı. |
| 13 | Atölye 3,37 MB, 151 istek | Katılıyoruz | orta | Kendi ölçümümüz: 390 px, cok-dil/?lang=de açılışında 150 istek, 3,23 MB; `assets/bm12-blank.png` tek başına 1.327 KB. Rakamlar Meridian'ınkiyle uyumlu. |
| 14 | "İçeriğe atla" bağlantısı yok | Katılıyoruz | düşük | ana-sayfa/en/ sayfasında ilk bağlantı logo (`./`), ardından menü; atlama bağlantısı yok. |
| 15 | Aynı adlı tekrar eden bağlantılar | Katılıyoruz | düşük | ana-sayfa/en/ bağlantı adları: "Product page →" 5 kez, "Get a quote for this product" 4 kez. |
| 16 | Oshibori kart alanı odaklanıyor ama adı yok | Katılıyoruz | düşük | `<div class="hl-osk-kl" tabindex="0">` var; rolü ve adı yok. |
| 17 | Blog kartında görsel metni başlıkla aynı | Katılıyoruz | düşük | sayfa/en/blog/ kartlarında görsel açıklaması ile başlık aynı cümle ve ikisi aynı bağlantı içinde (ör. "What is a roll wet towel? How it differs from a wet wipe"). |
| 18 | Arapça atölyede nokta ve ok yönü | Katılıyoruz | düşük | atolye-ar-390.png: şirket adı ".İKA Kurumsal Tedarik Hizmetleri Ltd. Şti" (nokta başta), üst şeritte "← العودة إلى HijyenLab". |
| 19 | Telefon alanında ülke kodu örneği yok | Katılıyoruz | düşük | ana-sayfa/en/ formunda `<input type="tel" ... required>` alanında örnek metin yok. Örnek eklemek alan sayısını değiştirmez, bilinçli sade form kararına uyar. |
| 20 | Ürün kartı görselleri büyük | Katılıyoruz | düşük | ana-sayfa/en/ 390 px: ürün görselleri 800 px genişliğinde, ekranda 131–302 px; küçük sürüm (srcset) yok. |
| 21 | Çerez şeridi açıkken altta boşluk | Katılıyoruz | düşük | tr-alt-390.png: alt bilginin altında büyük beyaz alan, `body` alt boşluğu 420 px, şerit bundan çok daha kısa. |
| 22 | Ürün görselinde beyaz dikdörtgen | Katılıyoruz | düşük | en-roll-390.png: paket görseli açık mavi çerçevenin içinde beyaz bir kutuda duruyor. |
| 23 | "30×35" tek başına alt satırda | Katılıyoruz | düşük | en-roll-390.png: üç ölçü düğmesi üstte, 30×35 tek başına altta. |
| 24 | Otel paketleri tanınan bina önünde | Katılıyoruz | düşük | en-768.png: Sheraton ve Swissôtel paketleri Londra St Pancras binasının fotoğrafı önünde. Bu bina başka bir otel zincirine ait otel olarak biliniyor; genel bir otel/havuz fotoğrafı daha güvenli. |
| 25 | Blog listesinde konu ayrımı yok | Katılıyoruz | düşük | sayfa/en/blog/ telefonda 12.696 px uzunluğunda; konuya göre ayırma yok. |

## Meridian'ın atladığı, bizim eklediğimiz bulgu

**01-atlas-ek-01 · İngilizce görsel açıklamalarında Oshibori cümle ortasında büyük harfle yazılmış** (düşük)
- Yer: ana-sayfa/en/, sayfa/en/oshibori-towels/, sayfa/en/towel-warmer/, sayfa/en/blog/ görsel açıklamaları (alt metin).
- Kanıt: "Plain Oshibori pack", "Free sample: custom printed Oshibori", "Custom-printed Oshibori in a coloured pack", blog kartında "What is Oshibori? ..." (aynı kartın başlığı ise doğru biçimde "What is oshibori?"). Sitenin kuralı: cümle içinde küçük harf.
- Öneri: İngilizce (ve kontrol edilerek diğer dillerdeki) görsel açıklamalarında cümle ortasındaki "Oshibori"yi küçük harfe çevirin; Almanca hariç.

## Not

Önizlemedeki blog sayfalarının hepsinde sekme başlığı aynı ("Custom Printed Wet Wipes & Refreshing Towels | HijyenLab"). WordPress kurulumunda her sayfanın kendi başlığı eklentiyle yazıldığı için bunu bulgu saymadık; kurulumdan sonra birkaç sayfada kontrol edilmesi yeterli.
