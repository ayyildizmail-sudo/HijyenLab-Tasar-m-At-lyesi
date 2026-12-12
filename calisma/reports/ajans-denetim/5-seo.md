# Ajans denetimi 5: SEO ve uluslararası (çok dilli) SEO

Tarih: 12.12.2026 · Moderatör: SEO masası · 10 firmanın SEO uzmanları

**Ne incelendi (canlı plan):**
- Kurulum eklentisi `hijyenlab-kurulum.zip`. İçindeki `sayfalar.json` dosyası 319 sayfa tanımlıyor: 11 ana sayfa, 66 ürün sayfası, 11 blog sayfası ve 231 yazı.
- Eklentinin PHP kodu, başlık kodu ve llms.txt.
- WEBMASTER_TALIMATI.txt, hijyenlab-seo-basliklar.txt ve MENU_LISTESI.txt.
- Ön kontrol için önizleme kopyasındaki atölye dosyaları (`cok-dil/`).
- Önizlemeye özgü olanlar (github.io, noindex, kabuk menü) sorun sayılmadı.

**Yöntem:**
- 319 sayfanın tamamı betikle tarandı: başlık, açıklama, adres, JSON-LD, H1, görsel alt metni, iç bağlantılar ve dil bazında anahtar kelime sayımı.
- Çıktılar: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-seo/` (baslik-aciklama-tablosu.csv, anahtar-kelime-sayimlari.txt, meta-analiz-cikti.txt, ic-baglanti-cikti.txt).

**İşaretler:**
- "Doğrulandı": dosyada kendimiz gördük.
- "Şüphe": canlı WordPress'te ancak kurulumdan sonra görülebilir; tahminimizdir.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Teknik temel sağlam ve tutarlı.** (doğrulandı)
   - 319 başlığın ve 319 açıklamanın hepsi farklı. Boş olan yok, 60/160 karakter sınırını aşan yok.
   - 319 sayfanın hepsinde tek H1 var.
   - 0 kırık iç bağlantı ve 0 geçersiz JSON-LD.
   - hreflang + x-default (İngilizce) ve canonical eklentiyle kuruluyor. Kontrol adımı başlık ile canonical'ı sayfa sayfa doğruluyor.
   - Bu, 100 bin dolarlık bir proje için iyi bir temel.
2. **Türkçede en çok aranan ticari kelime sitede hiç yok.** (doğrulandı)
   - "baskılı ıslak mendil": 319 sayfanın hiçbirinin metninde, başlığında ya da açıklamasında yok. 1 Aralık SEO raporunda "yüksek hacim" diye işaretlenmişti.
   - "toptan" 0 kez geçiyor. "üretici" yalnız ana sayfa başlığında ve H1'de var.
   - İngilizcede "wholesale", "bulk", "manufacturer" (metinde 1 kez) ve "private label" yok, ya da neredeyse yok. Almanca, İspanyolca, İtalyanca ve Rusçada "toptan" karşılıkları (Großhandel, mayorista, ingrosso, оптом) 0.
3. **Her dil, alıcının gerçekte aradığı kelimeyi kaçırıyor.** (doğrulandı)
   - Fransızca: restoranlardaki limonlu paket havlunun yerel adı **"rince-doigts"**, 0 kez geçiyor.
   - İspanyolca: "toallitas refrescantes" 0.
   - İngilizce: "refresher towel", "lemon wipes", "moist towelette" 0.
   - Arapça: "مناديل معطرة" (kokulu mendil) 0.
   - Bu kelimeler eklenmeden yabancı dillerde trafik zayıf kalır.
4. **Isıtıcı sayfasının adresi beş dilde "banyo havlupanı" anlamına geliyor.** (doğrulandı)
   - Adresler: `/en/towel-warmer/`, `/ar/towel-warmer/`, `/de/handtuchwaermer/`, `/fr/chauffe-serviettes/` ve `/it/scaldasalviette/`. Arayan kişi banyo radyatörü bulmayı bekler.
   - Başlıklar ve H1'ler doğru: "Hot Towel Warmer", "Heißtuchwärmer". Sorun yalnız adreslerde. Almanca blog yazısının adresinde de aynı kelime var.
   - Adres yayından önce değişirse yönlendirme gerekmez, sonra değişirse 301 gerekir.
5. **Yerel SEO ve güven sinyalleri eksik.**
   - Google İşletme Profili yok; talimatta "açılınca" diye ertelenmiş (doğrulandı).
   - Kurum şeması bütün gün açık (7/24) diyor. Profil açılınca gerçek saatlerle çelişebilir (şüphe).
   - `x.com/hijyenlab` adresi şema, llms.txt, Yoast ve 22 sayfada geçiyor. Hesabın gerçekten şirkete ait ve kullanılıyor olduğu teyit edilmeli (şüphe).
   - Yazılarda yazar olarak "HijyenLab üretim ekibi" görünüyor. Şemada yazar kurum. Hakkımızda ya da tesis sayfası yok.

---

## 2. Ortak görüşler (10 uzmanın çoğu katılıyor)

### 2.1 Başlık ve açıklamalar
- **Nerede:** `sayfalar.json` (319 satır) ve `hijyenlab-seo-basliklar.txt`.
- **Durum (doğrulandı):**
  - Başlıklar 43–60, açıklamalar 108–155 karakter.
  - Yaklaşık piksel ölçüsüyle hiçbir başlık 580 px'i aşmıyor.
  - 47 başlıkta "| HijyenLab" yok; Türkçede 11'i. Google marka adını kendisi eklediği için sorun değil.
- **Sorun 1: aynı kelimede ana sayfa ile ürün sayfası yarışıyor.**
  - TR ana sayfa "Logolu Islak Mendil, Rulo Islak Havlu Üreticisi", ürün sayfası "Logolu Islak Mendil · Restoran ve Paket Servis İçin".
  - EN ana sayfa "Custom Printed Wet Wipes & …", ürün sayfası "Custom Printed Wet Wipes for Restaurants".
  - DE ana sayfa "Erfrischungstücher mit Logo – Hersteller", ürün sayfası "Erfrischungstücher & Feuchttücher mit Logo".
- **Sorun 2: Oshibori yazımı.** Kural "cümle ortasında küçük harf". Sonnet bunu bulmuştu ve hâlâ yaklaşık 20 yerde duruyor:
  - TR ısıtıcı açıklaması: "…ıslak havlu ve Oshiboriyi…".
  - FR başlık: "Serviettes Oshibori personnalisées".
  - ES, FR, IT, RO, EL ve BG blog başlıkları: "¿Qué es el Oshibori?", "Qu'est-ce que l'Oshibori…".
  - 9 dildeki blog sayfası başlıkları: "Blog · … Oshibori …".
  - RU açıklamalar: "(Oshibori)".
- **Öneri:**
  - Ana sayfa "üretici / manufacturer / Hersteller" gibi marka düzeyindeki aramayı hedeflesin. Tek ürün kelimesi ürün sayfasında kalsın.
  - TR `/logolu-islak-mendil/` başlığı "Logolu ve Baskılı Islak Mendil · Restoran ve Paket Servis" olsun.
  - Oshibori yazımı kurala göre düzeltilsin.
- **Öncelik:** Oshibori yazımı yayın öncesi; kelime yarışması yayından sonraki 30 gün.
- **İş:** küçük.

### 2.2 Adresler (slug'lar)
- **Nerede:** `sayfalar.json` ve MENU_LISTESI.txt.
- **Durum (doğrulandı):**
  - Her dilin adresi kendi dilinde ya da Latin harfli yazımında: Rusça, Yunanca ve Bulgarca Latin harflerle yazılmış. 319 adresin hepsi farklı.
  - Arapça adresler İngilizce (`/ar/roll-wet-towels/`). Kabul edilebilir: Arapça adres tarayıcıda %-kodlu görünür ve paylaşımda bozulur.
- **Sorun:**
  - Isıtıcı adresi banyo havlupanı anlamına geliyor (bkz. bulgu 4). Adresler: `towel-warmer`, `handtuchwaermer`, `chauffe-serviettes`, `scaldasalviette`, ve `/de/blog/handtuchwaermer-benutzen-und-reinigen/`.
  - Küçük tutarsızlıklar: EN menüde "Rolled" yazıyor, adreste "roll-". DE adres `feuchte-rolltuecher`, başlıkta "Gerollte Feuchttücher" yazıyor.
- **Öneri:** Yeni adresler:
  - EN: `hot-towel-warmer`
  - DE: `heisstuchwaermer`
  - FR: `rechauffeur-serviettes-chaudes`
  - IT: `scalda-salviette-calde`
  - AR: `hot-towel-warmer`
  - Menü listesi ve sayfa içi bağlantılar da aynı anda güncellenmeli.
- **Öncelik:** Yayın öncesi en ucuz yol bu. Yetişmezse yayından sonraki 30 gün içinde 301 yönlendirmesiyle yapılabilir.
- **İş:** orta. Paket yeniden üretilir.

### 2.3 hreflang, x-default ve canonical
- **Nerede:** eklenti (`wpml_hreflangs` filtresi, `hlk_canonical_temizle`, `hlk_kontrol`) ve seo-basliklar.txt.
- **Durum (doğrulandı):**
  - Plan doğru: dizin yapısı (`/en/`), Türkçe kökte, her sayfanın 11 dildeki karşılığı WPML'de aynı çeviri grubuna bağlanıyor.
  - x-default sayfanın İngilizcesine gidiyor.
  - Yabancı ana sayfalardaki yanlış canonical siliniyor.
  - Dil öneri şeridi otomatik yönlendirme yapmıyor; Google'ın tarama kuralına uygun.
- **Sorun:** Kontrol adımı başlığı ve canonical'ı doğruluyor. Şunlara ise bakmıyor:
  - hreflang satır sayısı (11 dil + x-default = 12 satır)
  - sayfada noindex olup olmadığı
  - WordPress'teki "Arama motorlarının bu siteyi dizine eklemesini engelle" kutusu
  - Deneme sitesinden canlıya kopyalama yapılırsa bu kutu işaretli gelebilir (şüphe).
- **Öneri:** Yayın günü kontrol listesine (bölüm 6) üç elle kontrol eklensin. İleride eklentinin kontrol adımına da konabilir.
- **Öncelik:** yayın öncesi.
- **İş:** küçük.

### 2.4 Yapılandırılmış veri (JSON-LD)

**Durum (doğrulandı):**

| Sayfa türü | Şema | Adet |
|---|---|---|
| Ana sayfa | FAQPage | 11 |
| Ürün | Product + FAQPage | 55 |
| Sıcak/soğuk servis | Service + FAQPage | 11 |
| Blog sayfası | Blog | 11 |
| Yazı | BlogPosting + FAQPage | 231 |

- Kurum (Organization) ve ana sayfadaki WebSite şeması başlık kodunda JavaScript ile ekleniyor.
- Hepsi geçerli JSON.

**Sorunlar:**
1. **Kurum iki kez tanımlanıyor (şüphe, kurulumdan sonra görülür).**
   - Eklenti Yoast'ta "Kuruluş = HijyenLab" ayarını açıyor. Yoast kendi kurumunu (`/#organization`) ve WebSite'ını basar.
   - Başlık kodu da `/#kurum` adıyla ikinci bir kurum ve ana sayfada ikinci bir WebSite ekliyor.
   - Google iki ayrı şirket görebilir.
