# Volga Interactive · HijyenLab Site Denetimi

**Firma tanıtımı:** Volga Interactive, Doğu Avrupa pazarına ve Kiril alfabeli dillere (Rusça, Bulgarca) yerelleştirmeye odaklanan bir web ajansıdır.

**Denetim tarihi:** 9 Aralık 2026
**Bakılan yerler:** Önizleme kopyası (wt-pages) ve WordPress'e kurulacak teslim dosyaları (calisma/teslim, hijyenlab-kurulum.zip içindeki sayfalar.json).
**Odak diller:** ru, bg (karşılaştırma için tr, en).
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/05-volga/`

Bakılan sayfalar (telefon 390 px ve masaüstü 1280 px):
- Ana sayfalar: `/ana-sayfa/ru/`, `/ana-sayfa/bg/`
- Ürün sayfaları: `/sayfa/ru/rulonnye-vlazhnye-polotenca/`, `/sayfa/ru/podogrevatel-vlazhnyh-polotenec/`, `/sayfa/bg/oshibori/`, `/sayfa/bg/mokri-karpichki-s-logo/`
- Bloglar: `/sayfa/ru/blog/` (liste), `/sayfa/ru/blog/chto-takoe-oshibori/`, `/sayfa/ru/blog/skolko-vlazhnyh-polotenec-nuzhno-restoranu-v-mesyac/`, `/sayfa/bg/blog/kakvo-e-oshibori/`, `/sayfa/bg/blog/mokri-karpi-s-logo-minimalna-porachka-tsena-srok/`, `/sayfa/bg/blog/plat-za-mokri-karpi-spunlace-gsm/`
- Form (ru ve bg ana sayfada doldurup gönderdik), tasarım atölyesi (`/cok-dil/?lang=ru`, `?lang=bg`)

---

## Genel puan: 7,6 / 10

Rusça ve Bulgarca sayfalar, çoğu çok dilli B2B sitesinden açıkça daha iyi: metinler makine çevirisi gibi okunmuyor. Tırnak işaretleri her dilin kendi kuralına uygun, ambalaj görselleri bile dile göre hazırlanmış. Puanı düşüren konular üç başlıkta toplanıyor: (1) "Oshibori" kelimesinin iki dilde de Latin ve Kiril harfle karışık yazılması, (2) blog sayfalarında Kiril yazının sitenin yazı tipiyle değil yedek yazı tipiyle görünmesi, (3) Rusya ve Bulgaristan'da insanların en çok kullandığı mesajlaşma kanallarının (Telegram, Viber) sitede olmaması. Bunlar düzeltilirse site bu pazarlarda 8,5'in üstüne çıkar.

## Güçlü yönler

1. **Ambalaj görselleri dile göre hazırlanmış.** Rusça ürün sayfasındaki paketin üstünde "Влажное полотенце" yazıyor (`sayfa-gorsel/ru-rulo-islak-havlu-paketi.webp`, ekran: `ru-rulon-m.png`). Yabancı alıcıya "bu ürün benim pazarım için yapılmış" duygusu verir.
2. **Rusça ana sayfanın kendine ait bir açılış fotoğrafı var** (`site-gorsel/ru-otel-logolu-islak-havlu-800.webp`, ekran: `ru-home-d.png`).
3. **Noktalama her dilin kendi kuralına uygun.** Rusçada «…» (42 kez), Bulgarcada „…" (48 kez) kullanılmış, düz tırnak hiç yok.
4. **Bulgarcaya özgü harf biçimleri çıkıyor.** Ana ve ürün sayfalarında `lang="bg"` ile Commissioner yazı tipi Bulgar okurun alışık olduğu harf biçimlerini (в, д, т) gösteriyor (ekran: `bg-home-m.png`).
5. **Bulgarca adresler resmî harf çevirisine uygun:** `naviti-mokri-karpi`, `tsena`, `sabitiya`. Rusça adresler de okunaklı.
6. **WhatsApp'a giden form mesajı ziyaretçinin dilinde.** Rusça: "Здравствуйте, перезвоните мне, пожалуйста.", Bulgarca: "Здравейте, можете ли да ми се обадите?" (ru ve bg'de doldurup gönderdik).
7. **Sayılar her yerde tutarlı:** 1 palet = 36 koli; rulo 14 400 adet (25×25'te 18 000). Ana sayfada, ürün sayfasında, blogda ve atölyede aynı.
8. **Yapılandırılmış veri iyi kurulmuş:** Ürün, SSS ve blog yazısı şemaları her sayfada var ve dili doğru işaretlenmiş (`inLanguage: "ru"/"bg"`).
9. **GA olay takibi ayrıntılı:** hl_whatsapp, hl_numune, hl_form, hl_atolye, hl_tekrar_siparis, hl_dil_secimi gibi olaylar ölçülüyor.
10. **Telefonda yana kayma yok:** Bakılan 20 ekranın hiçbirinde sayfa 390 px'i aşmıyor. Konsol hatası yok, kırık görsel yok.
11. **Rusça ve Bulgarca blog metinleri doğal ve uzman bir dille yazılmış.** Hesap tabloları, Japonca köken bilgisi ve "стейк-хаус" gibi sektör terimleri doğru kullanılmış.

---

## Departman toplantıları

### 1. Strateji ve marka konumlandırma
**Katılanlar:** Irina V. (strateji direktörü), Dimitar K. (Bulgaristan pazarı), Aleksey M. (Rusya pazarı)

**Tutanak:**
- Aleksey: Rusça sitede ziyaretçinin bütün yolları WhatsApp'a çıkıyor: form, numune isteme, "yazılı teklif" ve tekrar sipariş. Rusya'da WhatsApp'a erişim 2025'ten beri kısıtlanıyor, müşterinin bu kanala ulaşamama ihtimali gerçek. Telegram ya da en azından e-posta yolu belirgin olmalı.
- Dimitar: Bulgaristan'da işletmeler arasında en yaygın mesajlaşma uygulaması Viber. WhatsApp kalsın ama Bulgarcada yanına Viber eklensin.
- Irina: Rusça açılış metni "ведущие отели и учреждения Турции" diyor. Yabancı alıcı için "Türkiye'de" demek tek başına güven vermiyor; "ihracat" vurgusu öne çıkmalı. "Для государственных учреждений" (devlet kurumları) sekmesi de yabancı pazarda boşta kalıyor.
- Dimitar: Bulgarca açılış görseli genel otel fotoğrafı (`otel-logolu-islak-havlu-800.webp`), Rusçanın ise kendine ait bir görseli var. Karadeniz kıyısındaki bir otel fotoğrafı Bulgar alıcıya daha yakın gelir.
- **Anlaşılan:** Telegram ve Viber önerisi en üst önceliklerden biri. Form sade kalacak (bilinçli karar), yalnızca alternatif bir kanal eklenecek.
- **Ayrışma:** Aleksey "devlet kurumları" sekmesinin ru/bg'den tamamen kaldırılmasını istedi. Irina "kurumlar/şirketler" diye birleştirilmesini önerdi. Departman kararı: birleştirme önerisi.

**Departman kararı:** Bulgular 05-volga-03, 04, 15 ve 21.

### 2. UX/UI tasarım
**Katılanlar:** Olga S. (UI lideri), Petar N. (tipografi), Kirill D. (görsel tasarım)

**Tutanak:**
- Petar: Blog yazılarında Kiril harfler Blinker ile değil yedek yazı tipiyle (Helvetica/Arial) çiziliyor, çünkü Blinker'da Kiril harf yok. Commissioner sayfaya yükleniyor ama blog stilinde hiç kullanılmıyor. Başlık "Что такое oshibori?" iki farklı yazı tipiyle görünüyor: Latin kısmı Blinker, Kiril kısmı Arial (ekran: `ru-blog-osh-d.png`).
- Olga: Bulgarca blogda bu yüzden ana sayfadaki Bulgarca harf biçimleri de kayboluyor. Aynı sitede iki farklı "Bulgarca" görünüyor (`bg-home-m.png` ile `bg-blog-min-m.png` karşılaştırması).
- Kirill: Tasarım atölyesi koyu lacivert renkte ve sistem yazı tipiyle açılıyor, ana sitenin kobalt rengi ve yazı tipleri yok (ekran: `atolye-ru-390.png`). Atölyeyi ayrı bir ekip geliştiriyor; biz yalnız deneyim olarak not ediyoruz.
- **Anlaşılan:** Blog yazı tipi sorunu yüksek öncelikli.
- **Ayrışma:** Petar, Bulgarca harf biçimlerinin (italik görünümlü в, д) kurumsal metinde bazı okurlara "süslü" gelebileceğini söyledi. Dimitar (strateji) bunun Bulgaristan'da modern ve doğru kullanım olduğunu belirtti. Karar: bunlar korunsun, yalnızca bütün sayfalarda aynı olsun.

**Departman kararı:** Bulgular 05-volga-02 ve 17.

### 3. Mobil deneyim
**Katılanlar:** Nikolay R. (mobil UX), Elena T. (QA)

**Tutanak:**
- Elena: 390 px'te 20 ekrana baktık, hiçbirinde yana kayma yok. Form telefonda rahat dolduruluyor: alanlar otomatik doldurmayı tanıyor (`autocomplete=name/tel`).
- Nikolay: Ürün sayfasının başlığında otomatik heceleme var: "Рулонные влаж-ные полотенца с логотипом", "освежающее поло-тенце" (ekran: `ru-rulon-m.png`). Rusçada büyük başlıkta tire ile bölünmüş kelime ucuz görünür.
- Nikolay: Bulgarca açılıştaki sekme ve düğme satırları yana kayıyor; "За дъ…" ve "Мостр…" kesik görünüyor (`bg-home-m-part0.jpg`). Bilinçli bir kaydırma şeridi, ama kaydırılabileceğini gösteren bir işaret zayıf.
- **Anlaşılan:** Heceleme düşük öncelikli ama kolay bir düzeltme.
- **Ayrışma:** Elena kesik sekmeleri sorun saymadı (mobilde yaygın bir kalıp). Nikolay sağ kenara solan bir gölge önerdi. Karar: iyileştirme önerisi.

**Departman kararı:** Bulgular 05-volga-16 ve 24.

### 4. İçerik ve çok dilli metin
**Katılanlar:** Svetlana P. (Rusça baş editör), Mariya G. (Bulgarca baş editör), Anton L. (terminoloji)

**Tutanak:**
- Anton: "Oshibori" kelimesi iki dilde de karışık yazılmış. Rusça sayfalarda 132 kez Latin harfle (Oshibori/oshibori), 15 kez Kiril harfle (осибори/Осибори) geçiyor. Aynı ana sayfada üst satırda "oshibori", ürün kartında "Oshibori", bölüm başlığında "Для кого осибори?", alt bilgide "Осибори" yazıyor. Rusça Oshibori ürün sayfasının başlığı "Oshibori с логотипом", Google başlığı ise "Осибори с логотипом". Bulgarcada 142 Latin, 3 Kiril ("За кого е ошибори?"). `hijyenlab-seo-basliklar.txt` dosyasında Bulgarca açıklama "осибори" diyor, sayfanın kendisi "ошибори" diyor.
- Mariya: Bulgarcada ölçü birimleri Latin harfle yazılmış: "cm" (190 kez), "g/m²" (54 kez). Bulgarca yazım kuralı Kiril kısaltma ister: "см", "г/м²". Rusçada bu doğru yapılmış (см 191, г/м² 53).
- Mariya: `bg/blog/kakvo-e-oshibori` yazısında kelimenin cinsiyeti karışık: "Oshibori, поднесено…" (nötr) ama "…е индивидуално опакована" ve "Кой я използва?" (dişil). Aynı yazıda "стек ресторанти" geçiyor, doğrusu "стейк ресторанти". Rusçada "стейк-хаусу" doğru.
- Svetlana: Rusça açılıştaki "Здоровые, гигиеничные решения" Türkçe "Sağlıklı, hijyenik çözümler"in birebir çevirisi; Rusçada "sağlıklı çözüm" doğal durmuyor. "…производитель…, которого выбирают ведущие отели и учреждения Турции" cümlesi de ağır.
- Svetlana: Bütün metinlerde "Вы/Ваш" büyük harfle yazılmış (Rusçada 292, Bulgarcada 149 kez, küçük harf hiç yok). Tutarlı olması iyi.
- **Anlaşılan:** Oshibori yazımı en önemli içerik işi. Önerimiz: Rusçada ilk geçtiği yerde "осибори (oshibori)", sonra hep "осибори"; Bulgarcada "ошибори". Ürün adı olarak bir logo veya marka gibi Latin "Oshibori" kalacaksa bu yalnız ürün kartı başlığında olsun. Büyük/küçük harf kuralı (bilinçli karar) Kiril yazımda da aynen uygulanır.
- **Ayrışma:** "Вы" büyük harf konusunda Mariya, Bulgarca web metninde küçük harfin daha doğal olduğunu söyledi. Svetlana, Rusça B2B'de büyük harfin müşteriye saygı olarak kabul gördüğünü belirtti. Karar: Rusça kalsın, Bulgarcada küçük harf seçeneği düşük öncelikli öneri olarak yazılsın.

**Departman kararı:** Bulgular 05-volga-01, 12, 13, 14, 15 ve 23.

### 5. SEO
**Katılanlar:** Pavel Z. (teknik SEO), Yana B. (Yandex uzmanı), Georgi I. (içerik SEO)

**Tutanak:**
- Yana: Rusya'da aramaların çoğu Yandex'te yapılıyor. Teslim paketinde ve kurulum eklentisinde Yandex hiç geçmiyor (Yandex Webmaster kaydı, site haritası gönderimi yok). Talimatta yalnız Google Search Console var.
- Pavel: Ürün şemasında fiyat, değerlendirme ya da puan alanı yok (ör. `yeni-sayfalar/ru/hijyenlab-rulo-ru.html`). Google bu durumda Search Console'da ürün uyarısı verir ve zengin sonuç göstermez. Blog yazısı şemasında görsel alanı yok (`blog-diller/ru/02-chto-takoe-oshibori.html`).
- Georgi: Rusçada 28 Google başlığından 7'sinde "| HijyenLab" eki yok: oshibori, podacha-goryachih…, zakaz-cena-sroki, skolko…, material…, samolete…, kebabnoy. Bunlar karakter sınırı yüzünden kısaltılmış olabilir, ama marka eki tutarsız kalıyor.
- Georgi: Oshibori yazım karışıklığı arama tarafında da sorun. Rusça kullanıcı hem "осибори" hem "ошибори" arıyor, Latin "oshibori" ise çok az aranıyor. Başlık ve açıklamada Kiril yazım öne alınmalı.
- **Anlaşılan:** Hreflang, kanonik adres ve şema altyapısı sağlam. Yandex kaydı ve Kiril yazımlı anahtar kelimeler eklenmeli.
- **Ayrışma:** Pavel ürün şemasının tamamen kaldırılmasını önerdi (fiyat yayımlanmadığı için). Georgi, uyarıya rağmen ürün bilgisinin Google'a anlatılmasının faydalı olduğunu söyledi. Karar: şema kalsın, uyarılar bilerek kabul edilsin (düşük öncelik).

**Departman kararı:** Bulgular 05-volga-09, 10, 11 ve 22.

### 6. Performans ve teknik altyapı
**Katılanlar:** Sergey O. (performans), Vasil H. (ön yüz geliştirme)

**Tutanak:**
- Sergey: Ölçüm yerel sunucuda yapıldı: en büyük görselin yüklenmesi (LCP) 0,2–0,5 sn, konsol hatası yok, kırık bağlantı ya da görsel yok. Ana sayfanın HTML dosyası 267 KB, çünkü bütün stil sayfanın içine gömülü. Kabul edilebilir, ama sıkıştırma açık değilse telefonda hissedilir.
- Vasil: Blog sayfaları Commissioner stil dosyasını çağırıyor ama kullanmıyor. Boşa giden bir istek; asıl sorun ise tipografi (UX bulgusu 02).
- **Anlaşılan:** Ciddi bir performans sorunu yok.
- **Ayrışma:** yok.

**Departman kararı:** Bulgu 05-volga-20.

### 7. Erişilebilirlik
**Katılanlar:** Tatyana K. (WCAG denetçisi), Ivan S. (ekran okuyucu testi)

**Tutanak:**
- Tatyana: Bakılan sayfalarda alt metni eksik görsel yok. Form alanlarının etiketleri var. Klavyeyle gezerken odak çerçevesi görünüyor (`klavye-_ana-sayfa_ru_.png`).
- Tatyana: Ana sayfadaki Pantone yıl numaraları ve altındaki küçük not gri renkte (#8a949e, beyaz zeminde, 12–13 px). Kontrast 3,08:1, gereken 4,5:1.
- Ivan: "İçeriğe atla" bağlantısı yok. Klavye kullanıcısı her sayfada önce menüden geçmek zorunda.
- Ivan: Dil öneri şeridinde düğmeye `lang` ve `hreflang` verilmiş, ekran okuyucu "View in English" metnini doğru dilde okuyor. Bu iyi bir uygulama.
- **Ayrışma:** yok.

**Departman kararı:** Bulgular 05-volga-18 ve 19.

### 8. Dönüşüm ve analitik
**Katılanlar:** Maksim F. (CRO), Daria E. (analitik)

**Tutanak:**
- Maksim: Rusça ve Bulgarca formu doldurup gönderdik. WhatsApp, ziyaretçinin dilinde hazır mesajla açılıyor (`wa.me/905425699869?text=Здравствуйте…`). Form bilinçli olarak sade; buna dokunmuyoruz.
- Maksim: Dil öneri şeridi yalnızca tarayıcının ilk diline bakıyor. Telefonu İngilizce kullanan bir Bulgar ya da Rus ziyaretçi kendi dilindeki sayfaya gelse bile "This page is also available in English / View in English" şeridini görüyor (ekran: `ru-home-d.png`, `bg-home-m.png`; test tarayıcısının dili en-US). Doğu Avrupa'da telefonu İngilizce kullanmak yaygın; şerit ziyaretçiyi yerel sayfadan uzaklaştırıyor.
- Daria: "Нужно официальное предложение? Запросить письменное предложение в WhatsApp" satırında yazılı teklif yalnızca WhatsApp'tan isteniyor. Rus ve Bulgar satın almacılar teklifi (коммерческое предложение / оферта) genelde e-postayla, PDF olarak ister.
- Daria: GA olayları yeterli. Yalnız Rusya trafiğini ölçmek için Yandex Metrica eklenebilir. Bunu SEO bulgusu 10'la birlikte ele aldık.
- **Ayrışma:** Maksim dil şeridinin ru ve bg'de tamamen kapatılmasını önerdi. Daria, sayfa dili tarayıcı dilleri arasında herhangi bir sırada varsa şeridin hiç gösterilmemesini önerdi. Karar: Daria'nın önerisi (daha az müdahale).

**Departman kararı:** Bulgular 05-volga-03, 05 ve 25.

### 9. Sosyal medya ve paylaşım
**Katılanlar:** Alina R. (sosyal medya), Boris T. (paylaşım ve kart tasarımı)

**Tutanak:**
- Boris: Rusça ve Bulgarca ana sayfanın paylaşım görseli İngilizce görsel (`hijyenlab-paylasim-1200x630-en.jpg`, sayfalar.json'da ru ve bg için de bu dosya yazılı; ekran: `og-en.jpg`). Telegram'da ya da Viber'de paylaşıldığında Rus ve Bulgar kullanıcı İngilizce "Custom printed wet towels & Oshibori" yazısını görüyor.
- Boris: Rusça ve Bulgarca 28'er ürün ve blog sayfasında paylaşım görseli tanımlı değil. Eklenti bu sayfalara öne çıkan görsel de atamıyor. Paylaşımda görselin ne olacağı WordPress varsayılanına kalıyor; görselsiz kart ya da alakasız bir görsel çıkabilir.
- Alina: Sosyal bağlantılar yalnızca Instagram ve X. B2B satış için LinkedIn şirket sayfası yok. Rus pazarı için VK ya da Telegram kanalı, Bulgar pazarı için Facebook daha yaygın kanallar.
- **Ayrışma:** Alina VK'nın eklenmesini önerdi. Aleksey (strateji) içerik yükü nedeniyle önce yalnız Telegram'ın eklenmesini savundu. Karar: önce Telegram, VK isteğe bağlı.

**Departman kararı:** Bulgular 05-volga-06, 07 ve 08.

---

## Yönetimin birleştirdiği bulgular

| ID | Departman | Bulgu | Önem |
|---|---|---|---|
| 05-volga-01 | İçerik | "Oshibori" ru/bg'de Latin ve Kiril harfle karışık yazılmış | yüksek |
| 05-volga-02 | UX/UI | Blogda Kiril harfler yedek yazı tipiyle görünüyor | yüksek |
| 05-volga-03 | Strateji/Dönüşüm | Rusçada her yol WhatsApp'a çıkıyor, Telegram veya e-posta alternatifi zayıf | yüksek |
| 05-volga-04 | Strateji | Bulgarcada Viber yok | orta |
| 05-volga-05 | Dönüşüm | Dil şeridi yerel sayfada İngilizceye yönlendiriyor | orta |
| 05-volga-06 | Sosyal | ru/bg ana sayfa paylaşım görseli İngilizce | orta |
| 05-volga-07 | Sosyal | ru/bg ürün ve blog sayfalarında paylaşım görseli yok | orta |
| 05-volga-08 | Sosyal | LinkedIn ve bölgesel sosyal kanallar yok | orta |
| 05-volga-09 | SEO | Oshibori için Kiril anahtar kelime (осибори/ошибори) başlıklarda zayıf | orta |
| 05-volga-10 | SEO | Yandex Webmaster ve Metrica planı yok | orta |
| 05-volga-11 | SEO | Ürün şemasında fiyat/puan alanı yok | düşük |
| 05-volga-12 | İçerik | Bulgarcada "cm", "g/m²" Latin harfle | orta |
| 05-volga-13 | İçerik | Bulgarca oshibori yazısında kelimenin cinsiyeti karışık | orta |
| 05-volga-14 | İçerik | Bulgarca "стек ресторанти" yazım hatası | düşük |
| 05-volga-15 | İçerik/Strateji | Rusça açılış metni çeviri kokuyor ve Türkiye'ye odaklı | orta |
| 05-volga-16 | Mobil | Telefonda başlıklarda tireyle heceleme | düşük |
| 05-volga-17 | UX | Atölyenin görünümü ana siteden farklı | düşük |
| 05-volga-18 | Erişilebilirlik | Pantone yılları düşük kontrastlı | düşük |
| 05-volga-19 | Erişilebilirlik | "İçeriğe atla" bağlantısı yok | düşük |
| 05-volga-20 | Performans | Blogda kullanılmayan yazı tipi isteği; ana sayfa HTML'i 267 KB | düşük |
| 05-volga-21 | Strateji | Bulgarca açılış görseli yerelleştirilmemiş | düşük |
| 05-volga-22 | SEO | Blog yazısı şemasında görsel yok; Rusça başlıklarda marka eki tutarsız | düşük |
| 05-volga-23 | İçerik | Bulgarcada "Вие/Ваш" hep büyük harf | düşük |
| 05-volga-24 | Mobil | Bulgarca açılışta kaydırılan sekmeler kesik görünüyor | düşük |
| 05-volga-25 | Dönüşüm | Yazılı teklif yalnızca WhatsApp'tan isteniyor | düşük |

### Bulgu ayrıntıları

**05-volga-01 · "Oshibori" yazımı karışık (yüksek)**
- Kanıt: Rusça sayfalarda Latin "Oshibori/oshibori" 132 kez, Kiril "осибори/Осибори" 15 kez geçiyor. `/ana-sayfa/ru/` üst satırında "…влажные салфетки, oshibori", kartta "Oshibori", bölüm başlığında "Для кого осибори?", alt bilgide "Осибори" yazıyor (`ru-home-d-part0.jpg`, `ru-home-m-part6.jpg`). `/ru/oshibori/` sayfa başlığı "Oshibori с логотипом", Google başlığı "Осибори с логотипом". Bulgarcada 142 Latin, 3 Kiril ("За кого е ошибори?", `bg-home-m-part1.jpg`). `hijyenlab-seo-basliklar.txt`'de BG açıklaması "осибори", sayfada "ошибори".
- Öneri: Rusçada metin içinde "осибори" kullanın, ilk geçtiği yerde parantezle "(oshibori)" ekleyin. Bulgarcada "ошибори" kullanın. Büyük/küçük harf kuralı (bilinçli karar) aynen geçerli. `seo-basliklar.txt` dosyası da sayfayla eşitlenmeli.

**05-volga-02 · Blogda Kiril yazı tipi (yüksek)**
- Kanıt: Blog stilinde `font-family:Blinker,Helvetica,Arial` yazıyor. Blinker'da Kiril harf olmadığı için Kiril metin Arial/Helvetica ile çiziliyor. "Что такое oshibori?" başlığında iki yazı tipi yan yana duruyor (`ru-blog-osh-d.png`). Bulgarca blogda ana sayfadaki Bulgarca harf biçimleri kayboluyor (`bg-blog-min-m.png` ile `bg-home-m.png` karşılaştırması). Commissioner sayfaya yükleniyor ama blogda kullanılmıyor. Teslim blog dosyaları `font-family:inherit` kullanıyor, yani WordPress temasının yazı tipine bağlı. Tema Blinker kullanıyorsa canlıda da aynı sorun çıkar.
- Öneri: ru, bg ve el blog sayfalarında yazı tipi sırası ürün sayfalarındaki gibi "Commissioner, Blinker, …" olsun.

**05-volga-03 · Rusçada WhatsApp'a bağımlılık (yüksek)**
- Kanıt: `/ana-sayfa/ru/` sayfasında açılış düğmesi "Написать WhatsApp", numune "Запросить в WhatsApp", "Запросить письменное предложение в WhatsApp", form gönderimi `wa.me/905425699869` adresine gidiyor. Sosyal bağlantılarda ve alt bilgide Telegram yok.
- Öneri: Form ve akış aynı kalsın. Rusça sayfada WhatsApp düğmesinin yanına bir Telegram düğmesi (t.me) ekleyin, e-posta düğmesini de eşit ağırlıkta tutun.

**05-volga-04 · Bulgarcada Viber yok (orta)**
- Kanıt: `/ana-sayfa/bg/` ve teslim `hijyenlab-ana-sayfa-bg.html` dosyasında "viber" hiç geçmiyor.
- Öneri: Bulgarca iletişim kutusuna `viber://chat?number=…` bağlantısıyla bir Viber düğmesi ekleyin.

