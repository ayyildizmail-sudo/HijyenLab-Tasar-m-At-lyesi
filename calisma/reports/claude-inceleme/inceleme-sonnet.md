# HijyenLab yeni site incelemesi (Sonnet)

Yöntem: Önizleme klasörünü yerel sunucuyla açtım, Playwright ile masaüstü (1366) ve telefon (390) ekran görüntüsü aldım. 10 dilin ana sayfasını ve atölyesini (cok-dil) açıp metinlerini okudum. 321 sayfanın HTML'ini (başlık, açıklama, bağlantı) tarayan bir betik çalıştırdım. Hiçbir dosyayı değiştirmedim. İtalyancayı atladım.

Etiketler: **[doğruladım]** kendim gördüm/ölçtüm. **[şüphe]** emin değilim, sizin kontrol etmeniz gerekir.

---

## En önemli 5 bulgu

1. **Arama motoru kimliği zayıf (yüksek) [doğruladım].** Taradığım 321 sayfanın hiçbirinde "canonical" yok, hiçbirinin `<head>` bölümünde dil eşleştirmesi (hreflang) yok, hiçbirinde sosyal paylaşım etiketi (og:) yok. Ayrıca her dildeki bütün alt sayfalar ana sayfanın başlığını ve açıklamasını aynen kullanıyor. Örnek: Türkçede 29 sayfa, İngilizcede yaklaşık 54 sayfa aynı başlığı taşıyor; "Oshibori nedir?" blog yazısının sekme başlığı "Logolu Islak Mendil, Rulo Islak Havlu Üreticisi". Google bu sayfaları birbirinin kopyası sayabilir.
2. **Fiyat gösterimi önizlemede doğrulanamadı (yüksek) [doğruladım / şüphe].** Türkçe ana sayfada, ürün sayfalarında ve ısıtıcı sayfasında hiç fiyat rakamı yok. Isıtıcı sayfasında 360 $ yok, yalnızca "%10 indirim" cümlesi var. Önizleme statik olduğu için fiyatlar muhtemelen sunucudan geliyor ve burada görünmüyor. Canlıda Türkçe fiyatların ve 360 $ bilgisinin göründüğünü mutlaka ayrıca kontrol edin.
3. **Teslim süresi ve numune kargosu için kuralda olmayan iddialar (yüksek) [doğruladım].** Yabancı dillerdeki sık sorulan sorularda şu iddialar var: "tekrar siparişlerde yaklaşık 20 gün" ve "baskısız ürünler 5 günde hazır". Bunlar "25 gün üretim + nakliye" kuralının dışında; doğruluğunu siz teyit edin. Ayrıca yabancı dillerde "numune ücretsiz, kargo müşteriye ait" yazıyor, Türkçede "kargo bizden". Bilinçli bir karar olabilir ama bir kez daha onaylayın.
4. **"Oshibori" yazım kuralı meta açıklamalarda bozuluyor (orta) [doğruladım].** Arama sonucunda görünen açıklama metinlerinde cümle ortasında büyük harfle yazılmış: TR "ve Oshibori", EN "wet wipes and Oshibori", FR, ES, RO, EL aynı. Arapçada gövde metninde Latin harfle ve büyük "Oshibori" kullanılıyor ("و Oshibori"), meta açıklamada ise "أوشيبوري" yazılı. Rusça ve Bulgarcada gövde "oshibori", meta açıklama "осибори/ошибори". Aynı dil içinde tutarsızlık var.
5. **Telefonda ilk ekranda çerez kutusu ikinci düğmeyi kapatıyor (orta) [doğruladım].** Türkçe ana sayfa 390 px genişlikte açılınca çerez kutusu "Ücretsiz numune isteyin" düğmesini örtüyor. Arapçada da çerez kutusu girişin alt kısmını kapatıyor. Müşteri önce çerez seçmek zorunda kalıyor.

Olumlu not: 10 dilin ana sayfalarında konsol hatası yok, kırık görsel yok, bozuk iç bağlantı yok (321 sayfada 0), telefonda yatay kaydırma yok (kayan referans şeridi hariç, o bilinçli), Arapça sağdan sola düzeni düzgün, çeviriler genel olarak çok iyi.

---

## 1. Sadelik ve tasarım

**1.1 İlk ekran güçlü [doğruladım], düşük.**
Yer: Ana sayfa, ilk ekran (TR masaüstü). Net başlık, otel logolu paket görselleri, telefon ve WhatsApp düğmeleri, "Logonuzla fiyat alın" ve "Ücretsiz numune isteyin", altında "2 saatte ücretsiz tasarım" güvencesi. Sade ve ikna edici.

