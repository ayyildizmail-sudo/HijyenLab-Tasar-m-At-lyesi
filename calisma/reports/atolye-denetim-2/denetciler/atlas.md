# Atlas Dijital: Tasarım Atölyesi denetimi (2. tur)

Tarih: 22 Aralık 2026 · Denetçi: Atlas Dijital (genel dijital ajans)

Kanıt klasörü (ekran görüntüleri, metin dökümleri, indirilen JPG'ler; hepsi deviceScaleFactor 1):
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/atlas/`
Test betikleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/atlas/` (k1–k23.js)
Aşağıda kanıt dosya adları bu klasöre göredir.

---

## Kimiz

- Genel dijital ajans bakışı: dönüşüm (müşterinin talebe kadar gidip gitmediği), kullanılabilirlik, marka ve metin tutarlılığı, çok dilli akış, hız ve görsel düzen.
- Atölyeyi gerçek bir otel satın almacısı gibi baştan sona kullandık; kod yalnız bir davranışın nedenini anlamak için okundu, hiçbir dosya değiştirilmedi.

## Nasıl denetledik

- Ortam: yerel önizleme kopyası (`cok-dil/`), tarayıcı yardımcısı `d5/ac.js` (dış istekler kesik, gerçek talep gitmedi). Playwright + Chromium.
- Ekranlar: telefon 390×844 ve 360×740, iPhone 13 öykünmesi (dokunmatik ve mobil tarayıcı kimliğiyle), tablet 768×1024, masaüstü 1280×800/900.
- Diller: TR tam akış; EN, DE, RU, AR teklif akışı; 11 dilin hepsinde oshibori yazımı; DE/AR/RU numune ve "görsel yüklemeden" yolu.
- Açılış: doğrudan adres (`cok-dil/?lang=..`, `&urun=OSHIBORI`) ve ana sitedeki çerçeve (iframe: sayfa içine gömülü ikinci sayfa) `ana-sayfa/#hl-atolye-uygulama`, `ana-sayfa/en/`, `ana-sayfa/ar/`.
- Test logoları (Python PIL ile ürettik): kırmızı "TESTCO" PNG, şeffaf PNG, SVG, 24×12 px küçük PNG, bulanık PNG.
- Akış: logo yükle → yerleşim → arka yüz → koku (dört koku + "Diğer") → teklif → JPG indir → WhatsApp → tekrar sipariş bağlantısı; numune formu; taslak saklama + sayfa yenileme; tarayıcı geri tuşu; yurt dışı teklif formu (minimum altı koli).
- Ölçümler: kayma puanı (CLS: sayfa açılırken içeriğin ne kadar zıpladığı; 0,1 altı iyi), en büyük içerik görünme süresi (LCP), istek sayısı ve dosya boyutları, yana taşma, dokunma alanı, renk kodları.
- Önizlemeye özgü olanlar (sunucu API'leri, github.io adresi) bulgu sayılmadı.

---

## 9 Aralık bulguları bugün (önce → sonra)

| Kod | 9 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku TR 20.000 / YD 2 palet (yanlış) | TR: "Farklı koku en az 10.000 adet · Adedi 10.000 yap (40 koli)". EN: "at least 1 pallet (36 cartons = 9,000 pcs) · Set to 36 cartons (1 pallet)" | Düzeldi | `osh-tr-koku-diger.txt`, `osh-en-koku-diger.txt` |
| Y1 | YD "2 palet" metni ile "20.000 (50 koli)" düğmesi çelişiyor | EN/DE/RU/AR: "Set to 72 cartons (2 pallets)", "Auf 72 Kartons setzen (2 Paletten)", "Установить 72 коробки (2 паллеты)" | Düzeldi | k10.js çıktısı, `yd-*-4teklif.txt` |
| Y2 | YD'de Türkçe kalıntılar ("1 renk", "Koku:", "koli") | Görünen metinde Türkçe kalmadı ("Fragrance: Flambeau flower"). Konsol hâlâ her dilde 1–3 "eksik çeviri" uyarısı veriyor (ör. EN: "Türkiye geneli · Bodrum teslimatta ücretsiz", "Kargo Türkiye geneli fiyatla dahildir…") | Kısmen | k10.js / k1.js konsol çıktısı |
| Y3 | Geri tuşu atölyeden çıkarıyor | Ana sayfadan gelip teklife kadar ilerleyince geri: teklif → koku → arka yüz → tasarım. Sayfadan çıkarken tarayıcı "değişiklikler kaybolabilir" uyarısı veriyor | Düzeldi | k12.js çıktısı, `geri3-tasarim.png` |
| Y4 | Açılışta zıplama (CLS 1,23 masaüstü) | CLS masaüstü 0,021, telefon 0,025 | Düzeldi | k14.js çıktısı |
| Y5 | 159 istek, 2,3 MB; boş ambalaj PNG 1,3 MB | 19 istek; boş ambalaj artık `bm12-blank.webp` 85 KB; JS ham 2,0 MB, sıkıştırılmış (gzip) yaklaşık 545 KB | Düzeldi | k14.js, boyut ölçümü |
| Y6 | Çerçeve sabit yükseklikte, çift kaydırma, çerez bandı örtüyor | Çerçeve hâlâ sabit: telefonda 717 px, içerik 2.281 px; masaüstünde 800 px, içerik 2.146 px. Çerez bandı hâlâ yardım çubuğunu örtüyor; üstüne "Sayfaya devam et ↓" balonu da içeriği örtüyor. Çerçeve içinde şirket başlığı artık gizli (iyi) | Kısmen | `ifr390-teklif.png`, `ifr-en-390.png`, k15.js |
| Y7 | "Fiyatınız" başlığı altında fiyat yok, önce kişisel bilgi | Fiyat dökümü (ürün, klişe, kargo, toplam) bilgi formundan önce görünüyor | Düzeldi | `tr390-4teklif.png` |
| O1 | TR numune formunda kargo bilgisi yok; "ekibimiz belirler" | Değişmemiş: kargo satırı yok, "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler" duruyor | Duruyor | `numune-tr.png`, k11.js |
| O2 | 15 gün geçerlilik ekranda yok | Hâlâ yalnız JPG'de ve WhatsApp mesajında; sonuç ekranında yok | Duruyor | `tr390-5sonuc.png`, `tr390-teklif.jpg` |
| O3 | "5200" / "5.200" karışık, "(1 pallets)" | WhatsApp mesajında "Adet: 5.200"; EN "(1 pallet)" | Düzeldi | k7.js çıktısı, `yd-en-4teklif-main.txt` |
| O4 | Müşteriye teknik iç mesajlar | İstatistik mesajı yok; indirme mesajı "İndirme başlatıldı. Başlamazsa aşağıdaki görseli açıp kaydedin." | Düzeldi | k7.js çıktısı |
| O5 | Taslakla yenilemede tasarıma dönüyor, sahte "Ürün değişti", iki onay düğmesi | Aynısı: teklif adımında yenileyince tasarım ekranı, "Ürün değişti. Korunan görselinizin…" ve iki ayrı onay düğmesi ("Bu yerleşimi onayla ve devam et", "Bu görünümü onayla · Arka yüze geç") | Duruyor | `taslak-yenile.png` |
| O6 | Küçük görsel uyarısı onay düğmesinin altında | Daha kötü: 24×12 px logoda piksel/çözünürlük uyarısı hiç çıkmıyor; yerine yanlış bir uyarı (bkz. Yeni bulgu 3) yine onay düğmesinin altında | Kötüleşti | `kotu-kucuk_png.png` |
| O7 | YD'de minimum altı koli anında uyarı vermiyor | Artık anında uyarı var: "This is below 1 pallet (36 cartons)…". Ama alan kırmızı olmuyor, "0.28 pallets" yazıyor ve gönder düğmesi 10 koliyle de etkin; WhatsApp mesajına "Number of cartons: 10" yazılıyor | Kısmen | `yd-en-10koli.png`, k22.js |
| O8 | Masaüstünde "Logo yükle" ilk ekranda değil | 1280×900 ve 768×1024'te ilk ekran yine galeriyle dolu, yükleme düğmesi görünmüyor (1280×800'de y≈942) | Duruyor | `ilk-tr-1280.png`, `ilk-tr-768.png` |
| O9 | Üç eşit mavi düğme | Tek birincil yeşil "WhatsApp'tan gönder"; telefonda ek "Teklif görselini paylaş" | Düzeldi | `tr390-5sonuc.png`, k8.js |
| O10 | AR'da ok yönleri ve unvandaki nokta | Adım okları ve "→ العودة" sağdan sola doğru; unvan doğru görünüyor | Düzeldi | `ilk-ar-390.png`, k1/k4 çıktısı |
| O11 | WhatsApp mesajında "Ürün bedeli" satırı yok | Hâlâ yok (klişe, kargo, toplam var) | Duruyor | k7.js çıktısı |
| D1 | Küçük dokunma alanları | Çoğu 44 px oldu; üstteki e-posta ve web bağlantıları hâlâ 96×17 px | Kısmen | k1.js / dokunma ölçümü |
| D2 | Dosya seçicide tür kısıtı yok | `accept="image/png,image/jpeg,image/svg+xml,application/pdf"` | Düzeldi | `cok-dil/index.html` |
| D3 | Boşluk tuşu yüklemeyi açmıyor | Boşluk ve Enter dosya seçiciyi açıyor | Düzeldi | k-klavye çıktısı |
| D4 | Erişilebilirlik küçük notları | Bu turda otomatik tarama yapılmadı | Denenemedi | — |
| D5 | Kargo satırında "Kargo" sözcüğü yok | "Kargo · İstanbul" | Düzeldi | `tr390-teklif.jpg` |
| D6 | Galeride gerçek marka logosu | Kullanıcı kararı (KARARLAR madde 3: gerçek müşteri işi) | Kapsam dışı | KARARLAR.md |
| D7 | YD formunda ülke kendiliğinden seçiliyor | İngilizce tarayıcıda yine "United States" seçili geliyor | Duruyor | k22.js çıktısı |
| D8 | Çerçevede şirket başlığı tekrar | Çerçeve içinde başlık gizli | Düzeldi | k15.js ("çerçeve içi başlık 0") |
| D9 | Oshibori "beyaz 3.000, renkli 3.000" tekrarı | İlk ekranda düzeldi ("Beyaz zeminde en az 3.000 adet"), "Fiyat notları"nda tekrar duruyor | Kısmen | k-oshibori notları çıktısı |
| D10 | "Diğer" kokuda çift daire | Tek radyo düğmesi | Düzeldi | `koku-diger-tr-360.png` |
| D11 | Konsol uyarıları | Canvas uyarısı görülmedi; "eksik çeviri" uyarıları sürüyor | Kısmen | konsol kayıtları |

Tavsiyelerden: 1 (önce fiyat) ve 2 (tek kapanış düğmesi) yapılmış; 12 (hafif görseller) yapılmış. 3 (teslim tarihi ve geçerlilik teklif ekranında), 4 (teklif sonucunda numune önerisi), 6 ("2 saatte tasarım" sözü atölyede; atölye kodunda "2 saat" hiç geçmiyor) yapılmamış. 8 (telefonda tam ekran) KARARLAR'da "yayından sonra ilk ay" olarak planlı.

---

## Yeni bulgular

### 1. Yabancı dillerde telefon ve WhatsApp birinci kanal; e-posta yolu yok (yüksek)
- Kural: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide.
- Nerede: `cok-dil/?lang=en` (ve de, ar, ru…; ayrıca `ana-sayfa/en/` çerçevesi `cok-dil/yd/?lang=en`).
- Ne görüyoruz:
  - Her ekranda sabit alt çubuk: "Would you like some help?" + WhatsApp düğmesi + "Call HijyenLab: 0 (542) 569 98 69" (`tel:+905425699869`). DE, AR, RU'da da görünür (k1.js, `ilk-ar-390.png`, `ifr-en-390.png`).
  - Teklif adımında "Send my quote request"in hemen altında aynı ağırlıkta "Ask on WhatsApp" düğmesi (`yd-en-4teklif.txt`).
  - Numune formu (EN/DE/AR/RU): yalnız ad, telefon, adres soruyor; tek gönderim yolu "Send via WhatsApp". E-posta alanı ve e-posta ile gönderim yok (`numune-en.png`, k11.js).
- Öneri: YD'de alt çubukta telefon düğmesini kaldırın, WhatsApp yerine "E-posta ile sorun" (mailto veya form) koyun; teklif adımındaki "Ask on WhatsApp"u kaldırın ya da ikincil metin bağlantısı yapın; numune formuna e-posta alanı ekleyip e-postayla gönderin.

### 2. Baskısız üründe teslim süresi 25 gün yazıyor (yüksek)
- Kural: baskısız teslim 5 gün.
- Adım: `cok-dil/?lang=tr` → "Baskısız" → "Fiyatı gör →" → il seç → "Teklifi gör" → JPG indir.
- Teklif ekranı: "Tahmini teslim: 25 takvim günü." İndirilen JPG: "Teslim süresi: sipariş onayından itibaren 25 takvim günü".
- Kanıt: `baskisiz-teklif.jpg`, k-baskısız çıktısı.
- Öneri: Baskısız seçiliyken ekranda, JPG'de ve WhatsApp mesajında "yaklaşık 5 gün" yazsın.

### 3. Çok küçük logoda kalite uyarısı yok, yerine yanlış uyarı çıkıyor (yüksek)
- Adım: `cok-dil/?lang=tr` → 24×12 px kırmızı "TESTCO" PNG yükle.
- Önizleme bulanık ve pikselli, ama piksel/çözünürlük uyarısı yok (9 Aralık'ta "çok küçük, 24×12 piksel" uyarısı vardı).
- Onun yerine onay düğmesinin altında turuncu kutu: "Logonuz seçili ambalaj zemin rengiyle aynı renkte olduğu için ambalajda görünmüyor… Zemini koyu gri yap". Logo beyaz zeminde kırmızı ve açıkça görünüyor; uyarı yanlış.
- "Bu görünümü onayla" düğmesi etkin; müşteri baskıya uygun olmayan görseli onaylayabiliyor.
- Kanıt: `kotu-kucuk_png.png`.
- Öneri: Küçük görsel uyarısını geri getirin ve onay düğmesinin üstüne koyun; yanında "Daha büyük dosya yükle" ve "Logomu WhatsApp/e-postayla gönder" seçenekleri olsun. Zemin rengi uyarısı yalnız gerçek renk benzerliğinde çıksın.

### 4. Bulanık tek renkli logo 2 renkle teklif ediliyor; müşteriye renk kodları gösteriliyor (orta)
- Adım: bulanık kırmızı "TESTCO" yükle.
- Ekran: "Özgün logo 4 renk; teklif 2 renkle hazırlandı" ve "Kırmızı #F8E0E3 → Kırmızı #D44757" gibi satırlar. Logo aslında tek renk; bulanıklığın kenar tonları renk sayılmış. Klişe bedeli 1 yerine 2 renkten hesaplanıyor.
- Kanıt: `kotu-bulanik_png.png`.
- Öneri: Birbirine çok yakın tonları tek renk sayın ya da "Logonuz tek renk mi?" diye sorun. Müşteriye renk kodu yerine renk kutuları ve sade bir cümle gösterin.

### 5. Oshibori yazımı Arapça, Rusça, Yunanca ve Bulgarcada kurala uymuyor (orta)
- Kural: AR "أوشيبوري (Oshibori)"; RU Осибори, EL Οσιμπόρι, BG Ошибори.
- AR: hiçbir yerde "أوشيبوري" yok; ürün seçicide ve numune formunda Latin "Oshibori" ("منشفة Oshibori القطنية").
- RU/EL/BG: bir yerde doğru ("Осибори (oshibori)", "Οσιμπόρι (oshibori)", "Ошибори (oshibori)"), ürün seçicide Latin "Oshibori · …".
- Kanıt: 11 dil taraması (k-oshibori çıktısı), `gorselsiz-ar.png`.
- Öneri: Ürün adlarını tek sözlükten alın; AR "أوشيبوري (Oshibori)", RU/EL/BG yerel yazım.

### 6. Oshibori teslim bilgisi kendi içinde çelişiyor (orta)
- `?lang=tr&urun=OSHIBORI` ilk ekran: "Oshibori için teslim tarihi sipariş aşamasında teyit edilir." Aynı ürünün teklif adımı ve "Fiyat notları": "Tahmini teslim: 25 takvim günü", "Teslim süresi 25 takvim günü".
- Kural: TR "yaklaşık 25 gün". Ayrıca JPG ve notlarda "25 takvim günü" kesin bir söz gibi okunuyor.
- Kanıt: `osh-tr-ilk.png`, k-oshibori notları çıktısı.
- Öneri: Tüm ürünlerde ve JPG'de "yaklaşık 25 gün" kullanın; oshibori için ayrı cümle gerekmiyorsa kaldırın.

### 7. Başlık rengi kobalt değil, koyu lacivert (düşük)
- Kural: başlık kobalt #1638c4. Ölçüm: `h1`, `h2`, `#welcomeTitle` rengi rgb(11, 34, 134) = #0B2286. Ana düğmeler doğru: petrol rgb(0, 124, 145) = #007C91; WhatsApp yeşil rgb(37, 211, 102).
- Öneri: Başlık rengini #1638c4 yapın (atölye ana siteyle aynı görünsün).

### 8. Kargo cümlesi il seçilmeden kafa karıştırıyor (düşük)
- Teklif adımında il seçilmeden: kargo satırı "Türkiye geneli · Bodrum teslimatta ücretsiz · 2.600,00 TL" ve altında "Kargo Türkiye geneli fiyatla dahildir. Teklif için teslimat ilinizi seçin." Müşteri "dahil" deyip ayrıca 2.600 TL gördüğünde fiyata kargo eklenip eklenmediğini anlamıyor.
- Kanıt: `tr390-4teklif.png`.
- Öneri: İl seçilene kadar kargo satırında "İl seçince hesaplanır" yazsın; seçince "Kargo · İstanbul 2.600,00 TL (toplama dahil)".

### 9. Çerçevede "Sayfaya devam et ↓" balonu içeriği örtüyor (düşük)
- `ana-sayfa/#hl-atolye-uygulama` ve `ana-sayfa/en/`: telefonda balon, atölyenin yardım çubuğunun ve minimum adet metninin üstüne biniyor; çerez bandı ile birlikte alttaki yaklaşık 200 px kapanıyor.
- Kanıt: `ifr390-teklif.png`, `ifr-en-390.png`.
- Öneri: Balonu çerçevenin dışına (çerçeve bitince) taşıyın ya da kullanıcı atölyede işlem yaparken gizleyin.

### 10. Logo yüklenmeden "Ürün değişti" mesajı (düşük)
- `?lang=tr&urun=OSHIBORI` ilk açılışta sayfa altındaki durum satırında: "Ürün değişti. Görseliniz korunuyor; yeni ambalajdaki yerleşimi kontrol edin." Henüz görsel yok.
- Kanıt: k-oshibori ilk ekran metni.
- Öneri: Mesaj yalnız yüklenmiş görsel varken ve ürün kullanıcı tarafından değiştirildiğinde çıksın.

### 11. Küçük metin tutarsızlıkları (düşük)
- Baskısız seçiminde aynı bilgi iki kez: "Klişe bedeli yok. En az 1 koli." ve hemen altında "En az 1 koli ve tam koli katları".
- Baskısız JPG'de koku "Flambeau", ekranda "Flambeau çiçeği".
- Telefonda WhatsApp açıklaması "Bilgisayarda: teklif görseli (JPG) iner…" diye başlıyor; telefondaki kullanıcıya ilk cümle bilgisayarı anlatıyor (390 px, masaüstü tarayıcı kimliğiyle).
- Kanıt: k16.js çıktısı, `baskisiz-teklif.jpg`, `tr390-5sonuc.png`.

---

## Güçlü yönler

- Önceki denetimin en ağır sorunları kapanmış: oshibori özel koku minimumu (TR 10.000, YD 1 palet), YD düğme/metin çelişkisi, geri tuşu, açılış zıplaması, sayfa ağırlığı.
- Fiyat artık bilgi formundan önce görünüyor; kapanışta tek ve belirgin bir WhatsApp düğmesi var. Telefonda "Teklif görselini paylaş" ile JPG doğrudan paylaşılabiliyor.
- Türkiye minimumları kurallarla birebir: rulo 5.200 (25×25: 5.000), katlı 5.000, mendil 10.000, oshibori 3.000; özel koku TR 20.000, oshibori 10.000; YD 1 palet, özel koku 2 palet (oshibori 1 palet).
- YD formunda minimumun altına inince anında açıklama çıkıyor; aynı palete farklı ürün konabileceği yazıyor (KARARLAR madde 2 ile uyumlu).
- Hız: 19 istek, açılışta kayma neredeyse yok (CLS 0,02), boş ambalaj görseli 1,3 MB'tan 85 KB'a inmiş.
- Hiçbir ekranda ve dilde yana taşma yok (360 px'te TR/RU/DE tüm adımlar). AR sağdan sola doğru.
- Atölye çalışırken dışarıya istek gitmiyor; yapay zekâ servisine bağlantı görülmedi (yalnız önizlemeye özgü `/api/lead-capabilities`).
- Tekrar sipariş bağlantısı çalışıyor: ürün, koku ve önceki adetle açılıyor, kişisel veri taşımıyor.
- İndirilen JPG teklif profesyonel; WhatsApp mesajı gönderilmeden önce düzenlenebiliyor ve "5.200" biçimi düzelmiş.

---

## Puan

**7 / 10**

- Artı: 9 Aralık'taki 1 kritik ve 7 yüksek bulgudan 6'sı düzelmiş, 2'si kısmen; teklif akışı artık satış odaklı.
- Eksi: iki kesin kural ihlali (yabancı dillerde telefon/WhatsApp birinci kanal ve e-posta yolu yok; baskısız teslim 25 gün), küçük logoda kalite kontrolünün geriye gitmesi, taslak geri yüklemedeki sahte "Ürün değişti" ve iki onay düğmesi, çerçevedeki çift kaydırma.

## Tek cümlelik görüş

Atölye 9 Aralık'a göre belirgin biçimde daha hızlı, daha doğru ve satışa daha yakın; ama yayından önce yabancı dillerdeki iletişim kanalı (e-posta), baskısız teslim süresi (5 gün) ve küçük logo uyarısı mutlaka düzeltilmeli.
