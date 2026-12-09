# Çapraz denetim: Carpathia Labs → Ibérica Web raporu

İnceleyen: Carpathia Labs (06) · İncelenen: Ibérica Web (04) · Tarih: 09.12.2026

Ibérica'nın 27 bulgusunun hepsini önizleme dosyalarında, teslim dosyalarında ve ekran görüntülerinde tek tek kontrol ettik. Kendi ekran görüntülerimiz şu klasörde:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/06-carpathia-capraz/`

**Genel kanaat:** Rapor dikkatli hazırlanmış. Bulguların büyük çoğunluğu gerçek ve kanıtları doğru. Bazı bulguların önemi fazla yüksek verilmiş (01, 02). Bazıları da hata değil, pazarlama tercihi (08, 09, 15). En önemli gerçek sorun, Oshibori sayfalarında özel koku için en az siparişin 2 palet yerine **1 palet** yazması (03). Bu çelişki teslim dosyalarında da var, yani WordPress'e de bu haliyle gidecek.

## Karar tablosu

| No | Konu | Karar | Bizim önem önerimiz |
|---|---|---|---|
| 01 | İtalyanca atölyede "Lei" hitabı ve farklı ürün adları | Katılıyorum | orta |
| 02 | ES'de "toallitas refrescantes" / "monodosis" yok | Kısmen | orta |
| 03 | Özel koku: 2 palet mi 1 palet mi | Katılıyorum | **yüksek** |
| 04 | Önizlemede IT başlıkları İngilizce, ES alt sayfa başlıkları aynı | Katılıyorum | orta |
| 05 | IT'de "salviettine al limone" yok | Kısmen | düşük |
| 06 | Türkiye merkezli dil, AB'ye taşıma süresi yok | Kısmen | orta |
| 07 | Haritada İspanya ve İtalya yok, "tüm ülkelere" iddiası | Katılıyorum | orta |
| 08 | Kebab vurgusu | Kısmen | düşük |
| 09 | ES/IT haritasında "Kuzey Kıbrıs" | Kısmen | düşük |
| 10 | Mobil menü eksik | Kısmen | orta |
| 11 | Gömülü atölye telefonda ikinci logo, üst üste binen düğme | Katılıyorum | orta |
| 12 | Ürün kartı görselleri telefonda küçük | Katılıyorum | orta |
| 13 | Pantone yıl etiketi kontrastı | Katılıyorum | düşük |
| 14 | Paylaşım görseli ES/IT'de İngilizce | Kısmen | orta |
| 15 | LinkedIn yok | Kısmen | düşük |
| 16 | Şirket işaretlemesi her dilde Türkçe | Katılıyorum | orta |
| 17 | IT blog tablosu telefonda kesik | Katılıyorum | düşük |
| 18 | Başlıklarda otomatik heceleme | Katılıyorum | düşük |
| 19 | 10,5–12 piksel yazılar | Katılıyorum | düşük |
| 20 | Birebir çeviri kalıplar | Kısmen | düşük |
| 21 | Görünmeyen metinlerde büyük harfli "Oshibori" | Katılıyorum | düşük |
| 22 | Blog yazılarının hepsi aynı tarihli | Kısmen | düşük |
| 23 | ES SEO başlıklarında "| HijyenLab" eki eksik | Kısmen | düşük |
| 24 | Google Fonts gecikmesi | Kısmen | düşük |
| 25 | Form "arayalım" diyor, WhatsApp açıyor | Kısmen | düşük |
| 26 | İngilizce dil öneri şeridi | Kısmen | düşük |
| 27 | Önizlemede ürün işaretlemesi görsel adresi bozuk, dil seçici ana sayfaya gidiyor | Katılıyorum | düşük |

## Bulgu bulgu gerekçeler

