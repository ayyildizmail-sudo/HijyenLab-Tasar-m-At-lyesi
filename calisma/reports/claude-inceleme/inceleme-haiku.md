# HijyenLab yeni site: bağımsız inceleme (Claude Haiku 5.5)

Tarih: 2026-12-11
İncelenen: yerel önizleme kopyası (`wt-pages`) ve önizleme adresi (ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/). Ana sayfa 10 dilde, ürün ve blog sayfaları, teklif atölyesi (cok-dil) incelendi. İtalyancayı kısaca baktım.

Yöntem: Masaüstü (1366 px) ve telefon (390 px) ekran görüntüleri alındı ve okundu. Tüm sayfalarda başlık, açıklama, bağlantı, görsel ve dil etiketleri tarandı. Atölyenin 10 dildeki çeviri sözlükleri (1.715 metin) karşılaştırıldı. Dış bağlantılar ve dış servisler kaynak kodunda aranıp bakıldı. Hiçbir dosya değiştirilmedi.

Etiketler:
- **[Doğruladım]**: Ekranda veya kaynak kodunda kendim baktım.
- **[Şüphe]**: Bulgu güçlü ama tam doğrulanamadı (ör. atölyenin belirli bir adımda görünüp görünmediği). Yayın öncesi kontrol edilmeli.

---

## En önemli 5 bulgu

1. **Canlıya geçişte üç engel var (yüksek).** Önizlemenin ana sayfası ve ürün/blog sayfalarının neredeyse tamamı arama motorlarından gizli (`noindex`). Ayrıca ana sayfadaki yaklaşık 126 görsel, yazı tipi ve atölye bağlantısı `github.io` adresinden çekiliyor. Canlıda bu değişmezse site Google'da çıkmaz ve alan adı değişince görseller kırılır. [Doğruladım]

2. **Ürün ve blog sayfalarının başlık ve açıklamaları ana sayfayla aynı (yüksek).** 290 sayfada başlık ana sayfa başlığıyla aynı. 308 ürün/blog sayfasının açıklaması da ana sayfa açıklamasıyla birebir aynı. Dil seçimi etiketleri (hreflang), kanonik adres ve sosyal paylaşım etiketleri hiçbir sayfada yok. İtalyanca ana sayfa ve İtalyanca ürün sayfaları İngilizce başlık taşıyor. [Doğruladım]

3. **Yabancı dil teklif atölyesinde fiyat metni ve Türkçe kalıntı var (yüksek).** Kurala göre yabancı dil sayfalarında fiyat görünmemeli. Ancak İngilizce, Almanca ve Rusça atölye sözlüklerinde "Unit prices: white 2.90 TL per piece", "1 USD + VAT", "360 $", "Shipping: 350 TL" gibi fiyat metinleri var. Bu metinler "Fiyat notları ve koşullar" bölümünün içinde ve açıldığında DOM'da görünüyor. Ekranda hangi adımda çıktığı tam doğrulanamadı. Ayrıca İngilizce ve Almancada "adet", Almancada "5 Ocak 2027" gibi Türkçe kelimeler kalmış. [Doğruladım: metin. Şüphe: ekran görünümü]

4. **Ana sayfa çok uzun ve dönüşümü dağıtıyor (yüksek).** Masaüstünde yaklaşık 7.900 px, telefonda yaklaşık 9.300 px. Aynı teklif çağrısı 10 civarında düğmede tekrarlanıyor ("Fiyat al →" ürün kartlarında 5 kez). Telefonda ilk ekranda 4 eylem var. Mobilde çerez kutusu ekranın altından yaklaşık beşte birini kaplıyor ve hero metninin son satırını örtüyor. [Doğruladım]

5. **Teklif süresi tutarsız, bazı iddialar kaynak istiyor (orta-yüksek).** Türkçede teklifin "anında" hazır olduğu yazıyor, diğer dillerde "2 saat" deniyor. Kural dışı yeni süre vaatleri var: tekrar siparişte 20 gün, düz (baskısız) üründe 5 gün. "ISO 14001:2026", "CE / Avrupa uygunluk işareti" ve "mikrodalgada 10 saniyede ısınır" iddiaları da işletme tarafından kaynağıyla kontrol edilmeli. [Doğruladım: metin. Şüphe: doğruluk]

