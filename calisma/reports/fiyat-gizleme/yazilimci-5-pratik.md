# Yabancı müşteri Türkçe fiyatları görmesin: pratik ve ucuz yol

*Bağımsız serbest yazılımcı görüşü (pratik ve maliyet odaklı). Kodda değişiklik yapılmadı; yalnızca inceleme ve canlı önizleme üzerinde deneme yapıldı.*

## Kısa cevap

Sunucusu olmayan, herkese açık bir Türkçe sayfada yayımlanan fiyatı yabancıdan **tamamen** saklamak mümkün değil. Türkçe sayfa açık oldukça, biraz meraklı olan herkes o fiyatı görebilir. Ama bu çoğu durumda sorun değil. Yapılacak en ucuz ve en etkili iş, sitede o fiyatın açıkça **"Türkiye içi teslim, TL, KDV hariç iç piyasa fiyatı"** olarak yazması ve satış tarafının bunu söyleyebilmesi. Teknik tarafta ise sadece birkaç küçük açık kapatılmalı. Büyük ve pahalı çözümler bu işletme için fazla.

---

## 1. Şu anki durum: fiyat yabancıya bugün hangi yollarla görünebilir?

Yabancı dildeki sayfalar atölyeyi zaten kendi dillerinde açıyor (örneğin İngilizce sayfa `?lang=en` ile). Bu modda fiyat ekranı yerine "teklif iste" formu çıkıyor. Yani **normal akışta** yabancı müşteri fiyat görmüyor. Bu kısım doğru kurulmuş.

Fiyatın yine de görülebileceği yollar, en kolayından en zoruna şöyle:

| # | Yol | Ne kadar uğraş ister? | Gerçekçi mi? |
|---|---|---|---|
| 1 | **Türkçe ana sayfayı açmak.** hijyenlab.com'un kök adresi Türkçe. Her yabancı sayfada dil menüsünde "Türkçe" bağlantısı var. Türkçe sayfadaki atölye fiyatı gösteriyor. | 1 tık | **En büyük risk.** Rakamın anlaşılması için Türkçe bilmek gerekmiyor: "2,90 TL/adet" herkes için okunur. Tarayıcının otomatik çeviri düğmesi de sayfanın geri kalanını müşterinin diline çeviriyor. |
| 2 | **Türk bir tanıdık, aracı veya distribütör.** Türkiye'deki bir bağlantı fiyatı alıp iletir ya da ekran görüntüsü gönderir. | Sıfır teknik bilgi | Yurt dışı alıcıların çoğunun Türkiye'de bir bağlantısı vardır. Hiçbir teknik önlem bunu durduramaz. |
| 3 | **Adres çubuğundaki `lang=en` kısmını `lang=tr` yapmak** (atölyenin "tam ekran" bağlantısında). | Meraklı biri, 1 dakika | Az kişi yapar ama mümkün. |
| 4 | **Sayfa kaynağına veya tarayıcı konsoluna bakmak.** İngilizce atölyede bile birim fiyatlar sayfanın içinde gizli metin olarak duruyor. Denemede İngilizce modda ekranda görünmeyen "Birim fiyatlar: beyaz 2,90 TL/adet; renkli 3,30 TL/adet" yazısını sayfa içinde buldum. Ürün fiyat tablosu da her dilde yüklenen dosyada (product-catalog.js) açıkça duruyor. | Teknik bilgi gerekir | Tipik satın almacı yapmaz. Rakip ya da çok meraklı biri yapabilir. |

**Gerçek risk ne kadar?** Tipik yabancı satın almacı bir web sitesini kurcalamaz. Kendi dilindeki sayfaya bakar, form doldurur ya da WhatsApp'tan yazar. Fiyatı öğrenmek isteyen biri, büyük ihtimalle 1. ve 2. yolu kullanır, yani Türkçe sayfayı açar veya bir Türk tanıdığa sordurur. Bu iki yol **hiçbir yazılım önlemiyle kapanmaz**: Türk müşteri fiyatı gördüğü sürece yabancı da görebilir. 3. ve 4. yol daha az önemli ama kapatması ucuz.

Asıl soru şu olmalı: Yabancı alıcı Türkiye fiyatını gördüğünde ne olur? Satış tarafı "o fiyat Türkiye içi teslim, TL ve KDV'li iç piyasa fiyatı; ihracatta en az 1 palet, ihracat ambalajı, nakliye, döviz ve ödeme koşulları farklı" diyebiliyorsa, kaybedilen çok az şey olur. İhracat ile iç piyasa fiyatının farklı olması dünyanın her yerinde olağan.

---

## 2. Seçenekler (en fazla 3)