**05-volga-05 · Dil öneri şeridi (orta)**
- Kanıt: Şerit kodu yalnızca `navigator.languages` listesindeki ilk dili alıyor (`if(!o||o===su)return;`). Tarayıcı dili en-US iken ru ve bg ana sayfada "This page is also available in English · View in English" çıkıyor (`ru-home-d.png`, `bg-home-m.png`).
- Öneri: Sayfanın dili tarayıcı dilleri arasında herhangi bir sırada varsa şeridi göstermeyin.

**05-volga-06 · Paylaşım görseli İngilizce (orta)**
- Kanıt: `sayfalar.json` dosyasında `/ru/` ve `/bg/` için `paylasim: hijyenlab-paylasim-1200x630-en.jpg`. Görselin üstünde "Custom printed wet towels & Oshibori · Free samples · Design in 2 hours" yazıyor (`og-en.jpg`).
- Öneri: Rusça ("Влажные полотенца и осибори с Вашим логотипом") ve Bulgarca birer 1200×630 görsel hazırlayın.

**05-volga-07 · Ürün ve blog sayfalarında paylaşım görseli yok (orta)**
- Kanıt: `sayfalar.json` dosyasında ru ve bg için 28'er kayıtta `paylasim` alanı boş. Eklentide öne çıkan görsel atayan kod yok (`set_post_thumbnail` geçmiyor).
- Öneri: Ürün sayfalarında o dilin ambalaj görselini, bloglarda yazının ilk görselini paylaşım görseli yapın.

