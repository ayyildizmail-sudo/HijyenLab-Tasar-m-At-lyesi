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

## 7. Yayın sonrası denetim

- `https://atolye.hijyenlab.com/?lang=tr` açılıyor mu, fiyatlar görünüyor mu?
- `https://atolye.hijyenlab.com/yd/?lang=en` açılıyor mu? Bu sürümde hiçbir yerde TL fiyatı görünmemeli; `/yd/?lang=tr` yazılınca İngilizce açılmalı.
- `https://atolye.hijyenlab.com/admin` adresi giriş yapmadan Cloudflare Access ekranına yönleniyor mu?
- Doğru e-postayla kod girildiğinde panel açılıyor mu? Başka bir e-postaya kod gönderilmemeli.
- Panel güvenlik betiği: `node scripts/admin-spoof-check.mjs https://atolye.hijyenlab.com`. Sahte kimlik başlıklarıyla panel ve yönetici API'lerinin kapalı kaldığını denetler.
- WordPress sayfalarındaki iframe adresleri pakette hazırdır: Türkçe `https://atolye.hijyenlab.com/?lang=tr`, yabancı diller `https://atolye.hijyenlab.com/yd/?lang=<dil>`. Alan adı farklı olursa yalnız alan adını değiştirin; `/yd/` ve `?lang=` aynı kalır.

## Saklama süreleri

KVKK metniyle uyumlu varsayılanlar:

- talep kayıtları 365 gün;
- kullanım ölçümü kapalı (açılırsa 30 gün; en fazla 90).

Değiştirmek için `HL_LEAD_RETENTION_DAYS` ve `HL_ANALYTICS_RETENTION_DAYS` değişkenlerini kullanın. KVKK metnindeki sürelerin üstüne çıkmayın.