---

## Olumlu bulgular (kısa)

- Kurallar doğru yansıtılmış: TR minimumları (rulo 5.200 / 25×25 için 5.000, katlı 5.000, mendil 10.000, Oshibori 3.000) ana sayfada ve ürün sayfalarında aynı. Yabancı dillerde "en az 1 palet (36 karton)" 10 dilde de var. Teslim: TR "yaklaşık 25 gün", yabancı "25 gün + nakliye" uygun. BM41 70–80°C ve %10 indirim doğru. Örnek sevkiyat günü hiçbir sayfada yok. Fotoğrafçı adı yok. Dış yapay zekâ servisine bağlantı yok. [Doğruladım]
- Atölyenin çevirisi büyük ölçüde temiz: 10 dilde 1.715 metin anahtarı var. Çevrilmiş metinlerde Türkçeye özgü harf (ğ, ş, ı, İ) kalmamış. Ekranda görünen İngilizce, Almanca, Rusça ve Arapça ana adım tamamen çevrilmiş. [Doğruladım]
- Telefon düzeni: 390 px'te yatay kaydırma yok (TR/EN/DE/AR ana sayfa ve 6 ürün/blog sayfası kontrol edildi). Görsellerin tamamı yükleniyor. Konsolda ürün sayfalarında hata yok. Arapça sayfa doğru sağdan sola (`dir="rtl"`). [Doğruladım]
- WhatsApp mesajları her dilde o dilde hazırlanmış. Çerez kutusunda "Reddet" ve "Kabul et" aynı ağırlıkta. [Doğruladım]

---

## 1. Sadelik ve tasarım

**1.1 Ana sayfa çok uzun ve tekrar dolu. [Doğruladım] Öncelik: yüksek**
- Nerede: `ana-sayfa/index.html` (TR) ve diğer dil ana sayfaları.
- Sorun: 9 ana bölüm var (hero, referanslar, ürünler, baskısız ürünler, "Ambalajınızı tasarlayın", "Tasarımdan pakete", "Yılın renkleri", numune, belgeler, SSS, iletişim/form). Teklif mesajı hero, ürünler, atölye, numune ve SSS'de tekrar ediyor.
- Öneri: Ana sayfayı kısalt: hero → referanslar → 4 ürün kartı → tek atölye çağrısı → numune → güven (belgeler) → SSS → iletişim. "Tasarımdan pakete" adımları ve "Yılın renkleri" bölümü ürün sayfasına veya sayfanın sonuna taşınabilir.

**1.2 Telefonda ilk ekranda çok fazla seçenek. [Doğruladım] Öncelik: orta**
- Nerede: TR ana sayfa, mobil hero.
- Sorun: Hero'da "Hemen arayın", "WhatsApp", "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" aynı anda var. Ekranın yarısı dolmadan dört seçenek görünüyor.
- Öneri: Telefonda tek ana düğme ("Logonuzla fiyat alın") ve WhatsApp yeterli. "Ücretsiz numune" ikinci sıraya alınabilir.

**1.3 Düğme dili ve renkleri karışık. [Doğruladım] Öncelik: orta**
- Nerede: TR ana sayfa (ürün kartları, "Baskısız fiyat alın", "Logonuzla fiyat alın", footer "Fiyat alın · Tasarım Atölyesi").
- Sorun: Aynı işi yapan 6 farklı etiket var. Renkler de turuncu, lacivert, yeşil (WhatsApp ve "Hemen Ara") ve kırmızı (e-posta) olarak karışık.
- Öneri: Tek birincil eylem ("Teklif al") ve tek birincil renk. Ürün kartlarında tek etiket.

**1.4 Teklif atölyesi giriş kutusu boş görünüyor. [Doğruladım] Öncelik: orta**
- Nerede: TR ana sayfa, "Ambalajınızı tasarlayın" bölümü.
- Sorun: Büyük boş bir kutu ve oynat düğmesi var. Tıklanınca atölye yükleniyor ve bu sırada "Atölye hazırlanıyor…" yazısı görünüyor. Test ortamında birkaç saniye sürdü.
- Öneri: Kutuda gerçek bir atölye ekran görüntüsü, "3 adımda fiyat" ve doğrudan açılan bir düğme. Yükleme sırasında bir iskelet görünüm.

