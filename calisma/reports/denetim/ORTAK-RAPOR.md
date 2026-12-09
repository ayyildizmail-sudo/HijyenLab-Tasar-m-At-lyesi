# HijyenLab Web Sitesi — Ortak Denetim Raporu

**Hazırlayan:** 10 ajansın ortak denetim kurulu
**Tarih:** 9 Aralık 2026
**İncelenen:** Önizleme sitesi (11 dil, ana sayfalar, ürün sayfaları, bloglar, tasarım atölyesi) ve WordPress'e kurulacak teslim dosyaları

> **Nasıl okunur?** Önce "Yönetici özeti"ni okuyun. Sonra "Yol haritası" bölümü size hangi işin ne zaman yapılacağını söyler. Ayrıntı isterseniz "Ortak bulgular" bölümünde her konunun kanıtı ve hangi firmaların desteklediği yazıyor.
> Ekran görüntüleri şu klasörde: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/` (aşağıda kısaca `denetim-ss/` diye geçiyor).
> Firmaların kendi aralarında anlaşamadığı konular ayrı dosyada: `AYRISMA-RAPORU.md`.

---

## 1. Yönetici özeti

1. **Site genel olarak çok iyi durumda: 10 firmanın ortalama puanı 7,8/10.** Hızlı açılıyor, 321 sayfanın hiçbirinde kırık bağlantı ya da hata yok, 11 dilin çevirisi doğal, ihracat bilgileri (palet, koli, teslim şekilleri, üretim süresi) rakiplerin çoğundan daha açık. Puanı düşüren şeyler tasarım değil, birkaç somut hata ve satış akışındaki kopukluklar.
2. **Müşteriye yanlış bilgi gösteren üç hata hemen düzeltilmeli:** Arapça ana sayfada bütün ölçüler ters görünüyor (25×30 yerine "30×25"), Fransızca rulo ürün sayfası baştan sona eğik yazıyla ve bozuk ölçü kutusuyla açılıyor (teslim dosyasında da var), özel koku için en az sipariş sayfadan sayfaya farklı yazıyor (ana sayfa 2 palet / 20.000 adet, Oshibori sayfaları 1 palet / 10.000 adet).
3. **Ürün sayfalarından gelen talep "hangi ürün?" bilgisini kaybediyor.** WhatsApp mesajı her ürün sayfasında "Merhaba, bilgi almak istiyorum." diyor; "Logonuzla fiyat alın" ve "Ücretsiz numune" düğmeleri ziyaretçiyi ürünsüz olarak ana sayfaya geri gönderiyor. Bloglarda ise ne WhatsApp bağlantısı ne alttaki sabit şerit var. Bu iki iş kısa sürer ve talep sayısını doğrudan artırır.
4. **Ölçüm (Google Analytics) tarafında boşluklar var.** Ana talep yolu olan form gönderimi "önemli etkinlik" listesinde değil; "yazılı teklif" tıklamaları "tekrar sipariş" diye sayılıyor; tasarım atölyesinin içinde hiç ölçüm yok. Yani reklam ve satış raporları eksik görünecek.
5. **Paylaşım görselleri zayıf.** 319 sayfanın yalnız 11'inde (ana sayfalar) paylaşım görseli seçilmiş; 10 yabancı dilin ana sayfası da İngilizce kartla paylaşılıyor. Satış kanalı WhatsApp olduğu için bağlantı paylaşıldığında çıkan görsel önemli.
6. **WordPress kurulumu en riskli aşama.** Ürün ve blog sayfalarının yaklaşık 300 Google başlığı elle girilecek; önizlemede bu sayfaların hepsi ana sayfa başlığını taşıyor. Kurulumdan sonra başlıklar, dil eşleştirmesi (canonical/hreflang) ve dil seçici tek tek kontrol edilmeli.
7. **Telefonda birkaç görünüm hatası var:** "70–80 °C" büyük yazısı 11 dilde ikiye üçe bölünüyor; 360 piksellik küçük Android telefonlarda alt şeritte "WhatsAp/p" bölünüyor (Rumence, Yunanca, Bulgarca, Rusça).
8. **Yabancı dillerde güven cümlesi Türkiye'ye dayanıyor** ("Türkiye'nin önde gelen otellerinin tercihi") ve tasarım atölyesi ana siteden farklı bir marka gibi görünüyor (yazı tipi, renk, logo). Bunlar acil değil ama yurt dışı alıcısının ilk izlenimini etkiliyor.

**Bulgu sayıları (birleştirilmiş, ortak görüşe varılmış):** Kritik 3 · Yüksek 7 · Orta 30 · Düşük 18 — toplam 58 ortak bulgu.

---

## 2. Firmaların puanları

| # | Firma | Uzmanlık | Puan | En çok üzerinde durduğu konu |
|---|---|---|---|---|
| 01 | Atlas Dijital | Genel dijital ajans | 7,6 | Paylaşım görselleri, ürün sayfasından teklife geçiş |
| 02 | Nordlicht Studio | Almanca pazar | 7,8 | Saklama süresi çelişkisi, elle girilecek başlıklar |
| 03 | Maison Pixel | Marka tasarımı (Fransızca, İtalyanca) | 7,8 | Fransızca rulo sayfası hatası, gerçek fotoğraf eksikliği |
| 04 | Ibérica Web | İspanyolca, İtalyanca pazar | 7,6 | Özel koku çelişkisi, İtalyanca atölye hitabı |
| 05 | Volga Interactive | Rusça, Bulgarca pazar | 7,6 | Oshibori yazımı (Latin/Kiril), Kiril yazı tipi |
| 06 | Carpathia Labs | Rumence, Yunanca, Balkanlar | 8,2 | 360 px alt şerit, ölçüm hataları |
| 07 | Levant Digital | Arapça, Körfez | 7,6 | Arapça ana sayfada ters ölçüler |
| 08 | Boğaziçi Büyüme | Türkiye, WhatsApp satış | 8,2 | Ürün sayfası WhatsApp mesajı, blogda WhatsApp yok |
| 09 | Meridian Erişim | Erişilebilirlik | 8,0 | Arapça ölçüler, renk kontrastı |
| 10 | Harbor B2B | İhracat, firmalar arası satış | 7,8 | Atölyede ölçüm yok, sertifika kanıtı |
| | **Ortalama** | | **7,8** | |

Kurulun görüşü: Bu bölümdeki "Hemen yapılacaklar" bitince sitenin 8,5'in üzerine çıkacağı konusunda firmalar hemfikir.

---

## 3. Ortak görüşe varılan bulgular

Önem dereceleri: **Kritik** = müşteriye yanlış bilgi gösteriyor ya da sayfayı bozuyor; **Yüksek** = satışı veya ölçümü doğrudan etkiliyor; **Orta** = güveni ve kullanımı zayıflatıyor; **Düşük** = rötuş.
Destekleyen firmalar kısa adla yazıldı (Atlas, Nordlicht, Maison, Ibérica, Volga, Carpathia, Levant, Boğaziçi, Meridian, Harbor). "Çapraz onay" = başka bir firma kendi incelemesinde doğruladı.

### KRİTİK

#### K1. Arapça ana sayfada bütün ölçü ve aralıklar ters görünüyor
- **Ne:** Sayfa sağdan sola aktığı için ölçüler ekranda dönüyor: "25×30" yerine "30×25", "12×7", "35×30"; büyük sıcaklık yazısı "–70 / 80°C" diye bölünüyor. Ölçümde ana sayfadaki 30 ifadenin 30'u da ters. Aynı ölçüler Arapça ürün sayfalarında ve bloglarda doğru, çünkü orada soldan sağa yazılmaya zorlanmışlar.
- **Nerede:** `ana-sayfa/ar/` ve teslim `hijyenlab-ana-sayfa-ar.html` — ürün kartları, "en çok tercih edilen" rozeti, baskısız ürünler, sıcak/soğuk bölümü.
- **Kanıt:** `denetim-ss/07-levant/z-ar-home-urun-karti-olcu.png`, `denetim-ss/09-meridian/ar-ana-sayfa-olculer.png`, `denetim-ss/m09-ar-olcu-m.png`.
- **Neden önemli:** Körfez alıcısı yanlış ölçüyle teklif ister; ürün kartındaki bilgi ile ürün sayfası çelişir.
- **Ne yapılmalı:** Ana sayfadaki bütün ölçü, sıcaklık ve adet ifadeleri ürün sayfalarındaki gibi soldan sağa yazılmaya zorlanmalı (`<bdi dir="ltr">…</bdi>`); "70–80°C" tek parça kalmalı. Aynı düzeltmede "(36 كرتونة)" parantezinin ikiye bölünmesi de giderilmeli.
- **Destekleyen:** Levant, Meridian, Boğaziçi; çapraz onay: Boğaziçi, Meridian, Harbor, Atlas.

#### K2. Fransızca rulo sayfası baştan sona eğik yazıyla açılıyor, ölçü kutusu bozuk
- **Ne:** Ölçü kutusunda kapatılmamış bir eğik yazı etiketi var. Ekranda tek satırda "cm25×30le plus demandé30×30 cm30×35 cm" yazıyor ve sayfadaki 308 öğenin 238'i eğik görünüyor.
- **Nerede:** `sayfa/fr/serviettes-humides-rouleau/` ve teslim `yeni-sayfalar/fr/hijyenlab-rulo-fr.html` 11. satır. Diğer 10 dilde bu hata yok.
- **Kanıt:** `denetim-ss/03-maison/kirpik-fr-rulo-boyut-secici-italik-d.png`, `sayfa_fr_serviettes-humides-rouleau-d-tam.png`.
- **Neden önemli:** Fransa'nın en önemli ürün sayfası bozuk görünüyor; WordPress'e de böyle kurulacak.
- **Ne yapılmalı:** İtalyanca dosyadaki gibi dört ayrı ölçü kutusu yazılmalı (25×25 cm / 25×30 le plus demandé / 30×30 cm / 30×35 cm). Hem teslim dosyasında hem önizlemede.
- **Destekleyen:** Maison; çapraz onay: Ibérica, Volga (bütün teslim dosyalarını taradı, hata yalnız burada), Maison'un Atlas ve Nordlicht incelemeleri.

#### K3. Özel koku için en az sipariş sayfadan sayfaya farklı
- **Ne:** Ana sayfa "bütün ürünlerde 2 palet" derken Oshibori sayfaları "Oshibori için 1 palet" diyor. Türkçede de aynı durum var: ana sayfa "20.000 adetten itibaren", Oshibori sayfası "en az 10.000 adette".
- **Nerede:** Ana sayfalar (en, de, fr, es, it, ro…) ile Oshibori sayfaları: `sayfa/fr/serviettes-oshibori`, `sayfa/en/oshibori-towels`, `sayfa/es/oshibori`, `sayfa/it/oshibori`, `sayfa/ro/oshibori`, `sayfa/el/oshibori`, `sayfa/bg/oshibori`, `sayfa/de/oshibori-tuecher`, `sayfa/oshibori` (tr). Teslimde `yeni-sayfalar/es/hijyenlab-oshibori-es.html`, `…-it.html` de aynı.
- **Kanıt:** RO ana sayfa "pentru toate produsele, de la minimum 2 paleți" / RO Oshibori "de la minimum 1 palet" (kurul kendisi de doğruladı); TR ana sayfa "20.000 adetten itibaren markanıza özel koku" / TR Oshibori "Oshibori için en az 10.000 adette". Ekran: `denetim-ss/04-iberica/it-ana-ozel-koku.png`, `it-oshibori-ozel-koku.png`, `denetim-ss/03-maison/sayfa_fr_serviettes-oshibori-d-tam.png`.
- **Neden önemli:** Müşteriye iki farklı söz veriliyor; teklif aşamasında anlaşmazlık çıkar.
- **Ne yapılmalı:** Size verilen kural 2 palet. Oshibori için 1 palet (TR'de 10.000 adet) **bilinçli bir istisna değilse** Oshibori sayfaları 11 dilde birlikte düzeltilmeli. Bilinçli bir istisnaysa ana sayfadaki "bütün ürünlerde" ifadesine "(Oshibori: 1 palet)" notu eklenmeli. Bu karar sizde (bkz. AYRISMA-RAPORU, Konu 1).
- **Destekleyen:** Maison, Ibérica, Carpathia; çapraz onay: Volga, Levant, Boğaziçi (TR rakamlarını ekledi), Carpathia (teslim dosyalarında da var).

### YÜKSEK

#### Y1. Ürün sayfalarındaki WhatsApp mesajı ürün adını içermiyor, düğmeler ürünü taşımıyor
- **Ne:** Ürün sayfalarındaki WhatsApp düğmeleri ve alt şerit "Merhaba, bilgi almak istiyorum." / "Hello, I would like some information." gibi genel bir mesaj açıyor. "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" düğmeleri ana sayfaya (`/#hl-atolye-uygulama`, `/#ucretsiz-numune`) gidiyor, ürün seçimi kayboluyor. Ana sayfa kartlarında ise ürün seçili geliyor (`data-urun="OSHIBORI"`). Yalnız ısıtıcı sayfasında ürüne özel mesaj var.
- **Nerede:** 11 dilde bütün ürün sayfaları; ör. `sayfa/rulo-islak-havlu/`, `sayfa/en/roll-wet-towels/`, `sayfa/ro/servetele-umede-rulou/`, `sayfa/ar/roll-wet-towels/`.
- **Kanıt:** `denetim-ss/08-bogazici/urun-tr-rulo-m-10.png`, `denetim-ss/06-carpathia/parca/sayfa_ro_servetele-umede-rulou-tel-05.png`.
- **Neden önemli:** Satış ekibi ilk mesajda hangi ürünün istendiğini bilmiyor; Analytics'te de hangi ürünün talep getirdiği raporlanamıyor.
- **Ne yapılmalı:** Her ürün sayfasında mesaj ürünü söylesin (ör. "Merhaba, logolu rulo ıslak havlu için fiyat almak istiyorum. Adet: "). Numune düğmesi doğrudan "… için ücretsiz numune istiyorum" mesajı açabilir. "Fiyat al" bağlantısı ürünü taşısın (ör. `/?urun=OSHIBORI#hl-atolye-uygulama`) — bu kısım atölye ekibiyle birlikte. Formdaki alanlar **değişmez**; bilgi yalnız arka planda taşınır. WhatsApp ölçüm olayına "urun" bilgisi eklenmeli.
- **Destekleyen:** Atlas (02, 27), Carpathia (08), Boğaziçi (01, 03, 24); çapraz onay: Nordlicht, Maison, Meridian, Harbor, Levant, Boğaziçi (AR ürün sayfalarında da aynı).

