# Tasarım Atölyesi denetimi: Ibérica Web

**Tarih:** 22 Aralık 2026
**Denetlenen:** `cok-dil/` önizlemesi (yerel kopya, canlı önizlemeyle aynı), `?lang=es` ve `?lang=it` ağırlıklı, TR kontrol için. Ana sitedeki çerçeve: `ana-sayfa/es/#hl-atolye-uygulama`, `ana-sayfa/it/#hl-atolye-uygulama`.
**Kanıt klasörü:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/iberica/` (aşağıda yalnız dosya adı yazılıyor).
**Test betikleri ve çıktıları:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/iberica/` (`e1.js` … `e10.js`, çıktılar `e1-es.txt`, `e1-it.txt` vb.).

---

## Kimiz

- İspanya ve İtalya pazarına (ayrıca Latin Amerika İspanyolcasına) web sitesi ve web uygulaması yerelleştiren bir ajansız.
- Baktığımız şey: İspanyol ya da İtalyan bir otel/restoran satın almacısı atölyeyi açtığında metin doğal mı, hitap tutarlı mı, sayılar ve birimler yerel alışkanlığa uygun mu, iletişim yolu kurallara uygun mu, Türkçe kalıntı var mı, ve akış baştan sona çalışıyor mu.

## Nasıl denetledik

- **Araç:** Playwright + Chromium, tarayıcı yardımcısı `d5/ac.js` (dış istekleri keser, gerçek talep gitmez). Ekran ölçeği 1. WhatsApp bağlantıları yakalandı, açılmadı.
- **Ekranlar:** telefon 390×844 ve 360×740, tablet 768×1024, masaüstü 1280×800.
- **Diller:** ES ve IT uçtan uca. TR bir kez uçtan uca (karşılaştırma için). Tarayıcı dili `es-ES`, `es-MX`, `it-IT` olarak ayrıca denendi (dilin ve ülkenin kendiliğinden seçilmesi).
- **Test logoları:** "TESTCO" PNG, şeffaf PNG ("HOTEL SOL"), SVG ("TRATTORIA"), 40×16 px küçük görsel, 120×48 px bulanık görsel, metin dosyası (.txt). Yazıyla tasarımda İspanyolca/İtalyanca harfler: "Peña Ñandú Café", "Caffè Città Però".
- **Adımlar:** logo yükle → yerleşim onayı → arka yüz → koku ("Otro/Altro" özel koku dahil) → teklif formu (koli sayısı, ülke, 10 koli denemesi) → "Preguntar por WhatsApp / Chiedi su WhatsApp" mesajı → tasarım PNG/PDF indirme → numune formu → "No tengo logotipo / Non ho un logo" yolları → taslak saklama + sayfa yenileme → tarayıcı geri tuşu → oshibori (`&urun=OSHIBORI`) → ana sitedeki çerçeve.
- **Ayrıca:** ES ve IT sözlük dosyalarında (`cok-dil/i18n/es.js`, `it.js`, her biri 1.753 kayıt) hitap biçimi ve terim taraması (`dict.js`). Sayfa kayması (CLS: sayfa açılırken içeriğin ne kadar zıpladığı; 0,1 altı iyi) ve en büyük içeriğin görünme süresi (LCP) ölçüldü.
- **Denenemeyenler (önizlemeye özgü):** yurt dışı teklif formunun gönderilmesi ("Enviar mi solicitud de presupuesto" önizlemede kapalı geliyor), dolayısıyla yurt dışında gönderim sonrası ekran ve tekrar sipariş bağlantısı; koku istatistiği; logo arama. Gerçek iOS Safari ve gerçek telefon klavyesi denenmedi.

---

## 9 Aralık bulguları bugün (önce → sonra)

Yalnız bizim alanımıza (yabancı dil, özellikle ES/IT akışı) giren bulgular. AR'a özgü O10 ve yalnız TR'ye ait O2, O9, O11, D1, D3–D5, D9, D11 bu raporda yok.

