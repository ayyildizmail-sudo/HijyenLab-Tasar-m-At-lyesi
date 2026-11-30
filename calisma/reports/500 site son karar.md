# Beş yüz site sonrası son karar listesi

**Kısa özet.** Yaklaşık 520 site satırı ve on büyük ölçekli araştırma aynı sonuca çıkıyor: HijyenLab ana sayfasının **içeriği doğru, eksik olan altyapı ve birkaç güven cümlesi**. Fiyatı ana sayfada göstermemek, Tasarım Atölyesi'ni sayfaya gömmek, ücretsiz numune ve "2 saatte ücretsiz görsel" sözü korunmalı. İncelenen 28 büyük üreticinin hiçbiri ana sayfada fiyat göstermiyor. Kişiye özel üretim yapan sitelerin hiçbiri de 2 saatten hızlı görsel sözü vermiyor. Yayından önce yapılması gerekenler şunlar: atölyenin şirket alan adına taşınması, telefonda açılış hızının 7,2 saniyeden 2,5 saniyenin altına indirilmesi, KVKK sayfası ve kanıtı olmayan çevre ve "en iyi" iddialarının düzeltilmesi. Ardından gelen dokuz düşük emekli iş (telefonda sabit alt şerit, kısa form, dürüst WhatsApp saatleri vb.) hızı bozmuyor ve fiyat göstermiyor. Bir sonraki turdaki on bir iş ise sizin teyit etmeniz gereken bilgilere bağlı.