2. **Kurum yalnızca JavaScript ile basılıyor.** Google bunu okur. Bing, Yandex ve yapay zekâ tarayıcılarının çoğu JavaScript çalıştırmaz.
3. **BlogPosting'in yazarı yalnız bir referans** (`author: {"@id": "/#kurum"}`). Kurum JavaScript ile geldiği için bazı araçlar yazarı "eksik" görebilir. 231 yazının hepsinde tarih `2026-12-06`; WordPress'teki yayın tarihi kurulum günü olacak.
4. **BreadcrumbList paketin kendi şemasında yok.**
   - Sayfada görünen bir "Ana sayfa › Blog › …" kırıntı yolu var.
   - Yoast bu şemayı kendisi eklediği için büyük olasılıkla sorun yok (şüphe; yayın günü Rich Results Test ile bakılmalı).
5. **Ürün şemasında offers, review ve aggregateRating yok.**
   - Karar alınmış: fiyat yabancı dillerde yok, Türkçede de ürün sayfasında yok, atölyede.
   - Beklenti düzeltilmeli: Talimat bunu "uyarı" diye anlatıyor. Search Console'un "Ürün snippet'leri" raporunda bu durum **"geçersiz öğe"** diye görünür.
   - Sıralamaya zararı yok. Webmaster boşuna alarm vermesin diye talimattaki cümle düzeltilmeli.
