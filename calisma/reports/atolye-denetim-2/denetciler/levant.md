# Tasarım Atölyesi denetimi: Levant Digital

**Tarih:** 22 Aralık 2026
**Denetlenen:** `cok-dil/` önizlemesi (yerel kopya; canlı önizleme adresiyle aynı) ve Arapça ana sayfadaki çerçeve (`ana-sayfa/ar/#hl-atolye-uygulama`, çerçevenin açtığı adres `cok-dil/yd/?lang=ar`).
**Kanıt klasörü:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/levant/` (aşağıda yalnız dosya adı yazılıyor). Test girdileri `.../levant/girdi/` içinde. Test betikleri `.../scratchpad/lev/` içinde (`akis2.js`, `quote2.js`, `svgt.js`, `taslak.js`, `tekrar.js` vb.).

---

## Kimiz

- Arapça konuşan pazarlara, özellikle Körfez ülkelerine (BAE, Suudi Arabistan, Katar, Kuveyt, Umman, Bahreyn) site ve web uygulaması uyarlayan bir ajansız.
- Uzmanlığımız: Arapça metin kalitesi, **sağdan sola (RTL) düzen** (sayfanın aynalanması, okların ve sayıların yönü), Arapça logo ve yazı işleme, Körfez'deki B2B alıcının (otel, restoran, catering) alışkanlıkları.
- Bu denetimde Arapça arayüzü merkeze aldık. Kurallar gereği Türkçeyi de temel adımlarda kontrol ettik, İngilizceyi karşılaştırma için kullandık.

## Nasıl denetledik

- **Araç:** Playwright ile Chromium (tarayıcıyı programla süren test aracı). Dış istekler kesildi; gerçek talep gönderilmedi, WhatsApp açılmadı. WhatsApp'a gidecek mesaj, tarayıcının açmaya çalıştığı adresten okundu.
- **Ekranlar:** telefon 390×844 ve 360×780, tablet 820×1180, masaüstü 1280×900.
- **Diller:** Arapça (ana), Türkçe, İngilizce (karşılaştırma).
- **Giriş yolları:** doğrudan adres (`cok-dil/?lang=ar`, `&urun=OSHIBORI`) ve Arapça ana sayfadaki çerçeve.
- **Test logoları:** "TESTCO" PNG, şeffaf PNG, Latin harfli SVG, **Arapça yazılı SVG** ("فندق الخليج / GULF HOTEL"), Türkçe harfli SVG'ler ve SVG dosyalarında sık görülen yön/dil öznitelikleri (`direction="rtl"`, `xml:lang="ar"`, `unicode-bidi`, `writing-mode`) tek tek eklenmiş türevler.
- **Adımlar:** logo yükle → yerleşim → arka yüz → koku (hazır kokular ve "Diğer") → teklif formu (koli sayısı, ülke, 10 koli denemesi) → WhatsApp mesajı; "Logom yok" yolu; numune formu; tekrar sipariş bağlantısı (`#tekrar=`); taslak saklama + sayfayı yenileme; tarayıcı geri tuşu; yana taşma ölçümü; tarayıcı diline göre ülke seçimi (`ar-AE`, `ar-SA`, `en-US`, `en-GB`).
- **Önizlemeye özgü (bulgu sayılmadı):** yurt dışı formunda "Teklif isteğimi gönder" düğmesi önizlemede kapalı kalıyor (sunucu yok; `/api/lead-capabilities` 404). Bu yüzden yurt dışı talebin gönderilmesi ve gönderim sonrası ekran **önizlemede denenemedi**.

---

## 9 Aralık bulguları bugün (önce → sonra)

Yalnız bizim alanımıza (Arapça, RTL, yurt dışı formu) giren ya da Arapçada yeniden denediğimiz bulgular.