**05-volga-08 · Sosyal kanallar (orta)**
- Kanıt: Teslim `hijyenlab-ana-sayfa-ru.html` dosyasında yalnız `instagram.com/hijyenlab/` ve `x.com/hijyenlab` var. LinkedIn yok (`ru-home-m-part6.jpg`).
- Öneri: Bir LinkedIn şirket sayfası açıp bağlantısını ekleyin. Rus pazarı için önce Telegram kanalı açın; VK isteğe bağlı.

**05-volga-09 · Kiril anahtar kelime (orta)**
- Kanıt: Bulgarca Google başlıkları "Oshibori с лого · …", "Какво е Oshibori?…", "Блог · Мокри кърпи, Oshibori…". Rusça blog listesinin başlığı "…Гид по влажным полотенцам и Oshibori".
- Öneri: Başlık ve açıklamalarda Kiril yazımı öne alın ("ошибори", "осибори"), Latin yazımı parantez içinde bırakın.

**05-volga-10 · Yandex (orta)**
- Kanıt: Teslim klasöründe ve eklentide "yandex" hiç geçmiyor. WEBMASTER_TALIMATI.txt'de yalnızca Search Console adımı var (4.3).
- Öneri: Yandex Webmaster'a siteyi ekleyin ve `sitemap_index.xml` gönderin. İsterseniz Rusça trafik için Yandex Metrica da ekleyin; o zaman çerez şeridine de yazılmalı.

