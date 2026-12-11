# Yabancı müşteriden fiyatı gizleme — sunucu ve veri güvenliği görüşü

Hazırlayan: Bağımsız yazılımcı 2 (sunucu tarafı / veri güvenliği)
Tarih: 11 Aralık 2026
Kapsam: Tasarım Atölyesi'nin çok dilli sürümü (`cok-dil/`) dosyaları incelendi. Kod değiştirilmedi.

---

## Kısa cevap

Bugün fiyatlar **her dilde, her ziyaretçinin tarayıcısına** gönderiliyor. Yabancı dilde yalnızca *ekranda gösterilmiyor*. Yani perde çekilmiş ama mal vitrinde duruyor. Biraz meraklı biri fiyatları birkaç dakikada bulur.

Asıl kural şu: **Türkiye'deki herkese açık gösterilen bir fiyatı, dünyadaki herkesten tamamen saklamak mümkün değildir.** Bir yabancı, Türkçe sayfayı açabilir, Türk bir tanıdığına sordurabilir, VPN ile Türkiye'den bağlanmış görünebilir. Bu yüzden hedef "imkânsız kılmak" değil, **"kazara ve kolayca görülmesini engellemek"** olmalı. Bunu düşük maliyetle yapmak mümkün.

---

## 1. Şu anki durum: fiyat yabancıya hangi yollarla görünebilir?

İncelediğim dosyalara göre fiyat şu yollarla açıkta:

1. **Tek sayfa, tek paket.** Bütün diller aynı sayfayı (`cok-dil/index.html`) ve aynı dosyaları yüklüyor. Fiyatlar şu dosyaların içinde düz yazı olarak duruyor ve yabancı ziyaretçinin tarayıcısına da iniyor:
   - `index.html`: "Birim fiyatlar: beyaz 2,90 TL/adet; renkli 3,30 TL/adet", klişe 1.000 TL, en az adetler.
   - `product-catalog.js`: bütün ürünlerin birim fiyatları, klişe, kargo, KDV kuralları.
   - `heater-product.js` ve `heater-offer.js`: ısıtıcı 360 $ + KDV, havluyla 324 $, kargo 350 TL.
   - Dil dosyaları (ör. `i18n/en.js`, `i18n/de.js`): Türkçe fiyat cümlelerinin çevirileri de içinde; yani "2,90 / 3,30" İngilizce dosyada bile var.
   - `foreign-market.js` fiyatı silmiyor, sayfa açıldıktan sonra **gizliyor**. Tarayıcıda "Sayfa kaynağını görüntüle" diyen herkes fiyatları görür.
2. **Dil adres çubuğundan değiştirilebiliyor.** `?lang=en` yerine `?lang=tr` yazmak yetiyor; fiyatlı Türkçe atölye açılıyor. Sunucu kimin geldiğini hiç kontrol etmiyor.
3. **Dil bulunamazsa Türkçeye düşüyor.** `i18n/i18n.js` dosyasında kural şu: adreste dil yoksa tarayıcının diline bakılıyor; o dil 11 dilden biri değilse (ör. Çince, Japonca, Lehçe, Hollandaca) **Türkçe, yani fiyatlı sürüm** açılıyor. Adreste hatalı bir dil yazılırsa (ör. `?lang=zh`) yine Türkçe açılıyor. Bu, en kolay ve en "kazara" sızıntı yolu.
4. **Kaynak kod herkese açık.** Önizleme GitHub Pages'te ve kodun bulunduğu GitHub deposu herkese açık görünüyor (dışarıdan erişilebiliyor). Fiyat listesi, hatta fiyatların hangi tarihte kimin onayıyla değiştiği notları bile orada okunabiliyor. Önizleme adresi de ayrı bir kapı: orada da `?lang=tr` fiyatı gösteriyor.
5. **Arama motorları.** Çok dilli sayfada "arama motoruna gösterme" (noindex) etiketi yok (eski Türkçe sayfada var). Türkçe fiyatlı sürüm Google'a girebilir; Google bunu otomatik çeviriyle yabancıya da sunabilir.
6. **Türkçe ana site.** hijyenlab.com'un Türkçe sayfaları da atölyeyi fiyatlı gösteriyor. Yabancı biri Türkçe siteye girip atölyeyi oradan açabilir. Bu yol hangi teknikle olursa olsun tamamen kapanmaz.

---

## 2. Seçenekler (en fazla 3)

### Seçenek A — "İki ayrı paket": yabancı sürümde fiyat dosyalarda hiç olmasın

