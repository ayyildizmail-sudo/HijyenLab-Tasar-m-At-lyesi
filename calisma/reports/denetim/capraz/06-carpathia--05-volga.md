# Carpathia Labs → Volga Interactive raporunun çapraz denetimi

Volga'nın 25 bulgusunun her birini önizleme dosyalarında, teslim paketinde ve WordPress eklentisinin içindeki `veri/sayfalar.json` dosyasında kendimiz kontrol ettik. Ekran görüntülerimiz şu klasörde:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/06c/`

**Kısa özet:** Volga Rusça ve Bulgarca sayfaları iyi incelemiş. Bulguların çoğu doğru. Ama birkaç bulgunun önemi abartılmış, iki bulguda da kanıt kısmen yanlış:
- Blog şemasında görsel **var**.
- Bulgarcada küçük harfli "вашето" **geçiyor**.

Paylaşım görseli konusunu ise olduğundan dar tutmuşlar. Sorun yalnız Rusça ve Bulgarcada değil, Türkçe dışındaki **bütün dillerde** var.

## Karar tablosu

| No | Bulgu | Karar | Önerdiğimiz önem |
|---|---|---|---|
| 01 | Oshibori Latin/Kiril karışık | Katılıyorum | Orta (Volga: yüksek) |
| 02 | Blogda Kiril harfler yedek yazı tipiyle görünüyor | Kısmen | Orta (Volga: yüksek) |
| 03 | Rusçada Telegram yok | Kısmen | Orta (Volga: yüksek) |
| 04 | Bulgarcada Viber yok | Kısmen | Düşük |
| 05 | Dil öneri şeridi | Kısmen | Düşük |
| 06 | ru/bg paylaşım görseli İngilizce | Katılıyorum (kapsam daha geniş) | Orta |
| 07 | Ürün ve blog sayfalarında paylaşım görseli yok | Kısmen | Düşük |
| 08 | LinkedIn ve bölgesel kanallar yok | Kısmen | Düşük |
| 09 | Kiril anahtar kelime başlıklarda zayıf | Kısmen | Düşük |
| 10 | Yandex planı yok | Kısmen | Düşük |
| 11 | Ürün şemasında fiyat/puan yok | Katılıyorum | Düşük |
| 12 | Bulgarcada cm, g/m² Latin harfle | Katılıyorum | Düşük |
| 13 | Bulgarca oshibori cinsiyeti karışık | Katılıyorum | Orta |
| 14 | "стек ресторанти" yazım hatası | Katılıyorum | Düşük |
| 15 | Rusça açılış metni çeviri kokuyor, Türkiye odaklı | Katılıyorum (Bulgarcada da aynı) | Orta |
| 16 | Telefonda başlıklarda tireyle heceleme | Katılıyorum | Düşük |
| 17 | Atölyenin görünümü farklı | Kısmen | Düşük |
| 18 | Pantone yılları düşük kontrastlı | Katılıyorum | Düşük |
| 19 | "İçeriğe atla" bağlantısı yok | Katılıyorum | Düşük |
| 20 | Kullanılmayan yazı tipi; ana sayfa 267 KB | Kısmen | Düşük |
| 21 | Bulgarca açılış görseli yerel değil | Kısmen | Düşük |
| 22 | Blog şemasında görsel yok; marka eki tutarsız | Kısmen | Düşük |
| 23 | Bulgarcada Вие/Ваш büyük harf | Kısmen | Düşük |
| 24 | Bulgarca açılışta sekmeler kesik görünüyor | Katılıyorum | Düşük |
| 25 | Yazılı teklif yalnız WhatsApp'tan | Katılıyorum | Düşük |

## Bulgu bulgu gerekçeler

**05-volga-01 (Katılıyorum, orta).**
Rusça ana sayfada kelime 34 kez Latin, 8 kez Kiril harfle geçiyor. Aynı sayfada "Для кого осибори?" başlığı ile "Oshibori (осибори) — это…" cümlesi birlikte duruyor. Rusça blogda bu karışıklık açıkça görünüyor:
- Ana başlık "Что такое осибори?" diye Kiril yazılmış.
- Hemen altındaki ara başlık "Что такое oshibori?" diye Latin yazılmış.
- Ekran: `06c/ru-blog-osh-d.png`

