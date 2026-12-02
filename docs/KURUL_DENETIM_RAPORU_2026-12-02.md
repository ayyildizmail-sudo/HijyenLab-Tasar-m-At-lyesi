# HijyenLab Tasarım Atölyesi: Denetim Kurulu Ortak Raporu

Tarih: 2 Aralık 2026
İncelenen kod: `ozellik/urun-fotografi`, commit `be0cf46` (deneme sitesindeki sürümle aynı)
Amaç: Uygulama hijyenlab.com'un içine eklenip yayına alınmadan önce dışarıdan, derinlemesine değerlendirme.

**Kurul hakkında not:** Kurul gerçek kişilerden oluşmuyor. On uzmanlık rolü tanımlandı; beş bağımsız denetçi ikişer rol üstlenip birbirinden habersiz çalıştı. Denetçiler hiçbir dosyayı değiştirmedi, canlı siteye ve veritabanına bağlanmadı. Her bulgu dosya, satır, komut ya da ekran görüntüsüyle kanıtlandı. En ağır üç bulguyu ben ayrıca kendim doğruladım (aşağıda ✔ ile işaretli).

---

## 1. Ortak karar

**Kontrollü yayına aday, ama bugünkü haliyle yayına alınmamalı.**

Fiyat hesabı, katalog, gizlilik temeli ve test disiplini sağlam. Temiz dijital logolarda uygulama iyi çalışıyor. Yayını engelleyen sorunlar dört alanda toplanıyor:

1. Uygulama bazı görsellerde kötü ya da boş sonucu "hazır" gibi gösteriyor.
2. Başka bir müşterinin hazır logosunun yanlış kişiye gösterilme riski var.
3. Talep kaydı ve yönetim paneli için güvenlik ve KVKK işleri tamamlanmadı.
4. Siteye gömme (iframe) ve yayın planı hazır değil.

Kurulun önerisi: **İlk yayın yalnız "tasarım + teklif + WhatsApp" olarak açılsın; talep kaydı ve uygulama içi ölçüm kapalı başlasın.** Aşağıdaki "yayından önce" listesi kapandığında bu sınırlı yayın güvenle yapılabilir.

## 2. Notlar (10 üzerinden)

| Rol | Not | Tek cümlelik görüş |
|---|---|---|
| Uygulama ve bulut güvenliği | 6,5 | Bağımlılıklar temiz, gizli anahtar yok; panel kimliği ve talep API'si korunmalı. |
| Veri gizliliği / KVKK | 5 | Görsel sunucuya gitmiyor (doğrulandı); aydınlatma metni, saklama ve silme eksik. |
| Yazılım mimarı | 4 | Ürün mantığı sağlam, kod tabanı kırılgan ve okunması zor. |
| Test ve kalite güvence | 6 | Kapı ve CI gerçekten çalışıyor; bazı testler metin arıyor, gizli görsel sayımı hataları örtebiliyor. |
| Görüntü işleme | 5 | Temiz logoda iyi; fotoğraf ve bozuk kaynakta 11 senaryonun 3'ünde kötü sonuç "iyi" gösterildi. |
| Ürün ve ticari doğruluk | 7 | Hesaplar doğru ve tek kaynaklı; metin tutarlılığı ve yasal ifadeler düzeltilmeli. |
| Web performansı | 5 | Masaüstünde hızlı; telefonda bazı fotoğraflarda habersiz 21 MB indirme başlıyor. |
| Erişilebilirlik ve mobil UX | 6 | Klavye ve odak iyi; görünmez logo, takılı durum mesajı, iframe sorunları var. |
| Yayın ve operasyon | 5 | Kod hazır sayılır; yayın yolu, yedek, izleme ve geri dönüş belgelenmedi. |
| Ürün yönetimi / dönüşüm | 6,5 | Değer önerisi güçlü; site, uygulama içindeki satış hunisini göremiyor. |
| **Ortalama** | **5,6** | |

## 3. Güçlü yanlar (kurulun ortak görüşü)