**05-volga-11 · Ürün şeması (düşük)**
- Kanıt: `yeni-sayfalar/ru/hijyenlab-rulo-ru.html` dosyasındaki Product şemasında `offers`, `review` ya da `aggregateRating` alanı yok.
- Öneri: Fiyat yayımlanmayacaksa Search Console'daki ürün uyarılarını bilerek kabul edin. Ya da en azından gerçek müşteri yorumları toplandığında puan ekleyin.

**05-volga-12 · Bulgarcada birim kısaltmaları (orta)**
- Kanıt: Bulgarca sayfalarda "cm" 190 kez, "g/m²" 54 kez geçiyor. Örnek: `/bg/blog/kakvo-e-oshibori/` "Размер: 22,5×24,5 cm". Rusçada doğru: "см", "г/м²".
- Öneri: Bulgarcada "см", "г/м²", "бр." kullanın. Yalnız "spunlace", "nonwoven" gibi teknik terimler Latin kalabilir.

**05-volga-13 · Bulgarcada cinsiyet uyumu (orta)**
- Kanıt: `/bg/blog/kakvo-e-oshibori/` yazısında "Oshibori, поднесено на госта…" ve "индивидуално опакованото oshibori" (nötr), "Oshibori на HijyenLab … е индивидуално опакована" ve "Кой я използва?" (dişil).
- Öneri: Kelimeyi nötr kabul edip ("ошибори" → то) bütün Bulgarca metinlerde aynı cinsiyetle kullanın.

