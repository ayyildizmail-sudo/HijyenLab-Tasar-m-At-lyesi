# Tasarım Atölyesi denetimi: Yazılımcı gözü (Claude Opus)

**Tarih:** 22 Aralık 2026
**Denetlenen:** `cok-dil/` önizlemesi (TR, fiyatlı sürüm), `cok-dil/yd/` (yabancı dillerin ana sitede açtığı fiyatsız sürüm) ve ana sitedeki çerçeve (`ana-sayfa/#hl-atolye-uygulama`).
**Kanıt klasörü:** ekran görüntüleri `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/opus/`, test betikleri `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/opus/`. Aşağıda yalnız dosya adları yazılıdır.

---

## Kimiz

- Kodu ve yapıyı içeriden okuyan yazılımcı denetçisiyiz. Baktığımız yerler: **durum yönetimi** (uygulamanın hangi adımda olduğunu, taslağı ve geçmişi nasıl tuttuğu), **hata yolları** (bir şey ters gidince müşterinin ne gördüğü), **güvenlik başlıkları** (tarayıcıya "bu sayfada neye izin var" diyen kurallar) ve **ana siteyle iletişim** (çerçeve ile ana sayfanın birbirine gönderdiği mesajlar).
- Kodu değiştirmedik, hiçbir talep göndermedik. WhatsApp bağlantıları ve dış istekler yerelde durduruldu.

## Nasıl denetledik

- **Araç:** Playwright + Chromium, yardımcı `d5/ac.js` (dış istekleri keser), ekran ölçeği 1.
- **Ekranlar:** telefon 390×844 ve 360×740, tablet 768×1024, masaüstü 1280×800.
- **Diller:** TR uçtan uca; EN, DE, RU, AR uçtan uca (`yd/`); 10 yabancı dilin hepsinde görünen Türkçe metin ve "eksik çeviri" uyarısı taraması (`eksik.js`).
- **Test dosyaları (kendimiz ürettik):** "TESTCO" PNG, şeffaf PNG, SVG, 24×12 px küçük, 80×32 px bulanık PNG, bozuk dosya (`kotu.png`), içinde betik ve dış bağlantı olan zararlı SVG (`xss.svg`).
- **Adımlar:** logo → yerleşim onayı → arka yüz → koku (Diğer dahil) → teklif → WhatsApp mesajı / JPG / yurt dışı formu; numune formu; tekrar sipariş bağlantısı (elle üretilmiş bağlantılarla); taslak saklama + sayfayı yenileme; tarayıcı geri/ileri; oshibori TR'de döviz kuru akışı (kur servisini sahte yanıtla taklit edip saati 6 dakika ileri aldık); ana sitedeki çerçevenin yüksekliği ve mesajları.
- **Kod okuma:** `step-history.js` (geri tuşu), `draft-store.js`/`draft-ui.js` (taslak), `i18n/i18n.js` (çeviri), `hl-ertelenen-1.js` (kur ve ana site mesajları), `app.js` (SVG temizleyici), `reorder.js` (tekrar sipariş), `_headers` ve sayfa içi güvenlik kuralı (CSP), ana sitenin çerçeve betiği.
- **Önizlemede denenemeyenler:** talep kaydı ve yurt dışı formun gönderilmesi (gönder düğmesi kapalı), koku istatistiği, logo arama, gerçek TCMB kuru, canlı sunucunun güvenlik başlıkları, GA olaylarının ana siteye ulaşması (önizlemede ana site adresi hijyenlab.com olmadığı için atölye bilinçli olarak göndermiyor). Gerçek iOS Safari ve gerçek telefon klavyesi denenmedi.

---

## 9 Aralık bulguları bugün (önce → sonra)

