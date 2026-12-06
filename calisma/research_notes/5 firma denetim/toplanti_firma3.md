# HijyenLab denetimi: 2. tur toplantı notu (Firma 3, sosyal medya ve marka ajansı)

**Tarih:** 06.12.2026
**Okunan raporlar:** firma1.md, firma2.md, firma4.md, firma5.md
**Yöntem:** Çelişkili ya da benim gözden kaçırdığım bulguları teslim dosyalarında yeniden kontrol ettim (grep, div sayımı, Playwright ile masaüstü CLS ölçümü). Hiçbir teslim dosyası değiştirilmedi.

**Tutum etiketleri:**
- **KATILIYORUM:** bulguya katılıyorum.
- **KISMEN:** bir bölümüne katılıyorum.
- **KATILMIYORUM:** bulguya katılmıyorum.
- **(doğrulandı):** dosyada ben de kontrol ettim.
- **(doğrulanmadı):** kontrol etmedim ya da edemedim; tutumum diğer kanıtlara dayanıyor.

---

## 1. Diğer firmaların bulgularına tutumum

### 1.1 Firma 1 (F1-01 – F1-46)

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F1-01 Atölye talep kaydetmiyor | KATILIYORUM | Benim F3-02 ile aynı. Kontrolde iframe yalnızca TR ana sayfasında çıktı (TR=1, diğer 10 dil=0). Kritik sorun TR'ye özgü. |
| F1-02 AR yatay taşma ~10.000 px | KATILIYORUM (doğrulandı) | F3-01 ile aynı. Sebep, `hl-web` tuzak alanındaki `left:-9999px`. AR satır 1187'de duruyor. |
| F1-03 CE iddiası | KATILIYORUM | Ben kaçırmışım. Islak havlu kozmetik ürün sayılırsa CE işareti değil 1223/2009 Kozmetik Yönetmeliği uygulanır. F2-14 ve F4-18 de aynı sonuca varıyor. |
| F1-04 40+ marka/kurum logosu | KATILIYORUM | F3-04 ile aynı. Ben ayrıca kaynak dosyalarda otel markalarının izin kanıtı olmadığını belgeledim. |
| F1-05 Kanıtsız üstünlük iddiası | KATILIYORUM | F3-08 ("en iyi") ile aynı. Ayrıca 2024/825 AB Direktifi kapsamına giriyor. |
| F1-06 Görseller kişisel GitHub Pages'te | KATILIYORUM | F3-10 ile aynı. |
| F1-07 GDPR/DSGVO ve Impressum yok | KATILIYORUM | Ben kaçırmışım. Almanca sitede Impressum yasal zorunluluk. |
| F1-08 "Kendi tesisimiz" iddiası, tesis görseli yok | KATILIYORUM | F3-05 ve F3-16 ile aynı. |
| F1-09 "Sizi arayalım" formu WhatsApp açıyor | KATILIYORUM | F5-02 ile aynı. WhatsApp yüklü olmayan masaüstü ziyaretçisinde talep kayboluyor. |
| F1-10 Canlıda canonical TR'yi gösteriyor | KATILIYORUM (doğrulanmadı) | Canlı siteyi ölçmedim. F2-01 aynı tespiti bağımsız yapmış. İki firmanın aynı sonuca varması güçlü kanıt. |
| F1-11 Çelişen iki kurulum yöntemi | KATILIYORUM | F5-30 ve F4-28 ile aynı. Benim F3-36 bulgum da bunu söylüyor. |
| F1-12 231 sayfa elle kuruluyor | KATILIYORUM | F3-36 ile aynı. |
| F1-13 Oshibori şemasında `ja` | KATILIYORUM | F3-11 ile aynı. |
| F1-14 Blogda tarih ve insan yazar yok | KATILIYORUM | F3-16 ile aynı. |
| F1-15 Şema iki kaynaktan geliyor | KATILIYORUM | F3-15 ile uyumlu. F4-11 ise üç kaynak sayıyor (bkz. F4-11). |
| F1-16 Mikrodalga talimatı yanlış | KATILIYORUM | Ben kaçırmışım. Beş firmadan dördü (F1, F2, F4, F5) aynı tespiti yaptı. Güvenlik riski var. |
| F1-17 Kaynaksız hesap varsayımı | KATILIYORUM | Blog metinlerinde kaynak verilmeyen sayılar var. Ayrıntısını tek tek kontrol etmedim. |
| F1-18 İhracat koşulları sessizce farklı | KISMEN | Tespite katılıyorum. Ancak dillere göre farklılaşma bilinçli bir ticari karar olabilir, müşteriye sorulmalı. Öncelik: orta. |
| F1-19 AR hitap tutarsızlığı | KATILIYORUM (doğrulanmadı) | Arapça bilmiyorum. Anadili Arapça bir editörün kontrol etmesi gerekiyor. |
| F1-20 AR açılışta e-posta kırılıyor | KATILIYORUM | AR ekran görüntüsünde düzen sorunları gördüm. RTL içinde LTR e-posta için `dir="ltr"` ya da `<bdi>` kullanılmalı. |
| F1-21 Telefonda ilk ekran kalabalık | KATILIYORUM | F5-10 ve F2-27 ile aynı. Bunu çerez şeridi ve dil şeridi birlikte oluşturuyor. |
| F1-22 Pasif sekme kontrastı | KATILIYORUM | F3-13 ile aynı. |
| F1-23 Ürün sayfalarında lazy-load yok | KATILIYORUM | F4-29 ve F5-24 ile aynı. Ben kaçırmışım. |
| F1-24 92 KB satır içi CSS tekrarı | KATILIYORUM | F3-35 ile aynı. |
| F1-25 Google Fonts Google'dan yükleniyor | KATILIYORUM | GDPR riski var. Münih LG kararı (2022) bilinen emsal. Fontlar yerel barındırılmalı. |
| F1-26 Uzun başlıklar | KATILIYORUM | F4-13 ve F5-20 ile aynı. Etkisi düşük. |
| F1-27 Sayfa uzunluğu (iki giriş) | KATILIYORUM | Ana sayfa telefonda çok uzun. Benim ölçümüm 18.150 px. |
| F1-28 Consent Mode gelişmiş modda | KATILIYORUM | F3 rapor bulgum ile aynı. `url_passthrough` ile birlikte AB'de gizlilik metni bunu açıkça anlatmalı. |
| F1-29 FAQ zengin sonuç beklentisi yanlış | KATILIYORUM (doğrulandı) | Google belgesi: FAQ zengin sonucu 7 Mayıs 2026'dan beri Arama'da gösterilmiyor. |
| F1-30 llms.txt eksik/tutarsız | KATILIYORUM | Sıcaklık bilgisi diğer metinlerle çelişiyor. Önceliği düşük, çünkü llms.txt arama sıralamasını etkilemiyor. |
| F1-31 Form PHP zayıflıkları | KATILIYORUM | F2-31 ve F4-22 ile aynı. Bu üç bulgu birleştirilmeli. |
| F1-32 650 KB otomatik video | KATILIYORUM | F4-06 ile aynı. Durdurma düğmesi yok, bu WCAG 2.2.2 ihlali. |
| F1-33 Emoji ikonlar | KATILIYORUM | F5-18 ile aynı. Emoji, işletim sistemine göre farklı görünüyor ve marka tutarlılığını bozuyor. |
| F1-34 AR paket görselinde ölçü ters | KISMEN | Büyük ihtimalle RTL sıralamasından kaynaklanıyor ("30×25 cm" yerine "cm 30×25" okunuyor). Görselin yeniden yapılması gerekmez, bir Arapça okura kontrol ettirmek yeterli. |
| F1-35 Görsel dosya adları Türkçe | KATILIYORUM | Etkisi düşük. Yalnızca yeni yüklemelerde düzeltilmeli. |
| F1-36 Bölüm kimlikleri karışık | KATILIYORUM | Etkinlik izleme (F3-12) ve çapa bağlantıları için kimlikler tek tip olmalı. |
| F1-37 `#cerez-ayarlari` çapası yok | KATILIYORUM (doğrulandı) | Bağlantı IT ve iletişim bölümünde var. TR ana sayfasında `id="cerez-ayarlari"` 0 kez geçiyor. |
| F1-38 Üç blogda görsel yok | KATILIYORUM | F3-05 (gerçek fotoğraf eksikliği) ile uyumlu. |
| F1-39 Fotoğraf lisansı belirsiz | KATILIYORUM | F3-03 ile aynı. Ben CC BY / CC BY-SA kaynaklarını buldum: atıf zorunlu, atıf yok. Bu yüzden önceliğini yükseltip kritik yapıyorum. |
| F1-40 Hero alt metni genel | KATILIYORUM | F5-09 ve F2-04 ile aynı. |
| F1-41 / F1-42 Kalıp ve tekrarlanan cümleler | KATILIYORUM | F5-12, F5-13 ve F4-38 ile aynı. |
| F1-43 Deneyim izi zayıf | KATILIYORUM | F3-16 ile aynı. |
| F1-44 Kurulum yükü 27–30 saat | KISMEN | Tespite katılıyorum, saat tahmini düşük. 220 alt sayfa için WPML eşleme, Yoast alanları ve test süresi eksik hesaplanmış. Bkz. bölüm 4. |
| F1-45 Hata riski noktaları | KATILIYORUM | F5-32 ile aynı. |
| F1-46 11 dilde değişiklik maliyeti | KATILIYORUM | F3-37 ile aynı. |

