# Maison Pixel · HijyenLab Site Denetimi

**Firma:** Maison Pixel (Paris). Marka tasarımı ve görsel hikâye anlatımı yapan web ajansı. Bu denetimde Fransızca ve İtalyancaya ağırlık verdik; Arapça (sağdan sola) ve Türkçe sayfalara da örnek olarak baktık.

**Denetim tarihi:** 8 Aralık 2026
**Neye baktık:** Yerel önizleme (canlı sitedeki önizlemenin aynısı) ve WordPress'e kurulacak teslim dosyaları.
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/03-maison/` (aşağıda yalnız dosya adlarını yazıyoruz; hepsi bu klasörde)

**İncelenen sayfalar (telefon 390 px ve masaüstü 1280 px):**
- Ana sayfa: fr, it, ar
- Ürün sayfaları: fr/serviettes-humides-rouleau, fr/serviettes-oshibori, it/salviettine-umidificate-personalizzate, it/scaldasalviette
- Blog: fr blog listesi, fr/oshibori-definition, fr/ifra-parfums-serviettes-humides, it/cos-e-la-salvietta-rinfrescante-in-rotolo, it/design-confezione-salviettine-7-consigli
- Form: fr ve it ana sayfa formu (boş gönderme denemesi dahil)
- Tasarım atölyesi: cok-dil/?lang=fr
- Bunlara ek olarak yazılımla taradıklarımız: fr ve it'nin bütün sayfalarında Türkçe veya İngilizce kalmış metin, site içi kırık bağlantı, yapılandırılmış veri, erişilebilirlik (axe aracı), hız ve kayma ölçümü.

---

## Genel puan: 7,8 / 10

Site, sektöründeki B2B sitelerin çok üstünde. Ana sayfanın açılış görseli her dilde o ülkeye göre seçilmiş (Fransızcada Paris cephesi, İtalyancada Venedik, Arapçada Körfez oteli). WhatsApp mesajları her dilde hazır geliyor. SSS, ürün ve blog içerikleri dolu ve tutarlı. Sayfalar hızlı açılıyor. Puanı aşağı çeken şeyler küçük ama göze batan işçilik hataları: en çok satan ürünün Fransızca sayfası baştan sona eğik yazıyla görünüyor ve ölçü seçicisi bozuk; baskısız ürünler bölümünde başlıklar bir çizginin altında kalıyor. Ayrıca bazı yerlerde Türkçeden birebir çevrilmiş marka cümleleri var ve paylaşım ile sosyal medya tarafı zayıf.

## Güçlü yönler

1. **Ülkeye göre açılış görseli:** fr Paris, it Venedik, ar Körfez. Marka logolu paketler (Sheraton, Swissôtel, Hilton, Mövenpick) görselin üstünde duruyor ve bu ilk bakışta güven veriyor (`ana-sayfa_fr-d-ilk.png`, `ana-sayfa_it-d-ilk.png`, `ana-sayfa_ar-m-ilk.png`).
2. **Telefonda ilk ekran iyi kurulmuş:** Çerez onayından sonra "Obtenez un devis avec votre logo" düğmesi, WhatsApp ve e-posta ilk ekranda görünüyor (`fr-m-ilk-cerezsiz.png`).
3. **WhatsApp mesajları her dilde ve amaca göre hazır:** Fransızca "Bonjour, je souhaiterais recevoir des échantillons gratuits. Société : | Pays :". İtalyanca karşılıkları da doğru ve doğal.
4. **Temiz çeviri:** fr ve it'nin bütün sayfalarını yazılımla taradık; şirket adresi ve gizlilik metnindeki yasal adlar dışında Türkçe ya da İngilizce kalmış metin yok. Fransızca tipografi kurallarına (soru işareti ve iki noktadan önce bölünmez boşluk) ve İtalyanca kesme işaretine (Cos’è) uyulmuş.
5. **Hız:** Fransızca ana sayfanın telefonda ilk yüklemesi yaklaşık 975 KB. En büyük görsel yerel testte 0,44 saniyede çıkıyor ve sayfa yüklenirken hiç kayma yok (CLS 0). Ürün sayfaları 350 KB, blog yazıları 190 KB civarında. Konsolda hata yok, kırık site içi bağlantı yok.
6. **Yapılandırılmış veri:** Ana sayfada FAQPage, ürün sayfalarında Product + FAQPage, bloglarda BlogPosting + FAQPage var. Teslim dosyalarında görsel adresleri doğru (wp-content/uploads).
7. **Form gerçekten sade:** Ad soyad, telefon, onay kutusu; ek alanlar kapalı bir bölmede. Etiketler doğru bağlanmış, otomatik doldurma (name, tel) çalışıyor.
8. **Sağdan sola düzen** Arapçada doğru çalışıyor (`dir="rtl"`, menü ve logo yer değiştirmiş).
9. **Ölçüm altyapısı:** WhatsApp, e-posta, telefon, numune, atölye, dil seçimi ve form gönderimi için ayrı Google Analytics olayları var; ürün ve blog sayfalarında site içi tıklamalar da ölçülüyor.
10. **Blog yazıları iyi:** Oshibori yazısı (Japonca yazılışı, tarih, kullanım biçimi) bir marka için örnek gösterilecek kadar iyi bir hikâye anlatıyor.

---

## Departman raporları

### 1. Strateji ve marka konumlandırma

**Ekip:** Camille (marka direktörü), Luca (İtalya pazarı stratejisti), Inès (B2B satın alma davranışı)

**Toplantı tutanağı**
- **Camille:** "Açılış görselleri ülkeye göre seçilmiş, bunu çok az üretici yapıyor. Ama hemen altındaki cümle, Fransız ya da İtalyan alıcıya 'Türkiye'nin kurumları bizi seçti' diyor. Paris'teki bir otel müdürü için bu bir referans sayılmaz."
- **Luca:** "İtalyancada da aynı: 'scelto dai principali hotel e dalle istituzioni più importanti della Turchia'. Halbuki referans şeridinde Avrupa Parlamentosu, Four Seasons, Mandarin Oriental, Edition gibi uluslararası adlar var. Öne çıkarılması gereken bunlar."
- **Inès:** "Bir sorun daha var: 'grands hôtels' ifadesi ilk ekranda üç kez geçiyor (başlık, açıklama, numune bölümü). Tekrar iddiayı güçlendirmiyor, aksine zayıflatıyor."
- **Camille:** "'Recyclable' kutusu da dikkatimi çekti. Kullanılmış ıslak havlunun geri dönüştürülebilir olması Avrupalı alıcıya inandırıcı gelmeyebilir. Ne kastedildiği açıklanmazsa güveni azaltır."
- **Anlaşılan:** Ülkeye göre seçilmiş görseller korunmalı. Açılıştaki "Türkiye" vurgusu, yabancı dillerde uluslararası referanslar ve ihracat ile değiştirilmeli.
- **Ayrışılan:** Inès "Türkiye'de üretim" bilgisinin tamamen kaldırılmasını istedi. Camille ve Luca ise bunun açıkça söylenmesini (kendi fabrikamız, İstanbul) ama referans olarak değil üretim bilgisi olarak verilmesini savundu. Karar: üretim yeri kalacak, "Türkiye'nin kurumları seçti" cümlesi yabancı dillerden çıkacak.

**Bulgular:** 03-maison-21 (Türkiye odaklı güven cümlesi), 03-maison-04 (birebir çeviri marka cümleleri, tekrar), 03-maison-26 (geri dönüşüm iddiası belirsiz)

**Departman kararı:** Konumlandırma doğru, ama yabancı dillerdeki ilk paragraf yerel alıcıya göre yeniden yazılmalı.

---

### 2. UX/UI tasarım

**Ekip:** Hélène (sanat yönetmeni), Marco (arayüz tasarımcısı), Sophie (tipografi)

**Toplantı tutanağı**
- **Sophie:** "Fransızca rulo ıslak havlu sayfasını açınca şaşırdım: açılış başlığının altından itibaren bütün metin eğik yazı. Kaynağa baktım: ölçü seçicide kapatılmamış bir `<em>` etiketi var. Seçici de bozuk görünüyor: 'cm25×30le plus demandé30×30 cm30×35 cm' diye tek satırda birleşmiş. Aynı hata WordPress'e gidecek teslim dosyasında da var."
- **Marco:** "Ana sayfadaki 'Pas besoin de logo' (baskısız) bölümünde iki satıra taşan ürün adları gri bir çizginin altında kalıyor. İtalyancada beş karttan üçü etkileniyor, Almanca ve İngilizcede sorun yok, çünkü adlar kısa."
- **Hélène:** "Görsel hikâye tarafında asıl eksik şu: ürün kartları, numune kutusu, baskı süreci, baskısız ürünler... hepsi beyaz ya da mavi paketlerin 3D çizimleri. Gerçek kullanım fotoğrafı sadece açılışta ve 'Pour qui l'oshibori ?' şeridinde var. Bir Fransız bistrosunda masadaki logolu paketi gösteren fotoğraf, on 3D paketten daha çok satar."
- **Marco:** "Ürün sayfasındaki 'Pour qui ?' kartlarında emoji simgeler var (🍽 🏨 ☕ 🏢), ama sitenin geri kalanında çizgi simgeler kullanılıyor."
- **Sophie:** "Otomatik heceleme bazı yerlerde kötü bölüyor: teknik tabloda 'Mandarine de Bo-drum' ve 'car-ton', İtalyanca yapışkan düğmede 'preven-tivo'. Bir yer adı ya da düğme yazısı hecelenmez."
- **Anlaşılan:** Eğik yazı ve kırpılan başlıklar ilk düzeltilecek işler. Emoji simgeler çizgi simgelerle değiştirilecek.
- **Ayrışılan:** Hélène fotoğraf çekiminin en öncelikli iş olmasını istedi. Marco önce hataların düzeltilmesini, fotoğrafın ikinci aşamaya kalmasını savundu. Karar: hata düzeltmesi önce, fotoğraf planı hemen ardından.

**Bulgular:** 03-maison-01, 03-maison-02, 03-maison-17, 03-maison-18, 03-maison-25

**Departman kararı:** Tasarım dili güçlü ve tutarlı, ama iki görünür kusur var. Gerçek kullanım fotoğrafları eksik.

---

### 3. Mobil deneyim

**Ekip:** Julien (mobil tasarım), Chiara (kullanılabilirlik testi)

**Toplantı tutanağı**
- **Chiara:** "Telefonda ilk ekran iyi: başlık, ülke görseli, WhatsApp, e-posta ve teklif düğmesi bir arada görünüyor."
- **Julien:** "Sıcak/soğuk bölümünde büyük '70–80 °C' yazısı telefonda ikiye bölünüyor: üst satırda '70–', alt satırda '80 °C'. Fransızcada da İtalyancada da aynı. Ürün sayfasındaki dar kutularda da benzer bölünmeler var."
- **Chiara:** "Aşağı kaydırınca altta 68 px yüksekliğinde sabit bir şerit (WhatsApp, teklif, e-posta) ve onun üstünde 48 px'lik 'yukarı çık' düğmesi beliriyor. Yukarı çık düğmesi ürün kartlarındaki 'Min. 1 palette · 1 000 par carton' yazısının üstüne biniyor."
- **Julien:** "İtalyanca sabit şeritteki 'Richiedete un preventivo con il vostro logo' iki satıra sığmıyor ve heceleniyor. Daha kısa bir yazı gerekiyor, örneğin 'Preventivo gratuito'."
- **Chiara:** "'Page produit →' bağlantıları 19 px yüksekliğinde. Başparmakla basmak zor. WCAG 2.2 en az 24 px öneriyor."
- **Anlaşılan:** Hepsi küçük düzeltmeler. Yatay kaydırma hiçbir sayfada yok.
- **Ayrışılan:** Yukarı çık düğmesinin kaldırılıp kaldırılmaması tartışıldı. Julien kaldırılsın dedi, Chiara uzun ana sayfada (14.000 px) gerekli olduğunu söyledi. Karar: kalsın ama sabit şeridin üstüne değil yanına, daha küçük yerleşsin.

**Bulgular:** 03-maison-03, 03-maison-19, 03-maison-20, 03-maison-18 (İtalyanca düğme)

**Departman kararı:** Telefon deneyimi iyi. Dört küçük düzeltme gerekiyor.

---

### 4. İçerik ve çok dilli metin

**Ekip:** Anne (Fransızca editör), Giulia (İtalyanca editör), Karim (Arapça okuma)

**Toplantı tutanağı**
- **Anne:** "Fransızca genel olarak doğal ve özenli. İki yer Türkçeden birebir çevrilmiş: 'Précieux même après usage' (anlamı yok; Fransız okuyucu 'değerli olan ne?' diye sorar) ve 'Des solutions saines et hygiéniques' (havlu için 'saine' denmez)."
- **Giulia:** "İtalyancada da aynı cümleler var: 'Preziosa anche dopo l'uso' ve 'Soluzioni sane e igieniche'. Bunların dışında İtalyanca çok iyi; 'Per bar e ristoranti' gibi yerelleştirmeler doğru yapılmış."
- **Anne:** "Bir tutarsızlık buldum. Ana sayfa özel kokunun 'tüm ürünler için 2 paletten başlayarak' yapıldığını söylüyor. Oshibori sayfası ise 'oshibori için 1 paletten itibaren' diyor. Bütün dillerde böyle (de, en, fr, it). Kasıtlı bir istisna olabilir, ama ana sayfada belirtilmediği için müşteri çelişki olarak görür."
- **Anne:** "Fransızca bir blog yazısında bağlantı yanlış kelimeye konmuş: 'restaurants de fruits de **mer**' cümlesinde yalnız 'mer' kelimesi ürünler bölümüne bağlantı."
- **Karim:** "Arapça ana sayfanın üst satırında 'Oshibori' Latin harfleriyle yazılmış. Meta açıklamada ve SEO başlık dosyasında ise 'الأوشيبوري' kullanılıyor. Tek biçim seçilmeli."
- **Anlaşılan:** Birebir çeviri iki cümle 10 dilde birlikte düzeltilmeli. Koku paleti bilgisi ana sayfada netleştirilmeli.
- **Ayrışılan:** "Fleur de Flambeau" adı tartışıldı. Anne, Fransızcada bu ağaca 'flamboyant' dendiğini, 'Flambeau'nun ise 'meşale' anlamına geldiğini söyledi. Giulia bunun bir koku markası adı olduğunu, çevrilmemesi gerektiğini savundu. Karar: hata sayılmayacak, sadece öneri olarak not edildi.

**Bulgular:** 03-maison-04, 03-maison-05, 03-maison-16 (bağlantı yanlış kelimede; yayın tarihi ile birlikte), 03-maison-24

**Departman kararı:** Çeviri kalitesi yüksek. Düzeltilecek birkaç marka cümlesi ve bir tutarsızlık var.

---

### 5. SEO

**Ekip:** Thomas (teknik SEO), Elena (İtalya arama pazarı), Paul (içerik stratejisi)

**Toplantı tutanağı**
- **Thomas:** "Önizlemede bütün Fransızca sayfaların sekme başlığı aynı: 'Lingettes rafraîchissantes personnalisées avec logo'. İtalyanca sayfaların hepsinde İngilizce başlık var: 'Custom Printed Wet Wipes & Refreshing Towels'. Teslim dosyalarında doğru başlıklar var, yani bu sadece önizlemeye özgü. Ama ürün ve blog sayfalarının başlıklarının WordPress'te elle girilmesi gerekiyor: 6 ürün ve 22 blog sayfası, 11 dil, yaklaşık 300 kayıt. Başlık kodundaki yedek sistem yalnız ana sayfaları kapsıyor."
- **Paul:** "Fransızca ana sayfa başlığı 'Lingettes rafraîchissantes' diyor. Sayfa metninde ise bu ifade sadece 1 kez geçiyor; 'serviette(s) humide(s)' 20 kez geçiyor, ana başlık da 'Serviettes humides en rouleau personnalisées'. Google başlıkla metnin aynı şeyi söylemesini ister."
- **Elena:** "İtalyancada bu uyum iyi: 'salviette rinfrescanti' başlıkta da var, metinde de 9+11 kez geçiyor."
- **Paul:** "22 blog yazısının hepsi aynı gün yayınlanmış görünüyor (datePublished 2026-12-06). Blog listesinde 21 yazı için 13 görsel var, bazıları 3 kez tekrarlanıyor."
- **Thomas:** "Hreflang ve canonical WPML ile Yoast'a bırakılmış, talimatı doğru yazılmış. Önizlemede ürün sayfalarındaki dil seçici diğer dilin ana sayfasına gidiyor; WordPress'te WPML eşleştirmesi yapılırsa bu sorun ortadan kalkar."
- **Anlaşılan:** Fransızca ana başlık ile sayfa metni uyumlu hale getirilmeli. Ürün ve blog sayfası başlıkları için de yedek sistem kurulmalı.
- **Ayrışılan:** Paul, blog tarihlerinin geriye doğru dağıtılmasını önerdi. Thomas buna karşı çıktı: tarih gerçek olmalı, bunun yerine her ay 2-3 yeni yazı yayınlanmalı. Karar: Thomas'ın önerisi.

**Bulgular:** 03-maison-06, 03-maison-07, 03-maison-15, 03-maison-16, 03-maison-23

**Departman kararı:** Teknik temel sağlam. Risk, kurulum sırasında elle girilecek başlıkların eksik kalması.

---

### 6. Performans ve teknik altyapı

**Ekip:** Nicolas (ön yüz mühendisi), Sara (performans)

**Toplantı tutanağı**
- **Sara:** "Ölçümler iyi: Fransızca ana sayfa telefonda 46 istek ve 975 KB. En büyük görsel 0,44 saniyede çıkıyor, hiç kayma yok. Ürün sayfası 349 KB, blog 188 KB."
- **Nicolas:** "Ama ana sayfada 63 görselin sadece 5'inde boyuta göre seçim (srcset) var. Ürün kartı görselleri 800 px genişliğinde iniyor, ekranda 156-193 px gösteriliyor. Ana sayfada 23 ayrı stil bloğu var, toplam 100 KB satır içi CSS."
- **Nicolas:** "Kapatılmamış `<em>` etiketi bir kod kalitesi hatası; tarayıcı sayfanın geri kalanını onun içine alıyor. Fransızca rulo sayfası dışındaki bütün fr/it sayfalarında açılan ve kapanan etiket sayıları eşit."
- **Sara:** "Konsolda hata yok. Atölyede sadece önizlemede sunucu olmadığı için /api/lead-capabilities 404 dönüyor; bu beklenen bir durum."
- **Anlaşılan:** Hız sorunu yok. Görsel boyutlandırma ve CSS sadeleştirme ileride yapılabilir.
- **Ayrışılan:** Yok.

**Bulgular:** 03-maison-01 (kod hatası), 03-maison-22

**Departman kararı:** Teknik açıdan iyi durumda. Bir kod hatası ve küçük iyileştirmeler var.

---

### 7. Erişilebilirlik

**Ekip:** Claire (WCAG uzmanı), Ahmed (ekran okuyucu ve sağdan sola)

**Toplantı tutanağı**
- **Claire:** "axe taramasında ana sayfada 8 kontrast hatası çıktı. Pantone 'yılın rengi' kartlarındaki yıl yazıları #8a949e renginde ve beyaz zeminde kontrast 3,08:1; olması gereken en az 4,5:1."
- **Claire:** "Açılıştaki sekmelerde ('Dans les cafés et restaurants', 'Dans les institutions publiques') seçili olmayan yazılar %42 saydam beyaz ve mavi zeminde. Kontrast yaklaşık 2,5:1. axe bunu yakalamadı çünkü zemin geçişli renk, ama elle ölçtük."
- **Ahmed:** "Klavyeyle gezinti çalışıyor; sekmeler gerçek düğme ve odak çizgisi görünüyor. Görsellerin hepsinde alt metin var, dekoratif olanlar boş bırakılmış (8 tane). Arapçada yön doğru."
- **Claire:** "Form etiketleri doğru bağlanmış. Robotlara karşı gizli alan ekran okuyucudan da gizlenmiş."
- **Anlaşılan:** Sekme kontrastı ve yıl yazıları düzeltilecek. Dokunma alanı konusu mobil departmanında yazıldı.
- **Ayrışılan:** Yok.

**Bulgular:** 03-maison-11, 03-maison-12, 03-maison-20

**Departman kararı:** Erişilebilirlik ortalamanın üstünde. İki kontrast düzeltmesi gerekiyor.

---

### 8. Dönüşüm ve analitik

**Ekip:** Mathieu (dönüşüm optimizasyonu), Valentina (analitik)

**Toplantı tutanağı**
- **Mathieu:** "Yol net: teklif, numune, WhatsApp, e-posta. Her ürün kartında 'Demander un devis pour ce produit' düğmesi var. Numune adımları (1-2-3) ve 'frais de port à la charge du client' bilgisi açıkça yazılmış."
- **Valentina:** "Olay takibi zengin. Numune düğmeleri ana sayfadaki #ucretsiz-numune bölümüne gidiyor ve orada hl_numune olarak sayılıyor."
- **Mathieu:** "Yabancı alıcı için eksik bir güven bilgisi var: hangi dilde ve hangi saatlerde cevap verildiği hiçbir yerde yazmıyor. Numara +90 ile başlıyor. Fransız bir alıcı 'Fransızca yazabilir miyim?' diye düşünür. Telefon alanında da ülke koduyla örnek (+33 6 …) yok."
- **Valentina:** "Tasarım atölyesindeki 'Revenir à HijyenLab' bağlantısı, ziyaretçi atölyeye doğrudan geldiyse (paylaşılan bağlantı, reklam) Türkçe ana sayfaya götürüyor. Fransızca kullanıcı oradan Türkçe sayfaya düşer."
- **Anlaşılan:** Cevap dili ve saatleri iletişim kartına eklenmeli. Atölyeden dönüş bağlantısı dile göre çalışmalı.
- **Ayrışılan:** Mathieu forma ülke seçimi eklenmesini önerdi. Valentina formun bilinçli olarak sade tutulduğunu hatırlattı. Karar: alan eklenmeyecek, sadece telefon alanına örnek yazı konacak.

**Bulgular:** 03-maison-14, 03-maison-21 (güven), 03-maison-27

**Departman kararı:** Dönüşüm yolu iyi kurulmuş. Yabancı alıcının güvenini artıracak iki küçük ekleme gerekiyor.

---

### 9. Sosyal medya ve paylaşım

**Ekip:** Léa (sosyal medya direktörü), Matteo (içerik üretimi)

**Toplantı tutanağı**
- **Léa:** "Paylaşım görselinden yalnız iki dil var: Türkçe ve İngilizce. Talimatta yabancı dillerin hepsine İngilizce görsel ('Custom printed wet towels & Oshibori') konması yazıyor. Fransız bir otelci bağlantıyı WhatsApp'ta paylaştığında İngilizce kart görür."
- **Matteo:** "Ürün ve blog sayfalarına özel paylaşım görseli için talimat yok; Yoast kendisi bir görsel seçer, sonuç belirsiz olur. Önizleme sayfalarında da Open Graph etiketi yok, yani önizleme bağlantısı paylaşıldığında kart çıkmıyor."
- **Léa:** "B2B satış yapan bir üreticinin LinkedIn sayfası olmaması büyük eksik. Sitede ve yapılandırılmış veride (sameAs) yalnız Instagram ve X var. Otel satın alma müdürleri LinkedIn'de."
- **Matteo:** "Blog yazılarında paylaşma düğmesi yok (WhatsApp veya LinkedIn). Oshibori yazısı gibi içerikler paylaşılmaya çok uygun."
- **Anlaşılan:** Önce 11 dilde paylaşım görseli hazırlanmalı, ardından LinkedIn sayfası açılmalı.
- **Ayrışılan:** Matteo her blog yazısı için ayrı görsel istedi, Léa önce dil başına bir şablonun yeterli olduğunu söyledi. Karar: dil başına ana görsel + ürün sayfaları için 6 görsel; blog için sonraki aşama.

**Bulgular:** 03-maison-08, 03-maison-09, 03-maison-10

**Departman kararı:** Sosyal paylaşım sitenin en zayıf alanı.

---

## Firma yönetimi birleşik değerlendirmesi

Yönetim kurulu (Camille, Thomas, Hélène) dokuz departman raporunu birleştirdi. Ortak görüş şu: site içerik ve altyapı olarak hazır, ama bir lüks marka ajansının gözüyle bakınca "son cila" eksik. Fransızca rulo sayfasındaki eğik yazı ve İtalyanca/Fransızca baskısız bölümdeki kırpılan başlıklar, ziyaretçinin "özensiz" demesine yol açabilecek tek görünür kusurlar ve ikisi de birkaç dakikada düzeltilebilir. Orta vadede en büyük kazanç gerçek kullanım fotoğrafları ve yerel paylaşım görselleri olacak.

---

## Bulgular (ayrıntılı)

| No | Departman | Başlık | Önem |
|---|---|---|---|
| 01 | UX/UI + Teknik | Fransızca rulo sayfası baştan sona eğik ve ölçü seçici bozuk | yüksek |
| 02 | UX/UI | Baskısız ürünler bölümünde ürün adları çizginin altında kalıyor (fr, it) | yüksek |
| 03 | Mobil | "70–80 °C" telefonda ikiye bölünüyor | orta |
| 04 | İçerik/Strateji | Birebir çeviri marka cümleleri ve "grands hôtels" tekrarı | orta |
| 05 | İçerik | Özel koku: ana sayfada 2 palet, oshibori sayfasında 1 palet | orta |
| 06 | SEO | Fransızca ana başlıktaki anahtar ifade metinde neredeyse hiç geçmiyor | orta |
| 07 | SEO | Ürün ve blog başlıkları için yedek sistem yok (yaklaşık 300 elle kayıt) | orta |
| 08 | Sosyal | Yabancı dillerin hepsinde İngilizce paylaşım görseli | orta |
| 09 | Sosyal | LinkedIn yok | orta |
| 10 | Sosyal | Blog yazılarında paylaşma düğmesi yok | düşük |
| 11 | Erişilebilirlik | Açılış sekmelerinde düşük kontrast | orta |
| 12 | Erişilebilirlik | Pantone yıl yazılarında düşük kontrast | düşük |
| 13 | UX/UI | Tasarım atölyesinin görsel kimliği siteden farklı | orta |
| 14 | Dönüşüm | Atölyeden dönüş bağlantısı Türkçe ana sayfaya gidiyor | orta |
| 15 | SEO/UX | Blog listesinde görseller 3 kez tekrarlanıyor | düşük |
| 16 | SEO/İçerik | 22 yazı aynı tarihte; bir yazıda bağlantı yanlış kelimede | düşük |
| 17 | UX/UI | Ürün sayfalarında emoji simgeler | düşük |
| 18 | UX/UI + Mobil | Otomatik heceleme düğmeleri ve yer adlarını bölüyor | düşük |
| 19 | Mobil | "Yukarı çık" düğmesi metnin üstüne biniyor | düşük |
| 20 | Mobil/Erişilebilirlik | "Page produit →" bağlantıları küçük (19 px) | düşük |
| 21 | Strateji/Dönüşüm | Yabancı dillerde güven cümlesi Türkiye'ye dayanıyor; cevap dili ve saati yok | orta |
| 22 | Performans | Görseller gösterildiğinden 4 kat büyük; 100 KB satır içi CSS | düşük |
| 23 | SEO | Önizlemede başlıklar ve dil seçici teslimden farklı | düşük |
| 24 | İçerik | Arapçada "Oshibori" yazımı tutarsız | düşük |
| 25 | UX/UI (marka) | Gerçek kullanım fotoğrafı az; 3D paket çizimleri baskın | orta |
| 26 | Strateji | "Geri dönüştürülebilir" iddiası açıklamasız | düşük |
| 27 | Dönüşüm | Telefon alanında uluslararası örnek yok | düşük |

### 03-maison-01 · Fransızca rulo sayfası baştan sona eğik, ölçü seçici bozuk (yüksek)
- **Yer:** sayfa/fr/serviettes-humides-rouleau/ (masaüstü ve telefon). Teslim dosyası `yeni-sayfalar/fr/hijyenlab-rulo-fr.html`, 11. satır.
- **Kanıt:** Kodda `<div class="olcu"><span>25×25<em> cm25×30le plus demandé30×30 cm30×35 <em>cm</em></span></div>` yazıyor; açılan bir `<em>` etiketi kapatılmamış. Sayfadaki 308 öğenin 238'i eğik yazıyla görünüyor. Ölçü kutusunda tek satırda "cm25×30le plus demandé30×30 cm30×35 cm" yazıyor. İtalyanca ve İngilizce karşılıklarında dört ayrı kutu doğru çalışıyor. Ekran görüntüleri: `kirpik-fr-rulo-boyut-secici-italik-d.png`, `sayfa_fr_serviettes-humides-rouleau-d-tam.png`.
- **Öneri:** İtalyanca dosyadaki gibi yazılmalı: `<span>25×25<em>cm</em></span><span class="on">25×30<em>le plus demandé</em></span><span>30×30<em>cm</em></span><span>30×35<em>cm</em></span>`. Hem teslim dosyasında hem önizlemede düzeltilmeli.

### 03-maison-02 · Baskısız ürünlerde ad kırpılıyor (yüksek)
- **Yer:** Ana sayfa fr ve it, "Pas besoin de logo / Non vi serve il logo" bölümü, masaüstü 1280 px ve telefon.
- **Kanıt:** "Serviette humide en rouleau" (fr, 2 kart) ve "Salvietta rinfrescante in rotolo / piegata" (it, 3 kart) iki satıra taşıyor; ilk satır görselin altındaki gri çizginin altında kalıyor. Ölçüm: başlığın üst kenarı (8915 px) görselin alt kenarına (8891 px) çok yakın ve yüksekliği 46 px; Almanca ve İngilizcede tek satır (23 px), orada sorun yok. Ekran görüntüleri: `kirpik-fr-baskisiz-baslik-d.png`, `kirpik-it-baskisiz-baslik-d.png`.
- **Öneri:** Başlık alanına üstten boşluk verilmeli ya da çizgi görselin içine alınmalı; iki satıra izin veren bir düzen kurulmalı. İsteğe bağlı olarak kartta kısa ad kullanılabilir ("En rouleau 25×30").

### 03-maison-03 · "70–80 °C" telefonda ikiye bölünüyor (orta)
- **Yer:** Ana sayfa fr ve it, telefon, "Une serviette, deux façons d'accueillir" bölümü.
- **Kanıt:** Üst satırda "70–", alt satırda "80 °C" görünüyor. Ekran görüntüleri: `kirpik-fr-mobil-70-80-kirik.png`, `kirpik-it-mobil-70-80.png`.
- **Öneri:** Sayının bölünmemesi sağlanmalı (`white-space:nowrap`). Telefonda sayı açıklama yazısının üstüne alınmalı ya da yazı biraz küçültülmeli.

### 03-maison-04 · Birebir çeviri marka cümleleri (orta)
- **Yer:** Ana sayfa fr ve it.
- **Kanıt:** fr "Précieux même après usage" / it "Preziosa anche dopo l'uso" (geri dönüşüm kutusunun başlığı); fr "Des solutions saines et hygiéniques." / it "Soluzioni sane e igieniche." (açılış). fr açılışta "grands hôtels" üç kez geçiyor: başlık, açıklama ve "Essayez la serviette humide des grands hôtels". Ekran görüntüsü: `ana-sayfa_fr-d-tam.png`.
- **Öneri:** Örneğin fr "Pensé jusqu'après usage" / "Un emballage plus responsable", it "Pensata anche per dopo l'uso". Açılış için fr "Hygiène irréprochable, image soignée.", it "Igiene impeccabile, immagine curata." Aynı düzeltme diğer dillerde de kontrol edilmeli.

### 03-maison-05 · Özel koku palet bilgisi çelişiyor (orta)
- **Yer:** Ana sayfa fr ("à partir de 2 palettes", "pour tous les produits") ve sayfa/fr/serviettes-oshibori ("Pour les oshibori … à partir d'1 palette"). it/oshibori, de/oshibori-tuecher ve en/oshibori-towels sayfalarında da "1 palet" yazıyor. Ekran görüntüsü: `sayfa_fr_serviettes-oshibori-d-tam.png`.
- **Öneri:** Oshibori istisnası kasıtlıysa ana sayfadaki kutuya eklenmeli: "dès 2 palettes (oshibori : dès 1 palette)". Kasıtlı değilse oshibori sayfaları 2 palete çekilmeli.

### 03-maison-06 · Fransızca başlık ile metin uyumsuz (orta)
- **Yer:** Fransızca ana sayfa; teslimde `hijyenlab-seo-basliklar.txt` dosyasındaki FR satırı.
- **Kanıt:** Başlık "Lingettes rafraîchissantes personnalisées avec logo | HijyenLab". Sayfa metninde "lingettes rafraîchissantes" 1 kez geçiyor; "serviette humide" 10, "serviettes humides" 10 kez geçiyor. Ana başlık (H1) "Serviettes humides en rouleau personnalisées".
- **Öneri:** Ya başlık "Serviettes humides et lingettes personnalisées avec logo | HijyenLab" yapılmalı ya da "lingette rafraîchissante" ifadesi açılış ve SSS metnine doğal biçimde 3-4 kez eklenmeli. İtalyancada bu uyum zaten iyi.

### 03-maison-07 · Ürün ve blog başlıkları için yedek sistem yok (orta)
- **Yer:** Teslim `hijyenlab-baslik-kodu.html` (yedek sistem sadece ana sayfaları kapsıyor: "Ana sayfalarda dile göre başlık ve açıklama (SEO eklentisi boşsa)"). `yeni-sayfalar/seo-basliklar-ve-adresler.txt` ve `blog-diller/*/seo-basliklar-ve-adresler.txt` dosyaları elle girilecek.
- **Kanıt:** 6 ürün sayfası + 22 blog sayfası (liste dahil), 11 dil; yaklaşık 300 başlık ve açıklama elle girilecek. Önizlemede bu sayfaların hepsi ana sayfa başlığını taşıyor (`<title>Lingettes rafraîchissantes…` sayfa/fr/serviettes-oshibori ve sayfa/fr/blog/ifra… içinde de var). Bu, eksik girilen bir sayfanın nasıl görüneceğini gösteriyor.
- **Öneri:** Başlık kodundaki yedek sistem adrese göre (ör. /fr/serviettes-oshibori/) ürün ve blog sayfalarını da kapsayacak şekilde genişletilmeli. Kurulumdan sonra her dil için kontrol listesi doldurulmalı.

### 03-maison-08 · Yabancı dillerde İngilizce paylaşım görseli (orta)
- **Yer:** Teslim `hijyenlab-paylasim-1200x630-en.jpg` ve `ELLE_KURULUM_TALIMATI.txt`, 83. satır ("Paylaşım görseli yabancı dillerde: hijyenlab-paylasim-1200x630-en.jpg").
- **Kanıt:** Sadece TR ve EN paylaşım görseli var. Görselin üzerinde "Custom printed wet towels & Oshibori / Free samples / Design in 2 hours" yazıyor. Önizleme sayfalarında hiç og: veya twitter: etiketi yok.
- **Öneri:** Aynı şablonla 11 dilde paylaşım görseli hazırlanmalı. İsterseniz ülke görseli (Paris, Venedik…) kullanılabilir; açılış görselindeki hikâye böylece paylaşıma da taşınır. Ürün sayfaları için de 6 görsel hazırlanmalı.

### 03-maison-09 · LinkedIn yok (orta)
- **Yer:** Ana sayfa iletişim ("Suivez-nous": @hijyenlab Instagram, X), alt bilgi simgeleri, başlık kodundaki sameAs `["https://www.instagram.com/hijyenlab/","https://x.com/hijyenlab"]`.
- **Kanıt:** Sitede LinkedIn bağlantısı geçmiyor. Ekran görüntüsü: `ana-sayfa_fr-d-tam.png` (iletişim ve alt bilgi).
- **Öneri:** Bir LinkedIn şirket sayfası açılıp sameAs listesine ve alt bilgiye eklenmeli. Otel ve restoran satın almacıları için en uygun kanal bu.

### 03-maison-10 · Blogda paylaşma düğmesi yok (düşük)
- **Yer:** fr/it blog yazıları (ör. sayfa/fr/blog/oshibori-definition).
- **Kanıt:** Yazılarda WhatsApp veya LinkedIn paylaşma bağlantısı yok (taramada wa.me sayısı 0). Ekran görüntüsü: `sayfa_fr_blog_oshibori-definition-d-tam.png`.
- **Öneri:** Yazı sonundaki mavi kutunun altına "Partager : WhatsApp · LinkedIn · Copier le lien" eklenmeli. Bunun için eklentiye gerek yok; düz bağlantı yeterli.

### 03-maison-11 · Açılış sekmelerinde düşük kontrast (orta)
- **Yer:** Ana sayfa fr ve it, açılış; seçili olmayan sekmeler ("Dans les cafés et restaurants", "Per bar e ristoranti" vb.).
- **Kanıt:** Yazı rengi `rgba(255,255,255,0.42)`, zemin mavi geçişli; kontrast yaklaşık 2,5:1 (gereken 4,5:1). Ekran görüntüsü: `ana-sayfa_fr-d-ilk.png`.
- **Öneri:** Saydamlık en az %75 olmalı. Seçili sekme alt çizgi ya da kalın yazıyla ayrılmalı.

### 03-maison-12 · Pantone yıl yazıları soluk (düşük)
- **Yer:** Ana sayfa fr, "Les couleurs de l'année sur votre emballage".
- **Kanıt:** axe sonucu: `.yr-c .yr-m > b`, renk #8a949e, beyaz zeminde 3,08:1; 8 öğe.
- **Öneri:** Renk #5b6570 ya da daha koyu bir tona çekilmeli.

### 03-maison-13 · Atölyenin görsel kimliği farklı (orta)
- **Yer:** cok-dil/?lang=fr (masaüstü ve telefon).
- **Kanıt:** Atölyede yazı tipi Arial (sitede Blinker), başlık rengi rgb(16,45,78) lacivert (sitede rgb(22,56,196) kobalt). Logo da gri-mavi tonda. Ekran görüntüleri: `cok-dil_lang_fr-d-tam.png`, `cok-dil_lang_fr-m-ilk.png` (karşılaştırma için `ana-sayfa_fr-d-ilk.png`).
- **Öneri:** Atölyeyi geliştiren ekip yalnız yazı tipini (Blinker) ve ana rengi (kobalt) siteyle eşlerse ziyaretçi "başka bir siteye geçtim" hissine kapılmaz.

### 03-maison-14 · Atölyeden dönüş bağlantısı Türkçe sayfaya gidiyor (orta)
- **Yer:** cok-dil/site-return.js; üst şerit "← Revenir à HijyenLab".
- **Kanıt:** Kodda `var hedef = 'https://www.hijyenlab.com/#tasarim-atolyesi'` yazıyor. Ziyaretçi siteden gelmediyse (doğrudan bağlantı, reklam, paylaşım) bağlantı dil fark etmeksizin Türkçe ana sayfaya gidiyor. Test: ?lang=fr ile doğrudan açıldığında bağlantı https://www.hijyenlab.com/#tasarim-atolyesi oluyor.
- **Öneri:** Varsayılan hedef ?lang değerine göre seçilmeli (fr → /fr/#tasarim-atolyesi). Üst bilgideki www.hijyenlab.com bağlantısı için de aynısı yapılmalı.

### 03-maison-15 · Blog görselleri tekrarlanıyor (düşük)
- **Yer:** sayfa/fr/blog/ ve sayfa/it/blog/ listeleri.
- **Kanıt:** 21 kart için 13 görsel var; "sicak-havlu-rulo-islak-havlu.webp", "fr-logolu-rulo-islak-havlu-beyaz-renkli.webp" ve "fr-islak-mendil-paketi.webp" 3'er kez, iki görsel de 2'şer kez kullanılmış. İtalyancada da durum aynı. Ekran görüntüsü: `sayfa_fr_blog-d-tam.png`.
- **Öneri:** Her yazıya kendi kapak görseli verilmeli. Önce en çok okunacak 6-8 yazıdan başlanmalı.

### 03-maison-16 · Yayın tarihi ve yanlış bağlantı (düşük)
- **Yer:** fr ve it blog yazıları; sayfa/fr/blog/oshibori-definition.
- **Kanıt:** 21 Fransızca yazının hepsinde `"datePublished": "2026-12-06"`. Oshibori yazısında "restaurants de fruits de `<a …#product>mer</a>`": bağlantı sadece "mer" kelimesinde.
- **Öneri:** Bundan sonra yazılar ayda 2-3 tane olacak şekilde yayınlanmalı. Bağlantı "restaurants de fruits de mer" ifadesinin tamamına ya da "nos produits" gibi anlamlı bir yazıya konmalı.

### 03-maison-17 · Emoji simgeler (düşük)
- **Yer:** Fransızca ve İtalyanca ürün sayfaları, "Pour qui ? / Per chi?" kartları.
- **Kanıt:** 🍽 🏨 ☕ 🏢 emojileri kullanılıyor; "Pourquoi la serviette…" kartlarında ise çizgi simgeler var. Ekran görüntüsü: `sayfa_fr_serviettes-humides-rouleau-d-tam.png`.
- **Öneri:** Sitenin çizgi simge setinden simgeler kullanılmalı. Emojiler her telefonda farklı görünür.

### 03-maison-18 · Otomatik heceleme (düşük)
- **Yer:** fr rulo sayfasının teknik tablosu ("Mandarine de Bo-drum", "car-ton"), fr ürün sayfasının alt kutusu ("échan-tillons"), it telefonda sabit şerit ("preven-tivo").
- **Kanıt:** Ekran görüntüleri: `sayfa_fr_serviettes-humides-rouleau-d-tam.png`, `kaydirma-sayfa_it_scaldasalviette_m.png`.
- **Öneri:** Düğmelerde, başlıklarda ve tablolarda heceleme kapatılmalı (`hyphens:manual`). İtalyanca şerit yazısı kısaltılmalı, örneğin "Preventivo gratuito".

### 03-maison-19 · "Yukarı çık" düğmesi metni kapatıyor (düşük)
- **Yer:** Telefon, fr ana sayfa ve ürün sayfaları, kaydırınca.
- **Kanıt:** Altta sabit şerit (68 px) ve onun üstünde yukarı çık düğmesi (48 px) var; düğme ürün kartındaki "1 000 par carton" yazısının üstüne biniyor. Ekran görüntüsü: `kaydirma-ana-sayfa_fr_m.png`.
- **Öneri:** Düğme küçültülüp şeridin içine alınmalı ya da yalnız sayfanın alt yarısında gösterilmeli.

### 03-maison-20 · Küçük dokunma alanları (düşük)
- **Yer:** fr ana sayfa, telefon.
- **Kanıt:** 5 adet "Page produit →" bağlantısı 19 px yüksekliğinde; alt bilgide telefon, e-posta ve WhatsApp bağlantıları 18 px.
- **Öneri:** Bu bağlantılara dikey boşluk eklenerek en az 24 px (tercihen 44 px) yüksekliğe çıkarılmalı.

### 03-maison-21 · Yabancı alıcı için güven ve iletişim bilgisi (orta)
- **Yer:** Ana sayfa fr ve it, açılış ve iletişim bölümü.
- **Kanıt:** fr "choisi par les grands hôtels et institutions de Turquie", it "scelto dai principali hotel e dalle istituzioni più importanti della Turchia". İletişim kartlarında cevap dili ve çalışma saatleri yok; numara +90 542 … ile başlıyor.
- **Öneri:** Yabancı dillerde açılış cümlesi uluslararası referanslara dayanmalı ("choisi par des hôtels internationaux comme…"). WhatsApp kartına "Réponse en français / en anglais · lun.–sam. 9 h–18 h (heure de Paris +2)" gibi gerçek bilgi yazılmalı (yalnız doğruysa).

### 03-maison-22 · Görsel boyutları ve satır içi CSS (düşük)
- **Yer:** fr ana sayfa.
- **Kanıt:** 63 görselin 5'inde srcset var. "fr-logolu-katli-islak-havlu-20x25.webp" 800 px genişliğinde, ekranda 156 px gösteriliyor. 23 ayrı stil bloğu, toplam 100 KB satır içi CSS. Hız ölçümü buna rağmen iyi (LCP 0,44 sn, CLS 0).
- **Öneri:** Ürün kartı görselleri için 400 px'lik ikinci bir sürüm hazırlanmalı. İleride CSS tek dosyada toplanmalı.

### 03-maison-23 · Önizleme teslimden farklı (düşük)
- **Yer:** Önizlemede bütün it sayfaları ve fr ürün/blog sayfaları.
- **Kanıt:** it ana sayfanın başlığı "Custom Printed Wet Wipes & Refreshing Towels" ve açıklaması İngilizce. Ürün sayfalarındaki Product görsel adresi "https://www.hijyenlab.comhttps://ayyildizmail-sudo…" diye iki adres yan yana yazılmış (275 dosyada). Ürün sayfalarındaki dil seçici diğer dilin ürün sayfasına değil ana sayfasına gidiyor. Teslim dosyalarında başlık ve görsel adresi doğru.
- **Öneri:** Önizleme müşteriye ya da ekibe gösterilecekse teslimdeki başlıklar önizlemeye de taşınmalı. WordPress kurulumunda WPML sayfa eşleştirmesi mutlaka yapılmalı.

### 03-maison-24 · Arapçada "Oshibori" yazımı (düşük)
- **Yer:** ana-sayfa/ar, açılışın üst satırı.
- **Kanıt:** "مناشف ساخنة وباردة، مناديل مبللة، Oshibori" yazıyor; SEO açıklamasında "الأوشيبوري" kullanılıyor. Ekran görüntüsü: `ana-sayfa_ar-m-ilk.png`.
- **Öneri:** Arapça metinde tek biçim seçilmeli (önerimiz "أوشيبوري").

### 03-maison-25 · Gerçek kullanım fotoğrafı az (orta)
- **Yer:** fr/it ana sayfa ve ürün sayfaları.
- **Kanıt:** Ürün kartları, numune kutusu, baskı süreci ve baskısız bölümün tamamında 3D paket çizimleri kullanılıyor. Logolu paketin gerçek bir masada çekilmiş fotoğrafı açılış dışında yok. Ürün kartlarındaki paket görselleri kartın küçük bir kısmını kaplıyor. Ekran görüntüsü: `ana-sayfa_fr-d-tam.png`.
- **Öneri:** "À table" adlı küçük bir fotoğraf serisi çekilmeli: bistro masası, otel lobisi, havuz başı, sıcak havlunun buharı. Logolu paket müşterinin elinde gösterilmeli. Bu fotoğraflar hem ürün kartlarında hem paylaşım görsellerinde kullanılabilir.

### 03-maison-26 · Geri dönüşüm iddiası açıklamasız (düşük)
- **Yer:** Ana sayfa fr/it, sertifika bölümü.
- **Kanıt:** "Le sachet comme la serviette qu'il contient sont recyclables." / "Sia la confezione sia la salvietta al suo interno sono riciclabili."
- **Öneri:** Neyin, hangi koşulda geri dönüştürülebildiği tek cümleyle açıklanmalı (ör. "sachet OPP mono-matériau, recyclable dans la filière plastique"). Açıklanamıyorsa cümle yalnız paket için kurulmalı. Fransızcada dilbilgisi açısından da "Le sachet et la serviette … sont" daha doğru.

### 03-maison-27 · Telefon alanında uluslararası örnek yok (düşük)
- **Yer:** Ana sayfa fr/it formu.
- **Kanıt:** `<input type="tel" autocomplete="tel" required>`; yer tutucu yazı yok. Geri arama WhatsApp/telefonla yapılacağı için ülke kodu önemli. Ekran görüntüsü: `fr-m-form.png`.
- **Öneri:** Alan içine örnek yazı konmalı: fr "+33 6 12 34 56 78", it "+39 333 123 4567". Form sade kalır.

---

## Öncelik sırasına göre yapılacaklar

**Hemen (1 gün içinde)**
1. Fransızca rulo sayfasındaki ölçü kutusu düzeltilmeli (teslim + önizleme) — 01
2. Baskısız ürün kartlarında başlık kırpılması giderilmeli — 02
3. "70–80 °C" bölünmesi engellenmeli; düğme ve tablolarda heceleme kapatılmalı — 03, 18
4. Açılış sekmelerinin ve Pantone yıl yazılarının kontrastı artırılmalı — 11, 12
5. Ana sayfada özel koku palet bilgisi oshibori ile uyumlu hale getirilmeli — 05

**Kısa vadede (1-2 hafta)**
6. "Précieux même après usage / Soluzioni sane…" cümleleri 10 dilde yeniden yazılmalı; açılıştaki "Türkiye" güven cümlesi yabancı dillerde değiştirilmeli — 04, 21
7. Fransızca ana başlık ile metin uyumlu hale getirilmeli — 06
8. Başlık kodundaki yedek sistem ürün ve blog sayfalarını da kapsayacak şekilde genişletilmeli — 07
9. 11 dilde paylaşım görseli hazırlanmalı — 08
10. Atölyeden dönüş bağlantısı dile göre çalışmalı; atölyenin yazı tipi ve rengi siteyle eşlenmeli — 14, 13
11. İletişim kartına cevap dili ve saatleri, telefon alanına ülke kodlu örnek eklenmeli — 21, 27

**Orta vadede (1-2 ay)**
12. LinkedIn şirket sayfası açılmalı; bloglara paylaşma bağlantıları eklenmeli — 09, 10
13. "À table" fotoğraf serisi çekilmeli; ürün kartlarında ve blog kapaklarında kullanılmalı — 25, 15
14. Blog için aylık yayın takvimi oluşturulmalı; yanlış bağlantı düzeltilmeli — 16
15. Emoji simgeler değiştirilmeli; mobilde yukarı çık düğmesi yeniden yerleştirilmeli; dokunma alanları büyütülmeli — 17, 19, 20
16. Görsel boyutları küçültülmeli, CSS sadeleştirilmeli; Arapça yazım birliği sağlanmalı; geri dönüşüm cümlesi netleştirilmeli — 22, 24, 26
17. Önizleme teslimle eşlenmeli — 23