**01 – Katılıyorum, önem orta (yüksek değil).** `cok-dil/i18n/it.js` dosyasında "Il design della salvietta da qualsiasi immagine del logo che possiede", "Desidera vedere prima il prodotto? Richieda un campione gratuito" ve 5 kez "Salvietta umidificata in rotolo" geçiyor. İtalyanca ana sayfada ise "Richiedete un preventivo…", 13 kez "salvietta rinfrescante in rotolo" ve 10 kez "profumazioni" var. Tutarsızlık gerçek. Ama ziyaretçiyi durduracak bir hata değil, metin birliği sorunu. Atölye ayrı bir ekip tarafından yapıldığı için bu öneri o ekibe iletilmeli.

**02 – Kısmen, orta.** Sayımlar doğru: ES sayfalarında "toallitas refrescantes" ve "monodosis" hiç geçmiyor. Yalnız raporda atlanan bir nokta var: tekil "toalla refrescante" 11 kez geçiyor, ürün sayfası alt başlığı da "Toalla refrescante en rollo" (bkz. `06-carpathia-capraz/es-rollo-1280-ilk.png`). Yani konu sitede hiç yok değil, yalnızca çoğul arama biçimi eksik. Önerilen ekleme mantıklı, ama "yüksek" önem abartılı.

**03 – Katılıyorum, önem yüksek.** ES ana sayfada "…a partir de 2 palés", IT ana sayfada "a partire da un minimo di 2 pallet" yazıyor. ES Oshibori sayfasında ise "Para oshibori, creamos una fragancia exclusiva para su marca a partir de 1 palé" yazıyor. Aynı ifade teslimdeki `yeni-sayfalar/es/hijyenlab-oshibori-es.html` ve `yeni-sayfalar/it/hijyenlab-oshibori-it.html` dosyalarında da var. Belirlenen kural "özel koku 2 palet". Müşteri 1 palette özel koku isteyebilir, bu da teklif sırasında anlaşmazlık çıkarır. Bu yüzden önemi bir basamak yükseltiyoruz.

**04 – Katılıyorum, orta.** `ana-sayfa/it/index.html`, `sayfa/it/oshibori` ve IT blog sayfalarında başlık "Custom Printed Wet Wipes & Refreshing Towels | HijyenLab". ES Oshibori ve rulo sayfalarında başlık "Fabricante de toallitas húmedas con logo | HijyenLab". Teslimdeki `hijyenlab-seo-basliklar.txt` dosyasının 47. satırında doğru IT başlığı var. Asıl risk WordPress'te: Yoast alanı boş bırakılırsa başlık kodu ana sayfa başlığını basar. Kurulum kontrol listesine eklenmeli.

**05 – Kısmen, düşük.** "salviette/salviettine al limone" gerçekten geçmiyor. Ama "Limone" kokusu sayfada 30'dan fazla yerde anlatılıyor. Bu ifadenin arandığına dair bir kanıt verilmemiş. İyileştirme olarak yapılabilir.

**06 – Kısmen, orta.** Hero'da "…elegido por los principales hoteles e instituciones de Turquía" yazıyor, IT'de karşılığı "…della Turchia". ES ürün sayfalarında (rulo, katlı, mendil, Oshibori) "A toda Turquía y a cualquier país del mundo" var. Bulgu doğru. Ancak aynı cümle IT ürün sayfalarında da 4 kez geçiyor ("In tutta la Turchia e in tutti i paesi del mondo"), rapor bunu atlamış. Türkiye'deki referanslar güven verdiği için tamamen çıkarılmasını önermiyoruz. Teslim cümlesi "Europa" öne alınarak yazılabilir.

**07 – Katılıyorum, orta.** ES haritasında 24 ülke etiketi var (Canadá … Polonia), España ve Italia listede yok. Başlık ve SSS işaretlemesi "Exportamos a todos los países" diyor (IT: "Esportiamo in tutti i paesi"). İspanyol ya da İtalyan ziyaretçi, satış yaptığı ülkeyi haritada göremiyor. Önerilen çözüm uygun.

**08 – Kısmen, düşük.** Metinler doğru: ES rulo sayfasında "restaurantes de carne, pescado y kebab", ES blog başlığında "Toallas húmedas en restaurantes de kebab, carne y pescado", IT blog başlığında "…ristoranti di kebab, griglierie…" yazıyor. Ancak kebab salonları İspanya'da da İtalya'da da yaygın, bu bir hata değil. Asador/marisquería eklemek iyi bir yerelleştirme önerisi, önemi düşük.

