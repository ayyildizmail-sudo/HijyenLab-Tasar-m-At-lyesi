"""Sektöre özel tek sayfalık tanıtımlar (A4, fiyatsız): restoran/kebapçı, otel, kuaför/güzellik merkezi/spa, toptancı/ajans.

Kullanım (tanitim/ klasöründen): python araclar/sektor_sayfalari.py && node sektor_pdf.js
Çıktı: sektor/<ad>.html ve sektor/hijyenlab-*.pdf; İngilizce: sektor/<ad>_en.html (PDF adları: sektor_pdf.js)
Metinler firma_profili.md'deki sektör anlatımı ve onaylı kumaş ifadelerine dayanır.
"""
from html import escape as e
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(KOK / "araclar"))
CIKTI = KOK / "sektor"

URUN = {
    "mendil": ("../gorseller/mendil_7x12_logolu.jpg", "7×12 ıslak mendil", "Açılınca 16×18 cm · 4 koku"),
    "rulo": ("../gorseller/rulo_25x30_logolu.jpg", "Rulo ıslak havlu", "25×25 · 25×30 · 30×30 · 30×35 cm"),
    "katli": ("../gorseller/katli_20x25_logolu.jpg", "20×25 katlı ıslak havlu", "Düzenli, kurumsal sunum"),
    "renkli": ("../gorseller/rulo_25x30_siyah_zemin.jpg", "Renkli zemin", "Bütün ürünlerde, markanızın renginde"),
    "doku": ("../gorseller/doku_pamuk_havlu.jpg", "Oshibori", "%100 pamuk havlu · 22,5×24,5 cm"),
}
SERVIS = {
    "sicak": ("../varliklar/isitici_rtd23a_paketli.jpg", "Sıcak servis", "Isıtıcı dolapta ambalajıyla yaklaşık 70–80°C’de hazır bekler (dolap ayrıca satılır)."),
    "serin": ("../varliklar/buzdolabi_paketli.jpg", "Serin servis", "+4°C buzdolabında bekletilip serin sunulur."),
}

# Ürün kartları: "c:<ad>" = gerçek müşteri (varliklar/cesitler/<ad>.jpg), "g:<ad>" = gorseller/<ad>.jpg,
# düz ad = örnek marka tasarımı (araclar/ornek_markalar.py). Kararlar: docs/KATALOG_MUSTERI_KARARLARI.md
GORSEL = {
    "restoran": {"mendil": "c:gurkan_sef_mendil", "rulo": "c:yedi_mehmet_rulo", "katli": "c:lacivert_katli"},
    "otel": {"katli": "c:divan_katli", "rulo": "c:sheraton_rulo"},
    "kuafor": {"rulo": "c:zehra_bora_rulo", "katli": "c:zehra_bora_katli", "renkli": "g:sektor_zehra_bora_renkli"},
    "toptanci": {"mendil": "ornek_mendil_kose", "rulo": "ornek_rulo_liman", "katli": "ornek_katli_mavikoy"},
}
ORNEK_KARTLI = {"toptanci"}   # ürün kartlarında örnek marka kalan sayfalar

# Her sektör sayfasında YALNIZ o sektörün müşterileri (varliklar/cesitler/<ad>_<tip>.jpg, araclar/tum_cesitler.py).
# Güzellik merkezi sektöründe tek müşteri olduğu için onun üç ürünü gösterilir; toptancı/ajans kendi müşterilerine
# satacağı için farklı sektörlerden örnekler görür. Her görselin altında müşterinin adı yazar.
GERCEK = {
    "restoran": ("Müşterilerimiz için ürettiklerimiz", [("novikov_rulo", "Novikov"), ("sahan_rulo", "Sahan"),
                 ("garson_sukru_rulo", "Garson Şükrü"), ("kazancilar_rulo", "Tarihi Kazancılar")]),
    "otel": ("Otel müşterilerimiz için ürettiklerimiz", [("ciragan_rulo", "Çırağan Palace"), ("fourseasons_rulo", "Four Seasons"),
             ("hilton_rulo", "Hilton"), ("marriott_rulo", "Marriott")]),
    "kuafor": ("Güzellik merkezi müşterimiz için ürettiklerimiz", [("zehra_bora_rulo", "Zehra Bora · rulo"),
               ("zehra_bora_katli", "Zehra Bora · katlı"), ("zehra_bora_mendil", "Zehra Bora · mendil")]),
    "toptanci": ("Farklı sektörlerden müşterilerimiz için ürettiklerimiz", [("hilton_rulo", "Hilton · otel"),
                 ("sahan_rulo", "Sahan · restoran"), ("akbank_rulo", "Akbank · kurumsal"), ("ibb_rulo", "İBB · kamu")]),
}