> **Kapsam notu (dürüst sayım).** Bu turdaki 8 site notunda **400 satır** var. Bunların yaklaşık **240'ı arama özetleriyle kaynaklı**, yaklaşık **160'ı doğrulanmamış**: notlarda [U], T, K ya da DOĞRULANMADI diye işaretli ya da yalnız sayfa başlığına dayanıyor. Dosya bazında sayım şöyle:
>
> | Not | Satır | Kaynaklı | Doğrulanmamış / zayıf |
> |---|---|---|---|
> | 01 DTC e-ticaret | 50 | 24 (3'ü zayıf) | 26 [U] |
> | 02 B2B SaaS | 50 | 29 | 21 U |
> | 03 Üretici / endüstri | 50 | 28 | 22 K |
> | 04 Yiyecek / otel | 50 | 35 | 15 T (yalnız başlık) |
> | 05 Kişiye özel | 50 | 34 | 16 T |
> | 06 Türkiye | 50 | 24 | 26 DOĞRULANMADI |
> | 07 Ödüllü 2024–26 | 50 | Ödül kaydı 50'sinde var, desen 20'sinde | 12'si önceki bilgiye, 18'i yalnız ada dayanıyor ya da deseni bulunamadı |
> | 08 Mobil dönüşüm | 50 | 46 (6'sı zayıf) | 4 U |
>
> Bunlara önceki üç rapordaki **yaklaşık 120 site** (100 site analizi, 19 sektör dışı örnek, rakipler) ve 09 numaralı nottaki **büyük ölçekli araştırmalar** ekleniyor: HTTP Archive, CrUX, Deloitte, Akamai, Portent, NN/g, Baymard, WebAIM, Unbounce, Gartner ve TrustRadius. **Hiçbir site doğrudan açılamadı.** Ağ engeli vardı ve ortak arama kotası doldu. Bu yüzden "kaynaklı" sözü, sitenin kendisine bakıldığı anlamına gelmiyor: bilgi, arama motorunun o sitenin sayfalarından gösterdiği metinlerden geliyor. Sitelerin görünümü, uzunluğu ve hızı ölçülmedi. Yani bu iş **500 sitenin derinlemesine analizi değil**. 500 satırlık bir desen taraması ve büyük araştırmalarla yapılmış bir kontrol. HijyenLab'in kendi rakamları ise yerel ölçümdür: telefonda ≈13.600 px, mobil Lighthouse 61, LCP 7,2 s ve ~741 KB gömülü görsel.

---

## Son karar listesi

Her maddede şu satırlar var: **karar**, Nerede (hangi bölüm ya da dosya), Örnek, Neden, Hız etkisi ve Teyit. Dosya adları `calisma/teslim/` klasöründeki bölüm dosyalarıdır.

### A) Yayından önce zorunlu

**A1. Atölyeyi şirket alan adına taşıyın, talepler kaydedilsin. Hazır değilse atölye yerine WhatsApp ve form butonu koyun.**
- Nerede: `hijyenlab-atolye-bolumu.html` (iframe `src`), örneğin `tasarim.hijyenlab.com`.
- Örnek: Turkcell "Hemen Başvur, Seni Arayalım" talebini kaydedip geri arıyor ([Turkcell](https://www.turkcell.com.tr/ev-interneti/sizi-arayalim)). Unilever Food Solutions numune talebini doğrulayıp 3 iş gününde dönüyor ([UFS](https://www.unileverfoodsolutions.co.uk/about-our-brands/knorr-professional/free-gravy-sample.html)). Yemeksepeti partner formunda "temsilci sizi arar" adımı var ([eleman.net](https://www.eleman.net/is-rehberi/isveren-rehberi/yemek-sepeti-saticisi-olmak-h15231)).
- Neden: B2B alıcıların %61–67'si temsilci olmadan kendi başına ilerlemek istiyor ([Gartner 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience)). Atölye bu kendi başına ilerleme yolu. Bugün talepleri kaydetmediği için birincil buton talep kaybettiriyor.
- Hız etkisi: yok · Teyit: **Evet**. Canlı sürümün adresi ne olacak?

**A2. Telefonda açılışı 2,5 saniyenin altına indirin: The7 yükleyicisini kapatın, ilk fotoğrafı küçük ve hemen görünür yapın.**
- Nerede: The7 Tema Ayarları > Genel ("Beautiful loading" kapalı). `hijyenlab-acilis-bolumu.html`: ilk fotoğraf WebP olsun ve `srcset`/`sizes` ile telefona küçük boyut gitsin. İlk fotoğrafta solma olmasın (baştan `on`), `fetchpriority="high"` alsın, `loading="lazy"` almasın.
- Örnek: Aman çok büyük fotoğrafları sıkıştırarak kullanıyor ve bunu yenilik olarak sunuyor ([Nucleus](https://www.nucleus.co.uk/case-studies/aman-website-design)). Gymshark ve Pangaia yeniden yapımda hızı ana kazanç sayıyor (ajans beyanı) ([Webiators](https://webiators.com/my-portfolio/gymshark), [We Make Websites](https://wemakewebsites.com/shopify-plus-portfolio/pangaia)). Chrome rehberine göre ilk ekrandaki ana görsel asla lazy yüklenmemeli ([Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority)).
- Neden: Açılış 1 saniyeden 5 saniyeye çıkınca hemen çıkma olasılığı %90 artıyor ([Think with Google](https://thinkwithgoogle.com/data/page-load-time-statistics)). Mobil sitelerin yalnız %48'i Google'ın hız sınavını geçiyor ([Web Almanac 2025](https://almanac.httparchive.org/en/2025/performance)). 7,2 s ile HijyenLab geçemeyenler arasında.
- Hız etkisi: **en büyük olumlu kazanç** · Teyit: hayır.

**A3. KVKK sayfasını açın. Formun altına tek, olumlu bir gizlilik cümlesi yazın.**
- Nerede: `hijyenlab-iletisim-bolumu.html`. İki "KVKK Aydınlatma Metni" bağlantısı şu an `#kvkk`'ye gidiyor ve sayfada böyle bir yer yok. Gönder düğmesinin altına "Bilgileriniz yalnız size dönüş için kullanılır · KVKK metni" yazılsın.
- Örnek: Turkcell, KVKK bağlantısını formun hemen yanına koyuyor ([Turkcell](https://www.turkcell.com.tr/ev-interneti/sizi-arayalim)). Content Verve testinde "asla spam yok" cümlesi dönüşümü %18,7 düşürdü ([CXL](https://cxl.com/blog/ab-testing-forms/)). Optimizely yazılı tek bir güvence öneriyor, rozet kalabalığı değil ([Optimizely](https://optimizely.com/2013/12/08/ab-test-assumption-security-badges-increase-conversions)).
- Neden: Ölü bağlantı yasal risk yaratıyor. "Spam" kelimesi ise ziyaretçinin aklına korku düşürüyor.
- Hız etkisi: yok · Teyit: **Evet**. Metni kim hazırlayacak, hukukçu onaylayacak mı?

**A4. Kanıtı olmayan ve kurallarla çelişen ifadeleri yayından önce düzeltin.**
- Nerede ve ne:
  - `hijyenlab-sertifika-bolumu.html`: "Ambalajı da içindeki havlu da geri dönüştürülebilir" cümlesi belge gelene kadar kaldırılsın ya da koşulu yazılsın. "ISO 14001:2026" ifadesindeki sürüm belgeyle karşılaştırılsın. "Her ülkeye ihracat" yerine "İhracata uygun, belgeli üretim" yazılsın. CE rozetinin ıslak havlu için geçerli olup olmadığı kontrol edilsin.
  - `hijyenlab-numune-bolumu.html`: "Türkiye'nin en iyi ıslak havlusunu ücretsiz deneyin" başlığı "Islak havlumuzu kendi masanızda ücretsiz deneyin" olsun.
  - "En iyilerin tercihi" kalabilir, çünkü hemen altında gerçek otel paketleri var.
- Örnek: Allbirds'ün karbon etiketi sertifikasının süresi dolmuş ([Change Climate](https://explore.changeclimate.org/brand/allbirds)). Amcor ise geri dönüşüm iddiasını adı konmuş bir üçüncü taraf ön onayına bağlıyor ([Amcor](https://www.amcor.com/media/news/amprima-pe-plus-how2recycle)). Vestel, Elvan ve Şişecam aynı rakamı farklı sayfalarda farklı veriyor ([Vestel](https://vestelinternational.com/), [Elvan](https://elvan.com.tr/about-us)).
- Neden: AB 2024/825, 27.09.2026'dan beri kanıtsız çevre iddiasını kısıtlıyor ve HijyenLab AB'ye satıyor. Ayrıca alıcıların %69'u sitedeki bilgiyle satıcının söyledikleri arasında tutarsızlık görüyor ([Gartner 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience)).
- Hız etkisi: yok · Teyit: **Evet**. ISO 14001 sürümü, CE kapsamı ve geri dönüşüm belgesi.

**A5. Açılış slaytına görünür bir duraklat düğmesi koyun. Slayt bir tur dönsün ve dursun. Aynı turda kontrast hatalarını ve ikon düğmelerin adlarını düzeltin.**
- Nerede: `hijyenlab-acilis-bolumu.html`. Referans şeridindeki "Kaymayı durdur" düğmesinin aynısı kullanılsın. Klavye odağında ve "hareketi azalt" ayarında slayt dursun. Beyaz yazılı WhatsApp düğmeleri #157a3e yeşiline çekilsin; bugün kontrast 1,98:1, gereken 4,5:1. Ara, WhatsApp ve ok gibi ikon düğmelere `aria-label` verilsin.
- Örnek: Stripe'ın durdurma düğmesi önceki raporda incelendi. WebAIM ve WCAG 2.2.2, 5 saniyeden uzun süren her hareket için duraklatma istiyor ([WebAIM](https://webaim.org/techniques/carousels/)). Yale, otomatik karuselleri banner körlüğü nedeniyle önermiyor ([Yale](https://usability.yale.edu/usability-best-practices/hero-imagescarousels)).
- Neden: Slayt 6,5 saniyede ilerliyor, bu 5 saniyeden uzun. Bir milyon ana sayfanın %79'unda düşük kontrast var ve en sık 6 hata, bütün hataların %96'sını oluşturuyor ([WebAIM Million 2025](https://webaim.org/projects/million/2025)).
- Hız etkisi: hafif olumlu, çünkü zamanlayıcı daha az çalışıyor · Teyit: hayır.

**A6. Paylaşım önizlemesindeki eski fiyat sözünü silin. Firma şemasını açın.**
- Nerede: Yoast ayarları. og:description hâlâ "…ekonomik fiyatıyla" diyor; bu metin kaldırılsın. Organization ve adresli LocalBusiness şeması açılsın. Fiyatsız Product şeması eklenmesin.
- Örnek: Arçelik'in çağrı merkezi numarası sayfadan sayfaya değişiyor (444 0 888 / 0850 210 0 888) ([Arçelik politika](https://documents.arcelik.com.tr/DW/7606610177/en-GB/468678155806673931.html)). Bu, kaçınılması gereken bir tutarsızlık örneği.
- Neden: Sosyal paylaşımda görünen bu metin "ana sayfada fiyat yok" kuralıyla çelişiyor.
- Hız etkisi: yok · Teyit: hayır.

### B) Hemen uygulayın: yüksek etki, düşük emek

**B1. Gömülü (base64) büyük görselleri ayrı WebP dosyalarına çıkarın. Yalnız küçük ikonlar gömülü kalsın.**
- Nerede: Referanslardaki 39 logo (~215 KB) tek bir sprite WebP ya da `<img loading="lazy">` olsun. Sıcak/serin (127 KB) ve açılış (116 KB) görselleri WordPress medya kütüphanesine taşınsın.
- Örnek: Ortanca bir mobil sayfada bütün görseller ~911 KB tutuyor ([Web Almanac 2025](https://almanac.httparchive.org/en/2025/page-weight)). HijyenLab'in yalnız gömülü görselleri 741 KB ve hepsi HTML'in içinde. Lazy yüklemeyi yalnız ilk ekranın altındaki görsellerde kullanmak LCP'yi korur ([web.dev](https://web.dev/articles/lcp-lazy-loading)).
- Neden: Gömülü görsel HTML'i ~%33 şişiriyor. Tarayıcı ana görseli çizebilmek için önce bütün HTML'i indirmek zorunda kalıyor.
- Hız etkisi: **büyük olumlu** · Teyit: **Evet**. "Tek dosya" teslim kuralı yerine "bölüm dosyaları + görsel klasörü, tek zip" kabul edilir mi?

**B2. Atölye çerçevesi (iframe) yalnız isteyene yüklensin. "Fiyat alın"a basan kişide ise kendiliğinden açılsın.**
- Nerede: `hijyenlab-atolye-bolumu.html`. "Atölyeyi başlat" ön yüzü olsun; sayfa `#tasarim-atolyesi` adresiyle açılırsa ön yüz atlansın. `sandbox` ve `referrerpolicy` eklensin. Yükseklik telefonda `100vh` yerine `min(860px,100svh)` olsun.
- Örnek: Custom Ink ve CupPrint tasarım aracını ayrı bir adımda açıyor (önceki raporlar). Typeform ve Figma'nın sayfa içindeki interaktif demoları ağır olduğu için önerilmiyor (02 numaralı not).
- Neden: Atölye açılınca 145 istek ve 3,34 MB yükleniyor; bu, ana sayfanın tamamından ağır. Telefonda tam ekran bir iframe kaydırmayı da kilitleyebiliyor.
- Hız etkisi: **büyük olumlu** · Teyit: hayır.

**B3. Telefonda iki düğmeli sabit bir alt şerit ekleyin: "Logonuzla fiyat alın" ve "WhatsApp".**
- Nerede: Yeni küçük bir CSS/JS parçası. Yüzen WhatsApp balonunun yerine geçsin, ikisi birden olmasın. Şerit açılış düğmeleri ekrandan çıkınca görünsün; atölye ve iletişim bölümü ekrandayken gizlensin (IntersectionObserver ile). Yüksekliği en fazla 56 px olsun ve iPhone'un alt güvenli alanına uysun.
- Örnek: Conversion Rate Experts'in testinde uzun bir sayfada sabit buton satışları %25 artırdı ([CRE](https://conversion-rate-experts.com/sticky-cta-win-report/)). Convertibles'ta mobil ana sayfada %20,4 artış ölçüldü ([Convertibles](https://convertibles.dev/blogs/case-studies/homepage-sticky-cta-case-study)). Zipify'da %9 ([Zipify](https://zipify.com/mobile-sticky-button-split-test-results/)). Gymshark'ta mobilde sabit "sepete ekle" var ([Xgentech](https://xgentech.net/blogs/resources/shopify-store-design-inspirations-from-gymshark-store)).
- Neden: Telefonda sayfa ~20 ekran. Bakma süresinin %74'ü ilk iki ekranda geçiyor ([NN/g](https://www.nngroup.com/articles/scrolling-and-attention/)). Şerit sayesinde buton her ekranda elde kalıyor.
- Hız etkisi: çok küçük (1 KB'tan az) · Teyit: hayır. Yalnız çerez bandıyla çakışıp çakışmadığı telefonda denenmeli.

**B4. WhatsApp düğmesinin altına gerçek yanıt saatlerini yazın. "7/24" yazmayın.**
- Nerede: `hijyenlab-iletisim-bolumu.html` (WhatsApp kartı) ve numune bölümündeki WhatsApp düğmesi. Örnek metin: "Hafta içi 09.00–18.00 arası yanıtlıyoruz; mesai dışı mesajlara ertesi iş günü dönüyoruz." Gerçek yanıt süresi ölçülünce bu satır "genellikle X dakikada" diye güncellensin.
- Örnek: Arçelik WhatsApp kanalını açıkça yazıyor ([Arçelik](https://www.arcelik.com.tr/destek)). Acıbadem International "genellikle 24 saat içinde" onaylıyor ([Acıbadem](https://acibademinternational.com/?p=125997)). Ters örnek Madame Coco: WhatsApp'tan yanıt alamayan müşteriler şikâyet ediyor ([Şikayetvar](https://www.sikayetvar.com/madame-coco/cay-tabagi)).
- Neden: İncelenen B2B hizmet sitelerinin hiçbiri yanıt süresi yazmıyor, bu bir boşluk. Bir talebe ilk saat içinde dönmek, alıcıya ulaşma şansını ~7 kat artırıyor ([Chili Piper özeti](https://www.chilipiper.com/article/speed-to-lead-statistics)).
- Hız etkisi: yok · Teyit: **Evet**. Saatler ve ölçülmüş yanıt süresi.

**B5. Formu kısa tutun: en fazla 5 zorunlu alan. İşletme tipi seçilebilir çip olsun, e-posta isteğe bağlı olsun, düğme "Sizi arayalım" desin.**
- Nerede: WPForms (id 1388), `.hl-form-yeri`.
  - Zorunlu: Ad soyad · Telefon · İşletme tipi (çip: Otel / Restoran-kafe / Şirket / Resmi kurum) · Ürün · KVKK onayı.
  - İsteğe bağlı: E-posta (bugün zorunlu), işletme adı, mesaj ve "uygun arama saati".
- Örnek: Imagescape formu 11 alandan 4'e indirince gönderim %160 arttı. Buna karşılık Aagaard 9 alandan 6'ya inince, işe yarayan alanlar gittiği için dönüşüm düştü ([CXL](https://cxl.com/blog/reduce-form-fields/)). Rentokil ve Initial telefon numarasının yanında "Request a callback" sunuyor ([Rentokil](https://www.rentokil.com/services), [Initial](https://www.initial.com/in/business-sectors)).
- Neden: Ortalama ödeme formunda 11,3 alan var, oysa gereken ~8 ([Baymard](https://baymard.com/blog/checkout-flow-average-form-fields)). Numune talebinde adres ve ödeme olmadığı için 5 alan yeter.
- Hız etkisi: yok · Teyit: hayır.

**B6. Numune düğmesinde ücretsiz olan şeyin adı geçsin: "Formla iste" yerine "Ücretsiz numune isteyin".**
- Nerede: `hijyenlab-numune-bolumu.html` (`.hl-form` düğmesi). Başlık değişikliği A4'te.
- Örnek: UniFirst "ücretsiz VIP maliyet analizi" sunuyor ([UniFirst](https://www.unifirst.com/uniform-rental-company)). Initial "ücretsiz hijyen incelemesi ve teklif" diyor ([Initial](https://www.initial.com/in/business-sectors)). UPrinting "ücretsiz prova ile başlayın" diyor ([UPrinting](https://uprinting.com/free_project_review.html)).
- Neden: HijyenLab'e en benzer sektördeki sitelerin hepsi düğmede ücretsiz olan şeyin adını kullanıyor, "iletişim" demiyor.
- Hız etkisi: yok · Teyit: hayır.

**B7. Reklam, e-posta imzası ve QR koddan gelen ziyaretçiye açılışta kendi sektörü gösterilsin: `?sektor=otel|restoran|kurumsal|kamu`.**
- Nerede: `hijyenlab-acilis-bolumu.html`'e birkaç satır JS. Sektör listesinde ilgili düğme önceden seçilsin, o sektörün paketleri görünsün ve WhatsApp hazır mesajına sektör yazılsın. Numune kutusuna `?kaynak=numune` adresli bir QR kod konabilir.
- Örnek: Gymshark ziyaretçinin geldiği kaynağa göre açılış sayfası gösteriyor ([Blackbird](https://www.blackbird.it.com/cases/gym-shark-case-study)). AG1'de her reklam mesajı kendisine uyan bir sayfaya iniyor ([ConvertFlow](https://www.convertflow.com/blog/ag1-funnel-teardown)).
- Neden: Otelci açılışta otel paketini, restorancı restoran paketini görür. Yeni görsel ya da bölüm gerekmez.
- Hız etkisi: yok · Teyit: hayır.

**B8. Her ürün kartı tek bir fayda cümlesiyle başlasın. Bu cümle mevcut açıklamanın yerine geçsin, üstüne eklenmesin.**
- Nerede: `hijyenlab-urunler-bolumu.html`. Örnek cümleler:
  - Rulo: "Kasada, serviste tek elle."
  - Islak mendil: "Hesapla birlikte masaya."
  - Oshibori: "Masada sıcak ya da serin karşılama."
  - Ölçü ve gramaj bu cümlenin altına insin.
- Örnek: HEAVN One tek ürüne tek fayda yazıyor: "günün her saatinde doğru ışık" ([Awwwards](https://www.awwwards.com/sites/heavn-one)). Fever-Tree'nin başlığı tek bir mantık cümlesi ([Fever-Tree](https://fever-tree.com/en_AU)). Truekind tek cümlelik dürüst bir söz veriyor ([Awwwards](https://www.awwwards.com/sites/truekind-skincare)).
- Neden: Basit dille (5.–7. sınıf okuma düzeyi) yazılmış sayfalar %11,1, profesyonel dille yazılanlar %5,3 dönüşüyor. Kelime sayısı arttıkça dönüşüm düşüyor (−%18,6) ([Unbounce 2024](https://prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html)).
- Hız etkisi: yok · Teyit: cümleleri onaylamanız yeter.

**B9. Yayından önce bugünkü sayıları kaydedin: aylık WhatsApp tıklaması, form, atölye açılışı ve numune talebi.**
- Nerede: Mevcut GA4. Yeni izleme scripti eklenmesin. Aynı dönemde WhatsApp Business'tan ortalama yanıt süresi de not edilsin (B4 için).
- Örnek: Ödüllü ajans vakalarının hiçbirinde "önce" verisi yok, bu yüzden kazançları kanıtlanamıyor (100 site raporu). Gymshark, Pangaia ve AG1 rakamlarının hepsi ajans beyanı (01 numaralı not).
- Neden: Yukarıdaki değişikliklerin işe yarayıp yaramadığını görmenin tek yolu bu.
- Hız etkisi: yok · Teyit: hayır.

### C) Sonra yapılacaklar ya da sizin teyidinize bağlı olanlar

**C1. Güvence cümlesini tamamlayın: onaylayana kadar değişiklik ücretsiz, her logo tasarımcının elinden geçer, siparişin fotoğrafı kargodan önce gönderilir.**
- Nerede: Mevcut güvence cümlesine bir yarım cümle eklenir. Baskı bölümündeki "Tasarım" adımına "Çözünürlük, ölçü, yerleşim ve yazım tasarımcımızca kontrol edilir" yazılır. Renk ya da renk sayısı yazılmaz. Numune/iletişim tarafına da "Siparişiniz kargoya çıkmadan önce paketinizin fotoğrafını WhatsApp'tan gönderiyoruz" cümlesi konur.
- Örnek: Minted onaya kadar sınırsız prova veriyor ve onaydan önce iptalde parayı tam iade ediyor ([Minted](https://minted.com/lp/customization)). UPrinting her dosyayı 33 noktada insan ve makine kontrolünden geçiriyor ([UPrinting](https://uprinting.com/free_project_review.html)). StickerGiant'ın tasarım ekibi her işi kontrol ediyor ([StickerGiant](https://support.stickergiant.com/hc/en-us/articles/219066348-Proofing-Timeline-What-to-Expect-After-You-Place-Your-Order)).
- Neden: İncelenen 34 sitenin hiçbiri kargodan önce fotoğraf göndermiyor. Türkiye'de bir alıcı, satıcı bu fotoğrafı göndermeyi reddettiği için şikâyet etmiş ([Çiçeksepeti yorumu](https://www.ciceksepeti.com/kisiye-ozel-isim-yazili-hediye-pastel-fincan-kiraz-desenli-meyveli-kcs28280312)).
- Hız etkisi: yok · Teyit: **Evet**. Değişiklik sınırı var mı, kontrol listesi gerçekten böyle mi, kargodan önce fotoğraf mümkün mü?

**C2. Tekrar siparişi "Tasarım no" ile kolaylaştırın.**
- Nerede: Onaylanan her görsele kısa bir kod verilir (ör. "HL-1234"). Mevcut "Tekrar sipariş" WhatsApp mesajı bu kodu sorar.
- Örnek: SwagUp sipariş geçmişinden tekrar sipariş verdiriyor ([SwagUp](https://www.swagup.com/blog/7-ways-to-give-your-team-swagup-superpowers)). Printfection'da "stoku yenile" düğmesi ve stok azalınca e-posta uyarısı var ([Printfection](https://help.printfection.com/hc/en-us/articles/201743334)).
- Neden: 34 siteden yalnız 4'ünde tekrar sipariş yolu var. Klişe saklandığı için tekrar sipariş HijyenLab'in avantajı.
- Hız etkisi: yok · Teyit: **Evet**. Satış ekibi kod verebilir mi?

**C3. Baskı bölümüne tek bir ölçülebilir tesis rakamı yazın. Belge rozetlerine kapsam ve tesis şehri ekleyin.**
- Nerede: `hijyenlab-baski-bolumu.html`'e tek satır, örneğin "X m² kapalı alan · baskı, kesim ve paketleme aynı tesiste · Y çalışan". `hijyenlab-sertifika-bolumu.html`'de rozet altına örneğin "ISO 22000:2018 · [şehir] tesisi · ıslak havlu üretimi".
- Örnek: Orka Banyo "100.000 m² alan, 50.000 m² kapalı, 240+ çalışan" yazıyor ([Orka](https://www.orkabadmobel.de/en/content/4-about-us.html)). Kordsa ISCC Plus belgesini İzmit tesisine bağlıyor ([Tyrepress](https://www.tyrepress.com/tag/salih-kahraman/)). Uyarı örneği: Vestel'in ihracat yılı bir sayfada 27, başka sayfada 28.
- Neden: Büyük üreticilerin 28 sitesinden 7'si ölçek rakamı veriyor, ama 4 ihracat rakamından 3'ü sayfadan sayfaya çelişiyor. Bu yüzden her rakam tek bir yerde ve tek bir belgeden yazılmalı.
- Hız etkisi: yok · Teyit: **Evet**. m², çalışan sayısı, belge kapsamı ve şehir.

**C4. BM41 kartına garanti/servis satırı ekleyin. Mümkünse yerinde gösterim önerin.**
- Nerede: `hijyenlab-urunler-bolumu.html`, "Isıtıcıyı sorun" bağlantısının altı. Örnek metin: "Garanti: X yıl · yedek parça ve servis" ya da "İstanbul'da yerinde gösterim için arayın". Daha sonra kartta zaten yazan bilgilerle (80°C, 23 L, 200 W) tek bir statik "etiketli ürün" görseli yapılabilir. 3D kullanılmaz.
- Örnek: Festool kayıtlı 3 yıl garanti ve 10 yıl yedek parça veriyor ([Festool](https://www.festool.com/service)). Kärcher ücretsiz yerinde demo sunuyor ([Kärcher](https://www.kaercher.com/za/professional/request-a-demo-contact.html)). Unox'un şefi müşterinin mutfağında ücretsiz deneme yapıyor ([Unox](https://archipro.com.au/assets/MemberUploads/BrochureUnoxCasaEN.pdf)).
- Neden: Cihaz satın alan otelci için garanti ve servis bilgisi en büyük engel.
- Hız etkisi: yok (görsel yapılırsa tek lazy WebP) · Teyit: **Evet**. Garanti süresi var mı, gösterim yapılabilir mi? Garanti süresi asla uydurulmaz.

**C5. En çok sipariş edilen ürün ilk ve biraz daha büyük kart olsun, "En çok sipariş edilen" etiketi taşısın.**
- Nerede: `hijyenlab-urunler-bolumu.html` (kart sırası, `.hl-genis`).
- Örnek: Brooklinen en çok satanları başa koyuyor ([Barrel](https://www.barrelny.com/dtc-patterns-articles/comfort-is-just-a-few-clicks-away-with-brooklinens-website)). AG1'in ana sayfası tek bir amiral ürün etrafında kurulu ([GemPages](https://gempages.net/blogs/shopify/food-design-sales-funnel-store)). Our Place Always Pan'i öne çıkarıyor ([Living Cozy](https://www.livingcozy.com/reviews/always-pan)).
- Neden: Kararsız alıcıya bir başlangıç noktası verir. Etiket satış kaydına dayanmazsa kanıtsız bir iddia olur.
- Hız etkisi: yok · Teyit: **Evet**. Satış kaydına göre hangi ürün?

**C6. Kurumsal alıcıya fatura yolunu gösterin: "Kurumsal satış" bağlantısı, "Toplu alıma uygun · e-fatura" etiketi ve WhatsApp mesajında vergi no.**
- Nerede: Alt bilgide zaten "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." yazıyor; yanına vergi dairesi/MERSİS eklenir. Ürün kartlarında en az adet satırının yanına küçük, düz metin bir etiket konur. WhatsApp hazır mesajına "firma adı ve vergi no" eklenir.
- Örnek: Trendyol'daki Karaca mağazasında "Toplu Satışa Uygun · Kurumsal Faturaya Uygun" süzgeçleri var ([Trendyol](https://www.trendyol.com/karaca)). Beymen'in adı konmuş bir "Kurumsal Satış Departmanı" var ([T24](https://t24.com.tr/index.php/haber/beymen-yilbasi-alisverisi-icin-hazir,748620)). Hepsiburada ödemede vergi no alanı soruyor ([Faturaport](https://www.faturaport.com/blog/e-fatura/hepsiburada-e-faturam-nasil-alinir-2026-guncel-rehber)).
- Neden: Türk kurumsal alıcı bu kelimeleri pazaryerlerinden tanıyor ve arıyor.
- Hız etkisi: yok · Teyit: **Evet**. E-fatura kesiliyor mu, vergi bilgileri neler?

**C7. Referans paketlerinin altına sektör ve ürün yazan kısa bir etiket koyun (ör. "Otel · rulo havlu"). Otel grubu adı yazmayın.**
- Nerede: `hijyenlab-referanslar-bolumu.html`. Etiket düz metin olsun; şerit durdurulunca okunabilir.
- Örnek: Landing Doctor, monday.com'un logo duvarını eleştiriyor: "kullanım bağlamı olmayan logo süstür, kanıt değil" ([Landing Doctor](https://landingdoctors.com/teardowns/monday-com)). Notion logoların üstüne niteleyen tek bir satır koyuyor ([Webstacks](https://www.webstacks.com/blog/saas-home-page)). Mondi örnek işlerinde müşterinin ihtiyacını anlatıyor ([Packaging Europe](https://www.packagingeurope.com/mondi-how-to-solve-the-materials-puzzle/)).
- Neden: Ziyaretçi kendi işletme tipini ve ürününü referanslarda görür.
- Hız etkisi: yok · Teyit: **Evet**. Hangi pakette hangi ürün var, müşteri bilgisi yazılabilir mi?

**C8. Sıcak/serin bölümüne kendi çekiminizden tek bir gerçek kullanım fotoğrafı koyun. Bir çizimin yerine geçsin.**
- Nerede: `hijyenlab-sicak-soguk-bolumu.html`, ilk ekranın altında. WebP ya da AVIF, en fazla ~60 KB, lazy yüklensin, 3–4 kelimelik altyazıdan fazlası olmasın. Stok fotoğraf kullanılmaz.
- Örnek: Aman'da metni fotoğraf taşıyor ([Nucleus](https://www.nucleus.co.uk/case-studies/aman-website-design)). Soho House beyaz boşluğu ana araç olarak kullanıyor ([Wiser](https://wearewiser.com/work/soho-house-careers-website-case-study)).
- Neden: Masada duran logolu havlu, açıklama metninden daha hızlı ikna eder.
- Hız etkisi: hafif olumsuz, ama yerine geçtiği görsel çıkarsa nötr · Teyit: **Evet**. Uygun bir çekim var mı?

**C9. Ürün seçici ya da adet tahmini yapılacaksa ana sayfaya değil, atölyenin ilk adımına konsun.**
- Nerede: Atölye uygulaması. Akış: işletme tipi → sıcak ya da serin servis → oda/kuver sayısı → "aylık yaklaşık X adet". Seçilen ürün ve adet teklife önceden dolu gelsin. Fiyat ana sayfada gösterilmez.
- Örnek: Bellroy'un "Slim your wallet" seçicisi ([Bellroy](https://www.bellroy.com)), Delta Cafés'in kahve testi ([Awwwards](https://www.awwwards.com/sites/delta-cafes)), Ramp'ın sonucu "tahmindir" diye belirten hesaplayıcısı ([Ramp](https://ramp.com/savings)).
- Neden: Seçici güçlü bir araç. Ama ana sayfada açılıştaki sektör listesi ve formdaki işletme tipiyle aynı soruyu üçüncü kez sorar ve sayfayı uzatır.
- Hız etkisi: ana sayfada yok · Teyit: **Evet**. Oda ya da kuver başına tüketim oranları.

**C10. Sezona ve vesileye göre tek satır: Ekim–Ocak "Kış sezonu için: onaydan sonra yaklaşık 25 günde üretim", Kasım–Aralık "Fuar, kongre, açılış ve yılbaşı için logolu mendil".**
- Nerede: Atölye başlığı. Satırı sıcak/serin varsayılanını seçen JS seçer. Tarih sözü ya da indirim yazılmaz. Yabancı alıcı için ihracat bölümüne İngilizce hazır mesajlı bir WhatsApp satırı da bu turda düşünülebilir; ama önce WPML dil sürümleri kontrol edilmeli.
- Örnek: Godiva kargo günlerini ve süresini açıkça yazıyor ([Godiva AU](https://godiva.com.au/pages/corporate-gifting)). Sweetgreen menüsünü yılda ~5 kez değiştiriyor ([ZeroCater](https://zerocater.com/blog/sweetgreen-catering-guide/)). Idefix kurumsal çikolatayı fuar, lansman ve yılbaşı için öneriyor ([Idefix](https://www.idefix.com/ayyildiz-kurumsal-cikolata-p-17801715)).
- Neden: Türk kurumsal alımları dönemsel. Yazılan "yaklaşık 25 gün" zaten sayfada belgelenmiş bir bilgi.
- Hız etkisi: yok · Teyit: metni onaylamanız yeter.

### D) Koruyun: zaten doğru olanlar

1. **Ana sayfada fiyat yok, fiyat atölyede.** 28 büyük üretici sitesinin hiçbiri ana sayfada fiyat ya da anında teklif göstermiyor (03 numaralı not). NN/g, fiyatın nerede olduğunun açıkça söylenmesini istiyor ([NN/g](https://www.nngroup.com/reports/b2b-websites-usability/)). "Logonuzla fiyat alın" düğmesi tam olarak bunu yapıyor.
2. **Sayfaya gömülü Tasarım Atölyesi.** Benzer araçlar ayrı bir sayfada açılıyor, üyelik istiyor ya da insan eliyle çalışıyor. Atölyedeki "Üyelik yok · ücretsiz · bağlayıcı değil" satırı Zapier ([Zapier](https://zapier.com/free)) ve ikas'ın "kredi kartı gerekmez" kalıbıyla ([ikas](https://ikas.com/tr/sss)) aynı.
3. **"Görsel en geç 2 saatte" sözü.** Neon tabelacılar 24 saat, UPrinting 6–12 saat, CustomStickers.com 1 iş günü veriyor (05 numaralı not). HijyenLab hepsinden hızlı.
4. **Tek güvence cümlesi ("siz onay vermeden baskıya başlamıyoruz").** Promotional Product Inc'in "onayınız olmadan baskı yok" ([PPI](https://www.promotionalproductinc.com/chocolate-square-gift-box)) ve Kings of Neon'un "onaya kadar ücretsiz" sözüyle aynı ([Kings of Neon](https://www.kingsofneon.com/pages/create-your-own)).
5. **Üretim süresinin onaydan itibaren sayılması (~25 / ~20 gün).** StickerGiant, UPrinting ve Richart da süreyi provanın onaylandığı andan sayıyor ([Richart](https://www.richart.com/us/chocolate-corporate-gifts/10415-frequently-asked-questions)).
6. **Kartlarda en az adet ve "Daha az mı lazım? Baskısız: en az 1 koli".** Richart ve OnlineLabels da en az adedi ürün sayfasında gösteriyor ([OnlineLabels](https://www.onlinelabels.com/Support/custom-printing)). "Adet sınırı yok" başlığı HijyenLab için dürüst olmazdı.
7. **Ücretsiz numune: en geç ertesi gün kargoda, kargo bizden.** UFS numuneye 3 iş gününde dönüyor. Packhelp ve noissue numuneye para alıyor (önceki rapor).
8. **Tek yeşil ana düğme ve her yerde aynı "fiyat alın" sözü.** Graza her ana düğmede tek bir renk kullanıyor ([Shopify](https://www.shopify.com/blog/graza-branding)). HubSpot açılışta tek düğme gösteriyor ve yolu bir sonraki adımda ayırıyor ([Inflection](https://www.inflection.io/post/analyzing-50-top-product-led-homepage-ctas)).
9. **Telefon ve WhatsApp'ın insan yolu olarak açılışta durması.** Türk sitelerinde en güçlü sinyal "bir insana ulaşma" yolu (06 numaralı not). Gartner'a göre alıcılar uygunluk sorularında satıcıya danışıyor.
10. **Sınırlı hareket.** Sıcak/serin geçişi 2 turdan sonra duruyor, referans şeridinin durdurma düğmesi var. Ödüllü 50 sitenin en az 15'i ağır, ama hiçbirinin listesinde dönüşüm sonucu yok (07 numaralı not).
11. **"Logo dosyanız yok mu?", "Başka firmadan…" ve "Tekrar sipariş" satırları.** FASTSIGNS'ın "dosya gönder" sayfası ([FASTSIGNS](https://www.fastsigns.com/request/file-transfer-services)) ve SwagUp'ın tekrar sipariş yolu da aynı işi görüyor. Tekrar sipariş yolu 34 sitenin yalnız 4'ünde var.
12. **Nötr tek klişe görseli ve hiçbir yerde renk sayısı yazmamak.** Bu kural korunmalı. Yeni görsellerde de renk sayısı ima edilmemeli.

### E) Yapmayın: reddedilen desenler

1. **3D/WebGL, video açılış, kaydırmaya bağlı animasyon.** Igloo, Lusion, Bruno Simon, ATMOS, Fishwife'ın video açılışı ve Givenchy'nin video katalogları bu türden. Ödüllü 50 sitenin 15'i ağır sınıfta ve hiçbiri dönüşüm kazancı bildirmiyor. Bunlar hız kuralıyla çelişiyor.
2. **Kampanya, indirim ve "tükendi" ile açılan sayfalar.** Ridge, Snocks, Godiva, Bonne Maman bu yolu kullanıyor. Fiyatsız ana sayfa kuralına ve kanıtsız iddia kuralına aykırı.
3. **Google puanı ya da yorum kutusu.** Bunu siz reddettiniz. Gerçek basın haberi yoksa basın alıntısı satırı da konmaz.
4. **Belgesiz çevre etiketi ya da sayaç.** Allbirds'ün süresi dolmuş sertifikası bunun riskini gösteriyor. Aesop'un "%97 geri dönüştürülmüş plastik" gibi kesin rakamları ancak belgeyle yazılabilir.
5. **Numune kutusunun içeriğini listelemek.** Stora Enso baskılı ve baskısız örnekleri listeliyor ([Stora Enso](https://www.storaenso.com/en/products/paperboard-materials/sample-kits)), ama siz içeriği göstermemeye karar verdiniz.
6. **Ürün kartlarında kolonya ya da peçeteyle karşılaştırma tablosu.** Huel ve Magic Spoon bunu yapıyor. Sayfayı uzatır ve "daha iyi" iddiası kanıt ister.
7. **Gönder düğmesinin yanında rozet sırası, "spam" kelimesi, "7/24" sözü.** Bunların zararı ölçülmüş (A3). 8 belge rozeti kendi bölümünde kalır.
8. **Yeni bölüm, zincir otellere ayrı sayfa, bayi bulucu, giriş portalı, ülkeye göre bölünmüş site.** Ecolab'ın Hilton/IHG sayfaları ve Sappi, 3M, Bosch'un bulucu ve portalları bu türden. HijyenLab doğrudan satıyor; her ekleme bir şeyin yerine geçmeli.
9. **Ana sayfada üçüncü bir sektör sorusu ya da ayrı bir seçici (C9'a bakın) ve açılışa dördüncü bir düğme.** Rippling ve monday.com'da açılışa yığılan öğeler ziyaretçiyi bunaltıyor: monday testinde katılımcıların %34'ü bunaldığını söyledi ([Helio](https://helio.zurb.com/case-study/monday-com-landing-page-optimization/)).
10. **"Adet sınırı yok" başlığı, yapay zekâ ile sahne görselleri ve atölyeye 3D önizleme.** Bonfire, Printify ve Brilliant Earth'te görülen bu öğeler baskılı en az adetle çelişiyor ya da atölyeyi ağırlaştırıyor.

### Notlar arasındaki çelişkiler ve verilen karar

| Çelişki | Karar |
|---|---|
| Kısa form (08) ↔ formlara alan eklemek (önceki raporlar) | En fazla 5 zorunlu alan. İşletme tipi kalır ama çip olur, çünkü talebi niteleyen alan atılmamalı (Aagaard dersi). E-posta ve diğerleri isteğe bağlı (B5). |
| Tek düğme (Intercom) ↔ iki yol (SaaS normu, Gartner) | Bir ana yol (atölye, yeşil) ve bir insan yolu (WhatsApp). Açılışta Ara düğmesi de kalır, çünkü Türk alıcısı bunu bekliyor. Sabit şeritte yalnız iki düğme olur; form yalnız iletişimde (B3). |
| Açılışta otomatik ilerleme ↔ WCAG 2.2.2 | Slayt kalır, çünkü sektör paketleri kanıt görevi görüyor. Ama görünür bir duraklat düğmesi olur ve slayt bir turdan sonra durur (A5). |
| Base64 tek dosya ↔ hız | Büyük görseller ayrı WebP dosyası olur, yalnız küçük ikonlar gömülü kalır. Teslim, tek zip içinde bir görsel klasörüyle yapılır (B1, teyit). |
| Atölyeyi tıklayınca yüklemek ↔ "fiyat alın" doğrudan uygulamaya insin | Ön yüz yalnız kendiliğinden kaydırarak gelen ziyaretçiye gösterilir. "Fiyat alın"a basan kişide atölye hemen açılır (B2). |
| Sabit şerit ↔ yüzen WhatsApp balonu | Telefonda şerit balonun yerine geçer (B3). |
| Ürün seçici (01, 07) ↔ sektör listesi ve form alanı zaten var | Ana sayfada yapılmaz; gerekirse atölyenin ilk adımına konur (C9). |
| Rozetleri düğmenin yanına koymak (02) ↔ rozet kalabalığı zararlı (08) | Düğme yanında rozet olmaz. Güvenceyi tek cümle taşır, belgeler kendi bölümünde kalır (E7). |

---

## Özet tablo

| No | Karar | Öncelik | Emek | Hız etkisi | Teyit |
|---|---|---|---|---|---|
| A1 | Atölye şirket alan adında, talepler kaydedilsin | Zorunlu | Orta | Yok | Evet |
| A2 | Yükleyici kapalı; ilk fotoğraf WebP/srcset, solma yok, lazy yok | Zorunlu | Az | Çok olumlu | Hayır |
| A3 | KVKK sayfası + olumlu tek gizlilik cümlesi | Zorunlu | Az | Yok | Evet |
| A4 | Geri dönüşüm, "en iyi", "her ülke", ISO 14001 sürümü, CE düzeltmesi | Zorunlu | Az | Yok | Evet |
| A5 | Açılışa duraklat düğmesi, bir tur; kontrast; aria-label | Zorunlu | Az | Hafif olumlu | Hayır |
| A6 | og:description'dan fiyat sözü çıksın; firma şeması | Zorunlu | Az | Yok | Hayır |
| B1 | Büyük base64 görseller ayrı WebP olsun | Hemen | Orta | Çok olumlu | Evet (zip) |
| B2 | Atölye tıkla-yükle; "fiyat alın"da kendiliğinden açılsın | Hemen | Az | Çok olumlu | Hayır |
| B3 | Telefonda iki düğmeli sabit alt şerit | Hemen | Az | Çok küçük | Hayır |
| B4 | WhatsApp altında gerçek yanıt saatleri | Hemen | Az | Yok | Evet |
| B5 | Form ≤5 zorunlu alan, çipler, "Sizi arayalım" | Hemen | Az | Yok | Hayır |
| B6 | "Ücretsiz numune isteyin" düğmesi | Hemen | Az | Yok | Hayır |
| B7 | `?sektor=` ile açılışta sektör önceden seçilsin | Hemen | Az | Yok | Hayır |
| B8 | Kartlarda tek fayda cümlesi (yerine geçer) | Hemen | Az | Yok | Metin onayı |
| B9 | Bugünkü sayıları GA4'te kaydet | Hemen | Az | Yok | Hayır |
| C1 | Ücretsiz değişiklik + tasarımcı kontrolü + kargo öncesi foto | Sonra | Az | Yok | Evet |
| C2 | Tasarım no ile tekrar sipariş | Sonra | Az | Yok | Evet |
| C3 | Tesis rakamı + belge kapsamı ve şehri | Sonra | Az | Yok | Evet |
| C4 | BM41 garanti/servis, yerinde gösterim | Sonra | Az | Yok | Evet |
| C5 | "En çok sipariş edilen" ilk kart | Sonra | Az | Yok | Evet |
| C6 | Kurumsal satış, e-fatura etiketi, vergi no | Sonra | Az | Yok | Evet |
| C7 | Referans paketlerine sektör·ürün etiketi | Sonra | Az | Yok | Evet |
| C8 | Tek gerçek kullanım fotoğrafı (yerine geçer) | Sonra | Orta | Nötr | Evet |
| C9 | Ürün seçici/adet tahmini yalnız atölyede | Sonra | Orta | Yok | Evet |
| C10 | Sezon/vesile satırı | Sonra | Az | Yok | Metin onayı |

---

## Sahibin teyit etmesi gerekenler

- [ ] Atölyenin canlı sürümü hazır mı, hangi adreste olacak, talepler nereye düşecek? (A1)
- [ ] KVKK metnini kim hazırlıyor? WhatsApp, GA4, reCAPTCHA ve atölye verisinin yurt dışına aktarımı için hukukçu onayı var mı? (A3)
- [ ] ISO 14001 belgesinin sürümü 2015 mi, 2026 mı? CE işareti ıslak havlu için geçerli mi? Geri dönüştürülebilirlik belgesi geldi mi? (A4, C3)
- [ ] "Tek dosya" yerine "bölüm dosyaları + görsel klasörü, tek zip" teslimi kabul mü? (B1)
- [ ] WhatsApp yanıt saatleri nedir, ölçülmüş ortalama yanıt süresi var mı? (B4)
- [ ] E-fatura ya da e-arşiv kesiliyor mu? Vergi dairesi, vergi no, MERSİS bilgileri neler? (C6)
- [ ] Fabrikanın kapalı alanı (m²) ve çalışan sayısı nedir? Baskı, kesim ve paketleme aynı tesiste mi? Belgelerin kapsamı ve tesis şehri ne? (C3)
- [ ] BM41'in garanti süresi ne, yedek parça ve servis var mı? Yerinde gösterim yapılabilir mi? (C4)
- [ ] Satış kaydına göre en çok sipariş edilen ürün hangisi? (C5)
- [ ] Siparişin fotoğrafı kargodan önce gönderilebilir mi? Onaya kadar değişiklik sınırsız mı, sınırlıysa kaç kez? Tasarımcının kontrol listesi gerçekte ne? (C1)
- [ ] Onaylanan görsellere "Tasarım no" verilebilir mi? (C2)
- [ ] Referans paketlerinde hangi ürün var, sektör ve ürün etiketi yazılabilir mi? (C7)
- [ ] Logolu havlunun masada çekilmiş gerçek bir fotoğrafı var mı? (C8)
- [ ] Oda ya da kuver başına tüketim oranları nedir? (C9)
- [ ] Numune: kutu içeriği gösterilmeyecek (kararınız korunuyor). Yalnız "en geç ertesi gün kargoda" sözünün her gün tutulabildiğini teyit edin.
- [ ] B8 ve C10'daki örnek cümleleri onaylıyor musunuz?

---

## Kaynaklar

**01 DTC e-ticaret:** [Redefine Web: Allbirds](https://redefineweb.com/blog/best-ecommerce-web-design-examples-dtc-brands-copy/) · [Change Climate: Allbirds](https://explore.changeclimate.org/brand/allbirds) · [Barrel: Brooklinen](https://www.barrelny.com/dtc-patterns-articles/comfort-is-just-a-few-clicks-away-with-brooklinens-website) · [Barrel: Parachute](https://www.barrelny.com/dtc-patterns-articles/parachute-home-guides-customers-through-their-journey-to-a-cozy-home) · [Bellroy](https://www.bellroy.com) · [Huel karşılaştırma](https://huel.com/pages/athletic-greens-comparison) · [GemPages: AG1](https://gempages.net/blogs/shopify/food-design-sales-funnel-store) · [ConvertFlow: AG1](https://www.convertflow.com/blog/ag1-funnel-teardown) · [Blackbird: Gymshark](https://www.blackbird.it.com/cases/gym-shark-case-study) · [Xgentech: Gymshark](https://xgentech.net/blogs/resources/shopify-store-design-inspirations-from-gymshark-store) · [Shopify: Graza](https://www.shopify.com/blog/graza-branding) · [Living Cozy: Our Place](https://www.livingcozy.com/reviews/always-pan) · [We Make Websites: Pangaia](https://wemakewebsites.com/shopify-plus-portfolio/pangaia) · [Webiators: Gymshark](https://webiators.com/my-portfolio/gymshark)

**02 B2B SaaS:** [Helio: monday.com](https://helio.zurb.com/case-study/monday-com-landing-page-optimization/) · [Landing Doctor: monday.com](https://landingdoctors.com/teardowns/monday-com) · [Inflection: 50 CTA](https://www.inflection.io/post/analyzing-50-top-product-led-homepage-ctas) · [Webstacks](https://www.webstacks.com/blog/saas-home-page) · [Zapier](https://zapier.com/free) · [Ramp](https://ramp.com/savings) · [ikas SSS](https://ikas.com/tr/sss) · [DesignRevision](https://designrevision.com/blog/fintech-saas-landing-pages.md)

**03 Üretici / endüstri:** [Avery Dennison](https://label.averydennison.com/) · [Henkel numune](https://next.henkel-adhesives.com/ph/en/c/data-and-telecommunications/support/request-a-sample.html) · [Stora Enso kit](https://www.storaenso.com/en/products/paperboard-materials/sample-kits) · [Ecolab otel](https://dotcom.ecolab.com/migrated-pages/about/industries-we-serve/hospitality/hotels) · [Kärcher demo](https://www.kaercher.com/za/professional/request-a-demo-contact.html) · [Festool servis](https://www.festool.com/service) · [Vestel](https://vestelinternational.com/) · [Elvan](https://elvan.com.tr/about-us) · [Orka](https://www.orkabadmobel.de/en/content/4-about-us.html) · [Kordsa](https://www.tyrepress.com/tag/salih-kahraman/) · [Amcor](https://www.amcor.com/media/news/amprima-pe-plus-how2recycle) · [Mondi](https://www.packagingeurope.com/mondi-how-to-solve-the-materials-puzzle/)

**04 Yiyecek / otel:** [Unilever Food Solutions](https://www.unileverfoodsolutions.co.uk/about-our-brands/knorr-professional/free-gravy-sample.html) · [Unox broşür](https://archipro.com.au/assets/MemberUploads/BrochureUnoxCasaEN.pdf) · [illy HORECA](https://blog.illy.com/en-gb/lp-horeca-free-trial) · [Fever-Tree](https://fever-tree.com/en_AU) · [Nucleus: Aman](https://www.nucleus.co.uk/case-studies/aman-website-design) · [Wiser: Soho House](https://wearewiser.com/work/soho-house-careers-website-case-study) · [Godiva AU](https://godiva.com.au/pages/corporate-gifting) · [ZeroCater: Sweetgreen](https://zerocater.com/blog/sweetgreen-catering-guide/) · [Aesop amenity](https://www.aesop.com/amenity-partners.html)

**05 Kişiye özel:** [StickerGiant](https://support.stickergiant.com/hc/en-us/articles/219066348-Proofing-Timeline-What-to-Expect-After-You-Place-Your-Order) · [UPrinting](https://uprinting.com/free_project_review.html) · [Minted](https://minted.com/lp/customization) · [Kings of Neon](https://www.kingsofneon.com/pages/create-your-own) · [AOOS](https://www.aoos.com/pages/custom-neon-signs) · [Promotional Product Inc](https://www.promotionalproductinc.com/chocolate-square-gift-box) · [Richart](https://www.richart.com/us/chocolate-corporate-gifts/10415-frequently-asked-questions) · [OnlineLabels](https://www.onlinelabels.com/Support/custom-printing) · [SwagUp](https://www.swagup.com/blog/7-ways-to-give-your-team-swagup-superpowers) · [Printfection](https://help.printfection.com/hc/en-us/articles/201743334) · [Çiçeksepeti yorumu (HEDİZU)](https://www.ciceksepeti.com/kisiye-ozel-isim-yazili-hediye-pastel-fincan-kiraz-desenli-meyveli-kcs28280312)

**06 Türkiye:** [Turkcell sizi arayalım](https://www.turkcell.com.tr/ev-interneti/sizi-arayalim) · [Arçelik destek](https://www.arcelik.com.tr/destek) · [Arçelik politika](https://documents.arcelik.com.tr/DW/7606610177/en-GB/468678155806673931.html) · [Şikayetvar: Madame Coco](https://www.sikayetvar.com/madame-coco/cay-tabagi) · [Trendyol: Karaca](https://www.trendyol.com/karaca) · [T24: Beymen](https://t24.com.tr/index.php/haber/beymen-yilbasi-alisverisi-icin-hazir,748620) · [Faturaport: Hepsiburada](https://www.faturaport.com/blog/e-fatura/hepsiburada-e-faturam-nasil-alinir-2026-guncel-rehber) · [eleman.net: Yemeksepeti](https://www.eleman.net/is-rehberi/isveren-rehberi/yemek-sepeti-saticisi-olmak-h15231) · [Idefix kurumsal](https://www.idefix.com/ayyildiz-kurumsal-cikolata-p-17801715)

**07 Ödüllü 2024–2026:** [Awwwards 2024](https://awwwards.com/annual-awards-2024) · [HEAVN One](https://www.awwwards.com/sites/heavn-one) · [Truekind](https://www.awwwards.com/sites/truekind-skincare) · [Delta Cafés](https://www.awwwards.com/sites/delta-cafes) · [Enerblock](https://www.awwwards.com/sites/enerblock) · [Oakâme](https://www.awwwards.com/sites/oakame) · [BRANT](https://www.cssdesignawards.com/sites/brant/48026) · [Webby 2026](https://www.webbyawards.com/press/press-releases/30th-annual-webby-awards-announce-2026-winners/)

**08 Mobil dönüşüm:** [CRE sabit CTA](https://conversion-rate-experts.com/sticky-cta-win-report/) · [Convertibles](https://convertibles.dev/blogs/case-studies/homepage-sticky-cta-case-study) · [Zipify](https://zipify.com/mobile-sticky-button-split-test-results/) · [CXL form alanları](https://cxl.com/blog/reduce-form-fields/) · [CXL form testleri](https://cxl.com/blog/ab-testing-forms/) · [Optimizely](https://optimizely.com/2013/12/08/ab-test-assumption-security-badges-increase-conversions) · [Rentokil](https://www.rentokil.com/services) · [Initial](https://www.initial.com/in/business-sectors) · [UniFirst](https://www.unifirst.com/uniform-rental-company) · [Acıbadem](https://acibademinternational.com/?p=125997) · [Chili Piper](https://www.chilipiper.com/article/speed-to-lead-statistics)

**09 Büyük ölçekli araştırmalar:** [Web Almanac 2025 Performance](https://almanac.httparchive.org/en/2025/performance) · [Web Almanac 2025 Page Weight](https://almanac.httparchive.org/en/2025/page-weight) · [Chrome: görsel önceliği](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority) · [web.dev: lazy ve LCP](https://web.dev/articles/lcp-lazy-loading) · [Think with Google](https://thinkwithgoogle.com/data/page-load-time-statistics) · [Deloitte](https://deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions) · [NN/g kaydırma](https://www.nngroup.com/articles/scrolling-and-attention/) · [NN/g B2B](https://www.nngroup.com/reports/b2b-websites-usability/) · [WebAIM karusel](https://webaim.org/techniques/carousels/) · [Yale](https://usability.yale.edu/usability-best-practices/hero-imagescarousels) · [Baymard form](https://baymard.com/blog/checkout-flow-average-form-fields) · [WebAIM Million 2025](https://webaim.org/projects/million/2025) · [Unbounce 2024](https://prnewswire.com/news-releases/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates-302239407.html) · [Gartner 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience) · [Gartner 2026](https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience)

**Önceki raporlar (yerel):** `calisma/reports/Rakip site analizi.md`, `calisma/reports/Sektör dışı en iyi örnekler.md`, `calisma/reports/En iyi 100 site analizi.md`. Ölçülen hız ve dosya rakamları (LCP 7,2 s, 741 KB gömülü görsel, atölyenin 3,34 MB'ı) webmaster denetiminden alındı.
