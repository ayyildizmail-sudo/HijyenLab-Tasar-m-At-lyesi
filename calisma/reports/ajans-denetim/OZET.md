# 10 firma · 8 uzmanlık toplantısı: özet (12.12.2026)

Raporlar bu klasörde, 1'den 8'e: tasarım, teknik, satış, ulaşılabilirlik, SEO, içerik, sosyal medya, yayın hazırlığı.

## Kararlar
| Toplantı | Karar |
|---|---|
| Tasarım ve görsel | Şartlı evet |
| Teknik ve performans | Şartlı |
| Satış ve ikna | Şartlı |
| Ulaşılabilirlik | Şartlı |
| SEO | Şartlı evet |
| İçerik ve çeviri | Şartlı evet |
| Sosyal medya | Şartlı evet |
| Yayın hazırlığı | Şartlı; **yarın için hayır** |

Genel sonuç: site içeriği ve kodu yayına çok yakın. Asıl eksikler sunucu tarafında, ölçümde ve webmaster talimatında.

## Ortak görüşler (birden çok toplantı)
1. **Atölye ve alan adı hazır değil** (yayın, teknik):
   - hijyenlab.com henüz Cloudflare'e taşınmadı, atolye.hijyenlab.com yok.
   - E-posta kayıtları "gri bulut"ta kalmalı.
   - Form için Cloudflare IP notu gerekli.
2. **Ölçüm kırılacak ya da çift sayılacak** (yayın, teknik, sosyal, satış):
   - Eski GTM'deki Google Ads dönüşümleri eski düğmelere bağlı.
   - GA4 iki yerden yükleniyor.
   - Meta ve LinkedIn pikseli yok.
   - WhatsApp talebinin hangi reklamdan geldiği bilinmiyor.
   - Isıtıcı ekleme ve numune isteme ölçülmüyor.
3. **Webmaster talimatı çelişkili** (yayın, teknik, ulaşılabilirlik):
   - Zip 21 MB, talimatta 15 MB yazıyor. Süre "1 saat" olarak verilmiş.
   - Menü 8 dilde #urunler'e gidiyor; o dillerde bölümün kimliği #product.
   - Önerilen: webmaster'a yalnız zip ve tek talimat gitsin.
   - Eski adresler için yönlendirme listesi eksik.
4. **Deneme sitesinde (staging) prova şart** (teknik, yayın, ulaşılabilirlik): The7 stilleri yeni sayfalara karışıyor; Ürünler menüsü klavye ve telefonla test edilmeli.
5. **Isıtıcı ve ürün adları tutarsız** (içerik, SEO):
   - Atölye ve sitede farklı adlar kullanılıyor.
   - Isıtıcının adresi 5 dilde "banyo havlupanı" anlamına geliyor (handtuchwaermer, towel-warmer, chauffe-serviettes, scaldasalviette).
6. **Oshibori yazım kalıntıları** (içerik, SEO, sosyal): cümle ortasında büyük harf kalan yerler var:
   - ana sayfa paylaşım kartı (9 dil)
   - yaklaşık 20 başlık ve açıklama
   - yaklaşık 40 görsel açıklaması
   - TR ısıtıcı meta açıklaması
7. **Yabancı bloglarda Türkçe yazılı görsel ve uygunsuz paylaşım görselleri** (tasarım, sosyal):
   - 10 dilde blog görselinde "Beyaz zemin / Islak havlu" yazıyor.
   - 209 blog sayfasının paylaşım görseli 1200×630 değil.
8. **Güven kanıtı zayıf** (satış, sosyal, SEO, tasarım):
   - Müşteri sözü, vaka hikâyesi, rakam ve fabrika/ortam fotoğrafı yok.
   - Hakkımızda sayfası yok. Google İşletme Profili yok.
9. **Telefonda iletişim bilgisi saklı** (ulaşılabilirlik, sosyal):
   - Adres, yabancı dillerde numara ve Instagram bağlantısı telefonda görünmüyor.
   - Sabit alt şerit, seçili öğeyi örtüyor.
