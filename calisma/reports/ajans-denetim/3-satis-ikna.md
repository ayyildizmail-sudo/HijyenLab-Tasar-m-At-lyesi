# Ajans denetimi 3: Satış, müşteri ikna ve dönüşüm (CRO)

Tarih: 12.12.2026 · Moderatör: Satış ve dönüşüm masası · 10 firmanın satış ve dönüşüm uzmanları

**İnceleme yöntemi:** Önizleme yerel kopyadan açıldı (Playwright). Bakılan sayfalar:
- Ana sayfa: TR ve EN, 1440 px masaüstü ve 390 px telefon.
- Ürün sayfaları: TR rulo, katlı, mendil, oshibori, ısıtıcı ve sıcak/soğuk servis; EN ısıtıcı.
- Tasarım atölyesi: TR fiyatlı sürüm (`cok-dil/?lang=tr`) ve EN fiyatsız sürüm (`cok-dil/yd/?lang=en`). Her ikisi masaüstünde ve telefonda baştan sona denendi. Örnek "LOKANTA" logosu yüklendi, koku seçildi, il ya da ülke seçildi, iletişim bilgisi girildi, ısıtıcı eklendi ve WhatsApp mesajı açıldı.
- Teslim paketinden SUNUCU_IHTIYAC_LISTESI.txt ve TR ana sayfa HTML'i okundu.

**İşaretler:** "Doğrulandı" kendimizin görüp ölçtüğü, "şüphe" ise tahminimiz demektir.

**Ekran görüntüleri** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/ajans-satis/` klasöründe. En önemlileri:
- `home-tr-desk-fold.png`, `home-tr-mob-fold.png`, `home-en-mob-fold.png`: ilk ekran.
- `at-tr-desk-8-summary-full.png`: TR teklif sonu.
- `at-tr-desk-10-wa.png`: TR WhatsApp mesajı.
- `at-en-desk-5-quote-full.png`: EN teklif formu.
- `strip-at-tr-mob.png`, `strip-at-en-mob.png`: telefonda atölye adımları.
- `numune-tr-desk-clicked.png`: numune düğmesine basınca açılan yer.
- `strip-embed.png`: ana sayfaya gömülü atölye.

**Daha önce bildirilen ve burada tekrar edilmeyenler:** çerez kutusu, "Fiyat al" düğmesinin çokluğu, gömülü atölyedeki "Sayfaya devam et" balonu, ısıtıcıda "23 litre" çevirisi. Not: Türkçede fiyatın iletişim bilgisinden önce gösterilmesi düzeltilmiş. Fiyat artık il seçilince görünüyor; doğrulandı.

---

## 1. Toplantı özeti: en kritik 5 bulgu

1. **"2 saatte" sözü var, ama gelen talep kimseye haber vermiyor.**
   - "2 saatte hazırlıyoruz / within 2 hours" sözü TR ve EN'de yaklaşık 20 yerde geçiyor: ana sayfa, 5 ürün sayfası ve EN blog yazıları.
   - Teslim paketi ise şöyle diyor: "E-posta bildirimi şu an YOK". Atölyeden gelen talep yalnız yönetim panelinde bekliyor.
   - EN atölye formu "We will send you your quote shortly" diyor; ana sayfadaki 2 saat sözüyle uyuşmuyor.
   - Hafta sonu gelen ya da Türkiye ile saat farkı olan bir yabancı alıcı, sözün tutulmadığını ilk temasta görür.
   - Doğrulandı: metinler ve teslim belgesi okundu.

2. **"Ücretsiz numune" düğmesi numune talebine değil, genel iletişim formuna gidiyor.**
   - Ana sayfanın numune bölümündeki düğme `#iletisim` adresine kaydırıyor.
   - Açılan WhatsApp mesajı "Merhaba, bilgi almak istiyorum" diye başlıyor.
   - Düğmedeki `data-numune="1"` işaretini kullanan bir kod yok.
   - Ürün sayfasından numune istemek 3 sıçrama sürüyor: ürün sayfası, ana sayfadaki numune bölümü, iletişim formu.
   - Oysa atölyede hazır bir numune formu var (ad, telefon, ürün kutuları).
   - Doğrulandı: TR masaüstünde ve EN telefonda tıklanarak denendi.