**09 – Kısmen, düşük.** ES'de "Chipre del Norte", IT'de "Cipro del Nord" var. Yunanca sayfada bu etiket yok (23 ülke). Ancak EN, DE, FR ve RU sayfalarında da bu etiket duruyor. Yani yalnızca Yunanca pazara göre yapılmış bir istisna var, ES ve IT diğer dillerle aynı. Kaldırıp kaldırmamak site sahibinin pazarlama kararı. Hata saymıyoruz, düşük önemli bir öneri olarak bırakıyoruz.

**10 – Kısmen, orta.** `es-menu-390.png` görüntüsünde menü yalnızca Productos, Referencias, Certificados, Contacto ve 11 dilden oluşuyor. Ancak ilk ekranda "Pida presupuesto con su logotipo" düğmesi ve WhatsApp/e-posta kutuları zaten görünüyor, yani teklif yolu kapalı değil. Dil listesinin menünün yarısını kaplaması ve blog bağlantısının olmaması gerçek bir iyileştirme alanı.

**11 – Katılıyorum, orta.** `es-ana-atolye-acik-390.png` görüntüsünde ikinci bir HijyenLab logosu ve "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." yazısı görünüyor. Yazı tipi sitenin yazı tipinden farklı. "Seguir en la página" düğmesi "¿Necesita ayuda?" şeridinin üstüne biniyor. Gördüğümüz bu. Öneri atölye ekibine gidecek.

**12 – Katılıyorum, orta.** `es-urunler-390.png` görüntüsünde iki sütunlu kartlarda (plegada, toallita, oshibori) paket görselleri çok küçük, üzerlerindeki logo okunmuyor. Ürün satan bir sitede ürünün görünmesi önemli.

**13 – Katılıyorum, önem düşük.** CSS'te `.yr-m b{font-size:13px;color:#8a949e}` var, beyaz zeminde oran yaklaşık 3:1. Bizim saydığımızda ES ana sayfada bu öğeden 7 tane var (raporda 8 deniyor). Yalnızca yardımcı yıl etiketleri olduğu için önemi düşük. Rengi koyulaştırmak kolay bir düzeltme.

**14 – Kısmen, orta.** `ELLE_KURULUM_TALIMATI.txt` dosyasında "Paylaşım görseli yabancı dillerde: hijyenlab-paylasim-1200x630-en.jpg" yazıyor ve ürün/blog sayfaları için bir görsel talimatı yok, bu doğru. Teslim HTML dosyalarında paylaşım etiketi olmaması normal, çünkü bu işi Yoast yapıyor. Asıl eksik, ürün ve blog sayfalarının paylaşım görselinin talimatta tanımlanmamış olması. Her dil için ayrı görsel hazırlamak ise isteğe bağlı bir iyileştirme.

**15 – Kısmen, düşük.** Sitede yalnızca instagram.com/hijyenlab ve x.com/hijyenlab var, LinkedIn yok. Bu doğru. Ama bu bir site hatası değil, şirketin hesap açma kararı. B2B satış için faydalı bir öneri.

**16 – Katılıyorum, orta.** `hijyenlab-baslik-kodu.html` dosyasında `dil` değişkeni zaten var ve başlıklar dile göre seçiliyor. Buna rağmen kurum açıklaması ("İstanbul merkezli logolu rulo ıslak havlu…"), katalog adı ("Ürünler") ve ürün adları her dilde Türkçe çıkıyor. Düzeltmesi kolay, çünkü aynı yöntem başlıklar için zaten kullanılıyor.

**17 – Katılıyorum, düşük.** `it-blog-tablo-390.png` görüntüsünde 5. sütun kesik ve kaydırılabildiğine dair bir ipucu yok.

