# HijyenLab Tasarım Atölyesi: Dışarıdan Kullanıcı ve Kalite Denetimi

**Tarih:** 9 Aralık 2026
**Yöntem:** Kara kutu. Kaynak koda bakılmadı. Atölye yalnızca tarayıcıda kullanıldı (Playwright ile Chromium; masaüstü 1280 px, iPhone 13 ve Pixel 7 öykünmesi), hem doğrudan adresten hem de ana sitedeki çerçeve (iframe) içinden açıldı.
**Test logosu:** Kendi ürettiğimiz "TESTCO" PNG, şeffaf PNG, SVG, çok küçük (24×12 px) ve bulanık görsel, gürültülü fotoğraf (JPG), 77 MB PNG, PDF, metin dosyası ve uzantısı PNG olan bozuk bir dosya.
**Gönderim:** Hiçbir talep gerçekten gönderilmedi. WhatsApp bağlantıları ve sunucuya giden POST istekleri test sırasında yerelde durduruldu.
**Kanıt dosyaları:** `kanit/` klasöründe.

---

## Kısa özet

1. Atölye genel olarak düzgün ve özenli çalışıyor. Logo yükleme yaklaşık 2 saniyede ambalaj önizlemesine dönüşüyor, teklif dökümü ve indirilen JPG profesyonel görünüyor, hiçbir cihazda yana taşma yok, klavye odağı her yerde görünüyor.
2. **En önemli sorun 1, yanlış minimum:** Oshibori için özel koku minimumu Türkçede 20.000 adet olarak gösteriliyor (doğrusu 10.000), yabancı dillerde 2 palet olarak gösteriliyor (doğrusu 1 palet). Yabancı dillerdeki "Adedi 20.000 yap (50 koli)" düğmesi de aynı ekrandaki "en az 2 palet" yazısıyla çelişiyor.
3. **En önemli sorun 2, çeviri kalıntıları:** 10 yabancı dilin hepsinde "1 renk / 2 renk / 3 renk", "Koku:" ve "koli" sözcükleri Türkçe kalmış.
4. **En önemli sorun 3, iş kaybı riski:** Tarayıcının geri tuşu bir önceki adıma dönmüyor, atölyeden tamamen çıkarıyor (taslak saklama varsayılan olarak kapalı). Sayfa açılırken içerik 3–4 saniye boyunca belirgin biçimde zıplıyor. Ana sitede atölye sabit yükseklikli bir çerçevede açıldığı için telefonda sayfanın içinde ikinci bir kaydırma oluşuyor ve çerez bandı formu örtüyor.
5. Bulgu sayısı: **Kritik 1 · Yüksek 7 · Orta 11 · Düşük 11**

---

## Bulgular

Kısaltmalar: **TR** = Türkçe sayfa, **YD** = yabancı dil sayfaları (en, de, fr, es, ru, ro, ar, el, bg, it), **M** = masaüstü 1280 px, **iP** = iPhone 13, **Px** = Pixel 7.

### Kritik

| # | Nerede | Ne oluyor | Nasıl tekrarlanır | Öneri | Kanıt |
|---|---|---|---|---|---|
| K1 | Koku adımı → "Diğer". TR ve YD. Oshibori | **Oshibori özel koku minimumu yanlış.** TR: "Farklı koku en az 20.000 adet üretilebilir · Adedi 20.000 yap (80 koli)". Ana sitenin TR SSS bölümü ve kural 10.000 adet diyor. EN: "A custom fragrance requires at least 2 pallets (72 cartons)". Ana sitenin EN bölümü ve kural 1 palet diyor. Diğer ürünler için TR 20.000 ve YD 2 palet doğru. | `?lang=tr&urun=OSHIBORI` (veya `lang=en`) → logo yükle → onayla → arka yüzü boş bırak → koku "Diğer" | Ürün oshibori olduğunda TR'de 10.000 adet (40 koli), YD'de 1 palet (36 koli) gösterilsin. Düğme de buna göre ayarlansın. | `kanit/oshibori-tr-metin.txt`, `kanit/oshibori-en-metin.txt` |

### Yüksek

