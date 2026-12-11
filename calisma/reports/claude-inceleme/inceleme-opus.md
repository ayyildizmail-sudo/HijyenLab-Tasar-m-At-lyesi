# HijyenLab yeni site: bağımsız inceleme (Opus)

Tarih: 11 Aralık 2026 · İncelenen: önizleme kopyası (`wt-pages`), 10 dil (Türkçe, İngilizce, Almanca, Fransızca, İspanyolca, Rusça, Romence, Arapça, Yunanca, Bulgarca) ve atölye. İtalyancaya yalnızca kısaca baktım.

**Nasıl baktım:** Sayfaları kendi bilgisayarımda açtım. Masaüstü (1366 px) ve telefon (390 px) ekran görüntülerini tek tek okudum. Atölyede deneme logosu ("LOKANTA") yükleyip teklif ekranına kadar ilerledim; bunu Türkçe ve 9 yabancı dilde yaptım. 340 sayfanın tamamını kırık bağlantı, başlık ve açıklama açısından otomatik taradım. 80 ana sayfa ve ürün sayfasını telefonda taşma ve hata açısından denedim.
**İşaretler:** [Doğruladım] = kendim gördüm ya da ölçtüm. [Şüphe] = kontrol edilmesi gereken tahmin.

---

## En önemli 5 bulgu (özet)

1. **Google açısından bütün alt sayfalar aynı görünüyor.** Her dilde ürün sayfaları ve blog yazıları ana sayfanın başlığını ve açıklamasını taşıyor. Örneğin Türkçe "Oshibori" sayfasının ve 21 blog yazısının başlığı da "Logolu Islak Mendil, Rulo Islak Havlu Üreticisi | HijyenLab". Ayrıca hiçbir sayfada dil eşleştirmesi (hreflang) ve asıl adres etiketi (canonical) yok. [Doğruladım] — **yüksek**
2. **Atölye "fiyatınızı hemen görün" diyor ama Türkçe fiyat ancak dört bilgi girildikten sonra görünüyor:** teslimat ili, işletme adı, yetkili kişi ve telefon. Teklif ekranında 4 büyük kırmızı düğme yarışıyor. WhatsApp'a göndermek için de müşterinin önce görseli kaydetmesi, sonra WhatsApp'ı açıp görseli elle eklemesi gerekiyor. [Doğruladım] — **yüksek**
3. **Bütün sayfalar ve atölye penceresi önizleme adresine (github.io) sabit bağlı.** Ürün sayfası başına 64, ana sayfada 111 bağlantı var. Dil menüsü de ürün sayfasından diğer dilin *ana sayfasına* gidiyor, aynı ürünün o dildeki sayfasına gitmiyor. [Doğruladım] — **yüksek (yayına çıkmadan)**
4. **Atölyede çeviri açıkları var.** Isıtıcı kutusundaki "23 litre" yazısı 9 yabancı dilin hepsinde çevrilmeden duruyor; Rusça, Arapça, Yunanca ve Bulgarca da dahil. Almanca atölye ısıtıcıya "Handtuchwärmer" diyor; bu kelime Almancada banyo havlu radyatörü demek. Sitenin geri kalanı doğru kelimeyi ("Heißtuchwärmer") kullanıyor. [Doğruladım] — **orta**
5. **İnandırıcılığı zedeleyebilecek iddialar var.** "Ambalaj da içindeki havlu da geri dönüştürülebilir" deniyor; kullanılmış ıslak havlu için profesyonel alıcı buna şüpheyle bakar. Türkçede "CE" rozeti varken yabancı dillerde aynı yerde "EU" yazıyor. "ISO 14001:2026" ve "2027 Pantone rengi Aqua Splash" bilgilerinin doğru olduğundan emin olun. [Doğruladım: metinler] / [Şüphe: bilgilerin doğruluğu] — **orta-yüksek**

---

## 1. Sadelik ve tasarım

