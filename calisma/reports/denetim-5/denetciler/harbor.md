# Harbor B2B: 5. tur denetimi (18 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/harbor/` (aşağıda yalnız dosya adı yazıldı).

## Kimiz

- Harbor B2B: ihracat yapan üreticilere yurt dışından müşteri adayı (lead) getiren web ajansı.
- Bakış açımız: Almanya, Fransa, İspanya ya da Körfez'deki bir otel zincirinin satın almacısı ya da bir distribütör bu siteye geldiğinde güvenip teklif ister mi?
- Bu turda baktıklarımız:
  - Ana sayfa: EN, DE, FR, ES. Masaüstü 1280 px, tablet 820 px, telefon 390 ve 360 px.
  - Ürün sayfaları: EN ve DE rulo, DE Oshibori.
  - EN blog listesi.
  - Atölye yalnız ana sitedeki kutusu ve bağlantısı açısından incelendi.
  - Teslim paketi: `WEBMASTER_TALIMATI.txt`, `hijyenlab-google-sema.html`, `paylasim/`, eklenti (`hijyenlab-kurulum.php`).

## O gün ne demiştik

- **9 Aralık 2026 (2. tur): 7,8 / 10.**
  - Güçlü bulduklarımız: ihracat bilgileri (teslim şekilleri, palet, üretim süresi), çeviri kalitesi ve temiz altyapı.
  - Eksik bulduklarımız: kanıt (sertifika belgesi, referansların ülkesi), ölçüm (atölyenin içi, form) ve B2B kanalı (LinkedIn, dile özel paylaşım görseli).
- **12 Aralık 2026 (4. tur, uzmanlık masaları):** Satış masasında "güven kanıtı zayıf", "numune düğmesi genel forma gidiyor" ve "ölçüm eksik" görüşlerine katıldık.
- **Öncelik verdiğimiz üç yüksek önemli bulgu:**
  - 25: sertifika belgesi yok.
  - 26: atölyede ölçüm yok.
  - 29: LinkedIn yok.

## Bugün ne gördük (eski bulgu tablosu)

