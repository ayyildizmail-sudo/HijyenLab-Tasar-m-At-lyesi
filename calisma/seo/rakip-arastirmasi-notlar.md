# HijyenLab – Rakip SEO Araştırması (01.12.2026)

## 0. Yöntem ve sınırlar (önce bunu okuyun)
- **Arama:** WebSearch aracı (ABD lokasyonlu motor) ile ~30 sorgu (TR, EN, DE, AR, RU). Bu sonuçlar **Google.com.tr'nin 1. sayfası değildir**; TR sorgularında sık sık pazar yeri sonuçları geldi (Akakçe, Trendyol, Migros, n11, Cimri). "Page 1" iddiaları bu nedenle *yaklaşık* kabul edilmelidir. Hacim/zorluk verisi YOK (ücretli araç kullanılmadı); tüm rekabet notları **tahmindir**.
- **Sayfa inceleme:** WebFetch bu oturumda DNS düzeyinde engelliydi (ör. nadirambalaj.com.tr, limepack.eu, sense2.com "ENOTFOUND"). Bunun yerine `curl` ile ham HTML indirildi ve bir betikle title, meta description, H1, H2/H3 sayısı/listesi, JSON-LD @type'ları, hreflang, html lang, kelime sayısı, WordPress/eklenti izi, WhatsApp, FAQ, canonical çıkarıldı. Ayrıca 16 alan adının sitemap'i kontrol edildi.
- **Sayılar:**
  - **İndirilip gerçekten incelenen: 45 farklı alan adı / ~62 sayfa** (20 TR, 25 yabancı).
  - **Sadece arama sonucunda görülen veya engellenen/404: ~30 alan adı** (Cloudflare/403: totalmerchandise, fluidbranding, gopromotional, cater4you, katom, towelsupercenter, chefsdeal, officecrave, freshdi, jetro; 404/boş: anadoluset, mtckitchen, korin, kallkwik, packagingbirmingham, moyhavlu, enyakindabul(bakım); bağlanamadı: diyaroglu ürün sayfası, cicupack, flashbay.com; Vercel kontrolü: promotionalproductinc; ve pazar yerleri alibaba, migros, trendyol, n11, cimri, faire, vistaprint, customink, 4imprint.com, igopromo vb.).
  - Toplam görülen ~75 site; "50+ incelendi" hedefine **tam ulaşılmadı** (45 detaylı).
- Sertifika tespiti regex ile yapıldı; "CE/TSE" eşleşmeleri gürültülüydü, dikkate alınmadı.

## 1. İncelenen siteler – ham bulgular