**18 – Katılıyorum, düşük.** Kendi görüntümüzde (`06-carpathia-capraz/es-rollo-1280-ilk.png`) başlık "Toallas húmedas en ro- / llo con su logotipo" diye bölünüyor. Sayfa CSS'inde `hyphens:auto` var. Başlıkta kelimenin bölünmesi özensiz görünüyor.

**19 – Katılıyorum, düşük.** Telefonda (390 px) ölçtük: "El más solicitado" 10,5 px, sertifika açıklamaları ("Buenas prácticas de fabricación", "Conforme a la normativa de la UE" vb.) 11,5 px.

**20 – Kısmen, düşük.** "Soluciones sanas e higiénicas", "Soluzioni sane e igieniche" ve "Valioso incluso después de usarlo" ifadeleri sayfada var. Kulağa birebir çeviri gibi geliyor, ama bu bir hata değil, üslup tercihi.

**21 – Katılıyorum, düşük.** ES meta açıklamasında "…toallitas y Oshibori con su logotipo…" yazıyor. Cins isim kuralına göre cümle içinde küçük harfle yazılmalı.

**22 – Kısmen, düşük.** ES ve IT bloglarındaki 42 kaydın hepsinde "datePublished": "2026-12-06" var. Ama bu önizlemedeki tarih. WordPress'te yazılar hangi gün yayınlanırsa o tarihi alır. Yazıları zamana yaymak iyi bir öneri, hata değil.

**23 – Kısmen, düşük.** Satır 24 ve 71'de marka eki yok, bu doğru. Ama aynı durum TR, DE, RU ve EL'deki uzun başlıklarda da var. Başlık uzunluk sınırı yüzünden bilerek çıkarılmış görünüyor. Böyle kalabilir.

**24 – Kısmen, düşük.** Ölçümü tekrarlamadık. Önizleme sunucusunda yapılan bir hız ölçümü WordPress'teki durumu göstermez. Yazı tipinin siteden yüklenmesi önerisi doğru, önemi düşük.

**25 – Kısmen, düşük.** Metinler doğru: başlıkta "…le llamaremos", WhatsApp mesajında "¿podrían llamarme?" yazıyor. Form bilerek sade tutuldu ve WhatsApp'a gidiyor. Bu yüzden yalnızca düğme metni önerisi olarak kabul ediyoruz ("Enviar por WhatsApp" daha açık bir beklenti yaratır).

**26 – Kısmen, düşük.** Kodda "This page is also available in English… View in English" şeridi var. Yalnızca tarayıcı dili İngilizce olan ziyaretçide çıkıyor, İspanyol müşteri büyük olasılıkla görmeyecek.

**27 – Katılıyorum, düşük.** `sayfa/es/toallas-humedas-rollo` sayfasında "image": "https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…" var. Dil seçicideki English/Deutsch/Italiano bağlantıları da `ana-sayfa/<dil>/` adresine gidiyor, ürünün o dildeki sayfasına değil. Teslim dosyalarında görsel adresi doğru. WPML kurulduktan sonra dil geçişleri kontrol edilmeli.

## Ibérica'nın atladığı bulgular

**06-carpathia-ek-01 – IT ürün sayfalarında da "Türkiye'nin her yerine" teslim cümlesi (orta).** Ibérica bu cümleyi yalnızca ES için yazmış. IT ürün sayfalarında da 4 kez "In tutta la Turchia e in tutti i paesi del mondo." geçiyor. Öneri: ES ve IT'de "In tutta Europa e in tutti i paesi del mondo" gibi bir ifade kullanılsın.

**06-carpathia-ek-02 – Oshibori'deki 1 palet çelişkisi teslim dosyalarında da var (yüksek).** Ibérica'nın 03 numaralı bulgusu yalnızca önizlemeye dayanıyor. WordPress'e kurulacak `calisma/teslim/yeni-sayfalar/es/hijyenlab-oshibori-es.html` ve `.../it/hijyenlab-oshibori-it.html` dosyalarında da "1 palé / 1 pallet" yazıyor. Kurulumdan önce bu dosyalarda düzeltilmezse çelişki canlı siteye geçer.