| No | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | Referanslarda ülke yok, "her ülkeye ihracat" sözünün kanıtı yok | **Kısmen** | Referans başlığının altına "Some of the hotels, restaurants, institutions and companies we produce custom-printed wet towels for." cümlesi geldi (ana-en-1280-ref.png). Logoların altında şehir ya da ülke yok. Sertifika bölümünde hâlâ yalnız "we ship to any country" yazıyor, ülke adı geçmiyor (ana-en-1280-sert.png). |
| 02 | İlk ekranda tanınan bina önünde dört otel paketi | **Kapsam dışı (kullanıcı kararı)** | KARARLAR madde 3: paketler gerçek müşteri işi. |
| 03 | Atölye farklı yazı tipi ve renkle açılıyor | **Kapsam dışı (atölye ekibi)** | Ana sitedeki atölye kutusu artık sitenin yazı tipi ve renkleriyle görünüyor (ana-en-1280-atolye-kutu.png). Atölyenin içi bu denetimin konusu değil. |
| 04 | Üst menüde teklif düğmesi ve Blog yok | **Düzeldi** | 1280 px üst menü: Products ▾ · Blog · References · Certificates · Contact · petrol renkli "Get a quote" (ana-en-1280-ust.png). |
| 05 | Alt menüde ürünler dağınık sırada | **Duruyor** | EN alt menü sırası: "Get a quote, Products, References, Plain products, Free samples, Certificates, Oshibori, Hot towel warmer BM41, Hot and cold service, Blog, Rolled wet towel, Folded wet towel, Wet wipe". Rulo havlu hâlâ en sonda. |
| 06 | Blog kartlarında aynı görsel tekrar ediyor | **Kısmen** | EN blog listesinde 22 görselden yalnız 2'si iki kez kullanılıyor (`spada-oshibori-sicak-havlu.webp`, `en-custom-printed-wet-wipe-7x12.webp`). |
| 07 | "Scroll down" simgesi fotoğrafa biniyor | **Düzeldi** | Simge iki sütunun arasında, fotoğrafın dışında (ana-en-1280-ust.png). |
| 08 | Atölyede telefonda dar metin sütunu | **Kapsam dışı (atölye ekibi)** | Atölyenin içi. |
| 09 | Telefonda "70–80°C" iki satıra bölünüyor | **Düzeldi** | EN ve DE rulo ile ES ana sayfada büyük "70–80 °C" yazısı tek satırda (360 ve 390 px ölçümü: 1 satır). |
| 10 | "Yukarı çık" düğmesi kartların üstüne biniyor | **Düzeldi** | Telefonda (360/390 px) ekrana sabitlenen tek öğe alt şerit. Tablette yukarı düğmesi sağ altta, içerik dışında (ana-de-820.png). |
| 11 | Tablette ilk ekran metinleri yarım genişlik | **Düzeldi** | 820 px: başlık, iletişim kartları ve iki düğme tam genişlikte (ana-fr-820-ust.png). |
| 12 | Telefonda çerez kutusu ana düğmeyi kapatıyor | **Kısmen** | DE 360 px: "Angebot mit Ihrem Logo anfordern" düğmesi y=667–711 px arasında, çerez kutusu ~697 px'te başlıyor. Düğmenin alt kısmı örtülüyor, metni okunuyor (ana-de-360-ilk-cerezli.png). |
| 13 | Atölye başlığı İngilizce ve Almancada doğal değil | **Kapsam dışı (atölye ekibi)** | Kutudaki ana site başlığı artık doğal: "Design your pack, get your quote" / "Gestalten Sie Ihre Verpackung, erhalten Sie Ihr Angebot". |
| 14 | EN paylaşım görselinde "Custom printed" (çizgisiz) | **Duruyor** | `teslim/hijyenlab-paylasim-1200x630-en.jpg`: "Custom printed wet towels & oshibori" (paylasim-en.png). Sitede "Custom-printed" yazıyor. |
| 15 | Ürün şemasında teklif (offers) alanı yok | **Kapsam dışı (kullanıcı kararı: fiyat yok)** | Talimat 4.6, Search Console'daki "offers eksik" uyarısını webmaster'a önceden anlatıyor. |
| 16 | EN Google başlığı ile sayfanın ana başlığı farklı kelimeyi hedefliyor | **Düzeldi** | Google başlığı "Custom Wet Wipes & Refresher Towels Manufacturer". Ana başlık (H1) "Manufacturer of custom-printed wet towels, wet wipes and oshibori". |
| 17 | TR başlık için iki çelişen talimat | **Düzeldi** | `EK_AYRINTILI_TALIMAT.txt` ilk satırı: "GEÇERSİZ (ARŞİV)… HİÇBİR adımını uygulamayın". Tek kaynak `WEBMASTER_TALIMATI.txt`. |
| 18 | Şirket bilgisi yabancı dillerde Türkçe, yabancı iletişim kaydında telefon yok | **Duruyor** | `hijyenlab-google-sema.html`: tek "Organization" kaydı. Açıklaması "İstanbul merkezli logolu rulo ıslak havlu…", ürün adları Türkçe. Yabancı dil `contactPoint` kaydında yalnız e-posta var, `telephone` yok. |
| 19 | Blog listesinin başlığı yalnız "Blog", tarihler aynı | **Kısmen** | Başlık artık "Blog · Wet Towels, Oshibori & Hot Towel Guide", H1 "Wet towel guide and blog". `blog-diller/en` içindeki 21 yazının tarihi hâlâ `"datePublished": "2026-12-06"`. |
| 20 | Gizlilik penceresindeki alt başlıklar sayfa başlıklarına karışıyor | **Düzeldi** | EN ana sayfada 12 H2 var ve gizlilik penceresinden yalnız "Privacy notice" görünüyor. |
| 21 | ~100 KB stil kodu her sayfaya gömülü | **Düzeldi** | EN ana sayfada gömülü stil 9,8 KB, toplam HTML 148 KB (eskiden 226 KB). |
| 22 | Dil seçici ürün sayfasından o dilin ana sayfasına gidiyor | **Düzeldi** | `sayfa/en/roll-wet-towels/` içindeki "Deutsch" bağlantısı → `sayfa/de/feuchte-rolltuecher/`. |
| 23 | İlk ekranda seçili olmayan sekmelerin karşıtlığı düşük | **Düzeldi** | Sekme sırası kalktı. Yerine koyu zeminli tek etiket var ("For hotels", ana-en-1280-ust.png). |
| 24 | Pantone yıl etiketleri gri ve okunması zor | **Düzeldi** | Yıl yazılarının rengi artık rgb(95,107,118). Beyaz zeminde karşıtlık yaklaşık 5,3:1 (gereken en az 4,5:1). |
| 25 | Sertifika belgesi, numarası ya da kuruluşu yok | **Kapsam dışı (kullanıcı kararı)** | KARARLAR: "Seçilmedi: … belge PDF'leri". Sertifika bölümünde rozetler duruyor (ana-en-1280-sert.png). |
| 26 | Atölyenin içinde ölçüm yok | **Düzeldi** | `cok-dil/yd/atolye-events.js` var. Talimat 3.1'de hl_atolye_logo, _urun, _teklif, _talep, _numune, _whatsapp, _paylas ve _isitici olayları sayılıyor. |
| 27 | Form ve e-posta tıklaması "önemli etkinlik" değil | **Düzeldi** | `WEBMASTER_TALIMATI.txt` 3.1: hl_form, hl_numune, hl_whatsapp, hl_telefon, hl_eposta, hl_atolye… "Önemli etkinlik". |
| 28 | Form "sizi arayacağız" diyor ama WhatsApp açıyor; telefon alanında örnek yok | **Kısmen** | Yabancı form artık e-postayla gidiyor. Alanlar: Business name, E-mail, Country, Phone (optional). Metin de buna uygun: "your message reaches us by e-mail and we reply to you by e-mail" (ana-en-1280-iletisim.png). Telefon alanında ülke kodu örneği hâlâ yok (EN, DE, FR, ES formlarında `placeholder` boş). |
| 29 | LinkedIn şirket sayfası yok | **Duruyor** | Ana sayfada yalnız `instagram.com/hijyenlab` ve `x.com/hijyenlab` bağlantıları var. Şema `sameAs` alanında LinkedIn yok. Talimat: "LinkedIn şirket sayfası … açılınca … ekleyelim". |
| 30 | Paylaşım görseli yalnız TR ve EN | **Düzeldi** | `teslim/paylasim/` klasöründe 306 dosya var: her dilin ana sayfa kartı (`hijyenlab-paylasim-1200x630-de.jpg` …) ve blog kartları. |
| 31 | Blogda paylaş ya da bağlantı kopyala yok | **Duruyor** | EN blog yazısında LinkedIn paylaşım bağlantısı, "Copy link" ya da `navigator.share` yok. |

