# Nordlicht Studio: Tasarım Atölyesi denetimi (Almanca pazar)

**Tarih:** 22 Aralık 2026
**Kanıt klasörü (ekran görüntüleri, indirilen dosyalar):** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/nordlicht/` (aşağıda kısaca `ss/` diye geçer)
**Test betikleri ve metin dökümleri:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/nl/` (`k1.js` … `k26.js`, `txt/de.txt`, `txt/yd-de.txt`)

---

## Kimiz

- Nordlicht Studio, Almanca konuşulan pazar (Almanya, Avusturya, İsviçre) için içerik, kullanılabilirlik ve satış akışı denetçisi.
- Bakış açımız: Almanca konuşan bir otel veya restoran satın almacısı atölyeyi açtığında metin doğal mı, kurallar doğru mu, talep zahmetsiz gidiyor mu?
- Türkçe akışı da (zorunlu kapsam) uçtan uca denedik; Türkçe bulguları ayrıca belirttik.

## Nasıl denetledik

- **Adresler:** doğrudan adres `cok-dil/?lang=de` ve `?lang=tr` (ayrıca `&urun=OSHIBORI`); ana sitedeki çerçeve (iframe: sayfa içine gömülü ikinci sayfa) `ana-sayfa/de/#hl-atolye-uygulama` ve `ana-sayfa/#hl-atolye-uygulama`.
- **Cihaz genişlikleri:** telefon 390 px ve 360 px, tablet 820 px, masaüstü 1280 px (Playwright ile Chromium, ölçek 1). Telefon denemelerinin bir kısmı dokunmatik öykünmeyle yapıldı.
- **Tarayıcı dili:** `de-DE`, `de-CH`, `en-US` ve `tr-TR` ayrı ayrı denendi (ülke kutusunun kendiliğinden seçilmesini görmek için).
- **Test logoları (kendimiz ürettik):** "TESTCO" yazılı PNG, şeffaf zeminli "GRÜNWALD" PNG, SVG, 24×12 px küçük görsel, 120×40 px bulanık görsel.
- **Akış:** logo yükle → yerleşim onayı → arka yüz (boş ve doldurulmuş) → koku (standart ve "Sonstiges/Diğer") → teklif → WhatsApp / JPG / PNG / PDF / yabancı dil teklif formu; numune formu; tekrar sipariş bağlantısı; taslak saklama + sayfa yenileme; tarayıcı geri tuşu; görselsiz teklif; baskısız ürün; ürün danışmanı.
- **Ölçümler:** sayfa kayması (CLS: içeriğin açılışta yer değiştirme puanı), istek sayısı ve boyutu, yükleme düğmesinin ekrandaki konumu, dokunma alanı boyutları, yana taşma, otomatik erişilebilirlik taraması (axe), tarayıcı konsolundaki "eksik çeviri" uyarıları, WhatsApp bağlantılarının çözülmüş metni.
- **Gönderim yok:** hiçbir talep gönderilmedi; dış istekler yardımcı betikte kesildi. WhatsApp mesajları yalnız bağlantı adresinden okundu.
- **Önizlemeye özgü** (sunucu yok: talep kaydı, koku istatistiği, logo arama) davranışlar bulgu sayılmadı.

---

## 9 Aralık bulguları bugün (önce → sonra)

