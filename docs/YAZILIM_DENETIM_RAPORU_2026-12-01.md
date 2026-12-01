# HijyenLab Tasarım Atölyesi: Bağımsız Yazılım Denetimi

Tarih: 1 Aralık 2026
İncelenen kod: `ozellik/urun-fotografi` dalı, commit `4fa8d1c` (deneme sitesindeki ön yüz `ca400c3` ile aynı; aradaki tek fark lint yorumları)
Bakış açısı: Projeyi devralacak tecrübeli bir yazılımcı. Bu raporu kodu yazan asistan hazırladı. Ölçülen her sayının nasıl ölçüldüğü yazılı. Ölçülmeyen şeyler ayrıca belirtildi.

---

## 1. Kısa karar

**Gelişmiş bir prototip ve kontrollü pilot adayı. Canlıya çıkmaya hazır değil.**

Ürün mantığı derin, testler yeşil, gizlilik ve tarayıcı güvenliği iyi kurulmuş. Ama üç konu çözülmeden canlıya alınmamalı:

1. Talep kaydı fiilen çalışmıyor.
2. Kullanılan çatıda (Next.js) kritik güvenlik açıkları var.
3. Canlı site 68 commit geride ve birleştirme planı yok.

| Alan | Not (10 üzerinden) | Kısa gerekçe |
|---|---|---|
| Ürün ve ticari mantık | 8 | Kurallar tek kaynakta, sunucu kopyası testle bağlı. |
| Görsel işleme | 6 | Güçlü ama kurala dayalı. Gerçek görsel seti kalıcı bir yerde saklanmıyor. |
| Test ve kalite kapısı | 7 | 0 açıklanmamış hata, ama CI yok ve derleme kapısı gizli görseller olmadan çalışmıyor. |
| Güvenlik | 5 | Tarayıcı ve sunucu tarafı iyi, ama bağımlılıklarda kritik açık var. |
| Mimari ve bakım | 4 | 118 global betik, sıkıştırılmış çok uzun satırlar. |
| Yayın ve operasyon | 3 | Canlı geride, talep kaydı kapalı, gerçek cihaz testi yok. |

---

## 2. Ölçümler