#### Y2. Blog yazılarında WhatsApp bağlantısı ve alttaki sabit şerit yok
- **Ne:** Ürün sayfalarındaki alt şerit (`hl-serit`) blog yazılarında hiç yok; Türkçe 21 yazının hiçbirinde tıklanabilir WhatsApp bağlantısı yok. Bazı yazılar "WhatsApp'tan gönderin" diyor ama bağlantı vermiyor.
- **Nerede:** Bütün bloglar (teslim `blog/` ve `blog-diller/`); ör. `sayfa/blog/logolu-islak-mendil-logo-dosyasi/`, `sayfa/blog/logolu-islak-havlu-siparis-fiyat-sure/`.
- **Kanıt:** `denetim-ss/08-bogazici/blog-tr-siparis-m-01.png` (şerit yok) ile `urun-tr-rulo-m-05.png` (şerit var); Harbor: önizlemedeki 231 blog sayfasında tıklanabilir wa.me yok.
- **Neden önemli:** Google'dan bloga gelen okuyucunun talep bırakacağı kolay bir yol yok.
- **Ne yapılmalı:** Ürün sayfalarındaki alt şerit bloglara da eklensin; yazı sonundaki kutuya konuya özel mesajlı WhatsApp düğmesi konsun; "WhatsApp'tan gönderin" cümleleri bağlantı olsun.
- **Destekleyen:** Boğaziçi; çapraz onay: Meridian, Harbor (sorunun daha geniş olduğunu buldu).

