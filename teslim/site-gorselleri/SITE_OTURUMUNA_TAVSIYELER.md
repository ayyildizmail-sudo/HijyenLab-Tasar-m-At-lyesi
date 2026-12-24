# Yeni site için tavsiyeler (24 Aralık 2026)

Bunlar talimat değil, tavsiyedir. Uygulanıp uygulanmayacağına kullanıcı karar verir.
Denetçi oturumu yeni sitenin önizlemesini (onizleme dalı) telefon ekranında test etti: TR, EN, AR ana sayfa, 6 Türkçe ürün sayfası, 1 blog. Yedi yapay zekâ uzmanı araştırma yaptı. Sitede değişiklik yapılmadı. Genel tasarım korunmalı.

## Erişilebilirlik (küçük işler)
1. Telefonda ya da tarayıcıda büyük yazı ayarı kullananlarda metinler büyümüyor (ana sayfada 68 metnin 8'i büyüdü, ürün sayfalarında hiçbiri). Yazı boyutları px yerine rem olabilir; normal ayarda görünüm aynı kalır.
2. Yüksek kontrast modunda (forced-colors, siyah zemin) kobalt logo kayboluyor. Bu modda beyaz logo kullanılabilir.
3. Isıtıcı sayfasındaki videonun adı yok; kısa bir aria-label eklenebilir.
4. Ürün bilgi PDF'leri etiketsiz ve dili tanımsız (5 Türkçe PDF'e bakıldı). Etiketli ve lang tanımlı üretilebilir.
5. Ana sayfa müşteri panelindeki "/ 13" sayacının kontrastı 3,82; en az 4,5 olmalı.
6. Kısa bir erişilebilirlik sayfası: neler yapıldı, zorlananlar nereye yazsın.

## Görseller (tasarım değişmeden)
7. Rulo sayfasında açılmış gerçek havlu yok. Bu klasördeki gerçek fotoğraf görselleri kullanılabilir:
   - `2_gercek_el_gercek_rulo`: "Rulo ıslak havlu nedir?" görseli yerine ya da yanına. Alt metin: "Elde tutulan rulo ıslak havlu".
   - `1_acik_havlu_paket_rulo` / `1b_acik_havlu_olculu`: teknik bilgiler bölümü. Alt metin: "Açılmış 25×30 cm rulo ıslak havlu, 17 cm paketi ve rulo hâli".
   - `3_kumas_yakindan`: kumaş anlatımı ya da dokununca büyüyen fotoğraf.
8. Rulo sayfasındaki "5.200 adet = 13 koli" görselinde koliler palet üstünde; Türkiye içi gönderim kargoyla olduğu için Türkçe sayfada paletsiz olabilir.

## İnsanlı fotoğraflar (yedi uzmanın ortak görüşü: evet, şartlı)
9. Meslek portreleri değil, üç kullanım anı; yeni bölüm açmadan mevcut görsellerin yerine:
   - Garson masadaki misafire paket uzatıyor: rulo sayfasının üst görseli.
   - Resepsiyonist misafiri karşılıyor: ana sayfanın otel görseli.
   - Misafir paketi açıp elini siliyor: "Bir havlu, iki karşılama" kartı.
   Sitede toplam en çok 4 insanlı fotoğraf, her biri yaklaşık 50–70 KB, ilk ekranın altındakiler lazy.
   Kişilerin yanında HijyenLab paketi olsun, otel logosu olmasın. Gerçek çekim hazır değilse yayın beklemesin.

## Arama
10. Türkiye'de aramaların yaklaşık %21'i Yandex'te (StatCounter, Kasım 2026). WEBMASTER_TALIMATI'nda "acelesi yok" bölümündeki Yandex Web Yöneticisi kaydı yayın gününe alınabilir.
11. Google İşletme Profili gerçek fotoğraflarla yayına yakın açılabilir.
12. FAQ şeması artık Google'da zengin sonuç göstermiyor (Mayıs 2026); zararı yok, yeni emek harcanmasın.
