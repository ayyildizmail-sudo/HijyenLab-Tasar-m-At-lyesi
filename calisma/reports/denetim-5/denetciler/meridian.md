# Meridian Erişim — 5. tur denetimi (18 Aralık 2026)

## Kimiz

- Meridian Erişim, erişilebilirlik denetçisi. Bakış açımız: klavyeyle gezen, ekran okuyucu (ekrandaki yazıyı sesli okuyan program) kullanan, ekranı büyüten, az gören ve telefonda parmakla dokunan ziyaretçi.
- Ölçtüğümüz yerler: önizlemenin yerel kopyası (canlıyla aynı, 11 dil) ve teslim paketi (`calisma/teslim/`, eklenti içindeki sayfalar dahil).
- Araçlar:
  - axe-core 4.10 (otomatik erişilebilirlik testi, WCAG 2.2 AA kuralları): 14 sayfa × telefon 390 px ve masaüstü 1366 px.
  - Playwright ile klavye yürüyüşü (Tab tuşuyla sayfanın sonuna kadar gidip her adımda seçili öğenin görünüp görünmediğini ölçme): TR ana sayfa 390 px (çerez şeridi açık ve kapalı), EN ana sayfa 360 px, TR rulo ve EN rulo ürün sayfaları.
  - Yeniden akış ve dokunma hedefi taraması: 11 sayfa × 320, 360, 390, 768 ve 1366 px.
  - Piksel ölçümüyle renk kontrastı, hareket (video, slayt, sıcak/soğuk kart) zaman ölçümü, "hareketi azalt" ayarıyla karşılaştırma.
- Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/ss/meridian/`
- Ölçüm betikleri ve ham çıktı: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d5/meridian/` (`axe.txt`, `axe-sonuc.json`, `m7.txt`, `tab.js` …)
- Önizlemeye özgü olanlar bulgu sayılmadı: github.io adresleri, önizleme kabuğunun ikinci "İçeriğe atla" bağlantısı, blog sayfalarında önizleme kabuğu yüzünden oluşmayan `main` bölgesi (axe "landmark-one-main" ve "region" uyarıları).

## O gün ne demiştik

**9 Aralık (2. tur, firma raporu) — puan: 8 / 10.** Erişilebilirlikle ilgili önemli bulgular:
- 01 (yüksek): Arapça ana sayfada ölçü ve aralıklar ters görünüyor, "70–80°C" bölünüyor.
- 04 (orta): Kontrast: üst menü "Hemen Ara" 2,42:1; alt şerit WhatsApp 4,31:1; Pantone yılları 3,08:1.
- 07 (orta): "70–80°C" büyük rakamı telefonda iki satıra bölünüyor.
- 14 (düşük): "İçeriğe atla" bağlantısı yok.
- 15 (düşük): Aynı adlı tekrarlanan bağlantılar ("Ürün sayfası →" ×5).
- 16 (düşük): Oshibori sayfasında adı olmayan, klavyeyle seçilen kaydırma alanı.
- 17 (düşük): Blog kartında görselin alt metni başlıkla aynı (ekran okuyucu iki kez okuyor).
- 18 (düşük): Arapça atölyede nokta ve ok yönü hatası.
- 19 (düşük): Yabancı dillerde telefon alanında ülke kodu ipucu yok.
- 21 (düşük): Çerez şeridi açıkken alt bilginin altında ~290 px boşluk.