**Özet:** 31 eski bulgunun 14'ü düzeldi, 5'i kısmen düzeldi, 5'i duruyor. 7'si kullanıcı kararı ya da atölye ekibinin işi olduğu için kapsam dışı. Üç yüksek önemli bulgumuzdan biri düzeldi (26, ölçüm). Biri kullanıcı kararıyla kapandı (25, sertifika belgesi). LinkedIn (29) yayından sonraya kaldı.

## Yeni bulgular

### Y-H1. Atölye kutusu yabancı alıcıya "fiyatı görün" diyor, oysa fiyat gösterilmiyor (yüksek)
- **Nerede:** Bütün yabancı dillerin ana sayfasındaki "Design your pack, get your quote" kutusu. Kutudaki görsel ve video (`site-gorsel/atolye-onizleme-<dil>.webp`, `atolye-kapak-<dil>.mp4`).
- **Ne görülüyor:** 3. adımın başlığı her dilde fiyat sözü veriyor (onizleme-de.png, onizleme-fr.png, onizleme-adim3-diller.png):
  - EN "See your price", DE "Preis sehen", FR "Voyez votre prix"
  - ES "Vea su precio", IT "Vedete il prezzo", RU "Узнайте цену", RO "Vedeți prețul"
- **Neden sorun:**
  - Kullanıcı kararı: sitede fiyat yok.
  - Yabancı atölye de fiyat göstermiyor. Metni şöyle: "Our team will quote the price and shipping for your country."
  - Kutunun kendi yazısı da "your quote follows within 2 hours" diyor.
  - Yurt dışındaki satın almacı fiyatı göreceğini sanıp logosunu yükler, fiyat göremeyince sözün tutulmadığını düşünür. İlk temasta güven kaybı olur.
