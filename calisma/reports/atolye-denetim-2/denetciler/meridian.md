# Meridian Erişim: Tasarım Atölyesi erişilebilirlik denetimi (2. tur)

Tarih: 22 Aralık 2026 · Denetçi: Meridian Erişim

Kanıt klasörü (ekran görüntüleri deviceScaleFactor 1, axe çıktıları, erişilebilirlik ağacı dökümleri):
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/meridian/`
Test betikleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/meridian/` (a1, k1–k35)
Aşağıdaki kanıt dosya adları bu iki klasöre göredir.

---

## Kimiz

- Erişilebilirlik denetçisiyiz: klavyeyle kullanım, ekran okuyucu (görme engelli kullanıcının sayfayı sesli dinlemesini sağlayan yazılım), renk karşıtlığı (yazı ile zemin arasındaki açıklık farkı), dokunma hedefi boyutu ve hareket/animasyon.
- Ölçüt olarak WCAG 2.2 AA'yı (uluslararası web erişilebilirlik kuralları) kullandık. Kod yalnız bir davranışın nedenini anlamak için okundu; hiçbir dosya değiştirilmedi, gerçek talep gönderilmedi.

## Nasıl denetledik

- Ortam: yerel önizleme kopyası `cok-dil/`, tarayıcı yardımcısı `d5/ac.js` (dış istekler kesik). Playwright + Chromium.
- Ekranlar: telefon 390×844 ve 360×740 (dokunmatik öykünme ile), 320 px (yüzde 400 yakınlaştırmaya denk), tablet 768×1024, masaüstü 1280×800.
- Diller: TR tam akış; EN, DE, AR (sağdan sola) tam akış; RU otomatik tarama. Ana sitedeki çerçeve (iframe: sayfa içine gömülü ikinci sayfa): `ana-sayfa/#hl-atolye-uygulama` ve `ana-sayfa/en/#hl-atolye-uygulama`.
- Test logoları: kırmızı "TESTCO" PNG, şeffaf PNG, SVG, 24×12 px küçük PNG, bulanık PNG.
- Yapılanlar:
  - Yalnız klavyeyle (Tab, Enter, Boşluk, ok tuşları, Esc) logo yükle → yerleşim → arka yüz → koku → teklif → sonuç.
  - Her adımda axe-core otomatik taraması (WCAG 2.0/2.1/2.2 A-AA + iyi uygulama kuralları), ayrıca çerçeve içinde.
  - Her adımda odağın nereye gittiği, canlı bölgeler (ekran okuyucuya otomatik okunan duyuru alanları), başlık yapısı; Chromium erişilebilirlik ağacı dökümü (ekran okuyucunun gördüğü metin).
  - Yazı karşıtlığı (her görünür metin), metin dışı karşıtlık (simge, alan kenarı), dokunma hedefleri, odağın sabit çubuk/çerez bandı altında kalıp kalmadığı.
  - Hareket azaltma ayarı açık/kapalı karşılaştırması, sayfa kayması (CLS), 320 px'de yana taşma, metin aralığı artırma testi (WCAG 1.4.12).
  - Diyaloglar (WhatsApp mesajı), numune formu, tekrar sipariş bağlantısı (`#tekrar=` kodu), taslak saklama + yenileme, tarayıcı geri tuşu, hatalı form gönderimi (TR ve YD).
