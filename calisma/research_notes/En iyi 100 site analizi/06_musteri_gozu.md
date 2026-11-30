# Müşteri gözüyle yeni ana sayfa: üç kişiyle ekran ekran yürüyüş (29.11.2026)

**Yöntem ve kaynak.** Sayfanın güncel tam hâli (`scratchpad/pages-index.html`, görseller gömülü, 1.273 KB) Playwright/Chromium ile iki boyutta açıldı: iPhone 13 (390×664 görünür alan) ve masaüstü 1440×900. Sayfa ekran boyu adımlarla tarandı: telefonda 22, masaüstünde 13 görüntü alındı (`scratchpad/musteri-yuruyus/tel-01..22.jpg`, `mas-01..13.jpg`). Bölüm yükseklikleri, butonlar, bağlantılar ve animasyonlar tarayıcıda ölçüldü (`tel-olcum.json`, `mas-olcum.json`, `tel-metin.txt`). Dış ağ kapalıydı. Tasarım Atölyesi iframe'i (github.io) bu yüzden boş beyaz kutu olarak göründü; atölye sayfada var kabul edildi, içi değerlendirilmedi. Önizleme dosyasında WordPress temasının üst menüsü yok, gerçek sitede menü kadar ek yükseklik olur. Bu belgedeki "yerel ölçüm" ifadesi bu dosyalara dayanıyor. Kişi yürüyüşleri uzman değerlendirmesidir, gerçek kullanıcılarla test yapılmadı.

## 1. Üç kişi ekran ekran ne yaşıyor?

### Takeaway
Üç kişi de ilk ekranda güven duyuyor: gerçek otel, banka ve bakanlık logolu paketler var. Otelci ve restoran sahibi büyük olasılıkla 2–11. ekranlar arasında WhatsApp'a ya da atölyeye geçiyor. Sayfanın ikinci yarısını (baskısız, baskı, belgeler, iletişim) neredeyse yalnız masaüstündeki kurumsal alıcı görüyor. Üçünün de takıldığı yerler aynı: telefonda ilk ekranda buton görünmüyor, ölçü etiketleri tıklanır gibi duruyor ama tıklanmıyor, ısıtıcı kartında hiç eylem yok ve "Fiyat alın" atölyenin uygulamasına değil, uzun başlık metnine götürüyor.

### Cited Findings

**(a) Antalya, 4 yıldızlı otel, satın alma müdürü (telefon, sezon hazırlığı, 3 tedarikçiyi karşılaştırıyor)**
- **Ekran 1 (ilk 5 saniye):** Havuzlu otel fotoğrafının önünde Sheraton, Swissôtel, Rixos ve Mövenpick paketleri, üstte "Logolu ıslak havlu ve mendil". Tepkisi: "Bunlar bizim sektörün büyükleri, ciddi bir firma." Ne satıldığını hemen anlıyor. Takıldığı yer: ilk ekranda hiç buton yok. Arama, WhatsApp ve "Logonuzla fiyat alın" düğmeleri 702–823 px arasında, görünür alan 664 px. Gerçek sitede menü eklenince daha da aşağı iniyorlar. Sektör sekmelerinin ikinci satırı ekranın altında kesik kalıyor — yerel ölçüm (tel-01).
- **Ekran 2:** Butonlar ve güvence cümlesi görünüyor. Hemen altında Ürünler başlığıyla **aynı cümle bir kez daha** geçiyor; iki kopya arasında yaklaşık 300 px var — tel-02. Hissi: "Bunu az önce okudum." Fiyat istediği için "Logonuzla fiyat alın"a basması olası. Basarsa 12. ekrana atlıyor, ama orada önce yaklaşık 593 px başlık, adım ve güvence metni görüyor; uygulama kutusu ekranın altında başlıyor (atölye 7.277 px, iframe 7.870 px) — yerel ölçüm.
- **Basmayıp kaydırırsa, ekran 3–7 (Ürünler, 5,4 ekran):** Rulo kartında 25×25 / 25×30 / 30×30 / 30×35 hap biçiminde ve 25×30 koyu "seçili" duruyor. 30×35'e dokunuyor, hiçbir şey olmuyor. Bunlar `<li>` etiketi, düğme değil — yerel ölçüm. "En az 5.200 adet" otel için sorun değil. Oshibori ve ısıtıcı kartı (ekran 6–7) otelci için sayfanın en değerli yeri. Isıtıcıyı istiyor ama **ısıtıcı kartında hiç buton ya da bağlantı yok**, yalnız "Ayrıca satılır" yazıyor — tel-07.
- **Ekran 8–9 (Sıcak/serin):** İlgili buluyor (havuz başı için serin, restoran için sıcak). "Mikrodalgada 10 saniye" bilgisi işine yarıyor.
- **Ekran 9–10 (Referanslar):** Mandarin Oriental, Titanic, Rixos ve Hilton'u görüyor; güveni pekişiyor.
- **Ekran 10–11 (Numune):** "Kapınıza gelsin, kargo bizden" ve yeşil "WhatsApp'tan iste" düğmesi. **Büyük olasılıkla burada sayfadan çıkıyor**, ama iyi bir çıkış: numune istiyor. Baskısız, baskı, belgeler ve iletişim bölümlerini görmüyor.

