# Yabancı ziyaretçiden Türkçe fiyatları gizleme: ön yüz görüşü

Yazan: bağımsız yazılımcı 1 (ön yüz / tarayıcı tarafı)
Tarih: 11 Aralık 2026

## Kısa cevap

Bugün yabancı dildeki atölye fiyatı **ekranda göstermiyor ama gizlemiyor**. Fiyatlar 11 dilin hepsinde aynı dosyalarla ziyaretçinin bilgisayarına gönderiliyor; yabancı dilde yalnızca "görünmez" yapılıyor. Bir de adres çubuğuna `?lang=tr` yazmak fiyatların tamamını açıyor. Ekranda göstermemek kolay. Ama tarayıcıya giden her bilgiyi meraklı biri görebilir. Gerçekten gizlemenin tek yolu, fiyatların yabancı ziyaretçinin tarayıcısına **hiç gönderilmemesi**.

---

## 1. Şu anki durum: yabancı ziyaretçi fiyatı hangi yollarla görebilir?

İncelediğim kopya: `cok-dil/` klasörü (canlıdaki atölyenin aynısı).

### a) Dili Türkçeye çevirerek (en kolay yol, herkes yapabilir)
- Dil yalnızca adresteki `?lang=xx` ile seçiliyor (`i18n/i18n.js`, `pick` işlevi). Ziyaretçi adresteki `lang=en` yazısını `lang=tr` yapınca Türkçe atölye bütün fiyatlarıyla açılıyor. Bunu hiçbir şey engellemiyor.
- Atölye iframe içinde açıldığında adres görünmez. Ama atölyeyi yeni sekmede açmak (ör. sağ tık > "çerçeveyi yeni sekmede aç") birkaç saniye sürer.
- Ana sitenin dil menüsünden Türkçeye geçen yabancı ziyaretçi de Türkçe ana sayfayı ve `?lang=tr` ile açılan atölyeyi görür (`ana-sayfa/index.html` içindeki iframe adresi `cok-dil/?lang=tr`).

### b) Adressiz giriş: dil tahmini Türkçeye düşüyor
- Adreste `?lang` yoksa atölye tarayıcının diline bakıyor. Bu dil 11 dilden biri değilse (ör. Hollandaca, Lehçe, Çince, Japonca) **Türkçe açılıyor ve fiyat gösteriyor**. Geçersiz bir `?lang` değeri de (ör. `?lang=nl`) Türkçe açılıyor.
- Yani atölyeye doğrudan `atolye.hijyenlab.com/cok-dil/` adresinden gelen birçok yabancı, hiçbir şey yapmadan fiyatları görür.

### c) Sayfa kaynağına / JS dosyalarına bakarak (meraklı biri)
Yabancı dilde de aynı dosyalar yükleniyor. Fiyatlar bu dosyaların içinde açıkça yazılı:
- `product-catalog.js`: her ürünün birim fiyatı (ör. BM12 beyaz 2,90 TL, renkli 3,30 TL; BM11 3,50/4,00; BM13 3,80/4,30; BM15 2,50/3,00; BM21 1,40; BM545 2,40/2,90), klişe başına ücret, koli başına kargo ve minimum adetler.
- `heater-offer.js` ve `heater-product.js`: ısıtıcı için `360 $`, havluyla birlikte `324 $`, kargo `350 TL`.
- `index.html`: sayfanın içinde bile "2,90 TL/adet; renkli 3,30 TL/adet" gibi metinler duruyor.
- Yabancı dilde bunlar yalnızca CSS ile görünmez yapılıyor (`foreign-market.css`: `.hl-foreign ... .heaterPrice {display:none}`). Tarayıcının "İncele" aracını açıp bir satırı silen biri fiyatı ekranda görür. "Sayfa kaynağını görüntüle" ya da dosyayı açmak da yeter.

### d) Kaynak kod deposu ve önizleme
- Önizleme GitHub Pages'te (`ayyildizmail-sudo.github.io/...`) yayında. GitHub Pages çoğu zaman kaynağı **herkese açık** bir depodan yayınlar. Depo açıksa, fiyat dosyaları ve geçmiş fiyat değişiklikleri (yorum satırlarındaki "29 Ekim 2026 kullanıcı fiyat onayı" gibi notlar dahil) internette herkese açık demektir. Bunu kontrol ettirmenizi öneririm.
- Önizleme adresi arama motorlarına da düşebilir. Sayfada "dizine ekleme" (noindex) işareti göremedim.