**1.2 Başlığın altındaki ikinci satır belirsiz [doğruladım], orta.**
Yer: Ana sayfa, ilk ekran. Başlığın hemen altında küçük "Logolu rulo ıslak havlu" satırı duruyor. Bunun ne olduğu anlaşılmıyor (slayt etiketi gibi). Dillere göre değişiyor ("Gerollte Feuchttücher mit Ihrem Logo"). Öneri: ya kaldırın ya da "Şu an: Oteller için rulo havlu" gibi bir anlam verin.

**1.3 "Oteller/Kafeler/Kurumlar" ilk ekranda neye benzediği belli değil [doğruladım], düşük.**
Yer: Ana sayfa, ilk ekran sağdaki görsel. Segment etiketi ("Otellerde") sadece telefonda küçük bir rozet; masaüstünde görünmüyor. İsterseniz sekme gibi tıklanabilir yapın, alıcı kendi sektörünü seçsin.

**1.4 Sayfa çok uzun, bölüm sayısı fazla [doğruladım], orta.**
Yer: Ana sayfa, tamamı. Telefonda yaklaşık 9.300 px (kabaca 12 ekran). Sırasıyla: referanslar, ürünler, "baskısız ürün" kutusu, atölye, 4 adım, Pantone, numune, belgeler, geri dönüşüm, SSS, iletişim, form. Restoran ve otel alıcısı için "Pantone yılın renkleri" ve "geri dönüşüm" bölümleri ikincil. Öneri: Pantone bölümünü ürün sayfasına veya atölyeye taşıyın, ana sayfayı kısaltın.

**1.5 Ürün kartlarında bilgi yoğunluğu ve eşitsizlik [doğruladım], orta.**
Yer: Ana sayfa, "Ürünlerimiz" (TR). Rulo kartı 4 ölçü satırı, 2 asgari adet satırı içeriyor; ısıtıcı kartı çok daha boş (altında boşluk). Kartların yükseklikleri eşit değil gibi görünüyor, "İncele / Fiyat al" düğmeleri aynı hizada ama arası boş. Küçük, açık renk yazı ("renkli zeminde 10.000") telefonda okunması zor.

**1.6 Ürün çizimleri küçük [doğruladım], düşük.**
Yer: Ana sayfa, ürün kartlarındaki görseller ("Beyaz zemin / Renkli zemin"). İki paket görseli kartta çok küçük, üzerindeki yazı okunmuyor. Gerçek ürün fotoğrafı veya daha büyük görsel daha güven verir.

**1.7 Atölye alanı ana sayfada boş bir kutu gibi görünüyor [doğruladım], orta.**
Yer: Ana sayfa, "Ambalajınızı tasarlayın" bölümü. Alanda sadece büyük bir play simgesi ve "Tasarım Atölyesi'ni başlatın" yazısı var; içerik ilk bakışta görünmüyor, geniş boş bir kutu. Öneri: kutunun içine atölyeden bir örnek paket görseli koyun, böylece tıklamadan ne yapacağı anlaşılsın.

**1.8 Dil uyarı çubuğu [doğruladım], düşük.**
Yer: Türkçe ana sayfa, tarayıcı dili İngilizce ise üstte "This page is also available in English" bandı çıkıyor ve sayfayı aşağı itiyor. Telefonda ilk ekranı kısaltıyor. Küçük ve kapatılabilir yapılabilir.

**1.9 Tutarlılık [doğruladım], düşük.**
Yer: Atölye ve ana sayfa. Atölyenin üstünde koyu mavi "HijyenLab'a dön" şeridi ve ayrı bir başlık düzeni var, ana sayfadan biraz farklı bir sayfa gibi hissettiriyor ama marka renkleri tutarlı. Kabul edilebilir.

---

## 2. Dönüşüm (teklif, atölye, WhatsApp)

**2.1 Ulaşma yolları çok iyi [doğruladım], olumlu.**
Yer: Ana sayfa, ilk ekran + sabit alt şerit. İlk ekranda telefon ve WhatsApp, iki ana düğme; telefonda kayarken altta sabit "Logonuzla fiyat alın" düğmesi ve yan tarafta yuvarlak sohbet/yardım düğmesi var. Footer'da da telefon, WhatsApp, e-posta var.