| Kod | 9 Aralık'ta | Bugün (ES/IT) | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu YD'de 2 palet (yanlış) | ES oshibori: "al menos 1 palé (36 cajas = 9000 uds.) · Fijar en 36 cajas (1 palé)". IT: "almeno 1 pallet (36 cartoni = 9000 pz)". Düğmeye basınca teklifte 36 koli geliyor. Diğer ürünlerde 2 palet (72 koli) doğru | **Düzeldi** | `out-es-osh.txt`, `out-it-osh.txt`, `es-390-ozelkoku-teklif.png` |
| Y1 | YD "Diğer" düğmesi 20.000 adede ve Türkçe "koli"ye yönlendiriyordu | ES "Fijar en 72 cajas (2 palés)", IT "Imposta 72 cartoni (2 pallet)". Basınca teklifte 72 koli seçili; 36'ya düşürünce tekrar 72'ye çıkıyor | **Düzeldi** | `es-390-4b-diger.png`, `it-390-4b-diger.png` |
| Y2 | YD'de "1 renk", "Koku:", "koli" Türkçe kalmış | ES/IT ilk ekran, "No tengo logotipo", yazıyla tasarım, logo fikirleri, tasarım, arka yüz, koku, teklif, numune adımlarında ekranda Türkçe kalan metin yok. Konsolda hâlâ 2 "eksik çeviri" uyarısı var (gizli TR kargo bloğu: "Türkiye geneli · Bodrum teslimatta ücretsiz", "Kargo Türkiye geneli fiyatla dahildir…"). Ancak indirilen PDF'te Türkçe ürün adı çıkıyor (yeni bulgu Y-2) | **Kısmen** | `e1-es.txt`, `e1-it.txt`, `e10.js` çıktısı |
| Y3 | Geri tuşu atölyeden çıkarıyordu | ES/IT teklif → geri: koku; geri: arka yüz; geri: tasarım (logo ve yazılan firma adı korunuyor); bir kez daha geri: tarayıcı "sayfadan ayrılma" uyarısı. Ana sitedeki çerçevede de geri tuşu koku adımına dönüyor | **Düzeldi** | `e4-es.txt`, `es-390-geri-1…3.png`, `e3.txt` |
| Y4 | Açılışta kayma puanı masaüstü 1,23 / telefon 0,32 | ES 390: CLS 0,000, LCP 0,33 sn. IT 390: 0,001 / 0,39 sn. ES 1280: 0,000 / 0,53 sn. IT 1280: 0,000 / 0,61 sn | **Düzeldi** | `e8.js` çıktısı |
| Y6 | Çerçeve sabit yükseklikli, ikinci kaydırma, çerez bandı örtüyor | `ana-sayfa/es/` 390 px: çerçeve 717 px, teklif adımında içerik 2.002 px. `ana-sayfa/it/` 1280 px: çerçeve 800 px, içerik 1.800 px. Çerez bandı ve "Seguir en la página ↓" düğmesi çerçevenin altını ve atölyenin yardım çubuğunu örtüyor | **Duruyor** (karar 28: yayından sonraki ilk ay) | `ifr-es-390-teklif.png`, `e3.txt` |
| Y7 | "Fiyatınız" başlığı ama fiyat yok | TR'de fiyat dökümü kişisel bilgiler yazılmadan görünüyor (il seçilince toplam geliyor). YD'de teklif adımı "Solicitud de presupuesto / Richiesta di preventivo" başlığıyla doğru adlandırılmış | **Düzeldi** | `t3-tr.txt` |
| O1 | Numune formu: "ekibimiz belirler" cümlesi seçimi önemsiz gösteriyor (YD kargo cümlesi kurala uygundu) | ES/IT kargo cümlesi doğru: "La muestra es gratuita; los gastos de envío corren a cargo del destinatario" / "le spese di spedizione sono a carico del destinatario". Ama form ürün ve koku seçtirirken üstte hâlâ "Nuestro equipo decidirá de qué productos y fragancias le enviamos muestras" / "Il nostro team stabilisce di quali prodotti e profumi inviare i campioni" yazıyor | **Kısmen** | `es-390-numune.png`, `e7.js` çıktısı |
| O3 | Sayı biçimi tutarsız | ES: "14.400", "28.800", "9000" (dört basamaklı sayıyı ayırmamak İspanyolca yazım kuralına uygun). IT: "14.400 pz" ile "9000 pz" aynı ekranda; İtalyancada "9.000" beklenir (yeni bulgu D-2) | **Kısmen** | `out-it-osh.txt` |
| O4 | Müşteriye teknik iç mesajlar | ES "Descarga del PDF iniciada. No es un archivo listo para imprimir.", IT "Download avviato. Non è un file pronto per la stampa." Nötr. Koku istatistiği uyarısı ES/IT teklif adımında görülmedi | **Düzeldi** | `e6-es.txt`, `e6-it.txt` |
| O5 | Taslakla yenilemede tasarım adımına dönüş, yanlış "Ürün değişti", iki onay düğmesi | ES/IT aynen sürüyor: teklif adımında yenileyince tasarım adımı açılıyor, "El producto ha cambiado… / Il prodotto è cambiato…" yazıyor, "Aprobar esta disposición y continuar" ve "Aprobar esta vista · Pasar al reverso →" iki düğme birlikte. Ayrıca yurt dışı form bilgileri kayboluyor (yeni bulgu O-1) | **Duruyor** | `es-390-taslak-reload.png`, `e4-es.txt`, `e4-it.txt` |
| O6 | Küçük görsel uyarısı onay düğmesinin altında | ES 40×16 px: onay düğmesi y=643, uyarı y=729. IT: 673 / 784. Uyarı metni iyi çevrilmiş ve piksel ölçüsü veriyor, ama yeri değişmemiş. (25 MB fotoğraf modeli penceresi denenmedi) | **Duruyor** | `e2-es.txt`, `es-390-girdi-kucuk_png.png` |
| O7 | YD koli sayısı minimumun altına anında uyarısız girilebiliyordu | 10 koli yazınca "10 cajas × 400 unidades = 4000 unidades (0,28 palés)" ve kırmızı uyarı: IT "Questa quantità è inferiore a 1 pallet (36 cartoni). Potete combinarla con altri prodotti…" | **Düzeldi** | `it-390-5b-10koli.png` |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | ES 1280×800: y=967; 768×1024: y=1.061. İlk ekranı yine örnek galerisi kaplıyor. Telefonda ilk ekranda (ES y=370, IT y=398) | **Duruyor** | `es-1280-1-ilk.png`, `e3.txt` |
| D2 | Hata mesajı "PNG, JPG veya PDF" diyor, SVG'yi saymıyor | ES metin dosyası: "Vuelva a seleccionarlo como PNG, JPG o PDF." (SVG yok; SVG yüklemesi sorunsuz çalışıyor). Mesaj sayfada iki yerde birden çıkıyor (y=161 ve y=892) | **Duruyor** | `e2-es.txt`, `es-390-girdi-metin_txt.png` |
| D6 | Galeride gerçek otel markası | Kullanıcı kararı (KARARLAR 3): gerçek müşteri işi, etiket "Müşterilerimiz için ürettiklerimizden". Atölye galerisinde etiket hâlâ "EJEMPLOS DE DISEÑO" (Hilton paketiyle) | **Kısmen** | `es-1280-1-ilk.png` |
| D7 | Ülke tarayıcı diline göre kendiliğinden seçiliyor | Hâlâ kendiliğinden seçiliyor, ama doğru: tarayıcı `es-ES` → España, `es-MX` → México, `it-IT` → Italia. İngilizce tarayıcıda İspanyolca sayfa açılınca "Estados Unidos" geliyor | **Kısmen** | `e7.js` çıktısı, `e1-es.txt` |
| D10 | "Otro" seçeneğinde iki daire | ES/IT tek radyo düğmesi | **Düzeldi** | `it-390-4b-diger.png` |

