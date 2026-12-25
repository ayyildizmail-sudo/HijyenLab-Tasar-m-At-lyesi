# Canlıya çıkış kontrol listesi

İki bölüm var: **A) Web yöneticisi** (kurulum ve yayın), **B) Site sahibi** (telefonda gerçek deneme).
Her kutuyu sırayla işaretleyin. Bir madde tutmazsa yayına devam etmeyin, "D) Geri dönüş" bölümüne bakın.
Ayrıntılı adımlar `docs/CLOUDFLARE_KURULUM.md` içindedir; parantezdeki numaralar o belgenin bölümleridir.

---

## A) Web yöneticisi

### A1. Yayından önce (bir kez)

> Hazır kurulum paketi kullanılıyorsa D1, API anahtarı ve GitHub satırları atlanır (`paket/BENI_OKU.txt`).

- [ ] `hijyenlab.com` Cloudflare'de; mevcut DNS kayıtları (web, MX, SPF, DKIM) eksiksiz aktarıldı, WordPress kayıtları değişmedi. (§1)
- [ ] D1 veritabanı `hijyenlab-atolye` açıldı, Database ID not edildi. (§2)
- [ ] API anahtarı yalnız gerekli izinlerle oluşturuldu. (§3)
- [ ] Cloudflare Access uygulaması kuruldu: `/admin`, `/api/admin`, `/api/logo-source-search` (ve altları `/*`) korunuyor; izin yalnız sahibin e-postasına. (§4)
- [ ] WAF hız sınırı kuralı `atolye-talep-siniri` açıldı (URI Path = `/api/leads`). Security → Events ekranında görünüyor. (§4a)
- [ ] GitHub Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. (§5)
- [ ] GitHub Variables: `HL_D1_DATABASE_ID`, `HL_ACCESS_TEAM_DOMAIN`, `HL_ACCESS_AUD`, `HL_ADMIN_USER_IDS` (JSON dizi, küçük harf), `HL_DOMAIN`. (§5)
- [ ] `production` ortamında "Required reviewers" = site sahibi. (§5)
- [ ] (İsteğe bağlı) Bildirim: Email Routing **yalnız** `bildirim.hijyenlab.com` alt alanında; ana alanın MX kayıtları değişmedi. `HL_NOTIFY_TO`, `HL_NOTIFY_FROM` girildi. (§5a)

### A2. Yayın günü

- [ ] Yayınlanacak dal site sahibi tarafından onaylandı (`yayin/hazirlik`).
- [ ] Actions → **Cloudflare yayını** → Run workflow → onay kutusuna `YAYINLA`. (§6)
- [ ] Yayın günlüğünde "Veritabanı göçleri (uzak D1, önce zorunlu yedek)" adımı yeşil ve şu satır var: **"Yedek (geri dönüş noktası) alındı: …"**. Bu satırdaki bookmark değerini güvenli bir yere not edin.
  - Yedek alınamazsa betik göçü uygulamaz ve yayın durur. Bu bir korumadır; zorlamayın, `docs/YEDEK_VE_GOC.md`'ye bakın.
- [ ] Bekleyen göç varsa (`0010_lead_unprinted_custom_fragrance` dahil) uygulandı; yoksa günlükte "bekleyen göç yok" görünür.
- [ ] (Önerilir) Yayından önce ayrıca elle dışa aktarma: `node scripts/d1-guvenli-goc.mjs hijyenlab-atolye --config wrangler.migrations.json --export yedek.sql`. Dosya kişisel veri içerir: depoya, sohbete, ortak klasöre koymayın.

### A3. Yayından hemen sonra (15 dakika)

- [ ] `https://atolye.hijyenlab.com/?lang=tr` ve `?lang=en` açılıyor.
- [ ] `https://atolye.hijyenlab.com/yd/` (yabancı sürüm) açılıyor; sayfada TL, $, KDV veya fiyat yok.
- [ ] `https://atolye.hijyenlab.com/?lang=tr` Türkiye'den fiyatlı, yurt dışından (ör. VPN ile Almanya) fiyatsız teklif formuyla açılıyor (`server/market-page.mjs`).
- [ ] **Güvenlik başlıkları ve önbellek** (bilgisayarda komut satırı):
  - [ ] `curl -sI https://atolye.hijyenlab.com/` ve `curl -sI https://atolye.hijyenlab.com/yd/` → ikisinde de `content-security-policy` (içinde `frame-ancestors`), `strict-transport-security`, `referrer-policy` ve `x-content-type-options: nosniff` var.
  - [ ] `curl -sI "https://atolye.hijyenlab.com/hl-hemen.js?v=deneme"` → `cache-control: public, max-age=31536000, immutable`.
  - [ ] `curl -sI https://atolye.hijyenlab.com/`, `…/photo-ink-worker.js` ve `…/photo-ink-separation.js` → `immutable` **yazmıyor**.