**1.5 Çerez kutusu içeriği kapatıyor. [Doğruladım] Öncelik: orta**
- Nerede: Telefonda tüm sayfalar; masaüstünde atölye.
- Sorun: Telefonda kutu ekranın alt beşte birini kaplıyor. Hero'daki "Logonuzla ambalajınızın görselini…" açıklamasını kapatıyor. Masaüstünde, İngilizce atölyede "I don't have a logo" seçeneğinin bir kısmını örtüyor.
- Öneri: Daha ince bir şerit veya sağ alt köşede küçük bir kutu. Atölyede çerez kutusu ilk açılışta bir kez gösterilsin.

**1.6 Telefonda sabit alt çubuk atölyeyi örtüyor. [Doğruladım] Öncelik: orta**
- Nerede: Mobil atölye (cok-dil).
- Sorun: "Yardım ister misiniz?" çubuğu (WhatsApp ve Ara düğmeleri) form alanının alt kısmını kapatıyor.
- Öneri: Çubuğu daha ince yap ya da atölye açıkken gizle.

**1.7 Küçük görsel hata: ok işareti yazının üstüne biniyor. [Doğruladım] Öncelik: düşük**
- Nerede: İngilizce atölye, "Which product is right for me?" bağlantısı.
- Öneri: Ok simgesinin konumunu düzelt.

**1.8 "Yılın renkleri" bölümü. [Görüş] Öncelik: düşük**
- Nerede: TR ana sayfa, "Yılın renkleri, ambalajınızda".
- Sorun: 7 renk kutusu ve uzun bir açıklama. Toptan alıcı için ilgi çekici olsa da sayfayı uzatıyor.
- Öneri: Sayfanın sonuna veya ürün sayfasına taşı.

---

## 2. Dönüşüm (teklif, atölye, WhatsApp)

**2.1 Ana yol uzun. [Doğruladım] Öncelik: yüksek**
- Sorun: Hero'daki "Logonuzla fiyat alın" düğmesi sayfayı aşağı kaydırıyor. Orada bir poster kutu var, "Başlatın" deyince atölye yükleniyor, sonra logo yükleme, tasarım ve fiyat adımları geliyor. Bu yol altı adım civarında.
- Öneri: Hero düğmesi doğrudan atölyeyi açsın. Hemen altında "Logonuzu WhatsApp'tan gönderin, biz yapalım" seçeneği tek satır olarak görünsün. Telefon ve WhatsApp her ekranda sabit kalıyor; bu iyi.

**2.2 Yabancı dil atölyesinde fiyat metni (kural çelişkisi). [Doğruladım: metin ve DOM. Şüphe: ekran] Öncelik: yüksek**
- Nerede: `cok-dil/i18n/en.js`, `de.js`, `ru.js` ve diğer sözlükler; atölyede "Fiyat notları ve koşullar" bölümü.
- Sorun: Yabancı dil sürümünde birim fiyatlar (2,90 TL / 3,30 TL), USD fiyatı, kargo (350 TL) ve BM41 fiyatı (360 $ / 324 $) metinleri var. Kural "yabancı dilde fiyat gösterilmez" diyor.
- Öneri: İş sahibi kararını netleştirsin. Karar yabancı dillerde fiyat yok ise bu metinleri yabancı sürümlerden kaldır ya da gizle. Fiyat aralığı yayınlamak önerilmiyor.

**2.3 Türkiye sayfasında fiyat rakamı yok, BM41 fiyatı yalnızca atölyede. [Doğruladım] Öncelik: orta**
- Nerede: `sayfa/islak-havlu-isiticisi/` (TR). Kural: "TR sayfalar fiyat gösterir".
- Sorun: TR ürün ve ısıtıcı sayfalarında hiçbir TL veya $ rakamı yok, yalnızca "Fiyat alın" var. BM41 için 360 $ ve %10 indirim bilgisi ise sadece atölye teklif kodunda var. Sayfada "%10 indirim" yazıyor ama liste fiyatı yok.
- Öneri: İş sahibi, TR ürün sayfalarında liste fiyatı (ör. BM41 360 $ + KDV, %10 indirimli) gösterilip gösterilmeyeceğine karar versin. Bu bilinçli bir tercihse dokunma.

