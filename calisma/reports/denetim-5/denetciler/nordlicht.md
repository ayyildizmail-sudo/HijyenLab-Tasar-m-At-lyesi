# Nordlicht Studio – 5. tur yeniden denetim (18.12.2026)

## Kimiz
- Nordlicht Studio (Berlin). Uzmanlığımız Almanca pazar (DACH: Almanya, Avusturya, İsviçre); hız, sade tasarım ve Almanca metin.
- Bu turda yalnız Almanca sayfalara baktık: ana sayfa `/ana-sayfa/de/`, 6 ürün/hizmet sayfası `/sayfa/de/...`, Almanca blog dizini ve 3 blog yazısı. Teslim paketinde Almanca dosyalara, eklentiye (`hijyenlab-kurulum.php`, `sayfalar.json`) ve webmaster talimatına baktık.
- Ölçüm: Playwright + Chromium, telefon 360×740 ve 390×844, tablet 768×1024, masaüstü 1280×800 (deviceScaleFactor 1).
- Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/nordlicht/` (aşağıda yalnız dosya adları yazıldı).
- Önizlemeye özgü olanlar (github.io adresleri, noindex) bulgu sayılmadı. Kullanıcı kararları (fiyat yok, teslim süresi biçimi, x.com vb.) tartışmaya açılmadı.

## O gün ne demiştik
- **Puan: 7,8 / 10** (2. tur, firma raporu `denetim/02-nordlicht/firma-raporu.md`, 25 bulgu).
- En önemli bulgularımız:
  - 01: Ürün ve blog sayfalarının başlığı (title, tarayıcı sekmesinde ve Google'da görünen ad) ana sayfayla aynıydı; doğru başlıklar elle 300 kez girilecekti.
  - 02: "Lagern Sie sie, solange Sie möchten" (istediğiniz kadar saklayın) cümlesi "2 yıl" bilgisiyle çelişiyordu.
  - 03: Numune rozetinde "KOSTENLOS / E" bölünmesi.
  - 04: Telefonda sayı ile birim ayrı satıra düşüyordu ("70–" / "80 °C", "25×30" / "cm").
  - 07–09: Almanca paylaşım görseli yoktu, ürün/blog sayfalarına paylaşım görseli atanmıyordu, LinkedIn yoktu.
  - 13: Formda ülke kodu yoktu. 15: Almanya'ya teslim bilgisi yoktu. 17: "Ambalaj da içindeki havlu da geri dönüştürülebilir" iddiası. 18: "Handtuchwärmer / Tuchwärmer" iki ad. 20: Google Fonts sayfayı bekletiyordu (LCP, yani en büyük görselin ekrana gelme süresi, 3,1 sn).
- 12 Aralık uzmanlık masalarında (İçerik ve çeviri masası) Almancayla ilgili iki madde daha eklenmişti: ısıtıcı adresi `/de/handtuchwaermer/` ("Handtuchwärmer" Almancada banyo havlu radyatörü demek) ve Almanca IFRA blogunda çift parantez.

## Bugün ne gördük (eski bulgu tablosu)

| No | Eski bulgu | Bugün | Kanıt |
|---|---|---|---|
| 01 | Ürün/blog başlıkları ana sayfayla aynı, 300 elle giriş | **Düzeldi** | 28 Almanca sayfanın hepsinde kendi başlığı var (ör. `feuchte-rolltuecher`: "Gerollte Feuchttücher mit Logo · 25×30 cm \| HijyenLab"). Eklenti başlığı/açıklamayı kendisi yazıyor: `hijyenlab-kurulum.php` satır 55 (`pre_get_document_title`) ve 352 (Yoast alanları); veriler `sayfalar.json` içinde (319 kayıt). |
| 02 | "Solange Sie möchten" ↔ "2 Jahre" çelişkisi | **Kısmen** | Ana sayfadan kalktı (0 eşleşme). Ama cümle bölümle birlikte taşındığı sayfada duruyor: `/sayfa/de/heisse-und-kalte-tuecher/` "Bleibt kühl bei +4 °C – Lagern Sie sie, solange Sie möchten"; aynı sayfada iki kez "2 Jahre lang feucht". EN `hot-cold-towel-service` ve FR `serviettes-chaudes-et-froides` sayfalarında da var. |
| 03 | Rozette "KOSTENLOS / E" | **Düzeldi** | 768 ve 1280 px'te rozet "KOSTENLOSE / Muster", kelime tek satır (de-1280-muster.png). Telefonda rozet hiç gösterilmiyor. |
| 04 | Sayı ile birim ayrı satırda | **Kısmen** | Ana sayfadaki büyük "70–80 °C" 360/390'da tek satır (de-360-heisskalt.png). Ama ürün sayfasının alt başlığında eski hata aynen duruyor: `/sayfa/de/feuchte-rolltuecher/` 390 px'te "Gerolltes Erfrischungstuch · 25×30" / "cm und weitere Größen" (390-sayfa_de_feuchte-rolltuecher_ilk.png). Ölçümde 390 px'te 4 ürün sayfasında gövde metninde "70–80 °C" iki satıra bölünüyor (rolltuecher, gefaltete, oshibori 2'şer kez); 360 px'te "14 cm", "16×18 cm", "36 Kartons" bölünmeleri. Metinlerde bölünmeyen boşluk (`&nbsp;`) yok. |
| 05 | Atölyede yükleme düğmesi ilk ekranda değil | **Kapsam dışı** | Atölyenin içi başka ekibin işi. Ana sitedeki kutuda "Design-Studio starten" düğmesi kutuda görünür (390 px, de-390-atolye-kutu.png). |
| 06 | Atölye görünümü ana siteden farklı | **Kapsam dışı** | Atölye içi. Ana sitedeki kutu ve kapak ana siteyle aynı dilde. |
| 07 | Almanca paylaşım görseli yok | **Düzeldi** | `teslim/paylasim/hijyenlab-paylasim-1200x630-de.jpg` ve sayfa başına `paylasim-*-de.jpg` (blog dahil). |
| 08 | Ürün/blog sayfalarına paylaşım görseli adımı yok | **Düzeldi** | Eklenti her sayfaya kendi görselini basıyor: `hijyenlab-kurulum.php` satır 61 (`og:image`), `sayfalar.json` her kayıtta `"paylasim": "paylasim-oshibori-de.jpg"` gibi. |
| 09 | LinkedIn yok, sameAs'te yalnız Instagram ve X | **Duruyor** | Almanca sayfada LinkedIn bağlantısı yok. Talimat `WEBMASTER_TALIMATI.txt` satır 302: "LinkedIn şirket sayfası … açılınca" eklenecek. Şirket işi, kod tarafı hazır. |
| 10 | Product verisinde "offers" (fiyat) yok | **Kapsam dışı (kullanıcı kararı)** | Sitede fiyat yok kararı. Product verisi `feuchte-rolltuecher` sayfasında yine fiyatsız; fiyat rakamı önermiyoruz. |
| 11 | Ana sayfa ve `/de/erfrischungstuecher-mit-logo/` aynı kelimede yarışıyor | **Duruyor** (düşük) | Ana sayfa: "Erfrischungstücher mit Logo – Hersteller \| HijyenLab"; ürün sayfası: "Erfrischungstücher & Feuchttücher mit Logo \| HijyenLab". |
| 12 | Bloglar "sayfa" olarak kuruluyor (kategori, RSS yok) | **Duruyor** (düşük) | Eklenti yalnız `post_type => 'page'` oluşturuyor (`hijyenlab-kurulum.php` satır 735). Blog kümeleri "sonraki aşama" olarak planlı (KARARLAR 39). |
| 13 | Formda ülke kodu yok | **Düzeldi** | Form yeniden yapılmış: "Name des Betriebs *", "E-Mail *", "Land *" (zorunlu), "Telefon (optional)". Ülke artık ayrı soruluyor (de-360-form.png). |
| 14 | WhatsApp'ı olmayana e-posta seçeneği | **Düzeldi** | Form e-postayla gidiyor ("Ihre Nachricht erreicht uns per E-Mail, und wir antworten Ihnen per E-Mail"), yanında "Per WhatsApp senden" de var. |
| 15 | Almanya'ya teslim süresi yok, ülke listesinde Almanya yok | **Kapsam dışı (kullanıcı kararı)** | Yurt dışı teslim biçimi kararla "25 gün üretim + nakliye": sitede "Produktion: ca. 25 Tage nach Freigabe des Entwurfs, zzgl. Versand". Eski ülke listesi kalkmış, yerine "Export in alle Länder". |
| 16 | Yaklaşık fiyat göstergesi yok | **Kapsam dışı (kullanıcı kararı)** | Fiyat yok kararı. |
| 17 | "Verpackung als auch das Tuch darin sind recycelbar" | **Duruyor** | Ana sayfa de, "Wertvoll auch nach dem Gebrauch" bölümü: "Sowohl die Verpackung als auch das Tuch darin sind recycelbar." (de-1280-recycel.png). EN/ES/FR/IT/RO ana sayfalarda da 2'şer "recycl…" geçiyor. |
| 18 | "Handtuchwärmer" / "Tuchwärmer" iki ad | **Düzeldi** | Her yerde "Heißtuchwärmer BM41" (menü, kart, alt bilgi, ürün sayfası). Sitede "Handtuchwärmer" kelimesi hiç yok. |
| 19 | Açılış cümlesi çok genel | **Düzeldi** | Yeni başlık (H1): "Hersteller von Feuchttüchern, Erfrischungstüchern und Oshibori mit Logo" + "Innerhalb von 2 Stunden erstellen wir kostenlos Ihren Verpackungsentwurf…" (home-de-390-ilk.png). |
| 20 | Google Fonts sayfayı bekletiyor, LCP 3,1 sn | **Düzeldi** | Sayfada `fonts.googleapis` yok; Blinker yazı tipi siteden yükleniyor. 390 px, 4 kat yavaşlatılmış işlemciyle yerel ölçümde LCP 0,30 sn, CLS (sayfa kayması) 0,000. (Yerel ölçüm ağ gecikmesi içermez; eski Lighthouse sayısıyla birebir kıyas değil, ama engelleyen dış yazı tipi isteği artık yok.) |
| 21 | Büyük görseller, HTML'e gömülü 103 KB CSS | **Kısmen** | CSS ayrı ve önbelleğe alınabilen dosyada (`hl-ana-de-….css`, 138 KB); HTML 245 KB'tan 148 KB'a indi. Referans paket görselleri 420 px genişlikte indirilip 105 px'te gösteriliyor (8 görsel). Görseller toplam 758 KB (sıkıştırılmamış). |
| 22 | Atölyede 1,3 MB PNG | **Kapsam dışı** | Atölye içi, başka ekip. |
| 23 | Pantone yıl etiketleri kontrastı 3,08:1 | **Düzeldi** | Renk #5f6b76 (önceden #8a949e), beyaz zeminde yaklaşık 5,3:1; 13 px. |
| 24 | Dokunma alanları küçük (19 px, 16 px) | **Düzeldi** | Ürün kartı bağlantıları "Details →" 64×44 px; blog yol bağlantıları "Startseite" 57×33, "Blog" 26×33 px (390 px). |
| 25 | Blog sayfalarında `<main>` yok | **Duruyor** | `/sayfa/de/blog/was-ist-oshibori/` bölgeleri: HEADER, NAV, ARTICLE; `main` ya da `role="main"` yok. Almanca 22 blog sayfasının hiçbirinde yok (ürün sayfalarında var). |
| M1 (12.12) | Isıtıcı adresi `/de/handtuchwaermer/` | **Kısmen** | Ürün adresi `/de/heisstuchwaermer/` oldu, eski adres 301 ile yönleniyor (`hijyenlab-kurulum.php` satır 89; `YONLENDIRME_LISTESI.txt` satır 33). Ama blog adresi hâlâ `/de/blog/handtuchwaermer-benutzen-und-reinigen/` (başlığı doğru: "Heißtuchwärmer richtig benutzen und reinigen"); `llms.txt` satır 125'te de bu adres. |
| M2 (12.12) | IFRA blogunda çift parantez | **Düzeldi** | `was-ist-ifra-duefte-feuchttuecher` ve `…-mindestmenge-lieferzeit`: "Ab 2 Paletten (Oshibori: ab 1 Palette) entwickeln wir…" tek parantez. |

Özet: 27 eski maddeden 13'ü düzeldi, 4'ü kısmen, 4'ü duruyor, 6'sı kapsam dışı (kullanıcı kararı ya da atölye içi). Kötüleşen yok.

## Yeni bulgular

1. **Atölye kapağında "3 Preis sehen" yazıyor, ama Almanca atölye fiyatsız** — önem: **yüksek**
   - Sayfa: `/ana-sayfa/de/`, "Gestalten Sie Ihre Verpackung" kutusu.
   - Kanıt: kapak görseli `site-gorsel/atolye-onizleme-de.webp` adımları "1 Produkt wählen → 2 Logo hochladen → 3 Preis sehen" (de-1280-atolye-kapak.png). Webmaster talimatı satır 41: yabancı diller `/yd/` sürümünü açar, "fiyatsız; Türkiye fiyatı içermez". Kutunun kendi metni de başka şey söylüyor: "…sehen Sie Ihre Verpackung; Ihr Angebot folgt in spätestens 2 Stunden."
   - Sonuç: Alman alıcıya "fiyatı hemen göreceksiniz" sözü veriliyor, atölyede fiyat çıkmıyor. B2B alıcıda bu "sözünü tutmayan site" izlenimi bırakır. Aynı durum EN "See your price" ve FR "Voyez votre prix" kapaklarında da var (kapak-adim3-en-fr-tr.png).
   - Öneri: Yabancı dil kapaklarında 3. adımın yazısını değiştirin. DE: "Angebot erhalten" (teklif alın) ya da "Entwurf ansehen" (tasarımı görün). Yalnız kapaktaki yazı değişir, görsel düzen aynı kalır.

2. **Ana ürün sayfasında telefonda ilk ekranda hiçbir eylem düğmesi yok** — önem: **orta**
   - Sayfa: `/sayfa/de/feuchte-rolltuecher/` (en çok satan ürün), ayrıca 360 px'te `/sayfa/de/oshibori-tuecher/`.
   - Kanıt: 390×844'te ilk düğme ("Angebot mit Ihrem Logo anfordern") üst kenarı 843 px, WhatsApp 868 px; 360×740'ta 864 px. Oshibori 360×740'ta 745 px. Alttaki sabit şerit (WhatsApp / E-Mail) ancak sayfa kaydırılınca açılıyor. İlk ekranda yalnız görsel, başlık, alt başlık, paragraf ve ölçü kutuları var (390-sayfa_de_feuchte-rolltuecher_ilk.png).
   - Öneri: Alt şerit ürün sayfalarında ilk açılışta da görünsün ya da ölçü kutuları düğmelerin altına alınsın. Almanca başlıklar uzun olduğu için (iki satır başlık + iki satır alt başlık) bu sorun en çok Almancada çıkıyor.

3. **Almanca sayfalarda telefon numarası yalnız alt bilgide** — önem: **orta**
   - Sayfa: `/ana-sayfa/de/` ve tüm `/sayfa/de/…`.
   - Kanıt: Almanca ana sayfada `tel:` bağlantısı 1 tane (alt bilgi); Türkçede 5 tane (menü, ilk ekran kartı, alt şerit). İlk ekranda "WhatsApp" + "E-Mail" kartları, alt şeritte "WhatsApp" + "E-Mail" var; masaüstü menüde telefon yok (home-de-1280-ilk.png, 390-rolltuecher-kaydirilmis.png).
   - Neden önemli: KARARLAR.md "Satış 6: menüde 'Fiyat alın' (+ yabancı dillerde telefon)" diyor; kullanıcı kararı da "WhatsApp ve telefon birinci iletişim kanalı". Almancada bu karar uygulanmamış görünüyor. DACH'ta satın almacı büyük siparişte çoğu zaman önce arar.
   - Öneri: Kararın yabancı dillerde nasıl uygulanacağını netleştirin; uygulanacaksa Almanca menüye "+90 542 569 98 69" (kobalt mavi telefon düğmesi) ekleyin. Bilinçli bir tercihse bu maddeyi kapatın.

4. **Sayı ile birim arasında bölünmeyen boşluk hâlâ yok (eski 04'ün kalanı)** — önem: **düşük**
   - Yukarıdaki tabloda 04. Tek seferlik bir düzeltme: kaynakta "25×30 cm", "70–80 °C", "14 cm", "36 Kartons" gibi kalıplarda boşluğu `&nbsp;` yapın (11 dilde aynı kural işe yarar).

5. **"Recycelbar" iddiası hâlâ havluyu da kapsıyor (eski 17)** — önem: **orta**
   - Alman okur için en göze batan metin. Öneri aynı: "Monomaterial-Verpackung aus OPP, recycelbar." Kart altındaki "Recycelbar · Verpackung / Tuch" ayrımı da yalnız ambalaja indirilmeli.

6. **Blog adresinde "handtuchwaermer" kaldı** — önem: **düşük**
   - `/de/blog/handtuchwaermer-benutzen-und-reinigen/` → öneri `/de/blog/heisstuchwaermer-benutzen-und-reinigen/` ve 301 listesine ekleme. Site yayına çıkmadan yapmak en ucuzu.

7. **Küçük Almanca metin rötuşları** — önem: **düşük**
   - "Dank unserer ISO-zertifizierten Produktion liefern wir in jedes Land." (ana sayfa, sertifika bölümü): neden-sonuç bağı Almancada tuhaf okunuyor (sertifika yüzünden her ülkeye teslim). Öneri: "ISO-zertifizierte Produktion – Export in alle Länder."
   - Ürün adı tek değil: başlık "Gerollte Feuchttücher mit Ihrem Logo", hemen altında "Gerolltes Erfrischungstuch · 25×30 cm" (`/sayfa/de/feuchte-rolltuecher/`). Sitenin geri kalanında "Gerolltes Feuchttuch" (19 sayfa) kullanılıyor; alt başlık da buna çekilmeli.
   - Atölye yedek satırında 360/390 px'te satır sonunda tek başına "·" kalıyor: "…wir laden es hoch → ·" / "info@hijyenlab.com" (de-390-atolye-kutu.png).

8. **Blog sayfalarında `<main>` bölümü yok (eski 25)** — önem: **düşük**. Ekran okuyucu "ana içeriğe atla" yapamıyor; `<article>` etrafına `<main>` eklenmesi yeterli.

## Güçlü yönler
- **Almanca metin artık ana dilde yazılmış gibi.** Hitap baştan sona "Sie"; "du/dein" hiç yok. Ürün adları tutarlı ("Heißtuchwärmer BM41" her yerde). "Angebot anfordern", "Kostenlose Muster", "Mind. 1 Palette (36 Kartons)" gibi ifadeler Alman B2B alıcısının beklediği dilde.
- **Kurala uygun ve tutarlı ticari bilgi.** En az 1 palet, karton/palet adetleri, "ca. 25 Tage … zzgl. Versand", "Nachbestellungen etwa 20 Tage", "neutrale Produkte in 5 Tagen", "Versandkosten trägt der Kunde" ana sayfa, SSS ve ürün sayfalarında aynı.
- **SEO kurulum riski büyük ölçüde kalktı.** Her Almanca sayfanın kendi başlığı ve açıklaması var, eklenti bunları ve paylaşım görsellerini kendisi yazıyor; ısıtıcı adresi için 301 yönlendirmesi hazır. Eski en büyük endişemiz (300 elle giriş) çözüldü.
- **Almanca paylaşım görselleri** hem genel hem sayfa başına hazır.
- **Teknik sağlık iyi.** 4 genişlikte yatay taşma yok (scrollWidth = ekran genişliği), sayfa hatası (konsol/pageerror) yok, CLS 0. Yazı tipi siteden yükleniyor, CSS ayrı dosyada.
- **Form Almanya'ya uygun hale geldi.** Ülke soruluyor, telefon isteğe bağlı, cevap e-postayla; WhatsApp yine yanında.
- **Görsel yerelleştirme korunmuş.** Almanca ilk ekranda Alp tarzı otel görseli ve gerçek müşteri paketleri (Sheraton, Swissôtel).
- **Erişilebilirlik rötuşları yapılmış.** Pantone yıl etiketi kontrastı yaklaşık 5,3:1, kart bağlantıları 44 px yüksek.

## Puan: o gün → bugün
- **7,8 → 8,6**
- Neden yükseldi: O gün puanı düşüren en ağır üç konu (elle girilecek başlıklar, paylaşım görselleri, Google Fonts beklemesi) tamamen çözüldü. Almanca metin hataları (Handtuchwärmer, rozet, çift parantez, genel açılış cümlesi) düzeldi; form Almanya'ya uygun hale geldi; dokunma alanı ve kontrast düzeldi.
- Neden 9 değil: Yeni bir yüksek önemli tutarsızlık var (kapakta "Preis sehen", atölye fiyatsız). Ürün sayfasında telefonda ilk ekranda düğme yok. Almancada telefon kanalı görünmüyor. Eski "recycelbar" ve "solange Sie möchten" cümleleri tamamen temizlenmemiş. Bunların hepsi yarım günlük metin/düzen işi.

## Tek cümlelik görüş
Almanca site, 9 Aralık'taki "iyi ama bitmemiş" halinden yayına hazır bir DACH vitrinine dönüştü; yayından önce atölye kapağındaki "Preis sehen" sözü, ürün sayfasında ilk ekrana düğme ve iki eski metin kalıntısı (recycelbar, solange Sie möchten) düzeltilirse 9'u geçer.