| # | Nerede | Ne oluyor | Nasıl tekrarlanır | Öneri | Kanıt |
|---|---|---|---|---|---|
| Y1 | Koku → "Diğer". Tüm YD | Metin "en az 2 palet (72 koli = 28.800 adet)" diyor, hemen altındaki düğme ise "Set quantity to 20,000 (50 koli)" (DE "Menge auf 20.000 setzen (50 koli)", RU "Установить 20 000 шт. (50 koli)", AR "اجعل الكمية 20.000 (50 koli)"). Düğme müşteriyi minimumun altındaki bir adede yönlendiriyor ve "koli" Türkçe kalmış. Ayrıca YD teklif formu adedi koli olarak soruyor, bu düğmenin orada karşılığı yok. | `?lang=en` → logo → onayla → boş bırak → "Other" | YD'de düğmeyi kaldırın veya "Set to 72 cartons (2 pallets)" yapın. | `kanit/en-c-koku-diger.png`, `kanit/ar-c-koku-diger.png` |
| Y2 | Tüm YD (en, de, fr, es, ru, ro, ar, el, bg, it) | **Türkçe kalmış metinler:** (a) "Görsel yüklemeden teklif" yolunda renk seçenekleri "1 renk / 2 renk / 3 renk" (10 dilin hepsinde). (b) Teklif adımındaki koku kutusunda "Koku: Flower…" (en, de, ar, ru'da görüldü; RU'nun başka bir yerinde doğru "Аромат:" yazıyor). (c) "(50 koli)". (d) Tarayıcı konsolu eksik çevirileri kendisi bildiriyor: "Lütfen teslimat ilinizi seçin.", "En az 5.200 adet • beyaz zemin · Minimum adet otomatik seçildi". | `?lang=de` → "Ohne Bild Angebot anfordern" bölümü; logo → koku → teklif | Bu dizgeleri çeviri tablosuna ekleyin. Konsoldaki "eksik çeviri" uyarılarını yayın öncesi kontrol listesine alın. | `kanit/en-c-koku-diger.png`, `txt/*-ilk.txt` (çalışma klasöründe) |
| Y3 | Tüm adımlar. TR ve YD. M, iP, Px | **Tarayıcının geri tuşu bir önceki adıma dönmüyor, atölyeden çıkarıyor.** Tasarım, koku ve teklif adımları tarayıcı geçmişine yazılmıyor. Taslak saklama varsayılan olarak kapalı olduğundan müşterinin yüklediği logo ve yazdığı bilgiler kayboluyor. Telefonda geri hareketi çok yaygın. | Doğrudan adres → logo yükle → tarayıcıda Geri | Her adımı geçmişe ekleyin; geri tuşu bir önceki adıma dönsün. Sayfadan çıkmadan önce "Değişiklikleriniz kaybolacak" uyarısı gösterin. | Ölçüm: geri sonrası adres `about:blank` oldu (ilk sayfa atölyeydi) |
| Y4 | İlk açılış. M ve iP | **Sayfa açılırken içerik zıplıyor.** Toplam kayma puanı masaüstünde **1,23**, iPhone'da **0,32**. Google 0,25'in üstünü "kötü" sayar. İlk 3,5 saniyede ana bölüm ve "Logo yükle" düğmesi 400–500 px yer değiştiriyor. Müşteri tıklarken düğme yerinden kayıp yanlış öğeye basılabiliyor. | Önbelleksiz açılış, ilk 4 sn | İlk görünümü (ürün seçici, galeri, yükleme düğmeleri) sabit yükseklikle yerleştirin. Sonradan gelen bölümleri yer tutucu kutularla ayırın. | Ölçüm (`cls.js`): en büyük kaymalar `MAIN.atelierLayout`, `SECTION#design`, `.simplePrimary` |
| Y5 | İlk açılış. Yavaş mobil ağ | 159 istek, **2,3 MB** indirme. Yavaş 3G benzeri bağlantıda içerik ilk 4,4 sn'de görünmeye başlıyor, ana görsel **10,1 sn**'de geliyor, tam yükleme 18,8 sn sürüyor. Tek başına `assets/bm12-blank.png` (boş ambalaj) **1,3 MB** tutuyor. Masaüstünde hızlı ağda ana görsel 3,1 sn. | Pixel 7 öykünmesi, 1,6 Mbit/sn, 150 ms gecikme | Boş ambalaj görselini WebP/AVIF ve uygun boyutta verin (100–200 KB yeterli olur). Galeri görsellerini sonradan yükleyin. Küçük JS dosyalarını birleştirin. | Ölçüm (`hiz.js`) |
| Y6 | Ana sitede çerçeve (iframe). M, iP, Px | Atölye çerçevesinin yüksekliği sabit: masaüstünde 900 px, iPhone'da 564 px, Pixel 7'de 713 px. İçerik ise 1.400–2.500 px. Bu yüzden **sayfanın içinde ikinci bir kaydırma alanı** oluşuyor: telefonda parmak bazen ana sayfayı, bazen atölyeyi kaydırıyor. Atölyenin kendi "Yardım ister misiniz?" çubuğu çerçevenin altında kalıyor, ana sitenin çerez bandı bu çubuğu ve formun alt kısmını örtüyor. | `ana-sayfa/#hl-atolye-uygulama` → logo → teklif | Çerçeve yüksekliği içeriğe göre kendiliğinden ayarlansın (atölye içerik yüksekliğini ana sayfaya bildirsin) veya telefonda atölye tam sayfa açılsın. Çerez bandı atölye görünürken küçülsün. | `kanit/iframe-desktop-anasayfa-1.png`, `kanit/iframe-desktop-anasayfa-4-teklif.png`, `kanit/iframe-iPhone13-anasayfa-4-teklif.png` |
| Y7 | Teklif adımı. TR | Başlık **"Fiyatınız"**, ama ekranda fiyat yok. Fiyat ancak işletme adı, yetkili kişi ve telefon yazılıp "Teklifi gör"e basılınca görünüyor. Müşteri fiyat bekleyip kişisel bilgi formuyla karşılaşıyor. Telefonda ilk ekranın tamamı bu formdan oluşuyor. | Logo → koku → "Tercihimi onayla ve fiyatı gör" | Ya fiyat dökümünü hemen gösterin ve bilgileri yalnızca "talep gönder / JPG al" adımında isteyin, ya da başlığı "Teklif bilgileriniz" yapın. Dönüşüm için ilk seçenek önerilir. | `kanit/06-teklif.png`, `kanit/mob-iPhone13-tr-5-teklif.png` |