3. **TR teklif sonunda müşteri ne yapacağını bilmiyor ve "sipariş verdim mi?" diye düşünebilir.**
   - Son ekranda 9 ayrı eylem var: bağlantıyı kopyala, JPG önizleme, ekibime gönder, ısıtıcı ekle, JPG indir, adet değiştir, WhatsApp'tan gönder, sabit WhatsApp/telefon çubuğu, numune.
   - Ana düğme "WhatsApp'tan gönder". Masaüstünde 3 elle adım istiyor: JPG'yi kaydet, WhatsApp'ı aç, görseli ekle.
   - Ekranda "Tekrar sipariş kodunuz HL-…" yazıyor. WhatsApp mesajında aynı kod "Sipariş kodu" adıyla geçiyor. İlk kez teklif alan biri bunu sipariş verdiği şeklinde anlayabilir.
   - Müşterinin yazdığı işletme adı mesaja eklenmiyor; satış temsilcisi ilk iş olarak bunu sormak zorunda kalıyor.
   - Doğrulandı.

4. **Güven kanıtı zayıf: logo duvarı var, ama sayı, yorum, belge dosyası ve fabrika görüntüsü yok.**
   - Ana sayfada şunlar yok:
     - kaç yıldır üretildiği, aylık kapasite ya da müşteri sayısı gibi rakamlar,
     - müşteri yorumu,
     - tıklanıp indirilebilen sertifika PDF'i (sertifika bölümünde hiç bağlantı yok),
     - üretim tesisinin fotoğrafı ya da adresi.
   - "Kendi tesisimizde üretiyoruz" deniyor, ama tek adres Şişli'deki ofis.
   - Firma unvanı "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." açıklamasız duruyor. Otelin satın alma müdürü ve yabancı distribütör ilk bunu soracak.
   - Doğrulandı.

5. **Isıtıcıdaki %10 indirim masaüstü ana sayfada görünmüyor, EN atölyede de metin hatası var.**
   - Ana sayfadaki ısıtıcı kartında "Havluyla birlikte alırsanız %10 indirim" cümlesi yalnız telefonda çıkıyor. 1440 px'de TR ve EN'de gizli; CSS ile kapatılmış.
   - EN atölyede ısıtıcı eklenince şu yazıyor: "…added to your WhatsApp message and quote image. It is not included in the total." Yurt dışı sürümünde ne toplam ne teklif görseli var; Türkçe akıştan kalmış bir cümle.
   - Isıtıcı ekleme, atölye içinden numune isteme ve atölyeden WhatsApp'a gönderme ölçülmüyor. Analytics'e gitmiyor, ölçüm kodunda bu olaylar yok.
   - Doğrulandı.

---

## 2. Ortak görüşler (10 uzmanın çoğu katıldı)

### 2.1 "2 saat" sözü ile talep bildirimi uyumsuz
- **Nerede:**
  - TR ve EN ana sayfa: ilk ekran altındaki küçük yazı ve atölye kutusu.
  - Ürün sayfalarında "2 saatte hazır" ibaresi.
  - EN blog yazıları.
  - EN atölye formu: "shortly".
- **Sorun:**
  - Talep panele düşüyor ama kimseye bildirim gitmiyor.
  - Söz mesai saati ya da gün belirtmiyor.
  - Satışta en pahalı hata, ilk sözün tutulmamasıdır.
- **Öneri:** Yayından önce iki yoldan biri seçilmeli:
  - (a) Talep gelince telefona veya e-postaya bildirim gitsin.
  - (b) Söz "iş günlerinde, mesai saatinde 2 saat içinde" diye netleştirilsin ve panel gün içinde düzenli kontrol edilsin.
  - EN atölye formundaki "shortly" de aynı sözle eşlenmeli.
- **Öncelik:** Yayın öncesi şart. **İş:** Küçük (metin) / orta (bildirim).

### 2.2 Numune talebi özel bir yola bağlanmalı
- **Nerede:** Ana sayfadaki "Önde gelen otellerin tercih ettiği ıslak havluyu ücretsiz deneyin" bölümü; 6 ürün sayfasındaki "Ücretsiz numune isteyin" düğmeleri.
- **Sorun:**
  - Düğme genel iletişim formuna gidiyor ve form "numune" bilgisini taşımıyor.
  - Hangi ürünün istendiği ve adres sorulmuyor.
  - Numune, B2B'de en güçlü ikinci dönüşüm kapısı ama şu an "bilgi almak istiyorum" mesajına karışıyor.