**12 Aralık (4. tur, Ulaşılabilirlik masası) — karar: ŞARTLI.** Yayın öncesi şart 4 iş, 30 günlük işler:
- 2.1 Telefonda sabit alt şerit klavyeyle seçilen öğeyi örtüyor; şerit gizliyken düğmeleri Tab ile seçiliyor.
- 2.2 Erişilebilir adlar ekrandaki yazıyla uyuşmuyor ("İncele →" adı "Ürün sayfası – …"; hızlı iletişimde numara okunmuyor; gizlilik penceresinin adı "Kapat").
- 2.3 Telefondaki yatay şeritlerin (üretim adımları, Pantone, belgeler) adı ve klavye erişimi yok; Pantone 2026'dan başlıyor.
- 2.4 Telefonda adres hiçbir sayfada görünmüyor.
- 2.5 "Ürünler" menüsü: üst öğe "#" olabiliyor, klavye denemesi talimatta yok.
- 2.6 "Ambalaj / Havlu" etiketleri 3,8–4,0:1.
- 2.7 Çerez şeridi Tab sırasında en sonda.
- 2.8 Odak çizgisi tarayıcıya bırakılmış.
- Küçük notlar: H1'in içinde slayt alt yazısı; durdur düğmesinde hem "basılı" durumu hem değişen ad; yabancı ana sayfalarda yardım satırındaki WhatsApp ve e-posta bağlantılarının üst üste binmesi.

## Bugün ne gördük (eski bulgu tablosu)

