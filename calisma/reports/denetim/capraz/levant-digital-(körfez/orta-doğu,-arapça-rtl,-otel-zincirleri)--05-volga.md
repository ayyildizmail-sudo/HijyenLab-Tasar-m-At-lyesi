# Çapraz denetim: Levant Digital → Volga Interactive raporu

**İnceleyen:** Levant Digital (Körfez/Orta Doğu, Arapça sağdan sola, otel zincirleri)
**İncelenen:** Volga Interactive (05-volga) — Rusça ve Bulgarca odaklı rapor
**Tarih:** 9 Aralık 2026

Volga'nın her bulgusunu sitenin kendisinde (önizleme dosyaları, teslim dosyaları ve kurulum paketi içindeki `sayfalar.json`) tek tek kontrol ettik. Ekran görüntülerimiz:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/` klasöründe, adları `lev05-` ile başlıyor.

## Genel görüş

Volga'nın raporu emek verilmiş ve çoğu bulgu gerçekten sitede var. Ama bazı yerlerde önem fazla yüksek verilmiş, birkaç bulgu da yanlış ya da abartılı:
- "Her iletişim yolu WhatsApp'a çıkıyor" doğru değil; Rusça sayfada e-posta adresi 15 yerde geçiyor ve tıklanabilir e-posta bağlantısı var.
- Bulgarca "стек ресторанти" yazım hatası değil; "стек" Bulgarcada yerleşik yazımdır.
- Bulgarca "Кой я използва?" cümlesindeki dişil zamir, hemen önceki cümledeki "кърпа" (havlu, dişil) kelimesine bağlanıyor; dil bilgisi hatası yok.
- Dil öneri şeridi, tarayıcısı yalnız İngilizce olan biri için bilerek çıkıyor; sorun yalnız dar bir durumda var.

## Bulgu bulgu kararlarımız

