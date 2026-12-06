# HijyenLab yeni site denetimi: Firma 3 (Sosyal medya ve marka ajansı)

Denetim tarihi: 6 Aralık 2026
Kapsam: `/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/teslim/` (11 ana sayfa, 66 ürün sayfası, 154 blog sayfası, başlık kodu, şema, SEO dosyaları, llms.txt, webmaster talimatları). Hiçbir dosya değiştirilmedi.
Yöntem: Kaynak kodu okuduk, metin çıkarıp saydık ve görselleri tek tek açtık. Playwright ile 1440 px masaüstü ve 390 px telefon boyutunda ekran görüntüsü aldık; örneklem TR, EN, AR (RTL), RU, DE, EL ve FR. Telefon koşulunda hız ölçümü yaptık (CPU 4 kat yavaşlatıldı, ağ yaklaşık 1,6 Mb/sn ve 150 ms gecikme). Arama motorlarının resmî kaynaklarını taradık.
Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim5/f3/` (aşağıda kısaca `f3/` diye geçer).

Ekip (kısaltmalar): **KD** Kreatif direktör · **GT** Grafik tasarımcı ve fotoğraf editörü · **SMS** Sosyal medya stratejisti · **MY** Metin yazarı · **WG** Web geliştirici · **SEO** SEO ve performans pazarlama uzmanı

---

## 1. Kısa özet ve genel not

Teslim paketi teknik olarak özenli. 11 dilin her birinde ambalaj görselleri kendi dilinde hazırlanmış. İç bağlantıların tamamı tutarlı; kırık görsel ya da kırık bağlantı bulmadık. Sıkıştırma ve tembel yükleme iyi yapılmış. Çerez izni Consent Mode v2 ile kurulmuş. Ürün bilgisi (ölçü, en az adet, palet, süre) sayfalar ve diller arasında tutarlı.

Marka ve dönüşüm açısından ise ciddi açıklar var:
- **Ürünün gerçek fotoğrafı yok.** Tesis, ekip ve sahada kullanım fotoğrafı da yok. Sahne fotoğrafları gerçek otellerin ve kurumların CC lisanslı fotoğrafları; fotoğrafçı adı gösterilmediği için lisans koşulu yerine gelmiyor.
- **Arapça sayfalarda ciddi bir yatay kaydırma hatası var.**
- **Asıl teklif aracı (Tasarım Atölyesi) talep kaydetmiyor.**
- Yabancı diller için tek bir İngilizce paylaşım görseli var; 220 alt sayfa için paylaşım görseli tanımlanmamış.
- Blog metinlerinde yapay zekâ kalıpları belirgin. Özgün bilgi ise azımsanmayacak düzeyde.

| Alan | Not (10 üzerinden) | Kısa gerekçe |
|---|---|---|
| Görsel | 6 | Ambalaj mockup'ları dile özel ve temiz, sıkıştırma çok iyi. Ama gerçek ürün ve tesis fotoğrafı yok, sahne fotoğrafları ürünle ilgisiz ve lisans atfı eksik. |
| Tasarım | 7 | Kobalt kimlik tutarlı, mobil düzen düzgün. Arapça yatay taşma, düşük kontrastlı sekmeler ve Kiril/Yunan/Arap harflerinde marka fontunun düşmesi sorun. |
| Yazılım | 6,5 | Temiz, kendi içinde yeterli kod. Ama honeypot RTL'yi bozuyor, atölye talep kaydetmiyor, alt sayfalarda olay ölçümü yok. |
| Metin | 6,5 | Net ve sayısal. Ama kanıtsız üstünlük iddiaları, kalıp girişler ve aynı bilgilerin aşırı tekrarı var. |
| SEO | 6 | Başlık/açıklama dosyaları ve adres yapısı iyi. Ama görseller github.io'da, ürün şeması yok, `inLanguage: ja` hatası, SSS zengin sonucu beklentisi gerçek dışı. |
| Yapay zekâ metni riski | Orta | Ceza riski düşük. Ama "insan deneyimi" izi zayıf (yazar, tarih, saha fotoğrafı, müşteri vakası yok). |
| **Genel** | **6,4** | Teknik temel sağlam; marka güveni ve sosyal medyadan gelen ziyaretçinin dönüşümü için en önemli eksik gerçek görseller ve çalışan bir teklif akışı. |

---

## 2. Bulgular

### Kritik

**F3-01 · Yazılım/Tasarım · Kritik · Arapça sayfa telefonda boş görünüyor ve 10.000 px yatay kayıyor**
- Konum: `hijyenlab-ana-sayfa-ar.html` satır 1187 (bütün dillerde aynı kod var; TR'de satır 1203): `<input type="text" name="hl-web" … style="position:absolute;left:-9999px;…">`
- Kanıt: RTL'de (`<html dir="rtl">`) belge genişliği masaüstünde 11.439 px, telefonda 10.389 px oluyor (görünür alan 1440 ve 390 px). Telefonda ilk ekran tamamen beyaz: `f3/ana-ar-tel-ust.png`. Gizli alan `right:-9999px` yapılınca sorun kayboluyor: `f3/ana-ar-duzeltilmis-tel-ust.png`. Sebep, RTL'de sola taşan içeriğin kaydırılabilir alana girmesi. Temanın `overflow-x:hidden` verip vermediği doğrulanmadı.
- Öneri: Tuzak alanı `left:-9999px` yerine `position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%)` ile gizleyin ya da form kapsayıcısına `position:relative;overflow:hidden` verin. 11 dosyada düzeltip AR sayfasını gerçek telefonda test edin.
- Bulan: WG

**F3-02 · Yazılım/Dönüşüm · Kritik · Ana çağrı "Logonuzla fiyat alın" talep kaydetmeyen bir deneme sürümüne gidiyor**
- Konum: `hijyenlab-ana-sayfa-tr.html` içinde `<iframe class="hl-cerceve" data-src="https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/">`. `SUNUCU_IHTIYAC_LISTESI.txt` satır 4–5: "talep kaydı ve e-posta kapalı ('Yerel önizleme hazır. Gönderim yapılmadı.' yazıyor)".
- Kanıt: Sayfada atölyeye giden 10 bağlantı (`#hl-atolye-uygulama`) var ve metin "fiyat teklifiniz anında hazır" diyor. Kurulum bitmeden atölyeden gelen talepler kayboluyor.
- Öneri: Atölye kendi alt alanında çalışana kadar ana çağrıyı "Logonuzu WhatsApp'tan gönderin, 2 saatte görsel ve fiyat" akışına çevirin ya da atölye sonucunu WhatsApp'a aktarın. Instagram ve LinkedIn reklamlarını bu kurulum bitmeden başlatmayın.
- Bulan: SMS (WG doğruladı)