### 1.2 Firma 2 (F2-01 – F2-36)

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F2-01 Canonical TR'yi gösteriyor | KATILIYORUM (doğrulanmadı) | F1-10 ile aynı. Canlıda doğrulanmadı ama iki bağımsız tespit var. Yayın öncesi kritik. |
| F2-02 x-default uygulanmıyor | KATILIYORUM | F4-16 ile aynı. Ben kaçırmışım. |
| F2-03 220 sayfada hreflang elle yapılacak | KATILIYORUM | Webmaster için en büyük hata kaynağı bu. Benim F3-36 bulgum ile aynı. |
| F2-04 H1'de anahtar kelime yok | KATILIYORUM | F5-09 ile aynı. |
| F2-05 Anahtar kelimeler pazar diline uymuyor | KATILIYORUM | Ben kaçırmışım. Her pazar için yerel anahtar kelime araştırması gerekiyor. |
| F2-06 "Handtuchwärmer" karışıklığı | KATILIYORUM | Bu terim Almancada banyo havlu radyatörü anlamına geliyor. Ürün adı yerel terimle yeniden seçilmeli. |
| F2-07 Product şeması yok, blog tarihi yok, SSS | KATILIYORUM | F3-15 ile aynı. SSS kısmı doğrulandı (bkz. F1-29). |
| F2-08 Organization iki kaynaktan geliyor | KATILIYORUM | F1-15 ve F4-11 ile birleştirilmeli. |
| F2-09 SEO başlıkları için çift kaynak | KATILIYORUM (doğrulandı) | ES başlığı iki dosyada var: `hijyenlab-seo-basliklar.txt` satır 23 ve `yeni-sayfalar/seo-basliklar-ve-adresler.txt` satır 259. |
| F2-10 Dil şeridi ana sayfaya gönderiyor | KATILIYORUM | Kullanıcı ürün sayfasındayken dil değiştirince bağlamı kaybediyor. WPML dil bağlantısına göre karşılığı olan sayfaya gönderilmeli. |
| F2-11 AR adresler İngilizce, blog planı 11 pazarda aynı | KISMEN | İngilizce AR adresleri teknik olarak kabul edilebilir, paylaşım ve okunabilirlik açısından avantajlı bile sayılabilir. Ancak dillere göre tutarsızlık var (F4-14). Blog planının her pazarda aynı olmasına katılıyorum. |
| F2-12 Referans iddiası diller arasında çelişiyor | KATILIYORUM (doğrulanmadı) | Sayıları dil dil karşılaştırmadım. Tek kaynak sayı tablosu kullanılırsa sorun kendiliğinden çözülür. |
| F2-13 "Geri dönüştürülebilir" iddiası | KATILIYORUM | 2024/825 kapsamında kanıtlanması gereken çevre iddiası. F4-19 ile aynı. |
| F2-14 CE ve AB kozmetik mevzuatı | KATILIYORUM | F1-03 ile aynı. |
| F2-15 Üstünlük iddiaları | KATILIYORUM | F3-08 ve F3-09 ile aynı. |
| F2-16 İhracat listesinde İran ve Rusya | KISMEN | Yaptırım ve itibar riski gerçek. Ancak listede kimin olacağı müşterinin hukuki ve ticari kararı; ajans olarak bu konuda karar veremeyiz. Bu yüzden önceliği müşteriye soru olarak yazdım. |
| F2-17 Mikrodalga hatalı | KATILIYORUM | F1-16 ile aynı. |
| F2-18 GDPR ve Impressum yok | KATILIYORUM | F1-07 ile aynı. |
| F2-19 Çeviri kalitesi yüksek | KATILIYORUM | Benim gözlemim de aynı. İngilizcedeki kısaltmalar (F4-38) küçük bir ton sorunu. |
| F2-20 ISO 14001:2026, Pantone 2027 | KATILIYORUM | Belgenin kendisini de görmedim. "Doğrulanmadı" notu yerinde. |
| F2-21 Görseller kişisel GitHub Pages'te | KATILIYORUM | F3-10 ile aynı. |
| F2-22 Görseller dile özel, alt metin sorunu | KATILIYORUM | Güçlü yön tespitine katılıyorum. Logolardaki alt metinler marka izni sorununu (F3-04) daha da görünür kılıyor. |
| F2-23 TR paket görselinde İngilizce | KATILIYORUM | Küçük bir sorun, ama marka tutarlılığı açısından düzeltilmeli. |
| F2-24 AR taşma | KATILIYORUM (doğrulandı) | F3-01 ile aynı. |
| F2-25 Kiril/Yunan/Arap yazı tipi tutarsız | KISMEN | Kontrolde RU, BG ve EL ana sayfaları Commissioner'ı kendileri yüklüyor (`fonts.googleapis.com/css2?family=Commissioner`, 42 kural). Bu yüzden "yükleme kırık" ifadesine katılmıyorum. Arapça fontun yüklenmemesine ve Commissioner ile Blinker arasındaki marka tutarsızlığına katılıyorum. |
| F2-26 "Yukarı çık" düğmesi satış düğmesine biniyor | KATILIYORUM | Ana sayfada alt şerit (`.hl-serit`) ile `.hl-yukari` aynı köşede. Çözüm, yukarı çık düğmesini şeridin üstüne almak. |
| F2-27 Çerez şeridi ilk ekranın dörtte biri | KATILIYORUM | F5-10 ile aynı. |
| F2-28 Çerez altyapısı ikiye bölünmüş | KATILIYORUM (doğrulandı) | Ürün ve blog HTML'inde "çerez" 0 kez geçiyor. Şerit başlık kodundan geliyor ve ayar bağlantısı yok. Analytics'in iki kez sayılma riski ayrıca test edilmeli. |
| F2-29 Consent Mode advanced ve url_passthrough | KATILIYORUM | F1-28 ve F4-24 ile aynı. |
| F2-30 Google Fonts uzaktan yükleniyor | KATILIYORUM | F1-25 ile aynı. |
| F2-31 Form uç noktası zayıflıkları | KATILIYORUM | F1-31 ile aynı. |
| F2-32 AR yön tema ayarına bırakılmış | KATILIYORUM | Widget içinde `dir="rtl"` açıkça verilmeli, temaya güvenilmemeli. |
| F2-33 Ana sayfa çok uzun, mesaj tekrar ediyor | KATILIYORUM | F3-34 ile aynı. |
| F2-34 Blog yazıları kısa, özgün bilgi az | KATILIYORUM | Sorun uzunluk değil, özgün bilgi eksikliği. F5-26 ile aynı. |
| F2-35 LCP sınırda (2,75–3,01 s) | KISMEN | Yön doğru, ama değer ölçüm kurgusuna bağlı. Bkz. bölüm 4. |
| F2-36 Kurulum yükü hafife alınmış (37–47 s) | KATILIYORUM | Benim 35–50 saatlik tahminime en yakın tahmin bu. |