- **Fiyat doğruluğu:** Ürün, minimum adet, koli, kargo ve klişe hesabı tek kaynaktan geliyor; sunucu kopyası testle bağlı. Örnek hesap elle doğrulandı (BM12, 5.200 adet, 2 renk, İstanbul = 19.680 TL + KDV).
- **Kalıcı kararlar doğru uygulanmış:** Kolonyalı mendil hiçbir yerde yok. Isıtıcı BM21 dışındaki tekliflerde çıkıyor ve toplama girmiyor.
- **Gizlilik temeli:** Müşteri görseli sunucuya gitmiyor, ön yüzde dış servise istek yok. Depoda ve git geçmişinde gizli anahtar bulunmadı. Canlı bağımlılıklarda açık yok (`npm audit --omit=dev`: 0).
- **Sunucu:** Şema birebir doğrulanıyor, gövde 16 KB ile sınırlı, sorgular parametreli, yönetim paneli XSS'e karşı korumalı.
- **Test disiplini:** 243 test dosyası (231 geçti, 12 gizli görsel bekliyor, 0 başarısız), sunucu 35/35, lint 0 hata, CI her commit'te yeşil.
- **Klavye ve hareket azaltma:** Tüm akış klavyeyle tamamlanabiliyor, odak her adımda doğru yere gidiyor, hareket azaltma açıkken örnekler dönmüyor.
- **Güvenli geri çekilme:** Logosuz manzara, çok renkli degrade, bozuk dosya gibi durumlarda uygulama durup müşteriyi WhatsApp'a yönlendiriyor.

## 4. Yayından önce mutlaka yapılacaklar

Önem sırasına göre. Her madde en az iki rolün ortak bulgusudur ya da tek rolün kritik bulgusudur.

### A. Müşteriye yanlış sonuç gösterme (Kritik)

1. ✔ **Görünmez logo.** Yeşil zemin üzerine beyaz Yakamengen yazısı içeren fotoğraf, "logo oluşturuldu" mesajıyla kabul ediliyor; beyaz logo beyaz pakete çiziliyor ve görünmüyor. Teklifte "0 renk, klişe 0 TL" ve boş paket çıkıyor. (Kanıt: denetçi ekran görüntüsü, kurul başkanı tarafından görüldü.) **Yapılacak:** logo–zemin kontrastı ölçülsün; yetersizse kaynak zemin rengi önerilsin; 0 renkli baskılı teklif durdurulsun.
2. **Bozuk sonuç "uygun" gibi sunuluyor.** Bulanık logo (yazı okunmuyor, 1 fazla klişe = +1.000 TL), düşük kontrastta kaybolan kelime, 90×40 piksellik minik logo ve boş beyaz PNG uyarısız onay ekranına geliyor. **Yapılacak:** kaynakla sonuç arasında kapsama farkı, en küçük boyut ve boş görsel kontrolü; aşılırsa "kontrol gerekli" durumu.
3. ✔ **Başka müşterinin hazır logosu gösterilebilir.** Önceden hazırlanmış müşteri sonuçları yalnız birebir dosya özetiyle değil, şekil benzerliğiyle de (%82–84 örtüşme) devreye giriyor (`frontend/processing-lifecycle.js:127-172`). Benzer logolu başka bir müşteri, başka firmanın görselini görebilir. Ayrıca bu kayıtların gösterdiği 12 dosya depoda hiç yok; eşleşme olursa akış sessizce düşüyor. **Yapılacak:** şekil eşleşmesi kaldırılsın, dosyası olmayan kayıtlar silinsin; mümkünse bu kayıtlar genel paketten tümüyle çıksın.
4. **Takılı durum mesajı.** Bazı fotoğraflarda işlem bittiği halde durum satırı 30 saniyeden uzun "Görsel hazırlanıyor…" diyor; ekran okuyucu da yanlış bilgi veriyor.

### B. Güvenlik (Yüksek)

