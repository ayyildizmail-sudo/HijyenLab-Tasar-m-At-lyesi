# Volga Interactive · 5. tur denetim (18 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/volga/` (aşağıda kısaca `ss/volga/`).
Bakılan yerler: önizleme sitesinin yerel kopyası (ru ve bg: 29'ar sayfa), teslim paketi `teslim/HijyenLab_Webmaster_Paketi.zip` (içindeki `hijyenlab-kurulum.zip` → `veri/sayfalar.json`, `veri/html/`, `veri/gorseller/`), `WEBMASTER_TALIMATI.txt`. Genişlikler: 360 ve 390 px (telefon), 820 px (tablet), 1280 px (masaüstü). Hiçbir site, kaynak ya da teslim dosyası değiştirilmedi.

## Kimiz

- Doğu Avrupa pazarına ve Kiril alfabeli dillere (Rusça, Bulgarca) odaklanan web ajansı.
- Baktığımız şey: Rus ve Bulgar satın almacı siteyi kendi dilinde, kendi yazı alışkanlığıyla okuyabiliyor mu; kendi kullandığı kanaldan HijyenLab'a ulaşabiliyor mu; link Telegram/Viber/WhatsApp'ta paylaşılınca düzgün görünüyor mu.

## O gün ne demiştik

- **9 Aralık (2. tur), puan 7,6 / 10.** 25 bulgu yazmıştık. Puanı en çok düşürenler:
  - "Oshibori" kelimesi Rusça ve Bulgarcada Latin ve Kiril harfle karışık (01, yüksek).
  - Blog yazılarında Kiril harfler sitenin yazı tipiyle değil, yedek yazı tipiyle (Arial/Helvetica) çiziliyor (02, yüksek).
  - Rusçada her yol WhatsApp'a çıkıyor; Telegram ya da eşit ağırlıkta e-posta yok (03, yüksek).
- Diğer önemli bulgular: Bulgarcada Viber yok (04), dil şeridi yerel sayfada İngilizceye çağırıyor (05), Rusça/Bulgarca paylaşım kartı İngilizce (06) ve ürün/blog sayfalarında paylaşım görseli yok (07), LinkedIn yok (08), Bulgarcada Latin "cm", "g/m²" (12), Bulgarca oshibori yazısında cinsiyet karışık (13), "стек ресторанти" (14), Rusça açılış metni çeviri kokuyor (15), başlıklarda tireyle heceleme (16).
- **12 Aralık (4. tur, uzmanlık masaları):** Volga olarak ayrı puan vermedik. Masaların bizi ilgilendiren notları: Kiril/Yunan için Commissioner yazı tipi "iyi karar" (Tasarım masası); Rusçada "оптом" (toptan) kelimesi 0 (SEO masası); "осибори/oshibori" karışık (SEO masası); Rusçada "свёрнутые" yerine "рулонные" denmeli (İçerik masası); Rusçada büyük harfli "Вы/Ваш" (İçerik masası).

## Bugün ne gördük (eski bulgu tablosu)

| # | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | "Oshibori" Latin/Kiril karışık | **Kısmen** | Başlıklarda yeni bir kalıp var: "Осибори (oshibori) с логотипом" (`/sayfa/ru/oshibori/` H1 ve Google başlığı), "Ошибори (oshibori) с лого" (`/sayfa/bg/oshibori/`), blog H1'leri de öyle. Ama metnin geri kalanında Latin yazım baskın: görünen metinde parantez dışı Latin "oshibori" ru'da 165, bg'de 166 kez; Kiril yalnız 28'er kez ve hepsi bu parantezli kalıpta. Aynı sayfada iki ad: ru ana sayfa H1 "…салфеток и oshibori с логотипом", açılır menüde "Oshibori", alt menüde "Осибори (oshibori)" (`ss/volga/ru-menu-acik-390.png`). Ürün sayfasındaki WhatsApp hazır mesajı "Oshibori с логотипом". Kullanıcı tarafında bu konu "ana dili konuşan okur" kararına bağlanmış görünüyor; yine de bir sayfada tek yazım seçilmeli. |
| 02 | Blogda Kiril harfler yedek yazı tipiyle | **Duruyor** | Önizleme blog stili: `font:18px/1.65 Blinker,HLYedek,Helvetica,Arial`. `HLYedek` yalnız Latin aralığını kapsıyor (`unicode-range:U+0000-024F…`). Tarayıcının gerçekte kullandığı yazı tipi (CDP ölçümü): `/sayfa/ru/blog/chto-takoe-oshibori/` H1 → Blinker 14 harf + **Liberation Sans 45 harf**; paragraf → Liberation Sans 220 harf. `/sayfa/bg/blog/kakvo-e-oshibori/` aynı. Ana sayfa ve ürün sayfalarında ise hepsi Commissioner. Teslim paketinde de aynı: `veri/gorseller/hijyenlab-site/hl-blog-11…15-*.css` (ru/bg blogların kullandığı `hl-blog-13-499296d8.css` dahil) yine `Blinker,HLYedek,Helvetica,Arial`; Commissioner listede yok. Yani canlıda da aynı olacak. Ekran: `ss/volga/bg-blog-osh-390.png` (Bulgarca başlıkta "(oshibori)" farklı yazı tipiyle, Bulgarca harf biçimleri yok), `ss/volga/ru-blog-osh-390.png`. |
| 03 | Rusçada her yol WhatsApp'a çıkıyor | **Kısmen** | E-posta artık eşit ağırlıkta: ilk ekranda WhatsApp'ın yanında "Эл. почта info@hijyenlab.com" kutusu, alttaki sabit şeritte "WhatsApp / Эл. почта" (390 ve 360 px'te iki düğme de 50 px yüksek). Telegram hâlâ yok (`t.me` 0). WhatsApp'ın Rusya'da kısıtlanma riski e-postayla büyük ölçüde karşılandı. |
| 04 | Bulgarcada Viber yok | **Duruyor** | ru/bg 58 sayfada `viber` 0. Düşük öncelik; WhatsApp + telefon kullanıcının seçtiği birinci kanal. |
| 05 | Dil şeridi yerel sayfada İngilizceye çağırıyor | **Düzeldi** | Tarayıcı dilleri `en-US, en, ru` iken `/ana-sayfa/ru/` sayfasında şerit çıkmıyor; yalnız `en-US, en` iken çıkıyor (çerez kabulünden sonra ölçüldü, `ss/volga/ru-dilserit-3.png`, `ru-dilserit-2.png`). |
| 06 | ru/bg ana sayfa paylaşım kartı İngilizce | **Düzeldi** | `sayfalar.json`: `/ru/` → `hijyenlab-paylasim-1200x630-ru.jpg`, `/bg/` → `…-bg.jpg`. Kart Rusça: "Влажные полотенца с логотипом и oshibori", paket üstünde "Влажное полотенце" (`ss/volga/og-ru-bg.jpg`). |
| 07 | ru/bg ürün ve blog sayfalarında paylaşım görseli yok | **Düzeldi** | `sayfalar.json`: ru 29/29, bg 29/29 sayfada `paylasim` dolu, dil başına 28 farklı kart. Oshibori ürün kartı "Осибори (oshibori) с логотипом", Bulgarca blog kartı "Какво е ошибори (oshibori)?" Bulgarca harf biçimleriyle (`ss/volga/og-ru-bg.jpg`). |
| 08 | LinkedIn ve bölgesel sosyal kanallar yok | **Kısmen** | Sitede hâlâ LinkedIn, Telegram kanalı, VK yok (ru ana sayfada `linkedin.com` 0). Ama talimatta plan var: "LinkedIn şirket sayfası … açılınca adreslerini bize iletin; alt bilgiye … ekleyelim" (`WEBMASTER_TALIMATI.txt`, "İsteğe bağlı" bölümü); KARARLAR'da LinkedIn ölçümü yayından sonraki ilk ayda. |
| 09 | Kiril anahtar kelime başlıklarda zayıf | **Kısmen** | Oshibori ürün ve blog başlıklarına Kiril yazım girdi ("Осибори (oshibori)…", "Ошибори (oshibori)…"). Ama `sayfalar.json` ru başlık+açıklamalarında Latin 12, Kiril 3; bg'de Latin 11, Kiril 2. Ör. `/ru/blog/` başlığı "Блог · Гид по влажным полотенцам и oshibori"; bg Oshibori açıklaması "Oshibori от 100% памук…". |
| 10 | Yandex Webmaster/Metrica planı yok | **Kısmen** | `WEBMASTER_TALIMATI.txt` "İsteğe bağlı" bölümünde "Yandex Web Yöneticisi'ne site haritası" maddesi eklendi. Metrica yok (bilerek eklenmemesi de makul). |
| 11 | Ürün şemasında fiyat/puan alanı yok | **Düzeldi (bilerek kabul)** | Önerdiğimiz gibi: talimat 4.6 "ürün sayfaları için 'geçersiz öğe' (offers eksik) görünebilir … BEKLENEN bir durumdur; düzeltmeye çalışmayın." |
| 12 | Bulgarcada "cm", "g/m²" Latin | **Düzeldi** | bg görünen metinde Latin "cm" 0, "см" 262; "г/м²" 63. Yalnız iki sayfanın Google başlığında/şemasında "g/m²" kaldı (yeni bulgu 6). |
| 13 | Bulgarca oshibori yazısında cinsiyet karışık | **Duruyor** | `/sayfa/bg/blog/kakvo-e-oshibori/` metninde ve SSS şemasında hâlâ "Oshibori на HijyenLab е за еднократна употреба и е индивидуално опакована" (dişil) ve "Кой я използва?" (dişil); başka yerde nötr kullanım. |
| 14 | "стек ресторанти" | **Duruyor (yayıldı)** | Artık 2 sayfada: `/sayfa/bg/blog/kakvo-e-oshibori/` "особено в стек ресторанти" ve `/sayfa/bg/oshibori/` "в японски, азиатски, стек и рибни ресторанти". Doğrusu "стейк". |
| 15 | Rusça açılış metni çeviri kokuyor, Türkiye odaklı | **Kısmen** | "Здоровые, гигиеничные решения" 0; Türkiye vurgusu açılıştan çıktı (ru metinde "Турции" yalnız gizlilik ve kolonya bloğunda). Yeni H1 doğal: "Производитель влажных полотенец, салфеток и oshibori с логотипом". Ama sekmede hâlâ "Для государственных учреждений" (bg: "За държавни институции") duruyor. |
| 16 | Başlıklarda tireyle heceleme | **Düzeldi** | `/sayfa/ru/rulonnye-vlazhnye-polotenca/`, `/sayfa/ru/oshibori/`, `/sayfa/bg/mokri-karpichki-s-logo/`: 30 başlığın 30'unda `hyphens: manual`; ana sayfalarda `auto` olan başlık 0. |
| 17 | Atölyenin görünümü ana siteden farklı | **Kapsam dışı (atölye içi)** | Atölyenin içi başka ekibin işi. Ana siteden görünen kutu artık sitenin renginde ve dilinde: "Открыть Дизайн-студию · Ваша упаковка за три шага", bağlantı `/cok-dil/yd/?lang=ru&geri=…/ana-sayfa/ru/` (`ss/volga/ru-atolye-kutu-390.png`). |
| 18 | Pantone yılları düşük kontrast | **Düzeldi** | `.yr-m b` rengi artık `rgb(95,107,118)` (#5f6b76), beyaz zeminde yaklaşık 5,4:1 (gereken 4,5:1). |
| 19 | "İçeriğe atla" bağlantısı yok | **Düzeldi** | ru: "Перейти к содержимому", bg: "Към съдържанието" (ana, ürün ve blog sayfalarında `a.hl-atla`). |
| 20 | Blogda boşa yazı tipi isteği, ana sayfa 267 KB | **Düzeldi** | ru ana sayfa HTML 168 KB, bg 169 KB. Commissioner yerelden ve yalnız Kiril harf varsa iniyor (unicode-range). |
| 21 | Bulgarca açılış görseli yerelleştirilmemiş | **Duruyor** | ru'nun kendi görseli var (`ru-vlazhnoe-polotentse-dlya-otelya-s-logotipom-800.webp`), bg hâlâ genel `otel-logolu-islak-havlu-800.webp` (`ss/volga/bg-home-1280.png`). Düşük; mevcut görseller kararı nedeniyle yeni çekim istemiyoruz, yalnız not. |
| 22 | Blog şemasında görsel yok; ru başlıklarda marka eki tutarsız | **Kısmen** | Teslim blog şemasında artık `image` var (`blog-diller/ru/02-chto-takoe-oshibori.html`: `…/japonyada-yesil-cayla-oshibori.webp`). ru'da 7 Google başlığında "| HijyenLab" hâlâ yok (ör. "Осибори (oshibori) с логотипом: горячие полотенца из 100% хлопка"); bg'de 1. |
| 23 | Bulgarcada hep büyük harf "Вие/Ваш" | **Düzeldi** | 16.12 kaydı ("RU/BG hitap"). bg görünen metinde büyük "Ваш…" yalnız cümle başında (2 yer); "вашето лого" küçük. Rusçada da küçük harfe geçilmiş. Tek istisna WhatsApp hazır mesajı (yeni bulgu 2). |
| 24 | Bulgarca açılışta kaydırılan sekmeler kesik | **Düzeldi** | 390 ve 360 px'te kesik sekme satırı yok; sekme adı görselin üstünde tek etiket ("За хотели"). Yana kayma yok (scrollWidth = 360/390). `ss/volga/bg-home-390-ilk.png` |
| 25 | Yazılı teklif yalnız WhatsApp'tan | **Düzeldi** | ru iletişim metni: "Отправьте нам свой логотип в WhatsApp или по электронной почте…", düğme "Отправить по почте"; bg "Изпратете по имейл". |

Özet: 25 eski bulgudan 12'si düzeldi, 7'si kısmen, 5'i duruyor, 1'i kapsam dışı. Hiçbiri kötüleşmedi; yalnız "стек" bir sayfaya daha yayılmış.

## Yeni bulgular

1. **Rusça ve Bulgarcada telefon numarası yalnız sayfanın en altında (orta)**
   - Sayfa: `/ana-sayfa/ru/`, `/ana-sayfa/bg/` ve ru/bg ürün sayfaları.
   - Kanıt: ru ana sayfada `tel:` bağlantısı 1 tane, alt bilgide, sayfanın yaklaşık 8.200. pikselinde (bg 8.248). Açılır menüde telefon yok (menü: "Узнать цену", ürünler, blog, diller, WhatsApp, e-posta; `ss/volga/ru-menu-acik-390.png`). Alt sabit şerit yalnız "WhatsApp / Эл. почта". `/sayfa/ru/rulonnye-vlazhnye-polotenca/`, `/sayfa/ru/oshibori/`, `/sayfa/bg/mokri-karpichki-s-logo/` sayfalarında `tel:` 0. Karşılaştırma: Türkçe ana sayfada 7 telefon bağlantısı ve ilk ekranda "Arayın" düğmesi var.
   - Neden önemli: Kullanıcının kararı "WhatsApp ve telefon birinci iletişim kanalı"; KARARLAR'da "6 menüde Fiyat alın (+ yabancı dillerde telefon)" yazıyor. Rus alıcı WhatsApp'a ulaşamazsa ikinci hızlı yol telefon.
   - Öneri: ru/bg menüsüne ve iletişim kutusuna kobalt "Позвонить / Обадете се: +90 542 569 98 69" bağlantısı. İlk ekranı kalabalıklaştırmamak için menü + iletişim bölümü yeterli.

2. **Bulgarca WhatsApp hazır mesajı müşterinin ağzından "Вашето лого" diyor (orta)**
   - Sayfa: `/sayfa/bg/naviti-mokri-karpi/`, `/sayfa/bg/sganati-mokri-karpi/`, `/sayfa/bg/mokri-karpichki-s-logo/` (bg ürün sayfalarındaki WhatsApp düğmesi).
   - Kanıt: hazır mesaj "Здравейте, моля за ценова оферта: Мокри кърпички с Вашето лого" (aynısı "Навити мокри кърпи с Вашето лого", "Сгънати мокри кърпи с Вашето лого"). Mesajı müşteri HijyenLab'a gönderiyor; "sizin logonuzla" HijyenLab'ın logosu gibi okunuyor. Ayrıca 16.12'de küçük harfe çekilen hitap burada büyük kalmış. Rusçada doğru: "Здравствуйте, хочу узнать цену: Влажные салфетки с логотипом".
   - Öneri: bg mesajlarında "с лого" ya da "с моето лого" deyin (ör. "моля за ценова оферта: мокри кърпички с лого").

3. **Rusçada rulo ürünün adı üç farklı (orta)**
   - Sayfa: `/sayfa/ru/rulonnye-vlazhnye-polotenca/`, `/ana-sayfa/ru/`.
   - Kanıt: H1 ve menü "Свёрнутые влажные полотенца" (ru sayfalarında "Свёрнут…" 158 kez), WhatsApp hazır mesajı "Рулонные влажные полотенца с логотипом", adres `rulonnye-…`. 12 Aralık İçerik masası "рулонные" önermişti; "свёрнутые" Rusçada "katlanmış/dürülmüş" diye de okunur ve "Сложенные" (katlı) ürünle karışabilir.
   - Öneri: tek ad seçin; adresle ve arama alışkanlığıyla uyumlu olan "рулонные".

4. **Bir sayfada iki "oshibori" adı (düşük)**
   - Kanıt: ru ana sayfa açılır menüde "Oshibori", alt menüde ve ürün sayfası H1'inde "Осибори (oshibori)" (`ss/volga/ru-menu-acik-390.png`); bg'de "Oshibori" / "Ошибори (oshibori)". Atölye kutusundaki görselde ise "Осибори" yazıyor (`ss/volga/ru-atolye-kutu-390.png`).
   - Öneri: menü bağlantısı da ürün sayfasının başlığıyla aynı olsun ("Осибори (oshibori)" / "Ошибори (oshibori)").

5. **Rusça blog açıklamasında "oshibori (oshibori)" tekrarı (düşük)**
   - Kanıt: teslim `sayfalar.json` ve önizleme `/sayfa/ru/blog/chto-takoe-oshibori/` meta açıklaması: "Что такое oshibori (oshibori), чем оно отличается…". Ürün sayfası şemasında da "Oshibori (oshibori) из 100% хлопка". Otomatik değiştirme kalıntısı; Google sonucunda görünür.
   - Öneri: "Что такое осибори (oshibori), …".

6. **Bulgarca başlıklarda "g/m²" Latin kalmış (düşük)**
   - Kanıt: `/sayfa/bg/blog/plat-za-mokri-karpi-spunlace-gsm/` ve `/sayfa/bg/blog/` Google başlığı ve SSS şeması "…nonwoven, spunlace и g/m²?", "Какво означава g/m²?"; sayfa gövdesinde ise "г/м²".
   - Öneri: başlık ve şemada da "г/м²".

7. **Rakamlarda bölünmez boşluk eksik (düşük)**
   - Kanıt: ru ana sayfa görünen metninde binlik ayraçlı 30 sayının 25'i normal boşlukla ("14 400"), bg'de 32'nin 32'si. Dar ekranda "14" bir satırda, "400" alttaki satırda kalabilir.
   - Öneri: binlik ayraçta bölünmez boşluk (U+00A0 ya da U+202F).

## Güçlü yönler

- Rusça ve Bulgarca paylaşım kartları artık her sayfaya özel ve kendi dilinde; Bulgarca kartlarda Bulgarca harf biçimleri bile doğru (`ss/volga/og-ru-bg.jpg`). Telegram/Viber'de paylaşılan link artık yabancı durmuyor.
- Ana sayfa ve ürün sayfalarında Kiril metin baştan sona Commissioner ile çiziliyor (CDP ölçümü: H1 ve paragrafta tek yazı tipi). Kiril ve Yunanca için ayrı yedek yazı tipi tanımı (HLYedekK) da eklenmiş.
- Hitap artık doğal: Bulgarcada "вашето лого" küçük harfle; birim kısaltmaları Kiril ("см", "г/м²").
- E-posta artık WhatsApp ile yan yana, ilk ekranda ve sabit şeritte. WhatsApp'a erişemeyen Rus alıcının yolu açık.
- Ürün sayfası düğmeleri ürünü taşıyor (`?urun=OSHIBORI`), Rusça WhatsApp mesajı ürün adını içeriyor.
- Dil şeridi doğru çalışıyor; telefonu İngilizce kullanan ama Rusçayı da listesinde tutan ziyaretçiyi rahatsız etmiyor.
- Telefonda (360/390), tablette (820) ve masaüstünde (1280) ru/bg ana sayfalarda yana kayma yok; başlıklarda heceleme kalktı; 360 px'te alt şerit iki düğme, 50 px yükseklikte düzgün.
- Ana sayfa HTML'i 267 KB'tan 168 KB'a inmiş.

## Puan: o gün → bugün

**7,6 → 8,3 / 10**

- Neden yükseldi: o gün puanı düşüren paylaşım, dil şeridi, birim, hitap, kontrast, heceleme ve "yazılı teklif yalnız WhatsApp" konularının hepsi kapandı; e-posta eşit ağırlıkta. 25 bulgunun 12'si tam, 7'si kısmen düzeldi.
- Neden 8,5'i geçmedi: en yüksek önemli iki bulgumuz tam kapanmadı. Blog yazılarında Kiril harfler hâlâ yedek yazı tipiyle çiziliyor ve bu teslim paketinde de aynı (canlıya böyle gidecek). "Oshibori" yazımı başlıklarda düzeldi ama metinde 165'e 28 Latin ağırlıklı, menü ile başlık farklı. Bunlara ek olarak telefon ru/bg'de yalnız sayfanın dibinde, Bulgarca WhatsApp mesajı yanlış bakış açısıyla yazılmış.
- Blog yazı tipi (iki CSS satırı: `Commissioner,HLYedekK,` eklemek) ve telefon bağlantısı düzelirse 8,7–8,8'e çıkar.

## Tek cümlelik görüş

Rusça ve Bulgarca site artık paylaşımda, hitapta ve iletişim yollarında yerel bir alıcıya hazır; yayından önce yalnız blog yazı tipini Commissioner'a bağlamak, ru/bg menüsüne telefonu koymak ve Bulgarca WhatsApp mesajındaki "Вашето лого"yu düzeltmek gerekiyor.
