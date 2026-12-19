# HijyenLab Tasarım Atölyesi: Güncel Durum

Bu dosya projenin **tek güncel durum belgesi**. Eski sürüm notları `docs/arsiv/` klasöründe. Onlar tarihsel kayıt, güncel durumu anlatmıyor.

Son güncelleme: **18 Aralık 2026**, dal `ozellik/cerceve-secimi` (commit `7f54f2ce`). Bölüm 0 bugünkü durumu anlatır; 1–7 ve sonraki tarihli bölümler eski kayıttır, çeliştikleri yerde bölüm 0 geçerlidir.

## 0. Bugünkü durum (18 Aralık 2026)

### 0.1 Ortamlar

| Ortam | Kaynak | Durum |
|---|---|---|
| Canlı site (Cloudflare) | `main` | Son güncelleme 4 Kasım 2026 (`f8148837`). Aşağıdaki işlerin hiçbiri canlıda değil. |
| Yayın adayı | `yayin/hazirlik` | `7f54f2ce`. Çalışma dalıyla aynı; DENEME/demo yazıları yok. `main` ile birleştirilmedi. |
| Çalışma dalı | `ozellik/cerceve-secimi` | `7f54f2ce`. En güncel kod. |
| Deneme sitesi (GitHub Pages) | `onizleme` dalı, `cok-dil/` ve `cok-dil/yd/` | `yayin/hazirlik` `7f54f2ce` kopyası. Site oturumunun dosyaları (`site-gorsel/` vb.) aynı dalda. Yalnız statik ön yüz; sunucu yok. |

Test kapısı (18 Aralık 2026): **296 dosya, 296 geçti, 0 başarısız**; birim, ürün kuralı, sürüm, regresyon ve lint adımları da geçti. Sunucu testleri (`npm run test:server`) bu tarihte ayrıca çalıştırılmadı.

### 0.2 Denetim listesi (madde 1–16) nereden geliyor

17 Aralık 2026'da yayın öncesi iki denetim yapıldı ve bulguları ürün sahibinin isteğiyle tek bir 16 maddelik listede birleştirildi:

1. **Kurul denetimi (17 Aralık 2026):** 20 bağımsız uzman (A–T, farklı yazılım alanları) ve 3 ayrı model, önizlemedeki `710e981f` sürümünü birbirinden habersiz denetledi; ardından kurul toplandı, ana bulgular tarayıcıda ayrıca doğrulandı. Puan ortalaması uzmanlarda 6,9/10, modellerde 7,1/10. Ortak karar: yayına engel güvenlik ya da çökme hatası yok; asıl iş sadeleştirme. Rapor repoda değil (çalışma notlarında `denetim3/RAPOR.md`). Tablodaki harfler (C, B, M) bulguyu getiren uzmanı gösterir.
2. **ChatGPT görüşü (17 Aralık 2026):** Ürün sahibinin dışarıda aldığı ve sohbete yapıştırdığı genel değerlendirme (puan 7,8). Repoda kopyası yok.

Liste sırası: önce müşteriye para ya da yanlış bilgi olarak yansıyanlar, sonra sadeleştirmeler. Her madde tek tek ürün sahibinin onayıyla yapıldı.