**2.2 "Logonuzla fiyat alın" hedefi [doğruladım], orta.**
Yer: Ana sayfa, kahverengi ana düğme. Düğme sayfa içinde atölyeye kaydırıyor ve atölye ilk girişte play kutusu. Yani alıcı en az iki tık yaptıktan sonra bir şey görüyor. Öneri: telefonda bu düğme doğrudan atölyeyi tam ekran açabilir.

**2.3 Yabancı dillerde "Fiyat al" ve "Teklif" dili [doğruladım], düşük.**
Yer: Yabancı ana sayfalar, ürün kartları. Düğme "Get a quote →" gibi; bu fiyat göstermeden uygun. Sorun yok.

**2.4 Form sadece 2 alan, güzel; ama WhatsApp'a yönleniyor [doğruladım], düşük.**
Yer: Ana sayfa, en alt "Ya da formu doldurun". Zorunlu alan sadece ad ve telefon, geri kalanı "Daha fazla bilgi eklemek isterseniz" altında. Çok iyi. Yalnız onay kutusu "KVKK Aydınlatma Metni'ni okudum" şeklinde metinde KVKK geçiyor. İş kuralınız KVKK hukuki konularını yazmamayı söylüyor; bu bir zorunlu aydınlatma bağlantısı olabilir, yine de sizin onayınız gerekir **[şüphe]**. Yabancı dillerde "Privacy notice" olarak yazılmış, sorun yok; ama altbilgide "Legal notice" bağlantısı var (EN), hukuki ton taşıyor olabilir.

**2.5 Atölyede ilk ekran [doğruladım], orta.**
Yer: cok-dil/?lang=tr. İlk ekranda dört düğme (Logo yükle / Sadece yazı yaz / Logom yok / Görsel yüklemeden fiyat al) ve üstünde "Önce ürünü görmek ister misiniz?" bağlantısı. Çok seçenek var ama sıralama net: birincil düğme koyu mavi ve geniş. Ekranın ortasında yüzen "Yardımız ister misiniz?" şeridi (WhatsApp + telefon) iyi ama masaüstünde içerik üstüne biniyor (ekran görüntüsünde formu ortadan kesiyor) **[doğruladım]**; yalnızca tam sayfa ekran görüntüsünde sabit öğe olarak mı çıkıyor emin değilim.

**2.6 Teslim tarihi bilgisi atölyede [doğruladım], olumlu/düşük.**
Yer: Atölye üst kısım, "Bugün onaylarsanız tahmini teslim: 5 Ocak 2027 (25 takvim günü)". Bugünden (11 Aralık) 25 gün sonrası doğru. Ancak bu 25 günün "yaklaşık" olduğu burada belirtilmemiş; ana sayfada "yaklaşık 25 gün" yazıyor. Kesin tarih verdiği için müşteri bunu söz sayabilir. Öneri: "yaklaşık" kelimesini ekleyin.

**2.7 Yabancı müşteri için "Nasıl ödenir/nasıl sevk edilir" cevapları [doğruladım], olumlu.**
Yer: Yabancı ana sayfa SSS. EXW/FCA/FOB/CIF/DAP, Euro palet bilgisi var; ihracatçı alıcı için faydalı. Asgari miktar 1 palet (36 koli) tutarlı: 400×36=14.400, 625×36=22.500, 1.000×36=36.000, 250×36=9.000 hepsi doğru çıktı.

---

## 3. Çeviri kalitesi

Genel izlenim: Çeviriler çok doğal ve tutarlı; terimler seçilmiş (ör. Almanca "Feuchttuch / Erfrischungstuch / Heißtuchwärmer", Fransızca "serviette humide en rouleau / chauffe-serviettes", İspanyolca "calientatoallas húmedas"). Atölye metinleri dahil, ana sayfalarda kalmış Türkçe cümle bulmadım. Türkçe karakterler yalnızca adreste (Talatpaşa, Şişli, İKA Kurumsal... Şti.) geçiyor ve bu doğru.

**3.1 "Oshibori" yazımı dil içinde tutarsız [doğruladım], orta.**
- Rusça: gövde metinde Latin "oshibori" ("Производитель влажных полотенец, салфеток и oshibori"), meta açıklamada Kiril "осибори". Bulgarca: gövde "oshibori", meta "ошибори". Yunanca gövde "oshibori", ama liste başlığında "Oshibori ·" Latin. Karar verin: Kiril/Yunan/Arap yazısında Latin yazı mı yerel yazı mı? Hepsinde aynısını kullanın.
- Arapça: "و Oshibori" büyük harfle cümle ortasında (kural: cümle ortasında küçük harf); başlıkta ve sağdan sola metinde Latin kelime yön karışıklığı yaratıyor. Meta açıklamada "الأوشيبوري" yazıyor, gövdede Latin. En azından küçük harf veya Arapça yazım kullanın.
- Meta açıklamalarda (TR, EN, FR, ES, RO, EL) cümle ortasında büyük "Oshibori" var. Kural: küçük harf. Almanca doğru (hep büyük). Gövde metinlerde kural genelde uygulanmış: EN "9,000 oshibori", FR "9 000 oshibori", ES "y oshibori" doğru.
- Türkçede apostrof kullanılmamış; doğru.

