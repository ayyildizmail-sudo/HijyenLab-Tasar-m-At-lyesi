# 7 · Sosyal medya, paylaşım ve kampanya hazırlığı (10 firma toplantısı)

Tarih: 12.12.2026 · Bakış: "yarın canlıya çıkıyor"
İncelenen: teslim paketi (`calisma/teslim/`), kurulum eklentisi `hijyenlab-kurulum.zip` (içindeki `sayfalar.json`, 319 sayfa kaydı ve paylaşım görselleri), başlık kodu (`hijyenlab-baslik-kodu.html`), ana sayfa / ürün / blog HTML'leri, yerel önizleme (390 px telefon ve 1440 px masaüstü, Playwright).
Ekran görüntüleri ve görsel paftaları: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-sosyal/`
İşaretler: **[doğrulandı]** kendim gördüm/ölçtüm · **[şüphe]** tahmin, canlıda denenmeli.
Önceki incelemelerdeki "Open Graph etiketi yok" bulgusu yalnız önizlemeye aitti; canlıda eklenti Yoast'a başlık, açıklama ve paylaşım görselini yazıyor **[doğrulandı, kodda]**. Burada tekrar edilmedi.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **Blog yazılarının paylaşım görselleri sosyal medyaya uygun değil.** 231 blog sayfasının 209'unda paylaşım görseli, yazının ilk WebP görseli. Boyutlar 1200×630 değil: 924×241 (şerit gibi ince), 400×400, 331×420 (dikey), 766×436 gibi. LinkedIn ve Facebook bunları küçük kare ya da kırpılmış gösterir; ikisinde saydam arka plan var. Bir görselde Türkçe "Islak havlu" yazısı 11 dilin hepsinde çıkıyor. [doğrulandı]
2. **Telefonda Instagram ve X bağlantısı hiç görünmüyor.** Ana sayfada iki yerde (iletişim ve alt bilgi) var ama 390 px genişlikte ikisi de CSS ile gizli. Ürün ve blog sayfalarında sosyal bağlantı hiç yok. Ziyaretçilerin çoğu telefondan geleceği için sosyal hesaba geçiş fiilen sıfır. [doğrulandı]
3. **Reklam kampanyası için ölçüm yarım.** GA4 olayları (hl_whatsapp, hl_form, hl_numune, atölye olayları) iyi kurulmuş, ama Meta Pixel ve LinkedIn Insight Tag yok. Asıl talep kanalı WhatsApp olduğu hâlde WhatsApp mesajına kampanya kaynağı yazılmıyor. "Reddet" diyen ziyaretçide Google etiketi hiç yüklenmiyor; reklam raporu gerçek talebin altında kalacak. [doğrulandı]
4. **LinkedIn ve Facebook sayfası yok, sosyal kanıt yalnız logo duvarı.** B2B otel/restoran alıcısı için en önemli kanal LinkedIn, ama hesap "açılınca eklenecek" durumda. Sitede müşteri yorumu, kısa vaka hikâyesi ya da video yok. Tek video ısıtıcı sayfasında (sessiz, 650 KB). Referans duvarı güçlü (Hilton, Marriott, Sheraton, Swissôtel, İBB, Akbank…), ama tek başına hikâye anlatmıyor. [doğrulandı]
5. **Paylaşım kartlarında iki metin sorunu var.**
   - Ana sayfa kartlarında cümle ortasında "ve Oshibori", "& Oshibori", "и Oshibori" büyük harfle yazılmış (tr, en, fr, es, it, ro, ru, el, bg). Kurala göre küçük harf olmalı; Almanca ve Arapça kartlar doğru.
   - Isıtıcı ve sıcak/soğuk servis kartlarında da "Ücretsiz numune · 2 saatte tasarım" etiketleri var. 360 $'lık bir cihaz için numune ve logo tasarımı vaadi yanlış beklenti yaratır.
   [doğrulandı, 11 dil]

---

## 2. Ortak görüşler (10 uzmanın çoğu katıldı)

### 2.1 Blog paylaşım görselleri: 1200×630 JPG kartlara geçilsin
- **Nerede:** `sayfalar.json` içinde `tur: yazi` (231 sayfa); eklenti bunları `_yoast_wpseo_opengraph-image` ve `twitter-image` alanlarına yazıyor.
- **Sorun:**
  - 22 sayfada 1200×630 JPG var; bunlar yalnız "logo dosyası" ve "kolonyalı mendil" yazıları. Kalan 209 sayfada çeşitli boylarda WebP var. [doğrulandı]
  - `logolu-rulo-islak-havlu-beyaz-renkli.webp` 924×241: 1,91:1 kutuya sığdırılınca üstte ve altta büyük boşluk kalır ya da paket kesilir.
  - `islak-havlu-kokusu-flambeau.webp` 400×400: LinkedIn'de küçük kare görünür. Ayrıca bu bir çiçek fotoğrafı; ürünle bağı yok.
  - `blog-soguk-havlu-buzdolabi.webp` 331×420: dikey görsel, kırpılır.
  - `sicak-havlu-rulo-islak-havlu.webp` ve `islak-havlu-kokusu-flambeau.webp` saydam (RGBA); 44 sayfada kullanılıyor. Bazı uygulamalar saydam alanı siyah gösterir. [şüphe]
  - `rulo-islak-havlu-paketi-olcek.webp` üzerinde Türkçe "Islak havlu" yazısı var ve 11 dilin "ölçüler" yazısında aynı görsel kullanılıyor. [doğrulandı]
  - LinkedIn'in WebP önizlemesi tutarsız. [şüphe; Post Inspector ile denenmeli]
- **Öneri:** Ürün kartlarıyla aynı şablonla, 21 yazı × 11 dil için 1200×630 JPG kart üretin: başlık, logo ve bir ürün fotoğrafı. En azından ilk 21 TR ve 21 EN kart yayın günü hazır olsun.
- **Öncelik:** TR ve EN için yayın öncesi şart; diğer diller yayından sonraki 30 gün.
- **Tahmini iş:** orta (şablon var, toplu üretilir).

### 2.2 Ana sayfa ve ürün kartlarındaki metin düzeltmeleri
- **Nerede:** `teslim/paylasim/hijyenlab-paylasim-1200x630-*.jpg`, TR/EN ana kartlar, `paylasim-isitici-*.jpg`, `paylasim-sicak-soguk-*.jpg`.
- **Sorun:**
  - Ana kartta "ve Oshibori" büyük O ile yazılmış (de ve ar hariç 9 dil).
  - Isıtıcı ve sıcak/soğuk servis kartlarında "Ücretsiz numune / 2 saatte tasarım" etiketi var.
  - Kartın sol yarısında yazı, sağ yarısında fotoğraf var. WhatsApp bazı durumlarda kare küçük resim gösterir; ortadan kırpınca yazı kesilir. [şüphe]
- **Öneri:**
  - Ana kartlarda "oshibori" küçük harfle yazılsın.
  - Isıtıcı kartında "70–80°C · BM41", sıcak/soğuk servis kartında "Isıtıcı + havlu birlikte %10 indirim" gibi doğru etiketler kullanılsın.
  - Logo ve ürün adı kartın ortadaki 630×630 alanında da okunur olsun.
- **Öncelik:** yayın öncesi şart (yanlış vaat ve yazım kuralı).
- **Tahmini iş:** küçük.

### 2.3 Sosyal hesap bağlantıları telefonda görünsün
- **Nerede:** ana sayfa `.hl-il .hl-sosyal` ve alt bilgi `.hl-alt-k` (tel: içeren sütun). 390 px'de `display:none`. Ürün sayfaları (66) ve blog (242) sayfalarında sosyal bağlantı yok.
- **Sorun:** Telefondaki ziyaretçi Instagram'ı bulamıyor. Reklamdan gelen kişi "bu firma gerçek mi" diye Instagram'a bakmak istediğinde yol yok.
- **Öneri:**
  - Alt bilgide telefon sütunu gizlense bile sosyal ikonlar ayrı bir satırda kalsın.
  - Ürün ve blog sayfalarının altındaki iletişim şeridine küçük bir "Instagram'da üretimden kareler" bağlantısı eklensin.
- **Öncelik:** yayın öncesi şart.
- **Tahmini iş:** küçük.

### 2.4 Kampanya ölçümü: piksel, kaynak etiketi, WhatsApp
- **Nerede:** `hijyenlab-baslik-kodu.html` ve sayfalardaki ölçüm kodu.
- **Durum [doğrulandı]:**
  - GA4 (G-YTYTTW115Q) yalnız "Kabul et" sonrası yükleniyor.
  - Kodda ad_storage, ad_user_data ve ad_personalization alanları hazır; `url_passthrough` açık.
  - Olaylar şunlar: hl_whatsapp, hl_telefon, hl_eposta, hl_form, hl_numune, hl_tekrar_siparis, hl_yazili_teklif, hl_baskisiz ve hl_dil_secimi. Olaylar bölüm adını ve dili de taşıyor.
  - Atölye olayları şunlar: hl_atolye_logo, hl_atolye_urun, hl_atolye_teklif, hl_atolye_talep ve hl_atolye_paylas.
  - Ürün sayfalarında WhatsApp mesajı ürün adını, blogda yazı başlığını içeriyor.
- **Sorun:**
  - Meta Pixel ve LinkedIn Insight Tag yok. Meta ve LinkedIn reklamı "dönüşüm" hedefiyle çalışamaz, yeniden hedefleme kitlesi oluşmaz.
  - UTM bilgisi ziyaret boyunca saklanmıyor ve WhatsApp mesajına girmiyor. Talebin çoğu WhatsApp'tan gelecek; satış ekibi hangi reklamdan geldiğini bilemez.
  - "Reddet" diyenler için hiç ölçüm yok. Raporlar düşük görünecek; bunu bilerek bütçe kararı verilmeli.
- **Öneri:**
  - Pikselleri mevcut GTM üzerinden, mevcut çerez şeridindeki reklam seçimine bağlı yükleyin. Kod tarafı hazır.
  - hl_whatsapp, hl_form, hl_numune ve hl_atolye_talep olaylarını Meta'ya "Lead", LinkedIn'e "Conversion" olarak eşleyin.
  - Kampanya linkine `utm_campaign` ekleyin. Sayfa bu değeri WhatsApp hazır mesajının sonuna kısa bir kod olarak eklesin (örnek: "(ref: ig-oshibori-12)"). Satış ekibi talebi bu kodla eşleştirir.
- **Öncelik:** Piksel ve WhatsApp kodu ilk reklamdan önce şart (yayından sonraki 30 gün içinde, reklam başlamadan).
- **Tahmini iş:** orta.

### 2.5 Reklam açılış sayfaları hazır, sektör parametresi kullanılmalı
- **Nerede:** 11 dilde ana sayfa açılışı, 6 ürün × 11 dil = 66 ürün sayfası.
- **Durum [doğrulandı]:**
  - `?sektor=otel|restoran|kafe|kurum|sirket` parametresi bütün ana sayfalarda çalışıyor. EN sayfada `?sektor=restoran` ile açılış "For cafés and restaurants" görseline geçti.
  - `?urun=` ile atölye seçili ürünle açılıyor.
  - Her ürün sayfasının kendi paylaşım kartı var: 66 tane, hepsi 1200×630 JPG ve 25–75 KB.
- **Sorun:** Ürün sayfalarında sektör parametresi yok. Atölye yabancı dilde fiyatsız ve teklif odaklı; Meta reklamı "fiyat öğren" diye vaat ederse hayal kırıklığı olur.
- **Öneri:**
  - Otel ve restoran reklamları ana sayfaya `?sektor=` ile gitsin. Ürün odaklı reklamlar (oshibori, ısıtıcı) ürün sayfasına gitsin.
  - Yabancı dil reklam metinlerinde fiyat değil "ücretsiz numune / 2 saatte tasarım / 1 palet" dili kullanılsın.
- **Öncelik:** kampanya başlarken.
- **Tahmini iş:** küçük.

### 2.6 Yayın günü önbellek temizliği (Facebook, LinkedIn, WhatsApp)
- **Sorun:** Eski site "KISA BİR SÜRE İÇİN KARGO ÜCRETSİZ!" açıklamasıyla paylaşılmış olabilir. Facebook, LinkedIn ve WhatsApp eski kartı günlerce önbellekte tutar. Eklentinin kontrol adımı başlık ve canonical'a bakıyor ama paylaşım görseline bakmıyor. [doğrulandı, kodda]
- **Öneri:**
  - Yayın günü 11 ana sayfayı ve 6 TR ürün sayfasını Facebook Sharing Debugger'da "Yeniden kazı" ile, LinkedIn Post Inspector'da ve bir WhatsApp sohbetinde deneyin.
  - The7 temasının kendi Open Graph çıktısı açıksa kapatın; iki ayrı og:image olmasın. [şüphe]
- **Öncelik:** yayın günü.
- **Tahmini iş:** küçük.

### 2.7 Sosyal kanıt eksik: kısa vaka, yorum, video
- **Nerede:** ana sayfa `#referanslar` (yalnız logo kayan şeridi), ürün sayfaları.
- **Sorun:**
  - Ziyaretçi "Hilton için ne ürettiniz, nasıl gitti?" sorusunun cevabını bulamıyor.
  - Hiçbir dilde müşteri sözü, sayı ("X otelde, yılda Y adet") ya da video yok.
  - Ana sayfa açılışındaki slayt durdurma düğmesi video oynatma düğmesine benziyor; ziyaretçi video bekleyip bulamıyor (telefonda görüldü).
