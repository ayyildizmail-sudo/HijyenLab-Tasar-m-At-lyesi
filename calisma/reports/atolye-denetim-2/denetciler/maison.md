# Maison Pixel: Tasarım Atölyesi denetimi (22 Aralık 2026)

## Kimiz

- **Maison Pixel**: marka tasarımı ve görsel kalite denetçisi. Bakış açımız: müşterinin logosu ambalajda doğru, ortalı, net ve markaya yakışır görünüyor mu? Önizleme, indirilen PNG/PDF/JPG ve teklif görseli profesyonel mi? Fransızca ve İtalyanca metinler doğal ve tutarlı mı?
- Kurulun önceki altı site denetimine katıldık. Atölyeye ilk kez bu turda bakıyoruz.

## Nasıl denetledik

- **Ortam:** yerel önizleme kopyası (`wt-pages/cok-dil/`, canlı önizleme adresiyle aynı). Dış istekler tarayıcı yardımcısıyla (`d5/ac.js`) kesildi. Gerçek talep gönderilmedi, WhatsApp'a gidilmedi.
- **Adresler:** doğrudan `cok-dil/?lang=tr|fr|it`, yabancı dil derlemesi `cok-dil/yd/?lang=fr|it` (ana sitedeki çerçeve bunu açıyor), ana sitedeki çerçeve (iframe, sayfa içinde açılan küçük pencere) `ana-sayfa/`, `ana-sayfa/fr/`, `ana-sayfa/it/` → "Atölyeyi başlat".
- **Cihazlar:** telefon 390×844 ve 360×780 (dokunmatik öykünme), tablet 768×1024, masaüstü 1280×900 ve 1440×900.
- **Test logoları (kendimiz ürettik):** `TESTCO` yazılı + mavi daireli PNG, şeffaf zeminli PNG (`MAISON`), SVG (`Café` + kırmızı daire), çok küçük ve bulanık PNG (60×24 px), çok geniş yazı logosu (2400×200), dikey logo (200×800).
- **Akış:** logo yükle → yerleşim → arka yüz (Instagram, web, telefon, adres doldurduk) → koku (dört hazır koku + "Diğer") → teklif → WhatsApp / JPG / PNG / PDF → numune formu → taslak + sayfa yenileme → tarayıcı geri tuşu. Ürünler: 25×30, 30×30, 25×25 rulo, 7×12 mendil, 20×25 katlı, oshibori.
- **Ölçümler:** önizleme tuvalinden (canvas, tarayıcıda çizilen resim alanı) logo kutusunun ambalaja göre konumu ve oranı; düğme konumları; renkler (`getComputedStyle`); sayfa kayması (CLS, içerik yüklenirken yer değiştirme puanı); yana taşma; FR/IT sözlük dosyalarının (`i18n/fr.js`, `i18n/it.js`, 1.753 dizge) taranması.
- **Kanıt klasörü:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/maison/` (aşağıda kısaca `ss/` diye anılıyor). Test betikleri `.../scratchpad/maison/`.

## 9 Aralık bulguları bugün (önce → sonra)

Yalnız bizim alanımıza giren ya da akışta doğrudan denediğimiz bulgular. AR (O10), hız (Y5) gibi alan dışı bulgular diğer denetçilere bırakıldı.

| Kod | 9 Aralık | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu TR 20.000, YD 2 palet (yanlış) | TR oshibori: "en az 10.000 adet · Adedi 10.000 yap (40 koli)". FR oshibori: "au moins 1 palette (36 cartons = 9 000 pièces) · Passer à 36 cartons (1 palette)". Diğer ürünler TR 20.000 / FR 2 palet. Kurala uygun. | Düzeldi | `ss/tr-osh-diger.png`, `ss/fr-1280-4-autre-OSHIBORI.png` |
| Y1 | YD "Diğer" düğmesi "20.000 (50 koli)" diyordu, metin 2 palet | FR: "Passer à 72 cartons (2 palettes)". Metinle uyumlu, "koli" kalıntısı yok. | Düzeldi | `ss/fr-1280-4-autre--.png` |
| Y2 | YD'de "1 renk", "Koku:", "koli" Türkçe kalmış | FR "1 couleur / 2 couleurs", "Parfum :"; IT "1 colore", "Profumo". Ekranda Türkçe kalıntı görmedik. **Ama** indirilen PNG/PDF alt yazısında ürün adı Türkçe kalmış (yeni bulgu B3). Konsolda yalnız TR'ye özgü dizgeler için "eksik çeviri" uyarısı var (ekranda görünmüyor). | Kısmen | `ss/fr-gorselsiz-teklif.png`, `ss/it-gorselsiz-teklif.png`, `ss/fr-pdf-1.png` |
| Y3 | Geri tuşu atölyeden çıkarıyordu | FR telefonda: koku → geri → "Verso" → geri → tasarım (logo duruyor) → geri → önceki sayfa. Her adım geçmişe yazılıyor. | Düzeldi | `maison/geri.js` çıktısı |
| Y4 | Açılışta içerik zıplıyordu (CLS 1,23 masaüstü) | CLS: 1280 TR 0,021; 390 TR 0,000; 390 FR 0,000; 1280 IT 0,000 (yerel, hız kısıtsız). | Düzeldi | ölçüm betiği çıktısı |
| Y6 | Çerçeve sabit yükseklikte, telefonda çift kaydırma, çerez bandı örtüyor | Çerçeve hâlâ sabit: telefonda 717 px, içerik 1.192 px (TR) / 1.244 px (FR); masaüstü 900 px, içerik 1.489 px (IT). Telefonda alt 190 px'te dört katman üst üste (bkz. B4). | Duruyor | `ss/iframe-mob-yanyana.png` |
| Y7 | "Fiyatınız" başlığında fiyat yoktu | Fiyat dökümü bilgi formundan önce görünüyor (Ürün bedeli, Klişe, Kargo, Toplam). | Düzeldi | `ss/tr-1280-6-teklif.png` |
| O1 | TR numune formunda kargo bilgisi yok; "ekibimiz belirler" cümlesi | Değişmemiş: TR'de kargo satırı yok, "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler" duruyor. FR/IT'de "kargo alıcıya ait" doğru. | Duruyor | `ss/tr-390-numune.png`, `ss/fr-390-numune.png` |
| O2 | 15 gün geçerlilik yalnız JPG'de | Teklif JPG'sinde hem başlıkta hem altta var; ekrandaki teklif özetinde hâlâ yok. | Duruyor | `ss/tr-1280-7-b-sonuc.png`, `ss/tr-1280-7-wa.jpg` |
| O3 | Sayı biçimi tutarsız (5200 / 5.200) | TR JPG ve ekran "5.200". FR'de aynı ekranda "14400 pièces" (boşluksuz) ve "14 400 unités" birlikte. IT "14.400 pz" (İtalyanca için doğru). | Kısmen | `ss/fr-1280-5-devis.png` |
| O5 | Taslakla yenilemede tasarım adımına dönüyor, "Ürün değişti", iki onay düğmesi | Aynen: teklif adımında yenileme → "Size özel ambalaj" adımı, sayfada "Ürün değişti" metni, iki birincil düğme ("Bu yerleşimi onayla ve devam et" + "Bu görünümü onayla · Arka yüze geç →"). İşletme adı korunuyor. | Duruyor | `ss/tr-1280-taslak-yenile.png` |
| O6 | Küçük görsel uyarısı onay düğmesinin altında | 60×24 px logoda uyarı kutusu y=903, onay düğmesi y=806: uyarı hâlâ düğmenin altında. | Duruyor | `ss/tr-1280-rulo-kucuk_png.png` |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | 1280×900'de y=1.042; 1440×900'de y=1.053; tablet 768×1024'te y=1.061. Telefonda ilk ekranda (390: y=418). | Duruyor | `ss/tr-1280-1-ilk.png`, `mob.js` çıktısı |
| O9 | Teklif sonucunda üç eşit mavi düğme | Tek birincil yeşil "WhatsApp'tan gönder", altta "Paylaş / indir" açılır kutusu, "← Düzenle" metin bağlantısı. Hiyerarşi net. | Düzeldi | `ss/tr-1280-7-b-sonuc.png` |
| D2 | Dosya seçici tür kısıtı yok, mesajda SVG yok | Mesaj artık "PNG, JPG, SVG veya PDF seçin" diyor; ana seçicide (`#unifiedUpload`) `accept` hâlâ boş. | Kısmen | `k1.js` çıktısı |
| D6 | Galeride gerçek otel markası (Hilton) | Hilton, Rixos, Swissôtel hâlâ galeride; yabancı dilde yalnız bu üçü gösteriliyor. Kod yorumuna göre bu bir ürün sahibi kararı (9 Aralık). | Duruyor (bilinçli karar) | `ss/galeri-on-yuzler.png`, `opening-examples.js` 4–6. satır |
| D7 | YD formunda ülke tarayıcı diline göre seçili | FR formunda "États-Unis" önceden seçili geliyor. | Duruyor | `ss/fr-1280-5-devis.png` |
| D8 | Çerçevede atölye kendi başlığını tekrar gösteriyor | Çerçeve içinde HijyenLab başlığı gizli; ilk satır adım çubuğu. | Düzeldi | `ss/if-fr-390-i2.png` |
| D9 | Oshibori "beyaz 3.000, renkli 3.000" tekrarı | Bu turda oshibori fiyat notunu açmadık. | Denenemedi | — |
| D10 | "Diğer" kartında iki daire | Tek radyo düğmesi. | Düzeldi | `ss/tr-1280-5b-diger.png` |