### Orta

| # | Nerede | Ne oluyor | Nasıl tekrarlanır | Öneri | Kanıt |
|---|---|---|---|---|---|
| O1 | Numune formu. TR | Formda kargo hakkında hiçbir bilgi yok. Ana site "kargo bizden, en geç ertesi gün kargoda" diyor. Ayrıca form ürün ve koku seçtiriyor, ama açıklamada "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler" yazıyor; bu, seçimin önemsiz olduğu izlenimini veriyor. (YD formunda "Samples are free; shipping is paid by the recipient" yazıyor; bu kurala uygun.) | Sayfa altı → "Ücretsiz numune isteyin" | TR'ye "Ücretsiz · kargo bizden · en geç ertesi gün kargoda" satırı ekleyin. Açıklamayı "Seçiminize göre numune kutunuzu hazırlıyoruz" gibi değiştirin. | `kanit/12a-numune-acik.png`, `kanit/12-numune-bos.png` |
| O2 | Teklif sonucu. TR | "Bu ön teklif 15 gün geçerlidir" bilgisi yalnızca indirilen JPG'de ve WhatsApp mesajında var, ekrandaki teklifte yok. Müşteri ekranda görmediği bir koşulla karşılaşıyor. | Teklifi gör → ekran, JPG ve WhatsApp mesajını karşılaştırın | Geçerlilik süresini ve son tarihi ekrandaki toplamın altında da gösterin. | `kanit/10-teklif-sonuc.png`, `kanit/teklif-indirilen.jpg`, `kanit/whatsapp-ve-numune-mesajlari.txt` |
| O3 | Teklif ve mesajlar. TR, AR, DE, EN | Sayı biçimi tutarsız. TR'de özet satırı, JPG ve WhatsApp mesajında "5200 adet" yazıyor, başka yerlerde "5.200". AR'da aynı ekranda "14,400" ve "20.000" birlikte geçiyor. Tekil/çoğul hataları var: DE "(1 Paletten)", EN "(1 pallets)". | Teklif sonucu; YD teklif adımı | Bütün adet gösterimlerinde aynı sayı biçimlendiricisini kullanın. 1 için tekil sözcük gelsin. | `kanit/teklif-indirilen.jpg`, `kanit/10-teklif-sonuc.png` |
| O4 | Teklif adımı ve JPG indirme. Tüm diller | Müşteriye teknik iç mesajlar gösteriliyor. Pembe kutuda "Koku seçiminiz korunuyor; istatistiğe kaydedildiği doğrulanamadı." yazıyor. JPG başarıyla indiği halde turuncu renkte "İndirme isteği tarayıcıya iletildi; kaydedildiğini doğrulayamıyoruz" uyarısı çıkıyor. (İlk mesaj önizlemede sunucu olmadığı için de tetikleniyor olabilir, ama sözcükler canlıda da müşteriye uygun değil.) | Koku → teklif; "JPG olarak indir" | İstatistik mesajını müşteriye hiç göstermeyin. İndirme mesajını nötr bir dille yazın: "JPG indirildi. Görmüyorsanız buraya dokunun." | `kanit/12a-numune-acik.png` (turuncu mesaj), `kanit/iframe-desktop-anasayfa-4-teklif.png` (pembe kutu) |
| O5 | Taslak geri yükleme. TR | Taslak saklama açıkken teklif adımında sayfa yenilenirse müşteri teklif adımına değil tasarım adımına dönüyor. Ekranda ürün değişmediği halde **"Ürün değişti. Korunan görselinizin…"** uyarısı çıkıyor ve **iki ayrı onay düğmesi** görünüyor ("Bu yerleşimi onayla ve devam et" ve "Bu görünümü onayla · Arka yüze geç"). Yazılan işletme adı korunmuş. | Logo → taslağı aç → teklife ilerle → ad yaz → sayfayı yenile | Kalınan adıma dönün. "Ürün değişti" mesajı yalnızca ürün gerçekten değiştiğinde çıksın. Tek onay düğmesi olsun. | `kanit/23-taslak-ust.png` |
| O6 | Logo yükleme. Küçük, bulanık ve fotoğraf görseller | Küçük görsel uyarısı ("çok küçük, 24×12 piksel…") onay düğmesinin **altında** kalıyor; müşteri okumadan onaylayabiliyor. Gürültülü fotoğrafta ekran "3 renkten fazla, bizi arayın" diyor, ama onay düğmesi etkin kalıyor ve bu uyarının üstüne "**yaklaşık 25 MB** model indirilecek" penceresi açılıyor. Mobil veri kullanan müşteri için 25 MB fazla; pencere de uyarıyı örtüyor. | `girdi/kucuk.png`, `girdi/foto.jpg` yükle | Kalite uyarılarını önizlemenin hemen altına, onay düğmesinin üstüne koyun. Model indirme penceresinde "Wi-Fi önerilir" yazsın ve pencere başka uyarıları örtmesin. | `kanit/kotu-kucuk_png.png`, `kanit/kotu-foto_jpg.png` |
| O7 | YD teklif formu | Koli sayısı minimumun altına (ör. 10 koli = "0.28 pallets") girilebiliyor ve anında uyarı çıkmıyor. Minimum metni hemen altta yazıyor, ama alan kırmızıya dönmüyor. (Gönderildiğinde ne olduğu, gerçek talep gitmemesi için denenmedi.) | `?lang=en` → teklif → "Number of cartons" = 10 | TR'deki gibi minimuma yükseltin veya alanın yanında "Minimum 36 koli" uyarısı gösterin. | `kanit/en-d3-10koli.png` |
| O8 | İlk ekran. M (1280×900) | Ana eylem "Logo veya görsel yükle" ilk ekranın altında kalıyor (y ≈ 1.067 px). İlk ekranı örnek galeri ve ürün seçici kaplıyor. Telefonda ise düğme ilk ekranda görünüyor. | Masaüstünde ilk açılış | Masaüstünde yükleme düğmesini galerinin üstüne veya yanına alın. | `kanit/01-ilk-tr-1280.png`, `kanit/mob-iPhone13-tr-1-ilk.png` |
| O9 | Teklif sonucu. TR | Altta üç büyük mavi düğme eşit ağırlıkta duruyor: "JPG olarak indir", "Bu tasarımı görüşelim", "← Tasarımı düzenlemeye dön". Asıl satış eylemi öne çıkmıyor. WhatsApp yolu üç elle yapılan adım istiyor (JPG'yi kaydet → WhatsApp'ı aç → görseli kendin ekle). | Teklifi gör → sayfa altı | Tek bir birincil düğme kullanın ("Teklifi WhatsApp'tan gönder"), diğerlerini metin bağlantısı yapın. Telefonda paylaşım menüsüyle JPG'yi mesaja doğrudan eklemeyi değerlendirin. | `kanit/12a-numune-acik.png`, `kanit/10-teklif-sonuc.png` |
| O10 | AR (sağdan sola) | "← العودة إلى HijyenLab" (geri) okunun yönü ters. Şirket unvanında nokta başa kayıyor: ".İKA Kurumsal … Şti" görünüyor. Koku adımında "→ العودة" ve "متابعة →" oklarının yönü ters. Sayfa düzeni genel olarak doğru aynalanmış. | `?lang=ar` | Okları dil yönüne göre çevirin. Latin unvanı ayrı yön işaretiyle sarın. | `kanit/dil-ar-ilk.png`, `kanit/ar-c-koku-diger.png` |
| O11 | WhatsApp teklif mesajı. TR | Mesajda klişe, kargo ve toplam var, ama "Ürün bedeli" satırı yok. Müşteri ve satış ekibi toplamın nasıl oluştuğunu mesajdan göremiyor. "Adet: 5200" yazıyor (bkz. O3). | Teklif → "Bu tasarımı görüşelim" | Ürün bedeli satırını (5.200 × 2,90 TL = 15.080,00 TL) ekleyin. | `kanit/whatsapp-ve-numune-mesajlari.txt`, `kanit/11-whatsapp-diyalog.png` |