# PDF başlığı (arama sonucunda ve tarayıcı sekmesinde görünür; sayfada yazmaz)
PDF_BASLIK = {
    "restoran": ("Restoran İçin Logolu Islak Mendil ve Havlu", "Custom Wet Wipes and Towels for Restaurants"),
    "otel": ("Oteller İçin Logolu Islak Havlu ve Oshibori", "Custom Wet Towels and Oshibori for Hotels"),
    "kuafor": ("Kuaför ve Berber İçin Tek Kullanımlık Islak Havlu", "Individually Wrapped Hot Towels for Salons & Barbers"),
    "toptanci": ("Toptan ve Promosyon Logolu Islak Mendil", "Branded Wet Wipes for Wholesalers & Agencies"),
}

BELGELER = [('ISO 9001:2015', 'Kalite'), ('ISO 14001:2026', 'Çevre'), ('ISO 22000:2018', 'Gıda güvenliği'), ('ISO 45001:2018', 'İş sağlığı'), ('GMP', 'İyi üretim'), ('CE', 'Uygunluk'), ('IFRA', 'Koku standardı')]

SAYFALAR = {
    "restoran": dict(
        etiket="Restoran · Kebapçı · Balıkçı · Fast food",
        baslik="Yemek biter, logonuz masada kalır.",
        giris="Dürüm, kebap ya da balık sonrası masaya bırakılan ıslak mendil ve havlu, müşterinin işletmenizle en son "
              "temas ettiği an. Üzerinde sizin logonuz olsun; cebine girsin, evine gitsin.",
        urunler=["mendil", "rulo", "katli"],
        faydalar=[("Masada ve paket serviste", "Her masaya, her paketin içine logolu mendil: düzenli tüketim, sürekli görünürlük."),
                  ("Kağıt peçete değil", "Kumaş gibi yumuşak; yırtılmaz, dağılmaz, tüy bırakmaz, sıkınca su damlamaz."),
                  ("Kışın sıcak, yazın serin", "Ocakbaşında sıcak havlu ikramı; yaz terasında buzdolabından serin havlu.")],
        servis=["sicak", "serin"],
    ),
    "otel": dict(
        etiket="Otel · Tatil köyü · Beach club",
        baslik="Restoranda, odada, havuz başında: her yerde markanız.",
        giris="Katlı havlu, büyük ölçü rulo havlu ve Oshibori ile her noktada özenli bir sunum. "
              "Zincir tesislerde bütün otellere aynı tasarımla düzenli tedarik.",
        urunler=["katli", "rulo", "doku"],
        faydalar=[("Her noktaya uygun ölçü", "Restoran için 20×25 katlı, havuz ve spa için 30×30 ve 30×35 rulo, fine dining için Oshibori."),
                  ("Havuz başında serin havlu", "Buzdolabında +4°C’de bekletilip sunulur; sıcak havada ferahlatır."),
                  ("Satın alma için kolay", "Toplu üretim, tekrar siparişte klişe yok, bütün tesislere aynı kalite.")],
        servis=["serin", "sicak"],
    ),
    "kuafor": dict(
        etiket="Kuaför · Berber · Güzellik merkezi · Spa",
        baslik="Her müşteride, salonunuzun adı.",
        giris="Tıraş sonrası, bakım sonrası, her müşteride kullanılan tek kullanımlık ıslak havlu salonunuzun adını "
              "taşısın. Beyaz zeminde sade, şık ve tek tek paketli.",
        urunler=["rulo", "katli", "renkli"],
        faydalar=[("Tek tek paketli", "Her müşteri için yeni, açılmamış bir havlu; özenli bir hizmet hissi."),
                  ("Sıcak havlu ikramı", "Isıtıcı dolapta ambalajıyla yaklaşık 70–80°C’de bekler; tıraş ve bakım sonrası sıcak havlu."),
                  ("Sade ya da renkli", "Beyaz zemine logonuz ya da salonunuzun renginde zemin; tasarımı biz hazırlarız.")],
        servis=["sicak"],
    ),
    "toptanci": dict(
        etiket="Otel-restoran malzemesi toptancıları · Reklam ve promosyon ajansları",
        baslik="Müşterilerinize markalı ürün: tasarım ve üretim bizden.",
        giris="Restoran, otel ve kafe müşterilerinize onların logosunu taşıyan ıslak havlu ve mendil sunun. Logolu "
              "görseli biz hazırlarız, grafik onayından sonra üretip sevk ederiz.",
        urunler=["mendil", "rulo", "katli"],
        faydalar=[("Bütün ürün ailesi", "Rulo, katlı, mendil ve Oshibori; beyaz veya renkli zemin, logolu ya da baskısız."),
                  ("Müşterinize özel görsel", "Her müşteriniz için logolu ürün görseli en geç 2 saatte, ücretsiz; onaydan sonra üretim."),
                  ("Düzenli tedarik", "Aynı tasarımla tekrar siparişte klişe bedeli yok; birden çok müşteri için aynı kalite.")],
        servis=[],
        cagri="Bir müşterinizin logosunu gönderin, örnek görseli en geç 2 saat içinde ücretsiz hazırlayalım.",
    ),
}

