# Üç boyutlu otel masası filmi (Swissôtel)

Durum: film 2 Ocak 2027 tarihinde onaylandı, 4 Ocak Pazartesi 20:00'de paylaşılacak. Dosyalar: `videolar/27_Swissotel_Masada_9x16.mp4`, `videolar/27_Swissotel_Masada_X_4x5.mp4`, `videolar/kapaklar/27_Swissotel_Masada_Kapak.jpg`.

- Paket, gerçek paket fotoğraflarına göre modellendi. Fotoğraf değil, Blender ile yapılmış üç boyutlu görüntüdür; yapay zekâ kullanılmadı.
- Havlu: öteki daldaki `teslim/rulo-havlu-bilgi-gorseli/kaynak/rulo_kapali.png` (gerçek fotoğraf), burada `kaynak/gercek_rulo.png`.
- `kaynak/`: `doku.py` (baskı ve kabartma), `paket.py` (paketin şekli; ayar 10 25), `sahne_f.py` (masa, ışık, havlu, kamera). Görsel dokular betiklerin yanında `a/` klasöründe aranır.
- Film: `film_son.py` (üç sahne), sahnesi `sahne_f.py`.
- Arka plan ışığı: Poly Haven "warm_restaurant_night", CC0.
- Birleştirme: `kur.py` (renk, buhar, yazılar) ve `bitir.sh` (müzik, çıktı). Metinsiz sahneler: `kaynak/sahne/`.
- Buhar: öteki daldaki `teslim/sicak-soguk/yapim/mev/a/buhar.mp4`. Logonun üzerine gelmez.
- Müzik: Mixkit 645 "Dreamy Jazz" (Francisco Alvear), 12. saniyeden. Kaynak satırı gerekmez.
