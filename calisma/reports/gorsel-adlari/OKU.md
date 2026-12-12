# Görsel adları (12.12.2026)

Kullanıcı onaylı: Türkçe adlar düzeldi, 10 yabancı dilin kopyaları o dilin kelimeleriyle adlandırıldı,
görseller WordPress Ortam Kütüphanesi'ne kaydediliyor, görsel site haritası eklendi.

- Türkçe: 52 ad değişti, kullanılmayan 5 görsel paketten çıktı (araclar/gorsel_adlari_tr.py).
- Yabancı diller: 498 dosya (araclar/gorsel_adlari.py; ad listesi AD_LISTESI.md).
  Rusça, Yunanca, Bulgarca Latin harfle; Arapça İngilizce kelimelerle.
- Derleme: araclar/uzman_d9_gorsel_ad.py son_duzeltmeler zincirinin sonunda çalışır; eski adları
  (gorsel_adlari_eski.txt) her çalışmada yeni adlara çevirir. Önceki modüllerin ada bakan kısımları
  (d2 blog kapakları, d6 beyaz zeminli kesitler, d8 dil görselleri, paylaşım kartları) yeni adları tanır.
- Eklenti 1.2.0: Hazırlık adımı görselleri Ortam Kütüphanesi'ne başlık + alt metinle kaydeder
  (veri/gorsel-bilgi.json, 606 görsel; telefon için küçük kopyalar hariç). "Her şeyi geri al" kayıtları
  kaldırır, dosyalara dokunmaz. Yoast sayfa site haritasına sayfa görselleri eklenir (wpseo_sitemap_urlimages).

Doğrulama:
- Teslim ve önizleme dosyaları son kayıtlı sürümden yalnızca görsel adlarıyla ayrılıyor
  (kesit stil listesi ve webmaster talimatı notu hariç). Kırık görsel bağlantısı yok.
- Derleme iki kez çalıştırıldığında hiçbir dosya değişmiyor.
- Testler: önizleme 319 sayfa (11 bilinen yanlış alarm), blog 0, çerez/GA doğru.
- Önce/sonra ekran görüntüleri (7 sayfa, telefon + bilgisayar) piksel olarak aynı; tek fark kayan
  referans bandının çekim anı.
