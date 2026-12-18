# Levant Digital · 5. tur denetimi (18 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/levant/` (aşağıda yalnız dosya adı yazılıdır).
Ölçüm betikleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/levant/` (`olcu.js`, `font2.js`, `eposta.js`, `genel.js`, `perf.js`).

## Kimiz

- Körfez ve Orta Doğu pazarına, Arapça ve sağdan sola (RTL: yazının sağdan başlayıp sola aktığı düzen) siteler yapan ajansız.
- Bu turda baktığımız sayfalar: Arapça ana sayfa (`ana-sayfa/ar/`), 6 Arapça ürün sayfası, Arapça blog listesi ve 21 Arapça yazı.
- Ekran boyutları: telefon 360 ve 390 px, tablet 820 px, masaüstü 1280 px.
- Teslim paketinde baktıklarımız: `sayfalar.json` (eklenti verisi), `paylasim/` görselleri, `WEBMASTER_TALIMATI.txt`, `hijyenlab-google-sema.html`, `hijyenlab-ana-sayfa-ar.html`.
- Ölçümleri tarayıcıdaki gerçek harf konumlarıyla yaptık. Örneğin bir ölçüde "25" sayısının ekranda "30"un solunda mı sağında mı durduğunu tek tek kontrol ettik.

## O gün ne demiştik

- **9 Aralık (2. tur), puan 7,6 / 10.** Toplam 24 bulgu yazmıştık. En önemlileri:
  - 01: Arapça ana sayfada 30 ölçü ve aralık ifadesinin 30'u da ters görünüyordu (yüksek).
  - 02: Arapça paylaşım görseli İngilizceydi (yüksek).
  - 03: Satış dili Türkiye'ye dönüktü, Körfez'e yönelik kanıt yoktu (yüksek).
  - 04: Ürün ve blog sayfalarında paylaşım görseli yoktu.
  - 05: Blog tarih satırı karışık okunuyordu.
  - 06: H1 (sayfanın ana başlığı) "اختيار…" doğal değildi.
  - 07: Form olayı (`hl_form`) Analytics'te önemli etkinlik değildi.
  - 08: Körfez'de aranan "فوطة" kelimesi sitede hiç yoktu.
  - 09: Ürünün alkolsüz olduğu yazmıyordu.
  - 10: Oshibori iki farklı yazımla geçiyordu.
  - 11: LinkedIn yoktu.
  - 12: Arapça yazılar 10,5–11,5 px'ti.
  - 14–24: Küçük RTL ve erişilebilirlik işleri.
- **12 Aralık (4. tur, uzmanlık masaları).** Bizim alanımızı ilgilendiren iki madde vardı:
  - Arapça yazı tipi dosyası hiç yüklenmiyordu.
  - Arapça blogun ilk ekranında Türkçe yazılı bir paket görseli vardı.
- **Ortak rapor (K1).** Arapça ölçülerin ters görünmesi sitenin "kritik" bulgularından biri sayılmıştı.

## Bugün ne gördük (eski bulgu tablosu)

| No | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | AR ana sayfada ölçüler ters | **Kısmen** (neredeyse tamamı düzeldi) | `olcu.js`, 390 px: ana sayfada 14 ölçü ifadesinin yalnız 1'i ters. Ters olan, BM41 kartındaki "70–80". 6 ürün sayfasında ve 22 blog sayfasında ters ölçü 0. `ar-bm41-kart-70-80.png` |
| 02 | AR paylaşım görseli İngilizce | **Düzeldi** | `sayfalar.json`: `/ar/` → `hijyenlab-paylasim-1200x630-ar.jpg`. Görselde Arapça paket var (`pay-hijyenlab-paylasim-1200x630-ar.jpg`) |
| 03 | Satış dili "Türkiye'nin tercihi" | **Kısmen** | AR ana sayfada "تركيا" yalnız adres ve KVKK metninde geçiyor (`genel.js`). Yeni H1 "مُصنِّع…". Başlıkta "إنتاج معتمد وتصدير إلى جميع الدول" yazıyor. Körfez'e özel bir kanıt (ülke ya da referans) hâlâ yok: 29 sayfada Körfez ülke adı 3 kez geçiyor, o da yalnız örnek cümlelerde |
| 04 | Ürün ve blog sayfalarında paylaşım görseli yok | **Düzeldi** | `sayfalar.json`: 319 sayfanın 319'unda `paylasim` dolu. Arapça 29 sayfanın hepsinde `-ar` görseli var. `pay-paylasim-rulo-ar.jpg` |
| 05 | Blog tarih satırı karışık | **Düzeldi** | Yazar ve tarih ayrı `<bdi>` içinde (`bdi`: içindeki metni çevresinden yalıtan etiket): `<bdi><span class="hl-yazar">فريق الإنتاج في HijyenLab</span></bdi> · <bdi><time>6 ديسمبر 2026</time></bdi>`. `ar-blog-tarih-390.png` |
| 06 | H1 "اختيار أبرز…" | **Düzeldi** | Yeni H1: "مُصنِّع المناشف والمناديل المبللة و Oshibori بشعاركم" (`ar-home-390-ilk.png`) |
| 07 | `hl_form` önemli etkinlik değil | **Düzeldi** | `WEBMASTER_TALIMATI.txt` 108 ("Form dönüşümü → hl_form") ve 243 (GA4 → Etkinlikler: hl_form, …) |
| 08 | "فوطة / فوط معطرة" arama terimleri yok | **Duruyor** | 29 Arapça sayfada "فوط" 0 kez, "مناديل معطرة" 0 kez geçiyor |
| 09 | Alkolsüz bilgisi yok | **Duruyor** | "خالية من الكحول" / "بدون كحول" 0 kez. "كحول" yalnız kolonya ve IFRA yazılarında geçiyor |
| 10 | Oshibori iki yazımla | **Kısmen** | Latin "Oshibori" 201 kez, "أوشيبوري" 3 kez. Bu 3 yer: ana sayfa alt menüsü ve Oshibori ürün sayfasında 2 cümle. Ana sayfanın Google açıklamasında da "والأوشيبوري" var |
| 11 | LinkedIn yok | **Duruyor** | Sitede LinkedIn bağlantısı 0. Başlık kodundaki şemanın `sameAs` alanında yalnız Instagram ve X var (`hijyenlab-baslik-kodu.html`) |
| 12 | Arapça yazılar 10,5–11,5 px | **Kısmen** | "الأكثر طلبًا" rozeti 10,5 → 11 px oldu. Pantone notu ve "جديد" 12 px. Diğer bütün Arapça metinler 13 px ve üstünde (`genel.js`, 4 genişlikte aynı) |
| 13 | Atölye farklı yazı tipi, ağır | **Kapsam dışı** (atölyenin içi başka ekibin işi) | Ana sitedeki kutu Arapça ve sağdan sola. Adım görselinde 1. adım sağda, oklar sola bakıyor (`p390-01.png`). Bağlantı `cok-dil/yd/?lang=ar` |
| 14 | "Yukarı çık" düğmesi RTL'de sağda | **Düzeldi** | Tablet ve masaüstünde x=20 (solda), telefonda gizli |
| 15 | Unvan sonundaki nokta sola kaçıyor | **Düzeldi** | `<bdi dir="ltr">İKA … Ltd. Şti.</bdi>` |
| 16 | Atölyede geri oku ters | **Kapsam dışı** (atölye kodu) | Ana sitedeki "بملء الشاشة ↖" oku doğru yöne bakıyor |
| 17 | Pantone dipnotu 3,08:1 kontrast | **Düzeldi** | Renk artık `rgb(95,107,118)`, beyaz zeminde yaklaşık 5,4:1 |
| 18 | "صفحة المنتج" bağlantısı 19 px yüksek | **Düzeldi** | Bağlantı artık "التفاصيل ←", boyutu 82×44 px |
| 19 | Form uyarıları tarayıcı dilinde | **Düzeldi** | Uyarılar sayfa dilinde: boş alanda "يُرجى ملء هذا الحقل." (İngilizce tarayıcıyla denendi) |
| 20 | Tablette hero satırı yapışık | **Düzeldi** | 820 px'te o satır yok, boşluklar düzgün (`ar-home-820-ilk.png`) |
| 21 | "View in English" şeridi | **Düzeldi** | Kapatılınca tercih tarayıcıda saklanıyor (`hl-dil-secim`). Testte hero'yu itmedi |
| 22 | Şema Türkçe, JavaScript ile ekleniyor | **Kısmen** | `hijyenlab-google-sema.html`: her dilin ana sayfasına `inLanguage:"ar"` ile ayrı WebSite bloğu var. Şirket açıklaması tek ve Türkçe. Başlık kodu şemayı hâlâ `createElement('script')` ile ekliyor |
| 23 | Ürün sayfasında GCC teslim bilgisi yok | **Düzeldi** (kullanıcının teslim süresi kararı içinde) | Rulo sayfasında "التسليم إلى كل دول العالم" ve "نحو 25 يومًا… لا تشمل مدة الشحن الدولي" yazıyor. SSS'de EXW/FCA/FOB/CIF/DAP var |
| 24 | Görsel ve yazı tipi ağırlığı, paylaşım düğmesi | **Kısmen** | Blog yazısının toplam boyutu 324 KB, yazı tipi 146 KB (eskiden 219 KB). Paylaşım düğmesi yok ama yazıda WhatsApp iletişim bağlantısı var |
| 12.12 | Arapça yazı tipi yüklenmiyor | **Kısmen** | Noto Sans Arabic 400/600 yükleniyor; ürün ve blog sayfalarında Arapça harflerin %99'u bu yazı tipiyle çiziliyor. Ana sayfada ise düz metin hâlâ sistem yazı tipine düşüyor (yeni bulgu Y1) |
| 12.12 | AR blogda Türkçe paket görseli | **Düzeldi** | Blog görselleri artık Arapça sürümler (`ar-custom-printed-rolled-wet-towel-…webp`, `ar-rolled-wet-towel-pack.webp`) |

**Özet:** 26 maddenin 14'ü düzeldi, 7'si kısmen düzeldi, 3'ü duruyor, 2'si kapsam dışı. Bunlardan biri (01) ortak raporda kritik sayılmıştı ve artık pratikte çözülmüş durumda.

## Yeni bulgular

### Y1 · Arapça ana sayfada düz metin Noto Sans Arabic yerine cihazın yazı tipiyle görünüyor (orta)

- **Nerede:** `ana-sayfa/ar/`. Teslimdeki `hijyenlab-ana-sayfa-ar.html` dosyası da aynı yazı tipi tanımlarını kullanıyor.
- **Ölçüm** (`font2.js`; Chrome'un hangi harfi hangi yazı tipiyle çizdiğini sayan aracı):
  - Ana sayfadaki Arapça harflerin yaklaşık %40'ı (2.032 harf) sistem yazı tipiyle çiziliyor. Linux'ta bu DejaVu Sans, Windows ve telefonda başka bir yazı tipi olur.
  - Sadece kalın başlıklar Noto Sans Arabic ile çiziliyor.
  - Sorunlu öğe sayısı 95. Örnekler: hero altındaki güven cümlesi (`p.hl-guv`), H1'in ikinci satırı (`.hl-h1-alt`), ürün kartlarındaki ölçü satırı (`p.hl-olcu`), "بدون طباعة" kutusu.
  - Ürün sayfasında ve blogda aynı oran yalnız 15–30 harf; o da sadece "içeriğe atla" bağlantısı.
- **Nedeni:** Bu öğelerin yazı tipi sırası `Blinker, HLYedek, Helvetica, Arial` ve içinde "Noto Sans Arabic" yok. Blinker adına bağlanan Arapça yedek (300–500 kalınlık) Chrome'da hiç yüklenmiyor; testte durumu "unloaded" çıktı. Ürün ve blog sayfalarının stilinde "Noto Sans Arabic" açıkça yazılı olduğu için orada sorun yok.
- **Sonuç:**
  - Aynı ekranda başlık Noto ile, hemen altındaki cümle başka bir yazı tipiyle görünüyor.
  - 12 Aralık'ta Arapça yazı tipi eklendi, ama vitrin sayfası olan ana sayfada bu kazancın yarısı kayboluyor.
  - Dosya zaten indiriliyor, yani ek bir yük de yok.
- **Kanıt:** `ar-h1-yazi-tipi-karisik.png`, `ar-home-390-ilk.png`.
- **Öneri:** Ana sayfa stilindeki yazı tipi sıralarına (`Blinker, HLYedek, …`) yalnız Arapça sayfa için "Noto Sans Arabic" ekleyin. Örnek: `html[lang=ar] body, html[lang=ar] .hl-* {font-family: Blinker, "Noto Sans Arabic", …}`. Ardından `font2.js` ile ana sayfadaki sistem yazı tipi sayısının 0'a indiğini doğrulayın.

### Y2 · İlk ekrandaki e-posta kartında adres "info@" yerine "‎@info" görünüyor (orta)

- **Nerede:** `ana-sayfa/ar/`, hero'daki e-posta kartı. Sorun 390 px ve 1280 px'te var, 820 px'te adres tek satıra sığdığı için yok. Teslimdeki `hijyenlab-ana-sayfa-ar.html` dosyasında da var (`info@<wbr>hijyenlab.com`, 1 yer).
- **Ne oluyor:**
  - Kaynak metin `info@<wbr>hijyenlab.com`. `<wbr>`, tarayıcıya "gerekirse burada satır kır" diyen işaret.
  - Satır "@" işaretinden sonra kırılınca bu işaret sağdan sola düzende satırın sol başına kayıyor.
  - Ekranda ilk satırda "@info", ikinci satırda "hijyenlab.com" görünüyor.
- **Neden önemli:**
  - Bu kart, kullanıcının kararıyla birinci iletişim kanallarının yanında, ilk ekranda duruyor.
  - Adresi gözle okuyup yazan Körfez alıcısı yanlış adres yazabilir.
  - Sayfadaki diğer 4 e-posta yazımı düzgün (`eposta.js`: 4 genişlikte bozuk 0).
- **Kanıt:** `ar-eposta-kart-390.png`, `ar-home-1280-ilk.png`.
- **Öneri:** Yalnız Arapça sayfada adresi `<bdi dir="ltr">info@<wbr>hijyenlab.com</bdi>` içine alın ya da `<wbr>` işaretini kaldırın. Böylece "@" kendi satırında kalır.

### Y3 · BM41 kartında "70–80" hâlâ yalıtılmamış (düşük)

- **Nerede:** `ana-sayfa/ar/`, ısıtıcı kartı: "يحافظ على المناشف المبللة ساخنة عند نحو 70–80 درجة مئوية".
- **Durum:**
  - Bu metin `<bdi>` içinde değil. Ölçümde sitedeki ters ölçülerden kalan tek örnek bu (`olcu.js`).
  - Aynı sayfanın sıcak/soğuk kutusunda ve ürün sayfasında aynı ifade `<span dir="ltr">`/`<bdi>` içinde ve düzgün.
  - Teslim dosyasında da bu satır yalıtılmamış.
- **Kanıt:** `ar-bm41-kart-70-80.png`.
- **Öneri:** `<bdi dir="ltr">70–80</bdi>`.

### Y4 · Bazı ölçü aralıkları satır sonunda ikiye bölünüyor (düşük)

- **Nerede:** 360–390 px'te 4 sayfa:
  - `sayfa/ar/oshibori/` ("60–70")
  - `sayfa/ar/hot-towel-warmer/` ("70–80")
  - `sayfa/ar/blog/wet-wipe-and-wet-towel-sizes/` ("60–70")
  - `sayfa/ar/blog/monthly-wet-towel-needs-for-restaurants/` ("8 × 200")
  - `sayfa/ar/blog/wet-towel-quote-checklist/` ("3 × 30")
  - `sayfa/ar/blog/scented-wet-towel-or-cologne-wipe/` ("70–80")
- **Durum:** Bu ifadeler `<bdi>` içinde ve yönleri doğru, ama satır kısa çizginin ya da "×" işaretinin yanından kırılıyor. Sağdan sola düzende iki parça farklı satırlara düşünce okuması zorlaşıyor (`olcu.js`, "bolunmus").
- **Öneri:** Ölçü `bdi`'lerine `white-space:nowrap` ekleyin.

### Y5 · Ana sayfa alt menüsünde ürün adı "أوشيبوري", sitenin geri kalanında "Oshibori" (düşük)

- **Nerede:** `ana-sayfa/ar/` alt menüsü. Aynı yazım Oshibori ürün sayfasında 2 cümlede ve `/ar/` Google açıklamasında ("…والأوشيبوري…", `sayfalar.json`) da var.
- **Durum:** Sitede seçilen kural, Arapça sayfalarda Latin harfli "Oshibori" (201 kez). Üst menü ve H1 de bu kurala uyuyor.
- **Öneri:** Alt menüyü ve Google açıklamasını "Oshibori" yapın.

### Y6 · Rulo kartında ve "بدون طباعة" kutusunda binlik ayracı ile sayıların sırası karışık okunuyor (düşük)

- **Nerede:** `ana-sayfa/ar/`. Örnekler: "14,400 في الباليت" ve "المطوية 625 · Oshibori 250 · المناديل 1,000".
- **Durum:**
  - Sayılar doğru sırada duruyor, ama Arapçada virgül ondalık işareti olarak da okunabiliyor ("14,400" → 14,4).
  - Latin harfli "Oshibori 250" sağdan sola satırda "250 Oshibori" sırasına giriyor ve öbür ürünlerin "isim + sayı" düzeniyle uyuşmuyor (`p390-01.png`).
- **Öneri:** Yalnız Arapçada binlik ayracını kaldırın ("14400") ya da ince boşluk kullanın ("14 400"). "Oshibori 250" kısmını `bdi` ile yalıtın.

## Güçlü yönler

- **Ölçüler:** 6 Arapça ürün sayfası ve 22 blog sayfasındaki toplam 200'ü aşkın ölçünün hiçbiri ters değil. Ana sayfada 30/30 olan ters ölçü sayısı 1/14'e indi. Ortak raporun kritik maddesi pratikte kapandı.
- **Paylaşım:** Arapça bağlantı WhatsApp'ta paylaşılınca 29 sayfanın her birinde Arapça yazılı, sağdan sola düzgün bir kart çıkacak. Ürün kartındaki ölçü de doğru sırada (`pay-rulo-olcu.png`). Körfez'de paylaşım en çok WhatsApp'tan yapıldığı için bu en büyük kazanç.
- **Yön ve düzen:** RTL ayrıntıları tek tek işlenmiş:
  - Blog yazar ve tarih satırı, şirket unvanı ve telefon numarası (`⁦+90 542…⁩`) yalıtılmış.
  - "Yukarı çık" düğmesi solda.
  - Atölye kutusundaki adım okları sağdan sola dizilmiş.
  - Menü açılır listesi sağa hizalı (`ar-menu-1280.png`).
- **Konumlandırma:** "Türkiye'nin otelleri" dili kalktı. İlk ekranda Orta Doğu tarzı bir otel fotoğrafı ve uluslararası zincirlerin paketleri var. Hero metni artık "üretici" diye başlıyor.
- **Dil:** Form uyarıları Arapça. Dil öneri şeridi kapatılınca bir daha çıkmıyor.
- **Arapça blog görselleri:** Türkçe paket görselinin yerine Arapça sürümler gelmiş.
- **Hız:** 360 px'te ölçümler:
  - Ana sayfa: 56 istek, 1,28 MB, LCP 0,13 sn (LCP: sayfanın en büyük öğesinin ekrana gelme süresi), CLS 0,002 (CLS: sayfa kayması).
  - Ürün sayfası: 559 KB.
  - Blog yazısı: 324 KB.
  - Konsol hatası yok. Hiçbir genişlikte yatay kaydırma yok.
- **Ölçüm:** Form dönüşümü webmaster talimatında önemli etkinlik olarak yer alıyor.

## Puan: o gün → bugün

**7,6 → 8,6 (+1,0)**

- **Puanı yükseltenler:**
  - O gün puanı en çok düşüren üç yüksek bulgu çözüldü: ters ölçüler, İngilizce paylaşım kartı ve Türkiye'ye dönük satış dili (ilk ikisi tamamen, üçüncüsü büyük ölçüde).
  - 308 sayfaya dile özel paylaşım görseli eklendi.
  - Düşük önemdeki RTL ve erişilebilirlik işlerinin neredeyse hepsi kapandı.
- **9'a çıkmasını engelleyenler:**
  - Ana sayfanın düz metninin Arapça yazı tipine bağlanmamış olması (Y1).
  - İlk ekrandaki e-posta adresinin bozuk görünmesi (Y2).
  - Körfez'in arama dili ("فوطة", "مناديل معطرة") ve "alkolsüz" bilgisi hâlâ yok.
  - Y1, Y2 ve Y3 birkaç satırlık işler. Bunlar düzeltilirse puan 9'a çıkar.

## Tek cümlelik görüş

Arapça site artık Körfez'deki bir otel satın almacısına güvenle gösterilebilir; ana sayfanın düz metnini Noto Sans Arabic'e bağlamak ve ilk ekrandaki e-posta adresini yalıtmak kalan en görünür iki iş.