| # | Konu | Kaynak | Durum | Commit |
|---|---|---|---|---|
| 1 | Açık sarı tek renkli logo 2 klişe sayılıyor (müşteriye 1.000 TL fazla) | Kurul (C) | Yapıldı: kenar yumuşatma pikselleri ayrı klişe sayılmıyor | `4cd05a91` |
| 1b | Arka yazıda ön yüzle aynı siyah ikinci klişe sayılıyor | Kurul (C) | Yapıldı: aynı/çok yakın mürekkep tek klişe | `90b4b31e` |
| 2 | Adet uyarı vermeden değişiyor (1000 → 5200) | Kurul (B) | Yapıldı: adet sessizce değişmiyor; tekrar siparişte en az adet denetimi | `43d62c12` |
| 3 | İl seçilmeden fiyat görünmüyor | Kurul | Yapıldı | `746bd883` |
| 4 | Teklif ekranı: tek ana düğme, diğerleri tek menüde | Kurul + ChatGPT | Yapıldı: "Paylaş / indir" menüsü | `4bfa5be1` |
| 5 | Isıtıcı kartı tek satır, JPG'ye yalnız istenince | Kurul | Yapıldı | `d79fe07d` |
| 6 | Tasarım ekranında fazla düğme, asıl düğme zayıf | Kurul + ChatGPT | Yapıldı: tek ana düğme | `6438a9fc` |
| 7 | Logo rengine göre değişen tema hata gibi görünüyor | Kurul | Yapıldı: tema kaldırıldı | `2698821f` |
| 8 | Tekrarlar: KDV, numune, taslak, "gönderilmez" notları | Kurul + ChatGPT | Yapıldı | `b431ac92` |
| 9 | Pantone notu, "ΔE2000" gibi teknik yazılar | ChatGPT | Yapıldı: ΔE sayıları ve teknik açıklama kalktı | `1149b393` |
| 10 | Açılışta logosu olmayana üç benzer düğme | Kurul | Yapıldı: tek "Logom yok" girişi, seçenekler içinde | `c669d90f` |
| 11 | Koku ekranında ana düğme görünmüyor; geri/ileri sırası değişiyor | Kurul | Yapıldı: ana düğme üstte, geri altta, 48 px | `c26e0642` |
| 12 | Telefonda WhatsApp düğmesi teklif görselini gönderiyor mu | Kurul (M) | Denendi: ana düğme yalnız metni gönderiyor, görsel "Teklif görselini paylaş" ile gidiyor. Açıklama yazısı buna göre düzeltildi | `03ee2c0a` |
| 13 | Küçük yazılar ve küçük dokunma alanları | Kurul + ChatGPT | Yapıldı: dokunma alanı 44 px, yazı en az 13 px. Kalan küçükler: üst bağlantılar ve kart içi radyo noktaları | `24f974a4` |
| 14 | Teklif kodu JPG'de ve dosya adında yok | Kurul | Yapıldı: kod JPG'de, dosya adında, WhatsApp mesajında ve tekrar sipariş panelinde aynı | `ac0219d2` |
| 15 | Açılış ağır | Kurul | Yapıldı: açılış görselleri 208 KB → 111 KB, ısıtıcı görseli gerektiğinde iniyor. Betik paketi (~1,78 MB ham / ~544 KB sıkıştırılmış) küçülmedi | `61cd617c` |
| 16 | Deneysel kodlar yayın paketinde | Kurul | Yapıldı: sayfaya hiç yüklenmeyen `experimental-packet-ui.js` ve yalnız ona ait 18 çeviri satırı silindi. Uyarlanmış fotoğraf özelliğinin kullandığı `experimental-colored-packet.js` ve `experimental-packet-grouping.js` kaldı (yalnız adları ve kod içi açıklamaları "deneysel"; müşteri görmez). `white-carrier-ui.js` içindeki "Yerel test" yazısı yalnız `localhost`ta çıkar | `7f54f2ce` |

Liste dışında aynı dönemde yapılanlar (ürün sahibi isteği): WhatsApp düğmeleri WhatsApp yeşili (`4db1c165`); ana düğme rengi turuncu yerine `#007c91` (`8929a391`, site ile ortak renk); açılış galerisinde aynı ürünün örnekleri aynı boyda (`d0d7a5c4`).

### 0.3 Yayına kadar kalan işler (tek liste)

**A. Dışarıdan bilgi ya da ürün sahibi onayı gerekenler**
1. Cloudflare hesabı ve DNS bilgisi (web yöneticisinden). Bu belgedeki son bilgiye göre bekliyor.
2. `yayin/hazirlik` → `main` birleştirme ve yayın onayı.
3. Talep bildirimi e-posta ayarı (`HL_NOTIFY_TO`, `HL_NOTIFY_FROM`; `docs/CLOUDFLARE_KURULUM.md` 5a).

**B. Yayın günü, bu sırayla**
4. Canlı D1 yedeği; göçler `0004` → `0005` → `0006`, mümkünse önce deneme D1'inde (`docs/YEDEK_VE_GOC.md`). Önce veritabanı, sonra kod.
5. Kod yayını (`.github/workflows/deploy.yml`, onay kutusuna `YAYINLA`).
6. Panel güvenlik testi canlı adreste: `node scripts/admin-spoof-check.mjs https://<canlı-adres>`. Canlıda henüz çalıştırılmadı.
7. Cloudflare WAF hız kuralı (talep seli bildirimi susturmasın; kurul uzmanı I). Hesap ayarı gerekir.
8. Sitedeki Türkçe iframe adresine `?lang=tr`.
9. Gerçek iPhone Safari ve Android Chrome üzerinde elle kabul testi (Arapça sağdan sola dahil). Şimdiye kadar yalnız Playwright emülasyonu.