10. **"2 saatte" sözü** (satış, içerik):
    - Söz yaklaşık 20–29 yerde geçiyor.
    - Talep gelince kimseye bildirim gitmiyor.
    - Öneri: "iş günü, mesai saatinde" diye netleştirmek ya da bildirim kurmak.

## Farklı görüşler
- **Yayın tarihi:** Yayın hazırlığı ekibi "Cloudflare'den 2–3 gün sonra" diyor. Diğerleri şartlar kapanınca yayın olabilir diyor.
- **Premium görünüm:**
  - Tasarım ekibi "iyi yapılmış KOBİ sitesi" diyor; daha üst seviye için gerçek ürün ve ortam fotoğrafı, daha sade renk ve daha geniş boşluk istiyor.
  - Diğer ekipler bunu yayın şartı saymıyor.
- **Blog:**
  - İçerik ekibi blogu somut ve faydalı buluyor.
  - SEO ekibi blogun her dile birebir çevrildiğini, pazara özel konuların eksik olduğunu söylüyor (ithalat/gümrük, Körfez'de Ramazan).
- **Telefon ana başlığı:** Tasarım ekibi EN ve DE'de telefondaki ana başlığın küçük kaldığını söylüyor; diğerleri bu konuya değinmiyor.

## Tek toplantının öne çıkan bulguları
- **Tasarım:**
  - Arapça yazı tipi eksik.
  - Telefonda "Tasarımdan pakete" kartlarının üstü kesik.
  - Isıtıcı sayfasında ana düğme mavi; diğer sayfalarda turuncu.
- **Teknik:**
  - Reklam parametreli adreslerde (`?gclid`, `?utm_`) önbellek çalışmıyor; ilk yanıt 3,8 sn.
  - Blog yazılarında kayma ölçümü (CLS) 0,16–0,35.
  - Bugünkü canlı ana sayfa telefonda 8/100 aldı (eski slider yüzünden).
- **Satış:**
  - "Ücretsiz numune" düğmesi numune formuna değil genel forma gidiyor.
  - Türkçe teklif sonunda 9 seçenek var; "sipariş kodu" adı kafa karıştırıyor.
  - Kargo ücreti ancak sonda görünüyor.
  - Isıtıcıdaki %10 indirim masaüstünde görünmüyor.
  - İngilizce atölyede "toplama eklendi" cümlesi yanlış.
- **Ulaşılabilirlik:**
  - "İncele", telefon ve e-posta bağlantılarının ekran okuyucu adları yanlış.
  - Yatay şeritler klavyeyle kaydırılamıyor.
  - Ürünler menüsü Esc tuşuyla kapanmıyor.
- **SEO:**
  - "Baskılı ıslak mendil" ve "toptan" kelimeleri sitede yok.
  - Yerel arama kelimeleri eksik: rince-doigts, refresher towels, مناديل معطرة.
  - Atölye arama motorlarına kapatılmalı (noindex).
- **İçerik:**
  - EN, DE, ES ve IT bloglarında çift parantez var.
  - İtalyanca atölye "Lei" diye hitap ediyor, site "voi" diyor.
  - "Baskısız 5 gün" bilgisi Türkçede yok.
- **Sosyal medya:**
  - Isıtıcı ve sıcak/soğuk servis kartlarında "Ücretsiz numune / 2 saatte tasarım" etiketi var; bu ürünler için yanlış vaat.
  - Pantone 2027 bölümünün kendi paylaşım kartı yok.
  - 30 günlük kampanya planı rapor 7'de.
- **Yayın hazırlığı:**
  - Canlı sitede MCP yapay zekâ sunucusu ve Elementor AI açık; kapatılmalı.
  - Önbellekte JS birleştirme açık.
  - WPML otomatik çevirinin kapalı olduğu teyit edilmeli.
  - "Her şeyi geri al" düğmesi bazı ayarları geri almıyor.
