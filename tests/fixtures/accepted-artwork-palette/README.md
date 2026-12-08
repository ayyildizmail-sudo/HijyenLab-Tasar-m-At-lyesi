# Accepted artwork palette regression

Eski gerçek müşteri görseli testleri ürün sahibi kararıyla 8 Aralık 2026'da kaldırıldı. Bu testler artık gizli/çevrim dışı bir müşteri görseli istemez; ilgili ortam değişkeni ve kanıt dosyası kaldırıldı.

The application contains no customer name, file-name or fixed-count special case. Palette inference is performed locally, with no external image service, and does not rename, redraw, recolor or repair any pixels. These tests cover RGB shade/matte handling and combined front/rear count only, not physical Pantone or actual press separation.

Genuine blue/navy, pale blue, gray, black, white substrate, explicit colored ground, continuous gradients and source immutability have synthetic negative/regression tests in `tests/accepted-artwork-palette.test.cjs`. `synthetic-three-ink.png` in this folder is synthetic.