**05-volga-14 · "стек ресторанти" (düşük)**
- Kanıt: `/bg/blog/kakvo-e-oshibori/` yazısında "особено в стек ресторанти".
- Öneri: "стейк ресторанти" (ya da "стейкхаус") yazın.

**05-volga-15 · Rusça açılış metni (orta)**
- Kanıt: `/ana-sayfa/ru/` açılışında "Здоровые, гигиеничные решения. Производитель влажных полотенец и влажных салфеток с логотипом, которого выбирают ведущие отели и учреждения Турции." ve sekme "Для государственных учреждений" (`ru-home-d.png`).
- Öneri: Örnek metin: "Гигиена и забота о гостях. Мы производим влажные полотенца и салфетки с логотипом для ведущих отелей Турции и экспортируем их по всему миру." Sekmeyi "Для учреждений и компаний" diye birleştirin.

**05-volga-16 · Başlıkta heceleme (düşük)**
- Kanıt: `/ru/rulonnye-vlazhnye-polotenca/` telefonda "Рулонные влаж-ные полотенца с логотипом", "Рулонное освежающее поло-тенце" (`ru-rulon-m.png`). Sebep: `.hl-yeni h1,h2,h3{hyphens:auto}`.
- Öneri: h1 ve h2'de hecelemeyi kapatın (`hyphens:manual`). Gerekirse yazı boyutunu biraz küçültün.

