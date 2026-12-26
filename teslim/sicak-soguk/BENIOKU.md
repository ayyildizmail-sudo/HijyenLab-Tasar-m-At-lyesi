# Kışın sıcak, yazın soğuk (Reels)
- `HijyenLab_Sicak_Soguk.mp4`: 10,6 sn, 1080x1920, sessiz. 25x30 rulo ıslak havlu; VOM, D Resort, Cotto paketleri.
- D Resort gerçek paket fotoğrafı. VOM ve Cotto logoları gerçek rulo paketine yerleştirilen tasarım örneği.
- Buhar: Mixkit 32101 (gerçek çekim). Yüzeyler: Poly Haven european_walnut_veneer_05, rough_linen (CC0). Üretim: HyperFrames (ücretsiz, yerel).
- Yazılar 1600 pikselin üstünde.

## Durum
Kullanıcı 24 Aralık 2026'da beğendi ("fena olmamış"), sonra kullanılmak üzere saklandı. Kullanılacağı zaman logolar ve renkler değiştirilecek.

## Logo ve renk değiştirme
1. `yapim/hazir2.py`: `logolu('vom',...)`, `logolu('cotto',...)` ve `kaydet(L('paket_d_resort.png')...)` satırlarında müşteriyi değiştir (logolar `rulo-havlu-bilgi-gorseli/urun-kutuphanesi/musteriler_20x25/`). Zemin renkleri `zemin(...)` satırlarında.
2. `yapim/yap.py`: aynı paket adlarını `B={...}` ve `u('...')` içinde değiştir, sayfayı kurar.
3. `yapim/cek2.sh`: videoyu üretir (içindeki klasör yolunu güncelle; `npm install hyperframes`, ücretsiz).

## Yeni yazılı hâli (26 Aralık 2026)
- `HijyenLab_Sicak_Soguk_Yeni_Yazi.mp4`: aynı video, ilk iki sahnenin yazıları değişti (büyük vurgu sözü, derece etiketi, hareketli harfler). Son sahne eski yazısıyla. Eski video aynen duruyor.
- Yapım: `yapim/yeni-yazi/`. Yazı hareketleri `cg-kit.js` (github.com/Aaryan6/ai-video-library, MIT). Yazı tipi bizim kendi yazı tipimiz.
- Yeniden üretmek için: `yapim/mev` klasörünü kopyala, içine `index.html` dosyasını, `a/` içine `cg-kit.js` dosyasını koy, `a/buhar.mp4` dosyasını 30 kare/sn ile `b/001.jpg`... olarak ayır, `cek.js` içindeki klasör yolunu güncelle ve çalıştır; çıkan `k/` karelerini ffmpeg ile bt709 renk ayarıyla birleştir.
