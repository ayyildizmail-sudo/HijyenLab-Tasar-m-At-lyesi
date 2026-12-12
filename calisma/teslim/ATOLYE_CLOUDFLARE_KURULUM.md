# Tasarım Atölyesi – kendi Cloudflare hesabına kurulum

Bu belge web yöneticisi içindir. Uygulama şirketin kendi Cloudflare hesabında, Workers + D1 ile çalışır.
Panel (`/admin`) yalnız ürün sahibine açıktır. Giriş, Cloudflare Access ile e-postaya gelen tek kullanımlık kodla yapılır.
Uygulama hiçbir yapay zekâ servisini çağırmaz. Görseller müşterinin tarayıcısında işlenir, sunucuya gönderilmez.

## 1. Hesap ve alan adı

1. Cloudflare hesabı açın ya da mevcut hesabı kullanın. Ücretsiz plan yeterlidir.
2. `hijyenlab.com` alanını Cloudflare'e ekleyin (Websites → Add a site).
   - Alan adının DNS'i başka yerdeyse Cloudflare iki ad sunucusu verir. Bunları alan adı firmasında tanımlayın.
   - Geçişten önce cPanel → DNS bölgesindeki bütün kayıtların ekran görüntüsünü alın ve dışarıdan `info@hijyenlab.com` adresine bir deneme e-postası atın.
   - Mevcut tüm DNS kayıtlarının (web sitesi, e-posta/MX, SPF, DKIM) Cloudflare'e doğru aktarıldığını tek tek karşılaştırın.
   - WordPress sitesinin kayıtlarını değiştirmeyin.
   - **Gri bulut (DNS only):** `hijyenlab.com`, `www`, `mail`, `ftp`, `cpanel`, `webmail`, `autodiscover`, MX ve bütün e-posta kayıtları proxy KAPALI kalır. Yalnız atölye Cloudflare üzerinden çalışır.
     - Sebep: proxy açılırsa e-posta durabilir. Ayrıca sitenin form kodu ziyaretçi IP'sini Cloudflare'in `CF-Connecting-IP` başlığından okumuyor; proxy açılırsa herkes aynı IP gibi görünür ve form sınırı yanlış kişilere takılır. Bu kod güncellenene kadar WordPress kayıtları gri bulut kalır.
   - SSL/TLS modu: **Full (strict)** ("Flexible" sonsuz yönlendirme döngüsü yapar).
   - Scrape Shield → **Email Address Obfuscation: kapalı**. Speed → **Rocket Loader: kapalı**.
   - Önerilir: DMARC kaydı `_dmarc` TXT `v=DMARC1; p=none`.
   - Ad sunucusu değiştikten sonra dışarıdan `info@hijyenlab.com` adresine yeniden deneme e-postası atın; gelmeli.
   - Bu geçiş geri alınmaz (ad sunucusunu geri çevirmek yine 1–2 gün sürer). Siteden en az 2 gün önce başlayın.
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

Önce atölye ekibine teyit ettirin:

- Yayın dalı `yayin/hazirlik`, son sürüm `75eda0d2` ya da daha yeni; bu daldaki son test çalıştırması yeşil.
- "Cloudflare yayını" iş akışı (`deploy.yml`) deponun **varsayılan dalında** da var. GitHub, elle başlatılan iş akışlarını yalnız varsayılan daldan gösterir; yoksa Actions listesinde düğme görünmez.

1. Actions → **Cloudflare yayını** → Run workflow yolunu izleyin.
2. Dal olarak `yayin/hazirlik` dalını seçin.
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
- Ölçüm olayları yalnız `https://atolye.hijyenlab.com` kaynağından kabul edilir; geçici bir workers.dev adresiyle GA4'e olay düşmez.
- İsteğe bağlı: atölye sayfalarının aramada ayrıca çıkmaması istenirse yanıt başlığına `X-Robots-Tag: noindex` eklenebilir (atölye ekibinin kararı).
- WordPress sayfalarındaki iframe adresleri pakette hazırdır: Türkçe `https://atolye.hijyenlab.com/?lang=tr`, yabancı diller `https://atolye.hijyenlab.com/yd/?lang=<dil>`. Alan adı farklı olursa yalnız alan adını değiştirin; `/yd/` ve `?lang=` aynı kalır.

## Saklama süreleri

Varsayılanlar:

- talep kayıtları 365 gün;
- kullanım ölçümü kapalı (açılırsa 30 gün; en fazla 90).

Değiştirmek için `HL_LEAD_RETENTION_DAYS` ve `HL_ANALYTICS_RETENTION_DAYS` değişkenlerini kullanın. Değiştirmeden önce şirkete sorun.

## Yayın sonrası izleme

- 5 dakikada bir kesintisiz çalışma denetimi: `https://atolye.hijyenlab.com/?lang=tr` ve `https://atolye.hijyenlab.com/yd/?lang=en` (WEBMASTER_TALIMATI 4.1).
- Cloudflare → Workers → Metrikler: hata oranı.
- D1 yedeği haftalık: atölye deposundaki `docs/YEDEK_VE_GOC.md`.
