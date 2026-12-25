# Blender ile tek kare denemesi
- `HijyenLab_Tek_Kare_D_Resort.png` (1080x1920): gerçek D Resort 25x30 paket fotoğrafı, 17 cm; ışık, gölge ve hacim Blender'dan. Havlu çizilmedi, logo yeniden çizilmedi. Kullanıcı görüşü bekliyor.
- Kurulum: `pip install bpy==5.3.1` (Blender, ücretsiz). Önce `yapim/hazir.py`, sonra `ZEMIN='#1f4a5c' A=42 AN=6 G=30000 E=.35 LENS=77 python sahne.py son.png 1080 1920 64`.

## Üç kare (video öncesi onay için)
- `Kare_1.png` "Bir şey eksik." (boş paket: D Resort paketinden baskı silindi), `Kare_2.png` "Şimdi tamam." (D Resort), `Kare_3.png` "Sırada siz varsınız." (İnspera, D Resort, Sarıyer Börekçisi).
- Kullanıcı tek kareyi onayladı ("Evet"); üç kare görüş bekliyor. Onaysız video yapılmaz.
- Sıra: `yapim/hazir2.py` → `bash uc.sh 1080 1920 44 f 123` → `node yazi.js`.
- Kare 3'te 20x25 ve 7x12 paketlerin birbirine göre boyu yaklaşıktır.

## Video: `HijyenLab_Bir_Sey_Eksik.mp4` (1080x1920, 11,5 sn, sessiz)
- Boş paket "Bir şey eksik." → D Resort "Şimdi tamam." → Cotto "Bu da tamam." → Vestel "O da tamam." → İnspera + D Resort + Sarıyer "Sırada siz varsınız."
- Cotto ve Vestel gerçek D Resort paketi üstünde baskı örneğidir. Kullanıcı görüşü bekliyor; paylaşılmadı.
- Sıra: `logo.py` → `film.py 1080 1920 8 film "range(0,221)"` (yaklaşık 45 dk) → `metin.js` → `kur.py`.

## Eski / yeni karşılaştırması
- `Eski_Yeni.png`, `Yeni_Kare.png`: gerçek paketin gövde kırışıkları geri getirildi, parlaklık düzensizleştirildi, düşük güçte ortam ışığı eklendi (Poly Haven, CC0: photo_studio_loft_hall 1k). Ortam ışığı fazla açılırsa paket düzleşiyor. **Kullanıcı beğenmedi (25.12.2026: "Çok daha kötü olmuş"); kullanılmaz. Pürüzsüz eski görünüm geçerli.**
- `hazir3.py` → `E=.5 KB=.22 python iyi.py yeni.png 1080 1920 40 photo_studio_loft_hall .2 120 26000`. Video eski yöntemle duruyor.