- **Öneri:**
  - 3 kısa vaka hazırlayın: bir otel, bir restoran, bir kurum. Her biri 3 cümle ve 2 fotoğraf olsun. Ürün sayfalarında ve LinkedIn'de kullanılsın.
  - 2–3 müşteriden kısa alıntı alın.
  - Üretim ve ısıtıcı için 15–30 sn'lik dikey videolar çekin.
- **Öncelik:** yayından sonraki 30 gün.
- **Tahmini iş:** orta (çekim ve izin süreci müşteriye bağlı).

---

## 3. Farklı düşünenler

- **Nebula Web Engineering ve Kod Atölyesi:** "Blog kartları yayını durdurmamalı." Etiketler doğru çalışıyor, görsel yalnız küçük çıkıyor. Önce TR ve EN ana sayfa ile 66 ürün sayfası paylaşılacak; blog kartları ilk hafta üretilebilir. **Kuzey Dijital ve Mavi Kare** buna karşı çıkıyor: ilk 30 gün içerik takvimi blog yazılarıyla dönecek, ilk paylaşımda kart kötü görünürse ilk izlenim kaybolur. Toplantı, ilk hafta paylaşılacak TR ve EN yazıları (oshibori nedir, sıcak havlu servisi, ölçüler) için kartın yayın öncesi hazır olması şartında uzlaştı.
- **Pera Social:** Meta Pixel olmadan reklam bütçesi açılmasın. **Sentinel QA:** önce 2 hafta organik paylaşım ve GA4 verisi toplansın, piksel sonra eklensin, çünkü olay altyapısı zaten var. Ortak nokta: reklam parası pikselden önce harcanmasın.
- **Atlas Creative Network:** Yurt dışı için asıl kanal LinkedIn ve sektör fuarları; Instagram ikincil. **Lighthouse Social** ise Türk otel ve restoran sahiplerinin satın alma kararında Instagram'a ve WhatsApp yönlendirmesine baktığını söylüyor. Sonuç: TR için Instagram + WhatsApp, yurt dışı için LinkedIn.
- **Orbit UX Lab:** Sayfalara "paylaş" düğmesi eklemeye gerek yok, B2B ziyaretçi linki kopyalar. **Kuzey Dijital** blog ve Pantone bölümü için yalnız "WhatsApp'ta paylaş" düğmesi istiyor, çünkü satın almacı yazıyı patronuna WhatsApp'tan gönderir. Az önemli; ileride.
- **Polyglot:** X hesabı (`twitter_site: hijyenlab`) gerçekten aktif değilse kodda ve sayfada görünmesin. Ölü hesap güven kaybettirir. [şüphe: hesabın etkinliği doğrulanmadı] Diğerleri X'i önemsiz buluyor.