- **Öneri:**
  - Yalnız 3. adımın yazısı değişsin, çizim aynı kalsın: "Get your quote" / "Angebot erhalten" / "Recevez votre devis" / "Reciba su presupuesto" / "Ricevete il preventivo" / "Получите предложение" / "Primiți oferta".
  - Görselin altındaki "Angebot bereit" / "Devis prêt" yazısı zaten doğru.
  - Türkçe kutudaki "Fiyatı görün" yazısı Türkçe atölyenin akışına göre ayrıca değerlendirilsin.

### Y-H2. Ürün sayfalarında nakliye için gereken paket bilgisi yok (orta)
- **Nerede:** Ürün sayfalarının teknik tablosu. Örnek: `sayfa/en/roll-wet-towels/`, `sayfa/de/oshibori-tuecher/`.
- **Ne görülüyor:**
  - Tabloda ölçü, malzeme, koku, en az sipariş, koli içi adet ve süre var.
  - Şunlar yok: koli ölçüsü, koli ağırlığı, palet ağırlığı ve ölçüsü, teslim şekilleri (EXW/FCA/FOB/CIF/DAP).
  - EN rulo sayfasında "EXW", "Incoterm" ve "Euro pallet" 0 kez geçiyor. Bu bilgiler yalnız ana sayfanın SSS bölümünde var ("Euro pallets (120×80 cm, approx. 350 kg per pallet)").
- **Neden sorun:** İthalatçı ya da distribütör nakliye fiyatı almak için ilk iş koli ölçüsünü ve ağırlığını sorar. Google'dan doğrudan ürün sayfasına gelen alıcı bu bilgiyi göremiyor.
- **Öneri:** Teknik tabloya "Packing & shipping" satırı eklensin. Örnek: "36 cartons per Euro pallet (120×80 cm, approx. 350 kg) · EXW, FCA, FOB, CIF or DAP". Koli ölçüsü ve ağırlığı biliniyorsa onlar da yazılsın. Fiyat bilgisi gerekmez.

### Y-H3. Şirket bilgisinde (şema) yabancı diller için telefon ve yabancı dilde açıklama yok (orta)
- **Nerede:** `teslim/hijyenlab-google-sema.html`.
- **Ne görülüyor:** Yabancı dillerin B bloklarında yalnız `WebSite` kaydı var. Bütün diller tek bir Türkçe `Organization` kaydına bağlanıyor. Yabancı `contactPoint` kaydında telefon yok.
- **Neden sorun:** Kullanıcı kararına göre WhatsApp ve telefon birinci iletişim kanalı. Google'ın bilgi panelinde yabancı aramalarda numara çıkmayabilir, açıklama da Türkçe görünebilir.
- **Not:** Bu, eski 18 numaralı bulgunun devamı. Önemini düşükten ortaya çıkardık, çünkü artık LinkedIn de ertelendi ve yabancı alıcının şirketi doğrulayacağı yol daha da azaldı.
- **Öneri:**
  - Yabancı `contactPoint` kaydına `"telephone": "+90-542-569-98-69"` eklensin.
  - `Organization.description` İngilizce yazılsın (ya da `description` her dil için ayrı verilsin).

### Y-H4. Yabancı dillerde telefon numarası yalnız alt bilgide (düşük)
- **Nerede:** EN, DE ve AR ana sayfa.
- **Ne görülüyor:**
  - `tel:` bağlantısı Türkçe ana sayfada 7 kez, EN, DE ve AR ana sayfada 1'er kez (yalnız alt bilgide) geçiyor.
  - İlk ekranda ve "Reach us the easy way" bölümünde WhatsApp ve e-posta kartları var, telefon yok (ana-en-1280-iletisim.png).
- **Öneri:** Bilinçli bir tercihse dokunmayın. Değilse iletişim bölümünde e-posta kartının altına numarayı tek satır olarak yazın: "+90 542 569 98 69 (WhatsApp / phone)". Yurt dışı alıcı numarayı bir bakışta görür.

### Y-H5. Eklentinin yönetim mesajında düğme rengi hâlâ "turuncu" yazıyor (düşük)
- **Nerede:** `hijyenlab-kurulum.php` 543. satır.
- **Ne görülüyor:** Mesaj "… menüde turuncu "Fiyat alın" düğmesi açıldı" diyor. Oysa düğme petrol mavisi (`#007c91`, aynı dosyanın 168. satırı).
- **Neden sorun:** Webmaster turuncu düğme arar, bulamayınca kurulumun eksik kaldığını sanabilir.
- **Öneri:** Mesajdaki "turuncu" kelimesi "petrol mavisi" olsun.

