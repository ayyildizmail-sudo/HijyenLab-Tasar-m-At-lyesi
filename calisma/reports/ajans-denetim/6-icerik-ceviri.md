# 6. İçerik, metin ve 11 dil yerelleştirme denetimi

Tarih: 12.12.2026 · Kapsam: ana sayfa (11 dil), 6 ürün sayfası × 11 dil, blog (21 yazı × 11 dil), yabancı dil Tasarım Atölyesi (/cok-dil/yd/) ve teslim paketi (blog-diller, yeni-sayfalar, MENU_LISTESI).
Yöntem: 308 sayfanın görünen metni çıkarıldı ve tarandı. Her dilden ana sayfa, ürün sayfası ve blog paragrafları okundu. Atölye 6 dilde telefon genişliğinde (390 px) açılıp ekran görüntüsü alındı. Atölye sözlükleri (dil başına 1.698 metin) tarandı.
Çalışma dosyaları: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-icerik/` (text/, shots/, scripts/).

İşaretler: **[doğrulandı]** = kendimiz gördük veya saydık. **[şüphe]** = tahmin; kontrol edilmeli.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Atölyede ürün ve ısıtıcı adları sitedekinden farklı (Almanca dışındaki 9 yabancı dilde ve Türkçede) [doğrulandı].** Müşteri ana sayfada "BM41 hot towel warmer" kartına tıklıyor, atölyede "Wet towel warmer cabinet BM41" görüyor. Rulo havlu da sitede "Rolled wet towel", atölyede "Roll Wet Towel" diye geçiyor. Aynı ürünün iki adı olunca alıcı "başka bir ürün mü?" diye duraksıyor.
2. **4 dilde 9 blog yazısında aynı bilgi iki kez parantez içinde yazılmış [doğrulandı].** Örnek: "from a minimum of 2 pallets (oshibori: 1 pallet) (1 pallet for oshibori)". Hata teslim paketinde de var (`teslim/blog-diller/en|de|es|it/`). Kopyala-yapıştır hatası gibi duruyor ve güveni zedeliyor.
3. **İtalyancada site ile atölye müşteriye farklı hitap ediyor [doğrulandı].** Site "voi" diyor (349 kez), atölye "Lei" diyor (240 kez). Atölyenin İtalyanca ana başlığı da sözcük sözcük çeviri: "Il design di asciugamani umidi e salviette da qualsiasi immagine del logo che possiede". Sitede ürünün adı "salviette rinfrescanti", "asciugamani umidi" hiç geçmiyor.
4. **Almanca ısıtıcı sayfasının adresi hâlâ `/de/handtuchwaermer/` [doğrulandı].** Ürünün adı "Heißtuchwärmer" diye düzeltilmiş, adres düzeltilmemiş. "Handtuchwärmer" Almancada banyo havlu radyatörü demek. Adres yayından sonra değişirse Google'da kazanılan sıra kaybolur; şimdi düzeltmek kolay. Blog adresi `handtuchwaermer-benutzen-und-reinigen` için de aynısı geçerli.
5. **Aynı iddialar çok sık tekrarlanıyor [doğrulandı].** Türkçe sayfalarda:
   - "2 yıl boyunca ilk günkü gibi nemli": 12 sayfada 19 kez,
   - "mikrodalgada ortalama 10 saniye": 13 sayfada 23 kez,
   - "en geç 2 saatte": 16 sayfada 29 kez.

   Bu kadar tekrar etkiyi azaltıyor ve "otomatik yazılmış" izlenimi veriyor. Mikrodalga cümlesinde hiçbir koşul yok (paket, cihaz gücü).

Genel tablo iyi. Almanca, Fransızca, İspanyolca, İtalyanca, Rumence, Yunanca, Bulgarca, Rusça ve Arapça site metinleri okunduğunda doğal ve güven verici. Ana kurallar 11 dilde de tutarlı:
- yurt dışı en az sipariş 1 palet (36 koli),
- palet adetleri (14.400 / 22.500 / 36.000 / 9.000),
- 25 gün + nakliye, tekrar siparişte 20 gün,
- ısıtıcı BM41 (RTD-23A), 70–80°C, %10 indirim.

Yabancı dil sayfalarında unutulmuş Türkçe metin yok; yalnız şirket unvanı, adres ve marka adları Türkçe kalıyor, bu doğru.

---

## 2. Ortak görüşler (10 firmanın çoğunun katıldıkları)

### 2.1 Isıtıcı ve ürün adları atölyede siteyle aynı olmalı
- **Nerede:** /cok-dil/yd/ ürün listesi ve teklif metinleri (yd/i18n/*.js); Türkçe atölye (cok-dil/?lang=tr).
- **Sorun [doğrulandı]:** Sitedeki ad ile atölyedeki ad aşağıdaki gibi ayrışıyor:

| Dil | Sitedeki ad (menü, kart, ürün sayfası) | Atölyedeki ad |
|---|---|---|
| tr | Islak havlu ısıtıcısı BM41 | Islak havlu ısıtıcı **dolap** BM41 |
| en | Hot towel warmer | Wet towel warmer **cabinet** |
| fr | Réchauffeur de serviettes chaudes | **Armoire** chauffe-serviettes humides |
| es | Calentador de toallas húmedas | **Armario** calientatoallas húmedas |
| it | Riscaldatore per salviette | **Armadietto** scaldasalviette umide |
| ru | Подогреватель влажных полотенец | **Шкаф-нагреватель** (bazen шкаф-подогреватель) |
| ro | Încălzitor de șervețele umede | **Dulap** de încălzire pentru **prosoape** umede |
| el | Θερμαντήρας υγρών πετσετών | Θερμαντική **ντουλάπα** |
| bg | Нагревател за мокри кърпи | **Шкаф** за затопляне на мокри кърпи |
| ar | جهاز تسخين المناشف | **خزانة** تسخين المناشف |
| de | Heißtuchwärmer | Heißtuchwärmer (tutarlı) |

  Rulo havlunun adı da ayrışıyor:
  - **en:** Rolled wet towel / Roll Wet Towel
  - **de:** Gerolltes Feuchttuch / Feuchtes Rolltuch
  - **ru:** Свёрнутое / Рулонное
  - **it:** Salvietta rinfrescante arrotolata / Salvietta umidificata in rotolo
  - **es:** enrollada / en rollo
  - **el:** Τυλιγμένη / ρολό
- **Öneri:** Her dilde bir "terim sözlüğü" çıkarın: ürün başına tek ad. Atölye sözlüklerinde yalnız çeviri metinleri değişecek, Türkçe anahtarlar aynı kalacak. Rusçada atölyedeki "рулонные" sitedeki "свёрнутые"den daha iyi (свёрнутые "katlanmış" diye de okunabiliyor). Sayfa adresi zaten `rulonnye-…`, bu yüzden siteyi "рулонные"ye çekin. Tasarımda ısıtıcı küçük bir tezgâh cihazı; "dolap / cabinet / armoire" kelimeleri onu olduğundan büyük gösteriyor.
- **Öncelik:** yayın öncesi şart (en azından ısıtıcı adı ve 7 ürünün liste adları).
- **Tahmini iş:** orta (10 dil × 10–15 metin + kontrol).

### 2.2 Blogdaki çift parantez
- **Nerede [doğrulandı]:** 9 dosya.
  - **en:** wet-towel-quote-checklist, what-is-ifra-wet-towel-fragrances (2 kez)
  - **de:** was-ist-ifra-duefte-feuchttuecher ("(Oshibori: ab 1 Palette) (bei Oshibori ab 1 Palette)")
  - **es:** lista-presupuesto, que-es-ifra (2 kez), toallas-humedas-con-logo-pedido-precio-plazo, toallita-de-colonia-o-toalla-perfumada
  - **it:** checklist-per-il-preventivo, cos-e-ifra (2 kez)

  Teslim paketinde: `teslim/blog-diller/en/07, en/11, de/07, es/06, es/07, es/09, es/11, it/07, it/11`.
- **Sorun:** Aynı kural yan yana iki kez yazılmış.
- **Öneri:** İkinci parantezi silin. fr, ru, ro, el, bg ve ar sürümleri doğru; örnek olarak onlara bakılabilir.
- **Öncelik:** yayın öncesi şart. **İş:** küçük.

### 2.3 Oshibori yazım kuralına aykırı kalanlar
- **Nerede [doğrulandı]:**
  - **TR ısıtıcı sayfası meta açıklaması:** "Paketli ıslak havlu ve **Oshiboriyi** termostatla…" Google sonucunda görünür.
  - **TR ısıtıcı sayfası görsel açıklaması:** "Logolu Oshibori".
  - **TR atölye:** "Baskılı **Oshibori** için en az 3.000 adet seçin.", "Geçerli bir **Oshibori** kokusu seçin."
  - **EN görsel açıklamaları:** "Custom-printed Oshibori" (ana sayfa, oshibori, ısıtıcı sayfaları), "Free sample: custom printed Oshibori".
  - **FR/ES/IT/RO görsel açıklamaları:** "Serviettes Oshibori", "Toallas Oshibori", "Servicio de Oshibori", "Salviette Oshibori", "Prosoape Oshibori", "Pachet Oshibori".
  - **Atölye çevirileri (en, fr, es, ro):** "For printed Oshibori…", "Choisissez un parfum Oshibori valide".

  Toplam: sitede yaklaşık 40 görsel açıklamasında, atölyede 3–4 metinde.
- **Kurala uyanlar:** Türkçede kesme işareti hiç yok, Almancada hep büyük harf. "HijyenLab Oshibori" ürün adı olduğu için büyük kalabilir. Başlıklardaki büyük harf de başlık yazımı sayılır.
- **Öneri:** Cümle ortasındakileri küçük harfe çevirin. Arapçaya dokunmayın.
- **Öncelik:** TR meta açıklaması yayın öncesi; kalanlar yayından sonraki 30 gün. **İş:** küçük.

### 2.4 Tekrar eden iddialar ve vaatler
- **Nerede [doğrulandı]:** "2 yıl ilk günkü gibi nemli", "mikrodalgada ortalama 10 saniye" ve "en geç 2 saatte" cümleleri. Sayılar 1. bölümün 5. maddesinde. Yabancı dillerde de aynı oran var (EN'de mikrodalga 19 kez).
- **Sorun:** Her sayfada aynı cümle aynı kelimelerle geçiyor. Mikrodalga cümlesinde ne paket ne cihaz gücü için koşul var. Bu konu önceki incelemede not edilmişti, hâlâ olduğu gibi duruyor.
- **Öneri:** Her iddiayı sayfa başına bir kez kullanın. Ayrıntıyı ilgili blog yazısına (raf ömrü, ısıtıcı kullanımı) bağlayın. Mikrodalga cümlesine kısa bir koşul ekleyin: "ambalajın üzerindeki talimata göre, ısıtıcı yoksa".
- **Öncelik:** yayından sonraki 30 gün. **İş:** orta.

### 2.5 Türkçe sitede "baskısız ürün 5 günde hazır" yok
- **Nerede [doğrulandı]:** Bu bilgi yabancı dil sayfalarının hepsinde var (EN'de 13 sayfada). Türkçe sitede hiçbir sayfada yok. Ana sayfadaki "Logo şart değil" kutusu da yalnızca "1 koliden gönderiyoruz" diyor.
- **Öneri:** "Logo şart değil" kutusuna ve SSS'ye bir cümle ekleyin.
- **Öncelik:** yayından sonraki 30 gün. **İş:** küçük.

### 2.6 Rumencede terim karmaşası
- **Nerede [doğrulandı]:**
  - Rulo havlu sayfası başlığı "Șervețele umede rulate", alt başlığı "Prosop răcoritor rulat". Aynı ürün iki adla anılıyor.
  - Isıtıcı sayfasında "Încălzitor de șervețele umede" altında "Un prosop cald…".
  - Atölye "prosoape umede" diyor.
  - "logo-ul" yazımı atölyede 117 kez, "logoul" sitede 66 kez geçiyor.
- **Öneri:** Nonwoven ürünler için "șervețel umed", oshibori ve sıcak havlu için "prosop" kullanın. "logoul" yazımında birleşin.
- **Öncelik:** yayından sonraki 30 gün. **İş:** küçük.

### 2.7 Atölye metinleri fazla teknik
- **Nerede [doğrulandı]:** Örnek atölye mesajları:
  - "Klişe sayısını siz düzelttiniz. Renkli zemin dahil, aynı renk bir kez; beyaz hariç. Kesin baskı ayrımı teknik onay gerektirir."
  - "…yeterli ekran kontrastı sağlayan mevcut renklerin en koyusunu kullanır…"

  11 dile de bu teknik dille çevrilmiş. Sitede de "dokumasız kumaş", "nonwoven" ve "çapraz doku nonwoven" karışık kullanılıyor. Ayrıca selefon, klişe, flekso ve TCX / Pantone C notları var.
- **Sorun:** Restoran sahibi bunları anlamak için durmak zorunda kalıyor.
- **Öneri:** Atölyede en sık görünen 20 uyarıyı "ne yapmalıyım?" diliyle kısaltın. Sitede tek terim seçin; Türkçede "dokumasız (nonwoven) kumaş" bir kez açıklansın.
- **Öncelik:** ileride (atölye), 30 gün (site terimi). **İş:** orta.

---

## 3. Farklı düşünenler

- **Tekrar eden vaatler:**
  - **Kuzey Dijital:** "2 saatte tasarım" ve "2 yıl nemli" markanın imza vaatleri; her sayfada görünmeleri marka hafızası için iyi.
  - **Orbit UX Lab ve Lighthouse:** Aynı cümle 20 kez okununca inandırıcılık düşüyor. Sayfa başına bir kez yeter.
  - **Toplantı kararı:** Sayfa başına bir kez kullanılacak.
- **Mikrodalga cümlesi:**
  - **Pera Social:** Satışta önemli bir itiraz karşılayıcı ("ısıtıcı şart değil"), kalsın.
  - **Lighthouse Social Group:** Ambalajlı ürünü mikrodalgada ısıtmak sosyal medyada şikâyete dönebilir. Koşul eklensin ya da yalnız ısıtıcı ve SSS sayfasında kalsın.
- **Rusçada büyük harfle "Вы/Ваш" (206 kez büyük, 1 kez küçük):**
  - **Atlas Creative:** Web için eski usul.
  - **Polyglot:** B2B yazışmada saygı ifadesi ve tutarlı kullanılmış; değiştirmeye gerek yok.
  - **Karar:** Dokunulmayacak.
- **Blog tarihleri:** 21 yazının hepsi "6 Aralık 2026 · HijyenLab üretim ekibi".
  - **Mavi Kare Medya:** Tarihler yayına yayılsın.
  - **Sentinel QA:** Uydurma tarih yazılmasın; canlıya çıkış günü gerçek yayın tarihi olsun, sonra "güncellendi" tarihi kullanılsın.
- **İtalyanca hitap:**
  - **Polyglot ve Atlas:** Atölye de "voi" olsun.
  - **Orbit UX Lab:** Atölye bir form; tek kişiye "Lei" ile hitap formda doğal. Yalnız ana başlık ve ürün adları düzeltilsin.
  - **Çoğunluk:** Tamamen "voi".
- **Almanca adres değişikliği:**
  - **Kod Atölyesi:** WPML'de adres değiştirmek kolay, hemen yapılsın.
  - **Nebula:** Adres değişikliğiyle birlikte eski adres için yönlendirme kuralı da talimata yazılsın.

---

## 4. Firma firma kısa notlar

**1. Kuzey Dijital (marka hikâyesi)**
- Ses tonu 11 dilde aynı: kısa cümle, "siz" dili, sıcak bir ilk cümle ("Misafirinizi gerçek bir havluyla karşılayın") [doğrulandı].
- Türkçe "Önde gelen otellerin tercih ettiği" ile İngilizce "trusted by top hotels" aynı duyguyu taşıyor. Referans bandı bu iddiayı destekliyor.
- Türkçede "Tasarımdan pakete, hepsi bizde" başlığı güçlü; diğer dillerde de korunmuş.

**2. Pera Social (performans, reklam)**
- Türkçe numune metni "kargo bizden", yabancı diller "kargo müşteriye ait" diyor. Bu bilinçli bir ayrım [doğrulandı]. Reklam metinleri de dil bazında buna göre yazılmalı.
- Türkçe ısıtıcı sayfası "Bilgi ve fiyat için bize yazın" diyor, oysa Türkçe atölyede ısıtıcının fiyatı (360 $) görünüyor [doğrulandı]. Cümleyi "Fiyatı Tasarım Atölyesi'nde hemen görün" yapmak dönüşümü artırır. Yeni bir fiyat bilgisi eklemeye gerek yok.

**3. Atlas Creative Network (uluslararası B2B)**
- Rakamlar her dilde yerel biçimde [doğrulandı]:
  - **en, ar:** 14,400
  - **de, es, it, ro, el:** 14.400
  - **fr, ru, bg:** 14 400
  - Ondalıkta 22,5 / 22.5 ayrımı da doğru.
- Yunancada "brand" (9 kez) ile "μάρκα" karışık. "take away" ve "courier" Latin harfle yazılmış; günlük dilde var ama B2B metinde "μάρκα" tercih edilmeli.
- İspanyolca ısıtıcı alt başlığındaki "Una toalla calentita…" küçültme eki samimi bir ton veriyor. İspanya'da sorun değil; Latin Amerika'daki kurumsal alıcıya hafif gelebilir [şüphe]. İleride.

**4. Mavi Kare Medya (içerik, görsel)**
- Blog faydalı ve somut [doğrulandı]:
  - aylık ihtiyaç hesabı tabloları,
  - teklif kontrol listesi,
  - ölçü rehberi.
  
  Hesapları kontrol ettik. Örnekler: 100 misafir × 3 × 30 = 9.000 adet; 14.400 adet / 300 kişi = 48 gün. Hepsi doğru.
- Yazılar 350–775 kelime. Satış sorusunu cevaplamaya yetiyor, uzun aramalarda rekabet için kısa. İleride en çok okunan 5 yazı genişletilmeli.
- "Oshibori nedir" yazısındaki tarihsel bilgilerin kaynağı kontrol edilmeli [şüphe]: Japan Airlines 1959, Singapore Airlines 2023, 29 Ekim "Oshibori Günü" 2004.

**5. Lighthouse Social Group (itibar, güven)**
- "2 yıl boyunca ilk günkü gibi nemli" kesin bir vaat. Paket üzerindeki son kullanma süresiyle aynı olmalı [şüphe: paket bilgisini görmedik].
- Yabancı atölyenin ilk satırı Türkçe unvan: "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." [doğrulandı, 390 px ekran görüntüsü]. Bu doğru bir bilgi, ama yabancı alıcıya ilk görünen satır olması garip duruyor. Logonun altında daha küçük yazılabilir. İleride.
- Rusçada ısıtıcı kartı "Подогреватель BM41" diye başlıyor, aynı kartta "скидка 10 % на нагреватель" deniyor. Tek kelime seçilmeli.

**6. Kod Atölyesi Yazılım (WordPress)**
- Çift parantez hatası teslim paketindeki blog HTML'lerinde de var. Düzeltmeyi siteyi üreten kaynakta yapın, sonra paketi yeniden üretin. Yalnız önizlemeyi düzeltmek yetmez.
- Almanca adres `/de/handtuchwaermer/` MENU_LISTESI.txt ve seo-basliklar-ve-adresler.txt dosyalarında da geçiyor. Üçü birlikte güncellenmeli.

**7. Nebula Web Engineering (performans, altyapı)**
- Fransızca ana sayfada 5 rakamda bölünmez boşluk yerine normal boşluk var; Rusçada 78 rakamda normal boşluk var. Telefonda "14 / 400" gibi satır sonunda bölünebilir. İleride.
- Bulgarca atölyede ölçü birimi Latin harfle "cm" (26 kez), sitede Kiril "см". Arapça atölyede "22,5 × 24,5 سم" virgülle yazılmış, sitede 22.5 [doğrulandı]. Sitede düzeltilen ondalık ayrımı atölyeye taşınmamış.

**8. Orbit UX Lab (kullanıcı deneyimi)**
- Atölyenin ana başlıkları sözcük sözcük çeviri gibi okunuyor:
  - **it:** "Il design di asciugamani umidi e salviette da qualsiasi immagine del logo che possiede"
  - **en:** "Wet towel and wipe design from any logo image you have"
  
  Kısa ve iş odaklı bir başlık daha iyi olur; örneğin "Logonuzla ambalajınızı görün".
- Türkçe metinlerde "Logonuzla fiyat alın", "Fiyat al →", "Baskısız fiyat alın" gibi birçok farklı düğme yazısı var. Önceki inceleme bunu not etmişti; burada tekrar etmiyoruz.

**9. Polyglot Web Solutions (çok dil)**
- Dil dil okuma sonucu (site metni):
  - **de, fr, es, it, el, bg:** Ana dilde yazılmış gibi.
  - **ro:** İyi ama terim karışık (bkz. 2.6).
  - **ru:** İyi; "свёрнутые" kelimesi belirsiz.
  - **ar:** Akıcı, yön işaretleri doğru (örneğin +4 derece).
  
  Önceden belirtilen Arapça, Rusça ve Bulgarca alfabe karışıklığı sitede düzelmiş. Atölyede iki küçük iz kalmış (Bulgarca "cm", Arapça ondalık virgül).
- İtalyanca hitap farkı (site voi, atölye Lei) en belirgin dil hatası.
- Yunancada "μη υφασμένο ύφασμα" ("dokunmamış dokuma") kulağa garip geliyor; "μη υφαντό ύφασμα" daha doğal. İleride.

**10. Sentinel QA & Launch (kalite, ölçüm)**
- Yabancı dil sayfalarında unutulmuş Türkçe kelime taraması temiz çıktı [doğrulandı]. Çıkan tek kelimeler: unvan, adres, BOTAŞ, Garson Şükrü, MERSİS. Atölyede "Muğla" ilçe uyarısı yalnız Türkiye teslimat akışında çıkıyor gibi görünüyor [şüphe].
- Rakamlar 11 dilde tutarlı [doğrulandı]:
  - **En az sipariş:** TR 5.200 / 5.000 / 10.000 / 3.000; yurt dışı 1 palet (36 koli).
  - **Teslim süresi:** 25 gün, tekrar siparişte 20 gün, nakliye hariç.
  - **Isıtıcı:** 70–80°C, 60–70 paket, 23 L, 200 W.
  - **Özel koku:** 2 palet (oshibori için 1).

  Türkçe en az sipariş adetleri yabancı sayfalara karışmamış.
- Kesme işareti yazımı karışık: İtalyancada 87 düz (') ve 313 kıvrık (’), Fransızcada 12 düz. Küçük bir yazım tutarsızlığı. İleride.

---

## 5. "Yayına hazır mı?" kararı: **ŞARTLI EVET**

Metinler genel olarak yayına hazır: ton tutarlı, rakamlar doğru, 11 dil doğal okunuyor. Yarın canlıya çıkmadan önce şu 5 iş bitmeli:

1. **Isıtıcı ve ürün adları:** Atölyedeki ısıtıcı adı ve 7 ürünün liste adları, Türkçe dahil 10 dilde sitedeki adla aynı yapılmalı (2.1).
2. **Çift parantez:** 4 dildeki 9 blog yazısında ikinci parantez silinmeli; teslim paketi yeniden üretilmeli (2.2).
3. **Almanca adres:** `/de/handtuchwaermer/` adresi, örneğin `/de/heisstuchwaermer/` yapılmalı; blog adresi de aynı şekilde. MENU_LISTESI ve SEO listesi güncellenmeli (2. bölüm, Kod Atölyesi notu).
4. **Türkçe meta açıklaması:** Isıtıcı sayfasındaki "Oshiboriyi" kelimesi "oshiboriyi" yapılmalı (2.3).
5. **İtalyanca atölye:** Ana başlık ve ürün adları sitedeki terimlerle ("salviette rinfrescanti") yeniden yazılmalı. Hitabın tamamen "voi"ye çevrilmesi 30 gün içinde yapılabilir.

Yayından sonraki 30 gün içinde:
- tekrar eden iddiaların azaltılması,
- mikrodalga cümlesine koşul eklenmesi,
- Türkçeye "baskısız 5 günde hazır" eklenmesi,
- Rumence terim birliği,
- görsel açıklamalarındaki Oshibori yazımı,
- Bulgarca ve Arapça atölyedeki birim ve ondalık izleri.