**2.4 Teklif süresi sözü tutarsız. [Doğruladım] Öncelik: orta**
- Nerede: TR ana sayfa ("Ambalajınızı tasarlayın" ve SSS "Fiyatı nasıl öğrenirim?"); EN/DE/FR/ES/RO/IT/RU/AR ana sayfaları ("2 hours" ya da eşdeğeri).
- Sorun: Türkçe "fiyat teklifiniz anında hazır" diyor, diğer dillerde "2 saat içinde". Kullanıcı farkı görünce güven zayıflar.
- Öneri: Tek bir söz seçin (ör. tasarım 2 saat, teklif iş saatleri içinde). Tüm dillerde aynısını yazın.

**2.5 WhatsApp ve iletişim formu. [Doğruladım] Öncelik: orta**
- Nerede: TR/EN ana sayfa, "Bize en kolay yoldan ulaşın" ve form.
- Olumlu: WhatsApp mesajı dile göre doğru hazırlanmış; "Tekrar sipariş" için ayrı bir WhatsApp mesajı var.
- Doğrulanmalı: Önizlemede form WhatsApp'a yönlendiriyor (sunucu yok). Canlıda form kaydı gerçekten düşüyor mu, test edilmeli.

**2.6 SSS ve güven bölümü iyi. [Doğruladım] Öncelik: düşük (olumlu)**
- Minimum sipariş, numune ve klişe sorularına net cevap var. Bu, satın almadan önce en çok aranan bilgi. Korunmalı.

---

## 3. Çeviri kalitesi

Genel değerlendirme: Metinler doğal, resmi dilde ("siz/Sie/vous/usted") tutarlı. Ana sayfalar 10 dilde eksiksiz. Aşağıdakiler düzeltilmeli.

**3.1 Fransızca: "Recommandez via WhatsApp" yanlış anlam. [Doğruladım] Öncelik: orta**
- Nerede: `ana-sayfa/fr/index.html`, "Déjà client ?" kutusu.
- Sorun: "Recommander" "tavsiye etmek" demek. Anlatılan şey "tekrar sipariş vermek".
- Öneri: "Repasser commande via WhatsApp →".

**3.2 İngilizce ve Almanca atölye: fiyat notlarında Türkçe "adet". [Doğruladım] Öncelik: orta**
- Nerede: `cok-dil/?lang=en` → "Price notes and terms" (açılınca).
- Sorun: "Beyaz zeminde en az 5.200 adet · 400 pcs / carton." ve "For white, at least 5.200 ... adet. Per carton: 400 adet." gibi karışık cümleler.
- Öneri: "adet" → "pieces" / "Stück" / "шт." vb. Sözlükte bu cümleler yeniden üretilsin.

**3.3 Almanca atölye: Türkçe ay adı. [Doğruladım: metin. Şüphe: görünürlük] Öncelik: orta**
- Nerede: `cok-dil/?lang=de` → teslim tarihi metni.
- Sorun: "Voraussichtliche Lieferung bei Freigabe heute: 5 Ocak 2027". "Ocak" Türkçe Ocak (Ocak = Ocak/Januar).
- Öneri: "5. Januar 2027". Tarih biçimini de dil kurallarına göre ayarla.

**3.4 Atölyede Türkçe düğme etiketleri var. [Şüphe] Öncelik: orta**
- Nerede: Renk sayısı adımı: "1 renk", "2 renk", "3 renk", "4 veya daha fazla".
- Sorun: Yabancı dil sürümünün kaynak kodunda bu etiketler Türkçe olarak duruyor. Ekranda görünüp görünmediği tam doğrulanamadı.
- Öneri: Renk sayısı adımı açılıp her dilde kontrol edilsin.

**3.5 Almancada terim karmaşası. [Doğruladım] Öncelik: düşük-orta**
- Ana sayfa: "Gerolltes Feuchttuch", "Erfrischungstuch", "Feuchttücher". Atölye: "Feuchtes Rolltuch". Ürün sayfası: "Gerolltes Feuchttuch".
- Öneri: Tek bir ürün adı sözlüğü (ör. "Gerolltes Feuchttuch" rulo için, "Erfrischungstuch" ıslak mendil için).