| Kod | 9 Aralık'ta | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku, yabancı dilde "2 palet" | AR oshibori "Diğer": "باليت واحد على الأقل (36 كرتونة = 9,000 قطعة)" ve düğme "اجعلها 36 كرتونة (باليت واحد)". TR: "en az 10.000 adet · Adedi 10.000 yap (40 koli)". Diğer ürünlerde AR 2 palet / 72 koli. Hepsi kurala uygun. | **Düzeldi** | `akis-aroshdiger-390-4.png`, `akis-ardiger-390-4.png`, `akis-trosh-390-4.png` |
| Y1 | AR düğme "اجعل الكمية 20.000 (50 koli)", metinle çelişiyor | Düğme "اجعلها 72 كرتونة (2 باليت)"; metinle aynı. Türkçe "koli" yok. | **Düzeldi** | `akis-ardiger-390-4.png` |
| Y2 | YD'de Türkçe kalıntılar ("1 renk", "Koku:", "koli") | "Logom yok" yolunda "لون واحد / لونان / 3 ألوان" (doğru ikil biçimiyle); teklifte "العطر:"; "koli" yok. **Ama yeni kalıntılar var:** yazı rengi ve arka yüz yazı rengi düğmesinde **"Renk 1"**; tekrar sipariş kartında **"Koku: lemon"**; konsolda 2 eksik çeviri ("Türkiye geneli · Bodrum teslimatta ücretsiz", "Kargo Türkiye geneli fiyatla dahildir…"; ekranda görünmüyor). | **Kısmen** | `ar-logosuz-renk.png`, `ar-yazi-rengi-renk1.png`, `tekrar-ar.png` |
| Y3 | Geri tuşu atölyeden çıkarıyor | AR teklif → Geri → koku → Geri → arka yüz → Geri → tasarım → Geri → önceki sayfa. Adım adım dönüyor. | **Düzeldi** | `geri.js` çıktısı, `geri-ar.png` |
| Y6 | Ana sitede sabit yükseklikli çerçeve, iç içe kaydırma, çerez bandı örtüyor | AR telefonda çerçeve **717 px**, içerik teklif adımında **1.970 px**; masaüstünde çerçeve **900 px**, içerik **1.807 px**. Çerez bandı ve ana sitenin "متابعة التصفح ↓" düğmesi atölyenin yardım çubuğunu ve formu örtüyor. (Kararlarda "telefonda tam ekran atölye" yayından sonraki ilk aya alınmış.) | **Duruyor** | `iframe-ar-390-teklif.png`, `iframe-ar-1280-teklif.png` |
| O3 | Sayı biçimi tutarsız (AR'da "14,400" ve "20.000" aynı ekranda) | Ana akış artık tutarlı "14,400 / 28,800 / 9,000". Ama: ürün adında ondalık **virgül** "22,5 × 24,5 سم" (aynı ekrandaki "14,400" ile karışıyor: Arapça okur "22,5"i yirmi iki bin beş yüz gibi okuyabilir), uyarıda ondalık **nokta** "0.28 باليت", tekrar sipariş kartında Türk biçimi **"3.000"**. | **Kısmen** | `akis-arq-4.txt`, `teklif-ar-390-10koli.png`, `tekrar-ar.png` |
| O5 | Taslaktan dönüşte yanlış adım, yersiz "Ürün değişti", iki onay düğmesi | AR'da aynı: yenileyince tasarım adımı açılıyor, "تغيّر المنتج…" (ürün değişmedi) ve iki onay düğmesi ("تأكيد هذا التخطيط والمتابعة" ve "تأكيد والانتقال إلى الوجه الخلفي"). Ayrıca yurt dışı formunda veri kaybı var (Yeni bulgu 4). | **Duruyor** | `taslak-ar-yenile.png` |
| O7 | YD formunda minimumun altı (10 koli) uyarısız | 10 koli yazınca: "هذه الكمية أقل من باليت واحد (36 كرتونة)…" uyarısı çıkıyor. Alan kırmızıya dönmüyor (`aria-invalid` yok). | **Kısmen** | `teklif-ar-390-10koli.png` |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | AR 1280×900: düğme **y=1.056** (ekran 900); tablet 820×1180: **y=1.036**, ilk ekranda ama en altta. TR 1280: y=1.042. Telefonda ilk ekranda (y=334). | **Duruyor** | `ilk-ar-1280.png`, `ilk-ar-820.png` |
| O10 | AR'da ters oklar, unvanda nokta kayması | Unvan artık `dir="ltr"` ile doğru ("İKA … Ltd. Şti."). İleri/geri düğmeleri doğru ("… ←" devam, "→ العودة" geri). **Duranlar:** üstteki adım çubuğunda oklar **sağı** gösteriyor (akış sağdan sola giderken); galeride "السابق" düğmesi sağda ama oku sola "←", "التالي" solda ama oku sağa "→" (ikisi de içe bakıyor). | **Kısmen** | `ar-1280-adim-oklari-yakin.png`, `ar-1280-galeri-oklari-yakin.png` |
| D7 | Ülke tarayıcı diline göre kendiliğinden seçiliyor | Arapça sayfada bile tarayıcı dili `en-US` ise ülke **"الولايات المتحدة"** (ABD) seçili geliyor (Dubai saat diliminde de). `ar-AE` → BAE, `ar-SA` → S. Arabistan. Yanlış ülke WhatsApp mesajına da giriyor: "الدولة: الولايات المتحدة". Körfez'de yabancı çalışan ve İngilizce telefon kullanan alıcı çok olduğu için risk yüksek. | **Duruyor** | `teklif-ar-390.png`, `quote2.js` çıktısı |
| D10 | "Diğer" kokuda iki daire | Tek radyo düğmesi. | **Düzeldi** | `akis-ardiger-390-4.png` |
| D11 | Konsolda eksik çeviri uyarıları | AR'da 2 uyarı kaldı (bkz. Y2). | **Kısmen** | konsol kaydı |

Diğer 9 Aralık bulguları (Y4 kayma, Y5 hız, Y7 "Fiyatınız" başlığı, O1, O2, O4, O6, O9, O11, D1–D6, D8, D9) bizim uzmanlık alanımız dışında; diğer denetçilere bırakıldı.

---

## Yeni bulgular

### Yüksek

**1. Yabancı dilde (Arapça dahil) yardım çubuğunda telefon düğmesi var, e-posta yok; kural "yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide".**
- Nerede: `cok-dil/?lang=ar` ve çerçeve (`cok-dil/yd/?lang=ar`), her adımda alttaki sabit "هل تحتاجون إلى مساعدة؟" çubuğu. EN'de de aynı.
- Ölçüm: `#contactTelephone` = `tel:+905425699869`, 48×48 px, ekranın altında sabit (AR 390 px'de x=16, y=790). Yanında WhatsApp düğmesi var; e-posta seçeneği yok. Çerçeve içinde de var (`tel=true`).
- Kanıt: `ar-390-yardim-cubugu.png`, `ilk-ar-1280.png`, `yardim.js` çıktısı.
- Öneri: Türkçe dışındaki dillerde telefon düğmesini kaldırın, yerine `mailto:info@hijyenlab.com` düğmesi ("راسلونا عبر البريد الإلكتروني") koyun. WhatsApp ikinci kanal olarak kalabilir.

### Orta

**2. Arapçada ürün adı "Oshibori" Latin harfle yazılıyor; kural "أوشيبوري (Oshibori)".**
- Nerede: ürün seçici, tasarım başlığı, koku adımı, numune formu ("منشفة Oshibori القطنية"), tekrar sipariş kartı ve WhatsApp mesajı.
- Ölçüm: atölye dosyalarında "أوشيبوري" **0 kez** geçiyor; `i18n/ar.js` içinde "Oshibori" 16 kez Latin. Arapça ana sayfa (`ana-sayfa/ar/index.html`) "أوشيبوري" kullanıyor, yani site ile atölye birbirini tutmuyor.
- Kanıt: `ar-ilk.txt`, `osh-ar-1280-tasarim.png` ("Oshibori · منشفة قطنية 22,5 × 24,5 سم").
- Öneri: Arapça sözlükte ilk geçişte "أوشيبوري (Oshibori)", sonra "أوشيبوري" yazın. Örnek: "أوشيبوري (Oshibori) · منشفة قطنية 22٫5 × 24٫5 سم".

**3. Arapça logolarda sık görülen yön/dil öznitelikleri olan SVG dosyaları reddediliyor.**
- Nerede: `cok-dil/?lang=ar` → "تحميل شعار أو صورة".
- Adım ve ölçüm: aynı SVG'yi yalnız bir öznitelik değiştirerek yükledik:
  - Arapça metin, öznitelik yok (`ar-nodir.svg`): açıldı.
  - `direction="rtl"` (`arabic.svg`, `ar-path.svg`, Latin metinle bile): **"تعذّر فتح ملف SVG هذا. يُرجى رفعه بصيغة PNG أو JPG أو PDF."**
  - `xml:lang="ar"`, `unicode-bidi="embed"`, `writing-mode="rl"`: **reddedildi**.
  - Aynı bilgi `style="direction:rtl"` içinde: açıldı. `xml:space="preserve"`: açıldı.
- Neden: `app.js` içindeki SVG öznitelik izin listesinde bu dört öznitelik yok.
- Kanıt: `svg-ar-arabic_svg.png`, `svg-ar-s-lang_svg.png`, `svg-ar-ar-nodir_svg.png`, girdiler `girdi/*.svg`.
- Öneri: `direction`, `unicode-bidi`, `xml:lang`, `lang`, `writing-mode` özniteliklerini izin listesine ekleyin (bunlar betik çalıştırmaz, güvenlik riski yok). Ya da bilinmeyen zararsız öznitelikleri reddetmek yerine silip dosyayı açın.

**4. Yurt dışı formunda taslak açıkken sayfa yenilenince şirket adı ve koli sayısı kayboluyor; ekran ise "bilgileriniz korundu" diyor.**
- Nerede: `?lang=ar` (EN'de de aynı) → taslak saklamayı aç → logo → teklif → şirket adı "Gulf Hotel", koli 40 (alan dışına çıkıldı, 3 sn beklendi) → sayfayı yenile → teklife ilerle.
- Ölçüm: şirket adı **boş**, koli **36**. Ekranda "تم الاحتفاظ ببياناتكم" (bilgileriniz korundu). Aynı deneme TR'de işletme adını koruyor (`customerName` = "Gulf Hotel").
- Kanıt: `taslak-ar-yenile.png`, `taslak.js` / `taslak-en.js` / `taslak-tr.js` çıktısı.
- Öneri: `fqCompany`, `fqName`, `fqEmail`, `fqPhone`, `fqCountry`, `fqCartons` alanlarını da taslağa ekleyin. Eklenene kadar yurt dışı dillerde "bilgileriniz korundu" cümlesini göstermeyin.

**5. Yabancı dilde numune formu yalnız WhatsApp ile gönderiliyor, e-posta alanı yok.**
- Nerede: `?lang=ar` → "اطلبوا عينة مجانية" formu (`#sampleForm`). EN'de de aynı.
- Ölçüm: alanlar ad, telefon, adres, ürün, koku. Tek düğme "إرسال عبر WhatsApp", mesaj `wa.me/905425699869` adresine gidiyor. E-posta ve ülke alanı yok. Kargonun alıcıya ait olduğu doğru yazıyor ("العينات مجانية؛ وتكاليف الشحن على المستلم").
- Kanıt: `numune3.js` çıktısı (mesaj metni), `numune-ar.png`.
- Öneri: Yabancı dillerde e-posta alanı ve ülke seçimi ekleyin. Gönderimi teklif formundaki gibi e-posta/talep kaydı ile yapın; WhatsApp ikinci seçenek olsun.

### Düşük

**6. "Renk 1" Türkçe kalmış.**
- Nerede: AR tasarım → "إضافة نص" → yazı rengi; arka yüz → yazı rengi. Düğmenin `aria-label` değeri Arapça ("لون الطباعة الحالي #C81428"), görünen yazı ise "Renk 1".
- Kanıt: `ar-yazi-rengi-renk1.png`.
- Öneri: "لون 1" (veya "لون الطباعة 1").

**7. Tekrar sipariş kartında Türkçe "Koku:", Türk sayı biçimi ve adetle minimum.**
- Nerede: `cok-dil/?lang=ar#tekrar=…` (bağlantıyı kodun biçimine göre **elle oluşturduk**, çünkü yurt dışı talep önizlemede gönderilemiyor).
- Ölçüm: "Oshibori · Koku: lemon · الكمية السابقة: 3.000"; yeni adet alanında `min=3000`. Yurt dışında en az 1 palet kuralı var, burada palet/koli yok. Gönderim yalnız WhatsApp.
- Kanıt: `tekrar-ar.png`, `tekrar.js` çıktısı.
- Öneri: Yurt dışı dillerde tekrar siparişi koli/palet ile sorun ("عدد الكراتين", en az 36). "Koku:" etiketini çeviriye bağlayın. Sayıyı "3,000" yazın. Gönderim e-postayla olsun.

**8. Ülke listesinin sırası Körfez alıcısı için zor.**
- Nerede: AR teklif formu "الدولة", yaklaşık 195 ülke.
- Ölçüm: Sıralama "ال" takısını hesaba katıyor: "الإمارات", "البحرين", "الكويت", "المملكة العربية السعودية" listenin ilk kısmında dağınık, "قطر" ve "عُمان" çok aşağıda. Hamzalı elif harfleri ayrı gruplar oluşturuyor (آيسلندا, إثيوبيا, أذربيجان…).
- Öneri: Listenin başına Körfez İşbirliği Konseyi ülkelerini (BAE, S. Arabistan, Katar, Kuveyt, Umman, Bahreyn) ayrı bir grup olarak koyun. Geri kalanını `Intl.Collator('ar')` ile sıralayın.

**9. Arapça dil bilgisi ve hitap tutarlılığı.**
- "10 كرتونة" yerine "10 كراتين" (3–10 arası çoğul); "2 باليت" yerine "باليتان".
- Sayfanın genelinde saygılı çoğul hitap var ("اختاروا", "تحتاجون"), ama bazı cümlelerde tekil hitap kullanılmış: "ستختار عدد الكراتين", "يمكنك دمجها".
- Koku kartlarında emoji ile ad arasında boşluk yok ("🌸زهرة Flambeau").
- Kanıt: `teklif-ar-390-10koli.png`, `akis-ardiger-390-4.png`.
- Öneri: Sayıya göre ad biçimini seçen küçük bir yardımcı yazın (1 / 2 / 3–10 / 11+). Hitabı baştan sona çoğul yapın.

**10. WhatsApp penceresindeki "↗" oku RTL'de aynalanmamış.**
- "الانتقال إلى WhatsApp ↗". Küçük bir konu; sağdan sola sayfada "↖" ya da ok olmadan yazılması daha doğal.
- Kanıt: `yardim-wa-ar.png`.

---

## Güçlü yönler

- Sayfa `dir="rtl"`, `lang="ar"` ile doğru açılıyor. Başlık Arapça. Arapça yazı tipi yedekleri tanımlı (Segoe UI, Tahoma, Noto Sans Arabic, Geeza Pro).
- 360, 390, 820 ve 1280 px'de bütün adımlarda **yana taşma yok** (`scrollWidth` = ekran genişliği, ekran dışına çıkan öğe 0).
- E-posta, telefon ve koli alanları RTL sayfada doğru biçimde soldan sağa yazılıyor. Şirket unvanı artık bozulmuyor.
- **Arapça yazı ekleme doğru çalışıyor:** "فندق الخليج 2026" ambalaj önizlemesinde harfler bitişik, sıra doğru, sayı doğru yerde (`ar-arapca-yazi-ekle.png`). Arapça metinli SVG (öznitelik yoksa) sorunsuz açılıyor.
- Arapça çeviri genel olarak doğal ve özenli. İkil biçimi doğru kullanılmış ("لونان"), hitap çoğunlukla saygılı çoğul.
- Yurt dışı kuralları Arapçada doğru: en az 1 palet (36 koli = 14,400 adet), aynı palete farklı ürün eklenebilir, özel koku 2 palet (oshibori 1 palet), numune kargosu alıcıya ait, "25 gün üretim + nakliye teklifte". Fiyat yerine koli/palet ile teklif isteniyor.
- Minimumun altındaki koli sayısında artık anında Arapça uyarı çıkıyor.
- Geri tuşu adım adım çalışıyor. WhatsApp mesajı gönderilmeden önce gösteriliyor ve düzenlenebiliyor.

## Puan

**7 / 10**

- 9 Aralık'taki en ağır Arapça sorunları giderilmiş: yanlış oshibori minimumu, çelişen düğme, Türkçe "koli/renk/Koku", geri tuşu ve unvan. RTL düzeni temiz.
- Puanı düşürenler: yabancı dilde iletişim kuralına üç yerde aykırılık (yardım çubuğundaki telefon, numune formunda yalnız WhatsApp, tekrar siparişte yalnız WhatsApp), oshibori yazım kuralına uyulmaması, Arapça logolarda sık görülen SVG'lerin reddedilmesi, yurt dışı taslağında veri kaybı, ülkenin tarayıcı diline göre yanlış seçilmesi ve RTL'de kalan ters oklar.

## Tek cümlelik görüş

Atölyenin Arapça yüzü artık güvenilir biçimde sağdan sola çalışıyor ve kurallardaki sayılar doğru; Körfez'e açılmadan önce yabancı dilde telefonun yerine e-posta konmalı, "أوشيبوري" yazımı uygulanmalı, Arapça SVG logoların reddedilmesi düzeltilmeli ve ülke ile taslak verisi güvenilir hale getirilmeli.
