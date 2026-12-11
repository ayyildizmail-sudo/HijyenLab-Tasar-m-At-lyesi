# Yurt dışı müşteri Türkiye fiyatını görmesin: ürün ve müşteri deneyimi açısından görüş

*Yazılımcı 4: ürün geliştirme ve kullanıcı deneyimi. Kodda değişiklik yapılmadı; yalnızca inceleme ve öneri.*

---

## 1. Şu anki durum ve asıl risk

**Atölye bugün nasıl çalışıyor (önizleme sürümünde kontrol ettim):**

- Atölye hangi dilde açılacağına şu sırayla karar veriyor: adreste `?lang=xx` varsa o dil; yoksa ziyaretçinin tarayıcı dili; o da yoksa Türkçe.
- Türkçe ana sayfadaki atölye her zaman `?lang=tr` ile açılıyor. Yani o sayfaya giren herkes, Almanca tarayıcı kullanan bir Alman otelci de olsa, Türkçe atölyeyi ve TL fiyatları görür.
- Türkçe dışındaki dillerde atölye fiyat göstermiyor. Bunun yerine "en az 1 palet", koli ile adet ve "teklif isteyin" çıkıyor. Ülke listesi de var. Bu kısım doğru çalışıyor; denediğimde İngilizce ve Almanca ekranlarda TL, KDV ya da il/ilçe görünmedi.
- Türkçe ana sayfada, tarayıcı dili farklı olan ziyaretçiye "bu sayfanın sizin dilinizde sürümü var" diyen bir dil önerisi çubuğu zaten çıkıyor. Bu iyi bir ilk adım.
- **Önemli teknik gerçek:** Türkiye fiyatları atölyenin tarayıcıya indirilen kodunun içinde duruyor. Atölye hangi dilde açılırsa açılsın kod aynı. Adresin sonundaki `?lang=en` yazısını `?lang=tr` yapan herkes fiyatları görür. Sunucu olmadığı için fiyatları %100 saklamak bugünkü yapıyla mümkün değil. Her "gizleme" ancak sıradan ziyaretçiye karşı işe yarar, meraklı ve kararlı birine karşı değil.

**Yabancı müşteri Türkiye fiyatını hangi durumlarda görür (en olasıdan en az olasıya):**

