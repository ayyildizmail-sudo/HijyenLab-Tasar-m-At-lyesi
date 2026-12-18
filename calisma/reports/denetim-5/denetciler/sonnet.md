# Yazılımcı gözü: Claude Sonnet — 18 Aralık 2026 denetimi (5. tur)

## Kimiz
- Yazılımcı gözü: Claude Sonnet. Uzmanlık: kod, çeviri ve metin incelemesi.
- 11 Aralık 2026'da siteyi denetlemiştim. Bugün aynı gözle yeniden baktım. Hiçbir dosyayı değiştirmedim.
- Yöntem: 11 dilin ana sayfasını 360, 390, 768 ve 1366 px'te açtım. 308 alt sayfayı 360 ve 390 px'te gezdim (yatay kayma, betik hatası). 320 sayfadaki yapılandırılmış veriyi (JSON-LD: arama motoruna sayfayı tarif eden gizli kod) elden geçirdim. Teslim paketini (eklenti, form kodu, talimat) açıp okudum.
- Ekran görüntüleri: /tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/sonnet/

## O gün ne demiştik
- O gün yazılı bir puan vermemiştim (rapor puansız). Bu yüzden "o gün" sütunu boş.
- O günkü 5 ana bulgu:
  1. Her sayfa aynı başlık/açıklamayı taşıyor; canonical, hreflang, paylaşım etiketi yok (yüksek).
  2. Fiyat önizlemede görünmüyor (yüksek).
  3. Teslim süresi ve numune kargosu için kuralda olmayan iddialar (yüksek).
  4. "Oshibori" yazımı meta açıklamalarda ve alfabeler arasında tutarsız (orta).
  5. Telefonda çerez kutusu ilk ekrandaki düğmeyi örtüyor (orta).
- Diğer: atölye kutusu boş görünüyor, ana sayfa çok uzun, Arapça ondalık işareti, Bulgarca "cm", Romence "șervețel", ISO 14001:2026 ve Pantone 2027 iddiası.

## Bugün ne gördük (eski bulgu tablosu)