### Düşük

| # | Nerede | Ne oluyor | Öneri | Kanıt |
|---|---|---|---|---|
| D1 | iP, Px | Küçük dokunma alanları: üstteki e-posta ve web bağlantıları yaklaşık 80×14 px, KVKK/Gizlilik bağlantısı 107×14 px, açılır başlıklar ("Taslak saklama…", "Fiyat notları…") 15–21 px yüksekliğinde. | En az 24 px, tercihen 44 px yükseklik | Ölçüm (`mobil.js`) |
| D2 | Dosya seçici | Dosya seçici tür kısıtlaması koymuyor; her dosya seçilebiliyor. Hata mesajı iyi, ama "PNG, JPG veya PDF" diyor; SVG de sorunsuz çalışıyor. | Seçicide görsel ve PDF türlerini öne çıkarın. Mesaja SVG'yi ekleyin. | `kanit/kotu-metin_txt.png` |
| D3 | Klavye | "Logo veya görsel yükle" Enter ile açılıyor, **Boşluk** tuşuyla açılmıyor (düğme gibi davranması beklenir). | Boşluk tuşunu da bağlayın | `klavye.js` çıktısı |
| D4 | Erişilebilirlik (axe) | Yalnızca iki küçük not var: üstteki "HijyenLab'a dön" şeridi bir sayfa bölgesinin dışında; yükleme etiketine verilen "button" rolü bu öğe türüne uygun değil. Renk karşıtlığı, etiketler ve alt metin temiz. | Şeridi `header`/`nav` içine alın | `axe.js` çıktısı |
| D5 | Ön teklif tablosu. TR | Teklif önizlemesinden önceki ilk dökümde kargo satırı yalnızca il adıyla görünüyor ("İstanbul 2.600,00 TL"); "Kargo" sözcüğü sonuç ekranında var, burada yok. | Satıra "Kargo · İstanbul" yazın | `07/09` metin dökümü |
| D6 | Galeri | Örnek galeride gerçek bir otel markasının logosu (Hilton) gösteriliyor. Müşteri bunu "bu markayla çalışıyorlar" diye okuyabilir. Gerçek referans değilse yanıltıcı izlenim yaratır. | Uydurma örnek markalar veya gerçek ve teyitli referanslar kullanın | `kanit/01-ilk-tr-1280.png` |
| D7 | YD teklif formu | Ülke tarayıcı diline göre kendiliğinden seçiliyor (İngilizce tarayıcıda "United States"). Müşteri fark etmezse yanlış ülkeyle talep gönderebilir. | "Ülke seçin" boş başlasın veya seçimi belirgin gösterin | `kanit/en-d3-10koli.png` |
| D8 | Çerçeve (iframe), telefon | Ana sitede atölye kendi şirket başlığını ve büyük logosunu tekrar gösteriyor; telefonda yaklaşık 300 px yer kaplıyor. | Çerçeve içinde başlığı gizleyin | `kanit/iframe-iPhone13-anasayfa-4-teklif.png` |
| D9 | Oshibori fiyat notu. TR | "Beyaz için en az 3.000, renkli için en az 3.000 adet": aynı bilgi iki kez yazılmış. | "En az 3.000 adet" | `kanit/oshibori-tr-metin.txt` |
| D10 | Koku kartları | "○ Diğer" seçeneğinde radyo düğmesinin yanında bir de "○" simgesi var; iki daire yan yana görünüyor. | Simgeyi kaldırın | `kanit/ar-c-koku-diger.png` |
| D11 | Konsol | Logo işlenirken tarayıcı "Canvas2D … willReadFrequently" performans uyarısı veriyor. YD'de "eksik çeviri" uyarıları var (bkz. Y2). | Görsel işleme alanına ilgili ayarı ekleyin | Konsol kayıtları |