**(b) İstanbul, restoran sahibi (telefon, iki servis arası, tek elle, 2–3 dakika)**
- **Ekran 1 (ilk 5 saniye):** Açılış "Otellerde" ile başlıyor; havuz fotoğrafı ve otel paketleri görünüyor. Tepkisi: "Bu otellere çalışıyor, bana göre mi?" "Cafe ve restoranlarda" sekmesi 6,5 saniye sonra kendiliğinden geliyor (Lacivert, Divan, Sahan, Garson Şükrü). Ama o sırada çoğu zaman sayfayı kaydırmış oluyor. Sekmeye kendisi dokunursa hemen kendini buluyor — yerel ölçüm (`setInterval … 6500`).
- **Ekran 2:** En olası eylem "Yazın WhatsApp" ya da "Hemen arayın". Bu kişi için doğru ve hızlı bir yol.
- **Ekran 3–5:** Islak mendil kartında "En az 10.000 adet", rulo kartında "En az 5.200". Hissi: "Bu bana çok fazla." Bu kaygının cevabı ("Baskısız: en az 1 koli, klişe ücreti yok") telefonda **14–15. ekranda**; Ürünler kartlarından oraya bağlantı yok — yerel ölçüm. **En riskli terk noktası burası** (ekran 4–5): minimum adedi görünce çıkıyor.
- **Ekran 8–9:** "Isıtıcı yoksa mikrodalgada 10 saniye" restoran için ikna edici, ama buraya ulaşma olasılığı düşük.
- Sonuç: ya ekran 2'de WhatsApp'a geçiyor ya da ekran 4–5'te çıkıyor. Bu kişi atölyeye neredeyse hiç ulaşmıyor.

**(c) Banka ya da bakanlık, kurumsal satın alma uzmanı (masaüstü, dikkatli, tedarikçi dosyası hazırlıyor)**
- **Ekran 1 (ilk 5 saniye):** Masaüstünde açılış tam bir ekran (876 px). Butonlar, güvence satırı ve sektör listesi aynı anda görünüyor — mas-01. Tepkisi: "Otel firması mı?" Soldaki "Resmi kurumlarda" ve "Şirketlerde" seçeneklerini görüp tıklıyor; BOTAŞ, İBB, İstanbul Valiliği, Akbank ve TÜBİTAK çıkıyor. Güveni hızla oluşuyor.
- **Ekran 2–4 (Ürünler, 2,7 ekran):** Düzenli ve teknik (gramaj, ölçü, en az adet). Bu kişi için yeterli.
- **Ekran 5 (Sıcak/serin):** "Misafir", "ısıtıcı" ve "yemekten önce" dili bir banka ya da bakanlık için alakasız. Kaydırıp geçiyor; masaüstünde 1 ekran tutuyor.
- **Ekran 5–6 (Referanslar):** Akbank, DenizBank, Vestel, Petrol Ofisi, Jandarma ve Ankara Valiliği. Güveni pekişiyor. Kayan şeridi yorucu bulursa "Kaymayı durdur" düğmesi var.
- **Ekran 7–8 (Atölye):** "Üyelik yok · ücretsiz · bağlayıcı değil" ona güven veriyor. Altında "tam ekranda açın" bağlantısı kişisel adlı bir github.io adresine gidiyor (`ayyildizmail-sudo.github.io`) — yerel ölçüm. Kurum içi ağlarda çerçeve içi dış alan adlarının engellenip engellenmediği doğrulanmadı (bkz. Gaps). Adres kurumsal görünmüyor.
- **Ekran 10–11 (Belgeler):** ISO 9001, 14001, 22000, 45001, GMP, CE, IFRA ve MSDS rozetlerinden memnun. Aradığı ama bulamadığı bilgiler: firma unvanı ve marka ilişkisi (alt bilgide "İKA Kurumsal Tedarik Hizmetleri Ltd. Şti." yazıyor, HijyenLab ile bağlantısı açıklanmıyor), vergi ve fatura bilgisi, kuruluş yılı. "Her ülkeye ihracat" ona abartılı geliyor.
- **Ekran 12–13 (İletişim):** Formu dolduruyor ya da e-posta atıyor. **Sayfanın sonuna kadar inen tek kişi bu.** Alt bilgideki "Sayfa" listesinde Tasarım Atölyesi ya da "Fiyat alın" bağlantısı yok — mas-13.