**C. 17 Aralık kurul raporunda tek uzmanın bulduğu, 16 maddelik listeye alınmayan konular.** Güncel sürümde yeniden denenmedi; hangilerinin yayından önce yapılacağına ürün sahibi karar verecek.
10. C: 4 renkten 3 renge indirgemede renk değişimi. — YAPILDI (18 Aralık): Birleştirme bilinçli bir özellik ve müşteriye açıkça yazılıyor ("Özgün logo 4 renk; teklif 3 renkle hazırlandı", özgün renk → önerilen renk, "Özgün 4 renk için görüşelim"). Yeni kural: önce aynı renk ailesindeki tonlar birleşir; farklı aileler birleşmek zorundaysa en az yer kaplayan renk değişir (`tests/flexo-smallest-area-merge.test.cjs`). 600 rastgele deneme logosunda hiçbir durumda eskisinden kötü değil, 42'sinde daha küçük bir alan değişti. Sınır: marka adı logodaki en küçük renk alanıysa yine o değişir (yazı tanıma yok). Renkli zeminin 10.000 adet koşulunun daha erken gösterilmesi ayrıca karar bekliyor.
11. O: SVG ve hata mesajı — YAPILDI (18 Aralık): Illustrator, Figma ve Inkscape SVG çıktıları (style, class, clipPath, maske, renk geçişi, dosya içi `#` bağlantılar) kabul ediliyor; dış bağlantı, betik/olay, gömülü resim, `foreignObject`, HTML öğesi ve ENTITY yine reddediliyor (`tests/svg-upload.test.mjs`, 4 kabul + 11 red örneği). SVG, dosya türü ve 12 sayfadan uzun PDF hataları artık sayfanın üstündeki görünür yardım kutusunda çıkıyor (10 dilde). Fotoğraf çerçevesi sorunu hâlâ var, karar bekliyor: varsayılan çerçevede onay ekranında görünen ACME yazısı ambalajda kayboluyor; çerçeve etiketin biraz dışına çizilince zemin şeridi siyah kutu olarak basılıyor.
12. H: 12 MP telefon fotoğrafı yavaş telefonda ekranı birkaç saniye donduruyor; "Fiyatı gör"/"Teklifi gör"de aynı logo yeniden analiz ediliyor.
13. M: Formdaki ad ve telefon WhatsApp mesajına girmiyor.
14. E: Boş alanlarda tek hata mesajı, alana bağlı değil; form kutusu kenar kontrastı düşük.
15. F: Yurt dışı açılışında "telefon gerekir" yazıyor, formda telefon isteğe bağlı; Arapçada yön okları ters.
16. J: Teklif sonu için uçtan uca test yok; telefon hane kuralı ön yüzde 10–15, sunucuda 7–15; `deploy.yml` duman testini ve güvenlik taramasını atlıyor.
17. G/S: Gömme belgeleri sitedeki gerçek kurulumla çelişiyor; sunucu günlükleri kapalı, tarayıcı hataları raporlanmıyor.
18. I: Koku yüzdeleri istemci tarafında şişirilebiliyor; tekrar sipariş görselleri tarayıcıda (IndexedDB) süresiz kalıyor, "Taslağı sil" bunları silmiyor.
19. Q: Teklif belgesinde satıcı telefonu yok; uzun kurum adları sıkışıyor; "5200 ×" ile "5.200 adet" yan yana.

**D. Yayından sonraya bırakılabilir**
20. Betik paketini küçültme (fotoğraf işleme paketlerini gerektiğinde yükleme).
21. Eğik/kavisli tabela yazısı için düzleştirme önerisi; ön yüzde global değişken envanteri.

## 1. Yayın durumu (26 Kasım 2026, eski)

| Ortam | Kaynak | Durum |
|---|---|---|
| Canlı site (Cloudflare) | `main` | Son güncelleme 4 Kasım 2026. Bu belgedeki işlerin hiçbiri canlıda değil. |
| Deneme sitesi (GitHub Pages) | `onizleme` dalı, `deneme/asama1` dalının `frontend/` kopyası | Yalnızca statik ön yüz, sunucu yok. Talep kaydı gibi sunucu işlevleri orada çalışmaz. |
| Çalışma dalı | `ozellik/urun-fotografi` | En güncel kod. Deneme sitesine her alım, dalın ileri sarılmasıyla yapılır. |

`main` ile çalışma dalı henüz birleştirilmedi. Birleştirme ve canlıya alım için ürün sahibinin onayı gerekir.

## 2. Test kapısı

Tek komut:

```
node scripts/run-tests.mjs
```

Sonuç (8 Aralık 2026): **249 dosya (`.test.cjs` ve `.test.mjs`), 249 geçti, 0 başarısız.** Ürün kuralları kontrolü ve dosya sürüm kontrolü de geçti. Sunucu testleri (`npm run test:server`) 54/54.

Komut ayrıca şunları kontrol eder:
- `scripts/sync-commercial-rules.mjs --check`: sunucudaki kural kopyası katalogla aynı mı?
- `scripts/check-version-assets.mjs`: `index.html` içindeki `?v=` değerleri dosyalarla uyuşuyor mu?

