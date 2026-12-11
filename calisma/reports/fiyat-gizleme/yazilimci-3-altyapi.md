# Fiyatı yabancı ziyaretçiden gizlemek: altyapı tarafından bakış

Hazırlayan: bağımsız yazılımcı (WordPress, barındırma, CDN, çok dilli site)
Kapsam: Yalnızca inceleme ve öneri. Hiçbir dosya değiştirilmedi.

---

## Kısa cevap

Bugün fiyatlar atölyenin **tüm dillerde aynı olan dosyalarının içinde** duruyor. Yabancı dilde ekranda gizleniyorlar ama silinmiş değiller. Ayrıca birkaç durumda yabancı ziyaretçi, hiç uğraşmadan Türkçe ve fiyatlı atölyeye düşebiliyor.

Önerim iki adımlı: (1) atölyeyi **iki ayrı sürüm** olarak yayınlamak. Yabancı sürümün dosyalarında fiyat hiç bulunmaz. (2) Atölye zaten Cloudflare'de çalışacağı için, Cloudflare'e **"Türkiye dışından gelen, fiyatlı sürümü açamaz, yabancı sürüme gider"** kuralını eklemek. Bu iki adım ücretsiz plandaki imkânlarla yapılabilir. WordPress tarafında ülkeye göre yönlendirme eklentisi **kurulmamalı**.

---

## 1. Şu anki durum: Fiyat yabancı ziyaretçiye hangi yollarla görünebilir?

İncelediğim yer: önizlemedeki atölye (`cok-dil/`) ve 11 dilin ana sayfası.

**a) Fiyat listesi her dilde tarayıcıya iniyor.**
Atölye statik bir uygulama. `?lang=en` ile açılsa da, `?lang=tr` ile açılsa da aynı dosyalar yükleniyor. Ürün kataloğu dosyası (`product-catalog.js`) her ürünün beyaz ve renkli birim fiyatını, klişe ücretini, koli başı kargo ücretini ve KDV oranını içeriyor. Yabancı dilde bu bilgiler ekrana basılmıyor ama dosyada duruyor. Tarayıcıda "Kaynağı görüntüle" ya da geliştirici araçlarını açan biri birkaç dakikada fiyat tablosuna ulaşır. Bu kişi ortalama bir alıcı değildir ama rakip ya da meraklı bir distribütör olabilir.

**b) Adreste tek harfi değiştirmek yetiyor.**
Atölye `atolye.hijyenlab.com/?lang=en` biçiminde açılıyor. Bu adreste `en` yerine `tr` yazmak, fiyatlı Türkçe sürümü açar. Ana sayfadaki "tam ekranda açın" bağlantısı bu adresi ziyaretçiye zaten gösteriyor.

**c) Dil kodu geçersizse ya da hiç yoksa atölye Türkçe ve fiyatlı açılıyor.**
Atölye, dili şu sırayla seçiyor: adresteki `?lang` değeri, sonra tarayıcının dili, en sonda Türkçe. Bu da şu sonuçları doğuruyor:
- `?lang=zh` ya da `?lang=xx` gibi geçersiz bir kod girilirse atölye **Türkçe ve fiyatlı** açılıyor.
- Adreste `?lang` hiç yoksa ve tarayıcı dili desteklenen 11 dilden biri değilse (Çince, Japonca, Felemenkçe, Lehçe, İsveççe, Farsça vb.), atölye yine **Türkçe ve fiyatlı** açılıyor.

Yani tanımlı olmayan her durumda varsayılan "fiyat göster". Bu, korumanın tam tersi bir varsayılan.

**d) Yabancı ziyaretçi Türkçe ana sayfaya düşebiliyor.**
Türkçe ana sayfa kök adreste (hijyenlab.com). Doğrudan adres yazan, kartvizitten ya da Türkçe bir paylaşımdan gelen yabancı ziyaretçi önce Türkçe sayfayı görür. Bu sayfadaki atölye `?lang=tr` ile, yani fiyatlı açılır. "This page is also available in English" bandı ziyaretçiyi yönlendirmeye yardım eder ama zorlamaz. Band görmezden gelinirse fiyat ekrandadır.

