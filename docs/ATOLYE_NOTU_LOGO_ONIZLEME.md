# Tasarım Atölyesi'ne not: "Logonu yükle, pakette gör" önizleme aracı

Tarih: 10 Aralık 2026. Bu bir istek notudur; Atölye projesinde bir şey değiştirmedik.

## Durum

- hijyenlab.com'da böyle bir araç zaten var (Fancy Product Designer eklentisi), ama şu an çalışmıyor:
  sayfada düz yazı olarak "[fpd]" görünüyor. Webmaster'a onarması için ayrı not verdik
  (`WEBMASTER_SITE_DEGISIKLIKLERI.md`).
- Satış asistanında bu iş elle yürüyor: müşteri logosunu maille gönderiyor, ekip mockup'ı hazırlıyor,
  panelde onaylanıp gönderiliyor ("en geç 2 saat").

## İstek

Eklenti onarılamazsa ya da daha iyi bir sonuç istenirse, Atölye'nin mockup altyapısıyla basit bir sayfa:

1. Ziyaretçi ürünü seçer (rulo, katlı, ıslak mendil).
2. Logosunu yükler (PNG/JPG/SVG); beyaz veya renkli zemin seçer.
3. Logonun pakette nasıl duracağını anında görür; "Bu görseli bana mail ile gönderin" der ve e-postasını yazar.
4. İstek info@hijyenlab.com'a düşer; nihai görsel yine ekipten gider (araç ön izlemedir, grafik onayı yerine geçmez).

## Dikkat

- Yüklenen logolar başkasına gösterilmez, siteye açık klasörde saklanmaz; istek işlendikten sonra silinir.
- Formda KVKK aydınlatma metni bağlantısı olmalı; e-posta yalnız bu görsel için kullanılır.
- Fiyat, müşteri sayısı, tıbbi/steril/UV iddiası yazılmaz.
- Görselin altında "Ön izlemedir; nihai görünüm grafik onayıyla kesinleşir." notu olsun.
