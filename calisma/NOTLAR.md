# hijyenlab.com yenileme · çalışma notları

## Çalışma kuralları (Hakan Bey)
- Hiçbir yerde yayınlanmaz, GitHub'a gönderilmez; "gönder" denene kadar dosyalar oturumda kalır.
- Sıfırdan tasarım yok: mevcut site korunur, yalnız söylenen yerler değişir.
- Ekranlar bölüm bölüm, tek tek gönderilir; yorum gelince sıradakine geçilir.
- Webmaster çok uğraşmadan yükleyebilmeli (tek dosya, görseller gömülü, kısa talimat).
- Diğer diller (EN, RO, RU, DE, FR, ES, AR) sonra ele alınacak.
- HIZ HER AŞAMADA ÖNCELİK: site hızlı açılmalı ve çalışmalı. Görseller göründükleri boyutun en fazla 2 katı,
  WebP; ağır CSS efektlerinden (blur/backdrop-filter, filter, mix-blend-mode, büyük gölge filtreleri) kaçınılır;
  animasyonlar yalnız transform/opacity ile, yalnız bölüm ekrandayken ve sekme açıkken çalışır;
  "hareketi azalt" ayarında kapanır; dış kütüphane eklenmez.

## Kararlar
- Eski "Ürünler" bölümü kaldırıldı; yerine yeni "Ürünlerimiz" (id="urunler").
- Kategoriler: rulo (25×25, 25×30, 30×30, 30×35; görsel yalnız 25×30), katlı 20×25, mendil 7×12; Oshibori ve ısıtıcı dolap ayrı lacivert bölümde yan yana.
- Fiyat sitede yok; fiyat/teklif Tasarım Atölyesi'nde.
- Gramaj: rulo ve katlı 60 gr/m² çapraz doku nonwoven; mendil 50 gr/m² dokumasız (nonwoven) kumaş; Oshibori %100 pamuk, adet başına 15 g.
- Rulo metni: "Dokumasız nonwoven kumaşı sayesinde hem yumuşak hem dayanıklıdır; kullanırken yırtılmaz, tüy bırakmaz."
- Ürün görselleri HijyenLab baskılı, birbirine göre gerçek ölçü oranında; 20×25 gölgesi 25×30 ile aynı (düzleştirme yok).
- Oshibori mockup: ince-uzun tok paket, altında paketle aynı doğrultuda Hakan Bey'in gönderdiği havlu fotoğrafı (birebir).
- Her yerde "ısıtıcı dolap" değil "ısıtıcı" denir. Isıtıcının kodu BM41; marka/model (RTD-23A) sitede yazılmaz.
- "Hazır seriler" kaldırıldı; yerine "Baskısız ürünler" bölümü (koli içi: rulo 25×30/30×30/30×35 400, 25×25 500,
  katlı 625, mendil 1.000, Oshibori 250; klişe yok, en az 1 koli; fiyat yok, "Baskısız fiyatı gör" → atölye).
