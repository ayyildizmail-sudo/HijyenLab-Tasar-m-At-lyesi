# Carpathia Labs · HijyenLab sitesi denetim raporu

**Biz kimiz:** Bükreş–Selanik–Sofya ekseninde çalışan; Balkanlar ve Güneydoğu Avrupa pazarına çok dilli e-ticaret ve teknik SEO yapan web ajansı. Bu denetimde odak dillerimiz **Rumence (ro)** ve **Yunanca (el)**; karşılaştırma için Bulgarca, Arapça (sağdan sola), İngilizce, Almanca, Fransızca ve Rusça sayfalara da baktık.

**Tarih:** 9 Aralık 2026
**Bakılan yer:** Önizleme kopyası (canlıdakiyle aynı) + WordPress'e kurulacak teslim dosyaları
**Ekran görüntüleri klasörü:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/06-carpathia/` (aşağıda yalnız dosya adlarını yazıyoruz; `parca/` alt klasörü uzun sayfaların parçalara bölünmüş hâlidir)

---

## Genel puan: 8,2 / 10

Site, Balkan pazarı için şimdiden rakiplerinin çoğunun önünde: dile göre değişen kapak fotoğrafları (Rumence sayfada Romanya'dan bir otel binası, Yunanca sayfada Ege'de havuzlu bir otel), doğru tırnak ve soru işaretleri, hızlı açılış ve eksiksiz ölçüm altyapısı var. Puanı düşüren konular büyük değil ama doğrudan satışa dokunuyor: 360 piksel genişliğindeki yaygın Android telefonlarda alttaki sabit şerit bozuluyor, özel koku için iki farklı en az sipariş miktarı yazıyor, ürün sayfalarındaki numune tıklamaları ölçülmüyor. Ayrıca Balkan alıcısına "neden İstanbul'dan alayım?" sorusunun cevabı (yakınlık, teslim süresi) hiç verilmiyor.

## Güçlü yönler

1. **Dile göre yerelleştirilmiş kapak görselleri.** Rumence ana sayfanın kapağında Romanya'dan bir otel binası, Yunanca sayfada Ege'de havuzlu bir otel var (`ana-sayfa_ro-mas.png`, `tablet-ana-sayfa_el_768.png`). Çoğu çok dilli B2B sitesi bunu yapmıyor.
2. **Dil kuralları doğru uygulanmış.** Rumence sayfalarda 40 tırnağın hepsi doğru biçimde („…”); Romence harfler doğru (ș, ț virgüllü; çengelli ş yalnız İstanbul adresinde). Yunancada soru işareti olarak 366 yerde doğru işaret ";" kullanılmış, tırnaklar «…». Yazının içine karışmış Türkçe kelime bulunamadı.
3. **Yerel yemek kültürüne göre uyarlanmış blog konuları:** Yunancada "ψητοπωλεία και ψαροταβέρνες" (ızgaracılar ve balık tavernaları), Rumencede "kebab, grătar, pește". Yalnız çeviri değil, uyarlama yapılmış.
4. **Hız çok iyi.** Yavaş 4G ve yavaşlatılmış işlemci benzetiminde ana içeriğin görünme süresi: Rumence ana sayfa 2,5 sn, Yunanca ana sayfa 1,8 sn, Oshibori sayfası 1,5 sn, blog 0,5 sn. Sayfa açılırken kayma neredeyse yok (0–0,045). Hiçbir sayfada konsol hatası ya da kırık bağlantı yok.
5. **Ölçüm altyapısı eksiksize yakın:** WhatsApp, e-posta, telefon, numune, tekrar sipariş, atölye, baskısız ürün, dil seçimi ve form için ayrı ayrı olaylar tanımlı. Ziyaretçi izin vermeden Google etiketi yüklenmiyor.
6. **Form sade ve hızlı çalışıyor.** Ad + telefon + onay kutusuyla gönderince WhatsApp, ziyaretçinin kendi dilinde hazır mesajla açılıyor (Rumence: "Bună ziua, mă puteți suna? Nume și prenume: … Telefon: …"). Spam tuzağı alanı (ziyaretçinin görmediği gizli alan) var.
7. **Teslim dosyalarındaki iç bağlantılar tutarlı.** ro, el ve bg dosyalarındaki tüm iç bağlantıları adres listesiyle karşılaştırdık; listede olmayan adrese giden bağlantı yok.
8. **Ürün ve blog sayfalarında yapılandırılmış veri var:** ürünler için Product, sık sorulan sorular için FAQPage, blog yazıları için BlogPosting kullanılmış. Arapça sayfa doğru biçimde sağdan sola dönüyor, oklar da ters yönde.

---

## Departman toplantıları

Toplantı tutanaklarında kişileri görevleriyle anıyoruz.

### 1. Strateji ve marka konumlandırma

**Bakılan sayfalar:** ro/el/bg ana sayfa (masaüstü ve telefon), ro Oshibori ve rulo sayfaları, referanslar bölümü, atölye girişi.

**Tutanak (kısa):**
- *Strateji direktörü (Bükreş):* "Rumence kapak metni 'principalele hoteluri și instituții din Turcia' diyor. Bükreşli bir otel satın almacısı için Türk kamu kurumu referansı bir şey ifade etmiyor. 'Turcia' kelimesi Rumence ana sayfada 13 kez geçiyor, 'România' bir kez bile geçmiyor."
- *Pazar analisti (Selanik):* "Yunanca sayfa da aynı: 'φορείς της Τουρκίας'. Ama asıl kaçırılan şey yakınlık. İstanbul'dan Selanik'e, Bükreş'e ve Sofya'ya tırla birkaç günde mal gelir; Çin'den alan rakiplerin bu avantajı yok. Sitede ise yalnız '~25 zile de la aprobare · transportul internațional nu este inclus' yazıyor."
- *Marka stratejisti:* "Kapaktaki Sheraton, Swissôtel, Hilton ve Mövenpick paket görselleri çok güçlü, dokunmayalım. Yalnız referans logoları (Çırağan, Maxx Royal, İBB, TUI…) Balkan ziyaretçisine yabancı geliyor."
- **Ayrışma:** Analist "Kamu kurumları için" sekmesinin yabancı dillerden kaldırılmasını önerdi. Marka stratejisti, sekmenin "kurumsal güven" duygusu verdiğini, yalnız metnin değişmesinin yeterli olduğunu savundu. Karar verilmedi; site sahibine iki seçenek olarak sunuluyor.

**Departman kararı:** Konumlandırma "Türkiye'nin seçkin otellerinin tedarikçisi"nden "Balkanlara birkaç günde ulaşan, kendi fabrikası olan üretici" söylemine genişletilmeli. İlk Rumen/Yunan/Bulgar müşteri gelince tek cümlelik bir müşteri örneği eklenmeli.

### 2. UX/UI tasarım

**Bakılan sayfalar:** ro ana sayfa (1280 px), el rulo ürün sayfası (1280 px), ro Oshibori sayfası, atölye (ro, el), Yunanca tablet görünümü (768 px).

**Tutanak:**
- *Kreatif direktör:* "Kobalt mavi, Blinker yazı tipi ve paket görselleri birbiriyle uyumlu. Ürün kartları, koku kartları ve sertifika ızgarası temiz. Ürün sayfalarındaki 'Pachete la scară reală' (gerçek boyutta paketler) karşılaştırması çok iyi bir fikir."
- *UI tasarımcısı:* "Atölyeye geçince bambaşka bir siteye girmiş gibi oluyorsunuz: yazı tipi Helvetica/Arial, renkler lacivert ve bordo, başlık ortalı (`atolye-ro-tel.png`). Atölyeyi başka bir ekip yapıyor ama ziyaretçi için ikisi tek marka."
- *UX araştırmacısı:* "768 px tablette Yunanca kapakta 'Έχετε ήδη παραγγείλει από εμάς; Νέα παραγγελία →' satırı en üste, küçük başlık satırının hemen üstüne yapışmış; arada boşluk yok (`tablet-ana-sayfa_el_768.png`). Masaüstünde ve telefonda aynı satır yerinde duruyor."
- *UI tasarımcısı:* "Renk yılı (Pantone) kartlarındaki gri kodlar zor okunuyor; erişilebilirlik ekibine bırakalım."
- **Uzlaşma:** Atölyeye ana sitenin yazı tipi ve renk değişkenlerinin verilmesi tek başına büyük bir fark yaratır; yeniden tasarım gerekmez.

**Departman kararı:** Görsel düzen güçlü. İki iş: atölyeyle görsel birlik ve tablet kapağındaki satırın yerleşimi.

### 3. Mobil deneyim

**Bakılan sayfalar:** ro, el, bg, ru, de, fr, ar ana sayfalar 360 ve 390 px genişlikte; ro rulo ürün sayfası, ro ve el blog yazıları (390 px); tablet (768 px).

**Tutanak:**
- *Mobil ekip lideri:* "Romanya, Yunanistan ve Bulgaristan'da en çok kullanılan telefonların çoğu Samsung A serisi gibi 360 px genişliğinde ekranlar. Bu genişlikte alttaki sabit şeritte WhatsApp düğmesinin yazısı ikiye bölünüyor: Rumencede 'WhatsAp / p', Yunancada 'WhatsA / pp' (`yapiskan-serit-ro-360.png`, `yapiskan-serit-el-360.png`). Ortadaki teklif düğmesi Yunancada üç satıra çıkıyor ve kelimeler hecelenerek bölünüyor ('Ζητήστε προ- / σφορά με το λο- / γότυπό σας')."
- *Test mühendisi:* "Aynı sorun bg ve ru dillerinde de var; de, fr ve ar dillerinde yok, çünkü onlarda düğme metni daha kısa. 390 px'te hepsi tek satırda, sorun yok. Bir de 'yukarı çık' yuvarlak düğmesi şeridin hemen üstünde, ürün kartının 'Σελίδα προϊόντος' bağlantısının üstüne biniyor."
- *Mobil UX:* "Telefonda ilk ekranda başlık, görsel, WhatsApp, e-posta ve teklif düğmesi birlikte görünüyor; bu iyi (`ana-sayfa_ro-tel.png`). Yatay kayma yok."
- **Ayrışma:** Test mühendisi 360 px'te WhatsApp düğmesinde yalnız simgenin gösterilmesini önerdi. Mobil ekip lideri, bu pazarda WhatsApp yazısının güven verdiğini, yazının kalmasını ve teklif düğmesi metninin kısaltılmasını savundu ("Ofertă cu logo" / "Προσφορά με λογότυπο"). Ortak karar: önce metni kısaltmak, yetmezse simgeye geçmek.

**Departman kararı:** Tek ama önemli bir hata var: 360 px sabit şerit. Geri kalan mobil deneyim iyi.

### 4. İçerik ve çok dilli metin

**Bakılan sayfalar:** ro ve el ana sayfa başlıkları, ro rulo/Oshibori/ısıtıcı ve el rulo/mendil/sıcak-soğuk ürün sayfaları, ro "ce-este-oshibori" ve "dimensiuni", el "ti-einai-i-ygri-petseta-rolo" ve "elachisti-paraggelia" blog yazıları, atölye metinleri, Google başlık ve açıklama dosyaları.

**Tutanak:**
- *Rumence editör (anadili):* "Metinler genel olarak doğal ve kibar ('dumneavoastră' hitabı B2B için doğru). Ama ana başlık 'Alegerea hotelurilor și restaurantelor de top' iki türlü okunabiliyor: 'üst düzey otellerin seçimi' ya da 'otel seçimi'. Doğal olanı 'Alegerea preferată a hotelurilor…' ya da 'Ales de hotelurile și restaurantele de top'."
- *Rumence editör:* "Sitede 'logoul' yazılıyor (DOOM2'ye uygun), atölyede ve Google açıklamalarında ise 'logo-ul' ('Design de șervețel din orice imagine cu logo-ul dumneavoastră'). Hangisi seçilirse seçilsin, tek biçim kullanılmalı."
- *Yunanca editör (anadili):* "Yunanca çok temiz. Tek anlam kayması: 'Tekrar sipariş' bağlantısı 'Νέα παραγγελία →' (yeni sipariş) diye çevrilmiş; WhatsApp mesajı ise doğru biçimde 'tekrar' diyor. Bağlantının 'Επανάληψη παραγγελίας' olması lazım."
- *Yerelleştirme müdürü:* "Asıl tutarsızlık rakamda. Ana sayfa özel koku için 'pentru toate produsele, de la minimum 2 paleți' (bütün ürünler için en az 2 palet) diyor; Oshibori sayfası 'Pentru oshibori … de la minimum 1 palet' (Oshibori için 1 palet) diyor. Aynı çelişki en, de, fr, ru ve bg dillerinde de var. Oshibori'de 1 palet bilinçli bir karar olabilir; ama o zaman ana sayfadaki 'bütün ürünler için' ifadesi yanlış oluyor."
- *Yerelleştirme müdürü:* "Oshibori kuralı (cümle içinde küçük harf) sayfa metinlerinde uygulanmış, Google başlık ve açıklama dosyalarında uygulanmamış: Rumence blog dosyasında 5, ürün dosyasında 2 satırda 'șervețele în plic și Oshibori', 'Ce este Oshibori?' gibi büyük harfli kullanımlar var. Yunanca ve Bulgarcada da aynı. Bulgarcada ayrıca ana sayfa açıklaması Kiril harfli 'осибори', ürün başlığı Latin harfli 'Oshibori' kullanıyor."
- **Uzlaşma:** Çeviri kalitesi bu sektördeki Balkan rakiplerinin açık ara üstünde. Düzeltmeler küçük ama müşteri doğrudan görüyor.

**Departman kararı:** Önce özel koku çelişkisi giderilmeli (bu bir ticari söz), sonra Google metinlerinde Oshibori yazımı, Rumence başlık ve Yunanca "tekrar sipariş" bağlantısı düzeltilmeli.

### 5. SEO

**Bakılan dosyalar ve sayfalar:** teslim klasöründeki `hijyenlab-seo-basliklar.txt`, `yeni-sayfalar/seo-basliklar-ve-adresler.txt`, `blog-diller/ro|el/seo-basliklar-ve-adresler.txt`, `hijyenlab-baslik-kodu.html`, `hijyenlab-google-sema.html`, `llms.txt`; önizlemede ro/el ana sayfa, 6 ürün sayfası, 5 blog sayfası.

**Tutanak:**
- *Teknik SEO lideri:* "Başlık ve açıklamalar uzunluk sınırları içinde ve doğru kelimelerle yazılmış: 'Șervețele umede personalizate cu logo', 'Υγρά μαντηλάκια με λογότυπο'. Dil bağlantıları (hreflang) ve her sayfanın kendi adresini göstermesi (canonical) WordPress çeviri eklentisine bırakılmış; talimatta yabancı ana sayfalardaki canonical hatası da yazıyor. Bu doğru yaklaşım; yayından sonra mutlaka kontrol edilmeli."
- *Yapılandırılmış veri uzmanı:* "Teslim dosyalarında görsel adresleri doğru. Önizlemede ise 275 sayfada görsel adresi 'https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…' diye iki adres yan yana yapışmış. Önizleme arama motorlarına kapalı olduğu için zararı yok, ama birisi önizlemeden kopyalarsa sorun olur."
- *Yapılandırılmış veri uzmanı:* "Şirket bilgisi iki dosyada farklı: `hijyenlab-baslik-kodu.html` logoyu tam adresle veriyor, `hijyenlab-google-sema.html` ise '/wp-content/…' diye yarım adresle. İkisi birden kurulursa sayfada iki şirket kaydı olur. Ayrıca şirket açıklaması ve ürün kataloğu bütün dillerde Türkçe ('Logolu rulo ıslak havlu')."
- *İçerik SEO uzmanı:* "21 blog yazısının hepsinin yayın tarihi aynı gün: 2026-12-06 (ro ve el). Arama motoru bunu toplu yükleme olarak görür; okuyucu da aynı tarihi her yazıda görüyor. Tarihleri birkaç haftaya yaymak daha doğal olur."
- *İçerik SEO uzmanı:* "Blog konuları iyi ama Balkan sezonuna özgü bir yazı yok: Yunan adalarında otellerin sezon hazırlığı (Mart–Nisan), Karadeniz kıyısı (Mamaia, Sunny Beach), Rumen düğün ve etkinlik kültürü. Bunlar düşük rekabetli aramalar."
- *Teknik SEO lideri:* "Görsel dosya adları Rumence ve Yunanca sayfalarda da Türkçe kalmış ('ro-rulo-islak-havlu-paketi.webp'). Etkisi küçük, yeni görsellerde dikkat edilebilir."
- *Teknik SEO lideri:* "`llms.txt` dosyası ısıtıcı için '80°C'de' diyor; site her yerde '70–80°C' diyor."
- **Ayrışma:** İçerik SEO uzmanı blog tarihlerinin yayından önce mutlaka yayılmasını istedi. Teknik lider bunun düşük öncelik olduğunu, asıl işin canonical ve hreflang kontrolü olduğunu söyledi. Karar: ikisi de yapılacak, sıralama aşağıdaki listede.

**Departman kararı:** Altyapı sağlam. Yayından sonraki ilk hafta canonical ve hreflang kontrolü kritik. Şema dosyalarından yalnız biri kurulmalı.

### 6. Performans ve teknik altyapı

**Bakılan sayfalar:** ro/el/ar/bg ana sayfalar, 6 ürün sayfası, 5 blog sayfası, atölye; konsol, ağ istekleri, sayfa boyutları.

**Tutanak:**
- *Performans mühendisi:* "Konsolda hata yok, kırık istek yok (atölyedeki '/api/lead-capabilities' 404'ü önizlemede sunucu olmadığı için normal). Yavaş ağ benzetiminde açılış süreleri çok iyi, kayma neredeyse sıfır."
- *Ön yüz geliştiricisi:* "Ana sayfa HTML'i tek başına 225–250 KB; bunun yaklaşık 100 KB'ı sayfanın içine gömülü stil kodu, 30–38 KB'ı metne gömülmüş resimler (logo vb.). Her dil sayfası bunları ayrı ayrı yeniden indiriyor; ziyaretçi dil değiştirince tarayıcının önbelleği işe yaramıyor. Sıkıştırılmış hâli 77 KB, yani bugün sorun değil; ileride ortak bir stil dosyasına taşınabilir."
- *Performans mühendisi:* "Atölye ilk açılışta yaklaşık 3,5 MB indiriyor; yerel yazı tanıma modelleri yüzünden bu anlaşılır. Ana siteden atölyeye geçen ziyaretçi için bir yükleniyor göstergesi olduğu sürece kabul edilebilir."
- **Uzlaşma:** Bu departmanın acil bir işi yok.

**Departman kararı:** Performans güçlü yön. Yalnız düşük öncelikli bir iyileştirme önerisi var.

### 7. Erişilebilirlik (WCAG 2.2)

**Bakılan sayfalar:** ro/el/ar ana sayfa, ro rulo ürün, el sıcak-soğuk sayfası, ro boyutlar blog yazısı (otomatik tarama + klavyeyle gezinme + elle kontrol).

**Tutanak:**
- *Erişilebilirlik uzmanı:* "Otomatik taramada ürün ve blog sayfalarında hiç ihlal çıkmadı; bu nadir görülür. Ana sayfada tek sorun var: renk yılı kartlarındaki Pantone kodları (#8a949e gri, beyaz zemin) kontrast oranı 3,08; gereken 4,5. ro ve el sayfalarında 8 öğe, Arapçada alttaki not satırı (`pantone-kontrast-ro.png`)."
- *Klavye testçisi:* "Sekme tuşuyla gezince sıra mantıklı; koyu mavi zeminde bile odak çerçevesi görünüyor (`klavye-odak-whatsapp-ro.png`). Slaytta durdurma düğmesi var. Görsellerin hepsinde açıklama metni var."
- *Ekran okuyucu uzmanı:* "Ana sayfa ve blog içeriğinde 'ana içerik' (main) işareti yok; Oshibori sayfasında var. WordPress teması bunu ekliyorsa sorun kalmaz, yayından sonra kontrol edilmeli. Bir de gizlilik metni ana sayfanın içinde 11 tane ikinci düzey başlıkla duruyor; ekran okuyucu kullanıcısı başlık listesinde bu başlıkları ürün başlıklarıyla karışık görüyor."
- **Uzlaşma:** Arapça sağdan sola düzen doğru; oklar ters yöne dönmüş.

**Departman kararı:** Erişilebilirlik iyi durumda; iki küçük iş var.

### 8. Dönüşüm ve analitik

**Bakılan yerler:** ana sayfa formu (ro, el) boş gönderme ve dolu gönderme testi, ürün sayfası düğmeleri, tüm WhatsApp, numune ve atölye bağlantılarına tek tek tıklayıp hangi ölçüm olayının oluştuğunu kontrol ettik.

**Tutanak:**
- *Dönüşüm uzmanı:* "Form bilinçli olarak sade ve çalışıyor: boş gönderince ilk alana odaklanıyor, dolu gönderince WhatsApp hazır mesajla açılıyor ve 'hl_form' olayı oluşuyor (`form-ro-bos-gonder-tel.png`)."
- *Analitik uzmanı:* "Tıklama testinde iki yanlış sınıflandırma bulduk. (1) Ana sayfadaki 'Solicitați o ofertă scrisă pe WhatsApp' (yazılı teklif isteyin) tıklaması 'hl_tekrar_siparis' (tekrar sipariş) olarak sayılıyor; Yunancada 'Ζητήστε γραπτή προσφορά' da aynı. Yazılı teklif isteyenler raporda tekrar sipariş verenler gibi görünecek. (2) Ürün sayfasındaki 'Solicitați mostre gratuite' (ücretsiz numune isteyin) önizlemede 'hl_atolye' olarak sayılıyor; teslim dosyasında ise adres '/ro/#ucretsiz-numune' olduğu için hiçbir olay oluşmuyor. Yani ürün sayfasından gelen numune isteği ölçülmüyor."
- *Dönüşüm uzmanı:* "Ürün sayfasındaki teklif ve numune düğmeleri ziyaretçiyi ana sayfanın ilgili bölümüne geri gönderiyor ('/ro/#hl-atolye-uygulama', '/ro/#ucretsiz-numune'). Ziyaretçi Oshibori sayfasındayken bu bilgi kayboluyor. Ürün sayfasının WhatsApp düğmesi de ürün adı içermeyen genel bir mesaj açıyor ('Bună ziua, aș dori câteva informații.'). Oysa ana sayfadaki ürün kartlarının mesajında 'Produs: | Cantitate:' kalıbı var."
- *Dönüşüm uzmanı:* "Telefon alanında ülke kodu için bir ipucu yok. Romanyalı ziyaretçi '0722 123 456' yazabiliyor (test ettik, kabul ediliyor); WhatsApp mesajı yine de kendi numarasından geldiği için iş görür. Ama sizin satış ekibiniz numarayı aramak isterse ülke kodunu tahmin etmek zorunda kalır."
- **Ayrışma:** Analitik uzmanı ürün sayfalarına kendi numune düğmesinin (ürün adını içeren WhatsApp mesajıyla) konmasını istedi. Dönüşüm uzmanı ana sayfadaki numune bölümünün daha zengin olduğunu, yönlendirmenin kalmasını ama adrese ürün bilgisinin eklenmesini savundu. Ortak nokta: hangisi seçilirse seçilsin ölçüm olayı 'hl_numune' olmalı ve mesajda ürün adı yazmalı.

**Departman kararı:** Ölçüm altyapısı iyi kurulmuş; iki sınıflandırma hatası düzeltilirse raporlar güvenilir olur. Ürün sayfalarında bağlam korunmalı.

### 9. Sosyal medya ve paylaşım

**Bakılan yerler:** paylaşım görselleri (`hijyenlab-paylasim-1200x630.jpg`, `-en.jpg`), alt bilgideki sosyal bağlantılar, şema "sameAs" alanı, kurulum talimatı.

**Tutanak:**
- *Sosyal medya direktörü (Atina):* "Romanya, Yunanistan ve Bulgaristan'da işletme sahipleri en çok Facebook ve LinkedIn kullanıyor; X (Twitter) bu pazarlarda zayıf. Sitede yalnız Instagram ve X var. Kurulum talimatında 'LinkedIn şirket sayfası (açılınca)' yazıyor, yani henüz yok. Otel satın almacısını bulmanın en kolay yolu LinkedIn."
- *Tasarımcı:* "Paylaşım görseli yalnız iki dilde var: Türkçe ve İngilizce. Rumence ya da Yunanca bir sayfa WhatsApp gruplarında veya Facebook'ta paylaşılınca İngilizce 'Custom printed wet towels & Oshibori' kartı çıkıyor. Görselin kendisi çok iyi; yalnız yazısı yerelleştirilmeli."
- *Topluluk yöneticisi:* "Yunan ve Rumen otelcilerin Facebook grupları (HORECA grupları) çok aktif. Blog yazıları oralarda paylaşılabilir ama yerel dilde kart olmadan tıklanma oranı düşer."
- **Ayrışma:** Tasarımcı 11 dilin hepsine ayrı görsel yapılmasını önerdi. Direktör ise ilk aşamada yalnız ro, el ve bg dillerinin (Balkan odağı) yeterli olduğunu söyledi. Karar: önce bu üç dil.

**Departman kararı:** LinkedIn sayfası açılmalı ve siteye eklenmeli; ro, el ve bg dilleri için paylaşım görseli hazırlanmalı.

---

## Öncelik sırasına göre yapılacaklar

| Sıra | İş | Önem | İlgili bulgu |
|---|---|---|---|
| 1 | 360 px telefonda sabit alt şeridi düzelt (teklif düğmesi metnini kısalt, WhatsApp yazısı bölünmesin) | Yüksek | 06-carpathia-01 |
| 2 | Özel koku en az sipariş miktarını tek karara bağla (ana sayfa "bütün ürünler 2 palet" ↔ Oshibori sayfası "1 palet") | Yüksek | 06-carpathia-02 |
| 3 | Ürün sayfalarındaki numune tıklamasını 'hl_numune' olarak ölç; "yazılı teklif" tıklamasını "tekrar sipariş"ten ayır | Yüksek | 06-carpathia-03, -04 |
| 4 | Yayından sonra canonical ve hreflang kontrolü (her yabancı sayfa kendi adresini göstermeli) | Yüksek | 06-carpathia-05 |
| 5 | Balkan alıcısı için yakınlık ve teslim süresi mesajı; "din Turcia" vurgusunu yumuşat | Orta | 06-carpathia-06, -07 |
| 6 | Ürün sayfası WhatsApp ve teklif düğmelerinde ürün adını koru | Orta | 06-carpathia-08 |
| 7 | LinkedIn sayfası + ro/el/bg paylaşım görselleri | Orta | 06-carpathia-09, -10 |
| 8 | Google başlık/açıklama dosyalarında Oshibori yazımı; Bulgarcada tek yazım (Kiril ya da Latin) | Orta | 06-carpathia-11 |
| 9 | Atölyeye ana sitenin yazı tipi ve renklerini ver | Orta | 06-carpathia-12 |
| 10 | Şema dosyalarından yalnız birini kur, logo adresi tam olsun | Orta | 06-carpathia-13 |
| 11 | Rumence ana başlık, "logoul/logo-ul" birliği, Yunanca "Επανάληψη παραγγελίας" | Düşük | 06-carpathia-14, -15, -16 |
| 12 | Pantone kodlarının rengini koyulaştır | Düşük | 06-carpathia-17 |
| 13 | Blog yayın tarihlerini yay; Balkan sezon yazıları planla | Düşük | 06-carpathia-18, -19 |
| 14 | Tablet kapağındaki "tekrar sipariş" satırı; "yukarı çık" düğmesinin çakışması | Düşük | 06-carpathia-20, -21 |
| 15 | Telefon alanına ülke kodu ipucu | Düşük | 06-carpathia-22 |
| 16 | `llms.txt` 80°C → 70–80°C; görsel dosya adları; ana içerik işareti; ortak stil dosyası; önizlemedeki bozuk görsel adresleri | Düşük | 06-carpathia-23 … -27 |

---

## Bulgular (ayrıntılı)

**06-carpathia-01 · Yüksek · Mobil**
360 px genişlikte alt sabit şeritte "WhatsApp" yazısı bölünüyor ("WhatsAp/p", "WhatsA/pp"); teklif düğmesi üç satıra çıkıyor ve Yunancada kelimeler heceleniyor. ro, el, bg ve ru dillerinde var; de, fr ve ar dillerinde yok. 390 px'te sorun yok.
Kanıt: `yapiskan-serit-ro-360.png`, `yapiskan-serit-el-360.png` (düğme yüksekliği 48 px yerine 65 px ölçüldü).
Öneri: Şerit metnini kısaltın (ro "Ofertă cu logo", el "Προσφορά με λογότυπο", bg "Оферта с лого", ru "Цена с логотипом"); WhatsApp yazısının bölünmesini engelleyin.

**06-carpathia-02 · Yüksek · İçerik**
Özel koku için en az sipariş iki farklı yazıyor. Ana sayfa: "Creăm un parfum personalizat …, pentru toate produsele, de la minimum 2 paleți". Oshibori sayfası: "Pentru oshibori, creăm un parfum personalizat … de la minimum 1 palet". Aynı çelişki en, de, fr, ru ve bg dillerinde de var.
Kanıt: `parca/ana-sayfa_ro-tel-01.png` (alttaki kesikli kutu), `parca/sayfa_ro_oshibori-mas-00.png` (en altta sağdaki kutu).
Öneri: Oshibori için 1 palet bilinçli bir kararsa, ana sayfadaki "pentru toate produsele" ifadesini "Oshibori'de 1 palet" diye ayırın; değilse Oshibori sayfasını 2 palete çekin.

**06-carpathia-03 · Yüksek · Analitik**
Ürün sayfasındaki "Solicitați mostre gratuite" düğmesi teslim dosyasında '/ro/#ucretsiz-numune' adresine gidiyor; ölçüm kodu yalnız wa.me, e-posta, telefon ve atölye adreslerini yakaladığı için olay oluşmuyor. Önizlemede ise yanlışlıkla 'hl_atolye' sayılıyor.
Kanıt: `yeni-sayfalar/ro/hijyenlab-rulo-ro.html` düğme adresi; tıklama testinde sayfa sayfa/ro/servetele-umede-rulou → "Solicitați mostre gratuite ⇒ hl_atolye".
Öneri: '#ucretsiz-numune' içeren bağlantıları 'hl_numune' olarak ölçün.

**06-carpathia-04 · Yüksek · Analitik**
Ana sayfadaki "Solicitați o ofertă scrisă pe WhatsApp" (el: "Ζητήστε γραπτή προσφορά στο WhatsApp") tıklaması 'hl_tekrar_siparis' olarak sayılıyor.
Kanıt: tıklama testi, ana-sayfa/ro ve ana-sayfa/el.
Öneri: Bu bağlantıyı tekrar sipariş bloğunun sınıfından çıkarın ya da ayrı bir 'hl_yazili_teklif' olayı verin.

**06-carpathia-05 · Yüksek · SEO**
Önizleme arama motorlarına kapalı, hreflang ve canonical yok; bu işler WordPress çeviri eklentisine bırakılmış. Talimatta yabancı ana sayfalarda canonical'ın hâlâ ana Türkçe sayfayı gösterdiği yazıyor ("yabancı diller bu yüzden Google'da çıkmıyor").
Kanıt: `ELLE_KURULUM_TALIMATI.txt` madde 1.2; önizlemede `canonical: null, hreflang: 0`.
Öneri: Yayından sonraki ilk hafta 11 dilin her sayfa türünden (ana sayfa, ürün, blog) birinde kaynak kodunda canonical ve hreflang satırlarını kontrol edin.

**06-carpathia-06 · Orta · Strateji**
Rumence ve Yunanca ana sayfalar güveni Türkiye üzerinden kuruyor ("ales de principalele hoteluri și instituții din Turcia", "φορείς της Τουρκίας"); referans logoları Türk ve uluslararası markalar. Rumence ana sayfada "Turcia" 13 kez geçiyor, "România" hiç geçmiyor.
Kanıt: `ana-sayfa_ro-mas.png`, `tablet-ana-sayfa_el_768.png`.
Öneri: Cümleyi "ales de hoteluri de top din Europa și Turcia" gibi genişletin; ilk Balkan müşterisi gelince referanslara ekleyin.

**06-carpathia-07 · Orta · Strateji / Dönüşüm**
Balkanlara yakınlık avantajı hiç anlatılmıyor. Ürün sayfası yalnız "~25 de zile de la aprobare · transportul internațional nu este inclus", numune bölümü yalnız "costul transportului este suportat de client" diyor (aynı bölümde iki kez).
Kanıt: `parca/sayfa_ro_servetele-umede-rulou-tel-03.png`, `parca/ana-sayfa_ro-mas-02.png`.
Öneri: "İstanbul'dan Romanya, Yunanistan ve Bulgaristan'a tırla yaklaşık X gün" gibi tek satırlık bir yakınlık mesajı ve örnek numune kargo süresi ekleyin (rakamlar sizin lojistik verinize göre).

**06-carpathia-08 · Orta · Dönüşüm**
Ürün sayfası düğmeleri ziyaretçiyi ana sayfaya geri gönderiyor ('/ro/#hl-atolye-uygulama', '/ro/#ucretsiz-numune'); WhatsApp mesajı ürün adını içermiyor ("Bună ziua, aș dori câteva informații.").
Kanıt: `yeni-sayfalar/ro/hijyenlab-rulo-ro.html`; `parca/sayfa_ro_servetele-umede-rulou-tel-05.png`.
Öneri: Ürün sayfası WhatsApp mesajına ürün adını ekleyin (ör. "… informații despre șervețelul umed rulou"); atölye bağlantısına ürün bilgisi taşıyın.

**06-carpathia-09 · Orta · Sosyal medya**
Sitede yalnız Instagram ve X bağlantısı var; Balkan B2B pazarında güçlü olan LinkedIn ve Facebook yok. Talimatta "LinkedIn şirket sayfası (açılınca)" yazıyor.
Kanıt: `form-ro-bos-gonder-tel.png` (üstte "Urmăriți-ne @hijyenlab" iki bağlantı), `ELLE_KURULUM_TALIMATI.txt` satır 124.
Öneri: LinkedIn şirket sayfası açın; siteye, şemanın "sameAs" alanına ve alt bilgiye ekleyin.

**06-carpathia-10 · Orta · Sosyal medya**
Paylaşım görseli yalnız Türkçe ve İngilizce var; talimat yabancı dillerin hepsinde İngilizce görselin kullanılmasını söylüyor.
Kanıt: teslim klasöründe `hijyenlab-paylasim-1200x630.jpg` ve `-en.jpg`; `ELLE_KURULUM_TALIMATI.txt` satır 83.
Öneri: Aynı tasarımla ro, el ve bg dillerinde görsel hazırlayın.

**06-carpathia-11 · Orta · İçerik / SEO**
Google başlık ve açıklama dosyalarında Oshibori cümle içinde büyük harfle yazılmış: Rumence blog dosyasında 5, ürün dosyasında 2 satır ("Ce este Oshibori?", "șervețele în plic și Oshibori"); el ve bg dillerinde de benzer sayıda. Bulgarcada ana sayfa açıklaması "осибори", ürün başlığı "Oshibori с лого".
Kanıt: `blog-diller/ro/seo-basliklar-ve-adresler.txt`, `hijyenlab-seo-basliklar.txt`, `yeni-sayfalar/seo-basliklar-ve-adresler.txt`.
Öneri: Sayfa metinlerindeki kurala göre düzeltin; Bulgarcada tek bir yazım seçin.

**06-carpathia-12 · Orta · UX/UI**
Atölye, ana siteden farklı yazı tipi (Helvetica/Arial) ve renkler (lacivert, bordo) kullanıyor.
Kanıt: `atolye-ro-tel.png` ile `ana-sayfa_ro-tel.png` karşılaştırması.
Öneri: Atölyeye Blinker yazı tipini ve kobalt renk değişkenlerini verin.

**06-carpathia-13 · Orta · SEO**
Şirket bilgisi iki dosyada farklı: `hijyenlab-baslik-kodu.html` logo adresini tam veriyor, `hijyenlab-google-sema.html` ise yarım ("/wp-content/uploads/…"). İkisi birden kurulursa sayfada iki kayıt olur. Açıklama ve ürün kataloğu bütün dillerde Türkçe.
Kanıt: iki dosyadaki "logo" satırları.
Öneri: Yalnız başlık kodunu kullanın (sayfada kayıt yoksa kendisi ekliyor); diğer dosyayı arşive alın.

**06-carpathia-14 · Düşük · İçerik (ro)**
Ana başlık "Alegerea hotelurilor și restaurantelor de top" iki anlama okunabiliyor.
Kanıt: `ana-sayfa_ro-tel.png`.
Öneri: "Ales de hotelurile și restaurantele de top" ya da "Alegerea preferată a hotelurilor…".

**06-carpathia-15 · Düşük · İçerik (ro)**
Sitede "logoul", atölyede ve Google açıklamalarında "logo-ul" yazılıyor.
Kanıt: `atolye-ro-tel.png` ("cu logo-ul dumneavoastră"), `ana-sayfa_ro-mas.png` ("cu logoul dumneavoastră").
Öneri: Tek biçim seçin ("logoul", DOOM2).

**06-carpathia-16 · Düşük · İçerik (el)**
"Tekrar sipariş" bağlantısı "Νέα παραγγελία →" (yeni sipariş) diye çevrilmiş.
Kanıt: `tablet-ana-sayfa_el_768.png` (en üst satır).
Öneri: "Επανάληψη παραγγελίας →".

**06-carpathia-17 · Düşük · Erişilebilirlik**
Renk yılı kartlarındaki Pantone kodları #8a949e gri, beyaz zeminde kontrast oranı 3,08 (gereken 4,5). ro ve el dillerinde 8 öğe, ar dilinde not satırı.
Kanıt: `pantone-kontrast-ro.png`; otomatik tarama sonucu.
Öneri: Rengi #5f6b76 ya da daha koyu bir tona çekin.

**06-carpathia-18 · Düşük · SEO**
21 blog yazısının hepsinin yayın tarihi 2026-12-06 (ro ve el; teslim dosyalarında da aynı).
Kanıt: BlogPosting "datePublished" alanları; `parca/sayfa_ro_blog_ce-este-oshibori-tel-00.png` ("6 decembrie 2026").
Öneri: Yayın tarihlerini birkaç haftaya yayın.

**06-carpathia-19 · Düşük · SEO / İçerik**
Balkan sezonuna ve yerel aramalara özgü blog yazısı yok (Yunan adalarında sezon hazırlığı, Karadeniz kıyısı otelleri, etkinlik ve düğün kullanımı).
Kanıt: `sayfa/ro/blog/` ve `sayfa/el/blog/` başlık listesi (21 yazı, Türkçeden uyarlanmış).
Öneri: Her Balkan dili için 2–3 yerel konulu yazı planlayın.

**06-carpathia-20 · Düşük · UX/UI (tablet)**
768 px'te "Έχετε ήδη παραγγείλει από εμάς; Νέα παραγγελία →" satırı kapağın en üstüne, küçük başlık satırına yapışık yerleşiyor.
Kanıt: `tablet-ana-sayfa_el_768.png`.
Öneri: Tablette bu satırı masaüstündeki gibi düğmelerin altına alın ya da arasına boşluk verin.

**06-carpathia-21 · Düşük · Mobil**
360 px'te "yukarı çık" yuvarlak düğmesi sabit şeridin üstünde, ürün kartlarındaki bağlantının üstüne biniyor.
Kanıt: `yapiskan-serit-el-360.png` (sağ üstte mavi ok, altındaki "Σελίδα προϊόντος" yazısı kapanıyor).
Öneri: Şerit görünürken bu düğmeyi gizleyin ya da biraz yukarı alın.

**06-carpathia-22 · Düşük · Dönüşüm**
Telefon alanında ülke kodu ipucu yok; "0722 123 456" kabul ediliyor.
Kanıt: form testi; `form-ro-gonderildi-tel.png`.
Öneri: Alana dile göre örnek gösterin ("+40 …", "+30 …", "+359 …").

**06-carpathia-23 · Düşük · SEO / İçerik**
`llms.txt` ısıtıcı için "80°C'de sıcak tutar" diyor; site her yerde "70–80°C" diyor.
Kanıt: `teslim/llms.txt` "Isıtıcı BM41" satırı.
Öneri: "yaklaşık 70–80°C" yapın.

**06-carpathia-24 · Düşük · SEO**
Rumence ve Yunanca sayfalarda görsel dosya adları Türkçe ("ro-rulo-islak-havlu-paketi.webp").
Kanıt: ürün sayfası şemasındaki "image" adresi.
Öneri: Yeni yüklenen görsellerde dosya adını o dilde verin; mevcutları değiştirmek şart değil.

**06-carpathia-25 · Düşük · Erişilebilirlik**
Ana sayfa ve blog içeriğinde "ana içerik" (main) işareti yok (Oshibori sayfasında var); gizlilik metni ana sayfada 11 tane ikinci düzey başlık ekliyor.
Kanıt: önizlemede `<main` sayısı: ana-sayfa/ro 0, sayfa/ro/oshibori 1, blog 0.
Öneri: WordPress teması eklemiyorsa içerik sarmalayıcısına ekleyin; gizlilik penceresi başlıklarını üçüncü düzeye indirin.

**06-carpathia-26 · Düşük · Performans**
Her dilin ana sayfası yaklaşık 100 KB gömülü stil kodu ve 30–38 KB gömülü resim taşıyor; dil değiştiren ziyaretçi bunları yeniden indiriyor.
Kanıt: `hijyenlab-ana-sayfa-ro.html` 225 KB (stil 96 KB, gömülü resim 29 KB).
Öneri: İleride ortak bir stil dosyasına ve ayrı logo dosyasına taşıyın; acil değil.

**06-carpathia-27 · Düşük · Teknik (yalnız önizleme)**
Önizlemede 275 sayfanın yapılandırılmış verisinde görsel adresi bozuk ("https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…"); ürün ve blog sayfalarının hepsinde sekme başlığı ana sayfa başlığı; dil menüsü ürün sayfasından diğer dillerin ana sayfasına gidiyor. Teslim dosyalarında görsel adresleri doğru.
Kanıt: `sayfa/ro/servetele-umede-rulou/index.html` Product "image" alanı; önizleme sekme başlığı "Șervețele umede personalizate cu logo | HijyenLab" (Oshibori ve blog sayfalarında da aynı).
Öneri: WordPress'e kurulumda önizlemeden değil teslim dosyalarından kopyalayın; her sayfaya kendi başlığını girin.

---

*Carpathia Labs yönetimi: Dokuz departmanın raporlarını birleştirdik. Ortak görüşümüz şu: sitenin dil ve hız temeli Balkan pazarı için hazır. İlk dört iş (mobil şerit, koku miktarı tutarlılığı, iki ölçüm düzeltmesi, canonical kontrolü) yapılırsa site bu pazarda rahatça 9 puan bandına çıkar. Sonraki adım, konumlandırmayı "İstanbul'dan Balkanlara birkaç günde" söylemiyle yerelleştirmek.*