| # | Nerede | Sorun | Öneri | Öncelik |
|---|---|---|---|---|
| 1.1 | Ana sayfa, ilk ekran (masaüstü) | İlk ekranda 5 ayrı eylem var: başlıktaki "Hemen Ara", hero'da Arayın, WhatsApp, "Logonuzla fiyat alın" ve "Ücretsiz numune". H1'in altındaki küçük "Logolu rulo ıslak havlu" satırı alt başlık gibi duruyor ama aslında dönen görselin etiketi; okuyanı şaşırtıyor. [Doğruladım] | Hero'da tek ana düğme ("Logonuzla fiyat alın") ve tek ikincil düğme (WhatsApp) kalsın. Telefon başlıkta zaten var. Dönen etiket görselin üzerine taşınsın; telefonda zaten görselin üstünde ("Otellerde"). | orta |
| 1.2 | Ana sayfa, genel uzunluk | Sayfa masaüstünde yaklaşık 7.800 px, telefonda 9.200 px; 10 bölüm var. "Yılın renkleri" (Pantone) bölümü satın alma kararına az katkı veriyor ama tam bir ekran kaplıyor. [Doğruladım] | Pantone bölümünü küçültün ya da ürün sayfasına taşıyın. Alıcı fiyat, numune ve referans arasında daha hızlı gitsin. | düşük |
| 1.3 | Ana sayfa, "Belgeli üretim" rozetleri (masaüstü) | ISO numaraları ("9001:2015" vb.) dairenin dışına taşıyor ve beyaz çerçevenin üstüne biniyor; okunması zor. Telefonda sorun yok. [Doğruladım] | Numarayı dairenin altına yazın, telefondaki gibi. | orta |
| 1.4 | Ana sayfa, hero sol alt (masaüstü) | Görselin köşesinde anlamı belli olmayan boş bir "aşağı kaydır" kapsülü var; görselin kenarına biniyor. [Doğruladım] | Kaldırın. | düşük |
| 1.5 | Ana sayfaya gömülü atölye | Atölye açılınca içinde HijyenLab logosu, şirket adı ve e-posta bir kez daha çıkıyor; sayfanın içinde ikinci bir site açılmış gibi duruyor. Telefonda pencerenin içinde ayrıca kaydırma gerekiyor. "Sayfaya devam et" balonu "Görsel yüklemeden fiyat al" düğmesinin üstünü örtüyor. [Doğruladım] | Gömülü hâlde atölyenin kendi başlığını gizleyin. Telefonda gömmek yerine "Atölyeyi aç" düğmesiyle tam ekran açın. | orta |
| 1.6 | Atölye, "Size özel ambalaj" başlığı | Logo yüklendikten sonra başlığın çevresinde, sayfa genişliğinde siyah bir çerçeve görünüyor (odak çizgisi). Hata gibi duruyor. [Doğruladım] | Bu başlıkta odak çerçevesini görünmez yapın. | düşük |
| 1.7 | Atölye, logo önizlemesi | Deneme logomun çevresinde dört kenarlı kırmızı bir çerçeve vardı. Önizlemede ve teklif görselinde yalnızca üst ve alt çizgi kaldı, yan çizgiler silindi. [Doğruladım: tek denemede] / [Şüphe: başka çerçeveli logolarda da olabilir] | Çerçeveli logolarla deneyin. Müşterinin logosu haber verilmeden değişmemeli. | orta |
| 1.8 | Atölye dili | Site "siz" diye hitap ediyor ("yükleyin", "isteyin"); atölye düğmeleri "sen" diliyle yazılmış ("Logo veya görsel yükle", "Sadece yazı yaz"). [Doğruladım] | Düğmeleri de "siz" diline çevirin: "Logonuzu yükleyin", "Yalnızca yazı yazın". | düşük |
| 1.9 | Alt bilgi (footer) | "Sayfa" başlığı altında 14 bağlantı sırasız duruyor: ürünler, blog ve belgeler karışık. [Doğruladım] | "Ürünler" ve "Şirket" diye iki gruba ayırın. | düşük |
| 1.10 | Çerez kutusu | Masaüstünde hero'nun bir kısmını kapatıyor. Arapçada sağ alttaki hero metninin üzerine biniyor ve açıklama satırını örtüyor. [Doğruladım] | Kutuyu ince bir alt şerit yapın. | düşük |

