# HijyenLab · Yayın provası (deneme sitesi, yaklaşık 15 dakika)

Ne zaman: yayından 1 gün önce, deneme sitesinde (staging), kurulum bittikten sonra. WEBMASTER_TALIMATI 1.10.
Nasıl: gizli pencere. Çerez şeridinde her zaman "Reddet" deyin (deneme trafiği ölçüme karışmasın).
Her kutuyu işaretleyin. İşaretlenemeyen satırı kısa notla yayın sorumlusuna iletin.

Diller: tr, en, de, fr, es, ru, ro, ar, el, bg, it (11 dil).
Not: Atölye yalnız www.hijyenlab.com içinde açılır. Deneme sitesinde atölye kutusu boşsa atölye maddelerini
doğrudan https://atolye.hijyenlab.com/?lang=tr ve https://atolye.hijyenlab.com/yd/?lang=<dil> adresinde deneyin.

## 1. Klavye ve telefon (3 dk)

- [ ] Telefonda (ya da 390 px genişlikte) ana sayfada Tab ile baştan sona gezinin: odak her zaman görünüyor, alt şeridin arkasında kalmıyor.
- [ ] "Ürünler" menüsü Tab ve Enter ile açılıyor; 6 ürün bağlantısına Tab ile ulaşılıyor.
- [ ] Belge şeridi (ISO ve diğer belgeler): telefonda ilk rozet (ISO 9001) soldan kesilmeden görünüyor; şerit kaydırılınca bütün rozetler görünüyor.
- [ ] Tablet genişliğinde (768 px) ana sayfa ve bir ürün sayfası: menü, kartlar ve atölye kutusu taşmıyor, yana kayma yok.

## 2. Menü ve diller (4 dk)

- [ ] "Ürünler" menüsündeki 6 bağlantı her dilde açılıyor (404 yok, doğru dilde sayfa): tr, en, de, fr, es, ru, ro, ar, el, bg, it.
- [ ] Her dilde bir ürün sayfası açılıyor; başlık, görseller ve alt bilgi o dilde (11 dil).
- [ ] hreflang: bir ana sayfa ve bir ürün sayfasının kaynağında 11 dil + x-default satırı var; her adres açılıyor.
- [ ] og:image: Facebook Sharing Debugger'da (developers.facebook.com/tools/debug) TR ve EN ana sayfa ile bir ürün sayfası doğru görseli ve başlığı gösteriyor. (Deneme sitesi dışarıya kapalıysa bu maddeyi yayın günü yapın.)

## 3. Atölye, teklif, numune, WhatsApp (5 dk)

- [ ] Atölyeyi başlatın ve teklif adımına kadar gidin; bunu her dilde bir kez yapın (tr, en, de, fr, es, ru, ro, ar, el, bg, it).
- [ ] Yurt dışı akışında (TR dışındaki 10 dil) "3,000 pieces" ya da benzeri adet uyarısı ÇIKMIYOR. Yurt dışında en az sipariş 1 palettir.
- [ ] Tarayıcının Ağ (Network) sekmesinde atölye boyunca /api/logo-restoration ve /api/logo-source-search istekleri YOK.
- [ ] Atölye logo yüklemeden teklif adımına kadar hatasız ilerliyor.
- [ ] Numune formu (atölyenin açılış ekranında, "Ücretsiz numune isteyin"): alanları doldurun, en az bir ürün işaretleyin, gönderin. Türkçede WhatsApp, diğer dillerde e-posta uygulaması dolu mesajla açılıyor. Mesajı müşteri kendisi gönderir; onay yazısı çıkmaz ve talep panele düşmez.
- [ ] WhatsApp geçişi: ana sayfadaki WhatsApp düğmesi ve atölyedeki WhatsApp adımı, dolu mesajla WhatsApp'ı açıyor.

## 4. Erişilebilirlik (1 dk)

- [ ] axe DevTools (tarayıcı eklentisi) ile TR ve AR ana sayfa ve bir ürün sayfasını tarayın: "Critical" ve "Serious" hata yok.

## 5. Sunucu (2 dk, komut satırı)

- [ ] 301 tek adım (canlı sitede, WEBMASTER_TALIMATI 1.11): `curl -sI http://hijyenlab.com/en/` → tek `301`, `location: https://www.hijyenlab.com/en/`. `curl -sIL http://hijyenlab.com/ | grep -ci "^location"` → `1`.
- [ ] Güvenlik başlıkları: `curl -sI https://www.hijyenlab.com/` (deneme sitesinde kendi adresiyle) çıktısında `strict-transport-security`, `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN`, `referrer-policy: strict-origin-when-cross-origin` var.
- [ ] Bir resim adresinde `curl -sI` çıktısında "max-age=A10368000" YOK.
- [ ] Atölye: `curl -sI "https://atolye.hijyenlab.com/?lang=tr"` çıktısında `x-robots-tag: noindex` var (WEBMASTER_TALIMATI 0.9).
