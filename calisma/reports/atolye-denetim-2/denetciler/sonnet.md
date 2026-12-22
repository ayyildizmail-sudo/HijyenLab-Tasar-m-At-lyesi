# Yazılımcı gözü: Claude Sonnet — Tasarım Atölyesi denetimi (22.12.2026)

## Kimiz

Kod, çeviri ve metin incelemesi yapan denetçiyim. Atölyeyi tarayıcıda gerçekten kullandım, gerektiğinde davranışın nedenine koddan baktım. Hiçbir dosyayı değiştirmedim, gerçek talep göndermedim.

## Nasıl denetledik

- Yerel önizleme (`cok-dil/`, yabancı dillerin ana sitede kullandığı küçültülmüş kopya `cok-dil/yd/`), Playwright + Chromium.
- Ekranlar: 390 px ve 360 px telefon, 1280 px masaüstü. Tablet genişliğinde ayrıca denemedim.
- Diller: TR, EN ağırlıklı; DE, AR, RU akış parçaları; "Logom yok", yükleme, koku ve teklif adımlarında 10 yabancı dilde Türkçe kalıntı taraması; 11 dilde 360 px yana taşma ölçümü.
- Akış: logo yükle → arka yüz → koku → teklif → WhatsApp mesajı / JPG; baskısız; görselsiz; numune formu; tekrar sipariş bağlantısı; taslak; geri tuşu; ana sitedeki çerçeve (iframe: sayfanın içine gömülü pencere).
- Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/sonnet/` (aşağıda yalnız dosya adı yazıldı). Betikler: `.../scratchpad/d7/sonnet/`.
- Denenemeyenler: sunucuya talep kaydı (önizlemede sunucu yok), gerçek telefon/iOS Safari, yavaş ağda süre ölçümü, fotoğraf modeli indirme penceresi, otomatik erişilebilirlik taraması (axe), PDF yükleme.

## 9 Aralık bulguları bugün (önce → sonra)

| Kod | 9 Aralık (önce) | Bugün (sonra) | Kanıt |
|---|---|---|---|
| K1 | Oshibori özel koku alt sınırı yanlış | **Düzeldi.** TR 10.000 (40 koli), EN 1 palet (36 koli) | `trOSHIBORI-koku-diger.png`, `enOSHIBORI-koku-diger.png` |
| Y1 | YD'de "20.000 yap (50 koli)" düğmesi | **Düzeldi.** "Set to 72 cartons (2 pallets)", DE de doğru | `en-koku-diger.png`, `de-koku-diger.png` |
| Y2 | 10 dilde Türkçe "renk", "Koku:", "koli" | **Kısmen.** Akışta düzelmiş; tekrar sipariş ekranında "Koku:" hâlâ Türkçe | `en-gorselsiz.png`, `en-tekrar.png` |
| Y3 | Geri tuşu atölyeden çıkarıyor | **Düzeldi.** Teklif → koku → arka yüz → ön yüz sırasıyla dönüyor | `?lang=tr`, 4 kez geri |
| Y4 | Sayfa zıplıyor (1,23 / 0,32) | **Düzeldi.** Kayma puanı 0,021 (1280) / 0,025 (390) / 0,000 (EN 390) | ölçüm, `s20.js` |
| Y5 | 2,3 MB, boş ambalaj 1,3 MB | **Kısmen.** 1,5–1,6 MB, 18–21 istek; görsel 87 KB WebP. İki ertelenen JS dosyası küçültülmemiş halde 783 KB + 550 KB. Yavaş ağ süresi ölçülmedi | ölçüm, `s21.js` |
| Y6 | Çerçevede çift kaydırma, çerez bandı | **Kısmen.** Atölye başlığı gizlenmiş, "Sayfaya devam et" düğmesi var; ama çerçeve hâlâ sabit (717 / 800 / 629 px), içerik 1.000–2.300 px. 360 px'te çerez bandı + bu düğme + yardım çubuğu birlikte formu örtüyor | `tr390-cerceve1.png`, `de360-cerceve2.png` |
| Y7 | "Fiyatınız" deyip fiyat göstermiyor | **Düzeldi.** Döküm hemen görünüyor | `tr-teklif.png` |
| O1 | TR numune formunda kargo bilgisi yok | **Duruyor.** "Kargo bizden" yazmıyor. Not: 9 Aralık'ın önerdiği "ertesi gün kargoda" sonraki kararla yasak, eklenmemeli | `tr-numune.png` |
| O2 | 15 gün geçerlilik ekranda yok | **Duruyor.** Yalnız JPG ve WhatsApp mesajında | `tr-sonuc.png`, `teklif.jpg` |
| O3 | Sayı biçimi ve tekil/çoğul | **Kısmen.** TR tutarlı; EN tekrar siparişte "14.400" (Türk biçimi), "1 cartons" / "1 Kartons" | `en-tekrar.png`, `de-baskisiz-teklif.png` |
| O4 | Teknik iç mesajlar | **Düzeldi.** "İndirme başlatıldı. Başlamazsa…"; istatistik kutusunu görmedim | `tr-sonuc.png` |
| O5 | Taslak: yenileyince tasarım adımı, "Ürün değişti", iki onay düğmesi | **Duruyor**, aynen | `taslak.png` |
| O6 | Küçük görsel uyarısı düğmenin altında | **Duruyor** (uyarı y=515, onay düğmesi y=414). 25 MB penceresi denenmedi | `s20.js` |
| O7 | YD'de 36 kolinin altı uyarısız | **Kısmen.** Anında uyarı çıkıyor, ama 1 veya 10 koli kabul ediliyor, WhatsApp mesajına da yazılıyor | `en-10koli.png` |
| O8 | Masaüstünde yükleme düğmesi ilk ekran dışında | **Duruyor** (1280×900'de y=1042) | ölçüm |
| O9 | Üç eşit düğme | **Düzeldi.** Tek ana düğme "WhatsApp'tan gönder" | `tr-sonuc.png` |
| O10 | AR oklar ve unvan noktası ters | **Düzeldi** | `ar-gorselsiz.png` |
| O11 | WhatsApp mesajında "Ürün bedeli" yok | **Duruyor** (klişe, kargo, toplam var; ürün bedeli yok) | mesaj metni, `tr-wa.png` |
| D1 | Küçük dokunma alanları | **Kısmen.** E-posta/web bağlantısı hâlâ 96×17 px | `s20.js` |
| D2 | Dosya seçici kısıtsız, SVG mesajda yok | **Duruyor** (`accept` boş; "PNG, JPG veya PDF") | `s20.js` |
| D3 | Boşluk tuşu çalışmıyor | **Düzeldi** | `s20.js` |
| D4 | İki küçük axe notu | **Denenemedi** | — |
| D5 | "Kargo" sözcüğü eksik | **Düzeldi** | `tr-teklif.png` |
| D6 | Galeride Hilton | **Kapsam dışı.** Not: ana site için karar "Müşterilerimiz için ürettiklerimizden" etiketiydi; atölye galerisinde yalnız "Tasarım örnekleri" yazıyor | `de-gorselsiz.png` |
| D7 | Ülke tarayıcıdan otomatik seçiliyor | **Duruyor** (en-US → "US") | `s21.js` |
| D8 | Çerçevede tekrar eden başlık | **Düzeldi** | `tr390-cerceve0.png` |
| D9 | Oshibori notu iki kez "3.000" | **Düzeldi** | `?lang=tr&urun=OSHIBORI` |
| D10 | "Diğer"de iki daire | **Düzeldi** | `tr-koku-diger.png` |
| D11 | Konsol uyarıları | **Kısmen.** Canvas uyarısını görmedim; "eksik çeviri" uyarıları sürüyor (gizlenen TR fiyat metinleri) | konsol |

## Yeni bulgular

### Kritik

**1. Türkçe baskısız üründe teslim süresi 25 gün yazıyor (kural ve ana site: yaklaşık 5 gün).**
- Adres/adım: `cok-dil/?lang=tr` → "Baskısız" → "Fiyatı gör" → teklif → JPG indir.
- Kanıt: ekranda "Tahmini teslim: 25 takvim günü"; JPG'de "Teslim süresi: sipariş onayından itibaren 25 takvim günü" (`baskisiz.jpg`). Ana site: "Baskısız ürünlerde en az 1 koli yeterli; yaklaşık 5 günde hazır." EN/DE atölye doğru olarak 5 gün diyor. Kod: `app.js` 204. ve 302. satır yalnız oshibori'yi ayırıyor, baskısızı ayırmıyor.
- Öneri: Baskısızda ekran, JPG ve ilk sayfada "yaklaşık 5 gün" yazılsın.

### Yüksek

**2. Yurt dışında tek koli teklifi alınabiliyor.**
- Adım: `?lang=en` → "Unprinted" seç.
- Kanıt: aynı kutuda hem "Min. 1 carton." hem "The minimum order is 1 pallet (36 cartons)" yazıyor (`yd-en-baskisiz.png`). Teklifte koli 1 yapılınca yalnız uyarı çıkıyor, engellenmiyor (`de-baskisiz-teklif.png`). Karar: en az 1 palet, tek koli satış yok.
- Öneri: YD'de "Min. 1 carton" cümlesi kalksın; 36'nın altı gönderilemesin. Aynı palette birden çok ürün için forma ikinci ürün alanı ya da açık bir not alanı konsun.

**3. Yabancı dillerde telefon düğmesi her ekranda, iletişim e-posta yerine WhatsApp'ta.**
- Adım: `cok-dil/yd/?lang=en` (ana sitedeki yabancı atölye de bu).
- Kanıt: altta sabit çubukta `tel:+905425699869` ve WhatsApp (`de-gorselsiz.png`, `en-ilk390.png`). Numune formu yalnız "Send via WhatsApp" (`en-numune.png`), tekrar sipariş yalnız "Reorder via WhatsApp". Karar: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide.
- Öneri: YD'de telefon düğmesi kaldırılsın; yardım çubuğu, numune ve tekrar siparişte e-posta birinci yol olsun.

**4. Yurt dışı tekrar sipariş, palet alt sınırını bilmiyor.**
- Adım: `?lang=en#tekrar=…` (önceki adet 14.400) → yeni adet 6.000 → "Reorder via WhatsApp".
- Kanıt: hata yok, mesaj "Quantity: 6.000" ile hazırlanıyor (1 palet = 14.400). `reorder.js` `minimumFor` Türkiye'nin alt sınırını (beyaz zemin / 1 koli) kullanıyor. Aynı ekranda "Koku:" Türkçe, teslim süresi (20 gün) hiçbir dilde yazmıyor.
- Öneri: YD'de alt sınır 1 palet olsun, adet koli olarak sorulsun; "Koku:" sözlüğe bağlansın; "Tekrar sipariş: yaklaşık 20 gün" eklensin.