---

## 4. Firma firma kısa notlar

**1. Kuzey Dijital (marka hikâyesi)**
- Pantone 2027 Aqua Splash en güçlü sosyal kanca, ama yalnız ana sayfada bir bölüm (`#pantone`). Kendi adresi ve kartı yok; paylaşan kişi genel ana sayfa kartını görür. Ayrı bir kısa sayfa ya da blog yazısı ve "Aqua Splash paket" kartı önerilir. [doğrulandı]
- "Kendi tesisimizde üretim" cümlesi kartta var; üretim görüntüsü sitede yok.

**2. Pera Social (performans)**
- GA4'te hl_form, hl_numune, hl_whatsapp, hl_telefon, hl_eposta, hl_atolye, hl_yazili_teklif ve hl_atolye_talep "önemli etkinlik" yapılacak (talimat 4.4). Google Ads ve Meta dönüşümü bunlardan beslenmeli. [doğrulandı]
- Olaylarda `metin` alanı düğme yazısının ilk 60 karakterini taşıyor. Reklam varyasyonu karşılaştırması için yeterli.

**3. Atlas Creative Network (uluslararası B2B)**
- 10 yabancı dilin her birinin kendi ana kartı var ve kart dili sayfa diliyle eşleşiyor. Arapça kart sağdan sola düzgün. [doğrulandı]
- LinkedIn şirket sayfası açılmadan yurt dışı kampanyası başlamamalı. Açıldığında `sameAs` ve alt bilgiye eklenecek (talimatta yazılı).