Bulgarcada da durum benzer:
- Sayfa metni hep Latin "oshibori".
- Sayfa açıklamaları (meta açıklama) ise "ошибори".
- Bulgarca açılıştaki küçük başlık "…мокри кърпички, oshibori". Ekran: `06c/bg-home-m.png`

Tutarsızlık gerçek. Ancak Rus ve Bulgar okur Latin yazımı da anlar, metin okunur. Müşteri kaybettiren bir hata değil, özensizlik görüntüsü veriyor. Bu yüzden önemi "orta" olmalı. Önerileri doğru.

**05-volga-02 (Kısmen, orta).**
Önizlemede sorun doğru. Rusça ve Bulgarca blog başlıkları `Blinker, Helvetica, Arial` yazı tipiyle açılıyor. Blinker'da Kiril harf yok. "Что такое oshibori?" ara başlığında Latin harfler bir yazı tipiyle, Kiril harfler başka bir yazı tipiyle görünüyor. Bunu ekranda biz de gördük (`06c/ru-blog-osh-d.png`, `06c/bg-blog-osh-m.png`).

Ancak teslim edilen blog dosyalarında yazı tipi `font-family:inherit`. Yani sitede yazı tipini WordPress teması belirleyecek, önizlemedeki görüntü birebir oraya taşınmayacak. Önizleme için düzeltilmeli. Canlı sitede kurulumdan sonra bir kez kontrol edilmesi yeterli. "Yüksek" fazla.

**05-volga-03 (Kısmen, orta).**
Doğrulanan kısım:
- Rusça ana sayfada 13 adet wa.me bağlantısı var.
- Telegram bağlantısı hiç yok.

Eksik kalan kısım:
- Sayfada 6 tane `mailto:info@hijyenlab.com` (e-posta) bağlantısı var. Yani tek yol WhatsApp değil.
- Rusya'daki erişim kısıtlaması Telegram'ı da etkiledi. Telegram eklemek tek başına garanti bir çözüm değil.

Rusça sayfanın hedefi yalnız Rusya da değil, bütün Rusça konuşan alıcılar. Telegram düğmesi eklemek mantıklı bir iyileştirme. Form yapısına dokunmayan öneri doğru. Önem "orta".

**05-volga-04 (Kısmen, düşük).**
Bulgarca sayfada "viber" hiç geçmiyor, bu doğru. Viber'in Bulgaristan'da yaygın olduğu da doğru. Ama bu bir hata değil, kanal tercihi. İyileştirme önerisi olarak düşük önemde kalmalı.

**05-volga-05 (Kısmen, düşük).**
Kodu inceledik. Şerit, tarayıcı dilleri listesinde sitede karşılığı olan ilk dili alıyor. Sayfanın kendi dili listenin ilerisinde olsa bile o ilk dili öneriyor. Tarayıcıyı en-US ayarıyla açtığımızda Rusça sayfada "This page is also available in English." çıktı. Ekran: `06c/ru-home-d-enUS.png`

Sorun gerçek. Ancak şerit küçük, kapatılabiliyor ve kapatma tercihi hatırlanıyor. Önerilen düzeltme yerinde. Önem "düşük".

**05-volga-06 (Katılıyorum, orta. Kapsam daha geniş).**
`veri/sayfalar.json` dosyasında paylaşım görseli yalnız dillerin ana sayfasına atanmış. Türkçe dışındaki 10 dilin hepsinde aynı İngilizce görsel kullanılıyor: `hijyenlab-paylasim-1200x630-en.jpg`. Bu dillerden biri de Arapça. Sorun yalnız ru/bg değil, bütün yabancı diller (bkz. ek-01).

**05-volga-07 (Kısmen, düşük).**
Doğru olan kısım:
- Her dilde 28 sayfada paylaşım alanı boş.
- Eklentide öne çıkan görsel atayan kod yok.

Ancak Yoast, paylaşım görseli tanımlanmamış sayfalarda sayfa içindeki ilk görseli kendiliğinden kullanır. Ürün ve blog sayfalarının hepsinde görsel var, yani paylaşım tamamen görselsiz kalmaz. Seçim kontrolsüz olsa da sorun küçük.

**05-volga-08 (Kısmen, düşük).**
Alt bilgide yalnız Instagram ve X bağlantıları var, bu doğru. LinkedIn eklemek B2B satış için iyi bir öneri. Ama ortada bir site hatası yok. Ayrıca açılmamış bir hesabın bağlantısı eklenemez.

