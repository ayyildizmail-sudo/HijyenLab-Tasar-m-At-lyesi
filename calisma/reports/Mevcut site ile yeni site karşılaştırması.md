# Mevcut hijyenlab.com ile yeni ana sayfanın karşılaştırması

Tarih: 29 Kasım 2026 · Karşılaştırılan: şu an yayındaki www.hijyenlab.com ana sayfası ve birlikte hazırladığımız yeni ana sayfa (webmaster paketi)

## Kısa sonuç

**Yeni ana sayfa açık ara daha güçlü.** Karşılaştırdığım 14 başlığın 11'inde yeni sayfa önde, 1'inde eşit, 2'sinde mevcut site önde.

- **En büyük fark hız ve düzen.** Yeni sayfa telefonda yaklaşık **4 kat daha az veri** indiriyor (7,5 MB yerine 1,9 MB). Açılırken içerik **yerinden kaymıyor**: mevcut sitenin kayma puanı Google sınırının 8 katı, yeni sayfa sınırın altında.
- **Müşterinin yolu kısaldı.** Her bölümden tek tıkla Tasarım Atölyesi'ne, WhatsApp'a ya da forma gidiliyor. Mevcut sitede yalnızca köşedeki WhatsApp düğmesi ve sayfanın sonundaki form var.
- **Bilgiler güncel ve tutarlı.** Mevcut sitedeki eski belgeler (OHSAS 18001, ISO 22000:2005), "6 renk", "3 yıl" ve kanıtsız "çevre dostu" ifadeleri yeni sayfada yok.
- **Mevcut sitenin üstün olduğu iki nokta:** sayfa daha kısa, ve şu an çalışan, denenmiş bir site. Yeni sayfa henüz WordPress'e kurulmadı ve yayın öncesi birkaç eksiği var (aşağıda).

## 1. Ölçümler

Telefon (Pixel 5 görünümü) ve bilgisayar (1366 piksel genişlik), Chromium tarayıcısı, 29.11.2026.

| | Mevcut site | Yeni sayfa | Fark |
|---|---|---|---|
| **İndirilen toplam veri (telefon)** | ~7,5 MB | ~1,9 MB | **%75 daha az** |
| Bunun görsel kısmı | ~6,6 MB | ~0,9 MB | %87 daha az |
| İstek sayısı | 156 | 108 | %31 daha az |
| En büyük içeriğin görünmesi (LCP, telefon) | 3,0 sn | 1,9 sn | daha hızlı* |
| Sayfa kayması (CLS, telefon) | **0,82** | **0,09** | Google'ın "iyi" sınırı 0,10 |
| Sayfa kayması (CLS, bilgisayar) | 0,44 | 0,003 | |
| Ana başlık (H1) | **yok** | var ("En iyilerin tercihi") | arama motoru için önemli |
| WhatsApp bağlantısı | 1 (köşedeki yüzen düğme) | 7 (açılış, alt şerit, ürünler, iletişim…) | |
| Telefonda sayfa uzunluğu | ~9.200 piksel | ~15.400 piksel | **yeni sayfa %67 daha uzun** |

\* **Ölçüm hakkında dürüst not:** Yeni sayfayı, yeni bölümleri canlı sitenin bir kopyasına yerleştirerek ölçtüm. Tema dosyaları gerçek siteden geldi, ama sayfanın kendisi ve yeni görseller bu bilgisayardan geldiği için süre ölçümleri (LCP, yüklenme) yeni sayfa lehine biraz iyimser. **Veri miktarı, istek sayısı ve kayma puanı ise güvenilir.** Webmaster kurduktan sonra Google PageSpeed Insights ile gerçek ölçüm yapılmalı.

**Sayfa kayması neden önemli:** Mevcut sitede telefonda sayfa açılırken içerik birkaç kez aşağı yukarı zıplıyor. Ziyaretçi bir yere dokunmak isterken başka bir yere dokunuyor. Google bunu sıralamada da hesaba katıyor. Asıl sebepler açılıştaki Slider Revolution slaytı, The7 yükleme animasyonu ve boyutu belirtilmemiş görseller. Yeni sayfada üçü de çözüldü.