## Yeni bulgular

### Yüksek

**B1. Yabancı dillerde iletişim e-posta yerine WhatsApp ve telefonla kuruluyor (kuralla çelişiyor).**
- Kural: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide.
- Nerede ve ne görüyoruz:
  - Her adımda alttaki sabit "Besoin d'aide ? / Avete bisogno di aiuto?" çubuğunda yalnız WhatsApp ve telefon düğmesi var, e-posta yok. Telefon bağlantısı `tel:+905425699869`, ekran okuyucu etiketi Türk yazımıyla: "Appeler HijyenLab : 0 (542) 569 98 69", IT "Chiamate HijyenLab: 0 (542) …". (`yardim.js` çıktısı: fr/it/en'de `tel.vis: true`)
  - FR teklif adımında "Envoyer ma demande de devis" soluk, en göze çarpan düğme yeşil "Demander via WhatsApp" (`ss/fr-1280-5-devis.png`).
  - FR/IT numune formu yalnız "Envoyer via WhatsApp / Invia con WhatsApp" ile gönderiliyor, e-posta seçeneği yok (`ss/fr-390-numune.png`, `ss/it-390-numune.png`).
- Öneri: Yabancı dilde yardım çubuğunda telefon düğmesini kaldırın, yerine "E-mail / E-mail" düğmesi (`mailto:info@hijyenlab.com`, konu satırı hazır) koyun. Teklif formunda birincil düğme e-posta ile gönderim olsun, WhatsApp ikincil metin bağlantısına insin. Numune formuna e-posta ile gönderim ekleyin.

**B2. Ana sitedeki çerçevede telefonun alt kısmı dört katmanla kapanıyor.**
- Nerede: `ana-sayfa/` ve `ana-sayfa/fr/`, 390 px, "Atölyeyi başlat" → logo yükle.
- Ne görüyoruz: alt 190 px'te üst üste (1) atölyenin yardım çubuğu (WhatsApp + telefon), (2) ana sitenin yüzen "Sayfaya devam et ↓ / Continuer sur la page ↓" hapı (FR'de iki satıra kırılıp WhatsApp düğmesinin üstüne biniyor), (3) ana sayfanın arkadaki metni ("WhatsApp'tan gönderin…" yarım görünüyor), (4) çerez bandı. Ambalaj önizlemesi ile onay düğmesi ekranın üst yarısına sıkışıyor. Çerçeve 717 px sabit, içerik 1.192–1.244 px (Y6 sürüyor).
- Kanıt: `ss/iframe-mob-yanyana.png`, `ss/if-tr-390-i3.png`, `ss/if-fr-390-i3.png`.
- Öneri: Telefonda atölyeyi tam ekran açın (KARARLAR madde 28 ile aynı yön). Olmuyorsa çerçeve açıkken yüzen hap ve çerez bandı gizlensin, atölyenin kendi yardım çubuğu çerçeve içinde kapatılsın (ana sitenin kendi iletişimi zaten var).

