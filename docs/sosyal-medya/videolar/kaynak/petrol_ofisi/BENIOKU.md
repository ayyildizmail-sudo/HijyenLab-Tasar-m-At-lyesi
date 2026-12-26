# Petrol Ofisi ıslak mendil (Reels, 9:16, sessiz)

Kullanıcı 26 Aralık 2026'da videoyu onayladı.

- `videolar/19_Petrol_Ofisi_Eller_Temiz_9x16.mp4` (31,5 sn). Plan: 27 Ocak 2027 Çarşamba 12:30.

**Yalnız bizim gönderimiz.** Kullanıcı kararı: Petrol Ofisi ile iş birliği yapılmaz. Ortak davet, etiket ve "×" yazımı yok; müşteri onayı beklenmez. Paket, yaptığımız işin örneği olarak görünür.

Ürün: 7×12 ıslak mendil.

Fikir: yol akarken her durakta ekrana parmak izi basılır; şerit çizgilerinden biri mendil paketi çıkar; mendil ekranı siler; sonunda yoldan renk renk, logo yeri boş paketler akar.

Bilinen eksikler: asfalt işlenmiş dokudur, gerçek yol fotoğrafı değildir. Ekranı silen kumaş havlu fotoğrafındandır; ıslak mendilin yakın çekimi gelirse değiştirilir. Parmak izleri kodla üretildi, kimseye ait değildir.

## Yeniden üretme
1. Tek kare: `node film.js t 9.6,15.8`
2. Tamamı: `mkdir g1 g3; F=g1 node film.js 0 1 945; python3 kareleri_birlestir.py g1 g3`
3. `ffmpeg -framerate 30 -i g3/%04d.jpg -vf format=yuv420p -c:v libx264 -crf 18 -movflags +faststart cikti.mp4`

Yazı tipi, logo ve doku `../uluova_inek`, kumaş `../haci_cevat` klasöründen okunur. `uretim/` yolları çalışma klasörüne göredir.
