# Levant Digital · HijyenLab sitesi denetim raporu

**Firma:** Levant Digital. Körfez ve Orta Doğu pazarına, Arapça (sağdan sola, RTL) tasarıma ve otel zincirlerine site yapan ajans.
**Odak diller:** Arapça (ar) ve İngilizce (en). Karşılaştırma için Türkçe ve Almanca ana sayfalara da baktık.
**Tarih:** 9 Aralık 2026
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/07-levant/` (aşağıda yalnız dosya adı yazılıdır, hepsi bu klasördedir)

## Genel puan: 7,6 / 10

Site, Arapçası düzgün yapılmış çok dilli B2B sitelerinin üst sırasında yer alıyor. Arapça metin doğal, saygılı çoğul hitap ("أنتم") baştan sona tutarlı. Ürün sayfaları ve blog yazılarında ölçüler sağdan sola düzende bile doğru görünüyor. Hız ve mobil yerleşim iyi. Puanı düşüren en büyük sorun şu: **Arapça ana sayfada 30 ölçü ve aralık ifadesinin tamamı ters görünüyor** (25×30 yerine "30×25", 70–80°C yerine "80°C–70"). Bunun dışında Arapça sayfanın paylaşım görseli İngilizce, satış dili Körfez yerine Türkiye'ye dönük ve LinkedIn hiç yok. Bunlar düzeltilirse puan 8,5'in üstüne çıkar.

## Güçlü yönler

1. **Arapça metin kalitesi yüksek.** Çeviri kokusu az, terimler tutarlı (منشفة مبللة ملفوفة، منديل مبلل، جهاز التسخين), hitap baştan sona saygılı çoğul. Ürün, blog ve SSS metinleri aynı sesle yazılmış.
2. **Ürün ve blog sayfalarında RTL ölçüleri kusursuz.** Ürün sayfası ve blog şablonlarında ölçüler `<bdi dir="ltr">` ile korunmuş. Arapça 6 ürün sayfasını ve 22 blog sayfasını tek tek ölçtük: 300'ü aşkın ölçü ve aralık ifadesinin hiçbiri ters değil.
3. **Paket görselleri Arapçaya uyarlanmış.** Ürün sayfalarındaki ambalajlarda Arapça "منشفة مبللة" yazıyor (ar-roll-m.png). Körfez'de bunu yapan Türk üretici çok az.
4. **Yön ve dil işaretleri doğru.** Tüm Arapça sayfalarda `lang="ar" dir="rtl"` var, Noto Sans Arabic yükleniyor. Masaüstünde menü, kartlar ve SSS sağdan sola düzgün diziliyor.
5. **Hız ve sabitlik iyi.** Arapça ana sayfa: 49 istek, 1,2 MB, en büyük görselin ekrana gelme süresi (LCP) yerelde yaklaşık 0,2 sn, sayfa kayması (CLS) 0. Ürün sayfası 470 KB, blog yazısı 367 KB. Konsolda hata yok, kırık görsel yok.
6. **Mobilde yatay kaydırma yok.** 390 px ve 820 px'te bütün sayfalar ekrana sığıyor.
7. **Form ve WhatsApp yolculuğu çalışıyor.** Arapça formu doldurduk; WhatsApp şu Arapça mesajla açıldı: "مرحبًا، هل يمكنكم الاتصال بي؟ الاسم الكامل: … الهاتف: …". Bu sırada `hl_form` olayı da gönderildi.
8. **Güven öğeleri güçlü.** ISO 9001/14001/22000/45001, GMP, IFRA ve MSDS rozetleri, uluslararası otel markalarının paketleri, SSS'de EXW/FCA/FOB/CIF/DAP teslim şekilleri, "tasarım 2 saat içinde, ücretsiz" sözü.
9. **Yapılandırılmış veri dil bazında hazır.** Ürün ve blog sayfalarında `FAQPage` ve `BlogPosting` şemaları `inLanguage: "ar"` ile Arapça yazılmış.

---

## Departman çalışmaları

Her departman sayfalara kendisi baktı. İncelenen sayfalar: ana sayfa (ar, en, tr, de), ürün sayfaları (ar: rulo, Oshibori, BM41 ısıtıcı, sıcak-soğuk servis, ıslak mendil; en: rulo), blog (ar: blog ana sayfası, "Oshibori nedir", "otel ve restoran için seçim", "uçak ve yatta sıcak havlu"; ve 22 Arapça yazının hepsinde otomatik ölçüm; en: teklif kontrol listesi), iletişim formu, tasarım atölyesi (`cok-dil/?lang=ar`). Ekran boyutları: telefon 390 px, tablet 820 px, masaüstü 1280 px. Teslim tarafında `HijyenLab_Webmaster_Paketi.zip` içindeki eklenti verisine bakıldı (`sayfalar.json`, `hijyenlab-baslik-kodu.html`).

### 1. Strateji ve marka konumlandırma

**Toplantı tutanağı**
- *Körfez pazar direktörü:* Arapça hero metni "حلول صحية ونظيفة… الذي تختاره أبرز الفنادق والمؤسسات في تركيا" diye bitiyor. Dubai'deki ya da Riyad'daki bir satın alma müdürü bunu "Türkiye'nin oteli için iyi bir tedarikçi" diye okur. İngilizcede de durum aynı: "chosen by Türkiye's leading hotels and institutions".
- *Marka stratejisti:* İhracat haritasında Katar, Kuveyt, Irak, Mısır ve İran var. BAE, Suudi Arabistan, Umman ve Bahreyn yok. Bu ülkelere satış yapılıyorsa haritaya eklenmeli. Yapılmıyorsa da "GCC'ye teslim süresi" gibi somut bir söz gerekiyor.
- *Otel zincirleri danışmanı:* Sheraton, Hilton, Mövenpick ve Swissôtel paketleri Körfez'de çok güçlü bir kanıt, çünkü bu zincirler orada da var. Bu güç "Türkiye'de" kelimesiyle küçültülmemeli.
- *Ürün uzmanı:* Körfez'de, özellikle Suudi Arabistan'da restoranlar ve oteller "alkolsüz" ifadesini arar. Sitede kolonyalı bir seçenek var ama standart ürünün alkol içerip içermediği hiçbir dilde yazmıyor.
- **Anlaşılan:** Kanıtlar güçlü ama Körfez okuyucusuna dönük çerçevelenmeli.
- **Ayrışma:** Pazar direktörü Arapça sayfanın hero cümlesinden "تركيا" kelimesinin tamamen çıkarılmasını istedi. Marka stratejisti ise "Türk üretimi" bilgisinin Körfez'de olumlu algılandığını, yalnız cümlenin "Türkiye'nin otelleri" yerine "Türkiye'de üretim, dünyaya ihracat" diye kurulmasını savundu. Karar ikinci görüş yönünde çıktı.

**Departman kararı:** Arapça ve İngilizce sayfalarda satış dili "Türkiye'nin tercihi" yerine "dünya zincirlerinin tercihi, Türkiye'de kendi fabrikamızda üretim" diye kurulmalı. Varsa Körfez referansları ve teslim süreleri eklenmeli. Standart ürün alkolsüzse bu açıkça yazılmalı.

### 2. UX/UI tasarım

**Toplantı tutanağı**
- *Kreatif direktör:* Masaüstünde Arapça ana sayfa ayna simetrisiyle doğru kurulmuş. Ürün kartları, koku kartları, sertifika satırı ve SSS sağdan sola düzgün diziliyor (parca-ar-home-scrolled-full-00.png ve -05.png). Renk sistemi (kobalt + buz mavisi) tutarlı.
- *RTL tasarım lideri:* Ürün kartında "الأكثر طلبًا" rozeti ve ölçü satırı "30×25" görünüyor. Ölçüm: ana sayfada 30 ölçü ifadesinin 30'u ters (bkz. İçerik departmanı). Bu bir tasarım değil yazım sorunu, ama göze ilk çarpan yer burası.
- *Arayüz tasarımcısı:* Tasarım atölyesi (`cok-dil/?lang=ar`) ana siteden farklı bir yazı tipi ve farklı bir logo rengi kullanıyor (gri-mavi logo, sistem yazı tipi; atolye-ar-d.png). Kullanıcı ana sayfadan atölyeye geçince başka bir siteye girmiş gibi hissediyor.
- *Kreatif direktör:* Tablette (820 px) hero'da "هل سبق أن طلبتم منّا؟ إعادة الطلب ←" satırı, üst etiketin ("مناشف ساخنة وباردة…") hemen üstüne yapışmış (tablet-ar-home.png).
- **Anlaşılan:** Ana görsel dil güçlü. Sorunlar RTL ayrıntılarında ve atölyeyle olan tutarsızlıkta.
- **Ayrışma:** Arayüz tasarımcısı atölyenin ana siteyle aynı yazı tipine geçirilmesini "yüksek" önem saydı. Kreatif direktör, atölyenin ayrı ekipte olduğunu ve kullanıcının akışı bozulmadan iş görebildiğini belirterek "orta" önerdi. Karar "orta" oldu.

**Departman kararı:** Ana sayfadaki ters ölçüler önce düzeltilmeli. Atölyenin yazı tipi ve logosu ana siteyle eşitlenmeli. Tabletteki hero aralığı açılmalı.

### 3. Mobil deneyim (telefon ve tablet)

**Toplantı tutanağı**
- *Mobil ürün yöneticisi:* 390 px'te Arapça ana sayfa, ürün sayfaları ve bloglarda yatay kaydırma yok. Ana sayfanın hero'sundaki kayan düğme satırı (المنتجات / اطلبوا عرض سعر / العينات…) bilerek kaydırılabilir yapılmış, sorun değil (parca-ar-home-m-scrolled-full-00.png).
- *Dokunma ve etkileşim uzmanı:* "صفحة المنتج ←" bağlantılarının yüksekliği 19 px, WCAG 2.2'nin önerdiği 24 px'in altında. Gizlilik onay kutusu 18×18 px.
- *RTL front-end uzmanı:* "Yukarı çık" düğmesi Arapça sayfada da sağ altta duruyor (x=328, 48×48 px). Sağdan sola düzende sağ taraf, satırların başladığı taraftır; düğme footer'daki "منديل مبلل" bağlantısının üstüne biniyor (form-ar-m-ekran.png).
- *Mobil ürün yöneticisi:* Telefonda Arapça form iki alan ve bir onay kutusundan oluşuyor; sade ve hızlı.
- **Anlaşılan:** Mobil yerleşim sağlam. Küçük dokunma hedefleri ve RTL'de yüzen düğmenin yeri düzeltilmeli.
- **Ayrışma:** Yok.

**Departman kararı:** Arapça sayfalarda "yukarı çık" düğmesi sola alınmalı. Kart içindeki "ürün sayfası" bağlantılarına en az 24 px dokunma alanı verilmeli.

### 4. İçerik ve çok dilli metin

**Toplantı tutanağı**
- *Arapça içerik lideri (anadili Arapça):* Ana sayfadaki ölçüler ters görünüyor. Ölçümle doğruladık: ana sayfada 30 ölçü ve aralık ifadesinin 30'u da ters. Örnekler: "المقاسات: 25×25 · 30×25 · 30×30 · 35×30 سم", ürün kartında "Oshibori 24.5×22.5", ıslak mendilde "12×7", büyük başlıkta "80°C–70" (z-ar-home-urun-karti-olcu.png, parca-ar-home-scrolled-full-01.png ve -05.png). Ürün sayfaları ve bloglar `<bdi>` kullandığı için doğru görünüyor. Yani aynı ürün ana sayfada "30×25", ürün sayfasında "25×30" yazıyor. Müşteri WhatsApp'ta "30×25" diye sipariş verirse yanlış ölçü konuşulur.
- *RTL front-end uzmanı:* Blog yazılarındaki tarih satırı da karışıyor. Kaynak metin "فريق الإنتاج في HijyenLab · 6 ديسمبر 2026". Ekranda Latin harfli "HijyenLab" ile "6" aynı soldan sağa bloğa düşüyor ve satır "…في 6 · HijyenLab ديسمبر 2026" diye okunuyor. Ölçüm: "في" x=738, "6" x=728, "HijyenLab" x=663, "ديسمبر" x=619 (z-ar-blog-tarih-satiri.png). Şablon ortak olduğu için 21 Arapça yazının hepsinde aynı.
- *Arapça içerik lideri:* Ana sayfa başlığı "اختيار أبرز الفنادق والمطاعم" dilbilgisi açısından tuhaf. "اختيار" seçme eylemi demek. Doğal olan "الخيار الأول لأبرز الفنادق والمطاعم" ya da "خيار كبرى الفنادق والمطاعم".
- *Terminoloji editörü:* Aynı sayfada iki yazım var. Başlık "لمن الأوشيبوري؟", footer menüsü "أوشيبوري" diyor; kartlar, SSS ve ürün adı ise "Oshibori" (ana sayfada 24 kez Latin harfle, 6 kez Arapça harfle). Ürün sayfaları ve bloglarda 172'ye 31. Bir yazım seçilmeli. Önerimiz: ilk geçişte "Oshibori (أوشيبوري)", sonra Latin harfle "Oshibori".
- *İngilizce editör:* İngilizce metin akıcı. "roll wet towel" Türkçeden gelen bir kalıp; uluslararası otelcilikte "rolled refreshing towel" ve "hot towel" daha yaygın. "refreshing towel" ifadesi ana sayfada yalnız 3 kez geçiyor. (Oshibori'nin küçük harfle yazılması bilinçli bir karar, hata saymadık.)
- *RTL front-end uzmanı:* Footer'daki şirket unvanının sonundaki nokta sola kaçıyor ve ".İKA Kurumsal Tedarik Hizmetleri Ltd. Şti" görünüyor (z-ar-home-footer-unvan.png). Atölyenin başlığında da aynı durum var (atolye-ar-m.png).
- **Anlaşılan:** Arapçanın kendisi iyi. Sorunlar sayıların ve Latin harfli kelimelerin sağdan sola düzende yerleşiminde toplanıyor.
- **Ayrışma:** Terminoloji editörü Latin harfli "Oshibori"nin Arapça sayfalarda tamamen "أوشيبوري" ile değiştirilmesini istedi. Arapça içerik lideri ise Körfez'deki otelcilerin markayı ve ürünü Latin harfle tanıdığını, tam değişikliğin aramalarda da fayda getirmeyeceğini söyledi. Karar: ilk geçişte ikisi birlikte, sonra Latin harf.

**Departman kararı:** Ana sayfadaki bütün ölçü ve sıcaklık ifadeleri, ürün sayfalarındaki gibi `<bdi dir="ltr">` içine alınmalı. Blog tarih satırında yazar ve tarih ayrı ayrı yalıtılmalı. Hero başlığı düzeltilmeli. Oshibori yazımı tek kurala bağlanmalı.

### 5. SEO

**Toplantı tutanağı**
- *SEO lideri:* Teslim paketinde 319 sayfanın her birine Yoast başlığı ve açıklaması tanımlı. 65 karakteri aşan başlık yok. hreflang x-default İngilizceye bağlanıyor. Teknik temel iyi.
- *Arapça anahtar kelime uzmanı:* Körfez'de günlük dilde küçük havluya "فوطة" denir. Restoranlarda "فوط/مناديل معطرة" ve "فوطة ساخنة" diye aranır. Arapça sayfaların hiçbirinde "فوطة" ya da "فوط" geçmiyor; "معطرة" (şeddesiz yazım) da yok. Site "منشفة مبللة ملفوفة" ifadesine (ana sayfada 12, diğer sayfalarda 48 kez) yaslanıyor. Bu ifade doğru ama aranan kelime değil.
- *Teknik SEO uzmanı:* Ana sayfa H1'i bütün dillerde sloganla başlıyor ("اختيار أبرز الفنادق والمطاعم / مناشف مبللة ملفوفة مطبوعة بشعاركم"). Anahtar kelime ikinci satırda kalıyor. Büyük bir sorun değil, ama ürün adı öne alınabilir.
- *Yapılandırılmış veri uzmanı:* Başlık kodundaki `Organization` şemasında açıklama ve ürün adları ("Logolu rulo ıslak havlu" vb.) yalnız Türkçe ve 11 dilde aynı. Şema JavaScript ile ekleniyor. Google bunu okur ama sayfa kaynağında doğrudan durması daha sağlam olur. `sameAs` alanında yalnız Instagram ve X var.
- *İçerik SEO uzmanı:* Blog yazarı "فريق الإنتاج في HijyenLab" diye yazılı; isimli bir uzman yok. Uzmanlık sinyali (E-E-A-T) için üretim müdürü ya da kalite sorumlusu adıyla kısa bir yazar kutusu eklenebilir.
- **Anlaşılan:** Teknik altyapı hazır. Kazanç, Körfez'in arama diline uyum sağlamaktan gelecek.
- **Ayrışma:** Teknik SEO uzmanı H1 sırasının değişmesini "orta" saydı. SEO lideri, H1'in anahtar kelimeyi zaten içerdiğini ve tasarımın buna göre kurulduğunu söyleyip "düşük" dedi. Karar "düşük".

**Departman kararı:** Arapça ürün sayfalarının açıklamalarına ve SSS'lerine "فوطة مبللة / فوط معطرة للمطاعم / فوطة ساخنة" eşanlamlıları doğal biçimde eklenmeli. Şemadaki açıklama dile göre verilmeli.

### 6. Performans ve teknik altyapı

**Toplantı tutanağı**
- *Performans mühendisi:* Ölçümler (yerel sunucu, telefon ekranı): Arapça ana sayfa 49 istek ve 1.202 KB, ürün sayfası 14 istek ve 470 KB, blog yazısı 8 istek ve 367 KB. LCP 0,2–0,4 sn, CLS 0. Konsol hatası ve kırık bağlantı yok.
- *Ön yüz geliştirici:* Blog yazısında 367 KB'ın 219 KB'ı yazı tipi. Noto Sans Arabic dosyası tek başına 162 KB. Webmaster talimatında "yazı tiplerini siteden yükleyin" önerisi zaten var; Arapça için bir alt küme (subset) almak ayrıca kazanç sağlar.
- *Görsel optimizasyon uzmanı:* Birkaç görsel ekranda gösterildiği boyutun 4 katından büyük. Oshibori sayfasında `oshibori-restoran.webp` 900 px genişliğinde ama 208 px'te gösteriliyor. BM41 sayfasında `ar-logolu-oshibori.webp` 1542 px, gösterildiği yer 359 px. Toplamda küçük bir kayıp.
- *Ön yüz geliştirici:* Tasarım atölyesi 150 istek ve 3,3 MB tutuyor. Bunun 1,3 MB'ı tek bir PNG (`assets/bm12-blank.png`), 1,7 MB'ı JavaScript. Statik önizlemede `/api/lead-capabilities` isteği 404 dönüyor; sunucusuz önizlemede bu beklenen bir durum.
- **Anlaşılan:** Ana site hızlı. Atölye ağır.
- **Ayrışma:** Yok.

**Departman kararı:** Atölyedeki büyük PNG WebP'ye çevrilmeli. Arapça yazı tipi alt kümeyle küçültülmeli. Büyük görsellere `srcset` ile küçük sürümler verilmeli.

### 7. Erişilebilirlik (WCAG 2.2, RTL dahil)

**Toplantı tutanağı**
- *Erişilebilirlik lideri:* Görsellerin hepsinde alt metin var. Ana sayfadaki 44 görselden 7'si bilerek boş alt metinli (süs görselleri), bu doğru kullanım. Form alanlarının hepsine etiket bağlı, `autocomplete` (name, tel) tanımlı.
- *Arapça tipografi uzmanı:* Arapça harfler aynı punto değerinde Latin harflerden küçük görünür. "الأكثر طلبًا" rozeti 10,5 px, sertifika alt yazıları ("ممارسات التصنيع الجيدة"، "مطابق لأنظمة الاتحاد الأوروبي") 11,5 px. Telefonda zor okunuyor. Arapça için en az 13–14 px öneriyoruz.
- *Kontrast denetçisi:* Pantone bölümündeki yıllar ve dipnot (#8a949e, beyaz zemin, 12–13 px) 3,08:1 kontrastta kalıyor; AA için 4,5:1 gerekir (parca-ar-home-scrolled-full-04.png).
- *Ekran okuyucu uzmanı:* Form boş gönderilince tarayıcının kendi uyarısı çıkıyor ("Please fill out this field"). Bu uyarı tarayıcı diline bağlı, Körfez'de İngilizce tarayıcı yaygın olduğu için Arapça sayfada İngilizce uyarı görülüyor. Alanlarda `aria-invalid` ve açıklama bağlantısı yok (form-ar-m-hata.png).
- *RTL front-end uzmanı:* Ana sayfadaki ters ölçüler ekran okuyucuyu etkilemez (okuma sırası doğru), ama gözle okuyanı yanıltır.
- **Anlaşılan:** Temel erişilebilirlik iyi. Arapça punto ve birkaç kontrast noktası düzeltilmeli.
- **Ayrışma:** Ekran okuyucu uzmanı Arapça hata mesajlarını "orta" saydı. Erişilebilirlik lideri, formun yalnız iki alandan oluştuğunu söyleyip "düşük" dedi. Karar "düşük".

**Departman kararı:** Arapça sayfalarda 12 px altındaki yazılar büyütülmeli, gri dipnot rengi koyulaştırılmalı, form uyarıları sayfanın dilinde verilmeli.

### 8. Dönüşüm ve analitik

**Toplantı tutanağı**
- *Dönüşüm stratejisti:* Arapça yolculuk sorunsuz: hero'da WhatsApp ve e-posta, "احصلوا على عرض سعر بشعاركم" düğmesi, ücretsiz numune bölümü, iki alanlı form ve formdan sonra hazır Arapça WhatsApp mesajı. Numune WhatsApp mesajı "الشركة: | الدولة:" alanlarıyla geliyor; Körfez alıcısı için iyi bir hazırlık.
- *Analitik uzmanı:* Sayfada `hl_form`, `hl_numune`, `hl_whatsapp`, `hl_eposta`, `hl_telefon`, `hl_atolye`, `hl_tekrar`, `hl_baskisiz` olayları var. Form gönderiminde `hl_form` olayını gördük. Ancak webmaster talimatı (madde 4.4) yalnız `hl_numune` ve `hl_whatsapp` olaylarını "önemli etkinlik" yapın diyor. Ana talep yolu olan form (`hl_form`) bu listede yok, raporlarda dönüşüm olarak sayılmayacak.
- *B2B satış danışmanı:* Arapça ürün sayfasında teslimat satırı "إلى جميع أنحاء تركيا وإلى كل دول العالم" diyor. Körfez alıcısı "Cebel Ali'ye kaç günde gelir" diye sorar. SSS'de teslim şekilleri (EXW/FOB/CIF/DAP) var ama ürün sayfasında yok.
- *Dönüşüm stratejisti:* İngilizce tarayıcıyla Arapça sayfaya giren ziyaretçiye her açılışta "This page is also available in English / View in English" şeridi çıkıyor. Telefonda bu şerit hero'yu yaklaşık 90 px aşağı itiyor (ar-home-m.png). Körfez'de Arapça okuyup İngilizce tarayıcı kullanan çok kişi var.
- **Anlaşılan:** Yolculuk iyi kurulmuş. Ölçümde formun dönüşüm sayılmaması bir eksik.
- **Ayrışma:** Satış danışmanı ürün sayfalarına "GCC teslim süresi" kutusu eklenmesini "yüksek" saydı. Analitik uzmanı, önce verinin toplanıp hangi ülkeden talep geldiğinin görülmesini önerdi. Karar "düşük", veri gelince yeniden bakılacak.

**Departman kararı:** `hl_form` GA4'te önemli etkinlik olarak işaretlenmeli. Dil öneri şeridi kapatıldıktan sonra bir daha gösterilmemeli, Arapça sayfada telefonda daha ince olmalı.

### 9. Sosyal medya ve paylaşım

**Toplantı tutanağı**
- *Sosyal medya direktörü:* Körfez'de site bağlantıları en çok WhatsApp'ta paylaşılır. Teslim paketinde (`sayfalar.json`) Arapça ana sayfanın paylaşım görseli `hijyenlab-paylasim-1200x630-en.jpg`. Arapça bir bağlantı WhatsApp'ta İngilizce yazılı bir kartla görünecek ("Custom printed wet towels & Oshibori"; paylasim-gorseli-en.jpg).
- *Paylaşım kartları uzmanı:* 319 sayfanın yalnız 11'inde (ana sayfalar) paylaşım görseli tanımlı. 6 ürün sayfası ve 22 blog sayfası, 11 dilde toplam 308 sayfa, paylaşım görselsiz. Eklenti öne çıkan görsel de atamıyor. Yoast bu durumda içerikteki ilk görseli bulamayabilir; kart görselsiz ya da rastgele bir görselle çıkabilir. Kurulumdan sonra WhatsApp ve LinkedIn önizlemesiyle kontrol edilmeli.
- *B2B sosyal uzmanı:* Sitenin hiçbir dilinde LinkedIn bağlantısı yok. Şemadaki `sameAs` alanında yalnız Instagram ve X var. Otel zincirlerinde satın alma kararını veren kişilere LinkedIn'den ulaşılır.
- *İçerik pazarlamacısı:* Blog yazılarında WhatsApp ya da LinkedIn paylaşım düğmesi yok. "Restoran aylık ihtiyacı" gibi yazılar işletme sahipleri arasında paylaşılmaya çok uygun.
- **Anlaşılan:** Paylaşım görselleri dil bazında ve sayfa bazında tamamlanmalı.
- **Ayrışma:** B2B sosyal uzmanı LinkedIn eksikliğini "yüksek" saydı. Direktör, şirketin henüz bir LinkedIn sayfası olup olmadığını bilmediğimizi söyledi; açılırsa siteye eklenmesi gerektiği için "orta" dedi. Karar "orta".

**Departman kararı:** Arapça ana sayfa için Arapça yazılı bir paylaşım görseli hazırlanmalı. Ürün ve blog sayfalarına sayfa görselinden paylaşım görseli atanmalı. LinkedIn sayfası açılıp footer'a ve şemaya eklenmeli.

---

## Yönetim birleştirme toplantısı (kısa tutanak)

- **Ortak görüş:** Arapça ana sayfadaki ters ölçüler ilk sırada. Ürün sayfalarında kullanılan yöntem (`<bdi dir="ltr">`) ana sayfaya taşınınca sorun kökten çözülür. İş küçük, etkisi büyük.
- **İkinci öncelik:** Körfez'de paylaşım WhatsApp üzerinden yürüdüğü için Arapça paylaşım görseli ve sayfa bazında paylaşım görselleri.
- **Ayrışma:** Strateji departmanı "Türkiye" vurgusunun değiştirilmesini en üste koymak istedi. Yönetim bunu metin kararı saydı ve üçüncü sıraya aldı; önce görünen hatalar düzeltilecek.
- **Ayrışma 2:** Tasarım departmanı atölyenin görsel tutarlılığını öne çekmek istedi. Atölye ayrı ekipte olduğu için öneri olarak iletilecek.

## Öncelik sırasına göre yapılacaklar

1. **(Yüksek)** Arapça ana sayfadaki bütün ölçü, sıcaklık ve aralık ifadelerini `<bdi dir="ltr">…</bdi>` içine alın: 25×30, 30×35, 20×25, 7×12, 22.5×24.5, 70–80°C, 60–70 vb. (07-levant-01)
2. **(Yüksek)** Arapça ana sayfa için Arapça metinli 1200×630 paylaşım görseli hazırlayın. (07-levant-02)
3. **(Yüksek)** Arapça ve İngilizce hero cümlesini Körfez okuyucusuna göre yeniden kurun ("dünya zincirlerinin tercihi, Türkiye'de kendi fabrikamızda üretim"); varsa GCC referanslarını haritaya ekleyin. (07-levant-03)
4. **(Orta)** Ürün ve blog sayfalarına sayfa görselinden paylaşım görseli atayın; kurulumdan sonra WhatsApp önizlemesiyle deneyin. (07-levant-04)
5. **(Orta)** Arapça blog tarih satırında yazar ve tarihi ayrı ayrı yalıtın. (07-levant-05)
6. **(Orta)** Hero başlığını "الخيار الأول لأبرز الفنادق والمطاعم" biçimine çevirin. (07-levant-06)
7. **(Orta)** `hl_form` olayını GA4'te önemli etkinlik yapın; webmaster talimatına ekleyin. (07-levant-07)
8. **(Orta)** Arapça sayfalara "فوطة مبللة / فوط معطرة / فوطة ساخنة" eşanlamlılarını ekleyin. (07-levant-08)
9. **(Orta)** Standart ürün alkolsüzse bunu Arapça ve İngilizce ürün sayfalarına yazın ("خالية من الكحول"). (07-levant-09)
10. **(Orta)** Oshibori / أوشيبوري yazımını tek kurala bağlayın. (07-levant-10)
11. **(Orta)** LinkedIn sayfası açıp footer'a ve `sameAs` alanına ekleyin. (07-levant-11)
12. **(Orta)** Arapça sayfalarda 12 px altındaki yazıları büyütün. (07-levant-12)
13. **(Orta)** Atölyenin yazı tipini ve logo rengini ana siteyle eşitleyin; 1,3 MB'lık PNG'yi küçültün. (07-levant-13)
14. **(Düşük)** Kalan küçük işler: 07-levant-14 ile 07-levant-24 arası (RTL'de yukarı çık düğmesi, şirket unvanındaki nokta, atölyedeki geri oku, kontrast, dokunma hedefi, form uyarıları, tablet hero aralığı, dil öneri şeridi, şema dili, GCC teslim bilgisi, blog paylaşım düğmeleri, görsel boyutları ve yazı tipi).

---

## Bulgular tablosu

| ID | Departman | Önem | Bulgu | Yer | Kanıt |
|---|---|---|---|---|---|
| 07-levant-01 | İçerik / RTL | Yüksek | Arapça ana sayfada 30 ölçü ve aralık ifadesinin hepsi ters görünüyor | ana-sayfa/ar | z-ar-home-urun-karti-olcu.png, parca-ar-home-scrolled-full-01.png ve -05.png; ölçüm 30/30 ters, ürün ve blog sayfalarında 0 ters |
| 07-levant-02 | Sosyal | Yüksek | /ar/ paylaşım görseli İngilizce | sayfalar.json (/ar/ → hijyenlab-paylasim-1200x630-en.jpg) | paylasim-gorseli-en.jpg |
| 07-levant-03 | Strateji | Yüksek | Satış dili Türkiye'ye dönük, Körfez kanıtı yok | ana-sayfa/ar ve en hero, ihracat haritası | ar-home-d.png, en-home-d.png, parca-ar-home-scrolled-full-02.png |
| 07-levant-04 | Sosyal | Orta | 308 ürün ve blog sayfasında paylaşım görseli tanımlı değil | sayfalar.json | 319 sayfanın 11'inde `paylasim` dolu |
| 07-levant-05 | İçerik / RTL | Orta | Blog tarih satırı karışık okunuyor | 21 Arapça blog yazısı | z-ar-blog-tarih-satiri.png |
| 07-levant-06 | İçerik | Orta | H1 "اختيار أبرز الفنادق والمطاعم" doğal değil | ana-sayfa/ar H1 | ar-home-d.png |
| 07-levant-07 | Analitik | Orta | Form olayı (`hl_form`) önemli etkinlik listesinde yok | WEBMASTER_TALIMATI 4.4 | form testinde yalnız `hl_form` gönderildi |
| 07-levant-08 | SEO | Orta | "فوطة / فوط معطرة" gibi Körfez arama terimleri hiç yok | Arapça sayfaların hepsi | sayım: فوطة 0, فوط 0 |
| 07-levant-09 | Strateji / İçerik | Orta | Alkol içerip içermediği yazmıyor | ürün sayfaları (ar, en) | "alcohol" 0, "كحول" yalnız kolonya yazısında |
| 07-levant-10 | İçerik | Orta | Oshibori / أوشيبوري aynı sayfada iki yazımla | ana-sayfa/ar başlık ve footer | parca-ar-home-scrolled-full-01.png ve -06.png |
| 07-levant-11 | Sosyal | Orta | LinkedIn yok | footer, şema `sameAs` | sitede "linkedin" 0 |
| 07-levant-12 | Erişilebilirlik | Orta | Arapça yazılar 10,5–11,5 px | ana-sayfa/ar rozetler | ar-home-m ölçümü |
| 07-levant-13 | UX / Performans | Orta | Atölyede farklı yazı tipi ve logo rengi, 3,3 MB, 1,3 MB'lık PNG | cok-dil/?lang=ar | atolye-ar-d.png, atolye-ar-m.png |
| 07-levant-14 | Mobil / RTL | Düşük | Yukarı çık düğmesi RTL'de sağda, bağlantının üstüne biniyor | ana-sayfa/ar telefon | form-ar-m-ekran.png |
| 07-levant-15 | İçerik / RTL | Düşük | Unvanın sonundaki nokta sola kaçıyor | footer, atölye başlığı | z-ar-home-footer-unvan.png |
| 07-levant-16 | RTL / Atölye | Düşük | "العودة إلى HijyenLab ←" oku ters yönü gösteriyor | cok-dil/?lang=ar | atolye-ar-m.png |
| 07-levant-17 | Erişilebilirlik | Düşük | Pantone yılları ve dipnotu 3,08:1 kontrast | ana-sayfa/ar | parca-ar-home-scrolled-full-04.png |
| 07-levant-18 | Mobil | Düşük | "صفحة المنتج ←" bağlantısı 19 px yüksek | ana-sayfa/ar ürün kartları | ar-home-m ölçümü |
| 07-levant-19 | Erişilebilirlik | Düşük | Form uyarıları tarayıcı dilinde, `aria-invalid` yok | iletişim formu | form-ar-m-hata.png |
| 07-levant-20 | Mobil (tablet) | Düşük | Tablet hero'da "إعادة الطلب" satırı üst etikete yapışık | ana-sayfa/ar 820 px | tablet-ar-home.png |
| 07-levant-21 | Dönüşüm | Düşük | "View in English" şeridi telefonda hero'yu itiyor | ana-sayfa/ar, İngilizce tarayıcı | ar-home-m.png |
| 07-levant-22 | SEO | Düşük | Organization şeması tüm dillerde Türkçe, JavaScript ile ekleniyor | hijyenlab-baslik-kodu.html | kod incelemesi |
| 07-levant-23 | Dönüşüm | Düşük | Ürün sayfasında GCC teslim bilgisi yok, "جميع أنحاء تركيا" vurgusu var | sayfa/ar/roll-wet-towels | ar-roll-d-full.png |
| 07-levant-24 | Performans / Sosyal | Düşük | Büyük görseller küçük gösteriliyor, yazı tipi ağırlığı yüksek; bloglarda paylaşım düğmesi yok | sayfa/ar/oshibori, towel-warmer, blog | ölçüm: 900→208 px, 1542→359 px; yazı tipi 219/367 KB |
