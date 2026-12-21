# Volga Interactive · 6. denetim (21 Aralık 2026)

## Kimiz

- **Volga Interactive:** Doğu Avrupa pazarına ve Kiril alfabeli dillere (Rusça, Bulgarca) odaklanan web ajansı. Rus ve Bulgar satın almacının siteyi kendi dilinde, kendi yazı alışkanlığıyla okuyup okuyamadığına, ulaşmak istediği yere ne kadar çabuk vardığına ve kendi kanalından HijyenLab'a ulaşıp ulaşamadığına bakıyoruz.
- **Önceki puanlarımız:** 9 Aralık 7,6 → 18 Aralık (5. denetim) 8,3.
- **Bugün neye baktık:**
  - Önizlemenin yerel kopyası. Tarayıcıyı Playwright ile (tarayıcıyı otomatik süren araç) 360 ve 390 px (telefon), 820×1180 (tablet), 1024×768, 1280×800 ve 1440×900 px (masaüstü) genişliklerinde açtık.
  - Ana sayfa: tr, en, ru, bg. Ürün sayfası: ru oshibori. Blog: ru ve bg oshibori yazıları. ru ve bg sayfalarında metin taraması yaptık.
  - Teslim paketini açıp baktık: `teslim/HijyenLab_Webmaster_Paketi.zip` → `hijyenlab-kurulum.zip` → `veri/gorseller/hijyenlab-site/*.css`.
  - **Önce/sonra karşılaştırması için:** önizlemenin 18 Aralık akşamki hâlini (önizleme dalında commit 087ba26, müşteri panelleri eklenmeden önce) ayrı bir klasöre çıkardık. Aynı ölçümleri onda da yaptık. Yöntem: `git archive`, yalnız okuma.