| No | Karar | Önerdiğimiz önem | Kısa gerekçe |
|---|---|---|---|
| 01 | Kısmen | Orta | Karışık yazım gerçek. ru ana sayfada 34 Latin "Oshibori", 7 Kiril "осибори" saydık (Volga'nın 132/15 sayısı bütün sayfaların toplamı olabilir). ru ürün sayfası başlığı "Oshibori с логотипом", Google başlığı "Осибори с логотипом". bg ana sayfada 34 Latin, 5 Kiril. Okumayı bozmuyor, tutarlılık sorunu; "yüksek" fazla. |
| 02 | Katılıyorum | Orta | Doğru. ru blog başlığı Blinker yazı tipiyle istenmiş, Blinker'da Kiril harf yok; Kiril harfler yedek yazı tipine düşüyor, Latin "oshibori" ise Blinker'la çıkıyor. "Что такое oshibori?" ara başlığında iki farklı yazı tipi açıkça görünüyor. Ekran: lev05-ru-blog-osh-d.png, lev05-bg-blog-osh-m.png. Okunuyor ama özensiz görünüyor; ürün sayfalarındaki gibi Commissioner öne alınmalı (Yunanca blog da aynı durumda). |
| 03 | Kısmen | Orta | Telegram düğmesi önerisi Rusça konuşan müşteri için mantıklı. Ama "her yol WhatsApp'a çıkıyor" yanlış: ru ana sayfada info@hijyenlab.com 15 kez geçiyor, konu satırı hazır e-posta bağlantısı da var. |
| 04 | Kısmen | Düşük | Bulgarca sayfada Viber yok, doğru. Ama bu bir hata değil, pazar önerisi; kanıt genel bir görüşe dayanıyor. |
| 05 | Kısmen | Düşük | Kodu okuduk: tarayıcının dil listesindeki ilk desteklenen dile bakıyor. Tarayıcısı yalnız İngilizce olan biri bg sayfaya gelirse İngilizce önerisi çıkması amaçlanan davranış (lev05-bg-home-m.png). Gerçek sorun yalnız "İngilizce birinci, Rusça/Bulgarca ikinci" ayarlı ziyaretçide. Bu durum Körfez'de de sık (telefon İngilizce, ikinci dil Arapça): Arapça sayfaya gelen böyle bir kullanıcıya da İngilizce önerilir. Öneri doğru: sayfanın dili listede herhangi bir sırada varsa şerit çıkmasın. |
| 06 | Katılıyorum | Orta | `sayfalar.json` içinde /ru/ ve /bg/ için paylaşım görseli `hijyenlab-paylasim-1200x630-en.jpg`. Arapça için de aynı durum geçerli olabilir; tüm diller tek seferde ele alınmalı. |
| 07 | Katılıyorum | Orta | ru ve bg ürün/blog kayıtlarının hepsinde paylaşım alanı boş; kurulum eklentisi (satır 277) yalnız bu alan doluysa paylaşım görseli koyuyor. Paylaşılan bağlantılar görselsiz çıkar. |
| 08 | Kısmen | Düşük | Alt bilgide yalnız Instagram ve X var, doğru. LinkedIn önerisi otel zincirleri gibi kurumsal alıcılar için değerli; ama bu sitede bir hata değil, açılacak bir hesaba bağlı iş. |
| 09 | Kısmen | Düşük | Kısmen zaten yapılmış: ru Oshibori sayfasının Google başlığı "Осибори с логотипом…", ru blog "Что такое осибори?…". Latin yazım bg başlıklarında ve ru blog ana sayfasında kalıyor. Bulgu 01 ile birlikte çözülür. |
| 10 | Kısmen | Düşük | Teslim klasöründe ve eklentide "yandex" geçmiyor, doğru. Rusya'dan arama trafiği hedefleniyorsa faydalı ama zorunlu değil. |
| 11 | Katılıyorum | Düşük | Ürün şemasında fiyat ve puan yok; B2B ve fiyatsız satışta normal. Öneri makul (uydurma puan eklenmemeli). |
| 12 | Katılıyorum | Orta | bg sayfalarda Latin "cm" 239 kez, "g/m²" 69 kez saydık; Rusçada "см", "г/м²" doğru kullanılmış. Bulgarca okur için yabancı duruyor. |
| 13 | Katılmıyorum | — (düşük) | "Кой я използва?" cümlesi hemen önceki "същата кърпа" (aynı havlu, dişil) ifadesine bağlanıyor. "индивидуално опакована" da teknik özellik listesinde "кърпа"ya uyuyor. Dil bilgisi hatası görmedik. |
| 14 | Katılmıyorum | — (düşük) | "стек" Bulgarcada "steak" için yerleşik yazım; hata değil. İstenirse "стек-ресторанти" diye birleştirilebilir, o kadar. |
| 15 | Kısmen | Düşük | Rusça açılışta "…выбирают ведущие отели и учреждения Турции" ve "Для государственных учреждений" sekmesi var, doğru. Ama aynı Türkiye vurgusu bg, en ve ar sayfalarında da var (bkz. ek-01); yalnız Rusçaya özgü değil. "Çeviri kokuyor" yargısı öznel. Türkiye'deki büyük otellerin tercihi yabancı alıcı için de güven verir; sadece ihracat kanıtı eklenmesi yeter. |
| 16 | Katılıyorum | Düşük | Telefonda "Рулонные влаж-ные полотенца" ve "поло-тенце" hecelenmiş görünüyor; sebep h1/h2/h3 için hyphens:auto. Ekran: lev05-ru-rulon-m.png. |
| 17 | Katılıyorum | Düşük | Atölye Rusçada Arial ve koyu lacivertle açılıyor, ana siteden farklı (lev05-atolye-ru-390.png). Ayrı ekip işi; deneyim notu olarak iletilmeli. |
| 18 | Katılıyorum | Düşük | #8a949e rengi ru ana sayfada var; beyaz zeminde kontrast yaklaşık 3:1, küçük yazı için düşük. |
| 19 | Katılıyorum | Düşük | Sayfadaki ilk bağlantı logo; "içeriğe atla" bağlantısı yok. |
| 20 | Kısmen | Düşük | ru ana sayfa HTML'i 273 KB, doğru. Blogda Commissioner gereksiz yükleniyor ama 02 düzelince boşa gitmez; ayrı iş değil. |
| 21 | Kısmen | Düşük | bg açılışı genel görseli (otel-logolu-islak-havlu-800.webp) kullanıyor, ru'nun kendi görseli var; doğru. Hata değil, iyileştirme. |
| 22 | Katılıyorum | Düşük | 29 Rusça kaydın 7'sinin Google başlığında "| HijyenLab" yok (ör. /ru/oshibori/, /ru/podacha-…/). |
| 23 | Kısmen | Düşük | Büyük harfli "Вие/Ваш" Bulgarcada kibar hitapta kabul gören bir üslup ve site boyunca tutarlı. Değiştirmek zevk meselesi, hata değil. |
| 24 | Kısmen | Düşük | bg telefonda sekme ve düğme satırının sağda kesik görünmesi doğru (lev05-bg-home-m-2.png). Ama yarım görünen öğe, satırın kaydırılabildiğini zaten gösterir; solan gölge küçük bir rötuş. |
| 25 | Kısmen | Düşük | "Запросить письменное предложение в WhatsApp" doğru; ama aynı sayfada e-posta düğmesi ve adresi var. Bu satıra e-posta eklemek küçük iyileştirme. |

## Volga'nın atladığı, bizim önemli bulduğumuz konular

### ek-01 — Türkiye vurgusu Rusçaya özgü değil, bütün yabancı ana sayfalarda var (Önem: düşük)
- Bulgarca: "…избран от водещите хотели и институции в Турция." (lev05-bg-home-m-2.png)
- Arapça: "يختاره أبرز الفنادق والمؤسسات في تركيا."
- İngilizce: "…chosen by Türkiye's leading hotels and…"
- Öneri: Yabancı dillerde bu cümleye ihracat kanıtı ekleyin (ör. kaç ülkeye gönderildiği, yurt dışı otel referansları). Körfez'deki otel zinciri alıcısı "Türkiye'nin otelleri" cümlesini olumlu okur, ama kendi bölgesinden bir referans görmek ister.

### ek-02 — Arapçada da "Oshibori" Latin ve Arapça harfle karışık (Önem: orta)
- Arapça ana sayfada Latin "Oshibori" 34 kez, Arapça "أوشيبوري" 6 kez geçiyor.
- Arapça Oshibori ürün sayfasının ana başlığı "Oshibori بشعاركم" (lev05-ar-oshibori-m.png). Sağdan sola düzen doğru çalışıyor, ama başlık Latin harfle başlıyor.
- Arapça blog Google başlığı "المدونة · المناشف المبللة و Oshibori والساخنة" — Latin kelime ortada kalıyor ve "والساخنة" (ve sıcak olanlar) kelimesinin başında isim eksik; doğal bir cümle değil.
- Öneri: Volga'nın 01 bulgusundaki çözümü Arapçaya da uygulayın: metin içinde "أوشيبوري" yazın, ilk geçtiği yerde "(Oshibori)" ekleyin. Blog başlığını "المدونة · دليل المناشف المبللة والساخنة وأوشيبوري" gibi düzeltin.

### ek-03 — Kurulumda sayfa adları Latin ve birleşik yazılıyor (Önem: düşük)
- `sayfalar.json` içinde ru, bg, ar, el blog ana sayfalarının WordPress sayfa adı "Blog" (Latin harfle). Ürün sayfalarının adı ana başlık ile alt başlığın arada işaret olmadan birleşmesi: "Oshibori с логотипом Горячее полотенце из 100% хлопка".
- Kurulum eklentisi bu alanı doğrudan WordPress sayfa adı yapıyor (satır 613). Sayfa içeriği kendi başlığını taşıdığı için ziyaretçi bunu çoğu yerde görmez; ama tema yol gösterici (breadcrumb), menü ya da sekme adında sayfa adını kullanırsa "Blog" ve birleşik ad görünür.
- Öneri: Sayfa adlarını o dilin kısa adıyla verin ("Блог", "المدونة", "Ιστολόγιο"); ürünlerde yalnız ana başlığı kullanın. Kurulumdan sonra bir ru ve bir ar sayfanın yol göstericisine bakın.

## Özet sayım

- Katılıyorum: 10 (02, 06, 07, 11, 12, 16, 17, 18, 19, 22)
- Kısmen: 13 (01, 03, 04, 05, 08, 09, 10, 15, 20, 21, 23, 24, 25)
- Katılmıyorum: 2 (13, 14)
- Ek bulgu: 3