6. **SSS şeması her sayfada var.** Google 2023'ten beri SSS zengin sonucunu ticari sitelerde göstermiyor. Zararı yok, ama arama sonucunda görsel kazanç beklenmemeli.

**Öneri:**
- Yoast'ın kurumuyla tek kurum kullanılsın: başlık kodundaki `@id` Yoast'ınkine eşitlensin ve WebSite'ı Yoast'a bırakılsın. Ya da Yoast'ın kurum şeması kapatılsın.
- Yazar alanı açık yazılsın: `{"@type":"Organization","name":"HijyenLab","url":…}`.
- Yazıların tarihi kurulum günüyle eşitlensin.

**Öncelik ve iş:** Kurum tekilleştirme yayından sonraki 30 gün, orta. Talimat cümlesi yayın öncesi, küçük.

### 2.5 İç bağlantılar ve menü
- **Durum (doğrulandı):** Bağlantı yapısı iyi kurulmuş:
  - Her ana sayfadan 6 ürüne, bloga ve 1 yazıya bağlantı var.
  - Her ürün sayfasından 3–5 ürüne ve 3 yazıya bağlantı var.
  - Her yazıdan en az 4, ortalama 5,4 iç bağlantı var. Yetim sayfa yok.
  - Diller arasında yanlışlıkla bağlantı yok. Tek istisna, dil öneri şeridindeki bilinçli "Türkçe" bağlantısı.
  - MENU_LISTESI.txt'teki bütün adresler pakette var.