## 2. Dönüşüm (teklif, atölye, WhatsApp)

| # | Nerede | Sorun | Öneri | Öncelik |
|---|---|---|---|---|
| 2.1 | Atölye, Türkçe fiyat adımı | Ana sayfa "fiyatınızı hemen görün", "üyelik yok" diyor. Oysa fiyat, il + işletme adı + yetkili kişi + telefon girilmeden açılmıyor ("Teklifi görmek için kırmızıyla işaretlenen bilgileri tamamlayın"). Söz verilenle yaşanan uyuşmuyor; acelesi olan alıcı burada bırakabilir. [Doğruladım] | Ya önce fiyatı gösterip "teklifi kaydetmek/göndermek için" bilgi isteyin, ya da ana sayfadaki vaadi "bilgilerinizi girin, fiyatınız anında hazır" diye düzeltin. İl seçimi kargo için yeter; kişi bilgisi sonra istenebilir. | yüksek |
| 2.2 | Atölye, teklif ekranı | Aynı ekranda 4 büyük kırmızı düğme var: "JPG olarak indir", "Bu tasarımı görüşelim", "Tasarımı düzenlemeye dön" ve "Isıtıcıyı da teklife ekle". Ayrıca "Teklifi ekibime gönder" ve "Adet / teslimatı değiştir" var. Geri dönme düğmesi bile ana eylem rengiyle boyanmış. [Doğruladım] | Tek ana düğme olsun: "WhatsApp'tan bu teklifi gönder". Diğerleri sade yazı bağlantısı olsun. | yüksek |
| 2.3 | Atölye, "Bu tasarımı görüşelim" | Talimat şu: "1 · JPG'yi kaydet → 2 · WhatsApp'ı aç → 3 · Görseli ekle". Özellikle telefonda üç ayrı iş. (Önizlemede sunucu kaydı kapalı; canlıda talep kaydının nasıl çalıştığını göremedim.) [Doğruladım: önizleme] | WhatsApp mesajına teklif kodu (ör. HL-3PSRFJ) ve ürün/adet otomatik yazılsın; görsel eklemek isteğe bağlı olsun. Kod yeterince bilgi taşıyor. | yüksek |
| 2.4 | Atölye ilk ekranı | Üst kısımda 5 yol var: logo yükle, yalnızca yazı, logom yok, görselsiz fiyat ve numune bağlantısı. Masaüstünde örnek tasarım vitrini (Hilton) yükleme düğmesinden önce geliyor; telefonda ise sıra ters. [Doğruladım] | "Logo yükle" en üstte ve tek başına dursun, diğerleri "başka yollar" altında toplansın. Masaüstünde de yükleme önce gelsin. | orta |
| 2.5 | Türkçe ürün sayfaları (ör. Rulo) | Hero'da WhatsApp düğmesi yok; WhatsApp yalnızca sayfanın en altındaki mavi kutuda çıkıyor (telefonda sohbet balonu var). Restoran sahibi en çok WhatsApp kullanıyor. [Doğruladım] | Ürün hero'suna "WhatsApp'tan sorun" ikincil düğmesi ekleyin. | orta |
| 2.6 | Türkçe ısıtıcı sayfası | Sayfada "Bilgi ve fiyat için bize yazın" yazıyor, fiyat yok. Oysa atölyede 360 $ (havluyla 324 $, %10 indirim) açıkça gösteriliyor. Türkçe sayfalarda fiyat gösterme kararıyla çelişiyor. [Doğruladım] | Isıtıcı sayfasına "360 $ + KDV, havluyla birlikte %10 indirimli" satırını ekleyin. | orta |
| 2.7 | Koku adı "Flambeau çiçeği" | Varsayılan ve "en çok tercih edilen" koku bu. Alıcı için hiçbir şey çağrıştırmıyor; bütün dillerde de aynen kalmış ("Flambeau flower", "Άνθος Flambeau"). [Doğruladım] | Yanına kısa bir tarif ekleyin (ör. "yumuşak çiçek") ya da daha anlaşılır bir ad verin. | düşük |
| 2.8 | Numune vaadi, yabancı diller | Başlık "Try ... for free" ve rozet "FREE samples" diyor; hemen altında "shipping is paid by the customer" yazıyor (Türkçede "kargo bizden"). Karar olarak sorun yok, ama büyük "ÜCRETSİZ" rozeti yanıltıcı algılanabilir. [Doğruladım] | Rozete "Free samples · you pay shipping only" gibi kısa bir alt satır ekleyin. | düşük |