## 2. Bölüm bölüm karşılaştırma

| Konu | Mevcut site | Yeni sayfa | Önde olan |
|---|---|---|---|
| **Açılış** | Büyük otel fotoğrafı, "En İyilerin Tercihi!", 4 otel logolu paket (Slider Revolution ile, ağır). Fiyat alma düğmesi yok. | Aynı güçlü mesaj ve logolu paketler korundu. Telefon, WhatsApp ve "Logonuzla fiyat alın" düğmeleri ilk ekranda. Sektör seçimi (otel, restoran, kurum, şirket), durdurma düğmesi. | **Yeni** |
| **Ürünler** | Ürünler var ama ölçü, en az adet ve fark net değil. | Rulo, katlı, mendil, Oshibori ve ısıtıcı ayrı kartlarda. Gerçek oranlı görseller, beyaz ve renkli zemin yan yana, ölçüler, en az adetler, "En çok tercih edilen 25×30" etiketi, her kartta "Bu ürünle fiyat alın". | **Yeni** |
| **Koku** | Yok | Dört koku kartı, IFRA logosu ve kısa açıklaması, 20.000 adetten özel koku. | **Yeni** |
| **Sıcak / soğuk kullanım** | Slayt; "Türk Gıda Kodeksi", "3 yıl" gibi doğrulanması gereken ifadeler. | "Bir havlu, iki karşılama": mevsime göre açılan sıcak/serin anlatım, 3 adım, simgeler. | **Yeni** |
| **Referanslar** | Logolu paket görselleri; artık çalışılmayan bazı müşteriler de var. | 39 güncel müşteri, kayan 4 sıra, durdurma düğmesi. | **Yeni** |
| **Ücretsiz numune** | Bölüm var. | "Türkiye'nin en iyi" mesajı korundu, 3 adım, "en geç ertesi gün kargoda" (cuma–pazar "pazartesi" yazıyor), formda numune hazır seçili. | **Yeni** |
| **Tasarım Atölyesi** | Ayrı bölüm. | Sayfanın içine gömüldü; bütün "fiyat alın" düğmeleri buraya gidiyor. Üretim süresi ve "değişiklik ücretsiz" bilgisi eklendi. | **Yeni** (ama bkz. eksikler) |
| **Hazır seriler / baskısız ürün** | "Hazır serilerimizden seçin". | "Logo şart değil: baskısız ürünler": koli içi adetler, en az 1 koli, kokular. | **Yeni** |
| **Baskı** | "3 yıl ve 6 renk UV" (renk sayısı müşteriye verilmemeli). | "Tasarımdan pakete, hepsi bizde": tasarım, klişe, flekso baskı, selefon adımları. Renk sayısı yazmıyor. | **Yeni** |
| **Belgeler ve ihracat** | Eski belgeler (OHSAS 18001 artık geçerli değil, ISO 22000:2005 eski sürüm) ve belge kuruluşu logoları. | Güncel 8 belge (ISO 9001, 14001:2026, 22000:2018, 45001, GMP, CE, IFRA, MSDS) logolu mühürlerle, dünya haritası, "Her ülkeye ihracat". | **Yeni** |
| **Çevre** | "Çevre dostu üretim" (kanıtsız çevre iddiası, AB'de 27.09.2026'dan beri yasak; ihracat müşterisi için risk). | "Kullanıldıktan sonra da değerli": ambalaj ve havlu için "geri dönüştürülebilir", sizin onayınızla. | **Yeni** |
| **İletişim ve alt bilgi** | Sayfanın sonunda form, tema alt bilgisi, köşede yüzen WhatsApp düğmesi. | Renkli WhatsApp/telefon/e-posta kartları, kısa form (zorunlu yalnızca ad, telefon, KVKK), tekrar sipariş ve kurumsal teklif bağlantıları, Instagram ve X, kendi alt bilgisi, KVKK sayfası hazır. | **Yeni** |
| **Telefonda kullanım** | Yüzen WhatsApp düğmesi içeriğin üstünü kapatıyor; sayfa kayıyor. | Alt şeritte "Logonuzla fiyat alın" ve WhatsApp, iletişim kartları 3 simge, kayma yok. Ama sayfa daha uzun. | **Yeni** |
| **Sayfa uzunluğu** | Daha kısa. | Telefonda %67 daha uzun; daha çok bilgi var ama daha çok kaydırma gerekiyor. | **Mevcut** |
| **Hazır olma durumu** | Yayında, çalışıyor. | Henüz kurulmadı; aşağıdaki eksikler giderilmeli. | **Mevcut** |
| **Diğer diller** | 8 dil var (bölümler eski). | Yalnızca Türkçe hazır; diğer dillerde şimdilik eski bölümler kalacak. | **Eşit** (ikisi de dil sayfalarında eski hâlde) |

