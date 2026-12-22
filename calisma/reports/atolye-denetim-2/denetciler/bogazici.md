# Tasarım Atölyesi denetimi: Boğaziçi Büyüme

**Tarih:** 22 Aralık 2026
**Denetlenen:** `cok-dil/` önizlemesi (yerel kopya, canlı önizlemeyle aynı), ana sitedeki çerçeve (`ana-sayfa/#hl-atolye-uygulama`, `ana-sayfa/en/#hl-atolye-uygulama`)
**Kanıt klasörü (ekran görüntüleri, JPG):** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/bogazici/` (aşağıda yalnızca dosya adı yazılıyor)
**Test betikleri ve metin çıktıları:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/bogazici/` (`a1.js` … `d6.js`, `o-*.txt`)

---

## Kimiz

- Türkiye pazarında B2B satış danışmanlığı yapıyoruz. Odağımız: müşterinin teklifi görüp **WhatsApp'tan satış ekibine ulaşması**, ekibin gelen mesajdan işi hemen kapatabilmesi, teklif akışında müşteri kaybının nerede olduğu.
- Bu yüzden en çok Türkçe akışa baktık (logo → teklif → WhatsApp / JPG, numune, tekrar sipariş). Yabancı dilleri yalnızca "iletişim kanalı kurala uyuyor mu" ve "teklif formu" açısından denedik (EN, DE, RU, AR).

## Nasıl denetledik