## 3. Çeviri kalitesi

Genel değerlendirme [Doğruladım]: Statik sayfalarda (ana sayfa, ürünler, blog) yabancı dillerde Türkçe kalıntı bulamadım; yalnızca adres, şirket unvanı ve gizlilik metnindeki "KVKK Aydınlatma Metni" adı Türkçe kalmış, bunlar beklenen şeyler. Almanca, Fransızca, İspanyolca, Romence ve Rusça metinler doğal ve profesyonel. Hiçbir yabancı dil sayfasında fiyat sızıntısı yok. "Oshibori" yazımı Türkçede kurala uygun (kesme işareti yok). Almancada sayfa içinde hep büyük harfle yazılmış.

| # | Nerede | Sorun | Öneri | Öncelik |
|---|---|---|---|---|
| 3.1 | Atölye, ısıtıcı kutusu (bütün yabancı diller) | "23 litre · 200 W" satırı çevrilmemiş. Almancada "Liter", Fransızcada "litres", Rusçada "л", Arapçada "لتر", Yunancada "λίτρα", Bulgarcada "л" olmalı. [Doğruladım: 9 dilde] | Satırı çeviri dosyasına ekleyin. | orta |
| 3.2 | Almanca atölye ve ısıtıcı adresi | Atölyede "Handtuchwärmer BM41", adres `/de/handtuchwaermer/`. "Handtuchwärmer" Almancada banyo havlu radyatörü demek. Aynı ürüne ayrıca "Wärmeschrank" ve "Heißtuchwärmer" deniyor: üç farklı kelime. [Doğruladım] | Her yerde "Heißtuchwärmer" kullanın, adresi de `heisstuchwaermer` yapın. | orta |
| 3.3 | Rusça | Ana sayfada "1 паллета", atölyede "1 паллет" yazıyor. Sayfa içinde "Вашим" büyük harfle, açıklama etiketinde "вашим" küçük. Açıklamada "осибори" Kiril harfiyle, sayfada "oshibori" Latin harfiyle. [Doğruladım] | Her konuda tek bir yazımda karar kılın (ör. "паллета", "Вашим", "oshibori"). | düşük |
| 3.4 | Bulgarca | Açıklamada "ошибори" Kiril harfiyle, sayfada "Oshibori" Latin harfiyle. Ürün kartında "15 g на брой" (Latin g) ve "60 г/м²" (Kiril г) yan yana. [Doğruladım] | Birim ve ürün adını tek biçimde yazın. | düşük |
| 3.5 | Arapça | Ana sayfa başlığında "و Oshibori": "و" bağlacı ayrı ve Latin harfli kelimenin önünde. Açıklamada "الأوشيبوري" yazıyor. Aynı ürün iki farklı yazımla geçiyor. [Doğruladım] | Arapçada tek yazım seçin (ör. "الأوشيبوري (Oshibori)"). | düşük |
| 3.6 | İspanyolca ürün kartları | "60 g/m² · tejido no tejido" ifadesi kulağa garip geliyor ("dokunmuş dokunmamış"). [Doğruladım: metin] | "tela no tejida" ya da yalnızca "no tejido" yazın. | düşük |
| 3.7 | Fransızca | "Impossible d'importer votre logo ? … nous l'importons" deniyor; yükleme için "envoyer/télécharger" daha doğal. Isıtıcı sayfası başlığı "Réchauffeur de serviettes chaudes" ("sıcak havlu ısıtıcısı") aynı şeyi iki kez söylüyor. [Şüphe: dil zevki] | "Chauffe-serviettes professionnel BM41" ve "envoyer votre logo". | düşük |
| 3.8 | Yunanca | "μη υφασμένο ύφασμα" ifadesi biraz yapay. [Şüphe] | Sektörde yaygın olan "μη υφαντό ύφασμα (non-woven)" kullanılabilir. | düşük |
| 3.9 | "Oshibori" büyük harf kuralı | Bütün dillerin açıklama etiketlerinde cümle ortasında "and Oshibori", "et Oshibori", "y Oshibori" yazıyor; sayfa içinde ise küçük harf ("oshibori"). Kural: cümle ortasında küçük harf (Almanca hariç). [Doğruladım] | Açıklama etiketlerinde küçük harfe çevirin (Almancada büyük kalsın). | düşük |
| 3.10 | İtalyanca (kısaca baktım) | İtalyanca sayfaların hepsinde başlık ve açıklama İngilizce: "Custom Printed Wet Wipes & Refreshing Towels". [Doğruladım] | İtalyanca başlık ve açıklama yazın. | orta |