| Ölçüm | Sonuç | Nasıl ölçüldü |
|---|---|---|
| Test kapısı | 232 dosya: 220 geçti, 12 gizli görsel bekliyor, **0 başarısız** | `node scripts/run-tests.mjs` |
| Sunucu testleri | **35/35** | `npm run test:server` (göçlerin hepsi gerçek SQLite'a uygulanıyor) |
| Lint | **0 hata** (bugün 8'den 0'a indi) | `npx eslint frontend server lib app tests` |
| Ürün kuralları eşitliği | Geçti | `scripts/sync-commercial-rules.mjs --check` |
| Bağımlılık açıkları | **6 açık: 1 kritik, 3 yüksek, 2 orta** | `npm audit --omit=dev` |
| Cloudflare derlemesi | Başarılı (özel görsel kapısı atlanarak) | `run-framework.mjs build` |
| Ön yüz kodu | 118 JS dosyası, yaklaşık 10.900 satır, 1,47 MB | `wc` |
| En uzun satır | `text-redraw.js`'te 12.738 karakter, `app.js`'te 5.621 karakter | `awk` |
| İlk açılışta yüklenen dosya | 137 dosya, yaklaşık 1,5 MB (sıkıştırma öncesi) | `index.html` referansları |
| Yazı tanıma modeli | 11 MB, fotoğraf işlenirken yükleniyor | dosya boyutu |
| Canlıdan fark | `main` dalı 68 commit geride | `git rev-list` |
| Otomatik test sunucusu (CI) | **Yok** (`.github/workflows` boş) | dosya kontrolü |

---

## 3. Güçlü yanlar

- **Ticari doğruluk:** Ürünler, minimum adetler, koli adetleri ve sabit kokular yalnızca `frontend/product-catalog.js` dosyasında. Sunucudaki kopya bu dosyadan üretiliyor. İkisi ayrışırsa test kırılıyor. Klişe sayısı bilinmiyorsa toplam "kesin değil" olarak işaretleniyor ve KDV hesaplanmıyor.
- **Gizlilik:**
  - Müşteri görseli sunucuya gitmiyor, dış yapay zekâ servisi kullanılmıyor.
  - Taslak yalnızca açık onayla, aynı cihazda saklanıyor.
  - Tarayıcının içerik güvenliği politikası sıkı: dış betik yok, `object-src 'none'`.
- **Sunucu tarafı:**
  - Gelen veri birebir şemaya göre denetleniyor.
  - Aynı kaynaktan gelmeyen istek reddediliyor.
  - Gönderim sıklığı sınırlı, aynı talep iki kez kaydedilmiyor.
  - Saklama süresi dolan kayıtlar siliniyor.
  - Yönetim paneline yalnızca izin listesindekiler girebiliyor.
- **Regresyon disiplini:** Görsel işleme değişikliklerinde 23 gerçek müşteri görseli piksel piksel karşılaştırılıyor. Son değişikliklerde sonuç birebir aynı kaldı.
- **Veritabanı göçleri:** Son göç (`0005`), D1'in yabancı anahtar davranışına uygun yazıldı. Yalnızca sütun ekliyor, mevcut kayıtlara dokunmuyor.

---

## 4. Riskler (önem sırasıyla)

### Kritik
1. **Talep kaydı her durumda reddediliyor.** `server/lead-service.mjs` her talebi `guardTransmission` ile içerik denetiminden geçiriyor. Ama API uçları bir denetim servisi vermiyor (`adapter` boş). Sonuç: talep toplama açılsa bile her talep `content_check_unavailable` hatası alır. Müşteri formu doldurur, kayıt olmaz. Bu sorun bu dönemden önce de vardı. Yerel denemede doğrulandı.
2. **Çatıda kritik güvenlik açıkları var.**
   - `next 16.3.4`: uzaktan kod çalıştırma (`next/og` içinde) ve önbellek zehirleme açıkları.
   - `zod <4.6.6`: aşırı bellek kullanımı.
   - Ayrıca dolaylı bağımlılıklardan 3 açık daha var.
   - Kodda `next/og` kullanımı bulunamadı, bu yüzden en ağır açık büyük ihtimalle tetiklenemez. Yine de canlıya çıkmadan sürüm yükseltilmeli.

### Yüksek
3. **Canlı site 68 commit geride.** Birleştirme büyük, tek seferlik ve riskli olacak. Göç `0005` yeni sunucu kodundan önce uygulanmazsa talep kaydı tamamen bozulur.
4. **Gerçek cihaz testi yok.** Bütün doğrulamalar Playwright'ın iPhone ve masaüstü emülasyonuyla yapıldı. Deneme sitesi bu ortamdan açılamıyor. Yayının başarılı olduğu yalnızca GitHub'ın durum bilgisinden biliniyor.
5. **Yönetim paneli girişi canlıda denenmedi.** Kimlik, Cloudflare Dispatch'in eklediği başlıklardan okunuyor. Doğrudan Worker adresinden bu başlıkların taklit edilip edilemeyeceği canlı ortamda denenmedi.
6. **Gerçek müşteri görsel seti kalıcı değil.** Regresyonda kullanılan 23 müşteri görseli ve vaka listesi yalnızca bu oturumun geçici klasöründe. Oturum kapanınca bu güvence kaybolur. 12 test de aynı görsellere bağlı.

### Orta
7. **Mimari borç:**
   - 118 ayrı betik, global değişkenler ve yükleme sırasıyla birbirine bağlı.
   - `app.js` 167 KB ve tek satırlarda binlerce karakter. İncelemesi ve hata ayıklaması zor.
   - Bazı testler davranışı değil kaynak metni arıyor, kod biçimi değişince kırılıyor. Bu dönemde 12 test bu yüzden güncellendi.
8. **Derleme kapısı ve CI:**
   - `npm run build`, gizli görseller olmayan makinede baştan duruyor. Bu yüzden CI kurulamıyor.
   - Otomatik test sunucusu yok. Testler yalnızca biri elle çalıştırınca koşuyor.
9. **Performans:**
   - İlk açılışta 137 dosya yükleniyor. Dosyalar birleştirilip küçültülmüyor.
   - 11 MB'lık model fotoğraf yüklenince iniyor.
   - Yavaş mobil bağlantıda ölçülmedi.
10. **Önbellek:** Ürün görsellerinin adresinde sürüm numarası yok. Görsel değişince telefonlar eskisini bir süre gösterebiliyor. 7 × 12 görselinde bu yaşandı.
11. **Kural tabanlı görüntü işleme:** Çok sayıda eşik değeri gerçek vakalara göre ayarlandı. Ayrı bir doğrulama seti olmadığı için yeni tür görsellerde ne kadar başarılı olduğu bilinmiyor.
12. **Müşteriye özel sabit içerik:** Bazı müşteri görselleri parmak iziyle tanınıp önceden hazırlanmış sonuçla değiştiriliyor. Dosya adları anonim, ama bu çözüm genellenebilir değil ve herkese açık pakette duruyor.

### Düşük
13. Isıtıcı fiyatı USD, teklif TL. Isıtıcının teknik ölçüleri üretici kılavuzundan teyit edilmedi.
14. Teklif görselinin altında yaklaşık 200 piksellik boş alan kalıyor.

---

## 5. Önerilen yol haritası

**Önce, canlıya çıkmadan (1–2 hafta):**
1. İçerik denetimi kararı: ya bir denetim servisi bağlanmalı ya da yalnızca tarayıcıdaki denetimle yetinilip sunucu tarafı açıkça kapatılmalı. Bu, ürün sahibinin kararı.
2. `next` ve `zod` güncel sürüme yükseltilmeli, ardından testler ve derleme yeniden çalıştırılmalı.
3. Gerçek müşteri görsel seti erişimi kısıtlı, kalıcı bir yere taşınmalı. Gizli testler oradan çalıştırılabilmeli.
4. GitHub Actions ile otomatik test kurulmalı: test kapısı, sunucu testleri, lint, ürün kuralları ve derleme. Gizli görsel testleri ayrı bir adımda çalışmalı.
5. Birleştirme planı yazılmalı: yedek, göç `0005`, kod yayını, geri dönüş adımları.
6. Gerçek iPhone ve Android cihazlarda kabul testi ve yönetim paneli giriş güvenliği testi yapılmalı.

**Sonra (1–2 ay):**
7. Görseller ve betikler için sürüm numaralı adresler ve basit bir birleştirip küçültme adımı eklenmeli.
8. `app.js` kademeli olarak parçalara ayrılmalı. Önce saf hesap fonksiyonları ayrılmalı, her adım testle korunmalı.
9. Kaynak metni arayan testler davranış testlerine çevrilmeli.
10. Görüntü işleme için etiketli bir doğrulama seti ve başarı oranı takibi kurulmalı.

---

## 6. Bu denetimde yapılanlar

- 8 lint hatası 0'a indirildi. Bunlardan biri bu dönemde benim eklediğim, ikisi bu oturumun önceki bölümünde benim yazdığım dosyalardaydı. Hepsi aynı türdendi: Node testleri için tarayıcı kodunda bırakılmış `require` yedeği.
- Değişiklik commit `4fa8d1c`. Test kapısı yeniden çalıştırıldı, başarısız test yok.
- Başka hiçbir şey değiştirilmedi. Canlı siteye ve veritabanına dokunulmadı.
