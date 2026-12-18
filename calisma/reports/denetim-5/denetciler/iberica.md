# Ibérica Web: 5. tur denetimi (18 Aralık 2026)

## Kimiz

- **Ibérica Web:** İspanya ve İtalya'daki otel, restoran ve kafe sektörüne (HoReCa) firmadan firmaya (B2B) satış yapan siteler kuran ajans. Uzmanlığımız İspanyolca (ES) ve İtalyanca (IT) pazar: dil, yerel arama kelimeleri, alıcının güveni, telefonda kullanım.
- **Neye baktık:** Sitenin bugünkü önizlemesi (yerel kopya `wt-pages`), teslim paketi (`calisma/teslim/`, eklenti zip'i içindeki `sayfalar.json` ve `hijyenlab-baslik-kodu.html`), kaynak dosyalar.
- **Nasıl baktık:** Playwright ile telefon (390 ve 360 px), tablet (768 px) ve masaüstü (1280 px) genişliğinde ES ve IT ana sayfa, 6 ürün sayfası ve 3 blog sayfası açıldı. Ölçülenler: yatay taşma, yazı boyutu, kelimenin satır sonunda bölünmesi (heceleme), sabit alt şerit düğmeleri, tablolar, WhatsApp mesajı, dil seçici. ES ve IT'nin 29'ar sayfasının metni çıkarılıp kelime kelime sayıldı. Konsolda hiç hata çıkmadı.
- **Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/iberica/` (aşağıda yalnız dosya adıyla anılıyor).

## O gün ne demiştik

- **Puan: 7,6 / 10** (1. tur firma raporu; 9 Aralık ortak raporda da 7,6). 12 Aralık uzmanlık masalarında (içerik/çeviri, SEO) ES ve IT ile ilgili ek notlar vardı.
- Puanı düşüren başlıca konular şunlardı:
  - İspanyol ve İtalyan alıcıya "Türkiye'den" bakan bir dil kullanılıyordu.
  - Yerel arama kelimeleri eksikti: ES'de "toallitas refrescantes", IT'de "salviettine al limone".
  - İtalyanca atölye ile site farklı hitap ve farklı terim kullanıyordu.
  - Özel koku için en az sipariş sayfadan sayfaya farklıydı.
  - IT sayfa başlıkları İngilizceydi.
  - Haritada İspanya ve İtalya yoktu, "Chipre del Norte" vardı.
  - Mobil menü eksikti.
  - Paylaşım görselleri İngilizceydi.
  - "Kebab" vurgusu öne çıkıyordu.

## Bugün ne gördük (eski bulgu tablosu)

| No | Eski bulgu (önem) | Bugün | Kanıt |
|---|---|---|---|
| 01 | İtalyanca atölyede "Lei" hitabı ve farklı terimler (yüksek) | Kapsam dışı | Atölyenin içi başka ekibin işi. Ana siteden görünen atölye kutusu "voi" hitabıyla yazılmış ("Progettate la vostra confezione"), `it-390-atelier-design.png` |
| 02 | ES'de "toallitas refrescantes" ve "monodosis" yok (yüksek) | Kısmen | 29 ES sayfasında "toallitas refrescantes" 1 kez geçiyor (ana sayfa toptan satış kutusu), "monodosis" 0 kez. Rulo sayfası alt başlığında "Toalla refrescante enrollada" var |
| 03 | Özel koku için en az sipariş çelişkili (orta) | Düzeldi | Bloglar tek kalıpla "a partir de 2 palés (oshibori: 1 palé)" diyor. Ürün sayfalarında oshibori 1, diğerleri 2 palet. Ana sayfada palet sayısı yok. Çift parantez hatası artık yok |
| 04 | IT başlıkları İngilizce, ES alt sayfalarda hep aynı başlık (orta) | Düzeldi | `ana-sayfa/it`: "Salviette rinfrescanti con logo – produttore \| HijyenLab". Her ES/IT sayfasının kendi başlığı ve açıklaması var |
| 05 | IT'de "salviettine al limone" yok (orta) | Duruyor | 29 IT sayfasında 0 kez. "limone" 32 kez geçiyor |
| 06 | İlk ekranda "instituciones de Turquía" vurgusu, taşıma süresi yok (orta) | Düzeldi | İlk ekranda "Turquía" geçmiyor. Atölye kutusunda "Fabricación: unos 25 días tras aprobar el diseño, más el transporte". Ürün sayfasında "transporte internacional no incluido". "Turquía" artık yalnız adres, gizlilik metni ve kolonya blogunda |
| 07 | Haritada İspanya ve İtalya yok, oysa başlık "her ülkeye" diyor (orta) | Düzeldi | Harita kaldırılmış (sayfada harita öğesi yok). Kalan "exportación a todo el mundo" ifadesiyle çelişen bir liste kalmadı |
| 09 | ES/IT'de "Chipre del Norte / Cipro del Nord" (orta) | Düzeldi | İki dilde de 0 kez |
| 10 | Mobil menüde blog, ürünler ve teklif yok (orta) | Düzeldi | Menüde Productos (6 alt sayfa), Blog, Referencias, Certificados, Contacto ve "Pedir presupuesto" var |
| 11 | Gömülü atölyede ikinci logo, şirket unvanı, farklı yazı tipi (orta) | Kapsam dışı | Atölyenin içi. Ana sitedeki kutu artık siteyle aynı yazı tipinde bir kapak, bir düğme ve bir tam ekran bağlantısından oluşuyor (`es-390-taller-diseno.png`) |
| 12 | Ürün kartı görselleri telefonda çok küçük (orta) | Düzeldi | Kartlar yatay kaydırmalı, paket görselleri büyük (`es-390-productos.png`) |
| 13 | Pantone yıl etiketlerinde kontrast 3,08:1 (orta) | Düzeldi | Renk rgb(95,107,118) = #5f6b76, 13 px |
| 14 | ES/IT'de İngilizce paylaşım görseli (orta) | Düzeldi | `teslim/paylasim/` içinde `hijyenlab-paylasim-1200x630-es.jpg`, `-it.jpg`, sayfa başına `paylasim-blog-NN-es/it.jpg`. `sayfalar.json` her ES/IT sayfasına kendi görselini atıyor |
| 15 | LinkedIn yok (orta) | Duruyor | `hijyenlab-baslik-kodu.html`: `"sameAs":["https://www.instagram.com/hijyenlab/","https://x.com/hijyenlab"]` |
| 16 | Şirket bilgisi kodu bütün dillerde Türkçe (orta) | Duruyor | Aynı dosyada `"description":"İstanbul merkezli logolu rulo ıslak havlu…"` ve Türkçe ürün açıklamaları bütün dillere gidiyor |
| 08 | "Kebab" vurgusu, Akdeniz karşılıkları yok (orta) | Duruyor | ES'de 15, IT'de 16 kez geçiyor. Blog başlıkları aynı. ES rulo sayfasında "restaurantes de carne, pescado y kebab" ifadesi duruyor |
| 17 | IT blog tablosu telefonda kesik, kaydırma ipucu yok (düşük) | Duruyor | `quante-salviette-servono-al-mese` 390 px: tablo 433 px, kutu 350 px, ipucu ya da gölge yok (`it-blog-tablo-390.png`). ES karşılığında tablo 393 px, kutu 350 px |
| 18 | Başlık ve tablolarda heceleme ("ro-llo") (düşük) | Düzeldi | Ölçülen bütün ES/IT sayfalarında h1/h2/h3/td'de `hyphens:auto` sayısı 0 |
| 19 | 10,5–12 px yazılar (düşük) | Kısmen | Sertifika yazıları düzeldi. "El más solicitado / Il più richiesto" ve "25×30" rozeti hâlâ 11 px (4 genişlikte de) |
| 20 | Birebir çeviri kalıplar (düşük) | Kısmen | "Soluciones sanas e higiénicas" kalktı. "Valioso incluso después de usarlo" (ES) ve "Preziosa anche dopo l'uso" (IT) duruyor |
| 21 | Meta, alt metin ve SEO başlıklarında cümle içinde büyük harfli "Oshibori" (düşük) | Düzeldi | ES blog başlığı "¿Qué es el oshibori? …", IT "Cos'è l'oshibori? …". Büyük harf yalnız menü adı ve cümle başında |
| 22 | 21 blog yazısının hepsi aynı gün tarihli (düşük) | Duruyor | Önizlemede ve `teslim/blog-diller/es`, `/it` içinde 42 kayıt `"datePublished": "2026-12-06"` |
| 23 | SEO başlıklarında "\| HijyenLab" eki tutarsız (düşük) | Duruyor | `sayfalar.json`: ES 5 başlıkta (oshibori, calentador, servicio-toallas-calientes-frias, 2 blog) ve IT 4 blog başlığında ek yok |
| 24 | Google Fonts sayfa çizimini bekletiyor (düşük) | Düzeldi | Blinker 400/600/700 woff2 sitenin kendi dosyasından ve önceden yükleniyor (`preload`) |
| 25 | Form "le llamaremos" diyor ama WhatsApp açıyor (düşük) | Düzeldi | Yabancı dil formu artık e-postayla: "il messaggio ci arriva via e-mail e vi rispondiamo via e-mail" (`it-360-contatti.png`) |
| 26 | İngilizce tarayıcıda "This page is also available in English" şeridi (düşük) | Düzeldi | `locale: en-US` ile ES/IT ana sayfada şerit yok |
| 27 | Dil seçici ürünün karşılığına değil ana sayfaya gidiyor (düşük) | Düzeldi | ES rulo sayfasında "Italiano" → `sayfa/it/salviette-rinfrescanti-in-rotolo/` |
| Y7 | "Dilediğiniz kadar saklayın" ile "2 yıl" çelişkisi | Kısmen | Ana sayfadan kalktı. Sıcak-soğuk sayfasında duruyor. ES: "Puede guardarlas el tiempo que quiera", aynı sayfada "durante 2 años". IT: "Conservatele quanto volete", aynı sayfada "per 2 anni". Teslim: `yeni-sayfalar/es|it/hijyenlab-sicak-soguk-*.html` |
| Masa-SEO | Isıtıcı adresi banyo havlupanı anlamına geliyordu (IT `scaldasalviette`) | Düzeldi | Yeni adres `sayfa/it/scalda-salviette-calde/` |
| Masa-SEO | Kolonya yazısı Türkiye'ye özgü | Duruyor | ES `toallita-de-colonia-o-toalla-perfumada` "En Turquía, ofrecer agua de colonia…" diye açılıyor. Düşük öncelik, blog planına (madde 39) bırakılabilir |

## Yeni bulgular

1. **Atölye kutusunun kapak videosu "fiyatınızı görün" diyor, oysa yabancı dil atölyesi fiyat göstermiyor (orta)**
   - **Nerede:** `ana-sayfa/es/#taller-diseno`, `ana-sayfa/it/#atelier-design` (kapak videoları `site-gorsel/atolye-kapak-es.mp4`, `atolye-kapak-it.mp4`).
   - **Kanıt:** Kapaktaki 3. adım ES'de "Vea su precio", IT'de "Vedete il prezzo" yazıyor (`es-390-taller-diseno.png`, `it-390-atelier-design.png`). Bağlantı fiyatsız `/yd/` sürümüne gidiyor. `cok-dil/yd/?lang=es` açıldığında metinde "precio" kelimesi hiç geçmiyor, yalnız "Presupuesto" ve "El plazo de transporte se indica en su presupuesto" var.
   - **Neden önemli:** Alıcıya fiyat sözü veriliyor, sonra fiyat çıkmıyor. Bu hayal kırıklığı tam teklif adımında yaşanıyor.
   - **Öneri:** Yabancı dil kapaklarında 3. adımı "Reciba su presupuesto" / "Ricevete il preventivo" yapın. Bu, kutu başlığıyla da uyumlu. Diğer 8 yabancı dilin kapağına da bakılmalı.

2. **IT ısıtıcı sayfasında tekrar eden ifade: "Un riscaldatore per salviette per salviette rinfrescanti" (düşük, ama metin hatası)**
   - **Nerede:** `sayfa/it/scalda-salviette-calde/`, "A cosa serve?" bölümü. Teslim `yeni-sayfalar/it/hijyenlab-isitici-it.html` satır 22, kaynak `kaynak/sayfalar/yeni-sayfalar/it/hijyenlab-isitici-it.html` satır 22.
   - **Kanıt:** Metin taramasında 29 IT sayfasında tek örnek. Muhtemelen otomatik terim değişiminden kalmış. ES karşılığı doğru: "El calentador de toallas húmedas (horno de toallas) mantiene…".
   - **Öneri:** "Un riscaldatore per salviette rinfrescanti (detto anche armadietto per salviette calde)…".

3. **ES alt şeritte "Correo electrónico" yazısı 360 px'de düğmeye sığmıyor (düşük)**
   - **Nerede:** 360 px genişlikte bütün ES sayfaları (ana sayfa, ürün, blog).
   - **Kanıt:** Düğmenin içeriği 151 px, kutusu 150 px. Yazı sağ kenara değiyor (`serit-360-ana-sayfa_es_.png`). 390 px'de sınırda sığıyor (159/159). IT'de "E-mail" sorunsuz.
   - **Öneri:** ES'de şerit yazısını "Correo" ya da "Email" yapın, ya da 360 px altında yazıyı küçültün.

4. **"25×30 cm" ölçüsü satır sonunda bölünüyor (düşük)**
   - **Nerede:** `sayfa/es/toallas-humedas-rollo/` 390 px. Alt başlıkta "Toalla refrescante enrollada · 25×30 / cm y otras medidas", ilk paragrafta "25×30 / cm."
   - **Kanıt:** `p390-sayfa_es_toallas-humedas-rollo_.png`. ES sayfalarında "×… cm" ifadesi 140 kez, IT'de 139 kez normal boşlukla yazılmış, bölünmez boşluk sayısı 0.
   - **Öneri:** Sayı ile "cm" arasına bölünmez boşluk koyun (derleme adımında tek kural yeter).

5. **WhatsApp mesajında eski ürün adı, ısıtıcıda ürün adı yok (düşük)**
   - **Nerede ve kanıt:**
     - ES rulo sayfasının WhatsApp mesajı "Hola, quisiera un presupuesto: Toallas húmedas **en rollo** con su logotipo" diyor. Sayfa ise her yerde "enrolladas" diyor (metinde "enrollada/s" 176 kez, "en rollo" 0 kez).
     - ES ve IT ısıtıcı sayfalarında mesaj genel: "Hola, quisiera recibir información." / "Buongiorno, vorrei avere alcune informazioni." Diğer ürün sayfaları ürün adını taşıyor.
   - **Öneri:** Mesajı sayfa başlığından üretin. Isıtıcı için "…información: Calentador BM41" / "…informazioni: Riscaldatore BM41".

6. **Yerel arama kelimeleri hâlâ zayıf (orta, eski 02 ve 05'in bugünkü hali)**
   - ES'de "toallitas refrescantes" tek bir yerde geçiyor (toptan satış kutusu). Başlıkta, rulo/mendil sayfalarının açıklamasında ve SSS'de yok. "monodosis" hiç yok. IT'de "salviettine al limone" hiç yok.
   - **Öneri:** ES mendil sayfası (`toallitas-humedas-personalizadas`) açıklamasına ve SSS'ye "toallitas refrescantes monodosis con logo", IT mendil sayfasına "salviettine al limone personalizzate" ifadelerini ekleyin. Fiyat ya da yeni sayfa gerektirmez.

7. **IT masaüstü ilk ekranda teklif düğmesi üç satıra düşüyor (düşük)**
   - **Nerede:** `ana-sayfa/it/` 1280 px. "Richiedete un preventivo con il vostro logo" yazısı 213 px genişlikteki düğmede 3 satır oluyor (`it-ana-1280-ilk.png`). Yanındaki numune düğmesi 2 satır.
   - **Öneri:** IT'de düğme yazısını kısaltın: "Preventivo con il vostro logo".

8. **Ürün sayfasında telefonda ilk ekranda düğme yok (düşük)**
   - **Nerede ve kanıt:** `sayfa/es/toallas-humedas-rollo/` 390×844: ilk düğme y=883 px'de, yani ekranın altında. `sayfa/it/oshibori/` için y=771. Ekranın altındaki sabit WhatsApp/e-posta şeridi bu boşluğu kısmen kapatıyor.
   - **Öneri:** Ürün fotoğrafının yüksekliğini telefonda biraz azaltın. Böylece iki düğme ilk ekrana girer.

## Güçlü yönler

- **"Türkiye'den bakan" dil büyük ölçüde temizlendi:** İlk ekranda Türkiye vurgusu yok. Ürün sayfasındaki "A toda Turquía" kalktı, Kuzey Kıbrıs ve çelişkili harita çıktı. İspanyol ve İtalyan alıcı için en önemli güven düzeltmesi bu.
- **Teslim ve sipariş kuralları açık ve tutarlı:** "Mín. 1 palé (36 cajas)", aynı palete farklı ürün konabildiği ve "25 días tras la aprobación… transporte internacional no incluido" bilgisi her yerde aynı. Yurt dışında numune kargosunun müşteriye ait olduğu net yazılmış (`es-390-muestra-gratis.png`).
- **Terim birliği sağlanmış:** ES'de "toalla húmeda enrollada", IT'de "salvietta rinfrescante arrotolata" bütün sayfalarda aynı. Eski "en rollo / in rotolo" karışıklığı görünen metinde kalmadı. ES "usted", IT "voi" hitabı tutarlı.
- **Her sayfanın kendi dilinde başlığı, açıklaması ve paylaşım görseli var.** Dil seçici ürünün karşılığına gidiyor. Bölüm adresleri yerel kelimelerle yazılmış (`#productos`, `#referenze`, `#muestra-gratis`).
- **Telefonda düzen sağlam:** 360, 390, 768 ve 1280 px'de yatay taşma 0. Başlıklarda heceleme yok. Mobil menü tam. Konsol hatası 0. Yazı tipi sitenin kendi dosyasından ve önceden yükleniyor.
- **Yabancı dil formu dürüst:** E-postayla geldiği ve e-postayla cevap verildiği açıkça yazıyor. WhatsApp yeşil, ana düğme petrol rengi, karar verilen renk düzeniyle uyumlu.

## Puan: o gün → bugün

- **7,6 → 8,6 / 10 (+1,0)**
- **Neden yükseldi:**
  - Eski 27 bulgunun 15'i düzeldi, 4'ü kısmen düzeldi.
  - Puanı en çok düşüren beş konunun dördü (Türkiye vurgusu, IT başlıkları, palet çelişkisi, harita/Kıbrıs) tamamen çözüldü.
  - Mobil menü, paylaşım görselleri ve form da düzeldi.
- **Neden 9 değil:**
  - Yerel arama kelimeleri ("toallitas refrescantes monodosis", "salviettine al limone") hâlâ zayıf.
  - "Kebab" vurgusu duruyor.
  - Şirket bilgisi kodu Türkçe, LinkedIn yok.
  - Yeni bir tutarsızlık eklendi: atölye kapağı "fiyatınızı görün" diyor, ama yabancı dil atölyesi fiyat göstermiyor.
  - Birkaç küçük metin ve yerleşim kusuru var: IT'de tekrar eden ifade, ES şerit yazısı, "25×30 / cm" bölünmesi.

## Tek cümlelik görüş

İspanyol ve İtalyan alıcı artık siteyi "Türk tedarikçinin çevirisi" değil, Avrupa'ya düzenli sevkiyat yapan bir üreticinin sitesi olarak görüyor; yayından önce atölye kapağındaki "Vea su precio / Vedete il prezzo" yazısı düzeltilmeli, birkaç yerel arama kelimesi de eklenmeli.