**05-volga-09 (Kısmen, düşük).**
Bulgarca başlıkların durumu doğru: "Oshibori с лого · …" ve "Какво е Oshibori? …". Rusça ürün başlığı ise zaten Kiril: "Осибори с логотипом…". Volga'nın Rusça örneği yalnız blog ana sayfası başlığı için geçerli. Bu bulgu 01 ile aynı konu, ayrı bir iş olarak sayılmamalı.

**05-volga-10 (Kısmen, düşük).**
Doğru:
- Teslim klasöründe ve eklentide "yandex" hiç geçmiyor.
- Talimatta yalnız 4.3 Search Console adımı var.

Ancak Rusça konuşulan ülkelerde Google da yaygın kullanılıyor ve sitede herhangi bir eksik yok. Yandex Webmaster'a site eklemek on dakikalık bir iş. Talimata tek satır eklenmesi yeterli.

**05-volga-11 (Katılıyorum, düşük).**
`yeni-sayfalar/ru/hijyenlab-rulo-ru.html` dosyasındaki ürün şemasında `offers` ve `aggregateRating` alanları yok. Search Console bu sayfalar için uyarı gösterir. B2B satışta fiyat yazmamak bilinçli bir tercih olabilir, bu yüzden önem düşük. Önerdikleri "bilerek kabul etme" yolu makul.

**05-volga-12 (Katılıyorum, düşük).**
Bulgarca sayfalarda Latin "cm" 208 kez, "g/m²" 63 kez geçiyor. Rusçada doğru biçim olan "г/м²" kullanılmış. Bulgarcada da standart yazım "см". Okuru rahatsız eden ama anlamı bozmayan bir ayrıntı.

**05-volga-13 (Katılıyorum, orta).**
`/bg/blog/kakvo-e-oshibori/` sayfasında aynı kelime farklı cinsiyetlerle kullanılmış. Bir yerde nötr ("Oshibori, поднесено…", "индивидуално опакованото oshibori"), başka yerlerde dişil ("е индивидуално опакована", "Кой я използва?"). Bir yerde de çoğul ("индивидуално опаковани"). Bulgar okur için dil bilgisi hatası olarak hemen göze çarpar.

**05-volga-14 (Katılıyorum, düşük).**
"особено в стек ресторанти" metinde gerçekten geçiyor. Doğrusu "стейк ресторанти".

**05-volga-15 (Katılıyorum, orta. Bulgarcada da aynı).**
Rusça açılış metni şöyle: "Здоровые, гигиеничные решения. Производитель … которого выбирают ведущие отели и учреждения Турции." Sekmeler arasında "Для государственных учреждений" da var. Aynı cümle Bulgarca açılışta da duruyor ("…избран от водещите хотели и институции в Турция."), "За държавни институции" sekmesi de var. Ekran: `06c/bg-home-m-sekme.png`

Yurt dışındaki bir alıcı için Türkiye'deki kamu kurumları sekmesi anlamsız. Öneri yerinde (bkz. ek-02).

**05-volga-16 (Katılıyorum, düşük).**
390 px telefon ekranında başlıklar "Рулонные влаж-ные полотенца" ve "поло-тенце" diye tireyle bölünüyor. Sebep `.hl-yeni h1,h2,h3{hyphens:auto}` ayarı. Ekran: `06c/ru-rulon-m.png`. Aynı ayar bütün dillerin ürün sayfalarında geçerli.

**05-volga-17 (Kısmen, düşük).**
Atölye Arial yazı tipiyle açılıyor, düğmeleri ve üst şeridi koyu lacivert. Ekran: `06c/atolye-ru-390.png`. Gözlem doğru. Atölye ayrı bir ekip tarafından geliştirildiği için bu bir öneri olarak iletilmeli, hata sayılmamalı.

**05-volga-18 (Katılıyorum, düşük).**
"Цвета года" kutusunda `color:#8a949e` rengi 13 px yazıda kullanılmış. Beyaz zeminde kontrast yaklaşık 3:1. Okunabilirlik sınırı olan 4,5:1'in altında.

**05-volga-19 (Katılıyorum, düşük).**
Rusça ana sayfada "skip" ya da "Перейти к содержанию" bağlantısı yok.

**05-volga-20 (Kısmen, düşük).**
Doğru:
- Rusça ana sayfa HTML'i 273 KB.
- Blog sayfaları Commissioner yazı tipini yüklüyor ama başlık ve metinde kullanmıyor.

