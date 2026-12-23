# Uzun videolar
- `motor.py`: ortak motor (gerçek fotoğraf parçaları, kamera, gölge, yazı).
- `imza.py` Her Markanın İmzası (17 sn), `bin.py` Bir Misafir Bin Misafir (18 sn), `gun.py` Sabahtan Geceye (20 sn).
- `bos20.png`: "LOGONUZ" yazılı boş 20×25 paketi.
- Üretim: önce `node yz.js` (yazılar), sonra `python3 imza.py 0 1` (tüm kareler), ardından ffmpeg ile 30 fps birleştirme.