#### Y3. Ölçüm (Google Analytics) eksik ve yer yer yanlış
- **Ne:**
  - Talimat yalnız `hl_numune` ve `hl_whatsapp`'ı "önemli etkinlik" yapıyor. Form gönderimi (`hl_form`), telefon, e-posta ve atölye tıklamaları listede yok. Arapça form testinde yalnız `hl_form` gönderildi; yani form talepleri dönüşüm sayılmayacak.
  - "Yazılı teklif isteyin" tıklaması "tekrar sipariş" (`hl_tekrar_siparis`) diye sayılıyor.
  - Ürün sayfalarındaki numune düğmesi `hl_numune` değil, genel iç bağlantı olarak kaydediliyor.
  - Tasarım atölyesinin içinde hiç ölçüm kodu yok: logo yüklendi mi, teklif gönderildi mi görülemiyor.
- **Nerede:** `teslim/WEBMASTER_TALIMATI.txt` madde 4.4; ana sayfa iletişim bölümü (`hl-tekrar hl-kurumsal` kutusu); `cok-dil/*.js`.
- **Kanıt:** Carpathia tıklama testi "Solicitați o ofertă scrisă pe WhatsApp ⇒ hl_tekrar_siparis"; Harbor: `cok-dil` dosyalarında gtag/dataLayer geçmiyor.
- **Neden önemli:** Hangi kanalın talep getirdiğini yanlış görürsünüz; reklam varsa optimizasyonu bozulur.
- **Ne yapılmalı:** `hl_form`, `hl_telefon`, `hl_eposta`, `hl_atolye` da önemli etkinlik yapılsın; yazılı teklif bağlantısına ayrı bir olay verilsin; `#ucretsiz-numune` bağlantıları `hl_numune` sayılsın; atölyeye "logo yüklendi / ürün seçildi / teklif gönderildi" olayları eklensin (atölye ekibi).
- **Destekleyen:** Atlas (28), Levant (07), Meridian (10), Harbor (26, 27), Carpathia (03, 04); çapraz onay: Nordlicht, Maison, Boğaziçi, Atlas.

#### Y4. Ürün ve blog sayfalarının Google başlıkları elle girilecek; kurulumdan sonra dil ayarları kontrol edilmeli
- **Ne:** Önizlemede bütün ürün ve blog sayfaları ana sayfanın başlığını taşıyor (ör. 28 Almanca sayfanın hepsinde "Erfrischungstücher mit Logo – Hersteller | HijyenLab"; İtalyanca sayfaların başlığı İngilizce). Doğru başlıklar teslimdeki `seo-basliklar-ve-adresler.txt` dosyalarında hazır ama yaklaşık 300 başlık WordPress'e elle girilecek; yedek kod yalnız ana sayfaları kapsıyor. Önizlemede ayrıca dil seçici ürünün diğer dildeki sayfasına değil o dilin ana sayfasına gidiyor ve şema görsel adresleri bozuk ("hijyenlab.comhttps://…", 275 dosya) — teslimde bunlar doğru.
- **Nerede:** WordPress kurulumu; `ELLE_KURULUM_TALIMATI.txt` 1.2, 2.1–2.2.
- **Neden önemli:** Bir dilde başlık unutulursa o sayfa Google'da yanlış başlıkla çıkar; canonical/hreflang yanlışsa yabancı diller Google'da görünmez.
- **Ne yapılmalı:** Kurulumdan sonraki ilk hafta her dilde her sayfa türünden en az birinin başlığını, canonical etiketini, 11 dil + x-default hreflang satırlarını ve dil seçicisini kontrol edin. Daha güvenli yol: yedek başlık kodunu ürün ve blog sayfalarını da kapsayacak şekilde genişletmek.
- **Destekleyen:** Nordlicht (01), Maison (07, 23), Ibérica (04, 27), Carpathia (05, 27), Boğaziçi (23), Harbor (22); çapraz onay: Maison, Volga, Carpathia, Levant. (Önem derecesi konusunda ayrışma var, bkz. AYRISMA, Konu 3.)

#### Y5. 360 piksellik telefonlarda alt şerit bozuluyor
- **Ne:** Küçük Android telefonlarda alttaki sabit şeritte "WhatsAp/p" (ro), "WhatsA/pp" (el) bölünüyor; teklif düğmesi üç satıra çıkıyor, düğme 48 yerine 65 piksel oluyor. 390 pikselde ve de/fr/ar'da sorun yok.
- **Nerede:** Ana sayfa ro, el, bg, ru — 360 px.
- **Kanıt:** `denetim-ss/06-carpathia/yapiskan-serit-ro-360.png`, `yapiskan-serit-el-360.png`.
- **Neden önemli:** Bu şerit telefondaki ana satış düğmesi.
- **Ne yapılmalı:** Şerit metnini kısaltın (ro "Ofertă cu logo", el "Προσφορά με λογότυπο", bg "Оферта с лого", ru "Цена с логотипом"); "WhatsApp" yazısının bölünmesini engelleyin.
- **Destekleyen:** Carpathia; çapraz onay: Levant, Boğaziçi (ikisi de ölçtü).

#### Y6. Ürün ve blog sayfalarına paylaşım görseli atanmamış
- **Ne:** Kurulum verisinde (`sayfalar.json`) 319 sayfanın yalnız 11'inde (ana sayfalar) paylaşım görseli var; kurulum eklentisi (`hijyenlab-kurulum.php` 274–285) görseli yalnız bu alan doluysa yazıyor, öne çıkan görsel de atamıyor. Bağlantı paylaşılınca Yoast büyük ihtimalle sayfadaki ilk görseli seçer: örneğin EN rulo sayfasında 766×436'lık paket görseli — kontrolsüz ve yanlış oranda.
- **Nerede:** 66 ürün sayfası, 242 blog kaydı (11 dil).
- **Neden önemli:** Satış kanalı WhatsApp; paylaşılan ürün bağlantısının görseli ilk izlenim.
- **Ne yapılmalı:** Önce 6 ürün için 1200×630 paylaşım görseli (ürünün sahne fotoğrafından), bloglar için dil başına tek bir şablon kart. Kurulumdan sonra WhatsApp ve LinkedIn önizlemesiyle deneyin.
- **Destekleyen:** Atlas (03, 31), Nordlicht (08), Ibérica (14), Volga (07), Levant (04), Boğaziçi (04), Meridian (02); çapraz onay: Maison, Harbor, Atlas.