### 1a. Türkiye (20 alan adı)
| Site / sayfa | Title | H1 | Schema | Not |
|---|---|---|---|---|
| nadirambalaj.com.tr/baskili-islak-mendil/ | Baskılı ve Logolu Islak Mendil Üreticisi \| Nadir Ambalaj | Baskılı ıslak mendil | Organization, Service, BreadcrumbList, ImageGallery | **TR'nin en iyisi.** ~4.650 kelime; meta'da somut veri (min. 10.000 adet, 10 ölçü). Sitemap: 10 ölçü bazlı ürün sayfası (5x10…9x14), "sıcak-soğuk katlı ıslak mendil", fiyat sayfası, SSS, /ihracat/, /fiyat-teklifi-al/, 10 makalelik "bilgi-merkezi" (sipariş rehberi, ölçüler, logo dosyası hazırlama, "10.000 adet kaç gün yeter", otel toplantı ürünleri). Hreflang yok, yalnız TR. WhatsApp CTA. |
| nadirambalaj.com.tr (ana sayfa) | Baskılı Islak Mendil Üretimi \| Nadir Ambalaj | "Markanız. Her dokunuşta." (anahtar kelimesiz H1) | Organization, WebSite | Ana sayfa marka sloganlı; ürün sayfası kelime hedefli. |
| nadirambalaj …/sicak-soguk-katli-islak-mendil/ | Sıcak Soğuk Katlı Islak Mendil \| Baskılı ve Özel Ebat | aynı | FAQPage, BreadcrumbList, ImageGallery | Katlı havlu için ayrı landing + FAQ şeması. |
| altinkayamatbaa.com/…/baskili-islak-mendil.php | Baskılı Islak Mendil \| Logolu Islak Mendil Baskısı \| Altınkaya Matbaa | Baskılı Islak Mendil | **LocalBusiness, Service, FAQPage, AggregateRating, BreadcrumbList, GeoCoordinates, OpeningHours** | En zengin yerel şema. Yapı: teklif formu en üstte → Nedir? → Kullanım alanları → Çeşitler → Neden biz → Fiyat & sipariş → SSS → İstanbul ilçeleri (Anadolu/Avrupa yakası) yerel SEO bloğu. ~1.300 kelime. |
| izmirmendil.com | İzmir Mendil — Baskılı Islak Mendil, Rulo Islak Havlu Üretimi | Markanızı Her Serviste Hatırlatın | Organization, ContactPoint | Sitemap 156 URL: ölçü başına ürün sayfası (6x10…10x10 baskılı ıslak mendil), /urunler/rulo-islak-mendil, ayrıca peçete, bardak, pipet vb. çapraz ürünler. |
| islakrulohavlu.com (NEOGROUP) | NEOGROUP — Markanıza Özel Rulo Islak Havlu | Misafirlerinizin Elindeki En Güçlü Reklam Aracı: … Rulo Islak Havlu | LocalBusiness | **Tam eşleşen alan adı (EMD)**, sadece 3 URL: ana sayfa, "rulo-islak-havlu-nedir" (FAQPage, rehber), "ankara-islak-rulo-havlu" (şehir sayfası). Meta description sadece "Türkiye" (hata). 6 adımlı süreç (tasarım→ücretsiz ön izleme→onay→üretim→paket→teslim), flekso vurgusu. Doğrudan rakip. |
| ankarakolonyalimendil.com (Menpak) | Ankara Kolonyalı Mendil Üretimi \| Logolu Islak Mendil – Menpak | Ankara kolonyalı mendil üretimi, logonuzla | FAQPage, ItemList, Organization | Tek sayfa site; şehir+ürün EMD. 6 SSS (logo basılır mı, fiyat neye göre, min. adet, Ankara dışı gönderim). Meta description bozuk ("Ankara"). |
| pelsaonline.tr | Kocaeli Baskılı Islak Mendil \| Logolu Islak Mendil Üretimi | Kocaeli Baskılı Islak Mendil | Yoast tipi Organization/BreadcrumbList | WordPress; şehir hedefli, ~350 kelime (ince). |
| baskiliislakmendil.net | Baskılı Islak Mendil \| Baskılı ve Logolu Islak Mendil Üreticisi | 3 adet H1 | Yoast grafiği | WordPress, EMD, üretim videosu, Standart/Premium esans bölümü, ihracat iddiası. |
| kolonyalimendilizmir.com (Paketlesek) | Baskılı Islak Mendil ve Logolu Mendil Üretimi \| Paketlesek | boş H1 + slogan H1 | AIOSEO grafiği | WordPress+AIOSEO; "Onlar bizi tercih ettiler" referans logoları; ücretsiz tasarım. |
| cukurovapak.com/urun/baskili-islak-mendil/ | Baskılı Islak Mendil - Logolu Islak Mendil Baskı ve Üretimi | Baskılı Islak Mendil | **Product, Offer, AggregateRating, Review** | WooCommerce ürün sayfası, fiyatlı; ilgili ürünler (pipet, stick şeker, kraft çanta). |
| ambalajbursa.com (Şeyma) tekli ıslak mendil | Tekli Islak Mendil 10.000 Adet \| Logo Baskılı - Şeyma Ambalaj Bursa | **H1 yok** | Product, Offer, MerchantReturnPolicy, OfferShippingDetails, Review | Çok zengin ürün şeması; meta'da kırık kısa kod "[islak_mendil_fiyati]". |
| toptan24.com | Islak Havlu Logo Baskılı Islak Mendil Toptan24.com | aynı | Product, LocalBusiness | ~2.270 kelime, 10 başlıklı içindekiler, "bu ürün şu isimlerle de anılır" eşanlamlı blok. |
| globalbaski.com (2 sayfa) | Baskılı Islak Mendil Modelleri ve Fiyatları Globalbaskı'da | Baskılı Islak Mendil / Tekli Islak Mendil 5,4x14 cm | Product, Offer | Ölçü başına ürün sayfası, fiyat gösterir, ~3.700 kelime. |
| pukkapack.com.tr | Baskılı Islak Mendil - PukkaPack ile Tasarla! | Baskılı Islak Mendil - 60 x 100 mm - Triplex | Product, ProductGroup | Online tasarla/sipariş et; min. 2.000 adet, fiyat açık (arama özetine göre). |
| baskicimiz.com | Baskılı Islak Mendil Fiyatları \| Logolu, Toptan \| Baskicimiz | yanlış H1 ("Çift Katlı Karton Bardak") | PrintShop, Product, AggregateRating | Title/meta iyi, sayfa içeriği bozuk – kötü örnek. |
| ambalaj.red (kategori + jumbo ürün) | Jumbo Islak Havlu 30x17 cm 80 gr Tekli Güncel Fiyatlar | Tekli Jumbo Islak Havlu 30x17 cm – 80 gr, Baskılı veya Baskısız | Product, Review, BreadcrumbList | Meta'da spec yoğun (gramaj, paket ölçüsü, renk, min. adet, hedef sektör "ızgara ve balık restoranları"). Klişe ücretini açık yazar. |
| diyaroglupaketleme.com/urunler/islak-mendil | Islak Mendil Grubu - Diyaroğlu Paketleme | Islak Mendil Grubu | CollectionPage, LocalBusiness | Meta = ölçü listesi (5x10 … 7x12). |
| herapromosyon.com rulo havlu | Rulo Havlu \| Sıcak Soğuk Kurumsal Havlu - Logo Baskılı | H1 yok | yok | 1.417 URL'li promosyon kataloğu; **TR'de hreflang kullanan tek site (az, en, ru)**. |
| 3ggroupambalaj.com | 3G Group Ambalaj — Otel, Restoran ve Kafe Ambalaj Çözümleri | Ambalajın Geleceği. | yok, canonical yok | Rulo + katlı ıslak havlu ölçüleri veriyor. |
| akakce.com baskili-islak-mendil | Baskılı Islak Mendil Fiyatları \| En Ucuzu Akakçe | Baskılı Islak Mendil | FAQPage, ItemList, Product | Ticari terimleri pazar yeri domine ediyor; rehber metni + FAQ şeması. |
| idefix.com Rolox | … Tek Kullanımlık Rulo Islak Havlu | aynı | Product, Offer | "rulo ıslak havlu" perakende niyeti pazar yerinde. |