5. **Yönetim paneli kimliği.** Kimlik `oai-authenticated-user-id` başlığından doğrudan okunuyor (`app/chatgpt-auth.ts:23-25`); imza ya da paylaşılan sır yok. Uygulama barındırma platformunun (Sites/Dispatch) arkasından değil de doğrudan erişilebilirse herkes bu başlığı gönderip tüm talepleri görebilir. Aynı kapı yöneticiye özel Google Vision aramasını da açıyor. **Yapılacak:** yayın yöntemi kesinleşsin; doğrudan erişim canlıda denensin; gerekirse Cloudflare Access ya da imzalı başlık doğrulaması eklensin.
6. **Talep API'si tıkanabilir.** Yalnız "dakikada 20 talep" ve "telefon başına günde 3" sınırı var; IP sınırı ve bot doğrulaması yok. Origin başlığı komut satırından taklit edilebiliyor. **Yapılacak:** Cloudflare Turnstile ve IP başına oran sınırı.
7. **Güvenlik başlıkları.** CSP yalnız `<meta>` etiketinde; `frame-ancestors` bu şekilde çalışmadığı için uygulama her siteye gömülebilir. **Yapılacak:** CSP HTTP başlığı olarak gönderilsin, `frame-ancestors https://www.hijyenlab.com` eklensin; HSTS ve `nosniff` eklensin.
8. **Kalıntı betik.** `index.html` sonunda yayındaki siteden kopyalanmış bir Cloudflare betiği var; CSP engelliyor, her açılışta konsola hata düşüyor. Silinmeli.

### C. KVKK (Kritik/Yüksek; hukuki teyit gerekir)

9. **Aydınlatma metni yok.** Uygulamada "KVKK" ya da "aydınlatma" geçmiyor. Talep formu ve numune formu için veri sorumlusu (İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.), amaç, alıcılar (Cloudflare, WhatsApp/Meta), saklama süresi ve başvuru yolu yazılmalı; ana sitedeki aydınlatma metnine bağlantı verilmeli.
10. **Saklama ve silme işlemiyor.** Süresi dolan talepler yalnız yönetim paneli açılınca siliniyor; zamanlanmış silme yok. Tek bir kişinin kaydını silme düğmesi yok. Tekrar sipariş görseli tarayıcıda süresiz duruyor ve "Taslağı sil" düğmesi onu kapsamıyor (`frontend/reorder.js`).
11. **Yurt dışına aktarım.** D1/Cloudflare ve WhatsApp üzerinden aktarım için dayanak ve Cloudflare veri işleme sözleşmesi hukukçuyla netleşmeli.
12. **"Dış yapay zekâ yok" ifadesi.** Müşteri tarafı için doğru; ama yöneticiye özel arama açıkken görsel Google Vision'a gidiyor ve müşteriye görünen bir ipucu metni "otomatik arama desteklenir" diyor. İpucu kaldırılsın ya da metinde yazılsın.

### D. Siteye ekleme ve yayın (Kritik/Yüksek)

13. ✔ **Canlıya giden ikinci bir göç var.** Canlı dalda (`main`) yalnız 0000–0003 göçleri var. Yani yayında 0005'in yanında 0004 de uygulanacak. 0004 talep tablolarını silip yeniden kuruyor (`drizzle/0004_lead_product_catalog.sql:33-53`). DURUM.md bundan söz etmiyor. **Yapılacak:** önce canlı D1'in tam yedeği; 0004 ve 0005 yedeğin kopyası üzerinde denenip kayıt sayıları karşılaştırılsın.
14. **Yayın platformunun yetenekleri doğrulanmadı.** Uygulama ChatGPT Sites platformunda barınıyor; göçleri platform uyguluyor. Özel alan adı, sürüm geri alma ve D1 yedekleme imkânları platformla netleşmeli.
15. **iframe hazır değil.**
    - Yükseklik bildirimi yok: iç içe iki kaydırma çubuğu oluşuyor.
    - Sabit "Yardım ister misiniz?" çubuğu iframe'in altına yapışıyor; telefonda WhatsApp düğmesine ulaşılamadı.
    - Tekrar sipariş bağlantısı iframe'in kendi adresini üretiyor.
    - Deneme sayfasındaki iframe hâlâ GitHub Pages adresini gösteriyor; orada sunucu olmadığı için talep kaydı çalışmaz.
    - **Yapılacak:** `postMessage` ile yükseklik protokolü; iframe içinde sabit çubuk kaldırılsın; tekrar sipariş bağlantısı site adresini üretsin.