### 1.3 Firma 4 (F4-01 – F4-39)

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F4-01 AR tuzak alanı taşması | KATILIYORUM (doğrulandı) | F3-01 ile aynı. |
| F4-02 TR satış düğmesi "DENEME" prototipine gidiyor | KATILIYORUM | F3-02 ile aynı. |
| F4-03 Görseller GitHub Pages'te | KATILIYORUM | F3-10 ile aynı. |
| F4-04 Masaüstü CLS 0,18–0,26 | KATILIYORUM (doğrulandı) | Kendi ölçümüm (1366×800, Blinker yüklü): TR 0,239–0,283, EN 0,209–0,213, RU 0,226. Kaymanın kaynağı hero bölümü. İlk raporumdaki "CLS 0" yalnızca telefon ve fontsuz ölçüm içindi. Kendi bulgumu düzelttim. |
| F4-05 Telefonda LCP 4,1–4,5 s | KISMEN | Başlık kodunu, fontu ve GTM'yi içeren en gerçekçi kurgu bu. Değerin kendisi kısma ve sunucu ayarına bağlı. Yön olarak doğru. Bkz. bölüm 4. |
| F4-06 Durdurulamayan video | KATILIYORUM | F1-32 ile aynı. |
| F4-07 Kontrast ve bağlantı ayırt edilebilirliği | KATILIYORUM | F3-13 ile aynı. |
| F4-08 Diyalog adı "Kapat" | KATILIYORUM (doğrulandı) | Kodda `<dialog … id="gizlilik" aria-label="Kapat">` var. Ekran okuyucu diyaloğu "Kapat" olarak okur. |
| F4-09 Blog şemasında tarih yok, yazar şirket | KATILIYORUM | F3-16 ile aynı. |
| F4-10 220 sayfada FAQPage | KATILIYORUM (doğrulandı) | FAQ zengin sonucu artık hiç gösterilmiyor. Şema zararsız ama beklentiden çıkarılmalı. |
| F4-11 Kurum şeması üç kaynaktan geliyor | KATILIYORUM | F1 ve F2 iki kaynak saydı, F4 Yoast'ı da eklemiş. Yoast'ın ürettiği şema da sayılırsa üç kaynak doğru. Tek kaynağa indirilmeli. |
| F4-12 ES başlık çakışması | KATILIYORUM (doğrulandı) | Aynı başlık ES ana sayfasında ve ıslak mendil sayfasında var. |
| F4-13 26 başlık 60 karakteri aşıyor | KATILIYORUM | Etkisi düşük. |
| F4-14 AR blog adresleri İngilizce | KISMEN | Tutarsızlık tespitine katılıyorum. Arapça harfli slug zorunlu değil, bkz. F2-11. |
| F4-15 Canlıda soft-404 (301 ile ana sayfaya) | KATILIYORUM (doğrulanmadı) | Canlı siteyi ölçmedim. Doğruysa, eski adreslerin yeni sayfalara 301 haritası yapılmalı ve bilinmeyen adresler gerçek 404 dönmeli. Ben kaçırmışım. |
| F4-16 x-default farkı | KATILIYORUM | F2-02 ile aynı. |
| F4-17 Kanıtsız üstünlük | KATILIYORUM | F3-08 ile aynı. |
| F4-18 CE yanıltıcı | KATILIYORUM | F1-03 ile aynı. |
| F4-19 Geri dönüştürülebilir | KATILIYORUM | F2-13 ile aynı. |
| F4-20 Mikrodalga | KATILIYORUM | F1-16 ile aynı. |
| F4-21 Kanıt bekleyen teknik iddialar | KATILIYORUM | F5-06 ile aynı. |
| F4-22 Form PHP köken ve IP sınırı | KATILIYORUM | F1-31 ile aynı. Vekil sunucu arkasında IP'ye göre sınırlama doğru çalışmaz; bu iyi bir ek tespit. |
| F4-23 Google Fonts dışarıdan ve iki kez geliyor | KATILIYORUM | RU ürün sayfaları Commissioner ve Blinker'ı ayrı ayrı yüklüyor. Fontun iki kez gelmesi tema ile birlikte olası. |
| F4-24 İzinden önce çerezsiz ölçüm isteği gidiyor | KATILIYORUM | Gelişmiş Consent Mode böyle çalışıyor. Hukuki değerlendirme müşterinin avukatına bırakılmalı. |
| F4-25 Oshibori'de kapanmamış div | KATILIYORUM (doğrulandı) | 59 açılış `<div>`, 58 kapanış `</div>` var. Rulo sayfası dengeli (67/67). |
| F4-26 İletişim formunda yinelenen kapsayıcı | KATILIYORUM (doğrulanmadı) | Ayrıntısını kontrol etmedim. Düşük öncelik. |
| F4-27 AR font yüklenmiyor, Blinker temaya bağlı | KATILIYORUM (doğrulandı) | `"Noto Sans Arabic"` yalnızca 2 kuralda geçiyor ve hiçbir yerde yüklenmiyor. TR ve AR ana sayfaları Blinker'ı yüklemiyor. |
| F4-28 Paketler dağınık, talimat çelişiyor | KATILIYORUM | F5-30 ve F5-33 ile aynı. |
| F4-29 Büyük görseller, ürün sayfasında lazy yok | KATILIYORUM | F1-23 ile aynı. |
| F4-30 Logolar paket maketlerinde | KATILIYORUM | F3-04 ile aynı. Maket üzerinde marka kullanımı ima edilen onay anlamına geliyor, bu yüzden risk daha yüksek. |
| F4-31 Küçük dokunma hedefleri | KATILIYORUM | WCAG 2.5.8 kapsamında, düşük–orta öncelik. |
| F4-32 BreadcrumbList şeması yok | KATILIYORUM | F3-15 ile aynı. |
| F4-33 Şema ve llms.txt yalnızca TR verisi veriyor | KATILIYORUM | Yabancı pazarlar için iletişim ve adres bilgisi dile göre verilmeli. |
| F4-34 Ana sayfa 21–24 ekran boyu | KATILIYORUM | Ölçümler birbirine yakın, sadece ekran boyu tanımı farklı. Bkz. bölüm 4. |
| F4-35 Hız özeti | KATILIYORUM | Önerilen önlemler benimkilerle örtüşüyor: ortak CSS dosyası, kendi alan adı, font önyükleme. |
| F4-36 "Aynı gün" kurulum gerçekçi değil | KATILIYORUM | 45–60 saat üst sınır, gerçekçi. |
| F4-37 Bakım 11 kat iş | KATILIYORUM | F3-37 ile aynı. |
| F4-38 Kalıp ifadeler, EN kısaltmalar | KATILIYORUM | B2B İngilizce metinde "we're / you'll" gibi kısaltmalar resmi tonu zayıflatıyor. |
| F4-39 E-E-A-T zayıf | KATILIYORUM | F3-16 ile aynı. |