**Bilgi (hata sayılmadı):** Önizleme github.io'da olduğu için sunucu uçları `/api/lead-capabilities`, `/api/logo-restoration`, `/api/logo-source-search`, `/api/fragrance-preferences` 404/405 dönüyor. Bunlar canlıda denenemedi. GA ölçüm olaylarının gönderilmemesi bilinçli bir tercih ve hata sayılmadı. Kırık görsel yok; sayfadaki bütün bağlantılar (KVKK, lisans notu, www.hijyenlab.com, ana sayfa dilleri) 200 dönüyor.

---

## Denenemeyenler (doğrulanmadı)

- **Yurt dışı teklif formunun gönderilmesi ve TR talep gönderimi:** Gerçek talep oluşmaması için bilerek gönderilmedi. Yalnızca boş form doğrulaması incelendi.
- **WhatsApp'ın gerçekten açılması:** Bağlantı adresi ve mesaj metni yakalandı, WhatsApp'a gidilmedi.
- **Gerçek telefon klavyesi:** Öykünmede ekran klavyesi yok. Odaklanan telefon alanının alttaki sabit yardım çubuğunun altında kalmadığı ölçüldü, ama gerçek iOS/Android klavyesinin alanları örtüp örtmediği denenemedi.
- **Gerçek iOS Safari motoru:** iPhone öykünmesi Chromium motoruyla yapıldı.
- **HEIC (iPhone fotoğrafı) yükleme:** Denenemedi.
- **25 MB fotoğraf modelinin indirilip çalışması:** Pencere görüldü, indirme başlatılmadı.
- **Ana sitede geri tuşunun davranışı:** Yalnızca doğrudan açılışta denendi.
- **Canlı sunucu uçlarına bağlı özellikler:** Logo iyileştirme, logo kaynağı arama, koku istatistiği.

