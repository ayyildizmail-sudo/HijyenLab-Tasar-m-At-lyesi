# 10_Koku_Paketten_Cikiyor (24 Aralık)
Temel: `claude/elegant-rubin-18ol1h` dalı, `teslim/rulo-havlu-bilgi-gorseli/video/yapim/uzun` (`kokucik3.py`, `motor.py`, `par/`).
Buradaki dosyalar o klasörün üstüne kopyalanır. `yazi.json` ve `par/cicek*.png` son hâlidir; `duzelt4.py` yalnız değişikliklerin kaydıdır, yeniden çalıştırılmaz.

Ayrıca gerekir:
- `mp/`: `urun-kutuphanesi/musteriler_20x25/katli_20x25_*.png` (adlar: divan, movenpick, cotto, garson_sukru)
- `blinker.css`, `blinker/`, `logo-kobalt.png`: `gorseller/kaynak/gercek`
- Lora yazı tipi: npm `@fontsource/lora` (yolu `lx.css` içinde)
- `par/` içindeki eski pembe `cicek*.png` dosyaları önce kaldırılır.

Üretim: `node yz4.js`, `python3 kokucik4.py 0 1`, sonra ffmpeg ile 24 fps birleştirme.
Değişenler: Flambau çiçeği kendi görselimizden, yazılar yukarıda, ilk karede yazı hazır.
