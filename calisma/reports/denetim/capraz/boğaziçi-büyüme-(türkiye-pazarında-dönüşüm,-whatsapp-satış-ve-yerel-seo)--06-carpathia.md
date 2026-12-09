# Çapraz denetim: Boğaziçi Büyüme, Carpathia Labs raporunu inceliyor

İnceleyen: Boğaziçi Büyüme (Türkiye pazarında dönüşüm, WhatsApp satış ve yerel SEO)
İncelenen: Carpathia Labs (06-carpathia/firma-raporu.md)
Tarih: 9 Aralık 2026

Carpathia'nın 27 bulgusunun her birine sitede ve teslim dosyalarında kendimiz baktık. Kendi ekran görüntülerimiz şurada:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/08-bogazici-capraz-06/`

## Kısa özet

- Rapor genel olarak dürüst ve kanıtlı. Gördüklerimizin çoğu doğru çıktı.
- **En değerli üç bulgu:** 01 (360 px'te alt şerit bozuluyor), 02 (özel koku için 1 palet / 2 palet çelişkisi), 08 (ürün sayfalarından gelen WhatsApp mesajında ürün adı yok). 08'in önemini biz yükseltiyoruz, çünkü sorun **Türkçe ürün sayfalarında da var**.
- **Abartılı bulduklarımız:** 03 (numune tıklaması aslında ikinci bir ölçüm koduyla sayılıyor), 05 (kurulum talimatında zaten yazan bir kontrol), 06 (Türkiye referansı aslında güçlü bir kanıt; önerdikleri "Avrupa'nın en iyi otelleri" cümlesi doğru olmayan bir iddia olur).
- Karar sayısı: 15 katılıyorum, 12 kısmen, 0 katılmıyorum.

## Bulgu bulgu kararlarımız

| No | Konu | Karar | Bizim önem önerimiz |
|---|---|---|---|
| 01 | 360 px'te alt şerit bozuluyor | Katılıyorum | Yüksek |
| 02 | Özel koku 2 palet / Oshibori 1 palet çelişkisi | Katılıyorum | Yüksek |
| 03 | Ürün sayfası numune tıklaması ölçülmüyor | Kısmen | Düşük |
| 04 | "Yazılı teklif" tıklaması tekrar sipariş sayılıyor | Katılıyorum | Orta |
| 05 | Canonical/hreflang yayından sonra kontrol | Kısmen | Orta |
| 06 | Balkan sayfalarında güven yalnız Türkiye üzerinden | Kısmen | Düşük |
| 07 | Balkanlara yakınlık anlatılmıyor | Kısmen | Düşük |
| 08 | Ürün sayfası düğmeleri ürün bilgisini kaybediyor | Katılıyorum | Yüksek |
| 09 | LinkedIn ve Facebook yok | Kısmen | Orta |
| 10 | Paylaşım görseli yalnız TR ve EN | Kısmen | Düşük |
| 11 | Google metinlerinde Oshibori büyük harf, Bulgarcada karışık yazım | Kısmen | Düşük |
| 12 | Atölye farklı yazı tipi ve renk | Kısmen | Düşük |
| 13 | Şirket bilgisi iki dosyada farklı | Katılıyorum | Orta |
| 14 | Rumence ana başlık iki anlamlı | Kısmen | Düşük |
| 15 | Rumence "logoul / logo-ul" karışık | Katılıyorum | Düşük |
| 16 | Yunanca "yeni sipariş" çevirisi | Katılıyorum | Düşük |
| 17 | Pantone kodlarının kontrastı düşük | Katılıyorum | Düşük |
| 18 | 21 blog yazısının tarihi aynı gün | Kısmen | Düşük |
| 19 | Balkanlara özel blog yok | Kısmen | Düşük |
| 20 | Tablette tekrar sipariş satırı sıkışık | Katılıyorum | Düşük |
| 21 | Yukarı çık düğmesi bağlantının üstüne biniyor | Katılıyorum | Düşük |
| 22 | Telefon alanında ülke kodu ipucu yok | Katılıyorum | Düşük |
| 23 | llms.txt ısıtıcı sıcaklığı farklı | Katılıyorum | Düşük |
| 24 | Görsel dosya adları Türkçe | Kısmen | Düşük |
| 25 | Ana içerik işareti yok, gizlilik metninde 11 başlık | Katılıyorum | Düşük |
| 26 | Her dil sayfası aynı stil kodunu taşıyor | Katılıyorum | Düşük |
| 27 | Önizlemede şema görsel adresi bozuk, sekme başlıkları ana sayfanınki | Katılıyorum | Düşük |

### Ayrıntılı gerekçeler

**01 – 360 px alt şerit (Katılıyorum, yüksek).** Kendimiz ölçtük: 360 px genişlikte ro, el, bg ve ru ana sayfalarında alt şerit düğmeleri 65 px'e çıkıyor, şerit 85 px oluyor. Türkçe ve İngilizcede 48 px / 68 px, 390 px'te bütün dillerde 48 px. Carpathia'nın Yunanca görüntüsünde "WhatsA / pp" bölünmesi ve hecelenmiş teklif düğmesi açıkça görülüyor (`06-carpathia/yapiskan-serit-el-360.png`). Balkanlarda 360 px'lik ekranlı uygun fiyatlı Android telefonlar yaygın olduğu için yüksek önemi yerinde.

**02 – Özel koku palet çelişkisi (Katılıyorum, yüksek).** Rumence ana sayfa: "pentru toate produsele, de la minimum 2 paleți". Oshibori sayfası: "Pentru oshibori … de la minimum 1 palet". Aynı çelişki en, de, fr, es, ru ve bg Oshibori sayfalarında da var (ör. en: "For oshibori, we create a custom fragrance … from a minimum of 1 pallet"). Size verilen kurala göre yabancı dillerde özel koku 2 palet. Bu durumda Oshibori sayfası kuralın kendisiyle çelişiyor. Ek not: Türkçede de benzer bir fark var: ana sayfa "20.000 adetten itibaren", Oshibori sayfası "Oshibori için en az 10.000 adette". Türkçe için bu bilinçli bir ürün farkı olabilir; yine de ana sayfaya "Oshibori'de 10.000" diye bir not eklenmeli.

**03 – Numune tıklaması (Kısmen, düşük).** Teslim dosyasında ürün sayfasındaki numune düğmesi gerçekten '/ro/#ucretsiz-numune' adresine gidiyor ve birinci ölçüm kodu bunu "hl_numune" saymıyor. Fakat aynı dosyada ikinci bir ölçüm kodu var ("ÖLÇÜM 2"). Bu kod site içindeki her bağlantı tıklamasını "hl_ic_baglanti" adıyla ve tıklanan adresle birlikte kaydediyor. Yani tıklama kaybolmuyor, yalnız başka bir adla tutuluyor. Önizlemede gördükleri "hl_atolye" sonucu ise önizlemeye özgü: orada bağlantılar github adresine çevrildiği için atölye sayılıyor. Asıl numune isteği ana sayfadaki WhatsApp düğmesinde zaten "hl_numune" olarak sayılıyor. Önerileri (ayrı bir adla saymak) rapor okumayı kolaylaştırır ama acil değil.

**04 – Yazılı teklif tekrar sipariş sayılıyor (Katılıyorum, orta).** Kodda doğruladık: "Aveți nevoie de o ofertă oficială?" satırı `hl-tekrar hl-kurumsal` sınıfında. Ölçüm kodu `.hl-tekrar` içindeki her WhatsApp tıklamasını "hl_tekrar_siparis" sayıyor. Kurumsal teklif istekleri tekrar sipariş gibi görünecek. Bu sizin satış raporunuzu yanıltır ama ziyaretçiyi etkilemez, bu yüzden "orta" diyoruz. Aynı yapı bütün dillerde (Türkçe "Kurumsal teklif için WhatsApp'tan yazın" dahil) aynı kodu kullandığı için Türkçede de geçerli.

**05 – Canonical/hreflang (Kısmen, orta).** Uyarının kendisi doğru. Ancak bu bir hata değil, bir hatırlatma: ELLE_KURULUM_TALIMATI.txt madde 1.2'de bu kontrol adım adım zaten yazılı ("hijyenlab.com/en/ → Sayfa kaynağı → canonical arayın"). Kurulum listesine kontrol maddesi olarak eklenmesi yeterli.

**06 – Güven yalnız Türkiye üzerinden (Kısmen, düşük).** Saydık: Rumence ana sayfada "Turcia" 13 kez geçiyor, "România" hiç geçmiyor. Doğru. Ancak bir Türk üreticisi için "Türkiye'nin önde gelen otelleri bizi seçiyor" demek gerçek ve güçlü bir kanıt. Önerdikleri "hoteluri de top din Europa" cümlesi ise şu anda Avrupa'dan müşteri yoksa doğru olmayan bir iddia olur; bunu önermiyoruz. Daha doğrusu: Sheraton, Swissôtel gibi uluslararası markaların adını öne çıkarmak ve ilk Balkan müşterisi gelince onu eklemek.

**07 – Yakınlık ve teslim süresi (Kısmen, düşük).** Sitede "circa 25 de zile" üretim süresi ve "transportul internațional nu este inclus" yazıyor; tır süresi gerçekten yok. Fikir iyi, ama gün sayısı ancak gerçek bir nakliye deneyimine göre yazılmalı. Bu bir hata değil, pazarlama önerisi.

**08 – Ürün sayfası ürün bilgisini kaybediyor (Katılıyorum, yüksek; biz yükseltiyoruz).** Teslim dosyası hijyenlab-rulo-ro.html: WhatsApp düğmeleri "Bună ziua, aș dori câteva informații." yazıyor; teklif ve numune düğmeleri ana sayfaya ('/ro/#hl-atolye-uygulama', '/ro/#ucretsiz-numune') geri dönüyor. **Aynı sorun Türkçede de var:** sayfa/rulo-islak-havlu sayfasındaki iki WhatsApp düğmesi de yalnız "Merhaba, bilgi almak istiyorum." yazıyor. Rulo havlu sayfasını okuyup yazan bir otel müdürünün mesajında hangi ürünü sorduğu yazmıyor; satışçı önce "hangi ürün, kaç adet?" diye sormak zorunda kalıyor. WhatsApp satışında ilk mesajın dolu gelmesi geri dönüş hızını doğrudan etkiler. Öneri: her ürün sayfasında mesaj "Merhaba, logolu rulo ıslak havlu için fiyat almak istiyorum. Adet: " gibi ürün adıyla başlasın; numune düğmesi de "… rulo ıslak havlu için ücretsiz numune istiyorum" desin.

**09 – LinkedIn ve Facebook yok (Kısmen, orta).** Sitede ve şirket bilgisinde yalnız instagram.com/hijyenlab ve x.com/hijyenlab var; doğru. B2B satışta LinkedIn şirket sayfası işe yarar. Ancak bu sitenin hatası değil, açılmamış bir hesap. Talimatta da "açılınca" diye not düşülmüş. Önem orta yeterli.

**10 – Paylaşım görseli (Kısmen, düşük).** Teslimde gerçekten yalnız iki görsel var (TR ve EN). Bu bir eksik değil, iyileştirme. WhatsApp'ta paylaşılan bağlantılarda kart görünür, bu yüzden Rumence ve Yunanca görsel güzel olur; ama İngilizce kart da okunur bir kart.

**11 – Google metinlerinde Oshibori (Kısmen, düşük).** hijyenlab-seo-basliklar.txt dosyasında "… și Oshibori cu logo" (ro), "… και Oshibori" (el) gibi cümle içi büyük harf kullanımları var; Türkçe açıklamada bile "ıslak mendil ve Oshibori" yazıyor. Bulgarcada ana sayfa açıklaması "осибори", Bulgarca Oshibori sayfasında ise 47 kez Latin harfli "oshibori/Oshibori" ve 1 kez "ошибори" geçiyor. Yani tutarsızlık gerçek, hatta Türkçeye de uzanıyor. Ama Google sonucunda büyük harf satış kaybettirmez; önem düşük.

**12 – Atölye yazı tipi ve renkleri (Kısmen, düşük).** Atölye stil dosyalarında Arial/sistem yazı tipi ve lacivert (#071e49) değişkenler, ana sitede Blinker yazı tipi var; doğru. Atölye ayrı ekipte geliştiriliyor; ziyaretçi açısından küçük bir "başka siteye geçtim" hissi yaratıyor. Önem düşük.

**13 – Şirket bilgisi iki dosyada (Katılıyorum, orta).** Doğruladık: başlık kodunda logo adresi tam, hijyenlab-google-sema.html dosyasında yarım. Carpathia'nın atladığı ek bir kanıt var: kurulum paketinde bu dosya "arsiv" klasörüne alınmış, ama **EK_AYRINTILI_TALIMAT.txt madde 25 hâlâ bu dosyanın kurulmasını söylüyor**. Kurulumu yapan kişi bu maddeye uyarsa Google iki ayrı şirket kaydı görür. Madde 25 silinmeli ya da "kurmayın, başlık kodu yeterli" diye değiştirilmeli.

**14 – Rumence ana başlık (Kısmen, düşük).** "Alegerea hotelurilor și restaurantelor de top" Rumencede yaygın ve doğal bir kalıp; anadili Rumence olan biri büyük olasılıkla doğru anlar. Önerdikleri "Alegerea preferată a …" daha net, ama hata değil, üslup tercihi.

**15 – logoul / logo-ul (Katılıyorum, düşük).** Ana sitede 15 kez "logoul", atölye çeviri dosyasında (cok-dil/i18n/ro.js) "logo-ului", "logo-ul" biçimleri var. Küçük tutarlılık konusu.

**16 – Yunanca "Νέα παραγγελία" (Katılıyorum, düşük).** Ana sayfa el: "Έχετε ήδη παραγγείλει από εμάς; Νέα παραγγελία →". "Tekrar sipariş" anlamı kayboluyor. Düzeltmesi kolay.

**17 – Pantone kontrastı (Katılıyorum, düşük).** #8a949e rengi kodda var; beyaz zeminde kontrastı yaklaşık 3,1, yani okunurluk sınırının altında. Küçük bir renk düzeltmesi yeter.

**18 – Blog tarihleri aynı gün (Kısmen, düşük).** 21 Rumence yazının hepsinde datePublished "2026-12-06"; doğru. Ancak "tarihleri haftalara yayın" önerisine katılmıyoruz: yazılmış olanı geriye tarihlemek doğru olmaz. Doğrusu yazıları WordPress'te gerçekten birkaç haftaya yayarak yayınlamak; tarih o zaman kendiliğinden doğru olur.

**19 – Balkanlara özel blog (Kısmen, düşük).** Doğru gözlem, ama bu bir hata değil, içerik planı önerisi.

**20 – Tablette sıkışık satır (Katılıyorum, düşük).** 768 px Yunanca görüntüde "Έχετε ήδη παραγγείλει…" satırı küçük başlığın hemen üstüne yapışık duruyor (`06-carpathia/tablet-ana-sayfa_el_768.png`). Göze batıyor ama işlevi bozmuyor.

**21 – Yukarı çık düğmesi (Katılıyorum, düşük).** Aynı Yunanca 360 px görüntüde mavi ok "Σελίδα προϊόντος" bağlantısının üstünde duruyor. Sayfa kaydırılınca açılıyor; önem düşük.

**22 – Telefon alanı ülke kodu (Katılıyorum, düşük).** Telefon kutusunda örnek yok (`type="tel"`, placeholder yok). Ancak form gönderilince müşterinin kendi WhatsApp'ı açıldığı için satışçı numarayı zaten WhatsApp'tan görür; bu yüzden önem düşük.

**23 – llms.txt sıcaklığı (Katılıyorum, düşük).** llms.txt satır 10: "80°C'de sıcak tutar"; site "70–80°C" diyor. Tek kelimelik düzeltme.

**24 – Görsel dosya adları (Kısmen, düşük).** Teslim dosyasında "ro-rulo-islak-havlu-paketi.webp" doğru. Görsel adının dili Google sıralamasına çok küçük etki eder; mevcutları değiştirmeye gerek yok, yenilerde dikkat edilebilir.

**25 – Ana içerik işareti (Katılıyorum, düşük).** Saydık: ana-sayfa/ro'da `<main>` 0, Oshibori sayfasında 1, blog yazılarında 0; ana sayfada gizlilik metninden gelen 10 numaralı H2 var. WordPress teması çoğunlukla `<main>`'i kendisi ekler; kurulumdan sonra bakılmalı.

**26 – Gömülü stil kodu (Katılıyorum, düşük).** hijyenlab-ana-sayfa-ro.html bugün 233 KB, sıkıştırılmış hâli yaklaşık 69 KB. Rakamlar biraz değişmiş ama sonuç aynı: acil değil.

**27 – Önizleme bozuklukları (Katılıyorum, düşük).** Önizlemedeki Rumence rulo sayfasında görsel adresi "https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…" olarak bozuk; teslim dosyasında doğru ("https://www.hijyenlab.com/wp-content/uploads/…"). Bulgarca Oshibori önizlemesinin sekme başlığı da ana sayfanınki ("Мокри кърпички с лого – производител"). Yalnız önizlemeyi etkiliyor; kurulumda teslim dosyaları kullanılırsa sorun yok.

## Carpathia'nın atladığı bulgular

**Ek-01 – Türkçe ürün sayfalarında WhatsApp mesajı da genel (yüksek).**
Yer: sayfa/rulo-islak-havlu (ve diğer Türkçe ürün sayfaları).
Kanıt: Bu sayfadaki iki WhatsApp düğmesi ("WhatsApp'tan yazın", "WhatsApp") "Merhaba, bilgi almak istiyorum." yazıyor. "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" düğmeleri ziyaretçiyi ana sayfaya geri gönderiyor. Carpathia bunu yalnız Rumencede gördü; Türkiye en büyük pazar olduğu için asıl etki burada.
Öneri: Ürün sayfasındaki WhatsApp mesajları ürün adı ve "Adet:" ile başlasın; numune düğmesi ana sayfaya dönmek yerine doğrudan "… için ücretsiz numune istiyorum" yazan bir WhatsApp mesajı açsın.

**Ek-02 – Türkçe ana sayfada özel koku miktarı Oshibori sayfasıyla farklı (orta).**
Yer: ana-sayfa (tr) koku bölümü ve sayfa/oshibori.
Kanıt: Ana sayfa "En az 20.000 adette markanıza özel koku hazırlıyoruz", Oshibori sayfası "Oshibori için en az 10.000 adette markanıza özel koku hazırlıyoruz".
Öneri: Oshibori'de daha düşük miktar bilinçliyse ana sayfaya "Oshibori'de 10.000 adet" notu eklensin; değilse iki sayfa aynı rakama getirilsin.

**Ek-03 – Yerel aramada görünürlük için harita / Google İşletme bağlantısı yok (orta).**
Yer: Ana sayfa (tr) iletişim alanı ve başlık kodundaki şirket bilgisi.
Kanıt: Şirket bilgisinde adres (Esentepe Mah. Talatpaşa Cad. No:5/6, Şişli) ve çalışma saatleri var, fakat ana sayfada Google Haritalar bağlantısı yok ve şirket bilgisinin "sameAs" alanında yalnız Instagram ve X var. "logolu ıslak havlu İstanbul" gibi yerel aramalarda Google İşletme Profili sitenin yanında en çok tıklanan alanlardan biri.
Öneri: Google İşletme Profili'ni (varsa) şirket bilgisine ve iletişim alanına "Haritada görün" bağlantısı olarak ekleyin; profilde site adresi ve WhatsApp numarası sitedeki ile aynı olsun.