- **Sorun:**
  - Menüde "Ürünler" üst öğesi `/#urunler` ya da `#` adresine gidiyor. `#` seçilirse tarayıcı bu öğeden hiçbir yere gidemez.
  - Talimatta 11 dilde menüyü elle kurmak var (yaklaşık 15 dakika, 88 öğe). Hata yapma riski yüksek.
- **Öneri:**
  - Üst öğe için `/#urunler` seçeneği zorunlu olsun.
  - Yayın günü her dilde menü bağlantıları bir kez taransın (bölüm 6).
- **Öncelik:** yayın öncesi.
- **İş:** küçük.

### 2.6 Blog: konuların her pazardaki arama niyetine uyumu
- **Durum (doğrulandı):**
  - 21 yazının 11 dilde birebir çevirisi var. Yazılar TR'de 400–860, diğer dillerde 470–1.265 kelime arası (menü metni dahil).
  - Konular B2B niyetine uygun: ölçü, en az sipariş, logo dosyası, aylık ihtiyaç hesabı, ısıtıcı kullanımı.
- **Sorun: konular Türkiye pazarından çevrilmiş, pazarın kendi sorusundan yola çıkılmamış.**
  - "Kolonyalı mendil mi?" yazısı Türkiye'ye özgü. FR, ES, IT, EL ve BG'de "eau de Cologne" araması neredeyse yok.
  - Yurt dışı alıcının ilk sorusunu yanıtlayan yazı yok:
    - "Türkiye'den ithalat: gümrük, GTİP/HS kodu, Incoterms, palet"
    - Bu kelimelerin sayısı EN, DE, AR ve RU'da 0.
  - Körfez pazarına yönelik konu yok: Ramazan/iftar, otel ve ikram servisi. "رمضان" 0, "السعودية" 0, "الخليج" 0.
  - Fransızcada "rince-doigts" ve fruits de mer restoranı, İspanyolca ve İtalyancada deniz ürünleri ve limonlu havlu konuları yok.
  - Yazıların uzunluğu rakiplerin rehberlerinden kısa: Nadir 4.600, WebstaurantStore 1.950 kelime.
- **Öneri:** Yayından sonra pazar başına 2–3 özgün yazı:
  - EN, DE, AR, RU: "Importing wet towels from Türkiye"
  - FR: "Rince-doigts personnalisés pour restaurants de fruits de mer"
  - AR: "مناديل مبللة لضيافة رمضان والفنادق"
  - DE: "Erfrischungstücher für Döner- und Fischrestaurants" (mevcut kebap yazısı bu yöne çekilebilir)
  - EL, BG, RO: yaz sezonu ve sahil otellerinde soğuk havlu
  - Önce 28 günlük Search Console verisine bakılsın.
- **Öncelik:** yayından sonraki 30 gün (planlama), ileride (yazım).
- **İş:** büyük.

### 2.7 Anahtar kelime boşlukları (dil dil)

Sayılar 319 sayfanın metninden. "0" kelimenin hiç geçmediği anlamına geliyor (doğrulandı).

**Türkçe**
- Kullanılanlar: "logolu ıslak mendil" 44, "ıslak havlu" 251, "oshibori" 144.
- Eksikler: "**baskılı ıslak mendil**" 0, "toptan" 0, "İstanbul" yalnız adreste.
- Öneri: ürün sayfası başlığına ve H2'ye "baskılı" eklensin; bir SSS maddesi "toptan / kurumsal fiyat" sorusunu yanıtlasın. Fiyat aralığı yazılmasın.

**İngilizce**
- Kullanılanlar: "wet towel" 288, "hot towel" 113.
- Eksikler: "refresher towel", "lemon wipes", "moist towelettes", "wholesale" ve "private label" 0; "manufacturer" metinde 1; "branded" 1.
- Öneri: ürün sayfası ve SSS metnine "refresher towels", "lemon-scented refreshing wipes" ve "wholesale / bulk orders from a manufacturer in Türkiye" eklensin.

**Almanca**
- İyi: "Erfrischungstücher" 141.
- Eksikler: "bedrucken" 0, "Großhandel" 0, "Zitronen-Erfrischungstücher" yok (yalnız koku adı olarak var).

**Fransızca**
- Eksikler: "**rince-doigts**" 0, "lingettes rafraîchissantes" yalnız ana sayfa başlığında, "grossiste" 0.

**İspanyolca**
- Eksikler: "toallitas refrescantes" 0, "monodosis" 0, "mayorista" 0.