**Gerçek müşteri görselleri (8 Aralık 2026, ürün sahibi kararı):** 12 müşterinin görselleri silindi ve hiçbir yerde kullanılmaz. Bu görselleri ortam değişkeniyle arayan testler, alt testler, fikstür çözücüsü ve "gizli görsel bekliyor" kategorisi kaldırıldı; testler yalnız repodaki sentetik/onaylı fikstürleri kullanır. Test kapısı artık atlanan alt testi veya eksik fikstürü de başarısız sayar. `tests/no-private-customer-fixtures.test.mjs`, bu kullanım yolları ya da müşteri adları repoya geri girerse kırılır.

Kurulum: `npm install`. Görsel testleri `@napi-rs/canvas` paketine ihtiyaç duyar, bu paket `npm install` ile gelir.

**Derleme notu:** `npm run build`, derlemeden önce logo regresyon kapısını (`scripts/check-logo-regressions.mjs`) çalıştırır. 8 Aralık 2026'dan beri bu kapı gerçek müşteri görseli istemez; `node scripts/check-logo-regressions.mjs` (155 test dosyası) görseller olmadan geçti. Logo kapısını atlayıp yalnızca derlemeyi denemek için:

```
node scripts/prepare-legacy-frontend.mjs --preview-only && node scripts/run-framework.mjs build
```

Bu komutla derleme 26 Kasım'da başarıyla tamamlandı.


**Otomatik test (GitHub Actions, `.github/workflows/test.yml`):** Her gönderimde ve çekme isteğinde şu adımlar çalışır:
- lint
- test kapısı
- sunucu testleri
- derleme
- yerel duman testi (`scripts/smoke-local.mjs`): yeni yerel D1 kurar; sayfaları, yönetim panelini ve talep uçlarını dener; geçerli bir talebi kaydedip okur.
- canlı bağımlılıklarda güvenlik taraması

CI makinesine geliştirme ortamıyla aynı yazı tipleri (sans-serif = Inter) ve Python PIL kurulur. 1 Aralık'ta ilk tam yeşil sonuç alındı.

**Makineye duyarlı testler (çözüldü, 1 Aralık 2026):** Üç sentetik görsel testi (`flexo-single-family-gradient`, `flexo-three-ink-rendered`, `source-package-ground`) girdi görselini o anda çiziyordu. Yazı ve renk geçişi işlemciye göre birkaç piksel farklı çıktığı için bu testler Xeon 6975P'de geçiyor, EPYC 9V74 ve Xeon 8573C'de kırılıyordu. Artık girdiler `tests/fixtures/frozen/` içindeki PNG'lerden okunuyor (`tests/helpers/frozen-canvas.cjs`). Girdiyi bilerek yeniden üretmek için: `HIJYENLAB_FREEZE_FIXTURES=1 node tests/<ad>.test.cjs`. Sonrasında üç CI çalıştırmasının üçü de yeşil geçti, biri EPYC'deydi.

**Bağımlılıklar (1 Aralık 2026):**
- next 16.4.6; react, react-dom ve react-server-dom-webpack 19.3.1.
- Kullanılmayan zod ve @hookform/resolvers kaldırıldı.
- `npm audit --omit=dev`: 0 açık.
- Kalan açıklar yalnızca yerel geliştirme araçlarında: wrangler/miniflare, vite, drizzle-kit, ayrıca vinext'in kullanılmayan og/görsel bağımlılıkları.
- vinext ve Cloudflare eklentisi henüz yükseltilmedi.

## 3. Ürün kuralları: tek kaynak

- Ürünler, minimum adetler, koli adetleri, fiyatlar ve baskısız ürünlerin sabit kokusu yalnızca `frontend/product-catalog.js` dosyasında. Koku listesi `frontend/fragrance.js` dosyasında.
- Sunucunun kullandığı kopya (`server/commercial-rules.generated.mjs`) elle düzenlenmez. Katalog değişince `node scripts/sync-commercial-rules.mjs` çalıştırılır.
- `tests/commercial-rules-sync.test.cjs` şu durumlarda kırılır: kopya eskiyse, tarayıcıdaki ürün listeleri katalogdan saparsa, talep formu kuralları katalogla uyuşmazsa.

## 3a. Kalıcı ürün sahibi kararları

