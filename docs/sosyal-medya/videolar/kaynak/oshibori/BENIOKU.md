# Oshibori: Japon karşılaması (Reels, Story, X; 9:16, sessiz)

Kullanıcı 26 Aralık 2026'da videoyu onayladı. Plan: aynı gün 19:00 Instagram, 19:05 Story, 19:10 X.

- `videolar/20_Oshibori_Japon_Karsilamasi_9x16.mp4` (26 sn).

Ürün: %100 pamuk oshibori, 22,5×24,5 cm. Müşteri logosu yok, paket "sizin logonuz".

Akış: おしぼり fırçayla yazılır, havlu soldan sağa ikiye katlanır, köşeler kapanır, rulo olur, sıkılır; güneş ve mürekkep dağlar; han perdesi; paket; mühür dört renkte vurulur.

## Kullanıcı kararları
- Kumaş dokusu ve kenarlar bizim oshibori; rulonun formu ve rengi sonda değişmez.
- Turna yok. Su damlası ve birikinti yok (yapay durdu).
- Paket hep beyaz; logo ile fon aynı renk: kırmızı, kobalt, düz altın yaldız, yeşil. Siyah yok, parlak yaldız yok.

Dağlar ve perde kodla çizildi. "Japonya'da imza mühürle atılır" genel bilgidir, kaynaktan doğrulanmadı.

## Yeniden üretme
1. Tek kare: `node film.js t 3,10,21`
2. Tamamı: `mkdir kf; for i in 0 1 2 3; do F=kf node film.js $i 4 780 & done; wait; python3 kareleri_birlestir.py`
3. `ffmpeg -framerate 30 -i ko/%04d.jpg -vf format=yuv420p -c:v libx264 -crf 17 -movflags +faststart cikti.mp4`

Yazı tipi ve logo `../uluova_inek` klasöründen, fırça yazısı `yuji.woff2` dosyasından okunur. `uretim/` betikleri çalışma klasörüne göredir.