**İtalyanca**
- İyi: "salviette rinfrescanti" kullanılıyor.
- Eksikler: "salviettine al limone" ve "monouso" zayıf; "ingrosso" 0.

**Rusça**
- Kullanılanlar: "влажные салфетки с логотипом" var.
- Eksikler: "оптом" 0 (rakip başlık kalıbı "… оптом от производителя"); "осибори" ile "oshibori" karışık kullanılıyor.

**Arapça**
- Eksikler: "مناديل معطرة" 0. Oshibori yazımına kural gereği dokunulmadı.

**Yunanca ve Bulgarca**
- Ana kelimeler var. "λεμόνι" ve "лимон" yalnız koku adı olarak geçiyor.

- **Öneri:** Her dilde 3–5 kelime ürün sayfalarının H2'lerine, SSS'ye ve açıklamaya doğal biçimde eklensin. Çeviri yerine yerel bir editörün kontrolü daha iyi olur.
- **Öncelik:** TR "baskılı" yayın öncesi (küçük). Diğer diller yayından sonraki 30 gün.
- **İş:** orta.

### 2.8 Görsel alt metni ve dosya adları
- **Durum (doğrulandı):**
  - 2.089 görselin hepsinde alt etiketi var. Yabancı dillerde alt metinler çevrilmiş; yabancı sayfalarda Türkçe alt metin kalmamış.
  - 516 boş alt metnin çoğu süs görseli: buhar animasyonu ve başlığın yanındaki blog kartları. Bu doğru kullanım.
- **Sorun:**
  - Ürün sayfalarında 3 içerik görselinin alt metni boş (11 dilde 33 görsel): `restoran-logolu-islak-mendil-800`, `otel-logolu-islak-havlu-800`, `restoran-servis-logolu-islak-mendil-800`.
  - Dosya adları bütün dillerde Türkçe (`de-rulo-islak-havlu-paketi.webp`). Etkisi zayıf, öncelik değil.
  - Blogun paylaşım görsellerinin 209'u WebP. LinkedIn ve bazı mesajlaşma uygulamaları önizlemede WebP göstermeyebilir (şüphe).
- **Öneri:** 3 görsele alt metin yazılsın. Blog paylaşım görselleri JPG olsun.
- **Öncelik:** yayından sonraki 30 gün.
- **İş:** küçük.

### 2.9 Site haritası ve robots.txt
- **Durum (doğrulandı):**
  - robots.txt tek kural ve Yoast `sitemap_index.xml` adresiyle üretiliyor.
  - Talimat 4.3'te Search Console'a gönderme adımı var.
  - "404 yerine ana sayfaya yönlendirme" eklentisi talimatta kapatılıyor; kontrol adımı da bunu test ediyor.
- **Sorun:**
  - Robots.txt'te varsayılan `Disallow: /wp-admin/` + `Allow: /wp-admin/admin-ajax.php` yok. Etkisi küçük.
  - Bing ve **Yandex** Web Yöneticisi araçları talimatta yok. Rus pazarı için Yandex önemli.
  - Site haritasında 11 dil ve 319 adresin göründüğü doğrulanmıyor (şüphe).
- **Öneri:** Yayın günü site haritasındaki adres sayısı sayılsın; Bing ve Yandex'e de gönderilsin.
- **Öncelik:** yayın günü.
- **İş:** küçük.

### 2.10 Atölye alt alanı (atolye.hijyenlab.com)
- **Durum (şüphe; önizleme kaynağına göre):**
  - Atölyenin kendi sayfasında noindex yok ve robots.txt yok.
  - `_headers` dosyasında X-Robots-Tag yok.
  - Başlık iki sürümde de Türkçe: "HijyenLab | Tasarım Atölyesi". Yurt dışı (`/yd/`) sürümü de aynı başlığı taşıyor.
  - llms.txt atölye adresini veriyor; Google adresi bulabilir.
- **Sorun:** Atölye kendi başına arama sonucuna düşebilir; yurt dışı sürümü Türkçe başlıkla görünür.
- **Öneri:** Atölye yanıtlarına `X-Robots-Tag: noindex` başlığı eklensin. Sitenin içine gömülü çalışmasını etkilemez.
- **Öncelik:** yayın öncesi.
- **İş:** küçük.

### 2.11 llms.txt
- **Durum (doğrulandı):**
  - Biçim doğru: başlık, özet, bölümler ve bağlantı listesi.
  - İş kuralları doğru: en az sipariş adetleri, 1 palet / 36 koli, 25 gün + 20 gün, numune kuralları.
  - Hiçbir yapay zekâ servisine bağlantı yok.
- **Sorun:**
  - Yalnız Türkçe ve İngilizce sayfaları listeliyor; 9 dil yok.
  - Doğrulanmamış X hesabını içeriyor.