- Önizlemeye özgü olanlar (sunucu API'leri, github.io adresi) bulgu sayılmadı.

---

## 9 Aralık bulguları bugün (önce → sonra)

Uzmanlığımız dışındaki bulgular "Kapsam dışı" olarak işaretlendi (ölçmedik, yorum yapmıyoruz). İçine girdiğimiz ve denediğimiz birkaç uzmanlık dışı bulgu kanıtıyla yazıldı.

| Kod | 9 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu yanlış | Uzmanlık dışı | Kapsam dışı | — |
| Y1 | YD "2 palet" metni ile düğme çelişiyor | Uzmanlık dışı | Kapsam dışı | — |
| Y2 | YD'de Türkçe kalan metinler | Uzmanlık dışı. Not: DE ve AR teklif adımının ekran okuyucu ağacında Türkçe metin yok (327 ve 361 düğüm tarandı); konsol hâlâ 2 eksik çeviri uyarısı veriyor (TR kargo cümleleri) | Kapsam dışı | `de390-teklif-axtree.txt`, `ar390-teklif-axtree.txt`, a1.js konsol çıktısı |
| Y3 | Geri tuşu atölyeden çıkarıyor | Teklif → Geri: koku; Geri: arka yüz; Geri: tasarım; her seferinde odak adım başlığına gidiyor. Ancak 4. Geri'de sayfadan çıkılıyor (ilk adım) | Düzeldi | k26.js, `geri-1..4.png` |
| Y4 | Açılışta zıplama (CLS 1,23 / 0,32) | CLS masaüstü **0,021**, telefon **0,025** (iyi sınırı 0,1) | Düzeldi | k27.js |
| Y5 | Yavaş ağda ağır açılış | Uzmanlık dışı | Kapsam dışı | — |
| Y6 | Çerçeve sabit yükseklikte, çift kaydırma, çerez bandı örtüyor | Çerçeve hâlâ sabit: telefonda 717 px, içerik 1.192–2.281 px. Yeni "Sayfaya devam et ↓" düğmesi ve "tam ekranda aç" bağlantısı kaçış yolu sunuyor. Atölyenin kendi başlığı çerçevede gizlenmiş. Ama çerez bandı odaklanan atölye düğmelerini hâlâ **%84** örtüyor (bkz. yeni bulgu 3) | Kısmen | k15.js, k16.js, `cerceve-tr390-3teklif.png`, `cerceve-tr390-ortulen-odak.png` |
| Y7 | "Fiyatınız" başlığı altında fiyat yok | Uzmanlık dışı | Kapsam dışı | — |
| O1–O4 | Numune kargo bilgisi, geçerlilik, sayı biçimi, teknik mesajlar | Uzmanlık dışı | Kapsam dışı | — |
| O5 | Taslak yenilemede tasarım adımına dönüş, "Ürün değişti", iki onay düğmesi | Taslak açık + teklif adımında ad yazıp yenile: yine tasarım adımı ("Size özel ambalaj"), "Ürün değişti" metni var, iki onay düğmesi ("Bu yerleşimi onayla ve devam et" ve "Bu görünümü onayla · Arka yüze geç →"). Yazılan ad korunuyor. Ekran okuyucu kullanıcısı iki benzer düğme arasında seçim yapmak zorunda | Duruyor | k31.js, `taslak-yenile.png` |
| O6 | Kalite uyarısı onay düğmesinin altında | 24×12 px görselde uyarı kutusu hâlâ onay düğmesinin **altında** (DOM'da da sonra; düğme y=414, uyarı y=500). İyileşme: uyarı `role=alert` ile okunuyor, onaya basınca geçiş engelleniyor ve odak uyarıdaki düzeltme düğmesine gidiyor. Ancak uyarı yanlış (bkz. yeni bulgu 4) ve eski "çok küçük, 24×12 piksel" uyarısı artık çıkmıyor | Kısmen | k28.js, k29.js, `kotu-kucuk.png` |
| O7 | YD'de minimum altı koli anında uyarılmıyor | 10 koli yazınca "This is below 1 pallet (36 cartons)…" uyarısı anında, canlı bölgede çıkıyor. Alan `aria-invalid` almıyor, uyarı alana bağlı değil | Kısmen | k32.js, `yd-10koli.png` |
| O8 | Masaüstünde yükleme düğmesi ilk ekranın altında | Uzmanlık dışı. Klavye notu: 1280 px'de "Logo veya görsel yükle" 14. Tab durağı (önünde galeri düğmeleri var) | Kapsam dışı | k1.js |
| O9 | Üç eşit düğme | Uzmanlık dışı | Kapsam dışı | — |
| O10 | AR'da ters oklar, unvanda nokta kayması | İleri düğmeleri "←", geri düğmeleri "→" (sağdan sola için doğru): `approveInk`, `skipEmptyRear`, `backToFront`, `fragranceBack`. Unvan "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." doğru görünüyor | Düzeldi | k14.js, `ar390-ilk.png`, `ar390-koku.png` |
| O11 | WhatsApp mesajında ürün bedeli yok | Uzmanlık dışı | Kapsam dışı | — |
| D1 | Küçük dokunma alanları | Açılır başlıkların çoğu artık 44 px. Kalanlar: üstteki e-posta/web bağlantıları 96×17, arka yüz açılır başlığı 19 px, boyut/döndürme kaydırıcıları 16 px, logo kaldır "×" 18 px genişlik, "Yaklaşık Pantone adayları" 15 px, YD altbilgi bağlantısı 15 px (bkz. yeni bulgu 6) | Kısmen | a1.js, k17.js, k20.js çıktıları, `*-hedef.json` |
| D2 | Dosya seçicide tür kısıtı yok | Uzmanlık dışı | Kapsam dışı | — |
| D3 | Yükleme Boşluk tuşuyla açılmıyor | Enter ve Boşluk ikisi de dosya girişini tetikliyor (3 denemede 6/6 tıklama) | Düzeldi | k3.js |
| D4 | axe: bölge dışı şerit, uygunsuz rol | TR/AR/RU/DE 390 px'de, TR 320/768/1280 px'de, sonuç ekranında, numune formunda, tekrar sipariş ekranında ve çerçeve içinde **0 ihlal**. Yükleme etiketinde "button" rolü kaldırılmış | Düzeldi | `*-axe.json`, k35.js |
| D5–D7, D9, D11 | Kargo satırı, gerçek marka, ülke seçimi, tekrar metin, konsol uyarısı | Uzmanlık dışı | Kapsam dışı | — |
| D8 | Çerçevede şirket başlığı tekrar ediyor | Çerçevede atölye başlığı gizli, doğrudan ürün adımıyla başlıyor | Düzeldi | `cerceve-tr390-1.png` |
| D10 | "Diğer" kokuda iki daire | Tek radyo dairesi var | Düzeldi | `tr390-k-3koku.png` |
| T8 (tavsiye) | Telefonda atölyeyi tam ekran açın | Ana sitede "Tasarım Atölyesi'ni tam ekranda aç" bağlantısı ve "Sayfaya devam et" düğmesi var; çerçeve yine de sabit yükseklikte | Kısmen | k16.js çıktısı |

---

## Yeni bulgular

### Yüksek

**1. Yabancı dillerde sabit yardım çubuğu telefonu birinci kanal yapıyor (kuralla çelişiyor)**
- Nerede: `cok-dil/?lang=en`, `?lang=de` ve ana sitenin EN sayfasındaki çerçeve (`cok-dil/yd/?lang=en`). Bütün adımlarda altta sabit duran "Would you like some help? / Brauchen Sie Hilfe?" çubuğu.
- Ne oluyor: Çubukta iki büyük düğme var: "Prepare WhatsApp help message" ve "Call HijyenLab: 0 (542) 569 98 69" (`tel:+905425699869`). E-posta seçeneği yok. Kural: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide. Kullanıcı kararı 18.12.2026'da da teyit edilmiş (KARARLAR.md: "yabancı dillerde telefon EKLENMEZ").
- Erişilebilirlik yanı: Ekran okuyucu bu düğmeyi yabancı kullanıcıya ulusal biçimde okuyor ("0 (542)…"); +90 yok.
- Kanıt: k34.js çıktısı, `yardim-cubugu-langen.png`, `yardim-cubugu-langde.png`, `yardim-cubugu-ydlangen.png`, `cerceve-en360-ortulen-odak.png`.
- Öneri: Yabancı dillerde telefon düğmesini çubuktan kaldırın ve yerine e-posta düğmesi koyun ("E-mail us", `mailto:info@hijyenlab.com`). WhatsApp'ın yabancı dillerde kalıp kalmayacağını satış ekibi karar listesine göre teyit etsin. Telefon gösterilecekse yalnız altbilgide ve `+90 542 569 98 69` biçiminde olsun.

### Orta

**2. Yabancı dil teklif formunda hata, alanı göstermiyor ve işaretlemiyor**
- Nerede: `?lang=en` (DE'de aynısı) → logo → onay → arka yüz boş → koku → teklif formu. Kutu işaretli, alanlar boş, "Send my quote request".
- Ne oluyor: Hata metni "Enter the company name." formun en altında, düğmenin hemen üstünde, normal yazı renginde (`rgb(11,34,134)`, diğer yazılarla aynı) çıkıyor. Odak düğmede kalıyor; ilgili alan ekranın dışında (y = −139 px). Alan `aria-invalid` almıyor, hata alana bağlanmıyor. Metin `role=status` içinde olduğu için ekran okuyucu bir kez okuyor, ama kullanıcı hangi alana gideceğini bulmak zorunda. Türkçe formda aynı durum çok iyi çözülmüş (odak ilk hatalı alana gidiyor, 4 alan `aria-invalid`, hata metni alana bağlı).
- Kanıt: k32.js çıktısı, `yd-bos-gonder.png`; TR karşılaştırması k5.js, `tr390-5bos-gonder.png`.
- Öneri: TR formundaki doğrulamayı YD formuna da uygulayın: odak ilk hatalı alana gitsin, alan kırmızı kenar + `aria-invalid="true"` alsın, hata metni alanın hemen altında ve `aria-describedby` ile bağlı olsun.

**3. Ana sitedeki çerçevede çerez bandı ve "Sayfaya devam et" düğmesi odaklanan öğeyi örtüyor**
- Nerede: `ana-sayfa/#hl-atolye-uygulama` ve `ana-sayfa/en/#hl-atolye-uygulama`, telefon 390×844 ve 360×740, çerezler henüz kabul edilmemişken.
- Ne oluyor: Klavyeyle Tab'la çerçeveye girildiğinde atölyenin yardım çubuğundaki WhatsApp ve telefon düğmeleri odak aldığında çerez bandının altında kalıyor (%84–85 örtülü; ekranda yalnız odak çerçevesinin üst kenarı görünüyor). Sayfanın kendi öğelerinde de "Sayfaya devam et ↓" yüzen düğmesi odaklanan bağlantıları %4–55 örtüyor ("Tasarım Atölyesi'ni tam ekranda aç" %55, SSS başlıkları %37–42). WCAG 2.4.11 (odak gizlenmemeli). Atölye doğrudan açıldığında bu sorun yok (sayfa altında 81 px boşluk bırakılmış).
- Kanıt: k16.js çıktısı, `cerceve-tr390-ortulen-odak.png`, `cerceve-en360-ortulen-odak.png`.
- Öneri: Çerez bandı açıkken ana sayfanın altına bant yüksekliği kadar `scroll-padding-bottom` verin ve çerçevenin alt sınırını bandın üstünde bitirin. "Sayfaya devam et" düğmesi klavye odağı çerçevenin dışındayken gizlensin, ya da odaklanan öğe düğmenin altına düşünce düğme kenara kaysın.

**4. Küçük görselde yanlış "logonuz görünmüyor" uyarısı**
- Nerede: `?lang=tr`, 24×12 px kırmızı-beyaz PNG (`kucuk.png`) yükle.
- Ne oluyor: Önizlemede logo açıkça kırmızı görünüyor, ama ekran "Logonuz seçili ambalaj zemin rengiyle aynı renkte olduğu için ambalajda görünmüyor" diyor ve "Zemini koyu gri yap" öneriyor. Atölyenin karşıtlık denetimi bu görselde yanlış alarm veriyor; kırmızı logo koyu gri zemine geçerse okunabilirlik bozulur. Onaya basınca geçiş engelleniyor. Görselin gerçek sorunu (çok küçük, bulanık) ise söylenmiyor.
- Kanıt: k28.js, k29.js çıktısı, `kotu-kucuk.png`, `kotu-kucuk-onay.png`.
- Öneri: Görünürlük denetimini yalnız gerçek logo piksellerine göre yapın (çok küçük görselde yumuşatma pikselleri zemin sayılıyor olabilir). Çok küçük görselde önce boyut uyarısını gösterin ("Görsel çok küçük; daha net dosya yükleyin veya WhatsApp'tan gönderin"). Uyarı kutusu onay düğmesinin üstünde dursun.

### Düşük

**5. Yardım çubuğundaki WhatsApp simgesinin karşıtlığı yetersiz**
- Nerede: Bütün adımlar, altta sabit yardım çubuğu (`#contactWhatsApp`).
- Ne oluyor: Beyaz simge WhatsApp yeşili (`#25D366`) üzerinde **1,98:1**. Metin dışı öğeler için en az 3:1 gerekir (WCAG 1.4.11). Teklif sonucundaki "WhatsApp'tan gönder" düğmesi ise aynı yeşilde koyu yazıyla (`#0B2B17`) sorunsuz.
- Kanıt: k6.js ve k33.js çıktısı.
- Öneri: Yeşil zemini koruyun (kural), simgeyi aynı koyu yeşil (`#0B2B17`) yapın; bu yaklaşık 9:1 verir.

**6. Kalan küçük dokunma hedefleri**
- Nerede ve ölçüm (390 px; 320/768/1280'de benzer):
  - Üstteki `info@hijyenlab.com` ve `www.hijyenlab.com`: 96×17.
  - Arka yüz adımında "Arka yüze bilgi veya logo ekle" açılır başlığı: 19 px yüksek, ama 53 px'lik kart gibi görünüyor. Kartın kenarına dokunmak bir şey yapmıyor (k9.js: başlığın 10 px üstüne dokunma → açılmadı; başlığa dokunma → açıldı).
  - "Görsel boyutu, konum…" panelinde boyut ve döndürme kaydırıcıları 16 px yüksek, logo kaldır "×" 18 px geniş, "Yaklaşık Pantone adayları" 15 px, zemin "Değiştir" bağlantısı 15 px.
  - YD teklif adımında altbilgi bağlantısı 15 px (DE, RU, AR).
- Kanıt: a1.js, k17.js, k20.js çıktıları, `tr360-2arka.png`, `tr390-1logo-konum.png`.
- Öneri: Bu öğelere en az 24 px, tercihen 44 px dokunma yüksekliği verin (dolgu ile; görünüm değişmeden). Arka yüz açılır başlığı kartın tamamını kaplasın.

**7. Tasarım düzenleyicide durum bilgisi ekran okuyucuya gitmiyor**
- Nerede: `?lang=tr` → logo → "Görsel boyutu, konum ve diğer detaylar" → "Konum ve renk ayarları".
- Ne oluyor:
  - Logo renk kutuları (Beyaz, Açık mavi, Krem, Lacivert, Bordo, Siyah) bu dosyada hepsi pasif; biri seçiliymiş gibi halka ile çiziliyor. Nedeni ("Bu dosyada renk değiştirme kapalıdır…") altta yazıyor ama kutulara bağlı değil; pasif düğmeler klavyeyle atlandığı için kullanıcı nedenini duymuyor.
  - Hizalama düğmelerinde hangisinin seçili olduğu (`aria-pressed`) bildirilmiyor.
  - Önizleme ok tuşlarıyla kaydırılabiliyor (iyi), ama yeni konum duyurulmuyor.
- Kanıt: k21.js, k22.js, k23.js, k19.js çıktıları, `tr390-1logo-konum.png`.
- Öneri: Seçili renk ve hizalamaya `aria-pressed="true"` verin. Pasif renk grubunu `aria-describedby` ile açıklama metnine bağlayın, ya da grubu tamamen gizleyip yalnız açıklamayı gösterin. Ok tuşuyla kaydırmada kısa bir duyuru ekleyin ("Logo sağa kaydırıldı").

**8. Numune formunda zorunlu alanlar ve hata bağlantısı eksik**
- Nerede: `?lang=tr` → "Önce ürünü görmek ister misiniz? Ücretsiz numune isteyin" → boş formda "WhatsApp ile gönder".
- Ne oluyor: Odak ad alanına gidiyor ve "Adınızı ve soyadınızı yazın." uyarısı okunuyor (iyi). Ama alanlar zorunlu olarak işaretlenmemiş (`required` yok), hatalı alan `aria-invalid` almıyor, hata alana bağlı değil. Ürün ve koku grupları `fieldset/legend` ile doğru gruplanmış.
- Kanıt: k25.js çıktısı, `tr390-numune.png`, `tr390-numune-bos.png`.
- Öneri: Ad, telefon ve adres alanlarına zorunluluk bilgisini ve teklif formundaki aynı hata davranışını ekleyin.

**9. YD gönder düğmesi pasif ama nedeni söylenmiyor**
- Nerede: `?lang=en` teklif formu.
- Ne oluyor: "Send my quote request" düğmesi formdaki onay kutusu işaretlenene kadar pasif ve soluk. Pasif düğmeye Tab ile gidilemiyor; ekran okuyucu kullanıcısı düğmenin neden çalışmadığını öğrenemiyor.
- Kanıt: k32.js çıktısı (`send disabled? [true]`, işaretleyince `false`).
- Öneri: Düğmeyi hep etkin bırakın; basıldığında eksikleri (kutu dahil) 2. bulgudaki gibi gösterin. Ya da düğmenin altına "Göndermek için yukarıdaki kutuyu işaretleyin" yazın ve düğmeye bağlayın.

**10. Ana eyleme atlama yolu yok (klavye)**
- Nerede: `?lang=tr`, 1280 px.
- Ne oluyor: Sayfa başında "içeriğe atla" bağlantısı yok. "Logo veya görsel yükle" 14. Tab durağı; önünde başlık bağlantıları, teslim yeri, numune, galeri (ön/arka, önceki/sonraki, durdur), ürün seçimi var.
- Kanıt: k1.js çıktısı.
- Öneri: İlk Tab'da görünen "Logo yüklemeye geç" bağlantısı ekleyin.

---

## Güçlü yönler

- Otomatik taramada **0 ihlal**: TR, AR, RU, DE; 320, 360, 390, 768, 1280 px; tasarım, arka yüz, koku, teklif, sonuç, numune, tekrar sipariş; çerçeve içinde de.
- Odak yönetimi örnek düzeyde: her adım geçişinde odak yeni adımın başlığına gidiyor ("Size özel ambalaj", "Arka yüz", "Hangi kokuyu tercih edersiniz?", "Fiyatınız", "Tasarım ve teklif önizlemesi"). Geri tuşu adım adım çalışıyor ve odak yine başlığa gidiyor.
- Canlı bölgeler doğru: "Logo yüklendi.", "Tasarım önizlemenizi onayladınız." gibi duyurular kısa ve gereksiz tekrar yok.
- TR teklif formu çok iyi: boş gönderimde odak ilk hatalı alana gidiyor, 4 alan `aria-invalid`, hata metni alana bağlı; telefon hatası da aynı. Etiketler ve otomatik doldurma ipuçları (`organization`, `name`, `tel`, `email`, `country`) doğru.
- Klavye: bütün akış Tab/Enter/Boşluk ile tamamlanıyor; koku seçimi ok tuşlarıyla; odak çerçevesi 3 px kobalt, her yerde görünür. Yükleme Enter ve Boşluk ile açılıyor.
- Sürükleme gerektirmiyor: logo konumu ok tuşları ve 6 hizalama düğmesiyle de ayarlanıyor (WCAG 2.5.7).
- Diyalog (WhatsApp mesajı) tarayıcının yerleşik kipli penceresi: odak içeride kalıyor, Esc kapatıyor, odak açan düğmeye dönüyor.
- Karşıtlık: bütün görünür yazılar 4,5:1 (büyük yazı 3:1) sınırını geçiyor; form alanı kenarları 3,5–3,7:1.
- Hareket: galeri otomatik gösteriminin "Durdur" düğmesi var; "hareket azaltma" açıkken otomatik gösterim kapanıyor ve bunu yazıyor, önizleme animasyonu çalışmıyor. Sayfa kayması 0,021–0,025.
- 320 px'de ve metin aralığı artırıldığında (TR ve DE) hiçbir adımda yana taşma veya kesilen düğme yok.
- Doğrudan açılışta sabit yardım çubuğu hiçbir odaklanan öğeyi örtmüyor (sayfa altında 81 px boşluk).
- Sağdan sola (AR) düzen ve oklar doğru; ekran okuyucu ağacı DE ve AR teklif adımında tamamen o dilde. `lang` ve `dir` her dilde doğru.

## Puan

**8 / 10**

Gerekçe: Atölye erişilebilirlik açısından 9 Aralık'a göre belirgin biçimde ilerlemiş. Klavye, odak yönetimi, karşıtlık, hareket azaltma ve TR form doğrulaması iyi düzeyde; otomatik taramada hiç ihlal yok; geri tuşu ve sayfa kayması düzelmiş. Puanı düşürenler: yabancı dil yardım çubuğunun telefon kuralıyla çelişmesi, YD formunun hata yönetiminin TR'nin gerisinde kalması, ana site çerçevesinde odağın çerez bandı altında kalması, küçük görselde yanlış karşıtlık uyarısı ve kalan küçük dokunma hedefleri.

## Tek cümlelik görüş

Atölye artık klavye ve ekran okuyucuyla baştan sona kullanılabiliyor; yayından önce yabancı dil yardım çubuğundaki telefonu e-postayla değiştirin, YD formuna TR'deki hata davranışını taşıyın ve çerçevede çerez bandının odağı örtmesini giderin.