| Eski bulgu | Durum | Kanıt |
|---|---|---|
| 1. Sayfalara özgü başlık/açıklama, canonical, hreflang, og: | Düzeldi | 328 sayfada 326 farklı başlık, 321 farklı açıklama (eskiden 10 açıklama). Eşleşmeyen iki başlık: "Logolu Islak Mendil…" iki kez ve bir önizleme denemesi. Önizlemede canonical/og: yok ama eklenti bunları kuruyor: `hijyenlab-kurulum.php` satır 60-61 og:title/description/url/image ve twitter:card ekliyor, 362 ve 606'da canonical'ı Yoast üzerinden yönetiyor; hreflang WPML adımı talimatta (WEBMASTER_TALIMATI.txt satır 20, 29). 11 ana sayfada hreflang var. 320 sayfada JSON-LD hatasız çözülüyor (0 bozuk). |
| 2. Fiyat gösterimi | Kapsam dışı (kullanıcı kararı) | Sitede fiyat yok kararı. Ana sayfalarda ve alt sayfalarda fiyat rakamı taraması: sıfır (tek rakamlar atölye kökündeki `index.html`'de, o ayrı ekibin işi). |
| 3. "20 gün tekrar sipariş", "5 gün baskısız", numune kargosu | Kapsam dışı (kullanıcı kararı) | Bu süreler artık karar listesinde. TR SSS: "yaklaşık 25 gün; tekrar siparişte yaklaşık 20 gün", "yaklaşık 5 gün". EN: "Production: about 25 days after design approval, plus shipping"; "shipping is paid by the customer". |
| 4a. Meta açıklamada cümle ortası büyük "Oshibori" (TR, EN, FR, ES, RO, EL) | Düzeldi | Altı dilin meta açıklamasında artık küçük harf: örn. EN "wet wipes and oshibori", FR "lingettes et oshibori". Almancada büyük (isim, doğru). |
| 4b. Rusça/Bulgarca/Yunanca gövde ile meta farklı alfabe | Düzeldi | RU, BG, EL: hem gövde hem meta Latin "oshibori". |
| 4c. Arapçada Latin "Oshibori" büyük harfle, meta Arapça | Kısmen | Arapça ana başlık (H1) hâlâ "و Oshibori بشعاركم", gövdede "9,000 Oshibori"; meta açıklamada ise "الأوشيبوري". Aynı sayfada iki yazım var. |
| 5. Çerez kutusu telefonda ilk ekranı örtüyor | Düzeldi | 390 px'te kutu 83 px yüksekliğinde, yukarıdan 761 px'te başlıyor. WhatsApp, Telefon, "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin" düğmelerinin hepsi kutunun üstünde kalıyor (ss/sonnet/tr390-ilk.png). Yalnız altındaki güvence cümlesi kesiliyor, önemsiz. |
| 1.2 Başlık altındaki belirsiz "Logolu rulo ıslak havlu" satırı | Duruyor | TR 390 ve 1366 px'te hâlâ başlığın altında küçük satır. Slayt etiketi olduğu anlaşılmıyor (düşük). |
| 1.4 Ana sayfa çok uzun (≈9.300 px) | Düzeldi | 390 px'te 7.735 px (11 dilde 7.800-8.700). Pantone ve geri dönüşüm bölümleri durmuş, ama kısalmış. |
| 1.7 Atölye kutusu boş play simgesi | Düzeldi | Kutuda artık "1 Ürünü seç → 2 Logonuzu yükleyin → 3 Fiyatı görün" örnek görseli; altında WhatsApp yedek yolu ve "tam ekranda aç" bağlantısı (ss/sonnet/atolye390.png). |
| 1.1 İlk ekran, 2.1 iletişim yolları (olumlu) | Düzeldi (korunuyor) | İlk ekranda WhatsApp ve telefon yan yana (390 ve 1366 px), iki ana düğme. Ürün sayfalarında da "Logonuzla fiyat alın" + "Ücretsiz numune isteyin" ilk ekranda. |
| 2.6 Atölyede kesin teslim tarihi | Kapsam dışı | Atölye başka ekibin işi. Ana sayfada "yaklaşık 25 gün" yazıyor, tutarlı. |
| 3.2 Arapçada karışık ondalık/binlik işareti | Düzeldi | "22.5×24.5 سم" ve "22,500" artık aynı kuralla: nokta ondalık, virgül binlik. |
| 3.3 Bulgarcada "cm" | Düzeldi | "25×30 · 30×30 · 30×35 см", "20×25 см". |
| 3.4 Bulgarca "Спрете" düğmesi | Duruyor | `ana-sayfa/bg/index.html` içinde "Спрете" hâlâ 4 satırda (düşük). |
| 3.6 Rumence "șervețel" (mendil) rulo havlu için | Kısmen | Ürün adlarında artık "prosop umed rulat/pliat" var. Ama gövdede "șervețel umed rulat cu logo" ve "șervețele umede rulate" hâlâ geçiyor, ikisi karışık. |
| 3.9 "ISO 14001:2026" | Duruyor | TR ve EN ana sayfada hâlâ "ISO 14001:2026". Standardın bilinen sürümü 2015; sertifikadaki yıl ile karşılaştırılmalı. |
| 3.9 "Pantone 2027 Aqua Splash" | Duruyor | TR ana sayfada "2027 Yeni Aqua Splash", "2026 Cloud Dancer". Ben doğrulayamıyorum; yayın günü Pantone'un resmî sayfasıyla bakılmalı. |
| 4.2 /api/lead-capabilities 404 | Kapsam dışı | Atölye kodu, önizlemeye özgü. |
| 4.3 Telefon düzeni | Düzeldi (korunuyor) | 11 dil × 360/390/768/1366 px: yatay taşma sıfır. 308 alt sayfa 360 ve 390 px'te: taşma sıfır, betik hatası sıfır. |
| 4.4 Arapça sağdan sola | Düzeldi (korunuyor) | `dir="rtl"`, düğmeler ve menü yönü doğru (ss/sonnet/ar390.png). |
| 4.5 Taslak sayfalar yayına çıkar mı | Kısmen | Önizlemede `ana-sayfa/deneme-sicak-soguk/` (5 deneme sayfası) ve `ana-sayfa-taslak/` hâlâ var. Teslim paketinde bu adlar yok (kurulum paketi `veri/` içinde bulunmadı), yani canlıya gitmiyor; yalnız önizlemeyi kirletiyor. |
| 4.6 Yapılandırılmış veri (yalnız ana sayfada FAQPage) | Düzeldi | 309 FAQPage, 308 BreadcrumbList, 55 Product, 462 BlogPosting; ana sayfada Organization/LocalBusiness yok (bkz. yeni bulgu 4). |
| 5.1 Referans logoları gerçek mi | Kapsam dışı (kullanıcı kararı) | İlk ekran paketleri gerçek müşteri işi, etiket "Müşterilerimiz için ürettiklerimizden". |
| 5.4 25×25'te 5.000 istisnası | Düzeldi | Rulo ürün sayfası: "En az 5.200 adet · 25×25'te 5.000 · renkli zeminde 10.000". Ana sayfada koli: "25×25 cm'de 500". |
| 5.7 Çok sayıda vurgu rengi | Kısmen | Karar: petrol, kobalt, yeşil bilerek ayrı. Üç renk duruyor; üst menüde "Hemen Ara" kobalt, "Fiyat alın" petrol, WhatsApp yeşil, tutarlı bir dil var. |
| 5.8 Dış yapay zekâ bağlantısı yok | Düzeldi (korunuyor) | Tüm ağ istekleri kendi alan adına; sayfa betik hatası sıfır. |

## Yeni bulgular
Aşağıda "gövde"/"meta" kelimeleri sayfanın görünen metnini ve arama sonucu açıklamasını anlatır.

1. **Yabancı dillerde ilk ekranda telefon yok, e-posta var (orta).**
   - Sayfa: `ana-sayfa/en/`, `/ar/`, `/ru/`, `/de/` (390 px).
   - Kanıt: ilk ekrandaki iki kart "WhatsApp" ve "e-posta" (ss/sonnet/ar390.png). Her yabancı ana sayfada `tel:` bağlantısı yalnızca 1 tane ve sayfanın en altında (EN 390 px'te y=7423). TR'de ilk ekranda telefon kartı var.
   - Neden önemli: karar "WhatsApp ve telefon birinci kanal". Yurt dışından arayan müşteri için telefon sayfanın sonunda kalıyor.
   - Öneri: yabancı ilk ekranda e-posta kartı yerine aynı kobalt "Call" kartı (numara +90 542 569 98 69); e-posta alt satıra insin.
2. **Arapça başlıkta ve gövdede "Oshibori" Latin harfle ve büyük harfle (orta).**
   - Sayfa: `ana-sayfa/ar/` ilk ekran başlığı ve "Oshibori المطبوعة" cümleleri.
   - Kanıt: gövdede 5 yerde Latin "Oshibori" (büyük), meta açıklamada Arapça "الأوشيبوري". Sağdan sola metinde Latin kelime satır yönünü karıştırıyor (ekran görüntüsünde "و Oshibori بشعاركم" sırası kayıyor).
   - Öneri: RU/BG/EL'de yapılan karar neyse (Latin küçük harf) Arapçada da uygulayın ya da tamamen "أوشيبوري" yazın; aynı sayfada ikisi birden kalmasın.
3. **Atlama bağlantısında yinelenen kimlik (düşük).**
   - Sayfa: 254 sayfada `id="hl-icerik"` iki kez (örnek `ana-sayfa/index.html` satır 49). "İçeriğe atla" bağlantısı (klavye kullananlar için) hangisine gideceğini bilemez; tarayıcı ilkini seçer, çoğu zaman sorun çıkmaz.
   - Öneri: betik varsa eski `<span>`ı silsin ya da ikinciyi yeniden adlandırsın.
4. **Ana sayfada kurum kimliği şeması yok (düşük).**
   - Kanıt: `ana-sayfa/index.html` içinde Organization/LocalBusiness yok; yalnız FAQPage. Eklenti (`hijyenlab-google-sema.html`) bunu sağlıyor olabilir ama önizlemede görünmüyor.
   - Öneri: yayın günü Google'ın "Zengin Sonuçlar Testi" ile ana sayfayı bir kez deneyin.
5. **Belge rozetlerinde çok küçük yazı (düşük).**
   - Sayfa: ana sayfa, "Belgeli üretim" bölümü, 390 px.
   - Kanıt: "14001:2026", "22000:2018", "45001:2018" yazıları 7,5 px. Önceki taşma düzelmiş (yazılar daireden taşmıyor) ama okunması zor. Kullanıcı "okunabilirlik" maddesini (14-15) onaylamıştı.
   - Öneri: rozet altı yazıyı en az 11 px yapın; "ISO" dairesi zaten üstte yazıyor.
6. **Küçük dokunma hedefleri (düşük).**
   - Sayfa: ana sayfa 390 px; "Nasıl sunulur →" (98×18 px), "Koku seçenekleri →" (123×18), "veya e-postayla isteyin" (153×19), "Ayarlar" (48×24), "Aydınlatma metni" (99×24).
   - Öneri: bu bağlantılara dikey 8 px iç boşluk verin (görünüm aynı kalır, parmakla basmak kolaylaşır).
7. **Rumencede iki terim karışık (düşük).**
   - Sayfa: `ana-sayfa/ro/`: aynı ürün için "prosop umed rulat" ve "șervețel umed rulat". Romen okur "șervețel"i küçük mendil sanar.
8. **Önizleme klasöründe deneme sayfaları (düşük).**
   - `ana-sayfa/deneme-sicak-soguk/` (5 sayfa) ve `ana-sayfa-taslak/`. Canlıya gitmediğini paket içeriğinden doğruladım, ama yayın günü provasında WordPress'te bu adresler açılmıyor mu bir kez bakın.

## Güçlü yönler
- Sayfalar sağlam: 11 dil × 4 ekran boyutunda yatay kayma sıfır; 308 alt sayfa 360 ve 390 px'te betik hatası ve taşma sıfır; kırık görsel yok (bildirdiğim 2 boş görsel yavaş yüklenen kayan slayt görselleri); görsellerin hepsinde alt metin var.
- Arama motoru tarafı toparlandı: sayfa başlıkları ve açıklamaları artık neredeyse hepsi özgün, 320 sayfada JSON-LD hatasız, eklenti paylaşım etiketlerini ve canonical'ı kendisi yönetiyor.
- İlk ekran net: telefon ve WhatsApp yan yana, iki düğme, çerez kutusu artık düğmeleri örtmüyor.
- Atölye kutusu artık ne yapacağını gösteriyor; WhatsApp yedek yolu var.
- Çeviri: terimler tutarlı, meta yazımı toparlandı (Latin alfabesi dışındaki dillerde de), Bulgarca ve Arapça ölçü işaretleri düzgün.
- Teslim paketi: iki PHP dosyası söz dizimi hatasız (`php -l`); form kodu Origin/Referer denetimi, tuzak alanı, süre sınırı, IP özeti (düz IP saklanmıyor) ve günlük 150 sınırı ile iyi korunmuş; Cloudflare'in form koruması için gerçek IP başlığını okumadığı da talimatta (satır 53-54) dürüstçe yazılı.
- Yasak içerik taraması temiz: fiyat rakamı, mesai saati, avukat ifadesi yok (KVKK/GDPR bağlantıları kapsam dışı).

## Puan: o gün → bugün
- O gün: puan yazılmamıştı (—).
- Bugün: **8,4 / 10**.
- Gerekçe:
  - Arama motoru kimliği (o günün en büyük açığı) ve çerez kutusu düzeldi; ana sayfa yaklaşık %17 kısaldı; atölye kutusu doldu; çeviri ve yazım tutarsızlıklarının çoğu gitti.
  - Kod tarafında yatay kayma ve betik hatası yok, paket sağlam.
  - Puanı düşüren: yabancı dillerde telefonun birinci kanal olmaması, Arapçada "Oshibori" yazımı, ISO 14001:2026 ve Pantone 2027 iddialarının hâlâ doğrulanmaması, küçük yazı/dokunma hedefleri ve yinelenen `hl-icerik`.

## Tek cümlelik görüş
Site 11 Aralık'a göre belirgin biçimde olgunlaşmış ve teknik olarak temiz; yayın öncesi yabancı ilk ekrana telefon kartını koymak, Arapça "Oshibori" yazımını tek biçime çekmek ve ISO/Pantone iddialarının yılını belgeyle doğrulamak yeterli.