- [ ] **Panel güvenliği:**
  - [ ] Gizli pencerede `/admin` → giriş yapmadan Access ekranına yönleniyor, panel görünmüyor.
  - [ ] Başka bir e-posta yazınca kod **gelmiyor**.
  - [ ] Sahibin e-postasıyla kod girince panel açılıyor.
  - [ ] `node scripts/admin-spoof-check.mjs https://atolye.hijyenlab.com` → **GEÇTİ**. (Sahte kimlik başlıklarıyla panel ve yönetici API'leri kapalı kalmalı.)
- [ ] **Deneme talebi:** sitede bir ön teklif alıp formu "TEST – silinecek" adıyla gönderin.
  - [ ] Panelde talep görünüyor, üzerinde **"Kod:"** rozeti var.
  - [ ] Paneldeki aramaya teklif kodu yazınca o talep bulunuyor.
  - [ ] Bildirim açıksa e-posta geldi; e-postada ad/telefon/e-posta yok, "Teklif kodu:" satırı var.
  - [ ] Deneme talebinin durumunu **Kapatıldı** yapın (panelde silme yoktur; kayıt 365 gün sonra kendiliğinden silinir).
- [ ] **Canlı izleme:** Workers & Pages → `hijyenlab-atolye` → Settings → Triggers → Cron Triggers altında `7 15 * * *` var. (§5b)
- [ ] Ertesi gün Logs / Cron Events ekranında 15:07 UTC (Türkiye 18:07) çalışması görünüyor.
- [ ] İlk yayından sonra API anahtarından **Zone · DNS · Edit** izni kaldırıldı. (§3)
- [ ] WordPress sayfasındaki iframe adresi `https://atolye.hijyenlab.com/?lang=…` olarak güncellendi. (`docs/WORDPRESS_GOMME.md`)

---

## B) Site sahibi (gerçek telefonla)

Bir **iPhone** ve bir **Android** telefonda, WordPress sayfasının içinden (iframe) deneyin. Kendi bilgisayarınızda da bir kez bakın.

### B1. Türkçe sayfa

- [ ] Sayfa açılıyor, kaydırma ve düğmeler takılmıyor; alt çubuk ekranı kapatmıyor.
- [ ] **Telefon galerisinden fotoğraf** yükleyin (tabela, kartvizit fotoğrafı).
  - [ ] "Hazırlanıyor" yazısı birkaç saniyede bitiyor, sayfa donmuyor.
  - [ ] Logo pakette doğru yerde, kesik değil. Kesikse uyarı çıkıyor.
- [ ] **Net bir logo dosyası** (PNG veya JPEG) yükleyin; paket görselleri düzgün.
- [ ] Siyah-beyaz bir logoda "1 renk" seçiliyor ve fiyat hemen geliyor.
- [ ] **25×30** ve **7×12** ürünlerinde görsel ve fiyat doğru.
- [ ] Teklifte 15 gün geçerlilik ve teslim tarihi yazıyor.
- [ ] **WhatsApp ile paylaş** → WhatsApp açılıyor, mesajda ürün, adet, fiyat ve teklif kodu var.
- [ ] **Talep formu** gönderiliyor; "teşekkürler" ekranı geliyor. (Bilgisayardan panelde görünüyor mu bakın.)
- [ ] **Ücretsiz numune** formu açılıyor ve gönderiliyor. Sitedeki "numune" bağlantısı formu doğrudan açıyor.
- [ ] **BM41 ısıtıcı**: fiyat USD ve altında "TL karşılığı sipariş günü TCMB döviz satış kuruyla hesaplanır" notu var.

### B2. Diğer diller

- [ ] Dil seçiminden en az **İngilizce, Almanca, Arapça** açın (Arapça sağdan sola görünmeli).
- [ ] Yabancı dillerde **hiçbir yerde fiyat yok**; teklif yerine koli/palet talebi var.
- [ ] Yabancı dilde talep formu gönderiliyor (ülke, e-posta, koli adedi).
- [ ] 11 dilin hepsinde menü ve düğme yazıları o dilde (kısa bir göz gezdirme yeter).

### B3. Sorun görürseniz

- Ekran görüntüsü alın, hangi telefon, hangi dil, hangi ürün olduğunu yazın ve web yöneticisine iletin.
- Site çalışmıyorsa müşteriler WhatsApp'tan yine ulaşabilir; panikle bir şey silmeyin.

---

## C) İlk hafta

- [ ] Her gün panelde talepler görünüyor.
- [ ] "Atölye izleme" e-postası geldiyse içeriğe bakın: "hiç talep yok" sakin günlerde normal olabilir; "Veritabanına ulaşılamadı" veya "Teklif talebi kaydedilemedi" gelirse hemen web yöneticisine iletin.
- [ ] Security → Events'te hız sınırı kuralının engellediği istekleri kontrol edin (çok fazlaysa haber verin).

---

## D) Geri dönüş (sorun çıkarsa)

1. **Yalnız kod sorunluysa:** Cloudflare → Workers & Pages → `hijyenlab-atolye` → Deployments → önceki sürüm → **Rollback**. Veritabanına dokunulmaz.
2. **Veritabanı da geri alınacaksa:**
   - Önce o anki hâli dışa aktarın: `npx wrangler d1 export hijyenlab-atolye --remote --output simdiki.sql` (kişisel veri; güvenli saklayın).
   - `npx wrangler d1 time-travel restore hijyenlab-atolye --bookmark <A2'de not edilen bookmark> --config wrangler.migrations.json`
   - Ardından kodu da önceki sürüme Rollback yapın (yeni kod yeni sütunları bekler).
   - Geri dönüş, o noktadan sonra gelen talepleri siler; dışa aktarılan dosyadan elle bakılabilir.
3. Panelde eski taleplerin göründüğünü ve yeni bir deneme talebinin kaydolduğunu kontrol edin.
4. Ayrıntı: `docs/YEDEK_VE_GOC.md` → "Geri dönüş".
