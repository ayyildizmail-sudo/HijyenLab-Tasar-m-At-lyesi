# Rulo ıslak havlu bilgi görseli (3 tema)

Instagram 4:5, 1080×1350. Havlu, paket ve rulo Blender ile 3B oluşturuldu (kumaş simülasyonu). Doku, kullanıcının yakın çekim fotoğrafındaki delik deseninden yeniden yapıldı.

- `HijyenLab_Rulo_Havlu_kum.jpg`: sıcak bej, gün ışığı, perde gölgesi.
- `HijyenLab_Rulo_Havlu_kobalt.jpg`: kobalt zemin, beyaz yazı ve logo, kobalt paket.
- `HijyenLab_Rulo_Havlu_buz.jpg`: soğuk açık mavi, buz küpleri.

Şablon olarak yeniden kullanım (`kaynak/`):
1. `THEME=kum SMP=80 python3 towel.py`: 3B sahne (tema: kum, kobalt, buz). `MACRO=1` ile doku yakın çekimi, `BBOX=1` ile havlunun kadrajdaki konumu.
2. `python3 tasarim.py kum`: yazı düzeni (HTML).
3. `node shot.js <html> <png>`: PNG çıktısı.

Metinleri değiştirmek için `tasarim.py` içindeki başlık ve özellik satırlarını düzenleyin.