**05-volga-17 · Atölyenin görünümü (düşük, deneyim notu)**
- Kanıt: `/cok-dil/?lang=ru` koyu lacivert renkte ve sistem yazı tipiyle açılıyor, ana sitenin kobalt rengi ve Commissioner yazı tipi yok (`atolye-ru-390.png`).
- Öneri: Atölye ekibine renk ve yazı tipi eşitlemesini iletin.

**05-volga-18 · Pantone yılları kontrastı (düşük)**
- Kanıt: `/ana-sayfa/ru/` "Цвета года" kutusunda 2021–2027 yazıları ve alt not #8a949e renkte, beyaz zeminde. Kontrast 3,08:1 (`ru-home-d-part3.jpg`).
- Öneri: Rengi en az #6b7580'e koyulaştırın (4,5:1).

**05-volga-19 · İçeriğe atla bağlantısı (düşük)**
- Kanıt: ru ana sayfa, bg oshibori ve ru blog sayfasında "içeriğe atla" bağlantısı yok (klavye testi, `klavye-_ana-sayfa_ru_.png`).
- Öneri: Sayfanın en başına "Перейти к содержанию" / "Към съдържанието" bağlantısı koyun; yalnız klavyeyle odaklanınca görünsün.

**05-volga-20 · Küçük performans notları (düşük)**
- Kanıt: Blog sayfaları Commissioner stil dosyasını çağırıyor ama kullanmıyor. `/ana-sayfa/ru/` HTML'i 267 KB.
- Öneri: Bulgu 02 düzeltilince istek boşa gitmez. Sunucuda sıkıştırmanın (gzip/brotli) açık olduğunu kontrol edin.