| Eski bulgu | Bugünkü durum | Kanıt |
|---|---|---|
| 9.12-01 Arapça ölçü ve aralıklar ters | Düzeldi | `ana-sayfa/ar/` sayfasında 18 adet soldan sağa zorlanmış öğe (`bdi`/`dir="ltr"`); "70–80" `dir=ltr` ve tek satır (390 px). |
| 9.12-04 Kontrast (Hemen Ara, alt şerit WhatsApp, Pantone gri) | Düzeldi | "Hemen Ara" artık kobalt zemin #1638C4 üstünde beyaz: 8,76:1. Alt şerit WhatsApp #108043: 5,01:1. Pantone yılları #5F6B76: 5,45:1. axe 28 ölçümde renk kontrastı hatası: 0. |
| 9.12-07 "70–80°C" telefonda bölünüyor | Düzeldi | 360 ve 390 px'te `white-space:nowrap`, yükseklik 16 px (tek satır). |
| 9.12-14 "İçeriğe atla" yok | Düzeldi | 11 dilde var, ilk Tab'da görünüyor; betik onu sayfanın en başına taşıyor. |
| 9.12-15 Aynı adlı bağlantılar | Düzeldi | Kartlarda ad "İncele: Rulo ıslak havlu", "Details: Folded wet towel", "التفاصيل: منديل مبلل"; ekrandaki kelimeyle başlıyor (sesli komut da çalışır). |
| 9.12-16 Adsız kaydırma alanı (oshibori) | Düzeldi | `sayfa/oshibori/` sayfasında artık klavyeyle seçilen adsız alan yok (tarama sonucu boş). |
| 9.12-17 Blog kartı alt metni başlıkla aynı | Düzeldi | `sayfa/en/blog/` kart görsellerinin alt metni boş (`alt=""`), başlık bir kez okunuyor. |
| 9.12-18 Arapça atölyede nokta ve ok yönü | Kapsam dışı (atölye ekibinin işi) | Ana siteden görünen kısımda "Tam ekranda açın" oku Arapçada ↖ yönüne çevrildi (commit a224eaa). Atölye içi bu raporda ölçülmedi. |
| 9.12-19 Yabancı dillerde telefon ipucu yok | Kısmen | TR formda "+90 5xx xxx xx xx" ipucu var. EN ve AR formda telefon alanı artık "isteğe bağlı" (Phone (optional)), ipucu yok. Alan zorunlu olmadığı için önemi düştü. |
| 9.12-21 Çerez şeridi açıkken altta boşluk | Düzeldi | 360 px EN: sayfa sonunda alt bilgi 657 px'te bitiyor, çerez şeridi tam 657 px'te başlıyor; kaydırma payı şerit kadar (83 px). `tel360-en-sayfa-sonu-cerez.png` |
| 12.12-2.1 Alt şerit odağı örtüyor | Düzeldi | 5 Tab yürüyüşünde 1.200'ü aşkın adımda örtülen ya da ekran dışında kalan seçili öğe: 0. Şerit sayfa başında ve sonunda gizliyken `inert` (seçilemez), ortada görünürken seçilebilir. |
| 12.12-2.2 Adlar ekrandaki yazıyla uyuşmuyor | Düzeldi | "İncele: …" adları (yukarıda). Gizlilik penceresinin adı "KVKK Aydınlatma Metni" / "Privacy notice" / "إشعار الخصوصية". Alt şerit e-posta düğmesinin adı "E-mail: info@hijyenlab.com". Eski hızlı iletişim paneli kaldırılmış. |
| 12.12-2.3 Telefondaki yatay şeritler | Büyük ölçüde düzeldi | Dört şeridin hepsi `tabindex=0` ve adlı ("Üretim adımları, yana kaydırın", "Pantone yılın renkleri, yana kaydırın"…); axe telefonda "scrollable-region" hatası: 0. Pantone artık 2021'den başlıyor ve sıra 2021→2027. Kenar solması gibi görsel ipucu yok (o gün de 30 günlük işti). |
| 12.12-2.4 Telefonda adres yok | Düzeldi | 390 ve 360 px'te alt bilgi iletişim sütunu görünür (225–243 px), numara, e-posta ve "Esentepe Mah. Talatpaşa Cad. No:5/6, 34394 Şişli" adresi okunuyor. Adres haritaya bağlı değil (ileride). `tel390-altbilgi.png` |
| 12.12-2.5 Ürünler menüsü "#" | Düzeldi | `teslim/MENU_LISTESI.txt` satır 10: "bağlantı: /#urunler — "#" YAZMAYIN; telefonda ve klavyeyle alt menü açılmalı". `YAYIN_GUNU_TEST_LISTESI.txt` satır 12'de klavye denemesi var. |
| 12.12-2.6 "Ambalaj / Havlu" kontrastı | Düzeldi | `kaynak/stil/parca/091-erisim.css`: `.hl-cevre-oge small{color:#fff}`; axe kontrast hatası 0. |
| 12.12-2.7 Çerez şeridi Tab sırasında en sonda | Duruyor | Kaynakta şerit "İçeriğe atla"nın hemen arkasına konmuş (commit 0a2469b), ama sayfa açılınca `body`'nin sonuna taşınıyor (ölçüm: önceki kardeşi "Yukarı çık" düğmesi). EN ana sayfada şerite telefonda 68., masaüstünde 98. Tab'da ulaşılıyor (12.12'de 55. ve 70.). Bu sırada şerit ekranın altını kapatıyor: telefonda 83 px, masaüstünde 61 px. `cerez-en-390.png` |
| 12.12-2.8 Ortak odak çizgisi yok | Düzeldi | `091-erisim.css`: `:focus-visible{outline:3px solid #1736c4; box-shadow:0 0 0 2px #fff}`. Tab yürüyüşlerinde çizgisi görünmeyen seçili öğe: 0. |
| 12.12 not: H1'de slayt alt yazısı | Duruyor | TR H1 okunuşu: "Logolu ıslak havlu, ıslak mendil ve oshibori üreticisi Logolu rulo ıslak havlu" (EN ve AR'de de aynı yapı). |
| 12.12 not: Durdur düğmesinde çift durum | Duruyor | Tıklanınca ad "Slaytı durdur" → "Slaytı başlat" değişiyor ve aynı anda `aria-pressed` false → true oluyor. Ekran okuyucu "Slaytı başlat, basılı" diyor. |
| 12.12 not: Yardım satırında WhatsApp ve e-posta üst üste | Duruyor | axe telefonda EN, DE, RU ana sayfada `target-size`: `.hl-yardim > a` "kısmen örtülü, en küçük alan 236,9 × 18 px". |

## Yeni bulgular

