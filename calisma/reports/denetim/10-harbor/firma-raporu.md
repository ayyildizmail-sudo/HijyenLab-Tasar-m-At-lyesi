# Harbor B2B — HijyenLab Site Denetimi (Firma Raporu)

**Firma:** Harbor B2B: ihracat yapan üreticiler için B2B müşteri adayı (lead) ve sosyal medya büyümesi üzerine çalışan web ajansı. Odak dillerimiz İngilizce, Almanca, Fransızca ve İspanyolca; Arapça (sağdan sola yazım) ve İtalyanca da örnek olarak incelendi.

**Denetim tarihi:** 9 Aralık 2026
**Bakılan kaynaklar:** yerel önizleme kopyası (canlı siteyle aynı), WordPress teslim dosyaları (`calisma/teslim`), tasarım atölyesi (`cok-dil/`).
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/10-harbor/` (aşağıda yalnızca dosya adlarını yazdık; hepsi bu klasörde).

---

## 1. Genel puan: **7,8 / 10**

Site, Türkiye'den çıkıp Avrupa'ya satış yapmak isteyen bir üretici için ortalamanın çok üstünde. Ürün bilgileri net: ölçüler, koli ve palet miktarları, teslim şekilleri (EXW/FCA/FOB/CIF/DAP), üretim süresi, sertifikalar ve numune koşulları açıkça yazılmış. On bir dilin hepsi kendi diliyle yazılmış gibi okunuyor; Almancada "Sie", Fransızca ve İspanyolcada resmî hitap tutarlı kullanılmış. Teknik altyapı da temiz: 321 sayfada kırık bağlantı yok, konsol hatası yok, görsellerin hepsinde açıklama metni var. Puanı aşağı çeken konular şunlar: yurt dışındaki alıcının güvenini kanıtla sağlayacak öğeler eksik (indirilebilir sertifika belgeleri, referansların hangi ülke ya da otelde olduğu bilgisi), LinkedIn hiç yok, tasarım atölyesi ana siteyle aynı marka gibi görünmüyor ve içinde ölçüm yok, paylaşım kartları da yabancı dillere uyarlanmamış.

## 2. Güçlü yönler

1. **İhracat için gereken bilgiler hazır.** Sıkça Sorulan Sorular bölümünde teslim şekilleri (EXW, FCA, FOB, CIF, DAP), Euro palet ölçüsü (120×80 cm, yaklaşık 350 kg), en az 1 palet (36 koli, karışık olabilir), yaklaşık 25 günlük üretim süresi ve uluslararası kargonun fiyata dahil olmadığı yazıyor (ana-en-1280-tam.png). Bu kadar açık bilgi veren rakip pek yok.
2. **Ana sayfa görseli her dilde başka bir şehirden.** İngilizcede Londra'dan, Fransızcada Paris'ten bir sokak görünüyor (ana-en-1280-ust.png, tablet-fr-y0.png). Ziyaretçi sayfanın kendisi için hazırlandığını hissediyor.
3. **Çeviriler doğal ve tutarlı.** Yabancı dillerdeki sayfalarda Türkçe kelime kalmamış (yalnızca gizlilik metninde KVKK ve MERSİS adları var, ki bu doğru). Almancada "du", Fransızcada "tu", İspanyolcada "tú" hiç geçmiyor. Fransızcada soru ve iki nokta işaretinden önceki boşluk kuralına uyulmuş.
4. **Ürün sayfaları teknik bilgi bakımından güçlü.** Tablo halinde teknik özellikler, paketlerin gerçek oranlarıyla yan yana gösterimi, sıcak servis (70–80°C) ve soğuk servis (+4°C) anlatımı, sipariş adımları, Sıkça Sorulan Sorular ve ilgili blog yazılarına bağlantılar var (urun-en-rulo-1280-tam.png).
5. **Blog derli toplu.** Her dilde 21 yazı var. Hepsinde Google'ın okuduğu makale ve soru-cevap bilgisi (BlogPosting ve FAQPage), içindekiler düzeni ve ürün sayfalarına bağlantı bulunuyor (blog-en-hotcold-1280-tam.png).
6. **Altyapı temiz.** 321 sayfada kırık iç bağlantı yok, konsol hatası yok, 63 görselin hepsinde açıklama metni var. Ana sayfa telefonda yaklaşık 0,5 saniyede beliriyor; ekranın altındaki görseller ancak sayfa kaydırılınca yükleniyor.
7. **Erişilebilirlik iyi durumda.** Otomatik WCAG 2.2 taramasında ürün ve blog sayfalarında hiç hata çıkmadı. Kayan bölümlerin (referanslar ve ana görsel) durdurma düğmesi var. Arapçada sağdan sola düzen doğru çalışıyor, oklar ters yöne dönmüş (mob-ar-y1500.png).
8. **Ziyaretçinin nereye tıkladığı ölçülüyor.** WhatsApp, e-posta, telefon, atölye, numune, baskısız ürün, tekrar sipariş, dil seçimi ve form tıklamaları ayrı ayrı Google Analytics'e gidiyor. Çerez izni Google'ın izin modu (Consent Mode v2) ile doğru kurulmuş.

---

## 3. Departman toplantıları ve bulgular

> Ekran görüntülerinin hepsi şu klasörde: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/10-harbor/`