## 4. Teknik

| # | Nerede | Sorun | Öneri | Öncelik |
|---|---|---|---|---|
| 4.1 | Bütün dillerde ürün ve blog sayfaları | Sayfa başlığı ve açıklaması her dilde ana sayfanınkiyle aynı (Türkçe 6 ürün + 22 blog, diğer dillerde de öyle). Google aynı başlıklı onlarca sayfa görür; "rulo ıslak havlu" gibi aramalarda ürün sayfası öne çıkamaz. [Doğruladım: dosyada ve tarayıcıda] | Her sayfaya kendi başlığını ve açıklamasını verin (ör. "Logolu Rulo Islak Havlu – 25×30 cm | HijyenLab"). H1'ler zaten iyi; başlık için kullanılabilir. | yüksek |
| 4.2 | Bütün sayfalar | Dil eşleştirmesi (hreflang) yok, asıl adres (canonical) yok, paylaşım görseli/başlığı (Open Graph) yok. Önizlemede "noindex" var; bu önizleme için doğru, yayında kaldırılmalı. Kökte robots.txt ve site haritası (sitemap) yok. [Doğruladım] | Yayın sürümünde bunları ekleyin; noindex'i kaldırın. | yüksek |
| 4.3 | Bütün sayfalar ve atölye penceresi | Bağlantılar, görseller ve atölye penceresi tam önizleme adresine (`ayyildizmail-sudo.github.io/...`) yazılmış. Sayfa içi yapılandırılmış veri ise `www.hijyenlab.com` adresini gösteriyor. Yayında adresler değiştirilmezse site önizlemeye bağlı kalır. [Doğruladım] | Göreli adres kullanın ya da yayın sırasında adresleri otomatik değiştirin; sonra bir kez kırık bağlantı taraması yapın. | yüksek |
| 4.4 | Dil menüsü (ürün ve blog sayfaları) | Örneğin Almanca rulo sayfasından "English" seçince İngilizce rulo sayfasına değil, İngilizce ana sayfaya gidiliyor. [Doğruladım] | Her sayfanın dil menüsü aynı içeriğin diğer dildeki karşılığına gitsin (hreflang eşleşmesiyle aynı liste). | orta |
| 4.5 | Kırık bağlantı ve görsel | 340 sayfada sitenin kendi dosyalarına giden kırık bağlantı bulamadım. Konsolda gerçek hata yok; atölyedeki `/api/...` 404'leri önizlemede sunucu olmadığı için normal. [Doğruladım] | — | — |
| 4.6 | Telefon düzeni | Ana sayfa ve ürün sayfaları, 10 dilde 80 sayfa: 390 px'te yatay kayma yok, her sayfada tek H1 var. Arapçada sağdan sola düzen doğru. [Doğruladım] | — | — |
| 4.7 | Hız | Ana sayfa açılışta yaklaşık 0,55–0,85 MB, ürün sayfaları 0,3–0,45 MB; görseller WebP, iyi. HTML dosyası ana sayfada 220 KB (içine gömülü stil ve gizlilik metni yüzünden). Atölye tıklanınca yaklaşık 1,6 MB daha yükleniyor; bu kabul edilebilir çünkü tıklamadan yüklenmiyor. [Doğruladım] | Gizlilik metnini ana sayfa HTML'inden çıkarıp ayrı sayfaya almak dosyayı küçültür. | düşük |
| 4.8 | Yapay zekâ bağımlılığı | Kodda dış yapay zekâ servisine çağrı bulamadım; yazı tanıma tarayıcıda yerel çalışıyor. [Doğruladım: arama ile] | — | — |