# ---- İngilizce (sektor/<ad>_en.html) ----
URUN_EN = {
    "mendil": ("7×12 wet wipe", "Opens to 16×18 cm · 4 scents"),
    "rulo": ("Rolled wet towel", "25×25 · 25×30 · 30×30 · 30×35 cm"),
    "katli": ("20×25 folded wet towel", "Neat, professional presentation"),
    "renkli": ("Coloured packs", "On every product, in your brand colour"),
    "doku": ("Oshibori", "100% cotton terry · 22.5×24.5 cm"),
}
SERVIS_EN = {
    "sicak": ("Hot service", "Kept ready at about 70–80°C in its pack in a towel warmer (warmer sold separately)."),
    "serin": ("Chilled service", "Kept in a +4°C fridge and served chilled."),
}
GERCEK_EN = {
    "restoran": ("Made for our restaurant customers", {}),
    "otel": ("Made for our hotel customers", {}),
    "kuafor": ("Made for our beauty centre customer", {"Zehra Bora · rulo": "Zehra Bora · rolled",
               "Zehra Bora · katlı": "Zehra Bora · folded", "Zehra Bora · mendil": "Zehra Bora · wipe"}),
    "toptanci": ("Made for our customers in different sectors", {"Hilton · otel": "Hilton · hotel",
                 "Sahan · restoran": "Sahan · restaurant", "Akbank · kurumsal": "Akbank · corporate",
                 "İBB · kamu": "Istanbul Mun. · public"}),
}
SAYFALAR_EN = {
    "restoran": dict(
        etiket="Restaurant · Kebab house · Seafood · Fast food",
        baslik="The meal ends, your logo stays on the table.",
        giris="The wet wipe or towel left on the table after a wrap, kebab or seafood is the last moment a guest "
              "spends with your business. Put your logo on it; it goes into a pocket and goes home.",
        faydalar=[("At the table and in takeaway", "A logo wipe on every table and in every bag: steady use, constant visibility."),
                  ("Not a paper napkin", "Soft as cloth; does not tear, shred or leave lint, and does not drip when squeezed."),
                  ("Hot in winter, chilled in summer", "A hot towel at the grill; a chilled towel from the fridge on the summer terrace.")],
    ),
    "otel": dict(
        etiket="Hotel · Resort · Beach club",
        baslik="In the restaurant, the room, by the pool: your brand everywhere.",
        giris="Folded towels, large rolled towels and Oshibori for a careful touch at every point. "
              "For hotel groups, the same design supplied regularly to every property.",
        faydalar=[("The right size everywhere", "20×25 folded for restaurants, 30×30 and 30×35 rolled for pool and spa, Oshibori for fine dining."),
                  ("Chilled towels by the pool", "Kept at +4°C in the fridge; refreshing on hot days."),
                  ("Easy for purchasing", "Bulk production, no plate cost on repeat orders, the same quality for every property.")],
    ),
    "kuafor": dict(
        etiket="Hair salon · Barber · Beauty centre · Spa",
        baslik="Your salon's name, with every client.",
        giris="After a shave, after a treatment: let the single-use wet towel every client uses carry your salon's "
              "name. Simple and stylish on white, individually wrapped.",
        faydalar=[("Individually wrapped", "A fresh, unopened towel for every client; a sense of real care."),
                  ("A hot towel welcome", "Kept at about 70–80°C in its pack in a towel warmer; a hot towel after a shave or treatment."),
                  ("Simple or coloured", "Your logo on white, or a pack in your salon's colour; we do the design.")],
    ),
    "toptanci": dict(
        etiket="Hotel and restaurant suppliers · Advertising and promotional agencies",
        baslik="Branded products for your customers: design and production by us.",
        giris="Offer your restaurant, hotel and café customers wet towels and wipes carrying their own logo. "
              "We prepare the logo visual, then produce and ship after artwork approval.",
        faydalar=[("The full product range", "Rolled, folded, wipes and Oshibori; white or coloured, printed or plain."),
                  ("A visual for each customer", "A logo visual for each customer within 2 hours, free; production after approval."),
                  ("Regular supply", "No plate cost on repeat orders with the same design; the same quality for every customer.")],
        cagri="Send a customer's logo; we'll prepare a sample visual within 2 hours, free.",
    ),
}