- **Öneri:**
  - Düğme ya atölyedeki numune formunu açsın ya da WhatsApp mesajını önceden doldursun: "Merhaba, ücretsiz numune istiyorum. İşletme: … Ürünler: rulo / katlı / mendil / oshibori. Şehir: …"
  - Ürün sayfasından gelindiyse o ürün mesajda hazır gelsin.
  - Düğme şu an çerçeveli, ikincil biçimde; numune bölümünde dolu ana düğme olsun.
- **Öncelik:** Yayın öncesi şart. **İş:** Küçük.

### 2.3 TR teklif sonu: tek ana eylem, net adlar
- **Nerede:** Atölye TR, "Tasarım ve teklif önizlemesi" ekranı (masaüstü ve telefon). Görüntü: `at-tr-desk-8-summary-full.png`.
- **Sorun:**
  - 9 eylem var ve ana eylem 3 elle adım istiyor.
  - "Tekrar sipariş kodu" ile "Sipariş kodu" adları karışıyor.
  - Ekranda "Teklif önizlemesi hazır. Gönderim yapılmadı." yazıyor. Doğru, ama müşteri "şimdi ne olacak?" sorusunun cevabını göremiyor.
  - WhatsApp mesajında "Bu ön teklif 15 gün geçerlidir" yazıyor, ekranda yazmıyor.
  - Önizlemede sunucu olmadığı için "Talebimi gönder" düğmesi görünmüyor; canlıda çıkması bekleniyor (şüphe, kodda var).
- **Öneri:**
  - Canlıda en üstte tek dolu düğme olsun: "Teklifimi HijyenLab'a gönder" (sunucuya kayıt). WhatsApp ikinci sırada kalsın.
  - JPG, bağlantı ve ekip paylaşımı "Diğer seçenekler" altında toplansın.
  - Kod "Teklif kodu" diye adlandırılsın. "Tekrar sipariş" açıklaması sipariş verildikten sonraya kalsın.
  - "15 gün geçerli" ve "Sıradaki adım: Size … içinde dönüş yapacağız" ekranda da yazsın.
  - İşletme adı mesaja eklensin (müşteri isterse çıkarabilir).
- **Öncelik:** Yayın öncesi şart (adlar ve ana düğme). Gerisi yayından sonraki 30 gün. **İş:** Orta.

### 2.4 Güven kanıtlarını rakama, belgeye ve görüntüye çevirmek
- **Nerede:** Ana sayfadaki referans, "Tasarımdan pakete, hepsi bizde" ve sertifika bölümleri (TR ve EN).
- **Sorun:**
  - 30'a yakın kurum logosu güçlü bir başlangıç, ama "neden size güveneyim" sorusunun yarısı.
  - Rakam yok, yorum yok, belge dosyası yok, tesis görüntüsü yok.
  - "Önde gelen otellerin tercih ettiği" iddiasını destekleyen tek bir somut örnek yok.
- **Öneri:**
  - 3–4 rakamlık bir şerit: kuruluş yılı, aylık üretim kapasitesi, hizmet verilen işletme sayısı, ihracat yapılan ülke sayısı. Rakamları firma verecek; uydurulmamalı.
  - 2–3 kısa müşteri sözü: ad, görev, kurum.
  - Sertifika rozetlerine tıklanınca PDF açılsın.
  - Baskı hattından 3–4 gerçek fotoğraf ya da 20 saniyelik bir video.
  - Altbilgiye kısa bir not: "HijyenLab, İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.'nin markasıdır."
- **Öncelik:** Yayından sonraki 30 gün. Unvan notu yayın öncesi yapılabilir. **İş:** Orta.

### 2.5 Isıtıcıda %10 indirimi her ekranda göstermek ve ölçmek
- **Nerede:**
  - Ana sayfadaki ısıtıcı kartı (masaüstü, TR ve EN).
  - EN atölyede ısıtıcı eklendikten sonraki not.
  - TR ısıtıcı ürün sayfası.
- **Sorun:**
  - İndirim masaüstünde gizli.
  - EN'de yanlış cümle var (toplam ve teklif görseli yok).
  - TR ısıtıcı sayfasında fiyat yok: 360 $ ve havluyla birlikte 324 $ yalnız atölyede, teklifin sonunda görünüyor.