### 1b. Uluslararası (25 alan adı)
| Site | Title / H1 | Schema / hreflang | Not |
|---|---|---|---|
| limepack.eu/.de/.fr/.co.uk… | "Branded Wet Wipes in 3 Fragrances" / H1 "Branded wet wipes for a better customer experience"; DE: "Erfrischungstücher bedrucken \| Kostenlose Designhilfe"; FR: "Lingettes humides personnalisées - 3 parfums !" | Organization; **16 hreflang, ülke ccTLD'leri, slug'lar yerelleştirilmiş** (/erfrischungstuecher, /lingettes-humides, /vadservietter) | **En iyi benchmark.** Meta'da teklif: "ücretsiz tasarım önizlemesi 2 saatte", 3 koku, 1.000 adetten, Avrupa'da üretim (CO2), ücretsiz kargo. H2: Kullanım yerleri → Koku → Tasarım → Malzeme/3 yüzey → Aynı mendil farklı ambalaj → Avrupa üretimi → Online sipariş. |
| sense2.com/.com.au/.co.nz /product/1469 | "Promotional Branded Refresher Towel Sachets \| Sense2" | **Product, AggregateOffer, AggregateRating, FAQPage (8 soru), MerchantReturnPolicy, OfferShippingDetails, Speakable**; hreflang en-US/AU/NZ, de, ja | Meta'da MOQ 10.000 ve 7–11 hafta. Fiyat tablosu, numune bölümü, Trustpilot, "Best Price Guarantee". FAQ'lar: min. sipariş, logo, süre, numune, renk, PMS eşleme, toplu fiyat. |
| myron.com (2 ürün) | "Wet Wipe Packet with Custom Label" | Product, Offer, FAQPage, BreadcrumbList | Ürün başına FAQ şeması. |
| qualitylogoproducts.com | "Promo Individual Wet Wipes…" | Product, ProductGroup, UnitPriceSpecification, ShippingDeliveryTime | Fiyat garantisi + ücretsiz sanal proof CTA. |
| webstaurantstore.com (ürün + 3 rehber/kategori) | "Lemon Scented Moist Towelettes in Bulk (1000/Case)"; "Hot Towel Steamers"; "Hotel Towels Buying Guide" | Product, Review, AggregateRating; rehberlerde BreadcrumbList | Ürün + satın alma rehberi (ör. "Types of Restaurant Wipes", ~1.950 kelime) kombinasyonu – bilgilendirici kelimeleri topluyor. |
| uline.com | "Moist Towelettes S-18826 - ULINE" | hreflang en-CA/US/MX, es-MX, fr-CA | Kısa, spec odaklı. |
| 4imprint.co.uk | "Antibacterial Wet Wipes 502084" | Product, Offer | "FREE SAMPLES and On-Time Delivery Guaranteed" meta'da. |
| rtpromotions.co.uk | "Personalised Cleansing Wipes from the UK's friendliest supplier" | Product, ItemPage | 30 H2 – katalog şablonu. |
| canterberrygifts.com | "Individual Hand Wet Wipe" | Product, MerchantReturnPolicy, ShippingService | ~4.400 kelime. |
| loopper.com | "Personalized tissue boxes…" | Product, AggregateRating, CollectionPage; 16 hreflang | Meta'da puan (9.3/10) + kampanya. |
| flashbay.co.uk towels/fresh | "Customised Towels, Fresh" | FAQPage; ~35 hreflang | Hızlı teklif formu H1'de. |
| kleen-pak.com (Vietnam) | "Private Label" | hreflang en/vi | Private label wet wipes üretici. |
| yellowpages.com.vn (Thien Phu) | "Cold Towels for Restaurants \| … Vietnam Manufacturer" | FAQPage, Speakable | Dizin sayfaları uzun kuyrukta sıralanıyor. |
| naipo.de CalmConcept | "The Oshibori machine for your business." | FAQPage, Offer, Store; çok sayıda hreflang | Sıcak havlu makinesi + oshibori havlu birlikte – **BM41 ısıtıcı için doğrudan model**. |
| frischtuch.de | "Erfrischungstücher & Reinigungstücher mit Logo \| FrischTuch" | şema yok; hreflang de/en/fr | WordPress; ISO 22716 anıyor; "Kein Logo? Kein Problem" H1. |
| at.dunigroup.com | "Gastronomy accessories with logo \| Duni Austria" | hreflang 8 dil | Büyük marka, sürdürülebilirlik mesajı. |
| werbezeichen.de, biologischverpacken.de, pixartprinting.com | logo baskılı ürün kategori sayfaları | FAQPage / CollectionPage; çok dilli | Benchmark: kategori + FAQ şeması. |
| encoredataproducts.com | "Disposable Hot Cold Face & Hand Refresher Towels…" | Product, FAQPage, AggregateRating | "hot cold refresher towels" kelimesi. |
| clubandresortbusiness.com | Duffy's Pre-Moistened Refreshment Towels | Article | Sektör dergisi ürün haberi = backlink fırsatı türü. |
| wasserstrom.com | Darling Food Service Wipes | – | Toptancı kategori. |
| wonnda.com (Papilion profili) | Private Label Manufacturer | FAQPage, ProfilePage | B2B tedarikçi dizini – TR üreticileri listeleniyor. |
| productcenter.ru (2 sayfa) | "Влажные салфетки с логотипом … Купить оптом" | Product, Brand | RU'da üretici dizinleri baskın; title kalıbı: ürün + "от производителя" + "оптом" + şehir. |
| tenchat.ru | "Влажные салфетки в упаковке с полным брендированием" | BlogPosting | İçerik/sosyal B2B platform. |