**e) Önizleme sitesi ve kaynak kodu herkese açık.**
Önizleme GitHub Pages üzerinde yayında. GitHub Pages'in ücretsiz kullanımı genellikle deponun herkese açık olmasını gerektirir. Bu durumda fiyat tablosu hem önizleme adresinden hem de GitHub'daki kaynak koddan okunabilir. Canlıya geçtikten sonra bu kapı kapatılmazsa, diğer önlemler büyük ölçüde boşa gider.

**f) Ekran görüntüsü ve paylaşım.**
Türkiye'deki bir aracı ya da müşteri fiyatlı ekranın görüntüsünü yurt dışına gönderebilir. Hiçbir teknik önlem bunu engelleyemez. Bunu kabul edilen bir risk olarak görmek gerekir.

---

## 2. Seçenekler (en fazla 3)

### Seçenek A: Atölyeyi iki ayrı sürüm olarak yayınlamak

**Ne yapılır**
- Atölye ekibi, yayın sırasında iki ayrı paket üretir:
  - **Türkçe sürüm:** fiyatlı. Örnek adres: `atolye.hijyenlab.com/tr/`
  - **Yabancı sürüm:** 10 dil. Örnek adres: `atolye.hijyenlab.com/` ya da `/intl/`. Bu paketin dosyalarında TL fiyat, klişe, kargo ve KDV rakamı **hiç yer almaz**. Fiyat kodu "teklif isteyin" çıktısıyla değiştirilir.
- Yabancı sürümde dil kodu geçersizse ya da yoksa İngilizce açılır. Hiçbir durumda Türkçeye ve fiyata düşülmez.
- Türkçe sürümde Türkçe dışında bir dil kodu gelirse ziyaretçi yabancı sürüme gönderilir.
- WordPress'te yalnızca iframe adresi değişir: Türkçe ana sayfa `/tr/`, diğer 10 dil yabancı sürüm. Webmaster talimatındaki "data-src ve tam ekran bağlantısı" adımıyla aynı iş.
- GitHub'daki önizleme ve kaynak depo kapatılır ya da gizli yapılır. Önizlemede fiyatlı dosya bırakılmaz.

**Ne kadar korur**
- Yabancı sürüm için: **teknik olarak imkânsız.** Dosyada olmayan fiyat görülemez.
- Türkçe sürüm için: **meraklı bulur.** Adres hâlâ herkese açık. Adresi bilen ya da Türkçe ana sayfaya giren yabancı ziyaretçi fiyatı görür.
- Sıradan yabancı müşteri için: **kolay görünmez.** Yalnızca adresi elle değiştirip Türkçe sürümü açan biri fiyatı görebilir.

**Müşteri deneyimi:** Değişmez. Herkes kendi dilinde, bugünkü gibi açar.
**İş yükü:** Atölye ekibi için orta düzeyde. Derleme adımı ikiye ayrılır ve testler iki paket için çalıştırılır. Webmaster için küçük: 11 sayfada iframe adresi değişir, toplam 15 dakika kadar.
**Maliyet:** Ek ücret yok.

### Seçenek B: A'ya ek olarak Cloudflare'de ülke kuralı

Webmaster talimatına göre atölye zaten şirketin kendi Cloudflare hesabında çalışacak ve hijyenlab.com alan adı Cloudflare'e taşınacak. Bu nedenle bu adım için yeni bir hizmet gerekmiyor.

**Ne yapılır (webmaster, Cloudflare panelinde)**
- **Kural 1 (yönlendirme):** "Atölye Türkçe sürümü (`atolye.hijyenlab.com/tr/*`) isteniyor **ve** ziyaretçinin ülkesi Türkiye değil" ise, ziyaretçi yabancı sürüme yönlendirilir. Dil tarayıcıdan seçilir, yoksa İngilizce açılır. Kuralın yeri: Rules, sonra Redirect Rules. Kullanılacak alan "Country", operatör "does not equal", değer "TR".
- Yönlendirme **302 (geçici)** olmalı, 301 değil. 301'i tarayıcılar ve arama motorları kalıcı olarak hatırlar.
- Önbellek: Cloudflare yönlendirme kurallarını önbellekten önce çalıştırır. Bu yüzden önbellekle çakışma olmaz. Yine de aynı adresin ülkeye göre farklı içerik vermesi gibi bir kurgu **kurulmamalı**. Bunun yerine ülkeye göre farklı adrese gönderilmeli. Böylece önbellek hiçbir zaman yanlış sürümü yanlış kişiye sunmaz.
- İsteğe bağlı: Türkçe sürümün dosyalarına `noindex` başlığı eklenir. Böylece arama sonuçlarında fiyatlı atölye adresi çıkmaz. Atölyenin arama motorunda tek başına görünmesine zaten gerek yok.