**F3-03 · Görsel/Hukuk · Kritik · Sahne fotoğrafları CC BY / CC BY-SA lisanslı, ama fotoğrafçı adı ve lisans gösterilmiyor**
- Konum: Açılış fotoğrafları `gorseller/*-otel-logolu-islak-havlu-*.webp`. Kaynak listesi `calisma/acilis/otel-dil/tum-adaylar-kaynaklar.txt` ve `kaynak.json`. Örnek: en → "St Pancras Renaissance London Hotel · LepoRello · CC BY-SA 3.0"; ar → "Hilton Ras Al Khaimah · greger.ravik · CC BY 2.0".
- Kanıt: Teslim HTML'lerinde "CC BY", "Flickr", "Wikimedia" ya da fotoğrafçı adı geçmiyor (grep sonucu boş). `NOTLAR.md` satır 305: "fotoğrafçı adları sitede gösterilmeyecek". CC BY ve BY-SA lisansları atıf şartı koşar; atıf olmadan kullanım lisans ihlalidir. Sorumluluğu müşterinin üstlenmesi ihlali ortadan kaldırmaz.
- Öneri: Ya atıfı ekleyin (fotoğrafın köşesinde küçük bir "Foto: Ad · CC BY 2.0" yazısı yeter; `kaynak.json` bu metinleri zaten hazırlamış) ya da fotoğrafları HijyenLab'ın kendi çekimleriyle değiştirin (bkz. F3-05).
- Bulan: GT

**F3-04 · Görsel/Marka · Kritik · Gerçek otel ve kurum markaları, ilişki ima eden sahnelerle kullanılıyor**
- Konum: Açılış slaytı. TR'de Sheraton, Swissôtel, Rixos, Mövenpick paketleri tanınabilir bir otel fotoğrafının üzerinde duruyor (`f3/ana-tr-masa-ust.png`). AR'de Hilton paketi Hilton Ras Al Khaimah fotoğrafının üzerinde (`f3/ana-ar-duzeltilmis-tel-ust.png`). "Resmi kurumlarda" karesinde Avrupa Parlamentosu genel kurul salonu var (`gorseller/resmi-kurum-logolu-islak-havlu-1200.webp`; görsel inceleme: `f3/kontak-sahne.jpg`).
- Kanıt: `NOTLAR.md` satır 249'da yalnızca Avrupa Parlamentosu için izin kaydı var. Otel zincirlerinin logo kullanım izni dosyalarda bulunamadı (doğrulanmadı). Görsel kurgu "bu otel bizim müşterimiz" algısı yaratıyor. Hilton ve Sheraton gibi uluslararası zincirlerin marka kuralları genelde yazılı onay ister.
- Öneri: Her marka için yazılı izni dosyalayın. İzni olmayan logoları "örnek müşteri ambalajı" bölümünden çıkarın. Paketi, aynı markaya ait olmayan bir otel fotoğrafıyla eşleştirmeyin.
- Bulan: KD

### Yüksek

**F3-05 · Görsel/Güven · Yüksek · Ürünün, tesisin ve ekibin tek bir gerçek fotoğrafı yok**
- Konum: Bütün sayfalar. Ürün görselleri 3B mockup (`f3/kontak-urun.jpg`). Sahne fotoğraflarında ürün yok (`oshibori-otel.webp`, `oshibori-havayolu.webp`, `oshibori-yat-tekne.webp`, `restoran-…`; `f3/kontak-sahne.jpg`).
- Kanıt: "Tüm ürünlerimizi kendi tesisimizde üretiyoruz", "Kendi bünyemizde baskı", "Flekso baskı hattımız" denilen bölümlerde fotoğraf yok. Oshibori sahne fotoğraflarında oshibori görünmüyor (boş uçak koltuğu, yelkenli, otel lobisi).
- Öneri: Yarım günlük bir çekim yapın. Baskı hattı, klişe, paketleme, numune kutusu, ısıtıcıdan buhar çıkan sıcak havlu ve gerçek müşteri masaları. Bu çekim Instagram içerik takvimini de 2–3 ay besler.
- Bulan: KD

**F3-06 · Sosyal/OG · Yüksek · 9 dil İngilizce paylaşım görseli alıyor; 220 alt sayfa için paylaşım görseli tanımlanmamış**
- Konum: `WEBMASTER_TALIMATI.txt` 4b ("yabancı dillerde hijyenlab-paylasim-1200x630-en.jpg"). `yeni-sayfalar/seo-basliklar-ve-adresler.txt` ve blog SEO dosyalarında sosyal görsel satırı yok. HTML'lerde `og:` etiketi yok (grep sonucu boş).
- Kanıt: AR, RU, EL, BG, DE ve diğer sayfalar WhatsApp, LinkedIn ya da Instagram DM'de paylaşılınca İngilizce kart çıkacak. Ürün ve blog sayfalarında Yoast ya sayfadaki ilk görseli seçecek ya da logoyu gösterecek (doğrulanmadı, tema ayarına bağlı).
- Öneri: 11 dilde ana sayfa kartı hazırlayın. Ürün sayfaları için ürün başına bir kart yeter; dile göre yalnızca başlık değişir (6 ürün × 11 dil şablondan üretilebilir). Blog yazıları için öne çıkan görsel kuralını talimata ekleyin.
- Bulan: SMS

**F3-07 · Görsel/OG · Yüksek · Paylaşım görseli asıl ürünü (logolu paketi) göstermiyor**
- Konum: `hijyenlab-paylasim-1200x630.jpg`, `-en.jpg`
- Kanıt: Görselin sağ yarısında baskısız, paketsiz bir pamuklu havlu ve yeşil çay yaprağı var. Satılan şey "logolu, tek tek paketli" ürün ama kartta paket ve müşteri logosu görünmüyor. Logo 1200 px genişlikte sol üstte; WhatsApp önizlemesinde kare kırpılınca logo ve başlık kesiliyor (WhatsApp ve LinkedIn kare kırpar; bu kart için ayrıca doğrulanmadı).
- Öneri: Kartta "senin logon burada" fikrini gösterin: sıcak havlu ve önünde logolu paket. Önemli öğeleri ortadaki 630×630 alana toplayın.
- Bulan: GT