## 2. Anahtar kelime listeleri (rekabet = TAHMİN, ücretli veri yok)

### Türkçe
| Kelime | Niyet | Rekabet (tahmin) |
|---|---|---|
| baskılı ıslak mendil | ticari | yüksek (pazar yerleri + 15+ üretici) |
| logolu ıslak mendil | ticari | yüksek |
| baskılı ıslak mendil fiyatları | ticari | yüksek |
| kolonyalı mendil / logolu kolonyalı mendil | ticari | orta-yüksek |
| rulo ıslak havlu / logolu rulo ıslak havlu | ticari | orta |
| ıslak rulo mendil | ticari | düşük-orta |
| katlı ıslak havlu / sıcak soğuk katlı ıslak mendil | ticari | düşük-orta |
| tekli ıslak mendil / tek kullanımlık ıslak mendil | ticari | orta |
| restoran ıslak mendil / restoran ıslak havlu | ticari | orta |
| otel ıslak havlu | ticari | düşük (SERP'te uygun sayfa çıkmadı) |
| kafe / cafe ıslak mendil | ticari | düşük-orta |
| kurumsal / promosyon ıslak mendil | ticari | orta |
| 7x12 ıslak mendil, 6x12, 6x10… (ölçü bazlı) | ticari | düşük (rakipler ölçü sayfaları açmış) |
| 25x30 ıslak havlu, 20x25 ıslak havlu | ticari | düşük |
| oshibori / pamuklu ıslak havlu / oshibori havlu | ticari+bilgi | **düşük (TR'de rakip bulunamadı)** |
| sıcak havlu servisi / ıslak havlu ısıtıcı | ticari | düşük |
| baskısız ıslak mendil toptan | ticari | orta |
| [şehir] baskılı ıslak mendil (İstanbul, Ankara, İzmir, Kocaeli, Bursa) | ticari-yerel | orta (şehir sayfaları/EMD'ler var) |
| rulo ıslak havlu nedir | bilgi | düşük |
| ıslak mendil ölçüleri | bilgi | düşük |
| baskılı ıslak mendil minimum sipariş / kaç günde üretilir | bilgi-ticari | düşük |
| logo baskı dosyası nasıl hazırlanır | bilgi | düşük |
| kolonyalı mendil alkol oranı / IFRA koku | bilgi | düşük |

### İngilizce
| Kelime | Niyet | Rekabet (tahmin) |
|---|---|---|
| custom printed wet wipes / branded wet wipes | ticari | yüksek (Limepack, promo siteleri, Alibaba) |
| wet wipes with logo / personalised wet wipes | ticari | yüksek |
| individually wrapped wet wipes custom logo | ticari | orta-yüksek |
| branded wet wipes for restaurants | ticari | orta |
| refresher towels / refreshing towels custom print | ticari | orta |
| moist towelettes custom / wet naps with logo | ticari | yüksek (ABD) |
| hot and cold towels for restaurants | ticari | düşük-orta |
| rolled wet towels / disposable rolled towels | ticari | düşük-orta |
| oshibori towels wholesale / disposable oshibori | ticari | düşük-orta |
| hot towel warmer for restaurants / oshibori warmer | ticari | orta (WebstaurantStore, ChefsDeal) |
| wet wipes manufacturer Turkey / private label wet wipes Turkey | ticari (B2B ithalatçı) | düşük-orta |
| hotel refreshing towels / airline refresher towels | ticari | düşük |
| what is oshibori / hot towel service etiquette | bilgi | düşük-orta (Wikipedia baskın) |
| types of restaurant wipes | bilgi | orta |

### Almanca / Arapça / Rusça (kısa)
| Kelime | Niyet | Rekabet (tahmin) |
|---|---|---|
| Erfrischungstücher mit Logo / Erfrischungstücher bedrucken | ticari | orta (Limepack.de, FrischTuch, promosyon) |
| Feuchttücher mit Logo / Einzeln verpackte Erfrischungstücher | ticari | orta |
| Oshibori Tücher / Heiße Tücher Gastronomie | ticari | düşük |
| مناديل مبللة مطبوعة بالشعار | ticari | **düşük (SERP'te Arapça tedarikçi yok, AB siteleri çıktı)** |
| مناديل مبللة للمطاعم / مناديل معطرة للفنادق / مناشف مبللة | ticari | düşük |
| влажные салфетки с логотипом (оптом / от производителя) | ticari | orta (dizinler baskın) |
| влажные салфетки для ресторанов / horeca | ticari | düşük-orta |
| горячие полотенца для ресторанов / осибори | ticari | düşük |

## 3. En iyi performans gösterenlerin ortak pratikleri
1. **Title kalıbı:** [Ana kelime] \| [eşanlamlı/ikincil kelime] \| [Marka]. Örn. "Baskılı ve Logolu Islak Mendil Üreticisi \| Nadir Ambalaj". Kelime başta, marka sonda.
2. **Meta description'da somut veri:** min. adet, ölçü sayısı, gramaj, teslim süresi, koku sayısı, "ücretsiz tasarım/önizleme X saatte". (Nadir, Sense2, Limepack, ambalaj.red)
3. **Ürün ve ölçü başına ayrı sayfa** (Nadir 10 ölçü sayfası, İzmir Mendil 7, Globalbaskı), ayrı sıcak-soğuk/katlı/rulo sayfaları.
4. **FAQPage şeması** neredeyse tüm iyi sayfalarda (Altınkaya, Menpak, Sense2, Myron, NEOGROUP rehber, Nadir katlı). Sorular hep aynı: min. adet, logo basılır mı, fiyat neye göre, süre, numune, gönderim/ihracat.
5. **Zengin şema:** Product+Offer+AggregateRating (e-ticaret tipi) veya LocalBusiness+Service+FAQ (hizmet tipi). BreadcrumbList yaygın.
6. **Süreç bölümü** (Teklif → Tasarım onayı → Üretim → Teslimat) ve teklif formu/WhatsApp CTA (TR sitelerinin ~%80'i WhatsApp).
7. **Bilgi/rehber içerik kümesi:** Nadir "bilgi merkezi" (10 makale), NEOGROUP "rulo ıslak havlu nedir", WebstaurantStore satın alma rehberleri.
8. **Yerel SEO:** şehir EMD'leri ve şehir sayfaları (Kocaeli, Ankara, İzmir, İstanbul ilçeleri).

**En iyileri ayıran şey:**
- **Limepack:** ülke bazlı ccTLD + yerel dilde slug + doğru hreflang (16 dil), her dilde yerel arama terimine göre title (DE "Erfrischungstücher bedrucken"). Net değer önerisi (2 saatte ücretsiz önizleme, 1.000 adetten).
- **Sense2:** ürün sayfasında fiyat tablosu, MOQ, süre, numune, 8 soruluk FAQ şeması, iade/kargo şeması, Trustpilot.
- **Nadir Ambalaj:** derinlik (4.600+ kelime), ölçü sayfaları, ihracat sayfası, bilgi merkezi.
**TR'deki boşluklar:** hreflang/çok dilli içerik neredeyse yok (sadece Hera: az/en/ru); oshibori ve sıcak havlu makinesi için TR rakibi bulunamadı; otel ve kamu kurumu odaklı landing yok; birçok sitede teknik hata (H1 yok/çoklu, bozuk meta).

## 4. HijyenLab için öneriler (tek sayfa çok dilli ana sayfa + WordPress)
1. **Ana sayfa (10 dil):** Her dil sürümüne ayrı URL (/tr/, /en/, /de/… veya alt alan) + karşılıklı `hreflang` + `x-default`; `<html lang>` doğru; canonical kendi diline. Her dilde title'ı **o dilin arama terimiyle** yazın (çeviri değil): TR "Logolu Islak Mendil ve Rulo Islak Havlu Üreticisi | HijyenLab", EN "Custom Printed Wet Wipes & Refreshing Towels Manufacturer | HijyenLab", DE "Erfrischungstücher mit Logo bedrucken – Hersteller | HijyenLab", RU "Влажные салфетки с логотипом от производителя | HijyenLab", AR "مناديل مبللة مطبوعة بالشعار – مصنع | HijyenLab".
2. **Tek H1** (anahtar kelimeli), ürün bölümlerinde H2'ler: Rulo ıslak havlu 25x30, Katlı ıslak havlu 20x25, Islak mendil 7x12, Oshibori %100 pamuk, Baskısız seçenekler, Sıcak/soğuk havlu servisi (BM41), Kokular (IFRA), Ücretsiz numune, Flekso baskı, İhracat.
3. **Meta description'a somut veri:** min. adet, teslim süresi, ücretsiz numune, ücretsiz tasarım önizleme süresi, ihracat.
4. **Şema (JSON-LD):** Organization (+logo, sameAs, contactPoint dilleri), her ürün için Product (marka, ölçü, material, offers = "teklif üzerine" veya fiyat aralığı), FAQPage (min. adet, logo, süre, numune, koku/IFRA, ihracat/gönderim, sıcak servis), BreadcrumbList (WordPress alt sayfalarında), WebSite. Gerçek değerlendirme yoksa AggregateRating eklemeyin.
5. **WordPress alt sayfaları (öncelik sırasıyla):** ürün sayfaları (rulo, katlı, 7x12 mendil, oshibori, BM41 ısıtıcı, baskısız); sektör sayfaları (restoran/kafe, otel, kamu kurumları, kurumsal/promosyon, havayolu/etkinlik); 3-5 şehir sayfası (yalnızca özgün içerikle); /ihracat (EN/AR/RU/DE). Rakiplerin boş bıraktığı **oshibori, sıcak havlu servisi, otel ıslak havlu** sayfaları hızlı kazanımdır (tahmin).
6. **Rehber kümesi (blog):** "Rulo ıslak havlu nedir", "Oshibori nedir, nasıl servis edilir", "Islak mendil ölçüleri", "Logo baskı dosyası hazırlama", "Min. sipariş ve üretim süresi", "Sıcak havlu servisi nasıl kurulur (BM41)", "IFRA koku seçenekleri". Her rehberden ilgili ürün/teklif sayfasına iç link.
7. **Güven sinyalleri:** sertifikaları (IFRA vb.) yalnızca belgelenebiliyorsa görsel+metin olarak; referans logoları; üretim tesisi/flekso makinesi foto-video; süreç adımları; Google Business Profile.
8. **CTA:** her bölümde "Ücretsiz numune iste" + "Logonla önizleme al" + WhatsApp; formda dil/ülke alanı.
9. **Teknik:** Görsellerde dil bazlı alt metin (ör. "logolu rulo ıslak havlu 25x30"), WebP, LCP < 2.5 sn; sitemap'te tüm dil URL'leri; Search Console'da uluslararası hedefleme kontrolü.
10. **Backlink/dizin:** B2B dizinleri (wonnda, turkishexporter, productcenter.ru tipi RU dizinleri), sektör dergisi ürün haberleri (clubandresortbusiness örneği).