**3.2 Arapçada sayı biçimi karışık [doğruladım], düşük.**
Yer: Arapça atölye ürün listesi: "22,5 × 24,5 سم" (virgül ondalık) ama "14,400 قطعة" (virgül binlik). Ana sayfada ise "22.5×24.5" (nokta ondalık) var. Yani aynı sayfada iki ondalık gösterimi. Birini seçin.

**3.3 Bulgarcada birim "cm" Latin [doğruladım], düşük.**
Yer: Atölye BG: "Навита мокра кърпа 25 × 30 cm". Rusça "см", Arapça "سم", Yunanca "cm" (Yunancada cm kabul edilebilir). Bulgarcada "см" daha doğal.

**3.4 Bulgarca düğme "Спрете" [doğruladım], düşük.**
Yer: Atölye BG, slayt durdurma düğmesi: "Спрете" (siz-emir). "Стоп" veya "Спиране" daha doğal; Rumence "Opriți" de benzer biçimde uzun. Küçük.

**3.5 Rusça/Bulgarca "С логотипом / с печатью" [doğruladım], düşük.**
Yer: Atölye RU/BG, "Nasıl istersiniz?" seçeneği: "С логотипом / с печатью" eğik çizgili, biraz yapay. Tek ifade yeterli ("С печатью логотипа").

**3.6 İki farklı terim "ıslak mendil" için [doğruladım], düşük.**
- Almanca "Erfrischungstuch" (7×12 paket) ve "Feuchttuch" arasında ürün adı olarak kullanım doğru, ama ana başlıkta "Feuchttüchern, Erfrischungstüchern" art arda geliyor, okuyucu aradaki farkı anlamayabilir. Bir cümlelik açıklama yararlı olur.
- Fransızcada başlık sekmesi "Lingettes rafraîchissantes" ama ürün adı "Lingette humide"; tutarlı değil ama anlaşılır.
- Rumencede rulo havlu "Șervețel umed rulou" (şervețel = mendil) kullanılmış; "prosop umed rulou" daha doğru olur. Sayfa adı da "servetele-umede-rulou". Ayrıca RO ana sayfada "prosoape umede" ve "șervețele umede" karışık. **[şüphe]**: Romen okur "șervețel" kelimesini küçük mendil olarak anlar.
- Yunancada rulo havlu için "Υγρή πετσέτα ρολό" doğru.

**3.7 Kısa yazım kaymaları [doğruladım], düşük.**
Fransızca: atölyede "Je n'ai pas de logo" düz kesme işaretiyle, diğer yerlerde kıvrık (’). Küçük tutarsızlık.

**3.8 Sayfa başlıkları (title) çevirisi [doğruladım], orta.**
İngilizce başlık "Custom Printed Wet Wipes & Refreshing Towels" gövdede kullanılan "wet towels" ile uyuşmuyor; sekme başlığı ürünün ana adını ("wet towels / rolled towels") taşımıyor. Başlıklar ayrıca her sayfada aynı (bkz. 5.1).

**3.9 Metindeki iddialar [şüphe], orta.**
- "ISO 14001:2026": Standardın yaygın sürümü 2015. 2026 sürümü yayımlandıysa ve sertifikanız o sürümdeyse doğru; değilse yanlış belge bilgisi olur. Tüm dillerde ve TR'de aynı. Lütfen sertifikanızdaki yılı kontrol edin.
- "Pantone 2027 Aqua Splash": bunu doğrulayamadım. Aralık 2026 içindeyiz, açıklama olmuş olabilir; ama emin değilim. Yanlışsa güveni zedeler.
- Yabancı SSS'de "Euro palet yaklaşık 350 kg": ürüne bağlı olarak değişir; sorun değil ama teyit edin.

---

## 4. Teknik