## 5. Diğer ayrıntılar

| # | Nerede | Sorun | Öneri | Öncelik |
|---|---|---|---|---|
| 5.1 | Ana sayfa, "Kullanıldıktan sonra da değerli" | "Ambalaj da içindeki havlu da geri dönüştürülebilir" iddiası bütün dillerde var. Kullanılmış ıslak havlu pratikte geri dönüşüme gitmez; bilinçli otel satın almacısı bu cümleye takılır. [Doğruladım: metin] / [Şüphe: iddianın dayanağı] | "Ambalaj tek malzeme OPP, geri dönüştürülebilir" deyin; havlu için iddiayı kaldırın ya da yumuşatın. | orta |
| 5.2 | Belge rozetleri | Türkçede "CE – Avrupa uygunluk işareti", yabancı dillerde aynı yerde "EU – AB mevzuatına uygun" yazıyor. Islak havlu için CE işareti alıcıda soru işareti doğurabilir. [Doğruladım: fark] | Bütün dillerde aynı rozeti kullanın; ürün sayfalarındaki "CE ve GMP uygun" etiketini de buna göre güncelleyin. | orta |
| 5.3 | "ISO 14001:2026" ve "2027 · Aqua Splash" | Belgedeki yıl ile Pantone'un 2027 yılı rengini doğrulayamadım. Yanlışsa alıcı bunu hemen fark eder. [Şüphe] | Belge kopyasıyla ve Pantone'un resmî duyurusuyla karşılaştırın. | orta |
| 5.4 | Atölye, teslim tarihi | "Bugün onaylarsanız tahmini teslim: 5 Ocak 2027 (25 takvim günü)". Kurala uygun (yaklaşık 25 gün), ancak kargo süresi eklenmeden kesin bir gün veriliyor. [Doğruladım] | "yaklaşık 5 Ocak 2027 (üretim ~25 gün)" demek beklentiyi daha iyi yönetir. | düşük |
| 5.5 | Ana sayfa ısıtıcı kartı | "Islak havluyu termostatla 70–80°C'de sıcak tutar" cümlesinde "yaklaşık" eksik; diğer bütün yerlerde var. [Doğruladım] | "yaklaşık 70–80°C" yazın. | düşük |
| 5.6 | Telefonda dil önerisi şeridi | Tarayıcısı İngilizce olan biri Türkçe ana sayfayı açınca en üstte "View in English" şeridi çıkıyor ve hero'yu aşağı itiyor. Fikir iyi. [Doğruladım] | Şeridi daha ince yapın. | düşük |
| 5.7 | Kurallara uygunluk kontrolü | Türkçe en az adetler (rulo 5.200 / 25×25'te 5.000, katlı 5.000, mendil 10.000, Oshibori 3.000) ana sayfada, ürün sayfalarında ve blogda tutarlı. Yabancı dillerde "1 palet (36 koli)" ve "25 gün + nakliye" tutarlı. Numune gönderim günü hiçbir yerde geçmiyor. Fotoğrafçı adı yok. Isıtıcı bilgileri (BM41 / RTD-23A, yaklaşık 70–80°C, 360 $, %10) atölyede doğru. [Doğruladım] | — | — |

---

**Çalışma dosyaları:** ekran görüntüleri ve betikler `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/inceleme-opus/` klasöründe (shots/, text/). Repoda ve önizlemede hiçbir dosya değiştirilmedi.