- **Öneri:** Her dilin ana sayfası ve ürün sayfaları için bir satır eklensin.
- **Öncelik:** yayından sonraki 30 gün.
- **İş:** küçük.

### 2.12 Yerel SEO: Google İşletme Profili ve NAP (ad, adres, telefon)
- **Durum (doğrulandı):**
  - Adres 11 ana sayfada ve şemada aynı: Esentepe Mah. Talatpaşa Cad. No:5/6, 34394 Şişli. Yazım farkları küçük ("Şişli / İstanbul" ve "Şişli, Istanbul, Türkiye").
  - Telefon her yerde aynı numara.
  - Haritada konum bağlantısı yok; İşletme Profili yok.
- **Sorun:**
  - Türkçe "ıslak mendil üreticisi İstanbul" aramasında harita sonuçlarına hiç girilemez.
  - Profil onayı (kartpostal ya da video) günler sürebilir.
  - Şemada `addressLocality: "Şişli, İstanbul"` tek alana yazılmış.
  - Çalışma saati 7/24 görünüyor (şüphe).
- **Öneri:**
  - Profil başvurusu **bugün** başlasın. Kategori: üretici (ıslak mendil); adres ve telefon sitedekiyle birebir aynı olsun.
  - Profil açılınca alt bilgiye, iletişim bölümüne ve şemadaki sameAs listesine eklensin (talimattaki plan).
  - Şemada ilçe ve il ayrı alanlara yazılsın (`addressLocality: Şişli`, `addressRegion: İstanbul`). Saatler profilin saatleriyle aynı olsun.
- **Öncelik:** başvuru yayın öncesi başlasın; bağlantılar yayından sonraki 30 gün.
- **İş:** küçük.

### 2.13 E-E-A-T (deneyim, uzmanlık, otorite, güven)
- **Güçlü taraf (doğrulandı):**
  - Belgeler bölümü var.
  - Referans otel ve kurum paketleri var.
  - "Tasarımdan pakete, hepsi bizde" süreç bölümü var.
  - Yazılarda okuma süresi, tarih ve "HijyenLab üretim ekibi" imzası var.
  - Ticari unvan şemada var.
- **Sorun:**
  - Hakkımızda ya da tesis sayfası yok. Üretim yeri ve kuruluş yılı belirtilmemiş; yalnız Şişli ofis adresi var. "Kendi tesisimizde üretiyoruz" diye yazıyor ama tesisin yeri belli değil.
  - Yazı imzası bir sayfaya bağlanmıyor.
  - Müşteri yorumu yok.
- **Öneri:**
  - 11 dilde kısa bir "Hakkımızda / üretim" sayfası olsun: tesis fotoğrafları, üretim hattı, belgeler. Yazı imzası bu sayfaya bağlansın.
  - İşletme Profili açılınca Google yorumu toplansın.
- **Öncelik:** yayından sonraki 30 gün.
- **İş:** orta.

---

## 3. Farklı düşünenler

- **Isıtıcı adresi ne zaman değişsin?**
  - Polyglot Web Solutions: "Yayından önce. Sonra değişirse 11 dilde 301 yönlendirmesi ve menü düzeltmesi gerekir."
  - Kod Atölyesi Yazılım: "Paketi yarın canlıya çıkmadan yeniden üretmek risk. İlk 30 gün içinde 301 ile değişirse kayıp neredeyse sıfır, çünkü yeni sayfaların henüz değeri yok."
  - Masa: ikisi de kabul edilebilir. Karar paketin yeniden üretilip üretilemeyeceğine bağlı.
- **Ürün şemasında fiyat bilgisi (offers) yokken Product kalsın mı?**
  - Sentinel QA & Launch: "Search Console'da 66 'geçersiz öğe' gürültü yapar; Product yerine yalnız Service ya da sade WebPage kullanılsın."
  - Çoğunluk: "Product kalsın. Marka, üretici, görsel ve dil bilgisi Google'a varlık bilgisi veriyor. Yalnız talimattaki 'uyarı' kelimesi düzeltilsin."
- **SSS şeması:**
  - Pera Social: "Google artık göstermiyor, 231 yazıda gereksiz kod."
  - Polyglot ve Atlas: "Yapay zekâ ve sesli arama cevaplarında hâlâ işe yarıyor; zararı yok, kalsın." Çoğunluk bu görüşte.
- **Blog konuları:**
  - Atlas Creative: "Çeviri yazılar yetmez; her pazara hemen 3 özgün yazı."
  - Kuzey Dijital ve Sentinel: "Önce 28 günlük gerçek arama verisini görelim, sonra yazalım."