**Ne kadar korur**
- Yurt dışındaki sıradan ziyaretçi için: **kolay görünmez, adres değiştirmek de işe yaramaz.**
- VPN kullanan ya da Türkiye'deki bir tanıdığından ekran görüntüsü isteyen için: **meraklı bulur.** Ülke bilgisi IP adresinden gelir ve VPN ile Türkiye IP'si almak birkaç dakika sürer.
- A olmadan tek başına uygulanırsa zayıf kalır. Türkçe ana sayfadan gelen yabancı ziyaretçiyi yönlendirse bile, fiyat dosyası her yerde aynı olduğu için sızıntı devam eder. B'nin değeri A ile birlikte uygulandığında ortaya çıkar.

**Müşteri deneyimi:** Yabancı ziyaretçi Türkçe ana sayfaya girerse atölye kutusu Türkçe ve fiyatlı açılmaz, onun dilinde (ya da İngilizce) ve fiyatsız açılır. Bu sonuç zaten isteniyordu. Yurt dışındaki Türk müşteri için dikkat edilmesi gerekenler 4. bölümde.
**İş yükü:** Atölye ekibi için yok, adres yapısı A'da kurulmuş olur. Webmaster için 20-30 dakika: kuralı yazmak ve bir VPN ile denemek.
**Maliyet:** Cloudflare ücretsiz planında ülke alanı ve yönlendirme kuralları var. Ek ücret yok.

### Seçenek C: Fiyatı tarayıcıya hiç göndermemek (hesabı sunucuda yapmak)

**Ne yapılır:** Fiyat tablosu atölye dosyalarından tamamen çıkarılır ve bir Cloudflare Worker'a (küçük sunucu kodu) taşınır. Atölye "şu ürün, şu adet, şu renk" bilgisini gönderir, Worker yalnızca sonuç rakamını döner. Worker bu cevabı yalnızca Türkiye IP'sinden gelen isteklere verir. Diğer isteklere "teklif isteyin" cevabı döner. İstenirse çok sık sorgu yapanlar da sınırlanabilir; bu, tüm tabloyu tek tek sorgulayıp çıkarmayı zorlaştırır.

**Ne kadar korur:** En güçlüsü budur. Fiyat tablosu hiçbir dosyada bulunmaz, yalnızca tek tek hesaplanmış sonuçlar görülür. Yine de VPN kullanan biri tek tek teklif alabilir. Bu yüzden tam olarak "teknik olarak imkânsız" denemez. Doğru ifade **"çok zahmetli"** olur.

**Müşteri deneyimi:** Hesaplama birkaç yüz milisaniye gecikebilir. İnternet bağlantısı kötüyse fiyat geç gelir ya da hiç gelmez.
**İş yükü:** Atölye ekibi için yüksek. Fiyat hesabı, testler ve "çevrimdışı" durumlar yeniden kurgulanır. Atölye bugün tamamen statik çalışıyor; bu seçenek onu sunucuya bağımlı yapar. Webmaster için düşük; Worker yayını atölye ekibinin işidir.
**Maliyet:** Ücretsiz Workers kotası bu trafik için büyük olasılıkla yeterlidir. Asıl maliyet geliştirme süresidir.

### Özet tablo

| | A: İki sürüm | A + B: Cloudflare ülke kuralı | C: Sunucuda hesap |
|---|---|---|---|
| Yabancı sürümde fiyat dosyası | Yok | Yok | Hiçbir yerde yok |
| Adresi değiştiren yabancı | Görür | Görmez | Görmez |
| VPN kullanan | Görür | Görür | Tek tek sorgularsa görür |
| Atölye ekibi iş yükü | Orta | Orta | Yüksek |
| Webmaster iş yükü | 15 dk | 45 dk | Az |
| Ek ücret | Yok | Yok | Yok (geliştirme süresi var) |

