# Carpathia Labs: Tasarım Atölyesi denetimi (22 Aralık 2026)

## Kimiz

- **Carpathia Labs**: Rumence, Yunanca ve Bulgarca (Balkan pazarı) dil ve yerelleştirme denetçisi. Yerelleştirme, bir arayüzün yalnızca çevrilmesi değil, o ülkenin müşterisine doğal gelecek biçimde uyarlanmasıdır: sayı biçimi, harfler, hitap biçimi, ülke seçimi ve iletişim yolu.
- Sorduğumuz soru şu: Bükreş, Atina veya Sofya'daki bir otel satın almacısı atölyeyi kendi dilinde baştan sona Türkçe kalıntıya, yanlış minimuma ve yanlış iletişim kanalına takılmadan kullanabiliyor mu?
- Kurulun önceki altı site denetimine katıldık. Atölyeye ilk kez bu turda bakıyoruz.

## Nasıl denetledik

- **Ortam:** Yerel önizleme kopyası `wt-pages/cok-dil/`, canlı önizleme adresiyle aynı. Ana sitedeki çerçeve (iframe, sayfanın içine gömülü ikinci sayfa) `cok-dil/yd/?lang=..` adresini açıyor. Dış istekler `d5/ac.js` ile kesildi. Gerçek talep gönderilmedi, WhatsApp'a gidilmedi.
- **Diller:** TR (karşılaştırma için), RO, EL, BG. Ayrıca 1.753 dizgelik (dizge: ekranda görünen tek bir metin parçası) `i18n/ro.js`, `el.js` ve `bg.js` sözlükleri tarandı.
- **Cihazlar:** Telefon 390×844 ve 360×780 (dokunmatik öykünme), tablet 768×1024, masaüstü 1280×900. Tarayıcı dili ayrıca ro-RO, el-GR ve bg-BG olarak da denendi.
- **Adresler:** Doğrudan `cok-dil/?lang=tr|ro|el|bg` (ürün için `&urun=OSHIBORI`). Ana sitede `ana-sayfa/ro/`, `ana-sayfa/el/`, `ana-sayfa/bg/` → `#hl-atolye-uygulama`.
- **Test logoları (kendimiz ürettik):** `TESTCO` yazılı PNG; Rumence `ȘTIRBEȚ` (virgüllü Ș/Ț harfleri); şeffaf zeminli Yunanca `ΚΑΦΕΝΕΊΟ` (vurgulu harf); Kiril `ХОТЕЛ`; SVG `Ţară`; 40×14 px bulanık PNG.
- **Akış:** Logo yükle → onay → arka yüzü boş bırak → koku (hazır kokular ve "Diğer") → teklif formu (minimumun altı 10 koli dahil) → WhatsApp bağlantısı (yakalandı, açılmadı) → PNG/PDF/JPG indirme → numune formu → logosuz teklif → taslak + sayfa yenileme → tarayıcı geri tuşu → tekrar sipariş bağlantısı.
- **Ölçümler:** Sayfa kayması puanı (CLS: içerik yüklenirken öğelerin yer değiştirmesini ölçen puan; 0,1 altı iyi), yana taşma, düğme konumları, çerçeve ve içerik yükseklikleri, indirilen dosyalar.
- **Kanıt klasörü:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/carpathia/` (aşağıda kısaca `ss/`). Betikler `.../scratchpad/d7/carpathia/` klasöründe (`step.js`, `yd.js`, `ifr.js`, `dl.js`, `taslak.js`, `reo2.js` vb.).

## 9 Aralık bulguları bugün (önce → sonra)

Tabloda yalnız bizim alanımıza giren ya da akışta doğrudan denediğimiz bulgular var. AR'ye özgü O10 ile D3 ve D4 bulguları başka denetçilere bırakıldı.

| Kod | 9 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu TR'de 20.000 adet, YD'de 2 palet görünüyordu (yanlış) | RO/EL/BG oshibori: "cel puțin 1 palet (36 baxuri = 9.000 buc.)", "τουλάχιστον 1 παλέτα (36 κιβώτια = 9.000 τεμ.)", "поне 1 палет (36 кашона = 9000 бр.)". Diğer ürünlerde 2 palet (72 koli = 28.800). Kurala uygun. | Düzeldi | `ss/ro-390-koku-OSHIBORI.txt`, `ss/el-390-koku-OSHIBORI.txt`, `ss/bg-390-koku--.txt` |
| Y1 | YD "Diğer" düğmesi "20.000 (50 koli)" diyordu | "Setează 36 de baxuri (1 palet)", "Ορισμός σε 72 κιβώτια (2 παλέτες)", "Задай 72 кашона (2 палета)". Metinle uyumlu. | Düzeldi | aynı dosyalar |
| Y2 | YD'de "1 renk", "Koku:", "koli" Türkçe kalmıştı | Logosuz teklifte "1 culoare / 1 χρώμα / 1 цвят"; teklif adımında "Parfum: / Άρωμα: / Аромат:". **Ama** tekrar sipariş kartında "Koku:" hâlâ Türkçe; indirilen PNG/JPG alt yazısında ürün adı Türkçe (bkz. N4, N5). Konsolda yalnız TR'ye özgü 6 dizge için "eksik çeviri" uyarısı var; bunlar ekranda görünmüyor. | Kısmen | `ss/ro-390-logosuz.png`, `ss/ro-390-tekrar.png`, `ss/ro-bg-jpg-altyazi.png` |
| Y3 | Geri tuşu atölyeden çıkarıyordu | RO ve BG telefon: koku → geri → arka yüz → geri → tasarım (logo duruyor) → geri → önceki sayfa (`ana-sayfa/ro/`). | Düzeldi | `geri.js` çıktısı |
| Y4 | Açılışta içerik zıplıyordu (CLS 1,23) | CLS: RO 1280 0,000; EL 1280 0,000; BG 768 0,000; TR 1280 0,021. | Düzeldi | `ilk.js` çıktısı |
| Y5 | 159 istek, 2,3 MB, 1,3 MB boş ambalaj PNG | 19–20 istek; toplam 2,0 (TR) / 2,19 (RO) / 2,10 MB (EL yd). 1,3 MB PNG artık yok. Ağırlığın çoğu iki JS paketinde (537 KB + 764 KB) ve dil sözlüğünde (EL 274 KB). Sunucu sıkıştırması önizlemede ölçülemedi. | Kısmen | `hiz.js` çıktısı |
| Y6 | Çerçeve sabit yükseklikte, telefonda çift kaydırma, çerez bandı örtüyor | RO 390: çerçeve 717 px, içerik 1.269–1.652 px. EL 360: 663 px, içerik 1.283–1.862 px. BG 1280: 900 px, içerik 1.489 px. Telefonda alt bölümde atölyenin yardım çubuğu, ana sitenin "Continuați pe pagină ↓" düğmesi ve çerez bandı üst üste geliyor. | Duruyor | `ss/ro-390-iframe-2-logo.png`, `ss/el-360-iframe-1.png` |
| Y7 | TR "Fiyatınız" başlığında fiyat yoktu | Fiyat dökümü (ürün, klişe, kargo, toplam) bilgi formundan önce görünüyor. | Düzeldi | `ss/tr-390-teklif.txt` |
| O1 | TR numune formunda kargo bilgisi yoktu | YD (RO/EL/BG) formunda "Mostrele sunt gratuite; costul transportului este suportat de destinatar" var; kurala uygun, kargo günü yazılmamış. TR formunda kargo satırı hâlâ yok. | Duruyor (TR) | `ss/tr-390-numune.png`, `ss/ro-390-numune.png` |
| O2 | 15 gün geçerlilik yalnız JPG'de | TR teklif sonuç ekranında geçerlilik süresi hâlâ yok. Sözlükte RO/EL/BG karşılıkları var ("valabilă 15 zile"). | Duruyor | `ss/tr-390-sonuc.txt` |
| O3 | Sayı biçimi tutarsız | RO "14.400 buc.", EL "14.400 τεμ.", BG "14 400 бр." / "9000 бр.": her biri kendi dilinin kuralına uygun. TR "5.200 adet". | Düzeldi | `ss/*-390-teklif.txt` |
| O4 | Müşteriye teknik iç mesajlar | İndirme mesajları artık nötr ("Imagine descărcată. Atașați-o la e-mail."). EL oshibori ekranında ise "Η τιμή δεν υπολογίζεται χωρίς την τρέχουσα ισοτιμία της Κεντρικής Τράπεζας της Τουρκίας" çıkıyor (bkz. N11). | Kısmen | `dl-el.txt` |
| O5 | Taslakla yenilemede tasarım adımına dönüyor, "Ürün değişti", iki onay düğmesi | TR: aynen duruyor ("Ürün değişti" metni ve iki birincil düğme; işletme adı korunuyor). RO'da daha kötü: firma adı ve koli sayısı da kayboluyor (bkz. N3). | Duruyor | `ss/tr-390-taslak-yenile.png`, `ss/ro-390-taslak-yenile.png` |
| O6 | Küçük görsel uyarısı onay düğmesinin altında | 40×14 px bulanık PNG artık kırpma çerçevesine yönleniyor. "Fotografia nu este clară — lăsați designerul nostru să o pregătească" bağlantısı var, ama "Da, continuați" düğmesinin altında kalıyor (y=575 > y=513). | Kısmen | `ss/ro-390-kucuk.png` |
| O7 | YD formunda minimumun altı koli girilebiliyor, uyarı yok | 10 koli yazınca anında uyarı çıkıyor ("Această cantitate este sub 1 palet…", BG "Това количество е под 1 палет…"). Alan kırmızıya dönmüyor, "Trimiteți" düğmesi etkin kalıyor. Metin aynı palete başka ürün eklenebileceğini söylüyor; bu, 15.12 kararıyla uyumlu. | Kısmen | `ss/ro-390-yd-10koli-gor.png`, `yd-ro.txt` |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | RO 1280×900: y=1.053; EL 1280×900: y=1.077; BG 768×1024: y=1.061; TR y=1.042. İlk ekranı galeri kaplıyor. | Duruyor | `ss/el-1280-ilk.png`, `ss/ro-1280-ilk.png` |
| O9 | Teklif sonucunda üç eşit mavi düğme | TR: tek yeşil "WhatsApp'tan gönder", altında "Paylaş / indir" ve metin bağlantısı olarak "← Düzenle". | Düzeldi | `ss/tr-390-sonuc.txt` |
| O11 | WhatsApp mesajında ürün bedeli satırı yok | TR mesaj metni bu turda yakalanmadı. | Denenemedi | — |
| D1 | Telefonda küçük dokunma alanları | Üstteki e-posta ve web bağlantıları hâlâ 17 px yüksekliğinde (RO/EL/BG/TR 390). | Duruyor | `ss/ro-390-1-ilk.txt` |
| D5 | Ön tabloda "Kargo" sözcüğü yoktu | "Kargo · Türkiye geneli" ve sonuçta "Kargo · İstanbul" görünüyor. | Düzeldi | `ss/tr-390-sonuc.txt` |
| D6 | Galeride gerçek otel markası | EL/RO galerisinde Rixos, Hilton ve Swissôtel duruyor (bkz. N15). | Duruyor (karar konusu) | `ss/el-1280-ilk.png` |
| D7 | YD formunda ülke tarayıcı diline göre seçili | Tarayıcı ro-RO/el-GR/bg-BG iken doğru ülke seçiliyor (România / Ελλάδα / България). Yunanca sayfa İngilizce tarayıcıyla açılınca "Ηνωμένες Πολιτείες" (ABD) seçili geliyor. | Kısmen | `ss/el-360-teklif.png`, `yd-*.txt` |
| D11 | Konsolda eksik çeviri uyarıları | RO/EL/BG'de 6 TR'ye özgü dizge için uyarı sürüyor ("KDV HARİÇ", "Türkiye geneli · Bodrum…"). Ekranda görünmüyorlar. | Kısmen | `if-ro.txt` |

## Yeni bulgular

### Yüksek

**N1. Yabancı dillerde iletişim yolu kurala aykırı: telefon ve WhatsApp öne çıkıyor, e-posta yok.**
- **Kural:** Yabancı dillerde iletişim e-posta ile yapılır, telefon yalnız altbilgide yer alır.
- **Nerede:** `cok-dil/?lang=ro|el|bg` ve ana sitedeki çerçeve. Her adımda, alttaki sabit "Aveți nevoie de ajutor? / Χρειάζεστε βοήθεια; / Нуждаете ли се от помощ?" çubuğu.
- **Ne görüyoruz:**
  - Çubukta yalnız WhatsApp ve telefon düğmesi var. Telefon `tel:+905425699869`; ekran okuyucu etiketinde numara Türk yazımıyla geçiyor: "Sunați HijyenLab la telefon: 0 (542) 569 98 69". E-posta bağlantısı yalnız sayfanın en üstünde duruyor; teklif adımında ekranın dışında kalıyor (y = −217).
  - YD numune formu yalnız "Trimiteți pe WhatsApp / Αποστολή μέσω WhatsApp / Изпратете в WhatsApp" ile gönderiliyor. Formda e-posta alanı da yok.
  - Tekrar sipariş kartında yalnız "Repetați comanda pe WhatsApp" düğmesi var.
- **Kanıt:** `yd-ro.txt` ("help:" satırları), `ss/ro-390-yardim.png`, `ss/el-1280-ilk.png`, `ss/ro-390-numune.png`, `ss/ro-390-tekrar.png`.
- **Öneri:** Yabancı dilde yardım çubuğundaki telefon düğmesini kaldırın; yerine konusu hazır bir "E-mail" düğmesi (`mailto:info@hijyenlab.com`) koyun. Numune formuna e-posta alanı ve "e-posta ile gönder" seçeneği ekleyin. Tekrar siparişte de e-posta yolunu birincil yapın. WhatsApp ikincil bağlantı olarak kalabilir.

**N2. Yunanca ve Bulgarcada "oshibori" yazımı kurala aykırı ve aynı akış içinde üç farklı biçimde geçiyor.**
- **Kural:** EL "Οσιμπόρι", BG "Ошибори".
- **Ne görüyoruz (`?lang=el&urun=OSHIBORI`):**
  - Ürün seçici ve özet kartı: "Oshibori · Βαμβακερή πετσέτα 22,5 × 24,5 cm" (Latin harfli).
  - Teklif başlığı: "Οσιμπόρι (oshibori) · Βαμβακερή πετσέτα…".
  - Numune formu: "Βαμβακερή πετσέτα Οσιμπόρι (oshibori)".
  - İndirilen JPG alt yazısı: "Oshibori · 22,5 × 24,5 cm Pamuk Havlu" (Latin harfli ve Türkçe).
  - BG'de de aynı durum var: "Oshibori · Памучна кърпа" ile "Памучна кърпа Ошибори (oshibori)" yan yana kullanılıyor.
- **Sözlük sayımı:** EL'de 8 dizge Latin "Oshibori/oshibori", yalnız 2 dizge "Οσιμπόρι". BG'de de 8'e 2. Latin kalanlar arasında "Για oshibori με εκτύπωση…", "Επιλέξτε ένα έγκυρο άρωμα oshibori", "Oshibori · Ανοιγμένη πετσέτα:" var. RU sözlüğünde de aynı oran görülüyor (11 Latin, 2 Осибори).
- **Kanıt:** `ss/el-390-koku-OSHIBORI.txt`, `ss/el-360-teklif.png`, `ss/el-390-numune.png`, `ss/el-dl-3-HijyenLab-tasarim-onizleme.jpg`; `node dict.js el "[Oo]shibori" v`.
- **Öneri:** EL/BG/RU sözlüklerinde Latin harfli "Oshibori" geçen 8'er dizgeyi "Οσιμπόρι / Ошибори / Осибори" yapın. Ürün seçici, teklif başlığı, numune formu ve JPG alt yazısı aynı adı kullansın.

### Orta

**N3. Yabancı dilde taslak, teklif formundaki firma adını ve koli sayısını korumuyor.**
- **Nerede:** `?lang=ro`, telefon.
- **Adımlar:** Logo yükle → "Salvarea ciornei" kutusunu işaretle → koku → teklif → firma "Știrbeț SRL", koli 40, ad "Ion" yazıldı, 5 sn beklendi → sayfa yenilendi.
- **Ne oluyor:**
  - Firma alanı boş geliyor, koli sayısı 36'ya dönüyor.
  - Müşteri tasarım adımına dönüyor. Ürün değişmediği halde "Produsul s-a modificat…" yazıyor ve iki birincil düğme görünüyor.
  - Taslak açıklaması ise "Numele firmei, persoana de contact, datele de contact, cantitatea… sunt păstrate" diyor.
  - Aynı denemede TR'de işletme adı korunuyor.
- **Kanıt:** `ss/ro-390-taslak-yenile.png`, `taslak.js` çıktısı (`company:""`, `cartons:"36"`), `taslak-tr.js` çıktısı (`customerName=Deneme Otel`).
- **Öneri:** YD teklif formunun alanlarını (`fqCompany`, `fqName`, `fqEmail`, `fqPhone`, `fqCartons`, `fqCountry`) taslağa ekleyin. Yenilemede kalınan adıma dönün (O5 ile birlikte çözülür).

**N4. İndirilen tasarım görselinde ürün adı Türkçe; Bulgarcada alt yazı iki farklı yazı tipiyle çiziliyor.**
- **Nerede:** Tasarım adımı → "Distribuie / descarcă" → PNG, JPG (RO/EL/BG, 1280).
- **Ne görüyoruz:**
  - Alt yazı RO'da "HijyenLab · Previzualizare — nu este gata de tipar · 25 × 30 cm Rulo Islak Havlu", BG'de "Визуален преглед — не е готов за печат · 25 × 30 cm Rulo Islak Havlu", EL'de "… · Oshibori · 22,5 × 24,5 cm Pamuk Havlu".
  - BG'de Kiril harfler, Latin harflerden belirgin biçimde daha geniş ve kalın bir yedek yazı tipiyle çiziliyor.
  - İndirilen dosyanın adı her dilde "HijyenLab-tasarim-onizleme".
- **Kanıt:** `ss/ro-bg-jpg-altyazi.png`, `ss/el-dl-3-HijyenLab-tasarim-onizleme.jpg`.
- **Öneri:** Alt yazıda ürün adını sayfanın dilinden alın. Görsel çiziminde Kiril ve Yunan harflerini içeren yazı tipini yükleyip kullanın. Dosya adını dile göre verin (ör. `HijyenLab-previzualizare`) ya da dilden bağımsız yapın (`HijyenLab-preview`).

**N5. Tekrar sipariş kartında "Koku:" Türkçe kalmış.**
- **Nerede:** Tekrar sipariş bağlantısı `cok-dil/?lang=ro#tekrar=…` (ve `lang=el`).
- **Ne görüyoruz:** "Șervețel umed rulou 25 × 30 cm · **Koku:** Floare de Flambeau · Cantitatea anterioară: 8.000". EL'de: "… · **Koku:** Άνθος Flambeau · …".
- **Kanıt:** `ss/ro-390-tekrar.png`, `ss/el-390-tekrar.png`, `reo2.js` çıktısı.
- **Öneri:** Bu etiketi sözlükteki "Parfum: / Άρωμα: / Аромат:" karşılığına bağlayın.

**N6. Rumence metin kalitesi: terim, dil bilgisi ve hitap tutarsızlıkları.**
- Aynı uyarı kutusunda iki ayrı koli terimi geçiyor: "sub 1 palet (36 de **cutii**)… numărul de **cutii**". Arayüzün geri kalanında 52 dizge "**bax/baxuri**" kullanıyor (`ss/ro-390-yd-10koli-gor.png`).
- Rumencede 20 ve üstü sayılardan sonra "de" gelir. Ekranda "(36 **baxuri** = 9.000 buc.)" yazıyor, hemen altındaki düğme doğru biçimde "Setează 36 **de** baxuri" diyor (`ss/ro-390-koku-OSHIBORI.txt`).
- Arayüz baştan sona resmî "dumneavoastră" hitabını kullanıyor, ama 7 dizge senli hitapta kalmış: "Setează…", "Distribuie / descarcă", "Distribuie imaginea ofertei", "Creează cu numele meu în text", "Arată idei de logo".
- "Diğer" koku seçeneği "**Altele**" (çoğul, "diğerleri") olarak çevrilmiş; tek bir seçenek için "Alt parfum" daha doğru. "Arată potrivit?" doğal değil; "Vă place cum arată?" önerilir.
- Aynı aracın üç ayrı adı var: ana sitedeki kutuda "Atelierul de design", yedek mesajda "Studioul de design", çerçeve başlığında "Atelier de design" (`ss/ro-390-home-kutu.png`, `ifr0.js` çıktısı). Ürün adı da tutarsız: ana sitede "Șervețele umede **rulate**", atölyede "Șervețel umed **rulou**".
- Olumlu: Rumence harflerin hepsi doğru, virgüllü Ș/Ț kullanılmış. Sözlükte çengelli ş/ţ hatası yok; tek istisna Türk şirket unvanı. Test logosundaki "ȘTIRBEȚ" önizlemede ve PNG'de doğru çiziliyor (`ss/ro-dl-0-…png`).
- **Öneri:** Rumence için tek terim seçin ("bax" veya "cutie"). Sayıdan sonra "de" kuralını şablona ekleyin (≥20 için "de"). Bu 7 dizgeyi resmî hitaba çevirin. Atölyenin adını tek bir biçimde sabitleyin.

**N7. TR teklif ekranında kargo cümlesi ile ayrı kargo satırı birbirini tutmuyor gibi okunuyor.**
- **Nerede:** `?lang=tr` → teklif adımı.
- **Ne görüyoruz:** Dökümde ayrı bir "Kargo · Türkiye geneli 2.600,00 TL" satırı var ve bu tutar toplama ekleniyor. Hemen altında "Kargo Türkiye geneli fiyatla dahildir." yazıyor. Müşteri kargonun iki kez sayıldığını ya da ücretsiz olduğunu düşünebilir. "fiyatla dahildir" ifadesi de dil bilgisi olarak hatalı.
- **Kanıt:** `ss/tr-390-teklif.txt`.
- **Öneri:** "Kargo Türkiye genelinde toplam fiyata dahildir." ya da "Kargo yukarıdaki toplamda gösterilmiştir." gibi tek anlamlı bir cümle kullanın.

### Düşük

**N8. Bulgarca küçük dil bilgisi ve hitap sorunları.**
- Logosuz teklifte "Фон на опаковката: **Бяло / Цветна**". "Фон" eril bir sözcük; doğrusu "Бял / Цветен".
- İndirme menüsünde senli ve sizli hitap karışık: "Изтегли PNG", "Изпрати на екипа ми", "Копирай връзката" yanında "Изпратете в WhatsApp". Sözlükte 13 senli dizge var. Arayüzün geri kalanı resmî "Вие" hitabıyla yazılmış.
- Ölçülerde "cm" kullanılmış (26 dizge). Bulgarca metinde "см" daha doğal; tek dizgede "см" var, yani kendi içinde de tutarsız.
- **Kanıt:** `ss/bg-390-logosuz.png`, `dl-bg.txt`, sözlük taraması.
- **Öneri:** Cinsiyet uyumunu düzeltin, hitabı tek biçime getirin, birimi tek biçimde yazın.

**N9. Yabancı dilde telefon numarası Türkiye içi yazımla gösteriliyor.**
- "0 (542) 569 98 69" (RO/EL/BG etiketleri). Yurt dışından arayan biri baştaki 0 ile numaraya ulaşamaz.
- **Öneri:** Telefon altbilgide kalacaksa uluslararası yazımı kullanın: "+90 542 569 98 69" (bkz. N1).

**N10. Ülke ön seçimi sayfa dilini dikkate almıyor.**
- Yunanca sayfa İngilizce dilli bir tarayıcıda açılınca ülke "Ηνωμένες Πολιτείες" (ABD) olarak seçili geliyor (`ss/el-360-teklif.png`).
- Yunanca konuşan iki pazar var (Yunanistan ve Kıbrıs); Rumence için de Romanya ve Moldova var. Bu yüzden ülke tahmini yanlış olabilir ve müşteri fark etmeyebilir.
- **Öneri:** Tarayıcı ülkesi sayfanın diline uymuyorsa "Alegeți țara / Επιλέξτε χώρα" boş başlasın, ya da seçilen ülke alanın yanında belirgin biçimde gösterilsin.

**N11. Yunanca oshibori ekranında Türkiye Merkez Bankası kur mesajı görünüyor.**
- "Η τιμή δεν υπολογίζεται χωρίς την τρέχουσα ισοτιμία της Κεντρικής Τράπεζας της Τουρκίας." (`dl-el.txt`).
- Önizlemede dış istekler kesildiği için tetikleniyor olabilir; canlıda bu yüzden denenemedi. Yine de yabancı müşteriye fiyat gösterilmeyen bir akışta bu iç bilginin hiç görünmemesi gerekir.
- **Öneri:** YD'de bu mesajı göstermeyin.

**N12. Şeffaf zeminli logo "fotoğraf" yoluna düşüyor.**
- Şeffaf zeminli Yunanca `ΚΑΦΕΝΕΊΟ` PNG'si yüklenince (TR'de de aynı) standart "Σας ικανοποιεί αυτή η εμφάνιση;" kutusu yerine başka bir onay düğmesi çıkıyor. Ayrıca "Το λογότυπο δεν φαίνεται σωστά; Επιλέξτε το λογότυπο στη φωτογραφία" önerisi geliyor ve logonun çevresinde noktalı çerçeve kalıyor.
- Logo ve vurgulu "Ί" harfi doğru çiziliyor.
- **Kanıt:** `ss/crop-el-up-el_png.png` ile `ss/crop-el-up-testco_png.png` karşılaştırması.
- **Öneri:** Şeffaf zeminli düz logoyu fotoğraf saymayın. Önizlemede seçim çerçevesini yalnız odakta gösterin.

**N13. Tekrar sipariş kartında teslim süresi yazmıyor; hemen altında "25 takvim günü" görünüyor.**
- **Kural:** Tekrar siparişte teslim 20 gün.
- **Ne görüyoruz:** Kartta süre yok. Hemen altındaki yeni tasarım bölümünde "Bugün onaylarsanız tahmini teslim: 16 Ocak 2027 (25 takvim günü)" yazıyor (`ss/tr-390-tekrar.png`). Tekrar sipariş veren müşteri 25 günü kendisi için okuyabilir.
- **Öneri:** Karta "Tekrar siparişte tahmini teslim: yaklaşık 20 gün" satırı ekleyin. YD için "20 de zile producție + transport" kalıbını kullanın.

**N14. Ana sitedeki yedek iletişim mesajında boş alanlar var.**
- `ana-sayfa/ro/` atölye kutusundaki yedek WhatsApp mesajı "…Produs:  | Cantitate: " diye bitiyor; iki alan boş.
- **Öneri:** Alanları "Produs: … (completați)" gibi yönlendirici bir metinle verin ya da kaldırın.

**N15. Yabancı dil galerisindeki markalar 15.12 kararındaki listeyle uyuşmuyor.**
- EL/RO atölye galerisinin ilk karesi Rixos (`ss/el-1280-ilk.png`). KARARLAR madde 3 gerçek müşteri işi olarak Sheraton, Hilton ve Swissôtel'i sayıyor ve "Müşterilerimiz için ürettiklerimizden" etiketini istiyor. Atölyedeki başlık ise yalnız "Παραδείγματα σχεδίων / Exemple de design".
- **Öneri:** Hangi markaların ve hangi etiketin atölyede de geçerli olacağını kullanıcıya teyit ettirin. Biz görselleri değiştirmeyi önermiyoruz, yalnız tutarlılığı soruyoruz.

## Güçlü yönler

- **Minimumlar ve süreler RO/EL/BG'de kurala uygun:**
  - En az 1 palet (36 koli). Aynı palette farklı ürün olabilir (15.12 kararı).
  - Özel koku 2 palet; oshiboride 1 palet.
  - "25 de zile producție + transport", baskısız ürün "5 zile".
  - Numunede kargo alıcıya ait, kargo günü yazılmamış.
  - "2 ore" sözü ana sitedeki yedek kutuda duruyor.
- **Harfler ve sayı biçimleri doğru:** Rumence virgüllü Ș/Ț, Yunanca vurgular, Kiril harfler hem arayüzde hem logo önizlemesinde doğru. Sayı biçimi her dilin kendi kuralına uyuyor (RO/EL 14.400, BG 14 400).
- **Ülke listesi yerelleştirilmiş:** Ülke adları her dilde kendi alfabesine göre sıralı, Moldova ("Republica Moldova") ve Kosova listede. Tarayıcı dili ro/el/bg iken ülke doğru ön seçiliyor.
- **9 Aralık'ın en ağır bulguları kapanmış:** K1, Y1, Y3, Y4, Y7 ve O9 düzelmiş. Geri tuşu adım adım çalışıyor, açılışta kayma yok.
- **Taşma yok:** 360, 390, 768 ve 1280 px'te yana taşma yok. Uzun Yunanca başlıklar ("Σχέδιο υγρής πετσέτας και υγρού μαντηλιού…") düzgün kırılıyor.
- **Mesajlar müşteri dilinde:** WhatsApp yardım penceresi ve teklif mesajı müşterinin dilinde hazırlanıyor ("Bună ziua, aș dori să primesc o ofertă de preț… Număr de baxuri: 10 (4.000 buc.)"). Mesaj gönderilmeden önce gösteriliyor.
- **Tekrar sipariş bağlantısı başka dilde de çalışıyor:** Ürün, koku ve önceki adet dolu olarak açılıyor.

## Puan

**7 / 10**

- **Neden yüksek değil:** İki kural ihlali Balkan müşterisini doğrudan etkiliyor: iletişimin e-posta yerine telefon ve WhatsApp ile kurulması (N1) ve Yunanca/Bulgarca oshibori yazımı (N2). Yabancı dildeki taslak, girilen firma bilgisini kaybediyor (N3). Çerçevedeki çift kaydırma (Y6) sürüyor. Türkçe kalıntılar artık ekranda değil, indirilen görselde ve tekrar sipariş kartında (N4, N5).
- **Neden düşük değil:** 9 Aralık'taki kritik minimum hatası ve yüksek önemli dört bulgu düzelmiş. Rakamlar ve süreler RO/EL/BG'de kurala uygun. Harfler ve sayı biçimleri doğru. Akış üç dilde de baştan sona sorunsuz tamamlanıyor.

## Tek cümlelik görüş

Atölye Rumence, Yunanca ve Bulgarcada artık doğru minimum ve sürelerle baştan sona kullanılabiliyor; yayından önce yabancı dilde iletişimi e-postaya çevirmek, Οσιμπόρι/Ошибори yazımını her yerde aynı yapmak ve yabancı dil taslağının firma bilgisini korumasını sağlamak gerekiyor.
