# Harbor B2B: Tasarım Atölyesi denetimi (2. tur)

Tarih: 22 Aralık 2026 · Denetçi: Harbor B2B (ihracat ve firmalar arası satış)

- Kanıt klasörü (ekran görüntüleri ve metin dökümleri, hepsi deviceScaleFactor 1):
  `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/harbor/`
- Test betikleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/harbor/` (h1–h26.js)
- Aşağıda kanıt dosya adları bu iki klasöre göredir.

---

## Kimiz

- İhracat ve firmalar arası (B2B) satış bakışı: palet ve koli kuralları, yurt dışı teklif formu, numune, tekrar sipariş, yabancı müşterinin satış ekibine ulaştırdığı bilginin işe yarar olup olmadığı.
- Atölyeyi yurt dışındaki bir otel zinciri satın almacısı ve Türkçe konuşan ama yurt dışında teslim isteyen bir müşteri gibi kullandık.
- Kod yalnızca bir davranışın nedenini anlamak için okundu; hiçbir dosya değiştirilmedi, gerçek talep gönderilmedi.

## Nasıl denetledik

- Ortam: yerel önizleme kopyası (`cok-dil/` ve ana sitenin yabancı dil çerçevesinin açtığı `cok-dil/yd/`), tarayıcı yardımcısı `d5/ac.js` (dış istekler kesik). Playwright + Chromium.
- Ekranlar: telefon 390×844 ve 360×740 (bir turda dokunmatik telefon öykünmesiyle), tablet 768×1024, masaüstü 1280×800.
- Diller: TR (normal ve "Teslim yeri: Yurt dışı" modu `?lang=tr&teslim=yurtdisi`), EN, DE, RU, AR tam akış; teklif formu 10 yabancı dilin hepsinde (en, de, fr, es, ru, ro, ar, el, bg, it) tarandı.
- Ürünler: 25×30 rulo (BM12), ıslak mendil (BM21), oshibori; logolu ve baskısız.
- Açılış: doğrudan adres ve ana sitedeki çerçeve (iframe: sayfanın içine gömülü ikinci sayfa) `ana-sayfa/de/#hl-atolye-uygulama` (telefon), `ana-sayfa/en/#hl-atolye-uygulama` (masaüstü).
- Test logosu: Python PIL ile ürettiğimiz mavi "TESTCO" PNG ve şeffaf PNG.
- Akış: logo yükle → onayla → arka yüz boş → koku (standart ve "Diğer" özel koku) → yurt dışı teklif formu → koli sayısı denemeleri (1, 10, 35, 36, 37, 36,5, 0, −3, 2001) → "WhatsApp ile sor" mesajı; numune formu (EN, DE, TR, TR-yurt dışı); tekrar sipariş bağlantısı (TR ve EN); tarayıcı geri/ileri tuşu (EN).
- WhatsApp ve form gönderimleri yakalandı, dışarı gitmedi. Önizlemede sunucu olmadığından "Send my quote request" çalışmıyor; bu bulgu sayılmadı.

---

## 9 Aralık bulguları bugün (önce → sonra)