**Y1 — Atölye kutusundaki kapak videosu durmadan dönüyor, durdurma düğmesi yok (önem: yüksek)**
- Nerede: Ana sayfa, 11 dil, "Ambalajınızı tasarlayın" bölümündeki atölye kapağı (17.12'de eklendi). `ana-sayfa/` 390 px.
- Ölçüm: Video 26 saniye; 5'er saniyelik ölçüm: 4,9 → 9,9 → 14,9 → 19,9 → 25,0 → 3,9 → 8,9 → 13,9 sn. Yani sona gelince baştan başlıyor ve sayfa açık kaldıkça sürüyor. Video, büyük "Tasarım Atölyesi'ni başlatın" düğmesinin içinde; ayrı bir durdurma düğmesi yok. `tel390-atolye-kutusu.png`
- Neden önemli: WCAG 2.2.2 (A düzeyi, en temel düzey): 5 saniyeden uzun süren, kendiliğinden başlayan hareket için durdurma yolu olmalı. Dikkat dağınıklığı yaşayan ziyaretçi ve ekranı büyüten ziyaretçi için hareket, hemen altındaki okuma alanını zorlaştırır. İyi tarafı: "hareketi azalt" ayarı açıkken video hiç gösterilmiyor (ölçüm: boyut 0 × 0, çalışan animasyon 0).
- Öneri: Slayttaki gibi küçük bir "Durdur" düğmesi ekleyin ya da videoyu 2–3 turdan sonra son karede durdurun. Slayt ve logo şeridinde zaten kullanılan düğme yapısı yeniden kullanılabilir.

**Y2 — Masaüstü ve tablette alt bilgideki "Diller" sütununda bağlantılar çok sık (önem: orta)**
- Nerede: Ana sayfa alt bilgisi, 11 dil, 768 ve 1366 px (18.12'de eklenen sütun). `mas-altbilgi-diller.png`
- Ölçüm: Her dil adı 19 px yüksekliğinde, satırlar arası 2 px (ör. üst kenarlar 8455 → 8476 px). axe masaüstünde 5 ana sayfada 10–11 `target-size` hatası veriyor: "45,1 × 19 px, en az 24 × 24 px olmalı".
- Neden önemli: WCAG 2.5.8 (AA): dokunma/tıklama hedefi en az 24 px olmalı ya da çevresinde o kadar boşluk bulunmalı. Tablette parmakla "Deutsch" yerine "Español"a dokunmak kolay. Diğer alt bilgi sütunlarında (Menü) bu hata yok, çünkü aralık yeterli.
- Öneri: Diller sütunundaki bağlantılara `padding:3px 0` ya da satır aralığı ekleyerek yüksekliği 24 px'e çıkarın (Menü sütunuyla aynı aralık).

**Y3 — Çerez şeridinin yeri sayfa açılınca değişiyor (önem: düşük; 2.7'nin nedeni)**
- Nerede: 11 ana sayfa. Kaynak `kaynak/sayfalar/hijyenlab-ana-sayfa-en.html`: çerez şeridi 919. baytta, "İçeriğe atla"nın hemen arkasında. Açılmış sayfada ise `body`'nin son öğesi.
- Neden önemli: 15.12'deki düzeltme kâğıt üstünde yapılmış ama tarayıcıda etkisiz kalıyor; ekip düzeldi sanıyor olabilir.
- Öneri: Şeridi taşıyan betiği bulun; taşıma `body`'nin başına (atla bağlantısının hemen arkasına) yapılsın. Deneme sitesinde ilk 3 Tab'da çerez düğmelerine ulaşıldığını kontrol edin.

**Y4 — Sıcak/soğuk kart kendiliğinden değişiyor (önem: düşük, bilgi notu)**
- Nerede: Ana sayfa sıcak/soğuk kartı (17.12).
- Ölçüm: Kart yaklaşık her 6–9 saniyede "Sıcak" ↔ "Soğuk" arasında geçiyor. Ziyaretçi bir düğmeye bastığında geçiş duruyor (5 ölçümde de seçilen durumda kaldı). "Hareketi azalt" açıkken hiç geçmiyor. Değişim ekran okuyucuya duyurulmuyor (canlı bölge yok), bu doğru bir tercih.
- Değerlendirme: Kullanıcı seçimiyle duruyor, bu yüzden 2.2.2 açısından kabul edilebilir. Yalnız klavyeyle odak karta gelince de geçişin durması daha iyi olur (ileride).

## Güçlü yönler

- **Otomatik testte neredeyse temiz:** 28 ölçümde (14 sayfa × 2 ekran) renk kontrastı, eksik ad, eksik alt metin, ARIA hatası: 0. Kalan uyarılar yalnız önizleme kabuğu ve Y2'deki diller sütunu.
- **Klavye ve odak örnek düzeyde:** Ortak, çift halkalı odak çizgisi her öğede görünüyor; 1.200'ü aşkın Tab adımında örtülen ya da ekran dışında kalan seçili öğe yok. Alt şerit gizliyken seçilemiyor (`inert`).
- **Yeni ana renkler erişilebilir:** Petrol "Logonuzla fiyat alın" düğmesi beyaz yazıyla 4,89:1; kobalt "Hemen Ara" 8,76:1; telefon kartı lacivert yazı 13,23:1; WhatsApp kartı piksel ölçümünde 5,0–6,2:1; alt şerit WhatsApp 5,01:1.
- **Dokunma hedefleri telefonda iyi:** Alt şerit düğmeleri 50 px, ilk ekran kartları 72 px, ana düğmeler 44 px. 320–390 px'te 24 px altında kalan tek öğe "Nasıl sunulur →" gibi metin bağlantıları ve aralıkları yeterli (axe hatası yok).
- **Yeniden akış sorunsuz:** 11 sayfa × 5 genişlikte (320–1366 px) yatay taşma: 0.
- **Hareket ayarına saygı:** "Hareketi azalt" açıkken çalışan animasyon 0, atölye videosu gizli, sıcak/soğuk kart sabit. Slayt ve logo şeridinde durdurma düğmeleri var.
- **Çok dil doğru:** Erişilebilir adlar, pencere adları ve şerit adları 11 dilde kendi dilinde; Arapça sayılar soldan sağa zorlanmış.
- **Telefonda güven bilgisi artık görünür:** Numara, e-posta ve açık adres alt bilgide okunuyor.

## Puan: o gün → bugün

- **9 Aralık: 8,0 / 10 → bugün: 8,8 / 10** (+0,8)
- Neden arttı:
  - 9.12'deki 10 erişilebilirlik bulgusunun 8'i düzeldi, 1'i kısmen, 1'i atölye ekibinin işi.
  - 12.12'de "yayın öncesi şart" denen 4 işin 4'ü de yapılmış (alt şerit odağı, adlar, şeritler, menü talimatı). 30 günlük işlerin çoğu da bitmiş (adres, kontrast, ortak odak çizgisi).
  - Bugün yeni renklerin hepsi kontrast sınırını geçiyor.
- Neden 9 değil:
  - Yeni eklenen atölye kapak videosu A düzeyinde bir kuralı (2.2.2) bozuyor (Y1).
  - Yeni "Diller" sütunu dokunma hedefi kuralını bozuyor (Y2).
  - Çerez şeridi hâlâ Tab sırasının sonunda (2.7 / Y3).
  - H1'deki slayt alt yazısı ve durdur düğmesindeki çift durum gibi küçük notlar duruyor.
- Y1 ve Y2 birer küçük işle düzelirse puanımız 9,3'e çıkar.

## Tek cümlelik görüş

Site, 12 Aralık'taki "şartlı" durumdan çıkıp erişilebilirlik açısından yayına hazır hale geldi; yalnız son günlerde eklenen atölye kapak videosuna bir durdurma düğmesi, alt bilgideki dil bağlantılarına biraz aralık verilmeli ve çerez şeridi Tab sırasında öne alınmalı.