**3.6 Rusça meta açıklamada Kiril "осибори". [Doğruladım] Öncelik: düşük**
- Nerede: `ana-sayfa/ru/index.html` meta açıklaması. Metinde ise "oshibori" yazılmış.
- Öneri: Açıklamada da "oshibori".

**3.7 İtalyanca sayfalar İngilizce başlık ve açıklama taşıyor. [Doğruladım] Öncelik: yüksek (İtalyanca yayına gidecekse)**
- Nerede: `ana-sayfa/it/index.html` ve `sayfa/it/` altındaki 28 sayfa.
- Sorun: Başlık "Custom Printed Wet Wipes & Refreshing Towels", açıklama İngilizce.
- Not: İtalyanca önizlemeye alınmadığı için bu sayfalar dışarıdan görünmüyor; yine de yayına geçmeden düzeltilmeli.

**3.8 Bulgarca ve Fransızca küçük yazım. [Doğruladım] Öncelik: düşük**
- Bulgarca: "15 g" (Latin harf) ile Kiril'deki "г" birimi karışık. Öneri: "15 г".
- Fransızca: "aucuns frais de cliché" → "aucun frais de cliché".
- Romence: "baxuri" yerine "cutii" ya da "carton" daha yaygın. [Görüş]

**3.9 Oshibori yazımı. [Doğruladım] Öncelik: düşük**
- Almanca: her yerde büyük harf. Uygun. Türkçe apostrof yok. Uygun.
- Türkçe görsel alt metni (`ana-sayfa/index.html`): "Logolu Oshibori sıcak havlu: …". Cümle ortasında büyük harf. Kural: cümle ortasında küçük harf. Öneri: "Logolu oshibori sıcak havlu".
- Türkçe ürün metinlerinde "HijyenLab Oshibori" ifadesi marka adı gibi kullanılmış. Tartışmalı; düşük öncelik.

---

## 4. Teknik ve SEO

**4.1 Önizleme noindex. [Doğruladım] Öncelik: yüksek (yayın kontrolü)**
- Ana sayfalar ve ürün/blog dahil 327 sayfa `<meta name="robots" content="noindex,nofollow">` ile işaretli. Önizleme için doğru, ama canlıda kaldırılmalı.
- Ayrıca `cok-dil/index.html` (atölye) ve KVKK sayfaları noindex değil. Atölyenin arama sonuçlarında çıkması isteniyor mu, karar verilsin.

**4.2 Başlık ve açıklamalar tekrar. [Doğruladım] Öncelik: yüksek**
- 290 sayfada başlık ana sayfa başlığıyla aynı (ör. `sayfa/oshibori/`, `sayfa/rulo-islak-havlu/`, tüm blog yazıları).
- 308 sayfada açıklama ana sayfa açıklamasıyla aynı.
- Öneri: Her ürün ve blog sayfasına özgün başlık (ürün adı + hedef) ve açıklama yazılsın.

**4.3 hreflang, canonical, Open Graph yok. [Doğruladım] Öncelik: yüksek**
- Hiçbir sayfada `hreflang`, `rel=canonical` veya `og:title` yok. On dilli bir site için hreflang kritik. Paylaşımda (WhatsApp, LinkedIn) önizleme kartı da boş çıkar.
- Öneri: Her sayfaya dil karşılıkları, kanonik adres ve Open Graph etiketleri eklenmeli.

**4.4 robots.txt ve sitemap.xml yok. [Doğruladım] Öncelik: orta**
- Öneri: Canlı alan adı için sitemap ve robots dosyası eklenmeli.

**4.5 Yapılandırılmış veri (JSON-LD) görsel adresi bozuk. [Doğruladım] Öncelik: orta-yüksek**
- Nerede: 275 ürün ve blog sayfası (10 dilde). Örnek: `sayfa/logolu-islak-mendil/`.
- Sorun: "image": "https://www.hijyenlab.comhttps://ayyildizmail-sudo.github.io/…" — iki adres birleşmiş, görsel bağlantısı geçersiz.
- Öneri: Görsel adresi oluşturan kodda birleştirme hatası düzeltilsin. Google'ın yapılandırılmış veri test aracıyla kontrol edilsin.

**4.6 Ana sayfada işletme bilgisi (Organization/LocalBusiness) yok. [Doğruladım] Öncelik: düşük-orta**
- Sadece SSS (FAQPage) var. Firma adı, adres, telefon ve logo için işletme yapısal verisi eklenebilir.

