# Meridian Erişim → Levant Digital raporunun çapraz denetimi

İnceleyen: Meridian Erişim (09)
İncelenen: Levant Digital (07) — Körfez / Orta Doğu, Arapça sağdan sola (RTL), otel zincirleri
Tarih: 9 Aralık 2026

Her bulguyu sitenin yerel kopyasında (canlıdakiyle aynı) ve teslim dosyalarında kendimiz açıp baktık. Ekran görüntülerimiz:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/` klasöründe, adları `m09-` ile başlıyor.

## Kısa özet

Levant'ın raporu genel olarak sağlam ve kanıtlı. En önemli bulgusu (Arapça ana sayfada ölçülerin ters görünmesi) doğru ve bizce sitedeki en görünür Arapça hatası. Paylaşım görseli bulgusu da doğru, ama sorun yalnız Arapçada değil, 10 yabancı dilin hepsinde. Bazı bulguları abarttıklarını ya da kesin olmayan bir öneriyle sunduklarını düşünüyoruz (strateji cümlesi, LinkedIn, alkol bilgisi). Bir bulguda (yukarı çık düğmesi) neyin örtüldüğü yanlış yazılmış.

- Katılıyoruz: 12
- Kısmen: 11
- Katılmıyoruz: 1

## Bulgu bulgu kararlarımız

| No | Konu | Karar | Bizim önem önerimiz |
|---|---|---|---|
| 01 | Arapça ana sayfada ölçüler ters | Katılıyoruz | Yüksek |
| 02 | Arapça paylaşım görseli İngilizce | Kısmen (sorun daha geniş) | Orta |
| 03 | Satış dili Türkiye'ye dönük | Kısmen | Orta |
| 04 | Ürün/blog sayfalarında paylaşım görseli yok | Kısmen | Orta |
| 05 | Arapça blog tarih satırı karışık | Katılıyoruz | Orta |
| 06 | H1 "اختيار" doğal değil | Kısmen | Düşük |
| 07 | hl_form önemli etkinlik değil | Katılıyoruz | Orta |
| 08 | فوطة araması yok | Kısmen | Düşük |
| 09 | Alkol bilgisi yok | Kısmen | Düşük |
| 10 | Oshibori iki yazımla | Katılıyoruz | Düşük |
| 11 | LinkedIn yok | Kısmen | Düşük |
| 12 | Arapça küçük yazılar | Katılıyoruz | Orta |
| 13 | Atölye kopuk ve ağır | Kısmen | Düşük |
| 14 | Yukarı çık düğmesi footer'ı örtüyor | Kısmen | Düşük |
| 15 | Unvan sonundaki nokta sola kaçıyor | Katılıyoruz | Düşük |
| 16 | Atölye geri oku yanlış yönde | Katılıyoruz | Düşük |
| 17 | Pantone yazıları düşük kontrast | Katılıyoruz | Düşük |
| 18 | "صفحة المنتج" dokunma alanı küçük | Katılıyoruz | Düşük |
| 19 | Form uyarıları tarayıcı dilinde | Katılıyoruz | Düşük |
| 20 | Tablette tekrar sipariş satırı yapışık | Kısmen | Düşük |
| 21 | "View in English" şeridi | Katılıyoruz | Düşük |
| 22 | Şema Türkçe ve JavaScript ile | Katılıyoruz | Düşük |
| 23 | Ürün sayfasında Körfez teslim bilgisi yok | Kısmen | Düşük |
| 24 | Görsel/yazı tipi ağırlığı, paylaşım düğmesi | Katılmıyoruz (birleşik ve zayıf) | Düşük |

### 07-levant-01 — Ölçüler ters görünüyor → Katılıyoruz, yüksek
Kendimiz baktık. Kaynakta ölçüler İngilizceyle aynı sırada yazılı (25×30, 7×12, 22.5×24.5), ama Arapça sayfa sağdan sola aktığı için ekranda sıra dönüyor. Telefonda gördüğümüz: "المقاسات: 25×25 · 30×25 · 30×30 · 35×30 سم", mendil kartında "العبوة: 12×7 سم", katlı kartta "25×20 سم", rozette "30×25". Ürün sayfasında (sayfa/ar/roll-wet-towels) aynı ölçüler `<bdi dir="ltr">` içinde, doğru görünüyor. Ölçü teklif ve ambalaj için kritik bir bilgi; müşteri yanlış ölçü isteyebilir. Ekran: `m09-ar-olcu-m.png`. Öneri yerinde.

### 07-levant-02 — Arapça paylaşım görseli İngilizce → Kısmen, orta
Doğru: kurulum paketindeki sayfalar.json'da /ar/ ana sayfası `hijyenlab-paylasim-1200x630-en.jpg` kullanıyor. Ama aynı İngilizce görsel Türkçe dışındaki 10 dilin hepsinde (de, fr, es, ru, ro, el, bg, it, ar) kullanılıyor; yalnız Arapçaya özgü değil. İngilizce görselin Avrupa dillerinde sorun olması daha az; Arapça ve Rusça/Bulgarca/Yunanca gibi farklı alfabeli dillerde daha göze batar. Önem "yüksek" değil, orta: paylaşılan kart yine logolu ve ürünlü, yalnız dili uymuyor. Öneri: en azından Arapça (ve tercihen her dil) için kendi dilinde görsel.

### 07-levant-03 — Satış dili Türkiye'ye dönük → Kısmen, orta
Metin doğru: AR hero "…أبرز الفنادق والمؤسسات في تركيا", EN "chosen by Türkiye's leading hotels and institutions". EN ana sayfada UAE/Saudi/Dubai/Oman/Bahrain 0; Qatar, Kuwait, Iraq, Egypt birer kez. Bulgu yerinde. Ancak önerdikleri "dünya otel zincirlerinin tercihi" cümlesine katılmıyoruz: elde kanıtı olmayan, abartılı bir iddia olur. Daha doğrusu: "Türkiye'de kendi fabrikamızda üretiyor, X ülkeye ihraç ediyoruz" gibi gerçek bir ifade; Körfez referansı varsa eklemek. Önem orta (yabancı ziyaretçiyi caydırabilir ama bir hata değil).

### 07-levant-04 — 308 sayfada paylaşım görseli yok → Kısmen, orta
Doğru: sayfalar.json'daki 319 sayfanın yalnız 11'inde `paylasim` dolu; eklenti (hlk_yoast_yaz) görseli yalnız bu alan doluysa yazıyor. Yerel ürün/blog sayfalarında `og:image` yok. Ancak "rastgele görselle çıkar" ifadesi abartılı: Yoast genelde sayfa içindeki ilk görseli ya da sitenin varsayılan paylaşım görselini kullanır. Yani kart çoğu zaman bir görselle çıkar, ama seçilmiş ve doğru boyutta olmaz. Öneri yerinde.

### 07-levant-05 — Arapça blog tarih satırı → Katılıyoruz, orta
Telefonda bakınca satır "فريق الإنتاج في 6 · HijyenLab ديسمبر 2026" gibi karışık görünüyor; gün ile ay birbirinden ayrılmış. Bütün Arapça blog yazılarında aynı şablon. Ekran: `m09-ar-blog-tarih-m.png`. Öneri (bdi ile ayırma) doğru.

### 07-levant-06 — H1 "اختيار أبرز الفنادق" → Kısmen, düşük
"اختيار" (seçim) bu kalıpta dilbilgisi olarak yanlış değil, "…'nin seçimi" olarak okunabiliyor. "خيار" ya da "الخيار الأول لـ" daha akıcı. Bir dil düzeltmesi, hata değil; önem düşük.

### 07-levant-07 — hl_form önemli etkinlik değil → Katılıyoruz, orta
WEBMASTER_TALIMATI.txt madde 4.4 yalnız `hl_numune` ve `hl_whatsapp` diyor. Sayfa kodunda `hl_form` olayı ayrı tanımlı. Formun kendisi ana talep yolu olduğu için ölçülmezse reklam ve içerik kararları yanlış verisle alınır. Talimata bir satır eklemek yeter.

### 07-levant-08 — "فوطة" kelimesi yok → Kısmen, düşük
Sayım doğru: "فوطة" ve "فوط" 0, "معطّرة" (şeddeli) bloglarda 24. Körfez'de "فوطة/فوط" kullanımı yaygın, eşanlamlı eklemek iyi bir iyileştirme. Ancak bunu hata olarak değil, arama görünürlüğü için fırsat olarak görüyoruz; önem düşük.

### 07-levant-09 — Alkol bilgisi yok → Kısmen, düşük
Doğru: EN ana sayfa ve ürün sayfalarında "alcohol" geçmiyor; Arapçada yalnız kolonya yazısında. Bilginin eksik olması bir sorun değil, eklenirse güven verir. Ürün gerçekten alkolsüz mü bilmiyoruz; bu yüzden yalnız doğruysa eklenmeli. İyileştirme, düşük.

### 07-levant-10 — Oshibori iki yazımla → Katılıyoruz, düşük
Ana sayfada Latin harfle 24, Arapça harfle (أوشيبوري) 6 kez. Footer menüsünde "أوشيبوري", hemen üstündeki tanıtım cümlesinde "Oshibori" (ekran: `m09-ar-footer-cerezsiz-m.png`). Tutarlılık için öneri doğru; okumayı engellemediği için düşük.

### 07-levant-11 — LinkedIn yok → Kısmen, düşük
Doğru: sitede "linkedin" geçmiyor, sameAs yalnız Instagram ve X. Ancak bu sitenin hatası değil, şirketin henüz LinkedIn sayfası olup olmamasıyla ilgili bir pazarlama kararı. B2B için faydalı bir öneri; önem düşük.

### 07-levant-12 — Arapça küçük yazılar → Katılıyoruz, orta
Ölçtük (390 px): "الأكثر طلبًا" 10,5 px; sertifika alt yazıları ("ممارسات التصنيع الجيدة", "مطابق لأنظمة الاتحاد الأوروبي" vb.) 11,5 px. Arapça harfler aynı puntoda daha küçük göründüğü için bu boyutlar telefonda zor okunuyor.

### 07-levant-13 — Atölye kopuk ve ağır → Kısmen, düşük
assets/bm12-blank.png 1.358.724 bayt (1,3 MB), doğru. Atölyenin logosu ve yazı tipi ana siteden farklı görünüyor (ekran: `m09-atolye-ar-m.png`). Ancak atölye ayrı bir ekip tarafından geliştiriliyor; bu bir öneri olarak atölye ekibine iletilmeli, sitenin hatası olarak önemi düşük.

### 07-levant-14 — Yukarı çık düğmesi → Kısmen, düşük
Düğme gerçekten sağ altta (x=328, 48×48). Ama bizim ekranda örttüğü şey "منديل مبلل" bağlantısı değil, footer'daki WhatsApp sosyal simgesi (ekran: `m09-ar-footer-cerezsiz-m.png`). Sorun var, tarif yanlış. Arapçada sol alta almak doğru öneri.

### 07-levant-15 — Unvan noktası → Katılıyoruz, düşük
Footer'da ".İKA Kurumsal Tedarik Hizmetleri Ltd. Şti" görünüyor; atölye başlığında da aynı (`m09-ar-footer-cerezsiz-m.png`, `m09-atolye-ar-m.png`).

### 07-levant-16 — Atölye geri oku → Katılıyoruz, düşük
Atölye üst şeridinde "العودة إلى HijyenLab ←". Arapçada ← "ileri" yönü; geri için → olmalı (`m09-atolye-ar-m.png`).

### 07-levant-17 — Pantone yazıları kontrastı → Katılıyoruz, düşük
#8a949e sayfa kodunda var; beyaz üzerinde yaklaşık 3,1:1, okunabilirlik sınırının altında. Yardımcı bilgi olduğu için düşük.

### 07-levant-18 — "صفحة المنتج ←" dokunma alanı → Katılıyoruz, düşük
Ölçtük: 152×19 px. Kartın altındaki büyük düğme ayrı bir yol sunduğu için etkisi sınırlı.

### 07-levant-19 — Form uyarıları → Katılıyoruz, düşük
Sayfa kodunda `setCustomValidity` ve `aria-invalid` yok; boş gönderimde uyarı tarayıcının dilinde çıkar. Aynı form şablonu bütün dillerde kullanıldığı için durum yalnız Arapçada değil.

### 07-levant-20 — Tablette tekrar sipariş satırı → Kısmen, düşük
820 px'te "هل سبق أن طلبتم منّا؟ إعادة الطلب ←" satırı üst etiketin hemen üstünde, aralık çok az ama "yapışık" denecek kadar değil; okunuyor (`m09-ar-tablet.png`). Küçük bir aralık düzeltmesi.

### 07-levant-21 — "View in English" şeridi → Katılıyoruz, düşük
İngilizce tarayıcıyla açınca şerit çıktı, telefonda 83 px yer kaplıyor (`m09-ar-hero-m-en-tarayici.png`). Kapatma (✕) var; kapatıldığının hatırlanması iyi olur.

### 07-levant-22 — Şema Türkçe → Katılıyoruz, düşük
hijyenlab-baslik-kodu.html'de açıklama "İstanbul merkezli logolu rulo ıslak havlu…" diye başlıyor ve bütün dillerde aynı; şema script ile ekleniyor.

### 07-levant-23 — Körfez'e teslim bilgisi → Kısmen, düşük
Ürün sayfasında "إلى جميع أنحاء تركيا وإلى كل دول العالم" var, EXW/FOB vb. yalnız ana sayfa SSS'sinde. Bilgi sitede mevcut; ürün sayfasına kısa bir satır eklemek iyileştirme. Düşük.

### 07-levant-24 — Görsel, yazı tipi, paylaşım düğmesi → Katılmıyoruz
Üç ayrı konu tek bulguya toplanmış. Görselin büyük dosya olduğu doğru (oshibori-restoran.webp 900 px genişlik, lazy yükleniyor), ama 900 px'lik bir WebP için ölçülebilir bir yavaşlık gösterilmemiş. Blog yazılarında paylaşım düğmesi yok, doğru; ancak bu bir tasarım tercihi, hata değil. Bulgu olarak kanıtı zayıf; en fazla "ileride bakılabilir" notu.

## Levant'ın atladığı bulgular

### 09-meridian-ek-01 — Paylaşım görseli 10 yabancı dilin hepsinde İngilizce (orta)
sayfalar.json'da Türkçe ana sayfa dışındaki 10 ana sayfanın hepsinde `paylasim = hijyenlab-paylasim-1200x630-en.jpg`. Levant yalnız Arapçayı yazmış. Rusça, Bulgarca, Yunanca ve Arapça bağlantılar WhatsApp'ta İngilizce kartla görünecek. Öneri: önce farklı alfabeli 4 dil (ar, ru, bg, el) için kendi dilinde görsel, sonra diğerleri.

### 09-meridian-ek-02 — Katlı havlu kartında parantez satır sonunda bölünüyor (düşük)
Arapça ana sayfa, telefon: katlı havlu kartında "الحد الأدنى: باليت واحد (36" bir satırda, "كرتونة) · 625 في الكرتونة" alt satırda; parantez ikiye bölünmüş, okuması zorlaşıyor (`m09-ar-olcu-m.png`). Öneri: "(36 كرتونة)" ifadesini bölünmez boşlukla birleştirin ya da `white-space: nowrap` verin.

