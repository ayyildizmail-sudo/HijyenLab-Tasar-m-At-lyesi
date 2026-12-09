# Volga Interactive → Maison Pixel raporunun çapraz denetimi

İnceleyen: Volga Interactive · İncelenen: Maison Pixel (Paris) firma raporu (27 bulgu)
Tarih: 9 Aralık 2026

Her bulguyu önizleme dosyalarında, teslim dosyalarında ve kendi aldığımız ekran görüntülerinde tek tek kontrol ettik. Kendi ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/` klasöründe, adı `volga-x-` ile başlayan dosyalar.

## Özet

- Katılıyoruz: 16 · Kısmen: 11 · Katılmıyoruz: 0
- Maison'un raporu genel olarak doğru ve kanıtlı. En önemli bulgusu (Fransızca rulo sayfasının bozuk kodu) birebir doğrulandı.
- Bazı bulgularda kapsam dar: baskısız ürün başlığı sorunu İspanyolca ve Rusçada da var; "70–80 °C" bölünmesi İspanyolca, Rusça ve Almancada da var.
- Bazı bulgularda önem fazla yüksek ya da ölçü hatalı (ör. sekme kontrastında istenen oran 4,5 değil 3; telefonda alt bilgi bağlantıları 18 px değil 40 px).
- Bazı bulgular hata değil, "iyi olur" önerisi (LinkedIn, paylaşma düğmesi, gerçek fotoğraf çekimi). Bunlara katıldık ama düşük ya da orta önem verdik.

## Bulgu bulgu kararlar

| No | Konu | Karar | Bizim önem önerimiz |
|---|---|---|---|
| 01 | Fransızca rulo sayfası eğik yazı, ölçü seçici bozuk | Katılıyorum | Yüksek |
| 02 | Baskısız bölümde iki satırlık adlar çizginin altında | Kısmen | Orta |
| 03 | "70–80 °C" telefonda bölünüyor | Katılıyorum | Orta |
| 04 | Türkçeden birebir çeviri cümleler, "grands hôtels" tekrarı | Katılıyorum | Orta |
| 05 | Özel koku 2 palet / 1 palet çelişkisi | Katılıyorum | Orta |
| 06 | FR başlığı ile sayfa metni uyumsuz | Katılıyorum | Orta |
| 07 | Ürün/blog başlıkları için yedek sistem yok | Kısmen | Düşük |
| 08 | Yabancı dillerde İngilizce paylaşım görseli | Kısmen | Orta |
| 09 | LinkedIn sayfası yok | Kısmen | Düşük |
| 10 | Blogda paylaşma düğmesi yok | Katılıyorum | Düşük |
| 11 | Açılış sekmelerinde kontrast düşük | Kısmen | Düşük |
| 12 | Pantone yıl yazılarında kontrast | Katılıyorum | Düşük |
| 13 | Atölye yazı tipi ve renkleri farklı | Kısmen | Düşük |
| 14 | Atölyeden dönüş bağlantısı Türkçe ana sayfaya gidiyor | Katılıyorum | Orta |
| 15 | Blog kapak görselleri tekrar ediyor | Katılıyorum | Düşük |
| 16 | 21 yazı aynı tarihli, bağlantı yanlış kelimede | Katılıyorum | Düşük |
| 17 | Ürün sayfasında emoji simgeler | Katılıyorum | Düşük |
| 18 | Otomatik heceleme kelimeleri bölüyor | Katılıyorum | Düşük |
| 19 | "Yukarı çık" düğmesi içeriği kapatıyor | Katılıyorum | Düşük |
| 20 | Küçük dokunma alanları | Kısmen | Düşük |
| 21 | Güven cümlesi Türkiye'ye dayanıyor, cevap saati yok | Kısmen | Düşük |
| 22 | Kart görselleri büyük, satır içi CSS 100 KB | Katılıyorum | Düşük |
| 23 | Önizleme ile teslim farkları | Kısmen | Düşük |
| 24 | Arapçada "Oshibori" yazımı | Kısmen | Düşük |
| 25 | Gerçek kullanım fotoğrafı az | Kısmen | Orta |
| 26 | "Geri dönüştürülebilir" iddiası açıklamasız | Katılıyorum | Orta |
| 27 | Telefon alanında ülke kodlu örnek yok | Katılıyorum | Düşük |

### Gerekçeler

**01 · Katılıyorum (yüksek).** Teslim dosyası `yeni-sayfalar/fr/hijyenlab-rulo-fr.html` 11. satır ve önizleme aynı bozuk kodu içeriyor: `<span>25×25<em> cm25×30le plus demandé30×30 cm30×35 <em>cm</em></span>`. Sayfayı açtık: 308 öğenin 238'i eğik yazıyla görünüyor, ölçü kutusunda "cm25×30le plus demandé30×30 cm30×35 cm" yazıyor. Tüm teslim dosyalarını etiket dengesi için taradık; bu hata yalnız bu dosyada var. İtalyanca dosyadaki doğru yapı örnek alınabilir. SS: `volga-x-fr-rulo-d-ilk.png`, `volga-x-fr-rulo-d-tam.png`.

**02 · Kısmen (orta).** Masaüstünde sorun gerçek: baskısız ürün şeridindeki gri çizgi iki satırlık adların ilk satırının üstünden geçiyor. Ancak kapsam farklı: sorun fr ve it'de değil yalnız; İspanyolca ("Toalla húmeda en rollo/plegada") ve Rusçada da aynı. Telefonda (390 px) baktık, çizgi yazıya binmiyor; "telefonda da var" iddiası doğrulanmadı. Okunabilirlik bozulmuyor, görünüm bozuluyor; bu yüzden orta. SS: `volga-x-it-baskisiz-d.png`, `volga-x-es-baskisiz-d.png`, `volga-x-ru-baskisiz-m.png`.

**03 · Katılıyorum (orta).** Telefonda durum raporda yazılandan da kötü: fr'de sayı üç satıra bölünüyor ("70–" / "80" / "°C"). Ölçtük: es, ru, de ve it'de de 3 satır; ro, el, bg, en, ar'da 2 satır ("70–80" / "°C"). Yani düzeltme tüm dillere uygulanmalı. SS: `volga-x-fr-m-70-80.png`, `volga-x-it-m-70-80.png`.

**04 · Katılıyorum (orta).** "Précieux même après usage", "Preziosa anche dopo l'uso", "Des solutions saines et hygiéniques." ve "Soluzioni sane e igieniche." sayfada aynen var. FR ana sayfa metninde "grands hôtels" 3 kez geçiyor. Fransız ve İtalyan okur için yapay duruyor.

**05 · Katılıyorum (orta).** EN ana sayfa "for all products, from a minimum of 2 pallets", EN oshibori sayfası "from a minimum of 1 pallet" diyor; fr ve it'de de aynı. "Tüm ürünler için 2 palet" ifadesi, oshibori sayfasıyla doğrudan çelişiyor. Hangisi doğruysa her yerde aynı yazılmalı.

**06 · Katılıyorum (orta).** FR başlığı "Lingettes rafraîchissantes personnalisées avec logo | HijyenLab", H1 ise "Serviettes humides en rouleau personnalisées". Metinde "lingettes rafraîchissantes" 1 kez, "serviette(s) humide(s)" 20 kez geçiyor (biz saydık).

**07 · Kısmen (düşük).** Başlık kodunun yalnız ana sayfaları kapsadığı doğru. Ama ürün ve blog sayfası başlıkları zaten `seo-basliklar-ve-adresler.txt` dosyalarında hazır; WordPress'te her sayfaya başlığı SEO eklentisinden girmek olağan bir kurulum işi, hata değil. Önizlemedeki başlıkların ana sayfa başlığı olması önizlemeye özgü. Kurulum sonrası kontrol listesi önerisine katılıyoruz.

**08 · Kısmen (orta).** Teslimde yalnız TR ve EN paylaşım görseli var; talimatın 83. satırı yabancı dillerin hepsinde EN görselin kullanılacağını söylüyor. Bu doğru ve Arapça, Rusça paylaşımlarda İngilizce görsel kötü görünür. "Önizlemede og etiketi yok" kısmı ise önizlemeye özgü; WordPress'te SEO eklentisinin "Sosyal" sekmesi bunu karşılıyor.

**09 · Kısmen (düşük).** Sitede LinkedIn bağlantısı yok, sameAs yalnız Instagram ve X. B2B için LinkedIn yararlı olur ama bu bir site hatası değil, bir işletme kararı.

**10 · Katılıyorum (düşük).** `sayfa/fr/blog/oshibori-definition` içinde paylaşma bağlantısı yok. Basit bir iyileştirme.

**11 · Kısmen (düşük).** Rengin `rgba(255,255,255,.42)` olduğu doğru. Ancak yazı 21 px kalın; bu "büyük yazı" sayılır ve gereken oran 4,5 değil 3:1. Hesapladık: koyu mavi zeminde yaklaşık 3,4:1 (geçiyor), açık mavi kısımda 2,3–2,7:1 (geçmiyor). Seçili olmayan sekmenin soluk olması bilinçli bir tasarım; saydamlığı biraz artırmak yeterli.

**12 · Katılıyorum (düşük).** `.yr-c .yr-m > b` rengi rgb(138,148,158); beyaz zeminde 3,08:1, doğru.

**13 · Kısmen (düşük).** Atölyede yazı tipi Arial ve başlık rengi rgb(16,45,78) olduğunu doğruladık. Atölye ayrı bir ekibin işi; siteyle uyum iyi olur ama ziyaretçiyi engelleyen bir sorun değil. SS: `volga-x-atolye-fr-d-ilk.png`.

**14 · Katılıyorum (orta).** `cok-dil/?lang=fr` açıldığında şerit Fransızca ("← Revenir à HijyenLab") ama bağlantı `https://www.hijyenlab.com/#tasarim-atolyesi` yani Türkçe ana sayfa. Üst bilgideki "www.hijyenlab.com" bağlantısı da aynı yere gidiyor. Atölye paylaşılan bir bağlantıyla açılırsa yabancı ziyaretçi Türkçe sayfaya düşer.