### Orta

**5. YD teklif formunda onay kutusuna ilk tıklama boşa gidiyor.**
- Adım: `?lang=en` → teklif → ülke, firma, ad, e-posta doldur → onay kutusuna tıkla.
- Kanıt: 390 ve 1280 px'te kutu işaretlenmedi; ikinci tıklamada işaretlendi. Olay kaydı: basma kutuda, bırakma (tıklama) `foreignQuote` bölümünde kaldı. Büyük olasılıkla e-posta alanından çıkarken çalışan yenileme (`foreign-market.js` `sync`) yerleşimi bir an kaydırıyor (neden kesin doğrulanmadı). Kutu işaretlenmeden "Send my quote request" kapalı kalıyor.
- Öneri: `sync` içinde yerleşimi değiştiren işlemler yalnız değer değişince yapılsın; gerçek telefonda da denensin.

**6. Yabancı dillerde "en az sipariş" paragrafı dar bir sütuna sıkışıyor.**
- Kanıt: 390 px'te ürün kartında metin genişliğin yarısında 8–10 satıra bölünüyor, puntosu da çevresinden büyük (`de-gorselsiz.png`, `en-logoyok.png`). Teklif formunda palet görseli yanında da dar (`de360-cerceve2.png`).
- Öneri: Paragraf tam genişlik alsın; ürün bilgisi ikinci satıra kısaltılsın.