- **Arapça adresler İngilizce:**
  - Polyglot: "Arapça adres daha yerel olurdu."
  - Kod Atölyesi ve Nebula: "Arapça adresler paylaşımda %-kodlu ve çok uzun görünür; İngilizce adres daha güvenli." Çoğunluk ikinci görüşte; değişiklik önerilmiyor.
- **Atölyeye noindex:**
  - Sentinel ve Nebula: yayın öncesi şart.
  - Orbit UX Lab: "Atölye ayrı aranırsa da müşteri doğru yere gelir; acelesi yok." Masa yayın öncesi diyor, çünkü yurt dışı sürümü Türkçe başlıkla sonuçta görünür.

---

## 4. Firma firma kısa notlar

1. **Kuzey Dijital (marka hikâyesi)**
   - "HijyenLab üretim ekibi" imzası iyi bir başlangıç. Arkasında bir hikâye sayfası yok; imza boşa düşüyor.
   - Ana sayfanın H1'i her dilde "üretici" diyor. Bunu tesis fotoğrafıyla destekleyen bir sayfa olmalı.
2. **Pera Social (performans pazarlama)**
   - "baskılı ıslak mendil" Google Ads'te en pahalı kelimelerden. Organikte de reklamda da bu kelimeyle eşleşen bir sayfa yok.
   - Ana sayfa ile ürün sayfası aynı kelimeyi hedefliyor. Reklam açılış sayfası seçerken kalite puanı bölünür.
3. **Atlas Creative Network (uluslararası B2B)**
   - Yurt dışı alıcı için "ihracat, gümrük, Incoterms" içeriği yok. "pallet" 97 kez geçiyor ama "customs" 0.
   - Körfez pazarı için Ramazan/ikram konusu, alım döneminin en güçlü fırsatı.
4. **Mavi Kare Medya (görsel)**
   - Alt metinler 11 dilde ve yerel. Bu, rakiplerin çoğunun yapmadığı bir iş.
   - Blogun paylaşım görselleri WebP; LinkedIn önizlemesinde risk var (şüphe). JPG'ye çevrilmeli.
5. **Lighthouse Social Group (itibar ve güven)**
   - İşletme Profili ve yorum yokken "Önde gelen otellerin tercihi" iddiası tek başına kalıyor.
   - `x.com/hijyenlab` 4 farklı yerde var. Hesap boş ya da başkasınınsa güven kaybettirir; teyit edilmeli.
6. **Kod Atölyesi Yazılım (WordPress)**
   - Blog yazıları WordPress'te "yazı" değil "sayfa" olarak kuruluyor. Bu yüzden RSS, kategori ve Yoast'ın Article şeması yok. Paketin kendi BlogPosting şeması bunu kısmen telafi ediyor.
   - The7 temasının "sayfa başlığı" alanı açık kalırsa ikinci bir H1 çıkabilir (şüphe). Eklenti yalnız Elementor'un başlığını gizliyor; yayın günü H1 sayılmalı.
7. **Nebula Web Engineering (altyapı)**
   - Kurum şeması yalnız JavaScript ile geliyor. Bing ve Yandex için sunucu tarafında basılması daha sağlam olur. Eklenti zaten `wp_head` kullanıyor, kolay iş.
   - www ile wwwsız adresin tek adrese 301 yönlenmesi doğrulanmalı. Şema www kullanıyor, talimat "hijyenlab.com" diyor.
8. **Orbit UX Lab (dönüşüm)**
   - İç bağlantı ağı örnek düzeyde: her yazıdan ürüne ve teklife yol var.
   - Menü adı ve adres uyumu küçük ama önemli: EN menü "Rolled", adres "roll". Kullanıcı adres çubuğunda farklı bir kelime görüyor.
9. **Polyglot Web Solutions (çok dilli SEO)**
   - hreflang, x-default ve canonical planı doğru; eklenti filtresi WPML'in iki farklı sürümünü de karşılıyor.
   - Isıtıcı adresi 5 dilde banyo havlupanı anlamına geliyor. FR "rince-doigts" ve ES "toallitas refrescantes" eksik. Çeviri yapılmış ama yerelleştirme yapılmamış.
10. **Sentinel QA & Launch (kalite ve ölçüm)**
    - Kontrol adımı başlık ve canonical'a bakıyor. hreflang sayısına, noindex'e ve "arama motorlarını engelle" kutusuna bakmıyor.
    - Talimattaki "offers eksik uyarısı" ifadesi yanlış beklenti yaratıyor; raporda "geçersiz" görünecek.

---

## 5. "Yayına hazır mı?" kararı

**Karar: ŞARTLI EVET.** SEO açısından teknik temel yayına hazır. Aşağıdaki küçük işler yayın günü yapılırsa sorun yok.