| Kod | 9 Aralık'taki durum | Bugün | Kanıt |
|---|---|---|---|
| K1 | Oshibori özel koku minimumu yanlış (TR 20.000, YD 2 palet) | **Düzeldi** | TR oshibori "Farklı koku en az 10.000 adet · Adedi 10.000 yap (40 koli)"; DE oshibori "mindestens 1 Palette (36 Kartons = 9.000 Stück) · Auf 36 Kartons setzen (1 Palette)". Diğer ürünlerde DE "2 Paletten (72 Kartons)". `ss/trOSHIBORI-390-diger-koku.png`, `ss/deOSHIBORI-1280-5-koku-other.png`, `ss/de-1280-5-koku-other.png` |
| Y1 | YD'de "20.000 yap (50 koli)" düğmesi "2 palet" yazısıyla çelişiyor | **Düzeldi** | DE düğmesi artık "Auf 72 Kartons setzen (2 Paletten)"; teklif formu koliyi 72'ye çekiyor. `ss/de-1280-5-koku-other.png` |
| Y2 | YD'de Türkçe kalıntılar ("1 renk", "Koku:", "koli", eksik çeviri) | **Kısmen** | Düzelen: görselsiz yolda "1 Farbe / 2 Farben / 3 Farben" (`ss/de-390-gorselsiz.png`), teklif adımında "Duft: Zitrone", "Kartons". Duran: DE yardım mesajında "Mein gewählter Duft: **Diğer**"; tekrar sipariş ekranında "**Koku:** Limon"; konsolda 2 eksik anahtar (doğrudan adres), 7 eksik anahtar (ana sitenin kullandığı `yd/` kopyası). Ayrıntı yeni bulgu Y-N3'te. |
| Y3 | Geri tuşu atölyeden çıkarıyor | **Düzeldi** | DE telefon: teklif → Geri → koku → Geri → arka yüz → Geri → tasarım; ilk adımda sayfadan çıkmadan önce tarayıcı uyarısı açılıyor. `k14.js` çıktısı, `ss/de-390-geri1.png`…`geri4.png` |
| Y4 | Açılışta içerik zıplıyor (CLS 1,23 / 0,32) | **Düzeldi** | CLS: DE 1280 px **0**, DE 390 px **0**, DE 360 px **0**, TR 390 px **0,024**, tablet 820 px **0**. `k12.js` |
| Y5 | 159 istek, 2,3 MB; boş ambalaj görseli 1,3 MB | **Kısmen** | İstek sayısı **19**; boş ambalaj artık `bm12-blank.webp` **85 KB**. Ancak JS hâlâ büyük: sıkıştırılmamış ~2,2 MB, gzip ile tahmini ~630 KB (en büyükleri `hl-ertelenen-4.js` 764 KB, `hl-ertelenen-1.js` 537 KB). Yavaş ağ süresi yerel önizlemede ölçülemedi (dosyalar yerelden veriliyor). `k12.js`, `k13.js` |
| Y6 | Ana sitede sabit yükseklikli çerçeve, iç içe kaydırma, çerez bandı örtüyor | **Kısmen** | Ana sitede "Design-Studio im Vollbild öffnen ↗" (tam ekran) bağlantısı var. Ama çerçeve hâlâ sabit: telefonda **717 px**, içerik **1.217–1.720 px** → ikinci kaydırma alanı sürüyor. Telefonda çerez bandı (761–844 px) ve ana sitenin "Weiter auf der Seite ↓" düğmesi atölyenin "Brauchen Sie Hilfe?" çubuğunu örtüyor. `ss/iframe-de-390-1.png`, `ss/iframe-de-390-2-logo.png` |
| Y7 | TR'de "Fiyatınız" başlığı var ama fiyat yok | **Düzeldi** | TR teklif adımında döküm hemen görünüyor (ürün bedeli, klişe, kargo, KDV hariç toplam); ad/telefon sonra isteniyor. `ss/tr-390-6-teklif.png` |
| O1 | TR numune formunda kargo bilgisi yok; "ekibimiz belirler" | **Duruyor** | TR form metni aynı: "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler." Kargo satırı yok. `ss/tr-1280-numune.png` |
| O2 | "15 gün geçerli" yalnız JPG ve WhatsApp'ta | **Duruyor** | TR sonuç ekranında geçerlilik yok; JPG'de ("22.12.2026 · Ön teklif · 15 gün geçerlidir") ve WhatsApp mesajında var. `ss/tr-390-7-sonuc.png`, `ss/tr-teklif.jpg` |
| O3 | Sayı biçimi tutarsız, tekil/çoğul hatası | **Kısmen** | TR WhatsApp "Adet: 5.200", DE "(1 Palette)" düzgün. Yeni tutarsızlık: DE yardım mesajında "Meine gewählte Menge: **28800**" (ayraçsız ve adet olarak; yurt dışı akışı koli kullanıyor). `k8.js` çıktısı |
| O4 | Müşteriye teknik iç mesajlar (istatistik, indirme doğrulanamadı) | **Düzeldi** | Koku → teklif geçişinde istatistik mesajı yok; indirme sonrası "İndirme başlatıldı. Başlamazsa aşağıdaki görseli açıp kaydedin." `k10.js` çıktısı |
| O5 | Taslak geri yüklemede yanlış adım, "Ürün değişti", iki onay düğmesi | **Duruyor** (DE'de daha kötü, bkz. Y-N5) | Teklif adımında yenileme → tasarım adımı; "Das Produkt wurde geändert…" / "Ürün değişti…" ve iki onay düğmesi. TR'de işletme adı korunuyor, **DE'de firma, e-posta ve koli sayısı kayboluyor**. `ss/de-390-taslak-yenile.png`, `ss/tr-390-taslak-yenile.png` |
| O6 | Kalite uyarısı onay düğmesinin altında | **Duruyor** | Bulanık 120×40 px görselde onay düğmesi y=643, "Ihr hochgeladenes Bild ist zu klein…" uyarısı y=754 (altında). `ss/de-390-yukle-bulanik_png.png` |
| O7 | YD formunda minimum altı koli için anında uyarı yok | **Kısmen** | 10 koli yazınca hemen "Diese Menge liegt unter 1 Palette (36 Kartons)…" çıkıyor. Ama form 1–35 koliyi kabul ediyor (kural denetimi yalnız 1–2.000 aralığı). Bkz. Y-N4. `ss/de-1280-7-10koli.png` |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | **Duruyor** | 1280×900'de düğmenin üst kenarı **y=1.077**; tablet 820×1180'de 1.061 (görünüyor); telefonda 370 (görünüyor). `ss/de-1280-ilk-ekran.png` |
| O9 | Teklif sonucunda üç eşit düğme | **Düzeldi** | TR sonuçta tek birincil düğme "WhatsApp'tan gönder" (yeşil, 332×54); JPG/paylaş katlanır bölümde. `ss/tr-390-7-sonuc.png` |
| O10 | AR'de ok yönleri ters | **Düzeldi** (kısa kontrol) | AR koku adımında geri düğmesi "→ العودة…" (sağdan sola yazımda doğru yön). Unvandaki nokta görsel olarak incelenmedi. `ss/ar-1280-4-koku.png` |
| O11 | TR WhatsApp mesajında "Ürün bedeli" satırı yok | **Duruyor** | Mesaj: klişe, kargo, toplam, 15 gün, teklif kodu var; ürün bedeli satırı yok. `k10.js` çıktısı, `ss/tr-390-9-wa.png` |
| D1 | Küçük dokunma alanları | **Kısmen** | Açılır başlıklar artık 44 px. Üstteki e-posta ve web bağlantıları hâlâ **96×17 px**. `k12.js` |
| D2 | Dosya seçicide tür kısıtı yok | **Duruyor** | `#unifiedUpload` `accept=""`. `k12.js` |
| D3 | Yükleme düğmesi Boşluk tuşuyla açılmıyor | **Düzeldi** | Enter ve Boşluk ikisi de dosya seçimini tetikliyor. `k21.js`, `k22.js` |
| D4 | axe notları | **Düzeldi** | DE ilk ekran ve teklif adımında axe ihlali 0. `k23.js` |
| D5 | Ön dökümde kargo satırı yalnız il adı | **Düzeldi** | "Kargo · Türkiye geneli · Bodrum teslimatta ücretsiz"; sonuçta "Kargo · İstanbul". |
| D6 | Galeride gerçek marka logosu | **Kapsam dışı** | Kullanıcı kararı (KARARLAR madde 3: gerçek müşteri işi); logo kullanımı konusu bu denetimin dışında. |
| D7 | Ülke tarayıcı diline göre kendiliğinden seçiliyor | **Kısmen** | Listenin başında "Land wählen" var ama seçim hâlâ otomatik: `de-DE` → Deutschland, `de-CH` → Schweiz (doğru), `en-US` → Vereinigte Staaten. Ülke WhatsApp mesajına da giriyor. `k6.js` çıktısı |
| D8 | Çerçevede atölye başlığı tekrar | **Düzeldi** | Çerçeve içinde atölye başlığı gizli (`header` display:none). |
| D9 | Oshibori "beyaz 3.000, renkli 3.000" tekrarı | **Düzeldi** | "Beyaz zeminde en az 3.000 adet · 250 adet / koli." |
| D10 | "Diğer" kartında çift daire | **Düzeldi** | Tek radyo dairesi. `ss/de-sonstiges-kart.png` |
| D11 | Konsol uyarıları | **Kısmen** | `willReadFrequently` uyarısı görülmedi; eksik çeviri uyarıları sürüyor (bkz. Y2). |

**Özet:** 30 bulgudan 14'ü düzeldi, 8'i kısmen, 7'si duruyor, 1'i kapsam dışı. Kritik bulgu (K1) ve yüksek bulguların çoğu kapanmış.

---

## Yeni bulgular

### Yüksek

**Y-N1 · TR "Diğer" koku: "Adedi 20.000 yap" düğmesine ilk dokunuş boşa gidiyor, müşteri takılıyor (telefon)**
- **Nerede:** `cok-dil/?lang=tr`, telefon 390 px, koku adımı → "Diğer".
- **Adım:** koku adını yaz ("Lavanta") → hemen "Adedi 20.000 yap (50 koli)" düğmesine dokun.
- **Ölçüm:** Yazarken yardım çubuğu ekran dışına çekiliyor (üst kenar 1.192 px). Alan odaktan çıkınca çubuk geri geliyor (üst kenar **783 px**) ve tam düğmenin (üst kenar 782 px) üstüne biniyor. Dokunuş çubuğa gidiyor (`mouseup` → `contactHelpInner`). Adet 5.200'de kalıyor, "Tercihimi onayla ve fiyatı gör" kilitli kalıyor; ekranda "Farklı koku için en az 20.000 adet seçmelisiniz." yazıyor. İkinci dokunuşta çalışıyor. Oshibori'de de aynı (10.000). DE'de aynı mekanizma ölçüldü (çubuk 1.277 → 783 px), ancak DE'de bu düğme zorunlu değil.
- **Kanıt:** `k24.js`, `k25.js` çıktısı; `ss/tr-390-diger-koku.png`, `ss/tr-390-diger-koku-blur.png`
- **Öneri:** Yardım çubuğu geri gelirken içeriği kapatmasın: sayfanın altına çubuk yüksekliği kadar boşluk ekleyin ya da çubuğu odaktan çıktıktan 300–400 ms sonra gösterin. Ek olarak, özel koku adı yazılınca adedi kendiliğinden minimuma yükseltip bunu ekranda söyleyin (yurt dışı formu zaten böyle yapıyor).

**Y-N2 · Yabancı dillerde yardım çubuğunda telefon düğmesi var (kural: yabancı dilde iletişim e-posta, telefon yalnız altbilgide)**
- **Nerede:** `cok-dil/?lang=de` her adımda, sabit "Brauchen Sie Hilfe?" çubuğu; ana sitedeki DE çerçevesinde de.
- **Ölçüm:** Mavi telefon düğmesi 48×48 px, `tel:+905425699869`; erişilebilirlik etiketi "HijyenLab anrufen: **0 (542) 569 98 69**" (Türkiye içi yazım; Almanya'dan bu biçimle aranamaz). E-posta seçeneği çubukta yok.
- **Kanıt:** `ss/de-360-ilk-ekran.png`, `ss/iframe-de-390-2-logo.png`, `txt/de.txt` (`@|HijyenLab anrufen: 0 (542) 569 98 69|Anrufen|`)
- **Öneri:** `lang≠tr` iken telefon düğmesini kaldırıp yerine "E-Mail schreiben" (mailto:info@hijyenlab.com, konu satırı ürün ve adımla dolu) koyun. Numara bir yerde kalacaksa uluslararası biçimde (+90 542 569 98 69) yazın.

**Y-N3 · DE'de müşteriye giden metinlerde Türkçe kalıntılar**
- **Nerede ve ne:**
  1. Yardım WhatsApp mesajı (koku "Sonstiges" seçiliyken): "Mein gewählter Duft: **Diğer**"; yazılan özel koku adı ("Lavendel") mesajda yok. `k8.js` çıktısı.
  2. Tasarım adımında indirilen **PDF'in alt yazısı**: "HijyenLab · Visuelle Vorschau — nicht druckfertig · **25 × 30 cm Rulo Islak Havlu**". `ss/de-pdf-altyazi.png`, `ss/de-HijyenLab-tasarim-onizleme.pdf`
  3. Arka yüz alanlarının örnek metinleri: "**@isletmeniz**", "**www.ornek.com**", "+90 …". `ss/de-1280-arka-acik.png`
  4. Galeri görsellerinin ekran okuyucu etiketi: "Gestaltungsbeispiel 1 · Gerolltes Feuchttuch 25 × 30 cm · **ön yüz**". `txt/de.txt`
  5. Tekrar sipariş ekranı: "Gerolltes Feuchttuch 25 × 30 cm · **Koku:** Limon · Vorherige Menge: 5.200". `ss/tekrar-de.png`
  6. İndirilen dosya adları Türkçe: `HijyenLab-tasarim-onizleme.png/.pdf`.
- **Öneri:** Bu dizgeleri DE sözlüğüne ekleyin (Diğer → "Sonstiges: {Duftname}", "@ihrbetrieb", "www.beispiel.de", "+49 …", "Vorderseite"); PDF alt yazısında ürün adını `HLI18n.t` ile çevirin; dosya adını "HijyenLab-Entwurfsvorschau" yapın. Yayından önce konsoldaki "eksik çeviri" listesini sıfırlayın.

**Y-N4 · DE baskısız ürün ekranı "Mindestens 1 Karton" diyor (kural: yurt dışında en az 1 palet, tek koli satışı yok)**
- **Nerede:** `cok-dil/?lang=de` → "Unbedruckt".
- **Metin:** "Weiße, unbedruckte Verpackung · Duft Flambeau · Keine Druckplattenkosten. **Mindestens 1 Karton.**" Hemen altında: "Die Mindestbestellmenge beträgt 1 Palette (36 Kartons)." Aynı ekranda iki farklı minimum yazıyor.
- **Bağlantılı:** Yurt dışı teklif formu 1–35 koliyi de gönderilebilir kabul ediyor (`foreign-market.js` `cartonError` yalnız 1–2.000 aralığını denetliyor); uyarı çıkıyor ama engel yok. Formda "aynı palete başka ürün" seçeneği olmadığı için 10 kolilik tek ürün talebi kuralın dışına düşüyor.
- **Kanıt:** `ss/de-1280-baskisiz.png`, `ss/de-390-baskisiz.png`, `txt/de.txt` (5-baskisiz), `ss/de-1280-7-10koli.png`
- **Öneri:** YD'de "Mindestens 1 Karton" ifadesini kaldırın ya da "Mindestens 1 Palette (36 Kartons)" yapın. Formda 36 koli altına inildiğinde ya alanı 36'ya yükseltin ya da "Weitere Produkte auf derselben Palette" diye zorunlu bir not alanı açın.

### Orta

**Y-N5 · DE'de taslak saklama açıkken sayfa yenilenince firma, e-posta ve koli sayısı kayboluyor**
- **Adım:** `?lang=de`, telefon → taslak saklamayı aç → teklif adımına geç → Firma "Testhotel GmbH", e-posta, koli 50 → sayfayı yenile.
- **Sonuç:** Tasarım adımına dönüyor; `fqCompany=""`, `fqEmail=""`, `fqCartons=36`. Ekranda ise "Ihre Angaben wurden beibehalten" (bilgileriniz korundu) yazıyor. (TR'de işletme adı korunuyor.)
- **Kanıt:** `k18.js` çıktısı, `ss/de-390-taslak-yenile.png`
- **Öneri:** Yurt dışı form alanlarını taslağa dahil edin ve kalınan adıma geri dönün; korunmayan bilgi varsa "korundu" demeyin.

**Y-N6 · Ana sitedeki DE çerçevesi, doğrudan adresten farklı bir atölye kopyasını açıyor**
- **Nerede:** `ana-sayfa/de/` çerçevesinin adresi `cok-dil/yd/?lang=de`; doğrudan adres `cok-dil/?lang=de`.
- **Ölçüm:** İki klasörde `app.js` (189.207 / 181.130 bayt), `foreign-market.js`, `contact-help.js`, `i18n/de.js` ve `hl-ertelenen-4.js` farklı. `yd/` kopyasında DE konsolunda 7 eksik çeviri anahtarı var ("KDV HARİÇ", "Toplam (KDV hariç)", "Türkiye içi teslim fiyatıdır · TL" gibi), doğrudan adreste 2.
- **Kanıt:** `cmp` karşılaştırması; `y_k7.js` konsol çıktısı; `txt/yd-de.txt`
- **Öneri:** Yayında tek kopya kullanın (KARARLAR madde 1, "tek kaynaktan yeniden kurulum"). En azından iki klasörün aynı commit'ten üretildiğini yayın listesine ekleyin; bu denetimdeki DE bulgularını iki kopyada da doğrulayın.

**Y-N7 · Numune formu yabancı dilde yalnız WhatsApp ile gidiyor; e-posta yolu yok**
- **Nerede:** `?lang=de` → "Kostenlose Muster anfordern".
- **Ölçüm:** Alanlar: Vor- und Nachname, Telefon, Adresse, ürün ve koku kutuları. Gönder düğmesi yalnız "Per WhatsApp senden". Firma adı, ülke ve e-posta alanı yok. Mesaj: "Guten Tag, ich möchte kostenlose Muster anfordern. / Vor- und Nachname… / Adresse: Hauptstr. 1, 10115 Berlin…". "Die Muster sind kostenlos; die Versandkosten trägt der Empfänger." kurala uygun.
- **Kanıt:** `k9.js` çıktısı, `ss/de-1280-numune.png`
- **Öneri:** YD'de e-posta alanı ve "Per E-Mail senden" (mailto veya sunucu formu) ekleyin; firma adı ve ülke alanını ekleyin. Almanca konuşan kurumsal alıcılar iş yazışmasında çoğunlukla e-postayı bekler.

**Y-N8 · DE teklif ekranında e-posta talebi soluk, WhatsApp düğmesi baskın**
- **Nerede:** `?lang=de` teklif adımı, telefon.
- **Ölçüm:** "Angebotsanfrage senden" onay kutusu işaretlenene kadar soluk beyaz; hemen altındaki "Per WhatsApp fragen" tam yeşil ve her zaman etkin. WhatsApp mesajı formdaki ülkeyi (tarayıcıdan otomatik seçilen) de taşıyor: `en-US` tarayıcıda "Land: Vereinigte Staaten".
- **Kanıt:** `ss/de-390-6-teklif.png`, `k6.js` çıktısı
- **Öneri:** YD'de e-posta talebini birincil (petrol #007C91) yapın, WhatsApp'ı ikincil metin bağlantısına indirin; düğme pasifken altına kısa neden yazın ("Bitte Einwilligung bestätigen").

**Y-N9 · TR teklif adımında kargo metni kendisiyle çelişiyor**
- **Nerede:** `?lang=tr` teklif adımı (il seçilmeden önce).
- **Metin:** "Kargo Türkiye geneli **fiyatla dahildir**." Aynı dökümde ayrı satır: "Kargo · Türkiye geneli · Bodrum teslimatta ücretsiz · 2.600,00 TL" ve bu tutar toplama ekleniyor. JPG'de ise "İstanbul için kargo bedeli teklif toplamına dahil edilmiştir." (doğru).
- **Kanıt:** `k5.js tr '' 390 lemon` çıktısı, `ss/tr-390-6-teklif.png`, `ss/tr-teklif.jpg`
- **Öneri:** Cümleyi "Kargo bedeli teklif toplamına eklenir; teslimat ilinizi seçin." yapın.

### Düşük

**Y-N10 · DE metin ve terim pürüzleri**
- Başlık: "Design für Erfrischungstücher und Feuchttücher aus jedem Logobild, das Sie haben" çeviri kokuyor. Öneri: "Ihr Logo auf Erfrischungs- und Feuchttüchern – aus jeder Bilddatei".
- Isıtıcı iki adla geçiyor: ürün listesinde "Heißtuchwärmer BM41", teklif formunda "Ich möchte auch einen **Feuchttuchwärmer**". Ana sitenin DE sayfası "Heißtuchwärmer" kullanıyor; tek ad seçin.
- Baskısız ekranında logo yokken "Nach dem Hinzufügen eines Logos können Sie es … mit den Pfeiltasten verschieben" ipucu görünüyor; baskısız akışta geri düğmesi "← Zurück zur Gestaltung" diyor (tasarım adımı yok). `txt/de.txt` (5-baskisiz)
- DE teklif ekranında "Duft: Zitrone" iki kez (form içinde ve sarı kutuda). `ss/de-390-6-teklif.png`

**Y-N11 · DE yardım mesajında adet koli yerine ham adet olarak**
- "Meine gewählte Menge: 28800": yurt dışı akışı koli ve palet konuşuyor, mesaj adet veriyor ve binlik ayracı yok. Öneri: "72 Kartons (2 Paletten, 28.800 Stück)". `k8.js` çıktısı

**Y-N12 · Tekrar sipariş yalnız TR'de; DE'de bağlantı sunulmuyor**
- TR sonuç ekranında `#tekrar=…` bağlantısı oluşuyor ve DE'de açılınca "Nachbestellung · HL-…" ekranı çalışıyor (`ss/tekrar-de.png`). DE akışında ise bağlantı veren bir ekran yok (teklif kodu yalnız gönderilen talebe ekleniyor; gönderim önizlemede denenemedi). Tekrar sipariş düğmesi de yalnız "Per WhatsApp nachbestellen".
- Öneri: YD talebi gönderildikten sonra teşekkür ekranında tekrar sipariş bağlantısını ve e-posta seçeneğini gösterin.

---

## Güçlü yönler

- Önceki denetimin en ağır konuları kapanmış: oshibori özel koku minimumu (TR 10.000 / YD 1 palet), YD'deki "20.000 (50 koli)" düğmesi, geri tuşu, açılıştaki zıplama, "Fiyatınız" başlığı.
- DE ana akışı (logo → yerleşim → arka yüz → koku → teklif isteği) baştan sona akıcı ve büyük ölçüde doğal Almanca: "Kartonanzahl", "36 Kartons × 400 Stück = 14.400 Stück (1 Palette)", "Produktionszeit 25 Tage. Die Transportzeit wird in Ihrem Angebot genannt." Yurt dışı kuralları (1 palet, karışık palet, özel koku 2 palet / oshibori 1 palet, baskısız 5 gün, numune kargosu alıcıya ait) doğru yerde ve doğru sayılarla yazıyor.
- Sayfa hafiflemiş: 159 istek → 19; boş ambalaj görseli 1,3 MB → 85 KB; CLS 0.
- Hiçbir genişlikte (360, 390, 820, 1280 px) yana taşma yok; axe taramasında ihlal yok; Enter ve Boşluk ile yükleme açılıyor.
- Logo işleme hızlı ve sağlam: PNG ~1,3 sn, SVG ~1,9 sn; şeffaf PNG temiz yerleşiyor; çok küçük görselde kırpma çerçevesi ve "Foto nicht scharf – unser Designer bereitet es vor" seçeneği sunuluyor.
- TR teklif sonucu net: tek birincil WhatsApp düğmesi, JPG profesyonel (tarih, kod, 15 gün, ödeme, teslim süresi); WhatsApp mesajında "Adet: 5.200" ve teklif kodu var.
- Ülke listesi Almanca ve doğru sıralı; `de-CH` tarayıcıda Schweiz, `de-DE`'de Deutschland seçiliyor.

## Puan

**7 / 10**

- Artı: kritik ve yüksek bulguların çoğu kapanmış; DE ana teklif akışı kurallara uygun ve kullanılabilir; hız ve kararlılık belirgin biçimde iyileşmiş.
- Eksi: yabancı dilde kuralla çelişen iki nokta (telefon düğmesi, "Mindestens 1 Karton"), müşteriye giden DE metinlerinde Türkçe kalıntılar (yardım mesajı, PDF alt yazısı, örnek metinler), TR'de özel koku adımında ilk dokunuşun boşa gitmesi, DE taslakta bilgi kaybı ve ana sitenin farklı bir atölye kopyasını açması.

## Tek cümlelik görüş

Atölye 9 Aralık'a göre çok daha sağlam ve Almanca teklif akışı artık satışa hazır, ama yabancı dildeki telefon düğmesi, "Mindestens 1 Karton" çelişkisi, DE'de müşteriye giden Türkçe kalıntılar ve ana sitenin ayrı `yd/` kopyası yayından önce kapatılmalı.
