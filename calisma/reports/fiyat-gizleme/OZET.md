# Fiyat gizleme: 5 yazılımcının görüşü (özet)

Soru: Yabancı dildeki ziyaretçi Türkçe sayfadaki fiyatları görmesin. Bu nasıl yapılır?

## Ortak tespitler
- Türkiye fiyatları her dilde atölye koduyla tarayıcıya gidiyor. Yabancı dilde yalnız görünmez yapılıyor.
- Adresteki `?lang=en` kısmını `?lang=tr` yapan herkes fiyatları görüyor.
- Dil bilinmiyorsa (ör. `?lang=zh`) ya da hiç yoksa atölye Türkçe ve fiyatlı açılıyor. Bu durumda İngilizce açılmalı.
- Depo herkese açık. Fiyatlar GitHub'da okunabiliyor.
- Türkiye fiyatının yanına "Türkiye içi teslim · TL · KDV hariç" notu konmalı.
- Sunucuda fiyat hesaplamak ya da SMS doğrulaması bugünkü risk için fazla.

## Yazılımcıların ayrı görüşleri
1. **Ön yüz:** İki ayrı atölye paketi kurulsun: fiyatlı Türkçe ve fiyatsız yabancı. Depo gizli yapılsın, önizleme arama motorlarından kaldırılsın. IP ile gizlemeye karşı.
2. **Sunucu:** Ayrı yabancı paket, ardından Cloudflare ülke kapısı eklensin (aylık 0–5 $). Satış ekibine gizli bir link verilsin. Fiyat WhatsApp metninde ve teklif görselinde de var.
3. **Altyapı:** İki ayrı paket ve Cloudflare kuralı: Türkiye dışından gelen yabancı sürüme yönlendirilsin. Ücretsiz plan yeterli. WordPress eklentisi kullanılmasın.
4. **Ürün/UX:** Fiyat dile değil teslim yerine bağlansın. Türkçe atölyede "Türkiye / Yurt dışı" sorulsun; yurt dışı seçen fiyatsız akışa geçsin. Asıl risk yurt dışındaki Türkçe konuşan işletmeler (ör. Almanya'daki Türk restoranı, KKTC).
5. **Pratik:** Bugün "iç piyasa fiyatı" notu eklensin, yabancı moddaki gizli TL metni silinsin, `lang=tr` açığı kapansın. Satış ekibi için hazır bir cevap yazılsın. İl/ilçe veya +90 kapısı gerekirse sonra eklensin.

## Farklı görüşler
- **Ülke kapısı (Cloudflare):** 2 ve 3 kurulsun diyor. 1 ve 5 VPN ve yanlış sınıflama yüzünden karşı. 4 bunu gerekli görmüyor.
- **Telefon (+90) kapısı:** 5 ileride olabilir diyor. 4 satışa zarar verir diyor.
- **"Yurt dışı" sorusu:** Yalnız 4 öneriyor.
