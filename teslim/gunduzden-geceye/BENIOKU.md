# Gündüzden geceye (rulo havlu 25x30, Divan)
- Üç durağan kare: Sabah, Akşam, Gece ("Logonuz hep sofrada."). İlk denemenin kareleridir, son videonun sahnesi değildir; paylaşılmaz.
- Paket: gerçek 25x30 paket fotoğrafı, baskı yerine Divan logosu. Havlu yüzeyi: gerçek rulo fotoğrafı, ışık için hacim verildi. Sofra eşyası ve keten: Poly Haven (CC0).
- Sıra (geçici klasörde): `al.py` (modeller), `h1.py`, `l1.py`, `sofra.py s 1080 1920 56 sabah|aksam|gece`, `yaz.js`. Blender: `pip install bpy==5.3.1`.

## Video: HijyenLab_Gunduzden_Geceye.mp4

11 saniye, dikey 1080×1920, sessiz. Kullanıcı 27 Aralık 2026'da ilk sürümün yerine bunun konmasını onayladı.

- Rulo havlu: gerçek rulo fotoğrafından (IMG_6889) renk ve kabartma. Paket: gerçek 25x30 paket fotoğrafı, baskı yerine Divan logosu.
- Masa, keten, şamdan ve oda ışığı: Poly Haven (CC0): natural_walnut_veneer, linen, brass_candleholders, hotel_room.

Sıra (geçici klasörde, `m/` modeller ve dokular, `uc/` ara görseller):

1. `r9.py` (rulo dokusu), `pkt.py` (paket dokusu), `hdr5.py` (odadaki keskin lambayı yumuşatır, çift gölgeyi önler)
2. `python gecis4.py p4 1080 1920 32 sabit`, sonra sonuna `0`..`3` eklenerek (alev konumları)
3. `python gecis4.py p4 1080 1920 10 0/1` (güneşin 204 karesi)
4. p4 içindeki `gok_*` dışındaki dosyaları p5'e bağla, `python gecis5.py p5 1080 1920 32 sabit`
5. `python birles5.py p5 e5 "range(330)"` (tabak, altlık ve kahvedeki güneş çakmasını da yumuşatır)
6. `node yazi2.js`, ardından `bash kur5.sh`