**7. Teslim süresi ifadesi kurala tam uymuyor.**
- Kanıt: ilk ekranda "Bugün onaylarsanız tahmini teslim: 16 Ocak 2027 (25 takvim günü)", JPG'de "25 takvim günü". Ana site: "tasarım onayından sonra yaklaşık 25 gün". Oshibori'de ise "teslim tarihi sipariş aşamasında teyit edilir" (`?lang=tr&urun=OSHIBORI`); kararda oshibori ayrı tutulmamış.
- Öneri: Her yerde "tasarım onayından sonra yaklaşık 25 gün". Oshibori için istisna bilinçliyse kullanıcıya teyit ettirilsin.

### Düşük

**8. Arapçada oshibori yalnız Latin harfli.** `i18n/ar.js` içinde "أوشيبوري" hiç geçmiyor; ana AR sayfasında geçiyor. Karar: "أوشيبوري (Oshibori)". Öneri: ürün adlarında bu yazım kullanılsın.

**9. Kargo cümlesi kafa karıştırıyor.** Teklifte kargo ayrı satır olarak toplanıyor, altında "Kargo Türkiye geneli fiyatla dahildir. Teklif için teslimat ilinizi seçin." yazıyor (`tr-teklif.png`). Öneri: "Kargo toplama eklenmiştir; ilinizi seçin."

