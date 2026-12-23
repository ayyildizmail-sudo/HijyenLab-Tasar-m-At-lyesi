# Rulo ıslak havlu bilgi görselleri (3 tema)

Durum: kullanıcı onayı bekliyor. Onaysız paylaşmayın.

Instagram 4:5, 1080×1350: `kum` (taş kaide), `kobalt` (havada paketler, açılan havlu), `buz` (buz küpleri).
Paket, depodaki orijinal 25×30 rulo havlu mockup'ıdır; logo ve yazı net olarak yeniden basıldı. Havlular 3B çizimdir.

## Yeniden kullanım (`kaynak/`)
- Yazı değiştirmek: `tasarim.py` içindeki `T` ve `OZ`, sonra `python3 tasarim.py` ve `node shot.js <tam yol>/kum.html cikti.png 1080 1350`. Hazır arka planlar: `*_g.png`.
- Sahneyi yeniden çizmek: `THEME=kum SMP=56 RES=1 python3 sahne.py` (bpy gerekir), sonra `bash bitir.sh`.
- `mk_beyaz.png`, `mk_kobalt.png`: şeffaf zeminli paketler. `mockup.py` bunları üretir; girdileri `claude/charming-hawking-mvbhkl` dalındaki `beyaz_25x30.png` (`../ref/a2.png`) ve `gurkan_beyaz_25x30.png` (`../ref2/`) dosyalarıdır.
