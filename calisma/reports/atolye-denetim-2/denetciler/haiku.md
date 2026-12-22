# Tasarım Atölyesi ikinci denetim: Yazılımcı gözü (Claude Haiku)

**Tarih:** 22 Aralık 2026
**Rapor dosyası:** haiku.md
**Kapsam:** Tasarım Atölyesi (cok-dil önizlemesi). Kod ve metin incelemesi, hızlı tarama, eksik ve yanlış çeviri.
**Hiçbir dosya değiştirilmedi, commit ya da gerçek talep gönderilmedi.**

---

## Kimiz

Bu denetimi "Yazılımcı gözü: Claude Haiku" denetçisi yaptı. Uzmanlığı kod ve metin incelemesi, hızlı tarama ve çeviri eksiklerini bulmaktır. Atölyeyi müşteri gibi kullandı, kaynak metinleri ve sözlük dosyalarını okudu. Tasarım ve ürün kararlarını değerlendirmedi; bunlar diğer denetçilerin işi.

---

## Nasıl denetledik

- **Önizleme:** Yerel kopya (`scratchpad/wt-pages/cok-dil/`), tarayıcı yardımcısı `scratchpad/d5/ac.js`. Dış istekler kesildi, gerçek talep gitmedi.
- **Cihazlar:** Telefon 390 px ve 360 px, tablet 768 px, masaüstü 1280 px (Chromium motoru, gerçek iOS Safari değil).
- **Diller:** Türkçe tam akış. İngilizce, Almanca, Rusça, Arapça, Yunanca, Bulgarca, Rumence, Fransızca, İspanyolca ve İtalyanca koku adımında metin taraması.
- **Akış:** Test logosu (PNG, 800×300) yüklendi, arka yüze geçildi, koku adımı açıldı, "Diğer" koku ve özel adet denendi, rulo fiyat adımı (Ürün bedeli, Ara toplam, teslim) incelendi, tarayıcının geri tuşu denendi.
- **Ölçüm:** Kayma (CLS) ölçümü, çerçeve (iframe) yüksekliği ile içerik yüksekliği karşılaştırması, erişilebilirlik ağacı kontrolü, yatay taşma kontrolü (üç genişlikte yatay kaydırma yok).
- **Kanıt:** Ekran görüntüleri `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/haiku/ss/` altında. Test betikleri aynı klasörde (`s2.js`, `s3.js`, `s6.js`, `s7.js`, `s8.js`, `s16.js` ve diğerleri).

**Önizleme sınırları (bulgu sayılmadı):**
- Önizlemede TCMB kuru alınamıyor ("TCMB kuru alınamadı. Fiyat oluşturulmadı"). Bu yüzden TR oshibori fiyatı ve YD teklif hesabı burada doğrulanamadı. Canlıda bu kur bağlantısının çalışması ayrıca kontrol edilmeli.
- Talep kaydı, koku istatistiği ve logo arama sunucuda çalışır; önizlemede yok.
- Gerçek telefon klavyesi ve gerçek iOS Safari denenemedi.

---

## 9 Aralık bulguları bugün (önce → sonra)

