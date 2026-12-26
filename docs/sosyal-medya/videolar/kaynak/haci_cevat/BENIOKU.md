# Şekerci Hacı Cevat Efendi (Reels, 9:16, sessiz)

Kullanıcı 26 Aralık 2026'da videoları onayladı.

- `videolar/18_Haci_Cevat_x_HijyenLab_Ortak_9x16.mp4` (33,6 sn): ortak gönderi, satış çağrısı ve WhatsApp yok. Plan: 20 Ocak 2027 Çarşamba 12:30.
- `videolar/17_Haci_Cevat_Sira_Sizin_Logonuzda_9x16.mp4` (39,2 sn): bizim sürüm, WhatsApp'lı. Plan: 10 Şubat 2027 Çarşamba 12:30.

**İki sürüm de Hacı Cevat'ın onayı gelmeden paylaşılmaz.**

Pembe-krem çizgili paket bizim **tasarım önerimiz**; gerçek paketleri beyaz, siyah baskılı. Metinde bu mutlaka yazılır.
Ürün: 25×30 rulo havlu, 16×17 ambalaj (kullanıcının gönderdiği teknik çizim). Arka yüzdeki site, Instagram adı, karekod ve belge satırı aynı çizimden. Karekod https://sekercihacicevat.com/ adresine gider.

Fikir: tepsideki pembe ve krem lokum sıraları paketin çizgisi olur; portre pudra şekerinin içinden belirir; sonunda logo yeri boş paketler çıkar.

Açılıştaki tepsi (`tepsi.jpg`) yapay zekâyla üretildi. Hacı Cevat kendi tepsisinin fotoğrafını verirse onunla değiştirilir. Uçuşan lokumlar ve rulo havlu gerçek fotoğraftandır.

## Yeniden üretme
1. Tek kare: `node film.js t 15.6,31` (ortak final için başına `O=o`).
2. Tamamı: `mkdir g1 g3; F=g1 node film.js 0 1 1176; python3 kareleri_birlestir.py g1 g3` (ortak: `O=o F=g1 ... 0 1 1008`).
3. `ffmpeg -framerate 30 -i g3/%04d.jpg -vf format=yuv420p -c:v libx264 -crf 18 -movflags +faststart cikti.mp4`

three.js, yazı tipi, rulo fotoğrafı ve doku `../uluova_inek` klasöründen okunur. `uretim/` yolları çalışma klasörüne göredir.

## Kullanıcıdan gelen kurallar
- Müşterinin gerçek arka yüz bilgileri pakette yer alır.
- Yazı ekranda görüneni açık söyler: "Bu tepsiye de iyi bakın." anlaşılmadığı için "Her misafire bir tane." ve "Her işletmeye ayrı tasarım." oldu.
- Final, açılış kadar güçlü olmalı.