---

## Tavsiyeler (hata değil; satışı artırabilecek iyileştirmeler)

1. **Fiyatı önce, bilgiyi sonra isteyin.** TR'de fiyat dökümü koku seçiminden hemen sonra görünsün. İsim ve telefon yalnızca "Teklifi WhatsApp'tan gönder / JPG al" anında istensin. Fiyatı gören müşterinin bilgi bırakma olasılığı daha yüksektir.
2. **Tek ve net bir kapanış düğmesi kullanın.** Teklif sonucunda tek birincil düğme olsun ("Teklifi WhatsApp'tan gönder"). Telefonda paylaşım menüsüyle JPG mesaja doğrudan eklensin. "Bu tasarımı görüşelim" ifadesi satın alma niyetini zayıflatıyor.
3. **Teklif ekranında teslim tarihini ve geçerliliği somut gösterin.** "Tahmini teslim: 3 Ocak 2027 · Teklif 24 Aralık'a kadar geçerli" gibi. Giriş ekranındaki tarih teklif ekranında tekrar edilmiyor.
4. **Numuneyi teklif sonucunda da önerin.** "Karar vermeden önce ücretsiz numune: ertesi gün kargoda, kargo bizden" kartı ekleyin. Şu an numune formu yalnızca sayfanın en altında.
5. **Güven unsurlarını atölyeye taşıyın.** Ana sitedeki "Üyelik yok · Ücretsiz · Bağlayıcı değil · Onaylayana kadar değişiklik ücretsiz" satırı doğrudan atölyede yok. Atölyeye de koyun. Fabrika ve üretim fotoğrafı, gerçek ve izinli referanslar, müşteri sayısı gibi kanıtlar ekleyin.
6. **"Tasarımcımız 2 saat içinde kontrol eder" vaadini** ana siteden atölyeye de alın; onay düğmesinin yanında güven verir.
7. **Görsel kalite uyarısını eyleme dönüştürün.** Küçük ve bulanık logoda "Daha iyi dosya yükle" ile "WhatsApp'tan logomu gönder" seçeneklerini yan yana sunun.
8. **Telefonda atölyeyi tam ekran açın.** Ana sitede "Atölyeyi aç" düğmesi atölyeyi tam ekran (çerçevesiz) açsın. Çift kaydırma ve çerez bandı sorunu kendiliğinden çözülür.
9. **Taslak kaydını teklif adımında önerin.** Taslak kaydı şu an tasarım adımında ve sayfa altında öneriliyor. Bilgilerin girildiği teklif adımında "Bu teklifi bu cihazda sakla" önerisi daha anlamlı olur.
10. **Isıtıcı dolap fiyatını TL olarak da gösterin** (TR'de 350 USD yazıyor). Bu tutarı toplamdan ayrı bir "Teklife eklenirse" satırında gösterin.
11. **Minimumları yurt dışında adet olarak da yazın.** Örnek: "1 palet = 36 koli = 14.400 adet". Formda bu zaten var, galeri ve ürün kartlarında da tutarlı olsun.
12. **Görselleri hafifletin** (bkz. Y5). Yavaş bağlantıdaki ilk açılışın kısalması doğrudan terk oranını düşürür.

---

## İyi çalışanlar

- Logo işleme hızlı: PNG yaklaşık 2 sn, SVG ve şeffaf PNG de sorunsuz. Ekran renkleri logoya göre uyarlanıyor.
- Kötü girdilere net Türkçe mesajlar veriliyor: 77 MB dosyada "en fazla 8 MB", metin ve bozuk dosyada "PNG, JPG veya PDF olarak yeniden seçin". PDF yüklenince sayfa seçici açılıyor. Küçük görselde piksel ölçüsüyle uyarı çıkıyor.
- Hiçbir dilde ve cihazda (1280, iPhone 13, Pixel 7) yana taşma yok. 11 dilin hepsi yaklaşık 3,8 sn'de açılıyor. AR sayfası sağdan sola düzgün aynalanmış.
- Klavyeyle tüm akış kullanılabiliyor. Odak çerçevesi her öğede görünüyor (3 px). Otomatik erişilebilirlik taramasında renk karşıtlığı, etiket veya alt metin hatası çıkmadı.
- Teklif dökümü açık: ürün × birim fiyat, klişe, kargo, KDV hariç toplam. Minimumun altındaki adet otomatik olarak minimuma ve tam koliye yükseltiliyor ve bu ekranda söyleniyor.
- İndirilen JPG teklif profesyonel görünüyor: tarih, geçerlilik, ödeme koşulu ve teslim süresi üzerinde.
- Tekrar sipariş bağlantısı çalışıyor; yeni sekmede ürün, koku ve önceki adetle açılıyor.
- WhatsApp mesajı gönderilmeden önce gösteriliyor ve düzenlenebiliyor. Kişisel bilgilerin otomatik eklenmediği açıkça yazıyor.
- Kişisel veri istenen her alanın yanında kısa açıklama ve KVKK/gizlilik bağlantısı var; YD için ayrı gizlilik sayfası (`kvkk-en.html`) bağlanmış. Alanlarda otomatik doldurma ipuçları doğru.
- Sayfa yalnızca kendi sunucusundan betik çalıştırmaya izin veriyor (güvenlik politikası sıkı).
- Kurallarla tutarlı olanlar: TR beyaz zemin minimumları (5.200 / 5.000 / 3.000), TR özel koku 20.000 (oshibori hariç), YD minimum 1 palet, YD numunede kargonun alıcıya ait olması, baskısız TR'de 1 koli, teslim 25 takvim günü.

---

*Test betikleri ve tüm ekran görüntüleri çalışma klasöründe:* `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/atolye-denetim/`
