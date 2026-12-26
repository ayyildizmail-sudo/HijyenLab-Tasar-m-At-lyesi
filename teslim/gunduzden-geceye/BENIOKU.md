# Gündüzden geceye (rulo havlu 25x30, Divan)
- Üç durağan kare: Sabah, Akşam, Gece ("Logonuz hep sofrada."). Kullanıcı görüşü bekliyor; onaysız video yapılmaz, paylaşılmaz.
- Paket: gerçek 25x30 paket fotoğrafı, baskı yerine Divan logosu. Havlu yüzeyi: gerçek rulo fotoğrafı, ışık için hacim verildi. Sofra eşyası ve keten: Poly Haven (CC0).
- Sıra (geçici klasörde): `al.py` (modeller), `h1.py`, `l1.py`, `sofra.py s 1080 1920 56 sabah|aksam|gece`, `yaz.js`. Blender: `pip install bpy==5.3.1`.

## Video: HijyenLab_Gunduzden_Geceye.mp4

11 saniye, dikey 1080×1920, sessiz. Paylaşım için onay bekliyor.

Işık katmanları ayrı çizilip birleştirilir. Yukarıdaki sahne hazırlığından sonra:

1. `python gecis.py k 1080 1920 12 sabit` (gök, ay, mum), sonra aynı komut sonuna `0`, `1`, `2`, `3` eklenerek (alev konumları)
2. `python gecis.py k 1080 1920 12 0/2` ve `1/2` (güneşin 204 karesi; iki işlem yan yana)
3. `python birles.py k e3 "list(range(330))"`
4. `node yazi.js`, ardından `bash kur.sh`
