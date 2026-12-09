# Çapraz denetim: Nordlicht Studio, Atlas Dijital raporunu inceliyor

**İnceleyen:** Nordlicht Studio (02)
**İncelenen:** Atlas Dijital (01), `reports/denetim/01-atlas/firma-raporu.md`
**Tarih:** 9 Aralık 2026
**Yeni ekran görüntülerimiz:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/02-nordlicht/capraz/`

## Kısa sonuç

Atlas'ın raporu özenli ve büyük kısmı doğru. 31 bulgunun hepsine sitede ve dosyalarda kendimiz baktık:

- **Katılıyoruz: 21** · **Kısmen katılıyoruz: 10** · **Katılmıyoruz: 0**
- Önemini düşürdüğümüz bulgular: 01, 02, 03 (yüksek → orta), 05, 13 (orta → düşük). Yükselttiğimiz: 31 (düşük → orta).
- En önemli düzeltme 01 numaralı bulguda: Atlas telefonu İngilizce tarayıcı diliyle açmış. Tarayıcısı Türkçe olan bir ziyaretçi üstteki "This page is also available in English" şeridini **görmüyor**. "Hemen arayın", "WhatsApp" ve "Logonuzla fiyat alın" düğmeleri çerez penceresinin üstünde, görünür durumda.
- Atlas'ın atladığı 7 bulguyu ekledik. En önemlisi: 7 dilde "istediğiniz kadar saklayın" cümlesi, aynı sayfadaki "2 yıl nemli kalır" bilgisiyle çelişiyor.

## Bulgu bulgu kararlarımız

| ID | Atlas'ın önemi | Kararımız | Önerdiğimiz önem | Gerekçe (ne gördük) |
|---|---|---|---|---|
| 01-atlas-01 | yüksek | kısmen | orta | Tarayıcı dili Türkçe iken TR ana sayfayı 390 px'te açtık (`capraz/tr-home-390-trlocale.png`). Dil şeridi çıkmıyor; arama, WhatsApp ve "Logonuzla fiyat alın" düğmeleri görünüyor. Çerez paneli ekranın alt %15'ini kaplıyor, o kadar. Şerit yalnız tarayıcısı İngilizce olan biri TR sayfayı açınca çıkıyor (`capraz/tr-home-390-enlocale.png`), o zaman Atlas'ın anlattığı sıkışıklık oluyor. Bu ziyaretçi az olduğu için önem orta. Çerez seçimi yapılana kadar şeridi göstermeme önerisi yerinde. |
| 01-atlas-02 | yüksek | kısmen | orta | Doğru: sayfa/en/roll-wet-towels/ düğmeleri `ana-sayfa/en/#hl-atolye-uygulama` ve `#ucretsiz-numune` adresine gidiyor, ürün ya da ölçü bilgisi aktarılmıyor. Ziyaretçi ana sayfada ürünü yeniden seçiyor. Bu bir adım fazla iş çıkarıyor ama talebi engellemiyor. Bu yüzden orta. |
| 01-atlas-03 | yüksek | kısmen | orta | Kurulum paketindeki `veri/sayfalar.json` dosyasına baktık: 319 kaydın yalnız 11'inde (ana sayfalar) `paylasim` dolu. 66 ürün, 11 blog ana sayfası ve 231 yazıda boş. `hlk_yoast_yaz()` görseli yalnız bu alan doluysa yazıyor, bu doğru. Ama eklenti sayfa içeriğini `post_content` alanına da yazıyor (satır 614). Yoast özel görsel bulamayınca içerikteki ilk görseli kullanır. Yani kart çoğu zaman görselsiz çıkmaz, sayfanın ilk görseliyle çıkar (bkz. 01-atlas-31). Sorun gerçek ama "görsel yok" değil, "görsel kontrolsüz". |
| 01-atlas-04 | orta | katılıyorum | orta | `sayfalar.json`: 10 yabancı ana sayfada `hijyenlab-paylasim-1200x630-en.jpg` var. Biz de aynı bulguyu yazmıştık (02-nordlicht-07). Önce DE/FR/ES/RU/AR yapılması makul. |
| 01-atlas-05 | orta | katılıyorum | düşük | TR ana sayfada "Türkiye'nin en iyi ıslak havlusunu" ifadesi ve hero'da "Sağlıklı, hijyenik çözümler." cümlesi var. EN'de ise "trusted by top hotels" deniyor. Referansa dayalı ifade daha inandırıcı. Ama satışı engelleyen bir hata değil, metin iyileştirmesi. |
| 01-atlas-06 | orta | katılıyorum | orta | TR ana sayfa HTML'inde "Hakkımızda" ya da "Fabrikamız" geçmiyor. Paylaşım kartında ve metinde "kendi tesisimizde üretim" deniyor ama bunu gösteren bir sayfa yok. Yabancı alıcı için üretici olduğunu göstermek önemli. |
| 01-atlas-07 | orta | katılıyorum | orta | `capraz/rulo-390.png`: rulo sayfasının üst görseli açık zeminde tek bir ambalaj çizimi. Oshibori sayfasında ise gerçek bir sahne fotoğrafı var. Önerilen görsel (ana sayfadaki otel ve restoran sahneleri) uygun. |
| 01-atlas-08 | orta | katılıyorum | orta | `<div class="olcu"><span>25×25…<span class="on">25×30…` düz `span`. Sayfada bu kutulara bağlı bir tıklama kodu yok. Seçili kutu koyu dolgulu, düğme gibi görünüyor (`capraz/rulo-390.png`). |
| 01-atlas-09 | orta | katılıyorum | orta | Biz de yazmıştık (02-nordlicht-06). Atölyede başlık "Elinizdeki her logo görselinden mendil tasarımı" (`cok-dil/welcome-layout.js`). Atölye ayrı ekipte, iletilmesi yeterli. |
| 01-atlas-10 | düşük | katılıyorum | düşük | sayfa/en/blog/: 3 görsel 3'er kez, 2 görsel 2'şer kez kullanılmış (en-islak-mendil-paketi, sicak-havlu-rulo-islak-havlu, en-logolu-rulo-islak-havlu-beyaz-renkli, restoranda-islak-havlu-servisi, en-rulo-islak-havlu-paketi). |
| 01-atlas-11 | düşük | katılıyorum | düşük | `capraz/en-blog-1280.png`: içerik yaklaşık 700 px genişlikte, 2 sütun. İlk kartta ambalaj görseli çerçevenin içinde küçük duruyor, ikinci kartta fotoğraf tam kaplıyor. Kart başlıkları farklı yükseklikte başlıyor. |
| 01-atlas-12 | düşük | katılıyorum | düşük | Ürün sayfalarındaki `<div class="ikon">` öğelerinde ★, 🛵, 🏢, 🍽, ✋, ☀ gibi emojiler var. Emojiler telefon markasına göre farklı görünür. |
| 01-atlas-13 | orta | kısmen | düşük | `capraz/tr-home-820.png`: "Tekrar sipariş" satırı küçük başlığa çok yakın, düğme altındaki not yarım genişlikte, sekmeler aşağıda kalıyor. Görüntü biraz dağınık ama bozuk değil, bütün düğmeler ilk ekranda. Bu yüzden düşük. |
| 01-atlas-14 | düşük | katılıyorum | düşük | `capraz/rulo-390.png`: 30×35 kutusu alt satırda tek başına kalıyor. |
| 01-atlas-15 | düşük | katılıyorum | düşük | TR kartta "Logolu ıslak havlu ve Oshibori", EN kartta "… wet towels & Oshibori" yazıyor. Sitenin kendi kuralına göre cümle içinde küçük harf olmalı. Kart yenilenirken düzeltilebilir. |
| 01-atlas-16 | orta | kısmen | orta | Latin harfle yazım doğru: sayfa/ar/oshibori'de H1 "Oshibori بشعاركم" ve metinde 29 kez "Oshibori" geçiyor. Aynı sayfada 4 kez de "أوشيبوري" var, yani yazım karışık. Yüzde işareti konusunda Atlas yanılıyor: HTML'de "٪" hiç yok, her yerde "100%" yazıyor. Rozet ile alt başlık aynı karakteri kullanıyor (Atlas'ın kendi `sayfa_ar_oshibori-m.png` görüntüsünde de böyle). |
| 01-atlas-17 | düşük | kısmen | düşük | sayfa/es/toallas-humedas-rollo: kart başlığı "Higiénico", metin "Envasada individualmente: una toalla…". İspanyolca kart başlıklarında eril genel kullanım yaygın, bu yüzden açık bir hata değil. "Higiénica" yapılırsa daha uyumlu olur. sayfa/es/oshibori'de metin zaten "Envasado individualmente", orada uyumsuzluk yok. |
| 01-atlas-18 | orta | katılıyorum | orta | `yeni-sayfalar/en/hijyenlab-rulo-en.html` dosyasındaki Product düğümünde name, description, image, brand, manufacturer, url ve inLanguage var. offers, review ya da aggregateRating yok. Biz de yazmıştık (02-nordlicht-10). |
| 01-atlas-19 | orta | kısmen | orta | Önizlemede üst menü 4 çapadan oluşuyor (Ürünler, Referanslar, Sertifikalar, İletişim), ürün sayfası ve Blog bağlantısı yok. Bu doğru. Ama ürün sayfalarının teslim dosyalarında menü yok, WordPress'te üst menüyü The7 teması gösterecek. Kurulum talimatı alt menüye bağlantıları ekletiyor (ELLE_KURULUM_TALIMATI 5.x), üst menü için bir adım yok. Öneri yerinde, yeri tema menüsü. |
| 01-atlas-20 | düşük | kısmen | düşük | 231 yazının hepsinde datePublished ve dateModified "2026-12-06", yazar `#kurum`. Yazılar gerçekten aynı gün yayına hazırlandığı için tarih yanlış değil. Uzman yazar profili güzel bir iyileştirme olur, hata sayılmaz. |
| 01-atlas-21 | düşük | kısmen | düşük | 4 TR ürün başlığında "| HijyenLab" eki yok. Oshibori başlığında "yüzde 100" yazıyor. Açıklama uzunlukları 159–166 karakter arası (TR yazılar 166/162, FR ana sayfa 163, BG 161). Hepsi doğru. Ama ek eklenince bazı başlıklar 60 karakteri aşar, bu yüzden "her başlığa marka eki" kuralı şart değil. |
| 01-atlas-22 | orta | katılıyorum | orta | ana-sayfa/index.html 246 KB. Logo base64 PNG olarak gömülü, bu ürün sayfalarında da var. Biz de LCP'yi 3,1 sn ölçtük (02-nordlicht-20, 21). Bizim ölçümümüze göre Google Fonts da yüklemeyi yaklaşık 0,75 sn bekletiyor, öneriye bunu da eklemek gerek. |
| 01-atlas-23 | orta | katılıyorum | orta | Hesaplanan renk: "Kafe ve restoranlarda" ve "Resmî kurumlarda" için `rgba(255,255,255,0.42)`, 17 px, mavi zemin üzerinde (`capraz/tr-home-820.png` sekme satırında da okunuyor). Kontrast 4,5:1'in çok altında. |
| 01-atlas-24 | düşük | katılıyorum | düşük | Biz de yazmıştık (02-nordlicht-23): `.yr-m b` #8a949e, 3,08:1. |
| 01-atlas-25 | düşük | katılıyorum | düşük | Biz de yazmıştık (02-nordlicht-24): "Ürün sayfası →" 19 px yükseklikte. |
| 01-atlas-26 | düşük | katılıyorum | düşük | Ana sayfada `<main>` yok (grep: 0), ürün sayfasında var. Biz blog sayfaları için aynı şeyi yazmıştık (02-nordlicht-25). |
| 01-atlas-27 | orta | katılıyorum | orta | sayfa/en/roll-wet-towels: `wa.me/905425699869?text=Hello%2C%20I%20would%20like%20some%20information.` Ürün adı geçmiyor, satış ekibi müşteriye hangi ürünle ilgilendiğini sormak zorunda kalıyor. |
| 01-atlas-28 | düşük | katılıyorum | düşük | WEBMASTER_TALIMATI 4.4: yalnız hl_numune ve hl_whatsapp. Ana sayfa kodunda `hl_form` olayı da var. ELLE_KURULUM_TALIMATI'ndaki olay listesinde hl_form hiç yazmıyor, bu da düzeltilmeli. |
| 01-atlas-29 | düşük | kısmen | düşük | EN kartta "Free samples" rozeti var, kargo ücretinin müşteriye ait olduğu numune bölümünde açıkça yazıyor. Paylaşım kartı bir reklam görseli, her ayrıntıyı içermesi beklenmez. Numune düğmesinin yanına kısa not eklenmesi yeterli. |
| 01-atlas-30 | orta | katılıyorum | orta | Alt bilgide yalnız instagram.com/hijyenlab ve x.com/hijyenlab var. Talimatta "LinkedIn şirket sayfası (açılınca)" deniyor. Biz de yazmıştık (02-nordlicht-09). |
| 01-atlas-31 | düşük | katılıyorum | orta | EN rulo sayfasının ilk içerik görseli `en-rulo-islak-havlu-paketi.webp`, 766×436. Bu bulgu 03'ün asıl etkisini gösteriyor: paylaşım görseli girilmezse Yoast büyük ihtimalle bu WebP'yi seçer. 03 ile birlikte ele alınmalı. Bu yüzden önemi bir basamak yükselttik. |

## Atlas'ın atladığı bulgular

| ID | Departman | Bulgu | Önem | Kanıt | Öneri |
|---|---|---|---|---|---|
| 02-nordlicht-ek-01 | İçerik ve çok dilli metin | "İstediğiniz kadar saklayın" cümlesi, aynı sayfadaki "2 yıl nemli kalır" bilgisiyle çelişiyor | yüksek | Ana sayfalar: en "Keep them as long as you like; they are always ready to serve." ile aynı sayfada "As moist as day one for 2 years". de "Lagern Sie sie, solange Sie möchten…", fr "aussi longtemps que vous le souhaitez", it "Conservatele quanto volete", ro "cât timp doriți", es "el tiempo que quiera", ru "сколько угодно". TR'de bu cümle yok. | 7 dilde cümleyi "Açılmadan 2 yıla kadar dayanır, her an servise hazır" anlamına çevirin. |
| 02-nordlicht-ek-02 | Mobil deneyim | Sayı ile birimi telefonda ayrı satırlara düşüyor | orta | ana-sayfa/de, 390 px: büyük yazı "70–" / "80 °C" diye iki satıra bölünüyor (`02-nordlicht/kanit-de-390-70-80-kirilma.png`). "25×30 cm" de bölünüyor (`kanit-de-390-25x30-cm-kirilma.png`). | Sayıyla birim arasına bölünmeyen boşluk koyun, büyük sıcaklık yazısını tek satırda tutun. |
| 02-nordlicht-ek-03 | UX/UI tasarım | Almanca numune rozetinde kelime yarıdan bölünmüş | orta | ana-sayfa/de, 1280 px: rozette "KOSTENLOS / E Muster" yazıyor (`02-nordlicht/kanit-de-kostenlose-rozet.png`). | Rozette "GRATIS" yazın ya da yazı boyutunu küçültün. Diğer uzun dillerde de rozete bakın. |
| 02-nordlicht-ek-04 | Dönüşüm ve analitik | Telefon alanında ülke kodu örneği yok | orta | ana-sayfa/de ve /en: `<input type="tel" autocomplete="tel" required>`, örnek metin (placeholder) yok. Formu denedik, WhatsApp mesajına numara ülke kodu olmadan geçti: "Telefon: 0151 2345678" (`02-nordlicht/form-de-gonderildi-390.png`). Yurt dışındaki bir numarayı Türkiye'den geri aramak bu hâliyle zor. | Alana dile göre örnek koyun ("+49 …", "+44 …") ya da "ülke koduyla" notu ekleyin. Formun sadeliği bozulmaz. |
| 02-nordlicht-ek-05 | İçerik ve çok dilli metin | Kullanılmış havlunun geri dönüştürülebildiği iddiası inandırıcı değil | orta | ana-sayfa/de: "Sowohl die Verpackung als auch das Tuch darin sind recycelbar." EN'de de "…recyclable" diyor. Kullanılmış ıslak havlunun geri dönüşüme gitmediğini Avrupalı alıcı bilir, bu cümle sitenin geri kalanına olan güveni de azaltır. | Cümleyi yalnız ambalajla sınırlayın, ISO 14001 bilgisini koruyun. |
| 02-nordlicht-ek-06 | Strateji ve marka konumlandırma | Almanca sayfada Almanya'ya teslim bilgisi yok, ihracat listesinde Almanya geçmiyor | orta | ana-sayfa/de: "Deutschland" kelimesi 0 kez geçiyor. İhracat haritasındaki ülkeler (Kanada, ABD, Fransa, Belçika, Avusturya … Polonya) arasında Almanya yok. Teslim süresi de yalnız "zzgl. internationalen Versands" diye geçiyor. | Almanca sayfaya yaklaşık teslim süresi ("Lieferung nach Deutschland: ca. X Tage") yazın. Almanya'ya satış varsa listeye ekleyin. |
| 02-nordlicht-ek-07 | Mobil deneyim / Atölye | Atölyede "Logo yükle" düğmesi ilk ekranda görünmüyor | orta | cok-dil (de), 1280×800: düğme yaklaşık y=1016 px'te, ekranın altında kalıyor (`02-nordlicht/atelier-de-1280-tam.jpg`, `atelier-de-390-ilk.png`). Atölye ayrı ekipte, deneyim olarak değerlendirdik. | Yükleme düğmesini örnek karuselinin üstüne alın (atölye ekibine iletilecek). |

## Atlas ile ortak noktalarımız

Atlas ile şu konularda aynı sonuca vardık: paylaşım görselleri (03/04 ↔ bizim 07/08), LinkedIn (30 ↔ 09), Product şeması (18 ↔ 10), atölyenin görsel kimliği (09 ↔ 06), ana sayfa hızı (22 ↔ 20/21), kontrast, dokunma alanı ve `main` bölgesi (24/25/26 ↔ 23/24/25). Bu konular iki ekip tarafından ayrı ayrı bulunduğu için öncelik listesinde üst sıraya alınabilir.

Ayrıştığımız iki konu:
- **01:** Türkçe tarayıcıyla açan ziyaretçi için ilk ekran sorunu Atlas'ın anlattığı kadar ağır değil.
- **03:** Paylaşım görseli girilmezse kart görselsiz çıkmaz, ama hangi görselin çıkacağını site sahibi seçemez.
