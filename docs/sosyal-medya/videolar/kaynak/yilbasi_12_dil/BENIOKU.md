# 31 Aralık yılbaşı videosu: "Midnight speaks 12 languages"

Çıktı: `videolar/21_Yilbasi_12_Dil_9x16.mp4` (29 sn, sesli). Story: `gorseller/story/31_Yilbasi_12_Dil_story.png`.

- `film2.py dene AD 3.4 19.8` örnek kareleri `w/AD.png` olarak verir. `film2.py 00 0 870` tüm videoyu sessiz üretir (4 parça paralel yaklaşık 4 dakika).
- `muz.py` müziği yazar: Auld Lang Syne (anonim halk ezgisi), FluidR3 çalgı kütüphanesi, `fluidsynth` ve `mido` gerekir. Önce `mkdir m`. Son hâli `muzik.flac`.
- `fx.py s` + `r2.js` Story görselini üretir. `pt.py`/`pt.js` paketleri, `ht.py`, `wt.py`, `vt.py` yazıları hazırlar. Kiril, Yunan, Arap ve Çin yazıları için Sofia Sans Semi Condensed, Cairo, Noto Sans SC (fontsource, 800) `f/` klasörüne indirilir.
- Renkler: bordo #7f1d2e, şampanya #cdaa6d, çam yeşili #1f4b3f, fildişi #f3ead9; gök gece laciverti.
- **Yayındaki sürüm `film3.py`**: `film2.py` ile aynı, ilk 1,1 saniyede önce sonucu gösterir (halka + havai fişek), sonra girdapla başa döner. Kapak: `kapak.py`.