### 1.4 Firma 5 (F5-01 – F5-33)

| Bulgu | Tutum | Gerekçe |
|---|---|---|
| F5-01 Teklif aracı talep kaydetmiyor | KATILIYORUM | F3-02 ile aynı. Sorun yalnızca TR ana sayfasında. |
| F5-02 Form WhatsApp açıyor | KATILIYORUM | F1-09 ile aynı. |
| F5-03 Yabancı bloglar "Design Studio"ya yönlendiriyor | KATILIYORUM (doğrulandı) | Ben kaçırmışım. Kontrolde 4 EN blogunda, DE blog 05'te (4 kez) ve 06'da (2 kez) geçiyor. Yabancı ana sayfalarda atölye yok. |
| F5-04 Üstünlük ve referanslarla ima edilen onay | KATILIYORUM | F3-04 ve F3-08 ile aynı. |
| F5-05 Mikrodalga | KATILIYORUM | F1-16 ile aynı. |
| F5-06 Kanıt gerektiren ürün iddiaları | KATILIYORUM | F4-21 ile aynı. |
| F5-07 "Bir dermatoloğa göre" | KATILIYORUM (doğrulandı) | Blog 09 satır 71'de geçiyor. Kaynak gösterilmeyen uzman alıntısı hem E-E-A-T hem tüketici hukuku açısından risk. |
| F5-08 Blog 06'da fiyat rakamı yok | KISMEN | Başlığın verdiği söz ile içerik arasındaki tutarsızlığa katılıyorum. Çözüm iki yönlü olabilir: ya bir fiyat aralığı verilir ya da başlık değiştirilir. Bu müşterinin ticari kararı. |
| F5-09 H1 genel | KATILIYORUM | F2-04 ile aynı. |
| F5-10 Mobil ilk ekran kaplı | KATILIYORUM | F2-27 ile aynı. |
| F5-11 Üreticiyi kanıtlayan içerik yok | KATILIYORUM | F3-05 ile aynı. |
| F5-12 / F5-13 Kopya ve kalıp cümleler | KATILIYORUM | F1-41 ve F1-42 ile aynı. |
| F5-14 Oshibori tarihçesinde doğrulanamayan tarih | KATILIYORUM (doğrulanmadı) | Tarih iddiasını ben de doğrulayamadım. Kaynak gösterilmeli ya da metin "geleneksel olarak" diye yumuşatılmalı. |
| F5-15 Küçük Türkçe ve arayüz hataları | KATILIYORUM | Benim F3 metin bulgularımla örtüşüyor. |
| F5-16 github.io | KATILIYORUM | F3-10 ile aynı. |
| F5-17 Ana sayfa Blinker yüklemiyor | KATILIYORUM (doğrulandı) | TR ve AR ana sayfaları Blinker yüklemiyor. Kontrol, CLS ölçümünde font eklenince değerin değiştiğini de gösterdi. |
| F5-18 Zayıf odak göstergesi, emoji | KATILIYORUM (doğrulandı) | Kodda `outline:none` ve `0 0 0 3px rgba(…,.12)` var. Kontrast 3:1'in çok altında, WCAG 2.4.7 ve 1.4.11 ihlali. |
| F5-19 AR hero aynalanmamış | KISMEN (doğrulanmadı) | Taşma nedeniyle AR ekran görüntüsünü ancak CSS düzeltmesiyle alabildim. Aynalama ayrıntısını kesin ölçmedim. F2-32'deki `dir` sorunuyla bağlantılı olabilir. |
| F5-20 Uzun başlık ve açıklama | KATILIYORUM | F4-13 ile aynı. |
| F5-21 SSS beklentisi güncel değil | KATILIYORUM (doğrulandı) | Google belgesi: "This feature will no longer appear in Google Search starting May 7, 2026". İlk raporumda Ağustos 2023 kısıtlamasını kaynak almıştım; F5 daha güncel. |
| F5-22 Başlıklar JavaScript ile yazılıyor | KATILIYORUM (doğrulanmadı) | Google JS'i çalıştırır, ama sosyal ağ önizleme botları çalıştırmaz. Bu, benim OG bulgumu (F3-06/07) güçlendiriyor. Başlıklar Yoast alanına yazılmalı. |
| F5-23 GDPR yok | KATILIYORUM | F1-07 ile aynı. |
| F5-24 Lazy loading yok | KATILIYORUM | F1-23 ile aynı. |
| F5-25 Sosyal kanıt ve fiyat aracı çok aşağıda | KATILIYORUM | F3-34 ile aynı. Referans şeridi hero'nun hemen altına alınmalı. |
| F5-26 Ürün ve blog sayfaları kısa | KATILIYORUM | F2-34 ile aynı. |
| F5-27 CLS 0,16–0,20 hero'da | KATILIYORUM (doğrulandı) | F4-04 ile aynı. Benim ölçümüm 0,21–0,28. |
| F5-28 Ana sayfa HTML'i ağır, CSS tekrarı | KATILIYORUM | F3-35 ile aynı. |
| F5-29 Görseller dış alan adında, tema yükü bilinmiyor | KATILIYORUM | Tüm laboratuvar ölçümlerinin ortak sınırı bu: tema dahil değil. |
| F5-30 Çelişen iki talimat ve eski dosyalar | KISMEN | Tespite tamamen katılıyorum. F5 kritik demiş, ben yüksek diyorum. Sorun yayından önce tek talimat ile kapatılabilir, ziyaretçiye doğrudan zarar vermiyor. Yine de listemde 7. sırada. |
| F5-31 Bakım maliyeti | KATILIYORUM | F3-37 ile aynı. |
| F5-32 Hata riski yüksek noktalar | KATILIYORUM | F1-45 ile aynı. |
| F5-33 Paket yapısı karışık | KATILIYORUM | F4-28 ile aynı. |
| F5 güçlü yönler listesi: "mobilde yatay kayma yok" | KATILMIYORUM (doğrulandı) | AR ana sayfasında telefonda ~10.000 px yatay kayma var (F1-02, F2-24, F4-01, F3-01). Bu ifade "AR hariç" diye düzeltilmeli. |