| Durum | Ne kadar olası | Not |
|---|---|---|
| **Yurt dışındaki Türkçe konuşan müşteri** (Almanya, Hollanda veya Belçika'daki Türk restoranı, döner zinciri ya da oteli; Azerbaycan, KKTC, Balkanlar) | **Yüksek. Asıl risk bu.** | Doğal olarak Türkçe sayfayı açar. Atölyede il/ilçe listesi yalnız Türkiye'yi kapsıyor. Kendi yeri listede olmadığı için rastgele bir Türk ili seçip "Türkiye'ye teslim" fiyatını görür. Üstelik hesap yanlış olur: palet kuralı, ihracat nakliyesi, döviz, hiçbiri yok. |
| Türkiye'de iş yapan yabancı müşteri (yabancı otel zincirinin Türkiye şubesi, Türk satın almacısı olan uluslararası firma) | Orta | Aslında Türkiye fiyatı almalı. Teslim Türkiye'de olduğu için sorun yok. Dili değil teslim yerini esas almak bu yüzden önemli. |
| Google'da Türkçe sayfaya düşüp tarayıcının otomatik çevirisiyle okuyan yabancı | Düşük-orta | Dil önerisi çubuğu bunların çoğunu kendi diline yönlendirir. Çubuğu kapatıp çeviriyle devam eden azınlıktır. |
| Türk iş ortağı, acente veya dağıtıcının ilettiği teklif görseli ya da bağlantı | Düşük-orta | Teklif görselinde TL fiyat yazıyor. Görsel bir kez paylaşıldı mı artık kontrol edilemez. |
| Adresi bilerek `?lang=tr` yapan veya kodu inceleyen rakip ya da alıcı | Düşük | Engellemek mümkün değil. Böyle biri Türk bir tanıdığına da sordurabilir. |

**Sonuç:** Bu işte asıl sorun "fiyat görünüyor" olması değil. Asıl sorun, Türkiye fiyatının **koşullarıyla birlikte görünmemesi**. Yurt dışındaki müşteri Türkçe sayfadan "1.000 adet × şu kadar TL" görürse bunu "bana da bu fiyat verilmeli" diye okur. Aynı rakamı "Türkiye içi teslim, koliyle, TL, yurt içi kargo dahil" etiketiyle görürse, kendi teklifinin neden farklı olduğunu kendiliğinden anlar.

---

## 2. Seçenekler

### Seçenek A: Fiyatı dile göre değil, teslim yerine göre göster ("Türkiye teslim" etiketi ve "Yurt dışına teslim" seçeneği)

**Ne yapılır:**
1. Türkçe atölyede ürün seçiminden hemen sonra ya da fiyat adımından önce tek bir soru sorulur: **"Teslim yeri: Türkiye / Yurt dışı (KKTC dahil)"**.
2. "Yurt dışı" seçen Türkçe konuşan müşteri, yabancı dillerdeki fiyatsız akışın aynısına **Türkçe olarak** geçer: palet ile koli, ülke seçimi, "teklif isteyin". Yabancı akışın metinleri zaten Türkçe kaynaktan çevrildiği için Türkçesi hazır; bu iş sıfırdan yazılmaz.
3. Türkiye fiyatı gösterilen her yerde (fiyat adımı, özet, teklif görseli) üstte açık bir etiket olur: **"Türkiye içi teslim fiyatıdır · TL · KDV hariç · Türkiye kargosu dahil. Yurt dışı siparişlerde koşullar ve fiyat farklıdır, ayrıca teklif verilir."**
4. Yabancı dillerdeki atölyeye, en altta küçük bir not olarak "Teslim Türkiye'de mi? Türkçe sayfadan Türkiye fiyatını görebilirsiniz" eklenebilir. Bu isteğe bağlıdır ama Türkiye'deki yabancı otel zinciri için iyi bir hizmettir.

**Ne kadar korur:** Kararlı birine karşı korumaz; fiyat hâlâ kodda duruyor. Ama en olası risk grubunu (yurt dışındaki Türk müşteri) doğrudan doğru akışa sokar. Daha önemlisi, fiyat görülse bile pazarlıkta koz olmaktan çıkar. Fiyat artık "Türkiye içi teslim" koşuluna bağlı bir rakamdır.

**Müşteri deneyimi ve satış:** Türkiye müşterisi için hiçbir şey kötüleşmez; tek fark bir tık. Yurt dışındaki Türk müşteri ilk kez doğru bilgiyi alır (palet kuralı, ihracat). Bugün yanlış fiyat görüp sonra hayal kırıklığına uğruyor. Satışa etkisi olumlu ya da nötr.

**İş yükü:** Az-orta. Değişikliğin neredeyse tamamı atölye uygulamasında. Atölye ayrı adreste olduğu için **webmaster'a WordPress'te iş düşmez**. Birkaç günlük geliştirme ve 11 dilde kontrol yeterli.

---

### Seçenek B: Türkçe atölyede fiyatı, iletişim bilgisi ve Türkiye telefonu girildikten sonra göster

**Ne yapılır:** Türkçe atölyede tutar, ancak işletme adı, yetkili ve **+90 ile başlayan** telefon girildikten sonra açılır. Yurt dışı numarası girilirse fiyatsız "teklif isteyin" akışına geçilir.

**Ne kadar korur:** Seçenek A'dan biraz fazla. Yurt dışındaki Türk müşteri kendi numarasını yazınca fiyatı göremez. Ama sunucu olmadığı için gerçek bir telefon doğrulaması (SMS kodu) yapılamaz; uydurma bir +90 numarasıyla fiyat açılır. Fiyat da yine kodda durur.

**Müşteri deneyimi ve satış:** **Türkiye satışına zararlı.** 10 Aralık 2026'da "fiyat, iletişim bilgisinden önce görünsün" kararı alınmış. Bu seçenek o kararı geri alır. B2B'de "fiyatı görmek için bilgini ver" adımı, sadece fikir edinmek isteyen satın almacıların önemli bir kısmını kaçırır. Atölyenin en güçlü yanı "logonu yükle, fiyatı hemen gör" olması. Bu seçenek, Türkiye'deki birçok müşteriyi sadece birkaç yabancıyı engellemek için cezalandırır.

**İş yükü:** Az-orta (atölye içinde). Gerçek SMS doğrulaması istenirse sunucu ve SMS hizmeti gerekir; o zaman iş yükü yüksek olur.

---

### Seçenek C: Fiyatları atölyenin kodundan çıkarıp küçük bir sunucuya taşımak (tam koruma)

**Ne yapılır:** Fiyat listesi tarayıcıya hiç gönderilmez. Atölye, hesaplama için küçük bir sunucu hizmetine (örneğin atölyenin zaten kullanabileceği bir bulut hizmetine) sorar. Sunucu yalnız Türkiye teslim seçilmişse (ve istenirse telefon doğrulanmışsa) tutarı döndürür.

**Ne kadar korur:** En yüksek koruma. `?lang=tr` hilesi ve kod inceleme işe yaramaz. Yine de teklif görselinin paylaşılmasını ve "Türk tanıdığa sordurmayı" engellemez.

**Müşteri deneyimi ve satış:** Doğru kurulursa müşteri farkı hissetmez. Ama sunucu yavaş ya da kapalıysa fiyat hiç çıkmaz. Bu da satış kaybıdır.

**İş yükü:** Yüksek. Sunucu kurulumu, bakımı ve aylık masrafı gerekir. Fiyat değişikliği artık sunucuda yapılır. "Sunucusuz, bakımı kolay" yapı bozulur. Mevcut risk düzeyi için bu yük orantısız.

---

### Büyük B2B firmalar bunu nasıl yapıyor?

- **Fiyatı dile değil teslim ülkesine ve teslim şekline bağlarlar.** Sanayi tedarikçileri ve ambalaj üreticileri her ülke için ayrı mağaza ya da fiyat listesi tutar. Belirleyici olan sitenin dili değil, teslim adresidir. Türkiye'deki yabancı zincir Türkiye fiyatını alır; yurt dışındaki Türk restoran ihracat fiyatını.
- **İç piyasa fiyatı ile ihracat fiyatını farklı koşullarla sunarlar:** iç piyasada "kapıya teslim, TL, KDV hariç"; ihracatta "palet, döviz, fabrikadan teslim veya limanda teslim, nakliye ayrıca". Koşullar farklı olduğu için iki rakam doğrudan karşılaştırılamaz ve alıcılar bunu olağan karşılar.
- **Herkese açık fiyatı çoğu zaman yalnız iç pazarda gösterirler.** Yurt dışına "fiyat için teklif isteyin" derler. HijyenLab bunu zaten yapıyor.
- **"Fiyatı görmek için giriş yapın" yöntemi** düzenli müşterisi olan büyük firmalarda yaygın. Ama yeni müşteri kazanmaya çalışan, atölyesiyle "hemen fiyat" vaat eden bir firmaya uymaz.

---

## 3. Tavsiyem: Seçenek A

**Neden:**
1. **Asıl riski hedefliyor.** Türkçe sayfadaki yabancılar arasında en olası grup, yurt dışındaki Türkçe konuşan işletmeler. Onlar zaten Türkçe kullanmak istiyor. Atölyeyi kendi dillerinde açmak onlara çözüm değil. Onlara gereken, "yurt dışı" seçince fiyatsız ihracat akışına Türkçe olarak geçebilmek.
2. **Fiyat görülse de zarar vermiyor.** Görülen rakam "Türkiye içi teslim" koşuluna bağlandığı için pazarlıkta "Türkiye'de şu kadarmış" itirazının cevabı sayfanın kendisinde yazıyor: koşullar farklı, fiyat farklı.
3. **Türkiye satışını korur.** Türk müşterinin "logoyu yükle, fiyatı hemen gör" deneyimi bozulmaz.
4. **Ucuz ve bağımsız.** Değişiklik atölyede yapılır; WordPress'e ve webmaster'a iş düşmez.
5. **Tam gizleme (Seçenek C) zaten tam koruma sağlamaz.** Türk bir tanıdığa sordurmak ya da teklif görselini paylaşmak her zaman mümkün. O masrafı yapmak yerine fiyatın nasıl okunacağını yönetmek daha akıllıca.

Satış ekibi için bir ek öneri: Yurt dışı tekliflerde ilk cümle hep aynı olsun: "Bu teklif ihracat koşullarına göredir: palet, ihracat ambalajı ve belgeleri, döviz, nakliye." Böylece Türkiye fiyatını bilen müşteriye de tutarlı bir cevap verilmiş olur.

---

## 4. Dikkat edilmesi gerekenler

- **Türkiye fiyatı gizlenemez, sadece yönetilebilir.** Sunucu olmadan fiyat kodda kalır. Hedef "kimse göremesin" değil, "gören doğru anlasın" olmalı.
- **KKTC ve yurt dışındaki Türk müşteri:** Bugün atölyenin il listesinde KKTC yok. Yurt dışındaki Türk müşteri yanlış bir Türk ilini seçmek zorunda kalıyor. "Yurt dışı" seçeneği bu boşluğu da kapatır.
- **Teklif görseli:** Türkçe teklif görselinin üstüne de "Türkiye içi teslim fiyatı" etiketi eklenmeli. Görsel paylaşılabilir; etiketi de onunla birlikte gider.
- **"…'den başlayan" fiyat yazmayı önermem.** Türkiye müşterisinin net, hesaplanmış fiyatını bulanıklaştırır ve dönüşümü düşürür. Yabancı müşteriye karşı da pek koruma sağlamaz; başlangıç rakamı da sonuçta bir fiyattır.
- **Dil önerisi çubuğu kalmalı.** Türkçe ana sayfada tarayıcı dili farklı olan ziyaretçiye kendi dilini öneren çubuk, çeviriyle gezen yabancıların çoğunu fiyatsız sayfaya yönlendiriyor. Kaldırılmamalı.
- **Türkçe atölyeyi tarayıcı diline göre otomatik çevirmeyin.** Türkçe ana sayfadaki `?lang=tr` kalmalı. Yoksa Türkiye'de İngilizce telefon kullanan Türk müşteri fiyatsız akışa düşer ve satış kaçar. Ayrımı dil değil teslim yeri sorusu yapsın.
- **Tutarlılık:** "Yurt dışı" seçildiğinde gösterilen kurallar (1 palet = 36 koli, özel koku 2 palet, numune ücretsiz ve kargosu müşteriye ait) yabancı dillerdeki atölyeyle aynı olmalı. İki ayrı kural seti olmasın; aynı akış farklı dilde çalışsın.
- **Ölçün:** Değişiklikten sonra birkaç ay boyunca Türkçe atölyede "Yurt dışı" seçenlerin sayısına bakın. Sayı yüksekse, yurt dışındaki Türk müşteri ayrı bir pazar demektir ve onlara özel (Türkçe, döviz, palet) bir ihracat teklif şablonu hazırlamaya değer.