**Ne yapılır**
- Atölye ekibi, yayına çıkarırken iki ayrı sürüm üretir: **Türkiye sürümü** (fiyatlı) ve **yurt dışı sürümü** (fiyat, KDV, TL, klişe bedeli, ısıtıcı fiyatı içeren hiçbir dosya ve çeviri yok; yalnızca "teklif isteyin").
- Yurt dışı sürümü ayrı bir adreste durur (ör. `atolye.hijyenlab.com/global/?lang=de`). Türkiye sürümü ise ayrı adreste (ör. `atolye.hijyenlab.com/tr/`).
- Dil bulunamazsa veya hatalıysa varsayılan **yurt dışı sürümü / İngilizce** olur, Türkçe değil.
- Önizleme (GitHub Pages) fiyatsız sürümü göstersin ya da kapatılsın; kod deposu gizli (private) yapılsın.
- Her iki sürüme "arama motoruna gösterme" etiketi konur.
- Webmaster: WordPress'in 10 yabancı dil sayfasındaki iframe adresini yurt dışı sürümüne çevirir (tek satırlık değişiklik, dil başına bir kez).

**Ne kadar korur:** "Kolay görünmez." Yabancı dilde gelen biri sayfa kaynağına baksa bile fiyat bulamaz, çünkü fiyat orada yoktur. Ama kişi bilerek Türkçe sayfayı açarsa fiyatı görür.

**Müşteri deneyimi:** Bugünkü ile aynı. Yabancı zaten fiyat görmüyordu; fark yok. Türk müşteri de aynı.

**İş yükü:** Atölye ekibi için orta (yaklaşık 2–4 iş günü: fiyat kodunu yabancı pakete hiç girmeyecek şekilde ayırmak, testler). Webmaster için çok az (iframe adreslerini değiştirmek, 30 dakika).

**Aylık maliyet:** 0 TL. Site yine statik kalır; ek sunucu yok.

---

### Seçenek B — A + ülkeye göre karar veren küçük bir "kapı" (Cloudflare kenar fonksiyonu)

**Ne yapılır**
- A'daki iki paket aynen yapılır.
- Ek olarak atölyenin önüne çok küçük bir sunucusuz fonksiyon konur. Atölyenin `_headers` dosyası Cloudflare'de barındırıldığını gösteriyor; Cloudflare her isteğe ziyaretçinin ülkesini (IP'den) zaten ekliyor. Fonksiyon şunu yapar:
  - Ziyaretçi Türkiye IP'sinden geliyorsa: istediği dil ne olursa olsun Türkiye sürümünü açabilir.
  - Türkiye dışı IP'den geliyor ve Türkiye sürümünü istiyorsa: Türkçe arayüzü **fiyatsız** gösterir ("Yurt dışından bağlandığınız için teklif isteyin" + WhatsApp butonu). Yani dili Türkçe yapsa bile fiyat dosyası tarayıcıya gönderilmez.
- Fiyat listesi Türkiye sürümünde ayrı bir dosya olarak durur; o dosyayı yalnızca bu kapı, yalnızca Türkiye IP'lerine verir.

**Ne kadar korur:** "Meraklı bulur." `?lang=tr` yazmak artık yetmez. Fiyatı görmek için VPN ile Türkiye'den bağlanmak ya da Türkiye'deki birine baktırmak gerekir. Sıradan yabancı müşteri bunu yapmaz; rakip ya da kararlı bir alıcı yapabilir.

**Müşteri deneyimi:** Yabancı için değişmez. Dikkat: **yurt dışındaki Türk müşteri** (ör. Almanya'daki Türk restoran sahibi) Türkçe sayfada fiyat göremez, "teklif isteyin" görür. Türkiye'deki yabancı (turizm otelleri, yabancı yönetici) ise fiyatı görür. Bunlar kabul edilebilir mi, sahibin karar vermesi gerekir (bkz. bölüm 4).

**İş yükü:** Atölye ekibi için A'ya ek 1–2 iş günü (fonksiyon yazımı ve test). Webmaster için ek iş yok (fonksiyon atölye alan adında çalışır, WordPress'e dokunmaz). Bakım: düşük; fiyat değişince yine tek yerden değişir.

**Aylık maliyet:** Cloudflare'in ücretsiz planı günde 100.000 isteğe kadar yeter; bu sitenin trafiği için büyük ihtimalle **0 $**. Aşılırsa ücretli plan yaklaşık **5 $/ay**.

---

### Seçenek C — Fiyatı tamamen sunucuda hesaplamak (tarayıcıya fiyat listesi hiç gitmez)

**Ne yapılır**
- Fiyat listesi yalnızca sunucuda (sunucusuz fonksiyon veya WordPress REST ucu) durur. Atölye "şu ürün, şu adet, şu renk sayısı, şu il" diye sorar; sunucu yalnızca **o teklifin toplamını** döner. Birim fiyat listesi hiçbir zaman tarayıcıya gitmez.
- Kimin fiyat göreceğine sunucu karar verir: Türkiye IP'si, ve istenirse ek olarak telefon numarası doğrulaması (SMS kodu) veya vergi numarası.