### Orta

**B3. İndirilen PNG/PDF'de ürün adı FR ve IT'de Türkçe kalıyor; dosya adı da Türkçe.**
- Nerede: `cok-dil/yd/?lang=fr` ve `?lang=it` → logo yükle → "Partager / télécharger" → "Télécharger PDF" / "Scarica PDF".
- Ne görüyoruz: PDF alt yazısı "HijyenLab · Aperçu visuel — non prêt pour l'impression · **25 × 30 cm Rulo Islak Havlu**"; IT "… non pronta per la stampa · **25 × 30 cm Rulo Islak Havlu**". Dosya adı her dilde `HijyenLab-tasarim-onizleme.png/.pdf`.
- Kanıt: `ss/fr-pdf-1.png`, `ss/it-pdf-alt.png`, `ss/fr-paylas-2-HijyenLab-tasarim-onizleme.pdf`.
- Öneri: Alt yazıda ekrandaki çevrilmiş ürün adını kullanın ("Serviette humide en rouleau 25 × 30 cm"). Dosya adı dile göre olsun (`HijyenLab-apercu-design.pdf`, `HijyenLab-anteprima-design.pdf`) ya da dilden bağımsız (`HijyenLab-design-preview`). Bu PDF, müşterinin kendi yönetimine gösterdiği ilk belge; marka algısı için önemli.