**Toplam tutum:** 154 bulgunun büyük çoğunluğunda KATILIYORUM. 12 bulguda KISMEN. KATILMIYORUM yalnızca bir güçlü yön ifadesinde (F5).

---

## 2. Kendi bulgularımda yaptığım değişiklikler

| Bulgu | Değişiklik | Neden |
|---|---|---|
| F3-02 Atölye | **Daraltıldı.** Kapsam artık yalnızca TR ana sayfası. Kritik derecesi korunuyor. Yeni alt madde: yabancı bloglardaki "Design Studio" atıfları (F5-03). | Yabancı ana sayfalarda iframe yok; bunlar WhatsApp ve e-posta kullanıyor. |
| F3-14 Yazı tipleri | **Derecesi düşürüldü: yüksek → orta.** | RU, BG ve EL sayfaları Commissioner ile Kiril ve Yunan harflerini karşılıyor. Kalan sorunlar: Arapça font yok; Commissioner ile Blinker arasında marka tutarsızlığı var; TR ana sayfası Blinker'ı yüklemiyor. |
| CLS ölçümüm ("CLS 0") | **Düzeltildi ve yeni bulgu eklendi: F3-39 masaüstü CLS ≈0,2–0,28 (yüksek).** | Önceki ölçüm yalnızca telefon ve fontsuzdu. Masaüstünde font yüklenince hero kayıyor. |
| F3-03 Lisans, F3-04 Marka | **Kritik olarak korundu.** | CC BY / CC BY-SA atıf yükümlülüğünün ve otel markalarının izin kanıtı olmadığının kaynak belgeleri benim raporumda. Diğer firmalar konuyu "belirsiz" diye bıraktı. |
| F3-15 Şema | **Genişletildi.** Eklenenler: ES başlık çakışması (F4-12), x-default (F2-02), FAQ'nun artık gösterilmediği (F5-21). | Diğer firmaların doğrulanmış ek tespitleri. |
| Kaynak düzeltmesi (FAQ) | İlk raporda kaynak Ağustos 2023 kısıtlamasıydı. **Güncellendi:** 7 Mayıs 2026'dan itibaren FAQ zengin sonucu hiç gösterilmiyor. | Google'ın resmi belgesini yeniden okudum. |
| Kaçırdığım konular (yeni F3 maddeleri olarak eklenecek) | CE iddiası; geri dönüştürülebilir iddiası; mikrodalga ve güvenlik uyarısı; GDPR ve Impressum; canlıda soft-404 (doğrulanmadı); x-default; dermatolog alıntısı; kapanmamış div; ürün sayfalarında lazy-load; emoji ikonlar; odak halkası; diyalog adı; EN kısaltmalar; pazar anahtar kelimeleri ve "Handtuchwärmer". | Bu tespitler diğer firmalardan geldi. Kanıtlarını kontrol ettim ya da makul buldum. |
| Genel puan | **6,4 → 6,0.** | Hukuki ve güvenlik iddiaları (CE, mikrodalga, GDPR) ile masaüstü CLS eklendi. |

