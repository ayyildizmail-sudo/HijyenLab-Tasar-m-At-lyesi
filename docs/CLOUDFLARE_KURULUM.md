# Tasarım Atölyesi – kendi Cloudflare hesabına kurulum

> **Önerilen yol:** Web yöneticisine hazır kurulum paketi gönderilir (`paket/BENI_OKU.txt`, tek komut: `node kur.mjs`; GitHub gerekmez).
> Paketi hazırlama: bu dosyanın sonundaki "Kurulum paketi" bölümü. Aşağıdaki GitHub yolu, yayını depodan yapmak isteyenler içindir.

Bu belge web yöneticisi içindir. Uygulama şirketin kendi Cloudflare hesabında, Workers + D1 ile çalışır.
Panel (`/admin`) yalnız ürün sahibine açıktır. Giriş, Cloudflare Access ile e-postaya gelen tek kullanımlık kodla yapılır.
Uygulama hiçbir yapay zekâ servisini çağırmaz. Görseller müşterinin tarayıcısında işlenir, sunucuya gönderilmez.

## 1. Hesap ve alan adı

1. Cloudflare hesabı açın ya da mevcut hesabı kullanın. Ücretsiz plan yeterlidir.
2. `hijyenlab.com` alanını Cloudflare'e ekleyin (Websites → Add a site).
   - Alan adının DNS'i başka yerdeyse Cloudflare iki ad sunucusu verir. Bunları alan adı firmasında tanımlayın.
   - Önce mevcut tüm DNS kayıtlarının (web sitesi, e-posta/MX, SPF, DKIM) Cloudflare'e doğru aktarıldığını kontrol edin.
   - WordPress sitesinin kayıtlarını değiştirmeyin.
   - Bütün mevcut kayıtlar "DNS only" (gri bulut) olsun; turuncu olursa e-posta durabilir. Kayıt listesi: `paket/BENI_OKU.txt`, ADIM 1.
3. Atölye için alt alan önerisi: `atolye.hijyenlab.com`. Kaydı elle açmayın; 5. adımda otomatik oluşur.

## 2. Veritabanı (D1)

Workers & Pages → D1 → Create database yolunu izleyin.

- Ad: `hijyenlab-atolye`.
- Oluşan **Database ID** (UUID) değerini not edin.

## 3. API anahtarı

My Profile → API Tokens → Create Token → Custom token yolunu izleyin. Gerekli izinler:

- Account · Workers Scripts · Edit
- Account · D1 · Edit
- Zone · Workers Routes · Edit (yalnız hijyenlab.com)
- Zone · Zone · Read (yalnız hijyenlab.com)
- Zone · DNS · Edit (yalnız hijyenlab.com; özel alan adının kaydı için)

**İlk yayından sonra:** Atölye adresi (`atolye.hijyenlab.com`) bir kez oluştuktan sonra anahtarı düzenleyip **Zone · DNS · Edit** iznini kaldırın. Sonraki yayınlar bu izne ihtiyaç duymaz; anahtar sızsa bile alan adı yönlendirilemez.

Ayrıca hesap kimliğini (**Account ID**) not edin. Sağ menüde görünür.

## 4. Panel girişi (Cloudflare Access)

1. Zero Trust → Settings → Authentication → Login methods yolunda **One-time PIN** seçeneğinin açık olduğundan emin olun.
2. Zero Trust → Access → Applications → Add → Self-hosted yolunda uygulamayı ekleyin:
   - Uygulama alanları:
     - `atolye.hijyenlab.com/admin` ve `atolye.hijyenlab.com/admin/*`
     - `atolye.hijyenlab.com/api/admin` ve `atolye.hijyenlab.com/api/admin/*`
     - `atolye.hijyenlab.com/api/logo-source-search` (eski bir yol; uygulamada artık yok ama korumada kalsın)
   - Policy: Action = Allow, Include = Emails → yalnız ürün sahibinin e-postası.
   - Oturum süresi: 24 saat önerilir.
