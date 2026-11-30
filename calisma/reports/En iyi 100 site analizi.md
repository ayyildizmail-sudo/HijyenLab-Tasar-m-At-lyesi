# Yüz site kıyası: içerik hazır, yayın öncesi açıklar kapanmalı

## 1. Kısa özet

HijyenLab'in yeni ana sayfası, benzer işi yapan yaklaşık 100 siteyle karşılaştırıldığında **içerik ve güven bakımından en iyilerin arasında**. Logo yükleyip görseli ve teklifi aynı yerde veren Tasarım Atölyesi, ücretsiz baskılı numune ve gerçek otel paketleriyle gösterilen referanslar, bu sitelerin çok azında bir arada bulunuyor. Otel ve restoran tedarikçilerinin 20'sinin hiçbirinde ücretsiz baskılı numune doğrulanamadı. Türkiye'nin büyük markaları da kurumsal baskı yolunu sitelerinde neredeyse hiç göstermiyor. Asıl sorunlar artık içerikte değil, **yayın öncesi teknik açıklarda ve telefondaki küçük sürtünmelerde**. Bağımsız webmaster denetimine göre ana sayfanın birincil butonu, talep kaydetmeyen bir deneme sürümüne gidiyor. Mobil Lighthouse puanı 61, ana görselin açılma süresi (LCP) 7,2 saniye; Google'ın "iyi" sınırı 2,5 saniye. KVKK bağlantısı ölü, kurulum talimatında da iki hatalı adım var. Müşteri gözüyle sayfa ilk izlenimde güçlü ve güven veriyor. Telefonda ise 21,7 ekran boyu tutuyor ve ilk ekranda hiç buton görünmüyor. Bu rapor, yayından önce yapılması gereken 5 düzeltmeyi ve önceki iki raporda olmayan **15 yeni öneriyi** veriyor. Önerilerin çoğu yalnız metin ya da küçük stil değişikliği; hiçbiri fiyat göstermeyi, baskı renk sayısını yazmayı ya da siteyi baştan yapmayı gerektirmiyor.

> **Bu çalışmanın sınırı (önce okuyun):** Karşılaştırılan 100 sitenin hiçbiri doğrudan açılamadı, çünkü araştırma ağı bu sitelere bağlantıyı engelledi. Bu sitelerle ilgili tüm bilgiler, arama motorlarının bu firmaların kendi sayfalarından dizine aldığı metinlerden derlendi; birkaç yerde basın ve dağıtıcı sayfaları kullanıldı, bunlar belirtildi. Bu yüzden 100 sitenin **görsel tasarımı, sayfa uzunluğu, hızı ve telefondaki görünümü incelenemedi**. Rakamlar şirketlerin kendi beyanıdır ve eskimiş olabilir. **HijyenLab'in kendi sayfası ise doğrudan ölçüldü.** Birleşik sayfanın yerel bir kopyası Playwright (telefon ve masaüstü ekran ekran tarama), Lighthouse (hız) ve axe (erişilebilirlik) ile test edildi. Canlı siteye ve github.io'ya da erişilemedi. Bu yüzden atölyenin içi değerlendirilmedi ve gerçek WordPress kurulumundaki hız tahmindir. "(doğrulanmadı)" işareti, tek ya da ikincil kaynağa dayanan bilgileri gösterir.

## 2. Yüz site: beş grup, ne öğrendik

Siteler beş gruba ayrıldı ve her grup için 20 satır toplandı. Dürüst sayım şöyle: **100 satır var, ama dört firma iki grupta birden geçiyor.** MOO ve Packlane 1. ve 4. grupta, Cupprint 1. ve 2. grupta, Paşabahçe 2. ve 3. grupta. Buna karşılık iki satırda iki firma birlikte yer alıyor (Huhtamaki ile CupPrint, Tsilkov ile Septona). Sonuçta **yaklaşık 96 ayrı kuruluş** incelendi. Yaklaşık **18–20 satırda bilgi çok az**; bunlar tablolarda "zayıf" diye işaretlendi. Önceki iki raporda incelenen siteler (Packhelp, Sticker Mule, Vistaprint, Limepack, Duni, Tork vb.) burada tekrar sayılmadı.

### 2.1 Baskı ve ambalaj (20 satır, 5'i zayıf)

