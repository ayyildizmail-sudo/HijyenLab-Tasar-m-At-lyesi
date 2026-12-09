# Volga Interactive → Ibérica Web raporunun çapraz denetimi

İncelenen rapor: calisma/reports/denetim/04-iberica/firma-raporu.md (27 bulgu, odak İspanyolca ve İtalyanca)
Yöntem: Her bulguyu önizleme dosyalarında (wt-pages) ve teslim klasöründe kendimiz aradık, gerekenlerde telefon görünümünde (390 px) ekran görüntüsü aldık.
Bizim ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/05-volga/capraz-04/`

## Kısa özet

- Ibérica'nın raporu genel olarak sağlam ve kanıtlı. 27 bulgudan 16'sına tam, 10'una kısmen katılıyoruz, 1'ine katılmıyoruz.
- En önemli doğru tespitleri: özel koku için 2 palet / 1 palet çelişkisi, İtalyanca atölyedeki "Lei" hitabı ve farklı ürün adları, İspanya'ya yönelik sayfalarda "Türkiye" vurgusu.
- Abartılı bulduklarımız: önizleme sayfa başlıkları (önizleme zaten arama motorlarına kapalı, `noindex`), "al limone" ifadesinin hiç geçmediği iddiası (aslında 3 kez geçiyor), mobil menüde teklif bağlantısı olmaması (hero'da büyük teklif düğmesi zaten var).
- Atladıkları iki konuyu ekledik: referans paketlerinin hepsinde aynı alt metin, ve önizlemede paylaşım (og) etiketi olmaması.

## Bulgu bulgu kararlarımız

| ID | Karar | Önem önerimiz | Gerekçe ve kendi kontrolümüz |
|---|---|---|---|
| 04-iberica-01 | Katılıyorum | orta | `cok-dil/i18n/it.js` içinde "Lei" 10, "Profumo" 22, "Salvietta umidificata in rotolo" 5 kez geçiyor; "Desidera vedere" ve "possiede" de var. Site ise "voi" hitabı ve "salvietta rinfrescante" kullanıyor. Tespit doğru. Atölye ayrı ekipte olduğu ve bir müşteri hitap farkı yüzünden siparişten vazgeçmeyeceği için önemi orta öneriyoruz. |
| 04-iberica-02 | Kısmen | orta | Kendi taramamızda "toallitas refrescantes" 0, "monodosis" 0 (sayılar bizde "toallita húmeda" 86, "toalla húmeda" 232; onlarınki farklı ama sonuç aynı). Eksik doğru. Ancak İspanya'da asıl arama "toallitas húmedas personalizadas" ve site bunu kullanıyor. Bu yüzden bir eksik anahtar kelime olarak orta yeterli; tüm sayfaları değiştirmek gerekmez. |
| 04-iberica-03 | Katılıyorum | yüksek | ES ana sayfa: "fragancia exclusiva para su marca, en todos los productos, a partir de 2 palés". ES/EN/DE Oshibori sayfaları: "Para oshibori… a partir de 1 palé" / "from a minimum of 1 pallet" / "ab 1 Palette". Bilinçli karar "özel koku 2 palet" olduğu için Oshibori sayfaları bu kurala aykırı. Müşteriye iki farklı söz veriliyor; satış konuşmasında soruna yol açar. Önemi yüksek öneriyoruz. |
| 04-iberica-04 | Kısmen | düşük | Doğru: IT ana sayfa ve tüm sayfa/it başlıkları "Custom Printed Wet Wipes & Refreshing Towels | HijyenLab", ES alt sayfaların hepsi ana sayfa başlığını taşıyor. Ancak önizleme sayfalarında `<meta name="robots" content="noindex,nofollow">` var, yani Google'a girmiyor. Teslimdeki `hijyenlab-seo-basliklar.txt` IT için doğru başlığı veriyor. Asıl risk WordPress kurulumunda; o yüzden düşük. |
| 04-iberica-05 | Katılmıyorum | düşük | İddia "hiç geçmiyor" ama IT metinlerinde "una salvietta rinfrescante al Limone" ifadesi 3 kez geçiyor (blog yazılarında). Tarama büyük/küçük harfe takılmış olmalı. "salviettine al limone personalizzate" tam kalıbının eklenmesi küçük bir iyileştirme olabilir, ama bulgu olarak doğru değil. |
| 04-iberica-06 | Katılıyorum | orta | ES hero: "…elegido por los principales hoteles e instituciones de Turquía"; ES rulo sayfası "Entrega: A toda Turquía y a cualquier país del mundo." ES metinlerinde "Turquía" 19 kez geçiyor. İspanyol alıcıya "Türkiye'de tercih ediliyor" demek güven vermez. Doğru ve önemli. |
| 04-iberica-07 | Kısmen | düşük | Haritada 23 ülke var, España ve Italia yok, başlık "Exportamos a todos los países." Doğru. Ancak "tüm ülkelere ihracat yaparız" bir hizmet ifadesi olarak okunabilir; yalan iddia değil. İspanya/İtalya'ya gerçekten gönderim yapıldıysa eklemek iyi olur. Düşük. |
| 04-iberica-08 | Kısmen | düşük | "restaurantes de carne, pescado y kebab", blog H1 "Toallas húmedas en restaurantes de kebab, carne y pescado" ve adres `toallas-humedas-kebab-parrilla-y-pescado` doğru. Yerelleştirme önerisi yerinde ama kebab İspanya'da da yaygın bir restoran türü; hata değil, içerik iyileştirmesi. Adres değiştirmek yerine yalnız metne marisquería/asador eklemek yeterli. |
| 04-iberica-09 | Katılıyorum | orta | ES'de `<title>Chipre del Norte`, IT'de `<title>Cipro del Nord` var; Yunanca ana sayfada bu madde yok. AB alıcısı için tutarlılık açısından ES/IT/diğer AB dillerinde de Yunancadaki gibi çıkarılması mantıklı. |
| 04-iberica-10 | Kısmen | düşük | Ekran görüntüsünde (04-iberica/es-menu-390.png) menüde yalnız Productos, Referencias, Certificados, Contacto ve 11 dil var; Blog bağlantısı yok. Ancak hero'nun hemen altında büyük "Pida presupuesto con su logotipo" düğmesi ve WhatsApp/e-posta kutuları var; teklif yolu eksik değil. Blog bağlantısı ve dillerin açılır listeye alınması iyi bir iyileştirme, düşük önem. |
| 04-iberica-11 | Katılıyorum | orta | 04-iberica/es-ana-atolye-acik-390.png'de doğruladık: gömülü atölyede ikinci HijyenLab logosu, "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." unvanı, Arial benzeri yazı tipi ve "Seguir en la página" düğmesi "¿Necesita ayuda?" şeridinin üstünde. Atölye ekibine iletilecek bir deneyim önerisi olarak doğru. |
| 04-iberica-12 | Katılıyorum | orta | Kendi ölçümümüz (390 px): katlı ve mendil paket görselleri 156×64 px, Oshibori 156×80 px. Ürünün kendisi satılan şey olduğu için bu kadar küçük görsel zayıf. Ekran görüntüsü: capraz-04/es-urunler-390.png. |
| 04-iberica-13 | Katılıyorum | düşük | CSS'te `.yr-m b{font-size:13px;color:#8a949e}` var, beyaz zeminde oran yaklaşık 3,1:1. Kurala göre yetersiz. Ancak bunlar yalnız yıl etiketleri (2021, 2022…), ana bilgi değil; renk değişikliği 1 dakikalık iş. Düşük. |
| 04-iberica-14 | Kısmen | düşük | Talimatta gerçekten "Paylaşım görseli yabancı dillerde: hijyenlab-paylasim-1200x630-en.jpg" yazıyor. Ürün/blog sayfası dosyaları WordPress sayfa içeriği olduğu için paylaşım etiketinin onlarda olmaması normal; bu Yoast'tan girilir. Dil başına ayrı görsel güzel olur ama İngilizce görsel İspanyol ve İtalyan alıcı için de anlaşılır. Düşük. |
| 04-iberica-15 | Kısmen | düşük | `sameAs` listesinde yalnız Instagram ve X var; doğru. B2B için LinkedIn faydalı olur, fakat bu bir site hatası değil, şirket kararı. Öneri olarak düşük. |
| 04-iberica-16 | Katılıyorum | orta | `hijyenlab-baslik-kodu.html` satır 17: "description":"İstanbul merkezli logolu rulo ıslak havlu…", OfferCatalog "name":"Ürünler", ürün adları Türkçe; aynı dosyada `dil` değişkeni ve dillere göre başlık tablosu (BAS) zaten var. Yani düzeltme kolay ve yabancı dil arama sonuçlarında Türkçe açıklama görünme riski gerçek. |
| 04-iberica-17 | Katılıyorum | düşük | Kendi ölçümümüz: "Sede / Ospiti al giorno…" tablosu 433 px genişlikte, kutusu 350 px; kaydırma açık ama ipucu yok. Ekran görüntüsü: capraz-04/it-blog-tablo-390.png. |
| 04-iberica-18 | Katılıyorum | düşük | ES ana sayfada 5, rulo sayfasında 4 yerde `hyphens:auto` var; IT Oshibori H1'inin heceleme ayarı "auto". Başlıklarda kelime bölünmesi şık durmuyor. Düşük. |
| 04-iberica-19 | Katılıyorum | düşük | Ölçümümüz aynı: "El más solicitado" 10,5 px; ISO, GMP, MSDS açıklamaları 11,5 px. Telefonda okunması zor. Düşük. |
| 04-iberica-20 | Kısmen | düşük | "Soluciones sanas e higiénicas", "Soluzioni sane e igieniche", "Valioso incluso después de usarlo" sayfada var. Biraz çeviri kokuyor ama yanlış ya da anlaşılmaz değil. Üslup iyileştirmesi. |
| 04-iberica-21 | Katılıyorum | düşük | ES meta açıklaması "…toallitas y Oshibori con su logotipo…". Bilinçli karara göre cümle içinde küçük harf olmalı. Küçük ama kurala aykırı; düzeltilmeli. Not: aynı büyük harf `hijyenlab-baslik-kodu.html` içindeki diğer dillerin açıklamalarında da var (en, fr, ro, el, it). |
| 04-iberica-22 | Kısmen | düşük | ES ve IT bloglarındaki 42 kaydın hepsi "datePublished": "2026-12-06". Doğru. Ancak önizleme tarihi; WordPress'te yayın tarihini yazının yayınlandığı gün belirler. Yayını yaymak bir içerik takvimi önerisi, hata değil. |
| 04-iberica-23 | Katılıyorum | düşük | `yeni-sayfalar/seo-basliklar-ve-adresler.txt` satır 24 ve 71: iki başlıkta "| HijyenLab" eki yok. Küçük tutarsızlık. |
| 04-iberica-24 | Kısmen | düşük | Ölçümü kendimiz tekrarlamadık; Google Fonts'un çizimi geciktirmesi bilinen bir durum ve öneri yerinde. Ancak puan 93 ve önizleme ortamı; asıl hız WordPress sunucusunda ölçülmeli. Düşük. |
| 04-iberica-25 | Katılıyorum | düşük | Form bilinçli olarak WhatsApp açıyor; Ibérica bunu hata saymamış, düğme yazısı için iyileştirme öneriyor. Düğmeye "WhatsApp" yazmak ziyaretçinin şaşırmasını önler. Doğru çerçevelenmiş. |
| 04-iberica-26 | Katılıyorum | düşük | ES sayfada "This page is also available in English." şeridi kodda var; İngilizce tarayıcıda çıkıyor. Bilerek İspanyolca sayfaya gelen ziyaretçiye gereksiz. Düşük. |
| 04-iberica-27 | Katılıyorum | düşük | ES rulo sayfasında "image": "https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…" bozuk; dil bağlantıları ana-sayfa/en/, /de/, /it/ adreslerine gidiyor. Teslim dosyalarında sorun yok, WPML kurulumunda kontrol yeterli. |

## Atladıkları bulgular (bizim eklediklerimiz)

### 05-volga-ek-01 · Referans paketlerinin 16'sında aynı alt metin (orta)
- Yer: ana-sayfa/es (diğer dillerde de aynı yapı), referans kaydırıcısı
- Kanıt: Sheraton, Swissôtel, Hilton, Mövenpick, Divan, Akbank, Vestel, Total… 16 farklı paket görselinin hepsinde `alt="Sobre de toallita húmeda personalizada con logo"` yazıyor.
- Neden önemli: Ekran okuyucu kullanan ziyaretçi ve Google, hangi markaların müşteri olduğunu göremiyor. Bu referanslar sitenin en güçlü güven unsuru.
- Öneri: Her görselin alt metnine markayı yazın, ör. "Toallita húmeda con logo de Hilton".

### 05-volga-ek-02 · Önizlemede paylaşım (og) etiketi yok (düşük)
- Yer: ana-sayfa/es/index.html, sayfa/es/oshibori/index.html
- Kanıt: İki dosyada da `og:image` 0 kez geçiyor. Önizleme bağlantısı WhatsApp'ta paylaşıldığında görselsiz ve düz bağlantı olarak çıkar.
- Öneri: Önizleme müşterilere/ekibe gönderilecekse paylaşım görselini ekleyin; asıl sitede Yoast "Sosyal" sekmesinin doldurulduğunu kontrol edin (Ibérica-14 ile birlikte).
