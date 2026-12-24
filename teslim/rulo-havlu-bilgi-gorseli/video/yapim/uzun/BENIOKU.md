# Uzun videolar
- `motor.py`: ortak motor (gerçek fotoğraf parçaları, kamera, gölge, yazı).
- `imza.py` Her Markanın İmzası (17 sn), `bin.py` Bir Misafir Bin Misafir (18 sn), `gun.py` Sabahtan Geceye (20 sn).
- `bos20.png`: "LOGONUZ" yazılı boş 20×25 paketi.
- Üretim: önce `node yz.js` (yazılar), sonra `python3 imza.py 0 1` (tüm kareler), ardından ffmpeg ile 30 fps birleştirme.

## İnsanlı filmler (`insan.py`: yol, sicak, un; 24 fps)
İnsan çekimleri Coverr ücretsiz arşivinden (coverr.co/license: ticari kullanım ve kurgu serbest, atıf gerekmez; ham dosyalar dağıtılamaz, bu yüzden depoya konmadı). Paket ve havlular kullanıcının fotoğraflarından. Kullanılan çekimler:
- yolcu23: coverr-traveler-unloading-luggage-from-car
- yolcu13: coverr-ready-for-takeoff-traveler-with-suitcase
- yolcu1: coverr-waiting-for-check-in-hotel-lobby-scene
- yolcu0: coverr-travelers-pause-texting-while-waiting
- yolcu2: coverr-traveler-texting-in-hotel-hallway
- sahil45: coverr-woman-wearing-a-hat-on-the-beach-9589
- sahil42: coverr-woman-wearing-straw-hat-on-the-beach-9623
- sahil46: coverr-woman-walking-near-the-sea-6094
- sahil43: coverr-woman-wearing-a-hat-on-a-beach-1275
- sofra43: coverr-rubbing-hands-with-flour-661
- sofra42: coverr-picking-up-flour-3571
- sofra44: coverr-clapping-hands-covered-in-flour-460

`el.py` + `elfilm.py`: arşivdeki kart tutan elde (Coverr: coverr-online-shopping-with-credit-card) kart yerine gerçek 7×12 paket oturtulur.

Elde paket: `gpaket.py` dokunulmamış gerçek fotoğrafı (onceki_paket_muyessera.jpg) kendi kenarıyla keser, `el.py` büküp ele oturtur. Düzleştirilmiş kesimle yapılan ilk deneme (Paket_Elde_Deneme) yapay bulundu.

- `insan.py dilim`: Ye Sev Tekrarla (22 sn, Marriott 20×25). Coverr: teenage-girl-eating-pizza-3574, woman-eating-pizza-2543, a-loving-couple-playing-a-finger-wrestling-game-in-a-caf-29.
- `koku.py`: Gözünüzü Kapatın (25 sn, 4 koku; havlu buğulu camı siler). Coverr: coverr-an-attractive-girl-smiling-at-the-camera-1013 (açılış), rain-on-a-red-flower-6463, indian-tea-plantations-4182, hand-picking-up-tangerines-4249, squeezing-a-lemon-531.
- Kural: videolarda İngilizce kelime olmaz (paket baskısı ve arka plan dahil).

## eller.py (gerçek eller, gerçek ürün)
`python3 eller.py pizza|bahce bas adim`. El görüntüsü kullanıcının kendi videosudur (altın desenli rulo paket: açma 340-406, havluyu yayma 480-560, el/kol silme 834-990. kareler). Yüz yok.
Coverr: homemade-pizza-2472 (pz0), woman-making-a-dough-2982 (pz28), a-man-grates-parmesan-cheese-6573 (pz35), ayrıca ko6, ko35, ko70, ko95. Ham dosyalar depoya konmaz.

## Ücretsiz yapay zekâ ile insan + havlu (HijyenLab_Kadin_Havlu_Deneme.mp4)
Hugging Face bedava hesabı, özel bağlayıcı: `https://huggingface.co/mcp?login&gradio=Upsampler/qwen-image-edit,mcp-tools/wan-2-2-first-last-frame`. Hazır "Hugging Face" bağlayıcısı araç çalıştırmaz.
1. Stok kare (ye30, 221. kare) dikey kırpılır, qwen-image-edit ile pizza yerine beyaz havlu konur (steps 4, seed 7).
2. Aynı kareden ikinci duruş üretilir (seed 11).
3. wan first-last-frame iki kare arasını 4 sn videoya çevirir (steps 6, 480×848), sonra ffmpeg ile 1080×1920.
Bedava pay günde 5 dakika. Yalnız ürün fotoğrafı ve stok kare yüklenir.

## HijyenLab_Pizza_Elle_Yenir.mp4 (elle.py)
Kadın sahnesinde havlu dokusu kullanıcının gerçek kumaş fotoğrafından işlenir: yap.py (kesim ve yerleştirme), qwen ile harmanlama, doku.py + anaA.py (delikli doku). Yüz ifadesi değişmesin diye wan'a başlangıç ve bitiş olarak aynı kare verilir.

## HijyenLab_Koku_Paketten_Cikiyor.mp4 (parca.py + kokucik.py)
Paket ve havlu gerçek fotoğraf; paket ağzından yırtılır, içinden çiçek/çay/mandalina/limon akar. Meyve ve çiçek parçaları (par/) Z-Image ile üretildi, limon mandalinadan renklendirildi, çay yaprağı narenciye yaprağından biçimlendirildi.