- **Yazı tipi ölçümü:** Tarayıcının hata ayıklama arayüzü olan CDP ile, her harfin gerçekte hangi yazı tipiyle çizildiğini saydık.
- **Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/volga/`. Aşağıda yalnız dosya adını yazıyoruz.
- Hiçbir site, kaynak ya da teslim dosyasını değiştirmedik. Kullanıcının kesin kararlarını sorun saymadık: yabancı dilde iletişim e-postayla yapılır, telefon yalnız altbilgide; logolar, mockuplar, renkler ve yazı tipleri olduğu gibi kalır.

## 18 Aralık'ta ne demiştik

- **Puan: 8,3 / 10.** O günkü görüşümüz: "Rusça ve Bulgarca site paylaşımda, hitapta ve iletişim yollarında yerel alıcıya hazır."
- **Yayından önce istediklerimiz:**
  - **02 (yüksek):** Blog yazılarında Kiril harfler sitenin yazı tipiyle değil, yedek yazı tipiyle (Arial/Liberation Sans) çiziliyor. Teslim paketinde de durum aynıydı.
  - **01 (yüksek):** "Oshibori" yazımı karışık. Başlıklarda "Осибори (oshibori)" vardı, ama metinde Latin harfle yazım baskındı ve menüyle başlık birbirinden farklıydı.
  - **Yeni 2 (orta):** Bulgarca WhatsApp hazır mesajı müşterinin ağzından "с Вашето лого" (sizin logonuzla) diyordu.
  - **Yeni 3 (orta):** Rusçada rulo ürünün üç farklı adı vardı.
  - **Yeni 1 (orta):** ru/bg'de telefon yalnız altbilgideydi. Bu konu sonradan kullanıcı kararıyla kapatıldı, bugün bulgu saymıyoruz.
- **Düşük önemli bulgularımız:**
  - "стек ресторанти" (doğrusu "стейк").
  - Bulgarca oshibori yazısında dişil/nötr cinsiyet karışıklığı.
  - "oshibori (oshibori)" tekrarı.
  - Bulgarca başlıkta Latin "g/m²".
  - Binlik ayraçta bölünmez boşluk yok.
  - Viber, Telegram ve LinkedIn yok.
  - "Для государственных учреждений" sekmesi.
  - Bulgarca açılış görseli Bulgarcaya uyarlanmamış.

## Bugün ne gördük (önce → sonra tablosu)

| # | 18 Aralık bulgusu | Bugün | Kanıt ve kısa yorum |
|---|---|---|---|
| 02 | Blogda Kiril harfler yedek yazı tipiyle çiziliyor (yüksek) | **Duruyor** | CDP ölçümü, 390 px. `sayfa/ru/blog/chto-takoe-oshibori/`: H1'de Blinker 14 harf + **Liberation Sans 45 harf**, paragrafta **Liberation Sans 220** + Blinker 48. `sayfa/bg/blog/kakvo-e-oshibori/`: H1'de Liberation Sans 43, paragrafta 198. Sayfanın yazı tipi listesi hâlâ `Blinker, HLYedek, Helvetica, Arial`. Teslim paketindeki `hl-blog-13-da47453d.css` dosyasında (ru blogların kullandığı dosya) Commissioner yalnız "içeriğe atla" bağlantısında geçiyor. Yani canlı sitede de aynı olacak. Bu madde 26 maddelik listeye alınmamıştı. Karşılaştırma için: ana sayfa ve ürün sayfasında harflerin tamamı Commissioner ile çiziliyor (ru ana sayfa H1 100/100, ru oshibori paragraf 197/197). |
| 01 | "Oshibori" yazımı karışık | **Kısmen (değişmedi)** | Başlıklar Kiril: ru blog H1 "Что такое осибори (oshibori)?", ru ürün başlığı "Осибори (oshibori) с логотипом", bg "Ошибори (oshibori)". ru ana sayfa görünen metninde ise Latin "oshibori" 8, Kiril 2. Menüde aynı ürünün iki adı var: "Oshibori" ve "Осибори (oshibori)" (bg'de "Oshibori" / "Ошибори (oshibori)"). ru ana sayfa H1'i hâlâ "…салфеток и oshibori с логотипом" (`ru-390-y0.png`). |
| Y2 | Bulgarca WhatsApp mesajı "с Вашето лого" | **Düzeldi** | Mesajlar artık "моля за ценова оферта: Навити / Сгънати мокри кърпи с лого", "Мокри кърпички с лого", "Oshibori с лого". "Вашето" kelimesi WhatsApp bağlantılarında 0 kez. 20.12 kaydına uyuyor. |
| Y3 | Rusçada rulo ürünün üç adı | **Düzeldi** | WhatsApp mesajı "Свёрнутые влажные полотенца с логотипом", H1 ve menüyle aynı. Bir tutarsızlık kaldı: oshibori ürün mesajı Latin harfle "Oshibori с логотипом", sayfa başlığı ise "Осибори (oshibori)". |
| 14 | "стек ресторанти" | **Duruyor** | Hâlâ 2 sayfada geçiyor: `sayfa/bg/blog/kakvo-e-oshibori/` ("в стек ресторанти") ve `sayfa/bg/oshibori/` ("азиатски, стек и"). |
| 13 | Bulgarca oshibori yazısında cinsiyet karışık | **Duruyor** | "индивидуално опакована" (dişil) bg sayfalarında 13 kez, "Кой я използва" 1 kez. |
| 05 yeni | "oshibori (oshibori)" tekrarı | **Duruyor** | ru ve bg sayfalarında 2 yerde: "Oshibori (oshibori)" ve "oshibori (oshibori)". |
| 06 yeni | Bulgarca başlık ve şemada Latin "g/m²" | **Duruyor** | bg sayfalarında "g/m²?" 4 kez ve "g/m² е" 1 kez. Bulgarca blog WhatsApp mesajında da "…nonwoven, spunlace и g/m²?" geçiyor. Rusçada ise "г/м²" kullanılmış, orada sorun yok. |
| 07 yeni | Binlik ayraçta bölünmez boşluk yok | **Duruyor** | ru ana sayfada binlik ayraçlı 2 sayının 2'si, bg'de 7 sayının 7'si normal boşlukla yazılmış. |
| 04/08 | Viber, Telegram ve LinkedIn yok | **Duruyor (planlı)** | ru/bg sayfalarında `viber` 0, `t.me` 0. LinkedIn ancak sayfa açılınca eklenecek (talimatta yazıyor). Düşük önemli. |
| 15 | "Для государственных учреждений" sekmesi | **Duruyor** | ru ve bg ana sayfada 1'er kez. Düşük önemli. |
| 21 | Bulgarca açılış görseli uyarlanmamış | **Kapsam dışı (kullanıcı kararı)** | bg sayfası hâlâ genel `otel-logolu-islak-havlu-800.webp` görselini kullanıyor. Kararın gereği: mevcut görseller olduğu gibi kullanılıyor. |
| 22 | ru Google başlıklarında "\| HijyenLab" eksik | **Duruyor** | Örnek: `sayfa/ru/oshibori/` başlığı "Осибори (oshibori) с логотипом: горячие полотенца из 100% хлопка", sonunda marka adı yok. bg oshibori başlığında var. |
| Yeni 1 | ru/bg'de telefon yalnız altbilgide | **Kapsam dışı (kullanıcı kararı, 18.12)** | Yabancı dillerde iletişim e-postayla yapılır. ru'da `tel:` bağlantısı 1 tane, 8.798. pikselde. Bulgu saymıyoruz. |

**Özet:** 13 eski bulgudan 2'si düzeldi (ikisi de 20.12 kayıtlarıyla), 1'i kısmen düzeldi, 8'i duruyor, 2'si kullanıcı kararıyla kapsam dışı. Hiçbir eski bulgu kötüleşmedi. Yalnız en ağır bulgumuz (blogda Kiril yazı tipi) 26 maddelik listeye girmediği için olduğu gibi duruyor.

## Yeni bulgular

1. **Masaüstünde ve tablette 13 müşteri paneli ürünleri 14–15 ekran aşağı itiyor (yüksek)**
   - Sayfalar: `ana-sayfa/`, `ana-sayfa/en/`, `ana-sayfa/ru/`, `ana-sayfa/bg/`.
   - **Kanıt:**
     - Masaüstünde her panelin yüksekliği ekranın tamamı: `.mp-panel{height:calc(100svh - var(--hh))}` (`kaynak/stil/parca/113-musteri-panelleri.css` satır 3).
     - 1280×800 ekranda 13 panel art arda 13 × 800 = **10.400 px** tutuyor.
     - Ürünlerimiz bölümünün sayfadaki yeri bugün 11.848–11.975 px, 18 Aralık'ta 1.420–1.547 px.
     - Telefonda paneller yana kayan tek bir kutu (560 px), orada sorun yok.
   - Ölçümler aşağıdaki "Ana sayfa akışı" bölümünde.
   - **Öneri:** Masaüstünde ve tablette de telefondaki gibi tek kutuda yana kayan panel kullanın (en fazla bir ekran boyu). Ya da panel sayısını 3–4'e indirin. Renk, yazı tipi ve logolar aynı kalır; yalnız yoğunluk değişir.

2. **Müşteri panellerindeki Kiril yazılar yedek yazı tipiyle çiziliyor (orta)**
   - Sayfalar: `ana-sayfa/ru/`, `ana-sayfa/bg/`, her genişlikte. Aynı kural Yunanca sayfayı da etkiliyor olmalı.
   - **Kanıt:**
     - Panel stilinde yazı tipi listesi `font-family:Blinker,Helvetica,Arial,sans-serif`. Commissioner ve HLYedekK yok (kaynak `113-musteri-panelleri.css` satır 3; teslim paketinde `hl-ana-ru-b4af92fb.css` dosyasında da aynısı var).
     - CDP ölçümü, 6. panel (Avrupa Parlamentosu), 1280 px: ru'da **Liberation Sans 99 harf**, Blinker 24; bg'de Liberation Sans 103, Blinker 24.
     - Bu şekilde çizilen yazılar: "ИЗ НАШИХ КЛИЕНТОВ", "Отель", "Учреждение", "Европейский парламент" ve arkadaki büyük "ПАРЛАМЕНТ" yazısı.
     - Aynı sayfanın başka hiçbir bölümünde yazı yedek yazı tipine düşmüyor. 20 Aralık'ta eklenen yeni bölüm, 18 Aralık'ta ana sayfada düzelmiş olan kuralın dışında kalmış.
   - **Ekran görüntüsü:** `bg-1280-panel-ep.png`. Alt satırdaki Bulgarca yazı, sitenin geri kalanından farklı ve daha dar bir yazı tipiyle çiziliyor.
   - **Öneri:** Paneldeki listeyi sitenin genel listesiyle aynı yapın: `Commissioner,HLYedekK,Blinker,HLYedek,Helvetica,Arial`. Tek satırlık bir değişiklik; sitenin yazı tipi kararını değiştirmiyor, mevcut kuralı bu bölüme de uyguluyor.

3. **Masaüstünde panel sayacı sohbet düğmesinin altında kalıyor (düşük)**
   - **Kanıt:** 1280 px'te sağ alttaki "06 / 13" sayacının "/ 13" kısmını yüzen sohbet düğmesi örtüyor (`bg-1280-panel-ep.png`, `tr-1280-y11300.png`).
   - **Öneri:** Panelleri tek kutuya indirmek (bulgu 1) bunu da çözer. Paneller kalırsa sayacı biraz sola alın.

4. **ru/bg Referanslar başlığının altında açıklama cümlesi yok (düşük)**
   - **Kanıt:** Türkçe başlığın altında "Türkiye'nin önde gelen otelleri, restoranları, kurumları… için ürettiğimiz logolu ıslak havlulardan bazıları" cümlesi var. ru'da yalnız "Наши клиенты" başlığı ve "Остановить прокрутку" düğmesi, bg'de "Нашите референции" başlığı ve "Спрете превъртането" düğmesi var.
   - Ayrıca ru başlığı "Наши клиенты" iken panel etiketi "Из наших клиентов", tutarlı. bg'de ise "референции" kelimesi kullanılmış. Bulgarcada doğal, sorun değil.
   - **Öneri:** Bir cümlelik açıklama ekleyin, örneğin Türkçe cümlenin karşılığı olarak "Некоторые из влажных полотенец с логотипом, которые мы производим для отелей, ресторанов и учреждений". Bu cümle, Rus alıcıya panellerdeki markaların neyi temsil ettiğini anlatır.

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçüm koşulları: çerez şeridi kapalı, sayfanın sonuna kadar kaydırılıp bütün görseller yüklendikten sonra. "Ekran", o cihazdaki görünür pencere yüksekliğidir: telefonda 844 px, 1280 masaüstünde 800 px.

**Bölümlerin sayfadaki yeri (px), önce → sonra:**

| Sayfa / genişlik | Sayfa boyu | Ürünlerimiz başlangıcı | İletişim başlangıcı |
|---|---|---|---|
| tr 390 px | 7.818 → **8.333** (9,3 → 9,9 ekran) | 1.207 → **1.805** (1,4 → 2,1 ekran) | 6.170 → **6.768** (7,3 → 8,0 ekran) |
| en 390 px | 7.819 → **8.334** | 1.192 → **1.790** (2,1 ekran) | 6.310 → **6.908** (8,2 ekran) |
| ru 390 px | 8.598 → **9.113** (10,8 ekran) | 1.226 → **1.824** (2,2 ekran) | 7.008 → **7.606** (9,0 ekran) |
| bg 390 px | — → **9.182** | **1.790** (2,1 ekran) | **7.642** (9,1 ekran) |
| tr 1280×800 | 8.951 → **19.345** (11,2 → 24,2 ekran) | 1.547 → **11.975** (1,9 → **15,0 ekran**) | 7.539 → **17.993** (9,4 → 22,5 ekran) |
| en 1280×800 | 8.942 → **19.362** | 1.420 → **11.848** (14,8 ekran) | 7.488 → **17.969** (22,5 ekran) |
| ru 1280×800 | 9.561 → **19.955** | 1.420 → **11.848** (14,8 ekran) | 8.054 → **18.508** (23,1 ekran) |
| ru 820×1180 (tablet) | — → 27.069 | **17.048** (14,4 ekran) | 25.048 (21,2 ekran) |
| ru 1440×900 | — → 21.255 | **13.148** (14,6 ekran) | 19.808 (22,0 ekran) |

**(a) Abartı var mı, mockuplar üst üste mi geliyor, aynı şey tekrar mı gösteriliyor?**

- **Telefonda: kısmen.** Açılıştaki 16 paket (4 sahnede kayarak geliyor), 13 panellik kaydırıcı (3 saniyede bir kendi kendine kayıyor, 560 px) ve logo duvarı (21–29 saniyelik sürekli kayan şeritler) ilk 2 ekranda art arda geliyor. İlk 2,1 ekranda hareket eden üç ayrı paket gösterisi var: açılış, panel ve duvar. Hepsi aynı şeyi, yani logolu beyaz ya da renkli paketi gösteriyor. Uzunluk yine de makul: ürünlere 18 Aralık'a göre yalnız 600 px (0,7 ekran) daha geç varılıyor.
- **Masaüstünde ve tablette: evet, açıkça abartılı.** 13 panelin her biri ekranın tamamını kaplıyor. Her panelde tek bir paket ve arkada büyük marka adı var, başka bilgi yok (`tr-1280-y1700.png`, `ru-1280-y900.png`). Ziyaretçi ürünleri görmeden 13 tam ekran paket kaydırıyor. Ürünlerimiz başlığı 1,9. ekrandan 15. ekrana düştü. Sayfa boyu iki katından fazla uzadı (8.951 → 19.345 px).
- **Aynı markalar üç kez gösteriliyor (alt metin ve görsel dosya adlarından sayıldı):**
  - **tr:** Panellerdeki 13 markanın 9'u açılışta, 11'i logo duvarında da var. Marriott, Sheraton, Swissôtel, Rixos, Akbank, BOTAŞ, İBB ve Garson Şükrü üç bölümün üçünde de geçiyor.
  - **en/ru:** Panellerdeki 13 markanın **12'si açılışta, 13'ü duvarda** da var. Yani yabancı dillerde panel neredeyse hiç yeni marka göstermiyor. Rus alıcı Marriott, Sheraton ve Swissôtel paketlerini önce açılışta görüyor, sonra 1., 3. ve 5. panelde tam ekran, sonra duvarda bir kez daha (`ru-390-y0.png` → `ru-390-y870.png`).
- **Kiril açısından ek not:** Panellerin Kiril yazıları yedek yazı tipiyle çiziliyor (yeni bulgu 2). Rus ve Bulgar ziyaretçi için ana sayfanın en büyük bölümü, en özensiz görünen bölüm oluyor.

**(b) Ürünlere ve iletişime ulaşmak için ne kadar kaydırmak gerekiyor?**

- **Telefon 390 px:** Ürünlere 1.790–1.824 px (yaklaşık **2,1–2,2 ekran**), iletişime 6.768–7.642 px (8,0–9,1 ekran). 360 px'te tr ürünler 1.755, ru 1.796 px.
- **Masaüstü 1280 px:** Ürünlere 11.848–11.975 px (yaklaşık **15 ekran**), iletişime 17.969–18.508 px (22,5–23 ekran).
- **Tablet ve büyük masaüstü:** 14,4–14,9 ekran (820×1180, 1024×768, 1440×900).
- Not: telefonda alt sabit şerit (WhatsApp / e-posta ya da WhatsApp / Arayın) her yerde görünüyor. Yani telefonda iletişime gitmek için kaydırmak gerekmiyor. Masaüstünde ise menüdeki "Fiyat alın" düğmesi ve sohbet düğmesi bu işi görüyor.

**(c) Sıra değişmeli mi, araya başka bir bölüm konmalı mı?**

- **Telefon: büyük ölçüde böyle kalsın.** Hemen ardından gelen referanslar, B2B alıcıya güven veriyor ve ürünlere 2,1 ekranda varılıyor. Tek öneri: logo duvarını (168 px) panelin hemen altından çıkarıp sayfanın daha aşağısına almak, örneğin Sertifikalar'ın yanına. Böylece ilk 2 ekranda üç hareketli paket gösterisi yerine iki tane kalır.
- **Masaüstü ve tablet için önerdiğimiz sıra:**
  1. Açılış (değişmez)
  2. **Referanslarımız, kısaltılmış:** başlık + bir cümle + **tek kutuda yana kayan 13 panel** (telefondaki gibi, en fazla yaklaşık 600 px) + tek satır logo duvarı
  3. **Ürünlerimiz**
  4. **Ücretsiz numune** (alıcının en kolay ilk adımı, ürünlerin hemen ardında)
  5. Tasarım Atölyesi kutusu
  6. Baskı ("Tasarımdan pakete")
  7. Sertifikalar
  8. Yılın renkleri
  9. SSS
  10. İletişim
- **Ölçümle beklenen sonuç:** Paneller tek kutuya inerse referans bölümü 1280 px'te 11.070 px'ten yaklaşık 1.300 px'e iner. Ürünlerimiz yaklaşık 2.100–2.300. pikselde başlar (yaklaşık 3 ekran, şu an 15). Sayfa boyu yaklaşık 9.500 px'e döner (şu an 19.345).
- **Paneller tam ekran kalacaksa:** O zaman onları Ürünlerimiz ve Ücretsiz numune bölümlerinin ardına alın. Açılıştan hemen sonra yalnız kısa logo duvarı kalsın, "vitrin" ürünleri gördükten sonra gelsin. Bu durumda ürünler yaklaşık 2. ekranda görünür, vitrin ise bir "kanıt" bölümü olarak işini yapar.
- **Araya yeni bir "güven/süreç" bölümü eklemeyi önermiyoruz.** Sayfada zaten güven (referanslar, sertifikalar) ve süreç (Baskı: tasarımdan pakete) bölümleri var. Yeni bir bölüm eklemek uzunluğu artırır.
- Rus/Bulgar alıcı açısından gerekçe: Bu pazarda B2B alıcı önce "ne üretiyorsunuz, en az ne kadar sipariş, numune var mı" sorularına bakar. Marka vitrini önemli, ama 13 tam ekran boyunca bu sorulara cevap vermiyor.

**(d) Başka tekrarlar**

- **Aynı paketler 3 bölümde:** Yukarıda (a)'da sayıldı. Ayrıca Ürünlerimiz kartları ve Ücretsiz numune bölümü de paket görselleri gösteriyor ve bunlar zaten HijyenLab'ın kendi paketleri. Bu tekrar normal.
- **Hareket tekrarı:** Telefonda ilk 2 ekranda üç ayrı hareket var: açılışta 10 saniyelik yakınlaşma ve paket girişleri, 3 saniyede bir kayan panel, sürekli kayan duvar. Durdurma için de iki ayrı düğme var: açılıştaki "duraklat" ve referanslardaki "Kaymayı durdur" / "Остановить прокрутку".
- **Düğmeler:** "Ücretsiz numune isteyin" / "Запросите бесплатные образцы" 2 kez (açılış ve numune bölümü). en/ru'da "E-mail info@hijyenlab.com" 2 kez (açılış ve iletişim). "İncele →" 5 kez (ürün kartları). Bunlar makul tekrarlar, dokunmayın.
- **Mesaj tekrarı:** "ücretsiz" kelimesi tr ana sayfada 10 kez geçiyor: açılış 3, numune 3, baskı 2, SSS 1, iletişim 1. ru'da "бесплатн" 10 kez. "Numune" 8 kez. Bu satış mesajı olduğu için abartı sayılmaz. Yine de Baskı bölümündeki 2 "ücretsiz" çıkarılabilir.
- **Oshibori ad tekrarı:** ru/bg menüde aynı ürün iki farklı adla iki kez geçiyor ("Oshibori" ve "Осибори (oshibori)"). Eski bulgu 01.

## Güçlü yönler

- **WhatsApp mesajları düzeldi:** Bulgarca mesajlar artık doğru bakış açısıyla yazılıyor ("…мокри кърпи с лого"). Rusça rulo ürünün adı H1, menü ve WhatsApp'ta aynı.
- **Yabancı dillerde uluslararası markalar:** Müşteri panelleri ve ilk ekran paketleri yabancı dillerde uluslararası markalarla gösteriliyor (Marriott, Hilton, Four Seasons, Avrupa Parlamentosu). Avrupa Parlamentosu paketi Bulgarcada kendi yazısıyla basılmış ("Европейски парламент"). Rus ve Bulgar alıcı için Türkiye'deki markalardan daha tanıdık, iyi bir karar.
- **Panel etiketleri doğal:** Rusçada "Из наших клиентов · Отель / Учреждение / Энергетика", Bulgarcada "От нашите референции · Хотел / Институция". Çeviri kokmuyor.
- **Telefonda panel kullanışlı:** Tek kutuda kayıyor, dokununca duruyor, "Остановить прокрутку" düğmesi var. Ürünlere 2,2 ekranda varılıyor.
- **Ana sayfa ve ürün sayfaları tek yazı tipiyle:** Kiril metin bu sayfalarda baştan sona Commissioner ile çiziliyor (CDP ölçümü 100%).
- **Teslim paketi daha izlenebilir:** Paket artık sürüm ve tarih taşıyor (madde 25).

## Puan: 18 Aralık → bugün

**8,3 → 8,1 / 10**

- **Neden düştü:**
  - Masaüstünde ve tablette ana sayfa iki katından fazla uzadı. Ürünler 1,9. ekrandan 15. ekrana itildi. Bu değişiklik Rusça ve Bulgarca dahil bütün dillerde geçerli.
  - Yeni eklenen panellerde Kiril yazılar yine yedek yazı tipine düştü. Yani 18 Aralık'ta ana sayfada kapanmış bir sorun yeni bölümle geri geldi.
  - 18 Aralık'taki en ağır bulgumuz (blogda Kiril yazı tipi) listeye alınmadığı için aynen duruyor ve teslim paketinde de aynı.
- **Ne iyileşti:** İki orta bulgumuz (Bulgarca WhatsApp mesajı, Rusça rulo adı) tam düzeldi. Hiçbir eski bulgu kötüleşmedi.
- **8,7–8,8'e çıkması için üç iş yeter:**
  1. Masaüstünde panelleri telefondaki gibi tek kutuya indirmek (ya da ürünlerin arkasına almak).
  2. Panel ve blog CSS'inde yazı tipi listesinin başına `Commissioner,HLYedekK` eklemek (iki satır).
  3. "стек" → "стейк".

## Tek cümlelik görüş

Rusça ve Bulgarca metin ve iletişim tarafı yayına hazır, ama masaüstünde 13 tam ekran müşteri paneli ürünleri 15. ekrana itiyor ve bu panellerle blogdaki Kiril yazılar yedek yazı tipiyle çiziliyor; paneller telefondaki gibi tek kutuya inip iki CSS satırı düzeltilirse site Rus/Bulgar alıcıya en iyi hâlini gösterir.