## 3. Mevcut sitenin güçlü yanları

1. **Açılıştaki otel logolu paketler** (Sheraton, Swissôtel, Rixos, Mövenpick) beş saniyede güven veriyor. Bu, sitenin en güçlü yanıydı; yeni sayfada aynen korundu.
2. **Kısa sayfa.** Ziyaretçi daha az kaydırarak sona ulaşıyor.
3. **Yayında ve denenmiş.** Site ve formu bugün çalışıyor.
4. **Sekiz dil** sayfası var (içerikleri eski olsa da).

## 4. Mevcut sitenin eksikleri

1. **Ağır ve yavaş:** telefonda ~7,5 MB, 156 istek. Mobil veriyle açılması uzun sürüyor.
2. **Sayfa açılırken zıplıyor** (kayma puanı 0,82; sınır 0,10).
3. **Ana başlık (H1) yok**; arama motorları sayfanın konusunu daha zor anlıyor.
4. **Fiyat almaya giden yol belirsiz:** bölümlerde net bir "fiyat alın" düğmesi yok.
5. **Eski ve riskli bilgiler:** geçersiz belge (OHSAS 18001), eski sürüm (ISO 22000:2005), "6 renk", "3 yıl", "Türk Gıda Kodeksi", kanıtsız "çevre dostu".
6. **Ürün ayrıntısı eksik:** ölçüler, en az adetler, beyaz/renkli zemin farkı, koku seçenekleri anlatılmıyor.
7. **Köşedeki WhatsApp düğmesi** telefonda içeriği kapatıyor.
8. **KVKK aydınlatma metni yok.**

## 5. Yeni sayfanın güçlü yanları

1. **Yaklaşık 4 kat daha hafif**, içerik açılırken yerinden oynamıyor.
2. **Her bölümde bir sonraki adım:** fiyat al, WhatsApp, numune iste, form.
3. **Müşterinin sorduğu her şey sayfada:** ölçü, en az adet, üretim süresi (~25 gün, tekrar siparişte ~20 gün), koku, zemin, baskısız seçenek, ücretsiz numune, "değişiklik ücretsiz".
4. **Güven unsurları güncel:** 39 referans, 8 güncel belge logolu, ihracat haritası, kendi baskı hattı.
5. **Telefona göre düşünülmüş:** alt şerit, simgeli iletişim, tek sırada kayan adımlar.
6. **Erişilebilirlik:** hareketli bölümlerde durdurma düğmesi, "hareketi azalt" ayarında animasyon kapanıyor, görsellerin açıklamaları var.
7. **Hukuki risk azaldı:** kanıtsız çevre iddiası ve renk sayısı kaldırıldı, KVKK metni ve sayfası hazır.

## 6. Yeni sayfanın eksikleri (yayına almadan önce)