### e) Dolaylı yollar
- Türkiye'deki bir müşteri ya da aracı, atölyeden indirdiği **Türkçe teklif görselini** veya WhatsApp mesajını yabancıya iletebilir. Bunu teknik olarak engellemek mümkün değil.

**Özet:** Bugünkü koruma "dikkatsiz ziyaretçi görmez" seviyesinde. Adresi değiştiren, tarayıcı dili Türkçeye düşen ya da kaynağa bakan herkes fiyatı görür.

---

## 2. Seçenekler

### Seçenek A: Ön yüzde sıkılaştırma (sunucu yok, ücretsiz)
**Ne yapılır**
- Adreste dil yoksa veya dil tanınmıyorsa **Türkçe değil İngilizce** açılsın. Böylece Türkçe açılış yalnızca bilerek `?lang=tr` yazanlara kalır.
- Yabancı dildeki atölyede dil değiştirme seçeneği olmasın (bugün de yok, öyle kalsın).
- Yabancı dildeki iframe adreslerinde Türkçeye giden bağlantı bulunmasın.
- Önizleme adresine "arama motoru dizine eklemesin" işareti konsun. Kaynak deposu açıksa gizli yapılsın (ya da yayın başka yerden yapılsın).
- Kaynak koddaki fiyat geçmişi notları temizlensin.

**Ne kadar korur:** Kolay görünmez. Ama meraklı biri `?lang=tr` yazarak ya da JS dosyalarına bakarak yine bulur.
**Müşteri deneyimi:** Etkisi yok. Hatta tarayıcısı Hollandaca olan biri Türkçe yerine İngilizce görür, bu daha iyi.
**İş yükü:** Atölye ekibi (birkaç saatlik iş). Webmaster'a bir iş düşmez.
**Maliyet:** Ücretsiz.

### Seçenek B: İki ayrı atölye paketi: yabancı paket fiyatı hiç içermez (sunucu yok, ücretsiz)
**Ne yapılır**
- Atölye iki ayrı adreste yayınlanır:
  - Türkçe atölye fiyatlı: ör. `atolye.hijyenlab.com/tr/`.
  - Yabancı atölye: ör. `atolye.hijyenlab.com/intl/?lang=en`. Bu pakette fiyat dosyası, fiyat rakamları ve Türkiye'ye özel hesaplar **hiç yoktur**. Ürün bilgileri (ölçü, koli içi adet, minimum palet) kalır, rakam olarak fiyat kalmaz.
- Yabancı pakette `?lang=tr` yazılırsa Türkçe çeviri açılabilir, ama fiyat açılmaz, çünkü fiyat o pakette yoktur. Türkçe adres ayrıca bilinmedikçe fiyata ulaşılmaz.
- Webmaster yabancı dildeki 10 ana sayfanın iframe adresini yeni yabancı adrese çevirir. Türkçe ana sayfa olduğu gibi kalır.

**Ne kadar korur:** Yabancı atölyeden fiyatı görmek **teknik olarak imkânsız**, çünkü bilgi orada yok. Ama Türkçe atölye herkese açık kalır. Türkçe ana sayfaya geçen ya da Türkçe adresi bilen biri yine görür (bkz. Seçenek C ve bölüm 4).
**Müşteri deneyimi:** Yabancı müşteri bugünkü gibi "teklif isteyin" akışını görür, bir değişiklik hissetmez.
**İş yükü:** İkisi de. Atölye ekibi paketleri ayırır, yabancı paketin fiyat içermediğini otomatik bir kontrolle doğrular (orta büyüklükte iş, birkaç gün). Webmaster 10 iframe adresini değiştirir (kısa iş).
**Maliyet:** Ücretsiz. Statik barındırma yeterli, sunucu gerekmez.

