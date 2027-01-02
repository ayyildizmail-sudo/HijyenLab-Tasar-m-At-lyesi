# Üç boyutlu otel masası filmi (Swissôtel)

Durum: gerçek havlulu örnek kare 2 Ocak 2027 tarihinde onaylandı ("Doğru"). Film bitti (`Swissotel_Masada_9x16.mp4`, 12 saniye), onay bekliyor. Onaysız paylaşılmaz.

- Paket, gerçek paket fotoğraflarına göre modellendi. Fotoğraf değil, Blender ile yapılmış üç boyutlu görüntüdür; yapay zekâ kullanılmadı.
- Havlu: öteki daldaki `teslim/rulo-havlu-bilgi-gorseli/kaynak/rulo_kapali.png` (gerçek fotoğraf), burada `kaynak/gercek_rulo.png`.
- `kaynak/`: `doku.py` (baskı ve kabartma), `paket.py` (paketin şekli; ayar 10 25), `sahne_f.py` (masa, ışık, havlu, kamera). Görsel dokular betiklerin yanında `a/` klasöründe aranır.
- Film: `film_son.py` (üç sahne), sahnesi `sahne_f.py`.
- Arka plan ışığı: Poly Haven "warm_restaurant_night", CC0.
- Birleştirme: `kur.py` (renk, buhar, yazılar) ve `bitir.sh` (müzik, çıktı). Metinsiz sahneler: `kaynak/sahne/`.
- Buhar: öteki daldaki `teslim/sicak-soguk/yapim/mev/a/buhar.mp4`. Logonun üzerine gelmez.
- Müzik: Mixkit 645 "Dreamy Jazz" (Francisco Alvear), 12. saniyeden. Kaynak satırı gerekmez.
