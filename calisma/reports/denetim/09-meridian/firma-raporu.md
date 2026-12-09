# Meridian Erişim — HijyenLab Site Denetimi

**Firma:** Meridian Erişim. Erişilebilirlik ve teknik kalite denetiminde uzman bir web ajansıyız; sitenin bütün dillerinden örnek alarak tararız.
**Denetim tarihi:** 9 Aralık 2026
**Bakılan yer:** Önizlemenin yerel kopyası (canlıdakiyle aynı, 321 sayfa) ve WordPress'e kurulacak teslim dosyaları (`calisma/teslim`, kurulum eklentisinin içindeki `sayfalar.json` dahil)
**Odak diller:** tr, en, ar, de, ru. Ayrıca el, bg, fr, es, ro, it dillerinden de örnek bakıldı.
**Ekran görüntüleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/09-meridian/` (raporda yalnızca dosya adıyla anılıyor)

## Genel puan: 8 / 10

Site teknik olarak çok temiz. 321 sayfanın hiçbirinde kırık bağlantı ya da konsol hatası yok. Bütün görsellerde alternatif metin var, Arapça sayfalar sağdan sola doğru kurulmuş ve sayfalar çok hafif. Puanı düşüren konular şunlar: Arapça ana sayfada sayı ve ölçülerin ters görünmesi, blog ile ürün sayfalarında paylaşım görselinin olmaması, birkaç renk kontrastı hatası ve tasarım atölyesinin ana siteden farklı görünmesi. Bunların hepsi birkaç günlük işle düzelir.

## Güçlü yönler

- **Sayfalar çok hafif.** Ürün sayfaları yaklaşık 50 KB, blog yazıları 35–43 KB, ana sayfa yaklaşık 240 KB indiriliyor. Tasarım atölyesi ana sayfaya ancak ziyaretçi açınca yükleniyor. Bu yüzden ilk açılış hızlı.
- **Kırık bağlantı da konsol hatası da yok.** 321 sayfadaki bütün iç bağlantılar ve görsel adresleri çalışıyor. Telefonda ve masaüstünde açtığımız 13 sayfanın hiçbirinde tarayıcı hatası çıkmadı.
- **Erişilebilirliğin temeli sağlam.** Bütün görsellerde alternatif metin var ve her sayfada tek bir ana başlık (H1) bulunuyor. Başlık sırası hiçbir yerde atlamıyor. Kayan vitrinde ve referans şeridinde "durdur" düğmesi var. Hareket azaltma ayarı dikkate alınıyor ve sekmeler ile düğmeler doğru etiketlenmiş.
- **Arapça yön doğru.** 29 Arapça sayfanın hepsinde dil ve sağdan sola yön ayarı doğru. Ürün sayfalarında sayılar ayrıca korunmuş, bu yüzden "70–80" doğru görünüyor.
- **SEO altyapısı derli toplu.** 319 sayfanın hepsinde başlık en fazla 63 karakter ve hiçbiri tekrar etmiyor. Açıklamalar da benzersiz. Sayfalarda Google için yapılandırılmış veri var (231 blog yazısı, 55 ürün, 11 hizmet, 308 sayfada SSS). Kurulum eklentisi yabancı dillerin yanlış adres etiketini (canonical) temizliyor ve varsayılan dili İngilizceye bağlıyor. Önizleme sitesi Google'a kapalı olduğu için kopya içerik sorunu yok.
- **Ölçüm ayrıntılı.** WhatsApp, telefon, e-posta, numune, form, atölye, tekrar sipariş ve dil seçimi tıklamalarının hepsi ayrı ayrı ölçülüyor. Çerez izni Google'ın yeni kurallarına uygun.
- **Form sade ve güvenli.** Boş gönderilince imleç ilk boş alana gidiyor. Gönderince hem WhatsApp açılıyor hem de mesaj e-postaya gidiyor. Robotlara karşı gizli bir tuzak alanı var.
- **Çok dilli metin özenli.** Fransızcada iki noktadan önce bölünmez boşluk konmuş, Almancada "Sie" hitabı tutarlı. Rusça ve Bulgarcada "Siz" anlamındaki saygı hitabı (Ваш) görünen metinlerin hepsinde büyük harfle yazılmış.

---

## Departman toplantıları

Her departmanda en az iki uzman sayfalara ayrı ayrı baktı, sonra toplandı. Baktığımız sayfalar şunlar:
- Ana sayfa: tr, en, ar (telefon 390 px, masaüstü 1280 px), en için tablet 768 px.
- Ürün sayfaları: tr rulo, en roll-wet-towels, de feuchte-rolltuecher, ru oshibori, ar towel-warmer.
- Blog: tr oshibori-nedir, en what-is-oshibori, de checkliste-angebot-feuchttuecher, ru chto-takoe-oshibori, ar hot-towel-or-cold-towel, en blog ana sayfası.
- Form: en ve ar, boş ve dolu gönderim.
- Tasarım atölyesi: ar ve de.

Otomatik erişilebilirlik testi (axe, WCAG 2.2 AA) ve klavye testi de yapıldı.

### 1. Strateji ve marka konumlandırma

**Toplantı tutanağı**
- *Selin (marka stratejisti):* "Türkçe ana sayfa güçlü: 'En iyilerin tercihi' başlığı ve Sheraton, Swissôtel, Rixos, Mövenpick paketleri ilk ekranda güven veriyor. Yabancı dillerde ise giriş cümlesi hâlâ 'Türkiye'nin önde gelen otellerinin tercihi' diyor. Bir Alman ya da Arap alıcı için bu, Türk müşteri kadar ikna edici değil."
- *Marco (uluslararası pazarlama):* "Ben de bunu not ettim. Ayrıca bütün dillerde giriş cümlesi 'Sağlıklı, hijyenik çözümler' ile başlıyor. Bu ifade her rakipte var ve hiçbir şey anlatmıyor."
- *Selin:* "Tasarım atölyesi başka bir marka gibi duruyor: farklı yazı tipi, lacivert-bordo renkler, logosu da gri-mavi. Siteden atölyeye geçen ziyaretçi 'başka bir siteye mi geldim?' diye düşünebilir."
- *Marco:* "Kayan vitrinde gerçek otel zincirlerinin paketleri, ilgisiz binaların fotoğraflarının üzerine konmuş. Tabletteki İngilizce sayfada Sheraton paketi Londra'daki St Pancras binasının önünde duruyor. Bilen biri 'bu otel o zincirin değil' diyebilir."
- **Anlaşılan:** Yabancı dillerde giriş cümlesine uluslararası bir kanıt konmalı (ihracat yapılan ülke sayısı ya da yabancı referans). Atölye ana sitenin renk ve yazı tipine yaklaştırılmalı.
- **Ayrışılan:** Vitrin fotoğrafları konusunda Selin "görsel bir sahne, sorun değil" dedi. Marco ise tanınan binaların değiştirilmesini önerdi. Karar: düşük öncelikli iyileştirme olarak yazıldı.

**Departman kararı:** Konumlandırma Türkiye için çok iyi. Yabancı pazar mesajının ve atölye görünümünün ana siteyle uyumlu hale getirilmesi gerekiyor.

### 2. UX/UI tasarım

**Toplantı tutanağı**
- *Deniz (arayüz tasarımcısı):* "Kobalt mavi, beyaz zemin, yuvarlak kartlar ve koku kartları her dilde tutarlı ve temiz. Ürün kartlarında 'beyaz zemin / renkli zemin' yan yana gösterilmiş, bu çok anlaşılır."
- *Lena (tipografi):* "Blinker yazı tipinde Kiril, Yunan ve Arap harfleri yok. Rusça ürün sayfasının başlığında 'Oshibori' Blinker ile, 'с логотипом' başka bir yazı tipiyle çıkıyor. Aynı başlıkta iki farklı yazı tipi görünüyor (`sayfa_ru_oshibori-390-ilk.png`)."
- *Deniz:* "Büyük sıcaklık rakamı '70–80°C' telefonda ikiye bölünüyor: bir satırda '70–', alt satırda '80°C' (`kirp-ana-sayfa-1.jpg`). Arapçada daha kötü: '–70' ve '80°C' (`ar-ana-sayfa-sicak-kart.png`)."
- *Lena:* "İngilizce rulo ürün sayfasında büyük paket görseli açık mavi çerçevenin içinde beyaz bir dikdörtgenle duruyor; görselin arka planı şeffaf değil (`sayfa_en_roll-wet-towels-390-ilk.png`)."
- **Anlaşılan:** Rus, Bulgar, Yunan ve Arap harfleri için uyumlu bir yazı tipi eklenmeli. Büyük rakamların satırda bölünmesi engellenmeli.
- **Ayrışılan:** Beyaz dikdörtgen konusunda Deniz "fark edilmiyor" dedi, Lena düzeltilmesini istedi. Karar: düşük öncelik.

**Departman kararı:** Görsel dil güçlü. Düzeltilecek iki konu var: yabancı alfabelerde yazı tipi uyumu ve büyük rakamların bölünmesi.

### 3. Mobil deneyim (telefon ve tablet)

**Toplantı tutanağı**
- *Kerem (mobil uzmanı):* "390 px'te hiçbir sayfa yana taşmıyor. Ana sayfada 'Logonuzla fiyat alın' düğmesi çerez şeridi açıkken bile ilk ekranda görünüyor (`ilk-ekran-tr-390-yerel-dil.png`). Alt şeritteki WhatsApp, fiyat ve e-posta düğmeleri rahat basılıyor."
- *Aylin (tablet ve test):* "Tablette (768 px) düzen bozulmuyor (`en-ana-768-ilk.png`). Yalnız 'Daha önce sipariş verdiniz mi? Tekrar sipariş' satırı ilk başlığın üstüne çıkmış, okuma sırası biraz karışıyor."
- *Kerem:* "Çerez şeridi açıkken sayfanın en altında, alt bilginin altında yaklaşık 290 px boş beyaz alan kalıyor (`tr-ana-mobil-en-alt.png`). Bunun nedeni şeridin altında kalmasın diye bırakılan 420 px boşluk; şerit kapanınca boşluk da kayboluyor."
- *Aylin:* "Ürün sayfasındaki ölçü düğmelerinde '30×35' tek başına ikinci satıra düşüyor (`sayfa_en_roll-wet-towels-390-ilk.png`)."
- **Anlaşılan:** Mobil deneyim genel olarak çok iyi. Sorunların hepsi küçük.
- **Ayrışılan:** Yok.

**Departman kararı:** Mobilde ciddi sorun yok. Yalnız küçük düzen iyileştirmeleri öneriyoruz.

### 4. İçerik ve çok dilli metin

**Toplantı tutanağı**
- *Natalia (Rusça ve Bulgarca editör):* "Rusçada Oshibori iki farklı yazılıyor. Ürün sayfasının başlığı 'Oshibori с логотипом' (Latin harfleriyle), blog yazısının başlığı 'Что такое осибори?' (Kiril harfleriyle). Ortak alt yazıdaki cümle de '...и осибори с вашим логотипом' diyor. Bulgarcada da durum aynı: blog başlığı 'Какво е oshibori?' (Latin), sayfalardaki ortak cümle 'ошибори' (Kiril). Bir dilde tek bir yazım seçilmeli."
- *Omar (Arapça editör):* "Arapça ana sayfada ölçüler ve sıcaklık aralıkları ürün sayfalarındakinin tersine dizilmiş görünüyor. Ana sayfada '30×25', ürün sayfasında '25×30'. Ana sayfada '80–70 درجة', ürün sayfasında '70–80'. Ölçtük: ana sayfada 23 ölçü ve 4 aralık bu şekilde (`ar-ana-sayfa-olculer.png`). Ürün sayfalarında rakamlar korunduğu için sorun yok."
- *Jonas (Almanca editör):* "Almanca metin akıcı. Oshibori her yerde büyük harfle yazılmış (149 kez), kurala uygun. Yalnız atölyedeki başlık 'Tuchdesign aus jedem Logobild, das Sie haben' biraz çeviri kokuyor."
- *Natalia:* "İngilizce, Fransızca, İspanyolca ve diğer dillerde oshibori cümle içinde küçük harf, başta büyük harf yazılmış; kurala uyuluyor."
- **Anlaşılan:** Rusça ve Bulgarcada tek yazım seçilmeli. Arapça ana sayfada rakamlar ürün sayfalarındaki gibi korunmalı.
- **Ayrışılan:** Rusçada hangi yazımın seçileceği konusunda Natalia aramalarda çok kullanıldığı için Kiril yazımı ("осибори") önerdi. Omar ise marka bütünlüğü için her dilde Latin yazımı ("Oshibori") istedi. Karar: site sahibine bırakıldı; önemli olan tek yazımda kalmak.

**Departman kararı:** Çeviri kalitesi iyi. Düzeltilecek iki somut tutarsızlık var: Rusça/Bulgarca yazım ve Arapça ana sayfadaki rakam sırası.

### 5. SEO

**Toplantı tutanağı**
- *Burak (teknik SEO):* "Başlıklar ve açıklamalar bütün dillerde benzersiz, uzunlukları doğru. Kurulum eklentisi yabancı sayfaların yanlış canonical etiketini siliyor ve varsayılan dili İngilizceye bağlıyor. Yapılandırılmış veri her sayfada var."
- *Ines (içerik SEO):* "İki blog yazısında, '05 logo dosyası' ve '09 kolonyalı mendil mi, kokulu havlu mu', 11 dilin hiçbirinde tek bir görsel yok. Bu 22 yazının Google verisinde de görsel yok (`blog/05-logolu-islak-mendil-logo-dosyasi.html`: 0 görsel, ~1.080 kelime). Görselsiz yazı Google'ın görsel sonuçlarına da paylaşım kartına da giremez."
- *Burak:* "Blog sayfası 21 yazıyı tek uzun listede gösteriyor; telefonda sayfa 12.700 px uzunluğunda. Konu başlıkları (ürün, servis, sipariş) olsa hem okur hem Google için daha düzenli olur."
- *Ines:* "Blog kartlarındaki görselin alternatif metni yazının başlığıyla aynı. Bağlantının içinde başlık zaten olduğu için ekran okuyucu başlığı iki kez okuyor. SEO açısından da görseli anlatan bir metin daha faydalı."
- **Anlaşılan:** 05 ve 09 numaralı yazılara görsel eklenmeli. Blog için konu kategorileri düşünülmeli.
- **Ayrışılan:** Kategoriler konusunda Ines "21 yazı için şimdi gerek yok, 30'u geçince" dedi. Karar: düşük öncelik.

**Departman kararı:** Teknik SEO çok iyi. Eksikler içerikte: görselsiz yazılar ve blog düzeni.

### 6. Performans ve teknik altyapı

**Toplantı tutanağı**
- *Emre (performans):* "Ölçümler: ürün sayfası 50–57 KB ve 13–17 istek, blog yazısı 35–43 KB, ana sayfa yaklaşık 240 KB. Bu, sektör ortalamasının çok altında. Hiçbir sayfada konsol hatası yok. 321 sayfada kırık bağlantı ya da kırık görsel yok."
- *Mira (kod kalitesi):* "Ana sayfadaki beş ürün kartı görseli 800 px genişliğinde, ama telefonda 156 px, masaüstünde 193 px gösteriliyor ve küçük boyutlu sürümleri yok. Görseller zaten küçük (webp) olduğu için kazanç az, yine de kolay bir iyileştirme."
- *Emre:* "Tasarım atölyesi ağır: telefonda açılışta 151 istek, 3,37 MB, 121 ayrı betik dosyası. Tek başına `assets/bm12-blank.png` 1,3 MB. Ana sayfa atölyeyi ancak tıklanınca yüklediği için ana siteyi yavaşlatmıyor, ama atölyeyi açan kişi zayıf mobil bağlantıda bekler."
- **Anlaşılan:** Ana site hızlı. Atölye için görsel sıkıştırma ve betik birleştirme önerisi atölye ekibine iletilmeli.
- **Ayrışılan:** Yok.

**Departman kararı:** Performans sitenin en güçlü yanı. Tek öneri atölyenin hafifletilmesi.

### 7. Erişilebilirlik (WCAG 2.2)

**Toplantı tutanağı**
- *Hana (erişilebilirlik uzmanı, ekran okuyucu):* "Otomatik testte (axe, WCAG 2.2 AA) yalnızca renk kontrastı hatası çıktı, başka kural ihlali yok. Bu çok iyi bir sonuç. Kontrast hataları: Türkçe sayfaların üst menüsündeki yeşil 'Hemen Ara' düğmesi, beyaz yazı yeşil (#1fbf5b) zemin üzerinde 2,42:1. Ana sayfada, ürün sayfasında ve blogda aynı. Alt şeritteki WhatsApp yazısı, beyaz yazı koyu yeşil (#128c48) zemin üzerinde 4,31:1; sınır 4,5:1. Pantone yılı kartlarındaki gri yıl yazıları 3,08:1."
- *Yusuf (klavye ve RTL):* "Klavyeyle gezince odak çerçevesi her yerde görünüyor (`en-odak-whatsapp-hero.png`). Ancak 'içeriğe atla' bağlantısı yok. Ürünlere ulaşmak için 16 kez Tab'a basmak gerekiyor."
- *Hana:* "Ana sayfada beş tane aynı 'Ürün sayfası →' bağlantısı ve dört tane 'Bu ürünle fiyat alın' var. Ekran okuyucu bağlantı listesinde bunlar hangisinin hangi ürün olduğu anlaşılmadan sıralanıyor."
- *Yusuf:* "Oshibori bölümündeki kaydırılabilir kart alanı (`div.hl-osk-kl`) klavyeyle odaklanabiliyor ama adı yok; ekran okuyucu yalnızca 'grup' diyor. Arapça ana sayfadaki ters rakamlar ekran okuyucuda doğru okunuyor, sorun görsel. Atölyenin Arapça sürümünde şirket adının sonundaki nokta başa geçmiş ('.İKA Kurumsal...Şti') ve 'HijyenLab'a dön' okunun yönü Arapçada ileriyi gösteriyor (`cok-dil_?lang=ar-390-ilk.png`)."
- **Anlaşılan:** Kontrast hataları birinci sırada. 'İçeriğe atla' bağlantısı ve bağlantı adları kolay düzeltmeler.
- **Ayrışılan:** Hana 'Ürün sayfası →' bağlantılarını orta öncelik istedi. Yusuf kart başlığı hemen üstünde olduğu için düşük dedi. Karar: düşük.

**Departman kararı:** Erişilebilirlik temeli sağlam. Kontrast düzeltmeleriyle WCAG 2.2 AA'ya çok yaklaşılır.

### 8. Dönüşüm ve analitik

**Toplantı tutanağı**
- *Ozan (dönüşüm uzmanı):* "Ziyaretçinin teklif yolu açık: ilk ekranda büyük 'Logonuzla fiyat alın' düğmesi, her ürün kartında 'Bu ürünle fiyat alın', alt şeritte WhatsApp. Form üç alandan oluşuyor; gönderince WhatsApp açılıyor ve mesaj e-postaya da gidiyor. Bunu test ettik (`form-en-bos-gonder.png`)."
- *Clara (analitik):* "Tıklamaların hepsi ölçülüyor. Ancak webmaster talimatı (madde 4.4) GA4'te yalnızca `hl_numune` ve `hl_whatsapp` olaylarını 'önemli etkinlik' olarak işaretletiyor. `hl_form`, `hl_telefon`, `hl_eposta` ve `hl_atolye` işaretlenmezse form ile gelen müşteri reklam raporlarında görünmez."
- *Ozan:* "Yabancı dillerde telefon alanında ülke kodu ipucu yok. Bir Alman ziyaretçi '0170...' yazarsa satış ekibi hangi ülke olduğunu tahmin etmek zorunda kalır. Boş form uyarısı da tarayıcının kendi balonuyla, tarayıcının dilinde çıkıyor."
- **Anlaşılan:** Önemli etkinlik listesi genişletilmeli. Telefon alanına '+49 …' gibi bir örnek eklenmeli.
- **Ayrışılan:** Yok. Formun sade bırakılması bilinçli karar olduğu için alan eklemeyi önermedik.

**Departman kararı:** Yolculuk iyi kurulmuş. Ölçüm raporlarında eksik kalan etkinlikler tamamlanmalı.

### 9. Sosyal medya ve paylaşım

**Toplantı tutanağı**
- *Paula (sosyal medya):* "Paylaşım görseli yalnızca 11 ana sayfaya tanımlanmış. Kurulum eklentisi (`hlk_yoast_yaz`) paylaşım görselini yalnızca `paylasim` alanı olan sayfalara yazıyor; `sayfalar.json`'da bu alan yalnızca 11 ana sayfada var. Kalan 297 ürün ve blog sayfası için ne paylaşım görseli ne de öne çıkan görsel tanımlanıyor. Bir otel müdürü 'Oshibori nedir?' yazısını WhatsApp'ta ya da LinkedIn'de paylaşınca görselsiz, sönük bir bağlantı çıkar."
- *Tarık (görsel içerik):* "Yabancı dillerin 10'u da İngilizce paylaşım görselini kullanıyor (`paylasim-en.jpg`). Arapça, Rusça ya da Yunanca ana sayfa paylaşıldığında görseldeki yazı İngilizce."
- *Paula:* "Sosyal bağlantılarda ve Google şirket bilgisinde yalnızca Instagram ve X var. Kurumlara satış yapan bir firma için en önemli kanal olan LinkedIn yok."
- **Anlaşılan:** Ürün ve blog sayfalarına kendi görselleri paylaşım görseli olarak atanmalı. LinkedIn sayfası açılıp sitenin alt bilgisine ve Google şirket bilgisine eklenmeli.
- **Ayrışılan:** Her dil için ayrı paylaşım görseli konusunda Tarık "en az ar, ru, de" dedi. Paula 11 dilin hepsini istedi. Karar: önce ar, ru, de; sonra diğerleri.

**Departman kararı:** Ana sayfa paylaşımı hazır. Ürün ve blog paylaşımları görselsiz kalıyor; en hızlı kazanç burada.

---

## Firma yönetimi: birleşik bulgular

| No | Departman | Bulgu | Önem |
|---|---|---|---|
| 01 | Erişilebilirlik / İçerik | Arapça ana sayfada ölçü ve aralıklar ters görünüyor, "70–80°C" bölünüyor | yüksek |
| 02 | Sosyal / SEO | 297 ürün ve blog sayfasının paylaşım görseli yok | yüksek |
| 03 | SEO / İçerik | 05 ve 09 numaralı blog yazılarında 11 dilde de görsel yok | yüksek |
| 04 | Erişilebilirlik | Renk kontrastı: "Hemen Ara" 2,42:1, alt şerit WhatsApp 4,31:1, Pantone yılları 3,08:1 | orta |
| 05 | İçerik / SEO | Rusça ve Bulgarcada Oshibori hem Latin hem Kiril harfleriyle yazılıyor | orta |
| 06 | UX | Kiril, Yunan ve Arap harflerinde yazı tipi karışıyor | orta |
| 07 | Mobil / UX | "70–80°C" büyük rakamı telefonda iki satıra bölünüyor (tüm diller) | orta |
| 08 | Sosyal | 10 yabancı dilde paylaşım görseli İngilizce | orta |
| 09 | Sosyal / Strateji | LinkedIn bağlantısı yok | orta |
| 10 | Dönüşüm | GA4 önemli etkinlik listesinde form, telefon, e-posta, atölye yok | orta |
| 11 | Strateji | Yabancı dillerde güven mesajı Türkiye odaklı, giriş cümlesi genel | orta |
| 12 | Strateji / UX | Tasarım atölyesi ana siteden farklı bir marka gibi görünüyor | orta |
| 13 | Performans | Atölye açılışta 3,37 MB, 151 istek, 1,3 MB'lık tek PNG | orta |
| 14 | Erişilebilirlik | "İçeriğe atla" bağlantısı yok | düşük |
| 15 | Erişilebilirlik | Aynı adlı tekrarlanan bağlantılar | düşük |
| 16 | Erişilebilirlik | Adı olmayan odaklanabilir kaydırma alanı | düşük |
| 17 | Erişilebilirlik / SEO | Blog kartı görsel metni başlıkla aynı | düşük |
| 18 | Erişilebilirlik (RTL) | Arapça atölyede nokta ve ok yönü hatası | düşük |
| 19 | Dönüşüm | Yabancı dillerde telefon alanında ülke kodu ipucu yok | düşük |
| 20 | Performans | Ürün kartı görsellerinin küçük boyutlu sürümü yok | düşük |
| 21 | Mobil | Çerez şeridi açıkken alt bilginin altında boş alan | düşük |
| 22 | UX | Ürün sayfası paket görselinde beyaz dikdörtgen | düşük |
| 23 | Mobil | Ölçü düğmelerinde "30×35" tek başına alt satıra düşüyor | düşük |
| 24 | Strateji | Vitrinde zincir paketleri tanınabilir başka binaların önünde | düşük |
| 25 | SEO / UX | Blog listesinde konu kategorileri yok | düşük |

### Bulgu ayrıntıları

**09-meridian-01 · Arapça ana sayfada rakamlar ters görünüyor (yüksek)**
- **Nerede:** `ana-sayfa/ar/` (teslim: `hijyenlab-ana-sayfa-ar.html`).
- **Kanıt:** Ürün kartlarında "المقاسات: 25×25 · 30×25 ..." yazıyor, aynı ölçü ürün sayfasında 25×30 görünüyor (`ar-ana-sayfa-olculer.png`). Sıcak-soğuk bölümündeki büyük rakam "–70 / 80°C" diye iki satıra bölünmüş (`ar-ana-sayfa-sicak-kart.png`). Tarayıcıda harflerin yerini ölçtük: ana sayfada 23 ölçü ve 4 aralık ("70–80", "60–70") ters diziliyor. Ürün ve blog sayfalarında bu rakamlar soldan sağa yazılmaya zorlanmış, onlar doğru (`ar-isitici-aralik-zoom.png`).
- **Öneri:** Ana sayfadaki ölçü ve aralıkları da ürün sayfalarındaki gibi soldan sağa yazılmaya zorlayın. Büyük rakamın satırda bölünmesini engelleyin.

**09-meridian-02 · Ürün ve blog sayfalarının paylaşım görseli yok (yüksek)**
- **Nerede:** Kurulum eklentisi `hijyenlab-kurulum.php`, `hlk_yoast_yaz` (satır 274–281), ve `veri/sayfalar.json`.
- **Kanıt:** 319 kayıttan yalnızca 11 ana sayfada `paylasim` alanı var. Kalan 308 kayıtta (297 ürün ve yazı ile 11 blog ana sayfası) paylaşım görseli ya da öne çıkan görsel atanmıyor.
- **Öneri:** Her sayfanın ilk büyük görselini (ürün fotoğrafı, yazı kapağı) paylaşım ve öne çıkan görsel olarak atayın.

**09-meridian-03 · İki blog yazısında hiç görsel yok (yüksek)**
- **Nerede:** "05 logo dosyası" ve "09 kolonyalı mendil mi, kokulu havlu mu" yazıları, 11 dilin hepsi (22 yazı).
- **Kanıt:** `blog/05-logolu-islak-mendil-logo-dosyasi.html` ve `blog/09-...` dosyalarında görsel sayısı 0. Google'a giden blog yazısı verisinde de görsel alanı yok. Diğer 19 yazının hepsinde en az bir görsel var.
- **Öneri:** Her iki yazıya en az bir konu görseli ekleyin; örneğin logo dosyası türlerini karşılaştıran bir çizim ya da koku seçeneklerini gösteren bir görsel.

**09-meridian-04 · Renk kontrastı yetersiz (orta)**
- **Kanıt:** Otomatik test şunları buldu:
  - Türkçe üst menüdeki "Hemen Ara" düğmesi: beyaz yazı yeşil (#1fbf5b) zemin, 2,42:1. Ana sayfa, `sayfa/rulo-islak-havlu/` ve `sayfa/blog/oshibori-nedir/` sayfalarında aynı.
  - Alt şeritteki WhatsApp düğmesi: beyaz yazı koyu yeşil (#128c48) zemin, 4,31:1 (`sayfa/ar/towel-warmer/`).
  - Pantone yılı yazıları (.yr-m b, .yr-not): gri #8a949e beyaz zemin, 3,08:1.
- **Öneri:** "Hemen Ara" yazısını koyu renk yapın ya da düğmenin yeşilini koyulaştırın (#128c48'den de koyu bir ton). WhatsApp yeşilini biraz koyulaştırın. Gri yazıyı #6b7480 civarına çekin.

**09-meridian-05 · Rusça ve Bulgarcada Oshibori iki farklı yazılıyor (orta)**
- **Kanıt:**
  - Rusça ürün sayfası başlığı "Oshibori с логотипом" (Latin harf), blog başlığı "Что такое осибори?" (Kiril harf). Rusça sayfalarda Kiril yazım 15 kez, Latin yazım 131 kez geçiyor.
  - Bulgarca blog başlığı "Какво е oshibori?" (Latin), ortak cümlede "ошибори" (Kiril).
- **Öneri:** Her dil için tek yazım seçip bütün sayfalarda o yazımı kullanın.

**09-meridian-06 · Yazı tipi karışıyor (orta)**
- **Kanıt:** Blinker yazı tipinde Kiril, Yunan ve Arap harfleri yok. Rusça Oshibori başlığında Latin kelimeler Blinker ile, Rusça kelimeler başka bir yazı tipiyle çıkıyor (`sayfa_ru_oshibori-390-ilk.png`).
- **Öneri:** ru, bg ve el için Kiril ve Yunan harflerini de içeren, Blinker'a benzer bir yazı tipi ekleyin. Arapça için de bir yazı tipi belirleyin.

**09-meridian-07 · Büyük sıcaklık rakamı bölünüyor (orta)**
- **Kanıt:** Telefonda Türkçe ana sayfada "70–" bir satırda, "80°C" alt satırda (`kirp-ana-sayfa-1.jpg`). Arapçada da aynı (`ar-ana-sayfa-sicak-kart.png`).
- **Öneri:** Rakamın satırda bölünmemesini sağlayın ya da telefonda yazı boyutunu küçültün.

**09-meridian-08 · Yabancı dillerde paylaşım görseli İngilizce (orta)**
- **Kanıt:** `sayfalar.json`'da de, fr, es, ru, ro, ar, el, bg ve it ana sayfaları `hijyenlab-paylasim-1200x630-en.jpg` kullanıyor (`paylasim-en.jpg`).
- **Öneri:** Önce ar, ru ve de için kendi dilinde paylaşım görseli hazırlayın, sonra diğer diller için.

**09-meridian-09 · LinkedIn bağlantısı yok (orta)**
- **Kanıt:** Ana sayfa alt bilgisinde yalnızca WhatsApp, Instagram ve X var (`kirp-ana-sayfa-5.jpg`). Google şirket bilgisinde (sameAs) ve eklentideki `other_social_urls` ayarında yalnızca Instagram ve X var.
- **Öneri:** Bir LinkedIn şirket sayfası açın. Bağlantıyı alt bilgiye ve Google şirket bilgisine ekleyin.

**09-meridian-10 · Önemli etkinlik listesi eksik (orta)**
- **Kanıt:** `WEBMASTER_TALIMATI.txt` madde 4.4 yalnızca `hl_numune` ve `hl_whatsapp` olaylarını önemli etkinlik olarak işaretletiyor. Sayfalarda ölçülen ama listede olmayan olaylar: `hl_form`, `hl_telefon`, `hl_eposta`, `hl_atolye`.
- **Öneri:** Bu dört olayı da GA4'te önemli etkinlik olarak işaretleyin.

**09-meridian-11 · Yabancı dillerde güven mesajı Türkiye odaklı (orta)**
- **Kanıt:** de ana sayfa: "Gesunde, hygienische Lösungen. Der Hersteller ..., dem die führenden Hotels und Institutionen der Türkei vertrauen." en: "...chosen by Türkiye's leading hotels and institutions." Bütün dillerde giriş cümlesi "Sağlıklı, hijyenik çözümler" ile başlıyor.
- **Öneri:** Yabancı dillerde giriş cümlesine ihracat yapılan ülke sayısı ya da yabancı müşteri gibi bir kanıt koyun. Genel "sağlıklı, hijyenik" açılışı yerine somut bir fayda yazın.

**09-meridian-12 · Atölye ana siteden farklı görünüyor (orta)**
- **Kanıt:** Atölyede Arial benzeri bir yazı tipi, lacivert ve bordo renkler ve gri-mavi bir logo kullanılıyor (`atolye-de-390.png`, `cok-dil_?lang=ar-390-ilk.png`). Ana site Blinker yazı tipi ve kobalt mavi kullanıyor.
- **Öneri:** Atölye ekibine ana sitenin renk ve yazı tipi bilgilerini verin. En azından logo rengi ve başlık yazı tipi aynı olsun.

**09-meridian-13 · Atölye ağır (orta)**
- **Kanıt:** `cok-dil/?lang=de` telefonda açılırken 151 istek ve 3,37 MB indiriliyor. Sayfada 121 ayrı betik dosyası var. `assets/bm12-blank.png` tek başına 1.327 KB.
- **Öneri:** Büyük PNG'yi webp biçimine çevirin. Betikleri birleştirin ya da yalnızca gerektiğinde yükleyin.

**09-meridian-14 · "İçeriğe atla" bağlantısı yok (düşük)**
- **Kanıt:** `ana-sayfa/en/` sayfasında klavyede ilk Tab logoya gidiyor. Ürün bölümüne ancak 16 Tab'dan sonra ulaşılıyor.
- **Öneri:** Sayfanın en başına, yalnızca klavyeyle odaklanınca görünen bir "İçeriğe atla" bağlantısı ekleyin.

**09-meridian-15 · Aynı adlı tekrarlanan bağlantılar (düşük)**
- **Kanıt:** Ana sayfada 5 kez "Ürün sayfası →" / "Product page →", 4 kez "Bu ürünle fiyat alın" geçiyor.
- **Öneri:** Ekran okuyucu için bağlantı adına ürün adını ekleyin (görünmeyen metinle de olur).

**09-meridian-16 · Adı olmayan kaydırma alanı (düşük)**
- **Kanıt:** Oshibori "kimler için" bölümündeki `div.hl-osk-kl` alanı klavyeyle odaklanıyor (tabindex="0") ama adı da rolü de yok.
- **Öneri:** Alana bir ad verin, örneğin "Oshibori kimler için, kaydırılabilir liste".

**09-meridian-17 · Blog kartı görsel metni başlıkla aynı (düşük)**
- **Kanıt:** `sayfa/en/blog/` kartında görselin metni "How to prepare your logo file for custom-printed wet wipes", hemen altındaki başlık da aynı. Bağlantının içinde ikisi birlikte okunuyor.
- **Öneri:** Kart görselinin metnini boş bırakın ya da görselin içeriğini anlatın.

**09-meridian-18 · Arapça atölyede yön hataları (düşük)**
- **Kanıt:** `cok-dil/?lang=ar` sayfasında şirket adı ".İKA Kurumsal Tedarik Hizmetleri Ltd. Şti" diye görünüyor; nokta başa geçmiş. "← العودة إلى HijyenLab" okunun yönü Arapçada ileriyi gösteriyor (`cok-dil_?lang=ar-390-ilk.png`).
- **Öneri:** Şirket adını soldan sağa yazılmaya zorlayın. Arapçada geri okunu → yönüne çevirin.

**09-meridian-19 · Telefon alanında ülke kodu ipucu yok (düşük)**
- **Kanıt:** en ve ar formunda telefon alanı boş; örnek ya da ipucu yok. Boş gönderimde tarayıcının kendi uyarı balonu çıkıyor (`form-en-bos-gonder.png`).
- **Öneri:** Yabancı dillerde telefon alanına "+49 170 …" gibi bir örnek ekleyin. Alan sayısı aynı kalır.

**09-meridian-20 · Ürün kartı görselleri gereğinden büyük (düşük)**
- **Kanıt:** `site-gorsel/*-logolu-katli-islak-havlu-20x25.webp` ve diğer dört kart görseli 800 px genişliğinde, ekranda 156–193 px gösteriliyor. Bu görsellerin küçük boyutlu sürümü yok.
- **Öneri:** 400 px'lik bir sürüm hazırlayıp telefonda onu gösterin.

**09-meridian-21 · Çerez şeridi açıkken alt boşluk (düşük)**
- **Kanıt:** Telefonda çerez şeridi kapatılmadan sayfanın sonuna inilince alt bilginin altında yaklaşık 290 px boş beyaz alan kalıyor (`tr-ana-mobil-en-alt.png`). Bunu bırakan kural: `html:has(body.hl-cerez-acik){scroll-padding-bottom:min(60vh,420px)}` ve 420 px alt boşluk.
- **Öneri:** Alt boşluğu şeridin gerçek yüksekliğine (yaklaşık 130–200 px) indirin.

**09-meridian-22 · Paket görselinde beyaz dikdörtgen (düşük)**
- **Kanıt:** `sayfa/en/roll-wet-towels/` sayfasının üstündeki paket görseli açık mavi çerçevenin içinde beyaz bir dikdörtgenle duruyor (`sayfa_en_roll-wet-towels-390-ilk.png`).
- **Öneri:** Görseli şeffaf zeminli verin ya da çerçeve rengini beyaz yapın.

**09-meridian-23 · "30×35" alt satıra düşüyor (düşük)**
- **Kanıt:** 390 px'te ürün sayfasındaki dört ölçü düğmesinden "30×35" tek başına ikinci satırda kalıyor (`sayfa_en_roll-wet-towels-390-ilk.png`).
- **Öneri:** Telefonda dört düğmeyi tek satıra sığdırın ya da 2×2 düzene geçin.

**09-meridian-24 · Vitrinde tanınabilir binalar (düşük)**
- **Kanıt:** Tablette İngilizce ana sayfada Sheraton paketi Londra'daki St Pancras binasının fotoğrafının önünde duruyor (`en-ana-768-ilk.png`).
- **Öneri:** Tanınan binalar yerine genel otel ve havuz fotoğrafları kullanın.

**09-meridian-25 · Blog listesinde kategori yok (düşük)**
- **Kanıt:** `sayfa/en/blog/` 21 yazıyı tek uzun listede gösteriyor; telefonda sayfa 12.696 px uzunluğunda. Konuya göre süzme yok.
- **Öneri:** "Ürünler", "Servis", "Sipariş ve tasarım" gibi 3–4 konu başlığı ekleyin.

---

## Öncelik sırasına göre yapılacaklar

1. **Arapça ana sayfadaki rakamları düzeltin (01).** Ürün sayfalarındaki yöntem hazır; ana sayfaya da uygulanacak. Büyük "70–80°C" rakamının bölünmesi de aynı işle (07) bütün dillerde düzelir.
2. **Ürün ve blog sayfalarına paylaşım görseli atayın (02).** Kurulum eklentisi her sayfanın ilk görselini paylaşım ve öne çıkan görsel olarak yazsın.
3. **05 ve 09 numaralı blog yazılarına görsel ekleyin (03).** 11 dil için.
4. **Kontrast düzeltmeleri (04).** "Hemen Ara" düğmesi, WhatsApp yeşili, gri yıl yazıları.
5. **GA4'te önemli etkinlikleri tamamlayın (10).** Form, telefon, e-posta, atölye.
6. **Rusça ve Bulgarcada Oshibori için tek yazım seçin (05).**
7. **Kiril, Yunan ve Arap harfleri için uyumlu yazı tipi ekleyin (06).**
8. **LinkedIn sayfası açıp bağlantıyı ekleyin (09). ar, ru ve de için kendi dilinde paylaşım görseli hazırlayın (08).**
9. **Yabancı dillerde giriş cümlesini güçlendirin (11).** Uluslararası bir kanıt ekleyin.
10. **Atölye ekibine iletin (12, 13, 18):** ana siteyle aynı renk ve yazı tipi, büyük PNG'nin küçültülmesi, Arapçadaki nokta ve ok yönü.
11. **Küçük erişilebilirlik işleri (14, 15, 16, 17):** "İçeriğe atla" bağlantısı, ürün adlı bağlantılar, kaydırma alanına ad, kart görsel metni.
12. **Küçük iyileştirmeler (19–25):** telefon alanı örneği, küçük görsel sürümleri, çerez boşluğu, beyaz dikdörtgen, ölçü düğmeleri, vitrin fotoğrafları, blog kategorileri.