| Kod | 9 Aralık bulgusu (kısa) | Bugün | Kanıt |
|---|---|---|---|
| K1 | Oshibori özel koku minimumu TR'de 20.000, YD'de 2 palet | **Düzeldi** | TR: "Farklı koku en az 10.000 adet", düğme "Adedi 10.000 yap (40 koli)". EN: "at least 1 pallet (36 cartons = 9,000 pcs)". `osh-3-diger.png`, `s5-en.png` |
| Y1 | YD'de "20.000 yap (50 koli)" düğmesi minimumla çelişiyor | **Düzeldi** | EN düğme: "Set to 36 cartons (1 pallet)". DE: "Auf 36 Kartons setzen (1 Palette)". `s4-de-koku.png` |
| Y2 | YD'de Türkçe kalıntılar ("1 renk", "Koku:", "koli") | **Kısmen** | Görünen koku adımında DE, RU, AR, FR ve EN için görünür Türkçe metin bulunamadı. Ancak sayfa kodunda eski Türkçe kopyalar duruyor; erişilebilirlik ağacında görünmüyor, yani ekran okuyucuyu etkilemiyor. "1 renk" çevirisi sözlükte var (`1 colour`), görsel yüklemesiz yolda ekran görüntüsüyle doğrulanamadı. |
| Y3 | Geri tuşu atölyeden çıkarıyor, iş kaybı | **Kısmen** | Logo yüklendikten ve arka yüze geçildikten sonra tarayıcı geri tuşu aynı sayfada tasarım adımına döndü, logo kaldı (`s7.js`). Tek adımda ve tek cihazda sınandı; "değişiklikleriniz kaybolacak" uyarısı görülmedi. |
| Y4 | İlk açılışta içerik zıplıyor (CLS masaüstü 1,23; telefon 0,32) | **Düzeldi** | Bu turda 6 saniyelik ölçümde CLS telefonda 0,025, masaüstünde 0,021. Ölçüm yöntemi eskisinden farklı, ama fark büyük. |
| Y5 | Yavaş bağlantıda 2,3 MB; boş ambalaj görseli 1,3 MB | **Duruyor** | Uygulama hâlâ `bm12-blank.png` (1,36 MB) dosyasını yüklüyor (app.js, hl-ertelenen-1.js). Aynı görselin `bm12-blank.webp` sürümü (86 KB) klasörde var ama hiçbir yerde kullanılmıyor. Yavaş ağ süresi bu turda yeniden ölçülmedi. |
| Y6 | Ana sitede çerçeve sabit yükseklik, çift kaydırma | **Duruyor** (kısmen değişti) | Çerçeve telefonda 564 px'ten 717 px'e çıktı, masaüstünde 900 px. İçerik 1.484 px (telefon) ve 1.565 px (masaüstü). İçeride yine ikinci kaydırma var (`s8.js`). |
| Y7 | Teklif adımında fiyat yok, önce kişisel bilgi formu | **Düzeldi** | Fiyat dökümü (Ürün bedeli 5.200 × 2,90 TL = 15.080,00 TL, Ara toplam 17.680,00 TL) form önünde. Form altta. `rulo-tr-pricing.png` |
| O1 | Numune formunda kargo bilgisi yok | **Duruyor** | TR numune metninde kargo bilgisi yok. **Uyarı:** 9 Aralık'ın önerdiği "en geç ertesi gün kargoda" ifadesi kararla çelişiyor ("numune kargo günü yazılmaz"). Gün yazılmadan yalnızca "kargo bizden" eklenmeli. |
| O2 | Geçerlilik (15 gün) yalnız JPG ve WhatsApp'ta | **Denenmedi** | Teklif JPG'si ve WhatsApp mesajı önizlemede üretilemedi (TCMB kuru sınırı). |
| O3 | Sayı biçimi tutarsız (5200 / 5.200), "1 Paletten" | **Kısmen** | Kodda "5200 adet" yazımı yok. DE sözlüğünde "1 Paletten" bulunamadı. Teklif JPG'si ve metinleri render edilmedi. |
| O4 | Teknik iç mesajlar müşteriye gösteriliyor | **Denenmedi** | Önizlemede istatistik ve kayıt mesajı sunucu olmadığı için farklı çıkıyor. |
| O5 | Taslak geri yükleme: "Ürün değişti" uyarısı | **Denenmedi** | |
| O6 | Küçük ve bulanık logo uyarısı onay düğmesinin altında | **Denenmedi** | |
| O7 | YD koli alanında minimum altı değer kırmızıya dönmüyor | **Denenmedi** | |
| O8 | Masaüstünde ilk ekranda yükleme düğmesi aşağıda | **Düzeldi** (ilk ekran) | Masaüstü 1280 px ilk ekranda "Logo veya görsel yükle" düğmesi görünür durumda (`d1280-tr-ilk.png`). |
| O9 | Teklif sonunda üç eşit mavi düğme | **Denenmedi** | |
| O10 | Arapça: ok yönleri ve "أوشيبوري (Oshibori)" | **Duruyor** | Kodda Arapça "أوشيبوري" hiç yok; ürün adı Latin harfleriyle "Oshibori" kalmış. Ok yönü ekran görüntüsüyle doğrulanmadı. |
| O11 | WhatsApp mesajında ürün bedeli satırı yok | **Kısmen** | Teklif dökümünde ürün bedeli satırı var. WhatsApp mesajı denenmedi. |
| D1–D5, D7–D11 | Dokunma alanı, dosya seçici, Boşluk tuşu, KDV tabloları, ülke seçimi, simge, konsol uyarısı | **Denenmedi** | Bu turda taranmadı. |
| D6 | Galeride gerçek marka (Hilton) logosu | **Duruyor** | Atölye kodunda "Müşterilerimiz için ürettiklerimizden" etiketi yok. Marka örnekleri koşula bağlı (`opening-examples.js` yorumu); varsayılan galeride görünmüyor. |