Hiçbir bulgumu tamamen geri çekmedim.

---

## 3. Ortak ilk 15 öncelik (kritikten başlayarak)

| # | Öncelik | İş | İlgili bulgular |
|---|---|---|---|
| 1 | Kritik | AR tuzak alanı taşmasını düzelt: `left:-9999px` yerine `clip-path` / `inset-inline-start` kullan ya da alanı görsel olarak gizle. Tek satırlık değişiklik. | F1-02, F2-24, F3-01, F4-01 |
| 2 | Kritik | TR ana satış yolunu düzelt: "DENEME" atölyesi yayından kaldırılsın ya da gerçek talep kaydı (e-posta + CRM) eklensin. "Sizi arayalım" formu e-posta göndersin. | F1-01, F1-09, F3-02, F4-02, F5-01, F5-02 |
| 3 | Kritik | Canlıda canonical, hreflang ve x-default'u düzelt, 301 haritasını hazırla. Soft-404 kontrol edilsin. | F1-10, F2-01, F2-02, F4-15, F4-16 |
| 4 | Kritik | CC lisans atıfları eklensin ya da görseller değiştirilsin. Marka ve kamu kurumu logoları için yazılı izin alınsın; izin yoksa logolar kaldırılsın (maketler dahil). | F1-04, F1-39, F3-03, F3-04, F4-30, F5-04 |
| 5 | Kritik | Hukuki iddialar: CE kaldırılsın ya da düzeltilsin. "Geri dönüştürülebilir", "en iyi" ve "her ülkeye" iddiaları kanıtlansın ya da kaldırılsın. | F1-03, F1-05, F2-13–15, F3-08, F3-09, F4-17–19 |
| 6 | Yüksek | Mikrodalga cümlesi düzeltilsin, güvenlik ve alkol/kolonya uyarıları eklensin. Dermatolog alıntısı ve kanıtsız teknik iddialar temizlensin. | F1-16, F2-17, F4-20, F4-21, F5-05–07 |
| 7 | Yüksek | Tek talimat dosyası hazırlansın, eski bölüm dosyaları ve zip'ler arşivlensin. | F1-11, F4-28, F5-30, F5-33 |
| 8 | Yüksek | Yayın sırası belirlensin: önce alt sayfalar, sonra ana sayfa. Kurulum için CSV ile toplu içe aktarma ve sayfa başına kontrol listesi kullanılsın. | F1-12, F1-44–46, F2-03, F2-36, F4-36, F5-32 |
| 9 | Yüksek | GDPR, Impressum ve çerez ayarları: tek onay altyapısı, `#cerez-ayarlari` bağlantısı, Consent Mode'un metinde açıklanması. | F1-07, F1-28, F1-37, F2-18, F2-28, F2-29, F4-24, F5-23 |
| 10 | Yüksek | Masaüstü CLS: fontlar önyüklensin, fallback metrikleri (`size-adjust`) ayarlansın, hero yüksekliği sabitlensin. | F3-39, F4-04, F5-27 |
| 11 | Yüksek | Görseller kendi alan adına taşınsın. Ortak harici CSS dosyası kullanılsın. Ürün sayfalarında lazy-load ve doğru boyut uygulansın. Video durdurulabilir olsun. | F1-06, F1-23, F1-24, F1-32, F3-10, F4-03, F4-06, F4-29, F5-24, F5-28 |
| 12 | Yüksek | Sosyal paylaşım: her dil ve her sayfa için OG görseli. Yoast başlık ve açıklama alanları tek kaynaktan doldurulsun (JS ile başlık yazma kaldırılsın). | F2-09, F3-06, F3-07, F4-12, F5-22 |
| 13 | Yüksek | E-E-A-T: gerçek fabrika ve ürün fotoğrafları, blogda yazar ve tarih, üretim tesisi bilgisi, alıntılara kaynak. | F1-08, F1-14, F1-43, F3-05, F3-16, F4-39, F5-11 |
| 14 | Orta | Şema: `ja` → `tr`, Product ve BreadcrumbList şemaları, blog tarihleri, tek Organization kaynağı, FAQ beklentisinin kaldırılması. | F1-13, F1-15, F2-07, F2-08, F3-11, F3-15, F4-09–11, F4-32 |
| 15 | Orta | Erişilebilirlik ve tutarlılık: kontrast, odak halkası, diyalog adı, Arapça font, yerel fontlar, AR'de `dir="rtl"`, yabancı bloglardaki "Design Studio" atıfları, etkinlik izleme, pazara özel anahtar kelimeler. | F1-22, F1-25, F2-05, F2-06, F2-32, F3-12–14, F4-07, F4-08, F4-27, F5-03, F5-18 |

