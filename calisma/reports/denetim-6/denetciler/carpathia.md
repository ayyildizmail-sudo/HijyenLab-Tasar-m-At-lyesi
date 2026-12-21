# Carpathia Labs · 6. tur denetimi (21 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/carpathia/` (aşağıda yalnız dosya adı yazıldı).
Bakılan yer: önizleme kopyası (11 dil, 319 sayfa), teslim klasörü, ürün bilgi PDF'leri.
Karşılaştırma: 18 Aralık'taki hal, önizleme deposunun o günkü son kaydından (087ba26, 18.12 19:12) ayrı bir klasöre çıkarılıp aynı ölçüm betiğiyle ölçüldü. Böylece "önce" rakamları tahmin değil, ölçüm.
Ölçüm: Playwright ile 360×740, 390×844, 768×1024, 1280×800, 1366×768 ve 1920×1080.

## Kimiz

- Bükreş–Selanik–Sofya merkezli web ajansıyız. Balkanlara çok dilli satış sitesi ve teknik SEO (arama motoru uyumu) yapıyoruz.
- Odak dillerimiz **Rumence (ro)** ve **Yunanca (el)**; karşılaştırma için **Bulgarca (bg)**.
- 360 px telefon bizim için önemli (Balkanlarda en yaygın Samsung A serisi). Ama Balkanlarda otel ve zincir restoran satın alma işi çoğunlukla **masaüstünde** yapılıyor; bu turda masaüstünü de ayrıca ölçtük.

## 18 Aralık'ta ne demiştik