**15 · Katılıyorum (düşük).** `sayfa/fr/blog/` sayfasında 21 kart, 13 farklı görsel; üç görsel 3'er kez kullanılmış.

**16 · Katılıyorum (düşük).** 21 fr yazının hepsinde "2026-12-06". Bağlantı gerçekten yalnız "mer" kelimesinde: `fruits de <a …#product>mer</a>`.

**17 · Katılıyorum (düşük).** fr rulo sayfasında 🍽 🏨 ☕ 🏢 birer kez var.

**18 · Katılıyorum (düşük).** fr rulo sayfasında başlık, tablo hücresi ve şerit düğmelerinde `hyphens:auto` açık. Maison'un ekran görüntüsünde it şeritte "preven-tivo" bölünmesi görülüyor (`03-maison/kaydirma-sayfa_it_scaldasalviette_m.png`).

**19 · Katılıyorum (düşük).** Telefonda alttaki şerit (68 px) ve "Retour en haut" düğmesi (48 px) birlikte görünüyor; düğme içerik yazısını kapatıyor. SS: `volga-x-fr-m-kaydir-2500.png`.

**20 · Kısmen (düşük).** "Page produit →" bağlantılarının yüksekliği masaüstünde 18 px; bu doğru. Ama telefonda alt bilgideki e-posta ve menü bağlantılarını ölçtük: 40–59 px. "Alt bilgi bağlantıları 18 px" iddiası doğrulanmadı.

