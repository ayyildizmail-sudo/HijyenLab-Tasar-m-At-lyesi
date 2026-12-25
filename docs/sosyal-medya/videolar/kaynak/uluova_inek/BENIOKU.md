# Uluova ineği (Reels, 9:16, sessiz)

Kullanıcı 25 Aralık 2026'da iki videoyu da onayladı.

- `videolar/13_Uluova_Inek_Sira_Sizde_9x16.mp4`: bizim sürüm, 25,5 sn. İnek renklerini alıp gider, beyaz paket kalır: "Sıra sizin renklerinizde."
- `videolar/14_Uluova_x_HijyenLab_Ortak_9x16.mp4`: Uluova ile ortak gönderi sürümü, 19,7 sn. Paket renkli kalır, satış çağrısı ve WhatsApp yoktur.

**Yayından önce Uluova'nın onayı gerekir.** Onlara söylenecekler: etiketteki inek kısa bir an paketin renklerine bürünüyor, paket 3D canlandırma, bizim sürümdeki kameraya bakan inek yüzü logolarından türetildi.

## Yeniden üretme
1. `cd ru; mkdir kare_bizim; node bizim.js 0 1 765` (tek kare denemesi: `node bizim.js t 3.5,19.9`). Ortak sürüm: `mkdir kare_ortak; node ortak.js 0 1 590`.
2. `ffmpeg -framerate 30 -i kare_bizim/%04d.jpg -vf format=yuv420p -c:v libx264 -crf 17 -movflags +faststart cikti.mp4`

`uretim/` görselleri hazırlayan betiklerdir; yolları çalışma klasörüne göredir. Yonca fotoğrafları iNaturalist, CC0 (628426321 ve 664965485).

## Beğenilen kurallar
- Rulo gerçek fotoğraftan (IMG_6892) kesilir, yeniden çizilmez.
- Zemin silik ve küçük yonca dokulu çimen yeşili, öne çıkmaz.
- Paketin arkasında boydan boya yapıştırma şeridi vardır.
- Karakter gerçekten hareket eder: bacaklar adım atar, baş döner. Resim kaydırılmaz, bir görsel başka görselle değiştirilmez.
- Finalde renkli "LOGONUZ" paketleri kullanılmaz.