**Ne kadar korur:** "Meraklı bulur", ama daha zor. Tek tek teklif alarak fiyat listesi çıkarılabilir; bir müşteri aldığı teklifi başkasıyla paylaşabilir. SMS doğrulaması eklenirse anonim merakı büyük ölçüde keser. **Teknik olarak imkânsız hale getirmek ise yine mümkün değil**, çünkü Türk müşteriye gösterilen her fiyat, o müşteri tarafından paylaşılabilir.

**Müşteri deneyimi:** Türk müşteri için biraz yavaşlar (her değişiklikte sunucuya sorulur; internet kötüyse bekleme olur). SMS doğrulama eklenirse Türk müşteri de fiyatı görmeden önce bir adım daha atar; bu, bugünkü "anında fiyat" avantajını azaltır.

**İş yükü:** Yüksek. Fiyat hesabı bugün atölyenin büyük ana dosyasına (`app.js`, ~177 KB) ve 5–6 başka dosyaya dağılmış durumda (ürün kataloğu, ısıtıcı, beyan edilen teklif, Oshibori döviz kuru vb.). Bunu sunucuya taşımak atölye ekibi için tahminen **2–3 hafta** iş, sonrasında da iki ayrı yerin (atölye + sunucu) birlikte bakımı gerekir. WordPress REST yolu seçilirse webmaster'ın WordPress'e eklenti kurması, güncellemesi ve güvenliğini izlemesi gerekir; sahibin WordPress erişimi olmadığı için her fiyat değişikliği webmaster'a bağımlı hale gelir. Bu yüzden WordPress yerine Cloudflare fonksiyonunu öneririm.

**Aylık maliyet:** Sunucu tarafı yine 0–5 $. SMS doğrulama eklenirse mesaj başına ücret (Türkiye'de tipik olarak ayda birkaç yüz TL, trafiğe bağlı). Asıl maliyet, kurulumdaki ve sonraki bakımdaki yazılımcı zamanı.

---

### Karşılaştırma

| | A: İki paket | B: İki paket + ülke kapısı | C: Fiyat sunucuda |
|---|---|---|---|
| Koruma | Kolay görünmez | Meraklı bulur (VPN gerekir) | Meraklı bulur, daha zor |
| Yabancı müşteri | Değişmez | Değişmez | Değişmez |
| Türk müşteri | Değişmez | Yurt dışındaki Türk fiyat görmez | Biraz yavaşlar / ek doğrulama |
| Atölye ekibi | 2–4 gün | 3–6 gün | 2–3 hafta + sürekli bakım |
| Webmaster | 30 dk (iframe adresleri) | 30 dk | WordPress yolu seçilirse sürekli |
| Aylık maliyet | 0 | 0–5 $ | 0–5 $ + SMS + bakım zamanı |

---

## 3. Tek tavsiyem: Seçenek B (önce A, hemen ardından ülke kapısı)

Neden:
- Bugünkü asıl sorun "kararlı rakip" değil, **kazara ve çok kolay sızıntı**: sayfa kaynağında fiyat var, `?lang=tr` yazmak yetiyor, 11 dil dışındaki tarayıcılar fiyatlı Türkçeye düşüyor, kod deposu herkese açık. A bunların hepsini neredeyse sıfır maliyetle kapatır.
- B'deki ülke kapısı, "adres çubuğunda dili değiştirme" yolunu da kapatır ve bunu **sunucunun** kararı yapar. Maliyeti fiilen sıfır, bakım yükü çok düşük, WordPress'e ve webmaster'a ek iş getirmiyor.
- C'nin getirdiği ek koruma, 2–3 haftalık iş ve kalıcı bakım yükünü karşılamıyor; çünkü Türkiye'ye açık gösterilen fiyat zaten bir Türk tanıdık aracılığıyla her zaman öğrenilebilir. Bir gün "fiyatı yalnızca doğrulanmış bayilerimiz görsün" gibi bir ihtiyaç doğarsa C o zaman düşünülmeli.

Sıralama önerisi:
1. **Hemen (bugün yapılabilir):** GitHub kod deposunu gizliye almak ve önizleme adresinin fiyatlı Türkçe sürümünü kapatmak/korumak. Dil bulunamazsa Türkçe yerine İngilizce açılmasını sağlamak.
2. **Bu hafta:** Seçenek A — fiyatsız yurt dışı paketi; webmaster 10 yabancı dil sayfasının iframe adresini değiştirir.
3. **Ardından:** Seçenek B — Cloudflare ülke kapısı.

Bir de iş tarafı önerisi: Teknik koruma ne olursa olsun, yurt dışına verilen teklifte farkı açıklayan bir gerekçe hazır olsun (yurt dışı nakliye, ihracat ambalajı, döviz riski, küçük parti üretimi gibi). Yabancı müşteri Türkiye fiyatını bir şekilde görürse, satış ekibinin cevabı hazır olur.

---

## 4. Dikkat edilmesi gerekenler

**Yurt dışındaki Türk müşteri**
- Ülke kapısı (B) kurulursa, Almanya'da veya Hollanda'da yaşayan Türk işletme sahibi Türkçe sayfada fiyat göremez. Bu bilinçli bir karar olmalı. Öneri: bu kişiye fiyatsız Türkçe arayüz ve "Yurt dışı teklifi için WhatsApp'tan yazın" mesajı gösterilsin; zaten kargo, KDV ve il seçimi Türkiye'ye göre hesaplandığı için ona Türkiye fiyatı göstermek yanlış teklif de olurdu.
- Site sahibi veya satış ekibi yurt dışındayken (fuar, seyahat) kendi Türkçe fiyatını göremez. Gerekirse ekibe özel gizli bir bağlantı verilebilir (fonksiyon bunu tanır); bu bağlantı müşteriyle paylaşılmamalı.

**Türkiye'deki yabancı**
- Türkiye IP'sinden gelen yabancı (Türkiye'deki oteller, yabancı yöneticiler, turist) Türkçe sürümü seçerse fiyatı görür. Bu müşteri Türkiye'ye teslimat istediği için genelde Türkiye fiyatı zaten doğru fiyattır; sorun olarak görmüyorum.
- Yabancı dilde gelen ama Türkiye IP'sinden bağlanan biri yine fiyatsız yurt dışı sürümünü görür (çünkü dilini kendisi seçti). Bu da sorun değil.