3. Uygulama kaydedildikten sonra iki değeri not edin:
   - **Application Audience (AUD) Tag**: uygulama sayfasında görünür.
   - **Team domain**: Zero Trust → Settings → Custom pages bölümünde görünür, örneğin `hijyenlab.cloudflareaccess.com`.

Not: Uygulama Access imzasını kendisi de doğrular. Biri Access'i atlayıp sahte başlık gönderse bile panel açılmaz. Ayrıca e-posta, `HL_ADMIN_USER_IDS` listesinde olmalıdır.

## 4a. Talep formunu sahte trafiğe karşı koruma (zorunlu)

Uygulamada üç katman var:
- **Kalıcı adres sınırı (kendiliğinden kurulur):** Yayınla birlikte Cloudflare'in hız sınırı özelliği açılır. Aynı adresten talep için dakikada en çok 5, koku seçimi için dakikada en çok 20 istek kabul edilir. Ayrıca bir şey yapmanız gerekmez.
- **Sel durumunda kilitlenme yok:** Dakikada 20'den fazla talep gelirse talepler yine kaydedilir, ama panelde "tekrar" rozetiyle görünür ve bildirim e-postası gitmez. Yalnız dakikada 200'ü aşan aşırı selde yeni talep geçici olarak reddedilir; müşteriye WhatsApp seçeneği gösterilir.
- **Cloudflare güvenlik kuralı (bir kez elle açılır):** Saldırı uygulamaya ulaşmadan durdurulur.

Cloudflare kuralını açmak için:

1. Cloudflare → hijyenlab.com → Security → WAF → **Rate limiting rules** → Create rule.
2. Kural adı: `atolye-talep-siniri`.
3. Eşleşme: **URI Path** equals `/api/leads`. (Ücretsiz planda yalnız yol seçilebilir; yöntem ve alan adı seçenekleri yoktur.)
4. Sayım: **IP** başına, 10 saniyede 2 istek (ücretsiz planın tek süresi 10 saniyedir).
5. Eylem: **Block**, 10 saniye.
6. Kaydedin. Ardından Security → Events ekranında kuralın göründüğünü kontrol edin.

Bu kural yalnız gönderimleri sınırlar; sayfaların açılmasını etkilemez.

## 5. GitHub ayarları

Depo → Settings → Secrets and variables → Actions yoluna gidin.

**Secrets:**

| Ad | Değer |
|---|---|
| `CLOUDFLARE_API_TOKEN` | 3. adımdaki anahtar |
| `CLOUDFLARE_ACCOUNT_ID` | hesap kimliği |

**Variables:**

| Ad | Örnek |
|---|---|
| `HL_D1_DATABASE_ID` | 2. adımdaki UUID |
| `HL_ACCESS_TEAM_DOMAIN` | `hijyenlab.cloudflareaccess.com` |
| `HL_ACCESS_AUD` | 4. adımdaki AUD |
| `HL_ADMIN_USER_IDS` | `["sahip@ornek.com"]` (JSON dizi, küçük harf) |
| `HL_DOMAIN` | `atolye.hijyenlab.com` (boş bırakılırsa geçici workers.dev adresi kullanılır) |

Settings → Environments → `production` ortamını oluşturun. "Required reviewers" seçeneğine ürün sahibini ekleyin. Böylece her yayın onay ister.

## 5a. Yeni talep bildirimi (e-posta)

Her yeni teklif talebinde ürün sahibine kısa bir e-posta gider. E-postada kişisel veri yoktur: ad, telefon, e-posta ve görsel eklenmez. Yalnız ürün, adet ya da koli, dil ve panel bağlantısı bulunur.

**Dikkat: Şirketin mevcut e-postası (info@hijyenlab.com vb.) bozulmamalı.** Email Routing ana alan adında (hijyenlab.com) AÇILMAZ; açılırsa MX kayıtları değişir ve gelen e-postalar kaybolabilir. Yalnız ayrı bir alt alan adında açılır:

1. Cloudflare → hijyenlab.com → Email → Email Routing → Settings → **Subdomains** → `bildirim.hijyenlab.com` ekleyin. Cloudflare yalnız bu alt alan için kayıt ekler; ana alanın MX kayıtlarına dokunmaz. Eklemeden önce ana alanın MX kayıtlarının değişmeyeceğini ekranda kontrol edin.
2. Email Routing → Destination addresses bölümüne bildirimin gideceği adresi (ör. `info@hijyenlab.com`) ekleyin; o adrese gelen doğrulama e-postasını onaylayın.
3. GitHub Variables:
   - `HL_NOTIFY_TO`: doğrulanan adres (ör. `info@hijyenlab.com`)
   - `HL_NOTIFY_FROM`: alt alandaki gönderici (ör. `atolye@bildirim.hijyenlab.com`)

Bu adımlardan emin değilseniz atlayın: bildirim kapalı kalır, site ve panel normal çalışır.

İkisi boş bırakılırsa bildirim kapalıdır; talepler yine panelde görünür.

## 5b. Canlı izleme (e-posta)

Sitenin çalıştığını kendiliğinden denetler ve sorun görünce ürün sahibine e-posta atar. Ayrı bir ayar gerekmez: 5a'daki bildirim (`HL_NOTIFY_TO`, `HL_NOTIFY_FROM`) açıksa izleme de açıktır, aynı adrese gider. Bildirim kapalıysa izleme sessizce atlanır; site etkilenmez.

İki tür uyarı vardır. E-postalarda kişisel veri yoktur (ad, telefon, e-posta, adres, görsel yok); yalnız durum, sayı, saat ve panel bağlantısı bulunur.

| Uyarı | Ne zaman | Konu satırı |
|---|---|---|
| Günlük kontrol | Her gün Türkiye saatiyle 18:07'de, son 24 saatte hiç teklif talebi yoksa | `Atölye izleme · Bugün hiç teklif talebi gelmedi` |
| Günlük kontrol | Aynı kontrolde veritabanına ulaşılamazsa | `Atölye izleme · Veritabanına ulaşılamadı` |
| Hata anında | Bir teklif talebi sunucu hatasıyla kaydedilemezse (en çok saatte bir) | `Atölye izleme · Teklif talebi kaydedilemedi` |

Hız sınırı (çok sık gönderim) ve eksik/yanlış doldurulmuş form uyarı göndermez; bunlar sunucu hatası değildir.

**Alıcı adresi:** uyarılar `HL_NOTIFY_TO` adresine gider (5a). Adresi değiştirmek için GitHub Variables'ta `HL_NOTIFY_TO`'yu değiştirin, yeni adresi Email Routing → Destination addresses'te doğrulayın ve yeniden yayınlayın (bölüm 6).

### Günlük kontrolün açıldığını doğrulama

Günlük kontrol bir Cloudflare **Cron Trigger**'dır. Yayın sırasında kendiliğinden eklenir (`vite.config.ts` → `triggers.crons`), elle bir şey açmanız gerekmez.

1. Cloudflare → Workers & Pages → `hijyenlab-atolye` → **Settings → Triggers** (bazı ekranlarda "Trigger Events") bölümüne girin.
2. **Cron Triggers** altında `7 15 * * *` görünmeli. Saat UTC'dir: 15:07 UTC = Türkiye 18:07.
3. Bir gün sonra aynı Worker'ın **Logs / Cron Events** ekranında 15:07 UTC'de bir çalışma görülür. Talep gelmişse e-posta gitmez; bu normaldir.

Cron Trigger'ı panelden silerseniz bir sonraki yayında yeniden eklenir. Kalıcı kapatmak için web yöneticisi `vite.config.ts`'teki `triggers` satırını kaldırmalıdır.

### Elle deneme (yerel bilgisayarda, canlıya dokunmadan)