- **Öneri:**
  - Telefondaki indirim cümlesi masaüstünde de görünsün.
  - EN cümlesi "…has been added to your quote request" diye düzeltilsin.
  - TR ısıtıcı sayfasına "360 $ + KDV · havluyla birlikte 324 $ + KDV" yazılsın. Bu tek fiyattır, aralık değil; Türkçede fiyat gösterme kararına uyuyor.
  - Isıtıcı ekleme ayrı bir ölçüm olayı olarak tanımlansın.
- **Öncelik:** Yayın öncesi şart (EN cümlesi ve masaüstü görünürlüğü). Ölçüm yayından sonraki 30 gün. **İş:** Küçük.

### 2.6 Kargo bedeli teklifin sonunda sürpriz olarak çıkıyor (TR)
- **Nerede:** Atölye TR, "Fiyatınız" ekranı. Sitenin geri kalanında logolu sipariş kargosundan hiç söz edilmiyor; "kargo bizden" yalnız numune için geçiyor.
- **Ölçüm (doğrulandı):**

  | Teslim yeri | Adet | Ürün bedeli | Kargo | Toplam (KDV hariç) |
  |---|---|---|---|---|
  | İstanbul ya da Ankara | 5.200 | 15.080 TL | 2.600 TL | 19.680 TL |
  | İzmir | 20.000 | 58.000 TL | 10.000 TL | 70.000 TL |

  - İlk satırda toplamın içinde 2.000 TL klişe bedeli de var.
  - Kargo koli başına 200 TL ve il fark etmiyor.
  - En az siparişte kargo, toplamın yaklaşık %13'ü. Adet başı gerçek maliyet 2,90 TL değil, yaklaşık 3,78 TL.
- **Sorun:** Karar fiyatı değil, sürprizi. Restoran sahibi 2,90 TL'yi aklında tutup 19.680 TL'yi görünce geri dönebilir. Şüphe: terk oranı ölçülmeli.
- **Öneri:**
  - SSS'ye "Kargo teklifte ayrıca gösterilir" cümlesi eklensin.
  - Fiyat dökümüne bir satır eklensin: "Kargo ve klişe dahil adet başı: 3,78 TL". Bu bir aralık değil, müşterinin kendi teklifi.
- **Öncelik:** Yayından sonraki 30 gün. **İş:** Küçük.

### 2.7 İlk 5 saniye: ne satıldığı net, neden bu firma olduğu küçük yazıda
- **Nerede:** Ana sayfanın ilk ekranı (TR ve EN, iki genişlikte).
- **İyi olan:**
  - H1 "Logolu ıslak havlu, ıslak mendil ve oshibori üreticisi" kategoriyi hemen anlatıyor.
  - Yanında tanınmış otel logolu paketler var.
  - Turuncu "Logonuzla fiyat alın" düğmesi açıkça ana düğme.
- **Sorun:**
  - H1'in altındaki satır "Logolu rulo ıslak havlu". Bu aslında kayan görselin başlığı ve fayda anlatmıyor.
  - Asıl farklar düğmelerin altında yaklaşık 14 px'lik gri yazıda kalıyor: ücretsiz tasarım, ücretsiz numune, "onay vermeden baskı yok".
  - En az sipariş ve 25 gün ilk ekranda yok.
- **Öneri:** Alt satıra 3 kısa kanıt rozeti konsun:
  - TR: "5.000 adetten başlar · Yaklaşık 25 günde teslim · Ücretsiz numune"
  - EN: "From 1 pallet · 25 days + shipping · Free samples"
- **Öncelik:** Yayından sonraki 30 gün. **İş:** Küçük.

### 2.8 Yurt dışı teklif formu distribütörün sorularını sormuyor
- **Nerede:** EN atölye, "Request a quote" ekranı. Görüntü: `at-en-desk-5-quote-full.png`.
- **İyi olan:** Tek ana düğme ("Send my quote request"), WhatsApp ikinci sırada, koli/palet hesabı açık, ülke listesi var. Akış temiz.
- **Sorun:**
  - Form tek ürün soruyor; oysa "farklı ürünler aynı palette birleşebilir" deniyor.
  - Teslim şekli (Incoterm) sorulmuyor; SSS "tercihinizi teklifte söyleyin" diyor.
  - Varış limanı ya da şehri ve yıllık tahmini hacim sorulmuyor.
  - Bu bilgiler olmadan satış ekibi ilk yanıtta yine soru sormak zorunda kalıyor ve "2 saat" uzuyor.