**05-volga-21 · Bulgarca açılış görseli (düşük)**
- Kanıt: `/ana-sayfa/bg/` `site-gorsel/otel-logolu-islak-havlu-800.webp` (genel görsel) kullanıyor, Rusça ise `ru-otel-logolu-islak-havlu-800.webp` (`bg-home-m.png`).
- Öneri: Bulgarca için Karadeniz kıyısından bir otel görseli kullanın.

**05-volga-22 · Blog şeması ve başlık eki (düşük)**
- Kanıt: `blog-diller/ru/02-chto-takoe-oshibori.html` dosyasındaki BlogPosting şemasında `image` yok. Rusçada 7 başlıkta "| HijyenLab" eki eksik (ör. "Осибори с логотипом: горячие полотенца из 100% хлопка").
- Öneri: Şemaya yazının ilk görselini ekleyin. Başlığı kısaltarak marka ekini her sayfada tutun.

**05-volga-23 · Bulgarcada büyük harf "Вие" (düşük, ayrışmalı)**
- Kanıt: Bulgarca sayfalarda "Ваш/Вашето/Вие" 149 kez büyük harfle yazılmış, küçük harf hiç yok ("Навити мокри кърпи с Вашето лого").
- Öneri: Bulgarca web metninde küçük harf daha doğal okunur. Rusça olduğu gibi kalabilir.