**F3-08 · Metin/Hukuk · Yüksek · Kanıtsız üstünlük iddiası: "Türkiye'nin en iyi ıslak havlusu"**
- Konum: `hijyenlab-ana-sayfa-tr.html` satır 816; `hijyenlab-numune-bolumu.html`
- Kanıt: "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin". `NOTLAR.md` satır 230'da bunun "kanıtlı ifade" ile değiştirileceği yazıyor; TR'de kalmış (EN'de "trusted by top hotels"). Kanıtlanamayan "en iyi" ifadesi Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği açısından risklidir.
- Öneri: "Sheraton, Swissôtel, Rixos ve Mövenpick'in tercih ettiği ıslak havluyu ücretsiz deneyin" (izinler alındıysa).
- Bulan: MY

**F3-09 · Metin · Yüksek · "Her ülkeye ihracat" iddiası listeyle çelişiyor**
- Konum: `hijyenlab-ana-sayfa-tr.html` satır 747 ve SSS. EN "Exporting to every country", "We export to every country".
- Kanıt: Hemen altında 25 ülkelik liste var. "Her ülkeye" ifadesi ölçülebilir değil; okuyan için güven kırıcı.
- Öneri: "25 ülkeye ihracat" ya da "Avrupa, Körfez ve Orta Asya'da 25 ülke".
- Bulan: MY

**F3-10 · SEO · Yüksek · Görseller github.io'dan yükleniyor**
- Konum: Bütün ana sayfalar, `https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/hl-gorsel/` (her ana sayfada 104–105 adres). Şemadaki logo da aynı alan adında.
- Kanıt: Görsel arama değeri hijyenlab.com'a değil kişisel bir GitHub hesabına gidiyor. Hesap ya da depo değişirse görsellerin tamamı kırılır. GitHub Pages kullanım koşulları ticari işletmenin ücretsiz barındırılmasını kısıtlıyor (sitenin bu kapsama girip girmediği doğrulanmadı). Ürün ve blog sayfaları zaten `/wp-content/uploads/` kullanıyor; düzen karışık.
- Öneri: Ana sayfa görsellerini de `/wp-content/uploads/hijyenlab-ana-sayfa/` altına taşıyın (EK talimatta bu yol zaten anlatılıyor) ve adresleri tek seferde değiştirin.
- Bulan: SEO

**F3-11 · SEO · Yüksek · Türkçe Oshibori yazısının şemasında dil "Japonca"**
- Konum: `blog/02-oshibori-nedir.html` satır 101: `"@type": "FAQPage", … "inLanguage": "ja"` ve `"BlogPosting" … "inLanguage": "ja"`
- Kanıt: Diğer 219 dosyanın tamamında dil doğru (komutla kontrol edildi). Bu dosyada sayfadaki `lang="ja"` span'i büyük olasılıkla dil tespitini yanıltmış.
- Öneri: İki yerde de `"tr"` yapın.
- Bulan: SEO

**F3-12 · Ölçüm · Yüksek · Ürün ve blog sayfalarında WhatsApp, telefon ve numune tıklamaları ölçülmüyor**
- Konum: `yeni-sayfalar/*/*.html`, `blog*/**.html` (`dataLayer` ve `gtag('event'` sayısı 0). Ana sayfada `hl_whatsapp`, `hl_numune` ve diğer olaylar var.
- Kanıt: Sosyal medya trafiği çoğunlukla doğrudan ürün sayfasına ya da blog yazısına iner. Bu sayfalardaki WhatsApp ve numune düğmeleri Analytics'te görünmeyecek. Reklam optimizasyonu ve UTM raporu yarım kalır.
- Öneri: Ana sayfadaki olay ölçüm betiğini başlık koduna (site geneli) taşıyın. Sosyal paylaşım bağlantılarında UTM standardı belirleyin (`utm_source=instagram&utm_medium=social&utm_campaign=…`).
- Bulan: SEO (SMS ile)

**F3-13 · Tasarım/Erişilebilirlik · Yüksek · Açılıştaki pasif sekmelerin kontrastı yetersiz**
- Konum: `hijyenlab-ana-sayfa-*.html` satır 50: `.hl-ac .hl-liste button` rengi `rgba(255,255,255,.42)`, mavi zemin üzerinde
- Kanıt: Hesaplanan kontrast mavi tonuna göre 2,6 ile 3,4:1 arasında; 17 px metin için WCAG AA 4,5:1 ister. Pantone yıl etiketleri `#8a949e` beyaz üzerinde 3,08:1, 13 px.
- Öneri: Pasif sekmeleri en az `rgba(255,255,255,.75)` yapın, yıl etiketlerini `#5f6b78` ya da daha koyu bir tona çekin.
- Bulan: GT

**F3-14 · Tasarım/Marka · Yüksek · Marka fontu Blinker Kiril, Yunan ve Arap harflerini desteklemiyor**
- Konum: CSS `font-family:Blinker,Helvetica,Arial,sans-serif`. AR'de `"Noto Sans Arabic"` yalnızca 2 kuralda var. Ana sayfa parçası fontu kendisi yüklemiyor (temaya güveniyor); ürün ve blog sayfaları Google Fonts'tan yalnızca Latin alt kümesini yüklüyor.
- Kanıt: RU, BG, EL ve AR sayfalarında başlıklar Arial/Helvetica'ya düşüyor. AR'de büyük başlık sistem fontuyla çıkıyor (`f3/ana-ar-duzeltilmis-tel-ust.png`). 4 dilde marka görünümü farklılaşıyor.
- Öneri: Kiril ve Yunan için benzer geometrik bir yedek font (Exo 2 ya da Manrope; Manrope'un Yunan desteği yok, kontrol edin), Arapça için IBM Plex Sans Arabic veya Noto Kufi Arabic tanımlayın ve dile göre yükleyin.
- Bulan: KD

**F3-15 · SEO · Yüksek · SSS zengin sonucu beklentisi gerçek dışı; ürün sayfalarında Product ve Breadcrumb şeması yok**
- Konum: `WEBMASTER_TALIMATI.txt` 7f ("'SSS' ve 'Makale' hatasız görünmeli"). Ürün sayfası şemasında yalnızca `FAQPage` var (`yeni-sayfalar/en/hijyenlab-rulo-en.html`).
- Kanıt: Google Ağustos 2023'ten beri SSS zengin sonucunu "yalnızca tanınmış, yetkili devlet ve sağlık sitelerinde" gösteriyor (kaynak 6). Şemanın zararı yok ama görünür bir kazanç beklenmemeli.
- Öneri: Ürün sayfalarına `BreadcrumbList` ve `Product` ekleyin (fiyat yoksa en azından marka, malzeme, ölçü). Bloglara `datePublished` ve `dateModified` ekleyin (şu an yok).
- Bulan: SEO

**F3-16 · Yapay zekâ metni/E-E-A-T · Yüksek · Blogda yazar, tarih ve uzman izi yok**
- Konum: `blog/*.html` şeması `"author": {"@id": "https://www.hijyenlab.com/#kurum"}`; `datePublished` yok; sayfada imza yok.
- Kanıt: 13 yazının hiçbirinde "biz üretimde şunu gördük" türünden bir saha gözlemi, müşteri örneği ya da yazar adı yok. Yazılar "kurum" imzalı.
- Öneri: Yazılara gerçek bir kişi imzası atın (örn. üretim müdürü, "15 yıllık flekso baskı deneyimi" gibi). Her yazıya en az bir saha fotoğrafı ve bir somut vaka ekleyin (bkz. bölüm 4).
- Bulan: MY

### Orta

**F3-17 · Metin · Orta · Mikrodalga talimatı teknik olarak hatalı ve güvenlik notu yok**
- Konum: `hijyenlab-ana-sayfa-tr.html` satır 496 ve sıcak-soğuk adımları, SSS; ürün sayfaları, blog 02/03.
- Kanıt: "mikrodalga fırında ortalama 100°C'de 10 saniye yeterli". Mikrodalga fırının sıcaklık ayarı olmaz; cümle uzman olmayan biri ya da bir model tarafından yazılmış gibi duruyor. Kapalı paketin mikrodalgada şişmesi ve yanık riski için uyarı yok.
- Öneri: "800 W'ta yaklaşık 10 saniye; paketi açarken buhara dikkat edin" ve test edilmiş değer.
- Bulan: MY

**F3-18 · Metin · Orta · Doğrulanması gereken ürün iddiaları**
- Konum: `hijyenlab-ana-sayfa-tr.html` satır 601 "2 yıl boyunca ilk günkü gibi nemli" (blog 01, 03, 06, 08'de de var); satır 761 ve `llms.txt` satır 22 "ISO 14001:2026"; blog 12 "misafir bir ziyarette ortalama 3 adet ıslak havlu kullanır".
- Kanıt: ISO 14001:2026 gerçekten 15 Nisan 2026'da yayımlandı (kaynak 8). HijyenLab sertifikasının bu sürüme geçirilip geçirilmediği doğrulanmadı. "2 yıl nemli" ve "kişi başı 3 adet" için test ya da kaynak yok; 3 adet tahmini müşteriye fazla sipariş verdirme algısı yaratabilir.
- Öneri: Sertifika numarasını ve belgelendirme kuruluşunu yazın. Nem iddiasını raf ömrü testine bağlayın. Kişi başı tüketimi gerçek müşteri verisinden "1–3 adet" aralığıyla verin.
- Bulan: MY

**F3-19 · Metin/Tutarlılık · Orta · Teknik verilerde küçük çelişkiler**
- Kanıt: `llms.txt` "BM41: 80°C", diğer yerlerde "yaklaşık 70–80°C". Ana sayfada UV lamba hiç geçmiyor, ürün sayfası ve SEO açıklaması "UV lamba" diyor. Başlık kodundaki ikinci `contactPoint.availableLanguage` listesinde `it` yok, `hijyenlab-google-sema.html` dosyasında var. Oshibori "havlu da ısıtıcı da bizden" deniyor, hemen yanında "Ayrıca satılır" yazıyor. RU'da SEO başlığı "Осибори", sayfa başlığı "Oshibori".
- Öneri: Tek bir ürün bilgi kaynağı (tablo) oluşturun, metinleri oradan üretin.
- Bulan: WG

**F3-20 · Metin · Orta · Açılış başlığı genel ve anahtar kelimesiz: "En iyilerin tercihi"**
- Konum: `hijyenlab-ana-sayfa-*.html` H1 ("The choice of the best", "Die Wahl der Besten", "اختيار الأفضل" …)
- Kanıt: H1 ürünü söylemiyor. Alt metin "Sağlıklı, hijyenik çözümler." (satır 121) her sektöre uyan bir kalıp. Sosyal medyadan gelen ziyaretçi ilk ekranda ne satıldığını alt başlıktan öğreniyor.
- Öneri: H1 örneği: "Logonuzla basılı ıslak havlu: otel ve restoranlar için". Sloganı alt başlığa indirin.
- Bulan: MY (SEO ile)

**F3-21 · Görsel · Orta · Sahne fotoğrafları ürün dünyasıyla tonal olarak bağlanmıyor**
- Konum: `f3/kontak-sahne.jpg`
- Kanıt: Neo-gotik St Pancras, Chicago otel lobisi, 18. yüzyıl yemek salonu, Avrupa Parlamentosu, "DO GOOD THINGS" yazılı ofis. Işık, renk sıcaklığı ve dönem birbirinden kopuk; hiçbirinde masa ve el yakın planı yok. Paketler fotoğrafın üzerine sonradan yapıştırılmış duruyor; gölge ve perspektif bağı yok.
- Öneri: Tek bir sanat yönetimi tanımlayın: sıcak ışık, masa yüksekliği, elde paket, sığ alan derinliği. Bütün sahneleri bu brife göre yeniden çekin ya da seçin.
- Bulan: GT

**F3-22 · Çerez · Orta · Ana sayfa ile diğer sayfalarda farklı çerez şeridi**
- Konum: Ana sayfada "Reddet / Ayarlar / Seçimi kaydet / Kabul et" var. `hijyenlab-baslik-kodu.html` diğer sayfalarda yalnızca "Reddet / Kabul et" gösteriyor ve aydınlatma bağlantısı ziyaretçiyi ana sayfaya (`/#gizlilik`) götürüyor.
- Kanıt: Ürün veya blog sayfasından gizlilik metnine tıklayan kişi bulunduğu sayfadan çıkıyor. Ayrıca `url_passthrough:true` açık; reddeden kullanıcıda adreslere gclid ekleniyor (KVKK ve GDPR açısından tartışmalı, karar hukukçuya ait).
- Öneri: Tek bileşen kullanın. Gizlilik metnini ayrı bir sayfa yapın (`/kvkk-aydinlatma-metni/`; `llms.txt` zaten bu adresi veriyor ama sayfa yok).
- Bulan: WG

**F3-23 · SEO · Orta · 26 SEO başlığı 60 karakteri, 2 açıklama 160 karakteri aşıyor**
- Konum: `blog/seo-basliklar-ve-adresler.txt` (75 karakter "Restoran İçin Ayda Kaç Islak Havlu Gerekir? Hesaplama Örnekleri | HijyenLab"), `hijyenlab-seo-basliklar.txt` FR açıklaması 163 karakter, blog 12 açıklaması 166 karakter.
- Öneri: Uzunları kısaltın (marka eki "| HijyenLab" kalabilir, gövde kısalmalı).
- Bulan: SEO

**F3-24 · SEO · Orta · Ana sayfada H1 çakışması riski**
- Kanıt: Talimat "Başlığı gizle" adımını yalnızca blog için söylüyor. The7 teması sayfa başlığını H1 olarak basıyorsa ana sayfa ve ürün sayfalarında iki H1 olur (doğrulanmadı; canlı temaya bağlı).
- Öneri: Bütün yeni sayfalar için "Başlığı gizle" ya da tema başlık çubuğunu kapatma adımını talimata ekleyin.
- Bulan: SEO

**F3-25 · Blog · Orta · Okuma süreleri şişirilmiş**
- Konum: `blog/03-sicak-havlu-servisi-nasil-kurulur.html` satır 51 "Okuma süresi: 4 dakika"
- Kanıt: Sayfa 346 kelime (menü dahil); dakikada 200 kelimeyle yaklaşık 2 dakika. Blog 01 (456 kelime) de 4 dakika diyor.
- Öneri: Okuma süresini kelime sayısından hesaplayın ya da kaldırın.
- Bulan: MY

**F3-26 · Video · Orta · Isıtıcı sayfasındaki 650 KB video telefonda kendiliğinden oynuyor**
- Konum: `yeni-sayfalar/*/hijyenlab-isitici-*.html` `<video … autoplay muted loop playsinline>`; dosya `islak-havlu-isiticisi-bm41-sepet.mp4` 649.831 bayt
- Kanıt: Ölçümde sayfanın toplam medya ağırlığı 1.130 KB; bunun yarısından fazlası video. Ürün sayfası olarak en ağırı bu.
- Öneri: `preload="none"` kullanın ve video yalnızca görünür alana girince oynasın. Telefon için 360p, 250 KB altında bir sürüm hazırlayın.
- Bulan: WG

**F3-27 · Sosyal → site · Orta · Instagram biyografisi ve sosyal kampanyalar için iniş sayfası yok**
- Kanıt: Sosyal ziyaretçi 18.000 px uzunluğunda ana sayfaya ya da ürün sayfasına iniyor. "Numune iste" ve "logomu gönder" için tek ekranlık, hızlı açılan bir sayfa yok. LinkedIn şirket sayfası adresi "açılınca" diye beklemede (`WEBMASTER_TALIMATI.txt` 4c); şemadaki `sameAs` listesinde LinkedIn yok.
- Öneri: `/numune/` adresinde 1 ekranlık bir iniş sayfası açın (dil başına). LinkedIn sayfasını açıp `sameAs` listesine ekleyin. X hesabı aktif değilse listeden çıkarın.
- Bulan: SMS

**F3-28 · Çeviri · Orta · Çeviriler doğru ama Türkçe sloganları birebir taşıyor**
- Konum: Ana sayfalar, satır 2–8 (çıkarılmış metin)
- Kanıt: EN "The choice of the best", IT "La scelta dei migliori", EL "Η επιλογή των καλύτερων", RU "Выбор лучших". "Healthy, hygienic solutions" / "Gesunde, hygienische Lösungen" kalıbı her dilde aynı. Dil bilgisi hatası görmedik; ton her pazarda aynı Türkçe pazarlama tonu. B2B İngilizce ve Almanca için "the choice of the best" zayıf ve abartılı duruyor.
- Öneri: Ana mesajı her ana pazar (DE, EN, AR, RU) için yerel bir metin yazarına uyarlatın (transcreation). Gövde metni kalabilir.
- Bulan: MY

**F3-29 · Bakım · Orta · Teslim klasöründe eski "bölüm" dosyaları tam sayfalarla yan yana duruyor**
- Konum: `hijyenlab-*-bolumu.html` (10 dosya, 5 Aralık) ve tam sayfa `hijyenlab-ana-sayfa-tr.html` (6 Aralık). `EK_AYRINTILI_TALIMAT.txt` hâlâ bölüm bölüm kurulumu ve görsellerin `/wp-content/uploads/hijyenlab-ana-sayfa/` yoluna yüklenmesini anlatıyor; kısa talimat ise GitHub Pages diyor.
- Kanıt: İki talimat birbiriyle çelişiyor; webmaster yanlış dosyayı yapıştırabilir.
- Öneri: Eski bölüm dosyalarını ve EK talimatı `arsiv/` klasörüne taşıyın, tek bir talimat bırakın.
- Bulan: WG

### Düşük

**F3-30 · SEO · Düşük · Arapça blog adresleri İngilizce kelimelerden oluşuyor (`/ar/blog/what-is-a-roll-wet-towel/`), diğer diller kendi dilinde**
- Öneri: Bu bir hata değil ve yönetimi kolay. Tercih bilinçliyse kalsın; Arap okur için Latin harfle Arapça okunuş (`ma-hiya-…`) da bir seçenek.
- Bulan: SEO

**F3-31 · Erişilebilirlik · Düşük · Telefonda 9–10, masaüstünde 23 bağlantı veya düğme 24 px'ten küçük dokunma alanına sahip**
- Konum: Ana sayfa (Playwright ölçümü: `smallTap`); referans logoları, alt menü bağlantıları
- Öneri: Satır içi bağlantılar dışında en az 24×24 px (tercihen 44 px) dokunma alanı verin.
- Bulan: WG

**F3-32 · Metin · Düşük · Pantone 2027 ve "Yeni" etiketi doğru ama bakım isteyecek**
- Konum: `hijyenlab-ana-sayfa-tr.html` satır 924 "Aqua Splash PANTONE 14-4812 TCX"
- Kanıt: Pantone, Aqua Splash'i 1 Aralık 2026'da duyurdu (kaynak 9); bilgi güncel. "Yeni · 2027" etiketi her yıl elle güncellenmeli.
- Öneri: Yıllık bakım takvimine ekleyin. Instagram'da "yılın rengi ambalajı" serisi için iyi bir içerik fırsatı.
- Bulan: SMS

**F3-33 · Şema · Düşük · Başlık kodu ve şema dosyası aynı Organization bilgisini iki kez üretebilir**
- Konum: `hijyenlab-baslik-kodu.html` (JS ile `data-hl` şeması enjekte ediyor) ve `hijyenlab-google-sema.html` ("TÜRKÇE ana sayfaya A bloğunu ekleyin")
- Kanıt: Kısa talimat yalnızca başlık kodunu anlatıyor; EK talimatı izleyen biri ikinci şemayı da ekleyebilir. Yoast da kendi Organization şemasını üretiyor.
- Öneri: Tek kaynak bırakın: Yoast'ın kurum ayarı ya da başlık kodu.
- Bulan: SEO

**F3-34 · Metin · Düşük · Ana sayfada aynı vaatler çok tekrar ediyor**
- Kanıt: TR ana sayfada "en geç 2 saatte ücretsiz" vaadi 5 kez, "siz onay vermeden baskıya başlamıyoruz" 3 kez geçiyor. "70–80°C" 175 dosyada toplam 688 kez geçiyor.
- Öneri: Ana sayfada her vaadi bir güçlü yerde (açılış ve CTA) bırakın; tekrarların yerine kanıt koyun (müşteri yorumu, foto).
- Bulan: MY

---

## 3. Ek kapsam: site uzunluğu, hız, webmaster zorluğu

### 3.1 Ölçümler

**Uzunluk** (Playwright; KVKK açılır penceresi hariç kelime; kaydırma yüksekliği piksel)

| Sayfa | Kelime | Masaüstü 1440 px | Telefon 390 px | Telefon ekranı (844 px) | Üst düzey bölüm |
|---|---|---|---|---|---|
| Ana sayfa TR | 1.727 | 14.092 | 18.150 | ≈ 21,5 | 11 |
| Ana sayfa EN | 2.188 | 14.138 | 18.542 | ≈ 22 | 11 |
| Ana sayfa AR (taşma düzeltilmiş) | 1.962 | 14.071 | 17.991 | ≈ 21 | 11 |
| Ana sayfa RU | 2.005 | 15.041 | 20.203 | ≈ 24 | 11 |
| Ana sayfa EL | 2.306 | 14.999 | 20.122 | ≈ 24 | 11 |
| Ürün: rulo TR | 568 | 5.473 | 10.247 | ≈ 12 | 9 |
| Ürün: Oshibori TR | 548 | 5.765 | 11.042 | ≈ 13 | 9 |
| Ürün: ısıtıcı TR | 349 | 6.243 | 10.364 | ≈ 12 | 9 |
| Ürün: sıcak-soğuk TR | 297 | 4.097 | 7.597 | ≈ 9 | 7 |
| Blog 03 TR | 346 | 2.958 | 3.390 | ≈ 4 | – |
| Blog 06 TR | 788 | 4.032 | 5.459 | ≈ 6,5 | – |

Diğer diller (DE, FR, ES, RO, BG, IT) ana sayfada 1.962 ile 2.411 kelime ve telefonda 19.300 ile 19.800 px arasında.

**Hız** (yerel sunucu; telefon 390×844, DPR 2, CPU ×4, ağ 1,6 Mb/sn ve 150 ms gecikme; WordPress teması, Elementor, GTM ve Google Fonts hariç)

| Sayfa | HTML (ham / gzip) | İlk boyama | LCP | CLS | Yükleme | Toplam istek* | Medya, kaydırma sonrası |
|---|---|---|---|---|---|---|---|
| Ana sayfa TR | 226 KB / 65 KB | 248 ms | 1.996 ms | 0 | 2.376 ms | 99 | 98 dosya, 1.092 KB |
| Ana sayfa EN | 221 KB / – | 360 ms | 1.912 ms | 0 | 2.324 ms | 78 | 77 dosya, 1.003 KB |
| Ana sayfa AR | 241 KB / 68 KB | 260 ms | 1.528 ms | 0 | 2.310 ms | 78 | 77 dosya, 972 KB |
| Ürün: rulo TR | 25 KB / 7 KB | 324 ms | 656 ms | 0 | 1.614 ms | 14 | 12 dosya, 242 KB |
| Ürün: ısıtıcı TR | 23 KB | 440 ms | 1.436 ms | 0 | 3.370 ms | 14 | 12 dosya, 1.130 KB (video dahil) |
| Blog 02 TR | 15 KB | 276 ms | 276 ms (metin) | 0 | 877 ms | 4 | 2 dosya, 101 KB |

\* Sayfa sonuna kadar kaydırıldıktan sonra.
Ana sayfa HTML'inde satır içi CSS 92 KB, satır içi JS 21 KB ve gömülü `data:` görseli 30 KB var. Ana sayfada 36 görsel `loading="lazy"`; açılışta yalnızca ilk kare `fetchpriority="high"`. Görsel klasörleri: 611 dosya, 610'u WebP; en büyüğü 160 KB.

### 3.2 Bulgular

**F3-35 · Uzunluk · Yüksek · Ana sayfa telefonda 21–24 ekran boyu; satış akışı sonlara doğru dağılıyor**
- Kanıt: Tablo 3.1. Telefonda 18.000–20.200 px uzunluk. "Ücretsiz numune" bölümü sayfanın ortasından sonra, Tasarım Atölyesi 8., iletişim formu 11. bölümde. Pantone yılın renkleri, "Her ülkeye ihracat" listesi (25 ülke) ve 4 adımlı baskı süreci, sosyal medyadan gelen ve "fiyat/numune" arayan ziyaretçi için ara yük oluyor. Kelime sayısı (1.700–2.400) bir B2B ana sayfası için makul; sorun kelime değil, dikey yer kaplayan görsel bloklar.
- Değerlendirme: Ana sayfa **uzun**. Ürün sayfaları kelime olarak **kısa-yeterli** (300–700); ama telefonda 10.000 px uzunluk, az metnin büyük kartlara dağıldığını gösteriyor (ısıtıcı: 349 kelime ve 12 ekran). Blog yazıları **kısa** (350–800 kelime); bilgi yoğunluğu iyi ama rehber iddiası için ince.
- Öneri: Ana sayfada sıra şöyle olsun: Açılış → Ürünler → Numune → Atölye/WhatsApp → Referanslar → SSS → İletişim. Pantone, ülke listesi ve baskı süreci tek satırlık özetlere ve kendi sayfalarına taşınsın. Ana sayfadaki yapışkan alt şerit (`.hl-serit`: "Logonuzla fiyat alın | WhatsApp") iyi; aynı şerit ürün ve blog sayfalarına da eklensin ve "Numune" seçeneği içersin. Ürün sayfalarında telefon kartları 2 sütuna ya da yatay kaydırmaya alınsın.
- Bulan: SMS (KD ile)

**F3-36 · Hız · Orta · Ana sayfa HTML'i ağır (226–252 KB) ve 11 kopyada aynı 92 KB CSS tekrarlanıyor**
- Kanıt: Tablo 3.2. Satır içi CSS önbelleğe alınmıyor; ziyaretçi her dil ve her ziyarette 92 KB CSS ve 21 KB JS'yi yeniden indiriyor. Ölçümde LCP 1,5–2,0 sn ve CLS 0, yani iyi. Ama ölçüm temanın, Elementor'un, GTM'nin ve fontların yükünü içermiyor; canlı sitede LCP'nin 1–2 sn daha yüksek çıkması olası (doğrulanmadı).
- Öneri:
  1. Ortak CSS ve JS'yi `/wp-content/uploads/hijyenlab/hl.css` ve `hl.js` dosyalarına çıkarın (uzun önbellek); HTML 226 KB'tan tahminen 110 KB'a iner.
  2. Ana sayfada Elementor'un ve temanın kullanılmayan CSS/JS'sini kapatın (Elementor "Improved Asset Loading", Perfmatters/Asset CleanUp).
  3. Sunucuda Brotli/gzip açık olsun (gzip ile 65 KB).
  4. Blinker'ı yerelde barındırıp `font-display:swap` ile ön yükleyin.
  5. Açılış görseline `<link rel="preload" as="image" imagesrcset=…>` ekleyin.
  6. Görselleri kendi alan adına taşıyın (F3-10); github.io için ek DNS ve TLS bağlantısı kalkar.
  7. Isıtıcı videosuna `preload="none"` verin (F3-26).
  8. Canlı yüklemeden sonra PageSpeed Insights ile TR, EN ve AR için mobil ölçüm yapın; hedef LCP 2,5 sn altı.
- Bulan: WG (SEO ile)

**F3-37 · Webmaster · Yüksek · Kurulum yaklaşık 231 sayfa, 35–50 saatlik elle iş; hata noktası çok**
- Kanıt: `WEBMASTER_TALIMATI.txt` 7 ana adım. Sayfalar: 11 ana sayfa + 66 ürün (6×11) + 154 blog (14×11) = **231 sayfa**. Her sayfa için ayrı işler: sayfa açmak, kalıcı bağlantı, üst sayfa (blog), Yoast başlık ve açıklama, Elementor HTML bileşenine dosyanın tamamını yapıştırmak (ana sayfada 226–252 KB), Tam Genişlik şablonu, WPML'de Türkçesine bağlamak. Bunlara ek olarak WPML'e 3 dil eklemek, iki FTP klasörü (611 dosya), WPCode başlık kodu, PHP form kodu, SMTP, Yoast sosyal ayarları ve canonical düzeltmesi var. Ayrıca `SUNUCU_IHTIYAC_LISTESI.txt`'deki Cloudflare Workers + D1 kurulumu ayrı bir geliştirici işi.
- Tahmin (doğrulanmadı, deneyime dayalı): sayfa başına 8–12 dk × 231 ≈ 31–46 saat; buna ayarlar, FTP ve test için 4–6 saat eklenir. Toplam **35–50 saat**. Atölye sunucusu ayrıca 1–3 gün sürer.
- Hata riski en yüksek noktalar:
  - WPML çeviri bağlantıları (231 sayfa; yanlış bağlanırsa hreflang bozulur).
  - Elementor HTML bileşenine 250 KB yapıştırmak (editör yavaşlar; kısmi kopyalama riski).
  - İki çelişkili talimat ve eski bölüm dosyaları (F3-29).
  - Yoast başlıklarını 231 kez elle kopyalamak.
  - "AYNI GÜN" şartı: ana sayfa yeni sayfalara bağlantı veriyor; 220 sayfa bir günde bitmezse 404 olur.
  - Canonical için bütün yabancı ana sayfalarda alanın boşaltılması.
- Öneri:
  1. Yoast başlık ve açıklamalarını CSV ile içe aktarın (WP All Import ya da WPML'nin XLIFF akışı).
  2. Yayın sırası: önce ürün sayfaları ve blog taslak olarak, en son ana sayfa. "Aynı gün" baskısı kalkar.
  3. Blog için WordPress'in normal "yazı" (post) türünü kullanın; şablon, tarih, yazar ve RSS kendiliğinden gelir. Sayfa olarak 154 blog sayfası açmak bakımı zorlaştırır.
  4. Kurulumdan sonra bir tarama aracıyla (Screaming Frog) bütün dillerde 404, canonical ve hreflang kontrolü yapın.
- Bulan: WG

**F3-38 · Bakım · Yüksek · Tek bir metni değiştirmek 11 dosya, 11 Elementor sayfası ve çoğu zaman 50'den fazla sayfa demek**
- Kanıt: İçerik, HTML içine gömülü ve dil başına ayrı dosya. Örnek senaryo: "en az 5.200 adet" değişirse TR'de ana sayfa (kart, SSS, şema), rulo ürün sayfası (metin, tablo, SSS şeması), blog 01/04/06/08/11/12, `llms.txt` ve başlık kodu güncellenmeli; yabancı dillerde palet ifadeleri ayrıca güncellenmeli. "70–80°C" gibi bir değer 175 dosyada 688 kez geçiyor. Her değişiklik 11 dilde ayrı çeviri, ayrı yapıştırma ve ayrı kontrol istiyor; Elementor'da sürüm farkı izlenemiyor.
- Öneri:
  - Kısa vadede: Bütün sayıları tek bir "ürün verisi" dosyasından üreten bir derleme betiği (çalışma klasöründe `seo_son.py` benzeri araçlar zaten var) ve her yayında hangi dosyaların değiştiğini gösteren bir değişiklik listesi.
  - Orta vadede: Ana sayfayı Elementor'un kendi bileşenlerine ya da tek bir kısa kod (`[hl_ana_sayfa]`) ve tema eklentisine taşıyın. Metinler WPML String Translation'da, sayılar tek bir ayarda dursun.
  - Görseller ve CSS ortak dosyada olsun (F3-36).
- Bulan: WG (MY ile)

---

## 4. Güçlü yönler

1. **Ambalaj görselleri dile özel.** AR'de "منشفة مبللة", RU'da "Влажное полотенце", EL'de "Υγρή πετσέτα", DE'de "Feuchttuch" (`f3/kontak-urun.jpg`). Uluslararası müşteriye "bu ambalaj benim için" hissi veriyor. Bulan: GT
2. **Görsel sıkıştırma örnek düzeyde.** 610 WebP dosyası var, en büyüğü 160 KB; `srcset/sizes` ve tembel yükleme kullanılmış, CLS 0. Bulan: WG
3. **Kırık bağlantı ve kırık görsel yok.** 231 dosyadaki bütün site içi bağlantılar SEO dosyalarındaki adreslerle eşleşiyor; dil karışması yok; bütün görsel adresleri yerel kopyada mevcut. Bulan: SEO
4. **Bilgi tutarlı ve yerelleştirilmiş.** Yurt içinde adet bazlı en az sipariş, yurt dışında "1 palet (36 koli)", uluslararası kargo ve numune kargosu kuralları dillere doğru uyarlanmış. Bulan: MY
5. **RTL desteği düşünülmüş.** Çok sayıda `[dir=rtl]` kuralı var; F3-01 düzeltilince AR düzeni aynalanmış ve düzgün (`f3/ana-ar-duzeltilmis-*.png`). Bulan: WG
6. **Çerez izni doğru kurulmuş.** Consent Mode v2 varsayılanı "denied", Reddet ile Kabul et eşit ağırlıkta, KVKK metni ayrıntılı ve 11 dilde. Bulan: WG
7. **Erişilebilirlikte iyi temel var.** `prefers-reduced-motion` (10 kural), `:focus-visible`, kayan logolar için durdurma düğmesi, `<dialog>` ile gizlilik metni, alt metinlerin tamamı dolu. Bulan: GT
8. **Özgün, işe yarar içerik var.** Blog 12'deki şube bazlı aylık tüketim tabloları, blog 04'teki paket/açık ölçü ayrımı, BM41 teknik tablosu, Pantone kodları. Bunlar rakiplerde az bulunan, gerçek bilgi içeren bölümler. Bulan: MY
9. **SEO dosyaları disiplinli.** 231 sayfanın her biri için adres, başlık ve açıklama hazırlanmış; adresler her dilde anlamlı (`/de/handtuchwaermer/`, `/fr/chauffe-serviettes/`). Bulan: SEO
10. **WhatsApp merkezli dönüşüm akışı** sosyal medya kitlesine uygun: hazır mesajlı `wa.me` bağlantıları, "Tekrar sipariş" kısa yolu. Bulan: SMS

---

## 5. Özel soru: Yapay zekâ ile yazılmış metinler arama motorlarında başarısız mı?

### 5.1 Arama motorlarının resmî tutumu

- **Google (Şubat 2023):** "Uygun şekilde yapay zekâ veya otomasyon kullanmak yönergelerimize aykırı değildir." Google, içeriğin *nasıl* üretildiğine değil *kalitesine* bakıyor ve E-E-A-T (deneyim, uzmanlık, yetkinlik, güvenilirlik) niteliklerini taşıyan özgün içeriği ödüllendiriyor. Sorun, otomasyonun "öncelikle sıralamayı manipüle etmek için" kullanılması. (Kaynak 1)
- **Google spam politikası, "Scaled content abuse":** "Kim üretirse üretsin", kullanıcıya değer katmayan çok sayıda özgün olmayan sayfa üretmek spam sayılıyor. Örnekler arasında "değer katmadan çok sayıda sayfa üretmek için üretken yapay zekâ araçlarını kullanmak" da var. (Kaynak 2)
- **Google'ın üretken yapay zekâ rehberi:** Yapay zekâ içeriğinin yayından önce "elle doğruluk kontrolünden geçirilmesi kritik" deniyor. Başlık, meta açıklama, yapılandırılmış veri ve alt metin de bu kontrole dahil. Okura içeriğin nasıl üretildiğini açıklamak öneriliyor. (Kaynak 3)
- **Bing:** Şubat 2026'da güncellenen yönergeler, "makine üretimi" yerine "editoryal denetimden geçmemiş" büyük ölçekli içeriği hedef alıyor (ikincil kaynak; Bing'in kendi metni doğrulanmadı). (Kaynak 4, 5)

**Sonuç:** Söylenti yanlış ifade edilmiş. Arama motorları "yapay zekâ ile yazıldı" diye bir metni cezalandırmıyor. Cezalandırdıkları şey, insan katkısı olmadan seri üretilmiş, kimsenin bilmediği bir şey söylemeyen, doğruluğu kontrol edilmemiş içerik. Söylentinin doğru olan tarafı şu: yapay zekâ ile hızlıca üretilen metinler çoğu zaman tam da bu özellikleri taşıdığı için iyi sıralanamıyor.

### 5.2 HijyenLab metinleri yapay zekâ metni gibi duruyor mu?

**Genel kanı: Kısmen evet.** Blog girişleri ve pazarlama cümleleri tipik model kalıpları taşıyor. Ürün ve teknik bölümlerse özgül ve şirkete özel bilgilerle dolu. 11 dilde birebir aynı yapı (154 blog sayfası) "ölçekli içerik" görüntüsünü güçlendiriyor. Ama içerik özgün ürün verisine dayandığı için spam sayılma riski düşük, sıralama potansiyeli ise orta.

**Yapay zekâ izi taşıyan kalıplar (dosya adıyla):**

| Kalıp | Örnek | Dosya |
|---|---|---|
| "İyi haber:" ile başlayan rahatlatıcı giriş (3 yazı ve blog ana sayfası) | "Sıcak havlu, misafirin restoranınızı hatırlamasını sağlayan küçük ama etkili bir dokunuştur. İyi haber: kurmak sanıldığı kadar zor değil." | `blog/03-sicak-havlu-servisi-nasil-kurulur.html` satır 53 |
| | "İyi haber: başlamak için kusursuz bir dosyaya ihtiyacınız yok." | `blog/05-logolu-islak-mendil-logo-dosyasi.html` satır 53 |
| | "İyi haber, ikisi için ayrı ürün almanız gerekmez." | `blog/10-sicak-havlu-mu-soguk-havlu-mu.html` satır 53 |
| Soru → "Peki…?" → "Bu yazıda/Bu rehberde…" iskeleti (13 yazının 9'unda) | "Bu yazıda üçünü de açık rakamlarla yanıtlıyoruz." | `blog/06-…siparis-fiyat-sure.html` |
| | "Bu rehberde karar vermeyi kolaylaştıracak adımları sırayla anlatıyoruz." | `blog/08-otel-restoran-islak-havlu-secimi.html` |
| Genel geçer büyüleyici giriş | "Bugün dünyanın dört bir yanında otellerde, restoranlarda ve hatta havayollarında misafirleri bu sıcak havluyla karşılamak bir incelik göstergesi." | `blog/02-oshibori-nedir.html` |
| Duygusal klişe | "…aynı şeyi söyler: 'Sizi düşündük.'" | `blog/10-sicak-havlu-mu-soguk-havlu-mu.html` |
| Her sektöre uyan slogan | "Sağlıklı, hijyenik çözümler." / "Healthy, hygienic solutions." | `hijyenlab-ana-sayfa-tr.html` satır 121, `-en.html` |
| Paralel tekrarlı vurgu | "Bir havlu, iki karşılama." / "Aynı havlu, iki karşılama" | `hijyenlab-ana-sayfa-tr.html`, `yeni-sayfalar/tr/hijyenlab-sicak-soguk-tr.html` |
| Uzman olmayan teknik ifade | "mikrodalga fırında ortalama 100°C'de 10 saniye" | `hijyenlab-ana-sayfa-tr.html` satır 496 |
| Aynı bilgi bloklarının sayfalar arasında kopyalanması | "70–80°C" 175 dosyada 688 kez; "2 yıl boyunca ilk günkü gibi nemli" 5 blog ve ana sayfada aynı cümle | birden çok dosya |
| İngilizcede aynı kalıp | "In this guide" 6, "small but" 3 kez | `blog-diller/en/*.html` |

**Gerçek uzmanlık ve özgün bilgi izleri (olumlu):**
- Şube bazlı aylık tüketim hesabı ve tabloları; hafta içi ve hafta sonu ayrımı: "(22 × 80 + 8 × 200) × 3 = 10.080 adet" (`blog/12-restoran-aylik-islak-havlu-ihtiyaci.html`).
- Koli içi adetler (400, 500, 625, 1.000, 250), palet karşılıkları (14.400 / 22.500 / 36.000 / 9.000), baskısız ürünlerde sabit koku kuralı. Bunlar ancak üreticinin bilebileceği bilgiler.
- BM41 tablosu: "200 W ısıtma + 6 W UV lamba", "UV lamba ayrı düğmeli, yaklaşık 30 dakikalık döngü" (`yeni-sayfalar/tr/hijyenlab-isitici-tr.html` satır 41–42).
- İşletme türüne göre ürün eşleştirme tablosu: "Steakhouse, kebapçı, ocakbaşı → Rulo ıslak havlu, tercihen sıcak" (`blog/08`).

**Eksik E-E-A-T sinyalleri:** Yazar adı yok, yayın ve güncelleme tarihi yok, saha fotoğrafı yok (bütün ürün görselleri mockup), müşteri alıntısı ya da vaka yok ("X Otel ayda 18.000 adet kullanıyor, sıcak servise geçince…"), "biz denedik / test ettik" anlatımı yok. Oshibori tarihçesindeki tarihler ("1959'da Japonya Havayolları", "29 Ekim 2004'ten beri Oshibori Günü") için kaynak verilmemiş (doğrulanmadı).

### 5.3 Öneriler (MY ve SEO)

1. Blog girişlerinden "İyi haber", "Bu yazıda", "küçük ama etkili" kalıplarını çıkarın; her yazı somut bir gözlem ya da rakamla açılsın.
2. Her yazıya en az bir **birinci elden bilgi** koyun: üretim hattından fotoğraf, bir müşterinin (izinli) tüketim verisi, yapılmış bir test (örn. "ısıtıcıda 4 saat bekleyen paketin nem kaybı").
3. Yazar kutusu ekleyin (gerçek kişi, görevi, LinkedIn bağlantısı). Şemaya `author: Person`, `datePublished` ve `dateModified` yazın.
4. Tarihçe ve standart (IFRA, ISO) bilgilerine dış kaynak bağlantısı verin.
5. 11 dilde birebir aynı 14 yazı yerine her pazar için 2–3 yerel yazı yazın (DE: "Erfrischungstücher Gastronomie Pflicht?", AR: Ramazan iftar servisi gibi). Ölçekli içerik görüntüsü kırılır, yerel anahtar kelimeler kazanılır.
6. Teknik cümleleri bir üretim çalışanına okutun (mikrodalga örneği).

### 5.4 Kaynaklar

1. Google Search Central Blog, "Google Search's guidance about AI-generated content", 8 Şubat 2023. https://developers.google.com/search/blog/2023/02/google-search-and-ai-content
2. Google Search Central, "Spam policies for Google web search", Scaled content abuse. https://developers.google.com/search/docs/essentials/spam-policies
3. Google Search Central, "Google Search's guidance on using generative AI content on your website". https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
4. Search Engine Journal, "Bing adds GEO to official guidelines, expands AI abuse definitions" (2026). https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/568442/
5. Search Engine Roundtable, "Microsoft Updates Bing Webmaster Guidelines". https://www.seroundtable.com/bing-webmaster-guidelines-updated-41002.html
6. Google Search Central Blog, "Changes to HowTo and FAQ rich results", Ağustos 2023. https://developers.google.com/search/blog/2023/08/howto-faq-changes
7. (Bilgi) Google, E-E-A-T ve "people-first content" ilkeleri, kaynak 1 içinde.
8. ISO, "ISO 14001:2026 published", Nisan 2026. https://www.iso.org/news/2026/04/iso-14001-2026-published
9. Pantone, Color of the Year 2027, Aqua Splash (haber: Dezeen, Fast Company, 1 Aralık 2026). https://www.pantone.com/na/en-us/color-of-the-year · https://fastcompany.com/91648674/pantone-2027-color-of-the-year-aqua-splash

---

## 6. Öncelik sırası (ajans önerisi)

1. Yayından önce: F3-01 (AR taşma), F3-02 (atölye ya da WhatsApp akışı), F3-03 ve F3-04 (lisans ve marka izinleri), F3-08 ("en iyi" iddiası), F3-11 (`ja`).
2. Yayın haftası: F3-06 ve F3-07 (paylaşım kartları), F3-12 (alt sayfa ölçümü), F3-13 (kontrast), F3-29 ve F3-37 (talimat sadeleştirme, CSV ile Yoast içe aktarma).
3. İlk ay: F3-05 ve F3-21 (fotoğraf çekimi), F3-10 ve F3-36 (görselleri kendi alan adına taşıma, ortak CSS), F3-16 ve bölüm 5.3 (E-E-A-T), F3-35 (ana sayfayı kısaltma).
