# 1. Tasarım ve görsel denetimi: 10 firmanın toplantısı

**Tarih:** 12.12.2026 · **Alan:** tasarım ve görsel · **Bakış açısı:** "yarın canlıya çıkıyor"

**Nasıl incelendi:** Yerel kopya kendi portumuzda (8831) açıldı ve Playwright ile 1366 (bilgisayar), 390 ve 360 (telefon) genişliklerinde ekran görüntüsü alındı. Tembel yüklenen görsellerin tamamı yüklensin diye sayfalar önce sonuna kadar kaydırıldı. Ölçümler sayfanın kodundan okundu.

- **Ana sayfa:** TR, EN, DE, AR.
- **Ürün sayfaları:** TR rulo, TR oshibori, EN ısıtıcı, DE rulo, AR rulo, AR oshibori.
- **Blog:** TR, EN, DE ve AR listesi; TR "Oshibori nedir?" yazısı.
- **Teslim paketi:** WEBMASTER_TALIMATI.txt, kurulum zip'i (yazı tipleri) ve paylasim/ görselleri.

**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-tasarim/`
- Dosya adları `<dil>-<sayfa>-<d|m|s>-<fold|full>.png` biçiminde. d = 1366, m = 390, s = 360; fold = ilk ekran, full = tam sayfa.
- Parçalanmış görüntüler `parca/` alt klasöründe.

**Önceki raporlarda olup burada tekrarlanmayanlar:** telefonda çerez kutusunun düğmeyi örtmesi, ISO rozetlerinde taşma (artık düzelmiş görünüyor), atölyenin boş kutu gibi görünmesi, teklif ekranındaki 4 kırmızı düğme.

İşaretler: **[doğrulandı]** = ekranda ya da kodda gördük. **[şüphe]** = tahmin, kontrol gerekli.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Yabancı dildeki bloglarda Türkçe yazılı ürün görseli var [doğrulandı].**
   - Görsel: blog listesinin ilk kartı ve yazıların "ilgili yazılar" bölümü. Kullanılan dosya `logolu-rulo-islak-havlu-25x30`.
   - Görselin içinde "Beyaz zemin / Renkli zemin" yazıları ve paketlerde "Islak havlu" yazıyor.
   - EN, DE, FR, ES, RU, RO, AR, EL, BG ve IT'de, her dilde 12 sayfada geçiyor. Teslim paketindeki `blog-diller/` dosyalarında da var.
   - Ana sayfa kartlarında aynı görselin dile çevrilmiş sürümleri zaten var ("White/Coloured", Arapçada "أبيض/ملون"). Yalnız blog eski dosyayı kullanıyor.
   - Arapça blogun ilk ekranında bu Türkçe görsel en büyük öğe.
2. **Arapça için yazı tipi yüklenmiyor [doğrulandı].**
   - Rusça, Bulgarca ve Yunanca için Commissioner yazı tipi pakete eklenmiş; Arapça için hiçbir yazı tipi dosyası yok.
   - Kodda "Noto Sans Arabic" adı yalnız 3 yerde geçiyor ve bu yazı tipi siteden yüklenmiyor.
   - Arapça başlıklar bu yüzden ziyaretçinin cihazında ne yazı tipi varsa onunla görünür: Windows'ta başka, iPhone'da başka (bu kısım şüphe).
   - Webmaster talimatında da Arapça yazı tipinden söz edilmiyor.
3. **Telefonda "Tasarımdan pakete" adımlarında kartların üstü kesik [doğrulandı].**
   - Yer: ana sayfa, 390 ve 360 genişlik.
   - 1. adımdaki beyaz kartın üst kenarı ve 2. adımdaki mavi ikonun üstü, yatay kayan şeridin sınırında düz bir çizgiyle kesiliyor.
   - Bu görüntü bütün dillerde aynı. Bozuk görüntü izlenimi veriyor.
4. **Telefonda başlık sıralaması ters dönüyor [doğrulandı].**
   - EN ana sayfanın ana başlığı telefonda 28 px, DE'de 24 px.
   - Aynı sayfadaki bölüm başlıkları ("Ürünlerimiz" vb.) 32–34 px.
   - Yani en önemli cümle, alt bölüm başlıklarından küçük görünüyor. TR ve AR'de ana başlık 36 px, orada sorun yok.
5. **Ana sayfa ilk ekranında iki hizalama kusuru var [doğrulandı].**
   - EN ve DE'de 1366 genişlikte ikinci düğme ("Request free samples" / "Kostenlose Muster anfordern") alt satıra kayınca birinci düğmeden 10 px içeride başlıyor (sol kenar 73 px, birincisi 63 px).
   - Bütün dillerde fotoğraf çerçevesinin altındaki "aşağı kaydır" fare ikonu (x=669) çerçevenin sol kenarının (x=674) üstüne biniyor.
   - Küçük kusurlar ama sitenin en çok bakılan yerinde.

---

## 2. Ortak görüşler (10 uzmanın çoğunun katıldıkları)

### 2.1 Yabancı dildeki bloglarda Türkçe ürün görseli
- **Nerede:** 10 yabancı dilin blog listesinin ilk kartı ve yazılardaki "ilgili yazılar" bölümü (dil başına 12 sayfa).
- **Sorun:** Görselde Türkçe "Beyaz zemin / Renkli zemin" ve "Islak havlu" yazıyor. Yabancı müşteri bunu "çeviri yarım kalmış" diye okur. [doğrulandı]
- **Öneri:** Ana sayfa kartında kullanılan, dile çevrilmiş paket görsellerini bloga da bağlayın. Ya da blog için yazısız bir paket görseli kullanın.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.2 Arapça yazı tipi
- **Nerede:** AR ana sayfa, ürün sayfaları ve blog.
- **Sorun:** Arapça için yazı tipi dosyası yok; başlıkların görünümü cihaza göre değişir. Marka, Kiril ve Yunan alfabesi için gösterdiği özeni Arapçada göstermemiş görünüyor. [doğrulandı: dosya yok] [şüphe: farklı cihazlardaki görünüm]
- **Öneri:** Blinker'ın yanına Arapça bir yazı tipi ekleyin (örneğin IBM Plex Sans Arabic ya da Noto Sans Arabic'in 400 ve 700 kalınlıkları). Commissioner gibi eklentiyle siteden yüklensin ve talimata bir satır eklensin.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.3 Telefonda kesik adım kartları
- **Nerede:** ana sayfa, "Tasarımdan pakete, hepsi bizde" bölümü, 390 ve 360 genişlik, bütün diller.
- **Sorun:** Yatay kayan alan kartların üst gölgesini ve kenarını kesiyor. [doğrulandı]
- **Öneri:** Kayan alana üstten ve alttan 12–16 px iç boşluk verin.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.4 Telefonda ana başlığın bölüm başlıklarından küçük olması
- **Nerede:** EN (28 px) ve DE (24 px) ana sayfa ilk ekranı. FR, ES, RO, IT ve RU'da da uzun başlıklar küçültülüyor olabilir. [şüphe]
- **Sorun:** Başlıklar arasındaki önem sırası bozuluyor; ilk ekran zayıf görünüyor. [doğrulandı: EN, DE]
- **Öneri:** Ana başlık telefonda en az 30 px olsun. Bölüm başlıkları telefonda 26–28 px'e insin. Uzun dillerde ana başlığı kısaltmak, yazıyı küçültmekten daha iyi.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.5 İlk ekrandaki hizalama kusurları
- **Nerede:** EN ve DE, 1366 genişlik (ikinci düğme 10 px içeride). Bütün dillerde fare ikonu fotoğraf çerçevesine biniyor.
- **Sorun:** Dikkatli bakan biri ilk ekranda özensizlik görür. [doğrulandı]
- **Öneri:** Alt satıra kayan ikinci düğmenin sol boşluğunu sıfırlayın. Fare ikonunu çerçevenin altına ya da ortasına alın, ya da kaldırın.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.6 Ana renk düğmesinin ısıtıcı sayfasında farklı olması
- **Nerede:** TR ve EN ısıtıcı sayfası (`islak-havlu-isiticisi`, `towel-warmer`).
- **Sorun:** Bütün sitede ana eylem düğmesi turuncu-kahve (#A8420C); ısıtıcı sayfasında mavi (#1638C4). Ziyaretçi neye basacağını renkten öğrenir; bir sayfada değişince düzen bozulur. [doğrulandı]
- **Öneri:** Isıtıcının "Fiyat alın" düğmesini de turuncu yapın.
- **Öncelik:** yayın öncesi şart · **İş:** küçük

### 2.7 Ürün kartlarında paket görselleri çok küçük
- **Nerede:** ana sayfa "Ürünlerimiz", 1366 genişlik.
- **Sorun:**
  - Her kartta iki paket yaklaşık 90 px genişlikte duruyor. Görsel alanının yarısı boş.
  - Görselin içine gömülü "Beyaz zemin / Renkli zemin" yazısı yaklaşık 8 px; okunmuyor.
  - Isıtıcı fotoğrafı kutuyu tamamen dolduruyor, öbür kartlar yarı boş. Ölçek tutarsız. [doğrulandı]
- **Öneri:** Paketleri kart alanının %80'ini kaplayacak şekilde kırpın. Zemin bilgisini görselden çıkarıp kartın yazısına koyun.
- **Öncelik:** yayından sonraki 30 gün · **İş:** orta

### 2.8 Blog listesinde düzensiz kart görselleri
- **Nerede:** blog listesi, bütün diller, 1366 genişlik.
- **Sorun:**
  - 21 kartın görsel yüksekliği 186, 202, 210, 312 ve 396 px arasında değişiyor. IFRA kartındaki çiçek ve soğuk havlu kartındaki buzdolabı ızgarayı bozuyor.
  - 21 kartın yaklaşık yarısı açık zemin üstünde aynı tür HijyenLab paketi, yarısı tam kadraj fotoğraf. Liste "katalog" ile "dergi" arasında kararsız görünüyor. [doğrulandı]
- **Öneri:** Bütün kart görsellerini aynı oranda (örneğin 16:10) ve aynı kırpma yöntemiyle gösterin. Paket görsellerinin yerine kullanım fotoğrafı koyun; restoran, otel ve uçak fotoğrafları zaten var.
- **Öncelik:** yayından sonraki 30 gün · **İş:** orta

### 2.9 Ürün sayfası şablonunun tekdüzeliği ve dengesiz boşluklar
- **Nerede:** TR, EN, DE ve AR ürün sayfaları.
- **Sorun:**
  - "Neden", "Kimler için" ve "Nasıl sipariş verilir" bölümleri art arda aynı 4'lü beyaz kartla yapılmış. Uzun sayfada ritim kayboluyor.
  - "Teknik bilgiler" tablosunun sağında "Paketler gerçek boyut oranında" kutusu dikeyde ortada yüzüyor; üstünde ve altında yaklaşık 250 px boşluk var.
  - "Neden HijyenLab?" başlığı önceki kartlara yapışık; diğer bölümlerde 80 px boşluk var, burada yaklaşık 50 px.
  - Telefonda ürün sayfaları 9.200–10.850 px uzunluğunda.
  - Hepsi [doğrulandı].
- **Öneri:** Bölümlerden birini kartsız yapın (örneğin "Kimler için" fotoğraflı şerit olsun). Boyut kutusunu tablonun üstüne yaslayın. Bölüm aralarını eşitleyin.
- **Öncelik:** yayından sonraki 30 gün · **İş:** orta

### 2.10 Renk paleti fazla kalabalık
- **Nerede:** ana sayfa ve ürün sayfaları.
- **Sorun:** Kraliyet mavisi, lacivert, turuncu-kahve, WhatsApp yeşili ve kırmızı e-posta ikonu bir arada. Bunlara ek olarak:
  - 8 belge rozetinde 7 ayrı renk (mavi, yeşil, kahve, kırmızı, mor, gri-mavi, deniz yeşili),
  - koku kartlarında 4 ayrı pastel,
  - Pantone şeridinde 7 renk,
  - ürün kartında turuncu, testere kenarlı "En çok tercih edilen 25×30" rozeti.
  - Pahalı görünen B2B sitelerinde 1 ana renk, 1 vurgu rengi ve griler olur. [doğrulandı: renkler] [şüphe: algı]
- **Öneri:** Belge rozetlerini tek renge (beyaz çizgi ve mavi zemin) çekin. Testere kenarlı rozeti sade bir hap etikete çevirin; ürün sayfasındaki "En çok tercih edilen" etiketi zaten öyle. Renkli kalabalık yalnız koku ve Pantone bölümlerinde kalsın; orada anlamlı.
- **Öncelik:** yayından sonraki 30 gün · **İş:** küçük

### 2.11 Beyaz çerçeveli "yapıştırma" görseller
- **Nerede:** ürün sayfası ilk ekranı (restoran fotoğrafının üstünde beyaz kutu içinde paket) ve blog yazılarında fotoğrafın etrafındaki beyaz-gri çerçeve.
- **Sorun:** Paket, fotoğrafın üstüne sonradan eklenmiş bir etiket gibi duruyor. Paketin üstündeki küçük yazılar (ölçü satırı) okunmuyor. [doğrulandı]
- **Öneri:** İleride paketin masada, tabağın yanında durduğu gerçek bir fotoğraf çekilsin. O zamana kadar beyaz kutunun gölgesini ve kenarını yumuşatın.
- **Öncelik:** ileride (fotoğraf çekimi) · **İş:** büyük

### 2.12 Ana sayfa ile ürün sayfası arasında küçük tutarsızlıklar
- **Nerede:** sık sorulan sorular ve düğmeler.
- **Sorun:**
  - Ana sayfadaki SSS çizgili ve "+" ikonlu; ürün sayfasındaki SSS beyaz kartlı ve ikonsuz.
  - Ürün sayfasının sonundaki mavi kutuda iki düğme farklı genişlikte, alt alta ve sola yaslı.
  - Önizlemedeki "Hemen Ara" düğmesi köşeli (6 px), öbür bütün düğmeler hap biçiminde. Bu düğme önizleme kabuğuna ait; canlıda The7 temasının üst menüsü gelecek. [şüphe]
  - Hepsi [doğrulandı: önizlemede].
- **Öneri:** Tek bir SSS ve düğme stili seçin. Canlıda temanın üst menü düğmesini hap biçiminde ayarlayın.
- **Öncelik:** yayından sonraki 30 gün · **İş:** küçük

---

## 3. Farklı düşünenler

- **Atlas Creative Network ve Lighthouse Social Group: ilk ekranda başka markaların logoları.**
  - İlk ekranda dört paket var: Sheraton, Swissôtel, Rixos ve Mövenpick. Hemen altında 39 markalık logo duvarı geliyor.
  - Atlas'a göre bu güçlü bir güven unsuru, ama ilk ekranda HijyenLab'in kendi kalitesi değil başkalarının markası öne çıkıyor. Telefonda dört paket fotoğrafın yarısından fazlasını örtüyor.
  - Lighthouse aksine bunun bu sektörde en ikna edici kanıt olduğunu, aynen kalması gerektiğini söylüyor.
  - Ortak nokta: telefonda paket sayısı 4'ten 2–3'e insin.
- **Mavi Kare Medya: yerelleştirilmiş fotoğraflar.**
  - Dillere göre değişen fotoğraflar (Almancada Alp otelleri, Arapçada Orta Doğu tarzı bir tesis) iyi fikir.
  - Ama Almanca fotoğraf (çiçekli balkonlu, yazlık bir dağ oteli) "lüks otel" değil "pansiyon" hissi veriyor. [şüphe: algı]
  - Kod Atölyesi'ne göre bu bir zevk meselesi; yayını beklemeye gerek yok.
- **Orbit UX Lab: "Yılın renkleri" Pantone bölümü.**
  - Pantone şeridi ana sayfada sıcak ve özgün bir dokunuş.
  - Orbit'e göre satışa katkısı ölçülmeden ana sayfanın ortasında 474 px yer kaplıyor; A/B testiyle bakılmalı.
  - Kuzey Dijital bunun markanın "tasarım bilen üretici" hikâyesini taşıyan tek bölüm olduğunu, kalması gerektiğini söylüyor.
- **Nebula Web Engineering: hareketli öğeler.**
  - Hareketli öğelerin (ilk ekran slaytı, kayan logo şeridi, paketlerin uçarak gelmesi) görsel olarak premium his verdiği kabul ediliyor.
  - Nebula, bilgisayarda ilk ekranın 0,8. saniyesinde dört paketten yalnız ikisinin göründüğünü gördü (DE ekran görüntüsü). İlk izlenimin "yarım" olmaması için paketlerin baştan yerinde durmasını öneriyor.
  - Diğerleri bunu küçük bir kusur sayıyor.
- **Polyglot Web Solutions: Arapça başlıkta yazı karışımı.**
  - Arapça ana başlıkta "Oshibori" Latin harfiyle duruyor. Kural gereği dokunulmuyor.
  - Polyglot'a göre Arapça yazı tipi eklenince bu kelimenin Blinker ile yan yana durmasının ayrıca kontrol edilmesi gerekiyor: satır yüksekliği ve taban çizgisi farkı olabilir. [şüphe]

---

## 4. Firma firma kısa notlar

**1. Kuzey Dijital (marka hikâyesi)**
- Logo, kobalt mavisi ve Blinker yazı tipiyle marka tutarlı; paylaşım görselleri (paylasim/) de aynı dili konuşuyor. AR paylaşım görselinde Arapça başlık düzgün, sağdan sola. [doğrulandı]
- "Tasarımdan pakete" bölümünde 3. ve 4. adımın görseli aynı mavi paket. Hikâye "basıldı" adımından "paketlendi" adımına geçerken görsel ilerlemiyor. 4. adıma koli veya palet görseli konmalı. [doğrulandı]
- Belge şeridinin altındaki "Kullanıldıktan sonra da değerli" bölümü iyi bir marka cümlesi; görselleri (paket ve havlu) küçük ve soluk kalıyor.

**2. Pera Social (performans ve dönüşüm)**
- Ana eylem rengi (turuncu-kahve) sitede iyi ayrışıyor; tek istisna ısıtıcı sayfası (madde 2.6).
- Telefonda ürün sayfasında 360 genişlikte ilk ekranda hiç düğme yok (düğme 780 px'in altında kalıyor). Alttaki sabit şerit kaydırınca çıkıyor. [doğrulandı]
- Ürün sayfasının sonundaki mavi kutuda "WhatsApp'tan yazın" yeşil düğmesi "Ücretsiz numune" düğmesinden daha dikkat çekici; öncelik ters.

**3. Atlas Creative Network (uluslararası B2B)**
- Ana sayfa kartları ve ürün sayfasındaki paket görselleri her dilde o dilin yazısıyla hazırlanmış: "Feuchttuch", "منشفة مبللة", "White/Coloured". Bu, rakiplerin çoğunda olmayan bir özen. Blogdaki tek eski görsel bu emeği gölgeliyor (madde 2.1). [doğrulandı]
- 100.000 $'lık bir B2B marka için genel his: düzgün, temiz, güven veriyor. Ama "premium"dan çok "iyi yapılmış KOBİ sitesi". Lüks otel tedarikçisi seviyesine çıkmak için üç şey eksik: kendi çekilmiş üretim ve kullanım fotoğrafları, daha sade bir renk paleti, daha geniş beyaz boşluk. [şüphe: algı]
- Önceki rakip raporuna göre rakiplerin görsel tasarımı doğrudan incelenememişti. Bizim gözlemimiz de aynı sınırda: rakip karşılaştırması tahmin düzeyinde.

**4. Mavi Kare Medya (görsel üretim)**
- Oshibori ürün sayfasının ilk fotoğrafı (siyah tabakta havlu ve çay yaprağı) sitenin en iyi görseli; paylaşım görselinde de kullanılmış. [doğrulandı]
- Rulo ürün sayfasının ilk fotoğrafı stok bir restoran fotoğrafı ve paket üstüne sonradan eklenmiş. İleride kendi çekimimiz şart (madde 2.11).
- Koku kartlarındaki çiçek, limon, mandalina ve çay yaprağı kesme görselleri temiz ve tutarlı.

**5. Lighthouse Social Group (güven)**
- Belge rozetleri artık taşmıyor; ISO numaraları dairenin altında. Önceki bulgu düzelmiş. [doğrulandı]
- IFRA rozeti diğer yedisi gibi renkli daire değil, beyaz zemin üstünde gökkuşağı halkalı bir logo. Sıradaki tek farklı rozet o. [doğrulandı]
- Numune bölümünde "ÜCRETSİZ · Kargo bizden" yuvarlak rozeti, tepsideki Oshibori paketinin sağ üst köşesini örtüyor. [doğrulandı]

**6. Kod Atölyesi Yazılım (WordPress)**
- Canlıda üst menü ve alt bilgi The7 temasından gelecek. Önizlemedeki menü ve "Hemen Ara" düğmesi temsili. Temanın menü yazı tipi ve renklerinin Blinker ve kobalt mavisiyle eşleştiği, talimattaki "göz kontrolü" adımında ürün sayfası ve Arapça sayfa için de kontrol edilmeli. Şu an yalnız ana sayfa, /en/ ve /blog/ kontrol ediliyor. [doğrulandı: talimat 4.2]
- Önizlemede ürün ve blog sayfalarında alt bilgi yok; canlıda tema ekleyecek. Bu bir sorun değil, kontrol listesine yazılmalı.
- Ana sayfada gövdenin altında 220 px boşluk var (çerez şeridi için ayrılmış). Çerez kabul edildikten sonra bu boşluğun kalkıp kalkmadığına bakılmalı. [şüphe]

**7. Nebula Web Engineering (performans)**
- Hiçbir sayfada, hiçbir genişlikte yatay kayma yok (360, 390 ve 1366'da sayfa genişliği ekran genişliğine eşit). [doğrulandı]
- Telefonda ana sayfa artık yaklaşık 6.200 px (önceki raporda 9.300 px idi). Ürün sayfaları ise 9.200–10.850 px; sırada onlar var.
- Blog yazısındaki Japonca karakterler (おしぼり) sistem yazı tipine düşüyor. Küçük bir şey ama Arapça yazı tipiyle birlikte düşünülebilir.

**8. Orbit UX Lab (kullanıcı deneyimi)**
- Telefonda ana başlık ile bölüm başlıklarının sırası EN ve DE'de bozuk (madde 2.4).
- Ana sayfa bilgisayarda "Tasarımdan pakete" ile "Yılın renkleri" arasında yaklaşık 190 px boş alan var; ziyaretçi sayfanın bittiğini sanabilir. [doğrulandı]
- Telefonda belge rozetleri ve adım kartları yatay kayıyor ama kaydırılabildiğini gösteren nokta ya da ok yok. Yalnız sağda yarım görünen kart ipucu veriyor.

**9. Polyglot Web Solutions (çok dil)**
- Arapça sağdan sola düzen, menü, logo yeri ve ürün kartı sırası doğru. Hamburger menü telefonda solda, logo sağda. [doğrulandı]
- Arapça yazı tipi yok (madde 2.2). Rusça, Bulgarca ve Yunanca için Commissioner yazı tipinin seçilmiş olması iyi bir karar.
- Uzun Almanca başlık telefonda 24 px'e düşüyor. Çözüm yazıyı küçültmek değil, başlığı kısaltmak.

**10. Sentinel QA & Launch (yayın öncesi kontrol)**
- Yayın öncesi 6 küçük iş var: madde 2.1–2.6. Toplam yarım ile bir gün arasında.
- Yayından sonra her dilde 360 genişlikte ana sayfa, bir ürün sayfası ve blog listesinin ekran görüntüsü alınıp bu raporla karşılaştırılmalı.
- Ekran görüntüleri sayfa kaydırılmadan alınırsa tembel yüklenen görseller boş kutu gibi çıkıyor; bunu hata sanmayın. Kontrolde sayfa önce sonuna kadar kaydırılmalı.

---

## 5. "Yayına hazır mı?" kararı

**ŞARTLI EVET.**

Görsel dil genel olarak temiz ve tutarlı. Marka rengi, yazı tipi ve yerelleştirilmiş paket görselleri rakiplerin çoğunun üstünde. Telefonda yatay kayma, kırık görsel ya da taşan metin yok. Ama 100.000 $'lık bir projede ilk bakışta "yarım kalmış" izlenimi veren aşağıdaki 6 küçük iş yayından önce kapatılmalı.

**Yayından önce yapılacaklar (hepsi küçük iş):**
1. 10 yabancı dilin blogundaki Türkçe yazılı paket görseli dile çevrilmiş görselle değiştirilsin.
2. Arapça için yazı tipi eklensin ve talimata yazılsın.
3. Telefonda "Tasarımdan pakete" kartlarının üstünün kesilmesi giderilsin.
4. EN ve DE'de telefonda ana başlık en az 30 px olsun, bölüm başlıklarından büyük kalsın.
5. EN ve DE'de 10 px içeride duran ikinci düğme ve fotoğraf çerçevesine binen fare ikonu düzeltilsin.
6. Isıtıcı sayfasının ana düğmesi diğer sayfalar gibi turuncu olsun.

**Yayından sonraki 30 gün:** ürün kartı görsellerinin büyütülmesi, blog kart görsellerinin eşitlenmesi, ürün sayfası ritmi ve boşluklar, rozet ve renk sadeleştirmesi, SSS ve düğme stilinin birleştirilmesi.

**İleride:** kendi ürün ve kullanım fotoğraf çekimi. Siteyi "iyi"den "premium"a taşıyacak en büyük adım bu.
