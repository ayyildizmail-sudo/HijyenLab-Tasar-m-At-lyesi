GÖREV: Tasarım Atölyesi'ni 11 dile çıkar (tr, en, de, fr, es, ru, ro, ar, el, bg, it) ve yabancı pazar kurallarına göre düzenle.

## Bağlam
- Repo: ayyildizmail-sudo/hijyenlab-tasar-m-at-lyesi. Atölye kodu `yayin/hazirlik` dalında (vinext/React 19, Cloudflare Workers via ChatGPT Sites, D1 + Drizzle). Kendi geliştirme dalında çalış; `yayin/hazirlik`'e kullanıcı izni olmadan push etme.
- Yayın adresi: https://atolye.hijyenlab.com/. Ana site (WordPress + WPML, 11 dil) atölyeyi iframe ile gömüyor: `<iframe class="hl-cerceve" data-src="https://atolye.hijyenlab.com/" …>`. CSP `frame-ancestors 'self' https://www.hijyenlab.com https://hijyenlab.com` (app/route.ts) korunmalı.
- Şu an tüm metinler Türkçe ve `frontend/*.js` + `frontend/index.html` + `frontend/kvkk.html` + `frontend/admin-panel.js` içine gömülü (i18n katmanı yok). Sayı/para biçimi `toLocaleString('tr-TR')` ve `money()` (TL) ile sabit.
- Test kapısı: `node scripts/run-tests.mjs` (şu an 235 geçti / 12 gizli görsel bekliyor / 0 başarısız) ve `npm run test:server` (37/37). Bunlar yeşil kalmalı.

## 1. i18n altyapısı
- Dil seçimi: `?lang=xx` sorgu parametresi (ana site her dil sayfasında iframe `data-src`'ye ekleyecek: `https://atolye.hijyenlab.com/?lang=en`). Parametre yoksa `navigator.language`, desteklenmiyorsa `tr`. Geçersiz değer → `tr`.
- Tüm kullanıcıya görünen metinleri (düğme, ipucu, hata, `status()`, `aria-label`, `title`, `alt`, `placeholder`, fiyat satırları, şablon dizgeler) tek sözlüğe taşı: `frontend/i18n/<dil>.js` (veya JSON) + `t(key, vars)` yardımcısı. Eksik anahtar → tr'ye düş, konsola uyar.
- `<html lang>` ve `dir` dinamik; `ar` için `dir="rtl"`, CSS'te mantıksal özellikler (margin-inline-start vb.), sayıları `<bdi dir="ltr">` içinde göster. Arapça için sistem font yığını (Google Fonts kullanma).
- Sayı biçimi `Intl.NumberFormat(locale)`; locale eşlemesi: tr-TR, en-GB, de-DE, fr-FR, es-ES, ru-RU, ro-RO, ar (rakamlar Latin: `ar-u-nu-latn`), el-GR, bg-BG, it-IT.
- Yönetim paneli (`/admin`, admin-panel.js) Türkçe kalabilir; talep kaydına müşterinin dilini (`lang`) ekle ve panelde göster. Gerekirse yeni Drizzle migration (0006) yaz; mevcut 0000–0005'i değiştirme.
- KVKK metni: tr'de kvkk.html aynen; diğer dillerde aydınlatma metninin çevirisi (GDPR uyumlu dil, aynı veri sorumlusu bilgisi). Hukuki onay kullanıcıda — çeviriyi "onay bekliyor" olarak işaretle.

## 2. Pazar kuralları (iş kararları, değiştirme)
TR (lang=tr) — mevcut davranış aynen kalır:
- Minimumlar: rulo 5.200 (25×25 için 5.000), katlı 5.000, mendil 10.000, Oshibori 3.000; renkli zemin minimumları mevcut kod neyse o. TL fiyat, KDV, TCMB kuru, kargo hesabı, "CE uyumlu" ifadesi aynen.

Yabancı diller (tr dışındaki 10 dil):
- TL fiyat, KDV, il/ilçe seçimi, Türkiye kargo hesabı GÖSTERİLMEZ. Fiyat hesabı yerine "teklif iste" akışı: tasarım + ürün + adet + ülke + iletişim → talep (lead) olarak kaydedilir; ekranda "Fiyat teklifinizi kısa sürede iletiyoruz" türü metin.
- En az sipariş: 1 palet = 36 koli; ürünler aynı palette karışık olabilir. Palet başına adet: rulo 14.400, rulo 25×25 18.000, katlı 22.500, mendil 36.000, Oshibori 9.000. Adet girişi palet/koli bazlı olmalı.
- Özel koku: en az 2 palet (tüm ürünler için). (tr'de 20.000 adet kuralı aynen.)
- Numune ücretsiz, kargo ücreti müşteriye ait.
- Baskısız ürün: palet bazında, 5 günde hazır.
- "CE" ifadesi yabancı dillerde kullanılmaz → "AB mevzuatına uygun" karşılığı (en: "Compliant with EU regulations"; diğer dillere aynı anlamda çevir).
- İletişim: WhatsApp https://wa.me/905425699869, mesaj metni o dilde.
- Fiyat/kur API'leri (`/api/exchange-rate`) yabancı akışta çağrılmasın.

Bu kurallardan biri koda uymuyorsa veya belirsizse (ör. yabancıda renkli zemin farkı, ülke listesi, döviz cinsinden fiyat gösterilsin mi) KENDİN KARAR VERME — kullanıcıya madde madde, AskUserQuestion ile ayrı sorular halinde sor.

## 3. Çeviri kalitesi
- Kaynak: Türkçe metin; terminoloji ana sitenin onaylı çevirileriyle tutarlı olsun ("Tasarım Atölyesi" = en "Design Studio", ürün adları: wet towel roll / folded wet towel / wet wipe / Oshibori). Ana site metinleri ayrı repodaki `calisma/teslim/<dil>/` altında; erişimin yoksa tutarlılık için kullanıcıdan iste.
- Makine çevirisi kokan ifadelerden kaçın; B2B, kısa, net. Ürün/marka adları, Pantone kodları, ölçüler (25×30 vb.) çevrilmez.
- Fotoğrafçı adı hiçbir yerde gösterilmez. Müşteri logoları galeride yalnız izinli olanlar.

## 4. Test ve teslim
- Her dil için Playwright duman testi: `?lang=xx` açılıyor, `<html lang/dir>` doğru, Türkçe karakterli dize kalmamış (tr hariç; sözlük dışı metin taraması ekle), yabancıda TL/KDV/il-ilçe görünmüyor, ar'da RTL taşma yok, 360px telefon genişliğinde yatay kaydırma yok.
- Mevcut test kapısı ve server testleri yeşil; yeni i18n testleri `scripts/run-tests.mjs`'e eklensin.
- `DURUM.md`'yi güncelle (yapılanlar, açık işler, hukuki onay bekleyen çeviriler).
- Yayına almadan önce kullanıcıya önizleme göster ve onay al ("önce onayıma sun"). Kullanıcıyla Türkçe konuş. Commit/push yalnız kendi dalına; deploy kullanıcı onayıyla.

## 5. Ana site tarafı (bilgi — bu oturumda yapılmayacak)
Ana site oturumu, atölye hazır olunca: Türkçe dışındaki 10 dil sayfasında şu anki WhatsApp bölümünü atölye iframe'iyle değiştirecek ve `data-src`'yi `https://atolye.hijyenlab.com/?lang=<dil>` yapacak. Bu yüzden `?lang` parametre adı ve iframe yükseklik/postMessage davranışı (varsa) değişmeden kalmalı; değişirse bildir.