Özet: 18 bulgudan 8'i düzeldi, 6'sı kısmen, 4'ü duruyor.

---

## Yeni bulgular

### Yüksek

**Y-1. Yabancı dilde telefon ve WhatsApp birinci kanal; e-posta yolu yok (kural: yabancı dillerde iletişim e-posta, telefon yalnız altbilgide).**
- Nerede: `cok-dil/?lang=es` ve `?lang=it`, her adımda ekran altındaki sabit "¿Necesita ayuda? / Avete bisogno di aiuto?" çubuğu; teklif formu; numune formu. Ana sitedeki çerçevede de aynı (`e3.txt`: `contactTelephone:true`).
- Görülen:
  - Çubukta yalnız iki düğme: WhatsApp ve telefon (`tel:+905425699869`). Telefon düğmesinin erişilebilir adı "Llame a HijyenLab: 0 (542) 569 98 69" / "Chiamate HijyenLab: 0 (542) 569 98 69". Numara Türkiye içi biçimde; İspanya'dan ya da İtalya'dan bu biçimle aranamaz (+90 gerekir). E-posta düğmesi yok (`contactEmail` öğesi hiç yok).
  - Teklif formunda "Enviar mi solicitud de presupuesto" ile aynı büyüklükte "Preguntar por WhatsApp / Chiedi su WhatsApp" düğmesi.
  - Numune formunun tek gönderim yolu "Enviar por WhatsApp / Invia con WhatsApp"; formda e-posta ve ülke alanı yok.
