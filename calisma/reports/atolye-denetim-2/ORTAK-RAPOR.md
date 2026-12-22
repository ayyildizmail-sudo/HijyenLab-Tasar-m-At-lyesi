# HijyenLab Tasarım Atölyesi: İkinci Denetim, Kurul Ortak Raporu

**Tarih:** 22 Aralık 2026
**Konu:** Tasarım Atölyesinin (`cok-dil/`, yurt dışı sürümü `cok-dil/yd/` ve ana sitedeki çerçeve `ana-sayfa/<dil>/#hl-atolye-uygulama`) 9 Aralık denetiminden sonraki durumu
**Hazırlayan:** Kurul sekreteri (18 denetçinin sonuçlarından ve yeni bulguların ayrıca yapılan doğrulamasından derlendi)
**Önceki rapor:** `calisma/reports/atolye-denetim/RAPOR.md` (9 Aralık 2026)
**Denetçi raporları:** `calisma/reports/atolye-denetim-2/denetciler/` (her denetçinin dosya adı puan tablosunda yazıyor; ekran görüntüsü ve betik adları o raporlarda)

> Not: Bu rapordaki "denetçiler" gerçek firmalar değildir; her biri farklı bir uzmanlık rolü verilmiş yapay zekâ denetçisidir.

**Bu raporu okuyacak geliştirme ekibi için:**
- "TR" Türkçe atölye (`cok-dil/?lang=tr`), "YD" yabancı dil atölyesi (`?lang=en|de|fr|es|it|ru|bg|ro|el|ar`) demektir.
- "Kural" denince `calisma/DESIGN.md` ve `KARARLAR.md`'deki kullanıcı kararları kastedilir.
- Her bulguda yer (dil, ürün, adım, adres parametresi), tekrarlama yolu, kanıt ve öneri var. "Tasarım değişikliği — kullanıcı onayı gerekir" işareti taşıyan öneriler, görünen düzeni veya akışı değiştirdiği için kullanıcı onayı olmadan uygulanmamalıdır.
- Hiçbir talep gerçekten gönderilmedi; denetçiler WhatsApp bağlantısını ve mesaj metnini yakaladı, sunucuya giden istekleri yerelde durdurdu.

**Sık geçen terimler:**
- **CLS (sayfa kayması puanı):** Sayfa yüklenirken veya bir işlemden sonra içeriğin ne kadar zıpladığını ölçer. 0,1 altı iyi, 0,25 üstü kötü sayılır.
- **LCP:** Sayfadaki en büyük içeriğin ekranda görünme süresi.
- **Çerçeve (iframe):** Atölyenin ana sitenin içine gömülü küçük bir pencere gibi açılması.
- **RTL:** Sağdan sola yazılan düzen (Arapça).
- **Taslak saklama:** Müşterinin işini tarayıcıda saklayıp sayfa yenilenince geri getiren özellik.
- **axe:** Otomatik erişilebilirlik tarama aracı.
- **Yardım çubuğu:** Ekranın altında sabit duran "Yardım ister misiniz?" çubuğu (`#contactTelephone`, `#contactWhatsApp`).

---

## 1. Yönetici özeti

1. **Atölye 9 Aralık'tan bu yana belirgin biçimde iyileşti.** Ortalama puan **7,07 / 10**. Önceki raporun 30 bulgusundan **13'ü düzeldi, 10'u kısmen düzeldi, 6'sı duruyor**, 1'i kullanıcı kararıyla kapsam dışı. Kritik bulgu (K1, oshibori özel koku minimumu) ve yüksek bulguların çoğu (Y1, Y3, Y4, Y7) kapandı.
2. **En büyük ortak sorun, 18 denetçinin neredeyse hepsinin bildirdiği yabancı dil iletişim kanalı.** Bütün yabancı dillerde sabit yardım çubuğunda telefon düğmesi (yurt içi biçimde numara) ve WhatsApp var, e-posta düğmesi yok. Numune formu yalnız WhatsApp ile gönderiyor. Kural: yabancı dilde iletişim e-postayla, telefon yalnız altbilgide.
3. **TR baskısız üründe teslim süresi 25 gün yazıyor**; kural 5 gün. Ekranda, JPG teklifte ve mesajda aynı (5 denetçi, doğrulandı).
4. **Yurt dışında baskısız üründe "en az 1 koli" yazıyor** ve hemen altında "en az 1 palet" yazıyor; form 1–35 koli talebini de gönderebiliyor (6 denetçi).
5. **Oshibori yazımı Rusça, Yunanca, Bulgarca ve Arapçada kurala uymuyor** (Latin "Oshibori"; Arapçada "أوشيبوري" hiç yok), TR/FR/ES'de cümle içinde büyük harfle yazılıyor (12 denetçi).
6. **Yabancı dilde taslak, teklif formundaki firma adını ve koli sayısını kaybediyor**, ekran ise "bilgileriniz korundu" diyor. **İndirilen JPG/PDF'te ürün adı her dilde Türkçe** kalıyor. **Tekrar sipariş ekranı 20 gün yerine 25 gün** gösteriyor ve "Koku:" etiketi Türkçe.
7. **9 Aralık'tan sürenler:** ana sitedeki sabit yükseklikli çerçeve (telefonda çerez bandı, "Sayfaya devam et" düğmesi ve yardım çubuğu teklif dökümünü örtüyor), taslak yenilemede yanlış adım ve sahte "Ürün değişti" uyarısı (O5), sonuç ekranında 15 gün geçerliliğin olmaması (O2), WhatsApp mesajında ürün bedeli satırının olmaması (O11), masaüstünde yükleme düğmesinin ilk ekranın altında kalması (O8).
8. **Yeni yüksek önemli tekil bulgular:** TR "Diğer" kokuda adet düğmesine telefonda ilk dokunuşun boşa gitmesi, desenli fotoğrafta ekranın 37–55 saniye donması, yavaş telefonda teklif özetinde 0,32'lik sayfa kayması, çok küçük logoda kalite uyarısı yerine yanlış "logonuz görünmüyor" uyarısı. Ortak bulgularda kritik yok, 4 yüksek var; tekil doğrulanmış yüksek bulgu 4 tane.

---

## 2. Puan tablosu

| # | Denetçi | Uzmanlık | Puan | Rapor dosyası |
|---|---|---|---|---|
| 1 | Firma 1 | B2B kurumsal site ve uygulama ajansı (teklif akışı, mobil, hız, çerçeve, TR/EN/DE + AR/RU) | 7,5 | `f1.md` |
| 2 | Firma 2 | Çok dilli, uluslararası arama görünürlüğü ve yerelleştirme ajansı | 7,5 | `f2.md` |
| 3 | Firma 3 | Sosyal medya ve marka ajansı (paylaşım, indirilen görsel, marka dili) | 7,0 | `f3.md` |
| 4 | Firma 4 | Performans ve kod kalitesi stüdyosu (hız, yükleme, kayma) | 6,5 | `f4.md` |
| 5 | Firma 5 | Kullanıcı deneyimi, dönüşüm ve metin ajansı | 7,0 | `f5.md` |
| 6 | Atlas Dijital | Genel dijital ajans (dönüşüm, kullanılabilirlik, marka/metin, çok dil, hız) | 7,0 | `atlas.md` |
| 7 | Nordlicht Studio | Almanca pazar (TR akışı da uçtan uca) | 7,0 | `nordlicht.md` |
| 8 | Maison Pixel | Marka tasarımı ve görsel kalite, Fransızca/İtalyanca | 7,2 | `maison.md` |
| 9 | Ibérica Web | İspanyolca/İtalyanca pazar ve yerelleştirme | 7,5 | `iberica.md` |
| 10 | Volga Interactive | Rusça/Bulgarca pazar, Kiril yazı | 7,0 | `volga.md` |
| 11 | Carpathia Labs | Rumence/Yunanca/Bulgarca, Balkan pazarı | 7,0 | `carpathia.md` |
| 12 | Levant Digital | Arapça ve Körfez pazarı, sağdan sola düzen | 7,0 | `levant.md` |
| 13 | Boğaziçi Büyüme | Türkiye pazarı, WhatsApp ile satış, teklif akışı | 7,0 | `bogazici.md` |
| 14 | Meridian Erişim | Erişilebilirlik (klavye, ekran okuyucu, karşıtlık, dokunma hedefi) | 8,0 | `meridian.md` |
| 15 | Harbor B2B | İhracat ve firmalar arası satış (palet, koli, yurt dışı form, numune, tekrar sipariş) | 6,0 | `harbor.md` |
| 16 | Yazılımcı gözü: Claude Haiku | Hızlı kod ve metin taraması, eksik çeviri | 7,0 | `haiku.md` |
| 17 | Yazılımcı gözü: Claude Sonnet | Kod, çeviri ve metin incelemesi | 7,0 | `sonnet.md` |
| 18 | Yazılımcı gözü: Claude Opus | Derin kod ve mimari (durum yönetimi, hata yolları, ana siteyle iletişim) | 7,0 | `opus.md` |
| | **Ortalama** | | **7,07** | |

En yüksek puan erişilebilirlik denetçisinden (8,0; axe taraması her adımda 0 ihlal), en düşük ihracat denetçisinden (6,0; yurt dışı kurallarındaki çelişkiler). 9 Aralık raporunda tek denetçi vardı ve puan verilmemişti; bu yüzden puan karşılaştırması yapılamıyor.

---

## 3. Önce / sonra: 9 Aralık bulguları ve tavsiyeleri

Durum, denetçilerin çoğunluğuna ve kanıta göre yazıldı. Bir maddeyi ölçmeyen denetçiler (uzmanlık dışı) sayıma katılmadı.