**4.1 Kırık bağlantı/görsel [doğruladım], olumlu.**
321 sayfanın tamamında iç bağlantı ve görsel kontrolü: 0 kırık. Tarayıcıda 10 dilin ana sayfalarında konsol hatası ve başarısız istek yok.

**4.2 Atölyede tek hata: /api/lead-capabilities 404 [doğruladım], düşük.**
Yer: cok-dil, tüm dillerde. Önizleme sunucusuz olduğu için normal; canlıda bu yolun var olduğundan emin olun, yoksa her ziyaretçi konsolda hata görür ve talep formu eksik çalışabilir.

**4.3 Telefon düzeni [doğruladım], olumlu.**
390 px'te yatay taşma yok (yalnızca kayan logo şeridi dışarı taşıyor, bilinçli). Düğmeler büyük ve basılabilir. Sabit alt şerit ve çerez kutusu üst üste biniyor (5. bulgu).

**4.4 Sağdan sola Arapça [doğruladım], olumlu.**
`dir="rtl"`, menü, ok yönü (←), düğme sırası doğru. Küçük sorun: başlıktaki Latin "Oshibori" yön karışıklığı yaratıyor (bkz. 3.1).

**4.5 Hız [doğruladım], olumlu/orta.**
- Ana sayfa (EN) yaklaşık 0,6 MB, ürün sayfası yaklaşık 0,3 MB; çok iyi.
- Atölye ilk açılışta yaklaşık 2,2 MB (çoğunlukla betik). Telefonda yavaş ağda hissedilebilir; atölye ana sayfada yalnızca tıklanınca yüklenirse (şu an öyle görünüyor) sorun yok.
- Atölye klasöründe 1,2 ile 1,6 MB'lık PNG dosyaları var (assets/bm12-*, bm15-*, bm21-*, bm545-*, toplam 8 dosya). Açılışta yüklenmiyorlar ama kullanıcı bu ürünleri seçince indirilir **[şüphe]**; WebP'e çevrilirse çok küçülür.
- Dosya boyutu: önizleme klasörü 143 MB, içinde yaklaşık 1.300 webp ve 340 html. Çalışmayı etkilemez, ama sunucuda gereksiz dosyalar olabilir (örn. `ana-sayfa-taslak`, `ana-sayfa/deneme-sicak-soguk`, `ana-sayfa/diller`, kök dizinde ve cok-dil içinde çift kopya betikler). Bu taslak sayfaların canlıya çıkmamasına dikkat edin.

**4.6 Arama motoru temelleri (SEO) [doğruladım], yüksek.**
- Başlık/açıklama: Ana sayfalarda 10 dilde de güzel, hedef dile uygun. Alt sayfalarda ise hepsi ana sayfanın başlığı ve açıklamasını kopyalıyor (321 sayfada yalnızca 10 farklı açıklama var; en çok tekrarlanan 58 kez).
- Canonical: hiçbir sayfada yok.
- hreflang: `<head>` içinde hiç yok (dil değişimi sadece JavaScript ile yapılıyor). Google dil sürümlerini birbirine bağlayamaz.
- og:/twitter: etiketi yok. WhatsApp ve sosyal paylaşımda önizleme zayıf kalır.
- Yapılandırılmış veri: ana sayfada yalnızca "FAQPage" var; "Organization/LocalBusiness" ve ürün şeması yok. **[doğruladım ana sayfa için]**
- sitemap/robots dosyası önizleme klasöründe görünmüyor **[şüphe, canlıda başka yerde olabilir]**.
- Görsellerde alt metin: ana sayfada 39 görselden 1'inde boş alt var; iyi.
- Öneri (yüksek): her sayfaya kendi başlığı ve açıklamasını, canonical ve hreflang bağlantılarını ekleyin (özellikle blog ve ürün sayfaları için).

**4.7 Çerez kutusu [doğruladım], orta.**
Reddet / Ayarlar / Kabul et üçü de görünür, iyi. Ama telefonda ilk ekranı kapatıyor; kutuyu daha küçük yapın veya sayfa içeriğini itsin.

---

## 5. Diğer ayrıntılar

**5.1 Referans slayt logoları gerçek müşteri mi? [şüphe], orta.**
Yer: Ana sayfa ilk ekran (Sheraton, Swissôtel, Rixos, Mövenpick) ve "Referanslarımız" şeridi (Hyatt, Edition, Mandarin Oriental, TUI, Vestel, Total, belediyeler, valilikler...). Başlık "Referanslarımız / İçin ürettiğimiz logolu ıslak havlulardan bazıları" diyor. Bunların hepsi gerçekten sizin ürettiğiniz paketlerse sorun yok. Bazıları örnek (mock-up) ise ziyaretçi bunu gerçek müşteri sanır ve güven kaybı yaşanabilir. Bunu yalnızca sizin bilmeniz gerekir; kontrol edin.