- **Öneri:** İsteğe bağlı 3 alan eklensin:
  - "Aynı palete eklemek istediğiniz diğer ürünler" (onay kutuları),
  - "Teslim şekli: EXW / FCA / FOB / CIF / DAP",
  - "Varış şehri veya limanı".
- **Öncelik:** Yayından sonraki 30 gün. **İş:** Orta.

---

## 3. Farklı düşünenler

- **Kod Atölyesi ve Nebula** önce bildirimin kurulmasını istiyor, metne dokunulmasın diyor: "Söz iyi, altyapı eksik."
  - **Lighthouse ve Orbit** tersini söylüyor. Bildirim kurulsa bile gece ve hafta sonu söz tutulamaz; "mesai saatinde" ibaresi her durumda şart.
  - Masa çoğunlukla ikincisine katıldı.
- **Pera Social:** TR teklif sonunda WhatsApp ana düğme olarak kalsın. Türkiye'de restoran sahibi formdan çok WhatsApp'a güveniyor.
  - **Orbit UX** sunucuya kayıt ana düğme olsun istiyor, çünkü WhatsApp yolu ölçülmüyor ve işletme adı kayboluyor.
  - Uzlaşma: canlıda A/B testi yapılsın. Yarı ziyaretçide "Teklifimi gönder", yarısında "WhatsApp'tan gönder" ana düğme olsun.
- **Kuzey Dijital:** Logo duvarındaki büyük otel zincirleri bu sitenin en güçlü satış silahı ve en üstte kalmalı.
  - **Atlas Creative** buna karşı: yabancı distribütör için ünlü otel logosu, "ben de satabilir miyim?" sorusunu cevaplamıyor. EN'de ilk ekranın altına bir distribütör ve özel etiket (private label) kutusu istiyor.
- **Mavi Kare:** Numune bölümündeki tepsi görseli çok iyi; aynısının videosu çekilmeli.
  - **Nebula** video sayfayı ağırlaştırır diyor; video ancak tıklanınca yüklenmeli.
- **Polyglot:** EN'de numunenin "free, shipping paid by the customer" olması sorun değil. Ama başlıkta yalnız "FREE" yazıp kargoyu küçük yazıda bırakmak, Avrupalı alıcıda "küçük harf tuzağı" algısı yaratabilir.
  - Öneri: başlık altına "Free samples · you cover the courier (or use your DHL/FedEx account)".
  - **Pera Social** "FREE" kelimesinin büyük kalmasını istiyor.
- **Sentinel QA:** TR'de telefonda "Logo veya görsel yükle" düğmesi ürün seçiminden önce geliyor; ürün seçimi aşağıda kalıyor. Müşteri varsayılan 25×30 rulo üzerinde tasarım yapıp sonra fark edebilir (şüphe).
  - **Orbit UX** bunun bilinçli bir hızlı başlangıç tasarımı olduğunu ve yükleme sonrası "Değiştir" düğmesinin yeterli olduğunu düşünüyor.

---

## 4. Firma firma kısa notlar

**1. Kuzey Dijital (marka hikâyesi)**
- Ana sayfada bir "biz kimiz" cümlesi yok: kimin, nerede, ne zamandan beri ürettiği anlatılmıyor. Unvan farkı (İKA ve HijyenLab) hikâyeyle kapatılmalı.
- "Kullanıldıktan sonra da değerli" bölümü güzel bir marka cümlesi, ama sayfanın altında kalıyor.

**2. Pera Social (performans ve reklam dönüşümü)**
- Ölçüm olayları iyi: logo yükleme, ürün, teklif görseli, talep, WhatsApp/telefon/e-posta tıkları.
- Ancak atölyede "WhatsApp'tan gönder", ısıtıcı ekleme ve numune formu ölçülmüyor. TR'deki en sık dönüşüm reklam panelinde görünmeyecek (kod incelemesi, doğrulandı).
- Reklam için ürün bazlı açılış sayfası yerine `?urun=BM12#hl-atolye-uygulama` derin bağlantısı zaten var; reklamlar buna yönlendirilmeli.

**3. Atlas Creative Network (uluslararası B2B)**
- EN SSS'deki palet, Incoterm ve Euro palet bilgileri distribütör için çok değerli, ama SSS'nin dibinde kalıyor. EN'de "Distributors & importers" adlı ayrı bir kutu olmalı:
  - özel etiket,
  - konteyner başına palet,
  - örnek ihracat belgeleri,
  - ödeme koşulları.