**4. Mavi Kare Medya (içerik, video)**
- Sitedeki tek video: ısıtıcı sepet videosu (MP4, ~650 KB, sessiz döngü). Reels için dikey 9:16 sürümü yok.
- 66 ürün kartı temiz, ancak ürünler beyaz paket mockup'ı. Gerçek masa ya da otel ortamında fotoğraf (havlu tepside, oshibori servis anı) sosyalde daha iyi çalışır.
- IFRA yazısının görseli bir çiçek, "restoran" yazısının görseli eski bir saray yemek salonu; marka dünyasına uymuyor. [doğrulandı]

**5. Lighthouse Social Group (güven, topluluk)**
- Referans duvarı güçlü, ama kamu kurumu logoları (Valilik, İBB) yabancı ziyaretçiye bir şey anlatmıyor. Yabancı dillerde otel zinciri logoları öne alınabilir.
- Google İşletme Profili yorumları sitede yok. Profil açılınca 5–10 gerçek yorum toplanmalı.

**6. Kod Atölyesi Yazılım (WordPress)**
- Eklenti, Yoast yoksa bile og:title/description/image ve `twitter:card=summary_large_image` basıyor. Yedek yol iyi düşünülmüş. [doğrulandı, kodda]
- Yoast "Diğer profiller"e yalnız Instagram ekleniyor; X `twitter_site` olarak yazılıyor. Eklentinin sonuç satırı "Instagram ve X hesabı eklendi" diyor; doğru ama LinkedIn ve Facebook alanı boş kalacak.