### 3.1 Strateji ve marka konumlandırma

**Bakılan sayfalar:** EN, DE, FR, ES ve AR ana sayfaları; EN rulo, DE Oshibori ve FR ısıtıcı ürün sayfaları.

**Toplantı tutanağı**
- *Strateji direktörü:* "Ana başlık 'Trusted by leading hotels and restaurants' iddialı ama yurt dışındaki bir satın almacı bunu nasıl doğrulayacak? Referans duvarında Hilton, Marriott, Four Seasons, Mandarin Oriental gibi logolar var, ama hangi otel ya da hangi ülke olduğu yazmıyor."
- *Marka uzmanı:* "Referansların çoğu Türkiye'den: Çırağan, Rixos, Titanic, Novikov Bodrum, İstanbul Valiliği, İBB. Bu bir zayıflık değil, ama açıkça yazılmalı. Mesela 'Hilton (İstanbul)' gibi."
- *İhracat danışmanı:* "'Exporting to every country' başlığının altında hangi ülkelere gerçekten gönderildiğini gösteren bir liste yok. Haritadaki çizgiler süs olarak kalıyor."
- *Marka uzmanı:* "Ana görselde Londra'daki çok tanınan bir binanın önünde dört farklı otel markasının paketi duruyor. Binayı tanıyan bir İngiliz alıcı bunun kurgu olduğunu hemen anlar."
- *Strateji direktörü:* "Teslim şekilleri ve palet bilgisi ise çok iyi. Bu kısmı öne çıkaralım."
- **Anlaşılan:** Referansların bağlamı ve ihracat kanıtı eklenmeli. **Ayrışılan:** Ana görseldeki tanınan bina. Marka uzmanı bunu düşük önemde bir risk olarak görüyor, strateji direktörü ise "duygusal etkisi daha ağır basıyor" diyerek değişiklik istemiyor. Karar: düşük önemde not olarak kalsın.

**Departman kararı:** Konumlandırma doğru ("üretici, ücretsiz numune, 2 saatte tasarım"). Eksik olan kanıt: hangi ülkelere satıldığı ve referansların hangi ülkede olduğu.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-01 | Referans logolarında hangi otel ve ülke olduğu yazmıyor; "Exporting to every country" iddiasının yanında ülke listesi ya da yurt dışı müşteri örneği yok | orta |
| 10-harbor-02 | Ana görselde tanınan bir binanın önünde dört ayrı otel markasının paketi duruyor; o binayı tanıyan alıcı bunun kurgu olduğunu anlayabilir | düşük |

- **01 kanıt:** EN ana sayfa "Our references" bölümü (ana-en-1280-tam.png, 3. ekran: Hilton, Marriott, Four Seasons, EDITION ve European Parliament logoları açıklamasız). "Exporting to every country / we can ship our products to any country" metninin yanında ülke adı yok.
  **Öneri:** Logoların altına küçük harfle şehir ya da ülke yazılsın. Sertifika bölümüne "Ülkelerimiz: …" diye bir satır eklensin. Yurt dışından tek bir kısa müşteri hikâyesi bile güveni çok artırır.
- **02 kanıt:** ana-en-1280-ust.png (St Pancras binasının önünde Sheraton, Swissôtel, Hilton ve Mövenpick paketleri).
  **Öneri:** Marka belirtmeyen bir otel ya da restoran ortamı görseli seçilebilir veya görsel olduğu gibi kalabilir. Bu bir tercih meselesi.

### 3.2 UX/UI tasarım

**Bakılan sayfalar:** Ana sayfa (1280 px), ürün sayfaları, blog listesi, tasarım atölyesi.

**Toplantı tutanağı**
- *Kıdemli UI tasarımcısı:* "Ana sitenin görsel dili güçlü: Blinker yazı tipi, kobalt mavisi, yumuşak kartlar. Ama atölyeye geçince Arial'e ve lacivert-bordo renklere dönüyor. Sanki başka bir şirkete geçmiş gibi oluyorsunuz."
- *UX araştırmacısı:* "Üst menüde yalnızca Products, References, Certificates ve Contact var. Blog yok, 'Free samples' yok, öne çıkan bir teklif düğmesi de yok. B2B ziyaretçisi en çok numune ve teklif arar."
- *UI tasarımcısı:* "Alt menünün sırası karışık: önce Oshibori, Isıtıcı, Blog geliyor, rulo havlu ise en sonda."
- *Görsel tasarımcı:* "Blog listesinde birçok kartta aynı paket görseli tekrar ediyor; kart görsellerinin yüksekliği de farklı. Liste tekdüze ve dağınık görünüyor."
- *UI tasarımcısı:* "Masaüstünde ana görselin altındaki 'aşağı kaydır' simgesi fotoğrafın köşesine biniyor."
- **Anlaşılan:** Atölyenin marka uyumu ve üst menüye teklif ya da numune düğmesi. **Ayrışılan:** Blog görselleri. Görsel tasarımcı her yazıya ayrı fotoğraf istiyor, UX araştırmacısı "önce ürün sayfaları" diyor. Karar: düşük önem.