- Ücretsiz numune: yeni tasarım; "Türkiye'nin en iyi" ifadesi kalır. Numune kutusu görseli, 3 adım,
  WhatsApp (hazır mesajlı) ve "Formla iste" (#iletisim) düğmeleri.
- İhracat ve belgeler: açık mavi bölüm, noktalı dünya haritası (Türkiye yeşil, Türkiye'den rotalar; Natural Earth/world-atlas verisinden üretildi, 11 KB WebP). Telefonda belgeler 4×2 küçük. Belgeler (güncel sürüm):
  ISO 9001:2015, ISO 14001:2026, ISO 22000:2018, ISO 45001:2018, GMP, CE, IFRA, MSDS. Eski OHSAS 18001,
  ISO 22000:2005 ve belge kuruluşu logoları (Aliment, TÜRKAK, Ascert, Egemikal) kullanılmadı.
  "Belgeleri isteyin" yok: belge kopyası kimseye verilmez. Mühürler renkli; resmi logolar için güncel belgeler bekleniyor.
  İhracat ülkeleri (25): Kanada, ABD, Fransa, Belçika, Avusturya, İngiltere, Sırbistan, Bulgaristan, Yunanistan,
  Katar, Kuveyt, Irak, Norveç, KKTC, Gürcistan, İran, Rusya, Özbekistan, Türkmenistan, Azerbaycan, Estonya,
  Letonya, Mısır, Macaristan, Polonya. Haritadaki bütün noktalar aynı renk (Türkiye yeşil). Ankara'dan her ülkenin başkentine ince, silik düz çizgi (başkentte küçük nokta). Ülke listesi ve "25 ülkeye ihracat" maddesi yok. Başlık "Her ülkeye ihracat" kalır.
  Mühür renkleri yumuşatıldı.
- "3 yıl ve 6 renk" kaldırıldı; yerine "Kendi bünyemizde baskı" (A: 4 istasyonlu hat: Tasarım, Klişe, Flekso baskı, Selefon).
  Görsel süresi: "en geç 2 saat" (12 saat değil). Renk sayısı (3 renk) sitede YAZILMAZ; yalnız klişe bilgisi.
  Selefon yalnız renkli zeminde. Renkli (lacivert zemin) mockup: mat baskılı ve parlak selefonlu.
- Çevre: "Çevre dostu üretim" kaldırıldı (AB 27.09.2026 kuralı: kanıtsız "çevre dostu" yasak). Yerine yeşil zeminli
  "Kullanıldıktan sonra da değerli": ambalaj (tek malzeme OPP) ve altında karşıdan görünen havlu (60 gr/m² nonwoven),
  ikisinde de "Geri dönüştürülebilir". Havlunun geri dönüştürülebilirliği için belge soruldu.
- ISO 14001 sürümü: 14001:2026 (HijyenLab'da mevcut). Diğerleri: 9001:2015, 22000:2018, 45001:2018.
- İletişim: gri logolar kaldırıldı (referanslarda var). Form WPForms 1388; yeni alanlar: işletme adı, ürün seçimi, KVKK onayı.
  KVKK Aydınlatma Metni sayfası yok, hukukçu hazırlamalı. Tema alt bilgisi kapatılacak.
- "Siz isteyin, biz tasarlayalım!" bölümü tamamen kaldırıldı (Tasarım Atölyesi'nde daha ayrıntılısı var).
- Ürün kartlarında "Bu ürünle tasarla" butonu (ısıtıcıda yok); şimdilik atölye ana sayfasına.
- Sıcak/soğuk slaytı kaldırıldı; yerine "Sıcak ya da serin servis" bölümü, Alternatif A (iki mevsim):
  turuncu/mavi yarı yarıya zemin, ortada büyütülmüş rulo görseli ve buhar, "Kışın sıcacık, yazın serinletici".
  (Sonra değişti: yeni tasarım "Bir havlu, iki karşılama"; açık zemin, sıcak/serin düğmesi, 5 sn'de bir otomatik geçiş,
   ziyaretçi düğmeye basınca otomatik geçiş durur; çember yok.)
  Türk Gıda Kodeksi ibaresi yok; 3 yıl → 2 yıl. Mikrodalga: "ortalama 100°C'de 10 saniye". "Isıtıcıyı incele" bağlantısı.
  Serin servis metni genel (mekân sayılmaz).
- Referanslar: 39 müşteri (arsaVev, Yakamengen, Zeren Group, Uluova eklendi); hareketli 4 sıra (10-10-10-9), dönüşümlü sola/sağa kayar, üzerine gelince durur.
  Referans paketlerinde logolar %15 küçük (YALNIZ referans görselleri; ürün mockup'larına yayılmaz).
  Grup ve isim yok, başlık "Referanslarımız" (id="referanslar").
  Çıkarılanlar: VOM Hotel, Salonika Suites, Serüven, Cotto, Kültür Sofrası, Sosyal Hizmetler, Kars Emniyet,
  Bodrum Özel Eğitim M., Stone Group, Cevheri, YAF Diesel, Michelin, Zehra Bora, Türk Telekom, Beykoz Bld., Gürkan Şef, Çankaya Bld.

## Bekleyenler
- Tasarım Atölyesi sayfanın ALT tarafında AYRI BİR BÖLÜM olacak. Butonlar #tasarim-atolyesi kimliğine gider;
  atölye bölümüne bu kimlik verilmeli. Yeri ve Ürünler altındaki çağrı kutusunun kalıp kalmayacağı netleşecek.
- Atölye adresi / ürünü seçili açma desteği.
- Oshibori paketinin gerçek ölçüsü (şimdilik 17 cm kabul edildi).
- Satış asistanı firma profilindeki "gramaj yazılmaz" kuralı siteyle uyumlu hale getirilecek mi?

## Bölüm incelemesi (ana sayfa, yukarıdan aşağı)
1. Menü ve açılış slaytı: değişmedi
2. Ürünlerimiz (+ Oshibori ve ısıtıcı, Tasarım Atölyesi çağrısı): onaylandı
3. Referanslarımız (39 müşteri, hareketli): onaylandı
4. Sıcak ya da serin servis (otomatik geçişli): onaylandı (asıl havlu fotoğrafı gelirse değişecek)
5. Baskısız ürünler (eski Hazır seriler yerine): onaylandı
6. Ücretsiz numune: onaylandı
7. Her ülkeye ihracat ve belgeler: onaylandı (resmi belge logoları gelirse eklenecek)
8. Kendi bünyemizde baskı (eski 3 yıl / 6 renk yerine): onaylandı
Kaldırılanlar: "Siz isteyin, biz tasarlayalım!", "Hazır seriler", "3 yıl ve 6 renk", eski Ürünler bölümü, sıcak/soğuk slaytı.
9. Çevre (yeşil, ambalaj + havlu): onaylandı
10. İletişim ve alt bilgi: B seçildi (kanal kartları üstte, WhatsApp "en hızlı yol"; form altta; yeni alt bilgi, KVKK, © yıl otomatik)
11. Tasarım Atölyesi: onaylandı (çevre ile iletişim arasında, id="tasarim-atolyesi"): atölyenin KENDİSİ sayfada, WordPress'e kod olarak girer.
    Üstte ince başlık ("Ambalajınızı tasarlayın, fiyat teklifinizi hemen alın", 3 kısa adım; atölye fiyat teklifi de verir), altında uygulama kutusu.
    Atölye dosyaları bölüme yaklaşınca yüklenir (hız). Tanıtım + "Atölyeyi aç" tasarımı kaldırıldı (eski/ klasöründe).
İletişim başlığı düzeltildi: "Bize en kolay yoldan ulaşın".
Açılış slaytı: Resmi kurumlarda Beykoz → BOTAŞ, Şirketlerde Türk Telekom → TÜBİTAK BİLGEM (aynı 585×215 paket).
  Kareler: Otellerde (Sheraton, Swissôtel, Rixos, Mövenpick), Cafe/restoran (Lacivert, Divan, Sahan, Garson Şükrü),
  Resmi kurumlar (BOTAŞ, İBB, İstanbul Valiliği, İletişim Başkanlığı), Şirketler (Vestel, TÜBİTAK BİLGEM, Total, Akbank).
Açılış bölümü yeniden tasarlandı (alternatif 3, "Editoryal çerçeve"): Slider Revolution yerine hafif kod.
  Solda "En iyilerin tercihi", altında dikey sektör listesi (ilerleme çizgili, tıklanabilir); sağda çerçeveli fotoğraf,
  önüne taşan 4 referans paketi (düz, hizalı dikey sıra; zikzak yok), köşede sektör etiketi.
  Paket geçişi: eskiler birlikte söner, yeniler yukarıdan aşağı sırayla "pat pat" belirir (0,55 sn arayla, 0,65 sn'de hafif büyüyerek).
  Arka fotoğraf 2 sn'de yumuşakça geçer (giden fotoğraf zıplamaz). 6,5 sn'de bir geçiş; fare üstündeyken durur, tıklanınca otomatik
  geçiş durur; sayfa tamamen yüklenince başlar; yalnız ilk fotoğraf hemen, sıradaki önden yüklenir.
Sağ alttaki sabit WhatsApp düğmesi (Joinchat eklentisi) kaldırılacak.
Açılışta sol altta büyük telefon ("Hemen arayın · 0542 569 98 69") ve WhatsApp ("Yazın") düğmeleri.
Açılış bölümü: ONAYLANDI.
Telefon görünümü incelemesi: 1 menü ve açılış onaylandı.
Telefon görünümü (27.11): tüm bölümler topluca incelendi. Ürünler altındaki "Fiyat ve teklif Tasarım Atölyesi'nde" kutusu kaldırıldı (atölye zaten sayfada, her üründe "Bu ürünle tasarla" var). Baskısız: telefonda son ürün (Oshibori) tam genişlikte, ortalı. Referanslar: iPhone'da logolar üst üste biniyor ve yavaş kayıyordu; kenar solması mask-image yerine beyaz geçişli katmanla yapıldı (Safari hatası), kayma hızlandı (masaüstü 30–34 sn, telefon 25–28 sn). Sorun sürünce şerit yeniden kuruldu: tek geniş kayan şerit yerine her logo kendi başına kayıyor (iPhone geniş katmanı bozuyordu), kopya grup kaldırıldı. Kullanıcı isteğiyle sağ/sol beyaz solma kaldırıldı, kayma %10 yavaşlatıldı (masaüstü 33–37,4 sn, telefon 27,5–30,8 sn). Renkli zeminli 6 paket (Çırağan, Novikov, Merit, Yakamengen, Zeren, Uluova) dağıtıldı: sıra başına en fazla 2, aynı sırada aralarında 4 logo var, alt alta sıralarda kaydırılmış; Novikov↔Rixos ve Zeren↔Jandarma sıra değiştirdi.
Sıcak/serin bölümü mevsime göre açılır: 15 Nisan–14 Eylül önce Serin, 15 Eylül–14 Nisan önce Sıcak (tarayıcı tarihine göre; 5 sn'lik otomatik geçiş sürüyor).
Sırada: menü ve açılış (Sertifikalar menüsü, kargo şeridi); diğer diller.

## Teslim paketi (calisma/teslim/)
HijyenLab_Ana_Sayfa_Yenileme.zip: WEBMASTER_TALIMATI.txt, 7 bölüm dosyası (görseller gömülü), tam sayfa önizlemeleri.
Önizleme aracı (oturum içi): eski bölümler önizlemede silinmez, gizlenir; aksi halde açılış slaytı bozuluyor.

## Siteyle uyumlanması gereken başka yerler (dokunulmadı, karar bekliyor)
- Satış asistanı firma profili: görsel süresi "12 saat" → sitede "en geç 2 saat".
- Satış asistanı firma profili: "gramaj yazılmaz" kuralı → sitede gramaj var.
- Satış asistanı katalog/mockup aracı: 20×25 gölge düzleştirme ayarı.

## Rakip analizi ve P2 (27.11.2026)
Rapor: calisma/reports/Rakip site analizi.md (notlar: research_notes/Rakip site analizi/). Rakip siteler ağ kısıtı nedeniyle açılamadı; bilgiler arama dizininden.
P2 uygulandı:
- Yeni sıra: Açılış, Ürünler, Sıcak/serin, Referanslar, Numune, Tasarım Atölyesi, Baskısız, Baskı, İhracat+belgeler+çevre, İletişim.
- Sıcak/serin Ürünler'in (Oshibori ve ısıtıcı) hemen altında; kartlardaki "sıcak veya serin servis edilebilir" tekrarları kaldırıldı; "Isıtıcıyı inceleyin" → #hl-isitici; alt satır kısaldı; telefonda adımlar sıkılaştı.
- Çevre bölümü ayrı bölüm değil: İhracat bölümünün altına "Kullanıldıktan sonra da değerli" şeridi (ambalaj + havlu, tek "Geri dönüştürülebilir" rozeti); maddelerdeki geri dönüştürülebilir tekrarı kaldırıldı. hijyenlab-cevre-bolumu.html teslimden çıktı.
- Ürün kartları: en az sipariş adetleri eklendi (rulo 5.200 · 25×25'te 5.000 · renkli zeminde 10.000; katlı 5.000 · renkli 10.000; mendil 10.000; Oshibori 3.000; kaynak: satış asistanı profili / product-catalog). Teknik dipnot "Teknik bilgi" açılır alanına alındı; telefonda görseller küçüldü.
- Atölye başlığına üretim süresi: tasarım onayından sonra yaklaşık 25 gün, tekrar siparişte yaklaşık 20 gün (kaynak: profil "hedef üretim süresi"; kesin tarih sözü yok).
- Telefon sayfası (önizleme) 15.692 → 14.433 px; atölye ~11.700 px → ~7.000 px.
- Havlu görseli (çevre şeridi): sağ uçtaki kesit fazla görünüyordu (gövde karşıdan, uç yandan). Kesit yaklaşık üçte bire indirildi, hafif sağdan bakış (seçenek B, kullanıcı "en alttaki"ni seçti). Eskisi: scratchpad/havlu2/havlu-eski.webp.
- KURAL (kullanıcı, 27.11): Sitenin tamamında ürünler birbirine göre gerçek oranda gösterilir; yalnız ısıtıcı (BM41) hariç. Gerçek ambalaj genişlikleri: rulo 25×30/30×30/30×35/25×25 ve Oshibori 170 mm, katlı 140 mm, mendil 120 mm (yükseklik: BM12 77, BM15 55, BM545 84, BM21 70, Oshibori ~65 mm).
- Oran denetimi: Ürünler kartları, Baskısız rafı, Numune tepsisi orantılı (ölçüldü). Açılış ve referanslar tek tip paket. Oshibori kartında paket+havlu daha önce oranlanmıştı. Çevre şeridindeki rulo havlu ambalajdan uzundu → ambalajla aynı ölçeğe alındı: rulo boyu ~140 mm (17 cm pakete sığan), çap ~43 mm; iki görsel aynı tuval (641×324) ve aynı tabanda.

## Sektör dışı örnekler raporu ve uygulanan tavsiyeler (27.11.2026)
Rapor: reports/Sektör dışı en iyi örnekler.md (19 site; 20. için yeterli veri yok).
Uygulandı (kullanıcı onayı: 1–5, 7, 8 + numune bilgisi):
- Açılış: "Logonuzla fiyat alın ↓" (→ #tasarim-atolyesi) ve altında güvence satırı.
- Güvence satırı (aynı kelimelerle açılış, ürünler, atölye): "Ücretsiz görsel en geç 2 saatte · Ücretsiz numune · Baskıdan önce son onay sizde".
- Atölye: "Üyelik yok · ücretsiz · bağlayıcı değil" ve "Logo dosyanız yok mu? WhatsApp'tan fotoğrafını gönderin, biz hazırlayalım." (ayrı hazır mesajlı wa.me).
- Tek ana eylem: atölyeye giden tüm butonlar aynı yeşil (#c7f8b7, lacivert yazı) ve "fiyat alın" dili: "Logonuzla fiyat alın", "Bu ürünle fiyat alın", "Baskısız fiyat alın".
- Referans şeridine "Kaymayı durdur / başlat" düğmesi (telefonda da çalışır); sıcak/serin otomatik geçiş 4 değişimden (2 tur) sonra durur.
- Numune: "en geç ertesi gün kargoda, kargo masrafı bizden" (kutu içeriği yazılmaz, kullanıcı kararı).
- Form: İşletme tipi (Otel, Restoran/kafe, Şirket, Resmi kurum, Diğer) ve üründe "Ücretsiz numune" seçeneği; talimata işlendi.
- Google puanı: kullanıcı kararıyla sitede kullanılmayacak (27.11).
- Güvence cümlesi değişti (kullanıcı: eskisi anlaşılır değildi, A1 seçildi): "Logonuzla ambalajınızın görselini en geç 2 saatte ücretsiz hazırlıyoruz. Numune de ücretsiz, siz onay vermeden baskıya başlamıyoruz." Açılış, Ürünler ve atölyede aynı.
- Atölye adımları (1-2-3) telefonda tek blok halinde, numaralar hizalı.
- Açılış (telefon): 4 paket ilk ekrana sığmıyordu. Telefonda sıra: üst yazı → başlık → görsel (paketler) → açıklama → sektörler → telefon/WhatsApp → fiyat al → güvence. Görsel 330 px, paket alanı 300 px. Masaüstü değişmedi.
- Tasarım Atölyesi gömüldü (28.11): atölye bölümünde iframe → https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/ (loading="lazy", height 100vh, allow clipboard-write) + altında "tam ekranda açın" bağlantısı. Claude önizleme sayfası dış siteyi çerçevede gösteremediği için önizlemede iframe yerine "Tasarım Atölyesi'ni açın" kartı var; WordPress'te iframe çalışır. Talimat 2. adım güncellendi.
- YAYIN (28.11, kullanıcı: "gönder, GitHub Pages'e koy"): ana sayfa önizlemesi onizleme dalına ana-sayfa/index.html olarak gönderildi (commit c96db64). Adres: https://ayyildizmail-sudo.github.io/HijyenLab-Tasar-m-At-lyesi/ana-sayfa/ — herkese açık, noindex. Atölye iframe ile içinde. Güncelleme: scratchpad/pages.py → onizleme dalına aynı yola. Dikkat: onizleme dalı atölye önizlemesi olarak otomatik yenileniyor; yenileme dalı silip yeniden kurarsa ana-sayfa/ kaybolabilir.

## En iyi 100 site raporu ve uygulananlar (29.11.2026)
Rapor: reports/En iyi 100 site analizi.md (≈96 ayrı kuruluş, müşteri gözü yürüyüşü, bağımsız webmaster denetimi: mobil Lighthouse 61 / masaüstü 85).
Uygulandı (kullanıcı: 1,2,3,4,5,6,8,9,10; 7 = firma kimliği satırı uygulanmadı):
1. Klişe görseli: üç renk şeridi yerine tek "HL" plakası; metin "Klişe bir kez hazırlanır; tekrar siparişte yeniden ücret alınmaz."
2. Telefon açılışı: başlık → görsel → telefon/WhatsApp → "Logonuzla fiyat alın" → güvence → açıklama → sektörler (tek satır, yatay kaydırmalı). Butonlar ilk ekranda.
3. Tüm "fiyat alın" bağlantıları #hl-atolye-uygulama'ya iner (scroll-margin 90 px); telefonda atölye başlığı kısaldı (açıklama gizli, 3 adım tek satır).
4. Ürün kartlarına "Daha az mı lazım? Baskısız: en az 1 koli →" (#baskisiz).
5. Isıtıcı kartına "Isıtıcıyı sorun" WhatsApp butonu (ikincil, çerçeveli).
6. Ölçü hapları düz yazı: "Ölçüler: 25×25 · 25×30 · 30×30 · 30×35 cm (görseldeki 25×30)".
8. İletişim: "Daha önce sipariş verdiniz mi? Tekrar sipariş için WhatsApp'tan yazın →".
9. Atölye: "Başka firmadan baskılı havlu mu alıyorsunuz? Mevcut tasarımınızı gönderin, aynısını hazırlayalım."
10. Telefonda iletişim kartları tek satır üç ikon; form yanındaki adres telefonda gizli; alt bilgide ilk bağlantı "Fiyat alın · Tasarım Atölyesi".
Açık (webmaster kritikleri): atölyeyi şirket alan adına taşımak (talepler kaydedilmiyor), The7 yükleyicisini kapatmak, KVKK sayfası, alt bilgiyi yalnız ana sayfada gizlemek, formu kısa kodla .hl-form-yeri içine koymak.
- Referans görselleri: her paketin altında görsel kutusunun bittiği yerde gri gölge şeridi vardı. 39 görselin alt %20'si ve alt yarıdaki yan kenarları yumuşakça beyaza karıştırıldı; paketin hemen altındaki doğal gölge kaldı. Orijinaller: scratchpad/ref-gorsel-yedek/.
- Serin 1. adım: küçük boyutta seçilmeyen buzdolabı fotoğrafı yerine mavi çizgili buzdolabı simgesi (öbür adımlarla aynı tarz). Sıcak tarafında ısıtıcı (BM41) fotoğrafı kaldı.
- GitHub Pages güncellendi (29.11, kullanıcı: "Pages'i güncelle"): onizleme dalı commit 3f5422f, ana-sayfa/index.html son hal.
- Talimat düzeltildi (webmaster denetimi K4, K5): form artık bileşen bölünmeden .hl-form-yeri içine [wpforms id="1388"] kısa koduyla konur (WPForms için CSS eklendi); temanın alt bilgisi tema genelinde kapatılmaz, bölümün içindeki #footer CSS'i yalnız ana sayfada gizler.
- Klişe kartı: "HL" plakası yerine gerçek flekso plakasını andıran yarı saydam mavi plaka (kabartma çizgiler, yazı/logo yok, tek renk) — kullanıcı A seçeneğini seçti.

## 500 site son karar raporu ve uygulananlar (29.11.2026)
Rapor: reports/500 site son karar.md (bu turda 400 satır, ~240 kaynaklı, ~160 doğrulanmamış; + önceki ~120 site + büyük araştırmalar).
A6: "Türkiye'nin en iyi", "Her ülkeye ihracat", "ISO 14001:2026", "geri dönüştürülebilir" ifadeleri sahibin onayıyla KALIYOR (kullanıcı: "A6 benim onayımla tamam").
B1–B7 uygulandı:
- B1 Telefonda sabit alt şerit (Logonuzla fiyat alın + WhatsApp): açılış düğmeleri ekrandan çıkınca görünür, atölye ve iletişim ekrandayken gizlenir (açılış dosyasında).
- B2 WhatsApp yanıt saati: kullanıcı kararıyla eklenmeyecek (29.11).
- B3 Form: zorunlu yalnız ad soyad, telefon, KVKK; işletme tipi çip; ürün listesi; "Daha fazla bilgi" açılır alanında işletme adı, e-posta, mesaj; düğme "Sizi arayalım". Talimat güncellendi.
- B4 Numune düğmesi "Ücretsiz numune isteyin" (forma iner, üründe "Ücretsiz numune" seçili gelir).
- B5 ?sektor=otel|restoran|kurum|sirket ile açılışta o sektör seçili ve durağan gelir.
- B6 Ürün kartlarında tek fayda cümlesi (rulo, katlı, mendil, Oshibori); mendil ölçüsü "Paket 7×12 cm · açılınca 16×18 cm".
- B7 Görseller ayrı WebP dosyaları (teslim/gorseller/, 75 dosya, ~656 KB) → /wp-content/uploads/hijyenlab-ana-sayfa/; 3 KB altı gömülü. HTML toplamı ~830 KB → ~132 KB. Atölye iframe'i tıklayınca/"fiyat alın"a basınca yüklenir (data-src), telefonda 85vh. Önizlemeler gömülü sürümden (scratchpad/gomulu/).
C ve D: kullanıcı tekrar konuşmak istiyor.
C maddeleri (kullanıcıyla tek tek, 29.11):
- C1: 1 ve 2 EVET → atölyede "Onaylayana kadar değişiklik ücretsiz; her logo baskıdan önce tasarımcımızın elinden geçer."; baskı/Tasarım adımına "onaylayana kadar değişiklik ücretsiz". 3 (kargodan önce fotoğraf) HAYIR.
- C2: tasarım numarası HAYIR. Kullanıcı isteği: önceki sipariş müşterinin karşısına otomatik çıksın → ana sayfada yapılamaz; atölye ekibine not (aynı cihazda son tasarım / telefon no ile önceki sipariş; atölye şirket alanına taşındıktan sonra).
- C3 tesis bilgisi HAYIR. C4 ısıtıcı garanti satırı HAYIR.
- C5 EVET: rulo kartında "En çok sipariş edilen: 25×30 cm" etiketi.
- C6 EVET (e-fatura kesiliyor): iletişimde "Kurumsal fatura (e-fatura) kesilir. Kurumsal teklif için WhatsApp'tan yazın →" (hazır mesaj: firma, vergi no).
- C7 referans etiketleri HAYIR. C8 kullanım fotoğrafı: Canva kotası doldu; kullanıcı "şimdilik fotoğrafsız" dedi. C9 ürün seçici HAYIR. C10 sezon satırı HAYIR.
D (koruyun) maddeleri: kullanıcıyla konuşulacak.
- İletişim kartları: WhatsApp yeşil, Telefon mavi (#2f86c9, zemin #eaf3fb), E-posta kırmızı (#d9443b, zemin #fdeeee) — kullanıcı isteği.
- D maddeleri: D1 (fiyat yalnız atölyede) KALSIN · D2 (gömülü atölye) KALSIN · D3 (görsel en geç 2 saat) KALSIN · D4 güvence cümlesi açılış ve atölyede kalır, Ürünler'deki tekrar KALDIRILDI.
- D5 (üretim süresi onaydan) KALSIN · D6 (en az adet + baskısız bağlantısı) KALSIN · D7 (ücretsiz numune) KALSIN · D8 (tek yeşil düğme, "fiyat alın") KALSIN.
- Numune kargo sözü: cuma, cumartesi, pazar (Türkiye saati) "pazartesi günü kargoda"; diğer günler "en geç ertesi gün kargoda" (kullanıcı isteği).
- D9 (telefon/WhatsApp açılışta) KALSIN · D10 (sınırlı hareket) KALSIN + açılış slaytına görünür durdur/başlat düğmesi eklendi (fotoğraf çerçevesinin sağ altında, sektör etiketinin üstünde; klavye odağında da durur).
- D11: atölyedeki "Logo dosyanız yok mu? WhatsApp'tan…" ve "Başka firmadan baskılı havlu mu alıyorsunuz?…" satırları KALDIRILDI (kullanıcı: müşteri bunları atölyede yapabiliyor). "Tekrar sipariş" satırı iletişimde duruyor.
- D12: renk sayısı hiçbir yerde yazılmaz ve görsellerde ima edilmez — KORUNUYOR (kullanıcı: "o detayı müşteriye vermemize gerek yok"). D maddeleri tamamlandı.
- GitHub Pages güncellendi (29.11, kullanıcı: "Pages'i güncelle"): C/D kararları dahil son hal.
- Zemin ve koku (kullanıcı onayı, 29.11; teyitler: dört koku tüm baskılı ürünlerde; Oshibori renkli zeminde de en az 3.000; baskısız koku rulo/katlı Flambeau, mendil/Oshibori Yeşil Çay):
  · Ürünler başlığı altında "Zemininizi seçin": Beyaz zemin (rulo ve katlıda en az 5.000–5.200) / Renkli zemin (rulo ve katlıda en az 10.000; mat ya da parlak selefon, küçük görsellerle). Görseller urunler/gorseller/zemin-*.png.
  · Ürün kartlarının altında "Koku seçenekleri": Flambeau, Limon, Bodrum Mandalinası, Yeşil Çay; "Özel kokunuz mu var? En az 20.000 adette hazırlıyoruz. · Kokularımız IFRA uyumlu." Mendil kartındaki koku notu kaldırıldı.
  · Baskısız bölümünde: "Baskısız ürünlerde koku: rulo ve katlı havluda Flambeau, ıslak mendil ve Oshibori'de Yeşil Çay."
  · Zemin şeridinin altına not: "Islak mendilde (en az 10.000) ve Oshibori'de (en az 3.000) en az adet zeminden bağımsızdır; beyaz da renkli de aynı." Mendil ve Oshibori kartlarında "· beyaz ve renkli zeminde aynı".
  · Ürün kartlarında (rulo, katlı, mendil, Oshibori) görselin sol altında "Beyaz zemin / Renkli zemin" seçimi; renkli görseller aynı ölçekte mockup.py ile (lacivert zemin, beyaz logo): urunler/gorseller/*-renkli.jpg (kaynak: scratchpad/osh/renkli.py). Renkli görsel ancak seçilince yüklenir.
  · Düğmeli seçim yerine (kullanıcı tercihi, seçenek 2) her kartta beyaz ve renkli zeminli paket YAN YANA, altlarında "Beyaz zemin / Renkli zemin" yazısı görselin içinde. Ürünler arası oran korunuyor (ortak ölçek). Görseller: urunler/gorseller/*-cift.jpg (kaynak scratchpad/osh/cift.py). Düğme ve geçiş kodu kaldırıldı.
- GitHub Pages güncellendi (29.11, kullanıcı: "Gönder" → "Pages'i güncelle" seçti): zemin/koku/yan yana kartlar dahil son hal. Çalışma dosyaları gönderilmedi.
  · "Zemininizi seçin" şeridi ve altındaki mendil/Oshibori notu KALDIRILDI (kullanıcı: gereksiz; kartlar iki zemini yan yana gösteriyor, en az adetler kartlarda). Selefon bilgisi baskı bölümünde duruyor.
- Rulo kartı: "En çok sipariş edilen" yazılı küçük etiket yerine görselin sağ üstünde turuncu, kenarları zikzaklı yıldız rozet: "En çok tercih edilen 25×30" (telefonda paketlerin üstünde, üst üste binmez).
- Ölçüler satırında 25×30'un yanına da küçük zikzak kenarlı turuncu etiket: "En çok tercih edilen" (kullanıcı: "2 de olsun").
- Koku bölümü yeniden tasarlandı (kullanıcı B'yi seçti, geliştirildi; dayanak: reports/Koku sunumu 100 site.md): "Koku seçenekleri · IFRA uyumlu" etiketi, "Kokusunu siz seçin"; dört beyaz kart, köşede kokunun renginde yumuşak hale, renkli çizim (çiçek, limon dilimi, mandalina, çay yaprağı), aile etiketi (Çiçeksi/Narenciye/Ferah), alt kenarda renkli çizgi; altında kesikli "Özel kokunuz mu var? En az 20.000 adet". Renkler: Flambeau #d6457a, Limon #d4a300, Bodrum Mandalinası #ec7a1c, Yeşil Çay #4f8a3c. Gerçek koku notaları bulunamadı (internette ve depoda yok); tarifler öneri, tedarikçiden gelince değiştirilecek. Depoda Flambeau'nun adı "Flambeau çiçeği".
- Koku bölümüne IFRA açıklaması: belgeler bölümündeki mühür tarzında "IFRA" yazılı yuvarlak işaret (resmi IFRA logosu değil) + "Kokularımız IFRA uyumludur. IFRA (Uluslararası Koku Derneği), kokularda kullanılan maddeler için dünya genelinde geçerli güvenlik standartları belirler." Resmi logo kullanılmadı: IFRA logosunun ürün tanıtımında kullanımı izne bağlı (NOTLAR'daki önceki karar).
- Logolar: kullanıcı IFRA ve diğer belge logoları için izin alındığını, sorumluluğun kendisinde olduğunu söyledi. Belgeler bölümündeki CE mührüne gerçek CE işareti (mevzuattaki geometriyle, SVG) konuldu. ISO logosu indirilemedi (Wikimedia istek sınırı); IFRA logosu açık arşivde yok → kullanıcıdan dosya bekleniyor (IFRA, ISO, belge kuruluşları).

- Logolar tamamlandı: IFRA = kullanıcının gönderdiği gerçek logo (ifra-logo.png, belgeler mührü + koku kutusu, beyaz daire). CE = resmî işaret (SVG). ISO (4 mühür), GMP ve MSDS = resmî logo indirilemediği/olmadığı için tarafımızdan çizilen beyaz simgeler (küre, kalkan+tik, belge+damla), mühür renkleri korundu. Telefonda küçük mühürlerde simgeler gizli. ISO'nun resmî logosu gelirse değiştirilebilir.
- The7 yükleme animasyonu (Beautiful loading) kapatma adımı talimata eklendi (12f + kontrol maddesi).
- Koku notaları: internette yalnızca başka markaların (Eyüp Sabri Tuncer, Rebul) notaları bulundu; kullanıcı 'Bunları kullanma' dedi. Kartlardaki kısa açıklamalar aynen kalıyor; gerçek notalar ancak tedarikçiden gelirse eklenecek.
- Sosyal medya: Instagram ve X (@hijyenlab) iletişim kartlarının altına 'Bizi takip edin' satırı + alt bilgi İletişim sütununa simgeler eklendi (seçenek 1). Açılış/ürün/şeritte yok.
- KVKK Aydınlatma Metni hazırlandı: calisma/kvkk/kvkk-aydinlatma-metni.html (teslimde hijyenlab-kvkk-aydinlatma-metni.html). Adres /kvkk-aydinlatma-metni/; iletişim bölümündeki #kvkk bağlantıları bu adrese çevrildi. Talimat 11e güncellendi. Kullanıcı onayı gereken: siparişe dönüşmeyen talepler için 2 yıl saklama süresi; hukukçu kontrolü önerildi; analitik çerez yoksa 9. madde uygun.
- Rapor: reports/Mevcut site ile yeni site karşılaştırması.md (29.11.2026 ölçümleri: canlı tel ~7,5 MB/156 istek/CLS 0,82; yeni ~1,9 MB/108/CLS 0,09).
- KVKK Aydınlatma Metni onaylandı (kullanıcı, 29.11.2026); 2 yıllık saklama süresi dahil metin olduğu gibi kullanılacak.
- SEO: H1'e 'Logolu rulo ıslak havlu' alt satırı (üst etiket 'Islak havlu ve ıslak mendil üreticisi' oldu); sıcak/serin H2'ye 'Sıcak havlu ya da soğuk havlu' üst satırı, giriş metninde 'sıcak havlu servisi' ve 'soğuk havlu'; düğmede 'serin' kaldı (kullanıcı). Rulo kartına 'Rulo ıslak mendil olarak da bilinir…' maddesi; görsel alt metinleri anahtar kelimeli. Talimata 14) Yoast: başlık, meta açıklama, sosyal açıklama, kuruluş + Instagram/X.
- Paylaşım (og) açıklaması: önerilen yeni yazı kullanılacak, 'ücretsiz kargo' EKLENMEYECEK (kullanıcı).
- Ücretsiz kargo yalnız numune gönderiminde (kullanıcı). Yeni sayfada kargo yalnız numune bölümünde geçiyor; sipariş için ücretsiz kargo iddiası yok.
- 1000 kişilik SİMÜLE kullanıcı değerlendirmesi: reports/1000 kişilik kullanıcı simülasyonu.md + CSV. İlk deneme (betikle şablon) iptal edildi, ikinci deneme 20×50 elle. Sonuç: %60 uzun buldu, %28 kafası karıştı, %83 eyleme geçti; zorlananlar 60+, düşük dijital, kararsız, mevcut müşteri. Hata: telefonda açılış telefon düğmesinde numara 2 satıra bölünüyor. Öneriler 1-9 (onay bekliyor).
- Çözüm raporu (değişiklik yok, onay bekliyor): reports/Simülasyon sorunları çözüm raporu.html. Gerçek hatalar: atölye iframe [hidden] display:block ile ezilmiş → telefonda 564px boş kutu; telefon numarası 320/360px'te bölünüyor; kontrast (numune WA düğmesi 1.98); 44px altı dokunma alanları; belge mühür numaraları 7.5px. Simülasyondaki 'boş görsel' şikâyetleri ekran görüntüsü hatası. Açılışa başlanan değişiklikler geri alındı.
- Simülasyon çözümleri uygulandı (kullanıcı tek tek onayladı): A1 atölye iframe[hidden] düzeltmesi (telefonda boş kutu kalktı), A2 telefon numarası tek satır (tel düğmesi flex 1.35), A3 kontrast (#128c48 WA, rozet #bf4d18, koku etiket renkleri, yeşil bağlantılar #17803f), A4 44px dokunma alanları, A5 telefonda belge numaraları etikette 11.5px. B1 telefonda açılış altına kısayol çipleri, B2 açılışta "Tekrar sipariş →" (WhatsApp), B3 sabit şeride arama düğmesi, B4 atölye tik listesi + "Her logo tasarımcımızın elinden geçer" kaldı, B5 telefonda alt bilgi sıkıştırıldı (789→636px), B6 Ürünler girişi tek cümle. C1 "Size hangisi uygun?" (Otel: rulo 25×30 + Oshibori/ısıtıcı; Restoran-kafe: rulo 25×30; Ofis-kurum-okul: katlı ya da mendil; Etkinlik-düğün: mendil), C2 en az sipariş tablosu + kartlarda kısa satır, C3 "Logonuzu yükleyemiyor musunuz? WhatsApp'tan gönderin" (D11 kararı kullanıcı onayıyla değişti), C4 fiyat cümlesi + "Kurumlar için yazılı teklif →", C5 sade terimler, C6 yalnız kanıt cümlesi (yorum YOK, belge numarası satırı YOK), C7 "Isıtıcı şart değil" satırı. C8: atölye ekibine not (tekrar siparişte önceki sipariş otomatik). Telefonda toplam uzunluk ~aynı kaldı (23,7→23,8 ekran); tahmin edilen −0,5 tutmadı.
- Telefon ikonları: hepsi alttaki şerit gibi (açık mavi #eaf3fb yuvarlak, mavi #2f86c9 ikon, ince kenar, aynı ikon çizimi): açılış ve iletişim kartı.
- Telefon ikonları güncellendi: orta mavi #3b8fd6 zemin, beyaz ikon (açılış, iletişim kartı, şerit) — kullanıcı seçimi B.
- İletişim kartlarındaki WhatsApp ve e-posta ikonları da yuvarlak (telefonla aynı biçim). Kullanıcı 'hepsini güncelle ve hepsini gönder' dedi: Pages güncellendi, calisma/ dalına gönderildi.
- Alt bilgiye WhatsApp eklendi (İletişim sütununda 'WhatsApp'tan yazın' + simge satırında WhatsApp). Bütün tel/mailto/WhatsApp/Instagram/X bağlantıları test edildi: hepsi tıklanabilir.
- Dünya karşılaştırma raporu hazır (reports/Dünya karşılaştırma raporu.html), 1 Aralık 12:00'de sunulacak. Lighthouse: yeni telefon 38 (LCP 13 sn: açılış JPG'leri), WebP denemesiyle LCP 5 sn; bilgisayar 79; canlı telefon 0 / bilgisayar 53. Bulgular: bileşik olmayan animasyonlar, tema CSS/JS, fontlar iki kez, viewport yakınlaştırma kapalı, Organization yok, meta açıklama yok.
- Dünya raporu sonrası uygulananlar (kullanıcı tek tek onayladı): A1 açılış sektör fotoğrafları WebP (Otellerde 800/1200 srcset, diğerleri 1200; derle.py srcset ve data-src destekli), A2 ilerleme çizgisi transform ile, açılıştaki backdrop-filter kaldırıldı, A3 sıcak/serin görselleri lazy + rulo 1100px, A4 numune WA #0f7a3e, A5 belge mühürleri koyulaştı (#3f74ab, #2f7a4c, #9a6634, #a8504a, #6a58a0, #2e7878). Talimata 15) a-h: yakınlaştırma, WP Fastest Cache kritik CSS, fontlar tek kaynak, menü tel: bağlantısı, robots.txt, LocalBusiness JSON-LD, llms.txt (pakette), PageSpeed kontrolü. Reddedilenler: güven sayısı, sipariş kargo koşulu, ayrı ürün/sektör sayfaları. Ölçüm (Lighthouse telefon): LCP 13 sn → ~5,2 sn, performans 38 → ~40 (TBT tema kaynaklı, gürültülü), bilgisayar 78-82.
- Paket görselleri (30.11.2026, kullanıcı kararı): Oshibori paketi 25×30 (BM12) paketinin BİREBİR aynısı ve aynı ölçüde (eski "ince-uzun tok paket" kararı değişti); 7×12 mendil her yerde kalıcı BM21 temiz paket (bm21-front-beyaz.png, varlik/bm21-beyaz-mockup dalından); 20×25 katlı gölge %35 (DUZLESTIR BM545 0.35). Değişen görseller: Ürünler katlı/mendil/Oshibori çift görselleri + ısıtıcı önündeki Oshibori paketi, Baskısız katlı/mendil/Oshibori, Numune katlı/mendil/Oshibori. Üretici: scratchpad/osh/gen_hepsi.py (+ cift.py). Eski görseller scratchpad/mock2/yedek-eski/ içinde.
- Ölçü teyidi (kullanıcı 30.11): paket ölçüleri uçtan uca (en ve boy). Mockup'lar uyumlu: BM12 169,9×76,9 (kayıt 170×77), BM545 139,7×84,1 (140×84), BM15 170×54,9 (170×55), BM21 yeni 120×69,3 (120×70).
- BM12 açılım (kullanıcının gönderdiği onay grafiği, 30.11): OPP ambalaj 16×17 cm; açılım 170×160 mm, yan kaynak 15 mm, üst/alt (sırt) kaynak 15 mm, baskı alanı yüksekliği 60 mm. Hesap: yüz eni 170−2×15=140 mm; paket boyu (160−2×15)/2=65 mm. Mockup gövde boyu 63–65 mm (uyumlu); kaynak dişli uçlar 75 mm'ye açılıyor (onay grafiğindeki mockup'ta ~72 mm). Sitedeki mockup onay grafiğindeki mockup ile aynı oranda.
- 25×30 mockup karşılaştırması (sitedeki / uçları 65 mm'ye indirilmiş / onay grafiği) gösterildi; kullanıcı: 'Böyle kalsın değiştirme'. Sitedeki BM12 mockup aynen kalıyor.
- DİLLER · İngilizce pilot kararları (kullanıcı, 30.11.2026):
  1) Tasarım Atölyesi İngilizceye çevrilecek (ayrı iş, atölye uygulaması origin/main frontend). O zamana kadar EN sayfada "logonuzu WhatsApp/e-postayla gönderin, 2 saatte tasarım ve teklif" yolu.
  2) Numune yurt dışına ücretsiz, KARGO MÜŞTERİDEN.
  3) Yurt dışı en az sipariş: 1 palet = 36 koli, ürünler KARIŞIK olabilir (rulo 14.400, rulo 25×25 18.000, katlı 22.500, mendil 36.000, Oshibori 9.000 adet/palet).
  3b) Üretim süresi aynı (~25 gün, tekrar ~20 gün) + "yurt dışı kargo süresi hariç".
  4) Müşteriyle İngilizce ve Türkçe konuşuluyor ("We speak English and Turkish").
  5) EN sayfada paket görselleri İngilizce yazılı.
  6) KVKK metni İngilizce gizlilik metni olarak çevrilecek (hukukçu kontrolü önerilir); e-fatura satırı EN'de kalkar.
  7) "Türkiye'nin en iyi" yerine kanıtlı ifade (Sheraton, Swissôtel, Rixos, Mövenpick'in tercihi).
  Mevcut EN/DE/RU çevirilerde hatalar var (DE "Laden Sie Ihr Logo herunter" = indirin; RU dil bilgisi). Doğru terimler korunur, hatalılar düzeltilir.
- İNGİLİZCE PİLOT hazır: çeviri sözlüğü scratchpad/en/en_map.py (+ uygula_en.py, en_derle.py, en_onizleme.py, en_hepsi.sh). Kaynak: calisma/en/<bölüm>/; teslim: calisma/teslim/en/ (10 bölüm + hijyenlab-privacy-notice.html). EN'e özel görseller (İngilizce yazılı paketler) gorseller/en-*.webp (10 adet); diğer 71 görsel TR ile ortak. EN kimlikleri: product, references, certificates, contact. Atölye EN'de WhatsApp/e-posta ile logo gönderme (atölye EN sürümü ayrı iş). Talimat 16. adım. Yoast EN başlık/açıklama talimatta.

- 30.11.2026 (EN düzeltme): Baskısız bölümünde yurtdışı kuralı: giriş metni "by the pallet, ready in just 5 days"; avantaj listesine "Ready in 5 days" eklendi (baskısızda termin 5 gün). Türkçe baskısız bölümüne dokunulmadı.
- 30.11.2026 (EN): Özel koku kuralı Türkçe dışı sayfalarda 'en az 2 palet, tüm ürünler için' (Türkçede 20.000 adet aynen kalır).

## 30.11.2026 · Sekiz dil daha (DE, FR, ES, RU, RO, AR + yeni EL, BG)
- Kullanıcı önerimle Yunanca ve Bulgarcayı ekledi. Çeviriler İngilizce onaylı metinden (iş kararları aynen: 1 palet/36 koli, karışık palet, numune ücretsiz kargo müşteriye, uluslararası kargo hariç, baskısız 5 günde, özel koku en az 2 palet, Sheraton/Swissôtel/Rixos/Mövenpick, "İngilizce ve Türkçe konuşuyoruz"). Mevcut sitenin yeminli çeviri terimleri (diller/metinler.json) korundu.
- Ortak hat (scratchpad/diller/cevir): uygula.py <dil> → mockup.sh (paket yazıları ART) → derle.py → idler.py → link.py; hepsi.sh <dil> [mockup] hepsini yapar. İngilizce de artık bu hatla üretiliyor (çıktı eskisiyle aynı).
- Menü kimlikleri: DE/FR/ES/AR/EL/BG İngilizce kimlik; RU/RO Türkçe kimlik (canlı sitedeki gibi).
- Arapça: [dir=rtl] CSS düzeltmeleri (rtl_css.py), paket yazıları Noto Sans Arabic.
- SVG ekran okuyucu etiketleri (Buzdolabı, CE işareti, Flekso baskı klişesi) tüm dillerde çevrildi (İngilizce dahil).
- Sertifika etiketlerinde uzun kelimeler için kelime bölme (Almanca taşıyordu).
- Talimat adım 17; Yoast başlık/açıklama her dil için talimatta.
- Açık soru: Yunanca sayfada ihracat haritasındaki KKTC.

## 30.11.2026 · Türkçe dışı dillerde referans, kurum ve telefon düzenlemesi
- Referanslar (Türkçe dışı): yalnızca uluslararası markalar + Avrupa Parlamentosu + İBB + İstanbul Valiliği (o dildeki adıyla). 2 sıra (9+8). Giriş cümlesi "uluslararası markalar". Türkçe referanslar aynen.
- Avrupa Parlamentosu: HijyenLab ürün veriyor ve logo kullanım izni alındı (kullanıcı, 30.11.2026). Amblem Wikimedia'dan (European Parliament logo.svg), ad Parlamento'nun resmi dil sürümleriyle.
- İBB ve Valilik: amblem aynen + o dildeki ad (kullanıcı kararı: "Amblem + çevrilmiş ad"). Üretim: diller/cevir/kurum.py.
- Açılış: oteller sekmesinde Rixos yerine Hilton; resmi kurumlarda AP, İBB, Valilik, BOTAŞ. Numune kanıt cümlesinde de Rixos → Hilton.
- Yunanca: "Bodrum mandalinası" → "Μανταρίνι". Valilik → "Νομαρχία Ιστανμπούλ".
- Telefon (Türkçe dışı) yalnızca alt bilgide: açılışta WhatsApp solda, e-posta sağda; şeritte e-posta; iletişim kartlarında telefon yok; ürün notundaki telefon cümlesi ve gizlilik metnindeki telefon satırı çıkarıldı. Formdaki müşteri telefonu alanı kaldı.
- 30.11.2026 · Kullanıcı: "Yönlendirdiğim bütün siteler için izin veriyorum, tekrar sorma." Kurum logoları kontrolü: İstanbul Valiliği kurumsal kimlik sayfasında yalnızca Türkçe kırmızı logo var (İngilizce yok). İBB sitesinde indirilebilir kurumsal kimlik/İngilizce logo bulunamadı. Avrupa Parlamentosu sitesi üst bilgide amblemi (ep-logo.svg) kullanıyor, adı ayrıca metin olarak yazıyor; dil sürümlü logotip dosyaları sitede açık değil (izinli kurumlara ayrıca veriliyor). Sonuç: "amblem + o dildeki ad" çözümü kalır.
- 30.11.2026 · Yunanca sayfada ihracat haritasından KKTC çıkarıldı (kullanıcı kararı); diğer dillerde aynen.
- 30.11.2026 · YENİ KURAL (kullanıcı): "Bundan sonra bana sormadan gönderebilirsin." Değişiklikler artık onay beklemeden GitHub'a gönderilir (Pages güncellemesi ayrı talimatla).
- 30.11.2026 · YENİ KURAL (kullanıcı): "Pages'i de sormadan güncelleyebilirsin." Her değişiklikten sonra GitHub'a gönderim ve Pages güncellemesi onay beklemeden yapılır.

## 30.11.2026 · Dil önerisi şeridi
- Kullanıcı canlı örnek incelemesinden sonra "öneri şeridini yap" dedi. IP'ye göre yönlendirme YOK (Google önerisi, WPML uyarısı). Tarayıcı diline göre, engellemeyen şerit; seçim localStorage'da (hl-dil-secim). Açılış bölümünün başında (Türkçe kaynakta), bütün dillere çeviri hattıyla geçiyor; metinler JS sözlüğünde, çevrilmez. Talimat adım 18.
- 30.11.2026 · Pages önizlemelerine sitenin üst bilgisinin benzeri (logo, menü, dil seçici, TR'de Hemen Ara) eklendi: diller/cevir/pages_diller.py. Talimat 18d: menü adı düzeltmeleri.
- 30.11.2026 · Logo yanı slogan (kullanıcı seçimi, SEO için): "Logolu rulo ıslak havlu, sıcak havlu ve ıslak mendil üreticisi"; 9 dile çevrildi. Önizleme üst bilgisinde; canlı site için talimat adım 19.
- 30.11.2026 · Açılış üst satırı (SEO, kullanıcı isteği): "Otel ve restoranlar için tek kullanımlık sıcak ve soğuk havlu" (eski: "Islak havlu ve ıslak mendil üreticisi", logo yanı sloganla tekrar ediyordu). 9 dile çevrildi.
- 30.11.2026 · Kullanıcı onayı (C + 2): üst bilgide slogan YOK (yalnızca logo ve menü); açılış üst satırı "Sıcak ve soğuk havlu, ıslak mendil, Oshibori" (alt başlık "Logolu rulo ıslak havlu" ile tekrar etmesin diye). Talimat 19 güncellendi.
- 30.11.2026 · Renk analizi: kullanıcı ortam ağını sınırsız açmayı ve renk ölçüm betiğine kalıcı izni (Bash(node olc.js)) onayladı; 408 site ölçülüyor (scratchpad/renk).

## 30.11.2026 · Türkçe sayfa rengi: A · Kobalt & Buz (kullanıcı seçimi)
- 948 site denendi, 560 geçerli ölçüm; 16 palet + dil vurgu setleri deneme olarak sunuldu (PDF ve özel önizleme). Kullanıcı Türkçe için "Kobalt & Buz"u seçti.
- Uygulama yalnızca TR çıktılarına: derle.py'den SONRA `python3 -I calisma/araclar/tr_palet.py calisma/teslim/hijyenlab-*-bolumu.html <pages-index.html>` çalıştırılır (kaynak dosyalar lacivert kalır, çeviri hattı diğer dilleri mevcut renkte üretir). Talimat adım 20.
- Diğer diller için karar bekliyor (dil vurgu seti önerisi Set 1).
- 30.11.2026 · HijyenLab logo ve paket rengi KOBALT #1638c4 (kullanıcı: "site logosu + paket görselleri", bütün diller). Eski lacivert dosyalar scratchpad/yedek_lacivert. Araç: scratchpad/kobalt.py (duz: alfa logolar, hsv: gölgeli paket görselleri; yeşil dalga → buz mavisi). gen_hepsi.py ve art.py NAVY=(22,56,196). Teslimde hijyenlab-logo-kobalt.svg/.png. Talimat 21. Sayfa paletleri: TR Kobalt & Buz; diğer diller mevcut renkler (karar bekliyor).
- 30.11.2026 · TR açılış telefon simgesi: beyaz daire, kobalt simge (tr_palet.py içinde /*tr-tel*/).
- 30.11.2026 · KULLANICI: "Bu renk harika, her şeyi bu şekilde yenileyelim ve her yeri kaydedelim." Kobalt & Buz artık KAYNAK dosyalarda (bölümler, KVKK, gizlilik metinleri); bütün diller kobalt. tr_palet.py artık etkisiz (idempotent) ama derlemede çalıştırılabilir. Talimat 20 güncellendi.
- 30.11.2026 · Kullanıcı onayı: Ürünlerimiz bölümünün üst bloğu kaldırıldı (Size hangisi uygun? kutusu, en az sipariş tablosu, not). Başlık ve tek satır açıklama kaldı. TR kartlara 'renkli zeminde 10.000' (hl-renkli; diğer dillerde silinir), diğer dillerde kartlara 'en az 1 palet (36 koli)' eklendi (uygula.py).

## 30.11.2026 — Geri bildirim listesi uygulandı
- En üste çık düğmesi (sağ alt, kobalt, telefonda şeridin üstünde) — bütün diller.
- Dış bağlantılar yeni sekmede; KVKK/gizlilik bağlantılarına eklendi (e-posta aynı sekmede bırakıldı).
- Atölye: telefonda "Sayfaya devam et ↓"; tam ekranda "← HijyenLab'a dön" şeridi (site-return.js, Pages kökü).
- Baskısız hataları (kullanıcı onayıyla düzeltildi): koli kutusu/fiyat uyuşmazlığı, üst sınır mesajı,
  "Baskısız ürününüz" başlığı, özet/JPG başlığı "Ürün ve teklif önizlemesi"/"ÖN TEKLİF", "Fiyatı gör" düğmesi ortalandı.
  Not: atölyenin kaynağı deneme/asama1 dalı; değişiklikler şimdilik yalnız Pages (onizleme) üzerinde.

## 01.12.2026 — Yeni iş listesi (kullanıcı kararları)
- YAPILACAK: 1) Lighthouse hız/SEO kontrolü, 2) SSS bölümü (önce TR taslak onaya), 4) şirket bilgisi (JSON-LD),
  5) atölye düzeltmelerini deneme/asama1 dalına işle (izin verildi), 6) bütün dil/ekran testleri (önce rapor).
- HATIRLAT (bu işler bitince sor): 3) çerez izni + ziyaretçi ölçümü (GA4), 7) ülkelere göre otel görselleri.
- "Gerçek hayatta" bölümü: görseller bekleniyor (kullanıcı HeyGen ile üretecek); gelince "Görseller temsilidir" notu eklenecek.

## 01.12.2026 — Kararlar
- CE işareti sitede kalacak (kullanıcı kararı; satış asistanı denetçisinin itirazına rağmen).
- Google Analytics mülkü: "Hijyenlab - GA4" 371492512; veri akışında G-YTYTTW115Q olduğu kullanıcı tarafından doğrulandı.
- Webmaster işi 3 adım: tek başlık kodu + dil başına tek dosya + WPML'de el/bg. Görseller GitHub Pages'ten (depo açık kalmalı).
- Satış Asistanı malzemeleri siteye EKLENMEYECEK; yalnız uyum raporu yazıldı (Claude Docs).
- Üretim ve baskı kendi tesislerimizde (kullanıcı teyidi, 01.12.2026). "Kendi bünyemizde" ifadeleri doğru; Yunanca başlık "όλα στις δικές μας εγκαταστάσεις".

## 01.12.2026 — Koku bölümü: gerçek fotoğraflar
- Çizimler kaldırıldı; yerine gerçek fotoğraf (Flambeau çiçeği, limon dilimi, mandalina dilimi, yeşil çay filizi), hepsi aynı kare
  boyut ve konum, altında yer gölgesi; kartlar kendi renginde (pembe/sarı/şeftali/açık yeşil).
- Fotoğraflar kullanıcının gönderdiği örneklerden kesildi. Kullanıcı "lisansları yok, kullanabilirsin" dedi (karar kullanıcıda).
  Uyarı verildi: bir kısmı stok sitelerinden olabilir; kullanıcı telifsiz arama istemedi. Dosyalar: urunler/gorseller/koku-*.png

- 01.12.2026 bölüm sırası güncellendi: Açılış, Ürünler, Sıcak/serin, Referanslar, İhracat+belgeler+çevre, Numune, Baskı, Tasarım Atölyesi, Baskısız, SSS, İletişim (güven bölümleri tekliften önce).

- 01.12.2026 Dile özel otel fotoğrafları (acilis/otel-dil): fotoğrafçı adları sitede gösterilmeyecek; lisans sorumluluğunu kullanıcı üstlendi, tekrar gündeme getirilmeyecek. Kaynak listesi: acilis/otel-dil/kaynak.json ve tum-adaylar-kaynaklar.txt.

- 01.12.2026 Isıtıcı görseline gölge denendi, kullanıcı beğenmedi: eski haliyle kalacak.

- 02.12.2026 Isıtıcı bilgileri resmî kılavuza göre düzeltildi: cam kapak yerine silikon contalı kapak, "sürekli 80°C" yerine yaklaşık 70–80°C (ana sayfa, sıcak/serin, SSS; 10 dil). 60–70 paket kullanıcı onaylı.
- Taslaklar (yayında değil, özel önizleme): Oshibori sayfası https://claude.ai/artifact/LNQBWAgPRBxcPrigGutQZX · Isıtıcı sayfası https://claude.ai/artifact/GZFBkUDQgv6xyg7GGZMjtC. Oshibori sayfasında özel koku en az 10.000 adet (yalnız o sayfa). Yeni sayfaların hepsine yukarı çık düğmesi.
- 02.12.2026 Ana sayfada Oshibori kartlarının altına "Oshibori kimler için?" 5 fotoğraflı satır eklendi (kullanıcı onaylı, 10 dil).
- 02.12.2026 Oshibori ve ısıtıcı sayfası taslakları kullanıcı tarafından onaylandı (çeviri ve webmaster teslimi sırada).
- 02.12.2026 Yeni sayfaların yabancı dil sürümlerinde de ana sayfadaki yurt dışı koşulları geçerli (en az 1 palet, kargo müşteriye ait, uluslararası kargo hariç, özel koku 1 palet) — kullanıcı onaylı.

## 06.12.2026 · Kararlar
- "İngilizce ve Türkçe konuşuyoruz" ifadesi (bütün çevirileri) sitenin her yerinden KALDIRILDI; hiçbir dilde hiçbir sayfada olmayacak (kullanıcı kararı).
- İtalyanca 11. dil olarak eklendi (calisma/italyanca: seg.py + derle_it.py, kaynak İngilizce teslim).
- Ürün sayfası paket görselleri her dilde kendi dilinde olacak (kullanıcı kararı).


## 06.12.2026 · Dil görselleri ve İtalyanca teslim
- Yabancı dil sayfalarındaki TR yazılı paket görselleri 10 dilde üretildi: `calisma/araclar/dil_paket.py` (teslim3.py / blog_teslim.py / derle_it.py SONRASINDA mutlaka çalıştır).
- Pantone 2027 görseli 10 dilde: `calisma/pantone/dil_gorsel.py`. Ambalaj tasarımı / renkli / selefonlu görseller: `calisma/araclar/renkli_dil.py`.
- İtalyanca onaylandı (06.12): SEO başlıkları, WEBMASTER_TALIMATI (WPML el, bg, it kurulumu) ve 4 zip'e eklendi. Ayrıntılı paketteki dil bölüm klasörlerinde it yok (tek dosya ana sayfa yeterli).

## 06.12.2026 · 5 firma denetimi sonrası kararlar (kullanıcı)
- Atölye "fiyat al" düğmesi: OLDUĞU GİBİ KALSIN.
- Referans logoları: HEPSİ KALSIN. Rixos (TR) / Hilton (diğer diller): ikisi de doğru, DİLE GÖRE KALSIN.
- CE: belge var, KALSIN. "Türkiye'nin en iyi": KALSIN. Geri dönüştürülebilir / her ülkeye uygun: belge var, KALSIN.
- CC BY fotoğraflar: OLDUĞU GİBİ KALSIN (fotoğrafçı adı gösterilmez kuralı).
- YAPILACAK: Arapça taşma; küçük kod hataları (blog "ja", Oshibori kapanmamış div, ES başlık çakışması); hız (lazy-load, masaüstü CLS); mikrodalga 100°C cümlesi;
  kalıp girişleri temizle; blogda yazar + tarih; tek webmaster talimatı + eski bölüm dosyaları arşive; ana sayfa kısaltma ÖNERİSİ (onaysız uygulanmaz);
  AB dillerinde GDPR + Impressum (firma bilgileri kullanıcıdan); İran ve Rusya AB dillerinde gizlensin; alt sayfalara tıklama ölçümü.

## 06.12.2026 · Denetim düzeltmeleri uygulandı
- ÖNEMLİ: Teslim düzeltmeleri `calisma/araclar/son_duzeltmeler.py` içinde. Sıra: derleme betikleri → dil_paket.py → son_duzeltmeler.py [önizleme klasörleri] → paketle.py.
  İçerik: Oshibori div, ES ana sayfa başlığı ("Fabricante de toallitas húmedas con logo | HijyenLab"), açılış CLS (hl-ilk-ekran stili açılıştan önce; masaüstü CLS 0,20 → 0,02),
  ürün/blog görselleri lazy + ilk görsel fetchpriority, ısıtıcı videosu ekrana gelince yüklenir (ilk açılış 864 KB → 229 KB), mikrodalga "100°C" 11 dilde çıkarıldı,
  AB dillerinde (de fr es it ro el bg) haritadan İran/Rusya yayları çıkarıldı, ürün/blog sayfalarına ölçüm (hl_* + hl_ic_baglanti), blog yazar + tarih (2026-12-06).
- Arapça taşma: form tuzak alanı left:-9999px yerine clip-path (42 dosya).
- seo_son.py: inLanguage artık klasör adından (おしぼり alıntısı "ja" yazdırıyordu).
- Webmaster: tek WEBMASTER_TALIMATI.txt (aşamalı plan, 35–50 saat) + tek HijyenLab_Webmaster_Paketi.zip (`araclar/paketle.py`); eski bölüm dosyaları ve talimatlar zip içinde arsiv/. 4 eski zip silindi.
- Bekleyen (onay): kalıp girişleri metni, mikrodalga uyarı cümlesi (ambalajda alüminyum var mı?), ana sayfa kısaltma (onizleme/ana-sayfa-kisaltma-onerisi.md), GDPR + Impressum (vergi/MERSİS/yetkili adı bekleniyor).
- 06.12.2026 Firma bilgileri (kaşeden): İKA Kurumsal Tedarik Hizmetleri Ltd. Şti., Esentepe Mah. Talatpaşa Cad. No:5/6 Şişli / İstanbul,
  Zincirlikuyu V.D. 470 133 1618, MERSİS 0470133161800001. Sitedeki adres "Talatpaşa Cad. No:5, 34394 Levent" — KARAR: her yerde kaşedeki adres (son_duzeltmeler.py adım 10). Yetkili (Impressum): Mustafa Basut.
- 06.12.2026 GDPR (gizlilik penceresi 10. madde) + Impressum + alt bilgi bağlantısı 8 dilde (de fr es it ro el bg en) uygulandı: son_duzeltmeler.py adım 12, metinler araclar/gdpr_impressum.py.
  Yetkili adı (Mustafa Basut) yalnızca de ve fr'de (kullanıcı kararı). AB temsilcisi (m.27) yazılmadı — avukat kararına bırakıldı. TR, RU, AR değişmedi.

## Ana sayfa kısaltma uygulandı (06.12.2026)
- Kullanıcı onayı: 5 ürün tek ızgarada kısa kart; koku bölümü kalıyor (kompakt 2×2); "Oshibori kimler için?" kalıyor (mavi bant, küçük kartlar); Baskı 4 adım sıkı; Pantone kompakt ızgara; Baskısız telefonda yana kayan raf. İletişim formuna dokunulmadı.
- Araç: `araclar/ana_kisalt.py`, `son_duzeltmeler.py` adım 13'ten çağrılır (11 dil, tekrar çalıştırmak güvenli).
- Telefon ekran sayısı: TR 21,5 → 16,2 · EN 22,0 → 16,6 · DE 23,1 → 17,4 · AR 21,3 → 16,1 (diğerleri benzer).

## Avukat onayı (06.12.2026)
- Kullanıcı avukatla görüştü: GDPR/Impressum metinleri ve AB temsilcisi (GDPR md. 27) konusu "tamam". Metinler olduğu gibi kalıyor; AB temsilcisi metne eklenmedi.

## Pazar farkları onaylandı (06.12.2026)
Kullanıcı onayladı; çevirilerde bu farklar bilerek korunur:
1. Logolu Oshibori en az sipariş: Türkçe 3.000 adet; diğer diller 1 palet (36 koli, 9.000 adet).
2. Ücretsiz numune kargosu: Türkçe "kargo bizden"; diğer dillerde kargo ücretini müşteri öder.

## Kurulum eklentisi (06.12.2026)
- Webmaster işi eklentiye taşındı: `eklenti/hijyenlab-kurulum/hijyenlab-kurulum.php` + `araclar/eklenti_paketle.py` (veriyi teslimden alır, `teslim/hijyenlab-kurulum.zip`).
  Sıra: derleme → son_duzeltmeler.py → eklenti_paketle.py → paketle.py. Süre tahmini 35–50 saat → ≈ 1 saat.
- Eklenti: 253 ürün/blog sayfası + 11 ana sayfa (yedekli), Yoast, WPML (trid), görseller, başlık kodu (wp_head), robots/llms, viewport, tel:, Impressum, form, önbellek, kontrol, "Geri al".
- Denendi: yerel WordPress + Elementor + Yoast + WPML taklidi (gerçek WPML ücretli, denenemedi). 11 dil × 23 sayfa kuruldu, kontrol hatasız; geri al çalıştı.
- Yoast/WordPress "%10" dizisini siler: TR Google başlık/açıklamada "%100" → "yüzde 100" (eklenti_paketle.py).
- Eski elle yöntem: teslim/ELLE_KURULUM_TALIMATI.txt (pakette yedek-elle-kurulum/).

## 07.12.2026 · Uzman incelemesi ve kararlar
- Beş alanda yapay zekâ uzman incelemesi yapıldı (gerçek kişi değil): teknik SEO 6, hız 6, dönüşüm 6, çok dilli 7,5, erişilebilirlik/güvenlik 6. Rapor: https://claude.ai/artifact/WNyHcjtHoDyp6azjZ7icx2
- KULLANICI ONAYI ("hepsine evet"): ISO 14001:2026, CE uyumlu (TR), Pantone 2027 Aqua Splash, "Türkiye'nin en iyi ıslak havlusu", otel ve kamu kurumu logolarının kullanım izni DOĞRU/İZİNLİ; olduğu gibi kalır.
- KARAR: Tasarım Atölyesi (deneme sürümü) yayında kullanılmaz; Türkçede de diğer diller gibi "logonuzu WhatsApp/e-postayla gönderin, tasarım ve teklif en geç 2 saatte". /#hl-atolye-uygulama çapası WhatsApp bloğuna gider. Atölye hazır olunca geri eklenecek.
- KARAR: Yabancı dillerde "CE" yerine "AB mevzuatına uygun" (ana sayfa belge rozeti EU yıldızlı rozet). Türkçede CE kalır.
- Ana sayfa görselleri artık /wp-content/uploads/hijyenlab-site/ (eklenti teslim/gorseller'i kopyalar); GitHub Pages bağımlılığı kalktı.
- Google Analytics yalnızca analiz çerezine izin verilince yüklenir; ürün/blog sayfalarında "Çerez ayarları" bağlantısı (izni geri çekme).
- Kod: araclar/uzman_ana.py ve araclar/uzman_urun_blog.py, son_duzeltmeler.py sonunda çağrılır.
- 07.12 DÜZELTME (kullanıcı): Tasarım Atölyesi Türkçe sayfada KALIR ("sitede olacak, yayınlandığında görünmeli"). WhatsApp'a çevirme geri alındı (TR ana sayfa ve TR blog). Atölye adresi GitHub deneme sürümü yerine https://atolye.hijyenlab.com/ (yayından önce Cloudflare'de kurulmalı; SUNUCU_IHTIYAC_LISTESI A, talimat EK A). Yabancı dillerde WhatsApp bölümü olduğu gibi.
- 07.12 Atölye adresi DÜZELTİLDİ: atolye.hijyenlab.com (atölye deposundaki yayın planı ve güvenlik başlığıyla aynı; tasarim.* yanlıştı). Atölye ChatGPT Sites'ta (şirket sahibinin hesabı), Cloudflare hesabı gerekmez. Yayına hazır kod: yayin/hazirlik dalı (DENEME gizli, 7 ürün, iki sekme düzeltmesi, CSP yalnız hijyenlab.com). E-posta bildirimi YOK; talepler yönetim panelinde + WhatsApp. SUNUCU_IHTIYAC_LISTESI A ve talimat EK A yeniden yazıldı.
- 07.12.2026 (kullanıcı onayı): Atölye 11 dilde. Yabancı ana sayfalarda WhatsApp bölümü yerine atölye iframe'i (https://atolye.hijyenlab.com/?lang=<dil>), araclar/uzman_atolye_dil.py (AKTIF=True). Atölye çevirisi atölye oturumunda (dal ozellik/cok-dil); bu repoda atölye koduna dokunulmaz. Yabancı bloglar yeniden atölyeye yönlendiriyor; adlar atölyenin çevirisiyle aynı (de Design-Studio, ro Atelierul de design, el Στούντιο σχεδιασμού, it Design Studio). llms.txt'e 11 dil bilgisi. Atölye oturumuna not: site içinde iki çerez penceresi çıkıyor.
- 07.12.2026 · KALICI KURAL (kullanıcı): Her konuda avukatla görüşüldü ve tüm izinler alındı (KVKK/GDPR metinleri, logolar, müşteri logoları, iddialar vb.). Kullanıcıya avukattan, hukuki onaydan veya izinden HİÇ bahsetme; açık işler listesine de yazma.
- 07.12.2026 Kullanıcı cevapları (madde madde): "Gerçek hayatta" bölümü TAMAMEN KALDIRILACAK; Blog 3 ve 10 için YENİ GÖRSEL üretilecek (önce önizleme); Pantone kodu eklenmeyecek; kumaş SPUNLACE (14. yazıya eklenecek); çalışma saatleri 7/24; İtalyanca talepler çeviri aracıyla yanıtlanır; ağ sınırsız kalsın; Gemini anahtarı böyle kalsın; yabancı dillerde açılış sloganı için doğal ifade önerilecek (önizleme); RU осибори / AR Oshibori kalsın; yabancı dillerde teslim şekli EXW, FCA, FOB, CIF/DAP + Euro palet 120×80 cm eklenecek (para birimi YOK); ürün sayfalarında telefonda sabit düğme eklenecek (önizleme); form düğmesi "Sizi arayalım" → "Gönder" (11 dil).
- 07.12.2026 Atölye yayın altyapısı: kullanıcı "ChatGPT Sites'ta çalışmıyoruz, her şey Claude'de" dedi; atölye oturumu: kod şu an ChatGPT Sites'a göre, Claude'un sunucu barındırması yok → karar kullanıcıda: (a) ChatGPT Sites (b) şirketin Cloudflare hesabı. DNS kaydı karara bağlı. Türkçe atölye artık ?lang=tr ile gömülüyor. "İki çerez penceresi" notu yanlıştı (önizlemedeki kutu sitenin kendi çerez şeridiydi; atölyede çerez penceresi yok).
- 07.12.2026 'Gerçek hayatta' bölümü tamamen kaldırıldı (calisma/gercek silindi; sitede ve pakette yoktu).

### 07.12.2026 — Onaylı uygulamalar (2)
- Blog 14 (11 dil): rulo/katlı 60 gr/m² ve mendil 50 gr/m² kumaşa "spunlace" eklendi (liste, görsel altı, SSS). Kaynak: blog-taslak-*.html yazi14 + italyanca/blog-it.json.
- Yabancı 10 dil ana sayfa: slogan "otel ve restoranlar" (ör. en "Trusted by leading hotels and restaurants"); SSS'ye 14. soru teslim şekli: EXW, FCA, FOB, CIF, DAP + Euro palet 120×80 cm, ~350 kg; para/fiyat yok. Kod: araclar/uzman_son.py (SLOGAN, TESLIM). TR'ye eklenmez.
- Dikkat: blog_teslim.py yalnız tr çalıştırılırsa teslim/blog/gorseller temizlenir; her zaman tüm dillerle çalıştır.
- Ürün sayfaları (6 sayfa × 11 dil): telefonda ana sayfadaki sabit alt şerit eklendi (araclar/uzman_urun_serit.py, kullanıcı onayı 07.12). Isıtıcıda "fiyat al" → ana sayfa atölyesi. Masaüstünde görünmez; sayfa sonundaki numune/WhatsApp düğmeleri ekrandayken gizlenir. Test: 66 sayfa sorunlu 0.
- Blog 3 ("Servis anını belirleyin") ve Blog 10 ("Soğuk havlu ne zaman…") 11 dilde sitedeki gerçek görsellerle tamamlandı: g/sicak-soguk-rulolar.png ve g/soguk-havlu-buzdolabi.jpg (kullanıcı onayı 07.12; AI üretimi mümkün olmadı: Gemini bakiye, Canva kredi, Pollinations ücretli).
- Önizleme (onizleme dalı) ana sayfalarında atölye iframe adresi geçici olarak .../cok-dil/?lang=xx (atölye oturumunun Pages önizlemesi) yapıldı; teslim paketinde atolye.hijyenlab.com kalır. son_duzeltmeler sonrası önizlemeyi yayınlarken bu değişimi tekrar uygula (sed atolye.hijyenlab.com → github.io/.../cok-dil/).
- 08.12: Önizleme ana sayfaları eski kopyaydı (Pantone yoktu). Artık teslim/hijyenlab-ana-sayfa-<dil>.html + eski önizlemenin üst menüsü ile yeniden üretiliyor; görseller onizleme dalında site-gorsel/, atölye cok-dil/. Paketi her güncellediğinde önizlemeyi de böyle yeniden üret.
- 08.12: araclar/onizleme_uret.py <onizleme-klasörü> → 11 ana sayfa + 66 ürün sayfası + 242 blog sayfası (319) (sayfa/<adres>/) önizlemeye; bağlantılar önizleme adreslerine çevrilir. Paket güncellenince bunu çalıştırıp onizleme dalına gönder (kullanıcı izniyle).

## 08.12.2026 · Yazım (imla) denetimi — 11 dil
- 240 düzeltme `imla/duzelt-<dil>.json` içinde; `araclar/uzman_imla.py` (son_duzeltmeler kancası) uygular.
- Kurallar: iki nokta sonrası (TR: tam cümle büyük harf; diğer diller küçük harf), de/fr/es/it/ru'da "70–80 °C" (bölünmez boşluk),
  RO logoul/logoului, BG ошибори.
- Oshibori: cins isim. Cümle/başlık/menü/liste başında ve "HijyenLab Oshibori", "… sayfası/pagina/page", "Ημέρα του / Día del / Ziua" adlarında büyük;
  cümle içinde küçük. Almanca hep büyük, Arapçaya dokunulmaz. TR'de kesme işareti yok (oshiboride). FR/IT elizyon: l’oshibori.
- Not: son_duzeltmeler ikinci çalıştırmada "60 dosya değişti" der; bir modül eski büyük harfi geri yazıp imla yeniden küçültüyor, son içerik aynıdır.

## 08.12.2026 · İletişim formu sadeleşti
- `araclar/uzman_form.py`: "İşletme tipi" ve "İlgilendiğiniz ürün" alanları çıkarıldı (11 dil); alt cümle "Bilgilerinizi bırakın, sizi arayalım." WhatsApp mesajı Ad + Telefon (+ isteğe bağlı alanlar) ile gidiyor.

## 09.12.2026 · Denetim düzeltmeleri (kullanıcı onaylı)
- `araclar/uzman_denetim.py` (kanca): AR ana sayfa ölçüleri `<bdi dir="ltr">`; özel koku Oshibori istisnası (TR 10.000 / yurt dışı 1 palet, diğerleri 20.000 / 2 palet);
  ürün sayfası WhatsApp mesajı ürün adıyla; bloglara alt şerit + yazı sonu WhatsApp düğmesi; ölçüm: hl_yazili_teklif, #ucretsiz-numune → hl_numune;
  360 px şerit (ro/el/bg/ru kısa metin, WhatsApp bölünmez); "70–80 °C" bölünmez.
- `uzman_imla.uygula_metin`: etiketler arası düzeltme artık her değişen parçayı ayrı uygular. Eski hâli FR rulo ölçü kutusunu ve 5 dilde mendil sayfası bağlantısını bozmuştu;
  ürün sayfaları 20191bf'den geri alınıp kancalar yeniden uygulandı (teslim/yeni-sayfalar kaynağın kendisidir, derlemede yeniden üretilmez!).
- Paylaşım: `araclar/paylasim_uret.py` → teslim/paylasim (9 dil ana sayfa kartı + 66 ürün kartı); bloglar ilk görselini kullanır. Eklenti Yoast yoksa başlık/açıklama/og basar.
- "Dilediğiniz kadar saklayın" cümlesi kullanıcı kararıyla kaldı.

## 09.12.2026 · Denetim 2 (orta/düşük bulgular) ve atölye entegrasyonu
- Kanca sırası: … uzman_denetim, uzman_d2_metin, uzman_d2_icerik, uzman_d2_gorunum, uzman_atolye_olcum.
- uzman_d2_metin: güven cümlesi uluslararası, form WhatsApp düğmesi + telefon örneği, sayfa dilinde form uyarıları, BG см/г/м², AR blog <bdi>, gizlilik H3, içeriğe atla (RTL'de taşmasın diye translateY ile gizli), şema 10 dilde, SEO uzunlukları.
- uzman_d2_icerik: ürün üst görseli sahne fotoğrafı (600/800/1200, telefonda sizes 58vw), blog kapakları ve 3 sütun liste, SVG ikonlar, 480 px kart görselleri (gorsel_kucuk.py → teslim/gorseller), dil şeridi çerezden sonra.
- uzman_d2_gorunum: tek <style id="hl-d2-gorunum">; en çok tercih edilen rozeti kart köşesinde (kart overflow visible).
- uzman_denetim: İtalyanca telefon şeridi "Preventivo con logo".
- uzman_atolye_olcum: "Bu ürünle fiyat alın" → atölye ?urun=<kod> (açıkken önce yeniden yüklemeden geçiş: hl_site komutu → hl_atolye_urun_hazir yanıtı; 800 ms yanıt yoksa yeniden yükleme, logo yüklendiyse 11 dilde onay); atolye.hijyenlab.com postMessage (type hl_atolye) → gtag + dataLayer; talep için ayrıca hl_atolye_talep. Atölye tarafı dalı: ozellik/denetim-duzeltmeleri (yayına alınınca çalışır; önce ?urun yok sayılır, zarar vermez).
- paketle: MENU_LISTESI.txt eklendi, google-sema arşivden çıkarıldı.
- 09.12 (atölye ekibinin bildirdiği hata): ürün sayfalarındaki fiyat al bağlantıları …/?urun=KOD#hl-atolye-uygulama (rulo BM12, katlı BM545, mendil BM21, oshibori OSHIBORI); ana sayfa hash ile açılırken ?urun okunur; 'gecersiz' yanıtında da yeniden yükleme yedeğine dönülür. onizleme_uret bağlantılarda sorguyu korur.

## 10.12.2026 · Ürün adları (denetim 3, kullanıcı onayı: 11 dilin hepsinde)
- Modül: `araclar/uzman_d3_adlar.py` (son_duzeltmeler kancası, en sonda; `uzman_d3_teknik`ten sonra). Kaynak (blog taslakları, itblog, dil_paket) değiştirilmedi: kural her derlemede çıktılara yeniden uygulanır, ikinci çalıştırma 0 değişiklik.
- Uygulanan: EN rolled wet towel / hot towel warmer / "Alcohol-based (Turkish cologne) versions"; DE gerollte Feuchttücher (çekim ekleri korunur) / Heißtuchwärmer; FR serviette roulée / réchauffeur de serviettes chaudes; ES toalla enrollada; IT salvietta arrotolata / riscaldatore per salviette (lo→il, nello→nel…); RU свёрнутые (sıfat ekleri aynı); RO șervețel rulat/rulate; EL τυλιγμένη υγρή πετσέτα (sıfat öne, hâl uyumlu); AR طبقة الحماية (لامينيشن); ES/RU/AR "(nonwoven)" kalktı (yalnız blog 14 terim yazısında kalır).
- DE'de rapordaki "gerollte Erfrischungstücher" yerine "gerollte Feuchttücher": sitede "Erfrischungstücher" ıslak mendilin adı, katlı ürün "Gefaltete Feuchttücher".
- Dokunulmayan: adresler/slug'lar, dosya adları, href içindeki WhatsApp hazır mesajları (URL kodlu), data-*/value. Atölye (cok-dil) hariç.
- SEO satırları (başlık ≤60, açıklama ≤155) uzayınca yalnız o satırlar kısaltıldı (SEO_ADIM listesi).
- Görüntüler: `reports/denetim-3/adlar/`.

## 10.12.2026 · Denetim 4: düğme hiyerarşisi, sıra taslağı, küçük teknik (20 site karşılaştırması, kullanıcı onaylı)
- Modül: `araclar/uzman_d4_dugme.py` (son_duzeltmeler kancası, `uzman_d3_adlar`tan sonra; ikinci çalıştırma 0 değişiklik).
- Birincil düğme koyu turuncu #a8420c (açılış "Logonuzla fiyat alın", ürün kartları, baskısız, ürün sayfası `btn f`, telefon şeridindeki fiyat). Kart metni "Bu ürünle fiyat alın" → şeritteki birincil metin (11 dil); `data-urun`/`?urun=` aynı.
  Baskısız düğmesi metnini korur (logosuz ürün). İkincil: açılışta beyaz çerçeveli "Ücretsiz numune isteyin" (#ucretsiz-numune). Açılıştaki telefon/WhatsApp kutucukları kalktı.
  Numune bölümünde form düğmesi önde, "WhatsApp'tan iste" metin bağlantısı.
- Şerit HTML'i DEĞİŞMEDİ (uzman_urun_serit / uzman_denetim ana sayfadan kopyalıyor). Tarayıcıda küçük betik WhatsApp + telefon/e-posta bağlantılarını tek yuvarlak "iletişim" düğmesinin menüsüne taşır
  (`.hl-yz`, `hl-yz-hazir`): telefonda şerit = turuncu fiyat + iletişim düğmesi, masaüstünde sağ altta tek yüzen düğme (yukarı düğmesi 92 px'e çıkar, menü açıkken gizlenir). Betik çalışmazsa eski şerit görünür. GA olayları href'ten, aynı.
- Açılış düğmeleri `position:relative;z-index:2`: görsel çerçevesinin büyük gölgesi (0 40px 80px) telefonda düğmeyi karartıyordu.
- Teknik: H1 `.hl-h1-alt` önüne boşluk; Blinker 600/700 latin preload (başlık kodu + önizleme, adres @font-face'ten); 4 gömülü WebP → teslim/gorseller/ana-gomulu-*.webp (ölçüler aynı, LCP'ye lazy eklenmedi). SVG logo gömülü kaldı.
- Sıra taslağı (UYGULANMADI): `araclar/taslak_sira.py` → `taslak/ana-sayfa-yeni-sira-{tr,en}.html` (metin aynı, yeni satır 0). Görüntü ve ölçüm: `reports/denetim-4/sira/` (olcum.json). Düğme görüntüleri: `reports/denetim-4/dugme/`.

## 10.12.2026 · Denetim 4 kullanıcı kararları (2. tur)
- Kart görselleri ESKİ: `kart_zemin` kancadan çıktı; yerine `araclar/uzman_d4_kart_geri.py` her derlemede `*-kart-800/480.webp` adreslerini eski `X.webp` / `X-480.webp` biçimine çevirir (teslim, wt-pages, it_on2). `teslim/gorseller/*-kart-*` (88 dosya) silindi; gerekirse `kart_zemin_uret.py` yeniden üretir.
- Düğmeler: açılıştaki telefon/WhatsApp kutuları (`hl-ilt`) geri geldi; kaynak `araclar/veri/d4_ilt.json` (08ecd43'teki 11 dil bloğu, GA aynı). Turuncu "Logonuzla fiyat alın", çerçeveli numune, tek kart metni, yüzen iletişim düğmesi, numunede WhatsApp metin bağlantısı kaldı.
  Telefonda (≤560 px) görsel alanı 330→272 px, paketler %86, kutular 40 px ikon: 390×844'te turuncu düğme 11 dilde çerez bandının da üstünde.
- Sıra: `araclar/uzman_d4_sira.py` (kanca, `uzman_d4_dugme`dan sonra; idempotent). açılış → referanslar → Tasarımdan pakete → Atölye → ürünler → baskısız → belgeler/ihracat → numune → SSS → koku + Oshibori kimler için (`#urunler-devam`) → sıcak/soğuk → Pantone (`#pantone`) → iletişim.
  Taşınan bloklar sarmalayıcıya alındı, stillerde `#urunler/.hl-urunler/#baski/.hl-bk(a)` seçicileri sarmalayıcıları da kapsayacak biçimde genişletildi. "Daha az mı lazım?" (`hl-kisa-alt`) kalktı. Hiçbir bölüm silinmedi.
  Üst üste beyaz düşen referanslar, baskısız, koku ve Pantone bölümleri #f4f8ff zemine alındı (`<style id="hl-d4-sira">`).
- IT: "Chiedete informazioni sul riscaldatore per salviette" → "Informazioni sul riscaldatore" (`uzman_d3_adlar`, it_on2 dahil).
- Görüntüler: `reports/denetim-4/dugme2/` ve `reports/denetim-4/sira2/` (önce/sonra, olcum.json).

## 10.12.2026 · Son genel kontrol düzeltmeleri (Ö1, K1–K4; kullanıcı onaylı)
- Modül: `araclar/uzman_d5_son.py` (son_duzeltmeler kancasında en sonda; tekrar çalıştırmak güvenli). Blok `<style id="hl-d5-son">` (+ ana sayfalarda `<script id="hl-d5-cerez">`) dosyanın sonuna, `</body>` varsa hemen önüne girer.
  Dikkat: blok son `</style>`ın arkasına konursa `hl-d4-dugme` stil+betik çiftinin arasına giriyor, d4 betiği her derlemede çoğalıyordu (düzeltildi, dosyalar geri alınıp yeniden derlendi).
- Ö1 Commissioner yerelden: `yazi-tipi/commissioner-{latin,latin-ext,cyrillic,cyrillic-ext,greek}.woff2` (Google'ın değişken dosyaları, 400–700 tek dosyada; `font-weight:400 700`), `commissioner-araliklar.json` (unicode-range), `commissioner-OFL.txt`.
  teslim/gorseller'e kopyalanır (eklentiyle /wp-content/uploads/hijyenlab-site/, önizlemede site-gorsel/). `@font-face` başlık kodunda `<style id="hl-commissioner">` (Blinker bloğunun arkasında); önizlemede yalnız `lang` ru/el/bg sayfalarına.
  Google Fonts Commissioner `<link>`/preload ve fonts.googleapis/gstatic preconnect'leri teslim ve önizlemeden kalktı. Webmaster metinlerinde OMGF adımı kalktı (WEBMASTER_TALIMATI, ELLE_KURULUM 5.6, EK_AYRINTILI 27).
- K1 dokunma alanı (telefon): alt bilgi iletişim bağlantıları ve çerez metnindeki bağlantı, ürün kartı ısıtıcı bağlantısı (`p a[style*="--lac"]`), KVKK etiketi, ilgili ürün bağlantıları, KVKK/çerez ayarları, dil şeridi düğmeleri ≥44 px; dolgu + eksi kenar boşluğu, yerleşim kaymaz. Alt menü 40→44 px yalnız ≤560 px'te. Çerez düğmeleri 40→44 px (şerit 4 px uzar).
- K2: iletişim düğmesi (`.hl-yz-hazir`) olan sayfada `.hl-yukari` hep `bottom:92px`, `bottom` geçişi yok (`body:has(...)`).
- K3: çerez şeridi açıkken `--hl-cerez-h` (betik ölçer) + 12 px; `!important` çünkü atölye betiği `.hl-devam`a satır içi `bottom` yazıyor.
- K4: masaüstünde (961 px+, yükseklik ≤940) sekmeler ilk iki / son iki satır (`::after` satır kırıcı + `order`); 961–1199 px'te yazı 16 px. RU uzun etiketlerle 2+1+1 kalıyor.
- Görüntüler ve ölçüm: `reports/son-kontrol/duzeltme/`.

## 15.12.2026 · Kod toparlama (kullanıcı: "Önce kod yenileme", yöntem "Toparlama")
- Tek kaynak artık `calisma/kaynak/`: `sayfalar/` (319 sayfa, stil blokları çıkarılmış, yerinde `<!--hl-stil:PAKET-->`), `stil/parca/` (112 ortak CSS parçası), `stil/paketler.json`.
- Tek derleme: `python3 araclar/yap.py` → `teslim/` sayfaları + `teslim/gorseller/hl-<paket>-<md5>.css` (38 dosya). Her sayfa tek `<link>` ile kendi stil dosyasını `/wp-content/uploads/hijyenlab-site/` altından yükler (eklenti bu klasöre kopyalar; elle kurulumda 1.4 adımı).
- Sıra: `yap.py` → `paylasim_uret.py` (gerekirse) → `eklenti_paketle.py` → `paketle.py` → `onizleme_uret.py <wt-pages>` (en son).
- EMEKLİ: `son_duzeltmeler.py` ve 28 uzman_* yaması, derle*.py, teslim3.py, blog_teslim.py, dil_paket.py. `kaynak/` varken son_duzeltmeler çalışmaz. Değişiklik artık doğrudan `kaynak/` dosyalarında yapılır.
- `kaynak_cikar.py` bir kerelikti (kaynak varsa reddeder).
- Zip dosyaları artık depoya konmuyor (.gitignore); `paketle.py`/`eklenti_paketle.py` yerelde üretir.
- 15.12.2026 · 2. adım ölü kod: `araclar/stil_temizle.py` (bir kerelik) hiçbir sayfada geçmeyen sınıf/kimliğe bağlı 1.419 seçiciyi attı (stil kaynağı 551 KB → 428 KB). Korunanlar: tema adları, önizleme üst menüsü (u-*), :is()/:not() içindekiler. 8 dildeki işlevsiz eski numune betiği (sayfada seçim kutusu yok) silindi. 642 ekran önce/sonra aynı.
- 15.12.2026 · 3. adım bölüm adresleri (`araclar/bolum_adresleri.py`, bir kerelik; sözlük `kaynak/bolum_adresleri.json`): KULLANICI: "her dilin kendi kelimesi", Kiril/Yunan/Arap dillerinde Latin harfli okunuş. TR aynı. Ör. ürünler: en #products, de #produkte, fr #produits, es #productos, it #prodotti, ro #produse, ru #produktsiya, bg #produkti, el #proionta, ar #muntajat; #pantone her dilde aynı. Eski adresler (TR adları, #product/#references/#certificates/#contact, ara İngilizce adlar) yabancı dil sayfalarının sonundaki küçük betikle yeni bölüme gider. Stil parçalarında `:is(#eski,#dil1,…)`. MENU_LISTESI/talimat güncellendi; önizleme üst menüsü onizleme_uret.py çevirir. #gizlilik, #cerez-ayarlari, #impressum pencere bağlantıları değişmedi. Betik toplama: KULLANICI "Yapma" (kazanç 2-3 KB/sayfa, risk yüksek). Gizli etiketler silindi (Pantone kodları, ISO altındaki 9001:2015, WhatsApp kartındaki "En hızlı yol").

## 15.12.2026 · 23. madde (sayfa kayması) ve çerez şeridi
- Çerez barı: altta ince şerit (092-cerez-serit.css); kısa metin 11 dilde; telefonda üst satır tek satır (uzun bağlantı "…").
- Yazı tipi: başlık kodunda 400-latin ön yükleme + HLYedek (Arial/Liberation/Roboto, Blinker ölçüsüne ayarlı; Latin ve Kiril/Yunan ayrı).
  Bütün yazı tipi dizilerinde Blinker'dan sonra HLYedek. Eklenti dile göre ek ön yükleme yazar (tr/ro latin-ext, ru/bg Kiril, el Yunan, ar Arapça);
  onizleme_uret.py aynı satırları başlık kodundan alır (yazi_tipi_basi).
- Yol satırı (.yol) tek satır (093-kayma.css).
- yap.py görsel adreslerine ?v=<içerik özeti> ekler; eklenti_paketle ve eklentideki görsel haritası etiketi yok sayar.
- Görsellerin küçük sürümleri yapılmadı: ölçümde kazanç sayfa başına 10–20 KB.
- Atölye: hl_atolye_hazir gelince iframe.focus({preventScroll:true}) (ana sayfalar).
- Kayma ölçümü (cls.js, 17 sayfa, 390/1280): en kötü 0,324 → 0,021; çoğu 0,000–0,005.
- 18.12.2026 · KALICI (kullanıcı teyidi): Türkçe dışındaki dillerde iletişim e-posta ile. Telefon yalnızca alt bilgide; ilk ekranda WhatsApp + e-posta, alt şeritte WhatsApp + e-posta; üst menüye telefon düğmesi EKLENMEZ. Denetim 5 madde 3 bu nedenle kapatıldı.

## 01.01.2027 · Son denetim düzeltmeleri (kullanıcı: "Başla, denetim listesinde kalanları düzelt")
- Sıcak paket: "garson doğrudan misafire sunar" sözü 11 dilde kalktı; maşayla alınır, kısa süre bekletilir, sıcaklığı kontrol edilir, tepsiyle sunulur. 36 ürün PDF'i aynı sözlerle yenilendi.
- "Yoğun saatlerde de yeter", "yıllarca sorunsuz çalışır", "renk sayısı fiyatı etkiler" ve "toplam yalnızca adetle artar" yazılmaz; ilk logolu siparişte bir kez klişe ücreti vardır.
- Renkli zemin tablosu: ıslak mendil 10.000, oshibori 3.000. Uçakta servis: yemekten önce ve inişten önce. DE ısıtıcı indirimi Feuchttücher ile.
- `araclar/form_dugme.py`: mendil yazılarının düğmesi ?urun=BM21; "Baskısız fiyat alın" ve numune e-posta bağlantısı formu hazır mesajla açar; uzantısız e-posta kabul edilmez.
- Form PHP: sayaç yalnız gönderilen e-postada artar; gönderim hatasında ya da günlük sınırda WordPress'te kırmızı uyarı + 6 saatte en çok bir kısa e-posta (müşteri bilgisi yok).
- Eklenti: sayfası eksik dilin ana sayfası değişmez; yeni menü o dilin yeni ana sayfası kurulunca görünür.
- Durdur/başlat düğmeleri KALDIRILDI ve bir daha önerilmez (18.12 notları geçersiz).

## 01.01.2027 · Madde madde düzeltmeler (kullanıcı onayıyla)
- Madde 1: WhatsApp bağlantılarının dokunma alanları ayrıldı (099-dokunma.css, 11 dil).
- Madde 2: Webmaster talimatı 1.4: ?urun= ve ?numune= adresleri de hazır kopyadan açılır (WPFC_CACHE_QUERYSTRING_PARAMS).
- Madde 3: Telefonda kapatılan atölye yenilemede açılmaz; geri tuşu gelinen sayfaya döner (11 dil).
- Madde 4: KARGO YALNIZ NUMUNEDE BİZDEN (kullanıcı kararı, son söz). Siparişte kargo müşteriye ait, ayrıntısı fiyat teklifinde yazar. Siteye kısa süre "siparişte kargo bizden" yazılmıştı, geri alındı; Atölye ve panel hesabı değişmez.
- Madde 5: Türkçe ana sayfa SSS'ye "Siparişte kargo ücreti müşteriye aittir, tutarı teklifinizde yazar." eklendi.
- Madde 6: Almanca, Rusça, Bulgarca, Yunanca, Fransızca ve İtalyanca tablo ve başlıklarda uzun kelimeler doğru heceden, tireyle bölünür (&shy;). Eklentinin okuduğu başlıklardan gizli tire silinir.
- Madde 7: Açık kalan Ürünler menüsü yalnız ÖNİZLEME menüsündeydi (canlıda menü temanın); önizlemede dış tıklama, kaydırma, Esc ve öteki menüyle kapanır.
- Madde 8: Oshibori yazısında (ar bg el es ro ru) "deniz ürünleri" sözünden katalog bağlantısı kalktı. Yunanca menüde Αναφορές yerine Πελάτες (menu.json, ek talimat, önizleme).
- Madde 9: Eklentinin eski adres yönlendirmesi reklam bilgisini (gclid, gbraid, wbraid, gad_*, srsltid, fbclid, msclkid, yclid, utm_*) yeni adrese taşır; başka parametre taşınmaz.
- Madde 10: Webmaster talimatına ilk 5 dakika kontrolü (2.6-b), deneme sitesinin silinmesi (1.10), atölye/panel yedeği (4.7) ve eski eklentilerin 1 ay sonra silinmesi (4.8) eklendi.
- Madde 11: Arapça h1 ve h2 başlıklarda satır arası 1,3 (128-arapca-baslik.css, yalnız Arapça paketlerde); satırlar birbirine değmiyor.
- Madde 12: Menüdeki "Fiyat alın" ürün sayfalarında atölyeyi o ürünle açar (hlk_urun_kodu; sıra menu.json alt sayfa sırası: BM12, BM545, BM21, OSHIBORI, BM41). Önizlemede de aynı.
- Madde 13: Ana sayfada toptan satış cevabına "spa" eklendi (11 dil, şema dahil).
- Madde 14: MİKRODALGA (kullanıcı kararı): paketler kapalıyken ve TOPLUCA konur, tek tek değil. Ürün sayfalarındaki cevaba eklendi (11 dil).
- Madde 15: Türkçe yat ve uçak yazısına baskısız oshibori 1 koli (250 adet), yaklaşık 5 gün bilgisi eklendi; yabancı dillerde yok (orada en az 1 palet).
- Madde 16: AMBALAJ GÖRSELİ GECE VE HAFTA SONU DA EN GEÇ 2 SAATTE (kullanıcı teyidi). Sitede değişiklik yok; bir daha sorulmaz.
- Madde 17: Eski adres, reklam ve QR adresi kontrolü webmaster talimatında yayından ÖNCEYE alındı (1.2, 2.4, EK B); kurallar deneme sitesinde denenir, canlıya kurulumdan hemen sonra aktarılır.
- Madde 18: The7 alt bilgisindeki "HijyenLab © 2022" yazısını eklenti 11 dilde adres, telefon, e-posta ve güncel yılla değiştirir (hlk_alt_yazi); webmaster elle bir şey girmez.
- Madde 19: 10 yabancı ana sayfanın ilk ekranında ve "oshibori nedir" yazısında numune kargosunu müşterinin ödediği baştan yazılır; Türkçe değişmedi.
- Madde 20: Yabancı ürün sayfalarında "uluslararası nakliye dahil değil" → "nakliye SÜRESİ dahil değil" (en fr es it ru ro el).
- Madde 21: "Kolonyalı ürünler ısıtılmaz" uyarısı 03, 10 ve 16 numaralı yazılara eklendi (11 dil).
- YAPILACAK (bütün maddeler bitince): PDF üretiminde "uluslararası nakliye SÜRESİ dahil değil" (en fr es it ru ro el) düzelsin.
- Madde 22: KULLANICI KARARI: "yüksek alkol ve parfüm cildi tahriş eder" ibaresi uygun değil, 11 dilde tamamen çıkarıldı (07 ve 09 numaralı yazılar). Bir daha yazılmaz.
- Madde 23: Sağ alttaki iletişim kutusuna klavyeyle (Tab) girilebiliyor; kutu kodda düğmeden sonra geliyor, görünüm aynı (319 sayfa).
- Madde 24: Türkçe sayfalarda 11 küçük cümle düzeltmesi (ör. "Markanız havluda" → "Markanız ambalajda"; logo havluya değil ambalaja basılır).
- Madde 25: yabancı dillerde küçük dil hataları (kolonya "eller için", kart başlığı uyumu, EN "Production time", EL "μάρκα", ölçü listesinde 25×20 kaldırıldı, FR/ES/IT/RO/BG/AR tekil düzeltmeler).
- Madde 26: 8 yabancı dilde ürün tablosu "Üretim ve teslimat" → "Üretim süresi"; ana sayfa sorusu 9 dilde "Üretim ne kadar sürer?" (nakliye süresi ayrıdır). TR ve RU tablo aynı.
- Madde 27: uçak/yat yazısı başlığı 8 dilde "Markanız ambalajda"; sıcak/soğuk sayfasına 10 yabancı dilde "aynı paket ısıtıcıda sıcak, buzdolabında soğuk havlu olur" cümlesi.
- Madde 28: 10 yabancı dilde numune kargosu cümlesi "müşteri öder" → "siz yalnız kargoyu ödersiniz" (kural aynı; yalnız numune). Ürün PDFlerinde eski cümle varsa PDF yenilenirken düzeltilecek.
- Madde 29: teklif listesi yazısında (blog 11) "Logom yoksa" cevabı 11 dilde: logosu olmayana baskısız ürün, kötü dosyaya ekip desteği.
- Madde 30: yabancı dillerde "İhracatta en az sipariş" → "En az sipariş" (9 dil); ES/RU/RO etkinlik yazısında küçük düğün cevabı diğer dillerle aynı.
- Madde 31: Atölye AI/EPS logo dosyasını almıyor. Kullanıcı: yazı değil KOD düzeltilecek; Tasarım Atölyesi oturumuna iletildi. Site yazısı (blog 05, 11) aynı kaldı. YAPILACAK: yeni atölye sürümü gelince pakete konacak.
- Madde 32: atölyede yüklenen logo taleple birlikte gelmiyor; kullanıcı düzeltmeyi onayladı, iş Tasarım Atölyesi + satış paneli oturumlarında. YAPILACAK: saklama bilgisi gelince site gizlilik metni kullanıcıya sorulacak; paket iki yeni sürümü bekliyor.
- Madde 33: atölyede "Fabrikamız Bodrum’da…" → "Bodrum içine teslimat ücretsizdir."; kullanıcı onayladı, Tasarım Atölyesi oturumuna iletildi.
- Madde 34: blog listesi tanıtımları 11 dilde: raf ömrü "2 yıl", aylık ihtiyaç tabloları "yazıda".
- Madde 35: 10 yabancı dilde ana sayfa "Fiyat nasıl alırım?" cevabı Tasarım Atölyesi + "en geç 2 saatte" içeriyor (sayfa + şema).
- Madde 36: "Klişe ücreti her siparişte alınır mı?" cevabı 11 dilde: ücret yalnız ilk logolu siparişte bir kez (ana sayfa TR, ürün sayfaları, blog 06).
- Madde 37: 10 yabancı dilde ürün ve blog sayfalarının alt şeridindeki E-posta düğmesi hazır konu (ürün – fiyat teklifi; blogda genel) ve WhatsApp cümlesiyle açılır.
- Madde 38: blog tablolarında text-align:start; Arapça (sağdan sola) tablolar sağa yaslanır, öbür diller aynı.
- Madde 39: Google başlıkları: IT ısıtıcı "Riscaldatore per salviette BM41…" (scaldasalviette banyo havlupanı sanılıyor), AR mendil "مناديل مبللة معطرة…".
- Madde 40: TR ısıtıcı sayfasında fiyat Tasarım Atölyesi'ne yönlendirilir; IT ürün sayfalarında koku adı "Fiore di Flambeau".
- Madde 41: yabancı ana sayfalarda alt şeritteki E-posta düğmesi de hazır konu ve mesajla açılır (Madde 37 ile aynı).
- Madde 42: ısıtıcı, oshibori ve sıcak-soğuk sayfalarının "İlgili sayfalar" listesine katlı ıslak havlu eklendi (11 dil, 33 sayfa).
- Madde 43: form e-postası konusuna işletme adı (yoksa kişi adı) eklenir: "Web sitesi formu (EN): yeni talep · İşletme". "…: yeni talep" başını satış paneli tanır, değiştirilmez.
- Madde 44: etkinlik yazısı (19) "ne kadar önce sipariş" cevabı, 11 dil: vakti az olan müşteri doğrudan bizimle iletişime geçsin. Kullanıcı kararı: acelesi olana 5 günlük baskısız seçenek YAZILMAZ, doğrudan iletişime yönlendirilir.
- Madde 45: oshibori sayfası teknik tablosunda malzeme satırına "adet başına 15 g" eklendi (11 dil).
- Madde 46: logo dosyası yazısından (05) CMYK cümlesi çıktı; "renk ayarını değiştirmeyin, elinizdeki hâliyle gönderin, baskıya biz hazırlarız" (11 dil).
- Madde 47: logo dosyası yazısı (05), 9 dil: dosya türü ne olursa olsun Atölye'ye yüklenir ya da WhatsApp'tan gönderilir. Yeni atölye sürümüyle birlikte yayınlanmalı.
- Madde 48: Arapça ana sayfada "ürünlerde alkol var mı?" sorusu listenin başında (kalın) ve açılıştaki güven yazısı kalın "Standart ürünlerimiz alkolsüzdür." ile başlar (kullanıcı: "biraz daha vurgulu").