#### Y7. "Dilediğiniz kadar saklayın" cümlesi "2 yıl nemli" bilgisiyle çelişiyor
- **Ne:** Sıcak/soğuk bölümünde "Keep them as long as you like" / "Lagern Sie sie, solange Sie möchten" yazarken aynı bölümde "2 yıl ilk günkü gibi nemli" bilgisi var.
- **Nerede:** Ana sayfa sıcak/soğuk bölümü: tr ("dilediğiniz sürede bekletin"), en, de, fr, it, ro, es ("el tiempo que quiera"), ru ("Храните сколько угодно"), el ("όσο θέλετε").
- **Neden önemli:** Kafa karıştırır, ürünün raf ömrü konusunda güveni zedeler. Yalnız birkaç dil düzeltilirse çelişki kalır.
- **Ne yapılmalı:** Bütün dillerde "Açılmadan 2 yıla kadar dayanır, her an servise hazır" anlamında bir cümle.
- **Destekleyen:** Nordlicht (02); çapraz onay: Ibérica (9 dilde buldu), Harbor, Maison (kısmen). (Önem konusunda ayrışma: AYRISMA, Konu 4.)

### ORTA

#### O1. "70–80 °C" büyük yazısı telefonda bölünüyor (11 dil)
- **Ne/Nerede:** Ana sayfa sıcak/soğuk bölümü, 390 px. es, ru, de, fr, it'te üç satır ("70–" / "80" / "°C"), diğer dillerde iki satır. Almanca rulo sayfasında "25×30 / cm" de bölünüyor.
- **Kanıt:** `denetim-ss/02-nordlicht/kanit-de-390-70-80-kirilma.png`, `denetim-ss/03-maison/kirpik-fr-mobil-70-80-kirik.png`, `denetim-ss/volga-x-fr-m-70-80.png`, `denetim-ss/09-meridian/kirp-ana-sayfa-1.jpg`.
- **Ne yapılmalı:** Sayı ile birim tek parça kalsın (bölünmez boşluk), telefonda yazı biraz küçülsün.
- **Destekleyen:** Nordlicht, Maison, Meridian, Harbor, Boğaziçi; çapraz: Ibérica, Volga, Atlas.

#### O2. Numune rozeti uzun dillerde kelime ortasından bölünüyor
- **Nerede:** Ana sayfa de 1280 px "KOSTENLOS / E"; ru 390 px "БЕСПЛАТН / ЫЕ".
- **Kanıt:** `denetim-ss/02-nordlicht/kanit-de-kostenlose-rozet.png`, `denetim-ss/04-iberica/capraz-02/rozet-ru-390.png`.
- **Ne yapılmalı:** Rozet yazısı dile göre küçülsün ya da kısa kelime ("GRATIS").
- **Destekleyen:** Nordlicht, Ibérica; çapraz: Maison.

#### O3. Baskısız ürünler bölümünde iki satırlık ürün adları çizginin altında kalıyor
- **Nerede:** Ana sayfa fr, it, es, ru — masaüstü.
- **Kanıt:** `denetim-ss/03-maison/kirpik-fr-baskisiz-baslik-d.png`, `kirpik-it-baskisiz-baslik-d.png`, `denetim-ss/volga-x-es-baskisiz-d.png`.
- **Ne yapılmalı:** Başlığa iki satırlık yer bırakın; düzeltme ortak stilde yapılsın ki bütün diller birlikte düzelsin.
- **Destekleyen:** Maison, Volga; çapraz: Ibérica.

#### O4. Yabancı ana sayfaların paylaşım kartı İngilizce
- **Ne:** Türkçe dışındaki 10 dilin ana sayfası `hijyenlab-paylasim-1200x630-en.jpg` kartını kullanıyor; kartta "Custom printed wet towels & Oshibori" yazıyor.
- **Nerede:** `sayfalar.json`; `ELLE_KURULUM_TALIMATI.txt` 83. satır.
- **Ne yapılmalı:** Önce farklı alfabeli diller (ar, ru, bg, el) ve en çok satış beklenen diller (de, fr, es) için kendi dilinde kart.
- **Destekleyen:** 10 firmanın hepsi. (Önemi konusunda ayrışma: AYRISMA, Konu 5.)

#### O5. Yabancı dillerde güven cümlesi Türkiye'ye dayanıyor
- **Ne:** Açılış cümlesi "…Türkiye'nin önde gelen otel ve kurumlarının tercih ettiği üretici" diyor: en "chosen by Türkiye's leading hotels", de "der Türkei vertrauen", fr "institutions de Turquie", ar "في تركيا", ro, bg, ru, es, it. Rumence ana sayfada "Turcia" 13 kez, "România" hiç geçmiyor. Ürün sayfalarında teslim satırı "Türkiye'nin her yerine ve dünyanın her ülkesine" (es, it, ar). Rusça ve Bulgarca'da "Devlet kurumları için" sekmesi duruyor.
- **Kanıt:** `denetim-ss/04-iberica/es-ana-1280-ilk.png`, `denetim-ss/07-levant/ar-home-d.png`, `denetim-ss/06c/bg-home-m-sekme.png`.
- **Ne yapılmalı:** Yabancı dillerde cümleye uluslararası kanıt ekleyin (zaten gösterilen uluslararası otel zinciri paketleri, ihracat yapılan ülke sayısı); teslim satırında "Avrupa'nın/dünyanın her yerine" deyin. Yalnız gerçek kanıta dayanan ifade kullanın.
- **Destekleyen:** Maison, Ibérica, Volga, Carpathia, Levant, Meridian; çapraz: Atlas, Nordlicht, Harbor. (Ne kadar değiştirileceği konusunda ayrışma: AYRISMA, Konu 6.)

#### O6. Tasarım atölyesi ana siteden farklı bir marka gibi görünüyor
- **Ne:** Atölyede yazı tipi Arial/Helvetica, renkler lacivert-bordo, logo gri-mavi; ana sitede Blinker yazı tipi ve kobalt mavi. Gömülü açıldığında ikinci bir logo ve Türkçe şirket unvanı görünüyor; "Seguir en la página" düğmesi yardım şeridinin üstüne biniyor.
- **Nerede:** `cok-dil/?lang=tr/de/fr/es/ru/ro/ar`.
- **Kanıt:** `denetim-ss/01-atlas/atolye-d.png`, `denetim-ss/04-iberica/es-ana-atolye-acik-390.png`, `denetim-ss/10-harbor/atolye-en-1280-ust.png`.
- **Ne yapılmalı (atölye ekibine öneri):** Blinker yazı tipi, kobalt renk ve logo; gömülü modda atölyenin kendi başlığı gizlensin; yabancı dillerde Türkçe unvan yerine "HijyenLab".
- **Destekleyen:** 10 firmanın hepsi. (Önem: AYRISMA, Konu 7.)

