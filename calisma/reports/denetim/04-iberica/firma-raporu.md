# Ibérica Web — HijyenLab Site Denetimi (Firma Raporu)

**Firma:** Ibérica Web. İspanya ve İtalya'daki otel, restoran ve kafe sektörüne (HoReCa) firmadan firmaya satış yapan siteler kuran ajans. En çok İspanyolca ve İtalyanca sayfalara baktık, karşılaştırma için Arapça, İngilizce ve Almanca sayfalara da göz attık.

**Tarih:** 8 Aralık 2026
**Neye baktık:** Canlı önizleme (https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/), bilgisayarımızdaki kopyası ve WordPress'e kurulacak teslim dosyaları (`calisma/teslim`).
**Nasıl baktık:** Telefon (390 piksel) ve masaüstü (1280 piksel) genişliğinde, tarayıcı dili İspanyolca (es-ES) ve İtalyanca (it-IT) ayarlı ekran görüntüsü aldık. Otomatik erişilebilirlik testi (axe, WCAG 2.2 AA) ve hız ölçümü (Lighthouse) çalıştırdık. Formu doldurup gönderdik ve WhatsApp'a giden mesajı kontrol ettik. Metinleri dil dil taradık.
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/04-iberica/`

İncelenen sayfalar:
- **Ana sayfalar:** ES, IT, AR
- **Ürün sayfaları:** ES rulo havlu (`toallas-humedas-rollo`), ES ısıtıcı (`calentador-toallas-humedas`), IT Oshibori (`oshibori`), IT rulo havlu (`salviette-rinfrescanti-in-rotolo`)
- **Blog:** ES `que-es-el-oshibori`, ES `toallas-humedas-con-logo-pedido-precio-plazo`, IT `quante-salviette-servono-al-mese`, ES blog ana sayfası
- **Diğer:** İletişim formu (ES ve IT), Tasarım atölyesi (`cok-dil/?lang=es` ve `?lang=it`, ayrıca ana sayfaya gömülü hâli)

---

## Genel puan: 7,6 / 10

Site, sektördeki rakiplerin çoğundan açıkça daha iyi. Ürün bilgileri net: ölçü, koli adedi, palet adedi, üretim süresi ve teslim şekilleri (EXW, FOB vb.) yazıyor. WhatsApp'la iletişim İspanya ve İtalya'daki alıcının alışkanlığına çok uygun. Hız iyi. Konsolda hata yok. Erişilebilirlik hemen hemen temiz.

Puanı düşüren konular şunlar:
- İspanyol ve İtalyan alıcıya hâlâ "Türkiye'den" bakan bir dil kullanılıyor.
- Önemli arama kelimeleri eksik: ES'de "toallitas refrescantes", IT'de "salviettine al limone".
- İtalyancada atölye ile site farklı hitap ve farklı ürün adları kullanıyor.
- Özel koku için en az sipariş iki yerde farklı yazıyor.
- Paylaşım görselleri ve sosyal medya ayarları zayıf.

## Güçlü yönler

1. **Referans duvarı çok güçlü:** Hilton, Marriott, Four Seasons, Mandarin Oriental, Hyatt, Swissôtel, Mövenpick, The London EDITION, TUI Magic Life ve Avrupa Parlamentosu logolu paketlerle gösteriliyor (`es-referanslar-1280.png`). İspanyol ve İtalyan otel alıcısı için en ikna edici bölüm bu.
2. **Firmalar arası satışa uygun şeffaflık:** Ürün kartlarında koli ve palet adetleri var (ör. "Mín. 1 palé (36 cajas) · 400 por caja · 14.400 por palé"). SSS'de teslim şekilleri (EXW/FCA/FOB/CIF/DAP), Euro palet ölçüsü (120×80 cm, yaklaşık 350 kg) ve üretim süresi (25 gün, tekrar siparişte 20 gün) yazıyor. Avrupalı satın almacı bu bilgileri arar ve çoğu rakipte bulamaz.
3. **Hitap tutarlı:** İspanyolca, bu sektörde doğru olan resmî "usted" hitabıyla yazılmış. Hiç "vosotros" kullanılmamış.
4. **İtalyanca terimler doğru seçilmiş:** "salvietta rinfrescante" (400'den fazla kullanım) ve "salviettina umidificata" kullanılıyor. Hitap çoğul "voi" ile tutarlı (Richiedete, vostro).
5. **Blog metinleri yerelleştirilmiş:** ES Oshibori yazısında "asadores, marisquerías y restaurantes asiáticos" geçiyor. IT hesaplama yazısında "alette, costine, frutti di mare, hamburger" örnekleri var. Bunlar düz çeviri değil, yerel örnekler.
6. **Form çalışıyor:** Ad ve telefon girilip gönderilince WhatsApp mesajı doğru dilde ve dolu açılıyor ("Hola, ¿podrían llamarme? / Nombre y apellidos: … / Teléfono: …"). Google Analytics olayları (hl_form, hl_whatsapp, hl_numune, hl_atolye, hl_telefon …) kurulu. Çerez izni Google Consent Mode v2 ile yönetiliyor.
7. **Teknik temel sağlam:** Lighthouse (ES ana sayfa, telefon) sonuçları:
   - Performans 93, Erişilebilirlik 97, En iyi uygulamalar 96
   - Toplam sayfa boyutu 798 KB, sayfa kayması (CLS) 0, ana işlem süresi (TBT) 0 ms
   - İncelenen 22 sayfa ve ekran genişliğinin hiçbirinde konsol hatası veya kırık görsel yok.
8. **Yapılandırılmış veri zengin:** FAQPage, Product, BlogPosting ve Blog işaretlemeleri var. Her sayfada `inLanguage` doğru.
9. **Hassas pazar farkı gözetilmiş:** Yunanca harita listesinde "Kuzey Kıbrıs" çıkarılmış. Bu farkın düşünüldüğü belli (ancak ES ve IT'de hâlâ duruyor, bkz. bulgu 09).

---

## Departman toplantıları

### 1. Strateji ve marka konumlandırma

**Katılanlar:** Lucía Ferrer (strateji direktörü, Madrid), Marco Bellini (HoReCa satın alma danışmanı, Milano), Javier Ortega (marka)

**Tutanak:**
- **Lucía:** Ana sayfanın ilk paragrafı "elegido por los principales hoteles e instituciones de Turquía" diyor. Madrid'deki bir otel zinciri satın almacısı bunu okuyunca "bu bir Türk tedarikçisi, bana ne kadar sürede gelir?" diye sorar. Cevabı da hiçbir yerde göremez. Sitede yalnızca "transporte internacional no incluido" yazıyor.
- **Marco:** İhracat haritasında 23 ülke var ama İspanya da İtalya da yok. Başlık ise "Exportamos a todos los países". İtalyan alıcı haritada kendi ülkesini arar ve bulamaz. İddiayı kanıtlı hâle getirmek gerekiyor.
- **Javier:** Referans duvarı uluslararası markalarla dolu, bu büyük avantaj. Hero metni bu avantajı Türkiye'ye bağlayarak küçültüyor. Uluslararası zincirlerin adını öne çıkarırsak çok daha güçlü olur.
- **Marco:** Ürün sayfasındaki "Entrega: A toda Turquía y a cualquier país del mundo" ifadesi de aynı sorunu taşıyor.
- **Ayrışma:** Lucía taşıma süresi için yaklaşık bir gün sayısı yazılmasını istedi ("Madrid'e kamyonla ~X gün"). Marco gün yazmanın söz vermek anlamına geleceğini, aralık vermenin ya da "teklifte yazılı süre" demenin daha güvenli olduğunu söyledi. Karar firmaya bırakıldı. Atölye zaten "El plazo de transporte se indica en su presupuesto" diyor. En azından bu cümle ana sayfaya da konmalı.
- **Kuzey Kıbrıs:** Herkes aynı fikirdeydi. Yunanca sürümde yapılan çıkarma, AB pazarına giden ES ve IT sürümlerinde de yapılmalı.

**Departman kararı:** Hero ve ürün sayfalarında Türkiye vurgusu yerine "uluslararası zincirlerin tercihi" ve "AB'ye düzenli sevkiyat" vurgusu yapılmalı. Haritadaki ülke listesi ve "her ülkeye" iddiası birbiriyle uyumlu hâle getirilmeli.

### 2. UX/UI tasarım

**Katılanlar:** Chiara Rossi (UX lead), Pablo Núñez (görsel tasarım), Elena Gil (tipografi)

**Tutanak:**
- **Pablo:** Renk sistemi (kobalt mavi, açık mavi butonlar, sıcak/soğuk turuncu-mavi) tutarlı ve profesyonel. Referans duvarındaki gerçekçi paket görselleri çok iyi.
- **Chiara:** Telefonda ürün ızgarası iki sütun. "Toalla húmeda plegada", "Toallita húmeda" ve "Oshibori" kartlarındaki paket görselleri çok küçük kalıyor: kart başına yaklaşık 60 piksel yükseklikte iki minik paket (`es-urunler-390.png`). Ürünün asıl satış görseli bu. Tek sütun ya da daha büyük görsel olmalı.
- **Elena:** Başlıklarda otomatik heceleme var: masaüstünde "Toallas húmedas en ro-llo" (`es-rollo-1280-ilk.png`), telefonda "Oshibori personaliz-zati" (`it-oshibori-390-pano0.png`). Teknik tablolarda da "en-vase" ve "Man-darina" bölünmüş. İspanyolca hece kuralına göre doğru ama başlıkta ucuz görünüyor.
- **Chiara:** Ana sayfaya gömülü tasarım atölyesi açılınca içeride ikinci bir HijyenLab logosu, "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." unvanı ve farklı bir yazı tipi (Arial benzeri, sitenin Blinker yazı tipi değil) beliriyor. "Seguir en la página" düğmesi "¿Necesita ayuda?" şeridinin üstüne biniyor (`es-ana-atolye-acik-390.png`).
- **Ayrışma:** Pablo atölyenin ayrı ekip işi olduğunu, yalnızca öneri yazılmasını istedi. Chiara, kullanıcı bunu tek site olarak gördüğü için bulgu olarak yazılmasında ısrar etti. Uzlaşma: öneri olarak yazılacak, önemi "orta".

**Departman kararı:** Ürün kartı görselleri telefonda büyütülmeli. Başlıklarda heceleme kapatılmalı. Atölyenin gömülü görünümü siteyle tek parça hâle getirilmeli.

### 3. Mobil deneyim

**Katılanlar:** Andrea Conti (mobil UX), Sergio Ramos Vidal (QA)

**Tutanak:**
- **Sergio:** 390 piksel genişlikte hiçbir sayfada yatay taşma yok (ölçülen sayfa genişliği 390 = ekran genişliği). Alttaki sabit WhatsApp / teklif / e-posta çubuğu iyi.
- **Andrea:** Hamburger menü açılınca yalnızca 4 bölüm bağlantısı ("Productos, Referencias, Certificados, Contacto") ve 11 dil çıkıyor (`es-menu-390.png`). Blog, ürün sayfaları, "Pedir presupuesto" ve "Muestras gratis" menüde yok. Hızlı geçiş şeridi bu bağlantıları veriyor ama yalnızca hero'nun altında görünüyor.
- **Sergio:** IT blog yazısındaki "Attività con più sedi" tablosunun 5. sütunu telefonda sağdan kesik ve kaydırılabileceğine dair bir işaret yok (`it-blog-tablo-390.png`).
- **Andrea:** İlk girişte çerez kutusu ekranın altındaki yaklaşık 150 pikseli kaplıyor, WhatsApp ve e-posta düğmeleri onun altında kalıyor (`es-ana-390-yerel-ilk.png`). Bu olağan, kabul edilebilir.
- **Andrea:** Küçük yazılar var: telefonda "El más solicitado" rozeti 10,5 piksel, sertifika açıklamaları 11,5 piksel.
- **Anlaşma:** Menü ve tablo düzeltilmeli. Çerez kutusu olduğu gibi kalabilir.

**Departman kararı:** Mobil menüye Blog, Ürünler (alt bağlantılarla) ve "Pedir presupuesto" eklenmeli. Blog tablolarına kaydırma ipucu ya da kart görünümü eklenmeli.

### 4. İçerik ve çok dilli metin

**Katılanlar:** Carmen Delgado (İspanyolca baş editör), Giulia Marchetti (İtalyanca baş editör), Tomás Ibáñez (terminoloji)

**Tutanak:**
- **Giulia:** İtalyanca site çoğul "voi" ile yazılmış, tutarlı. Tasarım atölyesi ise tekil resmî "Lei" kullanıyor: "Il design della salvietta da qualsiasi immagine del logo che **possiede**", "**Desidera** vedere prima il prodotto? **Richieda** un campione". Ürün adı da farklı: atölyede "Salvietta **umidificata** in rotolo", sitede "Salvietta **rinfrescante** in rotolo". Adım adı atölyede "Profumo", sitede "Profumazione" (`it-atolye-390.png`). Müşteri siteden atölyeye geçince başka bir firmaya geçmiş gibi hissediyor.
- **Carmen:** İspanyolca atölye "usted" kullanıyor ve "Toalla húmeda en rollo" diyor. Site ile tutarlı, sorun yok.
- **Tomás:** Özel koku için ana sayfa "a partir de 2 palés … en todos los productos" diyor. ES Oshibori sayfası "Para oshibori … a partir de 1 palé", IT Oshibori sayfası "a partire da un minimo di 1 pallet" diyor. Aynı durum EN ("from a minimum of 1 pallet") ve DE ("ab 1 Palette") Oshibori sayfalarında da var (`it-oshibori-ozel-koku.png`, `it-ana-ozel-koku.png`). Oshibori için 1 palet bilinçli bir istisnaysa ana sayfada "Oshibori'de 1 palet" diye ayrıca belirtilmeli. Değilse düzeltilmeli.
- **Carmen:** "Kebab" vurgusu var. ES ürün sayfası "restaurantes de carne, pescado y kebab" diyor, ES blog başlığı "Toallas húmedas en restaurantes de kebab, carne y pescado", IT blog başlığı "Salviette … per ristoranti di kebab, griglierie e ristoranti di pesce". İspanya'da bu ihtiyacın karşılığı marisquería, asador, chiringuito, arrocería. İtalya'da friggitoria, ristorante di pesce, braceria. Blog metninin içinde bunlar zaten iyi kullanılmış, başlıklarda kullanılmamış.
- **Giulia ve Carmen:** Türkçeden birebir aktarılmış birkaç kalıp var:
  - "Soluciones sanas e higiénicas" / "Soluzioni sane e igieniche": "sağlıklı" kelimesinin birebir çevirisi, ıslak havlu için yapay duruyor.
  - "Valioso incluso después de usarlo": geri dönüşüm bölümü başlığı, anlamı belirsiz.
- **Tomás:** Oshibori yazım kuralı (cümle içinde küçük harf) görünen metinde iyi uygulanmış. Meta açıklamalarda, alt metinlerde ve blog SEO başlıklarında ise büyük harf kalmış: "…toallitas y Oshibori con su logotipo" (ES ana sayfa meta açıklaması), "¿Qué es el Oshibori? Guía…" (ES blog 02 SEO başlığı, H1 ise "¿Qué es el oshibori?").
- **Ayrışma:** Giulia atölyenin "Lei" hitabının daha nazik olduğunu, sitenin "Lei"ye geçmesinin daha iyi olacağını savundu. Tomás, sitede yüzlerce "voi" olduğu için atölyenin "voi"ye çekilmesinin daha az iş olduğunu söyledi. Karar: tek hitap seçilsin. Tercih "voi", çünkü İtalyan HoReCa B2B sitelerinde yaygın ve iş yükü az.

**Departman kararı:** İtalyanca atölye metni siteyle aynı hitap ve aynı terimlere getirilmeli. Özel koku palet bilgisi tek ve net olmalı. Kebab vurgusu Akdeniz mutfağına göre yerelleştirilmeli.

### 5. SEO

**Katılanlar:** Álvaro Méndez (teknik SEO), Francesca Ricci (içerik SEO, IT), Diego Herrera (anahtar kelime analisti)

**Tutanak:**
- **Diego:** İspanya'da restoran poşet mendili için en çok kullanılan ifadelerden biri "toallitas refrescantes" (ve "toallitas refrescantes personalizadas"). ES ana sayfada ve 27 ES alt sayfasının hiçbirinde bu ifade geçmiyor (0 kullanım). "Toallita húmeda" 121 kez geçiyor ama İspanya'da bu ifade daha çok bebek ve kozmetik mendili aramalarıyla yarışıyor. "Monodosis" da hiç geçmiyor.
- **Francesca:** İtalyancada "salviette rinfrescanti" doğru seçim. Restoran dünyasında, özellikle balık restoranlarında yaygın olan "salviettine al limone" ifadesi ise hiç geçmiyor (0), oysa sitede limon kokusu var. Bu ifade rahatlıkla eklenebilir.
- **Álvaro:** Önizlemede IT ana sayfanın başlığı ve açıklaması İngilizce: `<title>Custom Printed Wet Wipes & Refreshing Towels | HijyenLab` (`ana-sayfa/it/index.html`). IT ürün ve blog sayfalarında da aynı İngilizce başlık var. ES alt sayfaların hepsinde ise ana sayfa başlığı ("Fabricante de toallitas húmedas con logo") tekrar ediyor. Teslim dosyası `hijyenlab-seo-basliklar.txt` doğru İtalyanca başlığı içeriyor ("Salviette rinfrescanti personalizzate con logo"). Yani sorun yalnızca önizlemede. Ancak önizleme linki paylaşılırsa sekmede ve paylaşım kartında İngilizce görünür. WordPress kurulumunda her sayfaya Yoast başlığının girildiği mutlaka kontrol edilmeli.
- **Álvaro:** Teslimdeki şirket işaretlemesi (`hijyenlab-baslik-kodu.html`) bütün dillerde Türkçe açıklama ("İstanbul merkezli logolu rulo ıslak havlu…") ve Türkçe ürün kataloğu ("Logolu rulo ıslak havlu", "Ürünler") veriyor. Google İspanyolca sonuçlarda bu metni kullanmaz ama yanlış dil sinyali vermemek için dile göre metin verilmeli.
- **Álvaro:** Önizlemede ürün işaretlemesindeki görsel adresi bozuk: `"image": "https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…"` (ES rollo, IT oshibori). Teslim dosyasında doğru (`https://www.hijyenlab.com/wp-content/uploads/...`). Önizlemeyi düzeltmeye gerek yok, yalnızca not.
- **Francesca:** 21 blog yazısının hepsi aynı gün tarihli (`datePublished: 2026-12-06`, ES ve IT'de 42 kayıt). Hepsini tek gün yayınlamak yerine haftalara yaymak, içerik tazeliği açısından daha iyi görünür.
- **Diego:** ES SEO başlıklarında marka eki tutarsız. "Oshibori con logotipo · Toalla caliente 100% algodón" ve "Calentador de toallas húmedas BM41 con termostato" başlıklarında "| HijyenLab" yok, diğerlerinde var.
- **Anlaşma:** hreflang ve canonical WPML/Yoast'a bırakılmış, talimatta doğru anlatılmış. Kurulumdan sonra kontrol edilecek.
- **Ayrışma:** Diego "toallitas refrescantes" ifadesinin ES ana başlığa girmesini istedi. Álvaro mevcut başlığın da iyi olduğunu, ifadenin önce H2'lere, SSS'ye ve rulo/mendil sayfalarının açıklamalarına girmesini önerdi. Uzlaşma: başlığı A/B denemesiyle değiştirmek, metne hemen eklemek.

**Departman kararı:** Eksik yerel arama ifadeleri metinlere eklenmeli. Şirket işaretlemesi dile göre hazırlanmalı. Kurulumda başlıklar sayfa sayfa kontrol edilmeli.

### 6. Performans ve teknik altyapı

**Katılanlar:** Roberto Lanza (performans), Inés Calvo (frontend)

**Tutanak:**
- **Roberto:** Lighthouse telefonda performansa 93 verdi. İlk içerik 2,0 saniyede, en büyük içerik (LCP) 3,0 saniyede görünüyor. LCP, 2,5 saniyelik "iyi" sınırının biraz üstünde. En büyük engel Google Fonts stil dosyası: yaklaşık 840 ms sayfa çizimini bekletiyor. WordPress'te yazı tipi sitenin kendi sunucusundan yüklenirse bu süre kaybolur.
- **Inés:** 22 sayfa ve ekran genişliği ölçümünde konsol hatası ve 400+ hata kodlu istek yok. Yalnızca önizlemede `favicon.ico` 404 veriyor (WordPress'te olmaz) ve atölyede `/api/lead-capabilities` 404 veriyor (önizlemede sunucu olmadığı için beklenen bir durum).
- **Roberto:** Bazı görsellerin gerçek boyutu gösterildiği boyuttan çok büyük. Örnek: Pantone Aqua Splash görseli 1282 piksel ama ekranda 124–163 piksel. İhracat haritası 1440 piksel, telefonda 358 piksel. Ancak dosyalar çok küçük (8–55 KB), etkisi düşük. Lighthouse "görsel teslimatında ~414 KB tasarruf" öneriyor.
- **Anlaşma:** Ciddi bir teknik sorun yok. Yalnızca yazı tipi iyileştirmesi önerilecek.

**Departman kararı:** Önem düşük. Kurulumda yazı tipi yerel yüklenmeli ve görsellere `srcset` eklenmeli.

### 7. Erişilebilirlik

**Katılanlar:** Sofía Prieto (WCAG uzmanı), Luca Ferraro (ekran okuyucu testi)

**Tutanak:**
- **Sofía:** axe testi (WCAG 2.2 AA) ES ve IT ana sayfada yalnızca bir kural ihlali buldu: Pantone yıl etiketleri ("2021, 2022 …") gri (#8a949e) beyaz zeminde, kontrast 3,08:1. Gereken oran 4,5:1. ES ve IT'de 8'er öğe etkileniyor (`es-pantone-1280.png`). ES rulo, IT Oshibori ve ES blog sayfalarında ihlal yok.
- **Luca:** Form etiketleri doğru: "Nombre y apellidos *" ve "Teléfono *" alanları `<label>` içinde. `autocomplete="name"` ve `autocomplete="tel"` var. Robot tuzağı alanı `aria-hidden` ve `tabindex=-1` ile gizlenmiş. Dil bağlantılarında `lang` niteliği var. Arapça sayfa `dir="rtl"`. Referans kaydırmasında "Pausar el desplazamiento" düğmesi var. Bunların hepsi iyi.
- **Sofía:** Rozet ve sertifika metinleri 10,5–12 piksel. Kural ihlali değil ama okunması zor. Ayrıca "Página del producto →" bağlantılarının dokunma yüksekliği 19 piksel. 24 piksellik minimumu genişlik sayesinde karşılıyor ama sınırda.
- **Anlaşma:** Kontrast düzeltilmeli. Küçük yazılar 13 pikselin üstüne çıkarılmalı.

**Departman kararı:** Önem orta. Tek bir renk kodu değişikliği yeterli (ör. #5f6b76).

### 8. Dönüşüm ve analitik

**Katılanlar:** Martina Galli (CRO), Hugo Serrano (analitik)

**Tutanak:**
- **Hugo:** Form gönderilince dataLayer'a `hl_form` olayı düşüyor. Çerez seçimi `hl_cerez_secimi` olarak kaydediliyor. Teslimdeki ana sayfada WhatsApp, e-posta, telefon, numune, atölye, tekrar sipariş ve dil seçimi olayları tanımlı. Ölçüm altyapısı yeterli.
- **Martina:** Formun başlığı "Déjenos sus datos y le llamaremos" ("bilgilerinizi bırakın, sizi arayalım") diyor. "Enviar"a basınca ise WhatsApp açılıyor ve müşterinin mesajı kendisinin göndermesi gerekiyor. Form bilerek sade tutulmuş, bunu hata saymıyoruz. Ancak beklenti ile davranış arasında küçük bir fark var. Düğme yazısı "Enviar por WhatsApp" olabilir. Başlık "Le contactamos por WhatsApp o teléfono" olabilir.
- **Martina:** Özel koku palet çelişkisi (bulgu 02) teklif aşamasında güven kaybettirir. Çünkü fiyat görüşmesi tam bu rakam üzerinden yapılır.
- **Hugo:** Teslim dosyası `hijyenlab-form-eposta.php` formun e-postaya da gitmesini sağlıyor. Müşteri WhatsApp'ı kapatsa bile talep kaybolmuyor. Bu iyi.
- **Ayrışma:** Martina, İspanyol alıcı için "precio orientativo" (yaklaşık fiyat aralığı) gösterilmesini önerdi. Hugo, siparişe özel fiyatlandırma yapıldığı için bunun risk olduğunu söyledi. Karar: bulgu olarak yazılmadı, yalnızca fikir olarak not edildi.

**Departman kararı:** Form metni küçük bir değişiklikle davranışa uydurulmalı. Palet çelişkisi giderilmeli.

### 9. Sosyal medya ve paylaşım

**Katılanlar:** Valeria Moretti (sosyal medya), Rubén Castillo (LinkedIn B2B)

**Tutanak:**
- **Rubén:** Sitede ve şirket işaretlemesinde (`sameAs`) yalnızca Instagram (@hijyenlab) ve X (@hijyenlab) var. İspanya ve İtalya'da otel zinciri satın almacısına ve F&B müdürüne ulaşmanın ana kanalı LinkedIn. LinkedIn şirket sayfası yok ya da sitede gösterilmiyor.
- **Valeria:** Paylaşım görseli talimatı (`ELLE_KURULUM_TALIMATI.txt`, 83. satır) "Paylaşım görseli yabancı dillerde: hijyenlab-paylasim-1200x630-en.jpg" diyor. ES veya IT sayfası WhatsApp ya da LinkedIn'de paylaşıldığında kartta İngilizce metin çıkacak ("Custom printed wet towels & Oshibori … Free samples"). Ürün sayfaları ve blog yazıları için ayrı paylaşım görseli talimatı yok. Bloglar WordPress'te "sayfa" olarak kuruluyor, öne çıkan görsel girilmezse hepsi aynı genel görselle paylaşılacak.
- **Valeria:** Paylaşım görselinin kendisi iyi: logo, açık mesaj, Oshibori fotoğrafı.
- **Anlaşma:** ES ve IT için birer yerel paylaşım görseli hazırlanmalı. Her blog yazısının kendi görseli Yoast'taki "Sosyal" sekmesine girilmeli.

**Departman kararı:** Önem orta. Bunlar düşük maliyetli ama paylaşımda görünürlüğü doğrudan artıran işler.

---

## Firma yönetimi birleşik değerlendirmesi

Yönetim kurulu (Lucía Ferrer, Chiara Rossi, Álvaro Méndez) dokuz departmanın raporunu birleştirdi.

- **Ortak görüş:** Site teknik ve görsel olarak güçlü. Asıl iyileştirme alanı İspanya ve İtalya pazarına uyum: dil, arama ifadeleri, Türkiye vurgusu ve harita.
- **Çakışan bulgular birleştirildi:**
  - Palet çelişkisini İçerik ve Dönüşüm departmanları ayrı ayrı yazmıştı, tek bulgu yapıldı.
  - Atölye uyumsuzluğunu UX ve İçerik departmanları ayrı ayrı yazmıştı, iki ayrı bulgu olarak tutuldu: görsel uyum (UX) ve dil uyumu (İçerik).
- **Önem tartışması:**
  - Önizlemedeki İngilizce IT başlığını SEO "yüksek" önerdi. Teslim dosyalarında doğru olduğu için yönetim "orta"ya indirdi.
  - "Toallitas refrescantes" eksikliği "yüksek" kaldı, çünkü İspanya trafiğini doğrudan etkiliyor.

---

## Bulgular (özet tablo)

| No | Departman | Bulgu | Önem |
|---|---|---|---|
| 01 | İçerik | İtalyanca atölye "Lei" hitabı ve farklı ürün adları kullanıyor ("salvietta umidificata", "Profumo"), site ise "voi", "salvietta rinfrescante", "Profumazione" kullanıyor | yüksek |
| 02 | SEO | ES'de "toallitas refrescantes" (ve "monodosis") hiç geçmiyor (0 kullanım) | yüksek |
| 03 | İçerik/Dönüşüm | Özel koku en az siparişi: ana sayfada 2 palet (tüm ürünler), Oshibori sayfalarında 1 palet (ES, IT, EN, DE) | orta |
| 04 | SEO | Önizlemede IT ana sayfa ve IT alt sayfaların başlığı ve açıklaması İngilizce, ES alt sayfaların hepsinde ana sayfa başlığı var | orta |
| 05 | SEO | IT'de "salviettine al limone" ifadesi yok | orta |
| 06 | Strateji | Hero "instituciones de Turquía", ürün sayfası "A toda Turquía…" diyor, AB'ye taşıma süresi bilgisi ana sayfada yok | orta |
| 07 | Strateji | İhracat haritasında İspanya ve İtalya yok, başlık ise "Exportamos a todos los países" | orta |
| 08 | İçerik | "Kebab" vurgusu ES ve IT başlıklarında ve ürün sayfasında, Akdeniz karşılıkları yok | orta |
| 09 | Strateji | ES ve IT harita listesinde "Chipre del Norte / Cipro del Nord" var, Yunancada çıkarılmış | orta |
| 10 | Mobil | Mobil menüde Blog, ürün sayfaları, teklif ve numune bağlantısı yok | orta |
| 11 | UX | Gömülü atölye telefonda ikinci logo ve şirket unvanı, farklı yazı tipi ve üst üste binen düğme gösteriyor | orta |
| 12 | UX/Mobil | Ürün kartlarındaki paket görselleri telefonda çok küçük | orta |
| 13 | Erişilebilirlik | Pantone yıl etiketlerinde kontrast 3,08:1 (gereken 4,5:1) | orta |
| 14 | Sosyal | ES ve IT'de İngilizce paylaşım görseli kullanılacak, blog ve ürün sayfaları için görsel talimatı yok | orta |
| 15 | Sosyal | LinkedIn bağlantısı yok (sitede ve sameAs'ta yalnızca Instagram ve X var) | orta |
| 16 | SEO | Şirket işaretlemesi (Organization ve katalog) bütün dillerde Türkçe | orta |
| 17 | Mobil | IT blog tablosu telefonda sağdan kesik, kaydırma ipucu yok | düşük |
| 18 | UX | Başlık ve tablolarda otomatik heceleme ("ro-llo", "personaliz-zati", "en-vase") | düşük |
| 19 | Erişilebilirlik | 10,5–12 piksel yazılar (rozetler, sertifika açıklamaları) | düşük |
| 20 | İçerik | Birebir çeviri kalıplar: "Soluciones sanas e higiénicas", "Valioso incluso después de usarlo", "Soluzioni sane e igieniche" | düşük |
| 21 | İçerik/SEO | Meta açıklama, alt metin ve blog SEO başlıklarında cümle içinde büyük harfli "Oshibori" | düşük |
| 22 | SEO | 21 blog yazısının hepsi aynı gün tarihli (2026-12-06) | düşük |
| 23 | SEO | ES SEO başlıklarında "| HijyenLab" eki tutarsız | düşük |
| 24 | Performans | Google Fonts sayfa çizimini yaklaşık 840 ms bekletiyor, telefonda LCP 3,0 sn | düşük |
| 25 | Dönüşüm | Form başlığı "le llamaremos" diyor, düğme WhatsApp açıyor (iyileştirme önerisi) | düşük |
| 26 | Mobil | ES sayfasında İngilizce tarayıcıda hero'nun üstünde "This page is also available in English" şeridi çıkıyor | düşük |
| 27 | SEO/Teknik | Önizlemede ürün işaretlemesinin görsel adresi bozuk ve dil seçici ürün karşılığına değil ana sayfaya gidiyor (teslimde ve WPML'de çözülecek, kurulumda kontrol edilmeli) | düşük |

### Bulgu ayrıntıları ve kanıtlar

**01 — İtalyanca atölye ile site arasında hitap ve terim farkı (yüksek)**
- **Nerede:** `cok-dil/?lang=it`
- **Kanıt:** Atölyede "Il design della salvietta da qualsiasi immagine del logo che possiede", "Desidera vedere prima il prodotto? Richieda un campione gratuito", "Salvietta umidificata in rotolo 25 × 30 cm" ve adım adı "Profumo" yazıyor. Site ana sayfası ise "Richiedete un preventivo con il vostro logo", "Salvietta rinfrescante in rotolo", "Profumazioni" kullanıyor. Ekran görüntüsü: `it-atolye-390.png`
- **Öneri:** Atölyenin İtalyanca metinlerini "voi" hitabına ve "salvietta rinfrescante" / "profumazione" terimlerine çevirin.

**02 — "Toallitas refrescantes" eksik (yüksek)**
- **Nerede:** ES ana sayfa ve tüm `sayfa/es/`
- **Kanıt:** Metin taramasında "toallitas refrescantes" 0, "monodosis" 0, "toallita húmeda" 121, "toalla húmeda" 260 kez geçiyor.
- **Öneri:** Rulo ve mendil sayfalarının açıklamalarına, ana sayfa SSS'ye ve ürünler H2'sinin alt metnine "toallitas refrescantes personalizadas (monodosis)" ifadesini ekleyin. Bir blog başlığında da kullanın.

**03 — Özel koku palet çelişkisi (orta)**
- **Nerede:** ES ve IT ana sayfa koku kutusu ile `sayfa/es/oshibori`, `sayfa/it/oshibori` (aynısı `en/oshibori-towels` ve `de/oshibori-tuecher`)
- **Kanıt:**
  - Ana sayfada: "Creamos una fragancia exclusiva para su marca, en todos los productos, a partir de 2 palés."
  - Oshibori sayfalarında: "Para oshibori, creamos una fragancia exclusiva para su marca a partir de 1 palé." / "a partire da un minimo di 1 pallet".
  - Ekran görüntüleri: `it-ana-ozel-koku.png`, `it-oshibori-ozel-koku.png`
- **Öneri:** Hangisi doğruysa her yerde onu yazın. Oshibori'de 1 palet bilinçli bir istisnaysa ana sayfaya "(Oshibori: 1 palé)" notunu ekleyin.

**04 — Önizlemede başlıklar (orta)**
- **Nerede:** `ana-sayfa/it/index.html` ve IT/ES alt sayfalar
- **Kanıt:**
  - IT ana sayfa: `<title>Custom Printed Wet Wipes &amp; Refreshing Towels | HijyenLab`. IT oshibori, IT rotolo ve IT blog sayfalarında da aynı başlık var.
  - ES alt sayfalarda başlık hep "Fabricante de toallitas húmedas con logo | HijyenLab".
  - Teslimdeki `hijyenlab-seo-basliklar.txt` dosyasında IT başlığı doğru: "Salviette rinfrescanti personalizzate con logo | HijyenLab".
- **Öneri:** Önizlemeyi paylaşmadan önce düzeltin. WordPress kurulumunda her sayfanın Yoast başlığının girildiğini tek tek kontrol edin.

**05 — "Salviettine al limone" eksik (orta)**
- **Nerede:** `ana-sayfa/it/` ve `sayfa/it/`
- **Kanıt:** Bu ifade 0 kez geçiyor. Sitede "Limone" kokusu var.
- **Öneri:** Mendil sayfasına ve koku bölümüne "salviettine al limone personalizzate" ifadesini ekleyin.

**06 — Türkiye vurgusu ve taşıma süresi (orta)**
- **Nerede:** ES ve IT ana sayfa hero'su, ES rollo sayfasındaki "¿Cómo hacer un pedido?" bölümünün 4. adımı
- **Kanıt:**
  - Hero: "…elegido por los principales hoteles e instituciones de Turquía."
  - Ürün sayfası: "Entrega: A toda Turquía y a cualquier país del mundo."
  - Ana sayfa yalnızca "transporte internacional no incluido" diyor.
  - Ekran görüntüleri: `es-rollo-390-pano1.png`, `es-ana-1280-ilk.png`
- **Öneri:** Hero'da "elegido por cadenas internacionales como Hilton, Marriott y Four Seasons" gibi bir ifade kullanın. Teslim adımında "Enviamos a toda Europa…" deyin. Atölyedeki "El plazo de transporte se indica en su presupuesto" cümlesini ana sayfaya da ekleyin.

**07 — Haritada İspanya ve İtalya yok (orta)**
- **Nerede:** ES ve IT ana sayfa, "Exportamos a todos los países" bölümü
- **Kanıt:** Harita listesi şöyle: Canadá, Estados Unidos, Francia, Bélgica, Austria, Reino Unido, Serbia, Bulgaria, Grecia, Catar, Kuwait, Irak, Noruega, Chipre del Norte, Georgia, Uzbekistán, Turkmenistán, Azerbaiyán, Estonia, Letonia, Egipto, Hungría, Polonia (23 ülke). İspanya ve İtalya listede yok. Ekran görüntüsü: `es-sertifika-harita-1280.png`
- **Öneri:** Bu ülkelere sevkiyat yapıldıysa haritaya ekleyin. Yapılmadıysa başlığı "Ya exportamos a 23 países, también a la UE" gibi kanıtlanabilir bir ifadeye çevirin.

**08 — Kebab vurgusu (orta)**
- **Nerede:** ES rollo sayfası "¿Para quién es?" bölümü, ES blog `toallas-humedas-kebab-parrilla-y-pescado`, IT blog `salviette-per-ristoranti-di-kebab-e-pesce`
- **Kanıt:**
  - ES ürün sayfası: "sobre todo en restaurantes de carne, pescado y kebab"
  - ES blog H1: "Toallas húmedas en restaurantes de kebab, carne y pescado"
  - IT blog H1: "Salviette rinfrescanti per ristoranti di kebab, griglierie e ristoranti di pesce"
  - ES sayfalarda "kebab" 28 kez geçiyor.
- **Öneri:** ES'de "marisquerías, asadores y chiringuitos", IT'de "ristoranti di pesce, frutti di mare e griglierie" kullanın. Blog adresi de buna göre yerelleştirilebilir.

**09 — "Chipre del Norte / Cipro del Nord" (orta)**
- **Nerede:** ES ve IT ana sayfa, harita ülke etiketleri
- **Kanıt:** `<title>Chipre del Norte` (ES) ve `<title>Cipro del Nord` (IT) duruyor. Yunanca listede bu madde yok.
- **Öneri:** AB pazarına giden ES ve IT sürümlerinde Yunancadaki gibi çıkarın.

**10 — Mobil menü eksik (orta)**
- **Nerede:** ES ve IT ana sayfa, telefon görünümü
- **Kanıt:** Menüde yalnızca Productos, Referencias, Certificados, Contacto ve 11 dil var. Ekran görüntüsü: `es-menu-390.png`
- **Öneri:** Menüye "Pedir presupuesto" (vurgulu), "Muestras gratis", "Blog" ve ürün sayfaları ekleyin. Dil listesini tek bir "Idioma" açılır menüsüne alın.

**11 — Gömülü atölyenin görünümü (orta)**
- **Nerede:** ES ana sayfa, "Abrir el Estudio de diseño" açıldıktan sonra, telefon görünümü
- **Kanıt:** İkinci bir HijyenLab logosu ve "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." unvanı görünüyor. Yazı tipi sitenin Blinker yazı tipi değil. "Seguir en la página" düğmesi "¿Necesita ayuda?" şeridinin üstüne biniyor. Ekran görüntüsü: `es-ana-atolye-acik-390.png`
- **Öneri:** Gömülü modda atölyenin kendi başlığını gizleyin, Blinker yazı tipini kullanın, yüzen düğmeleri tek bir yerde toplayın. Bu öneri atölye ekibine iletilmeli.

**12 — Ürün kartı görselleri küçük (orta)**
- **Nerede:** ES ve IT ana sayfa, `#product`, telefon görünümü
- **Kanıt:** İki sütunlu kartlarda paket görselleri yaklaşık 60 piksel yüksekliğinde. Ekran görüntüsü: `es-urunler-390.png`
- **Öneri:** Telefonda tek sütun ve tam genişlik görsel kullanın, ya da paket görselini en az iki katına büyütün.

**13 — Pantone yıl etiketlerinde kontrast (orta)**
- **Nerede:** ES ve IT ana sayfa, `.yr-m b` (Pantone yıl etiketleri)
- **Kanıt:** axe sonucu: "insufficient color contrast of 3.08 (foreground #8a949e, background #ffffff, 13px)". Her dilde 8 öğe. Ekran görüntüsü: `es-pantone-1280.png`
- **Öneri:** Rengi #5f6b76 ya da daha koyu bir tonla değiştirin.

**14 — Paylaşım görselleri (orta)**
- **Nerede:** `calisma/teslim/ELLE_KURULUM_TALIMATI.txt`, 73. ve 83. satırlar
- **Kanıt:** Yalnızca `hijyenlab-paylasim-1200x630.jpg` (TR) ve `hijyenlab-paylasim-1200x630-en.jpg` var. Yabancı dillerin hepsine EN görsel öneriliyor. Teslimdeki ürün ve blog HTML dosyalarında paylaşım etiketi yok (0) ve görsel talimatı yok.
- **Öneri:** ES ("Toallitas refrescantes y oshibori con su logotipo · Muestras gratis") ve IT ("Salviette rinfrescanti e oshibori personalizzati · Campioni gratuiti") için paylaşım görseli hazırlayın. Her ürün ve blog sayfasında, kendi ana görselini Yoast'taki "Sosyal" sekmesine girin.

**15 — LinkedIn yok (orta)**
- **Nerede:** İletişim bölümü "Síganos", alt bilgi, `hijyenlab-baslik-kodu.html` içindeki `sameAs`
- **Kanıt:** Yalnızca `https://www.instagram.com/hijyenlab/` ve `https://x.com/hijyenlab` var.
- **Öneri:** LinkedIn şirket sayfası açın. Sitede ve `sameAs` listesinde gösterin. İspanya ve İtalya'daki F&B müdürlerine LinkedIn üzerinden ulaşın.

**16 — Şirket işaretlemesi Türkçe (orta)**
- **Nerede:** `calisma/teslim/hijyenlab-baslik-kodu.html`
- **Kanıt:** `"description":"İstanbul merkezli logolu rulo ıslak havlu…"`, `"OfferCatalog","name":"Ürünler"`, `"name":"Logolu rulo ıslak havlu"` ifadeleri bütün dillerde aynı.
- **Öneri:** Açıklama ve katalog adlarını mevcut `dil` değişkenine göre ilgili dilden verin.

**17 — Blog tablosu kesik (düşük)**
- **Nerede:** `sayfa/it/blog/quante-salviette-servono-al-mese/`, telefon görünümü
- **Kanıt:** 5. sütun görünmüyor. Ekran görüntüsü: `it-blog-tablo-390.png`
- **Öneri:** Tablonun sağına bir gölge ya da "← scorri →" ipucu ekleyin, veya telefonda tabloyu kart görünümüne çevirin.

**18 — Otomatik heceleme (düşük)**
- **Kanıt:** "Toallas húmedas en ro-llo" (`es-rollo-1280-ilk.png`), "Oshibori personaliz-zati" (`it-oshibori-390-pano0.png`), teknik tabloda "en-vase" ve "Man-darina" (`es-rollo-390-pano0.png`)
- **Öneri:** Başlıklar ve tablolar için `hyphens: none` kullanın.

**19 — Küçük yazılar (düşük)**
- **Kanıt:** Telefonda "El más solicitado" 10,5 piksel. "ISO 9001:2015 Gestión de la calidad" gibi sertifika açıklamaları 11,5 piksel.
- **Öneri:** En küçük yazı boyutu 13 piksel olsun.

**20 — Birebir çeviri kalıplar (düşük)**
- **Kanıt:** ES ve IT hero: "Soluciones sanas e higiénicas" / "Soluzioni sane e igieniche". ES geri dönüşüm başlığı: "Valioso incluso después de usarlo".
- **Öneri:** "Higiene y frescor en cada mesa" / "Igiene e freschezza a ogni tavolo" ve "Reciclable también después de usarse" gibi doğal ifadeler kullanın.

**21 — Cümle içinde büyük harfli "Oshibori" (düşük)**
- **Kanıt:**
  - ES ana sayfa meta açıklaması: "…toallitas y Oshibori con su logotipo…"
  - ES blog SEO başlığı: "¿Qué es el Oshibori? Guía…" (H1 ise "¿Qué es el oshibori?")
  - ES blog ana sayfası alt metni: "¿Qué es el Oshibori?"
- **Öneri:** Meta açıklamalarda, alt metinlerde ve SEO başlıklarında da küçük harf kuralını uygulayın.

**22 — Bütün bloglar aynı tarihli (düşük)**
- **Kanıt:** ES ve IT'deki 42 kaydın hepsinde `"datePublished": "2026-12-06"`.
- **Öneri:** Yazıları 2–3 ay içinde haftada 2 yazı olacak şekilde yayınlayın.

**23 — Marka eki tutarsız (düşük)**
- **Nerede:** `yeni-sayfalar/seo-basliklar-ve-adresler.txt`
- **Kanıt:** ES oshibori başlığı "Oshibori con logotipo · Toalla caliente 100% algodón", ES ısıtıcı başlığı "Calentador de toallas húmedas BM41 con termostato". İkisinde de "| HijyenLab" yok, diğer başlıklarda var.
- **Öneri:** 60 karakteri aşmayacak şekilde ekleyin, ya da bilinçli tercihse olduğu gibi bırakın.

**24 — Yazı tipi gecikmesi (düşük)**
- **Kanıt:** Lighthouse "render-blocking: fonts.googleapis.com/css2?family=Blinker … 842 ms". Telefonda LCP 3,0 sn.
- **Öneri:** WordPress'te Blinker yazı tipini sitenin kendi sunucusundan yükleyin ve `preload` ekleyin.

**25 — Form metni (düşük, iyileştirme)**
- **Kanıt:** Başlık "Déjenos sus datos y le llamaremos", düğme "Enviar". Gönderince WhatsApp açılıyor. Ekran görüntüleri: `es-iletisim-390.png`, `es-form-gonder-390.png`
- **Öneri:** Düğmeyi "Enviar por WhatsApp" / "Invia su WhatsApp" yapın, alt metne "le contactamos en menos de 2 horas" ekleyin.

**26 — İngilizce dil öneri şeridi (düşük)**
- **Kanıt:** Tarayıcı dili İngilizce olan bir ziyaretçi ES sayfasında hero'nun üstünde "This page is also available in English. View in English" şeridini görüyor (`es-ana-390-ilk.png`). Tarayıcı dili İspanyolca olduğunda çıkmıyor (`es-ana-390-yerel-ilk.png`).
- **Öneri:** Ziyaretçi bir dil sayfasına doğrudan (aramadan) geldiyse şeridi göstermeyin, ya da şeridi sayfanın altına taşıyın.

**27 — Önizlemeye özgü teknik notlar (düşük)**
- **Kanıt:**
  - `sayfa/es/toallas-humedas-rollo` ürün işaretlemesinde `"image": "https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…"` var. Teslim dosyasında adres doğru.
  - Ürün ve blog sayfalarındaki dil seçici `ana-sayfa/<dil>/` adresine gidiyor, ilgili ürünün o dildeki sayfasına gitmiyor.
- **Öneri:** WPML kurulduktan sonra ES rulo sayfasından IT'ye geçince `/it/salviette-rinfrescanti-in-rotolo/` adresine gidildiğini kontrol edin. Google'ın Zengin Sonuç Testi ile ürün görseli adresini doğrulayın.

---

## Öncelik sırasına göre yapılacaklar

**Hemen (bu hafta)**
1. Özel koku palet bilgisini tek ve net yapın (03).
2. İtalyanca atölye metinlerini "voi" hitabına ve site terimlerine çevirin (01). Bu iş atölye ekibine iletilmeli.
3. ES metinlerine "toallitas refrescantes (monodosis)", IT metinlerine "salviettine al limone" ifadelerini ekleyin (02, 05).
4. Önizlemedeki IT başlıklarını düzeltin ve kurulum kontrol listesine "her sayfanın Yoast başlığı" maddesini ekleyin (04).

**Kısa vadede (2–3 hafta)**
5. Hero ve ürün sayfalarında Türkiye vurgusunu uluslararası zincir ve AB sevkiyatı vurgusuyla değiştirin. Taşıma süresi cümlesini ekleyin (06).
6. Harita ile "her ülke" iddiasını uyumlu hâle getirin. ES ve IT'den "Kuzey Kıbrıs"ı çıkarın (07, 09).
7. Kebab vurgusunu Akdeniz mutfağına göre yerelleştirin (08).
8. Mobil menüye teklif, numune, blog ve ürün bağlantılarını ekleyin (10).
9. ES ve IT paylaşım görsellerini hazırlayın. Ürün ve blog sayfalarına ayrı paylaşım görseli girin (14).
10. LinkedIn şirket sayfası açın, sitede ve `sameAs` listesinde gösterin (15).
11. Pantone etiket kontrastını düzeltin (13).
12. Telefonda ürün kartı görsellerini büyütün (12).

**Orta vadede**
13. Gömülü atölyeyi siteyle görsel olarak birleştirin (11).
14. Şirket işaretlemesini dile göre hazırlayın (16).
15. Blog yayınlarını takvime yayın (22). Akdeniz'e özel yeni konular ekleyin: chiringuito ve beach club, marisquería, ristorante di pesce.
16. Yazı tipini yerel yükleyin, görsellere `srcset` ekleyin (24).

**Küçük düzeltmeler (fırsat buldukça)**
17. Bulgu 17, 18, 19, 20, 21, 23, 25, 26 ve 27.