### Inferences
- Ziyaretçilerin büyük kısmı telefondan gelen otel ve restoran alıcıları. Onlar için sayfa fiilen 10–11. ekranda (numune) bitiyor; baskısız, baskı, belgeler ve iletişim bölümleri (telefonda yaklaşık 8 ekran) çoğunlukla görülmüyor.
- Restoran sahibinin "en az adet" kaygısı sayfada cevaplanıyor, ama cevap 10 ekran aşağıda. Satış kaybının en ucuz kapatılabilecek noktası bu.
- Kurumsal alıcının eksik bulduğu şey görsel değil, tedarikçi kaydı için gereken firma bilgisi.

### Gaps
- Atölyenin içi (ürün seçimi, logo yükleme, teklif ekranı) çevrimdışı açılamadı. Kişilerin atölyede nerede takıldığı değerlendirilemedi.
- Gerçek WordPress menüsünün telefondaki yüksekliği bilinmiyor; ilk ekran butonlarının ne kadar aşağı ineceği tahmin.
- Kurumsal ağların github.io içeriğini çerçevede engelleyip engellemediğine dair güvenilir bir kaynak bulunamadı.

## 2. Sayfa çok mu uzun, ziyaretçiyi yoruyor mu? (ölçümler)

### Takeaway
Telefonda **21,7 ekran (14.420 px)**, masaüstünde **12,5 ekran (11.251 px)**. Metin az: toplam 983 kelime, yani yaklaşık 4 dakikalık okuma. Masaüstünde uzunluk makul. Telefonda hâlâ uzun, ve yorgunluğu iki blok yaratıyor: Ürünler (5,4 ekran, sayfanın %25'i) ile İletişim ve alt bilgi (3,6 ekran). Atölye artık sayfanın tam ortasında (%50); önceki ölçümde %77'deydi. Bu ciddi bir ilerleme.

### Cited Findings
- **Telefon, bölüm yükseklikleri** (iPhone 13, ekran = 664 px) — yerel ölçüm:

| # | Bölüm | Başlangıç (px) | Hangi ekranda başlıyor | Yükseklik (px) | Ekran boyu | Kelime |
|---|---|---|---|---|---|---|
| 1 | Açılış | 0 | 1 | 939 | 1,41 | 60 |
| 2 | Ürünlerimiz (+Oshibori, ısıtıcı) | 939 | 2,4 | 3.556 | 5,36 | 288 |
| 3 | Sıcak/serin | 4.495 | 7,8 | 1.138 | 1,71 | 97 |
| 4 | Referanslar | 5.633 | 9,5 | 652 | 0,98 | 17 |
| 5 | Ücretsiz numune | 6.286 | 10,5 | 992 | 1,49 | 54 |
| 6 | Tasarım Atölyesi (başlık 593 + iframe 664 + bağlantı) | 7.277 | 12,0 (uygulama 12,9) | 1.340 | 2,02 | 83 |
| 7 | Baskısız ürünler | 8.617 | 14,0 | 1.277 | 1,92 | 81 |
| 8 | Kendi bünyemizde baskı | 9.894 | 15,9 | 995 | 1,50 | 67 |
| 9 | İhracat, belgeler, çevre | 10.889 | 17,4 | 1.130 | 1,70 | 101 |
| 10 | İletişim ve alt bilgi | 12.019 | 19,1 | 2.401 | 3,62 | 135 |
| | **Toplam** | | | **14.420** | **21,7** | **983** |

- **Masaüstü, bölüm yükseklikleri** (1440×900, ekran = 900 px) — yerel ölçüm: Açılış 876 (0,97) · Ürünler 2.410 (2,68) · Sıcak/serin 870 (0,97) · Referanslar 816 (0,91) · Numune 709 (0,79) · Atölye 1.470 (1,63; başlık 468 + iframe 900) · Baskısız 697 (0,77) · Baskı 711 (0,79) · İhracat ve belgeler 1.320 (1,47) · İletişim ve alt bilgi 1.370 (1,52). **Toplam 11.251 px = 12,5 ekran.** Atölye 5.681 px'te (7. ekran) başlıyor.
- **Gelişim:** Telefon sayfası 15.692 px'ten 14.433 px'e, şimdi 14.420 px'e indi. Atölye %77'den %50'ye çıktı — [NOTLAR.md](/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/NOTLAR.md); [Rakip site analizi](/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/reports/Rakip%20site%20analizi.md); yerel ölçüm.
- Ziyaretçiler bakma sürelerinin %57'sini ilk ekranda, %74'ünü ilk iki ekranda geçiriyor — [NN/g](https://www.nngroup.com/articles/scrolling-and-attention/) (önceki raporda da kullanılan kaynak).
- **Telefonda ilk ekranda hiç eylem düğmesi yok:** arama ve WhatsApp 702–764 px, "Logonuzla fiyat alın" 781–823 px, ekran 664 px — yerel ölçüm.
- **İletişim bölümü telefonda şişkin:** üç kanal kartı 174 + 146 + 146 px ve hepsi tam genişlikte. Telefon, e-posta ve adres hem kartlarda, hem formun yanında, hem alt bilgide tekrar ediyor (adres üç yerde, telefon üç yerde) — yerel ölçüm (tel-19..22).

### Inferences
- **Çok mu uzun?** Masaüstünde hayır; 12,5 ekran bu tür bir B2B tanıtım sayfası için kabul edilebilir. Telefonda evet, sınırda: 22 ekran. Sayfanın ilk yarısı satışa doğrudan hizmet ediyor (açılış → ürünler → numune → atölye); ikinci yarısı (baskısız, baskı, belgeler, iletişim; yaklaşık 8 ekran) çoğu telefon ziyaretçisinin görmediği bölge.
- **Yoruyor mu?** Okuma açısından hayır (983 kelime). Kaydırma açısından Ürünler'in 5,4 ekranı orta derecede yoruyor: dört kart, her birinde büyük görsel ve tam genişlikte buton var. Yorgunluğu artıran asıl şey uzunluk değil, tekrar (bkz. 3. bölüm) ve aynı anda hareket eden öğeler (bkz. 5. bölüm).
- İletişim ve alt bilgi telefonda 3,6 ekran tutuyor. Sayfanın en "boş" bölümü bu; içeriği azaltmadan sıkıştırılabilir.

### Gaps
- Gerçek kaydırma ve terk verisi (ısı haritası, Analytics) yok; hangi ekranda çıkıldığı tahmin.

## 3. Tekrar eden mesajlar

### Takeaway
En belirgin tekrar, güvence cümlesi: kelimesi kelimesine 3 kez geçiyor ve telefonda bunların ikisi **aynı ekranda**. "2 saat" toplam 5 kez, "ücretsiz" 13 kez geçiyor. Sıcak servis mesajı üç ayrı yerde (Oshibori bloğu, ısıtıcı kartı, sıcak/serin bölümü) anlatılıyor. Bir kısmı bilinçli (onaylı "aynı söz her yerde" kararı), ama sayfanın üstündeki çift kopya yorucu.

### Cited Findings (yerel ölçüm, telefon metni; sıcak/serin bölümünde yalnız görünen panel sayıldı)
- **Güvence cümlesi** ("Logonuzla ambalajınızın görselini en geç 2 saatte ücretsiz hazırlıyoruz. Numune de ücretsiz…"): açılış, Ürünler girişi ve atölye, toplam 3 kez. Açılıştaki ile Ürünler'deki telefonda yaklaşık 300 px arayla aynı ekranda (tel-02).
- **"2 saat":** 5 kez (yukarıdaki 3 kopya, baskı 1. adımı, iletişim girişi).
- **"ücretsiz":** 13 · **"numune":** 8 · **"fiyat al…":** 7 · **"fiyat teklif…":** 4.
- **Sıcak servis:** "Misafirinize sıcak…" (Oshibori bloğu), "80°C'de sıcak tutar" (ısıtıcı kartı), "80°C" büyük rakam ve "80°C'de hazır bekler" (sıcak/serin). "80°C" toplam 3 kez, "sıcak" 8 kez.
- **"Tek tek paketli":** 4 kez · **"60 gr/m² çapraz doku nonwoven":** 3 kez (rulo, katlı, çevre şeridindeki havlu) · **"misafir":** 5 kez.
- **"Türkiye'nin önde gelen kurumları / otelleri":** açılış ve referanslarda 2 kez; buna ek olarak numunede "Türkiye'nin en iyi".
- **Çevre yönetimi:** belge maddesi, ISO 14001 rozeti ve çevre şeridi metni ("ISO 14001 çevre yönetim sistemiyle belgeli"), toplam 3 kez.
- **İletişim bilgileri:** telefon numarası metinde 3 kez; 4 ayrı WhatsApp bağlantısı; adres 3 kez.

### Inferences
- Güvence cümlesinin açılış ve atölyede durması "aynı söz" kararıyla tutarlı. Ürünler'deki kopya ise telefonda aynı ekranda ikinci kez okunuyor ve fayda katmıyor.
- "Tek tek paketli" kartlarda tekrar ediyor. Ürünler girişinde bir kez söylenmesi yeterli olabilir.

### Gaps
- Yok.

## 4. Butonlar (CTA) ve gittikleri yerler

### Takeaway
Telefonda görünür 33 tıklanabilir öğe var. Bunların **16'sı satışa dönük eylem** ve **6 farklı yere** gidiyor. Ana eylem dili tutarlı: 6 yeşil "fiyat alın" butonu, hepsi `#tasarim-atolyesi`'ne. Eksik olanlar: ısıtıcı kartında hiç eylem yok, alt bilgide atölye bağlantısı yok ve "fiyat alın" butonları uygulamanın kendisine değil, bölüm başlığına iniyor.

### Cited Findings (yerel ölçüm, telefon)
- **Atölyeye (#tasarim-atolyesi), 6 buton:** "Logonuzla fiyat alın ↓" (açılış), 4× "Bu ürünle fiyat alın" (rulo, katlı, mendil, Oshibori), "Baskısız fiyat alın".
- **WhatsApp, 4 bağlantı, 3 farklı hazır mesaj:** açılış "Yazın" ve iletişim "Hemen yazın" ("bilgi almak…"), numune "WhatsApp'tan iste", atölye "WhatsApp'tan fotoğrafını gönderin".
- **Telefon (tel:), 3:** açılış, iletişim kartı, alt bilgi · **E-posta (mailto:), 2:** iletişim kartı, alt bilgi.
- **Form:** "Formla iste" (numune → #iletisim) ve "Gönder" · **Dış adres, 1:** "Tasarım Atölyesi'ni tam ekranda açın ↗" (github.io).
- **Diğer:** "Isıtıcıyı inceleyin" (#hl-isitici), 5 alt bilgi sayfa bağlantısı (Ürünler, Referanslar, Baskısız, Numune, Belgeler; **atölye yok**), 2 KVKK bağlantısı. Kontroller: 4 sektör sekmesi, Sıcak/Serin düğmesi, "Kaymayı durdur".
- **Hedef türleri (6):** atölye (bölüm içi), WhatsApp, telefon, e-posta, form, atölye dış sayfası.
- **Tıklanır gibi duran ama tıklanmayan:** rulo kartındaki 4 ölçü hapı (`<ul class="hl-olculer"><li>`). 25×30 koyu renkle seçili gibi görünüyor — yerel ölçüm. Katlı (20×25), mendil (7×12) ve Oshibori ölçüleri de aynı hap biçiminde. NN/g'ye göre kullanıcının tıklanabilir alanı statik içerikten görsel olarak ayırabilmesi gerekir, aksi hâlde verimlilik düşer — [NN/g clickable elements](https://www.nngroup.com/articles/clickable-elements/); [NN/g flat UI video](https://www.nngroup.com/videos/flat-ui-elements-lack-clickability-clues-and-cause-confusion/).
- **Isıtıcı BM41 kartında buton ya da bağlantı yok** (tel-07, mas-04).

### Inferences
- 6 hedef türü, B2B için makul. Asıl sorun hedeflerin sayısı değil, iki "çıkmaz": ısıtıcı kartı ve ölçü hapları.
- Butonların indiği yerde ziyaretçi önce yaklaşık 470–590 px metin görüyor. "Fiyat alın"a basan kişi uygulamayı hemen görmeyince bir kez daha duraksıyor.

### Gaps
- WordPress temasının menüsündeki bağlantılar önizlemede yok; sayılmadı.

## 5. Kendiliğinden hareket eden öğeler

### Takeaway
Telefonda 3, masaüstünde 4 ayrı hareketli bölge var. Açılış tek başına 3 katmanlı hareket içeriyor. İyi taraf: sıcak/serin 4 değişimden sonra duruyor, referans şeridinde durdurma düğmesi var, hepsi "hareketi azalt" tercihine uyuyor. Masaüstündeki aşağı ok işaretinin hareketi gereksiz.

### Cited Findings (yerel ölçüm, sayfa kodu)
1. **Açılış sektör dönüşü:** 6,5 saniyede bir değişiyor (`setInterval … 6500`). Her değişimde fotoğraf 2 saniyede yumuşakça geçiyor, 10 saniyelik yavaş yakınlaşma var (`hlkb 10s`) ve 4 paket sırayla beliriyor (`hlpop .65s`). Fare üstündeyken ya da sekmeye tıklanınca duruyor.
2. **Masaüstü "aşağı kaydır" işareti:** fare simgesinin içindeki nokta 1,8 saniyelik sonsuz döngüde (`hlas 1.8s infinite`). Telefonda gizli (`display:none`).
3. **Sıcak/serin:** 5 saniyede bir değişiyor, 4 değişimden (20 saniye) sonra ya da düğmeye basılınca duruyor (`if(++n>=4)`).
4. **Referans şeridi:** 39 logo, her biri sürekli kayıyor (telefonda 27,5–30,8 saniyelik döngüler). "Kaymayı durdur" düğmesi var.
- Sayfada toplam 44 öğe CSS animasyonu taşıyor; 39'u referans logoları.
- 5 saniyeden uzun süren otomatik hareket için durdurma imkânı gerekiyor; bu şart sağlanmış — [W3C WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide).

### Inferences
- Hareket sayısı önceki rapordan bu yana kontrol altına alınmış. Kalan fazlalık, masaüstündeki sonsuz "aşağı kaydır" animasyonu: açılış zaten hareketli, bu öğe bir şey katmıyor ve hız açısından da gereksiz.

### Gaps
- Yok.

## 6. Genel izlenim: Bu siteye giren biri ne hissediyor?

### Takeaway
**"Büyük kurumlarla çalışan, düzenli, güvenilir bir üretici. Fiyatı da burada alabiliyorum."** İlk izlenim güçlü ve temiz; kalabalık ya da ucuz bir his yok. Telefonda ise sayfa ikinci yarısında "uzun bir katalog" gibi hissettiriyor. Küçük işletme "bana göre mi?" sorusuna ve "en az 5.000–10.000" rakamına erken takılıyor. Kurumsal alıcı görsel olarak ikna oluyor, ama firma kimliği ve fatura bilgisini arıyor.

### Cited Findings
- Açılışta ürün kategorisi üst satırda yazıyor ("Logolu ıslak havlu ve mendil"), fiyat yolu açılışta var ve güvence satırı ilk ekranda (masaüstünde tamamı tek ekranda) — yerel ölçüm (mas-01, tel-01/02).
- Önceki raporların açık bıraktığı başlıca işler (açılışta fiyat yolu, durdurma düğmesi, tek buton dili, formda işletme tipi, atölyede "üyelik yok") uygulanmış — [NOTLAR.md](/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/NOTLAR.md); yerel ölçüm.

### Inferences
- Sayfanın içeriği artık doğru. Kalan sorunlar küçük sürtünmeler: ilk ekranda buton yok, ölçü hapları tıklanmıyor, ısıtıcıda eylem yok, minimum adetten baskısıza bağlantı yok, iletişim bölümü şişkin.

### Gaps
- Gerçek kullanıcı testi (5 saniye testi, ilk tıklama testi) yapılmadı.

## 7. Yeni öneriler (önceki raporlarda olmayanlar)

### Takeaway
Önceki iki raporla çakışmayan 11 somut öneri var. Hepsi mevcut siteyi koruyor, fiyat göstermiyor ve renk sayısı yazmıyor. Hıza etkileri sıfır ya da olumlu.

### Cited Findings (her önerinin dayandığı ölçüm)
1. **Telefonda butonları ilk ekrana çıkarın.** Sektör listesi telefonda 2×2 ızgara (yaklaşık 110 px). Bunu tek satırlık, yatay kaydırılan 4 küçük etikete çevirmek ya da telefonda gizlemek mümkün; fotoğrafın köşesindeki sektör etiketi zaten dönüyor. Böylece arama, WhatsApp ve "Fiyat alın" yaklaşık 590–700 px'e çıkar. Bugün düğmeler 702–823 px arasında, ekran 664 px — yerel ölçüm. Hız etkisi: sıfır. (Önceki raporlar butonu açılışa eklemeyi önermişti; bu öneri butonun telefonda **görünür olmasıyla** ilgili.)
2. **"Fiyat alın" butonları uygulamanın kendisine insin, atölye başlığı telefonda kısalsın.** Telefonda başlık bloğu 593 px. Üç adımı tek satıra almak, "üretim süresi" ile "üyelik yok"u tek satırda birleştirmek mümkün. Butonların hedefini `#hl-atolye-uygulama` yapmak ya da başlığa `scroll-margin` vermek de seçenek. Hedef: başlık en fazla yaklaşık 250 px — yerel ölçüm. Hız etkisi: sıfır.
3. **Telefonda iframe'i görünür alandan biraz kısa yapın** (100vh yerine yaklaşık 85svh, kenarda boşluk). Ekranı tam dolduran gömülü bir alan, dokunmatik ekranda kaydırmayı yakalayıp ziyaretçiyi içinde hapsedebiliyor; iOS Safari'de çerçeve kenarına gelince kaydırma ana sayfaya geçmeyebiliyor. Bugün iframe telefonda tam 664 px, yani ekranın tamamı — yerel ölçüm; [Trent Walton](https://trentwalton.com/2013/04/11/responsive-maps); [Concept3D](https://help.concept3d.com/hc/en-us/articles/360020789693-Embed-Best-Practices); [Power BI forumu](https://community.fabric.microsoft.com/t5/Developer/Powerbi-embedded-iframe-IOS-scrolling-issues/m-p/5157894). Not: bunlar forum ve üretici kaynakları, resmi bir çalışma değil. Hız etkisi: sıfır.
4. **Isıtıcı kartına küçük bir eylem ekleyin:** "Isıtıcıyı sorun" metin bağlantısı, WhatsApp'a hazır mesajla ("BM41 ısıtıcı hakkında bilgi almak istiyorum"). Fiyat göstermez. Bugün kart bir çıkmaz (tel-07, mas-04).
5. **En az adet satırından baskısıza bağlantı verin:** her kartta "En az …" satırının altına "Daha az mı lazım? Baskısız: en az 1 koli →" (#baskisiz). Restoran sahibinin terk noktası ekran 4–5, cevap ise ekran 14–15 — yerel ölçüm. Hız etkisi: birkaç bayt.
6. **Ölçü haplarını "seçilebilir düğme" görünümünden çıkarın.** Düz metin ("Ölçüler: 25×25 · 25×30 · 30×30 · 30×35 cm") ya da çerçevesiz etiket olabilir; görseldeki ölçü "görseldeki: 25×30" diye belirtilebilir. İleride atölye ürün ve ölçü seçili açılabilirse (bekleyen iş), haplar o zaman gerçek bağlantıya dönüşür — [NN/g](https://www.nngroup.com/articles/clickable-elements/); yerel ölçüm.
7. **Klişe görselinde renk sayısını ima etmeyin.** "Kendi bünyemizde baskı" 2. adımında **üç ayrı renkte klişe plakası** var ve metin "Her renk için klişe bir kez hazırlanır" diyor (tel-16, mas-10). Birlikte okununca "3 renk" bilgisi görselden çıkarılabiliyor. Bu, "renk sayısı yazılmaz" kuralına ruhen aykırı. Öneri: tek plaka ya da sayılamayan bir plaka destesi; metin "Klişe bir kez hazırlanır; tekrar siparişte ücret alınmaz" olsun — [NOTLAR.md](/home/user/HijyenLab-Tasar-m-At-lyesi/calisma/NOTLAR.md) (renk sayısı kuralı); yerel ölçüm.
8. **Alt bilgiye ana eylemi ekleyin:** "Sayfa" listesinin ilk satırı "Fiyat alın · Tasarım Atölyesi" (#tasarim-atolyesi) olsun. Bugün alt bilgide 5 bağlantı var, atölye yok (mas-13, tel-22). Sayfayı sonuna kadar okuyan kurumsal alıcı orada eylemsiz kalıyor.
9. **Telefonda İletişim bölümünü sıkıştırın.** Üç kanal kartı (bugün toplam 466 px) tek satırda üç ikon-düğme olabilir (yaklaşık 90 px). Formun yanındaki adres ile alt bilgideki telefon ve e-posta tekrarı telefonda gizlenebilir. Tahmini kazanç: 400–500 px (yaklaşık 0,7 ekran). İletişim bugün 3,6 ekran — yerel ölçüm. Hız etkisi: olumlu ya da nötr.
10. **Kurumsal alıcı için tek satır firma kimliği:** alt bilgiye "HijyenLab, İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.'nin markasıdır", varsa vergi dairesi, vergi no ve MERSİS. "Proforma ve e-fatura" ifadesi **yalnız doğruysa** eklenmeli. Bugün unvan alt bilgide açıklamasız duruyor — yerel ölçüm. Hız etkisi: sıfır. (Bilgiler firma tarafından teyit edilmeli.)
11. **Atölyeyi HijyenLab'ın kendi alan adından sunun ve masaüstündeki sonsuz "aşağı kaydır" animasyonunu kaldırın.** İframe ve "tam ekranda açın" bağlantısı bugün `ayyildizmail-sudo.github.io` adresinde. Kişisel adlı dış adres, kurumsal alıcıya güvensiz görünebilir. Alt alan adı ya da hijyenlab.com altında bir yol önerilir (webmaster işi; yerleşim değişmez). `hlas 1.8s infinite` kaldırılırsa sayfada bir hareket daha azalır — yerel ölçüm.

### Inferences
- Öncelik sırası (etki/emek): 1, 5, 4, 7, 2, 6 (yalnız metin ya da CSS) → 8, 9, 3 → 10, 11 (firma bilgisi ya da webmaster gerektiriyor).
- 1, 2 ve 9 birlikte uygulanırsa telefon sayfası yaklaşık 14.420 px'ten 13.600–13.800 px'e iner (yaklaşık 1 ekran). Ziyaretçi ilk ekranda bir düğme görür ve "fiyat alın"a basınca uygulamaya iner. Bu bir tahmindir, ölçümle doğrulanmalı.
- Önceki raporlardan hâlâ açık olan ve burada tekrar edilmeyenler: telefonda sabit alt şerit, sıcak/serinin Oshibori bölümüne katılması, iddiaların (ihracat, CE, "en iyi") hukuk kontrolü, KVKK metni.

### Gaps
- 3. ve 11. önerilerin etkisi gerçek iPhone'da ve kurum ağında denenmedi.
- 10. önerideki firma bilgilerinin (vergi no, e-fatura) doğruluğu bilinmiyor; firma teyidi gerekli.