| # | Site | Öne çıkan özellik |
|---|---|---|
| 1 | [MOO](https://www.moo.com/us/free-sample-business-cards) (UK) | Ücretsiz numune "kişi başı bir paket"; numunenin örnek baskı olduğunu açıkça söylüyor |
| 2 | [Printful](https://www.printful.com/bulk-orders) (LV/US) | Numune yalnız müşterinin kendi tasarımıyla |
| 3 | Lumi (US) — zayıf | İsimli müşteri vaka çalışması ([casestudies.com](https://www.casestudies.com/company/lumiglobal/case-study/with-their-rebrand-ugmonk-designed-a-new-suite-of-custom-packaging)) |
| 4 | [Arka](https://www.arka.com/faq) (US) | "Bir numune → onay → üretim" 3 adımı |
| 5 | [Pixartprinting](https://pixartprinting.co.uk/exclusive-services) (IT) | Dosya yüklenirken anında, ücretsiz otomatik dosya kontrolü; tasarımcılara ayrı program |
| 6 | [Gogoprint](https://www.gogoprint.sg/how-to-order) (SG) — zayıf | Şablonla başlayan sipariş |
| 7 | [Packola](https://www.packola.com/products/mailer-box) (US) | İndirilebilir kalıp şablonu; mevsimlik ürün sayfaları |
| 8 | [Packlane](https://packlane.com/) (US) | 3D araç; yapay zekâ asistanları için `llms.txt` dosyası |
| 9 | [Pack.ly](https://pack.ly) (AT) | Ayrı "kısa seri" sayfası |
| 10 | StickerApp (SE) | Ürün başına ayrı müşteri puanı ([Trustpilot](https://au.trustpilot.com/review/stickerapp.com)) |
| 11 | [Cupprint](https://cupprint.com/en) (IE) | Açılışta en az adet ve gün ("15 günde"); her çevre iddiası adı konmuş bir standarda bağlı |
| 12 | [EcoEnclose](https://www.ecoenclose.com/free-samples/) (US) | Numunede sayılı söz: "2 saatte incelenir, 24 saatte kargoda"; "neden en az adet var" yazısı |
| 13 | [Discount Mugs](https://www.discountmugs.com/) (US) | Fiyat eşleme garantisi (alınmaz) |
| 14 | Zazzle (US) — zayıf | Resmî kurumsal sayfa bulunamadı |
| 15 | [Sense2](https://sense2.com/product/1469) (AU/NZ) | **En yakın ürün:** logolu ıslak havlu; en az 10.000 adet, 8–12 hafta üretim |
| 16 | [KimEcopak](https://www.kimecopak.ca/products/custom-logo-paper-napkin-low-moq) (CA) | En az adedi "koli" ile yazıyor |
| 17 | [Custom Box Printing](https://customboxprinting.com/custom-napkins) (US) | Ücretsiz kalıp ve tasarım desteği |
| 18 | [Matbuu](https://www.matbuu.com/kurumsal-satis) (TR) | Zincir ve çok şubeli firmalar için ayrı "Kurumsal Satış" ve özel temsilci |
| 19 | [Bidolubaskı](https://www.bidolubaski.com/) (TR) — zayıf | Ana sayfası arama motorunda "Application error" diye görünüyor: JavaScript'e bağımlı sayfanın çöktüğü canlı bir örnek |
| 20 | [Promotional Product Inc](https://www.promotionalproductinc.com/antibacterial-wet-wipes-2-0-full-color-digital) (US) — zayıf | ABD promosyon kataloglarında logolu ıslak mendil standart ürün |

**Dersler.** Birincisi, **HijyenLab'in hızı gerçek bir üstünlük.** En yakın benzer Sense2 8–12 haftada, Cupprint 15 günde üretiyor ([Sense2](https://sense2.com/product/1469), [Cupprint](https://cupprint.com/en)); karşılaştırma yapan otel alıcısı haftalar bekliyor. İkincisi, en iyiler belirsizliği **fiyatla değil, süre ve kapsamla** gideriyor: EcoEnclose numunenin kaç saatte çıkacağını ([EcoEnclose](https://www.ecoenclose.com/free-samples/)), MOO numunenin ne olduğunu ve ne olmadığını yazıyor ([MOO](https://www.moo.com/uk/free-sample-business-cards)). Bu, HijyenLab'in "fiyat sayfada yok" kuralıyla tam uyumlu. Üçüncüsü, alıcıyı **türüne göre ayırmak** yaygın: zincir müşteriye temsilci (Matbuu), ajansa kalıp şablonu (Packola, Packlane). Dördüncüsü, Bidolubaskı'nın çöken ana sayfası, HijyenLab'in sayfayı düz HTML tutma ve atölyeyi sonradan yükleme kararını doğruluyor ([Bidolubaskı](https://www.bidolubaski.com/)).

### 2.2 Otel, restoran (HoReCa) ve hijyen tedarikçileri (20 satır, 5'i zayıf)

| # | Site | Öne çıkan özellik |
|---|---|---|
| 1 | FSX (JP) | Oshibori lideri; nakışlı oshiboriyi "işletmenin ilk izlenimini değiştiren marka aracı" diye satıyor ([newscast.jp](https://newscast.jp/smart/news/4699871)) |
| 2 | Oshibori Europe (FR) | Logo ve **özel koku**; havlu, tepsi, maşa ve makineyi tek set olarak satıyor ([ehonline](https://ehonline.eu/en/fournisseur/oshibori-europe-4)) |
| 3 | [Diamond Wipes](https://www.gcimagazine.com/home/company/21165237/diamond-wipes-international) (US) | Özel etiketli ıslak mendil, 300+ formül |
| 4 | [BioPak](https://aipack.com.au/wp-content/uploads/2025_AIP_Sustainable_Case_Study_BioPak_Beer_Cups.pdf) (AU) | Kullanım sonrası kompost hizmeti |
| 5 | [Detpak](https://www.detpak.com/design-your-own/) (AU) | Küçük seriler için ayrı kardeş marka |
| 6 | [Huhtamaki](https://www.huhtamaki.com/en/foodservice/about/technology/) + [CupPrint](https://cupprint.com/en) (FI/IE) | Üç tasarım yolu: hazır şablon, dosya yükle, tasarımcı desteği |
| 7 | [Papstar](https://www.papstar.com/fileadmin/user_upload/Kataloge_und_Salesfolder/Neuheiten_Gedeckter_Tisch_01-2026.pdf) (DE) — zayıf | Katalogda en az adet "100 koli" |
| 8 | [Kimberly-Clark Pro](https://kcprofessional.com/en-us/industries) (US) | 8 sektör sayfası, aralarında "Konaklama" ve "Küçük işletme" |
| 9 | [Lavazza Professional](https://lavazzausa.com/en/business/food-service-stories) (IT) | Referanslar logo şeridi değil, "Horeca Hikâyeleri" bölümü |
| 10 | Lucart (IT) | Belge kamuya açık bir sicilde doğrulanabiliyor ([EU Ecolabel](https://environmental-data.ec.europa.eu/ecolabel/products/product_146820.html)) |
| 11 | [Katrin](https://www.metsagroup.com/katrin/about-katrin/katrin-brand-and-our-company) (FI) | İki kelimelik marka sözü: "clean and green" |
| 12 | [Papernet](https://www.sofidel.com/en/business-lines/away-from-home/) (IT) | İddiayı müşterinin kazancı olarak söylüyor ("tesisat arızasında %40'a varan tasarruf") |
| 13 | [Bunzl Catering](https://www.bunzlcatering.co.uk/?p=5809) (UK) | Başka tedarikçiden baskılı ürünü devralıyor, "çoğu durumda ücretsiz" ([Public Sector Catering](https://www.publicsectorcatering.co.uk/news/bunzl-catering-supplies-introduces-new-branding-and-labelling-scheme)) |
| 14 | [Paşabahçe](https://www.glassonweb.com/news/pasabahce-redefining-standards-horeca-world) (TR) | İndirilebilir otel kataloğu |
| 15 | [Groupe GM](https://www.trendhunter.com/trends/groupe-gm) (FR) | Bağımsız kuruluşça (SGS) doğrulanmış iddia; tavsiye yazılarıyla müşteri çekiyor |
| 16 | [Mitre Linen](https://www.mitrelinen.co.uk/personalising-your-linen) (UK) | Kişiselleştirme seçeneklerini somut sayıyor; 5 yıldızlı otelleri ve müdürlerini adıyla veriyor |
| 17 | [Standard Textile](https://www.textileworld.com/textile-world/2025/10/standard-textile-and-accor-announce-launch-of-mascioni-hotel-collection-at-luxury-properties-worldwide/) (US) — zayıf | Accor ortaklığı |
| 18 | Swantex (UK) — zayıf | "İngiltere'de üretildi" vurgusu (doğrulanmadı) |
| 19 | Hollander (US) — zayıf | Konaklama için web varlığı neredeyse yok |
| 20 | Wet-Nap / PDI (US) | Logo baskı yolu yok; alıcılar kendi etiketini yapıştırıyor |

**Dersler.** Birincisi, **ücretsiz baskılı numune bu grupta bir istisna.** 20 sitenin hiçbirinde doğrulanamadı; BioPak ve Katrin numuneyi yalnız bayi üzerinden veriyor. İkincisi, en yakın örnekler (FSX, CupPrint, Mitre) logolu ürünü **işletmenin markalama aracı** olarak sunuyor, salt sarf malzemesi olarak değil ([newscast.jp](https://newscast.jp/smart/news/4699871)). Üçüncüsü, alıcının engelini kaldıran somut teklifler var: Bunzl'un "mevcut baskınızı devralırız" sözü ([Public Sector Catering](https://www.publicsectorcatering.co.uk/news/bunzl-catering-supplies-introduces-new-branding-and-labelling-scheme)), Mitre'nin seçenekleri tek tek sayması ([Mitre](https://www.mitrelinen.co.uk/personalising-your-linen)). Dördüncüsü, büyük ıslak mendil markaları (Wet-Nap) logo baskısını internetten satmıyor. HijyenLab'in doldurduğu boşluk gerçek.

### 2.3 Türkiye ve bölge (20 satır; 21 firma; 3–4 satırda bilgi çok az)

| # | Site | Öne çıkan özellik |
|---|---|---|
| 1 | [Eczacıbaşı / Selpak Professional](https://eczacibasituketim.com/en/corporate/b2b-sales/away-from-home) | B2B yolu kurumsal menüde 3 tık derinde; turizm, catering, sağlık diye bölünmüş |
| 2 | Papia / Hayat Kimya — zayıf | Görünür kurumsal satış sayfası yok |
| 3 | Lila / Nua Professional | İki rakamlı güven satırı (ülke + satış noktası) ([kariyer.net](https://www.kariyer.net/firma-profil/lila-kagit-san-ve-tic-a-s-8539-33417)) |
| 4 | [Korozo](https://korozo.com.tr) | Başlık alıcıya "siz" diye hitap ediyor; ama ülke sayısı sayfadan sayfaya değişiyor (75, 80, 88) |
| 5 | [Paşabahçe](https://www.pasabahce.com/en-mk/about-us/) | "90 yıl" ve "150 ülke"; ağır flipbook kataloglar |
| 6 | [Kütahya Porselen](https://kurumsal.kutahyaporselen.com/uploads/2025/05/horeca-2025-v4.pdf) | HoReCa ayrı "kurumsal." alt alan adında |
| 7 | [Özdilek](https://www.ozdilekholding.com.tr/en/areas-of-activity/production) | Kendi otelleri ürünlerinin vitrini |
| 8 | [Taç / Zorlu](https://www.zorlu.com.tr/en/fields-of-activity/sectors/textile) | Otel için kurumsal yol bulunamadı |
| 9 | Yataş Proje — zayıf | Web varlığı bulunamadı |
| 10 | Eyüp Sabri Tuncer | Toptan format pazar yerlerinde; kurumsal sayfa yok |
| 11 | [Rebul](https://www.trendyol.com/rebul-x-b677) | Pazar yerinde ürün adı "Tekli Cafe Otel" |
| 12 | Uni Wipes — zayıf | Yalnız perakende |
| 13 | [Hotpack](https://www.hotpackglobal.com/faq-category/customisation/page/2) (BAE) | "Özelleştirme" başlıklı SSS: süre ve en az adet; ülkeye özel sayfa ([KSA](https://www.hotpackglobal.com/ksa/)) |
| 14 | Falcon Pack (BAE) | Baskı yolu yok; tek dokunuşla teslimat |
| 15 | [Napco](https://napconational.com) (S. Arabistan) | Hijyen alıcısı için ayrı site |
| 16 | [Fine Solutions](https://www.finehh.com/) (Ürdün/BAE) | Açılışta hijyen kanıtı; otomatik yeniden sipariş uyarısı üzerinde çalışıyor |
| 17 | [Papoutsanis](https://www.papoutsanis.gr/en/customer-care/faq/) (Yunanistan) | Kayıtlı otel müşterisine yeniden sipariş mağazası |
| 18 | [NEF-NEF Hotel](https://hotel.nef-nef.gr/cms/en/content/about-us.aspx) (Yunanistan) | Başlıkta telefon; tek doğrulanabilir sayı ("1.500+ tesis") |
| 19 | Mega Disposables (Yunanistan) | Kendi markası ve özel etiket yan yana |
| 20 | Tsilkov / Septona (Bulgaristan) | Tedarik platformunda en az adet baştan yazılı ([wonnda](https://wonnda.com/suppliers/tsilkov/)) |

**Dersler.** Birincisi, **HijyenLab'in kurumsal baskı yolu, Türkiye'nin büyük markalarından daha açık.** Eczacıbaşı'nın yolu menüde gömülü; Papia, Taç, Yataş ve Eyüp Sabri Tuncer'de bulunamadı. Bu markalar bayi ve fuara dayanıyor. İkincisi, Türk kurumsal alıcı **fatura ve firma bilgisini** önemsiyor. Trendyol'un "Kurumsal Faturaya Uygun" süzgeci ([Trendyol](https://www.trendyol.com/rebul-x-b677)) ve Makro'nun "kurumsal faturalandırma" vurgusu ([Makro](https://medium.com/-makro/0b66584d4885)) bunu gösteriyor. HijyenLab sayfasında bu soru cevapsız. Üçüncüsü, **mevcut müşteriye ayrı yol** açmak işe yarıyor (Papoutsanis, Fine Solutions). Dördüncüsü, Korozo'nun çelişen ülke sayıları, HijyenLab'in "ülke sayısı yazmama" kararının doğru olduğunu gösteriyor ([Korozo](https://korozo.com.tr/en/group-companies/korozo-flexibles/)).

### 2.4 Tasarım aracı ve numune akışları (20 satır; biri şirket değil bir modül)

| # | Site | Öne çıkan özellik |
|---|---|---|
| 1 | [IKEA Mutfak Planlayıcı](https://www.ikea.com/nl/en/customer-service/knowledge/articles/be3b20b1-8175-413d-b19f-36f538e9c78d.html) | Bitmiş tasarıma kod; bağlantı, e-posta ya da QR ile paylaşım |
| 2 | [Nike By You](https://www.nike.com/help/a/what-is-nikeid) | Son adımda kişisel yazı; kaydetmek için üyelik şart |
| 3 | [mymuesli](https://UK.mymuesli.com/mixer-tips) | Müşteri ürüne ad veriyor ve paketini seçiyor |
| 4 | Warby Parker Evde Deneme | 2025 sonunda kapandı; sanal deneme fiziksel denemenin yerini aldı ([eMarketer](https://www.emarketer.com/content/warby-parker-ends-home-try-on-bets-on-stores-and-eye-exams)) |
| 5 | [Casper](https://casper.com/pages/trial) | Koşulları açık yazılmış deneme süresi |
| 6 | [Farrow & Ball](https://www.farrow-ball.com/delivery-returns) | Numune gerçek ürünün küçüğü, 2–3 günde |
| 7 | [Samplize](https://samplize.com/pages/faq) | Saatli söz: "gece yarısına kadar verilen sipariş ertesi iş günü" |
| 8 | [Kvadrat](https://www.kvadrat.dk/en/website-guide) | Numune siparişini canlı izleme |
| 9 | [VELUX](https://www.velux.co.uk/get-started/roofwindow-configurator) | Araç sonucu, uygulayıcıya giden hazır talep |
| 10 | [Schüco](https://www.schueco.com/de-en/home-owners/configurator) | "Sizi arayacağız" diye sonraki adımı söylüyor; arka planda teknik kontrol |
| 11 | [Hilti](https://www.hilti.com.sg/content/hilti/A2/SG/en/support/support/hilti-website-help-center.html) | Teklif tek tıkla siparişe dönüşüyor |
| 12 | [Würth](https://www.wuerth-industrie.com/web/en/wuerthindustrie/cteile_management/ecommerce/wuerth_online_shop/wuerthonlineshop.php) | Talebi yöneticiye onaya gönderme |
| 13 | [Uline](https://www.uline.com/CustomerService/ULINE_FAQ_Ans?FAQ_ID=20) | "18.00'e kadar verilen sipariş aynı gün kargoda" |
| 14 | [Rugs USA](https://rugsusa.com/custom-rugs) | Müşterinin en çok korktuğu adım için ölçü rehberi |
| 15 | [Ooni](https://ooni.com/pages/oven-comparison) | Yan yana karşılaştırma tablosu |
| 16 | [Lovevery](https://lovevery.com/products/play-kits) | Tek bilgi (doğum tarihi) her şeyi kişiselleştiriyor |
| 17 | [MOO](https://www.moo.com/us/sample-packs/free-sample-business-cards) | "Kişi başı bir paket" sınırı açıkça yazılı (1. grupta da var) |
| 18 | [Packlane](https://packlane.com/samples) | İki numune türü: genel kit ya da kendi tasarımınız (1. grupta da var) |
| 19 | Function of Beauty | Adı şişeye basıyor; bir uzmana göre asıl fayda bu olabilir ([Well+Good](https://www.wellandgood.com/is-custom-shampoo-worth-it)) |
| 20 | [HubSpot fiyat tahmin modülü](https://ecosystem.hubspot.com/marketplace/modules/price-estimator-module-by-media-source) | Seçimleri kısa bağlantıyla kaydetme ve paylaşma (bir şirket sitesi değil, modül) |

**Dersler.** Birincisi, en iyi akışların hepsi aynı biçimde: kısa seçim, müşterinin kendi sonucunu görmesi, sonra bağlayıcı olmayan bir sonraki adım. HijyenLab'in atölyesi ilk iki aşamayı zaten veriyor. **Eksik olan "sonrası":** tasarımı kaydetmek ya da paylaşmak, seçimi numune talebine taşımak ve "şimdi ne olacak" bilgisini vermek ([IKEA](https://www.ikea.com/se/en/customer-service/knowledge/articles/8fc7f425-42cc-46e4-geef-g0eg5g334f73.html), [Schüco](https://www.schueco.com/de-en/home-owners/configurator)). İkincisi, otel ve restoranda satın alma çoğu zaman iki kişilik bir iş (alan kişi ve onaylayan). Paylaşılabilir bir görsel bunu kolaylaştırır ([Würth](https://www.wuerth-industrie.com/web/en/wuerthindustrie/cteile_management/ecommerce/wuerth_online_shop/wuerthonlineshop.php)). Üçüncüsü, Warby Parker'ın evde denemeyi kapatması, HijyenLab'in sırasının doğru olduğunu gösteriyor: önce sanal görsel, sonra fiziksel numune ([Modern Retail](https://www.modernretail.co/technology/why-warby-parker-and-amazon-killed-home-try-on)). Dördüncüsü, **üyelik istememek bir üstünlük**: Nike, IKEA (kaydetmek için) ve Kvadrat hesap istiyor, HijyenLab istemiyor.

### 2.5 Ödüllü üretici siteleri (20 satır; 4–5'inde ayrıntı yok)

| # | Site | Öne çıkan özellik |
|---|---|---|
| 1 | [Yucca Packaging](https://www.awwwards.com/sites/yucca-packaging) (ZA) | Ambalaj tedarikçisi; ödülü gösteriş değil, sadelik getirdi (Awwwards SOTD) |
| 2 | [Porter Packaging](https://www.awwwards.com/inspiration/products-index-porter-packaging-1) (NZ) | Büyük kartlar yerine sıkı bir ürün listesi |
| 3 | [Velvet Packaging](https://www.awwwards.com/sites/velvet-packaging) — zayıf | Ödül düzeyi doğrulanmadı |
| 4 | [Inovar](https://news.designrush.com/bop-design-rebrands-inovar-packaging-doubles-new-user-acquisition-three-months) (US) | Etiket basan firma; tek kimlik ve tek yapıyla 3 ayda %118 yeni kullanıcı (ajans beyanı) |
| 5 | [Ambrose](https://makedigitalgroup.com/work/ambrose/) (US) | Satış, servis ve ürün için ayrı yollar; %800 talep artışı (ajans beyanı, başlangıç verisi yok) |
| 6 | [Gamer Packaging](https://windmillstrategy.com/case-studies/website-design-for-a-full-service-packaging-firm) (US) | Sonuç yalnız oturum süresi; zayıf ölçü |
| 7 | [COPREC](https://www.awwwards.com/sites/coprec) (JP) | "Fabrikamızla gurur duyuyoruz" sayfanın ana fikri |
| 8 | [Cly-Del](https://awwwards.com/sites/cly-del) (US) | 1939'dan beri dördüncü kuşak aile işi |
| 9 | [Knupfer Metallbau](https://www.awwwards.com/sites/knupfer-metallbau) (DE) | Yalnız iki renk (siyah ve kırık beyaz) |
| 10 | Hays Woodworking (US) — zayıf | 2025 ödülü, ayrıntı yok |
| 11 | [Carbo](https://www.awwwards.com/sites/carbo) — zayıf | Özel 3D ve hareket: hız kuralının tersi |
| 12 | [Aalberts](https://www.awwwards.com/sites/aalberts-industries) (NL) — zayıf | 2015, eski |
| 13 | [Antico Setificio Fiorentino](https://www.awwwards.com/sites/antico-setificio-fiorentino) (IT) | Çalışan ipek atölyesi, üç renk |
| 14 | [Konstantopoulos "Olymp"](https://awwwards.com/konstantopoulos-sa-olymp-case-study.html) (GR) | Ham zeytinden işlenmiş ürüne; ama ağır kaydırma kütüphanesiyle |
| 15 | [Ceremony Coffee](https://www.awwwards.com/sites/ceremony-coffee-roasters) (US) | Lezzeti görselle anlatıyor |
| 16 | [Soyuz Coffee](https://www.awwwards.com/sites/soyuz-coffee-roasting) — zayıf | 2014, eski |
| 17 | [Tillamook](https://madeinhaus.com/work/tillamook-com) (US) | Her ürün ailesine "nasıl yapılıyor" anlatımı (Webby) |
| 18 | [Gelato La Boca](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/food-drink/322326/gelato-la-boca-website) (US) | Gösteriş değil, kişilik ve renk (Webby 2025) |
| 19 | [Briloner](https://www.red-dot.org/project/briloner-leuchten-40676) (DE) | Raftan siteye tek görsel dil (Red Dot 2025) |
| 20 | [Rolf Benz](https://www.red-dot.org/project/rolf-benz-21327) (DE) | Site ile basılı katalog aynı görünüyor |

**Dersler.** Birincisi, 2023–2025'te ödül alan sanayi siteleri büyük markalar değil, **"kendimiz, burada, gururla yapıyoruz" diyen küçük fabrikalar** (COPREC, Cly-Del, Knupfer). HijyenLab'in "Kendi bünyemizde baskı" bölümü bu mesajı taşıyor, ama yalnız tek bir bölümde. İkincisi, **sonucu ölçülen vakalar başarıyı hareketle değil, yapıyla açıklıyor**: tek kimlik, net yollar, formlar (Inovar, Ambrose). Hiçbiri animasyonu başarı nedeni olarak göstermiyor. Bu, HijyenLab'in hız önceliğini destekliyor. Üçüncüsü, ağır hareket kullanan ödüllüler (Olymp, Carbo) hiçbir dönüşüm verisi yayımlamıyor. Dördüncüsü, **ajans vakalarının hiçbirinde başlangıç ölçümü yok**. HijyenLab yayından önce bugünkü durumunu kaydederse, kazancı gerçekten gösterebilir ([MarTech](https://martech.org/how-a-website-redesign-drove-120-leads-and-1400-more-traffic-for-a-b2b-manufacturer/)).

## 3. Artılarımız, eksiklerimiz, doğru yaptıklarımız

### Artılarımız: yüz sitenin çoğunda olmayan beş şey

**Tasarım Atölyesi, karşılaştırılan sitelerin neredeyse hiçbirinde bu biçimde yok.** Logo yükleme, görsel ve teklif aynı yerde, ana sayfanın içinde, üyelik istemeden. Benzer araçlar ayrı sayfada açılıyor (CupPrint, Packlane), üyelik istiyor (Nike, IKEA kaydetme) ya da talep üzerine çalışıyor (Detpak "küçük bir ücretle"). **Ücretsiz baskılı numune**, otel ve restoran tedarikçileri arasında doğrulanmış tek bir örnekte bile bulunamadı. Baskı ve ambalaj grubunda da ücretli (Vistaprint ambalaj), indirimli (Printful) ya da iadeli (Arka) numune daha yaygın ([Printful](https://printful.com/pricing), [Arka](https://www.arka.com/products/custom-retail-boxes)). **Referansların gerçek otel paketleriyle gösterilmesi**, Lavazza ve Mitre gibi isim veren birkaç site dışında rakipsiz. **Kendi baskı hattı ve hız**, 8–12 haftalık (Sense2) ve 15 günlük (Cupprint) örnekler yanında belirgin bir üstünlük. Son olarak **WhatsApp'ı ana kanal yapmak**, incelenen yabancı sitelerin hiçbirinde görülmedi ve Türk alıcısının alışkanlığına uyuyor (önceki raporda kaynaklı).

### Eksiklerimiz: teknik açıklar ve telefondaki sürtünmeler

Eksiklerin çoğu ölçümle bulundu, karşılaştırmayla değil. Birincisi, **birincil buton yanlış yere gidiyor.** "Logonuzla fiyat alın" butonunun indiği atölye, kişisel bir github.io hesabındaki deneme dalını gösteriyor ve talep kaydetmiyor (webmaster denetimi, yerel inceleme). İkincisi, **telefonda hız yetersiz.** Mobil LCP 7,2 saniye. Bunun nedeni, sayfaya gömülü (base64) ~741 KB görsel ve The7 temasının bu büyük belge tamamen inene kadar sayfayı örten yükleyicisi. Üçüncüsü, **telefonda ilk ekranda hiç buton yok.** Arama, WhatsApp ve "Fiyat alın" 702–823 px arasında, ekran ise 664 px. Dördüncüsü, **iki çıkmaz nokta var:** ısıtıcı kartında hiç eylem yok, ölçü etiketleri tıklanır gibi duruyor ama tıklanmıyor. Beşincisi, **kurumsal alıcı firma kimliğini ve fatura bilgisini bulamıyor.** Altıncısı, **baskı bölümündeki klişe görseli üç ayrı renk şeridi gösteriyor**; bu, renk sayısını görselle ima ediyor ve "renk sayısı yazılmaz" kuralına ruhen aykırı. Yedincisi, **mevcut müşteriye ayrı yol yok**; tekrar sipariş veren de yeni müşteri gibi atölyeden geçiyor. Sekizincisi, **atölyenin "sonrası" zayıf**: kaydetme, paylaşma ve seçimi numuneye taşıma yok (2.4'teki siteler). Erişilebilirlik tarafında da kontrast hataları ve açılış slaytında durdurma düğmesinin olmaması öne çıkıyor (5. bölüm).

### Doğru yaptıklarımız: yüz sitenin onayladığı kararlar

**Fiyatı sayfada göstermemek** doğru. Otel ve restoran tedarikçilerinin ve bölge firmalarının hiçbiri, dizindeki metinlerde özel baskı için fiyat göstermiyor; hepsi forma, SSS'ye ya da kayıtlı mağazaya yönlendiriyor. **Ülke sayısı yazmamak** doğru (Korozo'nun çelişen rakamları). **Sayfayı düz HTML tutup atölyeyi sonradan yüklemek** doğru (Bidolubaskı'nın çöken ana sayfası). **Hareketi kısıtlamak** doğru: sıcak/serin kendiliğinden duruyor, referans şeridinde durdurma düğmesi var, hepsi "hareketi azalt" tercihine uyuyor. Ölçülen vakalar da başarıyı hareketle değil yapıyla açıklıyor. **En az adet ve üretim süresini yazmak** doğru: Cupprint ve Hotpack de bunu öne koyuyor. Teknik temel de sağlam: JavaScript maliyeti yok denecek kadar az (TBT 0 ms), sayfa kayması çok düşük (CLS 0,004–0,011), tüm görsellerde boyut tanımlı, CSS kuralları bölüm önekiyle kapsanmış, başlık sırası ve alt metinler doğru, dış bağlantılar güvenli (`rel="noopener"`). Atölyenin %77'den sayfanın ortasına (%50) çıkması da önemli bir ilerleme.

## 4. Müşteri gözüyle: güven hemen geliyor, telefon uzun kalıyor

Sayfa, iki boyutta ekran ekran tarandı: iPhone 13 (390×664 görünür alan) ve masaüstü (1440×900). Üç kişinin yürüyüşü uzman değerlendirmesidir; gerçek kullanıcılarla test yapılmadı. Önizlemede WordPress menüsü olmadığı için gerçek sitede ilk ekran biraz daha aşağı kayacak.

**Antalya'da 4 yıldızlı otelin satın alma müdürü (telefon).** İlk 5 saniyede Sheraton, Swissôtel, Rixos ve Mövenpick paketlerini görüyor: "Ciddi bir firma." Ama ilk ekranda buton yok. İkinci ekranda güvence cümlesini okuyor, 300 px aşağıda aynı cümleyi bir kez daha görüyor. Rulo kartında 30×35 ölçüsüne dokunuyor, bir şey olmuyor. Oshibori ve ısıtıcı kartı onun için en değerli yer, ama ısıtıcı kartında buton yok. **Büyük olasılıkla 10–11. ekranda numune isteyerek çıkıyor**; bu iyi bir çıkış.

**İstanbul'da restoran sahibi (telefon, tek elle, 2–3 dakika).** Açılış "Otellerde" ile başlıyor: "Bana göre mi?" Kafe sekmesi 6,5 saniye sonra geliyor, ama o sırada kaydırmış oluyor. Ürün kartlarında "En az 10.000 adet" ve "En az 5.200" görüyor: "Bu bana çok fazla." Cevap ("Baskısız: en az 1 koli") 14–15. ekranda ve kartlardan oraya bağlantı yok. **En riskli terk noktası 4–5. ekran.** Ya 2. ekranda WhatsApp'a geçiyor ya da burada çıkıyor.

**Banka ya da bakanlıkta kurumsal satın alma uzmanı (masaüstü).** İlk ekranda butonlar, güvence satırı ve sektör listesi bir arada. "Resmi kurumlar"a tıklıyor; BOTAŞ, İBB ve TÜBİTAK'ı görüp güveniyor. Sıcak/serin bölümü ona alakasız geliyor. Atölyenin "tam ekranda açın" bağlantısı kişisel adlı bir github.io adresine gidiyor; kurumsal görünmüyor. Belgelerden memnun, ama firma unvanının HijyenLab'le ilişkisini, vergi bilgisini ve kuruluş yılını arıyor. **Sayfanın sonuna inen tek kişi bu.** Alt bilgide atölye bağlantısı yok.

### Uzunluk: telefonda 21,7 ekran, masaüstünde 12,5 ekran

Telefonda sayfa **14.420 px, yani yaklaşık 21,7 ekran boyu**. Masaüstünde **11.251 px, yaklaşık 12,5 ekran**. Metin az: toplam 983 kelime, yaklaşık 4 dakikalık okuma. Ziyaretçiler bakma sürelerinin %57'sini ilk ekranda, %74'ünü ilk iki ekranda geçiriyor ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)).

| # | Bölüm (telefon) | Başladığı ekran | Yükseklik (px) | Ekran boyu |
|---|---|---|---|---|
| 1 | Açılış | 1 | 939 | 1,41 |
| 2 | Ürünlerimiz (+Oshibori, ısıtıcı) | 2,4 | 3.556 | 5,36 |
| 3 | Sıcak/serin | 7,8 | 1.138 | 1,71 |
| 4 | Referanslar | 9,5 | 652 | 0,98 |
| 5 | Ücretsiz numune | 10,5 | 992 | 1,49 |
| 6 | Tasarım Atölyesi (başlık 593 + iframe 664) | 12,0 | 1.340 | 2,02 |
| 7 | Baskısız ürünler | 14,0 | 1.277 | 1,92 |
| 8 | Kendi bünyemizde baskı | 15,9 | 995 | 1,50 |
| 9 | İhracat, belgeler, çevre | 17,4 | 1.130 | 1,70 |
| 10 | İletişim ve alt bilgi | 19,1 | 2.401 | 3,62 |
| | **Toplam** | | **14.420** | **21,7** |

Masaüstünde bölümler sırasıyla 876, 2.410, 870, 816, 709, 1.470, 697, 711, 1.320 ve 1.370 px; atölye 7. ekranda başlıyor. **Sayfa çok mu uzun?** Masaüstünde hayır; 12,5 ekran bu tür bir tanıtım sayfası için makul. Telefonda sınırda. Sayfanın ilk yarısı (açılış, ürünler, numune, atölye) doğrudan satışa hizmet ediyor; ikinci yarısını (yaklaşık 8 ekran) çoğu telefon ziyaretçisi görmüyor. **Yoruyor mu?** Okuma açısından hayır. Kaydırma açısından ürünlerin 5,4 ekranı ve iletişimin 3,6 ekranı orta derecede yoruyor. Yorgunluğu uzunluktan çok tekrarlar artırıyor.

### Tekrarlar, butonlar ve hareket

**Tekrarlar.** Güvence cümlesi kelimesi kelimesine 3 kez geçiyor (açılış, ürünler girişi, atölye). Telefonda ilk ikisi aynı ekranda. "2 saat" 5 kez, "ücretsiz" 13 kez, "80°C" 3 kez geçiyor. Telefon numarası ve adres üçer kez yazıyor. Açılış ve atölyedeki tekrar onaylı "aynı söz her yerde" kararına uygun; ürünler girişindeki kopya ise fayda katmıyor.

**Butonlar.** Telefonda 33 tıklanabilir öğe var. Bunların 16'sı satışa dönük ve 6 farklı yere gidiyor. Ana dil tutarlı: 6 yeşil "fiyat alın" butonunun hepsi atölyeye gidiyor. Üç sorun var. Butonlar uygulamanın kendisine değil atölye başlığına iniyor, yani ziyaretçi önce yaklaşık 590 px metin görüyor. Isıtıcı kartı ve ölçü etiketleri çıkmaz. Alt bilgide atölye bağlantısı yok.

**Hareket.** Telefonda 3, masaüstünde 4 hareketli bölge var: açılış slaytı (6,5 saniyede bir, fotoğraf geçişi, yavaş yakınlaşma ve paketlerin belirmesi), masaüstündeki sonsuz "aşağı kaydır" işareti, sıcak/serin (4 geçişten sonra duruyor) ve referans şeridi (durdurma düğmesi var). Önceki rapordan bu yana hareket kontrol altına alınmış. Kalan fazlalık, masaüstündeki "aşağı kaydır" animasyonu ve açılış slaytında görünür bir durdurma düğmesinin olmaması.

### Genel his: güvenilir üretici, telefonda uzun katalog

Sayfaya giren biri şunu hissediyor: **"Büyük kurumlarla çalışan, düzenli, güvenilir bir üretici. Fiyatı da burada alabiliyorum."** İlk izlenim güçlü ve temiz; kalabalık ya da ucuz bir his yok. Telefonda ise ikinci yarıda sayfa uzun bir katalog gibi hissettiriyor. Küçük işletme "bana göre mi?" sorusuna ve en az adet rakamına erken takılıyor. Kurumsal alıcı görsel olarak ikna oluyor, ama tedarikçi kaydı için firma bilgisini arıyor. Kısacası içerik doğru; kalan sorunlar küçük sürtünmeler.

## 5. Bağımsız webmaster denetimi: temiz kod, ama yayın öncesi beş engel

Denetçi projeyi ilk kez gördü ve hiçbir dosyayı değiştirmedi. Birleşik sayfa yerel sunucuda sıkıştırmasız ve gzip'li olarak servis edildi. Canlı site için, daha önce kaydedilmiş canlı ana sayfa HTML'i kullanıldı.

### Ölçülen rakamlar

| Ölçüm (Lighthouse, yerel) | Performans | FCP | LCP | CLS |
|---|---|---|---|---|
| Mobil, sıkıştırmasız | 57 | 8,0 s | 9,0 s | 0 |
| Mobil, gzip | 61 | 6,0 s | 7,2 s | 0,005 |
| Masaüstü | 85 | 1,5 s | 1,9 s | 0,011 |

Birleşik sayfa tek belge olarak 1,3 MB. Bölümler toplam ~830 KB ekliyor (gzip ile ~575 KB); bunun **~741 KB'ı gömülü görsel**. En ağır bölüm referanslar (225 KB; 39 logo CSS arka planı olarak gömülü), ardından sıcak/serin (127 KB) ve açılış (116 KB) geliyor. JavaScript beş küçük script, toplam ~4 KB, TBT 0 ms. Atölye iframe'i ise yüklendiğinde **145 istek ve 3,34 MB** getiriyor (118 JS dosyası, tek bir 1,33 MB PNG); yani ana sayfanın tamamından ağır. Lighthouse SEO puanı 54; bunun nedeni önizlemeye bilerek konan `noindex` ve eksik sayfa açıklaması. axe, 13 öğede kontrast hatası ve bir "main bölgesi yok" uyarısı buldu.

Canlı sitede The7 temasının sayfa yükleyicisi, belge tamamen indikten 300 ms sonra kalkıyor. Bu büyük belgeyle birleşince, mobilde açılış görseli fiilen tüm HTML inene kadar örtülü kalıyor. Denetçinin tahmini: canlıda mobil LCP 6–8 saniye. Yükleyici kapatılır ve gömülü görseller medya kütüphanesine taşınırsa 2,5–3 saniye düzeyine inmesi bekleniyor. Bu bir tahmin; yayından sonra PageSpeed ile ölçülmeli. Görselin silikleşerek (opacity) gelmesinin LCP'yi geciktirdiği ayrıca biliniyor ([Shopify.dev](https://shopify.dev/docs/storefronts/themes/best-practices/performance/dont-hide-lcp-image-behind-animations), [DebugBear](https://debugbear.com/blog/opacity-animation-poor-lcp)).

### Kritik: yayından önce mutlaka

| # | Dosya | Sorun | Düzeltme |
|---|---|---|---|
| K1 | `hijyenlab-atolye-bolumu.html` | iframe, kişisel github.io hesabındaki **deneme dalını** gösteriyor; talep kaydı yok, sunucu yok. Hesap kapanırsa bölüm boş kalır | `src` şirket alan adındaki canlı sürüme (`tasarim.hijyenlab.com`) çevrilsin. Hazır değilse iframe kaldırılsın, yerine WhatsApp ve form butonu konsun |
| K2 | The7 Tema Ayarları > Genel | "Beautiful loading" yükleyicisi, 1,3 MB HTML ile mobilde açılışı saniyelerce örtüyor | Yükleyici kapatılsın |
| K3 | `hijyenlab-iletisim-bolumu.html` | İki "KVKK Aydınlatma Metni" bağlantısı `#kvkk`'ye gidiyor, sayfada böyle bir yer yok. Canlıda çerez onayı olmadan GA4 ve reCAPTCHA yükleniyor | KVKK sayfası yayından önce açılsın. WhatsApp, GA4, reCAPTCHA, Google Fonts ve atölye verisinin yurt dışı aktarımı metinde açıklansın; hukukçu onayı gerekir ([KVKK](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim)) |
| K4 | `WEBMASTER_TALIMATI.txt` §11d | Alt bilgiyi Tema Ayarları'ndan kapatmak **tüm sitedeki** alt bilgiyi kapatır | The7 sayfa ayarlarından yalnız ana sayfada gizlensin |
| K5 | `WEBMASTER_TALIMATI.txt` §11c | HTML bileşenini ikiye bölmek kapanmamış etiketler bırakır | Bölmeye gerek yok: `<form>…</form>` yerine aynı bileşene `[wpforms id="1388"]` yazılsın (Elementor HTML bileşeni kısa kod çalıştırıyor, [Elementor](https://elementor.com/help/html-widget/)); WPForms alanları için küçük bir CSS eklensin |

### Önemli: ilk düzeltme turunda

| # | Dosya | Sorun ve düzeltme |
|---|---|---|
| Ö1 | `hijyenlab-acilis-bolumu.html`, `-referanslar-`, `-sicak-soguk-` | Scriptler `document.currentScript`'e dayanıyor. Elementor editöründe ya da JS geciktirme altında bu boş dönebilir. Açılışta koruma yok; script çalışmazsa sektör fotoğrafı görünmez kalır. Düzeltme: `(s&&s.closest('.hl-ac'))||document.querySelector('.hl-ac')` yedeği ve `if(!k)return;` |
| Ö2 | `hijyenlab-acilis-bolumu.html` | İlk fotoğraf 2 saniyelik silikleşmeyle geliyor, bu da LCP'yi geciktiriyor. Düzeltme: ilk fotoğraf baştan görünür olsun (`class="hl-f on"`), yavaş yakınlaşma yalnız `transform` ile kalsın |
| Ö3 | Açılış fotoğrafları | Telefon da 1440 px, 345 KB'lık JPG indiriyor. WordPress'in ürettiği küçük boyutlarla `srcset`/`sizes` verilsin (küçük sürüm fikri önceki raporda vardı; hâlâ açık) |
| Ö4 | Açılış, numune, iletişim, atölye, sertifika | Kontrast: beyaz yazılı WhatsApp butonları 1,98:1 (gereken 4,5:1). Yeşil #157a3e'ye (5,41:1) çekilsin. Pasif sektör sekmeleri ≈2,6:1, mühür renkleri 2,45–3,85:1; koyulaştırılsın. Mobilde 7,5 px olan mühür alt yazısı en az 11 px olsun |
| Ö5 | `hijyenlab-acilis-bolumu.html` | Açılış slaytında görünür durdurma düğmesi yok, klavye odağında da durmuyor. Düğme eklensin (referanslardakinin aynısı); "aşağı kaydır" animasyonu sınırlansın ya da kaldırılsın. Sekme deseni yerine `aria-pressed` taşıyan düz düğmeler kullanılsın ([W3C 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)) |
| Ö6 | WPML | Türkçe ana sayfa güncellenince diğer 7 dilin sayfaları ezilebilir ([WPML errata](https://wpml.org/errata/page-builders-translated-content-is-overwritten-with-the-original-when-updating-the-original-post)). Yayından önce yedeklensin ve "bağımsız çevrilmiş" diye işaretlensin |
| Ö7 | `hijyenlab-referanslar-bolumu.html` | 215 KB gömülü logo; tek bir sprite WebP'ye ya da `<img loading="lazy">` öğelerine çevrilsin (gömülü görsel sorunu önceki raporda vardı; yeni olan ölçüm ve yükleyiciyle etkileşimi) |
| Ö8 | `hijyenlab-atolye-bolumu.html` | iframe'e "Atölyeyi başlat" tıkla-yükle ön yüzü konsun (3,34 MB yalnız isteyene insin). Yükseklik `100vh` yerine yaklaşık `min(860px,100svh)` olsun; telefonda tam ekran iframe kaydırmayı hapsedebiliyor. `sandbox` ve `referrerpolicy` eklensin; işe yaramayan `data-js`/`data-css` scripti silinsin |

### İyi olur

Arama motoru tarafında, canlı ana sayfada H1 ve sayfa açıklaması hâlâ yok. Bu önceki raporda önerilmişti; denetçi hazır kodu da veriyor: görünüm değişmeden üst satır H1'in içine alınabilir. **Yeni olan iki madde var.** Birincisi, canlıdaki og:description hâlâ "KISA BİR SÜRE İÇİN KARGO ÜCRETSİZ… ekonomik fiyatıyla" diyor. Bu hem eski, hem de "sayfada fiyat söylemi yok" kuralıyla çelişiyor; sosyal paylaşımlarda bu metin görünüyor. İkincisi, Yoast'ta Organization ve adresli LocalBusiness şeması açılmalı. Fiyatsız Product şeması ise eklenmemeli, çünkü fiyat alanı olmadan zengin sonuç vermiyor ([Google](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)). Diğer küçük işler: tüm bölümlere `scroll-margin-top` (sabit başlık çapaları örtmesin), canlıda yüklenmeyen Blinker 600 kalınlığının 700'e çekilmesi, reCAPTCHA'nın yalnız forma yaklaşınca yüklenmesi ya da Turnstile/honeypot ile değiştirilmesi, Google Fonts'un yerelde barındırılması, Elementor revizyonlarının sınırlanması (her kayıt ~0,9 MB) ve Joinchat kaldırılınca kalıntılarının temizlenmesi. Sertifika bölümünde **"ISO 14001:2026"** yazıyor. Bu sürüm 15 Nisan 2026'da yayımlandı ([DNV](https://www.dnv.com/news/2026/new-edition-of-iso-14001-published/)). Firmanın belgesi gerçekten bu sürümdeyse doğru; değilse "ISO 14001:2015" ya da sürümsüz yazılmalı.

Not: denetçi, atölyenin kendi içinde fiyat hesaplamasını bir karar konusu olarak andı. Sahibin kararına göre fiyat yalnız atölye uygulamasında gösteriliyor; bu bilinçli bir tasarım ve kural ihlali değil.

## 6. En az 10 yeni öneri

### Önce: yayın öncesi düzeltmeler (öneri değil, zorunlu)

1. **Atölye iframe'ini canlı ve şirket alan adındaki sürüme bağlayın** (K1). Bu yapılmadan ana sayfanın birincil butonu kayıp talep demek.
2. **The7 yükleyicisini kapatın** (K2). Mobil hızda en büyük tek kazanç.
3. **KVKK sayfasını açın, ölü bağlantıyı düzeltin** (K3).
4. **Alt bilgiyi yalnız ana sayfada gizleyin** (K4).
5. **Formu bileşeni bölmeden kısa kodla yerleştirin** (K5). Aynı turda açılış scriptine koruma ekleyin (Ö1), yoksa açılış editörde boş görünebilir.

### Sonra: 15 yeni öneri, öncelik sırasıyla

Aşağıdakilerin hiçbiri önceki iki raporda yok ve "yapıldı" listesindeki işleri tekrarlamıyor. "Hız etkisi" ana sayfa içindir.

| # | Ne | Neden (hangi site ya da bulgu) | Emek | Hız etkisi | Önce teyit? |
|---|---|---|---|---|---|
| 1 | **Klişe görselini nötrleyin.** Üç renk şeridi yerine tek plaka ya da sayılamayan bir plaka destesi; metin "Klişe bir kez hazırlanır, tekrar siparişte ücret alınmaz" olsun (`hijyenlab-baski-bolumu.html`, `.hl-klise` içindeki 3 `<span>`) | Görsel, metinle birlikte okununca renk sayısını ima ediyor; sahibin kuralına aykırı. Müşteri yürüyüşü ve webmaster ayrı ayrı buldu | Az (görsel + 1 cümle) | Yok | Hayır |
| 2 | **Telefonda butonları ilk ekrana çıkarın.** Sektör listesi telefonda 2×2 ızgara yerine tek satırlık, yatay kaydırılan küçük etiketler olsun | Butonlar 702–823 px'te, ekran 664 px; menü eklenince daha da aşağı inecek. İlk ekran bakma süresinin %57'si ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)) | Az (CSS) | Yok | Hayır |
| 3 | **"Fiyat alın" uygulamanın kendisine insin; atölye başlığı telefonda kısalsın.** Hedef uygulama kutusu olsun, üç adım tek satıra insin, başlık 593 px'ten ~250 px'e düşsün | Butona basan önce ~590 px metin görüyor, uygulamayı görmeyince duraksıyor (yerel ölçüm) | Az (CSS/metin) | Yok | Hayır |
| 4 | **En az adet satırından baskısıza bağlantı:** her kartta "Daha az mı lazım? Baskısız: en az 1 koli →" | Restoran sahibinin terk noktası 4–5. ekran, cevabı 14–15. ekranda. EcoEnclose da baskısız ve baskılı en az adedi yan yana ayırıyor ([EcoEnclose](https://www.ecoenclose.com/shop/custom-shipping-boxes)) | Az (metin) | Birkaç bayt | Hayır |
| 5 | **Isıtıcı kartına eylem ve set satırı:** "Isıtıcıyı sorun" WhatsApp bağlantısı (hazır mesaj: "BM41 ısıtıcı hakkında bilgi almak istiyorum") ve tek satır "Havlu ve ısıtıcı birlikte: kurulumu kolay servis" | Kart bugün bir çıkmaz. Sense2 havluyu bir set içinde satıyor ([Sense2](https://sense2.com/product/1469)); Oshibori Europe havlu, tepsi ve makineyi birlikte sunuyor ([ehonline](https://ehonline.eu/en/fournisseur/oshibori-europe-4)) | Az (metin) | Yok | Hayır |
| 6 | **Ölçü etiketlerini "seçilebilir düğme" görünümünden çıkarın:** "Ölçüler: 25×25 · 25×30 · 30×30 · 30×35 cm" düz metni, görseldeki ölçü "görseldeki: 25×30" diye | Dokununca bir şey olmuyor; tıklanabilir öğe statik içerikten ayırt edilebilmeli ([NN/g](https://www.nngroup.com/articles/clickable-elements/)) | Az (CSS) | Yok | Hayır |
| 7 | **Kurumsal alıcı için firma kimliği satırı:** alt bilgiye "HijyenLab, İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.'nin markasıdır", vergi dairesi ve MERSİS; doğruysa "Kurumsal / e-fatura kesilir". WhatsApp hazır mesajına "firma adı ve vergi no ile teklif" | Kurumsal alıcı bunu arıyor ve bulamıyor (yürüyüş). Türk pazarında "kurumsal fatura" bir seçim ölçütü ([Trendyol](https://www.trendyol.com/rebul-x-b677), [Makro](https://medium.com/-makro/0b66584d4885)) | Az (metin) | Yok | **Evet**: vergi bilgisi, e-fatura |
| 8 | **"Tekrar sipariş" yolu:** iletişimde tek bağlantı, WhatsApp'a hazır mesaj ("Daha önce sipariş verdik, aynı tasarımla tekrar istiyoruz, firma: …") | Mevcut müşteri bugün yeni müşteri gibi atölyeden geçiyor. Papoutsanis kayıtlı otellere yeniden sipariş yolu açıyor ([Papoutsanis](https://www.papoutsanis.gr/en/customer-care/faq/)); Ambrose satış ve servisi ayırdı ([MAKE](https://makedigitalgroup.com/work/ambrose/)). Klişe saklandığı için tekrar sipariş HijyenLab'in avantajı | Az (bağlantı) | Yok | **Evet**: tekrar sipariş akışı |
| 9 | **Tedarikçi değiştirme satırı:** "Başka firmadan baskılı havlu mu alıyorsunuz? Mevcut tasarımınızı gönderin, aynısını hazırlayalım." | Zaten baskılı ürün alan işletmenin engelini kaldırır. Bunzl eski tedarikçinin baskısını devralıyor ([Public Sector Catering](https://www.publicsectorcatering.co.uk/news/bunzl-catering-supplies-introduces-new-branding-and-labelling-scheme)) | Az (metin) | Yok | **Evet**: klişe ücretsiz mi değil mi (ücret yazılmaz) |
| 10 | **Telefonda iletişimi sıkıştırın ve alt bilgiye ana eylemi ekleyin.** Üç kanal kartı (466 px) tek satırda üç ikon-düğme olsun; adres ve telefon tekrarları telefonda gizlensin; alt bilgi listesinin ilk satırı "Fiyat alın · Tasarım Atölyesi" olsun. Ürünler girişindeki ikinci güvence cümlesi kaldırılsın | İletişim 3,6 ekran; tahmini kazanç 400–500 px. Güvence cümlesi aynı ekranda iki kez okunuyor. Sayfa sonuna inen kurumsal alıcı orada eylemsiz kalıyor (yerel ölçüm) | Az (CSS/metin) | Olumlu | Hayır |
| 11 | **Atölye sonuç ekranı (uygulama içi):** "Bundan sonra ne olur" 3 adımı (görsel en geç 2 saatte → onayınız → üretim), "Bu ürünün numunesini isteyin" butonu (seçilen ürün WhatsApp mesajına yazılı gelir) ve "Tasarımı paylaş" (telefonda görseli WhatsApp'la yöneticiye gönderme) | Atölyenin eksiği "sonrası". Schüco ve VELUX sonraki adımı söylüyor ([Schüco](https://www.schueco.com/de-en/home-owners/configurator)); IKEA tasarımı kodla paylaştırıyor ([IKEA](https://www.ikea.com/se/en/customer-service/knowledge/articles/8fc7f425-42cc-46e4-geef-g0eg5g334f73.html)); satın alma çoğu zaman iki kişilik ([Würth](https://www.wuerth-industrie.com/web/en/wuerthindustrie/cteile_management/ecommerce/wuerth_online_shop/wuerthonlineshop.php)) | Orta (atölye kodu) | Yok (atölye içinde) | Hayır |
| 12 | **Atölyede akıllı yardım:** logo yüklenince otomatik "düşük çözünürlük, tasarımcımız düzeltecek" uyarısı; logosu olmayan için "İşletme adınızı yazın" ile anında yazılı görsel; ajansla çalışan oteller için indirilebilir baskı şablonu (PDF) | Pixartprinting yüklemede anında dosya kontrolü yapıyor ([Pixartprinting](https://pixartprinting.co.uk/exclusive-services)); mymuesli ve Function of Beauty müşterinin adını pakete basıyor ([mymuesli](https://UK.mymuesli.com/mixer-tips)); Packola ve Packlane kalıp şablonu veriyor ([Packola](https://www.packola.com/products/mailer-box)) | Orta (atölye kodu) | Yok; PDF yalnız tıklayınca | Şablon renk sayısı göstermemeli |
| 13 | **Kapalı "Baskılı sipariş SSS":** 4–5 soru, `<details>` ile (logo dosyası, neden en az adet var, süre, numune, fatura); iletişimin üstünde ya da baskı bölümünün sonunda | Hotpack süre ve en az adedi bir "Özelleştirme" SSS'inde cevaplıyor ([Hotpack](https://hotpackglobal.com/?p=4207)); EcoEnclose en az adedin nedenini anlatıyor ([EcoEnclose](https://ecoenclose.com/blog/minimum-order-quantities-what-they-are-and-why-we-have-them)) | Az (metin) | Yok (JS gerekmez, kapalı durur) | Cevaplar yalnız onaylı bilgilerden; renk sayısı yok |
| 14 | **Eski og:description'ı düzeltin ve kurum şemasını açın:** "KARGO ÜCRETSİZ… ekonomik fiyatıyla" metni kaldırılsın; Yoast'ta Organization ve adresli LocalBusiness açılsın; fiyatsız Product şeması eklenmesin | Paylaşım önizlemesinde fiyat söylemi var; kurallarla çelişiyor. Şema adres ve iletişimi arama motoruna doğru verir (webmaster) | Az (Yoast ayarı) | Yok | Hayır |
| 15 | **Yayından önce bugünkü durumu ölçün:** aylık WhatsApp tıklaması, form, atölye açılışı ve numune talebi, mevcut GA4 ile; yeni izleme scripti eklemeden | Ödüllü ajans vakalarının hiçbirinde başlangıç verisi yok, bu yüzden kazançları kanıtlanamıyor ([MAKE](https://makedigitalgroup.com/work/ambrose/), [MarTech](https://martech.org/how-a-website-redesign-drove-120-leads-and-1400-more-traffic-for-a-b2b-manufacturer/)) | Az (webmaster) | Yok | Hayır |

**2, 3 ve 10 birlikte uygulanırsa** telefon sayfası yaklaşık 14.420 px'ten 13.600–13.800 px'e iner. Ziyaretçi ilk ekranda bir buton görür ve "fiyat alın"a basınca uygulamaya iner. Bu bir tahmindir, ölçümle doğrulanmalı.

### Daha sonra ya da teyide bağlı küçük fikirler

Şu fikirler de yeni, ama ya düşük öncelikli ya da önce bir bilginin doğrulanmasına bağlı. **Numunede saat sınırı:** "Saat XX'e kadar gelen talepler aynı gün kargoda" ve "işletme başına bir numune paketi" (Samplize, Uline, MOO; saat teyit edilmeli) ([Samplize](https://samplize.com/pages/faq), [Uline](https://www.uline.com/CustomerService/ULINE_FAQ_Ans?FAQ_ID=20)). **"Kendi tesisimizde üretilir" imzası:** ürün, baskısız ve numune başlıklarının altında tek kısa satır; baskı bölümünde de ham rulodan paketli havluya 3 küçük fotoğraf, hareketsiz (COPREC, Olymp fikri; uygun fabrika fotoğrafı var mı teyit edilmeli) ([COPREC](https://www.awwwards.com/sites/coprec)). **Zincir müşterilere özel temsilci satırı**, gerçekten böyle bir kişi varsa (Matbuu; TL eşiği yazılmadan) ([Matbuu](https://www.matbuu.com/kurumsal-satis)). **Koku seçeneği**, ancak gerçekten sunuluyorsa (Oshibori Europe). **Düğün, açılış ve kongre için tek satır** (FSX'in etkinlik oshiborileri) ([atpress](https://www.atpress.ne.jp/news/301752)). **Yapay zekâ asistanları için `llms.txt`** dosyası, ürün bilgileriyle (Packlane) ([Packlane](https://packlane.com/llms.txt)). **İleride diğer diller için pazara özel açılış:** Körfez için önce hijyen, sonra logo (Hotpack, Fine Solutions).

## 7. Kopyalanmaması gerekenler, sahibin teyit etmesi gerekenler, kaynaklar

### Kopyalanmaması gerekenler

**Fiyat sinyalleri** alınmadı: Discount Mugs'ın fiyat eşleme garantisi, Pack.ly ve Custom Box Printing'in ücretsiz kargo eşikleri, Bunzl'un "birkaç peni fazlasına" söylemi, Matbuu'nun TL eşikli kurumsal kademesi. **Renk sayısına bağlı en az adet** (Detpak) ve mürekkep ya da renk türü yazma (EcoEnclose, Sense2) renk kuralına aykırı. **Ağır hareket** (Olymp'in kaydırma kütüphanesiyle parallax'ı, Carbo'nun 3D'si) hız kuralına aykırı ve dönüşüm kanıtı yok. **Flipbook ve ağır PDF kataloglar** (Paşabahçe, Kütahya) yavaş. **Sayfadan sayfaya değişen rakamlar** (Korozo'nun ülke sayısı, Cupprint'in kapasite rakamı) güveni bozar. **Üyelik duvarı** (Nike, Kvadrat) ve **AR/sanal deneme** gereksiz; 2D görsel düz bir paket için zaten yeterli. **Vade koşullarını ana sayfada yazmak** önerilmez; Türk üreticiler bunu yalnız bayi portallarında, sözleşmeyle veriyor ([ideasoft](https://www.ideasoft.com.tr/toptan-satis-sitesi-nasil-kurulur/)). **Kanıtsız hijyen ya da çevre rakamı** (FSX'in %99,99'u gibi), elde laboratuvar raporu olmadan yazılmamalı.

### Sahibin teyit etmesi gerekenler

Önerilerden önce şu bilgilerin doğrulanması gerekiyor. Atölyenin canlı sürümü hazır mı ve hangi adreste olacak (K1)? KVKK metnini kim hazırlayacak, hukukçu onayı var mı (K3)? Firma vergi dairesi, vergi no, MERSİS; e-fatura ya da e-arşiv kesiliyor mu (öneri 7)? Tekrar sipariş nasıl işliyor ve klişe gerçekten saklanıyor mu (öneri 8)? Başka firmanın tasarımı devralınıyor mu (öneri 9)? Elinizdeki ISO 14001 belgesinin sürümü 2015 mi, 2026 mı? Numune kargoya hangi saate kadar verilirse aynı gün çıkıyor? Fabrika ya da baskı hattı fotoğrafı var mı? Koku seçeneği, zincirlere özel temsilci ve laboratuvar hijyen testi var mı? Önceki raporlardan hâlâ açık olan iddia kontrolleri de duruyor: "Her ülkeye ihracat", "Türkiye'nin en iyi", geri dönüştürülebilirlik belgesi ve CE rozetinin ıslak havluya uygunluğu.

**Bu çalışmanın açık kalan sınırları.** 100 sitenin görünümü, uzunluğu ve hızı incelenemedi. Atölyenin içi (ürün seçimi, logo yükleme, teklif ekranı) çevrimdışı açılamadı. Canlı WordPress kurulumundaki gerçek hız (PageSpeed, Search Console) ölçülemedi. Gerçek kullanıcı testi ve kaydırma verisi yok. Kurum ağlarının github.io içeriğini çerçevede engelleyip engellemediği doğrulanamadı.

### Kaynaklar

**Baskı ve ambalaj:** [MOO numune](https://www.moo.com/us/free-sample-business-cards) · [MOO UK](https://www.moo.com/uk/free-sample-business-cards) · [Printful toplu sipariş](https://www.printful.com/bulk-orders) · [Printful fiyatlandırma](https://printful.com/pricing) · [Lumi vaka](https://www.casestudies.com/company/lumiglobal/case-study/with-their-rebrand-ugmonk-designed-a-new-suite-of-custom-packaging) · [Arka SSS](https://www.arka.com/faq) · [Arka kutular](https://www.arka.com/products/custom-retail-boxes) · [Pixartprinting hizmetler](https://pixartprinting.co.uk/exclusive-services) · [Gogoprint](https://www.gogoprint.sg/how-to-order) · [Packola](https://www.packola.com/products/mailer-box) · [Packola mevsimlik](https://www.packola.com/products/holiday-boxes) · [Packlane](https://packlane.com/) · [Packlane llms.txt](https://packlane.com/llms.txt) · [Pack.ly kısa seri](https://www.pack.ly/en/short-runs) · [StickerApp Trustpilot](https://au.trustpilot.com/review/stickerapp.com) · [Cupprint](https://cupprint.com/en) · [Cupprint SSS](https://cupprint.com/ie/printed-paper-coffee-cup-printing-faqs) · [Cupprint çevre](https://cupprint.com/eco-solutions) · [EcoEnclose numune](https://www.ecoenclose.com/free-samples/) · [EcoEnclose en az adet yazısı](https://ecoenclose.com/blog/minimum-order-quantities-what-they-are-and-why-we-have-them) · [EcoEnclose kutular](https://www.ecoenclose.com/shop/custom-shipping-boxes) · [Discount Mugs](https://www.discountmugs.com/) · [Sense2](https://sense2.com/product/1469) · [KimEcopak](https://www.kimecopak.ca/products/custom-logo-paper-napkin-low-moq) · [Custom Box Printing](https://customboxprinting.com/custom-napkins) · [Matbuu kurumsal satış](https://www.matbuu.com/kurumsal-satis) · [Bidolubaskı](https://www.bidolubaski.com/) · [Promotional Product Inc](https://www.promotionalproductinc.com/antibacterial-wet-wipes-2-0-full-color-digital)

**Otel, restoran ve hijyen:** [FSX (atpress)](https://www.atpress.ne.jp/news/403867) · [FSX nakış (newscast.jp)](https://newscast.jp/smart/news/4699871) · [FSX etkinlik](https://www.atpress.ne.jp/news/301752) · [Oshibori Europe](https://ehonline.eu/en/fournisseur/oshibori-europe-4) · [Oshibori Europe koku](https://www.ehonline.eu/en/produit/customised-fragrance-for-oshitowel/) · [Diamond Wipes](https://www.gcimagazine.com/home/company/21165237/diamond-wipes-international) · [BioPak AIP](https://aipack.com.au/wp-content/uploads/2025_AIP_Sustainable_Case_Study_BioPak_Beer_Cups.pdf) · [Detpak](https://www.detpak.com/design-your-own/) · [Huhtamaki](https://www.huhtamaki.com/en/foodservice/about/technology/) · [Papstar katalog](https://www.papstar.com/fileadmin/user_upload/Kataloge_und_Salesfolder/Neuheiten_Gedeckter_Tisch_01-2026.pdf) · [Kimberly-Clark Pro](https://kcprofessional.com/en-us/industries) · [Lavazza Horeca Stories](https://lavazzausa.com/en/business/food-service-stories) · [Lucart EU Ecolabel](https://environmental-data.ec.europa.eu/ecolabel/products/product_146820.html) · [Katrin](https://www.metsagroup.com/katrin/about-katrin/katrin-brand-and-our-company) · [Papernet](https://www.sofidel.com/en/business-lines/away-from-home/) · [Bunzl Catering](https://www.bunzlcatering.co.uk/?p=5809) · [Bunzl devralma](https://www.publicsectorcatering.co.uk/news/bunzl-catering-supplies-introduces-new-branding-and-labelling-scheme) · [Paşabahçe (glassonweb)](https://www.glassonweb.com/news/pasabahce-redefining-standards-horeca-world) · [Groupe GM](https://www.trendhunter.com/trends/groupe-gm) · [Mitre kişiselleştirme](https://www.mitrelinen.co.uk/personalising-your-linen) · [Mitre projeler](https://www.mitrelinen.co.uk/beautiful-bespoke-projects) · [Standard Textile](https://www.textileworld.com/textile-world/2025/10/standard-textile-and-accor-announce-launch-of-mascioni-hotel-collection-at-luxury-properties-worldwide/) · [Swantex (perakendeci)](https://chefstuff.co.uk/products/kraft-lunch-napkins-recycled-320-x-330mm-gh030) · [Hollander](https://www.cbinsights.com/company/hollander-home-fashions) · [Wet-Nap](https://tigermedical.com/products/wet-nap-moist-towelettes-pdid11055)

**Türkiye ve bölge:** [Eczacıbaşı AFH](https://eczacibasituketim.com/en/corporate/b2b-sales/away-from-home) · [Hayat Kimya](https://www.nonwovens-industry.com/buyersguide/profile/hayat-kimya/directory/61805) · [Lila (kariyer.net)](https://www.kariyer.net/firma-profil/lila-kagit-san-ve-tic-a-s-8539-33417) · [Korozo](https://korozo.com.tr/en/group-companies/korozo-flexibles/) · [Paşabahçe](https://www.pasabahce.com/en-mk/about-us/) · [Kütahya Porselen HoReCa](https://kurumsal.kutahyaporselen.com/uploads/2025/05/horeca-2025-v4.pdf) · [Özdilek](https://www.ozdilekholding.com.tr/en/areas-of-activity/production) · [Zorlu](https://www.zorlu.com.tr/en/fields-of-activity/sectors/textile) · [Yataş (TİM)](https://delegations.tim.org.tr/event/india-2022/company/yatas-group) · [Eyüp Sabri Tuncer (CNN Türk)](https://www.cnnturk.com/ekonomi/kolonya-satislarinda-bayram-hareketliligi-yasaniyor-2407882) · [Rebul (Trendyol)](https://www.trendyol.com/rebul-x-b677) · [Uni Wipes (Migros)](https://www.migros.com.tr/uni-wipes-islak-havlu-60-adet-p-1d98353) · [Hotpack SSS](https://hotpackglobal.com/?p=4207) · [Hotpack KSA](https://www.hotpackglobal.com/ksa/) · [Falcon Pack](https://bahrainbusinessgate.bh/members-club/falcon-pack-disposable-food-packaging-solutions-provider/) · [Napco](https://napconational.com) · [Fine Solutions](https://www.finehh.com/brands) · [Papoutsanis SSS](https://www.papoutsanis.gr/en/customer-care/faq/) · [NEF-NEF Hotel](https://hotel.nef-nef.gr/cms/en/content/about-us.aspx) · [Mega Disposables](https://superbrandsgreece.gr/mega-disposables/) · [Tsilkov (wonnda)](https://wonnda.com/suppliers/tsilkov/) · [Makro B2B](https://medium.com/-makro/0b66584d4885) · [ideasoft](https://www.ideasoft.com.tr/toptan-satis-sitesi-nasil-kurulur/)

**Tasarım aracı ve numune:** [IKEA NL](https://www.ikea.com/nl/en/customer-service/knowledge/articles/be3b20b1-8175-413d-b19f-36f538e9c78d.html) · [IKEA SE](https://www.ikea.com/se/en/customer-service/knowledge/articles/8fc7f425-42cc-46e4-geef-g0eg5g334f73.html) · [Nike By You](https://www.nike.com/help/a/what-is-nikeid) · [mymuesli](https://UK.mymuesli.com/mixer-tips) · [Warby Parker (eMarketer)](https://www.emarketer.com/content/warby-parker-ends-home-try-on-bets-on-stores-and-eye-exams) · [Warby Parker (Modern Retail)](https://www.modernretail.co/technology/why-warby-parker-and-amazon-killed-home-try-on) · [Casper](https://casper.com/pages/trial) · [Farrow & Ball](https://www.farrow-ball.com/delivery-returns) · [Samplize](https://samplize.com/pages/faq) · [Kvadrat](https://www.kvadrat.dk/en/website-guide) · [VELUX](https://www.velux.co.uk/get-started/roofwindow-configurator) · [Schüco](https://www.schueco.com/de-en/home-owners/configurator) · [Hilti](https://www.hilti.com.sg/content/hilti/A2/SG/en/support/support/hilti-website-help-center.html) · [Würth](https://www.wuerth-industrie.com/web/en/wuerthindustrie/cteile_management/ecommerce/wuerth_online_shop/wuerthonlineshop.php) · [Uline](https://www.uline.com/CustomerService/ULINE_FAQ_Ans?FAQ_ID=20) · [Rugs USA](https://rugsusa.com/custom-rugs) · [Ooni](https://ooni.com/pages/oven-comparison) · [Lovevery](https://lovevery.com/products/play-kits) · [MOO numune paketi](https://www.moo.com/us/sample-packs/free-sample-business-cards) · [Packlane numune](https://packlane.com/samples) · [Function of Beauty (Well+Good)](https://www.wellandgood.com/is-custom-shampoo-worth-it) · [HubSpot modülü](https://ecosystem.hubspot.com/marketplace/modules/price-estimator-module-by-media-source)

**Ödüllü üreticiler:** [Yucca](https://www.awwwards.com/sites/yucca-packaging) · [Porter](https://www.awwwards.com/inspiration/products-index-porter-packaging-1) · [Velvet](https://www.awwwards.com/sites/velvet-packaging) · [Inovar](https://news.designrush.com/bop-design-rebrands-inovar-packaging-doubles-new-user-acquisition-three-months) · [Ambrose](https://makedigitalgroup.com/work/ambrose/) · [Gamer](https://windmillstrategy.com/case-studies/website-design-for-a-full-service-packaging-firm) · [COPREC](https://www.awwwards.com/sites/coprec) · [Cly-Del](https://awwwards.com/sites/cly-del) · [Knupfer](https://www.awwwards.com/sites/knupfer-metallbau) · [Hays](https://www.awwwards.com/sites/hays-woodworking-group-inc) · [Carbo](https://www.awwwards.com/sites/carbo) · [Aalberts](https://www.awwwards.com/sites/aalberts-industries) · [Antico Setificio](https://www.awwwards.com/sites/antico-setificio-fiorentino) · [Olymp vaka](https://awwwards.com/konstantopoulos-sa-olymp-case-study.html) · [Ceremony](https://www.awwwards.com/sites/ceremony-coffee-roasters) · [Soyuz](https://www.awwwards.com/sites/soyuz-coffee-roasting) · [Tillamook](https://madeinhaus.com/work/tillamook-com) · [Gelato La Boca](https://winners.webbyawards.com/2025/websites-and-mobile-sites/general-desktop-mobile-sites/food-drink/322326/gelato-la-boca-website) · [Briloner](https://www.red-dot.org/project/briloner-leuchten-40676) · [Rolf Benz](https://www.red-dot.org/project/rolf-benz-21327) · [MarTech B2B üretici](https://martech.org/how-a-website-redesign-drove-120-leads-and-1400-more-traffic-for-a-b2b-manufacturer/)

**Kullanılabilirlik, erişilebilirlik, hız, SEO, hukuk:** [NN/g kaydırma ve dikkat](https://www.nngroup.com/articles/scrolling-and-attention/) · [NN/g tıklanabilir öğeler](https://www.nngroup.com/articles/clickable-elements/) · [W3C WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) · [Shopify.dev LCP ve animasyon](https://shopify.dev/docs/storefronts/themes/best-practices/performance/dont-hide-lcp-image-behind-animations) · [DebugBear opacity ve LCP](https://debugbear.com/blog/opacity-animation-poor-lcp) · [web.dev lazy loading](https://web.dev/articles/lazy-loading-images) · [Google görsel SEO](https://developers.google.com/search/docs/appearance/google-images) · [Google Product snippet](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) · [Elementor HTML bileşeni](https://elementor.com/help/html-widget/) · [WPML errata](https://wpml.org/errata/page-builders-translated-content-is-overwritten-with-the-original-when-updating-the-original-post) · [DNV ISO 14001:2026](https://www.dnv.com/news/2026/new-edition-of-iso-14001-published/) · [KVKK yurt dışına aktarım](https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim) · [Trent Walton, gömülü alanlar](https://trentwalton.com/2013/04/11/responsive-maps)

**HijyenLab ölçümleri (yerel):** `calisma/teslim/hijyenlab-*-bolumu.html` bölüm dosyaları ve `WEBMASTER_TALIMATI.txt`; birleşik önizleme `pages-index.html`; Playwright ekran taramaları (telefonda 22, masaüstünde 13 görüntü) ve bölüm ölçümleri; Lighthouse çıktıları (`lh-mobile.json`, `lh-mobile-gz.json`, `lh-desktop.json`); axe-core çıktısı; atölye iframe ağırlık ölçümü (`onizleme` dalı); 06.11.2026 tarihli kayıtlı canlı ana sayfa HTML'i; `calisma/NOTLAR.md`; önceki raporlar `calisma/reports/Rakip site analizi.md` ve `calisma/reports/Sektör dışı en iyi örnekler.md`.