**4.7 Görsel ve yükleme boyutu. [Doğruladım] Öncelik: orta**
- Ana sayfa: yaklaşık 0,9 MB, HTML yaklaşık 226 KB (satır içi kod). Yerel ölçümde LCP yaklaşık 0,5 saniye; gerçek ağda daha yüksek olur.
- Atölye: ilk yüklemede yaklaşık 2 MB ve 168 istek. Atölyenin ürün şablonları 1,2–1,6 MB PNG dosyaları (`assets/bm21-approved-blank.png` vb.). Kaynakta bunlar var; ürün değiştiğinde bunların yüklenip yüklenmediği [Şüphe] doğrulanmalı. Yüklenirse mobil yavaşlar. WebP'ye çevirmek önerilir.

**4.8 Bağlantılar ve dosyalar. [Doğruladım] Öncelik: düşük (olumlu)**
- 9.188 bağlantı ve kaynak kontrol edildi. Canlı sayfalarda kırık yok. Sadece `ana-sayfa-taslak/` klasöründe 10 kırık bağlantı var (taslak, aşağıda 5.4).

**4.9 Atölyenin önizlemede API çağrıları 404 veriyor. [Doğruladım] Öncelik: orta (canlıda test)**
- `/api/lead-capabilities` ve benzeri çağrılar statik önizlemede 404 dönüyor. Bu beklenen bir durum, ama canlıda sunucunun çalıştığı ve teklif kaydının düştüğü test edilmeli.

**4.10 Atölye ana yüklemesi iframe ile. [Doğruladım] Öncelik: yüksek (yayın)**
- Ana sayfa atölyeyi `https://ayyildizmail-sudo.github.io/…/cok-dil/` iframe'iyle açıyor. Ana sayfa ayrıca yalnızca `https://atolye.hijyenlab.com` kaynağından gelen mesajları dinliyor. Canlıda iframe adresinin `atolye.hijyenlab.com` olması şart; aksi halde atölye verileri ana sayfaya ulaşmaz.

**4.11 Dış servis ve yapay zekâ. [Doğruladım] Öncelik: —**
- Kaynak kodundaki dış alan adlarında yapay zekâ servisi yok (OpenAI, Anthropic, Gemini vb. aranmış). Atölyedeki logo ve yazı işlemleri tarayıcıda çalışıyor. Kur bilgisi sunucu üzerinden alınıyor. Kuralla uyumlu.

**4.12 Dil etiketleri ve RTL. [Doğruladım] Öncelik: — (olumlu)**
- Her dilde `lang` doğru. Arapça `dir="rtl"`. Yazı tipleri Blinker/Inter, lisans dosyaları var.

---

## 5. Diğer

**5.1 Önizleme artıkları yayında duruyor. [Doğruladım] Öncelik: orta (yayın öncesi temizle)**
- `ONIZLEME_NOTU.md` (iç not, kaynak ve commit bilgisi içeriyor).
- `ana-sayfa/deneme-sicak-soguk/` (5 deneme sayfası, başlıkları "Sıcak · Serin B denemesi" vb.).
- `ana-sayfa-taslak/` (bağlantısız taslak, kırık bağlantılar).
- `ana-sayfa/diller/` (dil önizleme listesi).
- Bağlantıları yok ama erişilebilir. Canlıya geçerken silinmeli ya da engellenmeli.

**5.2 Yönetim paneli kodu halka açık klasörde. [Doğruladım] Öncelik: orta**
- `cok-dil/admin-panel.js` ve `/api/admin/leads` çağrıları halka açık dosyalarda. Public atölye sayfası bu dosyayı yüklemiyor (kontrol edildi). Sunucu tarafında yetki kontrolünün çalıştığı doğrulanmalı.