**21 · Kısmen (düşük).** "…grands hôtels et institutions de Turquie" cümlesi var ve iletişimde cevap saati, cevap dili yok; bunlar doğru. Ancak bir Türk üretici için Türkiye referansı ve +90 numara doğal. Uluslararası referans yoksa uydurulmamalı. Cevap dili ve saatinin yazılması iyi bir öneri.

**22 · Katılıyorum (düşük).** 63 görsel, 7 srcset (raporda 5 yazıyor, küçük fark), görsel 800×329 px. 23 stil bloğu toplam yaklaşık 100 KB. Hız iyi olduğu için önemi düşük.

**23 · Kısmen (düşük).** Önizlemede 275 dosyada `https://www.hijyenlab.comhttps://…` görsel adresi var, it ana sayfa başlığı İngilizce ve ürün sayfasındaki dil seçici diğer dilin ana sayfasına gidiyor; bunları doğruladık. Teslimde bu sorunlar yok. Canlı site WordPress olacağı için önemi düşük; WPML sayfa eşleştirmesi notu yerinde.

**24 · Kısmen (düşük).** Arapça sayfada Latin harfli "Oshibori" ile "أوشيبوري" birlikte kullanılıyor. "الأوشيبوري" ise aynı kelimenin "el-" takılı hâli; iki ayrı yazım sayılmaz. Tutarsızlık yalnız Latin/Arap harfi arasında.

**25 · Kısmen (orta).** Ürün kartları ve baskısız şeritte 3D paket çizimleri baskın; açılışta gerçek fotoğraf var. Gerçek ortam fotoğrafı dönüşüme yardım eder; ama bu bir hata değil, bir içerik yatırımı önerisi.

**26 · Katılıyorum (orta).** "Le sachet comme la serviette qu'il contient sont recyclables." Kullanılmış ıslak havlunun geri dönüştürülebilir olduğu iddiası şüphe uyandırır, özellikle Avrupalı alıcıda güveni zedeler. Cümle yalnız paket için ve açık biçimde kurulmalı.

**27 · Katılıyorum (düşük).** `<input type="tel" autocomplete="tel" required>`, örnek yazı yok. Basit ve yararlı bir ekleme.

## Maison'un atladığı / dar tuttuğu bulgular

**05-volga-ek-01 · Baskısız şeritteki başlık sorunu İspanyolca ve Rusçada da var (orta).** Masaüstünde (1280 px) "Toalla húmeda en rollo", "Toalla húmeda plegada" (es) ve "Рулонное влажное полотенце", "Сложенное влажное полотенце" (ru) iki satıra taşıyor ve gri çizgi ilk satırın üstünden geçiyor. Maison yalnız fr ve it dedi; düzeltme yalnız bu iki dile yapılırsa es ve ru'da sorun kalır. SS: `volga-x-es-baskisiz-d.png`. Öneri: düzeltme tek yerde, bölümün ortak stilinde yapılmalı; böylece tüm diller düzelir.

**05-volga-ek-02 · "70–80 °C" telefonda İspanyolca, Rusça ve Almancada da üç satıra bölünüyor (orta).** Ölçüm: 48 px yazıda kutu yüksekliği es, ru, de, fr, it'de 144 px (3 satır); ro, el, bg, en, ar'da 96 px (2 satır). Öneri: sayı ve "°C" bölünmeyecek şekilde tek parça tutulmalı, telefonda yazı boyutu küçültülmeli; düzeltme tüm dillerde kontrol edilmeli. SS: `volga-x-fr-m-70-80.png`.