- EN atölyede ödeme koşulu hiç geçmiyor. TR'de "%50 onayda, %50 sevkten önce" yazıyor. Yabancı alıcı bunu en başta sorar; yurt dışı koşulu teklifte belirtilmeli.

**4. Mavi Kare Medya (içerik ve görsel)**
- Paket görselleri temiz ve tutarlı. Eksik olan, gerçek kullanım fotoğrafı: masada, tepside, garsonun elinde paket.
- Isıtıcı sayfasındaki "Yakından bakın" görselleri iyi; havlu paketlerinin ısıtıcı içinde durduğu gerçek bir fotoğraf satışa daha çok yardım eder.

**5. Lighthouse Social Group (itibar ve güven)**
- Müşteri yorumu yok, Google işletme puanı da gösterilmiyor. B2B'de 2–3 adlı yorum, 30 logodan daha ikna edici olabilir.
- "Önde gelen otellerin tercih ettiği" iddiası için bir otelden kısa bir vaka ("X otel, 2024'ten beri…") güveni pekiştirir.

**6. Kod Atölyesi Yazılım (WordPress)**
- Teslim paketindeki ana sayfa formu e-postaya gidiyor (WP Mail SMTP adımı talimatta var). Ama atölye talepleri bu e-postaya bağlı değil; iki ayrı gelen kutusu oluşuyor (panel ve e-posta).
- `data-numune="1"` işareti hazır, ama kullanan kod yok. Formu numune için önceden dolduracak küçük bir kod parçası yeterli.

**7. Nebula Web Engineering (performans)**
- Gömülü atölye telefonda sayfa içinde ayrı bir kaydırma alanı oluşturuyor. Ölçülen yükseklik yaklaşık 717 px; 844 px'lik ekranda kayan bir pencere içinde ikinci bir pencere demek.
- Satış açısından öneri: telefonda "Tasarım Atölyesi'ni başlatın" doğrudan tam ekran açılsın.
- Atölye ilk açılışta ağır. Ölçmeden söylüyoruz, şüphe: ilk ekranda bekleme süresi düşük hızlı mobil bağlantıda ölçülmeli.

**8. Orbit UX Lab (dönüşüm araştırması)**
- TR "Fiyatınız" ekranında başlık "Fiyatınız", ama il seçilmeden fiyat görünmüyor; yalnız "Lütfen teslimat ilinizi seçin" yazıyor. İl alanı vurgulanmalı ya da ürün ve klişe toplamı il beklenmeden gösterilmeli.
- Etkin kartların çevresindeki kırmızı çerçeve hata uyarısı gibi okunuyor (TR ve EN, telefon ve masaüstü; şüphe). Vurgu rengi mavi olmalı.
- Baskısız seçildiğinde de başlık "Hangi ürünü tasarlayalım?" kalıyor; "Hangi ürünü istersiniz?" olmalı.

**9. Polyglot Web Solutions (yerelleştirme)**
- EN'de "baskısız ürün 5 günde hazır" var, TR'de bu satış cümlesi hiç yok. Acil ihtiyacı olan Türk restoranına en güçlü cümle eksik: "Baskısız ürün 5 günde hazır, 1 koliden".
- EN atölyede telefon düğmesinin etiketi "Call HijyenLab: 0 (542) 569 98 69" şeklinde. Bağlantı doğru (+90), ama yabancıya gösterilen biçim "+90 542 569 98 69" olmalı.

**10. Sentinel QA & Launch (kalite ve ölçüm)**
- Yayın günü kabul kontrolüne şu adım eklenmeli: "Atölyeden deneme talebi gönder. Panelde göründü mü? Kaç dakikada fark edildi?" Bu, "2 saat" sözünün gerçek testi.
- WhatsApp mesajındaki "Sipariş kodu" ile ekrandaki "Tekrar sipariş kodu" farkı canlıda müşteri hizmetini karıştırır. Tek ad seçilmeli.

---

## Alıcı tipine göre yolculuk (masanın ortak gözlemi)

- **Restoran sahibi (TR, telefonda, akşam saatinde):**
  - İlk ekranda ne satıldığını anlıyor. "Logonuzla fiyat alın" ile atölyeye giriyor; logosunu yükleyip yaklaşık 1 dakikada fiyatı görüyor. Bu çok güçlü.
  - İlk takıldığı yer kargo sürprizi, ikincisi son ekrandaki 9 seçenek.
  - "Hemen almam lazım" diyorsa TR sitede "baskısız 5 gün" cümlesini bulamıyor.
  - Numune isterse genel forma düşüyor.
