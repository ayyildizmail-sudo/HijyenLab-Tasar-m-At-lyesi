# Çapraz denetim: Nordlicht Studio, Harbor B2B raporunu inceledi

İncelenen rapor: `calisma/reports/denetim/10-harbor/firma-raporu.md` (31 bulgu)
Yöntem: Her bulguyu önizleme kopyasında (yerel sunucu, 1280 px masaüstü, 820 px tablet, 390 px telefon) ve teslim dosyalarında kendimiz kontrol ettik. Kendi ekran görüntülerimiz:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/02-nordlicht/capraz-harbor/`

## Kısa sonuç

Harbor'un raporu genel olarak sağlam ve kanıtlı. 31 bulgunun 21'ine tamamen, 10'una kısmen katılıyoruz; tamamen reddettiğimiz bulgu yok. Kısmen dediklerimizde ya önemi abartılı bulduk (ör. sertifika PDF'i ve LinkedIn "yüksek" değil, "orta"), ya kanıtın bir kısmı tutmadı (ör. blog kartlarının yüksekliği), ya da sorun yalnız önizlemede var, WordPress'te çözülecek (dil seçici).

En çok katıldığımız ve öne alınmasını önerdiğimiz bulgular:
1. Tasarım atölyesinde hiç ölçüm yok (10-harbor-26): müşterinin atölyede nerede vazgeçtiğini hiç göremiyoruz.
2. Türkçe ana sayfa başlığı için iki farklı talimat (10-harbor-17): webmaster yanlış başlığı girebilir.
3. Form "sizi arayalım" diyor ama WhatsApp açıyor (10-harbor-28).
4. Ana görsel sekmelerinin silik yazısı (10-harbor-23): bizim ölçümümüzde karşıtlık 3:1'in de altında, yaklaşık 2,6:1.

## Bulgu bulgu kararlarımız

| Bulgu | Karar | Önem önerimiz | Gerekçe ve kendi kontrolümüz |
|---|---|---|---|
| 10-harbor-01 Referanslarda ülke/şehir yok, ihracat iddiasının kanıtı yok | Kısmen | orta | Doğru: referans paketlerinde (Hyatt, Hilton, Marriott, Four Seasons, EDITION, European Parliament…) yer bilgisi yok, "we can ship our products to any country" cümlesinin yanında ülke adı yok (en-1280-referanslar.png, en-1280-ref.png). Ancak bölümde ihracat yönlerini gösteren bir dünya haritası var; "hiç kanıt yok" demek fazla. Ülke adlarının harita altına yazılması yeterli olur. |
| 10-harbor-02 Ana görselde tanınan bina önünde dört otel markası | Kısmen | düşük | Görsel doğru tarif edilmiş (en-1280-ust.png). Ancak bu bilinçli bir vitrin: FR sayfasında aynı paketler Paris sokağının önünde duruyor (fr-820-ust.png), yani görsel dile göre yerelleştirilmiş. Bunu hata değil, güçlü yön olarak görüyoruz; değiştirme önerisine katılmıyoruz. |
| 10-harbor-03 Atölye farklı yazı tipi ve renkte | Katılıyorum | orta | Atölye gövde yazı tipi `Arial, sans-serif`, başlık laciverti ve bordo adım rengi; ana sitede Blinker ve kobalt (atolye-en-1280.png ile en-1280-ust.png). Atölye ayrı ekipte olsa da müşteri için tek marka; aynı bulguyu biz de yazdık. |
| 10-harbor-04 Masaüstü üst menüde teklif düğmesi ve Blog yok | Katılıyorum | orta | Masaüstü menüde yalnız Products, References, Certificates, Contact ve dil seçici var (en-1280-ust.png). Telefonda alt şeritte teklif düğmesi var, masaüstünde yok. |
| 10-harbor-05 Alt menüde ürün bağlantıları dağınık | Katılıyorum | düşük | Alt bilgide tek "Menu" sütununda 14 bağlantı var; Oshibori, Towel warmer, Hot and cold service, Blog'dan sonra Roll / Folded / Wet wipe en sonda (en-1280-alt.png). |
| 10-harbor-06 Blog listesinde görseller tekrar, kart yükseklikleri farklı | Kısmen | düşük | Görsel tekrarı doğru: FR listesinde `fr-logolu-rulo-islak-havlu-beyaz-renkli.webp` 4 kartta, `sicak-havlu-rulo-islak-havlu.webp` 3 kartta. Kart yüksekliği iddiası tutmuyor: aynı satırdaki iki kart her zaman eşit (607/607, 559/559, 584/584…); yalnız satırlar arası fark var, bu normal ızgara davranışı (blog-fr-1280-tam.png). |
| 10-harbor-07 "Aşağı kaydır" simgesi fotoğrafın köşesine biniyor | Katılıyorum | düşük | Simge x=626–654, y=688–732; fotoğraf x=631'de başlayıp y≈715'te bitiyor, sol alt köşeyle çakışıyor (en-1280-ust.png). |
| 10-harbor-08 Atölyede telefonda en az sipariş metni dar sütunda | Katılıyorum | orta | EN metin kutusu 169 px, DE 163 px genişlikte, 390 px ekranın sağ yarısı boş (atolye-en-390-minsiparis.png). Atölye ekibine iletilmeli. |
| 10-harbor-09 Telefonda "70–80°C" bölünüyor | Katılıyorum | düşük | Büyük "70–" bir satırda, "80°C" alt satırda (en-390-7080.png). Aynı bulgu bizim raporumuzda da var (DE). |
| 10-harbor-10 "Yukarı çık" düğmesi kartlara biniyor | Katılıyorum | düşük | 390 px'te mavi yuvarlak düğme BM41 kartının başlığının üstüne geliyor (en-390-y1500.png). |
| 10-harbor-11 Tablette metinler yarım genişlikte, düğme tam genişlikte | Katılıyorum | düşük | FR 820 px'te açıklama ve küçük not sol yarıda, teklif düğmesi tam genişlikte (fr-820-ust.png). Ek olarak "Déjà client ? Recommander" bağlantısı üst başlık çizgisinin de üstüne çıkmış (bkz. ek bulgu 03). |
| 10-harbor-12 Telefonda çerez kutusu ana teklif düğmesini kapatıyor | Katılıyorum | düşük | 390 px ilk açılışta "Get a quote with your logo" düğmesi çerez kutusunun altında kalıyor (en-390-ust.png). Alt şeritteki teklif düğmesi çerez kabulünden sonra görünür, bu yüzden düşük. |
| 10-harbor-13 Atölye başlığı EN ve DE'de doğal değil | Katılıyorum | orta | "A wipe design from any logo image you have" ve "Tuchdesign aus jedem Logobild, das Sie haben" (atolye-en-1280.png). Ayrıca "wipe" kelimesi sitenin kullandığı "wet towel" terimiyle de uyuşmuyor. |
| 10-harbor-14 Paylaşım görselinde "Custom printed" | Kısmen | düşük | Görselde "Custom printed wet towels & Oshibori" yazıyor (teslim/hijyenlab-paylasim-1200x630-en.jpg). Ancak EN Google başlığı da "Custom Printed" yazıyor; tutarsızlık iki yönlü ve okur için önemsiz. Görsel yeniden üretilirken düzeltilmesi yeterli. |
| 10-harbor-15 Ürün sayfalarında Product kaydında offers yok | Katılıyorum | orta | `yeni-sayfalar/en/hijyenlab-rulo-en.html` Product kaydında offers, review, aggregateRating yok; bütün dillerde `offers` sayısı 0. Bu alanlardan biri olmadan Google ürün zengin sonucunu göstermez. Aynı bulgu bizde de var. |
| 10-harbor-16 EN Google başlığı ile ana başlık farklı kelimede | Kısmen | düşük | Fark doğru: başlık "Custom Printed Wet Wipes & Refreshing Towels", H1 "Trusted by leading hotels and restaurants / Custom-printed roll wet towels". Ancak "roll wet towel az aranıyor olabilir" tahmin; kanıt yok. Bir anahtar kelime aracıyla bakılması önerisi doğru. |
| 10-harbor-17 TR ana sayfa başlığı için iki talimat | Katılıyorum | orta | `EK_AYRINTILI_TALIMAT.txt` satır 215: "Rulo Islak Havlu, Sıcak ve Soğuk Havlu · Logolu \| HijyenLab"; `hijyenlab-seo-basliklar.txt` satır 7 ve `hijyenlab-baslik-kodu.html`: "Logolu Islak Mendil ve Rulo Islak Havlu Üreticisi \| HijyenLab". Meta açıklama da iki dosyada farklı. Webmaster hangisini gireceğini bilemez. |
| 10-harbor-18 Şirket bilgisi Türkçe, yabancı diller için telefon yok | Kısmen | düşük | Doğru: `hijyenlab-baslik-kodu.html` açıklaması "İstanbul merkezli…" ve yabancı diller için ContactPoint'te `telephone` yok. Ancak yabancı dil sayfalarında aynı WhatsApp numarası (wa.me/905425699869, EN ana sayfada 13 kez) zaten görünüyor; etkisi küçük. |
| 10-harbor-19 Blog listesi başlığı yalnız "Blog", tarihler aynı, kapaklar tekrar | Kısmen | düşük | H1 gerçekten "Blog"; 21 EN yazının hepsinde datePublished 2026-12-06; 4 yazıda `sicak-havlu-rulo-islak-havlu` görseli. Ancak teslimdeki Google başlığı anahtar kelimeli ("Blog · Guide des serviettes humides et Oshibori", blog-diller/fr/seo-basliklar-ve-adresler.txt). "Haftada bir yayımla" bir içerik planı önerisi, hata değil. |
| 10-harbor-20 Gizlilik penceresinin başlıkları h2 | Katılıyorum | düşük | EN ana sayfada h2 listesinde "Privacy notice", "1. Data controller" … "10. Additional information…" ve "Legal notice" var (toplam 12 fazladan h2). |
| 10-harbor-21 Her sayfada ~100 KB gömülü stil | Katılıyorum | düşük | `hijyenlab-ana-sayfa-en.html` 226.868 bayt, bunun 98.523 baytı style; 7 gömülü görsel (rapor 5 diyor, küçük fark). Bizde de var. |
| 10-harbor-22 Önizlemede dil seçici ana sayfaya gidiyor | Kısmen | düşük | Doğru: `sayfa/en/roll-wet-towels/` ve blog yazısında "Deutsch" → `.../ana-sayfa/de/`. Ancak bu yalnız önizleme; teslim talimatı (ELLE_KURULUM_TALIMATI.txt, Aşama 3) WPML'de sayfaların birbirine bağlanmasını zaten istiyor. Kurulum sonrası kontrol önerisi yerinde. |
| 10-harbor-23 Ana görsel sekmelerinin yazısı okunmuyor | Katılıyorum | orta | Seçili olmayan sekmeler `rgba(255,255,255,0.42)`, 17 px. Bizim hesabımızla mavi zeminde karşıtlık yaklaşık 2,6:1 (rapor 3:1 diyor; durum daha da kötü). |
| 10-harbor-24 Pantone yıl etiketleri gri | Katılıyorum | düşük | `.yr-m b` renk #8a949e, 13 px, beyaz zeminde 3,08:1. Bizde de aynı bulgu var. |
| 10-harbor-25 Sertifikalar yalnız rozet, belge yok | Kısmen | orta | Sayfada hiç .pdf bağlantısı yok, doğru. Ancak bölümde ISO numaraları ve MSDS'in "available" olduğu yazılı (en-1280-ref.png). Belgeyi isteyen alıcı form ya da WhatsApp ile isteyebiliyor; "yüksek" değil "orta". "MSDS / sertifika iste" düğmesi iyi bir iyileştirme. |
| 10-harbor-26 Atölyede hiç ölçüm yok | Katılıyorum | yüksek | `cok-dil/` altındaki hiçbir dosyada gtag, dataLayer, googletagmanager geçmiyor. Ana sitede yalnız atölyeye giriş (`hl_atolye`) ölçülüyor; logo yükleme, ürün seçme, teklif gönderme hiç görülmüyor. Atölye ekibine öncelikli iş olarak verilmeli. |
| 10-harbor-27 hl_form ve hl_eposta önemli etkinlik değil | Katılıyorum | orta | Ana sayfa kodu `hl_form`, `hl_eposta`, `hl_telefon` olaylarını gönderiyor; `WEBMASTER_TALIMATI.txt` 4.4 yalnız hl_numune ve hl_whatsapp'ı önemli etkinlik yapıyor. `hl_telefon` da listeye eklenmeli. |
| 10-harbor-28 "Sizi arayalım" ile WhatsApp açılması çelişiyor; telefon örneği yok | Katılıyorum | orta | "Leave your details and we will call you." ve gönderince "WhatsApp is opening; just send the message." (en-1280-alt.png). Telefon alanında örnek metin boş. Öneri formun bilinçli sadeliğini bozmuyor, yalnız metin değişiyor. Bizim 02-nordlicht-13 ile aynı. |
| 10-harbor-29 LinkedIn yok | Kısmen | orta | Sitede ve sameAs'te yalnız Instagram ve X var, doğru. Ancak sayfa henüz açılmamış; bu bir sitede hata değil, iş kararı. B2B yabancı alıcı için LinkedIn önemli, fakat "yüksek" değil "orta". |
| 10-harbor-30 Paylaşım görseli yalnız TR ve EN | Katılıyorum | orta | Teslimde yalnız `hijyenlab-paylasim-1200x630.jpg` ve `-en.jpg`; ELLE_KURULUM_TALIMATI.txt satır 83 yabancı dillerde EN kartı kullanıyor. Bizim 02-nordlicht-07 ile aynı. |
| 10-harbor-31 Blog yazılarında paylaşma seçeneği yok | Katılıyorum | düşük | EN "hot-towel-or-cold-towel" yazısında LinkedIn/WhatsApp/bağlantı kopyalama yok. |

## Harbor'un atladığı bulgular (ek)

| Id | Departman | Bulgu | Önem | Kanıt | Öneri |
|---|---|---|---|---|---|
| 02-nordlicht-ek-01 | İçerik ve çok dilli metin | "İstediğiniz kadar saklayın" cümlesi aynı sayfadaki "2 yıl nemli" bilgisiyle çelişiyor | yüksek | EN ana sayfa: "Keep them as long as you like; they are always ready to serve." ve "As moist as day one for 2 years" (aynı durum DE, FR, IT, RO'da) | "2 yıla kadar saklayın, her an servise hazır" gibi süreli bir cümleye çevrilsin |
| 02-nordlicht-ek-02 | SEO / Sosyal medya | Blog yazıları WordPress'te "yazı" değil "sayfa" olarak kuruluyor: kategori, RSS, arşiv ve otomatik paylaşım eklentileri çalışmaz | orta | ELLE_KURULUM_TALIMATI.txt satır 64: "21 yazının her biri için yeni SAYFA (yazı/post değil)" | Yazılar "yazı (post)" olarak kurulsun; böylece RSS ile LinkedIn/X'e otomatik paylaşım ve tarih sıralaması mümkün olur |
| 02-nordlicht-ek-03 | Mobil deneyim | Tablette "Déjà client ? Recommander" bağlantısı başlığın üstüne, ana bloktan kopuk biçimde çıkıyor | düşük | FR ana sayfa 820 px: bağlantı üst başlık çizgisinin ("Serviettes chaudes et froides…") da üstünde (fr-820-ust.png) | 700–1100 px aralığında bu bağlantı masaüstündeki gibi teklif düğmesinin altına alınsın |
