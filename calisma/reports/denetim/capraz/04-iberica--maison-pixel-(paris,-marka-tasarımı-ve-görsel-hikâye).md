# Ibérica Web → Maison Pixel raporunun çapraz denetimi

Maison Pixel'in 27 bulgusunu tek tek sitede kontrol ettik (kod dosyası, önizleme sayfası ve kendi ekran görüntülerimiz).
Bizim ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/ib4-*.png`

**Genel yorum:** Rapor sağlam ve büyük ölçüde doğru. Kanıtların çoğunu birebir doğruladık. Birkaç maddede önemi düşürdük. Bunun nedeni ya küçük bir sayım hatası ya da işin sitenin değil kurulumun konusu olması. Bilinçli kararları hata sayan bir bulgu yok.

| No | Konu | Karar | Bizim önem önerimiz |
|---|---|---|---|
| 01 | FR rulo sayfası eğik yazı, ölçü seçici bozuk | Katılıyorum | Yüksek |
| 02 | Baskısız kartlarda iki satırlık ad çizgi altında | Katılıyorum | Orta |
| 03 | 70–80 °C telefonda bölünüyor | Katılıyorum | Düşük |
| 04 | Birebir çeviri marka cümleleri | Kısmen | Düşük |
| 05 | Özel koku 2 palet / oshibori 1 palet | Kısmen | Orta |
| 06 | FR başlık anahtar ifadesi metinde az | Katılıyorum | Orta |
| 07 | Ürün/blog başlıkları için yedek yok | Kısmen | Orta |
| 08 | Paylaşım görseli yalnız TR ve EN | Katılıyorum | Orta |
| 09 | LinkedIn yok | Kısmen | Düşük |
| 10 | Blogda paylaşma düğmesi yok | Kısmen | Düşük |
| 11 | Açılış sekmelerinde düşük kontrast | Katılıyorum | Orta |
| 12 | Pantone yazılarında kontrast | Kısmen | Düşük |
| 13 | Atölyenin yazı tipi ve rengi farklı | Katılıyorum | Orta |
| 14 | Atölyeden dönüş Türkçe ana sayfaya | Katılıyorum | Orta |
| 15 | Blog kapak görselleri tekrarlanıyor | Katılıyorum | Düşük |
| 16 | Aynı yayın tarihi; bağlantı 'mer' kelimesinde | Katılıyorum | Düşük |
| 17 | Ürün sayfasında emoji | Katılıyorum | Düşük |
| 18 | Otomatik heceleme | Katılıyorum | Düşük |
| 19 | Yukarı çık düğmesi içeriği örtüyor | Kısmen | Düşük |
| 20 | Küçük dokunma alanları | Katılıyorum | Düşük |
| 21 | Güven cümlesi Türkiye'ye dayanıyor | Katılıyorum | Orta |
| 22 | Büyük kart görselleri / satır içi CSS | Katılıyorum | Düşük |
| 23 | Önizleme ile teslim farkları | Katılıyorum | Düşük |
| 24 | Arapçada Oshibori yazımı | Katılıyorum | Düşük |
| 25 | Gerçek kullanım fotoğrafı az | Kısmen | Orta |
| 26 | "Geri dönüştürülebilir" açıklamasız | Katılıyorum | Düşük |
| 27 | Telefon alanında örnek yok | Katılıyorum | Düşük |

## Ayrıntılı gerekçeler

**03-maison-01 – Katılıyorum, yüksek.** Önizlemede (`sayfa/fr/serviettes-humides-rouleau/`) ve teslim dosyasında (`yeni-sayfalar/fr/hijyenlab-rulo-fr.html`) ölçü kutusu aynen `<span>25×25<em> cm25×30le plus demandé30×30 cm30×35 <em>cm</em></span>`. Sayfayı tarayıcıda açtık: 308 öğenin 238'i eğik yazıyla çıkıyor, ölçü kutusunda "25×25 / cm25×30le plus demandé30×30 cm30×35 / cm" yazıyor. 11 dilin rulo dosyasını da taradık. Hata yalnız Fransızcada var, diğer 10 dil doğru. Düzeltmesi tek satır. Ama Fransızca ana ürün sayfası bozuk göründüğü için önemi yüksek kalmalı. SS: `ib4-fr-rulo-olcu-d.png`

**03-maison-02 – Katılıyorum, ama önemi orta.** fr ve it ana sayfada "Serviette humide en rouleau" ve "Salvietta rinfrescante in rotolo/piegata" başlıkları 46 px yüksekliğinde yani iki satır. Maison'un ekran görüntüsünde ilk satırın çizgiyle kesildiği açıkça görülüyor. Sorun gerçek, ama sayfanın tek bir bölümünü etkiliyor ve satışı durdurmuyor. Bu yüzden önemi "yüksek" değil "orta".

**03-maison-03 – Katılıyorum, düşük.** Maison'un ekran görüntüsünde (kirpik-fr-mobil-70-80-kirik.png) büyük turuncu "70– / 80 °C" sayısı gerçekten ikiye bölünmüş. Adım kartındaki "Prêtes à 70–80 °C" başlığı ise tek satırda kalıyor (SS: `ib4-fr-m-70-80.png`). Sorun görüntüyle ilgili, anlamı bozmuyor. Bu yüzden önemi düşük.

**03-maison-04 – Kısmen, düşük.** "Précieux même après usage" ve "Des solutions saines et hygiéniques." metinde gerçekten var ve düz duruyor. Ancak "grands hôtels" fr ana sayfada 3 kez değil 2 kez geçiyor (başlık ve alt cümle). Üslup tercihi olduğu için önemi düşük.

**03-maison-05 – Kısmen, orta.** fr ana sayfada "à partir de 2 palettes", fr oshibori sayfasında "à partir d'1 palette" yazıyor. en/oshibori-towels sayfasında da "from a minimum of 1 pallet" var. Yabancı dillerde özel kokunun 2 palet olması bilinçli bir karar. Oshibori sayfaları bu kararla çelişiyor. Bu bir hata değilse en azından açıklama gerekiyor. Kanıt doğru, önerisi de iki yolu açık bırakıyor. "Kısmen" dememizin nedeni şu: hangi rakamın doğru olduğuna site sahibi karar vermeli ve çözüm buna göre seçilmeli.

**03-maison-06 – Katılıyorum, orta.** Başlık "Lingettes rafraîchissantes personnalisées avec logo | HijyenLab". Metinde "lingettes rafraîchissantes" 1 kez geçiyor, "serviette(s) humide(s)" ise bizim sayımımızda 59 kez (Maison 20 demiş, fark dipnot ve SSS'den geliyor olabilir). Sonuç değişmiyor: başlıktaki ifade ile sayfa metni uyuşmuyor.

**03-maison-07 – Kısmen, orta.** `hijyenlab-baslik-kodu.html` açıklamasında "Ana sayfalarda … (SEO eklentisi boşsa)" yazıyor, yani yedek yalnız ana sayfalarda çalışıyor. Önizlemedeki `sayfa/fr/serviettes-oshibori` sayfası da ana sayfa başlığını taşıyor. Fakat başlıklar ve adresler için hazır bir liste (`seo-basliklar-ve-adresler.txt`) zaten verilmiş. Yani iş planlı, yalnız elle yapılacak. Risk unutulmasında. Önemi orta kalabilir.

**03-maison-08 – Katılıyorum, orta.** Teslimde yalnız `hijyenlab-paylasim-1200x630.jpg` ve `-en.jpg` var. `ELLE_KURULUM_TALIMATI.txt` dosyasında da "Paylaşım görseli yabancı dillerde: hijyenlab-paylasim-1200x630-en.jpg" yazıyor. Önizleme sayfasında `og:` etiketi 0 tane.

**03-maison-09 – Kısmen, düşük.** Sitede LinkedIn bağlantısı yok, bunu doğruladık. Ama bu bir site hatası değil, bir pazarlama kararı. B2B satış için LinkedIn mantıklı bir öneri, yine de önemi düşük.

**03-maison-10 – Kısmen, düşük.** Paylaşma düğmesi gerçekten yok. B2B blogunda bu küçük bir kazanç olur, iyileştirme olarak kalmalı.

**03-maison-11 – Katılıyorum, orta.** Seçili olmayan sekmelerin rengi tarayıcıda ölçtüğümüzde `rgba(255,255,255,0.42)` çıktı ("Dans les cafés et restaurants", "Per bar e ristoranti"). Ekranda da soluk görünüyor. SS: `ib4-fr-baskisiz-d.png` (açılış bölümü)

**03-maison-12 – Kısmen, düşük.** axe aracının sonucunu yeniden üretmedik. Kodda yalnız `.yr-m` stilleri göründü. Bulgu olası, ancak önemi düşük bir ayrıntı.

**03-maison-13 – Katılıyorum, orta.** `cok-dil/?lang=fr` açıldığında gövdenin yazı tipi "Arial, sans-serif" çıkıyor. Logo, sitedeki kobalt logodan farklı olarak gri-mavi tonda (SS: `ib4-cokdil-fr-m.png`, `ib4-cokdil-fr-d.png`). Atölye ayrı bir ekibin işi, deneyim olarak değerlendirdik: siteden atölyeye geçince marka değişmiş gibi bir his oluşuyor.

**03-maison-14 – Katılıyorum, orta.** `cok-dil/site-return.js` dosyasında `var hedef = 'https://www.hijyenlab.com/#tasarim-atolyesi'` yazıyor. Bu hedef yalnız siteden gelindiğinde değişiyor. Dönüş şeridi Fransızca ("← Revenir à HijyenLab") olduğu hâlde bağlantı Türkçe ana sayfaya gidiyor. Bunu tarayıcıda doğruladık.

**03-maison-15 – Katılıyorum, düşük.** `sayfa/fr/blog/` sayfasında 13 farklı görsel var, 3 tanesi 3'er kez kullanılmış. Saydığımız rakamlar Maison'unkilerle aynı.

**03-maison-16 – Katılıyorum, düşük.** 21 fr yazının hepsinde `datePublished: 2026-12-06` yazıyor. Oshibori yazısında bağlantı yalnız `mer` kelimesinde, bunu da gördük.

**03-maison-17 – Katılıyorum, düşük.** fr rulo sayfasında 🍽 🏨 ☕ 🏢 emojileri birer kez kullanılmış.

**03-maison-18 – Katılıyorum, düşük.** fr ana sayfada 5, fr rulo sayfasında 4 yerde `hyphens:auto` var. Maison'un örnek verdiği kelime bölünmeleri bununla açıklanıyor.

**03-maison-19 – Kısmen, düşük.** Maison'un ekran görüntüsü (kaydirma-ana-sayfa_fr_m.png) düğmenin üst üste bindiğini gösteriyor. Ancak bu yalnız kaydırırken bir an görülüyor, sabit bir kayıp değil.

**03-maison-20 – Katılıyorum, düşük.** Ölçüler makul görünüyor, öneri de doğru.

**03-maison-21 – Katılıyorum, orta.** fr açılışta "choisi par les grands hôtels et institutions de Turquie" yazıyor. Yabancı bir alıcı için bu güven cümlesi zayıf kalıyor. Oysa açılıştaki paket görsellerinde Sheraton ve Swissôtel gibi uluslararası adlar zaten var. Cümle bunlardan güç alabilir.

**03-maison-22 – Katılıyorum, düşük.** Hız iyi olduğu için önemi düşük, Maison da bunu yazmış.

**03-maison-23 – Katılıyorum, düşük.** it ana sayfanın başlığı önizlemede "Custom Printed Wet Wipes & Refreshing Towels | HijyenLab". `hijyenlab.comhttps…` hatası 275 dosyada var (kendi sayımımız da 275). Teslim doğru olduğu için bu yalnız önizlemenin sorunu.

**03-maison-24 – Katılıyorum, düşük.** ar açılışta "…مناديل مبللة، Oshibori" yazıyor, açıklama metninde ise "الأوشيبوري". İki farklı yazım var.

**03-maison-25 – Kısmen, orta.** 3D paket çizimlerinin baskın olduğu doğru. Açılışta ise gerçek bir sokak fotoğrafı üzerine paket görseli kullanılmış. "Fotoğraf serisi çekilmeli" önerisi yerinde, ama bu bir hata değil, yatırım önerisi.

**03-maison-26 – Katılıyorum, düşük.** fr ana sayfada "Le sachet comme la serviette qu'il contient sont recyclables." cümlesi var. Neyin hangi koşulda geri dönüştürüldüğü kısaca açıklanmalı.

**03-maison-27 – Katılıyorum, düşük.** `<input type="tel" autocomplete="tel" required>` alanında örnek yazı boş, fr ve it'de aynı. Form bilinçli olarak sade tutulmuş, bu öneri o sadeliği bozmuyor.

## Eksik bulgu
Maison'un kapsamı dışında kalan, ayrıca doğrulayıp önemli bulduğumuz yeni bir hata çıkmadı. Önceliklendirme açısından tek eklememiz şu: 01 numaralı Fransızca rulo hatası tek satırlık bir düzeltme. Hem teslim dosyasında hem önizlemede **ilk iş** olarak yapılmalı. Diğer 10 dilin rulo dosyasında aynı hata yok, bunu kontrol ettik.