### Seçenek C: Fiyatı sunucu hesaplasın, tarayıcıya yalnız sonuç gitsin (sunucu gerekir)
**Ne yapılır:** Fiyat listesi hiçbir pakette bulunmaz. Türkçe atölye "şu ürün, şu adet" bilgisini küçük bir sunucu işlevine sorar, cevap olarak yalnızca o teklifin tutarını alır. Sunucu, isteğe göre (ör. ülke bilgisi, giriş kodu, Türkiye IP'si) cevap verip vermemeye karar verebilir.
**Ne kadar korur:** Fiyat listesinin tamamı hiç sızmaz. Ama Türkçe atölyeyi kullanan biri tek tek fiyat sorgulayabilir. Ülkeye göre kısıtlama VPN ile aşılabilir. Tamamen kapatmak için Türkçe fiyatı da yalnızca "giriş yapan" ya da "kod alan" müşteriye göstermek gerekir. Bu da Türk müşteri için sürtünme demek.
**Müşteri deneyimi:** Fiyat bir an geç gelir. Sunucu çökerse fiyat görünmez.
**İş yükü:** Atölye ekibinde en büyük iş. Bakım ve izleme de gerekir. Webmaster'a iş düşmez.
**Maliyet:** Küçük bir sunucu işlevi (ör. Cloudflare'in ücretsiz katmanı) çoğu zaman ücretsiz ya da çok ucuzdur. Ama artık "sunucusuz statik site" olmaktan çıkılır.

---

## 3. Tek tavsiyem: Seçenek B (Seçenek A'nın küçük adımlarıyla birlikte)

Neden:
- Asıl istediğiniz "yabancı dilden gelen müşteri fiyatı görmesin". B, yabancı ziyaretçiye giden pakette fiyatı **sıfırlar**. Sayfa kaynağı, `?lang=tr` hilesi, "İncele" aracı: hiçbiri işe yaramaz, çünkü ortada bilgi yoktur. Ön yüzde yapılabilecek en güçlü şey budur.
- Sunucu gerektirmez, ek maliyeti yoktur. Bugünkü "teklif WhatsApp/e-posta ile gelir" yapısı bozulmaz.
- Webmaster'ın işi yalnızca 10 iframe adresini değiştirmek.
- A'daki küçük adımlar (dil tanınmazsa İngilizce açılış, önizlemeyi arama motorundan çekme, depoyu gizleme) B ile birlikte yapılmalı. Bunlar yapılmazsa B'nin değeri azalır.

Sınırını açıkça söyleyeyim: Türkçe sayfada fiyat herkese açık durduğu sürece, Türkçe ana sayfayı bilerek açan bir yabancı fiyatı görebilir. Bunu ön yüz çözemez. Fiyatlar Türkiye'de herkese açık kalacaksa, gerçekçi hedef "yabancı müşteri kendi dilindeki yolculukta fiyatla hiç karşılaşmasın, aramaya kalkarsa da kolay bulamasın" olmalı. Bunun ötesi (C) maliyet ve müşteri sürtünmesi getirir. Ancak yurt dışı fiyat farkı ciddi bir kayıp yaratıyorsa düşünülmeli.

---

## 4. Dikkat edilmesi gerekenler

- **Yurt dışındaki Türk müşteri:** Türkçe sayfaya girer, TL fiyat görür. Bu kaçınılmaz. Türkçe fiyat ekranında kısa bir not işe yarar: "Fiyatlar Türkiye içi teslimat içindir; yurt dışı için teklif isteyin." Böylece gördüğü fiyat yurt dışı için bir söz sayılmaz.
- **Türkiye'deki yabancı (ör. Antalya'da otel işleten bir Rus):** Rusça sayfadan gelir, fiyat görmez, teklif ister. Teklifte Türkiye içi fiyatı verirsiniz. Bu bir sorun değil, yalnızca satış ekibinin bilmesi gerekir.
- **VPN / ülkeye göre ayırma:** Ülkeye (IP'ye) göre fiyat gizlemeyi önermiyorum. VPN ile kolayca aşılır, yurt dışındaki Türk'ü ve Türkiye'deki yabancıyı yanlış sınıflandırır. Dile göre ayırma daha öngörülebilir.
- **Arama motorları:** Türkçe sayfa ve atölye Google'da görünmeye devam eder. Yabancı biri Google Çeviri ile Türkçe sayfayı açarsa fiyatı görür. Bu da engellenemez. Önizleme adresi (github.io) ise dizinden çıkarılmalı.
- **Kaynak deposu:** Depo herkese açıksa, yapılan her gizleme orada geçersiz kalır. Kontrol edilmesi gereken ilk şey bu.
- **Önbellek:** Eski dosyalar bir süre tarayıcılarda ve internet arşivlerinde kalabilir. Değişiklikten sonra eski fiyatlar bir süre bulunabilir.
- **Teklif görseli ve WhatsApp mesajı:** Türkçe akıştaki fiyatlı görsel ve mesaj müşterinin elindedir, başkasına iletilebilir. Teklif görselinde "Türkiye içi geçerlidir" notu bunun etkisini azaltır.
- **Fiyat güncellemesi:** B'de iki paket olacağı için fiyat değişikliği yalnızca Türkçe pakette yapılır. Yabancı pakete yanlışlıkla fiyat girmesini engelleyen otomatik kontrol şarttır. Yoksa ileride biri farkında olmadan fiyatı yeniden sızdırır.