- **Araç:** Playwright + Chromium, tarayıcı yardımcısı `d5/ac.js` (dış istekleri keser; WhatsApp adresleri yakalanıp durduruldu, gerçek talep gitmedi). Ekran ölçeği 1.
- **Ekranlar:** telefon 390×844 ve 360×740 (dokunmatik öykünme), tablet 768×1024, masaüstü 1280×800/900.
- **Test logoları:** "TESTCO" PNG, şeffaf PNG, SVG, 24×12 px küçük, 80×40 px bulanık görsel, gürültülü fotoğraf (JPG).
- **Adımlar:** logo yükle → yerleşim onayı → arka yüz (boş) → koku (Diğer dahil) → teklif → il/ilçe → "Teklifi gör" → "WhatsApp'tan gönder" (telefonda ve masaüstünde) → JPG indirme → telefonda "Teklif görselini paylaş" (paylaşım menüsü öykünmesiyle). Ayrıca: baskısız ürün, oshibori (`&urun=OSHIBORI`), numune formu (TR ve EN), tekrar sipariş bağlantısı, taslak saklama + sayfayı yenileme, tarayıcı geri tuşu, yurt dışı teklif formu, ana sitedeki çerçeve.
- **Ölçümler:** WhatsApp mesaj metni (yakalanan `wa.me` adresi), düğme konumu/renk/boyut, sayfa kayması puanı (CLS: sayfa açılırken içeriğin ne kadar zıpladığı, 0,1 altı iyi), indirilen veri, yana taşma.
- **Önizlemede denenemeyenler:** talep kaydı (TR'de sunucuya talep gönderimi, yurt dışında "Send my quote request": önizlemede onay kutusu işaretlenemiyor, düğme kapalı kalıyor), koku istatistiği, logo arama, oshibori TL fiyatı (TCMB kuru dış istekle alınıyor). Gerçek iOS Safari, gerçek WhatsApp uygulaması ve gerçek paylaşım menüsü denenmedi.

---

## 9 Aralık bulguları bugün (önce → sonra)

Yalnız alanımıza (teklif akışı, WhatsApp, Türkiye satış metinleri, kurallarla çelişen sayı/süre) giren bulgular.

| Kod | 9 Aralık'ta | Bugün | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu TR 20.000 / YD 2 palet | TR: "Farklı koku en az 10.000 adet … Adedi 10.000 yap (40 koli)". EN/RU: "1 pallet (36 cartons = 9,000 pcs)". Diğer ürünlerde TR 20.000, DE 2 Palette (72 Kartons) | **Düzeldi** | `b1.js`; `tr-OSHIBORI-koku-diger.png`, `en-OSHIBORI-koku-diger.png`, `de-koku-diger.png` |
| Y1 | YD "Diğer" düğmesi "20.000 (50 koli)", metinle çelişiyor | EN "Set to 36 cartons (1 pallet)", DE "Auf 72 Kartons setzen (2 Paletten)", RU "Установить 36 коробок (1 паллет)" | **Düzeldi** | `b1.js` çıktısı |
| Y2 | YD'de Türkçe kalan metinler | EN, DE, RU, AR'da ilk ekran, "Logom yok", tasarım, arka yüz, koku, teklif adımlarında ekranda Türkçe sözcük yok. Konsolda hâlâ 2–6 "eksik çeviri" uyarısı var (gizli TR teklif metinleri: "Kargo Türkiye geneli fiyatla dahildir…", "Toplam (KDV hariç)") | **Düzeldi** (konsol uyarıları kalmış) | `c7.js` çıktısı |
| Y3 | Geri tuşu atölyeden çıkarıyor | Teklif adımında Geri → Koku → Tasarım (arka) → Tasarım (ön); son Geri'de "sayfadan ayrılıyorsunuz" uyarısı çıkıyor. Yazılan işletme adı korunuyor. Ana sitedeki çerçevede de Geri bir önceki adıma dönüyor | **Düzeldi** | `a4.js`, `c1.js` çıktısı; `geri-1…4.png` |
| Y4 | Açılışta zıplama (CLS 1,23 / 0,32) | CLS masaüstü 0,021, telefon 0,025, EN 0,000 | **Düzeldi** | `c8.js` çıktısı |
| Y5 | 159 istek, 2,3 MB | 19–20 istek, ama hâlâ yaklaşık 2,0–2,2 MB (en büyük: `hl-ertelenen-4.js` 764 KB, `hl-ertelenen-1.js` 537 KB) | **Kısmen** | `c8.js`, `c9.js` çıktısı |
| Y6 | Ana sitede sabit yükseklikli çerçeve, iç içe kaydırma, çerez bandı örtüyor | Çerçeve hâlâ sabit: telefonda 717 px (içerik teklif adımında 2.281 px), masaüstünde 900 px (içerik 2.146 px). Telefonda altta çerez bandı (83 px) + "Sayfaya devam et" + "Yardım ister misiniz?" çubuğu üst üste; teklif dökümü bunların arkasında kalıyor | **Duruyor** | `c1.js` çıktısı; `iframe-anasayfa-390-3-teklif.png` |
| Y7 | "Fiyatınız" başlığı var ama fiyat bilgi formundan sonra | Fiyat dökümü (ürün bedeli, klişe, kargo, toplam) koku seçiminden hemen sonra, kişisel bilgilerden **önce** görünüyor | **Düzeldi** | `o-tr-390.txt`; `tr-390-5-teklif.png` |
| O1 | TR numune formunda kargo bilgisi yok; "ekibimiz belirler" cümlesi | Değişmemiş: "Hangi ürün ve kokulardan numune gönderileceğini ekibimiz belirler." Kargonun bizden olduğu yazmıyor. EN'de "shipping is paid by the recipient" doğru | **Duruyor** | `a6.js`, `a8.js`; `tr-numune-form.png`, `en-numune-form.png` |
| O2 | 15 gün geçerlilik ekranda yok | Ekrandaki teklif sonucunda hâlâ yok; yalnız JPG'de ve WhatsApp mesajında ("Bu ön teklif 15 gün geçerlidir.") | **Duruyor** | `o-wa-390.txt`; `tr-390-6-sonuc-ilk.png`, `tr-1280-teklif.jpg` |
| O3 | "5200 adet", "(1 pallets)" | WhatsApp'ta "Adet: 5.200", JPG'de "5.200 adet", EN "36 cartons … (1 pallet)" | **Düzeldi** | `o-wa-390.txt`, `o-en.txt` |
| O4 | Müşteriye "istatistiğe kaydedildiği doğrulanamadı" gibi iç mesajlar | Koku kutusunda yalnız "Koku: Flambeau çiçeği · Kokuyu değiştir"; JPG indirildiğinde turuncu uyarı çıkmadı | **Düzeldi** (önizlemede) | `o-wa-1280.txt`; `tr-1280-7-wa-ekran.png` |
| O5 | Taslakla yenileyince tasarım adımına dönüyor, yanlış "Ürün değişti" | Aynı: teklif adımında yenileme → Tasarım adımı, "Ürün değişti. Korunan görselinizin…" ve iki onay düğmesi ("Bu yerleşimi onayla ve devam et", "Bu görünümü onayla · Arka yüze geç"). Bilgiler (ad, telefon, 8.000 adet, İzmir) korunuyor | **Duruyor** | `a5.js`; `taslak-yenile-ekran.png` |
| O6 | Kalite uyarısı onay düğmesinin altında; 25 MB model penceresi | Küçük görsel uyarısı hâlâ onay düğmesinin altında (düğme y=622, uyarı y=708). Gürültülü fotoğrafta "3 renkten fazla" kutusu artık "WhatsApp'tan görüşelim / Telefonla ara" düğmeleri veriyor (satış için iyi); 25 MB pencere çıkmadı. Onay düğmesi hâlâ uyarının üstünde ve etkin | **Kısmen** | `d1.js`; `yukle-kucuk_png.png`, `yukle-foto_jpg.png` |
| O7 | YD'de minimumun altı koli için anında uyarı yok | 10 koli yazınca hemen: "This is below 1 pallet (36 cartons). You can combine it with other products on the same pallet…" | **Düzeldi** | `c6.js`; `en-390-10koli.png` |
| O8 | Masaüstünde "Logo yükle" ilk ekranın altında | 1280×800'de düğme y=942 (ilk ekran 800); telefonda y=418 (ilk ekranda) | **Duruyor** (masaüstünde) | `c9.js`; `tr-1280-ilk.png` |
| O9 | Üç eşit düğme; WhatsApp yolu üç elle adım | Toplamın hemen altında tek yeşil ana düğme "WhatsApp'tan gönder"; JPG, kod, düzenle ikincil. Masaüstünde JPG kendiliğinden iniyor ve pencere ataçla eklemeyi anlatıyor. Telefonda ise görsel mesaja girmiyor (bkz. yeni bulgu B3) | **Kısmen** | `a3.js`, `c2.js`; `tr-1280-7-wa-ekran.png` |
| O11 | WhatsApp mesajında "Ürün bedeli" yok | Hâlâ yok: Klişe, Kargo, Toplam var; ürün bedeli/birim fiyat yok. Ayrıca teslimat ili de yok (bkz. B4) | **Duruyor** | `o-wa-390.txt` |
| D5 | Kargo satırında "Kargo" sözcüğü yok | Baskılıda düzelmiş ("Kargo · İstanbul"). **Baskısızda** satır etiketsiz: ön tabloda "Türkiye geneli · Bodrum teslimatta ücretsiz 200,00 TL", sonuçta yalnız "200,00 TL" | **Kısmen** | `b4.js`; `tr-baskisiz-sonuc.png` |
| D7 | YD formunda ülke tarayıcı diline göre kendiliğinden seçili | EN, DE, AR, RU'da "United States" (tarayıcı dili en-US iken) seçili geliyor; WhatsApp mesajına da "Country: United States" yazılıyor | **Duruyor** | `c4.js`, `c6.js` |
| D8 | Çerçevede atölye kendi başlığını tekrar gösteriyor | Çerçeve içinde şirket başlığı yok; içerik doğrudan "Tasarım · Koku · Teklif" ile başlıyor | **Düzeldi** | `c1.js` çıktısı |
| D9 | Oshibori "Beyaz için 3.000, renkli için 3.000" | "Beyaz zeminde en az 3.000 adet · 250 adet / koli." | **Düzeldi** | `b2.js` çıktısı |
| D6 | Galeride gerçek otel markası | Kullanıcı kararı (15.12): bunlar gerçek müşteri işi. Atölyede başlık hâlâ "TASARIM ÖRNEKLERİ"; ana sitedeki "Müşterilerimiz için ürettiklerimizden" ifadesi burada yok | **Kısmen** (bkz. B9) | `tr-1280-ilk.png` |

**9 Aralık tavsiyeleri (alanımızdakiler):** 1 fiyat önce → yapılmış. 2 tek kapanış düğmesi → yapılmış, telefonda görsel tek adımda gitmiyor. 3 teklif ekranında teslim tarihi ve geçerlilik → yapılmamış. 4 numuneyi teklif sonucunda önerme → yapılmamış (sonuç ekranında "numune" sözcüğü hiç geçmiyor). 5 güven satırı ("Üyelik yok · Ücretsiz · Bağlayıcı değil") → atölyede yok. 6 "2 saat içinde tasarım kontrolü" sözü → atölyenin hiçbir metninde yok. 7 kalite uyarısını eyleme dönüştürme → çok renkte yapılmış, küçük görselde yok. 11 YD minimumu adetle → yapılmış ("1 pallet = 14,400 pcs").

---

## Yeni bulgular

### Yüksek

**B1. Türkçe baskısız teklifte teslim "25 takvim günü" yazıyor; kural baskısızda 5 gün.**
- Adres: `cok-dil/?lang=tr` → "Nasıl istersiniz?" Baskısız → "Fiyatı gör" → il Ankara.
- Ekranda: "Ankara için kargo bedeli teklif toplamına dahil edilmiştir. Tahmini teslim: 25 takvim günü. Başlangıç tarihi siparişte teyit edilir." İl seçmeden önce de aynı 25 gün yazıyor. Baskısız seçilince ilk ekrandaki tarih satırı da kayboluyor; 5 gün hiçbir yerde yazmıyor. (Yurt dışı tarafı doğru: "Baskısız ürün: palet bazında, 5 günde hazır.")
- Neden önemli: baskısız ürünün en güçlü satış cümlesi hızdır; müşteri 25 gün görüp vazgeçebilir.
- Kanıt: `b4.js`, `b5.js` çıktısı; `tr-baskisiz-sonuc.png`.
- Öneri: baskısız seçiliyken TR teklif metni "Tahmini teslim: yaklaşık 5 gün" olsun; ilk ekranda da baskısıza göre tarih yazsın. WhatsApp mesajına ve JPG'ye de aynı süre girsin.

**B2. Yabancı dillerde WhatsApp ve telefon öne çıkıyor; kural yabancı dilde e-posta, telefon yalnız altbilgide.**
- Adres: `cok-dil/?lang=en` (DE, AR, RU aynı).
- Görülen: (a) Her adımda alttaki sabit "Would you like some help?" çubuğunda yeşil WhatsApp ve **telefonla arama** (`tel:+905425699869`) düğmeleri. (b) Teklif formunda "Send my quote request"in hemen altında tam genişlikte yeşil **"Ask on WhatsApp"**; onay kutusu işaretlenene kadar ekrandaki tek etkin büyük düğme bu. (c) Numune formunun tek gönderme düğmesi **"Send via WhatsApp"**. (d) Çok renkli logoda "Let's talk on WhatsApp" ve **"Call us"**.
- Kanıt: `a8.js`, `c4.js`, `d2.js` çıktısı; `de-390-gonder-wa.png`, `en-numune-form.png`, `en-foto-uyari.png`.
- Öneri: YD'de sabit yardım çubuğu yalnız e-posta düğmesi göstersin (telefon ikonunu kaldırın). Teklif formunda "Ask on WhatsApp" yerine "E-posta ile sor" (mailto, konu ve ürün bilgisi hazır). YD numune formu e-posta ile gönderilsin. "Call us" yerine "E-posta ile yazın". Telefon numarası yalnız sayfa altında kalsın.

**B3. Telefonda "WhatsApp'tan gönder" tasarım görselini göndermiyor; satış ekibi logoyu ve tasarımı görmüyor.**
- Adres: `cok-dil/?lang=tr`, 390 px dokunmatik → logo → teklif → "Teklifi gör" → "WhatsApp'tan gönder".
- Ölçülen: düğme doğrudan `wa.me/905425699869?text=…` açıyor; mesajda yalnız yazı ve "Teklif kodu: HL-BACJL4" var. Görseli göndermek için ayrı, ince "Teklif görselini paylaş" düğmesi var (15 px yazı, beyaz zemin, yeşil düğmenin altında). Müşteri büyük ihtimalle yalnız yeşile basacak.
- Teklif kodu tarayıcıda rastgele üretiliyor (`reorder.js`); TR'de WhatsApp yolu sunucuya hiçbir şey kaydetmiyor. Yani ekip "HL-BACJL4" ile tasarımı hiçbir yerde açamaz (canlıda sunucu kaydı bu yola bağlanırsa durum değişir; önizlemede denenemedi). Tekrar sipariş ekranındaki "Ekibimiz teklif kodunu önceki tasarımınızla eşleştirir" sözü de buna dayanıyor.
- Kanıt: `a3.js`, `c2.js` çıktısı; `tr-390-paylas-ekran.png`. Paylaşım menüsü öykünmesinde "Teklif görselini paylaş" hem JPG'yi hem aynı metni gönderiyor (çalışıyor).
- Öneri: telefonda dosya paylaşımı destekleniyorsa yeşil ana düğme doğrudan paylaşım menüsünü (JPG + mesaj birlikte) açsın; desteklenmiyorsa bugünkü `wa.me` yoluna düşsün. Mesaja tekrar sipariş bağlantısını da ekleyin, ekip ürün/koku/adedi tek dokunuşla görsün.

### Orta

**B4. WhatsApp teklif mesajında teslimat ili ve ürün bedeli yok.**
- Yakalanan mesaj: "İşletme / Yetkili / Telefon / Ürün / Adet: 5.200 / Koku / Klişe bedeli: 2.000,00 TL / Kargo: 2.600,00 TL / Toplam (KDV hariç): 19.680,00 TL / Bu ön teklif 15 gün geçerlidir. / Teklif kodu". İl (İstanbul) yazmıyor; kargo tutarının neye göre olduğu anlaşılmıyor. Muğla/Bodrum seçiminde kargo 0,00 TL; ekip bunun nedenini mesajdan göremez.
- Kanıt: `o-wa-390.txt`, `d4.js`.
- Öneri: mesaja "Teslimat: İstanbul" (ve ilçe varsa) ve "Ürün bedeli: 5.200 × birim = …" satırını ekleyin; "Tahmini teslim: yaklaşık 25 gün" satırı da işe yarar.

**B5. Tekrar sipariş ekranı 20 günü söylemiyor; hemen altında 25 gün yazıyor.**
- Adres: teklif sonucundaki tekrar sipariş bağlantısı (`…/cok-dil/?lang=tr#tekrar=…`).
- Ekranda: "Tekrar sipariş · HL-… · Yeni adet · WhatsApp ile tekrar sipariş ver" kutusunun hemen altında "Bugün onaylarsanız tahmini teslim: 16 Ocak 2027 (25 takvim günü)." Kural: tekrar sipariş 20 gün. Tekrar sipariş mesajında süre hiç yok.
- Kanıt: `b6.js` çıktısı; `tekrar-1.png`.
- Öneri: tekrar sipariş kutusunda "Tahmini teslim: yaklaşık 20 gün" yazsın, alttaki 25 gün satırı bu modda gizlensin.

**B6. Teklif sonucunda satışı kapatan güven bilgileri yok.**
- Sonuç ekranında (390 px ilk görünüm ve tamamı) şunlar yok: geçerlilik süresi (O2), tahmini teslim tarihi, "Tasarımcımız 2 saat içinde kontrol eder" sözü (kuralda kalıyor, atölyenin hiçbir metninde geçmiyor), ücretsiz numune önerisi (numune formu tasarım başlayınca sayfadan kalkıyor; sonuç ekranında "numune" sözcüğü 0 kez geçiyor).
- Kanıt: `o-wa-390.txt` (sonuç metni), `tr-390-6-sonuc-ilk.png`; `grep "2 saat"` atölye dosyalarında sonuç vermedi.
- Öneri: toplamın altına tek satır: "Teklif 15 gün geçerli · Tahmini teslim yaklaşık 25 gün · Tasarımınızı 2 saat içinde kontrol ediyoruz". Yeşil düğmenin altına küçük bir "Karar vermeden önce ücretsiz numune isteyin" bağlantısı.

**B7. TR numune formu işletme adını sormuyor; kargo bilgisi yok.**
- Form alanları: Ad soyad, Telefon, Adres, ürünler, koku. B2B numune talebinde işletme adı yok; WhatsApp mesajı "Ad soyad: … Telefon: … Adres: …" ile gidiyor. Kargonun bizden olduğu yazmıyor (O1).
- Kanıt: `a6.js` çıktısı (yakalanan mesaj); `tr-numune-form.png`.
- Öneri: "İşletme adı" alanı ekleyin ve mesaja yazın. Açıklamaya "Ücretsiz · kargo bizden" ekleyin (kargo günü yazmayın). "Ekibimiz belirler" cümlesini "Seçiminize göre numune kutunuzu hazırlıyoruz" yapın.

**B8. Ana sitedeki çerçevede telefonda teklif dökümü alttaki üç katmanın arkasında kalıyor.** (Y6'nın satışa etkisi)
- 390 px, `ana-sayfa/#hl-atolye-uygulama` → teklif adımı: ekranın alt ~190 px'ini çerez bandı + "Sayfaya devam et" + "Yardım ister misiniz?" kaplıyor; "Ürün bedeli 15.080,00 TL" satırı yarıda kesiliyor.
- Kanıt: `iframe-anasayfa-390-3-teklif.png`.
- Öneri: telefonda atölyeyi tam sayfa açın (onaylı "yayından sonra ilk ay" maddesi 28). O zamana kadar çerez bandı atölye görünürken küçülsün, "Sayfaya devam et" teklif adımında gizlensin.

### Düşük

**B9. Galeri başlığı müşteri işini söylemiyor.** Atölyede "TASARIM ÖRNEKLERİ" yazıyor. Kullanıcı kararına göre bunlar gerçek müşteri işi; ana sitedeki "Müşterilerimiz için ürettiklerimizden" ifadesi burada da kullanılırsa güven artar. Kanıt: `tr-1280-ilk.png`.

**B10. Baskısız teklifte kargo satırının etiketi yok.** Sonuçta "200,00 TL" tek başına duruyor (D5 baskısızda). Kanıt: `tr-baskisiz-sonuc.png`. Öneri: "Kargo · Ankara".

**B11. Oshibori adı kurala uymuyor (RU/EL/BG/AR).** Ürün seçicide "Oshibori · Хлопковое полотенце…", "Oshibori · Βαμβακερή…", "Oshibori · Памучна…" Latin harfle; aynı sayfada minimum metni doğru ("Осибори (oshibori)"). AR'da hiçbir yerde "أوشيبوري (Oshibori)" yok, yalnız "Oshibori". Kanıt: `d6.js` çıktısı (`?lang=ru&urun=OSHIBORI` vb.). Öneri: ürün seçici adını da kuraldaki yazımla verin.

**B12. EN çok renk mesajında dil hatası.** "My design 4 print colours. I would like to discuss…" (fiil eksik: "My design has 4 print colours"). Kanıt: `d2.js` çıktısı. (B2 uygulanırsa bu mesaj e-postaya taşınmalı.)

**B13. Oshibori TR'de teslim süresi yazmıyor.** `?lang=tr&urun=OSHIBORI` ilk ekranda "Oshibori için teslim tarihi sipariş aşamasında teyit edilir." Kural TR teslimi "yaklaşık 25 gün" diyor, oshibori için istisna yok. Bilinçli bir karar değilse "yaklaşık 25 gün" yazılsın. Kanıt: `b2.js` çıktısı.

**B14. Sonuç ekranındaki "Gönderim yapılmadı." ifadesi satış açısından soğuk.** Müşteri "bir şey mi bozuldu?" diye düşünebilir. Öneri: "Teklifiniz hazır. WhatsApp'tan bize gönderin, hemen dönelim." Kanıt: `tr-390-6-sonuc-ilk.png`.

---

## Güçlü yönler

- Fiyat dökümü artık kişisel bilgiden önce görünüyor; müşteri fiyatı görüp sonra bilgi veriyor (Y7 düzeldi). Dönüşüm için en önemli değişiklik bu.
- Sonuçta tek, net, WhatsApp yeşili ana düğme var; masaüstünde JPG kendiliğinden iniyor, açılan pencere "ataç ile ekleyin" diye adım adım anlatıyor ve mesaj düzenlenebiliyor (`tr-1280-7-wa-ekran.png`).
- WhatsApp numarası (905425699869) her yerde aynı ve telefon numarasıyla tutarlı; mesajda işletme, yetkili, telefon, adet, koku, toplam, 15 gün geçerlilik ve teklif kodu var. Sayılar artık Türkçe biçimde ("5.200").
- Türkçede WhatsApp ve telefon gerçekten birinci kanal: her adımda sabit yardım çubuğu, çok renkli logoda "WhatsApp'tan görüşelim / Telefonla ara".
- Minimumlar kurala uygun: TR rulo 5.200, katlı 5.000, mendil 10.000, oshibori 3.000; özel koku TR 20.000 / oshibori 10.000; YD 1 palet, özel koku 2 palet / oshibori 1 palet. Tekrar siparişte minimum altı adet engelleniyor ("En az 5.200 adet sipariş verilebilir.").
- Bodrum teslimatı ilçe seçimiyle doğru çalışıyor: kargo 0,00 TL ve "Fabrikamız Bodrum'da olduğu için teslimat tarafımızdan ücretsiz" açıklaması.
- Geri tuşu adım adım geri gidiyor, sayfadan çıkarken uyarı veriyor; sayfa zıplaması bitti (CLS 0,02).
- Telefon numarası doğrulaması iyi: "123" ve "abc" reddediliyor, sabit hat ve +90 kabul ediliyor.
- Hiçbir ekranda (360, 390, 768, 1280) yana taşma yok.
- İndirilen teklif JPG'si profesyonel: teklif kodu, tarih, 15 gün geçerlilik, ödeme koşulu, 25 takvim günü teslim, KDV notu (`tr-1280-teklif.jpg`).

## Puan

**7 / 10**

- 9 Aralık'ın kritik ve yüksek bulgularının çoğu (K1, Y1, Y2, Y3, Y4, Y7) gerçekten düzelmiş; teklif akışı belirgin biçimde daha satış odaklı.
- Puanı düşürenler: iki kesin kural çelişkisi (B1 baskısız 25 gün, B2 yabancı dilde WhatsApp/telefon), telefonda WhatsApp'a tasarım görselinin gitmemesi (B3; Türkiye'de satışın çoğu buradan gelecek), çerçevede telefon deneyimi (Y6) ve hâlâ eksik güven bilgileri (O2, B6).

## Tek cümlelik görüş

Atölye artık fiyatı önce gösterip tek yeşil düğmeyle WhatsApp'a bağlayan iyi bir satış aracı; ama baskısızda 5 gün yerine 25 gün yazması, yabancı dillerde e-posta yerine WhatsApp/telefon göstermesi ve telefonda tasarım görselinin satış ekibine gitmemesi yayından önce düzeltilmeli.
