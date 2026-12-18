# Carpathia Labs · 5. tur denetimi (18 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/carpathia/` (aşağıda yalnız dosya adı yazıldı).
Bakılan yer: önizleme kopyası (11 dil, 319 sayfa) + teslim klasörü (`calisma/teslim/`, kurulum eklentisinin `sayfalar.json` dosyası dahil).
Ölçüm: Playwright ile 360, 390, 768 ve 1280 piksel genişlikte; tıklamalarda hangi ölçüm olayının (Analytics'e giden "olay" kaydı) oluştuğu tek tek denendi.

## Kimiz

- Bükreş–Selanik–Sofya merkezli web ajansıyız. Balkanlara çok dilli satış sitesi ve teknik SEO (arama motoru uyumu) yapıyoruz.
- Bu denetimde odak dillerimiz: **Rumence (ro)** ve **Yunanca (el)**; karşılaştırma için **Bulgarca (bg)** ve Rusça (ru).
- Telefonda 360 piksel genişlik bizim için özellikle önemli: Romanya, Yunanistan ve Bulgaristan'da en yaygın telefonlar (Samsung A serisi gibi) bu genişlikte.

## O gün ne demiştik

- **9 Aralık puanımız: 8,2 / 10.**
- Öne çıkan bulgularımız:
  1. 360 px telefonda alt sabit şerit bozuluyor ("WhatsAp/p", teklif düğmesi 3 satır) — **yüksek**.
  2. Özel koku için iki farklı en az sipariş ("bütün ürünler 2 palet" ↔ Oshibori "1 palet") — **yüksek**.
  3. Ürün sayfasındaki numune tıklaması "hl_numune" olarak ölçülmüyor — **yüksek**.
  4. "Yazılı teklif" tıklaması "tekrar sipariş" sayılıyor — **yüksek**.
  5. Yayından sonra canonical (sayfanın "asıl adresim bu" etiketi) ve hreflang (dil eşleştirme etiketi) kontrolü — **yüksek**.
  6. Rumence/Yunanca sayfalar güveni yalnız Türkiye üzerinden kuruyor ("din Turcia" 13 kez) — orta.
  7. Balkanlara yakınlık mesajı yok — orta.
  8. Ürün sayfası WhatsApp mesajında ürün adı yok — orta.
  9. LinkedIn yok; paylaşım görseli yalnız TR/EN — orta.
  10. Google başlıklarında "Oshibori" büyük harf, Bulgarcada iki yazım — orta.
  11. Atölye farklı yazı tipi/renk; iki şema dosyası çakışıyor — orta.
  12. Küçükler: Rumence ana başlık iki anlamlı, "logoul/logo-ul" karışık, Yunanca "Νέα παραγγελία", Pantone gri kodlar düşük kontrast, blog tarihlerinin hepsi aynı gün, Balkan konulu blog yok, tablette satır yapışması, "yukarı çık" düğmesi çakışması, telefon alanında ülke kodu yok, `llms.txt` 80°C, Türkçe görsel adları, "main" işareti yok, sayfa içi büyük stil kodu, önizlemede sekme başlıkları ve bozuk şema görsel adresi.

## Bugün ne gördük (eski bulgu tablosu)

| # | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | 360 px alt şerit bozuluyor | **Düzeldi** | Şerit artık 2 düğme: WhatsApp + E-mail. 360 px'te ro/el/bg/ru dört dilde de iki düğme tek satır, yükseklik 50 px (eskiden 65 px), sayfa genişliği 360 (yatay kayma yok). `home-ro-360.png`, `home-el-360.png`, `rulo-el-360.png` |
| 02 | Özel koku: iki farklı en az sipariş | **Düzeldi** | Ana sayfada artık palet sayısı yok ("putem pregăti și un parfum propriu"). Ürün sayfaları kendi kuralını yazıyor: rulo ve katlı "de la minimum 2 paleți", Oshibori "de la minimum 1 palet" (`sayfa/ro/servetele-umede-rulou/`, `sayfa/ro/oshibori/`, el'de aynı). Çelişki kalmadı. |
| 03 | Ürün sayfası numunesi ölçülmüyor | **Kısmen** | Düğme artık atölyenin numune formunu ürünle açıyor (`/ro/?numune=1&urun=BM12#hl-atolye-uygulama`, teslim `yeni-sayfalar/ro/hijyenlab-rulo-ro.html`). Ama ölçüm kodu bu adresi `#hl-atolye-uygulama` kuralına takıp **hl_atolye** sayıyor; tıklama testinde "Solicitați mostre gratuite ⇒ hl_atolye" (ro rulo), "Ζητήστε δωρεάν δείγματα ⇒ hl_atolye" (el oshibori). Ana sayfadaki numune düğmeleri doğru: "⇒ hl_numune". |
| 04 | "Yazılı teklif" tekrar sipariş sayılıyor | **Düzeldi** | Bağlantı kaldırıldı; kodda ayrı `hl_yazili_teklif` olayı var. Tekrar sipariş bağlantısı doğru "hl_tekrar_siparis" veriyor (ro, el). |
| 05 | canonical / hreflang kontrolü | **Kısmen** (yayın günü işi) | `YAYIN_GUNU_TEST_LISTESI.txt` satır 27–28: "canonical sayfanın kendi adresi", "11 dil + x-default = 12 satır". Kontrol listeye girmiş; asıl doğrulama yayından sonra yapılabilir. |
| 06 | "din Turcia" vurgusu | **Düzeldi** | ro ana sayfada "Turcia" 12 kez geçiyor ama hepsi adres ve gizlilik metninde. Satış metni artık "Producție certificată, export în orice țară"; el: "Πιστοποιημένη παραγωγή, εξαγωγές σε κάθε χώρα". |
| 07 | Balkanlara yakınlık mesajı yok | **Kapsam dışı (kullanıcı kararı)** | Teslim metni kararla sabit: "circa 25 de zile … plus transportul". Ek nakliye süresi yazılmıyor; tartışmıyoruz. |
| 08 | Ürün WhatsApp mesajında ürün adı yok | **Düzeldi** (ısıtıcı hariç, bkz. yeni bulgu 1) | ro rulo: "Bună ziua, aș dori o ofertă de preț: Șervețele umede rulou cu logo personalizat"; el rulo: "…προσφορά τιμής: Υγρές πετσέτες ρολό με το λογότυπό σας"; bg, katlı, mendil, oshibori da ürün adlı. Blog mesajı yazı adını taşıyor ("aș dori informații: Ce este oshibori?…"). |
| 09 | LinkedIn yok | **Duruyor** (sayfa henüz açılmadı) | Başlık kodu `sameAs`: yalnız instagram + x.com. `WEBMASTER_TALIMATI.txt` satır 302: "LinkedIn şirket sayfası … açılınca". |
| 10 | Paylaşım görseli yalnız TR/EN | **Düzeldi** | `teslim/paylasim/` içinde ro, el, bg dahil 9 dilde ana görsel + her blog için dil başına kart; `sayfalar.json`da ro/el/bg'nin 29'ar sayfasının hepsinde `paylasim` dolu. |
| 11 | Google metinlerinde "Oshibori" büyük harf; bg iki yazım | **Düzeldi** | ro/el/bg blog SEO dosyalarında cümle içi büyük "Oshibori" 0 (yalnız cümle başı). bg ürün başlığı "Ошибори (oshibori) с лого", el "Οσιμπόρι (oshibori)": yerel yazım + Latin ad, tutarlı. |
| 12 | Atölye görsel birliği | **Kapsam dışı** (atölye içi başka ekip) | Ana sitedeki atölye kutusu ana sitenin yazı tipi ve renginde (`atolye-kutusu-ro-360.png`). |
| 13 | İki şema dosyası çakışıyor | **Düzeldi** | `EK_AYRINTILI_TALIMAT.txt` satır 389: "Eski hijyenlab-google-sema.html dosyası KULLANILMAZ". |
| 14 | ro ana başlık iki anlamlı | **Düzeldi** | H1: "Producător de șervețele umede și oshibori cu logo". |
| 15 | "logoul / logo-ul" | **Kısmen** | Sitede "logoul" 96, "logo-ul" 4: ana sayfadaki WhatsApp hazır mesajı ("vă trimit logo-ul nostru", 2 bağlantı) ve 2 blogun açıklaması (`fisier-logo-…`, `sfaturi-design-…`, "logo-ului"). |
| 16 | el "Νέα παραγγελία" | **Kısmen** | Bağlantı: "Γράψτε μας στο WhatsApp για νέα παραγγελία →"; açtığı mesaj doğru "να επαναλάβουμε την παραγγελία". Üstündeki soru ("Έχετε ήδη παραγγείλει…;") bağlamı kurtarıyor; yine de "επανάληψη παραγγελίας" daha net. |
| 17 | Pantone kodları düşük kontrast | **Düzeldi** | Yıl yazıları artık #5f6b76 (beyaz üstünde ~5,4:1, gereken 4,5). `pantone-ro-390.png` |
| 18 | Blog tarihlerinin hepsi aynı gün | **Duruyor** | ro/el/bg 21'er yazının hepsi `"datePublished": "2026-12-06"`; teslim `blog-diller/ro` aynı, sayfada "6 decembrie 2026". |
| 19 | Balkan konulu blog yok | **Duruyor** (planlı) | KARARLAR "Sonraki aşama 39: blog konu kümeleri". Yayın öncesi iş değil. |
| 20 | Tablette satır yapışması | **Düzeldi** | 768 px el ilk ekran düzgün; tekrar sipariş satırı iletişim bölümüne taşındı. `home-el-768-ilk.png` |
| 21 | "Yukarı çık" düğmesi çakışıyor | **Düzeldi** | 360 px'te sabit konumlu tek öğe alt şerit; ayrı yuvarlak düğme yok. |
| 22 | Telefon alanında ülke kodu yok | **Düzeldi** | Yabancı formda zorunlu "Țara *" (ülke) alanı var; telefon isteğe bağlı. |
| 23 | `llms.txt` 80°C | **Düzeldi** | `teslim/llms.txt` satır 10: "70–80 °C". |
| 24 | Türkçe görsel dosya adları | **Kısmen** | ro/el kapak görseli kendi dilinde (`ro-servetel-umed-hotel-cu-logo-800.webp`, `el-ygri-petseta-xenodocheiou-me-logotypo-800.webp`); **bg kapağı hâlâ `otel-logolu-islak-havlu-800.webp`**; referans paketleri tüm dillerde Türkçe adlı (`logolu-islak-havlu-referans-hilton.webp`). |
| 25 | "main" işareti yok | **Duruyor** | `<main` sayısı: ana-sayfa/ro 0, blog 0, teslim `hijyenlab-ana-sayfa-ro.html` 0; ürün sayfalarında 1. WordPress teması ekliyorsa sorun yok; yayında bakılmalı. |
| 26 | Sayfa içi büyük stil kodu | **Kısmen** | ro ana sayfa teslim dosyası 225 KB → 122 KB, el 143 KB; ortak stil dosyalarına taşınmış (12.15 "ortak stil dosyaları"). |
| 27 | Önizlemede sekme başlığı / şema görsel adresi | **Kapsam dışı** (önizlemeye özgü) | Sekme başlıkları artık sayfaya özel ("Ce este oshibori? Ghidul prosopului cald"). Şema görsel adresi önizlemede hâlâ "hijyenlab.comhttps://…" ama teslimde doğru; bulgu saymıyoruz. |

## Yeni bulgular

1. **Isıtıcı sayfalarının WhatsApp mesajı 11 dilde genel kaldı — orta.**
   - Sayfa: `sayfa/ro/incalzitor-servetele-umede/`, `sayfa/el/thermantiras-ygron-petseton/`, `sayfa/bg/nagrevatel-za-mokri-karpi/` (ve diğer 8 dil).
   - Kanıt: tek mesaj "Bună ziua, aș dori câteva informații." / "Γεια σας, θα ήθελα κάποιες πληροφορίες." / "Здравейте, интересувам се от повече информация.". Diğer 5 ürün sayfasında ürün adı var. 9 Aralık ortak raporunda (Y1) "yalnız ısıtıcı sayfasında ürüne özel mesaj var" yazıyordu; ısıtıcı adresleri yenilenirken bu kaybolmuş görünüyor.
   - Öneri: diğer ürünlerdeki kalıp: "… aș dori o ofertă de preț: Încălzitor de șervețele umede BM41" (el "…προσφορά τιμής: Θερμαντήρας υγρών πετσετών BM41").

2. **Ürün sayfasındaki numune düğmeleri "hl_atolye" sayılıyor — orta.**
   - Sayfa: bütün ürün sayfaları (ör. `sayfa/ro/servetele-umede-rulou/`, `sayfa/el/oshibori/`).
   - Kanıt: ölçüm kodu `if(...h.indexOf('#hl-atolye-uygulama')>-1...) gonder('hl_atolye')`; numune bağlantısında `data-hl-numune` işareti yok. Tıklama testi: "Solicitați mostre gratuite ⇒ hl_atolye".
   - Öneri: ürün sayfasındaki numune bağlantılarına ana sayfadaki gibi `data-hl-numune` ekleyin ya da `numune=1` içeren adresi "hl_numune" sayın. (Eski bulgu 03'ün kalan kısmı.)

3. **Rumence rulo ürünü iki adla geçiyor: "rulate" ve "rulou" — düşük.**
   - Kanıt: ro sitede "umede rulate" 116 kez; ürün sayfasının WhatsApp mesajı "Șervețele umede **rulou** cu logo personalizat"; alt başlık "Prosop răcoritor rulat". Satış ekibine gelen mesajdaki ad sayfadaki addan farklı.
   - Öneri: mesajda da "Șervețele umede rulate cu logo personalizat".

4. **Telefonda ilk ekrandaki e-posta kartında adres ikiye bölünüyor — düşük.**
   - Sayfa: `ana-sayfa/ro/` 360 px (bütün dillerde aynı kart).
   - Kanıt: `home-ro-360-ilk.png` — "info@ / hijyenlab.com" iki satır.
   - Öneri: 360 px'te adres yerine yalnız "E-mail" yazısı ya da adresin bölünmemesi.

5. **Bulgarca numune kutusunda düğme metni 3 satıra çıkıyor — düşük.**
   - Sayfa: `sayfa/bg/naviti-mokri-karpi/` 360 px.
   - Kanıt: `rulo-bg-numune-360.png` — "Поискайте безплатни мостри" 127×69 px, 3 satır, 13,5 px yazı; ro ve el aynı yerde 2 satır (127×54).
   - Öneri: bg'de kısa metin ("Безплатни мостри").

6. **İki sayfanın Google başlığında marka adı eksik — düşük.**
   - Kanıt: `yeni-sayfalar/seo-basliklar-ve-adresler.txt` EL `/el/oshibori/` "Οσιμπόρι (oshibori) με λογότυπο · Ζεστή πετσέτα 100% βαμβάκι" ve RO sıcak-soğuk "Șervețele calde și reci pentru hoteluri, restaurante": diğer bütün sayfalarda "| HijyenLab" var.
   - Öneri: uzunluk izin veriyorsa "| HijyenLab" ekleyin; vermiyorsa böyle kalabilir.

## Güçlü yönler

- **Dile göre kapak görseli korunmuş:** ro'da Romanya'dan bir otel binası, el'de Ege'de havuzlu otel (`home-ro-360-ilk.png`, `home-el-768-ilk.png`).
- **360 px'te ana satış şeridi artık sağlam:** dört Balkan/Kiril dilinde iki düğme tek satır, 50 px, yatay kayma yok.
- **WhatsApp hazır mesajları bağlamı taşıyor:** ürün sayfasında ürün adı, blogda yazı başlığı, tekrar siparişte "aynı tasarımla tekrar" cümlesi; satış ekibi ilk mesajdan konuyu anlıyor.
- **Numune düğmesi ürünü atölye formuna taşıyor** (`?numune=1&urun=BM12`); 9 Aralık'taki "ziyaretçi ana sayfaya düşüyor, ürün kayboluyor" sorunu çözülmüş.
- **Ölçüm altyapısı genişlemiş:** `hl_yazili_teklif`, `hl_baskisiz`, `hl_dil_secimi` ayrı olaylar; site içi bağlantı tıklamaları da ölçülüyor.
- **Dil kalitesi yüksek kalmış:** Rumence hitap "dumneavoastră", "logoul" büyük çoğunlukta; Yunanca tutarlı; Oshibori yazım kuralı SEO dosyalarına da uygulanmış; Bulgarcada yerel yazım + Latin ad birlikte.
- **Paylaşım kartları yerelleşmiş:** ro/el/bg dahil 9 dilde ana sayfa ve blog kartları; Balkan Facebook/WhatsApp gruplarında paylaşım için hazır.
- **Yabancı form Balkan alıcısına uygun:** firma adı, e-posta, ülke zorunlu; telefon isteğe bağlı; iki gönderme yolu (e-posta / WhatsApp).
- **Sayfa ağırlığı azalmış:** ro ana sayfa teslim dosyası 225 KB'dan 122 KB'a indi.

## Puan: o gün → bugün

- **9 Aralık: 8,2 → 18 Aralık: 8,9 / 10 (+0,7)**
- Neden arttı:
  - O gün "yüksek" dediğimiz 5 işten 3'ü tamamen düzeldi (360 px şerit, özel koku çelişkisi, yazılı teklif ölçümü); canonical/hreflang yayın günü test listesine girdi.
  - Orta önemdeki işlerin çoğu bitti: ürün adlı WhatsApp mesajı, yerel paylaşım görselleri, Oshibori yazımı, şema dosyası, Türkiye odaklı satış cümlesi.
  - Küçük işlerin büyük kısmı da kapanmış (Rumence başlık, Pantone kontrastı, tablet, ülke alanı, `llms.txt`).
- Neden 9'u geçmedi:
  - Ürün sayfası numunesi hâlâ yanlış olay adıyla ölçülüyor; raporda numune talepleri atölye açılışlarıyla karışıyor.
  - Isıtıcı sayfalarının WhatsApp mesajı 11 dilde genel kalmış (eskiden ürüne özeldi).
  - Blog tarihlerinin hepsi aynı gün; LinkedIn yok; bg görsel adı ve birkaç küçük dil tutarsızlığı duruyor.

## Tek cümlelik görüş

Site Balkan pazarı için 9 Aralık'taki yüksek önemli sorunlarının çoğundan kurtulmuş ve 360 px telefonda artık güvenle satış yapıyor; ürün sayfasındaki numune ölçümü ile ısıtıcı WhatsApp mesajı da düzelirse 9 bandına rahatça çıkar.