Web yöneticisi günlük kontrolü kendi bilgisayarında elle tetikleyebilir. Bu, canlı siteye, gerçek veritabanına ve gerçek e-postaya dokunmaz: e-posta gönderilmez, yerelde `.eml` dosyasına yazılır. Aşağıdaki kimlik ve adresler sahtedir; yalnız yerelde kullanılır.

1. Yerel derleme (bildirim açık, sahte değerlerle):

```bash
HL_DEPLOY=cloudflare HL_D1_DATABASE_ID=00000000-0000-4000-8000-000000000001 \
HL_NOTIFY_TO=sahip@example.com HL_NOTIFY_FROM=atolye@example.com \
HL_ADMIN_USER_IDS='["sahip@example.com"]' npm run build
```

2. Yerel veritabanını hazırlayın:

```bash
HL_D1_DATABASE_ID=00000000-0000-4000-8000-000000000001 node scripts/cloudflare-config.mjs
npx wrangler d1 migrations apply hijyenlab-atolye --local --config wrangler.migrations.json --persist-to .wrangler/izleme
```

3. Yerel sunucuyu zamanlanmış görev denemesi açık başlatın. Wrangler'ın yerel sürümünde statik dosya (assets) ayarı açıkken zamanlanmış görev denemesi hata veriyor (`DataCloneError ... ScheduledController`); bu yalnız yereldeki bir sorundur. Bu yüzden deneme için assets'siz bir kopya kullanılır:

```bash
node -e 'const f=require("fs"),c=JSON.parse(f.readFileSync("dist/server/wrangler.json","utf8"));delete c.assets;f.writeFileSync("dist/server/wrangler.izleme.json",JSON.stringify(c))'
npx wrangler dev --config dist/server/wrangler.izleme.json --local --persist-to .wrangler/izleme --port 8787 --test-scheduled
```

4. Başka bir terminalde kontrolü tetikleyin:

```bash
curl "http://127.0.0.1:8787/cdn-cgi/handler/scheduled?cron=7+15+*+*+*"
```

(Eski Wrangler sürümlerinde adres `http://127.0.0.1:8787/__scheduled?cron=7+15+*+*+*` idi; bu projedeki Wrangler 4 sürümünde `/cdn-cgi/handler/scheduled` kullanılır.)

Beklenen: `curl` `ok` yazar. Wrangler ekranında `send_email binding called with the following message:` satırının altında e-postanın yazıldığı `.eml` dosyasının yolu ve `izleme: gunluk kontrol {"state":"no_leads","mail":"sent"}` görünür. Yerel veritabanında son 24 saatte talep varsa `{"state":"ok","count":1}` yazar ve e-posta oluşmaz. Veritabanı bozuksa `{"state":"db_unreachable","mail":"sent"}` yazar.

Canlıda elle tetikleme gerekmez; doğrulama için yukarıdaki Triggers ve Logs ekranları yeterlidir.

### Sınırlar

- "Saatte en çok bir" hata e-postası en iyi çabayla uygulanır: işaret Cloudflare önbelleğinde (Cache API) ve Worker belleğinde bir saat tutulur. Önbellek her veri merkezinde ayrıdır ve erken silinebilir; geçici `workers.dev` adresinde önbellek çalışmayabilir. Bu yüzden nadiren aynı saat içinde birkaç uyarı gelebilir.
- Günlük kontrol yalnız "hiç talep yok" ve "veritabanına ulaşılamadı" durumlarını bildirir. Site tamamen kapalıysa Worker da çalışmayacağından e-posta gelmeyebilir; uzun süre hiç e-posta ve talep görmüyorsanız siteyi elle açıp deneyin.
- Talep toplama kapalıysa (`HL_LEAD_COLLECTION_ENABLED=false`) günlük kontrol çalışmaz.

## 6. Yayın