| # | Eksik | Önemi |
|---|---|---|
| 1 | **Tasarım Atölyesi şirket alan adına taşınmalı.** Şu an geçici bir adreste; gelen talepler kaydedilmiyor. Bütün "fiyat alın" düğmeleri buraya gittiği için yayından önce mutlaka çözülmeli. | **Kritik** |
| 2 | **Webmaster kurulumu ve test.** Yeni sayfa henüz WordPress'te denenmedi; kurulumdan sonra formun e-posta gönderdiği, görsellerin açıldığı ve hızın ölçüldüğü kontrol edilmeli. | Yüksek |
| 3 | **Sayfa uzun:** telefonda mevcut siteden %67 uzun. Alt şerit ve bağlantılar bunu dengeliyor, ama yayından sonra ziyaretçilerin ne kadar aşağı indiği izlenmeli. | Orta |
| 4 | **Paylaşım açıklaması (og:description) eski:** hâlâ "KISA BİR SÜRE İÇİN KARGO ÜCRETSİZ" ve "ekonomik fiyatıyla" diyor (bu tema/SEO ayarı, iki sitede de aynı). | Orta |
| 5 | ~~KVKK metni hukukçu onayı~~ → **onaylandı** (29.11.2026). | Tamam |
| 6 | **Diğer diller:** yeni bölümler yalnızca Türkçe. | Orta |
| 7 | ISO, GMP ve MSDS mühürlerindeki simgeler tarafımızdan çizildi; resmî ISO logosu gelirse değiştirilebilir. | Düşük |
| 8 | Kokuların gerçek notaları tedarikçiden alınmadı; kartlarda şimdilik kısa açıklama var. | Düşük |
| 9 | Açılıştaki 4 sektör fotoğrafı eski JPG dosyalar; WebP'ye çevrilirse sayfa biraz daha hızlanır. Tema kaynaklı açıklamasız görseller (menü, bayraklar) temada kalıyor. | Düşük |
| 10 | Kuruluş bilgisi (Organization schema) eklenmedi; Google'da firma bilgisinin daha düzgün görünmesine yardım eder. | Düşük |

## 7. Puan tablosu

| Ölçüt | Mevcut | Yeni |
|---|---|---|
| Hız ve sayfa ağırlığı | ✗ | ✓ |
| Sayfa kayması (düzen) | ✗ | ✓ |
| İlk ekranda güven | ✓ | ✓ |
| Fiyat almaya giden yol | ✗ | ✓ |
| Ürün bilgisi (ölçü, adet, zemin, koku) | ✗ | ✓ |
| Bilgilerin güncelliği ve doğruluğu | ✗ | ✓ |
| Belgeler | ✗ | ✓ |
| Hukuki uyum (KVKK, çevre iddiası) | ✗ | ✓ |
| Telefonda kullanım | ✗ | ✓ |
| Erişilebilirlik | ✗ | ✓ |
| Arama motoru temeli (H1, başlık düzeni) | ✗ | ✓ |
| Sayfa kısalığı | ✓ | ✗ |
| Yayında ve denenmiş olma | ✓ | ✗ |
| Dil desteği | ≈ | ≈ |

**Sonuç: Yeni sayfa 11, mevcut site 2, 1 eşit.** Mevcut sitenin en değerli parçası olan otel logolu açılış yeni sayfada da var. Yeni sayfanın eksiklerinin çoğu tasarımdan değil, kurulumdan kaynaklanıyor: atölyenin taşınması ve webmaster kurulumu (KVKK metni onaylandı). Bunlar tamamlandığında yeni sayfanın mevcut siteden daha hızlı, daha güvenilir görünen ve daha çok teklif getiren bir ana sayfa olması beklenir.

---

**Kaynaklar ve yöntem:** Canlı site [www.hijyenlab.com](https://www.hijyenlab.com/) 29.11.2026'da Chromium ile telefon ve bilgisayar görünümünde açılıp ölçüldü. Yeni sayfa, teslim paketindeki bölüm dosyaları canlı sitenin bir kopyasındaki eski bölümlerin yerine konarak aynı yöntemle ölçüldü (bkz. 1. bölümdeki not). İçerik karşılaştırması, çalışma notlarındaki (NOTLAR.md) kararlara ve iki sayfanın ekran görüntülerine dayanıyor.