**5.2 Referans şeridi hareket ediyor ve durdurma düğmesi var [doğruladım], olumlu.**
Erişilebilirlik için iyi. Telefonda şeritte üst üste binen logolar küçük kalıyor ama sorun değil.

**5.3 Başlıklarda "Logolu ıslak havlu, ıslak mendil ve oshibori üreticisi" [doğruladım], düşük.**
Türkçe ana başlıkta "oshibori" küçük harfle, cümle başı kuralına uygun. Kural uyumlu.

**5.4 Türkçe "Katlı" ve "Rulo" minimumları [doğruladım], olumlu.**
Ana sayfa ürün kartları: Rulo 5.200 (25×25 çin 5.000 yazıyor mu? Kartta "En az 5.200 adet", alt satırda "renkli zeminde 10.000"), katlı 5.000, mendil 10.000, oshibori 3.000. Atölye de "Beyaz zeminde en az 5.200 adet · 400 adet/koli" diyor. **Uyarı:** İş kuralınızda "25×25: 5.000" istisnası var; ana sayfa kartında bu istisna yazmıyor ve atölye ekranında 25×30 seçiliyken 5.200 gösteriyor (doğru). 25×25 seçildiğinde 5.000 gösterip göstermediğini test edemedim **[şüphe]**. Ayrıca "renkli zeminde 10.000" ifadesi kurallarınızda yok; bilinçli olduğunu teyit edin.

**5.5 Isıtıcı bilgisi [doğruladım], düşük.**
Yer: TR ısıtıcı sayfası. BM41 (RTD-23A), yaklaşık 70–80°C, termostatlı, %10 indirim cümlesi var. 360 $ yok (bkz. 2. bulgu). İngilizcede ısıtıcı kartında "Hot towel warmer · sold separately" (ayrıca satılır) yazıyor ama "%10 indirim" yok; bu yabancıda fiyat gösterilmeme kuralıyla uyumlu.

**5.6 Güven rozetleri [doğruladım], düşük.**
Yer: Ana sayfa "Belgeli üretim". Bir rozet ("Koku standartlarına uygunluk") masaüstünde ilk bakışta boş beyaz daire gibi göründü; sayfayı kaydırınca yüklenen (tembel yükleme) bir görsel çıktı. Yani sorun yok ama hızlı kaydırmada boş görünebilir.

**5.7 Mavi/kahverengi renk uyumu [doğruladım], düşük.**
Kahverengi/turuncu ana düğme mavi zeminde çok iyi öne çıkıyor; yeşil "Hemen Ara" ile birlikte üç farklı vurgu rengi (kahverengi, yeşil, mavi) var. Bir tanesi sadeleştirilebilir.

**5.8 Yapay zekâ bağımlılığı [doğruladım], olumlu.**
Önizleme notu ve kod taramasında harici bir yapay zekâ servisine çağrı görmedim; atölye tarayıcıda çalışıyor, ağ isteği yalnızca kendi alan adına gidiyor (CSP "connect-src 'self'"). Konsolda dış alan adı isteği yok.

**5.9 Yasak içerik taraması [doğruladım], olumlu.**
Ana sayfa metinlerinde (10 dil) "avukat/lawyer/hukuki onay/izin/GDPR" veya fotoğrafçı adı bulmadım. Dikkat edilecek iki yer: TR "KVKK Aydınlatma Metni" bağlantısı ve EN altbilgideki "Legal notice" (bkz. 2.4).

---

## Önerilen sıra

1. (Yüksek) Her sayfaya özgü başlık/açıklama, canonical ve hreflang ekleyin.
2. (Yüksek) Canlıda TR fiyatları ve BM41 360 $ bilgisinin göründüğünü ve yabancıda görünmediğini kontrol edin.
3. (Yüksek) "20 gün tekrar sipariş" ve "5 günde hazır" cümlelerini ve "ISO 14001:2026", "Aqua Splash 2027" bilgilerini teyit edin.
4. (Orta) Meta açıklamalarda "Oshibori" büyük harfini küçültün; Arapça/Rusça/Bulgarcada tek yazım kullanın.
5. (Orta) Telefonda çerez kutusunu küçültün; atölye kutusuna örnek görsel koyun; Pantone bölümünü ana sayfadan çıkarın.