**Özet:** Bu turda doğrulanabilen 9 Aralık maddeleri: 5'i düzeldi (K1, Y1, Y4, Y7, O8), 4'ü kısmen düzeldi (Y2, Y3, O3, O11), 5'i duruyor (Y5, Y6, O1, O10, D6). Geri kalanlar bu turda denenmedi.

---

## Yeni bulgular

### Yüksek

**H1. Özel koku adedi düğmesi, ad alanına yazıldıktan sonra tıklanınca çalışmıyor.**
- **Nerede:** Koku adımı → "Diğer" → ad alanına yaz → "Adedi 10.000 yap (40 koli)" düğmesi. TR'de ölçüldü; diğer dillerde aynı kod yolu var, ama ayrıca denenmedi.
- **Ne oluyor:** Ad alanı odaktayken düğmeye tıklanınca adet 3.000'de kalıyor, hata "Farklı koku için en az 10.000 adet seçmelisiniz." olarak duruyor. Aynı düğme, ad alanından çıkıldıktan (blur) sonra tıklanınca doğru çalışıyor (adet 10.000 oluyor). Düğmenin kendi işleyicisi doğru; doğrudan çağrıldığında da çalışıyor. Sorun tıklama anında, ad alanının odak kaybıyla ilgili gibi görünüyor.
- **Nasıl tekrarlanır:** `s3dbg4.js` (odak varken normal tıklama, başarısız) ve `s3dbg6.js` (önce odağı kaldır, başarılı).
- **Öneri:** Ad alanındaki blur/change olayını ve düğmenin yeniden çizimini gözden geçirin. Gerçek telefonda klavye açıkken bu düğmeye basılarak test edin, çünkü klavyenin kapanması düzeni değiştirebilir. Kesin nedeni bu turda doğrulanmadı.
- **Neden önemli:** Özel koku yolu oshibori için müşteriyi kilitleyen bir adım; sessiz başarısızlık gibi görünüyor.

**H2. Sabit alt çubukta yabancı dillerde telefon düğmesi var.**
- **Nerede:** İngilizce (ve diğer yabancı diller) sayfası, alt "Would you like some help?" çubuğu. Telefon bağlantısı `tel:+905425699869`, ekranda y=790.
- **Ne oluyor:** Kararda "yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide" yazıyor. Bu sayfada telefon düğmesi ana alanın altında sabit duruyor.
- **Öneri:** Yabancı dillerde bu çubukta telefon düğmesini kaldırın. E-posta ve altbilgideki telefon yeterli. WhatsApp'ın yabancı dillerde çubukta kalıp kalmayacağı karar tablosunda net değil; onay isteyin.

**H3. Ana sitedeki çerçeve hâlâ içeride kayıyor (Y6 tekrarı).**
- **Nerede:** `ana-sayfa/#hl-atolye-uygulama`, telefon 390 px.
- **Ölçüm:** Çerçeve 717 px, içerik 1.484 px. Masaüstünde 900 px'e karşı 1.565 px.
- **Öneri:** Çerçeve yüksekliğini içeriğe göre ayarlayın (iç sayfanın yüksekliğini çerçeveye bildirin) ya da telefonda atölyeyi tam sayfa açın. 9 Aralık'ın 8. tavsiyesi bu yönde.

**H4. Oshibori ambalaj görseli hâlâ 1,3 MB (Y5 tekrarı).**
- **Öneri:** Uygulamanın `bm12-blank.webp` (86 KB) sürümünü kullanmasını sağlayın. Hazır olan dosya var, kod değişikliği küçük.

### Orta

**M1. Teslim süresi metni kuralla uyuşmuyor.**
- **Nerede:** TR teklif adımı: "Tahmini teslim: 25 takvim günü. Başlangıç tarihi siparişte teyit edilir." (app.js). Ana sayfada ise "16 Ocak 2027 (25 takvim günü)".
- **Kural:** KARARLAR.md, TR teslim "yaklaşık 25 gün".
- **Öneri:** Atölye metnini "yaklaşık 25 gün" olarak düzeltin. Tarih koyulacaksa, ana sayfayla birlikte karar verin.

**M2. Arapça ürün adı kuralla uyuşmuyor.**
- **Kural:** Arapça "أوشيبوري (Oshibori)".
- **Durum:** Atölye kodunda Arapça "أوشيبوري" karşılığı hiç bulunamadı; ürün adı Latin harfleriyle "Oshibori" kalmış.
- **Öneri:** Kuraldaki biçimi sözlüğe ekleyin ve ürün adı çevirisini kontrol edin.