---

## 3. Tek tavsiyem: A + B

**A'yı mutlaka, B'yi hemen ardından uygulayın. C'yi şimdilik yapmayın.**

Gerekçeler:
1. **Asıl sızıntı fiyatın dosyada durması.** "Fiyatı ekranda gizle" yaklaşımı göz yanıltır, koruma sağlamaz. A bu sorunu kaynağında çözer: yabancı sürümde fiyat yoktur, gizlenecek bir şey de kalmaz.
2. **Varsayılan güvenli olmalı.** Bugün belirsiz durumlarda (geçersiz dil kodu, desteklenmeyen tarayıcı dili) atölye fiyatlı açılıyor. A ile belirsiz durumlarda fiyatsız sürüm açılır. Fiyatı görmesi gereken Türk müşteri zaten Türkçe sayfadan gelir.
3. **Cloudflare zaten kurulacak.** B için yeni bir hizmet, eklenti ya da ücret gerekmiyor. Panelde birkaç satırlık bir kural yeterli. Kural önbellekten önce çalıştığı için önbellek sorunu yaratmaz.
4. **C, kazanılan korumaya göre pahalı.** VPN kullanan kararlı biri C'yi de aşabilir. Fiyatın Türkiye'deki aracılardan zaten yayılabileceği düşünülürse, statik ve hızlı bir atölyeyi sunucuya bağımlı yapmaya şimdilik değmez. Gelecekte fiyat sızıntısı somut bir zarara yol açarsa yeniden değerlendirilebilir.
5. **WordPress'e dokunmak gerekmiyor.** Ülkeye göre yönlendirme WordPress yerine CDN katmanında yapılır. Böylece sayfa önbelleği, WPML ve Yoast ayarları etkilenmez.

**Neyi yapmayın:** WordPress'e "GeoIP yönlendirme" eklentisi kurup hijyenlab.com sayfalarını ülkeye göre başka dile göndermeyin. Bunun gerekçeleri 4. bölümde.

---

## 4. Dikkat edilmesi gerekenler

**Yurt dışındaki Türk müşteri (ör. Almanya'daki Türk restoranı)**
B kuralı bu müşteriyi de fiyatsız sürüme gönderir. Bu bir iş kararıdır: yurt dışına giden mal yurt dışı fiyatıyla satılıyorsa, sonuç zaten istenen davranıştır. Böyle bir müşteri teklif isteyerek WhatsApp ya da form üzerinden ulaşır. Türkiye'deki adrese teslim alıp TL fiyat görmesi gereken bir istisna varsa, ona fiyat telefonda ya da yazılı teklifle verilir. Siteye "kapıyı açan" gizli bir bağlantı eklenmemeli; böyle bir bağlantı er geç başkalarının eline geçer.

**Türkiye'deki yabancı (ör. Antalya'daki Rus ya da Alman işletmesi)**
Bu müşteri Türkiye IP'siyle gelir ve Rusça ya da Almanca sayfayı açar. A sayesinde fiyatsız sürüm açılır, yani Türkçe sayfaya geçmedikçe fiyat görmez. Türkçe sayfaya geçerse fiyatı görür; B kuralı onu engellemez, çünkü IP'si Türkiye'dir. Bu kabul edilebilir bir durum: Türkiye'de teslim alan bir işletmeye Türkiye fiyatı vermek mantıklıdır. Bunun istenmediği durumlarda yapılacak şey yine teklif aşamasında fiyatı belirlemektir; teknik bir çözüm yoktur.

**VPN ve vekil sunucular (proxy)**
Ülke kuralı IP adresine bakar. VPN ile Türkiye IP'si almak kolaydır. B kuralı sıradan ziyaretçiye karşı korur, kararlı birine karşı korumaz. Bunu bilerek kurun ve "artık kimse göremez" diye düşünmeyin. Bazı şirket ağları ve mobil operatörler de yanlış ülke bilgisi verebilir. Cloudflare'in ülke tespiti büyük ölçüde doğrudur ama kusursuz değildir. Bu nedenle yanlış yönlendirilen kişi en kötü durumda fiyatsız sürümü görür ve teklif ister. Hiçbir durumda boş sayfa ya da hata görmemelidir: kuralda **engelleme** değil **yönlendirme** kullanın.