**10. Baskısız ve dokunmatik ekranda ilgisiz yardım metni.** "Logo eklendiğinde … ok tuşlarıyla logoyu kaydırabilirsiniz; Shift ile…" baskısız üründe ve telefonda da okunuyor (sayfa metninde). Öneri: baskısızda hiç, telefonda "parmağınızla sürükleyin".

## Güçlü yönler

- 9 Aralık'ın kritik bulgusu ve en ağır yüksek bulguları (geri tuşu, sayfa kayması, koku alt sınırı, fiyatın saklanması) düzelmiş.
- Teklif JPG'si temiz ve anlaşılır: kod, tarih, geçerlilik, döküm, koşullar.
- Logo yükleme → ambalaj önizlemesi hızlı; küçük görsel ve bozuk dosyada anlaşılır Türkçe mesaj.
- 11 dilin hiçbirinde 360 px'te yana taşma yok; Arapça sağdan sola düzeni ve oklar doğru.
- Sunucu yokken yabancı form "WhatsApp'tan yazın" diye kendi dilinde açık mesaj veriyor.
- WhatsApp mesajı gönderilmeden önce gösteriliyor ve düzenlenebiliyor.

## Puan

**7 / 10.** Akış 9 Aralık'a göre belirgin biçimde sağlamlaşmış. Kalanlar çoğunlukla "kural ayrımı" hataları: Türkçe baskısızda yanlış süre ve yurt dışı yolunda Türkiye mantığının sızması (tek koli, düşük adetli tekrar sipariş, telefon/WhatsApp).

## Tek cümlelik görüş

Atölye artık kullanışlı ve düzgün, ama yayından önce baskısız ürünün "25 gün" yazısı ile yurt dışındaki tek koli ve iletişim kanalı tutarsızlıkları mutlaka kapatılmalı.