**5.3 İçerik iddiaları kaynak istiyor. [Şüphe] Öncelik: orta**
- "ISO 14001:2026" (TR, EN, DE ana sayfa). ISO 14001'in yaygın sürümü 2015. Belge yılı kontrol edilmeli.
- "GMP" ve "Avrupa uygunluk işareti / CE" (TR belgeler bölümü). Bu iddianın kaynağı (belge veya test raporu) doğrulansın.
- "Mikrodalgada ortalama 10 saniyede ısınır" (TR `sayfa/islak-havlu-isiticisi/` ve SSS, benzer ifadeler DE/EN/RO ürün sayfalarında). Ürün güvenliği ve hijyen açısından bir deneme sonucu gerektirir. Kaldırılması ya da doğrulanması önerilir.
- Pantone 2027 renk adı ve kodu (Aqua Splash). Yayım tarihi kontrol edilsin.

**5.4 Süre vaatleri kural dışı. [Doğruladım] Öncelik: orta**
- "Aynı tasarımla tekrar siparişte yaklaşık 20 gün" (TR ve yabancı SSS).
- "Baskısız ürünler 5 günde hazır" (ana sayfa, atölye ve tüm dillerde).
- Bunlar kararlaştırılan teslim kurallarında yok. İşletme tarafından onaylı değilse kaldırılmalı.

**5.5 Koku minimumları ürünler arasında farklı. [Doğruladım] Öncelik: düşük**
- Mendil ve rulo özel kokuda 20.000 adet, Oshibori'de 10.000 adet. Bilerek mi farklı, kontrol edilsin.

**5.6 Kod hijyeni. [Doğruladım] Öncelik: düşük**
- Atölye çeviri sözlüğünde bir kod parçası metin anahtarı olarak yazılmış (`)+' TL':money(...)`). Çeviri aracı düzeltilirse bu da kalkar.
- Atölye sözlükleri "elle düzenlemeyin" notuyla otomatik üretiliyor. Doğru sistem; yeni metin eklerken kaynak dosyadan üretilmeli.

---

## Yayın öncesi kontrol listesi

1. `noindex` etiketlerini kaldır (ana sayfa ve ürün/blog sayfaları). [4.1]
2. Görsel, yazı tipi ve atölye bağlantılarını `github.io`'dan canlı alan adına taşı. Atölye iframe'i `atolye.hijyenlab.com`'a işaret etsin. [4.10, Yüksek]
3. Ürün ve blog sayfalarına özgün başlık ve açıklama yaz; hreflang, canonical, Open Graph ekle; sitemap ve robots dosyası oluştur. [4.2, 4.3, 4.4]
4. Yapılandırılmış veri görsel bağlantısını düzelt. [4.5]
5. İtalyanca başlık ve açıklamayı çevir (yayına gidecekse). [3.7]
6. Yabancı dil atölyesinde fiyat metinlerini kuralla eşleştir; Türkçe "adet", "Ocak", "1 renk" etiketlerini düzelt. [2.2, 3.2, 3.3, 3.4]
7. Teklif süresini tek bir söz olarak yaz ("anında" ya da "2 saat"). [2.4]
8. Kural dışı süre vaatlerini (20 gün, 5 gün) ve kaynaksız iddiaları (ISO 14001:2026, CE, mikrodalga 10 sn) doğrula ya da kaldır. [5.3, 5.4]
9. Önizleme artıklarını (deneme sayfaları, taslak klasörü, iç not) kaldır. [5.1]
10. Ana sayfayı kısalt; telefonda tek birincil düğme ve çerez kutusunu küçült. [1.1, 1.2, 1.5]
11. Atölyeyi açan ana akışı kısalt ve yüklemeyi iyileştir. [2.1, 1.4]
12. Canlıda form ve atölye teklif kaydını uçtan uca test et. [2.5, 4.9]

---

## Ne kadar emin olduğum

- Ekran görüntüleri, meta etiketler, bağlantılar, görseller ve sözlük sayıları: kendim ölçtüm.
- Fiyat metinlerinin yabancı dil atölyesinde ne zaman görüneceği, renk sayısı adımındaki Türkçe etiketler ve Almanca tarih: kaynak kodunda ve açıldığında gördüm, ama tüm adımları tıklayarak tam doğrulamadım.
- İçerik iddialarının (ISO, CE, mikrodalga) doğru olup olmadığı: sadece metin tutarlılığına baktım, gerçeklik kontrolü yapmadım.
- Canlı sunucu davranışı (form kaydı, atölye API'leri): önizlemede test edilemez.

Ek dosyalar (ekran görüntüleri ve betikler): `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/inceleme-haiku/`