---

## 4. Sayısal farklar: hangisi daha doğru?

### LCP (telefon, kısılmış bağlantı)

| Firma | LCP |
|---|---|
| F1 | 1,2 s |
| F5 | 1,2–1,4 s |
| F3 (ben) | 1,5–2,0 s |
| F2 | 2,75–3,01 s |
| F4 | 4,1–4,5 s |

**Gerçeğe en yakın değer F4'ünki.** Gerekçeler:
- F4, başlık kodunu (GTM, çerez şeridi), Blinker fontunu ve Google Fonts isteğini dahil etmiş. Canlı sitede bunların hepsi var.
- Benim ve F1/F5'in ölçümleri yalnızca HTML widget'ını yerel sunucudan ölçüyor. Bunlar alt sınır sayılmalı.
- Hiçbir ölçüme The7 teması, WPML ve Elementor dahil değil. Bu yüzden canlı değer F4'ünkünden de kötü olabilir.

**Ortak sonuç:** "LCP iyi" denmemeli. Yayından sonra PageSpeed Insights ve CrUX ile gerçek ölçüm yapılmalı. Hedef ≤2,5 s.

### CLS
- F4'ün (0,18–0,26) ve F5'in (0,16–0,20) masaüstü ölçümleri doğru.
- Benim ilk "0" değerim telefon ve fontsuz ölçüme aitti, yeniden ölçünce 0,21–0,28 çıktı.

### Kurulum süresi

| Firma | Saat |
|---|---|
| F1 | 27–30 |
| F5 | 30–40 |
| F3 (ben) | 35–50 |
| F2 | 37–47 |
| F4 | 45–60 |