**7. Nebula Web Engineering (performans)**
- Paylaşım görselleri hafif: ana kartlar 82–106 KB, ürün kartları 26–75 KB, hepsi 300 KB altında. WhatsApp büyük önizleme için uygun. [doğrulandı]
- Saydam WebP'ler JPG'ye çevrilirse hem boyut hem uyumluluk sorunu biter.

**8. Orbit UX Lab (dönüşüm)**
- `?sektor=` parametresi reklam için hazır bir A/B aracı: aynı reklam setinde otel ve restoran açılışı karşılaştırılabilir. [doğrulandı]
- Telefonda ilk ekranda çerez kutusu açılış düğmelerinin bir kısmını örtüyor (önceki incelemede vardı). Reklam trafiğinin ilk saniyesini etkiler; tekrar değil, kampanya bağlamında hatırlatma.

**9. Polyglot Web Solutions (çok dil)**
- Ürün kartları her dilde kendi ürün adıyla çıkıyor (ör. de "Heißtuchwärmer BM41", el "Διπλωμένες υγρές πετσέτες"). [doğrulandı]
- Blog: 2 TR görselin (ölçek ve paket) yabancı dillerde yerelleştirilmiş sürümü var, ama "ölçüler" yazısının paylaşım görseli Türkçe kalmış.

**10. Sentinel QA & Launch (ölçüm)**
- Eklentinin kontrol adımı og:image'ı denetlemiyor. Yayın günü 17 adres elle denenmeli (2.6).
- Meta veya LinkedIn etiketi eklenince GA4 ile aynı olay adları kullanılsın; raporlar karışmasın.

---

## 5. İlk 30 gün lansman planı (öneri)

