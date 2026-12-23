# Rulo sosyal medya videosu

Baskı → rulo → depo → dolum → koli → gerçek üretim → sonuç. Dikey 1080×1920, 25 fps, yaklaşık 30 sn.

- `HijyenLab_Rulo_katik.mp4`: Katık Döner versiyonu (paylaşım için). `_kucuk`: 720p hızlı izleme.
- `HijyenLab_Hilton_Vitrin.mp4`: 17,4 sn sinematik vitrin: rulonun etrafına sarılı, önünden kesintisiz inen Hilton filmi (baskı yönü rulo ile film arasında tutarlı), ardından mat Hilton paketleri (gerçek mockup gibi şişkin, tırtıllı kapamalı), HijyenLab kapanışı. `_kucuk`: 720p.
- `HijyenLab_Rulo_coklu.mp4`: çok müşterili versiyon (renkli rulolar, çoğu beyaz; antrasit raf; mermer masada karışık paketler). `_kucuk`: 720p.

Kaynak (`kaynak/`):
- `scene.py`: Blender (bpy) sahneleri, `BRAND=coklu` ile çok müşterili sürüm.
- `comp.py`: yazı animasyonu, renk düzeltme, geçişler.
- `audio.py`: müzik ve efektler (numpy ile üretildi, telifsiz).
- `build.sh katik|coklu`: birleştirme ve ses.
- `scene.py -- v1`, `scene.py -- v2` (paketler) + `vitrin_comp.py` (logo mavisi koyulaştırma dahil) + `build_vitrin.sh`: vitrin videosu (pozlama -2.6, Khronos PBR Neutral, S-eğri ve doygunluk 1.12).
- `design.py`, `design_cust.py`: rulo ve paket baskı görselleri (HijyenLab bilgi bandıyla).
- `logolar/`: müşteri logoları (izinli, orijinal renk ve biçim).
- `gercek/`: kullanıcının üretim hattı klipleri (kırpılmış).

- 23 Aralık 2026: Hilton vitrin videosunda paketler gerçek 7×12 kenarı kapalı pakete göre yenilendi (scene.py v2).