**Yayın öncesi şartlar (hepsi küçük iş):**
1. Bölüm 6'daki yayın günü kontrolleri yapılsın:
   - "Arama motorlarını engelle" kutusu kapalı olsun.
   - Her sayfa türünde 12 hreflang satırı olsun.
   - Her sayfa kendi adresini canonical göstersin.
   - Her sayfada tek H1 olsun.
   - Site haritasında 319 adres olsun.
   - Olmayan bir adres 404 versin.
2. Atölye alt alanına `X-Robots-Tag: noindex` başlığı eklensin (şüphe: canlı derlemede de doğrulanmalı).
3. `x.com/hijyenlab` hesabının şirkete ait olduğu teyit edilsin. Değilse şemadan, llms.txt'ten, Yoast'tan ve sayfalardan çıkarılsın.
4. Oshibori yazımı kurala göre düzeltilsin (yaklaşık 20 başlık ve açıklama).
5. TR `/logolu-islak-mendil/` başlığına ve açıklamasına "baskılı" kelimesi eklensin.
6. Google İşletme Profili başvurusu başlatılsın. Yayını engellemez, ama onayı günler sürer.
7. Talimattaki "offers eksik uyarısı" cümlesi "geçersiz öğe görünür, normaldir" diye düzeltilsin.

**Yayından sonraki 30 gün:**
- Isıtıcı adreslerini düzeltmek (301 ile)
- Kurum şemasını tekilleştirmek
- Dil başına anahtar kelime eklemeleri
- 3 görsele alt metin
- llms.txt'e 9 dil
- Bing ve Yandex kaydı
- Hakkımızda / tesis sayfası

**İleride:** Pazara özgü blog yazıları ve Google yorumları.

---

## 6. Yayın günü SEO kontrol listesi (webmaster için, yaklaşık 30 dk)

1. Ayarlar → Okuma: "Arama motorlarının bu siteyi dizine eklemesini engelle" kutusu **boş**.
2. `hijyenlab.com` → `https://www.hijyenlab.com/` tek adımda 301 ile yönlensin (http ve wwwsız da denenmeli).
3. Şu 5 adresin kaynak kodu açılsın: `/`, `/en/`, `/de/oshibori-tuecher/`, `/ar/blog/`, `/blog/oshibori-nedir/`. Her birinde:
   - `<link rel="alternate" hreflang=…>` satırları: 11 dil + 1 x-default = **12 satır**. x-default `/en/…` adresine gitmeli.
   - `rel="canonical"` sayfanın kendi adresi olmalı.
   - `<meta name="robots">` içinde "noindex" **olmamalı**.
   - `<h1` etiketi **bir kez** geçmeli. The7 başlık alanı açıksa sayfa ayarından kapatılmalı.
   - `<html lang="…">` doğru dil olmalı; Arapçada `dir="rtl"` olmalı.
4. `https://www.hijyenlab.com/sitemap_index.xml` açılsın. Sayfa haritasındaki adresler toplam yaklaşık 319 (11 dil × 29) olmalı. `/el/`, `/bg/` ve `/it/` adresleri de listede olmalı.
5. `https://www.hijyenlab.com/robots.txt` tek grup ve Sitemap satırı içermeli. `https://www.hijyenlab.com/llms.txt` açılmalı.
6. Olmayan bir adres (`/olmayan-bir-adres-xyz/`) **404** vermeli.
7. Rich Results Test (search.google.com/test/rich-results): bir ürün sayfası, bir yazı ve ana sayfa denenmeli. Kurum tek mi görünüyor, BreadcrumbList var mı, BlogPosting'de hata var mı, not edilmeli.
8. Search Console (alan adı mülkü): site haritası gönderilmeli. Ana sayfa ile 3 ürün sayfası için "URL denetimi → Dizine eklenmeyi iste".
9. Bing Web Yöneticisi Araçları'na Search Console'dan aktarma yapılmalı. Yandex Web Yöneticisi'ne site eklenip site haritası gönderilmeli.
10. Menü: her dilde "Ürünler" altında 6 bağlantı, Blog ve "Fiyat alın" tıklanmalı (11 dil × 8). Hepsi o dilin sayfasına gitmeli.
11. `atolye.hijyenlab.com/?lang=tr` ve `/yd/?lang=en` yanıt başlıklarında `X-Robots-Tag: noindex` görülmeli.
12. Kurulumun "Sonuç" kutusunda ⚠️ olarak "Google başlığı farklı" ya da "canonical yanlış" satırı kalmamalı.
13. 7 gün sonra Search Console → Sayfalar: "Alternatif sayfa (doğru standart etiketli)" sayısı normal. "Taranmış – şu anda dizine eklenmemiş" yabancı sayfa sayısı izlenmeli.
14. 28 gün sonra her dilde gerçek arama sorguları alınıp bölüm 2.7'deki kelime listesiyle karşılaştırılmalı.