**Hafta 0 (yayın günü):**
- Kart önbelleklerini temizleyin (2.6).
- Instagram biyografisine tek link koyun: `hijyenlab.com/?sektor=otel&utm_source=instagram&utm_medium=bio`.
- WhatsApp Business katalog ve otomatik karşılama mesajı, sitedeki 6 ürünle aynı sırada olsun.
- LinkedIn şirket sayfasını açın.

**Hafta 1 · "Yeni site, yeni atölye":**
- 3 Instagram paylaşımı: atölyede logo yükle → 2 saatte tasarım ekran kaydı, referans duvarı karuseli, ücretsiz numune.
- 1 LinkedIn duyurusu (TR + EN).
- Reklam yok, organik veri toplansın.

**Hafta 2 · "Pantone 2027 Aqua Splash":**
- Aqua Splash paket görseli, renk karuseli (2021–2027) ve "logonuz yılın renginde" reels'i.
- Yurt dışı için EN ve DE LinkedIn paylaşımı.
- Piksel kurulduysa Meta'da TR otel ve restoran hedefli küçük bütçeli numune reklamı.

**Hafta 3 · "Sıcak havlu servisi":**
- BM41 ısıtıcı videosu (dikey), "oshibori nedir" yazısı.
- Isıtıcı + havlu birlikte %10 indirim mesajı, yalnız TR.

**Hafta 4 · "Kanıt":**
- 1 vaka hikâyesi (otel), 1 müşteri sözü, üretimden kısa video.
- Sonuç ölçümü: hl_whatsapp, hl_numune ve hl_atolye_talep sayıları; WhatsApp ref kodlarına göre hangi paylaşımın talep getirdiği.

Kural: Yabancı dil reklam ve paylaşımlarında fiyat yok. Teslim süresi TR için "yaklaşık 25 gün", yurt dışı için "25 gün üretim + nakliye" olarak yazılsın.

---

## 6. Sosyal için eksik içerik ve varlıklar

- 21 blog yazısı için 1200×630 JPG kart: önce TR ve EN (42 kart), sonra 9 dil daha.
- Düzeltilmiş ana kart (oshibori küçük harf) ve doğru etiketli ısıtıcı ve sıcak/soğuk kartı, 11 dil.
- Pantone 2027 için ayrı paylaşım kartı ve tercihen ayrı adres.
- Dikey (9:16) kısa videolar, 15–30 sn:
  - üretim hattı
  - logo baskısı
  - ısıtıcıdan sıcak havlu çıkarma
  - oshibori servis anı
  - atölye ekran kaydı
- Reels kapağı ve 1080×1350 karusel şablonu (ürün kartlarının dikey sürümü).
- 3 kısa vaka ve 2–3 müşteri sözü (müşteri onayıyla).
- LinkedIn şirket sayfası, kapak görseli (1128×191) ve Facebook sayfası (Meta reklamı için gerekli).
- Gerçek ortam fotoğrafları: otel lobisi, restoran masası. IFRA ve restoran yazılarındaki ilgisiz görsellerin yerine kullanılır.

---

## 7. "Yayına hazır mı?" kararı

**Şartlı evet.** Site paylaşım altyapısı açısından sağlam:
- 11 dilin ana sayfası ve 66 ürün sayfası doğru boyutta, doğru dilde ve hafif kartlarla çıkıyor.
- GA4 olayları ve sektör parametresi kampanyaya hazır.

**Yayın öncesi şartlar:**
1. Ana sayfa kartlarında "Oshibori" küçük harfe çekilsin. Isıtıcı ve sıcak/soğuk kartlarındaki "Ücretsiz numune / 2 saatte tasarım" etiketi değiştirilsin (11 dil).
2. Telefonda Instagram bağlantısı görünür olsun.
3. İlk hafta paylaşılacak TR ve EN blog yazıları için 1200×630 JPG kart hazırlansın. "Ölçüler" yazısındaki Türkçe yazılı görsel yabancı dillerden kaldırılsın.
4. Yayın günü Facebook ve LinkedIn kart önbellekleri yenilensin; 17 adres WhatsApp'ta denensin.

**Reklam başlamadan önce (yayından sonraki 30 gün):**
- Meta Pixel ve LinkedIn Insight eklensin.
- WhatsApp mesajına kampanya kodu eklensin.
- LinkedIn ve Facebook sayfaları açılsın.
- En az 1 vaka hikâyesi ve 2 dikey video hazırlansın.