METIN = {
    "tr": dict(
        adimlar=[("Logo", "Müşterinizin logosunu gönderirsiniz."), ("Görsel", "Logolu ürün görselini ücretsiz hazırlarız."),
                 ("Onay", "Müşteriniz grafiği onaylar."), ("Üretim", "Klişe ve üretim; ürün fotoğrafını paylaşırız."),
                 ("Sevkiyat", "Kolilenip gönderilir.")],
        cagri="Logonuzu gönderin, işletmenize özel görseli en geç 2 saat içinde ücretsiz hazırlayalım.",
        cip="ÜCRETSİZ",
        kosul='<b class="iki">Ücretsiz:</b> numune, kargo bizden · <b class="iki">Ücretli:</b> denemek için baskısız tek koli, '
              'fiyatı teklifle · Geri dönüştürülebilir ürünler<br>Üretim süresi onaydan sonra yaklaşık 25 gün, tekrar siparişte yaklaşık 20&nbsp;gün',
        tel="0 (542) 569 98 69", qr="hijyenlab.com QR kodu", video="Videoyu izleyin", video_qr="Video QR kodu",
        ornek="Üstteki marka adları örnek tasarımdır; alttakiler müşterilerimizdir (izinle).",
        izin="Görsellerdeki logolar müşterilerimize aittir (izinle).",
    ),
    "en": dict(
        adimlar=[("Logo", "You send your customer's logo."), ("Visual", "We prepare the logo product visual, free."),
                 ("Approval", "Your customer approves the artwork."), ("Production", "Plates and production; we share a product photo."),
                 ("Shipping", "Packed in cartons and shipped.")],
        cagri="Send us your logo and we'll prepare a visual for your business within 2 hours, free of charge.",
        cip="FREE",
        kosul='<b class="iki">Free:</b> samples, shipping on us · <b class="iki">Paid:</b> one plain trial carton, '
              'price on quotation · Recyclable products<br>Lead time about 25 days after approval, repeats about 20&nbsp;days',
        tel="+90 542 569 98 69", qr="hijyenlab.com QR code", video="Watch the video", video_qr="Video QR code",
        ornek="Brand names on the top row are sample designs; those below are our customers (with permission).",
        izin="Logos shown belong to our customers (with permission).",
    ),
}