- **Puanımız: 8,9 / 10** (9 Aralık'ta 8,2).
- Açık kalan önemli işler:
  1. Isıtıcı sayfalarının WhatsApp mesajı 11 dilde genel (orta).
  2. Ürün sayfasındaki numune tıklaması "hl_atolye" diye ölçülüyor (orta).
  3. Rumence rulo ürünü iki adla: sayfada "rulate", WhatsApp mesajında "rulou" (düşük).
  4. Telefonda ilk ekrandaki e-posta adresi ikiye bölünüyor (düşük).
  5. Bulgarca numune düğmesi 360 px'te 3 satır (düşük).
  6. İki sayfanın Google başlığında "| HijyenLab" yok (düşük).
  7. Küçükler: Rumence "logo-ul" 4 yerde, Yunanca "νέα παραγγελία", blog tarihlerinin hepsi aynı gün, LinkedIn yok, bg kapak görselinin adı Türkçe, sayfalarda `<main>` işareti yok, canonical/hreflang'ın yayında kontrolü.

## Bugün ne gördük (önce → sonra)

| # | 18 Aralık bulgusu | Bugün | Kanıt |
|---|---|---|---|
| 1 | Isıtıcı WhatsApp mesajı genel | **Düzeldi** | ro: "Bună ziua, aș dori informații despre încălzitorul de șervețele umede BM41 (RTD-23A)." el: "…πληροφορίες για τον θερμαντήρα υγρών πετσετών BM41 (RTD-23A)." bg: "…информация за нагревателя за мокри кърпи BM41 (RTD-23A)." (`sayfa/ro/incalzitor-servetele-umede/`, `sayfa/el/thermantiras-ygron-petseton/`, `sayfa/bg/nagrevatel-za-mokri-karpi/`) |
| 2 | Ürün sayfası numunesi "hl_atolye" sayılıyor | **Düzeldi** | Ölçüm kodu artık önce numuneye bakıyor: `if(a.hasAttribute('data-hl-numune')||…||h.indexOf('numune=1')>-1){gonder('hl_numune',a);return;}` (`sayfa/ro/servetele-umede-rulou/index.html`). Numune talepleri raporda atölye açılışlarından ayrı görünecek. |
| 3 | ro "rulate" / "rulou" | **Duruyor** | H1 ve başlık "Șervețele umede **rulate** cu logo personalizat"; WhatsApp mesajı hâlâ "…ofertă de preț: Șervețele umede **rulou** cu logo personalizat". Sayfada "rulate" 12, "rulou" 12 (adres dahil). Aynısı Yunancada da var (yeni bulgu 4). |
| 4 | E-posta adresi ilk ekranda ikiye bölünüyor | **Kapsam dışı (kullanıcı kararı)** | 5. denetim madde 10: 360 px kartta tek satır sığmıyor, iki satır bilerek kaldı, yazı 15 px'e büyütüldü. `el-390-y0.png`'de "info@ / hijyenlab.com" düzgün okunuyor. Tartışmıyoruz. |
| 5 | bg numune düğmesi 3 satır | **Duruyor** | `sayfa/bg/naviti-mokri-karpi/` 360 px: "Поискайте безплатни мостри" 127×69 px (3 satır); ro ve el aynı yerde 127×54 (2 satır). |
| 6 | Google başlığında marka adı yok | **Duruyor** | `sayfa/el/oshibori/`: "Οσιμπόρι (oshibori) με λογότυπο · Ζεστή πετσέτα 100% βαμβάκι"; `sayfa/ro/servire-servetele-calde-si-reci/`: "Șervețele calde și reci pentru hoteluri, restaurante". Diğer sayfalarda "| HijyenLab" var. Uzunluk nedeniyle bilinçli olabilir; önemi düşük. |
| 7 | "logoul / logo-ul" | **Duruyor** | "logo-ul" 4 yerde: `ana-sayfa/ro/` (WhatsApp hazır mesajı, 2 bağlantı), `sayfa/ro/blog/fisier-logo-…` ve `sayfa/ro/blog/sfaturi-design-…` (birer). |
| 8 | el "νέα παραγγελία" | **Duruyor (kısmen iyi)** | Bağlantı hâlâ "Γράψτε μας στο WhatsApp για νέα παραγγελία →"; açtığı mesaj doğru "επανάληψη" anlamında. Bağlam kurtarıyor. |
| 9 | Blog tarihlerinin hepsi aynı gün | **Duruyor** | ro 21/21, el 21/21 yazı `"datePublished": "2026-12-06"`. |
| 10 | LinkedIn yok | **Duruyor (planlı)** | `teslim/hijyenlab-baslik-kodu.html` `sameAs`: yalnız Instagram + x.com; `WEBMASTER_TALIMATI.txt` satır 308 "LinkedIn … açılınca". |
| 11 | bg kapak görselinin adı Türkçe | **Duruyor** | `ana-sayfa/bg/` ilk ekran görseli `otel-logolu-islak-havlu-800.webp` (ro/el kendi dilinde). Yeni PDF'ler ve koli/palet görselleri de Türkçe adlı (`logolu-rulo-islak-havlu-urun-bilgi-sayfasi-ro.pdf`, `koli-20x40x60-cm.webp`); alt metinleri ise her dilde doğru. Etkisi küçük. |
| 12 | `<main>` işareti yok | **Duruyor** | `<main` sayısı: `ana-sayfa/ro/` 0, `sayfa/ro/blog/ce-este-oshibori/` 0, ürün sayfası 1. WordPress teması ekliyorsa sorun yok; yayında bakılmalı. |
| 13 | canonical / hreflang yayında kontrol | **Kısmen (yayın günü işi)** | Yayın günü test listesinde duruyor; ancak yayından sonra doğrulanabilir. |
| 14 | Ana sayfa CSS'inin sadeleştirilmesi | **Kapsam dışı (kullanıcı kararı)** | 5. denetim madde 26: yayın sonrası bakıma bırakıldı. |

**Önce→sonra kısa yorum:** 18 Aralık'ta "orta" dediğimiz iki iş (ısıtıcı mesajı, numune ölçümü) tamamen kapanmış; satış ekibine gelen her WhatsApp mesajı artık ürünü söylüyor, numune talepleri doğru sayılıyor. Küçük dil işleri (rulou, logo-ul, bg düğmesi) yerinde duruyor. Bunun üstüne ürün sayfalarına gelen **"Ambalare și transport / Συσκευασία και αποστολή" satırı, koli ve palet görselleri ve indirilebilir ürün bilgi PDF'leri** Balkan alıcısı için gerçek bir artı. Buna karşılık ana sayfa **masaüstünde ve tablette** 18 Aralık'tan beri iki katından uzun hale geldi (aşağıda).

## Yeni bulgular

1. **Masaüstü ve tablette ürünler 15. ekrana itildi; ana sayfa iki katından uzun — yüksek.**
   - Sayfa: `ana-sayfa/` ve 10 yabancı dil (ölçülen: tr, en, ro, el).
   - Kanıt (1280×800, aynı betik, 18 Aralık → bugün):
     - TR: sayfa boyu 8.890 → **19.345 px** (11,1 → 24,2 ekran); "Ürünlerimiz" 1.547 → **11.975 px** (1,9 → 15,0 ekran); "İletişim" 7.539 → 17.993 px.
     - EL: sayfa boyu 9.483 → 19.937 px; "Τα προϊόντα μας" 1.420 → **11.848 px** (14,8 ekran).
     - Sebep: "Referanslarımız" bölümü 828 px'ten **11.256 px**'e çıktı. Masaüstünde 13 müşteri paneli alt alta, her biri bir tam ekran (13 × 800 = 10.400 px); sonra 3–4 sıra kayan logo şeridi daha geliyor.
     - Tablet 768×1024 (ro): her panel 1.024 px; ürünler **15.047 px** (14,7 ekran), sayfa 24 ekran. 1366×768: 14,9 ekran; 1920×1080: 14,5 ekran.
     - Panellerde hiçbir bağlantı ya da düğme yok (13 panelde 0); ziyaretçi 13 ekran boyunca yalnız kaydırıyor.
   - Görüntüler: `tr-1280-y700.png`, `tr-1280-y1400.png`, `tr-1280-y2000.png`, `tr-1280-y5000.png`, `tr-1280-y11300.png`, `ro-768-panel2.png`.
   - Öneri: masaüstünde ve tablette de telefondaki gibi **tek panellik yatay kaydırma** (1 ekran). Bölüm sırası önerimiz aşağıda.

2. **"Kaymayı durdur" düğmesi müşteri panellerini durdurmuyor — orta.**
   - Sayfa: `ana-sayfa/` ve `ana-sayfa/ro/` 390 px (11 dilde aynı kod).
   - Kanıt: düğmeye basıldı; düğme "Kaymayı başlat" oldu, `aria-pressed="true"`, bölüme `durdu` sınıfı geldi. Ama panel kutusunun yatay konumu 7 saniye içinde 0 → 780 px (iki panel ilerledi). Panel kodu yalnız panelin kendisine dokunulunca duruyor (`pointerdown/touchstart/wheel/keydown` kutu üzerinde); düğme yalnız logo şeritlerini durduruyor.
   - Öneri: düğme panel kaydırmasını da durdursun (ziyaretçi "durdur" dediğinde hiçbir şey kaymasın).

3. **Masaüstü/tablette panel sayacı sohbet düğmesinin altında kalıyor — düşük.**
   - Kanıt: `tr-1280-y5000.png` ("06 /" sonrası sohbet düğmesinin altında), `ro-768-panel2.png` ("02 / 13" tamamen düğmenin altında).
   - Öneri: sayacı sola ya da panelin üstüne almak; 1. bulgu uygulanırsa kendiliğinden çözülür.

4. **Yunanca rulo ürününde de iki ad — düşük.**
   - Sayfa: `sayfa/el/ygres-petsetes-rolo/`.
   - Kanıt: H1 "Τυλιγμένες υγρές πετσέτες με το λογότυπό σας"; WhatsApp mesajı "…προσφορά τιμής: Υγρές πετσέτες **ρολό** με το λογότυπό σας". `sayfa/el/oshibori/` mesajı Latin "Oshibori με λογότυπο", H1 "Οσιμπόρι (oshibori)".
   - Öneri: mesajda H1'deki ad (Rumence "rulate" maddesi ile aynı iş).

5. **Yeni içerikler Balkan dillerinde iyi — bulgu değil, not.** ro/el/bg ürün tablolarında "Ambalare și transport: Bax 20×40×60 cm, aprox. 10 kg · 36 de baxuri pe palet", "Συσκευασία και αποστολή: Κιβώτιο 20×40×60 cm, περίπου 14 kg", "Опаковка и транспорт: Кашон 20×40×60 см, около 10 кг"; PDF'lerde terimler sayfa ile aynı, "transportul internațional nu este inclus", "τα μεταφορικά βαρύνουν τον πελάτη" doğru. 360 px'te yatay taşma 0 (ro, el, bg ürün ve ana sayfa). Müşteri panellerinde yerel adlar doğru: "Primăria Metropolitană Istanbul", "Μητροπολιτικός Δήμος Ιστανμπούλ", "Голяма община Истанбул"; Yunanca büyük harf etiket "ΑΠΟ ΤΟΥΣ ΠΕΛΑΤΕΣ ΜΑΣ" vurgusuz, kurala uygun (`el-360-panel11.png`).

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçülen bölüm sırası (11 dilde aynı): Açılış → Referanslar (+13 panel +logo şeritleri) → Ürünler → Tasarım Atölyesi → Ücretsiz numune → Baskı → Sertifikalar → Yılın renkleri → SSS → İletişim.

### (a) Referanslar, büyük paneller ve açılıştaki mockuplar abartılı mı, üst üste mi?

- **Telefonda: hayır, kabul edilebilir.** 390 px'te paneller tek kutuda yana kayıyor (560 px; 360 px'te 503 px), arkasından 2 sıra logo şeridi. Bölüm 349 → 947 px uzadı; ürünler 1,4 → 2,1 ekrana geldi. Bu bedel güçlü bir "kimlerle çalışıyoruz" anı için makul.
- **Masaüstü ve tablette: evet, abartılı.** Aynı şey (logolu paket) arka arkaya üç katmanda gösteriliyor:
  1. Açılışta 6,5 saniyede bir değişen 4 sahne, her sahnede iki kayan paket (16 paket görseli; masaüstünde Sheraton + Marriott ilk anda görünüyor — `tr-1280-y0.png`).
  2. Hemen ardından 13 tam ekran panel; **ilk panel yine Marriott** (`tr-1280-y700.png`: açılışın altı ile Marriott paneli aynı karede).
  3. Panellerden sonra 3–4 sıra kayan logo şeridi (TR'de 43 marka).
- Ölçülen marka tekrarı:
  - **Rumence/Yunanca:** 13 panel markasının **12'si açılışta zaten var**, **13'ü de** logo şeridinde tekrar ediyor; açılıştaki 16 markanın 15'i şeritte yeniden çıkıyor. Yani yabancı ziyaretçi aynı markayı ilk 12 ekranda çoğunlukla **üç kez** görüyor.
  - **Türkçe:** 13 panelin 8–9'u açılışta, 11'i şeritte (1280 px).
- Sonuç: Paneller tek başına güzel ve güven veriyor; sorun **sayı ve yükseklik** (13 × tam ekran) ve açılışla **aynı markayla başlaması**.

### (b) Ürünlere ve iletişime ulaşmak için ne kadar kaydırılıyor?

| Ekran | Dil | Ürünler başı | İletişim bölümü başı | Sayfa toplamı |
|---|---|---|---|---|
| 390×844 | TR | 1.805 px · 2,1 ekran (18.12: 1.207 · 1,4) | 6.768 px · 8,0 ekran | 8.333 px · 9,9 ekran (18.12: 7.735) |
| 390×844 | EL | 1.790 px · 2,1 ekran (18.12: 1.192) | 7.643 px · 9,1 ekran | 9.223 px · 10,9 ekran |
| 360×740 | RO | 1.716 px · 2,3 ekran | 7.139 px · 9,6 ekran | 8.682 px · 11,7 ekran |
| 1280×800 | TR | **11.975 px · 15,0 ekran** (18.12: 1.547 · 1,9) | 17.993 px · 22,5 ekran | 19.345 px · 24,2 ekran (18.12: 8.890) |
| 1280×800 | EL | **11.848 px · 14,8 ekran** (18.12: 1.420) | 18.539 px · 23,2 ekran | 19.937 px · 24,9 ekran |
| 768×1024 | RO | **15.047 px · 14,7 ekran** | 22.635 px · 22,1 ekran | 24.548 px · 24,0 ekran |

Not: iletişim düğmeleri (WhatsApp, e-posta/telefon) ilk ekranda ve telefonda alt şeritte hep görünüyor; yani iletişime 0 px'te ulaşılıyor. Uzun olan, **ürünlere** ve iletişim formuna giden yol.

### (c) Sıra değişirse ya da araya bir şey girerse akış iyileşir mi?

**Telefonda böyle kalabilir; masaüstü/tablette değişmeli.** Önerimiz (yalnız sıra, sayı ve yoğunluk; logolar, yazı tipleri ve renkler aynı):

1. **Açılış** (olduğu gibi).
2. **Referanslar — kısa hali:** başlık + paneller masaüstünde de telefondaki gibi **tek kutuda yana kayan** (1 ekran), ardından **2 sıra** logo şeridi (masaüstünde 4 yerine). Panellerin ilk sırası açılışta o an görünen markayla başlamasın (ör. Hilton ya da Garanti BBVA ile başlasın; logolar aynen kalır, yalnız sıra).
   - Tahmini etki: bölüm ~11.250 px → ~1.500 px; ürünler 1280 px'te 15. ekrandan **yaklaşık 2,5–3. ekrana** gelir; sayfa ~24 → ~12 ekran.
3. **Ürünlerimiz.**
4. **Ücretsiz numune** (atölyenin önüne alınsın): Balkan alıcısı için ürünü gördükten sonraki en kolay adım numune; ürün kartlarının hemen altında doğal geçiş olur.
5. **Tasarım Atölyesi.**
6. **Baskı** ("tasarımdan pakete") — kısa süreç bölümü görevini zaten görüyor; ayrı bir güven/süreç bölümü eklemeye gerek yok.
7. **Sertifikalar.**
8. **SSS.**
9. **Yılın renkleri** (süs niteliğinde; SSS'den sonra ya da iletişimden hemen önce).
10. **İletişim.**

Gerekçe: masaüstünde ziyaretçi 13 ekran boyunca bağlantısız panel kaydırıyor; biz Balkanlardaki B2B sitelerinde satın almacının 3–4 ekranda ürün görmezse geri döndüğünü görüyoruz. Telefonda ise ürünler 2,1 ekranda; burada sıra değişikliğinin kazancı küçük, numuneyi ürünlerin altına almak yeterli.

### (d) Başka tekrarlar

- **"Referanslarımızdan" etiketi 13 kez** (her panelde; ro "Din referințele noastre", el "ΑΠΟ ΤΟΥΣ ΠΕΛΑΤΕΣ ΜΑΣ"); bölüm başlığı zaten aynı şeyi söylüyor. Tek kutuya alınırsa sorun olmaz.
- **WhatsApp bağlantısı 8, numune bağlantısı 3** (açılış, numune bölümü, iletişim): dağılım makul; telefonda alt şerit de var. Sorun değil.
- **"2 saatte tasarım" sözü ro/el'de 2 kez** (açılış alt yazısı + atölye): kullanıcı kararı, kalsın; iki kez fazla değil.
- **"Önde gelen otellerin tercih ettiği"** fikri üç yerde: referans girişi ("Türkiye'nin önde gelen otelleri…"), numune başlığı ("Önde gelen otellerin tercih ettiği ıslak havlu…"), ve panellerin kendisi. Numune başlığı bu kadar referanstan sonra fazla geliyor; numune bölümü ürünlerin altına alınırsa tekrar hissi azalır.
- **Masaüstünde iki ayrı "logolu paket duvarı"** (13 panel + 43 logolu şerit) aynı amaca hizmet ediyor; birinin kısaltılması yeterli.

## Güçlü yönler

- **WhatsApp hazır mesajları artık 6 ürünün hepsinde ürünü söylüyor** (ısıtıcı dahil, model numarasıyla); satış ekibi ilk mesajdan konuyu anlıyor.
- **Numune ölçümü doğru**: ürün sayfası numunesi "hl_numune" sayılıyor.
- **Ürün sayfalarında "Paketleme ve nakliye" satırı + koli ve palet görselleri** (ro, el, bg yerel terimlerle: bax/κιβώτιο/кашон): Balkan alıcısı nakliye fiyatını sormadan önce gereken bilgiyi sayfada buluyor.
- **Yerel dilde 1 sayfalık ürün bilgi PDF'leri**: satın almacı içeride paylaşabiliyor; teslim süresi ve "uluslararası nakliye dahil değil" net.
- **Müşteri panelleri yerelleştirilmiş**: yabancı dillerde uluslararası markalar ve Avrupa Parlamentosu; kurum adları her dilde doğru.
- **Telefonda panel kutusu iyi çalışıyor**: 360 px'te yatay taşma 0, uzun yerel adlar ("Μητροπολιτικός Δήμος Ιστανμπούλ") iki satıra düzgün iniyor.
- Dil kalitesi yüksek kalmış: Rumence "dumneavoastră", Yunanca büyük harfte vurgusuz yazım, Bulgarca yerel + Latin oshibori.

## Puan: 18 Aralık → bugün

- **18 Aralık: 8,9 → bugün: 8,8 / 10 (−0,1)**
- Neden yükselmesi gerekirdi:
  - 18 Aralık'ta açık bıraktığımız iki orta önemli iş (ısıtıcı mesajı, numune ölçümü) kapandı.
  - Paketleme/nakliye satırı, koli-palet görselleri ve yerel PDF'ler Balkan ihracat satışını doğrudan güçlendiriyor.
- Neden yine de bir tık düştü:
  - Masaüstü ve tablette ürünlere ulaşmak 1,9 ekrandan **15 ekrana** çıktı; ana sayfa 11 → 24 ekran. B2B alıcının çoğunun masaüstünde olduğu Balkan pazarında bu, yeni içeriklerin kazancını büyük ölçüde götürüyor.
  - "Kaymayı durdur" panelleri durdurmuyor.
  - Küçük dil işleri (rulou/ρολό, logo-ul, bg numune düğmesi, blog tarihleri) yerinde.
- Panel bölümü masaüstünde tek kutuya indirilirse puanımız **9,1–9,2**'ye çıkar.

## Tek cümlelik görüş

Ürün sayfaları ve satış mesajları Balkan alıcısı için şimdiye kadarki en iyi halinde, ama 13 tam ekran müşteri paneli masaüstü ve tablette ürünleri 15. ekrana itiyor; paneller telefondaki gibi tek kutuya inerse site 9 bandını rahatça geçer.