| Kod | 9 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku TR 20.000, YD 2 palet (yanlış) | TR: "Farklı koku en az 10.000 adet · Adedi 10.000 yap (40 koli)". EN: "at least 1 pallet (36 cartons = 9,000 pcs) · Set to 36 cartons (1 pallet)". Ana sitenin `yd` çerçevesinde de aynı | Düzeldi | h7.js, h7y.js çıktısı; `diger-en-OSHIBORI.png`, `diger-tr-OSHIBORI.png` |
| Y1 | YD'de "2 palet" metniyle "20.000 (50 koli)" düğmesi çelişiyor | DE "Auf 72 Kartons setzen (2 Paletten)", FR "Passer à 72 cartons (2 palettes)", TR-yurt dışı "Koli sayısını 72 yap (2 palet)". Özel koku seçilince form 72 koliyle açılıyor, daha azı yazılınca 72'ye çıkıyor | Düzeldi | `diger-de-BM12.png`, `diger-fr-BM21.png`, `form-de-BM12-other.json` |
| Y2 | YD'de Türkçe kalıntılar | Teklif formunda 10 dilin hiçbirinde görünen Türkçe yok. Konsol hâlâ "eksik çeviri" bildiriyor ("Türkiye geneli · Bodrum teslimatta ücretsiz", "Kargo Türkiye geneli fiyatla dahildir…"). EN tekrar sipariş kartında "Koku: Limon" Türkçe kalıyor (yeni bulgu 8) | Kısmen | `form-*-BM12-std.json` ("turkce": []), h1.js konsol çıktısı, `tekrar-en-390.png` |
| Y3 | Geri tuşu atölyeden çıkarıyor | EN: teklif → koku → arka yüz → tasarım adım adım geri gidiyor; çıkışta tarayıcı uyarısı açılıyor; ileri tuşunda firma adı ve koli sayısı korunuyor | Düzeldi | h22.js çıktısı |
| Y4 | Açılışta zıplama | Uzmanlık dışı, ölçülmedi | Kapsam dışı | — |
| Y5 | Sayfa ağırlığı | Uzmanlık dışı, ölçülmedi | Kapsam dışı | — |
| Y6 | Çerçeve sabit yükseklikte, çift kaydırma, çerez bandı örtüyor | DE telefon: çerçeve 717 px, içerik 1.987 px. EN masaüstü: çerçeve 800 px, içerik 1.800 px. Telefonda çerez bandı (83 px) + "Weiter auf der Seite ↓" balonu + yardım çubuğu formun altını örtüyor | Kısmen | `ifr-de-390-teklif.png`, `ifr-en-1280-teklif.png`, h17.js |
| Y7 | "Fiyatınız" başlığı altında fiyat yok | TR teklif adımında fiyat dökümü (ürün bedeli, klişe, kargo, toplam) bilgi formundan önce var | Düzeldi | `tr-teklif.txt`, `tr-teklif-390.png` |
| O1 | TR numune formunda kargo bilgisi yok | TR formda hâlâ kargo satırı yok; "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler" metni kodda duruyor. YD ve TR-yurt dışı formunda "kargo ücreti alıcıya aittir" doğru | Duruyor | `numune-tr.txt`, `numune-en.txt`, `numune-tr-yd.txt` |
| O2 | 15 gün geçerlilik ekranda yok | Yurt dışı akışında fiyat ve geçerlilik yok; TR uzmanlık dışı | Kapsam dışı | — |
| O3 | Sayı ve tekil/çoğul tutarsızlığı | 1 koli yazınca: EN "1 cartons", DE "1 Kartons", FR "1 cartons … palette(s)", ES "1 cajas", RO "1 baxuri", EL "1 κιβώτια", IT "1 cartoni", BG "1 кашона". EN tekrar sipariş kartı "Previous quantity: 5.200" (Türkçe biçim). 36 koli için "1 pallet" tekili doğru | Kısmen | `form-*-BM12-std.json` (c1 alanı), `tekrar-en-390.png` |
| O4 | Müşteriye teknik iç mesajlar | Yurt dışı formunda görülmedi; TR uzmanlık dışı | Kapsam dışı | — |
| O5 | Taslak geri yüklemede sahte "Ürün değişti" | Bu turda denenmedi | Denenemedi | — |
| O6 | Küçük/bulanık görsel uyarısı | Uzmanlık dışı | Kapsam dışı | — |
| O7 | YD'de minimum altı koli anında uyarı vermiyor | Artık anında uyarı var ("This is below 1 pallet (36 cartons)…"). Ama alan hatalı işaretlenmiyor (aria-invalid boş), gönder düğmesi 1 koliyle de etkin, WhatsApp mesajı "Number of cartons: 1 (400 pcs)" diye gidiyor | Kısmen | `en-1koli.png`, `en-10koli.png`, h2.js çıktısı |
| O8 | Masaüstünde "Logo yükle" ilk ekranda değil | Uzmanlık dışı | Kapsam dışı | — |
| O9 | Üç eşit mavi düğme | TR sonuçta tek birincil "WhatsApp'tan gönder" | Düzeldi | `tr-sonuc.txt`, `tr-sonuc-390.png` |
| O10 | AR'da ok yönleri | Koku adımında "→ العودة إلى الوجه الخلفي" sağdan sola doğru; AR teklif formu düzgün aynalanmış | Düzeldi | h25.js çıktısı, `form-ar-360.png` |
| O11 | TR WhatsApp mesajında "Ürün bedeli" yok | TR iç satış mesajı, uzmanlık dışı (ekranda "Ürün bedeli 5.200 × 2,90 TL" satırı var) | Kapsam dışı | `tr-sonuc.txt` |
| D1–D6 | Dokunma alanı, dosya seçici, klavye, erişilebilirlik, kargo satırı, galeri | Uzmanlık dışı | Kapsam dışı | — |
| D7 | YD formunda ülke kendiliğinden seçiliyor | Duruyor: İngilizce (ABD) tarayıcıyla DE, FR, RU, AR… formlarının hepsinde "Vereinigte Staaten / États-Unis / Соединенные Штаты" hazır seçili ve WhatsApp mesajına "Country: United States" yazılıyor; müşteri ülke seçmese de | Duruyor | `form-*-BM12-std.json` (wa alanı), `form-en-1280.png` |
| D8–D11 | Çerçeve başlığı, oshibori notu, çift daire, konsol | Uzmanlık dışı (konsol çeviri uyarıları için Y2'ye bakın) | Kapsam dışı | — |

Tavsiyelerden benim alanıma giren 11. madde ("minimumları yurt dışında adet olarak da yazın") yapılmış: her ekranda "1 pallet = 14,400 pcs" ve "36 cartons × 400 pcs = 14,400 pcs" satırları var.

---

## Yeni bulgular

### 1. Baskısız üründe yabancı dillerde "en az 1 koli" yazıyor, hemen altında "en az 1 palet" (yüksek)
- Kural: yurt dışında en az 1 palet (36 koli), tek koli satış yok.
- Adres ve adım: `cok-dil/?lang=en` → "Unprinted" seç.
- Ekranda üst üste iki cümle: "No printing plate charge. **Min. 1 carton.**" ve "The minimum order is **1 pallet (36 cartons)**."
- 10 yabancı dilin hepsinde aynı: DE "Mindestens 1 Karton", FR "Minimum 1 carton", ES "Mínimo 1 caja", RU "Минимум 1 коробка", RO "Minimum 1 bax", AR "كرتونة واحدة على الأقل", EL "Τουλάχιστον 1 κιβώτιο", BG "Минимум 1 кашон", IT "Minimo 1 cartone". TR-yurt dışı modunda da "En az 1 koli."
- Kanıt: `baskisiz-en-1koli.png`, h15.js çıktısı (11 satır).
- Öneri: Yabancı dilde ve TR-yurt dışı modunda baskısız ürün satırından "en az 1 koli" kısmını kaldırın, "Klişe bedeli yok · en az 1 palet (36 koli)" yazın. TR içi akışta "en az 1 koli" kalabilir.

### 2. Tek ürün için 1 koli bile teklif isteği olarak gönderilebiliyor; "aynı palete başka ürün" bilgisini yazacak yer yok (yüksek)
- Kural: en az 1 palet; farklı ürünler aynı palette birleşebilir (KARARLAR madde 2).
- Adım: `cok-dil/?lang=en` → logo → onay → koku → teklif → "Number of cartons" = 1.
- Ekran: "1 cartons × 400 pcs = 400 pcs (0.03 pallets)" ve bilgi notu "This is below 1 pallet… You can combine it with other products on the same pallet". Gönder düğmesi etkin (h2.js: `"dis": false`), alan hatalı işaretlenmiyor. WhatsApp mesajı: "Number of cartons: 1 (400 pcs)".
- Form tek ürün soruyor; müşterinin "kalan 35 koliyi mendil yapın" diyebileceği bir alan ya da ikinci ürün ekleme yolu yok. Satış ekibine palet kuralına uymayan ve nedeni yazmayan talepler gelir.
- Kanıt: `en-1koli.png`, `en-10koli.png`, h2.js çıktısı.
- Öneri: 36 kolinin altındaysa ya gönderimi durdurun ("Minimum 1 pallet") ya da zorunlu bir seçim isteyin: "Bu ürünü aynı palette başka ürünlerle birleştireceğim" + "Diğer ürünler ve koli sayıları" metin alanı. Bu bilgi WhatsApp mesajına ve talebe de yazılsın.

### 3. Tekrar sipariş kartı 25 gün yazıyor; kural 20 gün (yüksek)
- Kural: tekrar sipariş 20 gün (ana sitenin EN ürün sayfaları da "~20 days for repeat orders" diyor).
- Adım: TR teklifi tamamla → "Paylaş / indir" içindeki tekrar sipariş bağlantısını aç (`cok-dil/?lang=tr#tekrar=…`).
- Ekran: "Tekrar sipariş · HL-HKHNBU … **Bugün onaylarsanız tahmini teslim: 16 Ocak 2027 (25 takvim günü).**" (22 Aralık + 25 gün.)
- Aynı bağlantı `lang=en` ile açılınca: "Production time 25 days."
- Kanıt: `tekrar-tr-390.png`, `tekrar-tr.txt`, `tekrar-en-390.png`, h20.js / h21.js çıktısı.
- Öneri: Tekrar sipariş kartında "yaklaşık 20 gün" (yurt dışında "20 gün üretim + nakliye") ve buna göre hesaplanmış tarih gösterin.

### 4. Yabancı dillerde tek iletişim yolu WhatsApp ve telefon; e-posta yolu yok (yüksek)
- Kural: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide.
- `cok-dil/?lang=en` (ve DE, AR…): her ekranın altında sabit çubuk "Would you like some help?" + WhatsApp + "Call HijyenLab: 0 (542) 569 98 69" (`tel:+905425699869`). Numara Türkiye içi biçimde (başta 0, ülke kodu yok); yurt dışından bu biçimle aranamaz. Ana sitenin `yd` çerçevesinde de aynı.
- Teklif formunun hata yedeği de WhatsApp'a yönlendiriyor: "The request form is not available right now. Please message us on WhatsApp." (Önizlemede sunucu olmadığı için görüldü, ama canlıda da her hata durumunda bu metin çıkar.)
- Numune formu (EN, DE): yalnız "Send via WhatsApp"; e-posta alanı yok.
- Kanıt: h16.js çıktısı, `form-en-1280.png`, `numune-en.png`, h2.js çıktısı.
- Öneri: YD'de çubuğa "E-posta ile sorun" (info@hijyenlab.com veya form) koyun, telefonu çubuktan kaldırın; hata metinlerini "Please e-mail us at info@hijyenlab.com" yapın; "Ask on WhatsApp" düğmesini ikincil bağlantıya indirin.

### 5. Yurt dışı numune formu ihracat için eksik bilgi topluyor (yüksek)
- Kural: yurt dışında numune ücretsiz, kargo müşteriye ait.
- Adım: `cok-dil/?lang=en` → "Request free samples" → doldur → "Send via WhatsApp".
- Formda yalnız ad, telefon, adres var. Ülke, firma adı, e-posta ve kargo ödemesinin nasıl yapılacağı (ör. kendi kurye hesap numarası) sorulmuyor.
- Oluşan mesaj: "Hello, I would like to request free samples. Full name: John Buyer / Phone: +49 30 1234567 / Address: Hauptstr. 1, 10115 Berlin / Products… / My fragrance preference: No preference". Ülke ve firma yok; kargo ücretini kimin, nasıl ödeyeceği belirsiz kalıyor.
- Kanıt: `numune-en.png`, `numune-en.txt`, h13.js çıktısı.
- Öneri: YD numune formuna Ülke (zorunlu), Firma adı, E-posta (zorunlu) ve "Kargo: kendi kurye hesabımı kullanacağım (hesap no) / kargo bedelini teklif edin" seçimini ekleyin; gönderim e-posta/form ile olsun.

### 6. Yurt dışı WhatsApp teklif mesajında tasarım ve teklif kodu yok (orta)
- Adım: EN teklif adımı → "Ask on WhatsApp".
- Mesaj: ürün, koli, koku, ülke var; logo görseli, renk sayısı, zemin rengi ya da bir teklif kodu yok. Teklif adımında JPG indirme de yok (yalnız tasarım adımında "Share / download"). `HijyenLabReorder.code()` YD akışında boş dönüyor (h24.js: `code null`).
- Sonuç: Satış ekibi baskılı ürüne fiyat verebilmek için logoyu yeniden istemek zorunda.
- Kanıt: h1.js çıktısı (wa alanı), h24.js çıktısı.
- Öneri: YD teklif adımına "Tasarımı indir (JPG)" ekleyin ve mesaja bir teklif kodu ile "renk sayısı · zemin" satırı yazın; TR'deki gibi telefonda paylaşım menüsüyle görsel mesaja eklensin.

### 7. Yurt dışı teklif formunda nakliye fiyatı için gerekli bilgiler yok (orta)
- Ekran "The shipping time will be stated in your quote" diyor, ama formda yalnız ülke soruluyor. Teslim şehri/limanı, istenen teslim şekli (ör. fabrikada teslim, limana teslim, kapıya teslim) ve istenen tarih sorulmuyor.
- Koli ölçüsü ve ağırlığı da atölyede yok: ana sitenin EN ürün sayfası "Carton 20×40×60 cm, approx. 10 kg · 1 pallet … approx. 195 cm high" diyor; atölyede palet yüksekliği yalnız resmin alt metninde ("height approx. 195 cm"), ekranda görünmüyor.
- Kanıt: `form-en-1280.png`, `en390-teklif.txt`, `sayfa/en/roll-wet-towels/index.html`.
- Öneri: Forma "Teslim şehri / liman" ve "Teslim şekli" (açılır liste, isteğe bağlı) ekleyin; palet notunun altına "Koli 20×40×60 cm · yaklaşık 10 kg (oshibori 14 kg) · palet yüksekliği yaklaşık 195 cm" satırını ana siteyle aynı yazın.

### 8. Yurt dışı müşteri için tekrar sipariş yolu yok; TR bağlantısı yabancı dilde karışık açılıyor (orta)
- YD teklif adımında tekrar sipariş bağlantısı ya da kodu üretilmiyor (h24.js). Ana sitenin EN sayfaları "~20 days for repeat orders" diye tekrar siparişi öne çıkarıyor.
- TR bağlantısı `lang=en` ile açılınca: "25 × 30 cm Rolled Wet Towel · **Koku: Limon** · Previous quantity: **5.200**", adet kutusu adet cinsinden ve en az 5.200 (TR kuralı), palet/koli yok. WhatsApp mesajı "Quantity: 5.200".
- Kanıt: `tekrar-en-390.png`, `tekrar-en.txt`, h21.js çıktısı.
- Öneri: YD talep sonrası bir teklif kodu ve tekrar sipariş bağlantısı verin; YD'de bu kart koli ile çalışsın (en az 36 koli), koku adı ve sayı biçimi dile göre yazılsın.

### 9. TR "Yurt dışı" modunda WhatsApp mesajı talebin yurt dışı olduğunu söylemiyor (orta)
- Adım: `cok-dil/?lang=tr` → "Teslim yeri: Yurt dışı" → teklif (Türkçe tarayıcı).
- Ülke kutusu boş başlıyor (doğru). Müşteri ülke seçmeden "WhatsApp ile sor"a basarsa mesaj: "Merhaba, fiyat teklifi almak istiyorum. / Ürün… / Koli sayısı: 36 (14.400 adet) / Koku: Limon". "Yurt dışı" ya da ülke yok; satış ekibi bunu yurt içi talep sanabilir. (Ekrandaki başlıklar "teklif iste"ye dönüyor, ama mesajın ilk cümlesi dönmüyor.)
- Kanıt: h26.js çıktısı, `tr-yurtdisi-form.png`, `tr-yurtdisi-teklif.png`.
- Öneri: Mesajın ilk satırı "Merhaba, yurt dışı teslim için teklif almak istiyorum." olsun; ülke seçilmeden WhatsApp düğmesi "Önce ülke seçin" uyarısı versin.

### 10. Tekil/çoğul ve terim tutarsızlıkları (düşük)
- 1 koli için çoğul: EN "1 cartons", DE "1 Kartons", ES "1 cajas", RO "1 baxuri", EL "1 κιβώτια", IT "1 cartoni", BG "1 кашона"; FR'de "0,03 palette(s)".
- RO aynı ekranda iki terim: "36 de baxuri" ve "36 de cutii".
- Koli → adet satırı (`#fqUnits`) 13 px, çevresindeki metinler 16 px; müşterinin en çok baktığı hesap en küçük yazıyla duruyor.
- Kanıt: `form-*-BM12-std.json`, `form-ro-BM12-std.json`, `form-en-1280.png`, h27.js çıktısı.
- Öneri: Sayıya göre tekil/çoğul seçen çeviri kalıbı kullanın; RO'da tek terim (bax); hesap satırını gövde yazısı boyutuna çıkarın.

### 11. Ülke listesinde "Turkey/Türkiye" seçilebiliyor (düşük)
- YD formunda ülke listesinde Türkiye var (EN "Turkey"). Türkiye'ye teslim isteyen yabancı dilli müşteri palet kuralıyla ve fiyatsız ilerliyor; TR içi fiyatlı akışa yönlendirilmiyor.
- Kanıt: `en390-teklif.txt` (liste), `foreign-market.js` REGIONS.
- Öneri: Türkiye seçilince "Türkiye'ye teslim için Türkçe atölyede fiyatınızı hemen görebilirsiniz" bağlantısı gösterin (ya da listeden çıkarın).

---

## Güçlü yönler

- Palet mantığı artık doğru ve her yerde aynı: 1 palet = 36 koli; koli içi adetler ana siteyle birebir (rulo 400, 25×25 500, katlı 625, mendil 1.000, oshibori 250); "1 pallet = 14,400 pcs" gibi adet karşılığı her ekranda.
- Özel koku yurt dışında doğru: 2 palet (72 koli), oshibori 1 palet (36 koli); seçilince form kendiliğinden bu sayıyla açılıyor, daha azı yazılınca yükseltiliyor.
- "Farklı ürünler aynı palette birleştirilebilir" cümlesi 10 dilde var (KARARLAR madde 2 ile uyumlu).
- Teslim cümleleri kurala uygun: logolu "Production time 25 days. The shipping time will be stated in your quote."; baskısız "by the pallet, ready in 5 days". 10 dilde aynı anlam.
- Yurt dışında TL, KDV ve Türkiye kargo satırları ekrandan tamamen kaldırılıyor; telefon isteğe bağlı, e-posta zorunlu.
- TR atölyede açılışta "Teslim yeri: Türkiye / Yurt dışı" seçimi var; Türkçe konuşan yurt dışı müşterisi doğru akışa geçiyor.
- YD numune notu doğru: "Samples are free; shipping is paid by the recipient."
- Geri tuşu yurt dışı akışında da adım adım çalışıyor ve girilen firma adı/koli sayısı korunuyor.
- Hiçbir dilde ve ekranda (360, 390, 768, 1280) teklif formunda yana taşma yok; AR formu sağdan sola düzgün.

---

## Puan

**6 / 10**

- Artı: 9 Aralık'ın palet/koli ile ilgili iki ağır bulgusu (K1, Y1) tam düzelmiş; yurt dışı teklif formu palet hesabıyla birlikte 10 dilde tutarlı çalışıyor.
- Eksi: üç kesin kural çelişkisi (baskısız üründe "en az 1 koli", tekrar siparişte 25 gün, yabancı dilde WhatsApp/telefon birinci kanal ve e-posta yolu yok); palet altı tek ürün talepleri açıklamasız gönderilebiliyor; yurt dışı numune formu ve WhatsApp mesajı satış ekibine iş görecek bilgiyi (ülke, firma, e-posta, tasarım, teslim yeri) taşımıyor.

## Tek cümlelik görüş

Atölye palet ve koli hesabını artık doğru yapıyor; ama yayından önce baskısız üründeki "en az 1 koli" yazısı, tekrar siparişteki 25 gün ve yabancı dildeki WhatsApp/telefon önceliği kurala çekilmeli, yurt dışı numune ve teklif mesajına da ülke, firma, e-posta ve tasarım bilgisi eklenmeli.