**Önerim: 35–50 saat. Atölye düzeltmesi için ayrıca 1–2 gün.** Gerekçeler:
- F1, 220 alt sayfanın her biri için gereken WPML eşleme, Yoast alanları, öne çıkan görsel ve dil kontrolü süresini düşük tutmuş. Sayfa başına yaklaşık 6–8 dakika × 220 sayfa ≈ 22–30 saat, ve bu yalnızca alt sayfalar.
- F4'ün üst sınırı (60 s), test ve düzeltme turları uzarsa gerçekçi. Ama CSV ile toplu içe aktarma kullanılırsa 45–50 saatin altına iner.
- "Aynı gün kurulum" hiçbir senaryoda gerçekçi değil. Bu noktada beş firma da hemfikir.

### Sayfa uzunluğu
- **Piksel yüksekliği:** Telefonda ana sayfa için bütün firmalar 17.800–20.300 px aralığında. Fark ekran genişliği ve çerez şeridinden kaynaklanıyor; ölçümler tutarlı. F4'ün "21–24 ekran boyu" ifadesi aynı değerin ekran sayısına çevrilmiş hali.
- **Kelime sayısı:**
  - F2 ve F5'in ~1.500 kelimesi görünen metni (innerText) sayıyor.
  - Benim ve F4'ün ~1.700–2.000 kelimesi gizli sekme ve SSS metnini de sayıyor (KVKK hariç).
  - **Kullanıcı deneyimi için doğru ölçü görünen metin (~1.500).** Google gizli sekmedeki metni de indekslediği için SEO açısından ~1.700–2.000 de geçerli. İki sayı birlikte verilmeli.

### Telefon numarası geçişleri
- F1/F2: 140 dosya. F4/F5: 77 dosya / 246 geçiş.
- Farkın sebebi büyük ihtimalle arama kalıbı (`905425699869` ile "0542 569 98 69" biçimleri).
- **Hangisinin doğru olduğu doğrulanmadı.** Öneri: değişiklik yapılacağı zaman tüm biçimleri kapsayan bir düzenli ifadeyle sayım yapılmalı.

---

## 5. Diğer firmaların yapay zekâ metni sonuçları ve yapılması gerekenler

**Beş firmanın ortak sonucu doğru.** Google, yapay zekâyla yazılmış metni yalnızca bu yüzden cezalandırmıyor. Google Search Central'ın Şubat 2023 tarihli "AI-generated content" yazısına göre ölçüt yardımcı ve özgün içerik. Ancak "scaled content abuse" politikası, değer katmadan toplu üretilmiş sayfaları spam sayıyor. HijyenLab'in riski bu ikinci kategoriye yaklaşmak:
- 154 blog sayfası, 11 dilde aynı iskelet.
- Kalıp girişler ("İyi haber", "Bu yazıda").
- Sayfalar arası kopya bloklar.
- Yazar, tarih ve birinci elden kanıt yok.

**Risk derecesi:**
- F1 riski düşük (7,5/10) görüyor. F2, F4 ve F5 orta diyor.
- Ben **orta** derecede kalıyorum. Metinlerin dil kalitesi yüksek; sorun, metinlerin deneyim izi taşımaması ve 11 dilde aynı konu planını izlemesi.
- F1'in düşük derecesi tek tek metinlerin kalitesine bakınca doğru. Ama 231 sayfalık toplu yayının örüntüsü dikkate alındığında risk orta.

**Yapılması gerekenler (ortak öneri):**
1. **Yazar ve tarih:** Her blog yazısında gerçek bir yazar (ad, unvan, kısa biyografi) ve yayın/güncelleme tarihi olsun. Bunlar BlogPosting şemasına da işlensin.
2. **Birinci elden içerik:** Fabrika ve üretim fotoğrafları, gerçek test sonuçları (ör. nem ve sıcaklık ölçümü), müşteri vaka çalışmaları (otel adı izinliyse).
3. **Kalıp temizliği:** "İyi haber", "Bu yazıda", "bir dermatoloğa göre" gibi kalıplar kaldırılsın. Sayfalar arası kopya bloklar tek bir bloğa indirilsin ya da yeniden yazılsın.
4. **Anadili konuşan editör:** Özellikle EN (kısaltmalar, B2B tonu), DE (terimler, ör. Handtuchwärmer) ve AR (hitap, RTL) metinleri bir anadili editöründen geçsin.
5. **Pazara özel konu planı:** 11 dilde aynı 14 konu yerine, her pazar için en az 2–3 yerel konu (yerel mevzuat, yerel otelcilik alışkanlıkları) eklensin.
6. **İnsan doğrulaması:** Tarih, istatistik ve teknik iddialar (oshibori tarihçesi, mikrodalga, CE, ISO) yayından önce bir insan tarafından kaynağına bakılarak kontrol edilsin.
7. **Yayını kademelendirme:** 154 blog yazısı aynı gün yayınlanmasın. Önce düzeltilmiş TR ve EN yazıları, ardından diğer diller haftalık partiler halinde yayınlansın.

**Kaynaklar (ilk raporla aynı, yeniden kontrol edildi):**
- Google Search Central Blog, "Google Search's guidance about AI-generated content" (Şubat 2023).
- Google Arama spam politikaları, "Scaled content abuse" (Mart 2024).
- Google, "Creating helpful, reliable, people-first content".
- Google FAQPage belgesi: FAQ zengin sonucu 7 Mayıs 2026'dan itibaren gösterilmiyor.