**VPN**
- VPN ile Türkiye'den bağlanmış görünen biri, B'de fiyatlı sürümü açabilir. Bunu engellemenin güvenilir ve ucuz yolu yok; VPN'leri engellemeye çalışmak Türk müşterileri de (şirket VPN'i, mobil operatör) yanlışlıkla engeller. Kabul edilmesi gereken bir kaçak.
- Ters yönde: Türkiye'deki bir müşteri yurt dışı çıkışlı bir VPN veya şirket ağı kullanıyorsa fiyatı göremeyebilir. Mesaj nazik olmalı: "Fiyatı göremiyorsanız VPN'i kapatın veya WhatsApp'tan yazın."
- Mobil hatlarda ve bazı kurumsal ağlarda IP'nin ülkesi nadiren yanlış görünebilir. Bu yüzden ülke kontrolü yalnızca "fiyat gösterilsin mi" kararında kullanılmalı; dil seçimini zorla değiştirmemeli, kimseyi sayfadan atmamalı.

**Arama motorları**
- Atölyenin her iki sürümüne "arama motoruna gösterme" etiketi konmalı (çok dilli sürümde şu an yok). Atölye zaten ana sitede iframe içinde gösteriliyor; tek başına Google'da çıkmasına gerek yok.
- Google'ın tarayıcı robotları çoğunlukla ABD IP'lerinden gelir. B kurulursa robot fiyatsız sürümü görür; bu istenen sonuçtur.
- hijyenlab.com'un **Türkçe WordPress sayfalarında** fiyat yazıyorsa (metin, tablo, blog yazısı, ürün sayfası), atölyedeki koruma bunları kapsamaz. Bu sayfalar ayrıca kontrol edilmeli; özellikle yabancı dil sayfaları Türkçe sayfalardan otomatik çeviriyle üretildiyse fiyat cümlesi oralara da taşınmış olabilir.

**Diğer küçük ama önemli noktalar**
- Fiyat bilgisi yalnızca ekranda değil, **WhatsApp mesajında, indirilen teklif görselinde (JPG) ve ısıtıcı kartı görselinde** de yazıyor. Yurt dışı paketinde bunların hepsinin fiyatsız olduğu test edilmeli.
- Eski taslak sürümler (ör. deponun kök dizinindeki eski Türkçe atölye) yayında kalıyorsa onlar da fiyatlı birer arka kapıdır; yayından kaldırılmalı.
- Fiyat değiştiğinde güncelleme tek bir yerden yapılmalı ve yurt dışı paketine fiyatın sızmadığını otomatik kontrol eden basit bir test eklenmeli (paket dosyalarında "TL", "KDV", "$" fiyat kalıplarını arayan). Aksi halde bir sonraki güncellemede fiyat sessizce geri gelebilir.