### Seçenek A: "İç piyasa fiyatı" etiketi ve küçük teknik temizlik (önerilen ilk adım)

**Ne yapılır?**
- **Atölye ekibi:** Türkçe fiyat ekranına kısa, net bir satır eklenir: *"Fiyatlar Türkiye içi teslim ve TL ödeme içindir. Yurt dışı siparişleri ayrıca tekliflendirilir."* Fiyat zaten il ve ilçe seçimine bağlı; bu satır, o bağlantıyı yazıyla da göstermiş olur.
- **Atölye ekibi:** Yabancı dil modunda, sayfanın içinde gizli duran TL fiyat metinleri (birim fiyat, klişe bedeli, ısıtıcı fiyat notları) hiç yüklenmez. Bu, 4. yolun büyük kısmını kapatır.
- **Atölye ekibi (isteğe bağlı):** Atölye iframe içinde yabancı bir sayfaya gömülüyse, adresi `lang=tr` yapılsa bile Türkçe moda geçmesin. Bu, 3. yolu daraltır.
- **İşletme:** Satış ekibi için yabancı alıcının "Türkçe sayfada şu fiyat var" itirazına tek paragraflık bir cevap hazırlanır.

**Ne kadar korur?** Kolay görünmez ama meraklı bulur. Türkçe sayfa açık kaldığı için 1. ve 2. yol açık kalır. Bunun yerine fiyatın neden farklı olduğu baştan yazılı olur.
**Müşteri deneyimi:** Türk müşteri için değişiklik yok. Yabancı müşteri için de değişiklik yok.
**İş yükü:** Atölye ekibi birkaç saat. Webmaster için iş yok.
**Maliyet:** Pratikte sıfır, ek hizmet gerekmez.

### Seçenek B: Türkçe fiyatı bir adım arkaya almak (sadece gerçekten gerekirse)

**Ne yapılır?** Türkçe atölyede fiyat, ancak müşteri Türkiye'den bir il ve ilçe seçip **+90 ile başlayan bir telefon** girdikten sonra görünür. Atölyede bu alanlar zaten var; bunlar fiyatın "kapısı" hâline getirilir. Gerekirse fiyat dökümü yerine "yaklaşık aralık" gösterilir. Kesin rakam ise teklif görselinde verilir.

**Ne kadar korur?** Meraklı yine bulur: uydurma bir +90 numarası yazmak yeterli. Ama göz atmaya gelen yabancı rakamı ilk bakışta göremez. Ayrıca fiyat görmek isteyen herkes bir iletişim bilgisi bırakmış olur, bu da satış için bir artı.
**Müşteri deneyimi:** Türk müşteri fiyata bir adım geç ulaşır. Bir kısmı "fiyatı göremiyorum" diye vazgeçebilir. Atölyenin en güçlü yanı fiyatın hemen görünmesi olduğu için bu ciddi bir bedel.
**İş yükü:** Atölye ekibi 1-2 gün (deneme dahil). Webmaster için iş yok.
**Maliyet:** Düşük, ama satış kaybı riski var.

### Seçenek C: Fiyatı sunucu arkasına almak veya kimseye otomatik göstermemek (bu işletme için fazla)

**Ne yapılır?** Fiyatlar sayfadan tamamen kaldırılır. Fiyat ya bir sunucu tarafından yalnızca doğrulanmış Türk müşteriye (örneğin SMS koduyla) gösterilir ya da her teklif elle gönderilir.

**Ne kadar korur?** Sayfa kaynağından okunamaz, yani "teknik olarak imkânsız" seviyesine yaklaşır. Yine de 2. yol açık kalır: fiyatı alan Türk müşteri ya da aracı onu iletebilir.
**Müşteri deneyimi:** Türk müşteri için anında fiyat özelliği kaybolur veya zorlaşır.
**İş yükü:** Sunucu kurulması, bakım, SMS hizmeti, atölyenin bir kısmının yeniden yazılması. Atölye ekibi için haftalar, webmaster için de iş çıkar.
**Maliyet:** Aylık sunucu ve SMS ücretleri ile sürekli bakım.
**Görüşüm:** Bu işletme için fazla. Korumaya çalıştığı şey (yabancının Türkiye fiyatını öğrenmesi), bir Türk tanıdığın tek mesajıyla zaten aşılıyor.