**Arama motorları (SEO)**
- **WordPress sayfalarını ülkeye göre otomatik yönlendirmeyin.** Google sitenin büyük kısmını ABD'den tarar. Ülkeye göre zorunlu yönlendirme olursa Türkçe sayfalar Google'a hiç görünmeyebilir ya da yanlış dilde dizine girebilir. hreflang ve WPML dil bağlantıları zaten doğru dili doğru kişiye gösteriyor. Dil önerisi bandı da bir öneri olarak kalmalı, zorlamaya dönüşmemeli.
- B kuralı yalnızca **atölye alt alan adında** ve yalnızca **Türkçe atölye adresinde** çalışmalı. Ana site (hijyenlab.com) bu kuraldan etkilenmemeli.
- Atölyenin iki sürümüne de `noindex` eklenebilir; atölyenin arama sonuçlarında tek başına çıkmasına gerek yok. Arama trafiği ürün sayfalarına gelmeli.
- Yönlendirmeler 302 olmalı. Ayrıca bilinen arama motoru botları kuraldan muaf tutulmamalı, aksi hâlde kural delinir. Atölye `noindex` olduğu için botların atölyeyi görmesine zaten gerek yoktur.

**Önbellek**
- Cloudflare: Ülkeye göre farklı **adrese** göndermek güvenlidir. Aynı adresten ülkeye göre farklı **içerik** sunmak ise önbellekte karışıklığa yol açar; bir ülkedeki ziyaretçiye ait sürüm başka ülkeden gelen ziyaretçiye gösterilebilir. Kural kurulduktan sonra Cloudflare'de "Purge Everything" (önbelleği tamamen temizle) yapılmalı.
- WordPress (WP Rocket, LiteSpeed vb.): WordPress'e GeoIP mantığı eklenirse sayfa önbelleği ya devre dışı bırakılır ya da yanlış sürümü saklar. Bu da önerimizin WordPress'e dokunmamasının bir nedenidir. WordPress'te yalnızca iframe adresi değişir, değişiklikten sonra önbellek temizlenir.
- Tarayıcı önbelleği: Eski, fiyatlı dosyalar ziyaretçilerin tarayıcısında bir süre kalabilir. Atölye dosyaları sürüm numarasıyla (`?v=...`) yüklendiği için yeni yayın bu sorunu kendiliğinden çözer.

**Webmaster için yapılacaklar sırası**
1. Atölye ekibinden iki sürümün yayına alındığını ve adreslerini teyit edin.
2. WordPress'te Türkçe ana sayfanın iframe adresini Türkçe sürüme, diğer 10 dilinkini yabancı sürüme ayarlayın. "Tam ekranda açın" bağlantısını da aynı şekilde güncelleyin. Ardından önbelleği temizleyin.
3. Cloudflare'de Türkçe atölye adresi için "Ülke Türkiye değilse yabancı sürüme 302 ile yönlendir" kuralını ekleyin. Ardından Purge Everything yapın.
4. Deneme: Türkiye'den `atolye.../tr/` açın, fiyat görünmeli. Yurt dışı VPN ile aynı adresi açın, fiyatsız sürüme gitmeli. `?lang=zh` ile yabancı sürümü açın, İngilizce ve fiyatsız gelmeli. Yabancı sürümde kaynağı görüntüleyin ve "TL" ya da "Kurus" geçmediğini kontrol edin.
5. Önizleme sitesini (github.io) ve herkese açık kaynak depoyu canlıya geçişten sonra kapatın ya da gizli yapın.

**Kabul edilmesi gereken sınır**
Türkiye'de fiyatı gören herkes bu bilgiyi yurt dışına iletebilir. Teknik önlemler fiyatın "kolayca ve kendiliğinden" görülmesini engeller, fiyatın gizli kalmasını garanti etmez. Yurt dışı fiyat farkı esas olarak teklif aşamasında yönetilir: nakliye, gümrük belgeleri, palet ve ödeme koşulları gerekçesiyle. Sitenin görevi, bu konuşmaya yabancı müşteriyi fiyatsız olarak getirmektir.