- **Otelin satın alma müdürü (TR, masaüstünde, onay zinciri var):**
  - Ekibine iletebileceği bir belge istiyor. "Teklifi ekibime gönder" ve JPG bunu karşılıyor.
  - Ama JPG'de firma antetli bir PDF ve "15 gün geçerli" ibaresi ekranda yok.
  - Sertifika PDF'i, fatura ve tedarikçi kaydı için vergi bilgisi ile bir kurumsal tanıtım dosyası arayacak; sitede yok.
  - "Kamu kurumları ve resmî kuruluşlar için bizimle iletişime geçin" düğmesi iyi bir dokunuş.
- **Yabancı distribütör (EN, masaüstünde, Avrupa saatiyle):**
  - Palet bilgisi ve Incoterm SSS'si doğru tonda.
  - Ama ilk ekranda "distribütör" kelimesi geçmiyor; özel etiket, fabrika ve kapasite bilgisi yok.
  - Form Incoterm ve karma palet sormuyor.
  - "Within 2 hours" sözü saat farkıyla bozulabilir.
  - Telefon numarası Türkiye içi biçimde gösteriliyor.

## 100.000 $'lık bir sitenin farkı ne olurdu?

- **Talep yönetimi:** Atölye talebi anında CRM'e ya da e-postaya düşer. Müşteriye otomatik "talebiniz alındı, teklif numaranız …, temsilciniz …" e-postası ve firma antetli PDF teklif gider.
- **Ölçüm ve test:** Teklif başlatma, fiyat görme, gönderme ve numune isteme ayrı ayrı ölçülür. İlk ay iki A/B testi çalışır: ana düğme (gönder mi WhatsApp mı) ve ilk ekrandaki kanıt rozetleri.
- **Alıcı tipine göre girişler:** İlk ekranın altında üç kart: "Restoranım / kafem var", "Otel ve zincir satın alma", "Distribütör / ithalatçı". Her biri kendi sorularına cevap veren kısa bir sayfaya gider.
- **Kanıt:**
  - rakam şeridi,
  - 3 vaka (ad, logo, kaç adet, ne zamandan beri),
  - indirilebilir sertifika ve teknik föy (her dilde),
  - 20 saniyelik baskı hattı videosu.
- **Numune:** Ayrı bir mini akış: ürün seçimi, adres, "kutunuz hazırlanıyor" onayı, birkaç gün sonra "beğendiniz mi? teklif alın" takibi.
- **Upsell:** Isıtıcı, teklif ekranında "Sıcak servis için 1 ısıtıcı ekleyin, %10 indirimli" önerisiyle tek tıkla toplam tabloya girer (TR'de USD ve TL birlikte), ve ölçülür.

---

## 5. "Yayına hazır mı?" kararı: **ŞARTLI**

Satış altyapısının özü güçlü:
- logo yükleyip yaklaşık 1 dakikada fiyat görmek,
- yurt dışında temiz bir teklif formu,
- her ekranda WhatsApp ve telefon,
- doğru en az sipariş, süre ve ısıtıcı bilgileri.

Ama ilk gün gelecek talepleri kaçırmamak için şunlar yayın öncesi şart:

1. "2 saat" sözü "iş günlerinde, mesai saatinde" diye netleşsin, ya da atölye talepleri için anlık bildirim kurulsun. Yayın günü bir deneme talebiyle süre ölçülsün.
2. "Ücretsiz numune isteyin" düğmeleri numuneye özel, önceden doldurulmuş bir yola bağlansın: atölyedeki numune formu ya da "numune istiyorum" WhatsApp mesajı.
3. TR teklif sonunda "Tekrar sipariş kodu" ve "Sipariş kodu" yerine tek ad ("Teklif kodu") kullanılsın, tek bir ana düğme olsun.
4. EN atölyedeki ısıtıcı cümlesi düzeltilsin (toplam ve teklif görseli lafı çıkarılsın). Ana sayfada %10 indirim masaüstünde de görünsün.

Bu dört madde küçük ya da orta iş. Yapılınca masa "evet" diyor. Güven kanıtları, kargo şeffaflığı, distribütör alanları ve ölçüm eksikleri yayından sonraki 30 güne bırakılabilir.