**Önermediğim başka "parlak" fikirler:**
- *Ülkeye göre (IP ile) otomatik dil yönlendirme ya da Türkçe sayfayı yabancı IP'lere kapatmak.* Webmaster işi, ve bazı yöntemler ek hizmet ister. Sonuç ise kolayca aşılıyor (VPN, Türk tanıdık). Ayrıca Türkiye'de yaşayan yabancıları ve yurt dışındaki Türkleri yanlış yere gönderiyor, arama motorlarında da sorun çıkarabiliyor.
- *"Yabancı dilden gelen ziyaretçiyi hatırla, sonra Türkçe sayfada da fiyat gösterme" (tarayıcı hafızasıyla).* Kurulumu kolay görünür ama gizli pencereyle ya da başka bir cihazla anında aşılır. Bir de aynı bilgisayardan bakan Türk müşteriye yanlışlıkla fiyat gösterilmemesi gibi can sıkıcı hatalara yol açar.

---

## 3. Tek tavsiyem: kademeli yol

**Bugün (Seçenek A):**
1. Türkçe fiyat ekranına "Türkiye içi teslim, TL, KDV hariç iç piyasa fiyatıdır; yurt dışı siparişleri ayrıca tekliflendirilir" satırı eklensin.
2. Yabancı dil modundaki gizli TL fiyat metinleri ve adresi `lang=tr` yaparak Türkçe moda geçme açığı atölye ekibince kapatılsın.
3. Satış ekibi için yabancı alıcının "Türkçe sayfada daha ucuz" itirazına hazır bir cevap yazılsın: palet minimumu, ihracat ambalajı, nakliye ve belgeler, döviz ve ödeme koşulları.

Toplam iş birkaç saat, ek maliyet yok, webmaster gerekmez.

**Sonra, gerekirse (Seçenek B):** 2-3 ay sonra şuna bakılır: Yabancı alıcılar gerçekten Türkçe fiyatı öne sürüyor mu, bu yüzden teklif kaybediliyor mu? Sitede zaten ölçüm var: yabancı dil sayfasından "Türkçe"ye geçişler, dil seçimi olayı olarak sayılıyor. Bu sayı yüksekse ve gerçek kayıp yaşanıyorsa, o zaman fiyat Türk il/ilçe ve +90 telefon adımının arkasına alınır.

**Seçenek C'yi önermiyorum.** Gerekçe: pahalı, Türk müşterinin deneyimini bozuyor ve asıl sızıntı yolunu (Türk tanıdık, aracı) yine kapatmıyor.

**Neden bu yol?** Asıl risk teknik değil, ticari: yabancı alıcı Türkiye fiyatını öğrenebilir ve bunu pazarlıkta kullanabilir. Buna karşı en güçlü savunma, fiyatın neye göre olduğunun baştan açık yazılı olması ve satışın bunu rahatça açıklayabilmesi. Bu hem bedava hem hemen yapılabilir. Teknik önlemler sadece "kazara görme" ihtimalini azaltmak için var. Onları da en ucuz seviyede tutmak yeterli.

---

## 4. Dikkat edilmesi gerekenler

- **Türkçe sayfa açık oldukça yüzde yüz gizlilik yok.** Bu beklentiyle büyük para harcamayın. Hedef, fiyatın kazara görülmemesi ve görülürse de açıklanabilir olması.
- **Fiyat rakamı her dilde okunur.** "TL" ve sayılar çeviriye ihtiyaç duymaz. Bu yüzden "atölye zaten Türkçe, anlamazlar" diye düşünmeyin.
- **Türk müşterinin hızlı fiyat görmesini bozmayın.** Atölyenin asıl değeri bu. Yabancı için alınacak her önlem, önce Türk müşteriye etkisi açısından tartılmalı.
- **Yabancı sayfaların atölye adresi her dilde doğru olmalı.** Webmaster yeni bir dil eklerse ya da adresi değiştirirse, iframe adresinin sonunda o dilin kodu (`?lang=en`, `?lang=de` gibi) olmalı. `?lang=tr` olursa o dildeki ziyaretçi fiyatı doğrudan görür. Her değişiklikten sonra yabancı sayfalardan birinde fiyatın çıkmadığına bakılmalı.
- **Fiyat yalnızca atölyede değil.** Türkçe ana sayfada, broşürlerde, PDF tekliflerde, WhatsApp mesajlarında ya da Google'da görünen başka sayfalarda Türkiye fiyatı varsa, atölyede alınan önlemin etkisi kalmaz. Hepsinde aynı "iç piyasa fiyatı" dili kullanılmalı.
- **Yabancı teklifleri daha yüksek olacaksa, gerekçe hazır olsun.** "Sitede başka fiyat var" denildiğinde savunmacı değil, net bir cevap verilmeli: farklı minimum, farklı ambalaj, farklı nakliye, farklı ödeme koşulu.
- **Isıtıcı dolap gibi ek ürünlerin fiyat notları** da yabancı modda sayfa içinde metin olarak kalmamalı. Atölye ekibi temizlik yaparken bunları da kontrol etmeli.