Ancak bu durum yalnız önizlemede var. Teslim dosyaları WordPress temasının yazı tipini kullanıyor. Hız açısından etkisi küçük.

**05-volga-21 (Kısmen, düşük).**
Bulgarca sayfa genel görseli (`site-gorsel/otel-logolu-islak-havlu-800.webp`) kullanıyor, Rusçanın ise kendine ait bir görseli var. Bu doğru. Ama bir hata değil, yerelleştirme fikri.

**05-volga-22 (Kısmen, düşük).**
Bulgunun ilk yarısı **yanlış**. `blog-diller/ru/02-chto-takoe-oshibori.html` dosyasındaki BlogPosting şemasında `"image"` alanı var (`blog-oshibori-yesil-cay.webp`).

İkinci yarısı doğru. 29 Rusça başlığın 7'sinde "| HijyenLab" eki yok. Bu başlıkların hepsi uzun başlıklar, ek muhtemelen uzunluk sınırına sığdırmak için düşürülmüş.

**05-volga-23 (Kısmen, düşük).**
"Hiç küçük harf yok" iddiası tam doğru değil. Ana sayfa ve bazı sayfaların meta açıklamasında küçük harfli "с вашето лого" geçiyor. Sayfa metninde ise hep büyük harf kullanılmış.

Müşteriye doğrudan hitap eden metinde büyük harfli "Вие/Ваш" Bulgarcada kabul gören bir saygı biçimi. Bunu hata saymıyoruz. Asıl iş, meta açıklamaları da sayfa metniyle aynı yazıma getirmek.

**05-volga-24 (Katılıyorum, düşük).**
390 px telefon ekranında sekme satırı 661 px genişliğinde, ekran ise 390 px. "За кафенета и ресторанти" yazısından sonra "За дъ…" kesik görünüyor. Düğme satırında da "Мостр…" kesik. Satırın kaydırılabildiğini belli eden bir işaret yok. Ekran: `06c/bg-home-m-sekme.png`

**05-volga-25 (Katılıyorum, düşük).**
"Запросить письменное предложение в WhatsApp →" metni sayfada geçiyor. Kurumsal alıcı yazılı teklifi e-postayla istemeyi tercih eder. Yanına e-posta adresini eklemek kolay ve yararlı bir değişiklik.

## Volga'nın atladığı bulgular

**06-carpathia-ek-01. Paylaşım görseli Türkçe dışındaki bütün dillerde İngilizce. Önem: orta.**
`hijyenlab-kurulum.zip` içindeki `veri/sayfalar.json` dosyasına baktık:
- 319 sayfa kaydının yalnız 11'inde (dil ana sayfaları) paylaşım görseli tanımlı.
- Bu 11 kayıttan 10'unda (de, fr, es, ru, ro, ar, el, bg, it, en) aynı İngilizce görsel kullanılıyor: `hijyenlab-paylasim-1200x630-en.jpg`.

Alman, Arap ya da Yunan bir otel müdürü bağlantıyı WhatsApp'ta veya LinkedIn'de paylaştığında İngilizce bir görsel çıkıyor.

Öneri: Önce en çok satış beklenen dillerde (de, ar, ru, en) her dil için 1200×630 boyutunda bir paylaşım görseli hazırlayın. Kalan diller için yazısız, yalnız ürün ve logo içeren ortak bir görsel kullanın.

**06-carpathia-ek-02. Bulgarca açılışta da Türkiye'ye odaklı metin ve "kamu kurumları" sekmesi. Önem: orta.**
Volga bu sorunu yalnız Rusçada yazmış. Bulgarca açılışta da "…избран от водещите хотели и институции в Турция." cümlesi ve "За държавни институции" sekmesi var. Ekran: `06c/bg-home-m-sekme.png`

Aynı kalıbı Almanca ("…dem die führenden Hotels und Institutionen der Türkei vertrauen"), Fransızca ("…choisi par les grands hôtels et institutions de Turquie") ve Arapça ("…أبرز الفنادق والمؤسسات في تركيا") ana sayfalarda da gördük. İngilizce ana sayfada bu cümle yok. Öneri: Yabancı dillerde cümleyi ihracat ve üretici vurgusuyla yeniden yazın. Kamu kurumları sekmesini "kurumlar ve şirketler" başlığıyla birleştirin.
