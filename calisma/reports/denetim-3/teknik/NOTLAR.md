# Denetim-3 · teknik/metin grubu (10.12.2026)

Kanca: `calisma/araclar/uzman_d3_teknik.py`. Kopyada denendi (`$S/d3-tek/`): ilk çalıştırmada 360 dosya değişti, ikinci çalıştırmada 0 (tekrar çalıştırmak güvenli).

## 1. Çerez
- Başlık kodunda "consent default" satırı, Google etiketinden (gtag/GTM) önce geliyor; etiket yalnız analiz izni verilince yükleniyor. Bu kısma dokunulmadı.
- Analiz izni yoksa ya da geri alınırsa `_ga`, `_ga_*`, `_gid`, `_gcl_*` silinir. Silme `hijyenlab.com`, `.hijyenlab.com` ve sitenin kendi alan adı için, `path=/` ile yapılır. Uygulandığı yerler:
  - başlık kodu: sayfa açılışında önceki "red" seçimi ve şeritteki "Reddet";
  - eski çerez-head bloğu;
  - 11 ana sayfa ve bölüm dosyalarındaki `uygula(v)`;
  - önizleme.

## 2. Form
- Sunucu kodu (`hijyenlab-form-eposta.php`):
  - Tuzak alan doluysa robota "tamam" denir; e-posta gitmez.
  - Doldurma süresi yoksa ya da 3 sn'den kısaysa aynı şekilde "tamam" denir, e-posta gitmez. Nonce yok.
  - Gönderim sınırı: IP başına 10 dakikada 5.
  - Anahtar HMAC-SHA256 ile alınır (`wp_salt`), düz IP saklanmaz.
- Eklenti PHP'sinde değişiklik gerekmedi: eklenti bu dosyayı olduğu gibi yüklüyor.
- Sayfa tarafı: tuzak alanı (`hl-web`) ve `sure` 11 ana sayfada zaten gönderiliyordu.
  - Yeni: açılır pencere engellenirse WhatsApp aynı sekmede açılır.
  - Form düğmesinin altına bilgi satırı eklenmedi.

## 3. Yazı tipi
- Dosyalar:
  - `teslim/gorseller/blinker-{400,600,700}-{latin,latin-ext}.woff2` (6 dosya, toplam 95 KB);
  - `teslim/gorseller/blinker-OFL.txt` (lisans);
  - kaynakları `calisma/yazi-tipi/` altında.
- Başlık kodunun en üstüne `@font-face` eklendi (`font-display:swap`, adres `/wp-content/uploads/hijyenlab-site/`).
- Paketleme: değişiklik gerekmiyor. `eklenti_paketle.py` `teslim/gorseller/*` içindeki her dosyayı zaten `hijyenlab-site` klasörüne koyuyor; `onizleme_uret.py` de aynı dosyaları `site-gorsel/` klasörüne kopyalıyor.
- Önizleme:
  - Google Fonts Blinker bağlantısı kaldırıldı (340 sayfada).
  - RU, EL ve BG'deki fazla Commissioner `<link>` satırı kaldırıldı; artık tek yükleme var (preload + noscript yedeği).
  - Teslim dosyalarında Commissioner zaten tek kez yükleniyordu.
- Noto Kufi'ye dokunulmadı.

## 4. Teslim süresi
- **TR: "25 gün" artık her yerde üretim + teslim anlamında.** Değişiklikler (dosya: eski → yeni):
  - `hijyenlab-ana-sayfa-tr.html` ve `hijyenlab-atolye-bolumu.html`: "Üretim süresi: tasarım onayından sonra…" → "Üretim ve teslim: tasarım onayından sonra…"
  - `blog/06`: "Onaydan yaklaşık 25 gün sonra ürünleriniz yolda;" → "Onaydan sonra yaklaşık 25 gün içinde ürünleriniz elinizde;"
  - `blog/08`: "Logolu siparişte üretim, tasarım onayından…" → "Logolu siparişte üretim ve teslim, tasarım onayından…"
  - `blog/10`: "üretimin tasarım onayından … sürdüğünü" → "üretim ve teslimin tasarım onayından … sürdüğünü"
  - `blog/17` (tablo): "Üretim süresi" → "Üretim ve teslim"
  - `blog/19` (tablo): "Üretim" → "Üretim ve teslim"
  - `blog/19` (SSS ve şema, 2 yer): "Üretim tasarım onayından sonra yaklaşık 25 gün sürer." → "Üretim ve teslim, tasarım onayından sonra yaklaşık 25 gün sürer."