| Kod | 9 Aralık'ta | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku TR 20.000 / YD 2 palet | TR: "Farklı koku en az 10.000 adet". EN: "at least 1 pallet (36 cartons = 9,000 pcs) · Set to 36 cartons (1 pallet)". Diğer ürünlerde DE "2 Paletten (72 Kartons = 28.800 Stück)" doğru | Düzeldi | `akis.js tr 390 OSHIBORI`, `yd-cokdilyd-enOSHIBORI-diger.png`, `yd-cokdilyd-de-diger.png` |
| Y1 | YD'de "20.000 yap (50 koli)" düğmesi | EN "Set to 36 cartons (1 pallet)", DE "Auf 72 Kartons setzen (2 Paletten)" | Düzeldi | aynı |
| Y2 | YD'de Türkçe kalan metinler | 10 dilde, akış boyunca **görünen** Türkçe metin yok (metin düğümleri tarandı). Ama her dilde 6–7 "eksik çeviri" uyarısı sürüyor ("KDV HARİÇ", "Toplam (KDV hariç)", "Türkiye geneli · Bodrum teslimatta ücretsiz"…): `yd/` sürümü TL fiyat bölümünü gizli olarak hâlâ taşıyor. Oshibori yazımı ayrıca kurala aykırı (bkz. Yeni 4) | Kısmen | `eksik.js` çıktısı |
| Y3 | Geri tuşu atölyeden çıkarıyor | Her adım geçmişe yazılıyor: teklif → koku → arka yüz → tasarım; tasarımdayken geri basınca "Değişiklikler kaybolacak" uyarısı (beforeunload) çıkıyor. Çerçeve içinde de çalışıyor. Yenileme sonrası bir kenar durumu kaldı (Yeni 3) | Düzeldi | `taslak.js back`: `pricing idx=3 → fragrance 2 → rear 1 → design 0`, 3 beforeunload diyaloğu |
| Y4 | Açılışta zıplama (CLS 1,23 / 0,32) | CLS (sayfa kayması puanı; 0,1 altı iyi) masaüstü **0,021**, telefon **0,025**, `yd/` **0,000** | Düzeldi | `hiz.js` |
| Y5 | 159 istek, 2,3 MB, 1,3 MB PNG | İstek **20**, PNG ambalaj yerine WebP (86–140 KB). Ama açılışta yüklenen JavaScript sıkıştırmasız ≈1,7 MB, gzip ile ≈520 KB; "ertelenen" adlı paketler de ilk açılışta iniyor (yalnız çalışması ertelenmiş). Logo yüklenmeden gerekmeyen görüntü işleme kodu da baştan geliyor | Kısmen | `hiz.js`: `hl-ertelenen-4.js` 764 KB (gzip 239 KB), `hl-ertelenen-1.js` 537 KB (gzip 172 KB) |
| Y6 | Çerçevede çift kaydırma, çerez bandı örtüyor | Atölye yükseklik mesajı gönderiyor, ama ana sitenin kodu çerçeveyi **yalnız küçültüyor**, büyütmüyor (`h=Math.max(320,Math.min(y,c))`). 390 px'te çerçeve 717 px, içerik 1.484 (ilk) → 2.281 px (teklif): iç kaydırma sürüyor. Çerez bandı ve "Sayfaya devam et" düğmesi teklif alanının üstüne biniyor. (Telefonda tam ekran atölye kullanıcı kararıyla yayından sonraki ilk aya alındı, madde 28) | Kısmen | `cerceve.js`, `cerceve-390-anasayfa-2-teklif.png` |
| Y7 | "Fiyatınız" başlığında fiyat yok | Ürün bedeli, klişe ve kargo kişisel bilgi istenmeden görünüyor | Düzeldi | `teklif-tr-390-1-fiyatiniz.png` |
| O1 | TR numune formunda kargo bilgisi yok, "ekibimiz belirler" | Aynı metin: "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler", kargo satırı yok. (Kural gereği kargo günü yazılmamalı; yalnız "kargo bizden" eklenmeli) | Duruyor | `numune-cokdillangtr.png` |
| O2 | 15 gün geçerlilik ekranda yok | Sonuç ekranında yok; WhatsApp mesajında ve JPG'de var | Duruyor | `teklif-tr-390-2-sonuc.png`, `teklif.js` çıktısı |
| O3 | Sayı biçimi tutarsız, "1 pallets" | WhatsApp'ta "Adet: 5.200"; EN "(1 pallet)" | Düzeldi | `teklif.js`, `yd.js` |
| O4 | "İstatistiğe kaydedildiği doğrulanamadı", "doğrulayamıyoruz" | Bu metinler kodda artık yok, ekranda görülmedi | Düzeldi | `grep` (app.js, hl-*.js) |
| O5 | Taslaktan dönünce yanlış adım, sahte "Ürün değişti", iki onay düğmesi | Teklif adımında yenileme → tasarım adımı, "Ürün değişti…" uyarısı ve iki düğme ("Bu yerleşimi onayla ve devam et", "Bu görünümü onayla · Arka yüze geç →") aynen | Duruyor | `taslak.js draft`, `taslak-draft-yenile.png` |
| O6 | Küçük görsel uyarısı onay düğmesinin altında | 80×32 px: onay düğmesi y=757, uyarı y=926 (390×844'te ilk ekranın dışında) | Duruyor | `hata.js`, `hata-bulanik_png.png` |
| O7 | YD'de minimumun altı koli anında uyarılmıyor | 10 koli yazılabiliyor, yalnız "(0.28 pallets)" yazıyor, alan geçersiz işaretlenmiyor (`aria-invalid` yok) | Duruyor | `o7-en-10koli.png` |
| O8 | Masaüstünde yükleme düğmesi ilk ekranın altında | 1280×800'de y=942 | Duruyor | `ilk-1280-cok-dil__lang_tr.png` |
| O9 | Üç eşit düğme | Tek yeşil birincil "WhatsApp'tan gönder", diğerleri ikincil | Düzeldi | `teklif-tr-390-2-sonuc.png` |
| O10 | AR'da oklar ve unvan | Unvan `dir="ltr"` ile sarılmış (düzeldi); galeri okları "←/→" aynı kalmış | Kısmen | `cesitli.js`, `ar-ilk.png` |
| O11 | WhatsApp mesajında ürün bedeli yok, "5200" | "Adet: 5.200" düzeldi; "Ürün bedeli" satırı hâlâ yok (klişe, kargo, toplam var) | Kısmen | `teklif.js` (yakalanan wa.me adresi) |
| D1 | Küçük dokunma alanları | Üst e-posta/web bağlantıları 17 px, YD gizlilik bağlantısı 15 px, onay kutuları 20–22 px | Kısmen | `tasma.js` |
| D2 | Dosya seçici / mesajda SVG yok | Tür hatası mesajı SVG'yi sayıyor; bozuk dosya mesajı hâlâ "PNG, JPG veya PDF" | Kısmen | `hata-kotu_png.png` |
| D3 | Boşluk tuşu yüklemeyi açmıyor | Boşluk ve Enter dosya seçiciyi açıyor | Düzeldi | `cesitli.js`: `space-> 1 enter-> 1` |
| D4 | axe notları | Erişilebilirlik taraması çalıştırmadık | Denenemedi | — |
| D5 | Kargo satırında "Kargo" yok | "Kargo · İzmir · 2.600,00 TL" | Düzeldi | `teklif.js` |
| D6 | Galeride gerçek marka | Kullanıcı kararı: gerçek müşteri işi (KARARLAR madde 3) | Kapsam dışı | KARARLAR.md |
| D7 | Ülke kendiliğinden seçiliyor | `fqCountry=US` | Duruyor | `cesitli.js` |
| D8 | Çerçevede şirket başlığı tekrarı | Çerçevede başlık gizli | Düzeldi | `cerceve-390-anasayfa-1.png` |
| D9 | Oshibori 3.000 iki kez | "En az 3.000 adet · Baskılı Oshibori" | Düzeldi | `akis-tr-390-OSHIBORI-2-teklif.png` |
| D10 | "Diğer"de çift daire | Tek radyo düğmesi | Düzeldi | `taslak-yenile-geri0.png` |
| D11 | Konsol uyarıları | `willReadFrequently` uyarısı görülmedi; YD'de eksik çeviri uyarıları sürüyor (Y2) | Kısmen | betik günlükleri |

---

## Yeni bulgular

### 1. Yüksek: Yabancı dillerde WhatsApp ve telefon birinci kanal olarak duruyor (kurala aykırı)
- **Nerede:** `cok-dil/yd/?lang=en` (ve de, diğer diller), her ekran; numune formu.
- **Ne oluyor:** Ekranın altına sabitlenmiş "Would you like some help?" çubuğunda yeşil WhatsApp düğmesi (`contactWhatsApp`) ve telefon düğmesi (`tel:+905425699869`) var. YD numune formu da "Send via WhatsApp" ile gönderiyor ve telefon numarası istiyor. Kural: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide.
- **Kanıt:** `kanal.js` çıktısı, `kanal-cokdilydlangen.png`, `kanal-cokdilydlangde.png`, `numune-cokdilydlangen.png`.
- **Öneri:** `yd/` derlemesinde yardım çubuğunu e-posta düğmesine çevirin ("Write to us" → `mailto:` veya sayfa içi e-posta formu); telefon düğmesini kaldırın. Numune formu yabancı dillerde e-posta ile gönderilsin (zaten var olan yurt dışı teklif formu yolunu kullanabilir), telefon alanı isteğe bağlı olsun.

### 2. Yüksek: Oshibori TR fiyatı 5 dakika sonra kendiliğinden siliniyor
- **Nerede:** `cok-dil/?lang=tr&urun=OSHIBORI` → teklif adımı.
- **Ne oluyor:** Döviz kuru kaydı (`hl-ertelenen-1.js`, `valid()`) alındıktan **300.000 ms (5 dk)** sonra geçersiz sayılıyor ve kendiliğinden yenilenmiyor. Müşteri adını, telefonunu yazarken 5 dakikayı geçip ili ya da adedi değiştirince fiyat kayboluyor; ekranda teknik bir dille "Güncel TCMB kuru alınmadan fiyat hesaplanmaz. · TCMB kurunu yeniden dene · Fiyat oluşturulmadı; kuru yeniden deneyin." yazıyor.
- **Nasıl gördük:** Kur servisini geçerli sahte yanıtla taklit ettik, fiyat göründü ("Birim: 1 USD + KDV · TCMB döviz satış …"); saati 6 dakika ileri alıp il seçtik → fiyat satırı boşaldı, servis yeniden çağrılmadı (çağrı sayısı 1'de kaldı).
- **Kanıt:** `kur.js ok`, `kur-ok-1.png` (fiyat var), `kur-ok-2.png` (fiyat silinmiş).
- **Öneri:** Kur süresi dolunca arka planda sessizce yeniden çekin (müşteri bir şey görmeden). Gün içinde aynı TCMB yayını geçerli olduğundan süreyi "aynı yayın tarihi" ile sınırlayın, 5 dakikayla değil. Hata metnini müşteri diline çevirin: "Fiyatı güncelliyoruz, birkaç saniye…".

### 3. Orta: Sayfa yenilendikten sonra geri tuşu tasarımı olmayan koku ekranını açıyor
- **Nerede:** TR, taslak saklama kapalıyken: teklif adımına kadar ilerle → sayfayı yenile (tasarım sıfırlanır) → tarayıcıda Geri.
- **Ne oluyor:** Yenilemeden önceki geçmiş kayıtları (`hlStep: fragrance, hlIdx: 2`) tarayıcıda kalıyor. Yeni açılan sayfa bunları kendi yığınına geri alıp (`stack.pop`) koku ekranını açıyor; ortada logo yok. "Tercihimi onayla"ya basınca ilerlemiyor, bir geri daha basınca boş tasarım ekranında "Görsel ürüne yerleştirilemedi." hatası çıkıyor. Müşteri ne olduğunu anlamıyor.
- **Kanıt:** `taslak2.js`, `taslak3.js` (`hasDesign false` → `back fragrance idx=2`), `taslak-yenile-geri0.png`, `taslak-yenile-geri1.png`, `hayalet-teklif.png`.
- **Öneri:** `onPop` içinde hedef adım için gerekli durum yoksa (`hasCustomerDesign()` false) koku/teklif/özet açılmasın; kayıt `replaceState` ile "design" yapılsın. Geçmiş kaydına sayfa açılış kimliği (ör. rastgele `hlSession`) ekleyip başka bir açılıştan kalan kayıtları yok sayın.

### 4. Orta: Oshibori yazımı RU/EL/BG/AR'da ve TR cümle içinde kurala aykırı
- **Nerede:** `i18n/ru.js`, `el.js`, `bg.js`, `ar.js`; TR teklif adımı.
- **Ne oluyor:** 9 oshibori metninin 7'si (AR'da 9'u) Latin "oshibori/Oshibori" ile çevrilmiş. Örnek RU: "Для oshibori с печатью выберите не менее 3 000 шт.", ürün seçicide "Oshibori · Хлопковое полотенце 22,5 × 24,5 см" (ekranda görünüyor). Kural: Осибори / Οσιμπόρι / Ошибори, Arapça "أوشيبوري (Oshibori)". TR'de "En az 3.000 adet · Baskılı Oshibori" ve "Baskılı Oshibori için…" cümle içinde büyük harf.
- **Kanıt:** sözlük taraması (`node` ile, yukarıdaki dosyalar), `logoyok-ru.png`.
- **Öneri:** Dört sözlükte oshibori geçen 9 metni kuraldaki yazımla değiştirin; TR'de cümle içi "oshibori" küçük harf olsun. Yayın öncesi testine "ru/el/bg/ar değerinde Latin oshibori yok" kontrolü ekleyin.

### 5. Orta: Çeviri yöntemi kırılgan (bakım ve sızıntı riski)
- **Nerede:** `i18n/i18n.js`.
- **Ne oluyor:** Uygulama her metni Türkçe yazıyor; çevirici, sayfa ekrana geldikten sonra bir gözlemciyle (MutationObserver) Türkçe metni yakalayıp birebir eşleşme ile değiştiriyor. Bunun için tarayıcının `textContent` özelliği bütün sayfa için değiştirilmiş (okununca Türkçe asıl dönüyor), `alert/confirm/prompt` sarılmış, sözlük `document.write` ile yükleniyor. Sonuçları:
  - Bir metin 2 sn içinde 40'tan çok değişirse çeviri o düğümde **bırakılıyor** (`tooBusy`) → canlı sayaç, ilerleme yazısı gibi yerlerde Türkçe sızabilir.
  - Sayı veya değişken içeren her yeni cümle sözlükte birebir yoksa Türkçe kalır; bu yalnız tarayıcı konsolunda fark edilir (Y2'deki 6–7 uyarı).
  - Sözlükte 3 anahtar kod parçası (ör. `"&& module.exports) { module.exports = pure; …"`) — metin ayıklama aracı kodu da çevirmiş; 11 dilde aynı.
  - Uygulama içinde üst düzey `let history` dizisi tarayıcının `history` nesnesini gölgeliyor (`step-history.js` yorumunda kabul edilmiş).
- **Kanıt:** `i18n.js` satır 150–210, sözlük anahtar taraması (en/de/ar/ru: 1.753 anahtar, 3'ü kod).
- **Öneri:** Yayın öncesi derleme adımına "10 dilde uçtan uca akış + eksik çeviri uyarısı = 0" testini koyun (bizim `eksik.js` benzeri). Sözlükten kod anahtarlarını temizleyin. Orta vadede metinleri `t('anahtar')` çağrısıyla üretip çeviriyi derleme anında yapın; `textContent` yamasını kaldırın.

### 6. Düşük: Tekrar sipariş bağlantısındaki ürün adı serbest metin
- **Nerede:** `cok-dil/?lang=tr#tekrar=<kod>`.
- **Ne oluyor:** Bağlantıdaki ürün adı (`l`) olduğu gibi gösteriliyor. Elle ürettiğimiz bağlantıda ürün adı yerine istediğimiz metin ("<img src=x …>") "Tekrar sipariş · HL-ABCDEF" kartında göründü. Metin olarak basıldığı için betik çalışmıyor (güvenli), ama birisi HijyenLab adresinde istediği yazıyı gösteren bir bağlantı hazırlayabilir. Ayrıca önceki adet (500) oshibori minimumunun (3.000) altında olsa da alana olduğu gibi geliyor; gönderimi yalnız tarayıcının kendi uyarısı durduruyor.
- **Kanıt:** `tekrar.js`, `tekrar-BM12-100.png`, `tekrar2.js` (`reorderQty=500 min=3000`).
- **Öneri:** Ürün adını bağlantıdan değil ürün kodundan (`p`) üretin; adet alanını açılışta güncel minimuma yükseltip bunu yazın.

### 7. Düşük: Güvenlik başlıklarının canlıda gerçekten gönderildiği doğrulanmalı
- **Nerede:** `cok-dil/_headers`.
- **Ne oluyor:** Çerçeve koruması (`frame-ancestors`: atölyeyi yalnız hijyenlab.com gömebilir) yalnız HTTP başlığıyla çalışır; sayfa içindeki `<meta>` kuralında bilerek yok. Başlıklar Cloudflare biçimindeki `_headers` dosyasında, ama barındırma yeri notlarda hâlâ açık (NOTLAR satır 379–383). Barındırma bu dosyayı okumazsa atölye her siteye gömülebilir. Önizlemede (github.io) denenemez.
- **Öneri:** Yayından sonra yayın kontrol listesine `curl -sI https://atolye.hijyenlab.com/` ve `/yd/` ile `Content-Security-Policy … frame-ancestors`, `Strict-Transport-Security`, `X-Content-Type-Options` başlıklarının görüldüğünü ekleyin.

### 8. Düşük: Telefonda WhatsApp penceresi "bilgisayarınıza indirildi" diyor
- **Nerede:** TR teklif sonucu → "WhatsApp'tan gönder", 390 px.
- **Ne oluyor:** Pencere metni "Teklif görseli bilgisayarınıza indirildi (HijyenLab-On-Teklif-HL-….jpg). WhatsApp açılınca ataç (📎) …". Telefonda "bilgisayar" yanlış yönlendiriyor.
- **Kanıt:** `teklif-tr-390-3-wa.png`, `teklif.js` çıktısı.
- **Öneri:** Cihaz türüne göre "telefonunuza / cihazınıza" deyin; telefonda paylaşım menüsü varsa görseli doğrudan paylaştırın.

---

## Güçlü yönler

- **Ana siteyle iletişim sağlam:** atölye mesajları yalnız hijyenlab.com'a (önizlemede kendi adresine) gönderiyor, gelen komutları yalnız üst çerçeveden ve izinli adresten kabul ediyor; parametreler izin listesinden geçiyor, kişisel veri hiç gönderilmiyor. Ana site de GA dinleyicisinde yalnız `atolye.hijyenlab.com` kaynağını kabul ediyor. Atölye 15 sn içinde ses vermezse ana sitede yedek yol (WhatsApp/e-posta kutusu) açılıyor.
- **SVG temizleyici örnek alınacak düzeyde:** izin listesi ile çalışıyor; betik, dış bağlantı, `<!ENTITY>` içeren SVG reddediliyor. Zararlı test SVG'miz "Bu SVG dosyası açılamadı" ile durdu; sıkı güvenlik kuralı (CSP) ikinci bir kalkan olarak satır içi betiği ayrıca engelledi.
- **Geri tuşu ve çıkış uyarısı** düzgün tasarlanmış: adım yığını ayrı ve test edilebilir yazılmış, uygulama içi "geri" düğmeleri de tarayıcı geçmişini kullanıyor.
- **Taslak saklama** hata yollarını düşünmüş: tarayıcı depolaması kapalıysa her okuma/yazma `try/catch` ile korunuyor; onay yalnız bu cihazda, 7 gün.
- **Tekrar sipariş bağlantısı** kişisel veri ve görsel taşımıyor, içeriği katı biçimde doğruluyor, kod rastgele sayı üreteciyle (eşit dağılımlı) oluşturuluyor.
- **Açılış artık sakin:** kayma puanı 0,02, istek sayısı 159'dan 20'ye indi, ambalaj görselleri WebP.
- **Kurallara uyan sayılar:** TR beyaz zemin minimumları (5.200 / 3.000), özel koku TR 20.000 / oshibori 10.000, YD 1 palet / özel koku 2 palet / oshibori 1 palet, YD "Production time 25 days. The shipping time will be stated in your quote.", YD numunede "shipping is paid by the recipient", ana düğme rengi petrol, WhatsApp yeşil.
- 360, 390, 768 ve 1280 px'te, TR/RU/DE/AR'da yana taşma yok.

## Puan

**7 / 10.** 9 Aralık'ın kritik ve yüksek bulgularının çoğu (K1, Y1, Y3, Y4, Y7) gerçekten ve sağlam bir kodla düzeltilmiş; güvenlik ve ana siteyle iletişim iyi düşünülmüş. Puanı düşüren: yabancı dillerde WhatsApp/telefonun birinci kanal olarak kalması (kurala aykırı), oshibori TR fiyatının 5 dakikada kaybolması, yenileme sonrası geri tuşu kenar durumu, sürmekte olan O5/O6/O7 ve çerçevedeki çift kaydırma.

## Tek cümlelik görüş

Atölyenin iskeleti artık sağlam ve güvenli; yayından önce yabancı dillerdeki WhatsApp/telefon kanalını e-postaya çevirmek, oshibori kurunun 5 dakikalık ömrünü düzeltmek ve oshibori yazımını kurala uydurmak yeterli olur.