#### O7. Atölyede logo yükleme düğmesi ilk ekranda görünmüyor
- **Nerede:** `cok-dil`, 390 px'te yaklaşık 1.000–1.290. pikselde, 1280×800'de y≈1016; ilk ekranı örnek döngüsü kaplıyor.
- **Kanıt:** `denetim-ss/02-nordlicht/atelier-de-390-ilk.png`, `denetim-ss/08-bogazici/atolye-tr-m.png`.
- **Ne yapılmalı:** Yükleme düğmesi başlığın hemen altına alınsın (atölye ekibi).
- **Destekleyen:** Nordlicht, Boğaziçi; çapraz: Maison, Ibérica, Meridian, Harbor.

#### O8. Atölyeden "siteye dön" bağlantısı her dilde Türkçe ana sayfaya gidiyor
- **Nerede:** `cok-dil/site-return.js` (hedef `https://www.hijyenlab.com/#tasarim-atolyesi`).
- **Ne yapılmalı:** Dönüş adresi ve yazısı atölyenin diline göre seçilsin (atölye ekibi).
- **Destekleyen:** Maison; çapraz: Ibérica, Volga.

#### O9. Atölye metinlerinde dil ve yön hataları
- **Ne:** İtalyanca atölye "Lei" hitabı ve "Salvietta umidificata", site "voi" ve "salvietta rinfrescante" kullanıyor; EN/DE başlık doğal değil ("A wipe design from any logo image you have"), TR başlık "mendil tasarımı"; Arapçada şirket unvanının noktası başa kaçıyor ve geri oku yanlış yönde; telefonda en az sipariş metni 150 px'lik dar sütuna sıkışıyor; Rumencede "logo-ul" / "logoul" karışık.
- **Kanıt:** `denetim-ss/04-iberica/it-atolye-390.png`, `denetim-ss/07-levant/atolye-ar-m.png`, `denetim-ss/10-harbor/atolye-en-390-tam.png`.
- **Ne yapılmalı:** Atölye ekibine metin listesi olarak iletin.
- **Destekleyen:** Ibérica, Harbor, Levant, Meridian, Carpathia, Atlas; çapraz: Volga, Carpathia, Boğaziçi, Nordlicht.

#### O10. Atölye ağır yükleniyor
- **Ne:** 150 istek, 3,3 MB; `cok-dil/assets/bm12-blank.png` tek başına 1,3 MB; logo PNG 3334 px genişliğinde ama 150 px gösteriliyor.
- **Ne yapılmalı:** Büyük PNG WebP'ye çevrilsin, gerektiğinde yüklensin (atölye ekibi).
- **Destekleyen:** Nordlicht, Levant, Meridian, Boğaziçi; çapraz: Harbor, Atlas, Maison, Ibérica.

#### O11. "Oshibori" yazımı Rusça, Bulgarca ve Arapçada karışık; Google metinlerinde cümle içinde büyük harf
- **Ne:** Rusça sayfalarda 131–132 Latin, 15 Kiril yazım (ürün H1 "Oshibori с логотипом", blog "Что такое осибори?"). Bulgarcada "Oshibori", "осибори", "ошибори" üçü birden. Arapçada Latin "Oshibori" ile "أوشيبوري" karışık (H1 "Oshibori بشعاركم"). Ayrıca sayfa metinlerinde kurala uyulmuş ama Google açıklamaları, başlıklar, görsel alt metinleri ve paylaşım kartında cümle içinde büyük "Oshibori" var (tr "…ıslak mendil ve Oshibori.", es "…toallitas y Oshibori…", en "Plain Oshibori pack").
- **Kanıt:** `denetim-ss/05-volga/ru-home-d-part0.jpg`, `denetim-ss/07-levant/parca-ar-home-scrolled-full-01.png`, `denetim-ss/08-bogazici/ar-blog-oshibori-m.png`.
- **Ne yapılmalı:** Her dil için tek yazım seçin (öneri: ru "осибори", bg "ошибори", ar "أوشيبوري"; ilk geçişte parantez içinde "Oshibori"); büyük/küçük harf kuralını görünmeyen metinlere de uygulayın (Almanca hariç).
- **Destekleyen:** Volga, Meridian, Carpathia, Levant, Atlas, Maison, Boğaziçi, Ibérica, Harbor; çapraz: hepsi.