16. **Yayın commit'i.** "DENEME" rozeti (`frontend/index.html`, `app.js:447`), ana sayfadaki `noindex` ve iframe adresi canlıya göre düzenlenmeli.
17. **İzleme yok.** Hata kaydı kapalı (`observability: false`), uptime izlemesi yok. Mevcut duman testi canlıda kullanılamaz (127.0.0.1'e sabit, gerçek kayıt yazıyor); canlı için yalnız okuyan ayrı bir kontrol yazılmalı.

### E. Teklif metinleri (Orta)

18. **Teklif görseli "Demo / kesin teklif değil" diyor**, dosya adı `HijyenLab-On-Teklif-Demo.jpg`, geçerlilik süresi yok. "Ön teklif" ifadesi ve geçerlilik süresi (özellikle kura bağlı Oshibori için) eklensin.
19. **Teslim metinleri birbirini tutmuyor.** Açılış ekranı Oshibori için "teyit edilir" diyor, teklif görseli Oshibori'de de "25 takvim günü" yazıyor. Tarih Pazar gününe düşebiliyor; peşinat ve tasarım onayı hesaba katılmıyor. Teslim cümlesi tek kaynaktan gelsin.
20. **WhatsApp mesajında fiyat yok.** Mesaj yalnız ürün, adet ve koku taşıyor; toplam tutar, renk sayısı, kargo ve teklif kodu eklensin. Isıtıcı satırına "kargo adet başına 350 TL + KDV" eklensin.
21. **Galeri içeriği.** Firma logoları için ürün sahibi izin alındığını belirtti; yazılı izinler bir yerde saklanmalı. Ayrıca bir galeri örneğinde (Asmalı) bir cep telefonu ve kişisel e-posta adresi okunuyor; izin belgesi yoksa bu bilgiler kapatılmalı.

### F. Test güvencesi (Yüksek)

22. **"0 başarısız" tam güvence değil.** Gizli görsel testleri dosya bazında sayılıyor: dosyada bir kez "gizli görsel" geçerse içindeki başka hatalar da gizleniyor. Örnek: bir test, gizli görsel değil eksik bir yerel dosya yüzünden düşüyor ama "bekliyor" listesinde görünüyor. Sayım alt test düzeyine indirilmeli.
23. **Gerçek müşteri görsel seti kalıcı değil.** 23 görsel yalnız bu oturumun geçici klasöründe; görsel işleme regresyonu CI'da korunmuyor. Erişimi kısıtlı kalıcı bir yere taşınmalı.
24. **Gerçek cihaz testi.** iPhone Safari (VoiceOver dahil) ve Android Chrome'da uçtan uca kabul testi yapılmalı.

## 5. Önerilen entegrasyon yöntemi

**Alt alan adı (`atolye.hijyenlab.com`) + ana sayfada tembel yüklenen iframe + "tam ekranda açın" bağlantısı.**

- Alt yol (`hijyenlab.com/tasarim`) önerilmiyor. Uygulama `/api/...` mutlak yollarını kullanıyor, ana siteyle aynı kökene düşüyor ve ana sitedeki bir eklenti açığı tarayıcıdaki taslakları okuyabilir.
- Alt alan adında çerez ve depolama ayrı kalır, `frame-ancestors` ile yalnız hijyenlab.com'un gömmesine izin verilir, geri dönüş iframe adresini tek satırda değiştirmekle olur.
- Platformun özel alan adını desteklediği doğrulanamadı; desteklemiyorsa geçici olarak platform adresi kullanılır.

## 6. Yayın günü kontrol listesi

1. Ürün sahibinin yazılı onayı; logo izinleri ve KVKK metni hazır.
2. Canlı D1'in tam dışa aktarımı; tablo kayıt sayıları not edilir.
3. 0004 ve 0005 göçleri yedeğin kopyasında denenir; kayıt sayıları ve denetim geçmişi aynı kalmalı.
4. Yayın commit'i: DENEME rozeti, `noindex`, iframe adresi, "tam ekranda açın" bağlantısı.
5. CI tamamen yeşil: lint, test kapısı, sunucu testleri, derleme, yerel duman testi, `npm audit`.
6. Önceki `main` yedek etiketiyle işaretlenir; `main` ileri sarılır.
7. Ortam değişkenleri: `LEAD_COLLECTION_ENABLED=false` (panel doğrulanana kadar), `LEAD_RETENTION_DAYS` hukuk onaylı değer, `ADMIN_USER_IDS` yalnız yetkililer, ölçüm kapalı.
8. Yayın; göçlerin uygulandığı doğrulanır.
9. Yalnız okuyan canlı kontrol; gerçek iPhone ve Android'de uçtan uca deneme.
10. Uptime izlemesi ve hata kaydı açılır; ilk 48 saat takip.
11. Geri dönüş: iframe adresi eskiye çevrilir; gerekirse `main` yedek etikete döndürülüp yeniden yayınlanır. Eski kod yeni tabloyla uyumlu (yalnız ek sütun var).

**Yayın günü kapalı başlayacaklar:** talep kaydı, uygulama içi ölçüm, deneysel paket ve flekso önizlemeleri.
**Açık başlayacaklar:** tasarım, teklif, WhatsApp, numune (WhatsApp ile), tekrar sipariş bağlantısı.

## 7. Yayından sonraki 1–2 ay

- **Ölçüm:** Uygulama, kişisel veri içermeyen olay adlarını `postMessage` ile siteye bildirsin; site bunları çerez izni altında Google Analytics'e iletsin. Eksik olaylar eklensin: yükleme başarısız, numune istendi, tekrar sipariş, ısıtıcı eklendi, teklif indirildi.
- **İlk 30 gün metrikleri:** ziyaret → yükleme, yükleme başarı oranı, tasarım hazır / başlatılan, teklif → WhatsApp, WhatsApp → gerçek sipariş (satış ekibi işaretler), numune talebi, ısıtıcı ekleme oranı, mobil/masaüstü kırılımı, hata oranı.
- **Performans:** 117 JS dosyası paketlenip küçültülsün; büyük ürün PNG'leri WebP'ye çevrilsin; sürümsüz görsellere `?v=` eklensin; 21 MB'lık yazı tanıma indirmesi izinli ve ilerleme göstergeli olsun, mobil veride varsayılan kapalı olsun.
- **UX:** Telefonda "Logo veya görsel yükle" düğmesi ilk ekrana alınsın; 13 piksellik "Logolu/Baskısız" seçimleri büyütülsün; fiyat ekranında rakamdan önce ad/telefon istenmesi yeniden düşünülsün.
- **Görüntü işleme:** Eğik tabela için köşe düzeltme; sentetik zor görsel seti CI'ya eklensin; etiketli doğrulama seti ve başarı oranı takibi.
- **Mimari:** `state` nesnesine tek erişim katmanı; `app.js` ve `text-redraw.js` okunur biçime getirilip parçalansın; metin arayan testler davranış testlerine çevrilsin; `kurtarma/` ve `teslim/` arşivleri depodan çıkarılsın (`teslim/OKUYUN.txt` müşteri adı içeriyor); ilgisiz projelerin dalları ayrı depolara taşınsın.

## 8. Önceki raporlara göre değişenler

| Önceki bulgu | Şimdi |
|---|---|
| Talep kaydı her durumda reddediliyor | Düzeldi (yerel denetim; duman testinde 201) |
| Next.js ve zod açıkları | Düzeldi (canlı bağımlılıklarda 0 açık) |
| CI yok | Düzeldi (her commit'te yeşil) |
| Canlı 68 commit geride | Artık 85 commit; birleştirme çakışmasız ama 564 dosya |
| Yönetim paneli girişi canlıda denenmedi | Hâlâ açık (madde 5) |
| Süresi dolan kayıtlar siliniyor | İfade yanıltıcı: yalnız panel açılınca (madde 10) |
| Gerçek müşteri görsel seti kalıcı değil | Hâlâ açık (madde 23) |
| Görsellerde önbellek sürümü yok | Hâlâ açık (galeri hariç) |

## 9. Doğrulanmayanlar

- Yayındaki sitenin `main` ile birebir aynı olduğu.
- Başlık taklidinin canlı ortamda gerçekten mümkün olup olmadığı.
- Platformun özel alan adı, geri alma ve yedekleme yetenekleri.
- Gerçek cihazlardaki hız ve ekran okuyucu davranışı (ölçümler emülasyonla yapıldı).
- Ana sitedeki KVKK metninin içeriği ve çerez izninin varsayılan durumu.

Denetçi kanıtları (ekran görüntüleri, test görselleri, betikler) oturumun geçici klasöründedir ve oturum kapanınca silinir.