VIDEO_URL = "https://www.instagram.com/hijyenlab/reel/DhPrnO8RfKr/"   # Instagram tanıtım videosu (Reels)
CSS = """@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Inter",sans-serif;color:#2C3640;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.s{width:210mm;height:297mm;position:relative;overflow:hidden}
.bas{background:#DEE5F9;border-bottom:1.6mm solid #1638C4;padding:11mm 16mm 7mm}
.bas .ust{display:flex;justify-content:space-between;align-items:center}
.bas img{width:40mm}.bas .et{font-size:8.5pt;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#1638C4;text-align:right;max-width:105mm}
h1{font-family:"Inter Display","Inter",sans-serif;font-size:24pt;line-height:1.12;color:#0B2286;letter-spacing:-.015em;margin-top:6mm}
.giris{font-size:12pt;line-height:1.5;color:#2C3640;margin-top:3.5mm}
.ic{padding:5mm 16mm 0}
.urunler{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5mm}
.u{border:1px solid #E6EBF5;border-radius:3.5mm;padding:2mm 2mm 3mm;text-align:center;background:#fff}
.u .r{height:23mm;display:flex;align-items:center;justify-content:center}.u img{max-height:100%;max-width:100%}
.u b{display:block;font-size:11pt;color:#0B2286;margin-top:1mm}.u span{font-size:9pt;color:#5F6B76}
.f{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5mm;margin-top:4mm}
.f div{background:#F3F6FD;border:1px solid #E6EBF5;border-radius:3.5mm;padding:3.5mm 4mm}
.f b{display:block;font-size:11.5pt;color:#0B2286;margin-bottom:1.2mm}.f p{font-size:10pt;line-height:1.45;color:#2C3640}
.sv{display:flex;gap:5mm;margin-top:4mm}
.sv .k{flex:1;display:flex;gap:4mm;align-items:center;min-width:0;border:1px solid #E6EBF5;border-radius:3.5mm;padding:2mm 3mm;background:#fff}
.sv img{width:30mm;height:20mm;object-fit:contain;flex:none}.sv b{display:block;font-size:11.5pt;color:#0B2286}.sv p{font-size:9.8pt;line-height:1.4;color:#2C3640}
.adim{display:flex;gap:3mm;margin-top:4mm}.adim div{flex:1;background:#fff;border:1px solid #E6EBF5;border-radius:3.5mm;padding:2.5mm 3mm;font-size:9.5pt;color:#2C3640}
.adim b{display:block;color:#1638C4;font-size:10.5pt;margin-bottom:1mm}
.cagri{position:absolute;left:16mm;right:16mm;bottom:17mm;background:#0B2286;border-left:3mm solid #D9622B;color:#F4F8FF;border-radius:4mm;padding:3.5mm 7mm;display:flex;justify-content:space-between;gap:6mm;align-items:center}
.cip{display:inline-block;background:#D9622B;color:#fff;font-size:7.5pt;font-weight:800;letter-spacing:.1em;border-radius:99px;padding:.6mm 2.5mm;margin-bottom:2mm}
.cagri b{font-size:12.5pt;display:block;color:#fff;line-height:1.3}.cagri p{font-size:9pt;color:#DEE5F9;margin-top:1.5mm}
.cagri p b.iki{display:inline;font-size:9pt;color:#fff}.cagri .il{text-align:right;font-size:10pt;line-height:1.6;white-space:nowrap;color:#fff}.cagri .il a{color:#fff;text-decoration:none}.cagri .qr{width:15mm;height:15mm;flex:none}.cagri .vq{flex:none;position:relative;color:#fff;text-decoration:none;margin-left:-3mm}.cagri .vq i{position:absolute;left:-4mm;right:-4mm;top:100%;text-align:center;font-style:normal;font-size:6.5pt;margin-top:.5mm;white-space:nowrap}.cagri .il{font-size:9pt}.cagri{gap:4.5mm}
.gr{margin-top:3mm;margin-bottom:0}.gr h3{font-size:11pt;color:#0B2286;margin-bottom:2mm}.gr h3 span{font-weight:400;font-size:8.5pt;color:#5F6B76}
.gr div{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}.gr img{width:100%;aspect-ratio:2.3;object-fit:contain}.gr figure{margin:0;text-align:center}.gr figcaption{font-size:8pt;font-weight:600;color:#0B2286;margin-top:.5mm}
.bl{display:flex;gap:2mm;margin-top:6mm}
.bl span{flex:1;border:1.2px solid #1638C4;border-radius:2mm;padding:1mm;text-align:center;background:#fff}
.bl b{display:block;font-size:8pt;color:#0B2286;line-height:1.2}.bl i{display:block;font-style:normal;font-size:6.3pt;color:#5F6B76}
.sv .sicak{background:#fff7f1 url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%22120%22%20viewBox%3D%220%200%20120%20120%22%3E%3Cpath%20d%3D%22M23.0%2045.0c3.2%20-3.7%203.2%20-7.3%200%20-11.0s-3.2%20-7.3%200%20-11.0M30.0%2045.0c3.2%20-4.3%203.2%20-8.7%200%20-13.0s-3.2%20-8.7%200%20-13.0M37.0%2045.0c3.2%20-3.7%203.2%20-7.3%200%20-11.0s-3.2%20-7.3%200%20-11.0M82.8%2087.8c2.4%20-2.8%202.4%20-5.5%200%20-8.2s-2.4%20-5.5%200%20-8.2M88.0%2087.8c2.4%20-3.2%202.4%20-6.5%200%20-9.8s-2.4%20-6.5%200%20-9.8M93.2%2087.8c2.4%20-2.8%202.4%20-5.5%200%20-8.2s-2.4%20-5.5%200%20-8.2M88.8%2027.9c1.4%20-1.7%201.4%20-3.3%200%20-5.0s-1.4%20-3.3%200%20-5.0M92.0%2027.9c1.4%20-2.0%201.4%20-3.9%200%20-5.9s-1.4%20-3.9%200%20-5.9M95.2%2027.9c1.4%20-1.7%201.4%20-3.3%200%20-5.0s-1.4%20-3.3%200%20-5.0M22.5%20102.5c1.6%20-1.8%201.6%20-3.7%200%20-5.5s-1.6%20-3.7%200%20-5.5M26.0%20102.5c1.6%20-2.2%201.6%20-4.3%200%20-6.5s-1.6%20-4.3%200%20-6.5M29.5%20102.5c1.6%20-1.8%201.6%20-3.7%200%20-5.5s-1.6%20-3.7%200%20-5.5%22%20stroke%3D%22%23f07a3a%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20opacity%3D%22.2%22%2F%3E%3C%2Fsvg%3E") repeat;background-size:26mm 26mm;border-color:#ffd3b5}.sv .serin{background:#f1f9fe url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22120%22%20height%3D%22120%22%20viewBox%3D%220%200%20120%20120%22%3E%3Cpath%20d%3D%22M30.0%2032.0L44.0%2032.0M37.7%2032.0L41.1%2029.1M37.7%2032.0L41.1%2034.9M30.0%2032.0L37.0%2044.1M33.9%2038.7L38.1%2040.2M33.9%2038.7L33.1%2043.1M30.0%2032.0L23.0%2044.1M26.2%2038.7L26.9%2043.1M26.2%2038.7L21.9%2040.2M30.0%2032.0L16.0%2032.0M22.3%2032.0L18.9%2034.9M22.3%2032.0L18.9%2029.1M30.0%2032.0L23.0%2019.9M26.1%2025.3L21.9%2023.8M26.1%2025.3L26.9%2020.9M30.0%2032.0L37.0%2019.9M33.9%2025.3L33.1%2020.9M33.9%2025.3L38.1%2023.8M88.0%2078.0L97.7%2080.6M93.3%2079.4L96.2%2078.1M93.3%2079.4L95.1%2082.0M88.0%2078.0L90.6%2087.7M89.4%2083.3L92.0%2085.1M89.4%2083.3L88.1%2086.2M88.0%2078.0L80.9%2085.1M84.1%2081.9L83.8%2085.1M84.1%2081.9L80.9%2082.2M88.0%2078.0L78.3%2075.4M82.7%2076.6L79.8%2077.9M82.7%2076.6L80.9%2074.0M88.0%2078.0L85.4%2068.3M86.6%2072.7L84.0%2070.9M86.6%2072.7L87.9%2069.8M88.0%2078.0L95.1%2070.9M91.9%2074.1L92.2%2070.9M91.9%2074.1L95.1%2073.8M92.0%2022.0L97.2%2025.0M94.9%2023.6L96.7%2023.3M94.9%2023.6L95.5%2025.5M92.0%2022.0L92.0%2028.0M92.0%2025.3L93.2%2026.8M92.0%2025.3L90.8%2026.8M92.0%2022.0L86.8%2025.0M89.1%2023.6L88.5%2025.5M89.1%2023.6L87.3%2023.3M92.0%2022.0L86.8%2019.0M89.1%2020.3L87.3%2020.7M89.1%2020.3L88.5%2018.5M92.0%2022.0L92.0%2016.0M92.0%2018.7L90.8%2017.2M92.0%2018.7L93.2%2017.2M92.0%2022.0L97.2%2019.0M94.9%2020.3L95.5%2018.5M94.9%2020.3L96.7%2020.7M26.0%2096.0L32.9%2097.2M29.8%2096.7L31.7%2095.5M29.8%2096.7L31.2%2098.4M26.0%2096.0L28.4%20102.6M27.3%2099.6L29.3%20100.7M27.3%2099.6L26.6%20101.7M26.0%2096.0L21.5%20101.4M23.5%2098.9L23.5%20101.2M23.5%2098.9L21.3%2099.3M26.0%2096.0L19.1%2094.8M22.2%2095.3L20.3%2096.5M22.2%2095.3L20.8%2093.6M26.0%2096.0L23.6%2089.4M24.7%2092.4L22.7%2091.3M24.7%2092.4L25.4%2090.3M26.0%2096.0L30.5%2090.6M28.5%2093.1L28.5%2090.8M28.5%2093.1L30.7%2092.7%22%20stroke%3D%22%232aa7c9%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%20opacity%3D%22.16%22/%3E%3C/svg%3E") repeat;background-size:26mm 26mm;border-color:#bfe3f6}
.alt{position:absolute;left:16mm;right:16mm;bottom:9mm;font-size:7.5pt;color:#5F6B76;display:flex;justify-content:space-between;border-top:1px solid #E6EBF5;padding-top:2mm}"""


