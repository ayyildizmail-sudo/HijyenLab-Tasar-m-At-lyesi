# Boğaziçi Büyüme · 6. tur denetim (21 Aralık 2026)

Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d6/ss/bogazici/` (raporda yalnız dosya adı yazılı). Ölçümler Playwright ile, önizlemenin yerel kopyasında, çerez paneli kapatılarak yapıldı. "px" = ekran noktası; "ekran" = o cihazda bir ekran boyu (390×844 telefonda 844 px, 1280×800 masaüstünde 800 px).

## Kimiz
- İstanbul merkezli web ajansı. Uzmanlığımız: Türkiye pazarında dönüşüm (ziyaretçiyi talebe çevirme), WhatsApp ile satış ve yerel arama (Google'da "İstanbul", "toptan" gibi yerel aramalarda görünme).
- Bu turda baktıklarımız: TR ve EN ana sayfa (360, 390, 768, 1280, 1366, 1920 px), TR ürün sayfaları (rulo, katlı, mendil, oshibori, sıcak-soğuk, ısıtıcı), EN/DE ısıtıcı ve EN rulo, AR oshibori, TR blog örnekleri, teslim paketindeki `hijyenlab-baslik-kodu.html` ve `WEBMASTER_TALIMATI.txt`.

## 18 Aralık'ta ne demiştik
- Puanımız **8,9 / 10** idi (9 Aralık'taki 8,2'den yukarı).
- O günkü en önemli bulgularımız:
  - **Y1 (yüksek):** Telefonda ürün sayfalarının ilk ekranında WhatsApp ve telefon yok; alt şerit 800–900 px kaydırınca çıkıyor.
  - **Y2 (orta):** Tablet/masaüstünde WhatsApp lacivert "Hızlı iletişim" baloncuğunun arkasında (iki dokunuş).
  - **Y3 (orta):** Isıtıcı sayfasının WhatsApp mesajı 11 dilde ürünü söylemiyor.
  - **Y4 (düşük):** TR ürün ve blog sayfalarında "İstanbul" ve "toptan" 0 kez.
  - **Y5 (düşük):** RU/BG/EL oshibori başlıkları 60 karakteri aşıyor.
  - Eski tablodan açık kalanlar: tablette ürün ilk ekranında düğme yok (08), LinkedIn yok (12), adres Haritalar'a bağlı değil / İşletme Profili yok (13), görsellerde srcset az (14), Arapçada Oshibori iki yazım (21).
- Tek cümlemiz: "Ana sayfa ve blog WhatsApp'la satışta rakiplerin önünde; son adım ürün sayfalarında WhatsApp ve telefonu ilk ekrandan göstermek."

## Bugün ne gördük (önce → sonra)

| # | 18 Aralık bulgusu | Bugün | Kanıt | Kısa yorum |
|---|---|---|---|---|
| Y1 | Telefonda ürün sayfası ilk ekranında WhatsApp/telefon yok | **Düzeldi** | `sayfa/rulo-islak-havlu/` 390×844: yeşil "WhatsApp" + "Arayın" şeridi açılışta 784. pikselde, ilk ekranda (`rulo390.png`). `sayfa/oshibori/` 360×740: aynı şerit 680. pikselde. `sayfa/en/roll-wet-towels/` 390: WhatsApp + E-mail 784. pikselde (yabancı dil kararına uygun). | En büyük açığımız kapandı. Google'dan doğrudan ürün sayfasına inen Türk ziyaretçi artık tek dokunuşla WhatsApp'a geçiyor. |
| Y2 | Tablet/masaüstünde WhatsApp baloncuk arkasında | **Kapsam dışı (kullanıcı kararı)** | Ortak rapor bölüm 6: tek yüzen düğme Denetim 4'te onaylı tasarım. Bugün de 768 ve 1280 px'te sağ altta "Hızlı iletişim" baloncuğu (`osh768.png`). | Tartışmaya açmıyoruz. |
| Y3 | Isıtıcı WhatsApp mesajı ürünsüz | **Düzeldi** | TR: "Merhaba, ıslak havlu ısıtıcısı BM41 (RTD-23A) için bilgi almak istiyorum."; EN: "…about the BM41 (RTD-23A) hot towel warmer."; DE: "…zum Heißtuchwärmer BM41 (RTD-23A)." | 6 ürün sayfasının 6'sında da mesaj artık ürünlü. |
| Y4 | TR ürün sayfalarında "İstanbul"/"toptan" yok | **Kısmen** | 6 TR ürün sayfasının görünen metninde "İstanbul" 0, "toptan" 0 (ölçüm). Yeni "Paketleme ve nakliye" satırı eklendi: "Türkiye'nin her yerine anlaşmalı kargo firmalarıyla, uygun fiyatlı gönderim" (`sayfa/rulo-islak-havlu/`). | Türkiye geneli teslim söylendi, yerel arama kelimeleri hâlâ yok. Düşük önem. |
| Y5 | RU/BG/EL oshibori başlıkları >60 karakter | **Duruyor** | `ru/blog/chto-takoe-oshibori/` 67, `el/blog/ti-einai-to-oshibori/` 67, `bg/oshibori/` 65, `ru/oshibori/` 64 karakter (sekme başlığı ölçümü). Madde 24'te başlıklar bilerek değiştirilmedi, Search Console notu eklendi. | Düşük; yayından sonra Search Console verisiyle bakılabilir. |
| 08 | Tablette ürün sayfası ilk ekranında düğme yok | **Duruyor** | `sayfa/oshibori/` 768×1024: fotoğraf 88–776 px, H1 885 px; ilk ekranda tek eylem sağ alttaki "Hızlı iletişim" baloncuğu (944 px). "Logonuzla fiyat alın" ilk ekranda yok (`osh768.png`). | Telefondaki çözüm (şerit) 761 px üstüne uygulanmamış. |
| 12 | LinkedIn yok | **Duruyor (planlı)** | Başlık kodu `sameAs`: yalnız instagram.com/hijyenlab ve x.com/hijyenlab. Talimat satır 308: "LinkedIn … açılınca adreslerini iletin". | Yayın sonrası ilk ay işi; bulgu saymıyoruz. |
| 13 | Adres Haritalar'a bağlı değil, İşletme Profili yok | **Duruyor (planlı)** | Ürün sayfalarında `maps` bağlantısı 0. KARARLAR.md: İşletme Profili yayın sonrası ilk ay (35). | Türkiye'de yerel aramanın en güçlü kaldıracı; yayından sonraki ilk iş olarak kalmalı. |
| 14 | Görsellerde srcset az | **Kısmen → büyük ölçüde düzeldi** | TR ana sayfa HTML'inde 65 görselin 23'ünde `srcset` (18 Aralık: 52'nin 9'u); madde 20 ölçümü: 390 px'te görsel yükü 1364 → 1203 KB. | İyi yönde. |
| 21 | Arapçada Oshibori iki yazım | **Kısmen** | AR ana sayfa tek biçim (madde 9). AR oshibori ürün sayfası: başlık "مناشف Oshibori بشعاركم", H1 "أوشيبوري (Oshibori)"; görünen metinde Latin "Oshibori" 18, Arapça "أوشيبوري" 5 kez. | Ana sayfa temiz, ürün sayfası karışık; madde 9 bilerek ana sayfayla sınırlıydı. |
| 24 | WhatsApp olayında ayrı ürün parametresi yok | **Duruyor (önemsiz)** | Değişiklik yok; mesaj ürünlü ve sayfa adresi Analytics'te ayrışıyor. | Ölçüm için yeterli. |

**Önce/sonra özeti:** 18 Aralık'ta puanımızı tutan iki şey ürün sayfası ilk ekranı ve ısıtıcı mesajıydı; ikisi de kapandı. Buna karşılık 20 Aralık'ta eklenen 13 büyük müşteri paneli, masaüstü ve tablette ana sayfayı iki katından fazla uzattı (aşağıda yeni bulgu 1 ve akış bölümü).

## Yeni bulgular

1. **Masaüstü ve tablette 13 müşteri paneli ana sayfayı iki katına çıkardı; ürünlere 15 ekran kaydırarak ulaşılıyor** · önem: **yüksek**
   - Sayfa: `ana-sayfa/` ve `ana-sayfa/en/` (1280, 1366, 1920, 768 px).
   - Kanıt: Her panel ekran yüksekliğinde (`113-musteri-panelleri.css` satır 3: `height:calc(100svh - var(--hh))`); telefon dışında (761 px ve üstü) 13 panel alt alta diziliyor. 1280×800'de 13 × 800 = **10.400 px**; "Referanslarımız" bölümü toplam **11.256 px** (sayfanın %58'i).
   - Ana sayfa yüksekliği: 1366 px'te 18 Aralık **8.951 px → bugün 18.929 px**; 768 px tablette **10.902 → 24.372 px**. Telefonda (390) 7.735 → 8.333 px (panel telefonda yana kayıyor, sorun yok).
   - Ürünlerimiz başlangıcı: 1280×800 → **11.975 px (15,0 ekran)**; 1366×768 → 11.559 px (15,1 ekran); 1920×1080 → 15.757 px (14,6 ekran); 768×1024 → 15.174 px (14,8 ekran). EN aynı (1280: 11.848 px).
   - Bu 11.000 px boyunca sayfa içinde WhatsApp/fiyat düğmesi yok: masaüstünde ilk ekrandaki WhatsApp 406. pikselde, sonraki 14.646. pikselde (atölye kutusu). Üst menü masaüstünde sabit değil; yalnız sağ alttaki baloncuk kalıyor (`tr1280-1-y901.png`, `tr1280-4-y3381.png`).
   - Neden önemli: Türkiye'de kurumsal satın almacı (otel satın alma, kurum idari işler) teklifi çoğunlukla masaüstünden ister. 15 ekran boyunca yalnız marka paketi görmek "ne üretiyorsunuz, nasıl sipariş veririm" sorusunu geciktiriyor; ayrıca sayfanın SSS ve iletişime kadar kaydırılma oranı düşer.
   - Öneri: Masaüstü ve tablette de telefondaki gibi **tek panellik yana kayan gösterim** (13 panel tek kutuda, noktalarla), yüksekliği ~560–640 px. Logolar, görseller, renkler aynen kalır; yalnız dizilim değişir. Ölçüme göre Ürünlerimiz ~2.000 px'e (2,5 ekran) çıkar.

2. **Aynı markalar art arda iki-üç kez gösteriliyor (açılış → panel → logo sıraları)** · önem: **orta**
   - Kanıt: Açılıştaki 16 kayan paketten 9'u (Marriott, Sheraton, Swissôtel, Rixos, Akbank, BOTAŞ, İBB, Garson Şükrü, 7 Mehmet) 13 panelin içinde de var. Telefonda açılışın ilk karesi Sheraton + **Marriott**, hemen altındaki panel 01 yine **Marriott** (`tr390-0-y0.png`, `tr390-1-y923.png`). Swissôtel üç yerde (açılış, panel 03, logo sırası); Petrol Ofisi, Uluova panel + logo sırasında; Vestel, TÜBİTAK, İletişim Başkanlığı açılış + logo sırasında (`tr1280-2-y11209.png`). Görünen metinde "referans" 15 kez, panellerde "REFERANSLARIMIZDAN" 13 kez.
   - Öneri: Logo değiştirmeden **sırayı** değiştirin: açılış ile müşteri paneli arasına Ürünlerimiz girsin (aşağıdaki akış önerisi), böylece aynı paket iki ekran üst üste görünmez. Panelin ilk karesi açılışın ilk karesiyle aynı marka olmasın (ör. panel Hilton ile başlasın; Hilton açılışta yok).

3. **Tablette (761–1023 px) ürün sayfası ilk ekranında hiçbir düğme yok** · önem: **orta** (eski 08'in devamı)
   - Kanıt: yukarıdaki tablo, satır 08 (`osh768.png`).
   - Öneri: Telefondaki alt şerit (WhatsApp + Arayın) 1023 px'e kadar kullanılsın ya da ilk ekran fotoğrafı tablette kısaltılsın. Baloncuk kararına dokunmaz; yalnız eşik değişir.

4. **Ana sayfa ilk ekranındaki WhatsApp mesajı genel** · önem: **düşük**
   - Kanıt: `ana-sayfa/` ilk ekran ve alt şerit: "Merhaba, bilgi almak istiyorum." (ürün, blog, atölye ve tekrar sipariş mesajları bağlama özel).
   - Öneri: "Merhaba, logolu ıslak havlu için bilgi almak istiyorum." gibi ürün ailesini söyleyen tek cümle; satış ekibi ilk mesajda konuyu bilir. (Reklam kodu eki zaten çalışıyor.)

## Ana sayfa akışı ve tekrarlar (kullanıcının sorusu)

Ölçüm tablosu (Ürünlerimiz ve İletişim bölümünün sayfadaki başlangıcı):

| Görünüm | Sayfa boyu | Referans bölümü | Ürünlerimiz | İletişim |
|---|---|---|---|---|
| TR 390×844 telefon | 8.333 px (9,9 ekran) | 947 px | 1.805 px (**2,1 ekran**) | 6.768 px (8,0 ekran) |
| TR 360×740 telefon | 8.392 px (11,3 ekran) | 891 px | 1.698 px (2,3 ekran) | 6.809 px (9,2 ekran) |
| EN 390×844 telefon | 8.334 px | 943 px | 1.790 px (2,1 ekran) | 6.908 px (8,2 ekran) |
| TR 768×1024 tablet | 24.372 px (23,8 ekran) | ~13.900 px | 15.174 px (**14,8 ekran**) | 22.345 px (21,8 ekran) |
| TR 1280×800 masaüstü | 19.345 px (24,2 ekran) | 11.256 px | 11.975 px (**15,0 ekran**) | 17.993 px (22,5 ekran) |
| EN 1280×800 masaüstü | 19.362 px | 11.129 px | 11.848 px (14,8 ekran) | 17.969 px (22,5 ekran) |
| TR 1920×1080 masaüstü | 23.127 px | – | 15.757 px (14,6 ekran) | 21.775 px (20,2 ekran) |

**(a) Abartı ve üst üste gelme**
- **Telefonda: hayır, abartılı değil.** Açılış (793 px) + referanslar (947 px; tek panel kutusu 560 px, yana kayıyor, 2 logo sırası) toplam ~2 ekran. İletişim için de sorun yok: WhatsApp/Arayın şeridi 868. pikselden itibaren hep ekranda.
- **Masaüstü ve tablette: evet, abartılı.** Açılışta 4 grup × 4 paket = 16 kayan logolu paket, hemen ardından her biri bir ekran boyunda 13 panel (10.400 px), ardından 4 sıra logolu paket. Üç bölüm de aynı tek mesajı veriyor: "Büyük markalar için logolu paket yapıyoruz". 13. panelin sonunda ziyaretçi 14 ekrandır yalnız paket görmüş oluyor.
- **Aynı şeyi tekrar ediyor mu:** evet. 13 panel markasının 9'u açılışta da var; telefonda Marriott açılışta ve hemen alttaki ilk panelde art arda (`tr390-0-y0.png` → `tr390-1-y923.png`).

**(b) Ürünlere ve iletişime kadar kaydırma**
- Telefon: Ürünler 2,1 ekran (iyi; Türkiye'deki rakip B2B sitelerde tipik 2–4 ekran). İletişim bölümü 8 ekran ama WhatsApp/telefon şeridi sürekli görünür olduğu için iletişime ulaşma sorunu yok.
- Masaüstü: Ürünler **15 ekran**, iletişim 22,5 ekran; arada sayfa içi WhatsApp/fiyat düğmesi yok (406 → 14.646 px arası boş).
- Tablet: Ürünler **14,8 ekran**.

**(c) Sıra önerisi**
- Kısa yanıt: **Telefonda bölüm sırası neredeyse böyle kalabilir; masaüstü/tablette panellerin dizilimi mutlaka değişmeli.** Bölüm sayısını artırmayın: süreç bölümü zaten var ("Tasarımdan pakete, hepsi bizde": onay → kalıp → baskı → yola çıkış), yeni "güven/süreç" bölümü eklemek sayfayı yalnız uzatır.
- Önerdiğimiz sıra (11 dilde aynı):
  1. Açılış (değişmez; WhatsApp/telefon ve "Logonuzla fiyat alın" burada)
  2. **Ürünlerimiz** (yukarı alınır; ziyaretçi "ne satıyorlar"ı ikinci ekranda görür)
  3. **Referanslarımız** (13 panel **tek kutuda yana kayan**, her cihazda ~560–640 px; altında logo sıraları) + bölüm sonunda tek satır "Sizin logonuzla da yapalım: WhatsApp'tan yazın / Logonuzla fiyat alın"
  4. Ücretsiz numune (referansın hemen ardından "aynı ürünü siz de deneyin" köprüsü; başlığı zaten "Önde gelen otellerin tercih ettiği…")
  5. Tasarım Atölyesi kutusu
  6. Baskı (süreç) → 7. Sertifikalar → 8. Yılın renkleri → 9. SSS → 10. İletişim
- Gerekçe ve beklenen ölçüm: Ürünler açılışın hemen altında (telefonda ~800 px, masaüstünde ~720 px = ilk ekranın hemen altı). Panel tek kutuya inerse masaüstü sayfa ~19.300 → ~9.500 px, tablette ~24.400 → ~11.500 px olur (18 Aralık seviyesine yakın). Açılıştaki paketlerle panel arasına Ürünlerimiz girdiği için aynı marka iki ekran üst üste gelmez. Referans → numune sırası, Türkiye'de WhatsApp satışında en iyi dönen "kanıt → bedava deneme" ikilisini yan yana koyar.
- Bu yalnız sıra ve dizilim değişikliği; logolar, görseller, yazı tipleri, renkler aynen kalır.
- Panellerin masaüstünde tek kutuya inmesi istenmezse en az çözüm: masaüstü/tablette 13 panel yerine ilk 4–5 panel tam boy, kalanı logo sıralarında kalsın (sayfa ~6.400 px kısalır).

**(d) Başka tekrarlar**
- **Mesaj tekrarı:** "Otel" görünen metinde 9 kez; "referans" 15 kez (13'ü panel etiketi "REFERANSLARIMIZDAN"). Panellerde etiketi tek seferlik bölüm başlığına bırakmak yeterli olur (düşük).
- **Düğme tekrarı:** "Ücretsiz numune isteyin" açılışta ve numune bölümünde (bilinçli, sorun değil). Ürün kartlarında 5 × "İncele →" ve 5 × "Fiyat al →" (normal). Alt bilgide WhatsApp iki ayrı bağlantı (8.080 ve 8.196 px: iletişim sütunu + sosyal simge) aynı genel mesajla; zararsız.
- **İletişim bloğu tekrarı:** WhatsApp + telefon + e-posta üçlüsü telefonda 4 yerde (açılış, alt şerit, İletişim kartları, alt bilgi). Şerit hep görünür olduğu için İletişim bölümündeki kartlar fazlalık gibi dursa da sayfanın sonunda "nereye yazayım" sorusunu kapattığından **kalmalı**.
- **Görsel tekrarı:** ürün kartlarında `sicak-havlu-buhar-2` görseli 2 kez (küçük). Asıl görsel tekrarı yukarıdaki marka tekrarı.

## Güçlü yönler
- **Ürün sayfaları artık telefonda ilk ekrandan WhatsApp + telefon gösteriyor** (66 sayfa); TR'de "Arayın + WhatsApp", yabancı dillerde "WhatsApp + E-mail": kullanıcı kararıyla birebir.
- **WhatsApp mesajları bağlama göre:** 6 ürünün 6'sı ürün adlı (ısıtıcı BM41 dahil, 11 dil), blog konusu, atölye logo gönderimi ("logomu gönderiyorum…"), tekrar sipariş ("aynı tasarımla tekrar…") ayrı mesajlı.
- **Ana sayfa ilk ekranı Türkiye için örnek:** 390 px'te yeşil WhatsApp ve telefon kartı 547. pikselde, altında petrol "Logonuzla fiyat alın" ve numune (`tr390-0-y0.png`).
- **Telefonda referans bölümü dengeli:** 13 panel tek kutuda yana kayıyor, "Kaymayı durdur" düğmesi var; panel bloğu 560 px.
- **Ürün sayfalarına nakliye satırı:** "Koli 20×40×60 cm, yaklaşık 10 kg · Türkiye'nin her yerine anlaşmalı kargo…" Türk alıcının WhatsApp'ta en sık sorduğu ikinci soruyu sayfada yanıtlıyor.
- **Numune ölçümü düzeldi:** numune tıklamaları artık `hl_numune` olarak sayılıyor; WhatsApp + numune + form ölçümü tam.

## Puan: 18 Aralık → bugün
- **8,9 → 9,0 / 10**
- Neden yükseldi (+0,4): 18 Aralık'ta puanı 9'un altında tutan ana neden (telefonda ürün sayfası ilk ekranında WhatsApp/telefon yok) tamamen kapandı; ısıtıcı mesajı 11 dilde ürünlü oldu; ES/IT yerel arama ifadeleri, nakliye satırı ve numune ölçümü eklendi.
- Neden daha fazla yükselmedi (−0,3): Masaüstü ve tablette 13 tam ekran panel ana sayfayı 8.951 → 18.929 px'e (1366 px) uzattı, ürünler 15. ekrana itildi ve aynı markalar açılış–panel–logo sırasında art arda tekrarlandı. Tablette ürün sayfası ilk ekranı hâlâ düğmesiz; TR ürün sayfalarında yerel arama kelimeleri yok; İşletme Profili ve harita yayından sonraya planlı.
- Paneller masaüstü/tablette tek kutuya iner ve Ürünlerimiz açılışın altına alınırsa puanımız **9,3** olur.

## Tek cümlelik görüş
Telefonda site artık Türkiye'de WhatsApp'la satış için hazır; masaüstü ve tablette ise 13 tam ekran müşteri paneli ürünleri 15. ekrana itiyor, panelleri telefondaki gibi tek kutuya alıp Ürünlerimiz'i açılışın hemen altına koymak akışı düzeltir.
