# Veritabanı yedeği ve göçler

## Kural: yedeksiz göç yok (12 Aralık 2026, site sahibi kararı)

Canlı veritabanına (D1) göç **yalnız** `scripts/d1-guvenli-goc.mjs` ile uygulanır. Doğrudan
`wrangler d1 migrations apply --remote` kullanılmaz.

Betik sırası:
1. Bekleyen göç yoksa hiçbir şey yapmaz.
2. Cloudflare D1 **Time Travel** geri dönüş noktasını (bookmark) alır ve günlüğe yazar. Alamazsa göç **uygulanmaz**, betik hata verir ve yayın durur.
3. `--export <dosya>` verilirse tam dışa aktarma da alır. Dosya oluşmaz ya da boşsa göç **uygulanmaz**.
4. Göçleri uygular. Hata olursa geri dönüş komutunu yazar; yeni kod yayına alınmaz.

- Otomatik yayın (`.github/workflows/deploy.yml`) bu betiği kullanır. Burada yalnız geri dönüş noktası alınır; tam dışa aktarma kişisel veri içerdiği için GitHub'a yüklenmez.
- Elle göç (web yöneticisi): `node scripts/d1-guvenli-goc.mjs hijyenlab-atolye --config wrangler.migrations.json --export yedek-<tarih>.sql`. Dosya kişisel veri içerir: depoya, sohbete veya ortak klasöre konmaz.
- Test: `tests/d1-guvenli-goc.test.mjs` (yedek alınamazsa göç komutunun hiç çalışmadığını denetler).

## Geri dönüş (yayından sonra sorun çıkarsa)

1. Yayın günlüğünde ya da betik çıktısında "Yedek (geri dönüş noktası) alındı: …" satırını bulun.
2. `npx wrangler d1 time-travel restore hijyenlab-atolye --bookmark <bookmark> --config wrangler.migrations.json`
3. Önceki kod sürümünü yeniden yayına alın (Cloudflare panelinde Workers → Deployments → önceki sürüm → Rollback), çünkü yeni kod yeni sütunları bekleyebilir.
4. Panelde eski taleplerin göründüğünü, yeni talebin kaydolduğunu kontrol edin.
- Time Travel geri dönüşü ücretsiz planda son 7 gün, ücretli planda son 30 gün içindeki noktalara yapılabilir.
- Geri dönüş, o noktadan sonra gelen talepleri de siler. Önce `--export` ile o anki hâli ayrıca alın.

---

## Geçmiş: 0004/0005 göçü

Talep formu ilk günden açık olacağı için canlı veritabanında (D1) müşteri talepleri birikir.
`0004` göçü talep tablosunu yeniden kurar. Bu yüzden canlıya göçten **önce** yedek alınır.

## Ne denendi

- `tests/migration-data-preservation.test.mjs`
  - 0000–0003 uygulanmış, içinde örnek talep, durum geçmişi, analitik ve koku tercihi bulunan bir kopya kurar.
  - 0004 ve 0005'i yabancı anahtarlar açıkken uygular (D1 de böyle çalışır).
  - Sonuç: tüm kayıtlar birebir aynı kalıyor. Durum geçmişi kaybolmuyor. Geçici tablo kalmıyor. Bütünlük kontrolü temiz.
- Bu deneme sentetik veriyle yapıldı, gerçek canlı veriyle yapılmadı.

## Canlıya çıkış sırası

1. **Yedek al:** aşağıdaki iki yoldan en az biri.
2. **Göçleri uygula:** önce `0004`, sonra `0005`. Önce kod değil, önce veritabanı.
3. **Yeni kodu yayına al.**
4. **Kontrol et:** yönetim panelinde eski talepler görünüyor mu, yeni talep kaydoluyor mu.

## Yedek yolu 1: Platform (tercih edilen)

- Barındırma platformunun veritabanı dışa aktarma veya geri sarma özelliği varsa kullanılır.
- Cloudflare D1 hesabına doğrudan erişim varsa:
  - Dışa aktarma: `wrangler d1 export <veritabanı-adı> --remote --output yedek-<tarih>.sql`
  - Geri sarma noktasını not etme: `wrangler d1 time-travel info <veritabanı-adı>`
  - Geri dönüş: `wrangler d1 time-travel restore <veritabanı-adı> --timestamp <göç-öncesi-zaman>`
