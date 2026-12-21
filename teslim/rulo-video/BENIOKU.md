# Rulo sosyal medya videosu

Baskı → rulo → depo → dolum → koli → gerçek üretim → sonuç. Dikey 1080×1920, 25 fps, yaklaşık 30 sn.

- `HijyenLab_Rulo_katik.mp4`: Katık Döner versiyonu (paylaşım için). `_kucuk`: 720p hızlı izleme.
- Çok müşterili versiyon (`HijyenLab_Rulo_coklu.mp4`) işleniyor; hazır olunca buraya eklenecek.

Kaynak (`kaynak/`):
- `scene.py`: Blender (bpy) sahneleri, `BRAND=coklu` ile çok müşterili sürüm.
- `comp.py`: yazı animasyonu, renk düzeltme, geçişler.
- `audio.py`: müzik ve efektler (numpy ile üretildi, telifsiz).
- `build.sh katik|coklu`: birleştirme ve ses.
- `design.py`, `design_cust.py`: rulo ve paket baskı görselleri (HijyenLab bilgi bandıyla).
- `logolar/`: müşteri logoları (izinli, orijinal renk ve biçim).
- `gercek/`: kullanıcının üretim hattı klipleri (kırpılmış).
