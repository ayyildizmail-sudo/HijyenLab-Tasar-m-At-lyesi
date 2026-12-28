# Ücretsiz araçlar (27 Aralık 2026, kullanıcı onayladı)

Bulut makinesi yenilenince silinir, buradan yeniden kurulur. Modeller depoya konmaz.

| Araç | Lisans | İş | Not |
|---|---|---|---|
| Earshot (`git clone https://github.com/Leonxlnx/earshot`, sonra `pip install ./earshot`) | MIT | ses efekti | İstek kısa ve düz olmalı: "tearing paper", "cloth rustle". "foil packet" isteğine alakasız ses verdi; çıkan sesin adına her seferinde bak. |
| rembg'nin BiRefNet-general-lite modeli (`arka_plan_kes.py`) | MIT | arka plan kesimi | Resmin çevresinde boşluk olmalı, kenara dayanan paketi keser. isnet modeli beyaz pakette başarısız. Görsel başına ~10 sn. |
| Real-ESRGAN x4plus (`netlestir.py`, spandrel ile) | BSD-3 | 4 kat netleştirme | Logo ve küçük yazıyı orijinaliyle karşılaştır. 300 px görsel ~8 sn. |

Kurulum: `pip install onnxruntime pillow numpy spandrel` ve CPU için `torch`. Modeller `model/` içine: rembg ve Real-ESRGAN GitHub sürüm sayfalarından (`biref.onnx`, `x4plus.pth`).

## Ücretsiz kaynaklar (28 Aralık 2026, kullanıcı iletti)

- **Poly Haven** (polyhaven.com): gerçek mekân ve stüdyo ışığı; ahşap, mermer, kumaş dokuları. Ticari kullanım serbest, kaynak yazmak gerekmez.
- **incompetech.com**: müzik. CC BY 4.0 parçalarda paylaşım metnine kaynak satırı yazılır. Kullanmadan önce parçanın kendi lisansına bakılır.
