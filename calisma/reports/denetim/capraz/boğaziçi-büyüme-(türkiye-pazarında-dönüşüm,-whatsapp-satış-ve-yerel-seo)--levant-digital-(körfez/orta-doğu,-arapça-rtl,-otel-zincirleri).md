# Çapraz denetim: Boğaziçi Büyüme, Levant Digital raporunu inceledi

**İnceleyen:** Boğaziçi Büyüme (Türkiye pazarında dönüşüm, WhatsApp satış ve yerel SEO)
**İncelenen:** Levant Digital (Körfez/Orta Doğu, Arapça RTL, otel zincirleri), `calisma/reports/denetim/07-levant/firma-raporu.md`
**Tarih:** 9 Aralık 2026

**Nasıl baktık:** Levant'ın 24 bulgusunun her birini sitede kendimiz kontrol ettik. Arapça ana sayfayı telefonda (390 px), tablette (820 px) ve masaüstünde (1280 px) açtık, Arapça ürün sayfalarına, Arapça bir blog yazısına ve Arapça Tasarım Atölyesi'ne baktık. Teslim paketindeki `sayfalar.json`, kurulum eklentisi, başlık kodu ve webmaster talimatını okuduk.

**Ekran görüntülerimiz:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/08-bogazici/capraz-levant/` (aşağıda yalnız dosya adı yazılı).

---

## Kısa özet

Levant iyi ve dürüst bir rapor yazmış. Bulguların çoğu gerçekten sitede var ve kanıtları doğru. En önemli iki tespitlerine tamamen katılıyoruz:

1. **Arapça ana sayfada ölçüler ve sıcaklık ters görünüyor** (ör. büyük başlıkta "70–80°C" yerine "–70 / 80°C"). Bu, eksi 70 derece gibi okunabiliyor. Ürün sayfalarında aynı ifadeler düzgün; yalnız ana sayfa sorunlu.
2. **İletişim formu gönderilince Google Analytics'te "önemli etkinlik" (dönüşüm) sayılmıyor.** Ana talep yolunuz raporlarda görünmez kalır.

Bazı bulgularda önemi abartılı bulduk (Arapça başlığın üslubu, LinkedIn, şemanın JavaScript'le eklenmesi, Atölye'nin görünümü). Atölye ayrı bir ekibin işi olduğu için oradaki maddeleri yalnız deneyim önerisi olarak tuttuk.

**Sayılar:** 24 bulgunun 13'üne katılıyoruz, 11'ine kısmen katılıyoruz, hiçbirine tamamen karşı çıkmıyoruz. Onların atladığı 2 bulgu ekledik.

---

## Bulgu bulgu kararlarımız

### 07-levant-01 · Arapça ana sayfada ölçü ve aralıklar ters görünüyor
**Karar: Katılıyorum · Önem: yüksek**
Telefonda kendimiz gördük: ürün kartında "المقاسات: 25×25 · **30×25** · 30×30 · 35×30 سم", rozet "30×25", mendil kartında "**12×7** سم · 18×16", katlı havluda "25×20" görünüyor (`ar-m-olcu-karti.png`). Sıcak-soğuk bölümündeki büyük başlık iki satıra bölünmüş, "–70" ve "80°C" diye okunuyor (`ar-m-sicaklik.png`). Aynı bölümdeki küçük başlık "جاهزة عند 70–80 درجة مئوية" ise düzgün. Arapça ürün sayfalarında ölçüler `<bdi dir="ltr">` içinde olduğu için doğru çıkıyor; ana sayfada bu yapılmamış (ana sayfada `bdi` yalnız Pantone kodlarında var). "30 ifadenin 30'u" sayısını tek tek saymadık ama gördüğümüz her ölçü ifadesi ters. Biz de kendi raporumuzda sıcaklık satırını yazmıştık; Levant sorunun bütün ana sayfaya yayıldığını doğru göstermiş.

### 07-levant-02 · Arapça ana sayfanın paylaşım görseli İngilizce
**Karar: Kısmen · Önem: orta**
Doğru: `sayfalar.json` içinde `/ar/` satırında `hijyenlab-paylasim-1200x630-en.jpg` var. Ama bu yalnız Arapçaya özel değil: **Türkçe ve İngilizce dışındaki 9 dilin hepsi** (de, fr, es, ru, ro, ar, el, bg, it) aynı İngilizce görseli kullanıyor. İngilizce görsel kötü bir yedek değil; görsel hiç olmamasından iyidir. Arapça için ayrı görsel mantıklı (alfabe tamamen farklı), ama önemi "yüksek" değil, "orta". Öneri: önce Arapça ve Rusça (farklı alfabeler), sonra diğer diller.

### 07-levant-03 · Satış dili Türkiye'ye dönük, Körfez kanıtı yok
**Karar: Kısmen · Önem: orta**
Kanıt doğru: Arapça giriş metni "…الذي تختاره أبرز الفنادق والمؤسسات في تركيا" ile bitiyor (`ar-tablet-820.png`), Arapça ana sayfada "الإمارات / السعودية / دبي" sıfır kez geçiyor; "قطر" ve "الكويت" birer kez geçiyor. Ancak "Türkiye'nin önde gelen otelleri" aslında güçlü bir üretici kanıtı; tamamen silinmemeli. Körfez referansı ve teslim süresi ancak gerçekte varsa eklenmeli; olmayan referans yazılmamalı. Bu yüzden önem "orta".

### 07-levant-04 · 308 ürün ve blog sayfasında paylaşım görseli tanımlı değil
**Karar: Kısmen · Önem: orta**
Doğruladık: `sayfalar.json` 319 sayfa, yalnız 11 ana sayfada `paylasim` dolu; kurulum eklentisi (`hijyenlab-kurulum.php`, satır 277–279) paylaşım görselini yalnız bu alan doluysa yazıyor. Ancak "görselsiz ya da rastgele" ifadesi biraz abartılı: Yoast, tanımlı görsel yoksa genelde sayfa içindeki ilk görseli kullanır; bu çoğu ürün sayfasında zaten ürün fotoğrafıdır. Yine de kontrolsüz bırakmamak gerekir. WhatsApp'ta paylaşılan ürün bağlantısının düzgün görünmesi satış için önemli; en azından 6 ürün sayfasına (×11 dil) kendi görselini atamak yeterli bir ilk adım.

### 07-levant-05 · Arapça blog tarih satırı karışık okunuyor
**Karar: Katılıyorum · Önem: orta**
Gördük: Arapça "Oshibori nedir" yazısında satır "فريق الإنتاج في 6 · HijyenLab" + alt satırda "ديسمبر 2026" diye çıkıyor; tarih ikiye bölünmüş ve "6" yazar adının yanına kaymış (`ar-blog-tarih.png`). Kaynakta tarih `<time>` içinde ama yazar adındaki Latin "HijyenLab" yönü bozuyor. Ortak şablon olduğu için 21 yazının hepsini etkiler.

### 07-levant-06 · H1 "اختيار أبرز الفنادق والمطاعم" doğal değil
**Karar: Kısmen · Önem: düşük**
H1 gerçekten böyle (`ar-m-ingilizce-tarayici.png`). "اختيار" isim olarak "seçimi" anlamında da okunabilir; dil bilgisi hatası değil, üslup tercihi. "الخيار الأول لأبرز الفنادق والمطاعم" daha akıcı olur, katılıyoruz; ama bu bir hata değil, cila. Önem "orta" değil "düşük".

### 07-levant-07 · Form olayı (hl_form) önemli etkinlik olarak işaretlenmiyor
**Karar: Katılıyorum · Önem: yüksek**
Doğruladık: `WEBMASTER_TALIMATI.txt` madde 4.4 yalnız "hl_numune ve hl_whatsapp" olaylarını önemli etkinlik yapıyor. Arapça ana sayfadaki form kodu gönderimde yalnız `hl_form` olayı gönderiyor, ardından WhatsApp'ı açıyor; `hl_whatsapp` gönderilmiyor. Yani formdan gelen talepler "dönüşüm" sayılmayacak. Biz bunu Levant'tan daha önemli buluyoruz: reklam yapılırsa Google, en değerli talepleri göremediği için reklamı yanlış kişilere gösterir. Talimata tek satır eklemek yeterli.

### 07-levant-08 · Körfez'in arama terimleri (فوطة / فوط معطرة) kullanılmıyor
**Karar: Kısmen · Önem: düşük**
Sayımı doğruladık: Arapça ana sayfada "فوطة" 0, "فوط" 0, "معطرة" 0. Ancak bu terimlerin Körfez'de ne kadar arandığına dair bir veri (arama hacmi) raporda yok. Eşanlamlıyı SSS'ye doğal biçimde eklemek zararsız ve faydalı olabilir; fakat kanıt sayıma dayalı, talebe dayalı değil. Bu yüzden "düşük".

### 07-levant-09 · Ürünün alkol içerip içermediği yazmıyor
**Karar: Katılıyorum · Önem: orta**
Doğruladık: Arapça ve İngilizce ana sayfa ile ürün sayfalarında "كحول / alcohol" geçmiyor; yalnız kolonya ve IFRA blog yazılarında var. Arapça ana sayfada kolonyalı seçenekten söz ediliyor. Körfez'deki otel ve restoran alıcısı için bu sık sorulan bir soru. Bilgi ancak doğruysa eklenmeli (standart ürünün içeriğini üretim tarafı teyit etmeli).

### 07-levant-10 · Oshibori iki farklı yazımla
**Karar: Kısmen · Önem: düşük**
Doğru: Arapça ana sayfada Latin "Oshibori" 14 kez, Arapça "أوشيبوري" 3 kez, "الأوشيبوري" 1 kez geçiyor; footer menüsünde Arapça harfle yazılmış (`ar-m-footer.png`). Ama SSS'de zaten "Oshibori (أوشيبوري)" kalıbı kullanılmış; yani Levant'ın önerdiği kural kısmen uygulanıyor. Menüde Arapça yazım, aramada da işe yarar. Tutarlılık için başlık ve menüde "Oshibori" kullanmak yeterli; önem "düşük".

### 07-levant-11 · Sitede LinkedIn yok
**Karar: Kısmen · Önem: düşük**
Doğru: sitede ve şemada yalnız Instagram ve X var. Ancak `ELLE_KURULUM_TALIMATI.txt` satır 124'te "LinkedIn şirket sayfası (açılınca)" yazıyor; yani bu planlanmış. Sayfa açılınca eklenmesi yeterli. Site hatası değil; "orta" değil "düşük".

### 07-levant-12 · Arapça küçük yazılar 10,5–11,5 px
**Karar: Katılıyorum · Önem: orta**
Ölçtük (390 px): "الأكثر طلبًا" rozeti 10,5 ve 11 px; sertifika kartlarındaki "إدارة الجودة", "ممارسات التصنيع الجيدة", "مطابق لأنظمة الاتحاد الأوروبي" vb. 11,5 px. Arapça harfler aynı puntoda daha küçük görünüyor; telefonda okunması zor.

### 07-levant-13 · Tasarım atölyesi görsel olarak kopuk ve ağır
**Karar: Kısmen · Önem: düşük**
Doğruladık: Atölyede yazı tipi `system-ui, … Tahoma, "Noto Sans Arabic", Arial` (ana sitedeki Blinker/Noto değil); logo gri-mavi tonda (`atolye-ar-m.png`). `bm12-blank.png` 1,36 MB. Atölye ayrı ekip tarafından geliştiriliyor; bu yüzden önem "düşük", yalnız atölye ekibine öneri olarak iletilmeli. Biz de kendi raporumuzda yazı tipi farkını yazmıştık.

### 07-levant-14 · Yukarı çık düğmesi sağda, öğelerin üstüne biniyor
**Karar: Kısmen · Önem: düşük**
Doğruladık: düğme `right:20px` ile sabit, telefonda x=328, 48×48 px. Bizim ekranımızda footer'daki üçüncü sosyal medya simgesini ve ürün kartındaki "صفحة المنتج" bağlantısını örtüyor (`ar-m-footer.png`, `ar-m-olcu-karti.png`). Levant'ın yazdığı "منديل مبلل" bağlantısı bizim görüntümüzde örtülmüyordu; kaydırma konumuna göre değişiyor. Sorun var ama düşük önemli.

### 07-levant-15 · Şirket unvanının noktası sola kaçıyor
**Karar: Katılıyorum · Önem: düşük**
Footer'da ".İKA Kurumsal Tedarik Hizmetleri Ltd. Şti" görünüyor (`ar-m-footer.png`); Atölye başlığında da aynı (`atolye-ar-m.png`).

### 07-levant-16 · Atölyedeki geri oku yanlış yönde
**Karar: Katılıyorum · Önem: düşük**
Atölye üst şeridi "العودة إلى HijyenLab ←" (`atolye-ar-m.png`). Sağdan sola okunan sayfada "←" ileri anlamına gelir; ana sayfada da "صفحة المنتج ←" ileri için kullanılıyor. Geri için "→" olmalı. Atölye ekibine iletilecek küçük iş.

### 07-levant-17 · Pantone yılları ve dipnotu düşük kontrastta
**Karar: Katılıyorum · Önem: düşük**
Kaynakta `.hl-yr .yr-m b` ve `.hl-yr .yr-not` 13 px, renk #8a949e. Bu renk beyaz zeminde yaklaşık 3:1 kontrast verir; okunabilirlik için en az 4,5:1 önerilir.

### 07-levant-18 · 'صفحة المنتج ←' bağlantısının dokunma alanı küçük
**Karar: Katılıyorum · Önem: düşük**
Ölçtük: kart bağlantıları 152×20 px (biri 336×20). Parmakla basmak için alçak.

### 07-levant-19 · Form uyarıları tarayıcı dilinde, aria-invalid yok
**Karar: Katılıyorum · Önem: düşük**
Form kodunda `setCustomValidity` ve `aria-invalid` yok; uyarıyı tarayıcı kendisi veriyor. Tarayıcısı İngilizce olan Arapça ziyaretçi İngilizce uyarı görür. Form çalışıyor; bu cila.

### 07-levant-20 · Tablette tekrar sipariş satırı üst etikete yapışık
**Karar: Katılıyorum · Önem: düşük**
820 px'te "هل سبق أن طلبتم منّا؟ إعادة الطلب ←" satırı hemen altındaki "مناشف ساخنة وباردة…" etiketine değiyor (`ar-tablet-820.png`).

### 07-levant-21 · 'View in English' şeridi telefonda hero'yu aşağı itiyor
**Karar: Katılıyorum · Önem: düşük**
İngilizce tarayıcıyla açınca Arapça sayfanın üstünde iki satırlık şerit çıkıyor (yaklaşık 85 px), altta da çerez paneli var; ilk ekranın üçte biri bunlarla doluyor (`ar-m-ingilizce-tarayici.png`). Biz de aynı sorunu Türkçe sayfada yazmıştık. Öneri: şerit çerez kararından sonra ve tek satır olarak çıksın.

### 07-levant-22 · Organization şeması her dilde Türkçe ve JavaScript ile ekleniyor
**Karar: Kısmen · Önem: düşük**
Doğru: `hijyenlab-baslik-kodu.html` içinde açıklama "İstanbul merkezli logolu rulo ıslak havlu…" her dilde aynı ve şema sayfaya script ile ekleniyor. Ancak Google JavaScript ile eklenen şemayı da okuyor; şirket bilgisi şemasının Türkçe olması sıralamayı ciddi etkilemez. Dile göre açıklama güzel olur ama önemi düşük.

### 07-levant-23 · Arapça ürün sayfasında Körfez'e teslim bilgisi yok
**Karar: Katılıyorum · Önem: düşük**
Arapça rulo sayfasında "كيف تطلبون؟" bölümünde teslimat yalnız "إلى جميع أنحاء تركيا وإلى كل دول العالم". Teslim şekilleri (EXW, FCA, FOB, CIF, DAP) yalnız ana sayfa SSS'sinde. Ürün sayfasına kısa bir satır eklemek yeterli.

### 07-levant-24 · Büyük görseller küçük gösteriliyor, blogda paylaşım düğmesi yok
**Karar: Kısmen · Önem: düşük**
Görsel tarafını doğruladık ama rakamlar bizim ölçümümüzde biraz farklı: Arapça Oshibori sayfasında `oshibori-tabak-yesil-cay.webp` 1024 px genişlikte, 350 px'te; `ar-logolu-oshibori-beyaz-renkli.webp` 900 px, 306 px'te gösteriliyor. Ancak Lighthouse ölçümlerimizde ürün sayfaları ve bloglar telefonda 98 puan aldı; yani gerçek bir hız sorunu yok. Bloglara paylaşım düğmesi fikri makul ama satışa etkisi küçük. Toplamda düşük öncelik.

---

## Levant'ın atladığı bulgular

### Ek-01 · Arapça ürün sayfalarındaki WhatsApp mesajı hangi ürün için yazıldığını söylemiyor
**Departman:** Dönüşüm ve WhatsApp satış · **Önem: orta**
**Yer:** `sayfa/ar/roll-wet-towels/`, `sayfa/ar/oshibori/`, `sayfa/ar/towel-warmer/`
**Kanıt:** Üç ürün sayfasındaki WhatsApp bağlantılarının hepsi aynı hazır mesajı açıyor: "مرحبًا، أودّ الحصول على بعض المعلومات." ("Merhaba, biraz bilgi almak istiyorum."). Isıtıcı sayfasında bile ürün adı yok. (Arapça "Oshibori nedir" blogunda ise mesaj ürünü söylüyor: "…حول جهاز تسخين المناشف BM41".) Satış ekibi Arapça bir mesaj aldığında hangi ürün için yazıldığını bilemiyor, ilk soruyu kendisi sormak zorunda kalıyor; dil farkı olunca bu konuşma daha kolay kopuyor.
**Öneri:** Her ürün sayfasında mesaja ürün adını ve ölçüyü ekleyin, ör. "مرحبًا، أودّ الحصول على عرض سعر لمناشف مبللة ملفوفة مطبوعة بشعاري." Aynı düzeltme diğer dillerde de yapılmalı (Türkçe için kendi raporumuzda yazdık).

### Ek-02 · Paylaşım görseli sorunu yalnız Arapçada değil, 9 dilde
**Departman:** Sosyal medya ve paylaşım · **Önem: düşük**
**Yer:** Teslim paketi `hijyenlab-kurulum.zip` → `veri/sayfalar.json`
**Kanıt:** `/de/`, `/fr/`, `/es/`, `/ru/`, `/ro/`, `/ar/`, `/el/`, `/bg/`, `/it/` ana sayfalarının hepsinde `paylasim` = `hijyenlab-paylasim-1200x630-en.jpg`. Levant yalnız Arapçayı yazmış.
**Öneri:** Önce farklı alfabeli diller (Arapça, Rusça, Bulgarca, Yunanca) için kendi dilinde 1200×630 görsel hazırlayın; Latin alfabeli diller İngilizce görselle bir süre idare edebilir.

---

## Sonuç

Levant'ın raporu Arapça tarafta güvenilir. Hemen yapılması gereken iki iş: **Arapça ana sayfadaki ölçü ve sıcaklık ifadelerini düzeltmek** (01) ve **form gönderimini Analytics'te dönüşüm saymak** (07). Ardından WhatsApp mesajına ürün adını eklemek (Ek-01), blog tarih satırı (05), küçük Arapça yazılar (12) ve alkol bilgisi (09) gelir. Geri kalanlar küçük cila işleridir.
