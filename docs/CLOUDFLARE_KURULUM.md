# Tasarım Atölyesi – kendi Cloudflare hesabına kurulum

Bu belge web yöneticisi içindir. Uygulama şirketin kendi Cloudflare hesabında, Workers + D1 ile çalışır.
Panel (`/admin`) yalnız ürün sahibine açıktır. Giriş, Cloudflare Access ile e-postaya gelen tek kullanımlık kodla yapılır.
Uygulama hiçbir yapay zekâ servisini çağırmaz. Görseller müşterinin tarayıcısında işlenir, sunucuya gönderilmez.

## 1. Hesap ve alan adı

1. Cloudflare hesabı açın ya da mevcut hesabı kullanın. Ücretsiz plan yeterlidir.
2. `hijyenlab.com` alanını Cloudflare'e ekleyin (Websites → Add a site).
   - Alan adının DNS'i başka yerdeyse Cloudflare iki ad sunucusu verir. Bunları alan adı firmasında tanımlayın.
   - Önce mevcut tüm DNS kayıtlarının (web sitesi, e-posta/MX, SPF, DKIM) Cloudflare'e doğru aktarıldığını kontrol edin.
   - WordPress sitesinin kayıtlarını değiştirmeyin.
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
     - `atolye.hijyenlab.com/admin`
     - `atolye.hijyenlab.com/api/admin`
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
3. Eşleşme: **Request Method** equals `POST` **ve** **URI Path** is in `/api/leads`, `/api/fragrance-preferences`, `/api/analytics`. (Alan adını kısıtlamak için ayrıca Hostname equals `atolye.hijyenlab.com`.)
4. Sayım: **IP** başına. Ücretsiz planda 10 saniyede 2 istek; ücretli planda 10 dakikada 10 istek önerilir.
5. Eylem: **Block**; süre: planın izin verdiği en uzun süre.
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

## 6. Yayın

1. Actions → **Cloudflare yayını** → Run workflow yolunu izleyin.
2. Dal olarak onaylanmış yayın dalını seçin.
3. Onay kutusuna `YAYINLA` yazın.

İş akışı şunları yapar:

1. Testleri çalıştırır.
2. Uygulamayı derler.
3. Veritabanı göçlerini uygular.
4. Worker'ı yayına alır.

Gönderimle kendiliğinden yayın olmaz.

### Yeni göç varsa önce yedek (ör. `0009_lead_quote_code`)

İş akışı göçü yayından hemen önce `scripts/d1-guvenli-goc.mjs` ile uygular: önce Time Travel geri dönüş noktası alır, alamazsa göçü uygulamaz ve yayını durdurur (ayrıntı: `docs/YEDEK_VE_GOC.md`). Göçü kendisi geri almaz. `drizzle/` altında yeni bir `.sql` dosyası geldiyse (en son `0009_lead_quote_code.sql`: talebe teklif kodu ve ön teklif tutarı sütunları ile kod indeksi) yayını başlatmadan **önce** canlı veritabanının yedeğini alın:

```sh
npx wrangler d1 export hijyenlab-atolye --remote --output yedek-$(date +%Y%m%d-%H%M).sql
npx wrangler d1 time-travel info hijyenlab-atolye
```

- İkinci komutun verdiği zamanı not edin; geri dönüş `wrangler d1 time-travel restore` ile yapılır.
- Yedek dosyası müşteri talepleri (kişisel veri) içerir: depoya, sohbete veya ortak klasöre koymayın.
- `0009` yalnız sütun ve indeks ekler; eski talepler aynen kalır, kodları boştur. Ayrıntı: `docs/YEDEK_VE_GOC.md`.

## 7. Yayın sonrası denetim

- `https://atolye.hijyenlab.com/?lang=tr` ve `?lang=en` açılıyor mu?
- `https://atolye.hijyenlab.com/admin` adresi giriş yapmadan Cloudflare Access ekranına yönleniyor mu?
- Doğru e-postayla kod girildiğinde panel açılıyor mu? Başka bir e-postaya kod gönderilmemeli.
- Panel güvenlik betiği: `node scripts/admin-spoof-check.mjs https://atolye.hijyenlab.com`. Sahte kimlik başlıklarıyla panel ve yönetici API'lerinin kapalı kaldığını denetler.
- WordPress sayfasındaki iframe adresini yeni alan adına çevirin. `?lang=` parametresi aynı kalır.

## Saklama süreleri

KVKK metniyle uyumlu varsayılanlar:

- talep kayıtları 365 gün;
- kullanım ölçümü kapalı (açılırsa 30 gün; en fazla 90).

Değiştirmek için `HL_LEAD_RETENTION_DAYS` ve `HL_ANALYTICS_RETENTION_DAYS` değişkenlerini kullanın. KVKK metnindeki sürelerin üstüne çıkmayın.
