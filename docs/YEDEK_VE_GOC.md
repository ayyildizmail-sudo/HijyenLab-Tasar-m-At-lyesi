# Veritabanı yedeği ve 0004/0005 göçü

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