- Kanıt: `es-390-1-ilk.png`, `it-390-5b-10koli.png` (alttaki iki düğme), `e1-es.txt` (`HELP:` satırı), `e7.js` çıktısı (etiketler), `e2-es.txt` (numune → wa.me).
- Öneri: ES/IT (ve diğer yabancı diller) için yardım çubuğunda tek düğme "Escríbanos por correo / Scriveteci via e-mail" (mailto ya da kısa form). Telefon düğmesini kaldırın. Teklif formunda WhatsApp düğmesini kaldırın ya da küçük metin bağlantısına indirin (kullanıcı kararı). Numune formu yurt dışında e-posta ve ülke alanıyla e-postaya giden bir talep olsun. Telefon bir yerde kalacaksa uluslararası biçimde yazılsın: "+90 542 569 98 69".

### Orta

**Y-2. İndirilen tasarım PDF'inde ürün adı Türkçe kalıyor.**
- Nerede: ES/IT tasarım adımı → "Compartir / descargar" → "Descargar PDF" (IT "Scarica PDF").
- Görülen: PDF'in alt satırı ES "HijyenLab · Vista previa visual — no lista para imprimir · **25 × 30 cm Rulo Islak Havlu**", IT "HijyenLab · Anteprima visiva — non pronta per la stampa · **25 × 30 cm Rulo Islak Havlu**". Dosya adları da Türkçe: `HijyenLab-tasarim-onizleme.pdf` / `.png`. Müşteri bu PDF'i genelde satın alma ya da pazarlama ekibine iletir; Türkçe ürün adı profesyonel görünmüyor.
- Neden (kodu okuyarak): `design-share.js` 70–71. satırlar ürün adını gizli `#design [data-product-label]` öğesinin metninden alıyor; bu metin çevrilmemiş.
- Kanıt: `es-pdf-1.png`, `it-pdf-1-alt.png`, `es-indir-HijyenLab-tasarim-onizleme.pdf`, `it-indir-HijyenLab-tasarim-onizleme.pdf`.
- Öneri: PDF alt satırındaki ürün adını ekrandaki çevrilmiş addan alın (ör. "Toalla húmeda enrollada de 25 × 30 cm"). Dosya adını dile göre verin: `HijyenLab-vista-previa-diseno.pdf`, `HijyenLab-anteprima-design.pdf` ya da dilden bağımsız `HijyenLab-design-preview.pdf`.

**Y-3. İtalyancada hitap karışık: aynı ekranda "tu", "voi" ve "Lei" bir arada.**
- Nerede: `?lang=it`, özellikle koku → "Altro" kutusu, yazıyla tasarım, logo fikirleri, teklif formu.
- Görülen (aynı ekranda):
  - Koku → Altro: "Scegliete il profumo e passate…" (voi) · "Inserisci il nome della profumazione; … lo sceglierai" (tu) · hemen altında "Inserite il nome del profumo desiderato." (voi). Aynı kutuda hem "profumo" hem "profumazione".
  - Logo fikirleri: "Iniziamo con il vostro nome" (voi) · "Quale Le piace?" (Lei) · "Torna all'inizio · mantieni i miei dati" (tu).
  - Teklif formu: "Il vostro nome" (voi), formun altında "Le inviamo a breve il preventivo" (Lei).
- Sözlük taraması: gövde metinlerinin çoğu "voi" (~330 kayıt), 66 kayıt "tu" emir kipiyle başlıyor, "Lei" kalıpları da var. Oshibori için son eklenen metinler ("Una profumazione personalizzata richiede almeno 1 pallet… Inserisci… sceglierai") tümüyle "tu" ve "profumazione"; eski metinler "voi" ve "profumo". Yani K1 düzeltmesi farklı bir üslupla çevrilmiş.
- Kanıt: `it-390-4b-diger.png`, `it-390-fikir.png`, `out-it.txt`, `dict.js` çıktısı.
- Öneri: İtalyanca için tek kural yazın ve uygulayın. B2B için önerimiz: gövde metinlerinde "voi" (şirkete hitap, İtalyan B2B sitelerinde yaygın), düğmelerde mastar ya da kısa emir ("Conferma", "Carica logo"). "Lei" ve "tu" kalıplarını sözlükte tarayıp düzeltin. Terim: hep "profumo" (ya da hep "profumazione"). İspanyolca bu konuda örnek: baştan sona "usted" ile tutarlı.

