# HijyenLab Tasarım Atölyesi — Deneme önizlemesi

Bu dal yalnızca **deneme** içindir; canlı site değildir.

> Ana adres (`/`) artık güncel önizlemeye (`cok-dil/`) yönlendirir (21.12.2026). Aşağıdaki eski deneme kopyasının dosyaları yerinde durur ama ana adres onu açmaz; ölçüm ve denemeler `cok-dil/` üzerinde yapılmalıdır.

- Kaynak: `deneme/asama1` dalı, commit `e7c8484`, klasör `frontend/` (değiştirilmeden kopyalandı).
- İçerdiği düzeltmeler: iki sekmede kayıt kaybı, iki logolu teklif görseli fotoğraftaki tabela yazısından yapay zekâsız otomatik logo (tamamen tarayıcıda çalışır) ve Grup 1 düzeltmeleri (kenar şeridi/çerçeve, yuvarlak rozet zemini, teknik çizim tedbiri, renk ailesi koruma, tam renkli resim) ve ürün/tabela fotoğrafından yerel baskı ayırma (yerel yön modeli dahil). Ayrıca: yerel yazı tanıma (PP-OCRv3, tarayıcıda) ile temiz yazı tipiyle yeniden çizme, Türkçe harfler, neon/ışıklı tabela temizliği, beyaz filmde gerçek renkler, müşterinin kırmızı kalem işaretlerinin yorumlanması, vektörel HijyenLab logosu ve Şerefe onaylı çizimi. Talep veritabanı düzeltmesi sunucu tarafında olduğu için bu statik önizlemede etkisizdir.
- Statik sayfadır: sunucu API'leri (talep kaydı, koku istatistiği, logo arama) yoktur; uygulama bunu kendisi belirtir. Hiçbir müşteri bilgisi dışarı gönderilmez.
- Taslaklar yalnızca açan cihazın tarayıcısında saklanır.

## Çok dil önizlemesi (`cok-dil/`)

- Adres: `.../cok-dil/?lang=en` (tr, en, de, fr, es, ru, ro, ar, el, bg, it).
- Kaynak: `ozellik/cerceve-secimi` dalı, commit `8c5cb1a8b`, klasör `frontend/` (27.12.2026: ısıtıcı TL olarak toplamda ve kendi sayfasında, telefonda kaydırma düzeltmesi).
- Yayın derlemesindeki gibi paketlendi (`scripts/bundle-frontend.mjs`): açılışta 8 JS dosyası (yabancı dilde + sözlük), CSS sayfaya gömülü. Özgün dosyalar da klasörde durur.
- **Örnek kur:** sunucu olmadığı için `cok-dil/onizleme-kur.js` sabit 51,5492 TL verir; Oshibori ve ısıtıcı TL fiyatları gerçek değildir. Bu dosya yalnız önizlemededir.
- Statik sayfa: yabancı dildeki "Teklif isteğimi gönder" sunucu olmadığı için kaydedilmez; WhatsApp bağlantısı çalışır.