- **Doğrulanmadı:** ChatGPT Sites platformunun bu özellikleri sunup sunmadığı bilinmiyor. Platform panelinden bakılmalı.

## Yedek yolu 2: Yönetim paneli üzerinden (platform özelliği yoksa)

- Sahip hesabıyla oturum açıkken tarayıcıda şu adresler sırayla açılır ve her sayfa kaydedilir:
  - `https://<canlı-adres>/api/admin/leads?limit=50&offset=0`
  - yanıttaki `nextOffset` boş olana kadar `offset=50`, `offset=100` …
- Kapsam: süresi dolmamış tüm talepler. Durum geçmişi bu yolla alınmaz.
- Dosyalar kişisel veri içerir: depoya, sohbete veya ortak klasöre konmaz.

## Geri dönüş planı

- Göç yarıda hata verirse tablo karışık durumda kalabilir (bunun olmayacağı doğrulanmadı). Bu durumda yeni kod yayına alınmaz; yedekten geri dönülür.
- Göç başarılı ama veri eksik görünürse: platform geri sarma (yol 1) ya da kaydedilen dosyalardan elle geri yükleme.

## 0009 göçü: teklif kodu (`0009_lead_quote_code.sql`)

- Ne ekler: `leads` tablosuna boş olabilen `quote_code` (yalnız `HL-` + 6 karakter, I/O/0/1 yok) ve `quote_json` (müşteri ekranındaki ön teklif tutarı, kuruş, KDV hariç; klişe dahil mi) sütunları, `leads_quote_code_idx` indeksi.
- Tabloyu yeniden kurmaz (yalnız `ALTER TABLE … ADD` ve `CREATE INDEX`). Eski talepler, durum geçmişi ve analitik değişmez; eski taleplerde kod boştur.
- Logo ya da görsel kaydedilmez. Kodla müşteriye açık sorgu yoktur; kod yalnız yönetim panelinde aranır.
- Denendi: `tests/migration-data-preservation.test.mjs` (0000–0008 uygulanmış, örnek veri dolu kopyada 0009; veriler birebir aynı, bütünlük temiz, kısıt ve indeks çalışıyor) ve yerel `wrangler d1 migrations apply --local`. Gerçek canlı veriyle denenmedi.

Canlıya çıkış sırası:

1. **Yedek al:** `npx wrangler d1 export hijyenlab-atolye --remote --output yedek-<tarih>.sql` ve `npx wrangler d1 time-travel info hijyenlab-atolye` çıktısındaki zamanı not et.
2. **Yayın iş akışını çalıştır:** göçü uygular, sonra kodu yayına alır.
3. **Kontrol et:** panelde eski talepler görünüyor mu; yeni bir talepte “Kod: HL-…” rozeti çıkıyor mu; “Teklif koduyla ara” bu talebi buluyor mu.

Geri dönüş: eski kod yeni sütunları okumaz, bu yüzden yalnız kodu geri almak yeterlidir. Veri bozulursa `wrangler d1 time-travel restore hijyenlab-atolye --timestamp <göç-öncesi-zaman>` ya da alınan yedek.

## 0010 göçü: baskısız Oshibori'de özel koku (`0010_lead_unprinted_custom_fragrance.sql`)

- Ne değişir: `leads` tablosunun özel koku kuralı baskısız Oshibori'yi de kabul eder. Diğer baskısız ürünlerde özel koku yine yazılamaz.
- SQLite kuralı yerinde değiştiremediği için tablo 0008'deki yöntemle yeniden kurulur; eski talepler, teklif kodları, durum geçmişi ve analitik aynen kalır.
- Denendi: `tests/migration-data-preservation.test.mjs` (0000–0009 uygulanmış, örnek veri dolu kopya). Gerçek canlı veriyle denenmedi; dolu bir veritabanında önce yedek alın.
- Geri dönüş: tablo yeniden kurulduğu için veri bozulursa yukarıdaki `time-travel restore` ya da alınan yedek kullanılır.
