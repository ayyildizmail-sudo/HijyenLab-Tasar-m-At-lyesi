# Tasarım Atölyesi'ni WordPress sitesine gömme

Bu not, siteyi yapan kişiye verilecek.

## 1. Önce: uygulamanın adresi

- Önerilen adres: `https://atolye.hijyenlab.com`
- Kurulum (ChatGPT Sites):
  1. Site ayarları → **Add domain** → `atolye.hijyenlab.com` yazılır.
  2. Sites'ın verdiği DNS kayıtları (doğrulama TXT kaydı dahil), hijyenlab.com'un DNS'inin yönetildiği yere eklenir.
  3. Birkaç dakika sonra ayarlardan durum yenilenir.
- Not: Bazı kullanıcılarda onay 48 saate kadar sürmüş. Bu yüzden bu adım sitenin bitmesini beklemeden yapılmalı.
- Ana site (hijyenlab.com) WordPress'te kalır; değişmez. Yalnız `atolye` alt adresi eklenir.

## 2. WordPress'e eklenecek kod

Sayfada atölyenin görüneceği yere **Özel HTML** (Custom HTML) bloğu eklenir ve şu kod yapıştırılır:

```html
<section id="tasarim-atolyesi" style="max-width:1200px;margin:0 auto;padding:0 12px">
  <iframe
    src="https://atolye.hijyenlab.com/"
    title="HijyenLab Tasarım Atölyesi"
    style="display:block;width:100%;height:85vh;min-height:640px;border:0;border-radius:12px;background:#f6f8fb"
    allow="clipboard-write"
    referrerpolicy="strict-origin-when-cross-origin"
    loading="lazy"></iframe>
  <p style="text-align:center;margin:8px 0 0;font-size:14px">
    <a href="https://atolye.hijyenlab.com/" target="_blank" rel="noopener">Atölyeyi tam ekranda aç</a>
  </p>
</section>
```

- `id="tasarim-atolyesi"` kalmalı: tam ekrandan "HijyenLab'a dön" bağlantısı bu bölüme geri getirir.
- `sandbox` özelliği **eklenmemeli**: dosya yükleme, indirme ve WhatsApp bağlantıları çalışmaz.
- Menüye "Tasarım Atölyesi" bağlantısı eklenecekse adresi `/#tasarim-atolyesi` olur.

## 3. Bilinmesi gerekenler

- Uygulama güvenlik için **yalnız** `https://hijyenlab.com` ve `https://www.hijyenlab.com` içinde açılır.
  - Site deneme adresinde (ör. `hijyenlab.wpengine.com`, `staging.hijyenlab.com`) kuruluyorsa çerçeve boş görünür. Bu bir hata değildir. O adres bize bildirilirse geçici olarak eklenir.
- Önbellek / güvenlik eklentileri (WP Rocket, Wordfence vb.) iframe'i engellememeli; "lazy load iframe" ayarı açıksa sorun çıkarmaz.
- KVKK: Uygulamanın kendi aydınlatma metni var (atölyenin alt kısmında bağlantı). Sitenin genel KVKK/çerez metnine "Tasarım Atölyesi" için bu sayfaya bağlantı eklenebilir: `https://atolye.hijyenlab.com/kvkk.html`

## 4. Yayın günü kontrol listesi

1. Veritabanı yedeği (`docs/YEDEK_VE_GOC.md`).
2. Göçler 0004 → 0005.
3. `yayin/hazirlik` dalı yayına alınır (DENEME yazısı kalkar).
4. `node scripts/admin-spoof-check.mjs https://atolye.hijyenlab.com` → GEÇTİ olmalı.
5. WordPress sayfasında telefon ve bilgisayardan: logo yükle → teklif → WhatsApp → talep formu.
