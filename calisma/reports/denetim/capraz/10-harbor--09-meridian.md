# Harbor B2B, Meridian Erişim raporunu denetledi

**İnceleyen:** Harbor B2B (kıdemli denetim ekibi)
**İncelenen:** Meridian Erişim, `calisma/reports/denetim/09-meridian/firma-raporu.md` (25 bulgu)
**Tarih:** 9 Aralık 2026
**Nasıl baktık:** Her bulguyu önizlemenin yerel kopyasında ve teslim dosyalarında kendimiz kontrol ettik. Telefon (390 px), tablet (768 px) ekran görüntüsü aldık, sayfa kodunu ve kurulum verisini taradık. Bizim ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/harbor/` (aşağıda yalnız dosya adıyla anılıyor).

## Kısa sonuç

Meridian'ın raporu genel olarak sağlam ve kanıtlı. 25 bulgunun 18'ine katılıyoruz, 6'sına kısmen katılıyoruz, 1'ine katılmıyoruz.

- **Katılmadığımız:** 06 (yazı tipi). Rusça, Bulgarca ve Yunancada Kiril/Yunan harfleri için "Commissioner", Arapçada "Noto Sans Arabic" yazı tipi zaten yükleniyor. Bulgu eski bir duruma göre yazılmış.
- **Önemini düşürdüklerimiz:** 02 (paylaşım görseli) yüksekten ortaya, 03 (görselsiz iki blog yazısı) yüksekten ortaya; 08, 09, 11 ortadan düşüğe.
- **En önemli bulgu:** 01. Arapça ana sayfada ölçüler ters okunuyor (25×30 yerine "30×25"); bu, müşteriye yanlış ölçü bilgisi demek.
- **Bizim eklediklerimiz (2 adet, düşük):** Google açıklamalarında Oshibori'nin cümle içinde büyük harfle yazılması; İtalyanca önizleme sayfalarının sekme başlığının İngilizce olması.

## Bulgu bulgu kararlarımız

| No | Konu | Meridian | Kararımız | Önerdiğimiz önem |
|---|---|---|---|---|
| 01 | Arapça ana sayfada ölçüler ters | yüksek | katılıyorum | yüksek |
| 02 | Ürün ve blog sayfalarının paylaşım görseli yok | yüksek | kısmen | orta |
| 03 | 05 ve 09 numaralı blog yazılarında görsel yok | yüksek | katılıyorum | orta |
| 04 | Renk kontrastı yetersiz | orta | katılıyorum | orta |
| 05 | Rusça/Bulgarcada Oshibori iki alfabeyle | orta | katılıyorum | orta |
| 06 | Kiril/Yunan/Arap harfi yok | orta | katılmıyorum | düşük |
| 07 | 70–80°C telefonda iki satıra bölünüyor | orta | katılıyorum | orta |
| 08 | Yabancı dillerde paylaşım görseli İngilizce | orta | kısmen | düşük |
| 09 | LinkedIn yok | orta | kısmen | düşük |
| 10 | GA4 önemli etkinlik listesi eksik | orta | katılıyorum | orta |
| 11 | Yabancı dillerde güven cümlesi Türkiye odaklı | orta | kısmen | düşük |
| 12 | Atölye farklı marka gibi | orta | katılıyorum | orta |
| 13 | Atölye açılışta 3,37 MB | orta | katılıyorum | orta |
| 14 | "İçeriğe atla" bağlantısı yok | düşük | katılıyorum | düşük |
| 15 | Aynı adlı tekrarlanan bağlantılar | düşük | katılıyorum | düşük |
| 16 | Oshibori kaydırma alanının adı yok | düşük | katılıyorum | düşük |
| 17 | Blog kartında görsel metni = başlık | düşük | katılıyorum | düşük |
| 18 | Arapça atölyede nokta ve ok yönü | düşük | katılıyorum | düşük |
| 19 | Telefon alanında örnek yok | düşük | kısmen | düşük |
| 20 | Ürün kartı görselleri büyük | düşük | katılıyorum | düşük |
| 21 | Çerez şeridiyle sayfa sonunda boşluk | düşük | katılıyorum | düşük |
| 22 | Ürün görselinde beyaz dikdörtgen | düşük | katılıyorum | düşük |
| 23 | 30×35 düğmesi alt satıra düşüyor | düşük | katılıyorum | düşük |
| 24 | Vitrinde tanınan bina | düşük | katılıyorum | düşük |
| 25 | Blog listesinde konu başlığı yok | düşük | kısmen | düşük |

### 01 – Arapça ana sayfada ölçüler ters (katılıyorum, yüksek)
Kendimiz gördük. Kaynakta doğru yazılmış ("المقاسات: 25×25 · <b>25×30</b> · 30×30 · 30×35 سم"), ama ekranda sağdan sola akış yüzünden "30×25" diye görünüyor (`h-ar-olcu.png`, Meridian'ın `ar-ana-sayfa-olculer.png` görüntüsüyle aynı). "En çok tercih edilen" rozetinde de "30×25" yazıyor. Ürün sayfalarında ölçüler `<bdi dir="ltr">` ile korunduğu için doğru. Arapça bilen bir müşteri yanlış ölçü okur; bu yüzden yüksek önem doğru. Sıcak bölümdeki "–70 / 80°C" bölünmesi de doğru tespit (07 ile birlikte ele alınmalı).

### 02 – Paylaşım görseli (kısmen, orta)
Kurulum verisinde (`hijyenlab-kurulum.zip` içindeki `veri/sayfalar.json`) 319 kayıttan yalnız 11'inde (ana sayfalar) "paylasim" alanı var; eklenti paylaşım görselini yalnız bu alan doluysa yazıyor ve öne çıkan görsel atamıyor. Bunlar doğru. Ancak "görselsiz çıkar" kesin değil: SEO eklentisi açık bir paylaşım görseli yoksa genellikle sayfadaki ilk görseli kullanır. Yani sorun büyük olasılıkla "yanlış ya da rastgele görsel çıkması" düzeyinde. Öneri (her sayfaya kendi ürün/kapak görselini atamak) yerinde; önem orta.

### 03 – Görselsiz blog yazıları (katılıyorum, orta)
Doğruladık: `blog/05-logolu-islak-mendil-logo-dosyasi.html` ve `blog/09-kolonyali-mendil-mi-kokulu-islak-havlu-mu.html` dosyalarında görsel sayısı 0; 10 yabancı dildeki 20 karşılığında da 0. Diğer Türkçe yazıların hepsinde en az 1 görsel var. Eksik gerçek, ama yalnız 2 konu (22 sayfa) etkileniyor ve içerik metin olarak tam; bu yüzden yüksek değil orta.

### 04 – Renk kontrastı (katılıyorum, orta)
Ölçtük: "Hemen Ara" beyaz yazı / #1fbf5b zemin = 2,42:1 (17 px kalın, yani büyük yazı sayılmaz, 4,5:1 gerekir); #128c48 = 4,31:1; Pantone yılları #8a949e = 3,08:1. Önerilen #6b7480 4,74:1 veriyor, yeterli.

### 05 – Oshibori iki alfabeyle (katılıyorum, orta)
Doğruladık: Rusça ürün başlığı "Oshibori с логотипом", blog başlığı "Что такое осибори?"; Rusça sayfalarda 52 "осибори". Bulgarca blog başlığı "Какво е oshibori?", sayfalarda 33 "ошибори". Aynı ürünün iki adla anılması aramada ve güvende zarar verir.

### 06 – Yazı tipi (katılmıyorum, düşük)
Bulgunun dayanağı artık geçerli değil. Rusça, Bulgarca ve Yunanca sayfalarda yazı tipi listesi "Commissioner, Blinker, Helvetica, Arial"; Commissioner'ın Kiril dosyası sayfada yükleniyor (sayfa/ru/oshibori/ ölçümü). Arapça sayfada "Noto Sans Arabic" ekli. Ekran görüntüsünde (`h-ru-oshibori.png`) "Oshibori с логотипом" başlığı tek parça ve uyumlu görünüyor. Latin harfli kelime ile Kiril kelime arasında çok hafif bir çizgi farkı olabilir, ama bu bir hata değil.

### 07 – 70–80°C bölünmesi (katılıyorum, orta)
Türkçe ana sayfada 48 px'lik rakam iki satır yüksekliğinde (96 px) ve "70–" / "80°C" diye bölünüyor (`h-tr-70-80.png`). Ana sayfanın en dikkat çeken sayısı; düzeltmesi kolay. 01 ile aynı düzeltmede çözülebilir.

### 08 – İngilizce paylaşım görseli (kısmen, düşük)
Doğru: 10 yabancı dilin hepsi `hijyenlab-paylasim-1200x630-en.jpg` kullanıyor. Ancak görsel marka ve ürünü gösteriyor, İngilizce B2B alıcıların çoğu için anlaşılır. Arapça ve Rusça için kendi dilinde görsel iyi bir iyileştirme, hata değil.

### 09 – LinkedIn (kısmen, düşük)
Sitede yalnız WhatsApp, Instagram ve X var; şirket bilgisinde (`hijyenlab-google-sema.html`) sameAs yalnız Instagram ve X. Bu doğru. Ancak bu sitedeki bir eksik değil, bir iş kararı: önce bir LinkedIn sayfası açılıp yönetilmesi gerekir. İyileştirme önerisi olarak düşük önemde tutuyoruz.

### 10 – GA4 önemli etkinlikler (katılıyorum, orta)
`WEBMASTER_TALIMATI.txt` madde 4.4 yalnız hl_numune ve hl_whatsapp'ı istiyor. Ana sayfa kodunda form gönderimi `hl_form` olarak ayrı ölçülüyor; formun asıl müşteri adayı kaynağı olduğu düşünülünce listeye girmemesi raporlarda gerçek talebi küçük gösterir. hl_telefon, hl_eposta, hl_atolye de eklenmeli.

### 11 – Güven cümlesi (kısmen, düşük)
Metin doğru alıntılanmış (de: "...dem die führenden Hotels und Institutionen der Türkei vertrauen."; en: "...Türkiye's leading hotels and institutions."). Ancak "Türkiye'nin önde gelen otelleri bizi seçiyor" yabancı alıcı için de gerçek bir kanıttır ve üretici ülkeyi açıkça söyler. Uluslararası bir kanıt eklemek iyi olur, ama bu bir hata değil.

### 12 – Atölye farklı marka gibi (katılıyorum, orta)
Doğruladık: atölyede yazı tipi Arial, başlık rengi lacivert (#102d4e), logo gri-mavi (`h-atolye-de.png`, `h-atolye-ar.png`); ana site Blinker ve kobalt mavi. Ana sayfadan atölyeye geçen müşteri başka bir siteye geçmiş hissi alıyor. Atölye ayrı ekipte olduğu için öneri doğru biçimde "bilgi verin" şeklinde.

### 13 – Atölye ağırlığı (katılıyorum, orta)
Kendi ölçümümüz birebir aynı çıktı: cok-dil/?lang=de, 390 px: 151 istek, 3,37 MB, 121 betik dosyası; `assets/bm12-blank.png` tek başına 1.327 KB.

### 14 – İçeriğe atla (katılıyorum, düşük)
Sayfadaki ilk bağlantı logo ("./"), ardından menü; içeriğe atla bağlantısı yok.

### 15 – Tekrarlanan bağlantı adları (katılıyorum, düşük)
ana-sayfa/en/ sayımımız: "Product page →" 5, "Get a quote for this product" 4 kez.

### 16 – Adsız kaydırma alanı (katılıyorum, düşük)
`div.hl-osk-kl` tabindex="0", rol ve ad yok (aynı durum `ul.hl-raf` için de geçerli).

### 17 – Blog kartı görsel metni (katılıyorum, düşük)
sayfa/en/blog/: kart görselinin metni "What is a roll wet towel? How it differs from a wet wipe", başlık da aynı. Ek not: ikinci kartta görsel metni "What is Oshibori?" (büyük O), başlık "What is oshibori?" (küçük o); aynı yerde iki farklı yazım.

### 18 – Arapça atölyede nokta ve ok (katılıyorum, düşük)
`h-atolye-ar.png`: "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti" yazısının noktası başa geçmiş (".İKA"), "← العودة إلى HijyenLab" okunun yönü Arapçada ileriyi gösteriyor.

### 19 – Telefon örneği (kısmen, düşük)
Doğru: ana-sayfa/en/ formunda alanların hiçbirinde örnek metin yok. Bu bir hata değil, küçük bir iyileştirme; form bilinçli olarak sade, örnek metin alan sayısını artırmadığı için önerilebilir.

### 20 – Ürün kartı görselleri (katılıyorum, düşük)
ana-sayfa/en/: `en-logolu-katli-islak-havlu-20x25.webp`, `en-logolu-islak-mendil-7x12.webp`, `en-islak-havlu-isiticisi-bm41.webp` 800 px genişliğinde, ekranda 131–156 px; küçük sürüm (srcset) yok.

### 21 – Çerez şeridiyle sayfa sonu boşluğu (katılıyorum, düşük)
Şerit açıkken body alt boşluğu 420 px; telefonda alt bilginin altında büyük beyaz alan kalıyor (`h-tr-en-alt.png`).

### 22 – Ürün görselinde beyaz dikdörtgen (katılıyorum, düşük)
`h-en-roll.png`: paket görseli açık mavi çerçevenin içinde beyaz bir kutu olarak duruyor.

### 23 – 30×35 düğmesi (katılıyorum, düşük)
`h-en-roll.png`: üç düğme ilk satırda, "30×35" tek başına alt satırda.

### 24 – Vitrinde tanınan bina (katılıyorum, düşük)
`h-en-768.png`: Sheraton, Swissôtel, Hilton, Mövenpick paketleri tanınabilir bir tuğla gotik binanın önünde. Etkisi küçük, ama genel bir otel görseli daha nötr olur.

### 25 – Blog listesi (kısmen, düşük)
Ölçüm doğru (telefonda 12.696 px, süzme yok). 21 yazı için konu başlıkları iyi olur, ama mevcut liste düzenli ve her kartın görseli var; bir hata değil, büyüme önerisi.

## Meridian'ın atladığı, bizim eklediğimiz bulgular

### 10-harbor-ek-01 – Google açıklamalarında Oshibori cümle içinde büyük harfle (düşük)
**Kanıt:** Kurulum verisindeki (`veri/sayfalar.json`) Google başlık/açıklamalarında Oshibori cümle içinde büyük harfle yazılmış: İngilizce 9, Fransızca 7, İspanyolca 8, İtalyanca 6, Rumence 8 yerde; küçük harfli yazım hiç yok. Örnek: "...individually wrapped 100% cotton Oshibori for hotels and restaurants." Ana sayfa başlık kodunda (`hijyenlab-baslik-kodu.html`) de "...wet wipes and Oshibori for hotels...". Oysa ana sayfa görünen metninde (ana-sayfa/en/) cümle içinde 12 kez küçük "oshibori" kullanılıyor. Görsel metinlerinde de büyük harf var ("What is Oshibori?", "Plain Oshibori pack").
**Öneri:** Bilinçli kurala (cümle içinde küçük, başta büyük; Almancada hep büyük) uyacak şekilde Google açıklamalarını ve görsel metinlerini de düzeltin.

### 10-harbor-ek-02 – İtalyanca önizleme sayfalarının sekme başlığı ve açıklaması İngilizce (düşük)
**Kanıt:** ana-sayfa/it/ ve sayfa/it/ altındaki 29 sayfada sekme başlığı "Custom Printed Wet Wipes & Refreshing Towels | HijyenLab", açıklama "Logo-printed roll wet towels, ..." (İngilizce). Diğer dillerde (de, fr, ru, ar) kendi dilinde. WordPress kurulum verisinde İtalyanca açıklamalar doğru olduğu ve önizleme Google'a kapalı olduğu için yalnız önizlemeyi etkiliyor.
**Öneri:** Önizlemeyi müşteriye göstermeden önce İtalyanca sayfaların başlık ve açıklamasını İtalyanca yapın.
