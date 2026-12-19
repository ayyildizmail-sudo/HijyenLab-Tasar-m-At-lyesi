# HijyenLab DESIGN.md (taslak, 19.12.2026)

Bu dosya yeni bir tasarım önermez. Mevcut sitenin (kaynak/stil/parca/*.css ve yayındaki sayfalar) kurallarını tek yerde toplar. Site, atölye, sosyal medya ve föylerde çalışan her oturum bu kurallara uyar. Bir kural burada yoksa mevcut siteye bakılır, yeni kural icat edilmez.

## 1. Yazı tipleri

| Kullanım | Yazı tipi | Kalınlık |
|---|---|---|
| Latin yazılar (TR, EN, DE, FR, ES, RO, IT): başlık, metin, düğme | **Blinker** | 700 başlık ve düğme, 600 ara başlık ve vurgu, 400 metin |
| Kiril ve Yunan harfleri (RU, BG, EL) | **Commissioner** (Blinker'da bu harfler yok) | 400–700 |
| Arapça (AR) | Blinker + **Noto Sans Arabic** (400, 600) | |
| Yedek | HLYedek / HLYedekK (yerel Arial ölçüleriyle ayarlı), Helvetica, Arial | |

- Yazı tipi dosyaları sitenin kendi sunucusunda durur; Google Fonts gibi dış servis kullanılmaz.
- Ana başlık (H1): Blinker 700, satır aralığı yaklaşık 1.0, harf aralığı -0,015em. Bilgisayarda yaklaşık 44–62 px, telefonda 40–44 px. Arapça H1, 380 px altındaki ekranlarda 30 px.
- Bölüm başlığı (H2): Blinker 700, 42 px (telefonda 34 px), lacivert, ortalı.
- Yeni yazı tipi eklenmez.

## 2. Renkler

| Ad | Kod | Nerede |
|---|---|---|
| Lacivert (koyu) | `#0B2286` | Başlıklar, koyu zeminler, "Hemen Ara" üzerine gelince |
| Kobalt | `#1638C4` | Ana marka rengi, bağlantılar, üst menüdeki "Hemen Ara" |
| Koyu kobalt | `#0F2A9E` | Kobalt yüzeylerde ikinci ton |
| Buz mavisi | `#C9F0FF` | Vurgu zeminleri, ikincil düğmeler, alt bandın fiyat düğmesi |
| Buz mavisi çizgi | `#9FE2FF` | Buz mavisi kutuların çerçevesi |
| Açık zemin | `#F4F8FF`, `#F3F6FD` | Bölüm zeminleri |
| İnce çizgi | `#DEE5F9`, `#E6EBF5` | Ayraçlar, kart çerçeveleri |
| Metin | `#383838`, `#2C3640` | Gövde metni |
| Gri metin | `#5F6B76`, `#5B6570` | Açıklama, ikincil metin |
| Petrol (ana eylem) | `#007C91` (üzerine gelince `#00687A`) | "Logonuzla fiyat alın" gibi ana eylem düğmeleri |
| WhatsApp yeşili | `#128C48` | Yalnızca WhatsApp düğmesi |
| Beyaz | `#FFFFFF` | Bol kullanılır; sayfanın ana zemini |

- Turuncu (`#E8692C` vb.) yalnızca anlamlı uyarı ve etiketlerde kullanılır, süs olarak kullanılmaz.
- Gradyan paletler, mor-mavi geçişler ve neon renkler kullanılmaz.
- Müşteri referans panellerinde zemin, müşterinin paket zemini (renkli paket) ya da logo rengidir (beyaz paket). Renk uydurulmaz; paket görünsün diye yalnızca ton hafifçe değiştirilebilir.

## 3. Boşluk, köşe ve gölge

- **Köşeler:**
  - düğmeler ve etiketler: 999 px (hap biçimi)
  - kartlar: 14–22 px, en sık 22 ve 18 px
  - küçük kutular: 12 px
  - simge daireleri: 50%
- **Kart gölgesi:** `0 8px 24px rgba(20,40,90,.07)`. Hafif ve mavimsi; koyu veya sert gölge kullanılmaz.
- **Ana düğme gölgesi:** `0 8px 20px rgba(4,12,48,.28)`.
- **Bölüm iç boşluğu:** bilgisayarda yaklaşık 64–72 px üst/alt, telefonda 48–56 px.
- **İçerik genişliği:** en fazla 1140 px, yanlarda 20 px (telefonda 16 px) boşluk.
- **Dokunma alanı:** en az 44 px yükseklik.

## 4. Düğmeler ve bantlar

- **Ana eylem düğmesi:**
  - petrol zemin, beyaz yazı
  - Blinker 700, 18 px
  - iç boşluk 15×34 px, hap köşe
  - ana eylem düğmesi her sayfada bir tane; ilk ekranda görünür
- **İkincil düğme:** beyaz ya da buz mavisi zemin, lacivert yazı, ince çerçeve.
- **Üst menü:** "Hemen Ara" kobalt. Yalnızca Türkçede var; diğer dillerde üst menüde telefon düğmesi yok.
- **Telefon alt bandı** (sabit, alttan çıkar):
  - beyaz zemin, üst gölge `0 -6px 20px rgba(11,34,134,.14)`
  - TR: WhatsApp (yeşil) + Ara (kobalt) + fiyat (buz mavisi)
  - Diğer diller: e-posta odaklı
  - Çerez çubuğu ve ana eylem düğmesi birbirini örtmez.
- **Mockup ve ürün görselleri:**
  - beyaz zemin ya da çerçeve yok
  - klasik üç katmanlı gölge
  - mevcut görseller olduğu gibi kullanılır, yeniden çizilmez (yalnızca boyut değişebilir)
- **Hareket:** yalnızca kayan logo şeridi ve yumuşak geçişler. "Hareketi azalt" ayarında hepsi durur. Ağır animasyon kütüphanesi eklenmez.

## 5. Dil ve ton

- **Terim:** "ıslak havlu ve ıslak mendil".
- **Oshibori yazımı:**
  - cümle ortasında küçük harf
  - Almancada büyük harf
  - Türkçede kesme işareti yok ("oshiboriye", "oshibori'ye" değil)
  - RU, EL, BG: yerel yazım yalnızca başlıkta, menüde ve ilk geçişte
  - AR: "أوشيبوري"; ana başlıkta ve ürün kartında "أوشيبوري (Oshibori)"
- **Fiyat:** fiyat, fiyat aralığı veya rakam yazılmaz. "Fiyat alın" denir.
- **Kanıtsız iddia:** kanıtsız üstünlük iddiası, sahte sayaç, uydurma yorum yok.
- **Kanıtlanmış ifadeler:** "2 saatte" görsel ve fiyat sözü korunur.
- **Yazılmayanlar:**
  - mesai saati
  - SSS'de ödeme sorusu
  - fotoğrafçı adı
- **Minimum adetler (TR):**
  - rulo 5.200 (25×25: 5.000)
  - katlı 5.000
  - mendil 10.000
  - oshibori 3.000
- **Minimum (yurt dışı):** en az 1 palet (36 koli); koli bazında satış yok.
- **Özel koku:**
  - TR: 20.000 (oshibori 10.000)
  - yurt dışı: 2 palet (oshibori 1)
- **Teslim:**
  - TR: "yaklaşık 25 gün"
  - yurt dışı: "25 gün üretim + nakliye"
  - tekrar sipariş: 20 gün
  - baskısız: 5 gün
- **Numune:**
  - TR: "kargo masrafı bizden"
  - yurt dışı: kargo müşteriden
  - numune kargo süresi yazılmaz
- **İletişim önceliği:**
  - Türkçede WhatsApp ve telefon ilk sırada (WhatsApp en hızlı yol).
  - Diğer 10 dilde iletişim e-postayla: ilk ekranda WhatsApp + e-posta, telefon yalnızca altbilgide.
- **Sosyal medya:** x.com/hijyenlab adresi korunur.
- **Mevsim sırası:** 15 Nisan – 14 Eylül arası serin ürünler önce.

## 6. 11 dil kuralları

- **Diller:** tr, en, de, fr, es, ru, ro, ar, el, bg, it. Her değişiklik 11 dilde birlikte yapılır.
- **Arapça:**
  - sağdan sola
  - paylaşım kartında yazı sağda, paket solda
  - yazı tipi Blinker + Noto Sans Arabic
- **Yazı tipleri:** RU, EL ve BG'de Kiril/Yunan harfleri Commissioner ile; Latin dillerde Blinker.
- **Görseller:** Her dilin görsel dosya adı ve alt metni kendi dilinde (TR adları yabancı sayfalarda kullanılmaz).
- **Uzun metinler:** Uzun dillerde (RU, EL, BG) 360 px telefonda ana düğme çerez çubuğunun altında kalmamalı. Gerekirse yalnızca o dilde punto küçültülür.

## 7. Yapılmayacaklar

- Genel tasarımı, yazı tiplerini, renkleri veya bölüm düzenini değiştirmek.
- Müşteri logolarını değiştirmek, yeniden çizmek ya da renklendirmek.
- Sitede ve atölyede çalışırken yapay zekâ servisine bağlı özellik eklemek.
- Dış yazı tipi, dış animasyon kütüphanesi (GSAP vb.) ya da sayfayı yavaşlatan eklenti eklemek.
- Beyaz zeminli veya çerçeveli mockup kullanmak.
- Fiyat, fiyat aralığı, mesai saati, fotoğrafçı adı yazmak.
- Ana sayfa tasarımına, istenmedikçe dokunmak.
- Atölye koduna (cok-dil/) dokunmak; atölyede bulunan sorunlar atölye oturumuna rapor edilir.
- Kullanıcı onayı olmadan canlı siteye veya önizlemeye göndermek. Görünür her değişiklik önce öncesi/sonrası ile gösterilir.
- Gri zemin üstünde soluk gri yazı ve mor-mavi renk geçişi (gradyan) kullanılmaz. Ürün sayfalarındaki simge kutulu kartlar sitenin kendi tasarımıdır; korunur.

## 8. Denetim

- Her görünür değişiklikten sonra Impeccable taraması (yalnız rapor) çalıştırılır. Yeni bulgu varsa kullanıcıya gösterilir.
- Impeccable'ın tasarımı değiştiren önerileri (daha cesur, renklendir, yeni düzen) uygulanmaz; bu dosya her zaman önceliklidir.