- **Yurt dışı (10 dil): değiştirilmedi, çünkü metin zaten tek anlamlı.** Her yerde "yaklaşık 25 gün üretim + uluslararası nakliye süresi" yazıyor; "25 gün sonra yola çıkar" ifadesi de buna uyuyor. Uluslararası nakliyeyi müşteri ödüyor, yani bu bilinçli bir pazar farkı.

## 6. Mendil sayfası görseli: 3 aday
Ekran görüntüleri: `mendil-aday-{kongre,otel-lobi,restoran}-{telefon,masaustu}.png`.

| Aday | Kaynak (sitede var) | Artı | Eksi |
|---|---|---|---|
| kongre | `resmi-kurum-logolu-islak-havlu-1200.webp` | Etkinlik/kongre, 1200 px net | Ana sayfa sliderında da var; salondaki AB bayrakları ve amblemi tanınabilir |
| otel-lobi | `oshibori-otel.webp` | Kahve masalı lobi, sıcak ışık | 640 px: 800/1200 büyütme olur, bulanık; küçük bir "EXIT" yazısı var; ana sayfada oshibori kartında kullanılıyor |
| restoran | `blog/restoranda-islak-havlu-servisi.webp` | Alt başlıkla ("Restoran, paket servis ve promosyon için") en uyumlu aday | 900 px: 1200 sürümü büyütme olur; oshibori-restoran ile aynı sahne |

Hazır komut (çalıştırılmadı; `<aday>` ve `<kaynak>` seçime göre doldurulur, `calisma/` içinden):
```
python3 -c "
from PIL import Image; k='<kaynak>'; im=Image.open(k).convert('RGB'); w,h=im.size; th=int(w*9/16)
im=im.crop((0,(h-th)//2,w,(h-th)//2+th)) if th<h else im.crop(((w-int(h*16/9))//2,0,(w-int(h*16/9))//2+int(h*16/9),h))
[im.resize((W,W*9//16),Image.LANCZOS).save(f'teslim/gorseller/<aday>-logolu-islak-mendil-{W}.webp',quality=74) for W in (600,800,1200)]"
```
`uzman_d2_icerik.py` için değişiklik: `SAHNE['mendil'] = '<aday>-logolu-islak-mendil'`, örneğin `'kongre-logolu-islak-mendil'`. Eski `sirket-logolu-islak-mendil-*` dosyaları paketten çıkarılabilir.

## Testler (Chromium, alan adı www.hijyenlab.com olarak taklit edildi)
| Durum | Kalan çerezler |
|---|---|
| Başlık kodu, önceki seçim "red" | yalnız `hl_diger` (5 çerezden 4'ü silindi) |
| Şeritte "Reddet" | yalnız `hl_diger` |
| Şeritte "Kabul" | 5 çerezin hepsi duruyor |
| Ana sayfada "Reddet" | yalnız `hl_diger` |

- Form:
  - Pencere engellendiğinde aynı sekmede `wa.me` açıldı.
  - Pencere açılabildiğinde yeni sekmede açıldı ve sayfa adresi değişmedi.
  - Sunucuya `hp=""` ve `sure=4150` gitti.
- PHP (WordPress işlevleri taklit edilerek):

  | Gönderim | Sonuç |
  |---|---|
  | Tuzak alan dolu | 200, e-posta yok |
  | 1,2 sn | 200, e-posta yok |
  | Süre yok | 200, e-posta yok |
  | Normal, 1–5. | 200 ve e-posta |
  | Normal, 6. | 429 |

  Saklanan anahtarlarda düz IP yok. `php -l` temiz.
- Yazı tipi:
  - Blinker yerelden yüklendi (400/700); Google Fonts'a istek gitmedi.
  - Önizlemede TR ve RU sayfalarında Blinker Google isteği 0.
  - Ekran görüntüleri: `yazi-tipi-tr.png`, `yazi-tipi-ru.png`.