1. Actions → **Cloudflare yayını** → Run workflow yolunu izleyin.
2. Dal olarak `main` seçin. Onaylanmış yayın adayı (`yayin/hazirlik`) önce `main`'e birleştirilir; başka bir dal seçilirse iş hiç başlamaz.
3. Onay kutusuna `YAYINLA` yazın.

İş akışı şunları yapar:

1. Testleri çalıştırır.
2. Uygulamayı derler.
3. Veritabanı göçlerini uygular.
4. Worker'ı yayına alır.
5. Canlı adresi salt okunur kontrol eder (`scripts/smoke-live.mjs`: sayfa açılıyor mu, güvenlik başlıkları yerinde mi, talep alma açık mı, panel girişsiz kapalı mı). Yalnız GET isteği atar; talep kaydetmez. Biri düşerse iş kırmızı görünür; yayın geri alınmaz, siteyi elle kontrol edin.

Gönderimle kendiliğinden yayın olmaz.

### Yeni göç varsa önce yedek (ör. `0010_lead_unprinted_custom_fragrance`)

İş akışı göçü yayından hemen önce `scripts/d1-guvenli-goc.mjs` ile uygular: önce Time Travel geri dönüş noktası alır, alamazsa göçü uygulamaz ve yayını durdurur (ayrıntı: `docs/YEDEK_VE_GOC.md`). Göçü kendisi geri almaz. `drizzle/` altında yeni bir `.sql` dosyası geldiyse (en son `0010_lead_unprinted_custom_fragrance.sql`: baskısız Oshibori talebinde özel koku) yayını başlatmadan **önce** canlı veritabanının yedeğini alın:

```sh
npx wrangler d1 export hijyenlab-atolye --remote --output yedek-$(date +%Y%m%d-%H%M).sql
npx wrangler d1 time-travel info hijyenlab-atolye
```

- İkinci komutun verdiği zamanı not edin; geri dönüş `wrangler d1 time-travel restore` ile yapılır.
- Yedek dosyası müşteri talepleri (kişisel veri) içerir: depoya, sohbete veya ortak klasöre koymayın.
- `0009` yalnız sütun ve indeks ekler; eski talepler aynen kalır, kodları boştur. `0010` talep tablosunu yeniden kurar; kayıtlar aynen korunur. Ayrıntı: `docs/YEDEK_VE_GOC.md`.

## 7. Yayın sonrası denetim

- `https://atolye.hijyenlab.com/?lang=tr` ve `?lang=en` açılıyor mu?
- `https://atolye.hijyenlab.com/admin` adresi giriş yapmadan Cloudflare Access ekranına yönleniyor mu?
- Doğru e-postayla kod girildiğinde panel açılıyor mu? Başka bir e-postaya kod gönderilmemeli.
- Panel güvenlik betiği: `node scripts/admin-spoof-check.mjs https://atolye.hijyenlab.com`. Sahte kimlik başlıklarıyla panel ve yönetici API'lerinin kapalı kaldığını denetler.
- WordPress sayfasındaki iframe adresini yeni alan adına çevirin. `?lang=` parametresi aynı kalır.

## Saklama süreleri

KVKK metniyle uyumlu varsayılan: talep kayıtları 365 gün. Kullanım ölçümü (ziyaret adımı sayımı) uygulamadan kaldırıldı.

Değiştirmek için `HL_LEAD_RETENTION_DAYS` değişkenini kullanın. KVKK metnindeki sürelerin üstüne çıkmayın.

## Kurulum paketi

```bash
HL_DEPLOY=cloudflare HL_D1_DATABASE_ID=00000000-0000-4000-8000-000000000001 npm run build
node scripts/paket-yap.mjs <çıktı klasörü>
```

Çıkan `HijyenLab_Atolye_Kurulum` klasörü ziplenip gönderilir. Hesaba bağlı değerler pakete girmez; `kur.mjs` bunları
web yöneticisinin doldurduğu `ayarlar.json` dosyasından yazar. Kaynaklar `paket/` klasöründedir.
