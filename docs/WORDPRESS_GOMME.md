# Tasarım Atölyesi'ni WordPress sitesine gömme

Bu not, siteyi yapan kişiye verilir. Site oturumunun site paketindeki kurulumuna göre yazıldı (19.12.2026);
canlı WordPress'teki kurulum webmaster tarafından ayrıca doğrulanmalıdır.

## 1. Uygulamanın adresi

- Atölye Cloudflare'de çalışır (Worker). Hedef adres: `https://atolye.hijyenlab.com`.
- hijyenlab.com'un DNS'i hostingde (cPanel) duruyor; e-posta kayıtları (MX, SPF, DKIM) orada kalmalı.
  Atölye adresinin nasıl bağlanacağı (ör. Cloudflare for SaaS ile yalnız CNAME + doğrulama TXT kaydı, ya da geçici
  `workers.dev` adresi) webmaster ile birlikte kararlaştırılır. DNS'in tamamı Cloudflare'e taşınmaz.
- Ana site (hijyenlab.com) WordPress'te kalır; değişmez.

## 2. Adresler (dil başına)

| Sayfa | iframe adresi |
|---|---|
| Türkçe ana sayfa `/` | `https://atolye.hijyenlab.com/?lang=tr` |
| Yabancı dil ana sayfaları `/en/`, `/de/`, `/fr/`, `/es/`, `/ru/`, `/ro/`, `/ar/`, `/el/`, `/bg/`, `/it/` | `https://atolye.hijyenlab.com/yd/?lang=<dil>` |

`/yd/` yurt dışı sürümüdür: TL fiyat göstermez, "teklif iste" akışıyla çalışır. Ayrı bir WordPress sayfası yoktur;
her dilin kendi ana sayfasındaki atölye bölümüne gömülür.

## 3. WordPress'e eklenen kod (Elementor HTML bileşeni, dil başına tek dosya)

Bölüm her dilde aynı yapıdadır; iframe tıklanınca yüklenir (`data-src`, başta `hidden`):

```html
<section class="hl-at" id="tasarim-atolyesi"><!-- id dile göre değişir, aşağıya bakın -->
  <div class="hl-uygulama" id="hl-atolye-uygulama">
    <iframe class="hl-cerceve"
      data-src="https://atolye.hijyenlab.com/?lang=tr"
      title="HijyenLab Tasarım Atölyesi"
      allow="web-share; clipboard-write"
      referrerpolicy="strict-origin-when-cross-origin"
      hidden></iframe>
  </div>
</section>
```

- `allow="web-share; clipboard-write"`: teklif görselini paylaşma ve bağlantı kopyalama için gerekir.
- `sandbox` özelliği **eklenmemeli**: dosya yükleme, indirme ve WhatsApp bağlantıları çalışmaz.
- Bölüm `id`'si dile göre değişir: tr `tasarim-atolyesi`, en `design-studio`, de `designstudio`, fr/it/ro `atelier-design`,
  es `taller-diseno`, ru `dizain-studiya`, bg `dizain-studio`, el `ergastirio-schediasmou`, ar `warshat-tasmim`.
- Menüdeki ve sayfa içindeki "Fiyat alın" bağlantıları her dilde aynı çapaya gider: `/#hl-atolye-uygulama`
  (yabancı dilde `/<dil>/#hl-atolye-uygulama`). Bu çapa (`hl-atolye-uygulama`) değiştirilmemeli.

### Telefonda tam ekran (yayından önce)

- Telefonda (760 px ve altı) atölye **aynı sayfada, ekranı kaplayan pencerede** açılır. Müşteri siteden ayrılmaz; atölye
  adresine yönlendirme yapılmaz.
- Pencereyi "Atölyeyi aç" kutusu ve `#hl-atolye-uygulama` çapasına giden bağlantılar açar.
- Üstte ana siteye ait 48 px'lik mavi şerit durur; içindeki "Sayfaya devam et ✕" düğmesi pencereyi kapatır. Telefonun geri
  tuşu da kapatır. Atölye şeridin altında kalan alanın tamamını kullanır (`100dvh − 48 px − üst güvenli alan`).
- Kapatınca iframe yalnız gizlenir, `src` **değiştirilmez**; yeniden açılınca tasarım kaldığı yerden devam eder.
- Pencere açıkken arkadaki sayfa kaymaz; çerez bandı ve sayfanın diğer düğmeleri atölyeyi örtmez.
- Atölye çerçevenin içindeyken kendi "← HijyenLab'a dön" şeridini göstermez; üstte yalnız sitenin şeridi görünür.
- 761 px ve üstünde (tablet, bilgisayar) çerçeve sayfanın içinde kalır.
- Kod site paketindedir: ana sayfanın "TELEFONDA TAM EKRAN ATÖLYE" bölümü (betik ve CSS). Her dilin ana sayfasında aynıdır.

## 4. Yükseklik

- CSS ile sabittir: `.hl-at .hl-cerceve{height:100vh;min-height:640px}`; 560 px altı ekranda `height:85vh;min-height:520px`.
- Atölye kendi içerik yüksekliğini `postMessage` ile bildirir
  (`{type:'hl_atolye', event:'hl_atolye_yukseklik', params:{yukseklik:N}}`). Site çerçeveyi yalnız **küçültür**
  (`min(N, CSS yüksekliği)`, en az 320 px); büyütmez. Çerçeveyi içerik boyuna uzatmak önerilmez: atölyenin açılır
  pencereleri çerçevenin ortasında açılır ve telefonda ekranın dışına düşebilir.
- Telefondaki tam ekran pencerede yükseklik yukarıdaki bölüme göre belirlenir; `hl_atolye_yukseklik` mesajı orada etkisizdir.
- Mesajlar yalnız `e.source === iframe.contentWindow` ve `e.origin === 'https://atolye.hijyenlab.com'` ise kabul edilir.
  Dinlenen olaylar: `hl_atolye_hazir`, `hl_atolye_yukseklik`, `hl_atolye_tasarim`, `hl_atolye_logo`, `hl_atolye_teklif`,
  `hl_atolye_urun_hazir`, `hl_atolye_urun_alindi`. Analitik (GA4) olayları yalnız atölye siteye gömülüyken gelir;
  atölye kendisi analitik yüklemez.

## 5. Bilinmesi gerekenler

- Atölye güvenlik için **yalnız** `https://hijyenlab.com` ve `https://www.hijyenlab.com` içinde açılır.
  Deneme adresinde (ör. `staging.hijyenlab.com`) çerçeve boş görünür; bu bir hata değildir. O adres bize bildirilirse
  geçici olarak eklenir.
- Atölye doğrudan (tam ekran) açılınca üstte "← HijyenLab'a dön" şeridi çıkar; seçili dilin ana sayfasına
  (`https://www.hijyenlab.com/` veya `/<dil>/`) götürür. Site `?geri=<HijyenLab sayfa adresi>` verirse o sayfaya döner.
- Önbellek / güvenlik eklentileri (WP Rocket, Wordfence vb.) iframe'i engellememeli.
- KVKK: atölyenin kendi aydınlatma metni var: `https://atolye.hijyenlab.com/kvkk.html`. Sitenin genel KVKK/çerez
  metninden bu sayfaya bağlantı verilebilir.

## 6. Yayın günü kontrol listesi

Güncel ve tam liste: `docs/CANLI_KONTROL_LISTESI.md` (web yöneticisi + site sahibi + geri dönüş).