**M3. İngilizce asgari sipariş notu dar sütunda kırılıyor.**
- **Nerede:** EN, telefon 390 px, oshibori → Logolu/Baskılı altı. Metin "The minimum order is 1 pallet (36 cartons). Different products can be combined on the…" 6–7 satırda, yaklaşık 170 px genişlikte, alt çubuğun altında kalıyor.
- **Kanıt:** `s5-en.png`.
- **Öneri:** Notu tam genişlikte gösterin (TR'deki gibi). Dar sütun için kod kontrolü yapın.

**M4. 9 Aralık tavsiyesi kuralla çelişiyor (uyarı).**
- Numune kargo gününün yazılmaması kararı var. O1 önerisindeki "ertesi gün kargoda" bu kararla çelişiyor. Uygulamadan önce karar sahibine sorulmalı.

### Düşük

**L1. Teklif kargo satırı kafa karıştırıcı.**
- Dökümde "Kargo Türkiye geneli · Bodrum teslimatta ücretsiz 2.600,00 TL" yazıyor. Altında "Kargo Türkiye geneli fiyatta dahildir." yazıyor. 2.600 TL ara toplama dahil; ama iki cümle birbirine benziyor.
- **Öneri:** "Kargo (2.600,00 TL) toplama dahildir" gibi tek bir cümle.

**L2. Başlık rengi kararla farklı olabilir.**
- Atölye başlıkları `#0b2286` (lacivert) kullanıyor. Kararda başlık rengi kobalt `#1638c4`. Kod içinde iki renk de var. Hangisinin doğru olduğu tasarım sahibine sorulmalı.

**L3. Eski Türkçe kopyalar kodda duruyor.**
- Yabancı dil sayfalarında DOM içinde Türkçe başlık ve metin kopyaları var. Ekranda ve erişilebilirlik ağacında görünmüyor, ama bakımı zorlaştırır ve arama motorları ile yardımcı teknolojiler için risk oluşturabilir.
- **Öneri:** Çeviri katmanında eski kopyaları kaldırın.

**L4. Taslak saklama ve Ürün değişti uyarısı gibi O5, O6, O7 maddeleri hâlâ doğrulanmadı.** Bu turda taranmadı; bir sonraki turda bakılmalı.

---

## Güçlü yönler

- **Özel koku minimumları iki dilde de doğru.** TR oshibori 10.000 / 40 koli, YD 1 palet / 36 koli / 9.000 adet. Düğme metinleri de aynı kurala uyuyor.
- **Yabancı dil çevirisi geniş ölçüde tamam.** Koku adımında 10 dil için görünür Türkçe kalmadı. Teklif kutusu, numune notu ve düğmeler çevrildi.
- **Kayma (CLS) belirgin biçimde iyileşti.** 1,23 → 0,02.
- **Fiyat ve form sırası düzeldi.** Önce fiyat dökümü, sonra kişisel bilgi formu.
- **Yapay zekâ servisine bağlantı yok.** Kaynak kodda hiçbir yapay zekâ ya da dış model uç noktası bulunmadı; kararla uyumlu.
- **Yatay taşma yok.** 360, 390, 768 ve 1280 px genişliklerde sayfa genişliği ekran genişliğine eşit.
- **Logo yükleme ve arka yüz akışı sorunsuz.** Test logosu yüklendi, ön yüzde önizlendi, arka yüze geçildi.
- **Tarayıcı geri tuşu atölyeden çıkarmıyor.** Bu kritik bir iyileşme.
- **Mesai saati yazılmamış.** Kararla uyumlu.
- **Rulo fiyat dökümü doğru hesaplanıyor.** 5.200 × 2,90 TL = 15.080 TL, kargo 2.600 TL, koli sayısı 13 (400'lük koli).

---

## Puan

**7 / 10**

Gerekçe: Ana hataların büyük kısmı kapanmış (K1, Y1, Y4, Y7, geri tuşu). Ancak yeni bir sessiz başarısızlık var (H1), sabit alt çubukta yabancı dilde telefon kararı ihlal ediliyor (H2), çerçeve ve görsel boyutu gibi 9 Aralık'taki büyük sorunlar hâlâ duruyor (H3, H4). Bu nedenle 8 değil 7.

---

## Tek cümlelik görüş

Atölyenin koku ve fiyat akışı büyük ölçüde düzeldi ve Türkçe kalıntılarının çoğu temizlendi, ama özel koku adedi düğmesinin odak sorunu (H1), yabancı dillerde telefon düğmesi (H2) ve çerçeve ile görsel boyutu (H3, H4) yayından önce giderilmeli.