**Toplam:** 30 bulgu → **Düzeldi 13 · Kısmen 10 · Duruyor 6 · Kapsam dışı 1** (kötüleşen madde yok; O6'nın bir alt durumu geriledi, aşağıda).

### 3.1 Kritik ve yüksek bulgular

| Kod | 9 Aralık'ta ne denmişti | Bugün | Kanıt | Yorum |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu TR'de 20.000, YD'de 2 palet gösteriliyor (doğrusu 10.000 adet / 1 palet) | **Düzeldi** (17/17) | `?lang=tr&urun=OSHIBORI` → koku "Diğer": "en az 10.000 adet · Adedi 10.000 yap (40 koli)". EN: "at least 1 pallet (36 cartons = 9,000 pcs) · Set to 36 cartons (1 pallet)". Diğer ürünlerde TR 20.000, YD 2 palet doğru (f1 `out-tr-osh.txt`, volga `ru-390-OSHIBORI-3koku-other.png`) | Tam çözülmüş. Ancak TR'de bu düğmeye telefonda ilk dokunuş boşa gidiyor (bkz. Bölüm 6, Nordlicht ve Haiku). |
| Y1 | YD "Diğer" düğmesi "20.000 yap (50 koli)" diyor, metin 2 palet; "koli" Türkçe | **Düzeldi** (17/17) | EN "Set to 72 cartons (2 pallets)", DE "Auf 72 Kartons setzen (2 Paletten)", RU "Установить 72 коробки (2 паллеты)"; form 72 koliyle açılıyor | — |
| Y2 | YD'de Türkçe kalan metinler ("1 renk", "Koku:", "koli") | **Kısmen** (13 Kısmen, 4 Düzeldi) | Ana akışta 10 dilde ekranda Türkçe yok (f1 `t5.js`, f2 `tarama.js`). Kalanlar: indirilen JPG/PDF'te Türkçe ürün adı, tekrar sipariş kartında "Koku:", arka yüzde "Renk 1" ve "@isletmeniz / www.ornek.com", konsolda her dilde 2–7 "eksik çeviri" uyarısı | Ekrandaki asıl sorun çözüldü; müşteriye giden dosya ve yan ekranlarda kalıntı var (Bölüm 4, madde 6 ve 7). |
| Y3 | Tarayıcının geri tuşu atölyeden çıkarıyor | **Düzeldi** (16 Düzeldi, 1 Kısmen) | Teklif → koku → arka yüz → tasarım adım adım dönüyor, logo ve bilgiler korunuyor, son adımda çıkış uyarısı var; çerçevede de çalışıyor (f4 `geri.js`, `cgeri.js`; meridian `k26.js`) | Kenar durumu: taslak kapalıyken sayfa yenilenip Geri'ye basılınca tasarımı olmayan koku ekranı açılıyor (Bölüm 6, Opus). |
| Y4 | Açılışta içerik zıplıyor (CLS masaüstü 1,23, telefon 0,32) | **Düzeldi** (15/15) | CLS masaüstü 0,021, 390 px 0,000–0,025, EN/DE/RU 0,000 | Düzeltme ana bölümü bütün JS bitene kadar gizleyerek yapılmış; yan etkisi Bölüm 6'da (Firma 4). |
| Y5 | 159 istek, 2,3 MB; boş ambalaj PNG'si 1,3 MB | **Kısmen** (11 Kısmen, 1 Düzeldi, 1 Duruyor) | İstek sayısı 17–21; boş ambalaj `bm12-blank.webp` 85–87 KB. Açılışta yine yaklaşık 1,7 MB JS iniyor (sıkıştırılmış yaklaşık 510–630 KB): `hl-ertelenen-4.js` 764–783 KB, `hl-ertelenen-1.js` 537–550 KB; yabancı dilde ayrıca 183–279 KB sözlük | Çelişki: Haiku "`bm12-blank.png` hâlâ yükleniyor" dedi; ağ ölçümü yapan 8 denetçi WebP'nin yüklendiğini gördü. Çoğunluk ve ölçüm WebP yönünde. |
| Y6 | Ana sitede sabit yükseklikli çerçeve, çift kaydırma, çerez bandı formu örtüyor | **Kısmen** (9 Kısmen, 9 Duruyor) | Çerçeve telefonda 717 px, masaüstünde 800–900 px sabit; içerik 1.192–2.281 px. Telefonda alttaki yaklaşık 140–190 px'i çerez bandı, "Sayfaya devam et" düğmesi ve atölye yardım çubuğu birlikte örtüyor (bogazici `iframe-anasayfa-390-3-teklif.png`, maison `iframe-mob-yanyana.png`). Çerçeve içinde başlık gizlenmiş, "Tam ekranda açın" bağlantısı eklenmiş | Denetçiler eşit bölündü. İyileştirmeler var, ama asıl sorun (sabit yükseklik ve örtme) duruyor. Tam ekran çözümü KARARLAR madde 28'de yayından sonraki ilk aya alınmış. |
| Y7 | "Fiyatınız" başlığı var, fiyat yok; önce kişisel bilgi isteniyor | **Düzeldi** (15/15) | Fiyat dökümü ad/telefon istenmeden görünüyor (f5 `tr-05-teklif.png`) | — |

### 3.2 Orta bulgular

| Kod | 9 Aralık'ta ne denmişti | Bugün | Kanıt | Yorum |
|---|---|---|---|---|
| O1 | TR numune formunda kargo bilgisi yok; "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler" cümlesi | **Duruyor** (13 Duruyor, 1 Kısmen) | `?lang=tr&numune=1`: kargo satırı yok, cümle aynı. YD'de "kargo alıcıya ait" notu doğru; ES/IT'de "ekibimiz belirler" karşılığı da duruyor (iberica) | 9 Aralık önerisindeki "en geç ertesi gün kargoda" ifadesi hakkında bazı denetçiler "kargo günü yazılmamalı" dedi; doğrulama bu kuralın KARARLAR'da yazılı olmadığını buldu. Güvenli yol: yalnız "Ücretsiz · kargo bizden" eklemek; gün yazılıp yazılmayacağını kullanıcıya sorun. |
| O2 | 15 gün geçerlilik yalnız JPG ve WhatsApp mesajında, ekranda yok | **Duruyor** (12/12) | Sonuç ekranında geçerlilik yok (f5 `tr-06-sonuc-tam.png`) | — |
| O3 | Sayı biçimi tutarsız ("5200"/"5.200"), tekil/çoğul hataları | **Kısmen** (11 Kısmen, 6 Düzeldi) | TR'de her yerde "5.200", EN "(1 pallet)", DE "(1 Palette)" düzeldi. Kalanlar: AR'da aynı akışta "22,5", "0.28" ve "9,000"; IT'de "9000 pz" ile "14.400 pz" yan yana; FR'de "14400" ile "14 400"; 1 kolide "1 cartons / 1 Kartons / 1 cajas / 1 кашона"; tekrar sipariş kartında yabancı dilde TR biçimi "5.200" | TR çözüldü; yabancı dillerde ayrıntı sorunları sürüyor. |
| O4 | Müşteriye teknik iç mesajlar (istatistik, "doğrulayamıyoruz") | **Düzeldi** (10 Düzeldi, 2 Kısmen) | "İndirme başlatıldı. Başlamazsa aşağıdaki görseli açıp kaydedin."; istatistik mesajı yok | Kalan küçük örnekler: "Cihazınıza kaydedildiği buradan doğrulanamaz" notu (Firma 3) ve EL oshiboride Türkiye Merkez Bankası kur mesajı (Carpathia). |
| O5 | Taslakla yenilemede tasarım adımına dönüş, sahte "Ürün değişti", iki onay düğmesi | **Duruyor** (13 Duruyor, 1 Kötüleşti) | Teklif adımında yenileyince tasarım adımı, "Ürün değişti…" ve iki onay düğmesi; TR'de işletme adı korunuyor (opus `taslak-draft-yenile.png`) | Volga "Kötüleşti" dedi, çünkü yabancı dilde form bilgileri de kayboluyor; bu ayrı yeni bulgu olarak yazıldı (Bölüm 4, madde 8). |
| O6 | Küçük görsel uyarısı onay düğmesinin altında; fotoğrafta 25 MB model penceresi | **Kısmen** (6 Kısmen, 5 Duruyor, 1 Kötüleşti) | 25 MB pencere artık görülmüyor. Uyarı hâlâ onay düğmesinin altında (ör. 390 px'te onay y=622, uyarı y=708; 1280 px'te 806 / 971). 24×12 px logoda boyut uyarısı hiç çıkmıyor, yerine yanlış "zemin rengiyle aynı, görünmüyor" uyarısı çıkıyor (atlas `kotu-kucuk_png.png`, meridian `kotu-kucuk.png`) | Uyarının yeri düzelmedi; çok küçük logoda davranış geriledi (Bölüm 6, Atlas ve Meridian). |
| O7 | YD koli alanı minimumun altına uyarısız giriliyor | **Kısmen** (9 Kısmen, 6 Düzeldi, 1 Duruyor) | 10 koli yazınca anında "below 1 pallet" açıklaması çıkıyor. Ama alan hatalı işaretlenmiyor (`aria-invalid` yok), gönder düğmesi 1 koliyle de etkin | Bkz. Bölüm 4, madde 3. |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | **Duruyor** (13 Duruyor, 1 Düzeldi) | 1280×800'de y=942, 1280×900'de y=1.042, 768×1024'te y=1.033–1.061 (telefonda ilk ekranda) | Haiku "Düzeldi" dedi; diğer 13 denetçinin ölçümü düğmenin ilk ekran dışında olduğunu gösteriyor. |
| O9 | Sonuçta üç eşit düğme; WhatsApp yolu üç elle adım | **Düzeldi** (11 Düzeldi, 3 Kısmen) | Tek birincil yeşil "WhatsApp'tan gönder", diğerleri "Paylaş / indir" altında | Telefonda görsel mesaja otomatik girmiyor (Bölüm 4, madde 12). |
| O10 | AR'da oklar ters, unvanda nokta kayıyor | **Düzeldi** (9 Düzeldi, 2 Kısmen) | İleri "←", geri "→"; unvan `dir=ltr` ile yalıtılmış | Kalan: AR galerideki önceki/sonraki okları ve adım çubuğundaki oklar ters (Bölüm 4, madde 18). |
| O11 | WhatsApp teklif mesajında "Ürün bedeli" satırı yok | **Duruyor** (11 Duruyor, 2 Kısmen) | Mesajda klişe, kargo, toplam ve 15 gün var; ürün bedeli ve teslimat ili yok (contact-help.js) | "Adet: 5.200" biçimi düzeldi. |

### 3.3 Düşük bulgular

| Kod | 9 Aralık'ta ne denmişti | Bugün | Kanıt | Yorum |
|---|---|---|---|---|
| D1 | Küçük dokunma alanları | **Kısmen** | Açılır başlıklar 44 px'e çıkmış. Üstteki e-posta/web bağlantıları hâlâ 96×17 px; arka yüz açılır başlığı 19 px, kaydırıcılar 16 px, Pantone başlığı ve YD altbilgi bağlantısı 15 px (meridian) | — |
| D2 | Dosya seçici tür kısıtsız, mesaj SVG'yi saymıyor | **Kısmen** | Çelişki var: 4 denetçi `#unifiedUpload` `accept` alanını boş buldu, 2 denetçi `image/png,image/jpeg,image/svg+xml,application/pdf` buldu (sürüm/kopya farkı olabilir; `cok-dil/` ve `cok-dil/yd/` ayrı kontrol edilmeli). Bozuk dosya mesajı hâlâ "PNG, JPG veya PDF" (DE/AR/EL/ES de), ES'de mesaj iki yerde birden çıkıyor | — |
| D3 | Boşluk tuşu yüklemeyi açmıyor | **Düzeldi** | Boşluk ve Enter dosya seçiciyi açıyor | — |
| D4 | axe taramasında iki küçük not | **Düzeldi** | Nordlicht ve Meridian taradı: TR/AR/RU/DE, 320–1280 px, bütün adımlar ve çerçeve içi 0 ihlal | Diğerleri taramadı. |
| D5 | Ön dökümde kargo satırında "Kargo" sözcüğü yok | **Düzeldi** (7 Düzeldi, 2 Duruyor, 1 Kısmen) | "Kargo · Türkiye geneli…", sonuçta "Kargo · İstanbul" | Boğaziçi: baskısız sonuçta satır hâlâ etiketsiz. |
| D6 | Galeride gerçek otel markası | **Kapsam dışı** | KARARLAR madde 3: gerçek müşteri işi, kullanıcı kararı | Galeri başlığının "Tasarım örnekleri" yerine "Müşterilerimiz için ürettiklerimizden" olup olmayacağı kullanıcıya sorulmalı (5 denetçi değindi; doğrulama bu kararın atölye galerisini kapsadığını teyit etmedi). |
| D7 | YD formunda ülke tarayıcı diline göre kendiliğinden seçiliyor | **Duruyor** (9 Duruyor, 4 Kısmen, 2 Düzeldi) | `defaultCountry(navigator.languages)`: DE sayfa + en-US tarayıcıda "Vereinigte Staaten" seçili geliyor ve WhatsApp mesajına giriyor (doğrulandı). Tarayıcı dili bölge içermiyorsa alan boş başlıyor | "Düzeldi" diyen denetçiler bölgesiz dil ayarıyla denediği için boş görmüş. |
| D8 | Çerçevede şirket başlığı tekrar ediyor | **Düzeldi** | Çerçeve içinde başlık gizli | — |
| D9 | Oshibori notunda "3.000" iki kez | **Kısmen** (8 Düzeldi, 2 Kısmen/Duruyor) | İlk ekranda tek satır: "Beyaz zeminde en az 3.000 adet · 250 adet / koli". Firma 5 ve Atlas: "Fiyat notları" bölümünde tekrar duruyor | Çoğunluk ilk ekrana baktı; fiyat notlarında kanıtlı kalıntı var. |
| D10 | "Diğer"de iki daire | **Düzeldi** | Tek radyo düğmesi | — |
| D11 | Konsolda Canvas2D uyarısı ve eksik çeviri uyarıları | **Kısmen** | Canvas uyarısı yok; "eksik çeviri" uyarıları her yabancı dilde 2–7 adet sürüyor | — |

### 3.4 9 Aralık'taki 12 tavsiye

| No | Tavsiye | Bugün | Kanıt / yorum |
|---|---|---|---|
| 1 | Fiyatı önce, bilgiyi sonra isteyin | **Düzeldi** | Fiyat dökümü kişisel bilgiden önce görünüyor. |
| 2 | Tek ve net kapanış düğmesi; telefonda JPG mesaja doğrudan eklensin | **Kısmen** | Tek birincil düğme var. Telefonda düğme yalnız metin açıyor; görsel ayrı ve silik "Teklif görselini paylaş" düğmesinde (Boğaziçi, Firma 5). |
| 3 | Teklif ekranında teslim tarihi ve geçerlilik | **Duruyor** | Sonuç ekranında ikisi de yok. |
| 4 | Numuneyi teklif sonucunda önermek | **Duruyor** | Sonuç ekranında numune kartı yok. |
| 5 | Güven satırını atölyeye taşımak | **Duruyor** | Atölye dosyalarında "Üyelik yok / Bağlayıcı değil" yok. |
| 6 | "Tasarımcımız 2 saat içinde kontrol eder" sözünü atölyeye almak | **Duruyor** | "2 saat" yalnız ana sayfada geçiyor. |
| 7 | Kalite uyarısını eyleme dönüştürmek | **Kısmen** | Fotoğrafta WhatsApp/telefon düğmeleri çıkıyor; küçük görselde seçenek yok. |
| 8 | Telefonda atölyeyi tam ekran açmak | **Kısmen** | "Tam ekranda aç" bağlantısı ve "Sayfaya devam et" eklendi, çerçeve hâlâ sabit; KARARLAR 28 yayından sonraki ilk ay. |
| 9 | Taslak kaydını teklif adımında önermek | **Kısmen** | Kapalı bölme her adımda var, formun yanında öneri yok. |
| 10 | Isıtıcı dolap ücretini TL göstermek | **Kısmen** | Döviz gösterimi kalktı; ücret yerine "Toplam tutara dahil değildir" yazıyor. |
| 11 | YD'de minimumu adet olarak da yazmak | **Düzeldi** | "36 cartons × 400 pcs = 14,400 pcs (1 pallet)". |
| 12 | Görselleri hafifletmek | **Kısmen** | Boş ambalaj 85 KB WebP; JS paketleri hâlâ ağır (bkz. Y5). |

---

## 4. Ortak görüşler (en az 3 denetçinin birlikte söylediği, doğrulamada çürütülmemiş yeni bulgular)

Önem sırasıyla. Önem derecesi, denetçilerin verdiği derecelerin çoğunluğuna göre kurul tarafından belirlendi.

### 4.1 [Yüksek] Yabancı dillerde yardım çubuğu telefon ve WhatsApp gösteriyor, e-posta düğmesi yok
- **Destekleyenler (18/18):** Firma 1, 2, 3, 4, 5, Atlas, Nordlicht, Maison, Ibérica, Volga, Carpathia, Levant, Boğaziçi, Meridian, Harbor, Haiku, Sonnet, Opus.
- **Nerede:** Bütün yabancı diller, `cok-dil/?lang=xx` ve `cok-dil/yd/?lang=xx`, ana sitedeki yabancı dil çerçeveleri (`ana-sayfa/en/`, `/de/`, `/ru/` …); her adımda alttaki sabit yardım çubuğu (390×844'te y=790).
- **Tekrarlama:** `cok-dil/?lang=en` açın, alttaki çubuğa bakın.
- **Kanıt:** `#contactTelephone` = `tel:+905425699869`, etiketi yurt içi biçimde "Call HijyenLab: 0 (542) 569 98 69" (DE "HijyenLab anrufen…", ES "Llame a HijyenLab…", RU "Позвонить в HijyenLab…"). Yanında yalnız `#contactWhatsApp`; çubukta e-posta yok. `contact-help.js`'te dil kontrolü yok. YD teklif formunda dolu yeşil "Ask on WhatsApp" (`#fqWhatsApp`) e-posta talep düğmesinden baskın; formun hata metinleri "Please message us on WhatsApp" diyor; tekrar sipariş kartı yalnız "Reorder via WhatsApp" sunuyor; çok renkli logo uyarısında "Call us" çıkıyor. Kural: yabancı dilde iletişim e-postayla, telefon yalnız altbilgide (KARARLAR, 18.12 teyidi).
- **Düzeltme notu:** "E-posta yolu tümden yok" demek abartılı: sayfa başında `mailto:info@hijyenlab.com` bağlantısı ve teklif formunda zorunlu e-posta alanı var. Sorun, çubukta ve formlarda e-postanın birincil kanal olmaması.
- **Öneri:** `lang≠tr` iken çubuktaki telefon düğmesini kaldırın, yerine konu satırı hazır bir `mailto:info@hijyenlab.com` düğmesi koyun; YD hata metinlerini e-postaya yönlendirin; numara bir yerde görünecekse yalnız altbilgide ve "+90 542 569 98 69" biçiminde olsun. YD teklif formunda e-posta talebi birincil (petrol renk) düğme olsun, WhatsApp ikincil bağlantıya insin. WhatsApp'ın yabancı dilde kalıp kalmayacağı kullanıcı kararıdır. **Tasarım değişikliği — kullanıcı onayı gerekir.**

### 4.2 [Yüksek] TR baskısız üründe teslim süresi 25 gün yazıyor (kural: yaklaşık 5 gün)
- **Destekleyenler (5):** Firma 1, Firma 5, Atlas, Boğaziçi, Sonnet (Sonnet "kritik" dedi).
- **Nerede:** `cok-dil/?lang=tr` → ürün kutusunda "Baskısız" → "Fiyatı gör" → il seçimi → "Teklifi gör"; teklif adımı (`#deliveryNote`), JPG teklif, WhatsApp mesajı; kaynak `app.js` (Sonnet: 204. ve 302. satır).
- **Kanıt:** Ekranda "… Tahmini teslim: 25 takvim günü."; JPG'de "Teslim süresi: sipariş onayından itibaren 25 takvim günü" (f1 `tr-baskisiz-teklif.jpg`, bogazici `tr-baskisiz-sonuc.png`). Aynı akış EN/DE'de doğru "ready in 5 days". DESIGN.md: baskısız 5 gün.
- **Öneri:** Baskısız seçiliyken ekran, ilk ekrandaki tarih, JPG ve WhatsApp mesajı "Tahmini teslim: yaklaşık 5 gün" desin.

### 4.3 [Yüksek] Yurt dışında baskısız üründe "en az 1 koli" yazıyor; form 1–35 koli talebini gönderebiliyor
- **Destekleyenler (6):** Firma 2, Firma 5, Nordlicht, Harbor, Sonnet, Volga.
- **Nerede:** 10 yabancı dil ve `?lang=tr&teslim=yurtdisi` → "Unprinted / Unbedruckt / Baskısız"; YD teklif formu "Number of cartons"; kaynak `i18n/*.js` anahtarı "· Klişe bedeli yok. En az 1 koli.", `foreign-market.js` `cartonError`.
- **Tekrarlama:** `?lang=en` → Unprinted → ürün kutusunu okuyun; teklif formunda koli = 1 yazın.
- **Kanıt:** "No printing plate charge. Min. 1 carton." ile hemen altında "The minimum order is 1 pallet (36 cartons)" (DE "Mindestens 1 Karton", AR "كرتونة واحدة على الأقل", TR-yurt dışı "En az 1 koli."). 1 kolide "1 cartons × 400 pcs = 400 pcs (0.03 pallets)" ve bilgi uyarısı çıkıyor, ama alan hatalı işaretlenmiyor, gönder düğmesi etkin, WhatsApp mesajı "Number of cartons: 1 (400 pcs)". `cartonError` yalnız 1–2.000 aralığını denetliyor.
- **Doğrulama notu:** "Min. 1 carton" metni kesin kural çelişkisi. 1–35 kolinin gönderilebilmesi ise KARARLAR madde 2'deki "farklı ürünler aynı palette birleştirilebilir" yolu yüzünden karar sahibine bağlı (Volga'nın bulgusu "belirsiz" çıktı; Harbor ve Sonnet'inki "doğru").
- **Öneri:** YD ve TR-yurt dışı modunda metni "Klişe bedeli yok · en az 1 palet (36 koli)" yapın; "en az 1 koli" yalnız TR içi akışta kalsın. 36 kolinin altındaki talep için ya gönderimi durdurun ya da zorunlu "aynı palette başka ürünlerle birleştireceğim" seçimi ve diğer ürünler için bir alan isteyin (hangisi olacağı kullanıcı kararı). **İkinci kısım tasarım değişikliği — kullanıcı onayı gerekir.**

### 4.4 [Yüksek] Yurt dışı numune formu yalnız WhatsApp ile gidiyor; e-posta, ülke ve firma alanı yok
- **Destekleyenler (14):** Firma 1, 2, 5, Atlas, Nordlicht, Maison, Ibérica, Volga, Carpathia, Levant, Boğaziçi, Harbor, Sonnet, Opus.
- **Nerede:** `?lang=en&numune=1` (bütün yabancı diller) → "Request free samples"; `sample-request.js`.
- **Kanıt:** Alanlar yalnız ad, telefon, adres, ürün ve koku; tek düğme "Send via WhatsApp" → `wa.me/905425699869`. Yabancı dilde yalnız "kargo alıcıya ait" notu ekleniyor (bu not doğru), kargo ödeme yolu sorulmuyor. Volga: Rusya'da WhatsApp kısıtlı, Bulgaristan'da Viber yaygın.
- **Öneri:** YD'de e-posta (zorunlu), ülke (zorunlu) ve firma alanı ekleyin; birincil gönderim e-posta ya da sunucu talep kaydı olsun, WhatsApp ikincil kalsın. Harbor ayrıca "kendi kurye hesabım / kargo bedelini teklif edin" seçimini önerdi. **Tasarım değişikliği — kullanıcı onayı gerekir.**

### 4.5 [Orta] Oshibori yazımı kurala uymuyor (RU/EL/BG/AR yerel yazım yok; cümle içinde büyük harf)
- **Destekleyenler (12):** Firma 1, 2, 3, 5, Atlas, Volga, Carpathia, Levant, Boğaziçi, Haiku, Sonnet, Opus; cümle içi büyük harf için ayrıca Maison (FR) ve Ibérica (ES).
- **Nerede:** `?lang=ru|el|bg|ar&urun=OSHIBORI`: ürün seçici, özet kartı, teklif başlığı, numune formu, JPG/PDF alt yazısı, WhatsApp mesajı; `i18n/ru.js`, `el.js`, `bg.js`, `ar.js` (ve `cok-dil/yd/i18n/`); TR uyarı metinleri `app.js`.
- **Kanıt:** RU/EL/BG sözlüklerinde Latin "Oshibori" 11–16 kez, yerel yazım yalnız 2'şer kez; aynı akışta "Oshibori · Хлопковое полотенце 22,5 × 24,5 см" ile "Осибори (oshibori)" bir arada. `ar.js`'te "أوشيبوري" 0 kez, Latin 16 kez ("منشفة Oshibori القطنية"); Arapça ana sayfa yerel yazımı kullanıyor. TR'de "Baskılı Oshibori için en az 3.000 adet seçin.", "Geçerli bir Oshibori kokusu seçin."; FR "Serviette Oshibori en coton"; ES "Toalla de algodón Oshibori", "el Oshibori impreso".
- **Öneri:** Ürün adını tek sözlükten alın: RU "Осибори", EL "Οσιμπόρι", BG "Ошибори", AR ilk geçişte "أوشيبوري (Oshibori)" sonra "أوشيبوري"; "(oshibori)" eki en fazla bir kez. Cümle içinde küçük harf ("baskılı oshibori", "serviette oshibori"). Yayın öncesi testine "yerel dillerde Latin oshibori kalmasın" kontrolü ekleyin.

### 4.6 [Orta] İndirilen JPG/PDF'te ürün adı her dilde Türkçe; dosya adı Türkçe
- **Destekleyenler (7):** Firma 2 (dosya adı), Firma 3, Nordlicht, Maison, Ibérica, Volga, Carpathia.
- **Nerede:** Yabancı dil → tasarım adımı → "Paylaş / indir" → JPG / PDF ("Ekibime gönder" dahil); `design-share.js` 70–71. satırlar.
- **Kanıt:** Alt yazı "… Vista previa visual — no lista para imprimir · 25 × 30 cm Rulo Islak Havlu"; oshiboride "Oshibori · 22,5 × 24,5 cm Pamuk Havlu". Dosya adı sabit `HijyenLab-tasarim-onizleme.pdf/.jpg/.png`. AR'da satır sırası bozuk ("30 × 25 … cm Rulo Islak Havlu"); BG'de Kiril harfler yedek yazı tipine düşüyor. Kök neden: alt yazı `#design [data-product-label]` öğesinin `textContent` değerini alıyor; `i18n.js` `textContent` okuyucusunu değiştirip Türkçe kaynağı döndürüyor (Opus ve doğrulama). PNG'de alt yazı yok; sorun JPG/PDF'te.
- **Öneri:** Alt yazıda ekranda görünen çevrilmiş ürün adını kullanın (sözlük işleviyle), RU/BG'de "см" yazın, AR'da satırı sağdan sola çizin, dosya adını dile göre ya da dilden bağımsız verin (ör. `HijyenLab-design-preview.pdf`).

### 4.7 [Orta] Tekrar sipariş ekranı: 20 gün yok, 25 gün görünüyor; "Koku:" Türkçe; yurt dışında TR minimumu
- **Destekleyenler:** 25/20 gün: Firma 3, Firma 4, Firma 5, Boğaziçi, Harbor, Sonnet, Volga, Carpathia (8). Türkçe "Koku:": Nordlicht, Volga, Carpathia, Levant, Harbor, Sonnet (6). YD'de TR minimumu ve koli/palet yokluğu: Sonnet, Harbor, Levant (3).
- **Nerede:** Teklif sonucu → "Paylaş / indir" → tekrar sipariş bağlantısı (`cok-dil/?lang=tr#tekrar=…`, aynı bağlantı `?lang=en|ro|ru|ar#tekrar=…`); `reorder.js` (119. satır "· Koku: " sabit; `minimumFor` yalnız TR kuralı).
- **Kanıt:** Kartın altında "Bugün onaylarsanız tahmini teslim: 16 Ocak 2027 (25 takvim günü)."; kodda 20 gün hiç geçmiyor; ana site EN SSS "about 20 days for repeat orders". RO'da "… · Koku: Limon · Cantitatea anterioară: 5.200". EN'de önceki adet 14.400 iken 6.000 hatasız kabul edildi (alt sınır 5.200). Ayrıca kartta görsel yokken "Ürün değişti…" uyarısı çıkıyor (Firma 5).
- **Öneri:** Tekrar sipariş modunda "Tahmini teslim: yaklaşık 20 gün" yazın (yurt dışında "20 gün üretim + nakliye"), 25 günlük satırı gizleyin; "Koku:" etiketini sözlüğe bağlayın; sayıyı dil biçiminde yazın; yurt dışında adet yerine koli sorun ve alt sınırı 1 palet (36 koli) yapın; bu modda "Ürün değişti" uyarısını göstermeyin.

### 4.8 [Orta] Yabancı dilde taslak, teklif formundaki bilgileri kaybediyor ama "bilgileriniz korundu" diyor
- **Destekleyenler (6):** Firma 2, Nordlicht, Ibérica, Volga, Carpathia, Levant.
- **Nerede:** `?lang=de|es|ru|ro|ar|en`, taslak saklama açık → teklif formunu doldurun → birkaç saniye bekleyip sayfayı yenileyin.
- **Kanıt:** ES'de firma "Hotel Sol SL" ve 40 koli girildi; yenilemeden sonra firma boş, koli 36, ekranda "Se han conservado sus datos". DE'de e-posta da boş, koli 50 → 36. RU/RO'da ek olarak tasarım adımına düşüyor ve sahte "Продукт изменён / Produsul s-a modificat" çıkıyor. Taslak kodunda (`draft-store`, `draft-ui`) `fq*` alanları yok. TR'de işletme adı korunuyor.
- **Öneri:** `fqCountry`, `fqCompany`, `fqName`, `fqEmail`, `fqPhone`, `fqCartons` ve ısıtıcı seçimini taslağa ekleyin; yenilemede kalınan adıma dönün. Eklenene kadar yabancı dilde "korundu" cümlesini göstermeyin.

### 4.9 [Orta] Yabancı dilde en az sipariş notu telefonda dar sütuna sıkışıyor
- **Destekleyenler (5):** Firma 1, Firma 3, Firma 5, Haiku, Sonnet.
- **Nerede:** `cok-dil/?lang=en|de|ru|ar` (ve `cok-dil/yd/`) ilk ekran, "Nasıl istersiniz?" altındaki ürün kutusu, 360/390 px, baskılı seçim; `#foreignMinimum.foreignNote`. Teklif formundaki `#fqMinimum` de palet görselinin yanında dar.
- **Kanıt:** Genişlik RU 360 px'te 125 px (15 satır, 360 px yükseklik), DE 360 px'te 135×312 px, EN 390 px'te 168×192 px, yazı 16 px. Aynı yerdeki TR notu `#personaMinimum` 336 px genişlik, 12 px yazı. Baskısız seçimde not tam genişliğe geçiyor (f1 `ru-360-yd-minimum-notu.png`).
- **Öneri:** Notu `grid-column: 1 / -1` ile tam genişliğe alın, TR'deki küçük not stilini kullanın. **Tasarım değişikliği — kullanıcı onayı gerekir** (düzen değişikliği küçük olsa da görünümü değiştirir).

### 4.10 [Orta] TR teklif adımında "Kargo … fiyatla dahildir" cümlesi ayrı kargo satırıyla çelişiyor
- **Destekleyenler (8):** Firma 1, 2, 5, Atlas, Nordlicht, Carpathia, Haiku, Sonnet.
- **Nerede:** `cok-dil/?lang=tr` teklif adımı (baskılı ve baskısız), il seçilmeden.
- **Kanıt:** Dökümde "Kargo · Türkiye geneli · Bodrum teslimatta ücretsiz" satırı toplama ayrıca ekleniyor; hemen altında "Kargo Türkiye geneli fiyatla dahildir. Teklif için teslimat ilinizi seçin." yazıyor. JPG'deki ifade doğru.
- **Öneri:** İl seçilmeden "Kargo, il seçince hesaplanır ve toplama eklenir." gibi tek anlamlı bir cümle kullanın; il seçilince "Kargo · <il> — toplama dahil".

### 4.11 [Orta] Yurt dışı teklif formunda gönder düğmesi nedenini söylemeden pasif; hata alanı göstermiyor; onay kutusuna ilk tıklama boşa gidiyor
- **Destekleyenler (4):** Firma 5, Nordlicht, Meridian, Sonnet.
- **Nerede:** `?lang=en|de` teklif formu, "Send my quote request" (`#fqSend`), onay kutusu `#fqConsent`; `foreign-market.js` (`send.disabled = sent || !consent.checked`, hata `say()` ile yalnız durum satırına yazılıyor).
- **Kanıt:** Alanlar dolu, onay kutusu işaretsizken düğme gri ve açıklamasız; Tab ile ulaşılamıyor. Boş gönderimde hata metni düğmenin üstünde normal renkte çıkıyor, odak düğmede kalıyor, ilgili alan ekran dışında (y≈-140), `aria-invalid`/`aria-describedby` yok. TR formu ise odağı ilk hatalı alana taşıyor ve işaretliyor. 390 ve 1280 px'te onay kutusuna ilk tıklama işaretlemiyor, ikincisi işaretliyor (kök neden doğrulanmadı).
- **Öneri:** TR formundaki doğrulamayı YD formuna taşıyın: düğme hep etkin kalsın, basınca odak ilk eksik alana gitsin, alan kırmızı kenar ve `aria-invalid` alsın, hata alanın altında dursun ve alana bağlansın. Onay kutusundaki ilk tıklama sorununu gerçek telefonda deneyin.

### 4.12 [Orta] Telefonda "WhatsApp'tan gönder" teklif görselini göndermiyor
- **Destekleyenler (3):** Firma 5, Boğaziçi, Opus.
- **Nerede:** `cok-dil/?lang=tr`, 390 px dokunmatik → "Teklifi gör" → "WhatsApp'tan gönder"; `hl-ertelenen-4.js` `discussDesign`.
- **Kanıt:** Düğme yalnız metinli `wa.me` bağlantısı açıyor; görsel için ayrı, silik "Teklif görselini paylaş" düğmesi var ve yalnız dosya paylaşımı destekleniyorsa görünüyor; kod notu "Görsel otomatik gönderilmez". Telefonda açılan pencere "Teklif görseli bilgisayarınıza indirildi…" diyor. Teklif kodu tarayıcıda üretiliyor, TR WhatsApp yolu sunucuya bir şey kaydetmiyor.
- **Öneri:** Dosya paylaşımı destekleniyorsa ana düğme paylaşım menüsünü JPG ve mesajla birlikte açsın, desteklenmiyorsa `wa.me` yoluna düşsün; pencere metni cihaza göre "cihazınıza" desin. **Tasarım değişikliği — kullanıcı onayı gerekir.**

### 4.13 [Orta] Şeffaf PNG'de tasarım adımı farklı akışa düşüyor; aynı onay için iki ayrı düğme
- **Destekleyenler (4):** Maison, Carpathia, Firma 3, Firma 4.
- **Nerede:** `cok-dil/?lang=tr|el`, 1280 ve 360 px, şeffaf zeminli PNG yükleme; `#approveInk` ve `#next`.
- **Kanıt:** Düz PNG/SVG'de "Bu görünüm uygun mu?" kartı ve "Bu görünümü onayla · Arka yüze geç →" (`#approveInk`) çıkıyor. Bazı şeffaf PNG'lerde kart yok; "Onayla ve arka yüze geç →" (`#next`) ve "Fotoğrafta logonun yerini seçin" önerisi geliyor, logo çevresinde noktalı çerçeve kalıyor. Davranış şeffaf dosyalar arasında da tutarsız (doğrulama: 3 farklı şeffaf PNG).
- **Öneri:** Bütün logo türlerinde aynı onay kartı, tek düğme ve tek işleyici; fotoğraf önerisi yalnız gerçekten fotoğraf algılanınca çıksın.

### 4.14 [Orta] Oshibori TR fiyatı tek dış kur kaynağına bağlı ve 5 dakika sonra kendiliğinden siliniyor
- **Destekleyenler (3):** Firma 1, Opus, Carpathia.
- **Nerede:** `cok-dil/?lang=tr&urun=OSHIBORI` teklif adımı; `hl-ertelenen-1.js` `valid()` (300.000 ms sınırı), `ensureOshiboriRate`.
- **Kanıt:** Kur alınamayınca hiç fiyat yok ("Fiyat oluşturulmadı; yeniden deneyin"). Kur alındıktan 5 dakika sonra il değiştirilince fiyat siliniyor, "Güncel TCMB kuru alınmadan fiyat hesaplanmaz" yazıyor; kur kendiliğinden yeniden çekilmiyor (elle "yeniden dene" düğmesi var). EL oshiboride bu Türkiye Merkez Bankası kur mesajı Yunanca gösteriliyor. Not: önizlemede dış istek kesildiği için canlı davranış denenemedi; mekanizma kodla teyit edildi.
- **Öneri:** Süre dolunca kuru arka planda sessizce yeniden çekin; geçerliliği aynı kur yayın tarihine bağlayın; sunucuda son alınan kuru saklayıp kullanın; kur mesajını yabancı dilde göstermeyin.

### 4.15 [Düşük] Oshibori TR teslim bilgisi kendi içinde çelişiyor
- **Destekleyenler (6):** Firma 1, Firma 3, Firma 5, Atlas, Boğaziçi, Sonnet.
- **Nerede:** `cok-dil/?lang=tr&urun=OSHIBORI` ilk ekran ve teklif adımı.
- **Kanıt:** İlk ekran "Oshibori için teslim tarihi sipariş aşamasında teyit edilir.", teklif adımı "Tahmini teslim: 25 takvim günü".
- **Öneri:** İki yerde tek cümle kullanın. "Yaklaşık 25 gün" kalıbına geçilip geçilmeyeceği kullanıcı kararıdır (bkz. Bölüm 7: bu ifadenin KARARLAR'da yazılı olduğu doğrulanamadı; DESIGN.md'ye göre doğrulayan iki karar çelişiyor).

### 4.16 [Düşük] Hitap biçimi karışık (IT, RO, AR, BG)
- **Destekleyenler (6):** Firma 2, Maison, Ibérica, Volga, Carpathia, Levant.
- **Nerede:** IT, RO, AR, BG sözlükleri; koku "Diğer" kutusu, logo fikirleri, teklif formu, paylaşım menüsü.
- **Kanıt:** IT aynı ekranda "Quale profumo preferite?" (voi), "Inserisci… sceglierai" (tu), "Quale Le piace?" (Lei); "profumo" ile "profumazione" birlikte. RO "Ce parfum preferați?" ile "Setează…", "Distribuie / descarcă". AR çoğul hitap arasında tekil "ستختار", "يمكنك". BG resmî "Потвърдете" ile "Задай / Изтегли / Копирай".
- **Öneri:** Her dilde tek kurumsal hitap seçin (IT voi, RO dumneavoastră, AR çoğul, BG Вие) ve düğmeleri de buna uydurun; IT'de terim olarak "profumo".

### 4.17 [Düşük] Arka yüzde "Renk 1" ve Türkçe örnek yazılar
- **Destekleyenler (3):** Nordlicht, Volga, Levant.
- **Nerede:** Yabancı dil → tasarım → "Yazı ekle" veya arka yüz → yazı rengi; `print-policy-ui.js` (`'Renk '+(index+1)`).
- **Kanıt:** Görünen etiket "Renk 1" (sözlükte "Renk {n}" şablonu yok); örnek yazılar "@isletmeniz", "www.ornek.com", "+90 …" (ru/bg/ar ekran görüntüleri).
- **Öneri:** "Renk {n}" şablonunu sözlüğe ekleyin; örnek yazıları dile göre verin ya da nötr yapın ("+…").

### 4.18 [Düşük] Arapçada galeri ve adım çubuğu okları ters
- **Destekleyenler (4):** Firma 2, Firma 5, Levant, Opus.
- **Nerede:** `?lang=ar` ilk ekran galerisi (`#samplePrevious` "←", `#sampleNext` "→"), adım çubuğu, WhatsApp penceresindeki "↗".
- **Öneri:** RTL'de okları çevirin (`↗` yerine `↖` ya da oksuz).

### 4.19 [Düşük] Tekil/çoğul ve Arapça sayı biçimi
- **Destekleyenler (5):** Firma 2, Levant, Firma 5, Harbor, Volga.
- **Nerede:** YD teklif formu (koli = 1), `?lang=ar` koku ve teklif adımları.
- **Kanıt:** "1 cartons", "1 Kartons", "1 cajas", "1 κιβώτια", "1 cartoni", "1 кашона", FR "palette(s)". AR'da "10 كرتونة" (doğrusu كراتين), "2 باليت" (doğrusu باليتان), "22,5" ile "0.28" ve "9,000" aynı akışta.
- **Öneri:** Birimleri `Intl.PluralRules` ile, sayıları ve ölçüleri tek sayı biçimlendiricisiyle üretin.

### 4.20 [Düşük] Baskısız yolda ve telefonda ilgisiz yönergeler
- **Destekleyenler (4):** Firma 1, Sonnet, Nordlicht, Ibérica.
- **Nerede:** `cok-dil/?lang=tr|de|es` → Baskısız; telefonda tasarım adımı.
- **Kanıt:** "Logo eklendiğinde … ok tuşlarıyla logoyu kaydırabilirsiniz; Shift ile…" metni baskısızda görünüyor; DE baskısızda "← Zurück zur Gestaltung"; ES telefonda "Mayús para pasos más grandes".
- **Öneri:** Baskısız yolda gizleyin; klavye ipucunu yalnız masaüstünde gösterin, dokunmatikte "parmağınızla sürükleyin" yazın.

---

## 5. Dillere göre bulgular

| Dil | Çeviri | Yön | Sayı biçimi | Ürün adları | Oshibori yazımı |
|---|---|---|---|---|---|
| **TR** | Temiz. Kargo cümlesi çelişkili (4.10); "Gönderim yapılmadı." soğuk (Boğaziçi). | — | "5.200" her yerde tutarlı. Tekrar sipariş ve oshibori teslim metinleri tutarsız (4.7, 4.15). | Doğru. Baskısız teslim 25 gün yanlış (4.2). | Cümle içinde "Baskılı Oshibori", "Oshibori kokusu" büyük harfli. |
| **EN** | Doğal. "Return to the back" anlaşılmıyor → "Back to the reverse side" (Firma 5). Çok renk mesajında fiil eksik: "My design 4 print colours." (Boğaziçi). | — | "14,400" doğru; "1 cartons". | "Min. 1 carton" (4.3). | "For printed Oshibori" büyük harf. |
| **DE** | Doğal (Nordlicht: satışa hazır). Kalıntılar: yardım mesajında "Duft: Diğer", tekrar siparişte "Koku: Limon". Başlık çeviri gibi; ısıtıcı iki adla ("Heißtuchwärmer"/"Feuchttuchwärmer"). | — | "14.400" doğru; yardım mesajında ayraçsız "28800"; "1 Kartons". | "Mindestens 1 Karton" (4.3). | Almanca büyük harf kuralına uygun. |
| **FR** | Genelde doğal, noktalama boşlukları doğru. Düz ve kıvrık kesme işareti karışık; "Fleur de Flambeau" tuhaf okunuyor (Maison). | — | "14400" ile "14 400"; "pièces" ile "unités" aynı kutuda. | Isıtıcı için iki ad ("Réchauffeur de serviettes chaudes" / "chauffe-serviettes humides"). | "Serviette Oshibori" büyük harf. |
| **ES** | Yayına hazır, baştan sona "usted" (Ibérica). Küçük pürüzler: "calentador de toallitas húmedas", "Fragancia: Otro: Lavanda". | — | Kurala uygun (14.400 / 9000). | Ana siteyle uyumlu. | "Toalla de algodón Oshibori", "el Oshibori impreso" büyük harf. |
| **IT** | Hitap karışık (voi/tu/Lei), "profumo"/"profumazione" (4.16). IT sayfa başlığı İngilizce "HijyenLab | Design Studio" (Firma 2). Onay düğmesi telefonda iki satıra kırılıyor. | — | "9000 pz" ile "14.400 pz" yan yana; IT için it-IT varsayılanı (9.000) kullanılmalı. | Katlı ürün atölye ve ana sitede farklı kökle; eşitleme ana sitenin "rinfrescante" köküyle yapılmalı (doğrulama notu). | — |
| **RU** | Büyük ölçüde doğal; "паллет/паллета" karışık. | — | "14 400" doğru; tekrar siparişte "8.000". | — | Latin "Oshibori" ve "Осибори (oshibori)" karışık (4.5). Kiril harfler marka yazı tipinde yok (Bölüm 6, Volga). |
| **BG** | Cinsiyet uyumu ("Фон: Бяло / Цветна"), karışık hitap, "влажни"/"мокри кърпи". | — | "9000", "28 800" doğru; "1 кашона" tekil olmalı. | Ölçülerde Latin "cm" (26 yerde); ana site "см". | Latin "Oshibori" ve "Ошибори" karışık. |
| **RO** | "baxuri" ile "cutii" karışık, "(36 baxuri" "de" eksik, senli kalıplar, araç adı üç biçimde (Carpathia). Ș/Ț doğru. | — | "14.400" doğru. | — | — (RO için ayrı yerel yazım kuralı yok; cümle içinde küçük harf). |
| **EL** | Vurgular doğru; uzun başlıklar düzgün kırılıyor. Oshiboride Türkiye Merkez Bankası kur mesajı Yunanca görünüyor (4.14). | — | "14.400" doğru. | — | Latin "Oshibori" ve "Οσιμπόρι" karışık. |
| **AR** | Genel olarak doğal; ikil biçimi doğru. Hitap karışık, emoji bitişik "🌸زهرة". | Sayfa `dir=rtl` doğru, ileri/geri düğme okları ve unvan düzeldi; galeri ve adım çubuğu okları ters (4.18); JPG alt yazı sırası bozuk (4.6). | "22,5" / "0.28" / "9,000" karışık; "10 كرتونة", "2 باليت" hatalı (4.19). | Ülke listesinde Körfez ülkeleri dağınık (Levant). | "أوشيبوري" hiç yok, 16 Latin geçiş (4.5). |

Ortak noktalar: 10 yabancı dilde ana akışta ekranda Türkçe kalmadı; minimumlar (1 palet = 36 koli, özel koku 2 palet / oshibori 1 palet), "25 gün üretim + nakliye", baskısız 5 gün ve "numune kargosu alıcıya ait" her yabancı dilde doğru. Bütün yabancı dillerde iletişim kanalı (4.1, 4.4), indirilen dosyada Türkçe ürün adı (4.6) ve taslak kaybı (4.8) ortak sorundur.

---

## 6. Ayrı görüşler (her denetçinin kendine özgü önemli yorumları)

**Firma 1 (B2B ajansı)**
- İl seçilmeden kargo cümlesi çelişkili; il seçilmeden "Kargo, il seçince hesaplanır" yazılsın (ortak 4.10'a katkı).
- Baskısız ekranda ilgisiz logo kaydırma yönergesi görünüyor (`cok-dil/?lang=tr` → Baskısız; ortak 4.20).

**Firma 2 (çok dilli görünürlük / yerelleştirme)**
- `index.html` başında 11 dilin hiçbirinde açıklama (`description`), dil eşleme (`hreflang`) ve asıl adres (`canonical`) etiketi yok; IT başlığı İngilizce. Atölye arama motorlarına kapalı kalacaksa `noindex` ve ana sitedeki dil sayfasına giden `canonical` yeterli, açılacaksa dil başına etiketler eklenmeli. (Düşük; doğrulamada ayrıca denenmedi.)
- Yurt dışı WhatsApp teklif mesajında teklif kodu yok (TR'de var). Harbor da aynı şeyi söyledi (ayrıca tasarım, renk sayısı ve zemin bilgisi de yok; doğrulandı).
- Yabancı dil sözlüğü açılışta tek parça iniyor (EN 183 KB, EL 279 KB); adımlara bölünmeli veya sunucuda sıkıştırılmalı.

**Firma 3 (sosyal medya ve marka)**
- Paylaşılan görsel ve mesaj alıcıyı HijyenLab'a geri getirmiyor: PNG'de marka izi yok, JPG/PDF'te web adresi yok, "Ekibime gönder" mesajında bağlantı yok, kopyalanan bağlantıda kaynak kodu yok (`design-share.js`; doğrulandı). Öneri: dosyalara logo ve `www.hijyenlab.com`, mesaja atölye bağlantısı, bağlantıya `&kaynak=PAYLAS-WA` gibi bir kaynak kodu. **Tasarım değişikliği — kullanıcı onayı gerekir.**
- Atölye bağlantısı paylaşılınca önizleme kartı yok (`og:title`, `og:image` yok); ham başlık her dilde Türkçe.
- Teklif JPG başlığında iç ürün kodu ("BM12 · …") görünüyor.

**Firma 4 (performans ve kod kalitesi)**
- **[Yüksek] Desenli fotoğrafta ekran donuyor:** `?lang=tr` → 3000×2000 desenli fotoğraf → "Evet, devam et": tek uzun görev 36,8 sn (doğrulamada 55,3 sn). Neden `photo-ink-separation.js` `fillLoops` içinde her renk ve satır için bütün kenar listesinin baştan taranması; Web Worker yok. Öneri: etkin kenar listesi, işi Web Worker'a taşımak, 5 sn sınırı aşılınca "tasarımcımız hazırlasın" ekranına geçmek.
- **[Yüksek] Teklif özetinde 0,32'lik sayfa kayması:** TR 390 px, yavaş işlemci (CPU×4) → "Teklifi gör" sonrası 0,315–0,319 kayma (doğrulandı); `#finalImage` için genişlik/yükseklik verilmemiş (1600×850). Öneri: `width=1600 height=850` veya `aspect-ratio:1600/850`; `#mini` ve `#quoteImage` için de aynı.
- **[Orta] İlk açılışta ana içerik 4,4–5,5 sn gizli kalıyor:** Kayma düzeltmesi `html.hlBoot` ile ana bölümü bütün betikler bitene kadar gizliyor; ilk ekranda gerekmeyen modüller (fotoğraf ayırma, Pantone, arka yüz, taslak, tekrar sipariş) açılışta yükleniyor (mekanizma doğrulandı). Ayrıca logo yüklendikten 1,6–1,9 sn sonra araç düğmeleri 160–200 px aşağı kayıyor (CLS 0,089; doğrulandı) ve yavaş telefonda akışta toplam 5–8,7 sn donma var (rakamlar makineye göre değişti). Sürüm etiketli dosyalar için uzun önbellek kuralı yok (`cok-dil/_headers`).

**Firma 5 (kullanıcı deneyimi ve dönüşüm)**
- Sonuç ekranında karar anı bilgileri eksik: teslim tarihi, geçerlilik son günü, numune kartı, "2 saatte kontrol" sözü (Boğaziçi de aynı; doğrulandı). **Tasarım değişikliği — kullanıcı onayı gerekir.**
- Geri dönüşte durum satırı eskide kalıyor: ön yüz adımında "Tasarım ve koku seçiminiz hazır." yazıyor.

**Atlas Dijital (genel dijital ajans)**
- **[Yüksek] Çok küçük logoda kalite uyarısı yok, yerine yanlış zemin uyarısı:** `?lang=tr` → 24×12 px kırmızı PNG: önizleme pikselli ama boyut uyarısı çıkmıyor; "Logonuz seçili ambalaj zemin rengiyle aynı renkte olduğu için ambalajda görünmüyor" uyarısı onayın altında çıkıyor; logo beyaz zeminde açıkça görünüyor (doğrulandı; Meridian da aynısını buldu).
- **[Orta] Bulanık tek renkli logo 2 renkle hesaplanıyor ve müşteriye renk kodları gösteriliyor:** "Özgün logo 4 renk; teklif 2 renkle hazırlandı", "Kırmızı #F8E0E3 → Kırmızı #D44757" (doğrulandı). Öneri: yakın tonları tek renk saymak ya da "Logonuz tek renk mi?" diye sormak; kod yerine renk kutuları.

**Nordlicht Studio (Almanca pazar)**
- **[Yüksek] TR "Diğer" kokuda adet düğmesine ilk dokunuş yardım çubuğuna gidiyor:** `?lang=tr` (ve `&urun=OSHIBORI`), 390 px → koku "Diğer" → ad yazın → "Adedi 20.000 yap" (oshiboride "10.000 yap"). Alan odaktan çıkınca yardım çubuğu düğmenin üstüne geri geliyor, dokunuş `contactHelpInner`'a gidiyor, adet değişmiyor, devam düğmesi kilitli kalıyor; ikinci dokunuşta çalışıyor (doğrulandı; Haiku da aynısını buldu, masaüstünde sorun yok). Öneri: çubuk geri gelirken içeriği örtmesin (alta çubuk yüksekliğinde boşluk), özel koku adı yazılınca adet kendiliğinden minimuma çıksın.
- DE metin pürüzleri: başlık çeviri kokuyor, ısıtıcı için iki terim, baskısızda gereksiz metinler, "Duft: Zitrone" iki kez.

**Maison Pixel (marka ve görsel kalite, FR/IT)**
- Logo her üründe ortalı ve yüzeyin %58–63'ünü kaplıyor; önizleme gerçekçi (güçlü yön).
- Teklif / talep adımında müşterinin tasarımı görünmüyor; özet kartına küçük ön yüz önizlemesi eklenebilir. **Tasarım değişikliği — kullanıcı onayı gerekir.**
- TR galeride aynı marka iki kez (`gallery-examples` example-02 ve example-08); görsellere dokunmadan biri dönen sıradan çıkarılabilir (kullanıcı kararı).

**Ibérica Web (İspanyolca/İtalyanca)**
- İtalyancada dört basamaklı sayılar ayırıcısız: `i18n.js` `localNumber`'daki "10.000 altında gruplama yok" istisnası yalnız ES için uygulanmalı.
- Dosya hata mesajı ES'de iki yerde birden çıkıyor ve SVG'yi saymıyor (doğru metin sözlükte zaten var).

**Volga Interactive (Rusça/Bulgarca)**
- **[Orta] Kiril harfler marka yazı tipinde çizilmiyor:** `blinker.css` yalnız Latin dosyaları içeriyor; Kiril yedek yazı tipine düşüyor, ürün seçicide aynı satırda iki yazı tipi karışıyor (doğrulandı). Ana sitedeki `commissioner-cyrillic(-ext).woff2` dosyaları `unicode-range` ile atölyeye eklenebilir. Carpathia da indirilen görselde BG harflerin farklı yazı tipine düştüğünü gördü.
- BG ölçülerde "cm" yerine "см".

**Carpathia Labs (RO/EL/BG)**
- Ana sitedeki RO atölye kutusunun yedek WhatsApp mesajı boş alanlarla bitiyor: "…Produs:  | Cantitate: ".
- Rumence terim ve hitap birliği (bkz. Bölüm 5).

**Levant Digital (Arapça)**
- **[Orta] `direction`, `xml:lang`, `unicode-bidi`, `writing-mode` öznitelikli SVG logolar reddediliyor:** `?lang=ar` → bu özniteliklerden birini taşıyan SVG → "تعذّر فتح ملف SVG هذا" (doğrulandı). Öneri: bu öznitelikleri SVG temizleyicinin kabul listesine eklemek ya da bilinmeyen zararsız öznitelikleri silip dosyayı açmak.
- Ülke listesinde Körfez ülkeleri dağınık; başa Körfez grubu konup kalanı `Intl.Collator('ar')` ile sıralanabilir.

**Boğaziçi Büyüme (Türkiye, WhatsApp satışı)**
- TR numune formu işletme adını sormuyor, "kargo bizden" demiyor (doğrulandı; O1 ile birlikte ele alınmalı). **Yeni alan eklemek tasarım değişikliği — kullanıcı onayı gerekir.**
- WhatsApp teklif mesajında teslimat ili/ilçesi ve ürün bedeli yok (O11'in genişletilmiş hali; doğrulandı).

**Meridian Erişim (erişilebilirlik)**
- Ana site çerçevesinde çerez bandı odaklanan atölye düğmelerini %84–85, "Sayfaya devam et" düğmesi bağlantıları %4–55 örtüyor (Y6'nın klavye boyutu; doğrulandı). Öneri: çerez bandı açıkken alt boşluk (`scroll-padding-bottom`), "Sayfaya devam et" odak çerçevedeyken gizlensin.
- Yardım çubuğundaki WhatsApp simgesinin karşıtlığı 1,98:1 (en az 3:1 gerekir); simge rengi `#0B2B17` yapılabilir.
- Tasarım düzenleyicide seçili durum (`aria-pressed`) ve ok tuşuyla kaydırma sonrası duyuru yok; ilk Tab'da "Logo yüklemeye geç" bağlantısı yok (yükleme 14. Tab durağı).

**Harbor B2B (ihracat)**
- TR "Yurt dışı" modunda (`?lang=tr&teslim=yurtdisi`) WhatsApp mesajı talebin yurt dışı olduğunu söylemiyor, ülke seçilmeden gönderilebiliyor (doğrulandı).
- Yurt dışı müşteri için tekrar sipariş yolu yok; YD akışı teklif kodu ve bağlantı üretmiyor (doğrulandı).
- YD ülke listesinde Türkiye seçilebiliyor; seçilince TR atölyeye yönlendirme önerildi.

**Yazılımcı gözü: Claude Haiku**
- Yabancı dil sayfalarında görünmeyen eski Türkçe kopyalar DOM'da duruyor (14 `h1`); ekran okuyucu ağacında yok ama bakım yükü.
- TR "Diğer" koku düğmesinin odak sorununu bağımsız olarak buldu (Nordlicht'le aynı).

**Yazılımcı gözü: Claude Sonnet**
- Yurt dışı tekrar sipariş 1 palet alt sınırını uygulamıyor (`reorder.js` `minimumFor` yalnız TR kuralı; doğrulandı; ortak 4.7'de).
- YD formunda onay kutusuna ilk tıklamanın boşa gitmesi (ortak 4.11'de).

**Yazılımcı gözü: Claude Opus**
- **[Orta] Yenilemeden sonra geri tuşu tasarımsız koku ekranını açıyor:** TR, taslak kapalı, teklife kadar ilerleyip sayfayı yenileyin, Geri'ye basın: "Hangi kokuyu tercih edersiniz?" açılıyor, bir Geri daha "Görsel ürüne yerleştirilemedi." (doğrulandı; `step-history.js` `onPop`). Öneri: gerekli durum yoksa koku/teklif/özet açılmasın, geçmiş kaydı `replaceState` ile "design" yapılsın.
- **[Orta] Çeviri yöntemi kırılgan:** `i18n.js` `Node.prototype.textContent` okuyucusunu bütün sayfa için değiştiriyor (indirilen dosyalardaki Türkçe ürün adının kök nedeni), `alert/confirm/prompt` sarılıyor, 2 sn içinde 40'tan çok değişen düğümde çeviri bırakılıyor; 10 sözlüğün her birinde 3 kod parçası anahtar var ("&& module.exports) {…") (doğrulandı; `document.write` kullanımı bulunamadı). Öneri: derlemeye "10 dilde uçtan uca akış + eksik çeviri uyarısı = 0" testi; orta vadede `t('anahtar')` ile derleme anında çeviri.
- Güvenlik başlıklarının (`frame-ancestors`, `Strict-Transport-Security`, `X-Content-Type-Options`) yayında gerçekten gönderildiği `curl -sI` ile yayın kontrol listesine eklenmeli (önizlemede denenemedi). Tekrar sipariş bağlantısındaki ürün adı serbest metin olarak gösteriliyor; ürün koddan üretilmeli.

---

## 7. Doğrulamada çürütülen ya da düzeltilen iddialar

**Çürütülenler (rapordaki yapılacaklar listesine alınmadı):**
1. **"Ana sitedeki DE çerçevesi doğrudan adresten farklı bir kopya (`cok-dil/yd/`) açıyor" (Nordlicht).** Kopya bilinçli olarak ayrı tutulan, TL göstermeyen yurt dışı sürümü; eksik denilen anahtarlar ekranda görünmeyen TL dizgeleri. Tek kaynaktan yeniden kurulum zaten KARARLAR madde 1'de.
2. **"Yurt dışı formuna teslim şehri/limanı ve teslim şekli eklensin" (Harbor).** Olgular doğru, ama yurt dışı formunu genişletme işi (KARARLAR madde 30) kullanıcı tarafından "Seçilmedi" diye işaretli.
3. **"Galeri marka seti ana siteyle tutarsız, değiştirilsin" (Firma 3).** `opening-examples.js`'te yabancı dil seti için 9 Aralık tarihli ürün sahibi kararı var; KARARLAR madde 3 atölye galerisini değil ana sitenin ilk ekranını kapsıyor; görsel/logo değiştirmek ayrıca karara aykırı.
4. **"YD WhatsApp mesajı seçilmemiş ülkeyi yazıyor" (Firma 5).** Ülke boş değil, tarayıcı dilinden seçilip ekranda gösteriliyor; mesajdaki ülke ekrandakiyle aynı. Asıl sorun D7 (ülkenin kendiliğinden seçilmesi), o duruyor.
5. **"Atölye başlık rengi kobalt #1638C4 olmalı" (Maison; aynı ölçümü Firma 1, Firma 3, Atlas ve Haiku da yaptı).** DESIGN.md başlıklar için lacivert #0B2286'yı tanımlıyor; kobalt ana marka/bağlantı rengi. Ölçüm doğru, kural yok. Firma 5'in "renkler kurala uygun" yorumu doğru çıktı.
6. **"Teslim süresi metni 'yaklaşık 25 gün' kuralıyla uyuşmuyor" (Haiku).** KARARLAR.md'de bu ifade yazılı değil; atölye ve ana sayfa aynı 25 takvim günü süresini kullanıyor, fark üslup. (Not: Atlas'ın oshibori bulgusunun doğrulamasında kural "yaklaşık 25 gün" diye anıldı; iki doğrulama çelişiyor. Kurul önerisi: "yaklaşık" kalıbı kullanıcı kararıdır, yapılacaklar listesinde "sor" olarak duruyor.)
7. **"9 Aralık O1 önerisi 'numune kargo günü yazılmaz' kuralıyla çelişiyor" (Haiku).** Atölye bulgusu değil; alıntılanan kural KARARLAR.md'de yok; atölye numune metninde kargo günü de yazmıyor.

**Kısmen düzeltilenler:**
- **"Yabancı dilde e-posta yolu tümden yok" (Firma 1, Ibérica, Harbor ve diğerleri).** Sayfa başında `mailto` bağlantısı ve teklif formunda zorunlu e-posta alanı var. Sorun çubukta ve numune formunda e-postanın olmaması; bulgu bu haliyle doğru.
- **"Yabancı dilde tek koli talebi gönderilebiliyor" (Volga).** Olgu doğru; kural ihlali mi yoksa karma palet yolu mu olduğu karar sahibine bağlı ("belirsiz").
- **"Oshiboride süre hiç verilmiyor" (Sonnet).** Yalnız ilk ekran için doğru; teklif adımı 25 gün diyor.
- **"Orta seviye telefonda basit logo 5,2 sn" (Firma 4).** Uzun görevler gerçek, ama doğrulamada yükleme 2,25 sn ölçüldü; değerler makineye bağlı.
- **"Kargo satırında 'Kargo' sözcüğü yok" (Firma 2'nin yeni bulgudaki önerisi).** Satırın etiketi zaten var; yalnız cümle çelişkisi geçerli.
- **"İtalyanca ürün adı 'umidificata arrotolata' yapılsın" (Maison).** Terim karmaşası doğru, ama öneri ana sitenin rulo terimiyle de çelişir; eşitleme ana sitenin "rinfrescante" köküyle yapılmalı.

**Denetçiler arası çelişkiler (doğrulamada ayrıca denenmedi):** Haiku'nun "boş ambalaj hâlâ PNG" ve "O8 düzeldi" yorumları, ağ ve konum ölçümü yapan çoğunlukla çelişiyor; çoğunluk esas alındı. D2'deki `accept` alanı iki farklı değerle raporlandı; `cok-dil/` ve `cok-dil/yd/` ayrı kontrol edilmeli.

---

## 8. Güçlü yönler

- **9 Aralık'ın ağır sorunları kapandı:** oshibori özel koku minimumu (K1), YD düğme çelişkisi (Y1), geri tuşu (Y3), açılış kayması (Y4: 1,23 → 0,02), fiyatın formdan sonra gösterilmesi (Y7), üç eşit düğme (O9), teknik iç mesajlar (O4).
- **Kurallardaki sayılar her dilde doğru:** TR 5.200 / 5.000 / 10.000 / 3.000; özel koku 20.000 (oshibori 10.000); YD 1 palet = 36 koli, özel koku 2 palet (oshibori 1 palet), "25 gün üretim + nakliye", baskısız 5 gün, numune kargosu alıcıya ait, "farklı ürünler aynı palette birleştirilebilir". Koli içi adetler ve adet karşılıkları ana siteyle aynı.
- **10 yabancı dilde ana akışta ekranda Türkçe kalıntı yok;** ES baştan sona tutarlı "usted", RU/BG çoğul ekleri ve sayı biçimleri büyük ölçüde doğru, RO virgüllü Ș/Ț, EL vurgular, AR sağdan sola düzen ve Arapça yazının ambalajda bitişik çizimi doğru.
- **Hafifleme:** istek sayısı 159'dan 17–21'e, boş ambalaj görseli 1,3 MB'tan 85 KB'a; PDF aracı ve yazı tanıma modelleri yalnız gerektiğinde yükleniyor.
- **Erişilebilirlik:** axe taraması bütün adım, dil, genişlik ve çerçeve içinde 0 ihlal; her adımda odak başlığa gidiyor; bütün akış klavyeyle yapılabiliyor; hareket azaltma ayarına uyuluyor; yazı karşıtlığı yeterli; WhatsApp penceresi odağı içeride tutuyor, Esc ile kapanıyor.
- **Teklif akışı:** fiyat dökümü kişisel bilgiden önce ve açık; sonuçta tek yeşil kapanış düğmesi; WhatsApp mesajı müşterinin dilinde, gönderilmeden gösterilip düzenlenebiliyor, teklif kodu içeriyor; TR teklif JPG'si profesyonel (kod, tarih, 15 gün geçerlilik, döküm, teslim ve ödeme koşulu).
- **Görsel kalite:** logo altı üründe ortalı ve yüzeyin %58–63'ünü kaplıyor; geniş, dikey, SVG ve şeffaf logolar kıvrımlara değmiyor; folyo ışığı ve gölgesi logoya da uygulanıyor; Kiril, Yunan ve Arap harfli logolar bozulmadan oturuyor.
- **Sağlam kod parçaları:** ana siteyle mesajlaşmada iki yönlü kaynak denetimi, SVG temizleyici zararlı dosyayı reddediyor, sıkı içerik güvenlik politikası, geri tuşu yığını ayrı ve test edilebilir, taslak saklama depolama kapalıyken korunuyor, kod açıklamaları hangi denetim maddesini çözdüğünü yazıyor.
- **Düzen:** 320–1440 px arası hiçbir dilde yana taşma yok; ana düğme petrol #007C91, WhatsApp yeşili ve başlık lacivert renkleri tasarım kuralına uygun.
- **Tekrar sipariş bağlantısı** ürün, koku ve önceki adetle açılıyor ve minimum kontrolü yapıyor (TR).

---

## 9. Önerilen yapılacaklar listesi

Yalnız doğrulanmış bulgulardan; öncelik sırasıyla. Her madde kendi başına bir iş. "[T]" işareti: **tasarım değişikliği — kullanıcı onayı gerekir**. "[Sor]" işareti: uygulamadan önce kullanıcı kararı gerekir.

**Yayından önce (yüksek)**
1. TR baskısız üründe ekran, ilk ekran tarihi, JPG ve WhatsApp mesajında teslimi "yaklaşık 5 gün" yapın (`app.js`, `#deliveryNote`).
2. YD ve `?lang=tr&teslim=yurtdisi` baskısız metnini "Klişe bedeli yok · en az 1 palet (36 koli)" yapın; "en az 1 koli" yalnız TR içi akışta kalsın (10 sözlük).
3. YD yardım çubuğundan telefon düğmesini kaldırıp konusu hazır `mailto:info@hijyenlab.com` düğmesi koyun; numara yalnız altbilgide ve "+90 542 569 98 69" biçiminde. [T] [Sor: WhatsApp kalsın mı]
4. YD teklif formu hata metinlerini ("Please message us on WhatsApp" vb.) e-postaya yönlendirin.
5. YD teklif formunda e-posta talebini birincil düğme, "Ask on WhatsApp"ı ikincil bağlantı yapın. [T]
6. YD numune formuna e-posta (zorunlu), ülke (zorunlu) ve firma alanı ekleyin; birincil gönderim e-posta/talep kaydı olsun. [T]
7. TR "Diğer" kokuda telefonda adet düğmesine ilk dokunuşun yardım çubuğuna gitmesini giderin (çubuk geri gelirken içeriği örtmesin). [T]
8. YD teklif formunda 36 kolinin altındaki talep için gönderimi durdurun ya da zorunlu "aynı palette başka ürünlerle birleştireceğim" seçimi isteyin. [T] [Sor]
9. Desenli fotoğrafta ekranın donmasını giderin (`fillLoops` etkin kenar listesi, Web Worker, 5 sn sınırı).
10. Teklif özetindeki kaymayı giderin: `#finalImage`, `#mini`, `#quoteImage` için genişlik/yükseklik veya `aspect-ratio` verin.
11. Çok küçük logoda boyut uyarısını geri getirin; "logonuz görünmüyor" denetimini gerçek logo piksellerine göre yapın.

**Yayından önce (orta)**
12. Oshibori ürün adını tek sözlükten alın: RU Осибори, EL Οσιμπόρι, BG Ошибори, AR أوشيبوري (Oshibori); Latin yazımları ve TR/FR/ES cümle içi büyük harfleri düzeltin.
13. JPG/PDF alt yazısında ekrandaki çevrilmiş ürün adını kullanın (`design-share.js` 70–71); AR'da sağdan sola çizin; RU/BG'de "см".
14. İndirilen dosya adlarını dile göre ya da dilden bağımsız verin (`HijyenLab-tasarim-onizleme.*`).
15. YD taslağına `fq*` form alanlarını ekleyin, yenilemede kalınan adıma dönün; eklenene kadar YD'de "korundu" cümlesini kaldırın.
16. Tekrar sipariş modunda "yaklaşık 20 gün" yazın, 25 gün satırını gizleyin.
17. Tekrar sipariş kartında "Koku:" etiketini sözlüğe bağlayın, sayıyı dil biçiminde yazın, yersiz "Ürün değişti" uyarısını kaldırın.
18. Yurt dışında tekrar sipariş alt sınırını 1 palet (36 koli) yapın ve adedi koli olarak sorun (`reorder.js` `minimumFor`).
19. TR teklif adımında "Kargo … fiyatla dahildir" cümlesini tek anlamlı yapın (il seçilmeden "il seçince hesaplanır").
20. YD en az sipariş notunu (`#foreignMinimum`, `#fqMinimum`) tam genişliğe alın, TR not stilini kullanın. [T]
21. YD teklif formuna TR'deki hata davranışını taşıyın: düğme etkin, odak ilk eksik alana, `aria-invalid`, alana bağlı hata. [T]
22. YD formunda onay kutusuna ilk tıklamanın boşa gitmesini gerçek telefonda inceleyip giderin.
23. Telefonda "WhatsApp'tan gönder" dosya paylaşımı destekleniyorsa JPG'yi mesajla birlikte paylaşsın; pencere "cihazınıza" desin. [T]
24. Bütün logo türlerinde (şeffaf PNG dahil) tek onay kartı, tek düğme metni ve tek işleyici kullanın. [T]
25. Oshibori TR kurunu süre dolunca arka planda yeniden çekin, son kuru sunucuda saklayın; kur mesajını yabancı dilde göstermeyin.
26. Yenilemeden sonra Geri ile tasarımsız koku/teklif ekranının açılmasını engelleyin (`step-history.js`).
27. YD WhatsApp teklif mesajına teklif kodu ile "renk sayısı · zemin" satırı ekleyin; TR "Yurt dışı" modunda mesajın ilk satırı "yurt dışı teslim için teklif" olsun.
28. YD ülke alanı tarayıcı dilinden seçilmesin, boş ve zorunlu başlasın (D7).
29. Kiril harfler için ana sitedeki Commissioner Kiril yazı tipi dosyalarını atölyeye ekleyin (`unicode-range`).
30. Arapça SVG'lerde `direction`, `xml:lang`, `unicode-bidi`, `writing-mode` özniteliklerini kabul edin ya da silip dosyayı açın.
31. Taslak yenilemede kalınan adıma dönün, sahte "Ürün değişti" uyarısını ve ikinci onay düğmesini kaldırın (O5).
32. Ana site çerçevesinde telefonda çerez bandı ve "Sayfaya devam et" atölye içeriğini örtmesin; tam ekran çözümü (KARARLAR 28) öne alınabilir. [T] [Sor]

**Sonra (düşük ve 9 Aralık'tan kalanlar)**
33. Küçük görsel ve bulanık logo uyarısını onay düğmesinin üstüne alın, yanına "Daha büyük dosya yükle / Logomu gönder" seçeneklerini koyun (O6, tavsiye 7). [T]
34. Sonuç ekranında toplamın altına 15 gün geçerlilik ve tahmini teslimi yazın (O2, tavsiye 3). [T]
35. WhatsApp teklif mesajına "Ürün bedeli" ve "Teslimat: il/ilçe" satırlarını ekleyin (O11).
36. TR numune formuna "Ücretsiz · kargo bizden" satırı ekleyin; "ekibimiz belirler" cümlesini değiştirin (O1). [Sor: işletme adı alanı ve kargo günü]
37. Masaüstünde "Logo veya görsel yükle" düğmesini ilk ekrana alın (O8). [T]
38. Bulanık tek renkli logoda yakın tonları tek renk sayın, renk kodu yerine renk kutusu gösterin.
39. Logo yüklendikten sonra araç düğmelerinin kaymasını önlemek için onay kutusuna baştan yer ayırın.
40. İlk açılışta yalnız ilk ekran kodunu bekleyin; fotoğraf, Pantone, arka yüz, taslak ve tekrar sipariş modüllerini gerektiğinde yükleyin (Y5).
41. IT, RO, AR, BG'de tek hitap biçimi seçin; IT "profumo", RO tek terim ("baxuri"), BG "мокри кърпи".
42. "Renk {n}" şablonunu sözlüğe ekleyin; "@isletmeniz", "www.ornek.com" örneklerini dile göre ya da nötr yapın.
43. Birimleri `Intl.PluralRules`, sayıları tek biçimlendiriciyle üretin (AR, IT, FR, 1 koli çoğulları).
44. AR galeri ve adım çubuğu oklarını RTL'ye göre çevirin.
45. Baskısız yolda logo kaydırma yönergesini gizleyin; klavye ipucunu yalnız masaüstünde gösterin.
46. Oshibori TR ilk ekran ve teklif adımında tek teslim cümlesi kullanın. [Sor: "yaklaşık 25 gün" kalıbı]
47. Derlemeye "10 dilde uçtan uca akış + eksik çeviri uyarısı = 0" ve "yerel dillerde Latin oshibori yok" testlerini ekleyin; sözlüklerdeki kod parçası anahtarları temizleyin.
48. Küçük dokunma hedeflerini (üst bağlantılar 96×17, arka yüz başlığı, kaydırıcılar) en az 24 px, tercihen 44 px yapın (D1).
49. Bozuk dosya hata mesajına SVG'yi ekleyin, tek yerde gösterin; `accept` alanını iki kopyada da kontrol edin (D2).
50. "Fiyat notları"ndaki oshibori 3.000 tekrarını kaldırın (D9).
51. Paylaşılan JPG/PDF'e logo ve web adresi, ekip mesajına atölye bağlantısı ve kaynak kodu ekleyin. [T]
52. Sonuç ekranına numune kartı ve "2 saat içinde kontrol" satırı ekleyin (tavsiye 4 ve 6). [T]
53. Yardım çubuğu WhatsApp simgesini `#0B2B17` yapın (karşıtlık), düzenleyicide `aria-pressed` ve kaydırma duyurusu ekleyin.
54. Yayın kontrol listesine güvenlik başlıklarının `curl -sI` ile denetimini ve sürüm etiketli dosyalar için uzun önbellek kuralını ekleyin.
55. Galeri başlığının "Müşterilerimiz için ürettiklerimizden" olup olmayacağını kullanıcıya sorun. [Sor]