**Departman kararı:** Ana site üst düzeyde. Atölye ile marka birliğini sağlamak ve üst menüye bir teklif düğmesi eklemek öncelikli.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-03 | Tasarım atölyesi farklı yazı tipi (Arial) ve farklı renklerle (lacivert #071e49, bordo) açılıyor; ana sitenin Blinker yazı tipi ve kobalt mavisi (#1638c4) yok | orta |
| 10-harbor-04 | Masaüstü üst menüde öne çıkan bir teklif ya da numune düğmesi ve Blog bağlantısı yok | orta |
| 10-harbor-05 | Alt menüde ürün bağlantıları dağınık sırada (Oshibori, Isıtıcı, Blog… en sonda rulo havlu, katlı havlu, mendil) | düşük |
| 10-harbor-06 | Blog listesinde aynı paket görseli birçok kartta tekrar ediyor, kart yükseklikleri farklı | düşük |
| 10-harbor-07 | Masaüstünde "Scroll down" simgesi ana fotoğrafın sol alt köşesine biniyor | düşük |

- **03 kanıt:** atolye-en-1280-ust.png ile ana-en-1280-ust.png karşılaştırması. `cok-dil` stil dosyalarında yazı tipi olarak yalnızca `Arial, sans-serif` ve sistem yazı tipi tanımlı.
  **Öneri:** Atölye ekibine Blinker yazı tipi ve kobalt renk kodları verilsin, düğme biçimleri ana siteyle aynı olsun.
- **04 kanıt:** ana-en-1280-ust.png. Üst menüde yalnızca 4 metin bağlantısı ve dil seçici var.
  **Öneri:** Sağ üste dolu renkli bir "Get a quote" ya da "Free samples" düğmesi eklensin, menüye "Blog" konsun.
- **05 kanıt:** ana-en-1280-tam.png, son ekran ("Menu" sütunu).
  **Öneri:** Ürünler, Hizmet, Kaynaklar (Blog, Sertifikalar) ve İletişim diye gruplara ayrılsın.
- **06 kanıt:** blog-fr-index-1280-tam.png.
  **Öneri:** Kart görsellerine sabit oran verilsin (ör. 4:3). Paket görseli tekrar edecekse en azından arka plan rengi değiştirilsin.
- **07 kanıt:** ana-en-1280-kaydirma-ikonu-yakin.png (`a.hl-asagi`, yaklaşık 640×710 noktası).
  **Öneri:** Simge biraz aşağı alınsın ya da 1280 px genişlikte gizlensin.

### 3.3 Mobil deneyim (telefon ve tablet)

**Bakılan sayfalar:** EN, DE ve AR ana sayfaları (390 px), FR ana sayfa (tablet, 820 px), DE Oshibori sayfası (390 px), atölye EN ve DE (390 px).

**Toplantı tutanağı**
- *Mobil ürün sorumlusu:* "Alttaki sabit şerit (WhatsApp, teklif, e-posta) çok iyi. Ama ilk açılışta çerez kutusu 'Get a quote with your logo' düğmesini kapatıyor."
- *Mobil tasarımcı:* "Atölyede, telefonda en az sipariş metni ekranın yarısı genişliğinde dar bir sütuna sıkışıyor, sağ taraf bomboş kalıyor. İngilizcede de Almancada da aynı."
- *QA uzmanı:* "'70–80°C' iki satıra bölünüyor: '70–' bir satırda, '80°C' diğerinde."
- *Mobil tasarımcı:* "'Yukarı çık' düğmesi ürün kartlarındaki 'Product page' bağlantısının üstüne biniyor."
- *Tablet uzmanı:* "820 px genişlikte ana görselin altındaki açıklama ve küçük not sayfanın yalnızca yarısını kullanıyor, düğme ise tam genişlikte. Hizalar birbirini tutmuyor."
- **Anlaşılan:** Atölyedeki dar sütun gerçek bir görüntü hatası, öncelikli. **Ayrışılan:** Çerez kutusu. Mobil ürün sorumlusu kutunun küçültülmesini istiyor, QA "bu yasal bir şerit, olduğu gibi kalsın" diyor. Karar: düşük önem, yalnızca kutu yüksekliğini azaltma önerisi.

**Departman kararı:** Ana sitenin telefon deneyimi güçlü. Atölyedeki dar metin sütunu düzeltilmeli, küçük taşmalar temizlenmeli.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-08 | Atölyede, telefonda en az sipariş metni yarım genişlikte dar bir sütuna sıkışıyor (EN ve DE) | orta |
| 10-harbor-09 | Telefonda "70–80°C" iki satıra bölünüyor | düşük |
| 10-harbor-10 | "Yukarı çık" düğmesi ürün kartlarındaki bağlantıların üstüne biniyor | düşük |
| 10-harbor-11 | Tablette (820 px) ana görsel altındaki metinler yarım genişlikte, düğme tam genişlikte | düşük |
| 10-harbor-12 | Telefonda ilk açılışta çerez kutusu ana teklif düğmesini kapatıyor | düşük |

- **08 kanıt:** atolye-en-390-tam.png ("The minimum order is 1 pallet…" metni yaklaşık 150 px genişlikte), atolye-de-390-tam.png ("Die Mindestbestellmenge beträgt…").
  **Öneri:** Atölye ekibine iletilsin: bu metin kutusu telefonda tam genişlikte olsun.
- **09 kanıt:** ana-en-390-tam.png, 2. ekran (sıcak/soğuk bölümünde "70–" ve "80°C" ayrı satırlarda).
  **Öneri:** Sayı ile derece işareti arasına bölünmeyen boşluk konsun ya da telefonda yazı boyutu biraz küçültülsün.
- **10 kanıt:** mob-en-y700.png, mob-de-y1500.png (mavi yuvarlak düğme "Zur Produktseite" bağlantısının yanında, kartın üstünde).
  **Öneri:** Düğme biraz yukarı alınsın ya da yalnızca sayfanın alt yarısında görünsün.
- **11 kanıt:** tablet-fr-y0.png.
  **Öneri:** 700–1100 px arasında metinler tam genişlikte olsun.
- **12 kanıt:** ana-en-390-ust.png.
  **Öneri:** Telefonda çerez kutusunun metni 2 satıra indirilsin.

### 3.4 İçerik ve çok dilli metin

**Bakılan sayfalar:** EN, DE, FR, ES ve IT'deki 29'ar sayfanın metni (otomatik tarama ve okuma). Atölye EN ve DE.

**Toplantı tutanağı**
- *Baş editör (İngilizce):* "Metinler akıcı. Bir tek atölyenin başlığı garip: 'A wipe design from any logo image you have'. Ana dili İngilizce olan biri böyle yazmaz."
- *Almanca editör:* "Almancada 'Sie' her yerde tutarlı, Oshibori hep büyük harfle yazılmış. Atölye başlığı 'Tuchdesign aus jedem Logobild, das Sie haben' ise çeviri kokuyor."
- *Fransızca editör:* "Fransızca noktalama kuralları doğru. 'tu' diye hitap hiç yok."
- *İspanyolca editör:* "'usted' tutarlı, sorun yok."
- *Baş editör:* "İngilizce paylaşım görselinde 'Custom printed' kısa çizgisiz yazılmış, sitede ise 'Custom-printed'. Küçük ama dikkat çekiyor."
- **Anlaşılan:** Atölye başlığı yeniden yazılmalı. **Ayrışılan:** yok.

**Departman kararı:** Çeviri kalitesi yüksek. Yalnızca atölyedeki birkaç metin ve paylaşım görselindeki yazım düzeltilmeli.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-13 | Atölye başlığı İngilizce ve Almancada doğal değil ("A wipe design from any logo image you have" / "Tuchdesign aus jedem Logobild, das Sie haben") | orta |
| 10-harbor-14 | İngilizce paylaşım görselinde "Custom printed", sitede "Custom-printed" yazıyor | düşük |

- **13 kanıt:** atolye-en-1280-ust.png, atolye-de-390-tam.png.
  **Öneri:** EN için "Your logo on a wet towel pack, from any image". DE için "Ihr Logo auf der Verpackung, aus jedem Bild". FR ve ES de aynı mantıkla yeniden yazılsın.
- **14 kanıt:** `teslim/hijyenlab-paylasim-1200x630-en.jpg` ile EN ana sayfa ürün başlıkları.
  **Öneri:** Görseldeki yazı "Custom-printed" olarak güncellensin.

### 3.5 SEO

**Bakılan dosyalar:** Teslim dosyalarındaki başlık listeleri (`hijyenlab-seo-basliklar.txt`, `yeni-sayfalar/seo-basliklar-ve-adresler.txt`, `blog-diller/*/seo-basliklar…`), başlık kodu, Google'ın okuduğu yapılandırılmış veri (JSON-LD), EN ana sayfa başlık sırası, blog listesi.

**Toplantı tutanağı**
- *Teknik SEO uzmanı:* "Dil bağlantıları (hreflang) WPML'e bırakılmış, varsayılan dil /en/ olarak ayarlanmış. Doğru karar. Ürün sayfalarının Google bilgisinde ise fiyat ya da teklif alanı yok; Google Search Console 'offers, review veya aggregateRating eksik' uyarısı verecek."
- *İçerik SEO uzmanı:* "İngilizce ana sayfanın Google başlığı 'Custom Printed Wet Wipes & Refreshing Towels', sayfadaki ana başlık ise 'Custom-printed roll wet towels'. İki ayrı anahtar kelimeye bölünmüş durumdayız. 'Roll wet towel' terimi de İngilizcede yaygın bir arama kelimesi olmayabilir; 'refreshing towels' ya da 'hot towels' daha sık aranıyor olabilir. Bunu bir anahtar kelime aracıyla doğrulamak lazım."
- *Teknik SEO uzmanı:* "Türkçe ana sayfanın başlığı için iki farklı talimat var: `EK_AYRINTILI_TALIMAT.txt` 'Rulo Islak Havlu, Sıcak ve Soğuk Havlu · Logolu' diyor, `hijyenlab-seo-basliklar.txt` ve başlık kodu ise 'Logolu Islak Mendil ve Rulo Islak Havlu Üreticisi'. Webmaster hangisini girecek?"
- *Uluslararası SEO uzmanı:* "Şirket bilgisi (Organization) bütün dillerde Türkçe açıklama ve Türkçe ürün adlarıyla gidiyor. Yabancı diller için verilen iletişim kaydında telefon numarası da yok."
- *İçerik SEO uzmanı:* "Blog listesinin ana başlığı yalnızca 'Blog'. 21 yazının hepsi aynı gün (2026-12-06) yayımlanmış görünüyor ve birkaç yazı aynı kapak görselini kullanıyor."
- *Teknik SEO uzmanı:* "Ana sayfada gizlilik penceresinin 12 alt başlığı da sayfanın başlık yapısına karışıyor (Data controller, Cookies…)."
- **Anlaşılan:** Başlık ile ana başlığın aynı kelimeyi hedeflemesi ve çelişen Türkçe başlık talimatı. **Ayrışılan:** "Roll wet towel" terimi. İçerik SEO uzmanı değiştirmek istiyor, uluslararası SEO uzmanı "terim ürünü doğru tanımlıyor, yanına 'refreshing towel' eklemek yeter" diyor. Karar: veriyle doğrulanana kadar orta önemde öneri.

**Departman kararı:** Teknik temel iyi. Anahtar kelime tutarlılığı ve ürün bilgisinin Google'a eksiksiz verilmesi düzeltilmeli.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-15 | Ürün sayfalarının Google bilgisinde (Product) teklif ya da fiyat alanı (offers) yok; Search Console uyarı verir, ürün zengin sonucu çıkmaz | orta |
| 10-harbor-16 | EN ana sayfanın Google başlığı "wet wipes" kelimesini, sayfa başlığı ise "roll wet towels" kelimesini hedefliyor; "roll wet towel" az aranan bir terim olabilir | orta |
| 10-harbor-17 | Türkçe ana sayfa başlığı için iki farklı talimat var (EK_AYRINTILI ile seo-basliklar ve başlık kodu birbirini tutmuyor) | orta |
| 10-harbor-18 | Şirket bilgisi (Organization) yabancı dillerde de Türkçe; yabancı diller için verilen iletişim kaydında telefon yok | düşük |
| 10-harbor-19 | Blog listesi sayfasının ana başlığı yalnızca "Blog"; 21 yazının hepsinin tarihi aynı, birkaç yazı aynı kapak görselini kullanıyor | düşük |
| 10-harbor-20 | Ana sayfada gizlilik penceresinin 12 alt başlığı sayfanın başlık yapısına karışıyor | düşük |

- **15 kanıt:** `teslim/yeni-sayfalar/en/hijyenlab-rulo-en.html` ve `de/hijyenlab-isitici-de.html`. Product bilgisinde yalnızca name, description, image, brand, manufacturer, url alanları var.
  **Öneri:** Google'ın ürün sonucu için fiyat gerekir. Fiyat yazmak istenmiyorsa Product kaydı yerine yalnızca hizmet ve soru-cevap bilgisi bırakılsın. Böylece uyarı ortadan kalkar. Başlangıç fiyatı paylaşılabiliyorsa `offers` alanına "…'den başlayan fiyat" bilgisi eklensin.
- **16 kanıt:** EN `<title>` "Custom Printed Wet Wipes & Refreshing Towels | HijyenLab". Ana başlık: "Trusted by leading hotels and restaurants / Custom-printed roll wet towels".
  **Öneri:** Google Ads anahtar kelime aracı ya da Search Console ile EN, DE, FR ve ES'de arama hacmine bakılsın. Başlık ile ana başlık aynı ana kelimede birleşsin (ör. "Custom-printed refreshing towels & wet wipes").
- **17 kanıt:** `EK_AYRINTILI_TALIMAT.txt` 14a satırı ile `hijyenlab-seo-basliklar.txt` TR satırı.
  **Öneri:** Tek bir başlık seçilsin, diğer dosya güncellensin.
- **18 kanıt:** `teslim/hijyenlab-baslik-kodu.html` (`"description":"İstanbul merkezli…"`, `"name":"Logolu rulo ıslak havlu"`). Yabancı dil iletişim kaydında `telephone` alanı yok.
  **Öneri:** Dile göre açıklama verilsin ya da açıklama İngilizce yazılsın. Yabancı diller için WhatsApp numarası eklensin.
- **19 kanıt:** blog-fr-index-1280-tam.png (ana başlık "Blog"). `blog-diller/en/*.html` dosyalarında 21 kez `"datePublished": "2026-12-06"`, 3 yazıda aynı `sicak-havlu-rulo-islak-havlu.webp` görseli.
  **Öneri:** Başlık "Blog: wet towels, Oshibori & hot towel service" gibi olsun. Yeni yazılar haftada bir yayımlansın.
- **20 kanıt:** EN ana sayfadaki h2 listesi: "Privacy notice", "1. Data controller" … "10. Additional information…".
  **Öneri:** Gizlilik penceresindeki başlıklar `h2` yerine kalın paragraf ya da `h3` olarak işaretlensin.

### 3.6 Performans ve teknik altyapı

**Ölçülenler:** 321 sayfada kırık bağlantı taraması, konsol hataları, telefon ve masaüstünde yükleme, ağ trafiği.

**Toplantı tutanağı**
- *Performans mühendisi:* "Ana sayfa telefonda ilk yüklemede yaklaşık 1 MB, en büyük görsel 0,47 saniyede beliriyor. Ekran altındaki 52 görsel ancak kaydırınca yükleniyor. İyi."
- *Ön yüz geliştiricisi:* "Ana sayfa HTML'i 226 KB ve bunun yaklaşık 100 KB'ı sayfanın içine gömülü stil kodu. Ziyaretçi her sayfada bunu yeniden indiriyor. Logo da her sayfaya gömülü PNG olarak giriyor (yaklaşık 9 KB)."
- *QA:* "321 sayfada kırık iç bağlantı sıfır, konsol hatası sıfır. Önizlemede ürün ve blog sayfalarındaki dil seçici, diğer dilin ürün sayfasına değil ana sayfasına gidiyor. WordPress'te bunu WPML çözecek, kurulumdan sonra kontrol edilmeli."
- **Anlaşılan:** Kritik bir sorun yok. **Ayrışılan:** Gömülü stil kodu. Ön yüz geliştiricisi bunu ayrı bir dosyaya almak istiyor, performans mühendisi "şu anki hız yeterli" diyor. Karar: düşük önem.

**Departman kararı:** Altyapı sağlam. Küçük iyileştirmeler ve WordPress kurulumundan sonra bir kontrol yeterli.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-21 | Ana sayfaya yaklaşık 100 KB stil kodu ve gömülü logo görseli her sayfada yeniden yükleniyor | düşük |
| 10-harbor-22 | Önizlemede ürün ve blog sayfalarındaki dil seçici, diğer dilde aynı sayfaya değil ana sayfaya gidiyor | düşük |

- **21 kanıt:** `teslim/hijyenlab-ana-sayfa-en.html` 226.026 bayt, içinde yaklaşık 98.500 bayt `<style>` ve 5 gömülü görsel.
  **Öneri:** Stil kodu tek bir CSS dosyası olarak temaya eklensin. Logo SVG dosyası olarak bağlansın.
- **22 kanıt:** `sayfa/en/roll-wet-towels/index.html` içinde "Deutsch" bağlantısı `…/ana-sayfa/de/` adresine gidiyor.
  **Öneri:** WordPress kurulumundan sonra her ürün sayfasında dil seçicinin aynı ürünün diğer dildeki sayfasına gittiği kontrol edilsin.

### 3.7 Erişilebilirlik (WCAG 2.2)

**Yapılanlar:** EN ana sayfa, EN rulo sayfası, EN blog yazısı ve AR ana sayfada otomatik tarama (axe-core). Klavyeyle gezinme testi. Renk karşıtlığı ölçümü.

**Toplantı tutanağı**
- *Erişilebilirlik uzmanı:* "Ürün ve blog sayfalarında hiç hata yok. Klavyeyle gezinirken her öğenin etrafında görünür bir çerçeve çıkıyor."
- *Renk ve kontrast uzmanı:* "Ana görseldeki seçili olmayan sekmeler ('For cafés and restaurants' gibi) yüzde 42 saydam beyaz. Mavi zemin üzerinde karşıtlık yaklaşık 3:1, oysa 17 px yazı için en az 4,5:1 gerekiyor."
- *Erişilebilirlik uzmanı:* "Pantone bölümündeki yıl etiketleri gri (#8a949e) ve beyaz zeminde karşıtlık 3,08:1. Tarama burada 8 hata buldu."
- *Ekran okuyucu testçisi:* "Önizlemede ana içerik alanını gösteren `main` etiketi ve 'içeriğe atla' bağlantısı yok. WordPress teması bunları ekleyebilir, kurulumdan sonra bakılmalı."
- **Anlaşılan:** İki karşıtlık sorunu düzeltilmeli. **Ayrışılan:** yok.

**Departman kararı:** Erişilebilirlik iyi durumda. İki renk düzeltmesi yeterli.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-23 | Ana görseldeki seçili olmayan sekmelerin yazısı mavi zeminde okunmuyor (karşıtlık yaklaşık 3:1) | orta |
| 10-harbor-24 | Pantone yıl etiketleri ve dipnot gri yazısı yetersiz karşıtlıkta (3,08:1; 8 öğe) | düşük |

- **23 kanıt:** ana-en-1280-ust.png (yazı rengi `rgba(255,255,255,0.42)`, 17 px).
  **Öneri:** Saydamlık en az %75'e çıkarılsın.
- **24 kanıt:** axe taraması: `.yr-c > .yr-m > b`, `.yr-not`, renk `#8a949e`. ana-en-1280-tam.png, 4. ekran.
  **Öneri:** Gri renk #6b7580 ya da daha koyu bir tonla değiştirilsin.

### 3.8 Dönüşüm ve analitik

**Bakılanlar:** Ana sayfa CTA'ları, numune bölümü, form, ürün sayfası CTA'ları, blog sonu kutuları, atölye, ölçüm kodu ve GA talimatları.

**Toplantı tutanağı**
- *Dönüşüm (CRO) uzmanı:* "Numune yolculuğu çok net: 3 adım, 'ertesi iş günü kargoda', 'kargo ücreti müşteriden'. Ama yurt dışındaki bir satın alma müdürü sertifikaları görmek ister. Şu an yalnızca rozetler var, indirilebilir belge ya da sertifika numarası yok."
- *Analitik uzmanı:* "Tıklama ölçümü mükemmel kurulmuş. Ancak atölyenin içinde Google Analytics ya da benzeri hiçbir ölçüm kodu yok. Ziyaretçinin logo yükleyip teklif adımına kadar gelip gelmediğini göremiyoruz. Ana sitenin asıl dönüşüm noktası bu."
- *Analitik uzmanı:* "Talimatta önemli etkinlik olarak yalnızca `hl_numune` ve `hl_whatsapp` işaretleniyor. Form gönderimi (`hl_form`) ve e-posta tıklaması (`hl_eposta`) dönüşüm raporuna girmiyor."
- *CRO uzmanı:* "Formun başlığı 'Leave your details and we will call you' diyor, ama gönderince WhatsApp açılıyor. Formun sade olması bilinçli bir karar, buna saygı duyuyoruz. Yalnızca metin ile olan biteni uyumlu hale getirelim. Telefon alanına '+49 …' gibi bir örnek de konabilir."
- **Anlaşılan:** Atölyede ölçüm ve sertifika belgeleri yüksek öncelikli. **Ayrışılan:** Form metni. Analitik uzmanı "zaten çalışıyor" diyor, CRO uzmanı "beklenti uyumsuzluğu gönderim oranını düşürür" diyor. Karar: orta önem.

**Departman kararı:** Yolculuk iyi tasarlanmış. Yurt dışı alıcının güvenini kanıtla sağlamak ve atölyenin içini ölçmek gerekiyor.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-25 | Sertifikalar yalnızca rozet olarak gösteriliyor; indirilebilir belge, sertifika numarası ya da belgelendirme kuruluşu yok | yüksek |
| 10-harbor-26 | Tasarım atölyesinde hiçbir analitik ölçüm kodu yok; logo yükleme ve teklif adımları ölçülmüyor | yüksek |
| 10-harbor-27 | Form gönderimi (`hl_form`) ve e-posta tıklaması GA4'te "önemli etkinlik" olarak işaretlenmiyor | orta |
| 10-harbor-28 | Formdaki "we will call you" sözü ile gönderince WhatsApp'ın açılması birbirini tutmuyor; telefon alanında ülke kodu örneği yok | orta |

- **25 kanıt:** ana-en-1280-tam.png, 4. ekran (ISO 9001/14001/22000/45001, GMP, EU, IFRA, MSDS rozetleri). Sayfada `.pdf` bağlantısı yok.
  **Öneri:** "Download certificates (PDF)" bağlantısı eklensin ya da en azından her rozetin altına sertifika numarası ve kuruluş adı yazılsın. MSDS için "talep edin" düğmesi konsun.
- **26 kanıt:** `cok-dil/*.js` dosyalarında `gtag`, `dataLayer` ya da `googletagmanager` hiç geçmiyor. Ana sitede yalnızca atölyeye giriş tıklaması (`hl_atolye`) ölçülüyor.
  **Öneri:** Atölye ekibinden en az 4 olay istensin: logo yüklendi, ürün seçildi, koku seçildi, teklif gönderildi. Bu olaylar aynı GA ölçüm kimliğine gönderilsin.
- **27 kanıt:** `WEBMASTER_TALIMATI.txt` 4.4 satırı: "hl_numune ve hl_whatsapp → Önemli etkinlik". `hl_form` bu listede yok.
  **Öneri:** `hl_form` ve `hl_eposta` da önemli etkinlik olarak işaretlensin.
- **28 kanıt:** EN form metni "Or fill in the form / Leave your details and we will call you." Gönderilince "WhatsApp is opening; just send the message." mesajı çıkıyor. Telefon alanında örnek metin yok.
  **Öneri:** Metin "Leave your details; we'll get back to you on WhatsApp or by phone" olsun. Telefon alanına "+49 151 …" gibi silik bir örnek eklensin. Form alanları aynı kalır.

### 3.9 Sosyal medya ve paylaşım

**Bakılanlar:** Paylaşım görselleri, Yoast sosyal ayar talimatları, sosyal bağlantılar, blog yazıları.

**Toplantı tutanağı**
- *Sosyal medya direktörü:* "B2B ihracatta en önemli kanal LinkedIn. Sitede, şirket bilgisinde ve talimatlarda LinkedIn yok. Kurulum talimatında 'açılınca' diye ertelenmiş. Avrupalı satın almacı tedarikçiyi önce LinkedIn'de arar."
- *İçerik stratejisti:* "Paylaşım görseli yalnızca Türkçe ve İngilizce hazırlanmış. Almanca, Fransızca ve İspanyolca sayfalar paylaşıldığında kartta İngilizce yazı çıkacak."
- *Sosyal medya uzmanı:* "Blog yazılarında paylaş düğmesi ya da 'bağlantıyı kopyala' yok. Kapak görselleri de tekrar ettiği için LinkedIn'de paylaşılan kartlar birbirine benzeyecek."
- *Instagram uzmanı:* "Instagram ve X bağlantıları her yerde doğru. Hesabın içeriğini buradan göremedik. Yabancı dillerde Instagram'ın hangi dilde paylaşım yaptığı kontrol edilmeli."
- **Anlaşılan:** LinkedIn yüksek öncelikli, yerel paylaşım görselleri orta. **Ayrışılan:** Paylaş düğmeleri. Sosyal medya uzmanı istiyor, içerik stratejisti "B2B'de az kullanılır, sayfayı kalabalıklaştırır" diyor. Karar: düşük önem.

**Departman kararı:** Paylaşım altyapısı Yoast'a bırakılmış ve doğru. B2B kanalı (LinkedIn) ve dile özel görseller eksik.

| No | Bulgu | Önem |
|---|---|---|
| 10-harbor-29 | LinkedIn şirket sayfası sitede, şirket bilgisinde (sameAs) ve alt bilgide yok | yüksek |
| 10-harbor-30 | Paylaşım görseli yalnızca TR ve EN; DE, FR ve ES sayfaları İngilizce yazılı kartla paylaşılacak | orta |
| 10-harbor-31 | Blog yazılarında paylaş ya da bağlantı kopyala seçeneği yok; kapak görselleri tekrar ettiği için paylaşım kartları birbirine benziyor | düşük |

- **29 kanıt:** Ana sayfalarda yalnızca `instagram.com/hijyenlab` ve `x.com/hijyenlab` bağlantıları var (ana-en-1280-tam.png, iletişim bölümü). `ELLE_KURULUM_TALIMATI.txt` 5.11: "LinkedIn şirket sayfası (açılınca)".
  **Öneri:** LinkedIn şirket sayfası açılsın, iletişim bölümüne, alt bilgiye ve şirket bilgisinin `sameAs` alanına eklensin. Her blog yazısı İngilizce ve Almanca olarak orada da paylaşılsın.
- **30 kanıt:** `teslim/` klasöründe yalnızca `hijyenlab-paylasim-1200x630.jpg` ve `…-en.jpg` var. `ELLE_KURULUM_TALIMATI.txt` 83: "Paylaşım görseli yabancı dillerde: …-en.jpg".
  **Öneri:** Aynı tasarımla DE, FR ve ES (sonra diğer diller) paylaşım görselleri üretilsin.
- **31 kanıt:** blog-en-hotcold-1280-tam.png. Yazı sonunda yalnızca "More from the blog" var.
  **Öneri:** Yazı sonuna küçük bir "Share on LinkedIn / WhatsApp / Copy link" satırı eklensin.

---

## 4. Yönetim birleşik değerlendirmesi

Dokuz departmanın raporlarını yönetim olarak birleştirdik. Ortak görüş şu: site, bir ihracat sitesinin temelini (net ürün bilgisi, teslim şartları, çeviri kalitesi, temiz altyapı) başarıyla kurmuş. Satışa dönüşümü artıracak üç ana konu var: **kanıt** (sertifika belgeleri, referansların bağlamı, ülke listesi), **ölçüm** (atölyenin içi ve form gönderimi) ve **B2B kanalı** (LinkedIn ve dile özel paylaşım görselleri).

**Departmanlar arası ayrışma:** Strateji ve UX, ana görseldeki tanınan binanın kalmasında anlaştı. Sosyal medya ise blogdaki paylaş düğmelerinde içerik stratejisiyle ayrıştı (düşük önemde öneri olarak kaldı). SEO içinde "roll wet towel" terimi için karar, anahtar kelime verisi alınana kadar ertelendi.

## 5. Öncelik sırasına göre yapılacaklar

**Önce (yüksek önem)**
1. Sertifika belgelerini indirilebilir hale getirin ya da her rozetin altına sertifika numarası ve kuruluş adı ekleyin (10-harbor-25).
2. Atölyenin içine ölçüm kodu koyun: logo yüklendi, ürün seçildi, koku seçildi, teklif gönderildi (10-harbor-26).
3. LinkedIn şirket sayfası açın; siteye ve şirket bilgisine ekleyin (10-harbor-29).

**Sonra (orta önem)**
4. Referans logolarının altına şehir ya da ülke yazın, ihracat yapılan ülkeleri sayın (10-harbor-01).
5. Atölyeyi ana sitenin yazı tipi ve renklerine uyumlu hale getirin (10-harbor-03); telefondaki dar metin sütununu düzeltin (10-harbor-08); başlığı yeniden yazın (10-harbor-13).
6. Masaüstü üst menüye teklif ya da numune düğmesi ve Blog bağlantısı ekleyin (10-harbor-04).
7. Anahtar kelime verisine bakın, EN başlığı ile ana başlığı aynı kelimede birleştirin (10-harbor-16); Türkçe başlık için tek bir talimat bırakın (10-harbor-17).
8. Ürün sayfalarının Google bilgisine teklif alanı ekleyin (10-harbor-15).
9. Form gönderimi ve e-posta tıklamasını önemli etkinlik yapın (10-harbor-27); form metnini WhatsApp ile uyumlu hale getirin (10-harbor-28).
10. DE, FR ve ES paylaşım görsellerini hazırlayın (10-harbor-30).
11. Ana görseldeki sekmelerin karşıtlığını artırın (10-harbor-23).

**Fırsat buldukça (düşük önem)**
12. 10-harbor-02, 05, 06, 07, 09, 10, 11, 12, 14, 18, 19, 20, 21, 22, 24, 31.
13. WordPress kurulumundan sonra kontrol edilecekler: her sayfada dil seçicinin doğru sayfaya gitmesi (22), `main` etiketi ve "içeriğe atla" bağlantısı.
