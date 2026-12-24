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