- **Yapay zekâ yok (7 Aralık 2026):** Yayındaki site hiçbir işi yapay zekâ ya da görüntü tanıma servisine yaptırmaz. Tüm görsel işleme kendi kodumuzla, müşterinin tarayıcısında yapılır. Yalnız panelde, anahtar girilirse açılan Google Vision logo araması (`/api/logo-source-search`) tamamen kaldırıldı. `tests/no-external-ai.test.mjs` testi, koda bir yapay zekâ servisi adresi ya da anahtarı girerse kırılır.
- **Isıtıcı dolap bilgisi:** 7 × 12 ıslak mendil (BM21) dışındaki bütün fiyat tekliflerinin altında, isteğe bağlı ısıtıcı dolap RTD-23A kutusu gösterilir. Kutu hem teklif ekranında hem indirilen teklif JPG'sinde yer alır. Toplam tutara dahil edilmez, müşteriye seçim olarak sunulmaz, her teklifte otomatik çıkar. Baskısız teklifler de buna dahildir.
  - Bilgilerin tek kaynağı `frontend/heater-offer.js`.
  - `tests/heater-offer.test.cjs` testi şu durumlarda kırılır: kutu bir üründe kaybolursa, 7 × 12'de görünürse ya da toplam tutara girerse.
  - Garanti, UV veya sterilizasyon iddiası yazılmaz.
  - Teslim satırı: "havlu siparişinizle birlikte, tamamı aynı sevkiyatta gönderilir".
  - "Isıtıcıyı da teklife ekle" düğmesiyle müşteri adet seçer (1–20). Talep WhatsApp mesajına ve teklif görseline eklenir, toplam tutara girmez. Talep, açık izinli talep kaydında `leads.heater_quantity` sütununa yazılır ve yönetim panelinde "Isıtıcı dolap talebi" satırında görünür (göç: `drizzle/0005_lead_heater_request.sql`; yalnız sütun ekler, mevcut kayıtlara ve durum geçmişine dokunmaz). 26–27 Kasım'da yerel D1 üzerinde denendi.

## 4. Müşteri verisi ve gizlilik

- Müşteri fotoğrafları repoda yok.
- Uygulama dosyalarında müşteri adı geçmiyor:
  - Açılış örnekleri `gallery-examples/example-01…12` adını taşıyor, açıklamaları "Örnek tasarım N".
  - Onaylı müşteri görselleri nötr adlarla duruyor: `assets/reviewed-redraw-01.png`, `reviewed-logo-02.png`, `menu-preview-03.png`.
- **Ürün sahibinin kararı gereken konu:** Açılış örneklerindeki görseller gerçek müşteri logoları gösteriyor. Bunların herkese açık sitede gösterilmesi için müşteri izni olmalı. Dosya adları anonim, ama görselin kendisi logoyu gösteriyor.
- Bir müşteri vakasının sonucu otomatik üretilmiyor, elle onaylanmış sabit bir görselden geliyor (`reviewed-redraw-01.png`). Bu bir istisna. Algoritmanın o tür görsellerde başarılı olduğunu göstermez.

## 5. Bu dönemde yapılanlar (26 Kasım 2026)