#### O12. Rusça, Bulgarca (ve Yunanca) bloglarda Kiril harfler yedek yazı tipiyle görünüyor
- **Ne:** Blog stilinde yazı tipi "Blinker, Helvetica, Arial"; Blinker'da Kiril harf yok, bu yüzden "Что такое oshibori?" başlığı iki ayrı yazı tipiyle görünüyor. Ürün sayfalarında sorun yok (orada önce Commissioner geliyor; kurul da doğruladı).
- **Nerede:** `sayfa/ru/blog/chto-takoe-oshibori/`, `sayfa/bg/blog/…`.
- **Kanıt:** `denetim-ss/05-volga/ru-blog-osh-d.png`, `bg-blog-min-m.png`.
- **Ne yapılmalı:** ru, bg, el blog sayfalarında yazı tipi sırası ürün sayfalarındaki gibi "Commissioner, Blinker, …" olsun. Teslim blog dosyaları temanın yazı tipini kullandığı için kurulumdan sonra da kontrol edin.
- **Destekleyen:** Volga; çapraz: Carpathia, Levant. (Meridian'ın ürün sayfaları için yazdığı benzer bulgu reddedildi: AYRISMA, Konu 12.)

#### O13. LinkedIn şirket sayfası yok
- **Ne:** Sitede ve şirket bilgisinde (sameAs) yalnız instagram.com/hijyenlab ve x.com/hijyenlab var; talimatta "LinkedIn şirket sayfası (açılınca)" notu var.
- **Ne yapılmalı:** LinkedIn şirket sayfası açılıp alt bilgiye, iletişim bölümüne ve sameAs'e eklensin.
- **Destekleyen:** 10 firmanın hepsi. (Önemi: AYRISMA, Konu 8.)

#### O14. Ürün şemasında fiyat/teklif alanı yok
- **Ne:** Ürün sayfalarındaki Product kaydında offers, review, aggregateRating yok; Search Console uyarı gösterir.
- **Nerede:** `yeni-sayfalar/*/hijyenlab-*-*.html`.
- **Ne yapılmalı:** Gerçek olmayan fiyat yazılmasın. Ya Product kaydı kaldırılsın ya da uyarı bilerek kabul edilsin (AYRISMA, Konu 9).
- **Destekleyen:** Atlas, Nordlicht, Volga, Harbor; çapraz: Maison, Ibérica, Carpathia.

#### O15. Ana görseldeki seçili olmayan sekmeler zor okunuyor
- **Ne:** "Kafe ve restoranlarda", "Resmî kurumlarda" yazıları %42 saydam beyaz, mavi zeminde kontrast yaklaşık 2,3–3,2:1.
- **Kanıt:** `denetim-ss/01-atlas/ana-sayfa-d.png`, `denetim-ss/03-maison/ana-sayfa_fr-d-ilk.png`.
- **Ne yapılmalı:** Saydamlık en az %75; seçili sekme alt çizgiyle ayrılsın.
- **Destekleyen:** Atlas, Maison, Harbor; çapraz: Nordlicht, Ibérica, Atlas.

#### O16. "Hemen Ara" düğmesi ve WhatsApp şeridinde renk kontrastı düşük
- **Ne:** Türkçe üst menüdeki yeşil "Hemen Ara": beyaz yazı #1fbf5b üzerinde 2,42:1; alt şerit WhatsApp 4,31:1.
- **Ne yapılmalı:** Yeşili biraz koyulaştırın ya da yazıyı koyu yapın.
- **Destekleyen:** Meridian; çapraz: Harbor, Atlas.

#### O17. Kullanılmış havlunun da geri dönüştürülebildiği iddiası
- **Ne:** "Ambalajı da içindeki havlu da geri dönüştürülebilir" (tr, de "Sowohl die Verpackung als auch das Tuch darin sind recycelbar", fr, it, en).
- **Ne yapılmalı:** Cümle yalnız ambalaj için kurulsun (ör. "Tek malzemeli OPP ambalaj, geri dönüştürülebilir").
- **Destekleyen:** Nordlicht, Maison; çapraz: Maison, Ibérica, Volga.

#### O18. Menüde ürün sayfaları, Blog ve öne çıkan teklif düğmesi yok
- **Ne:** Üst menü yalnız ana sayfa çapaları (Ürünler, Referanslar, Sertifikalar, İletişim); telefon menüsünde de blog ve ürün sayfaları yok; masaüstünde dolu renkli "Fiyat alın" düğmesi yok.
- **Kanıt:** `denetim-ss/01-atlas/ana-sayfa-d.png`, `denetim-ss/04-iberica/es-menu-390.png`, `denetim-ss/10-harbor/ana-en-1280-ust.png`.
- **Ne yapılmalı:** "Ürünler" altında 6 ürün sayfası, ayrı "Blog" bağlantısı, sağ üstte "Fiyat alın / Numune" düğmesi. WordPress'te bu menüyü tema gösterecek; talimata bu adım eklenmeli.
- **Destekleyen:** Atlas, Harbor, Ibérica; çapraz: Nordlicht, Maison, Atlas.

#### O19. Şirket bilgisi (şema) bütün dillerde Türkçe; iki dosya çakışıyor
- **Ne:** `hijyenlab-baslik-kodu.html`'deki açıklama "İstanbul merkezli logolu rulo ıslak havlu…", katalog adı "Ürünler", ürün adları Türkçe — 11 dilde aynı. `hijyenlab-google-sema.html` dosyasında logo adresi yarım; ikisi birden kurulursa çelişen iki kayıt olur ve `EK_AYRINTILI_TALIMAT.txt` madde 25 hâlâ kurulmasını söylüyor.
- **Ne yapılmalı:** Açıklama ve ürün adları dil değişkenine göre verilsin; yalnız başlık kodu kullanılsın, diğer dosya ve talimat maddesi kaldırılsın.
- **Destekleyen:** Ibérica, Levant, Harbor, Carpathia; çapraz: Volga, Carpathia, Levant, Boğaziçi, Meridian.

#### O20. Türkçe ana sayfa başlığı için iki farklı talimat var
- **Ne:** `EK_AYRINTILI_TALIMAT.txt` 14a (215. satır) "Rulo Islak Havlu, Sıcak ve Soğuk Havlu · Logolu | HijyenLab" derken `hijyenlab-seo-basliklar.txt` ve başlık kodu "Logolu Islak Mendil ve Rulo Islak Havlu Üreticisi | HijyenLab" diyor.
- **Ne yapılmalı:** Tek başlık seçilip diğer dosya güncellensin (60 karakterin altında; şu anki 61 karakter).
- **Destekleyen:** Harbor; çapraz: Atlas, Nordlicht; Meridian ve Harbor 61 karakteri ayrıca buldu.

#### O21. Ana sayfa yavaş açılıyor (Google Fonts bekletiyor, CSS gömülü)
- **Ne:** Ana sayfa telefonda LCP 3,0–3,3 sn (ürün sayfası 1,7–1,8 sn). Google Fonts sayfayı yaklaşık 0,75–0,84 sn bekletiyor; HTML'in ~100 KB'ı gömülü stil, logo base64 PNG. Görseller gösterildiğinden 2–6 kat büyük (ör. 800 px görsel 156 px'te).
- **Ne yapılmalı:** Yazı tipini siteden yükleme adımı talimatta zorunlu olsun ve önceden yüklensin; kart görselleri için 400 px sürüm + srcset; ileride stil kodu tek CSS dosyasına, logo SVG'ye. Asıl ölçüm WordPress kurulumundan sonra yapılmalı.
- **Destekleyen:** Atlas, Nordlicht, Ibérica, Boğaziçi, Maison, Carpathia, Harbor, Meridian, Levant; çapraz: hepsi kısmen (bkz. AYRISMA, Konu 10).

#### O22. Arapça ve İspanyolca/İtalyanca sayfalarda çok küçük yazılar
- **Ne:** "الأكثر طلبًا" / "El más solicitado" rozeti 10,5 px, sertifika alt yazıları 11,5 px. Arapça harfler bu boyutta telefonda zor okunuyor.
- **Ne yapılmalı:** En küçük yazı 13 px (Arapçada 13–14 px).
- **Destekleyen:** Ibérica, Levant; çapraz: Volga, Carpathia, Boğaziçi, Meridian.

#### O23. Ürün sayfalarının üst görseli yalnız paket çizimi; gerçek kullanım fotoğrafı az
- **Ne:** Rulo, katlı ve mendil sayfalarında üst görsel beyaz/açık zeminde tek paket çizimi; Oshibori sayfasında gerçek sahne fotoğrafı var. Ana sayfada kartlar, numune kutusu ve baskısız bölüm tamamen 3D çizim; telefonda paket görselleri ~60 px'e kadar küçülüyor.
- **Kanıt:** `denetim-ss/01-atlas/sayfa_en_roll-wet-towels-d.png`, `denetim-ss/04-iberica/es-urunler-390.png`, `denetim-ss/03-maison/ana-sayfa_fr-d-tam.png`.
- **Ne yapılmalı:** Üst görselde ana sayfadaki otel ve restoran sahne fotoğrafları kullanılsın; telefonda ürün kartı görselleri büyütülsün; zamanla gerçek masa/lobi fotoğrafları çekilsin.
- **Destekleyen:** Atlas, Maison, Ibérica; çapraz: Nordlicht, Maison, Volga, Carpathia.

#### O24. Fabrikayı anlatan bir sayfa ve sayısal kanıt yok
- **Ne:** Menüde/alt bilgide "Hakkımızda / Fabrikamız" yok; "kendi tesisimizde üretim" sözü fotoğraf ya da rakamla (kuruluş yılı, kapasite, işletme sayısı) desteklenmiyor; numune başlığındaki "Türkiye'nin en iyi ıslak havlusu" kanıtsız.
- **Ne yapılmalı:** Kısa bir "Fabrikamız" sayfası; ana sayfaya 2–3 gerçek sayı; numune başlığı referansa dayalı ifadeyle (EN'deki "trusted by top hotels" gibi).
- **Destekleyen:** Atlas, Boğaziçi; çapraz: Nordlicht, Maison, Meridian, Harbor.

#### O25. Telefon alanında ülke kodu örneği yok; form "sizi arayalım" diyor ama WhatsApp açılıyor
- **Ne:** Yabancı dillerde telefon alanı boş; testte "0151 2345678", "0722 123 456" ülke kodu olmadan WhatsApp mesajına geçti. Form başlığı "sizi arayalım" diyor, gönderince WhatsApp açılıyor.
- **Kanıt:** `denetim-ss/02-nordlicht/form-de-gonderildi-390.png`, `denetim-ss/06-carpathia/form-ro-gonderildi-tel.png`.
- **Ne yapılmalı:** Alan sayısı aynı kalsın; yalnız alanın içine soluk örnek (+49 …, +40 …, +971 …) ve düğme/başlık metni "WhatsApp ile gönder / size WhatsApp veya telefonla dönelim".
- **Destekleyen:** Nordlicht, Maison, Carpathia, Meridian, Harbor, Ibérica; çapraz: Maison, Levant, Atlas, Nordlicht.

#### O26. Bulgarcada birimler Latin harfle
- **Ne:** Bulgarca sayfalarda "cm" ~190–239 kez, "g/m²" ~54–69 kez; Rusçada doğru ("см", "г/м²").
- **Ne yapılmalı:** Bulgarcada "см", "г/м²".
- **Destekleyen:** Volga; çapraz: Carpathia, Levant.

#### O27. Arapça blog tarih satırı karışık okunuyor
- **Ne:** "فريق الإنتاج في HijyenLab · 6 ديسمبر 2026" satırı ekranda "…في 6 · HijyenLab ديسمبر 2026" diye görünüyor; 21 yazının ortak şablonu.
- **Kanıt:** `denetim-ss/07-levant/z-ar-blog-tarih-satiri.png`, `denetim-ss/m09-ar-blog-tarih-m.png`.
- **Ne yapılmalı:** Yazar adı ve tarih ayrı `<bdi>` içine alınsın.
- **Destekleyen:** Levant; çapraz: Boğaziçi, Meridian.

#### O28. Yerel arama: Google Haritalar / İşletme Profili bağlantısı yok
- **Ne:** Adres düz metin; sayfada harita bağlantısı yok, şemada hasMap yok.
- **Ne yapılmalı:** Google İşletme Profili iletişim alanına "Haritada görün" bağlantısı olarak ve sameAs'e eklensin.
- **Destekleyen:** Boğaziçi; çapraz: Meridian, Harbor, Boğaziçi (Carpathia incelemesinde).

#### O29. Gizlilik penceresi ana sayfaya 10–12 fazladan ikinci düzey başlık ekliyor
- **Ne/Nerede:** EN ve RO ana sayfa başlık listesinde "1. Data controller … 10." gibi H2'ler.
- **Ne yapılmalı:** Bu başlıklar H3 ya da kalın paragraf olsun.
- **Destekleyen:** Carpathia, Harbor; çapraz: Levant, Atlas, Nordlicht.

#### O30. Yunanca "tekrar sipariş" bağlantısı "yeni sipariş" diye çevrilmiş
- **Nerede:** `ana-sayfa/el` — "Νέα παραγγελία →".
- **Ne yapılmalı:** "Επανάληψη παραγγελίας →".
- **Destekleyen:** Carpathia; çapraz: Levant, Boğaziçi.

> Not: O26, O27, O30 tek firmanın bulup çapraz denetimde onaylanan dil düzeltmeleridir; işi küçük olduğu için orta grupta tutuldu.

### DÜŞÜK (kısa liste)

| # | Bulgu | Nerede / kanıt | Ne yapılmalı | Destekleyen |
|---|---|---|---|---|
| D1 | Pantone yıl etiketleri soluk (#8a949e, 3,08:1) | Ana sayfa "Yılın renkleri", 11 dil | Rengi #5f6b76 ya da daha koyu | 10 firmanın hepsi |
| D2 | Dokunma alanları küçük ("Ürün sayfası →" 19 px, onay kutusu 18 px, blog yolu 16 px) | Ana sayfa kartları, form, blog | En az 24 px | Atlas, Nordlicht, Maison, Boğaziçi, Levant |
| D3 | "İçeriğe atla" bağlantısı ve `<main>` bölgesi yok | Ana sayfa, bloglar | Eklensin; tema sağlıyorsa kurulumdan sonra doğrulansın | Atlas, Nordlicht, Volga, Meridian, Carpathia |
| D4 | Otomatik heceleme başlık, düğme ve tablo kelimelerini bölüyor ("ro-llo", "влаж-ные", "preven-tivo") | es, it, fr, ru sayfaları | Başlık/düğme/tabloda heceleme kapatılsın | Maison, Ibérica, Volga |
| D5 | "Yukarı çık" düğmesi kart bağlantılarının üstüne biniyor (RTL'de sağda) | Telefon, fr/el/en/de/ar | Şerit görünürken gizlensin; Arapçada sol alta | Maison, Carpathia, Harbor, Levant |
| D6 | Dil öneri şeridi + çerez paneli ilk ekranı kaplıyor (yalnız tarayıcı dili farklı olanda) | `denetim-ss/01-atlas/ana-sayfa-m.png`, `denetim-ss/08-bogazici/tr-ana-m.png` | Şerit çerez seçiminden sonra; sayfanın dili tarayıcı dilleri arasında varsa hiç gösterilmesin | Atlas, Boğaziçi, Volga, Ibérica, Levant, Harbor |
| D7 | Blog görselleri tekrar ediyor (21 kartta 13 görsel); 05 ve 09 numaralı yazılarda 11 dilde hiç görsel yok | Blog listeleri | Her yazıya kendi kapak görseli; önce 05 ve 09 | Atlas, Maison, Boğaziçi, Harbor, Meridian |
| D8 | Blog listesi masaüstünde dar, kart oranları farklı; başlık yalnız "Blog" | `denetim-ss/01-atlas/sayfa_en_blog-d.png` | 3 sütun, sabit görsel oranı, başlığa anahtar kelime | Atlas, Harbor |
| D9 | Tablette (768–820 px) hero düzeni dağınık; "Tekrar sipariş" satırı başlığa yapışık | tr, el, ar, fr | Bu aralıkta satır düğmenin altına, metin tam genişlik | Atlas, Carpathia, Levant, Harbor, Boğaziçi |
| D10 | Ölçü kutuları telefonda 3+1 kırılıyor; tıklanmadığı halde düğme gibi görünüyor | Rulo ürün sayfaları | 2×2 düzen; ya tıklanabilir yapılsın ya düz etiket görünümü | Atlas, Meridian |
| D11 | Ürün sayfalarında emoji ikonlar (✋ 🛵 🍽) | es, fr ürün sayfaları | Tek çizgi stilinde SVG ikon | Atlas, Maison |
| D12 | Meta açıklama/başlık uzunlukları ve marka eki tutarsız (TR 166/162, BG 161, FR 163 karakter; FR başlık 63) | `sayfalar.json` | Açıklama 155, başlık 60 karakter altı | Atlas, Boğaziçi, Ibérica, Volga, Meridian, Harbor |
| D13 | Referans paketlerinin 16'sında aynı alt metin, marka adı yok | Ana sayfa referans kaydırıcısı | Alt metne marka adı | Volga (çapraz: kabul) |
| D14 | Tekrarlanan bağlantı adları ("Ürün sayfası →" ×5), Oshibori kaydırma alanının adı yok, blog kart alt metni başlıkla aynı | Ana sayfa, blog listesi | Bağlantı adına ürün adı; alana ad; kart görsel metni boş | Meridian (çapraz: Harbor, Atlas) |
| D15 | Form uyarıları tarayıcı dilinde çıkıyor | Ana sayfa formu | Sayfa dilinde uyarı | Levant (çapraz: kabul) |
| D16 | Çerez paneli açıkken alt bilginin altında ~290 px boşluk | `denetim-ss/09-meridian/tr-ana-mobil-en-alt.png` | Boşluk şerit yüksekliğine indirilsin | Meridian (çapraz: kabul) |
| D17 | Küçük metin düzeltmeleri: DE "Tuchwärmer/Handtuchwärmer", ES "Higiénico", EN kart "Custom printed", `llms.txt` "80°C" (site "70–80°C"), Arapça unvan noktası, fr "fruits de <a>mer</a>" bağlantısı | İlgili sayfalar | Tek tek düzeltilsin | Nordlicht, Atlas, Harbor, Carpathia, Levant, Maison |
| D18 | IT blog tablosu telefonda kesik, BG sekme satırı kaydırılabilir belli değil | `denetim-ss/04-iberica/it-blog-tablo-390.png`, `denetim-ss/05-volga/bg-home-m-part0.jpg` | Kaydırma gölgesi/ipucu | Ibérica, Volga |

---

## 4. Yol haritası

### Hemen yapılacaklar (WordPress kurulumundan önce, 1–3 gün)
1. **Arapça ana sayfa ölçülerini düzeltin** (K1) — `<bdi dir="ltr">` ile, teslim dosyasında.
2. **Fransızca rulo sayfasındaki etiket hatasını düzeltin** (K2) — `yeni-sayfalar/fr/hijyenlab-rulo-fr.html` 11. satır.
3. **Özel koku en az siparişine karar verin ve 11 dilde aynı yazın** (K3) — TR'de 20.000/10.000 dahil.
4. **"Dilediğiniz kadar saklayın" cümlesini 9 dilde süreli hâle getirin** (Y7).
5. **Ürün sayfası WhatsApp mesajlarına ürün adını ekleyin** (Y1) ve **bloglara alt şerit + WhatsApp bağlantısı** koyun (Y2).
6. **360 px alt şerit metinlerini kısaltın** (Y5) ve **"70–80 °C" bölünmesini** engelleyin (O1).
7. **GA4 talimatını güncelleyin**: hl_form, hl_telefon, hl_eposta, hl_atolye önemli etkinlik; yazılı teklif ayrı olay; ürün sayfası numunesi hl_numune (Y3).
8. **Şema dosyası çakışmasını ve iki farklı TR başlık talimatını giderin** (O19, O20).

### Kısa vadede (kurulum sırasında ve ilk 2–4 hafta)
1. Kurulumdan sonraki ilk hafta: her dilde başlık, canonical, hreflang ve dil seçici kontrolü (Y4).
2. 6 ürün için 1200×630 paylaşım görseli, bloglar için şablon kart; ardından ar, ru, bg, el, de, fr, es ana sayfa kartları (Y6, O4).
3. Menüye ürün sayfaları, Blog ve "Fiyat alın" düğmesi (O18).
4. Oshibori yazımını ru/bg/ar'da tekleştirin; Google metinlerindeki büyük harfleri düzeltin (O11); Bulgarca birimler (O26); Kiril blog yazı tipi (O12).
5. Yabancı dillerde güven cümlesi ve teslim satırı (O5); geri dönüşüm cümlesi (O17).
6. Kontrast ve küçük yazı düzeltmeleri (O15, O16, O22, D1), numune rozeti ve baskısız ürün başlıkları (O2, O3).
7. Atölye ekibine tek liste halinde: görsel kimlik, yükleme düğmesi, dönüş bağlantısı, metinler, ağır PNG, ölçüm olayları (O6–O10, Y3).
8. Telefon alanına ülke kodu örneği ve form metni (O25); Arapça blog tarih satırı (O27); Yunanca "tekrar sipariş" (O30).
9. Yazı tipini siteden yükleme ve görsel küçültme; kurulumdan sonra hız ölçümü (O21).
10. LinkedIn şirket sayfası ve Google İşletme Profili bağlantısı (O13, O28).

### İsteğe bağlı (iyileştirmeler)
- "Fabrikamız" sayfası ve sayısal kanıt (O24); ürün sayfalarında sahne fotoğrafı, zamanla gerçek kullanım fotoğraf serisi (O23).
- Product şeması kararı (O14).
- Blog: her yazıya kendi kapak görseli, 3 sütunlu liste, konu başlıkları, yazılara paylaşma bağlantısı, yeni yazıları zamana yayarak yayınlama (D7, D8).
- Tablet düzeni, emoji ikonlar, ölçü kutuları, yukarı çık düğmesi, heceleme, dokunma alanları, "içeriğe atla" (D2–D11).
- AYRISMA-RAPORU'ndaki karar sorularına göre: Telegram/Viber, Yandex, ülkeye göre teslim süresi, fiyat göstergesi, sertifika belgeleri.

---

## 5. Güçlü yönler (firmaların ortak tespiti)

- **Hız ve teknik temizlik:** Ürün ve blog sayfaları telefonda Lighthouse 92–99; sayfa kayması neredeyse sıfır. 321 sayfada kırık iç bağlantı, kırık görsel ya da tarayıcı hatası yok. Ürün sayfası yalnız ~50 KB.
- **Çok dilli kalite:** 11 dilin çevirisi doğal; yabancı dillerde Türkçe kelime kalmamış. Her dilin kendi noktalaması (Fransızca bölünmez boşluk, Rumence „…”, Yunanca ";" soru işareti, Rusça « ») doğru; hitap biçimi tutarlı (Almanca Sie, İspanyolca usted, İtalyanca voi).
- **Pazara göre seçilmiş görseller:** Açılış görseli dile göre değişiyor (DE Alp oteli, FR Paris, IT Venedik, AR Körfez, RO Romanya, EL Ege); paket görselleri o dilde yazılı.
- **İhracat şeffaflığı:** Palet ve koli adetleri, EXW/FCA/FOB/CIF/DAP teslim şekilleri, Euro palet ölçüsü, üretim süresi açıkça yazıyor — rakiplerin çoğunda olmayan bir güven unsuru.
- **Sade ve çalışan form:** Ad + telefon girilince WhatsApp ziyaretçinin dilinde hazır mesajla açılıyor; boş gönderimde uyarı, robotlara karşı gizli tuzak alanı var.
- **Güven öğeleri:** Uluslararası otel zincirlerinin logolu paketleri, ISO/GMP/IFRA/MSDS rozetleri, "2 saatte tasarım, onayınız olmadan baskı yok" sözü.
- **Ölçüm altyapısı:** WhatsApp, numune, form, telefon, e-posta, atölye ve dil seçimi ayrı ayrı ölçülüyor; ziyaretçi izin vermeden Google etiketi yüklenmiyor (Consent Mode v2).
- **Erişilebilirlik ve RTL:** Otomatik taramada ürün ve blog sayfalarında ihlal yok; her sayfada tek ana başlık; Arapça sayfalarda sağdan sola düzen doğru; kayan bölümlerde durdurma düğmesi var.
- **İçerik:** Her dilde 21 blog yazısı; yerel yemek kültürüne uyarlanmış konular (Yunanca balık tavernaları, İspanyolca marisquerías); SSS ve yapılandırılmış veri (FAQPage, BlogPosting) hazır.
