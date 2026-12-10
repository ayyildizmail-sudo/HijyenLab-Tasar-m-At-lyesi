# Son genel kontrol — önizleme (10.12.2026)

Kapsam: 11 dilin ana sayfası ve 66 ürün sayfası, toplam 175 görünüm.
- Telefon 390×844: 77 görünüm
- Masaüstü 1280×800: 77 görünüm
- Tablet 820×1180: 21 görünüm (yalnız TR, EN ve AR)

Otomatik tarama: Playwright, önizleme dosyaları yerelden.
Görsel kontrol: bu klasördeki jpg'ler (ana sayfa TR/EN/DE/AR/IT, telefon ve masaüstü; TR/AR mendil ve oshibori ürün sayfaları, telefon).

Bilinen önizleme farkları rapora alınmadı: hreflang/canonical/Organization, /ana-sayfa/ ve /sayfa/ adresleri, ürün `<title>`, bayrak SVG `<title>`'ları, pv4 hl-f uyarıları.

---

## Kritik

Kritik hata bulunmadı.

---

## Önemli

### Ö1. RU, EL, BG — Commissioner yazı tipi iki farklı yoldan yükleniyor
- **Sayfa:** RU, EL ve BG ana sayfaları ve ürün sayfaları; tüm genişlikler.
- **Kanıt:**
  - Ana sayfa dosyaları (`hijyenlab-ana-sayfa-ru/el/bg.html`) Commissioner'ı doğrudan `fonts.googleapis.com/css2?family=Commissioner…` adresinden çekiyor. Taramada bu üç ana sayfa, Google Fonts'a dış istek yapan tek sayfalar.
  - Ürün sayfaları `font-family:Commissioner,…` kullanıyor ama yazı tipini hiç yüklemiyor. Önizlemede Kiril ve Yunan harfleri Helvetica/Arial ile görünüyor.
  - Blinker ise sitenin kendi sunucusundan geliyor (self-host).
- **Etki:**
  - Canlıda bu, webmaster talimatındaki OMGF / "Commissioner da yüklensin" adımına bağlı. O adım yapılmazsa ürün sayfaları ana sayfadan farklı yazı tipiyle görünür.
  - Ana sayfa da çerez onayından önce Google'a istek atar. EL ve BG AB ülkesi; bu GDPR açısından risk.
- **Öneri:** Commissioner 400/600/700 (cyrillic, greek) woff2 dosyalarını Blinker gibi `site-gorsel/` altına koyun. `@font-face` ve preload'u RU/EL/BG için kurulum eklentisine ekleyin. Ana sayfa dosyalarındaki Google bağlantısını kaldırın. Böylece webmaster adımına gerek kalmaz.

---

## Küçük

### K1. Telefonda 44 px'ten küçük dokunma hedefleri
- **Sayfa:** 77 telefon görünümünün tamamı.
- **Sayı:** Önizleme başlığına ait öğeler (☰, logo, gizli menü bağlantıları) çıkarıldıktan sonra 497 öğe, sayfa başına ortalama 6,5. Bunların 262'si 43,x px, yani sınırda.
- **En kötü 5:**
  1. Alt bilgi ve iletişim metin bağlantıları ("info@hijyenlab.com", "0542 569 98 69", "WhatsApp'tan yazın" ve 10 dildeki karşılıkları): **18 px** yükseklik.
  2. Ürün kartındaki ısıtıcı bağlantısı ("Islak havlu ısıtıcısını inceleyin →", "See the hot towel warmer →" vb.): **21 px**.
  3. Form KVKK onay kutusu (`.hl-onay input`): **24 px**. Etiket tıklanabilir olduğu için etkisi az.
  4. Dil önerisi şeridindeki "View in English" düğmesi: **36 px**.
  5. Alt bilgi menü bağlantıları ("Oshibori", "Blog", "Rulo ıslak havlu"…): **40 px**.
- **Öneri:** Alt bilgi bağlantılarına `display:inline-block; padding:12px 0` (ya da `min-height:44px`). Dil şeridi düğmesine `min-height:44px`.

### K2. "Yukarı çık" ve yüzen iletişim düğmesi geçiş anında kısa süre üst üste biniyor
- **Sayfa:** Ürün sayfaları ve ana sayfa; masaüstünde daha sık, telefon ve tablette de görülüyor.
- **Kanıt:**
  - Kaydırma sırasında ölçülen 155 çakışma kaydı (`.hl-yukari.on × .hl-serit.hl-yz-hazir`).
  - Ayrı test (ana sayfa, 1280): iki düğme de görünürken 4 ölçümde çakışma var; opaklık 0,55–1 arası. Ürün sayfasında da 1'er ölçüm.
  - Durağan hâlde çakışma yok: yukarı düğmesi y=660, iletişim düğmesi y=720.
- **Öneri:** `.hl-yukari`'nin `bottom` geçişini, iletişim düğmesinin görünme ve gizlenme süresiyle eşitleyin. Ya da iletişim düğmesi görünmeye başlamadan önce yukarı düğmesini taşıyın.

### K3. Atölyeye bağlantıyla ilk gelişte "Sayfaya devam et" çerez şeridinin altında kalıyor
- **Sayfa:** TR ve AR ana sayfa, telefon (`?urun=BM12#hl-atolye-uygulama`).
- **Kanıt:** "Sayfaya devam et ↓" / "متابعة التصفح" düğmesinin alt yarısı çerez şeridinin arkasında kalıyor. Şerit kapanınca sorun kalmıyor.
- **Öneri:** Çerez şeridi açıkken düğmeye `bottom: calc(şerit yüksekliği + 12px)` verin ya da şerit kapanana kadar düğmeyi gizleyin.