- İlk ekrana yeni ana cümle ve tahmini teslim tarihi (bugün + 25 takvim günü) eklendi.
- Ücretsiz numune formu eklendi. Bilgiler WhatsApp mesajı olarak açılır, sunucuya kaydedilmez.
- Hesapsız tekrar sipariş eklendi: kod ve bağlantı. Tasarım görseli yalnızca aynı cihazda, müşteri taslak kaydını açtıysa geri gelir.
- 3D paket görünümü denendi ve kaldırıldı.
- 24 başarısız test kapatıldı:
  - 12 test eskimişti ve güncel davranışa uyarlandı.
  - 2 test gerçek hatayı gösteriyordu ve hatalar düzeltildi: JPEG halkalanması ile kenar yumuşatması ayrı mürekkep sayılıyor, bu da klişe sayısını şişiriyordu. 23 müşteri görselinde sonuç ve renk sayısı birebir aynı kaldı.
  - Geriye kalan 12 test gizli görsel bekliyordu (8 Aralık 2026'da kaldırıldı, bkz. bölüm 2).
- Ürün kuralları tek kaynakta toplandı.
- Müşteri adları uygulama dosyalarından çıkarıldı.
- Eski sürüm belgeleri `docs/arsiv/` klasörüne taşındı.

## 6. Açık işler (26 Kasım 2026, eski; güncel liste bölüm 0.3)

Bunlar yapılmadı. Bu ortamda yapılamazlar ya da ürün sahibinin kararını gerektirirler.

1. Gerçek iPhone Safari ve Android Chrome üzerinde uçtan uca kabul testi. Şimdiye kadar yalnızca Playwright cihaz emülasyonu kullanıldı.
2. Cloudflare Sites Dispatch arkasında yönetim paneli giriş güvenliğinin ve başlık taklidine karşı korumanın canlı ortamda denenmesi (`app/chatgpt-auth.ts`, `server/README.md`).
3. D1 tablo değişikliklerinin önce deneme veritabanında uygulanması ve geri dönüş planı.
4. KVKK aydınlatma metni, saklama süresi ve veri işleyen sözleşmeleri. — TAMAM (ürün sahibi, 7 Aralık 2026).
5. Numune ve tekrar sipariş taleplerinin açık izinle sunucuda kaydedilmesi. Veritabanı değişikliği gerekir.
6. Eğik veya kavisli tabela yazısı için kullanıcının köşe işaretleyerek onayladığı bir "düzleştirme önerisi".
7. ~~Gizli görsel testleri için erişimi kısıtlı ayrı bir test ortamı.~~ Gereksiz: gerçek müşteri görseli testleri 8 Aralık 2026'da kaldırıldı.
8. Ön yüzde global değişkenlere bağımlılığın envanteri ve kademeli olarak modüllere ayrılması.
9. **Açılış mockupları değişecek (ürün sahibi isteği, 1 Aralık 2026):** Uygulama açılınca otomatik dönen tasarım örnekleri farklı firmalarla değiştirilecek. Hem renkli zemin hem beyaz zemin örnekleri olacak. Firma listesi ürün sahibinden (`frontend/preview-sources.js`, `frontend/gallery-examples/`). — YAPILDI: Hilton, Yakamengen, Rixos, Uluova (müşterinin açık tasarımından ön + arka yüz), Swissotel.


## 6a. Canlıya alırken dikkat

1. **Önce veritabanı, sonra kod:** `drizzle/0005_lead_heater_request.sql`, yeni sunucu kodundan önce canlı D1'e uygulanmalı. Aksi halde talep kaydı `heater_quantity` sütununu bulamaz ve başarısız olur. Önce yedek alınmalı, mümkünse önce deneme D1'inde çalıştırılmalı.
2. **Talep kaydı içerik denetimi (1 Aralık 2026'da karara bağlandı):** Ürün sahibi "yerel denetim yeter" kararını verdi. Talepler sunucudaki yerel küfür ve hakaret listesinden geçiyor, temizse kaydediliyor. Yönetim panelinde "otomatik bağlam denetimi yapılmadı" notu çıkıyor. Dış servis kullanılmıyor. Önceki durum şuydu: `server/lead-service.mjs`, her talebi `guardTransmission` ile denetliyor, ama API uçları bir denetim servisi vermiyor (`adapter` boş). Bu yüzden talep kaydı açılsa bile her talep `content_check_unavailable` hatasıyla reddedilir. Bu sorun 27 Kasım'dan önce de vardı. Talep kaydını açmadan önce bir denetim servisi bağlanmalı ya da denetimin nasıl yapılacağına karar verilmeli.

## 7. Klasör rehberi

| Yol | İçerik |
|---|---|
| `frontend/` | Uygulamanın kendisi (düz JavaScript). Görsel işleme dosyaları: `product-photo.js`, `sign-lettering.js`, `print-inks.js`, `flexo-design-proposal.js`. Uygulamada yapay zekâ modeli yoktur (yazı tanıma modeli 19 Aralık 2026’da kaldırıldı). |
| `app/`, `server/`, `worker/`, `db/`, `drizzle/` | Cloudflare sunucu tarafı, API uçları ve veritabanı şeması. |
| `tests/` | `*.test.cjs` ve `*.test.mjs` testleri, `fixtures/` (sentetik/onaylı girdiler). |
| `scripts/` | Test kapısı, kural eşitleme, dosya sürümleme, derleme yardımcıları. |
| `docs/` | Güncel teknik notlar (TCMB servisi, flekso üretim, kaynak zemin kapsamı vb.). |
| `docs/arsiv/` | Eski sürüm notları ve kanıt belgeleri. Yalnızca tarihsel kayıt. |

## Kurul denetimi sonrası yapılanlar (2 Aralık 2026)
- Görünmez logo (zeminle aynı renk) ve boş görsel artık onaylanamıyor; tek tıkla zemin önerisi var (`frontend/visibility-guard.js`).
- 160 pikselden küçük kaynaklarda bulanıklık uyarısı. Tabela/kartvizit fotoğrafı yolunda (illuminated-sign) kelime kaybı kontrolü VAR (OCR değil, piksel kanıtı): kaynakta zeminden ayrışan ama tek mürekkep katmanına alınamayan pikseller yazı satırı gibi diziliyorsa ya da harf kenar geçişi ortalama 3,5 pikselden genişse (bulanık) onay kutusunda "Yazıların tamamı görünüyor mu? Eksik varsa net dosyayı WhatsApp’tan gönderin" uyarısı + WhatsApp düğmesi + özgün fotoğrafla karşılaştırma açılır. Aynı yolda krem/kırık beyaz kâğıt yüzey (en düşük kanal ≥ 220; nötr fark ≤ 10, sıcak ton R≥G≥B fark ≤ 28) beyaz ambalaj zemini sayılır → beyaz zemin fiyatı (F19-1). Diğer fotoğraf yollarında (ürün fotoğrafı referansı, uyarlanmış fotoğraf önerisi) bu kelime kaybı kontrolü YOK.
- "Görsel hazırlanıyor…" yazısının takılı kalması düzeltildi.
- Hazır müşteri sonuçları yalnız birebir dosya özetiyle eşleşiyor; şekil benzerliği ve dosyası olmayan kayıtlar kaldırıldı.
- Teklif: "Demo" yerine "Ön teklif · 15 gün geçerlidir"; WhatsApp özet mesajında klişe, kargo ve toplam; Oshibori teslim yazısı teyitli; ısıtıcı satırında kargo.
- Güvenlik: sayfa CSP'si HTTP başlığı olarak da gönderiliyor (`frontend/_headers`), yalnız hijyenlab.com gömebilir; nosniff, HSTS; kopyalanmış Cloudflare betiği silindi.
- Talep formu: aynı adresten 10 dakikada en fazla 5 talep (sunucu belleğinde, kalıcı değil). Canlıda Cloudflare WAF oran sınırı kuralı ve istenirse Turnstile eklenmeli (hesap ayarı gerekir).
- Süresi dolan talepler artık her yeni talepte de siliniyor (yalnız panel açılınca değil).
- Siteye gömme: sitenin 85vh çerçevesiyle telefonda denendi; yardım çubuğu tıklanabiliyor, yükleme ana sayfayı kaydırmıyor. Kod değişikliği gerekmedi.
- Ürün sahibi kararı: talep formu ilk günden açık olacak. Bu yüzden yayından önce yönetim paneli başlık taklidi canlıda denenmeli ve D1 yedeği alınmalı (0004 tabloları yeniden kuruyor).

## Yayın öncesi hazırlık (2 Aralık 2026)

- 0004/0005 göçü, içinde kayıt olan bir kopyada denendi: veri kaybı yok (`tests/migration-data-preservation.test.mjs`). Yedek ve sıra: `docs/YEDEK_VE_GOC.md`.
- Yönetim paneli başlık taklidi betiği: `node scripts/admin-spoof-check.mjs https://<canlı-adres>`. Yerelde (platform yokken) sahte başlığı doğru yakaladı. **Canlıda henüz çalıştırılmadı.**
- `yayin/hazirlik` dalı: DENEME rozeti ve demo/prototip yazıları kaldırıldı. Birleştirilmedi. Sayfada arama motoru engeli (noindex) zaten yok.

## Çok dil (7 Aralık 2026, dal `ozellik/cok-dil`)

**Yapıldı**
- 11 dil: tr, en, de, fr, es, ru, ro, ar, el, bg, it. Dil seçimi: `?lang=xx` → tarayıcı dili → tr; geçersiz değer → tr. `<html lang/dir>` dinamik; ar sağdan sola, Latin rakam (`ar-u-nu-latn`), sistem yazı tipi.
- Katman: `frontend/i18n/i18n.js` (Türkçe metin anahtar; sayfa metinleri, öznitelikler, uyarı pencereleri, WhatsApp mesajları ve çizim etiketleri çevrilir). Türkçede hiçbir şey yapmaz. Eksik anahtar Türkçe kalır, konsola bir kez uyarı yazar.
- Sözlükler: `i18n-src/<dil>.json` → `node scripts/i18n-build.mjs` → `frontend/i18n/<dil>.js`. İkinci tur ekleri `i18n-src/extra.json` (`node scripts/i18n-merge-extra.mjs`). Kaynak liste: `scripts/i18n-extract.py` → `i18n-src/source.json` (1.566 metin, 10 dilde tam).
- Yabancı pazar (`frontend/foreign-market.js`, `.css`): TL/KDV/il-ilçe/kargo yok, kur servisi çağrılmaz. Koli bazlı teklif isteği (en az 1 palet = 36 koli, ürünler karıştırılabilir), özel koku en az 2 palet (72 koli), tüm ülkeler listesi, e-posta zorunlu / telefon isteğe bağlı, "Üretim 25 gün + nakliye ayrı", numune ücretsiz + kargo alıcıya, baskısız ürün palet bazında 5 günde hazır, ısıtıcı fiyatsız gösterilir, WhatsApp mesajı müşterinin dilinde.
- Sunucu: talep kaydına `lang` ve `market_json` (ülke, koli, özel koku). Göç `drizzle/0006_lead_language_market.sql` (yalnız sütun ekler). Yönetim paneli Türkçe kalır, müşterinin dilini ve ülkesini gösterir.
- Açılış örnekleri: yabancı dillerde yalnız Hilton, Rixos, Swissôtel (25×30 rulo) her üründe döner; Türkçede değişiklik yok.
- Gizlilik bildirimi çevirileri: `frontend/kvkk-<dil>.html` (aynı veri sorumlusu, GDPR bölümü eklendi). Türkçe `kvkk.html` değişmedi.
- Testler: `tests/i18n-core.test.cjs` (dil seçimi, çeviri, sayı biçimi, sözlük kapsamı, gizlilik sayfaları), `tests/i18n-smoke.test.mjs` (11 dil, 360 px telefon: lang/dir, görünür Türkçe yok, TL/KDV/il yok, yatay kaydırma yok, logo yükleyip teklif sayfasına kadar akış, kur servisi çağrılmıyor). CI'ya Playwright kurulumu eklendi.

**Açık / bilinen sınırlar**
1. İtalyanca ana site metni yok; terimler İngilizce ana siteye göre seçildi ("Design Studio"). İtalyan sitesi hazır olunca terimler gözden geçirilmeli.
2. Fransızca sözlükte `ç` harfi kullanılmadı (eski kontrol Türkçe harf sayıyordu); bazı kelimeler eş anlamlıyla yazıldı. Kontrol artık dile göre; istenirse "aperçu" gibi doğal kelimelere dönülebilir.
3. Metin parçalarından birleşen bazı nadir uyarılarda (eski taslak geri yükleme, iç teşhis yazıları) Türkçe kalabilir. Ana akış, baskısız ürün, özel koku, numune ve teklif ekranları tarandı.
4. Gerçek telefonda (iPhone Safari, Android Chrome) ve sağdan sola Arapçada elle kabul testi yapılmadı; yalnız Playwright.

**Canlıya alırken**
- Önce `0006` göçü (yedekten sonra), sonra kod.
- Türkçe sitedeki iframe adresine `?lang=tr` eklenmesi önerilir (tarayıcı dili İngilizce olan Türk ziyaretçi yanlışlıkla yabancı akışa düşmesin).
- `?lang` parametresi ve iframe davranışı değişmedi; CSP `frame-ancestors` aynı.

## Kendi Cloudflare hesabı (7 Aralık 2026, dal `ozellik/cloudflare`)

- Barındırma kararı: ChatGPT Sites yerine şirketin kendi Cloudflare hesabı (Workers + D1). Panel yalnız ürün sahibine açık; giriş Cloudflare Access ile, e-postaya gelen kodla yapılır. Taşınacak eski kayıt yok.
- `server/access-auth.mjs`: Access imzasını (RS256, aud, iss, süre) doğrular. Sahte başlık kabul edilmez. Test: `tests/access-auth.test.mjs`.
- `app/admin-auth.ts`: Kendi hesapta Access ayarı eksikse panel tamamen kapalı kalır, eski kimliğe geri dönülmez.
- `vite.config.ts`: `HL_DEPLOY=cloudflare` ile gerçek D1, Worker adı, özel alan adı ve ortam değişkenleri devreye girer. Saklama süreleri KVKK metnine göre: talep 365 gün, ölçüm kapalı (30 gün).
- `.github/workflows/deploy.yml`: Yalnız elle başlatılır; onay kutusuna `YAYINLA` yazılması ve `production` ortam onayı gerekir. Testler → derleme → D1 göçleri → yayın.
- Web yöneticisi kurulum adımları: `docs/CLOUDFLARE_KURULUM.md`.
- Bekleyen: Cloudflare hesabı ve DNS bilgisi (web yöneticisinden). Yayın sonrası panel güvenlik betiği (`scripts/admin-spoof-check.mjs`) canlı adreste çalıştırılacak.

## Talep bildirimi ve numune telefonu (7 Aralık 2026, dal `ozellik/talep-bildirimi`)

- Ürün sahibi kararı: Her yeni teklif talebinde e-posta gider (`server/lead-notify.mjs`). Gönderim Cloudflare'in kendi e-posta bağlamasıyla yapılır; dış servis ya da yapay zekâ yok.
- E-postada kişisel veri yok: ad, telefon, e-posta, adres, marka yazısı ve görsel eklenmez. Yalnız ürün, adet ya da koli, dil/ülke, ısıtıcı adedi ve panel bağlantısı bulunur. Aynı talep tekrar gönderilirse ikinci e-posta gitmez. Gönderim hatası talep kaydını bozmaz.
- Ayar: `HL_NOTIFY_TO`, `HL_NOTIFY_FROM`. Boşsa bildirim kapalıdır. Email Routing yalnız `bildirim.hijyenlab.com` alt alanında açılır; şirket e-postasına dokunulmaz (`docs/CLOUDFLARE_KURULUM.md` 5a).
- Yerelde denendi: talep 201 döndü, e-posta oluştu, içerik doğru.
- Numune formu telefonu en fazla 15 hane (uluslararası üst sınır).
- İtalyanca: ürün sahibi kararıyla mevcut çeviri kullanılır.