## Güçlü yönler

- **İhracat bilgisi her dilde aynı ve doğru.** Ana sayfadaki SSS bölümünde şunlar 11 dilde aynı:
  - en az 1 palet (36 koli), karışık palet
  - Euro palet (120×80 cm, ~350 kg)
  - EXW/FCA/FOB/CIF/DAP
  - "~25 gün + nakliye", tekrar siparişte ~20 gün, baskısız ürünlerde 5 gün
  - numune ücretsiz, kargosu müşteriye ait

  Ürün tablolarında da "international shipping not included" yazıyor.
- **Yabancı alıcının formu artık ona göre.** İşletme adı, e-posta ve ülke soruluyor, cevap e-postayla geliyor. Yanında "Send via WhatsApp" seçeneği var. Avrupalı satın almacı için doğru kurgu.
- **Ölçüm kapandı.** Ana sitedeki tıklamalar, form, atölyenin içindeki adımlar (logo, ürün, teklif, talep, numune) ve reklam kaynak kodu Analytics'e gidiyor. Talimat hangisinin "önemli etkinlik" olacağını tek tek yazıyor.
- **Menü ve yol bulma güçlü.**
  - Her dilde üst menüde ürünler açılır menüsü, Blog ve petrol renkli "Get a quote" var.
  - Ürün sayfasındaki dil seçici aynı ürünün diğer dildeki sayfasına gidiyor.
  - Ürün ve blog sayfalarında telefonda WhatsApp + E-posta alt şeridi var. 360 px'te de taşma yok (genişlik 360 = ekran).
- **Paylaşım kartları her dilde kendi dilinde.** Ana sayfa, ürün ve blog için toplam 306 kart hazır. WhatsApp ya da LinkedIn'de paylaşılan bağlantı alıcının dilinde görünecek.
- **Başlıklar ve sayfa yapısı temiz.** Google başlığı ile H1 aynı kelimeleri hedefliyor. Gizlilik penceresi başlık yapısını bozmuyor. Gömülü stil 100 KB'tan 10 KB'a indi.
- **Tablet ve telefon düzeni oturmuş.** 820 px'te ilk ekran tam genişlikte. "70–80 °C" tek satırda. Masaüstünde iletişim kartları ve düğmeler eşit genişlikte.

## Puan: o gün → bugün

**7,8 → 8,6 / 10 (+0,8)**

- **Puanı artıranlar:**
  - O gün öne çıkardığımız üç ana eksikten "ölçüm" tamamen kapandı (26, 27).
  - B2B kanalının yarısı kapandı: dile özel paylaşım görselleri (30).
  - Yabancı alıcı için e-posta formu, üst menüde teklif düğmesi, dil seçicinin doğru sayfaya gitmesi ve başlıkların toparlanması da puanı artırdı.
  - 31 eski bulgunun 14'ü tamamen düzeldi.
- **Puanın daha yükselmesini engelleyenler:**
  - Yurt dışı alıcı için "kanıt" tarafı hâlâ ince: referanslarda ülke yok, LinkedIn yok. Sertifika belgesi kullanıcı kararıyla yok; bunu puandan düşmedik.
  - Atölye kutusu yabancı alıcıya görmeyeceği bir fiyatı vaat ediyor (Y-H1). Bu tek başına ilk temas güvenini zedeleyebilecek bir uyumsuzluk.
  - Ürün sayfalarında nakliye için gereken paket bilgisi eksik (Y-H2).
- **9'un üstüne çıkmak için:** Y-H1'deki adım yazısı değişmeli, ürün tablolarına paket ve teslim şekli satırı eklenmeli, şemaya yabancı telefon girmeli. Yayından sonra LinkedIn sayfası açılıp siteye bağlanmalı.

## Tek cümlelik görüş

Site artık bir ihracatçının ihtiyaç duyduğu bilgi, form ve ölçümün neredeyse tamamını veriyor. Yayından önce atölye kutusundaki "fiyatı görün" sözü "teklifinizi alın" olarak düzeltilmeli. Yayından sonra da LinkedIn ve ülke kanıtıyla yurt dışı alıcının güveni tamamlanmalı.