### K4. Masaüstünde hero sekme satırı iki satıra kırılıyor
- **Sayfa:** TR, DE ve AR ana sayfa, 1280 (görüntü: `ana-tr-mas-1.jpg`, `ana-de-mas-1.jpg`, `ana-ar-mas-1.jpg`).
- **Kanıt:** TR'de "Otellerde · Kafe ve restoranlarda · Resmî kurumlarda" ilk satırda, "Şirketlerde" tek başına ikinci satırda. DE'de 2+2 dağılıyor.
- **Öneri:** Aralığı (gap) azaltın, `flex-wrap` ile 2×2 düzen kullanın ya da yazı boyutunu biraz küçültün. Yalnız görünüm meselesi.

### K5. Telefonda hero çip satırı sağdan kesik
- **Sayfa:** Tüm diller, 390.
- **Kanıt:** "Ürünler · Fiyat al · Numune · Baskısız" ve "Otellerde · Kafe…" satırları yatay kaydırılıyor; son çip ekranın kenarında yarım kalıyor (`ana-tr-tel-1.jpg`, `ana-de-tel-1.jpg`).
- **Değerlendirme:** Taşma yok (`scrollWidth` = 390). Kaydırılabilir olduğu belli olsun diye bilinçli olabilir. İsterseniz sağ kenara hafif bir solma (fade) eklenebilir.

---

## Notlar

Bunlar önizlemeye özgü ya da yalnız not:
- **`#cerez-ayarlari`:** 25 görünümde hedefsiz hash olarak görünüyor. `#impressum` 8 ana sayfada var (EN, DE, FR, ES, RO, EL, BG, IT). İkisi de bilinen ve eklenti tarafında karşılanıyor.
- **Yinelenen id'ler** (`hl-atla-css`, `hl-icerik`; 11 ana sayfa, tüm genişlikler): Önizleme başlığı kendi "içeriğe atla" bağlantısını ekliyor. Teslim dosyalarında bu id'ler birer kez geçiyor. Canlıda sorun yok.
- **Konsol:** Tek hata `net::ERR_FAILED`, yalnız RU, EL ve BG ana sayfalarında. Nedeni, testte dış adreslerin (Google Fonts) engellenmesi; bkz. Ö1.
- **Dil önerisi şeridi:** TR ve AR sayfalarında "This page is also available in English" görünmesinin nedeni, test tarayıcısının dilinin İngilizce olması. Davranış doğru.
- **Atölye çerçeve yüksekliği:** Ekranla sınırlı (telefonda 717 px, masaüstünde 800 px), içerik 1.570–1.830 px ve çerçeve içinde kayıyor. Bu bilinçli tasarım; dinleyici yalnız içerik daha kısa olduğunda küçültüyor.

---

## Temiz çıkan kontroller

1. **Yatay taşma:** 175 görünümün hiçbirinde yok; `scrollWidth` hep ekran genişliğine eşit.
2. **Görseller ve 404:** Yüklenmeyen görsel 0, eksik dosya (404) 0.
3. **Konsol hatası:** Önizleme dışı kaynaklılar dışında 0.
4. **Bağlantılar:** Kırık iç bağlantı 0. Hedefsiz hash bağlantısı yalnız bilinen `#cerez-ayarlari` ve `#impressum`.
5. **Yanlış dil:**
   - TR dışı sayfalarda ı/ğ/ş içeren tek metinler şirket unvanı ("İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.") ve adres ("Talatpaşa Cad., Şişli"). Bunlar özel isim ve doğru.
   - Almancada küçük harfle "oshibori" 0.
6. **Sabit öğeler:** Durağan hâlde çakışma yok (çerez şeridi, yüzen iletişim düğmesi, yukarı çık, telefon alt şeridi). Yalnız geçiş anı için bkz. K2, ilk geliş için bkz. K3.
7. **Kesik veya taşan metin:** 0.
8. **Atölye, TR ve AR:**
   - Telefon ve masaüstünde `?urun=BM12` ile açılıyor.
   - Kart düğmesiyle BM21'e geçiş çalışıyor (`hl_atolye_urun_alindi` → `hl_atolye_urun_hazir` "tamam").
   - Uyarı penceresi çıkmıyor, taşma yok.
   - "Logonuzla fiyat alın" ve "Fiyat al" bağlantılarının 10'u da TR ve AR'de `#hl-atolye-uygulama`'ya gidiyor.
9. **Telefon ve e-posta:** +905425699869 ×84, 05425699869 ×908, wa.me/905425699869 ×900, info@hijyenlab.com ×623. Başka biçim yok.
10. **Eski ürün adları:** Sayfa metinlerinde 0. URL, JSON-LD kimlikleri ve WhatsApp hazır mesajlarında kalanlar bilinen istisna.
11. **TR asgari adetler tutarlı:**
    - Rulo 5.200 (25×25: 5.000), katlı 5.000, mendil 10.000, oshibori 3.000.
    - Özel koku 20.000 (oshibori 10.000).
    - Baskısız ürünlerde en az 1 koli.
12. **Yabancı dillerde palet rakamları tutarlı:** 14.400 / 22.500 / 36.000 / 9.000. Özel koku en az 2 palet (oshibori 1 palet); AR dahil.
13. **Teslim süresi:** "Tasarım onayından sonra yaklaşık 25 gün, tekrar siparişte yaklaşık 20 gün"; TR, EN, DE ve AR tutarlı.
14. **ISO 14001:2026:** 11 dilde aynı.