def sayfa(ad: str, s: dict, dil: str = "tr") -> str:
    m = METIN[dil]
    if dil == "en":
        s = {**s, **SAYFALAR_EN[ad]}

    def gorsel(k):
        g = GORSEL.get(ad, {}).get(k)
        if not g:
            return URUN[k][0]
        if g.startswith("c:"):
            return f"../varliklar/cesitler/{g[2:]}.jpg"
        return f"../gorseller/{g[2:] if g.startswith('g:') else g}.jpg"

    def urun_ad(k):
        return URUN_EN[k] if dil == "en" else URUN[k][1:]

    def servis(k):
        return SERVIS_EN[k] if dil == "en" else SERVIS[k][1:]
    urunler = "".join(f'<div class="u"><div class="r"><img src="{gorsel(k)}" alt=""></div><b>{e(urun_ad(k)[0])}</b>'
                      f'<span>{e(urun_ad(k)[1])}</span></div>' for k in s["urunler"])
    faydalar = "".join(f"<div><b>{e(a)}</b><p>{e(b)}</p></div>" for a, b in s["faydalar"])
    if s["servis"]:
        orta = '<div class="sv">' + "".join(
            f'<div class="k {k}"><img src="{SERVIS[k][0]}" alt=""><div><b>{e(servis(k)[0])}</b><p>{e(servis(k)[1])}</p></div></div>'
            for k in s["servis"]) + "</div>"
    else:
        orta = ('<div class="adim">' + "".join(f"<div><b>{i}. {e(a)}</b>{e(b)}</div>"
                                               for i, (a, b) in enumerate(m["adimlar"], 1)) + "</div>")
    baslik_gr, liste = GERCEK.get(ad, ("", []))
    if dil == "en":
        baslik_gr, ceviri = GERCEK_EN[ad]
        liste = [(g, ceviri.get(i, i)) for g, i in liste]
    gercek = "".join(f'<figure><img src="../varliklar/cesitler/{g}.jpg" alt="{e(i)}"><figcaption>{e(i)}</figcaption></figure>'
                     for g, i in liste)
    if gercek:
        orta += (f'<div class="gr"><h3>{e(baslik_gr)}</h3>'
                 f'<div style="grid-template-columns:repeat({len(liste)},1fr)">{gercek}</div></div>')
    cagri = s.get("cagri", m["cagri"])
    return (f'<!doctype html><html lang="{dil}"><head><meta charset="utf-8"><title>{e(PDF_BASLIK[ad][dil == "en"])} | HijyenLab</title>'
            f'<style>{CSS}</style></head><body><section class="s">'
            f'<div class="bas"><div class="ust"><img src="../varliklar/hijyenlab_logo.svg" alt="HijyenLab"><div class="et">{e(s["etiket"])}</div></div>'
            f'<h1>{e(s["baslik"])}</h1><p class="giris">{e(s["giris"])}</p></div>'
            f'<div class="ic"><div class="urunler">{urunler}</div><div class="f">{faydalar}</div>{orta}</div>'
            f'<div class="cagri"><div><span class="cip">{m["cip"]}</span><b>{e(cagri)}</b><p>{m["kosul"]}</p></div>'
            f'<div class="il"><a href="tel:+905425699869">{m["tel"]}</a><br><a href="mailto:info@hijyenlab.com">info@hijyenlab.com</a><br><a href="https://hijyenlab.com">hijyenlab.com</a></div>'
            f'<img class="qr" src="../varliklar/qr_hijyenlab_beyaz.svg" alt="{m["qr"]}">'
            f'<a class="vq" href="{VIDEO_URL}"><img class="qr" src="../varliklar/qr_video_beyaz.svg" alt="{m["video_qr"]}"><i>{m["video"]}</i></a></div>'
            f'<div class="alt"><span>İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.</span>'
            f'<span>{m["ornek"] if ad in ORNEK_KARTLI else m["izin"]}</span></div>'
            f"</section></body></html>")


if __name__ == "__main__":
    CIKTI.mkdir(exist_ok=True)
    for ad, s in SAYFALAR.items():
        (CIKTI / f"{ad}.html").write_text(sayfa(ad, s), encoding="utf-8")
        (CIKTI / f"{ad}_en.html").write_text(sayfa(ad, s, "en"), encoding="utf-8")
    print("hazır:", ", ".join(SAYFALAR))
