# Yakamengen III (Reels, 9:16, sessiz, 25,2 sn)

Kullanıcı 25 Aralık 2026'da videoyu onayladı.

- `videolar/16_Yakamengen_x_HijyenLab_Ortak_9x16.mp4`: ortak gönderi, satış çağrısı ve WhatsApp yok. Plan: 13 Ocak 2027 Çarşamba 12:30.
- `videolar/15_Yakamengen_III_Sizin_Hikayeniz_9x16.mp4`: bizim sürüm, WhatsApp'lı. Plan: 10 Şubat 2027 Çarşamba 12:30.

**İki sürüm de Yakamengen'in onayı gelmeden paylaşılmaz.** Tabela, mengen çarkı ve taş duvar zemini onların Instagram fotoğraflarından alındı. Fotoğrafsız yedek sürüm yok.

Fikir: logodaki III filmin üç bölümü (I Taş, II Mengen, III Zeytin). Üç görüntü daralıp logodaki sütunlara dönüşür, beyaz pakete zeytin düşer, renk yayılır.
Yaka, Datça'da bir köy. Mengen, zeytinyağı işliğinin oradaki adı.

Ürün ölçüsü (25×30 rulo) kullanıcıya soruldu, henüz doğrulanmadı. Bu yüzden metinde ölçü yazmaz.

## Yeniden üretme
1. Tek kare: `node film.js t 11,17` (ortak final için başına `O=o`).
2. Tamamı: `mkdir g1 g3; F=g1 node film.js 0 1 756; python3 kareleri_birlestir.py g1 g3` (ortak: `O=o F=g1`).
3. `ffmpeg -framerate 30 -i g3/%04d.jpg -vf format=yuv420p -c:v libx264 -crf 18 -movflags +faststart cikti.mp4`

three.js, yazı tipi, rulo fotoğrafı ve doku `../uluova_inek` klasöründen okunur. `uretim/` yolları çalışma klasörüne göredir.

## Beğenilen kurallar
- Paket depodaki 25×30 rulo mockup'ından (`google/kaynak/cut/rulo_beyaz2_hd.png`) yapılır; mattır, şişkin 3D model kullanılmaz.
- Rulo havlu paketin dibinde durmaz, arada boşluk olur.
- Zeytinin rengi pakete geçer; zeytinler kopyalanıp çoğaltılmaz.
- Arka yüzde boydan boya yapıştırma şeridi vardır.
- Müşterinin kendi fotoğrafları tasarımın içinde kullanılır.