**B4. Şeffaf PNG yüklenince tasarım adımı başka bir düzenle açılıyor.**
- Nerede: `cok-dil/?lang=tr`, 1280, şeffaf zeminli PNG.
- Ne görüyoruz: Opak PNG ve SVG'de "Bu görünüm uygun mu?" kartı + "Bu görünümü onayla · Arka yüze geç →" düğmesi çıkıyor (`#approveInk`). Şeffaf PNG'de bu kart yok; daha dar ve farklı yazılı "Onayla ve arka yüze geç →" düğmesi ve "Logo doğru görünmüyor mu? Fotoğrafta logonun yerini seçin" önerisi geliyor. Temiz bir vektör çıktısı (şeffaf logo) "fotoğraf" gibi ele alınıyor. Aynı adım logonun türüne göre iki farklı görünüyor.
- Kanıt: `ss/tr-1280-rulo-seffaf_png.png` ile `ss/tr-1280-2-yuklendi.png`; ölçüm `on.js`: şeffaf PNG'de `approveInk` yok.
- Öneri: Tüm logo türlerinde aynı onay kartı ve aynı düğme metni kullanılsın. "Fotoğrafta logonun yerini seçin" yalnız gerçekten fotoğraf algılandığında gösterilsin.

**B5. Kalite uyarısı onay düğmesinin altında, bulanık logo 4 kat büyütülüyor (O6'nın görsel tarafı).**
- Nerede: 60×24 px bulanık PNG.
- Ne görüyoruz: Logo ambalaj üzerinde yaklaşık 220×170 px'e büyütülüp çok bulanık görünüyor. Sarı uyarı ("çok küçük (60 × 24 piksel)…") onay düğmesinin altında (y 903 > 806).
- Kanıt: `ss/tr-1280-rulo-kucuk_png.png`, `ss/logo-yerlesim-tablo.png`.
- Öneri: Uyarıyı önizlemenin hemen altına, düğmenin üstüne alın. Yanına iki düğme ekleyin: "Daha büyük dosya yükle" ve "Logomu e-postayla / WhatsApp'tan gönder" (dile göre). Çok küçük kaynaklarda önizlemede "düşük çözünürlük" filigranı düşünülebilir.

**B6. İtalyanca ürün adlarında terim karmaşası.**
- Nerede: `cok-dil/yd/?lang=it` ürün listesi ve numune formu.
- Ne görüyoruz: "Salvietta **rinfrescante** arrotolata 25 × 30 cm", "Salviettina **umidificata** 7 × 12 cm", "Salvietta **umidificata** piegata 20 × 25 cm", "Oshibori · Salvietta in cotone", "Riscaldatore per salviette". "Rinfrescante" İtalyancada daha çok küçük mendil için kullanılır. Rulo havlu için "umidificata" ile aynı aile gibi görünmüyor.
- Kanıt: `ss/it-gorselsiz-teklif.png`, numune formu metni (`ss/it-390-numune.png`).
- Öneri: Tek kök seçin: "Salvietta umidificata arrotolata 25 × 30 cm", "Salvietta umidificata piegata 20 × 25 cm", "Salviettina umidificata 7 × 12 cm". Ana sitenin IT sayfalarıyla aynı terimi kullanın.

**B7. Fransızcada ürün/birim adlarında tutarsızlık.**
- "Réchauffeur de serviettes chaudes BM41" (ürün listesi) ve "chauffe-serviettes humides" (teklif formu) aynı ürün için iki farklı ad. "Réchauffeur de serviettes chaudes" ayrıca anlamca fazlalık içeriyor ("sıcak havluları ısıtan").
- Birim: aynı kutuda "36 cartons × 400 **pièces** = 14400 **pièces**" ve "400 **unités** par carton · 1 palette = 14 400 **unités**". Sözlükte 6 "pièce", 28 "unité" geçiyor. İlk satırda binlik boşluğu da yok (O3).
- Kanıt: `ss/fr-1280-5-devis.png`, `ss/fr-gorselsiz-teklif.png`, sözlük taraması.
- Öneri: "Chauffe-serviettes BM41" ve "unités" (ya da "pièces") seçip her yerde onu kullanın. Sayıları `Intl.NumberFormat('fr-FR')` ile yazın ("14 400").

**B8. Başlık rengi kurallarda belirlenen kobalt değil.**
- Kural: başlık kobalt #1638c4. Ölçüm: atölyedeki H1 `rgb(11, 34, 134)` = #0B2286 (koyu lacivert). Kobalt yalnız telefon düğmesinde kullanılıyor (`rgb(22, 56, 196)`).
- Kanıt: renk ölçüm betiği çıktısı; `ss/tr-1280-1-ilk.png`.
- Öneri: Atölye başlıklarını #1638c4'e çekin ya da bu koyu tonun atölyeye özgü bilinçli bir istisna olduğunu KARARLAR'a yazın. Ana site ile atölye arasında geçişte renk farkı göze çarpıyor.

### Düşük

**B9. "Oshibori" cümle içinde büyük harfle yazılmış (FR ve TR).**
- Kural: cümle içinde küçük harf (Almanca hariç).
- FR: "Serviette **Oshibori** en coton" (numune formu, ekranda görünüyor), "Choisissez un parfum **Oshibori** valide." TR kaynak dizgeleri: "Baskılı **Oshibori** için en az 3.000 adet seçin", "Geçerli bir **Oshibori** kokusu seçin." (`i18n/fr.js` anahtarları). IT doğru ("Oshibori in cotone" başta).
- Öneri: "Serviette oshibori en coton", "parfum oshibori", "Baskılı oshibori için…". Ürün adının başında ("Oshibori · …") büyük harf kalabilir.

**B10. İtalyancada hitap karışık.**
- Aynı ilk ekranda "**Richiedete** un campione gratuito" (siz), "**Richiedi** un preventivo senza immagine", "**Mostra** idee per il logo" (sen) ve "Quale prodotto **progettiamo**?" (biz). Sözlükte "voi" biçimi 146, "tu" biçimi 4 kez geçiyor.
- Öneri: Düğmelerde kısa emir kipini koruyacaksanız bütün düğmelerde aynı kipi kullanın ("Richiedete / Mostrate / Create" ya da hepsi mastar: "Richiedere un preventivo…").

**B11. İtalyanca onay düğmesi telefonda iki satıra taşıyor; TR'de ok tek başına alt satıra düşüyor.**
- IT 390/360 px: "Conferma questa visualizzazione · Passa al retro →" 85 px yükseklikte, iki satır. TR 360 px: "Bu görünümü onayla · Arka yüze geç" + alt satırda tek "→".
- Kanıt: `ss/mob-yanyana.png`, `mob.js` çıktısı (it-390 btn h=85, tr-360 btn h=85).
- Öneri: IT "Va bene così? · Conferma e passa al retro →" ya da yalnız "Conferma · Retro →". Oku metne bölünmez boşlukla (`&nbsp;→`) bağlayın.

**B12. Fransızcada düz ve kıvrık kesme işareti karışık.**
- "Je n**'**ai pas de logo", "n**'**importe quel visuel" (ilk ekranda) ile "Besoin d**’**aide ?", "l**’**image" yan yana. Sözlükte 41 düz, 585 kıvrık kesme var.
- Öneri: Tüm FR/IT dizgelerinde tipografik kesme (’) kullanın.

**B13. "Fleur de Flambeau" adı Fransızca okura tuhaf geliyor.**
- "Flambeau" Fransızcada "meşale" demek. "Fleur de Flambeau" yerli okura "meşale çiçeği" gibi geliyor. TR'de "Flambeau çiçeği" de aynı kaynaktan.
- Öneri: Koku tescilli bir ad ise tırnak içinde marka gibi verin ("Parfum « Flambeau »"), değilse FR'de betimleyici ad kullanın ("Fleurs blanches").

**B14. Teklif adımında müşterinin tasarımı görünmüyor (TR teklif bilgisi ve YD talep formu).**
- TR "Fiyatınız" ve FR "Demande de devis" ekranlarında ambalaj önizlemesi yok. Müşteri fiyatı veya formu doldururken kendi tasarımını göremiyor. Görsel ancak TR sonuç ekranında geri geliyor.
- Kanıt: `ss/tr-1280-6-teklif.png`, `ss/fr-1280-5-devis.png`.
- Öneri: Ürün özet kartına ("25 × 30 cm Rulo Islak Havlu · Değiştir") küçük bir ön yüz önizlemesi (yaklaşık 120 px) ekleyin.

**B15. TR galeride aynı marka iki kez (yakamengen).**
- `gallery-examples/example-02` ve `example-08` aynı markanın iki ambalajı. 12 örnekten ikisi aynı markaya gidiyor. Galeri çeşitliliği azalıyor.
- Kanıt: `ss/galeri-on-yuzler.png`.
- Öneri: Mevcut görsellere dokunmadan ikisinden birini dönen galeri sırasından çıkarın. Bu, 11 farklı markalı bir galeri bırakır.

**B16. TR teslim ifadesi: "yaklaşık" yerine kesin tarih.**
- Kural: TR "yaklaşık 25 gün". Atölye ilk ekranda "Bugün onaylarsanız tahmini teslim: 16 Ocak 2027 (25 takvim günü)", JPG'de "siparişin onayından itibaren 25 takvim günü" diyor. "Tahmini" sözcüğü var ama kesin bir tarih veriliyor.
- Kanıt: `ss/tr-1280-1-ilk.png`, `ss/tr-1280-7-wa.jpg`.
- Öneri: Ekip bu tarihi bilinçli istemiyorsa "yaklaşık 25 gün (tahmini: 16 Ocak 2027 civarı)" gibi kurala yakın bir dil kullanın.

## Güçlü yönler

- **Logo yerleşimi tutarlı ve doğru.** Altı ürünün (25×30, 30×30, 25×25, mendil, katlı, oshibori) hepsinde logo yatayda ve dikeyde ortalı. Logo genişliği ambalaj yüzünün %58–63'ü arasında. Çok geniş, dikey, SVG ve şeffaf logolar taşmadan, kenar kıvrımlarına (krimp) değmeden yerleşiyor (`ss/logo-yerlesim-tablo.png`, `ss/urunler-on-yuz.png`).
- **Ambalaj önizlemesi gerçekçi.** Folyo ışığı ve kırışıklık gölgesi logoya da uygulanıyor. SVG'deki daire ambalajla birlikte gölgeleniyor ve "yapıştırılmış" gibi durmuyor.
- **Arka yüz düzeni temiz.** Adres, telefon, Instagram, web, simgeleriyle iki satırda, orta dikişin üstünde. Renk logodan alınıyor (`ss/tr-1280-4-arka-dolu.png`).
- **TR teklif JPG'si profesyonel.** Teklif kodu, tarih, 15 gün geçerlilik, müşteri adı, ürün kodu (BM12), döküm, ödeme ve teslim koşulu, "baskıya hazır dosya değildir" notu var. 1400×1932 px, net (`ss/tr-1280-7-wa.jpg`).
- **Satış hiyerarşisi düzeldi.** Tek birincil düğme (WhatsApp yeşili), diğerleri açılır kutuda. Ana düğme rengi kurala uygun petrol #007C91 (`rgb(0,124,145)`). WhatsApp #25D366.
- **9 Aralık'ın büyük sorunları kapanmış:** K1, Y1, Y3, Y4, Y7, O9, D8, D10.
- **FR/IT çeviri kalitesi genel olarak iyi.** "Un emballage à votre image", "Ce rendu vous convient-il ?" doğal. FR noktalama kuralları (iki nokta ve soru işaretinden önce ince boşluk) 59 dizgede doğru uygulanmış. Minimum ve teslim metinleri kurala uygun: "Délai de fabrication : 25 jours. Le délai de transport est indiqué dans votre devis." / "Tempi di produzione 25 giorni…". "1 palette (36 cartons)", numunede "frais d'expédition à la charge du destinataire".
- Hiçbir genişlikte (360–1440) yana taşma yok. Telefonda "Logo yükle" ilk ekranda.

## Puan

**7,2 / 10**

- Logo yerleşimi, ambalaj önizlemesinin kalitesi ve TR teklif görseli 8,5–9 düzeyinde.
- 9 Aralık'ın kritik ve yüksek bulgularının çoğu kapanmış.
- Puanı düşürenler: yabancı dillerde iletişim kanalının kurala aykırı olması (B1), telefonda çerçevenin üst üste binen katmanları (B2/Y6), müşterinin elinde kalan PDF/PNG'de Türkçe ürün adı (B3) ve FR/IT terim tutarsızlıkları (B6, B7).

## Tek cümlelik görüş

Atölye artık logoyu her üründe ortalı ve gerçekçi gösteren, teklif görseli profesyonel bir araç. Yayından önce yabancı dillerde iletişimi e-postaya çevirmek, telefondaki çerçeve karmaşasını çözmek ve indirilen dosyalardaki Türkçe ürün adını çevirmek yeterli.