**05-volga-24 · Kesik sekmeler (düşük)**
- Kanıt: `/ana-sayfa/bg/` telefonda sekme satırında "За дъ…", düğme satırında "Мостр…" kesik görünüyor (`bg-home-m-part0.jpg`).
- Öneri: Sağ kenara solan bir gölge ekleyerek satırın kaydırılabildiğini belli edin.

**05-volga-25 · Yazılı teklif (düşük)**
- Kanıt: `/ana-sayfa/ru/` iletişim bölümünde "Нужно официальное предложение? Запросить письменное предложение в WhatsApp" yazıyor (`ru-home-d-part4.jpg`).
- Öneri: Yanına "или по e-mail: info@hijyenlab.com" ekleyin; Bulgarcada da aynısını yapın.

---

## Öncelik sırasına göre yapılacaklar

1. **Oshibori yazımını düzeltin** (01, 09): Rusçada "осибори", Bulgarcada "ошибори"; Google başlıkları ve `seo-basliklar.txt` dahil.
2. **Blog yazı tipini düzeltin** (02): ru, bg ve el blog sayfalarında Commissioner'ı öne alın.
3. **Rusçaya Telegram, Bulgarcaya Viber ekleyin** (03, 04, 25); yazılı teklif için e-posta yolunu görünür yapın.
4. **Dil öneri şeridini düzeltin** (05): sayfa dili tarayıcının dilleri arasında varsa şerit gösterilmesin.
5. **Kiril paylaşım görselleri hazırlayın; ürün ve blog sayfalarına paylaşım görseli atayın** (06, 07).
6. **Bulgarca dil düzeltmeleri** (12, 13, 14): birimleri Kiril yazın, cinsiyeti eşitleyin, "стейк" düzeltmesi.
7. **Rusça açılış metnini yenileyin, kurum sekmelerini birleştirin** (15).
8. **Yandex Webmaster kaydı yapın** (10).
9. **LinkedIn ve Telegram kanalı açın** (08).
10. Küçük işler: başlıkta heceleme (16), kontrast (18), içeriğe atla bağlantısı (19), blog şeması ve başlık eki (22), Bulgarca açılış görseli (21), kaydırma gölgesi (24), Bulgarcada küçük harf "вие" (23), atölye görünümü (17), ürün şeması (11), sıkıştırma kontrolü (20).