**O-1. Taslak saklama açıkken yurt dışı teklif formundaki bilgiler sayfa yenilenince kayboluyor, ekran ise "bilgileriniz korundu" diyor.**
- Nerede: `?lang=es` ve `?lang=it`, "Guardar mi borrador en este dispositivo" işaretli.
- Adım: logo → onay → arka yüz boş → koku → teklif formunda firma "Hotel Sol SL", ad "Ana García", koli 40 → 4 sn bekle → sayfayı yenile.
- Görülen: Tasarım adımı açılıyor (O5). Firma alanı boş, koli sayısı 40'tan 36'ya dönmüş. Aynı ekranda "Se han conservado sus datos" / "I vostri dati sono stati mantenuti" yazıyor. Tarayıcı deposunda yalnız taslak izni anahtarı var. (9 Aralık'ta TR'de firma adı korunuyordu; f1 raporu da TR'de korunduğunu yazıyor, yani kayıp yurt dışı forma özgü.)
- Kanıt: `e4-es.txt`, `e4-it.txt` (`teklif | company: Hotel Sol SL | cartons: 40` → `RELOAD | company: | cartons: 36`), `es-390-taslak-reload.png`.
- Öneri: Yurt dışı formun alanlarını (ülke, firma, ad, e-posta, telefon, koli sayısı, ısıtıcı seçimi) taslağa ekleyin ve yenilemede teklif adımına dönün. Bu yapılana kadar "bilgileriniz korundu" cümlesini yurt dışında kaldırın.

### Düşük

**D-1. İspanyolcada "Oshibori" cümle içinde büyük harfle yazılıyor (kural: cümle içinde küçük harf).**
- Görülen: numune formunda "Toalla de algodón **Oshibori**" (ekranda). Sözlükte ayrıca "Para el Oshibori impreso…", "Elija una fragancia válida para el Oshibori.", "La fecha de entrega del Oshibori…". İtalyancada sorun yok ("Oshibori in cotone" cümle başında).
- Kanıt: `es-390-numune.png`, `dict` taraması (ES'te 4 dizge).
- Öneri: "Toalla de algodón oshibori" (ya da başta: "Oshibori de algodón"), "el oshibori impreso".

**D-2. İtalyancada dört basamaklı sayılar ayırıcısız: "9000 pz" ile "14.400 pz" aynı ekranda.**
- Görülen: IT oshibori teklif adımı: "36 cartoni × 250 pz = 9000 pz (1 pallet)" ve aynı ekranda "1 pallet = 14.400 pz"; IT ana akışta "4000 pz". İtalyanca ticari metinde "9.000" yazılır. (İspanyolcadaki "9000" yazım kuralına uygun, değişmesin.)
- Neden: `i18n/i18n.js` `localNumber` 10.000'in altındaki sayılarda gruplamayı her dilde kapatıyor.
- Kanıt: `out-it-osh.txt`, `it-390-5b-10koli.png`.
- Öneri: Bu istisnayı yalnız `es` (ve gerekiyorsa `pl` vb.) için uygulayın; `it` için `Intl.NumberFormat('it-IT')` varsayılanı kullanılsın.

**D-3. Küçük terim ve üslup pürüzleri (ES/IT).**
- ES teklif formu: "También quiero un calentador de **toallitas húmedas**"; ana site ES'te ürün "Calentador de **toallas**". "Toallita" ıslak mendil demek; ısıtıcı rulo havlu için. Öneri: "calentador de toallas húmedas".
- ES logo fikirleri: "1. vista", "2. vista" doğal değil. Öneri: "Opción 1". IT "1. variante" → "Variante 1".
- ES/IT teklif adımı: "Fragancia: Otro: Lavanda" / "Profumo: Altro: Lavanda". Öneri: "Fragancia personalizada: Lavanda".
- ES/IT telefon ekranında "…muévalo con las flechas; Mayús para pasos más grandes" klavye ipucu telefonda anlamsız; yalnız masaüstünde gösterin.
- Kanıt: `out-es.txt`, `e10.js` çıktısı, `es-390-ozelkoku-teklif.png`.

**D-4. Dosya hata mesajı iki kez çıkıyor ve SVG'yi saymıyor.** (D2'nin ayrıntısı.) ES metin dosyası yüklenince aynı mesaj sayfanın üstünde (y=161) ve yükleme alanında (y=892) birlikte görünüyor. Sözlükte doğru metin zaten var ("Elija PNG, JPG, SVG o PDF."); o kullanılsın, tek yerde gösterilsin. Kanıt: `e2-es.txt`, `es-390-girdi-metin_txt.png`.

**Bilgi (bulgu sayılmadı):** Önizlemede "Enviar mi solicitud de presupuesto" kapalı ve `/api/lead-capabilities` 404; bu yüzden yurt dışında gönderim sonrası ekran ve tekrar sipariş bağlantısı denenemedi. TR tekrar sipariş bağlantısı `lang=es` ile açılınca normal başlangıç sayfası geliyor; bu TR'ye özgü bir teklif olduğu için bulgu sayılmadı.

---

## Güçlü yönler

- İspanyolca çeviri genel olarak doğal ve tutarlı: baştan sona "usted" hitabı, doğru İspanya terimleri ("palé", "presupuesto", "plancha", "IVA"), WhatsApp mesajı "Hola, me gustaría recibir un presupuesto." diye başlıyor ve "Número de cajas: 36 (14.400 unidades)" gibi düzgün biçimli.
- İtalyanca terimler pazara uygun: "salvietta rinfrescante", "salviettina umidificata", "preventivo", "cliché", "pallet"; WhatsApp mesajı "Buongiorno, vorrei ricevere un preventivo." ile başlıyor.
- Kurallarla uyumlu sayılar ve süreler ES/IT'de doğru: en az 1 palet (36 koli), tek koli satış yok, özel koku 2 palet (oshibori 1 palet), "Plazo de fabricación: 25 días. El plazo de transporte se indica en su presupuesto." (25 gün üretim + nakliye), baskısız ürün 5 gün, numunede kargo alıcıya ait, numune kargo günü yazılmıyor.
- Yazıyla tasarımda İspanyolca ve İtalyanca harfler (ñ, á, ú, è, à, ò) pakette düzgün çiziliyor.
- Tarayıcı dili `es-ES` / `es-MX` / `it-IT` olunca dil ve ülke kendiliğinden doğru seçiliyor (España / México / Italia). Sayfa başlığı ("HijyenLab | Estudio de diseño"), `lang` özniteliği ve gizlilik sayfası dile göre.
- Hiçbir ekranda (360, 390, 768, 1280 px) yana taşma yok; uzun İspanyolca/İtalyanca düğme metinleri kesilmiyor.
- Açılış hızlı ve sabit: kayma puanı 0,000–0,001, en büyük içerik 0,3–0,6 sn.
- Geri tuşu adım adım çalışıyor, son adımda çıkış uyarısı var; ana sitedeki çerçevede de çalışıyor.
- 10 koli gibi minimum altı girişte anında, açık ve yönlendirici uyarı çıkıyor.

---

## Puan

**7,5 / 10**

- Artıları: 9 Aralık'taki kritik minimum hatası ve yabancı dildeki Türkçe kalıntıların neredeyse tamamı gitmiş; ES çevirisi yayına hazır kalitede; akış hızlı ve kurallardaki sayılarla tutarlı.
- Puanı düşürenler: yabancı dilde telefon/WhatsApp öncelikli iletişim (kural ihlali, telefon da Türkiye içi biçimde), PDF'te Türkçe ürün adı, İtalyancada karışık hitap, taslakta yurt dışı form bilgilerinin kaybı, sabit yükseklikli çerçeve (Y6).
- Y-1, Y-2 ve Y-3 düzeltilirse 8,5'e çıkar.

## Tek cümlelik görüş

Atölye İspanyol ve İtalyan alıcı için büyük ölçüde hazır; yayından önce yabancı dilde telefon/WhatsApp yerine e-posta kuralı uygulanmalı, PDF'teki Türkçe ürün adı çevrilmeli ve İtalyanca tek bir hitap biçimine (voi) getirilmeli.
