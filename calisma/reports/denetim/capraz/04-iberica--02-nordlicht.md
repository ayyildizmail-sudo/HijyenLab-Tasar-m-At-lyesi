# Çapraz denetim: Ibérica Web, Nordlicht Studio raporunu inceledi

İncelenen rapor: `calisma/reports/denetim/02-nordlicht/firma-raporu.md` (25 bulgu)
İnceleyen: Ibérica Web kıdemli denetim ekibi
Yöntem: Bulguların hepsini önizleme kopyasında ve teslim dosyalarında tek tek kontrol ettik. Telefon (390 px) ve masaüstü (1280 px) ekran görüntülerini kendimiz aldık.
Ekran görüntülerimiz: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/04-iberica/capraz-02/`

## Kısa özet

- Nordlicht'in raporu genel olarak dikkatli ve kanıtları doğru. Gördüğümüz her şeyi biz de sitede bulduk.
- 25 bulgunun **16'sına katılıyoruz**, **9'una kısmen katılıyoruz**. Hiçbirine tamamen karşı değiliz.
- Bazı bulguların önemi fazla yüksek verilmiş. Örneğin önizleme sayfaları Google'a kapalı (`noindex`), yani önizlemedeki aynı başlıklar arama sonucunu etkilemez.
- Bazı bulgular ise sandıklarından daha geniş:
  - "İstediğiniz kadar saklayın" çelişkisi 5 dilde değil, Türkçe dahil 9 dilde var.
  - "70–80 °C" yazısı telefonda 11 dilin hepsinde ikiye bölünüyor; Rusçada üç satıra düşüyor.
  - Numune rozetinde kelime bölünmesi Rusçada telefonda da var.

## Bulgu bulgu kararlarımız

| No | Konu | Karar | Bizim önerdiğimiz önem |
|---|---|---|---|
| 01 | Ürün/blog sayfalarının başlığı aynı | Kısmen | Orta |
| 02 | "İstediğiniz kadar saklayın" ile "2 yıl" çelişkisi | Katılıyoruz (daha geniş) | Orta |
| 03 | Numune rozetinde "KOSTENLOS / E" | Katılıyoruz (Rusçada da var) | Orta |
| 04 | Sayı ve birim ayrı satırda | Katılıyoruz (11 dilde) | Orta |
| 05 | Atölyede yükleme butonu ilk ekranda yok | Katılıyoruz | Orta |
| 06 | Atölyenin görünümü ana siteden farklı | Katılıyoruz | Orta |
| 07 | Almanca paylaşım görseli yok | Kısmen | Düşük |
| 08 | Ürün/blog sayfalarında paylaşım görseli adımı yok | Katılıyoruz | Orta |
| 09 | LinkedIn hesabı yok | Kısmen | Düşük |
| 10 | Product verisinde fiyat (offers) yok | Katılıyoruz | Orta |
| 11 | Ana sayfa ile ürün sayfası aynı kelimede yarışıyor | Kısmen | Düşük |
| 12 | Bloglar "sayfa" olarak kuruluyor | Kısmen | Düşük |
| 13 | Telefon alanında ülke kodu örneği yok | Kısmen | Düşük |
| 14 | WhatsApp'ı olmayana e-posta seçeneği | Kısmen | Düşük |
| 15 | Almanca sayfada Almanya teslim bilgisi yok | Kısmen | Düşük |
| 16 | Yaklaşık fiyat göstergesi yok | Kısmen | Düşük |
| 17 | Kullanılmış havlunun geri dönüşümü iddiası | Katılıyoruz | Orta |
| 18 | Handtuchwärmer / Tuchwärmer | Katılıyoruz | Düşük |
| 19 | Açılış cümlesi çok genel | Katılıyoruz | Düşük |
| 20 | Ana sayfa yüklenme süresi, Google Fonts | Kısmen | Düşük |
| 21 | Büyük görseller, gömülü CSS | Katılıyoruz | Düşük |
| 22 | Atölyede 1,3 MB'lık PNG | Katılıyoruz | Düşük |
| 23 | Pantone yıl etiketlerinin kontrastı | Katılıyoruz | Düşük |
| 24 | Küçük dokunma alanları | Katılıyoruz | Düşük |
| 25 | Blog sayfalarında `<main>` yok | Katılıyoruz | Düşük |

### 01 · Aynı sayfa başlıkları — Kısmen, orta
Doğru: `sayfa/de/` altındaki 6 ürün ve 22 blog sayfasının 28'inde de başlık `Erfrischungstücher mit Logo – Hersteller | HijyenLab`. Teslimdeki ürün ve blog HTML dosyalarında hiç başlık yok. Doğru başlıklar yalnız `seo-basliklar-ve-adresler.txt` dosyalarında duruyor.
Ama: Önizleme sayfaları `<meta name="robots" content="noindex,nofollow">` ile Google'a kapalı. Gerçek sitede başlığı Yoast verecek. Kurulum talimatında (ELLE_KURULUM_TALIMATI.txt 2.1–2.2) bu adım yazılı. Yani şu an bir SEO hatası yok. Sorun, 11 dilde yaklaşık 300 başlık ve açıklamanın elle girilecek olması ve bir kısmının unutulabilmesi. Bu yüzden "yüksek" değil "orta" diyoruz. Öneri: kurulumdan sonra her dilin sayfa başlıklarını bir tarama aracıyla toplu kontrol edin.

### 02 · "İstediğiniz kadar saklayın" çelişkisi — Katılıyoruz, orta
Doğru, aynı bölümde iki cümle birbiriyle çelişiyor. Üstelik Nordlicht'in saydığından daha fazla dilde var:
- TR: "…dilediğiniz sürede bekletin; her an servise hazırdır" ile "2 yıl boyunca ilk günkü gibi nemli"
- DE: "Lagern Sie sie, solange Sie möchten" ile "2 Jahre lang feucht wie am ersten Tag"
- EN: "Keep them as long as you like" ile "As moist as day one for 2 years"
- ES: "…el tiempo que quiera; siempre están listas para servir" (Nordlicht'in listesinde yok)
- FR, IT ("Conservatele quanto volete"), RO ("cât timp doriți")
- RU: "Храните сколько угодно", EL: "Διατηρήστε τις όσο θέλετε" (bunlar da listede yok)

Okuyanın kafasını karıştırır, ama satışı durduracak bir hata değil. Bu yüzden "orta" diyoruz. Önerilen düzeltme iyi: "Açılmadan 2 yıla kadar dayanır, her an servise hazır". Bütün dillerde aynı şekilde düzeltilmeli.

### 03 · Numune rozeti "KOSTENLOS / E" — Katılıyoruz, orta
1280 px'te kendimiz gördük: Almanca rozette "KOSTENLOS" bir satırda, "E" alt satırda. Ekran görüntüsü: `capraz-02/home-de-1280-oge5.png`. Rusçada 390 px'te de aynı sorun var: "БЕСПЛАТН / ЫЕ". Fransızca, Yunanca, Romence ve Bulgarca düzgün. Karşılaştırma: `capraz-02/rozet-karma.png`. Öneri: yazı boyutu kelimenin uzunluğuna göre küçülsün, ya da DE için "GRATIS", RU için daha kısa bir kelime kullanılsın.

### 04 · Sayı ve birim ayrı satırda — Katılıyoruz, orta
Doğru, hatta daha geniş. Sıcak/soğuk bölümündeki büyük "70–80 °C" yazısı 390 px'te **11 dilin hepsinde** "70–" / "80 °C" diye ikiye bölünüyor. Rusçada "70–" / "80" / "°C" diye üç satıra düşüyor (`capraz-02/home-ru-390-70-80.png`, `capraz-02/home-de-390-oge3.png`). Almanca rulo ürün sayfasındaki "25×30 / cm" kırılmasını da Nordlicht'in görüntüsünde doğruladık. Öneri: sayıyla birimin arasına bölünmeyen boşluk koyun ve büyük yazıyı telefonda biraz küçültün.

### 05 · Atölyede yükleme butonu ilk ekranda yok — Katılıyoruz, orta
Ölçtük: "Logo yükle" butonu masaüstünde yaklaşık 991 px'te, telefonda 1290 px'te duruyor. İlk ekranı örnek karuseli dolduruyor (`capraz-02/atelier-de-390-ilk.png`). Atölyenin asıl işi logo yükletmek. Atölye ekibine iletilmeli.

### 06 · Atölyenin görünümü farklı — Katılıyoruz, orta
Doğru. Atölyede yazı tipi `Arial`, ana butonun rengi koyu lacivert (rgb 21,59,103). Ana sitede Blinker yazı tipi ve kobalt mavi var. Ana siteden atölyeye geçen müşteri başka bir siteye geçmiş gibi hissedebilir.

### 07 · Almanca paylaşım görseli yok — Kısmen, düşük
Doğru: teslimde yalnız `hijyenlab-paylasim-1200x630.jpg` (TR) ve `-en.jpg` var. Ama İngilizce kart bütün yabancı dillerde işe yarar. Yerel kartlar iyi olur ama şart değil. Bu bir iyileştirme önerisi.

### 08 · Ürün ve blog sayfalarında paylaşım görseli adımı yok — Katılıyoruz, orta
Doğru. Talimatın 2.1–2.2 maddelerinde yalnız adres, başlık ve açıklama geçiyor, görsel geçmiyor. Bu firmanın müşterileri bağlantıları çoğunlukla WhatsApp'tan paylaşacak. Görselsiz ya da rastgele görselli önizleme kötü görünür. Her ürün sayfasına kendi paket görseli atanmalı.

### 09 · LinkedIn hesabı yok — Kısmen, düşük
Doğru: `sameAs` içinde yalnız Instagram ve X var. Ama bu sitede bir hata değil, bir pazarlama önerisi. Kurumsal müşteriler için faydalı olur.

### 10 · Product verisinde offers yok — Katılıyoruz, orta
Doğru: `yeni-sayfalar/de/hijyenlab-rulo-de.html` içinde Product var ama offers, review ya da aggregateRating yok. Google bu durumda Search Console'da hata gösterir ve ürün zengin sonucu çıkmaz. Fiyat yayımlanmıyorsa Product verisini kaldırıp FAQ ile yetinmek daha temiz bir çözüm. Fiyatı olmayan bir teklif uydurmak doğru olmaz.

### 11 · Ana sayfa ile ürün sayfası aynı kelimede — Kısmen, düşük
Başlıklar doğru: ana sayfa "Erfrischungstücher mit Logo – Hersteller", ürün sayfası "Erfrischungstücher & Feuchttücher mit Logo". Ancak ana sayfanın en önemli kelimeyle yarışması normal bir durum. Ürün sayfası "7×12 cm Päckchen" ile daha dar bir konuyu anlatıyor. Ciddi bir zarar beklemiyoruz.

### 12 · Bloglar "sayfa" olarak kuruluyor — Kısmen, düşük
Talimatta öyle yazıyor. Bu bilinçli bir kurulum tercihi ve 21 yazı için sorun çıkarmaz. Yazı sayısı artarsa ileride düşünülebilir.

### 13 · Telefonda ülke kodu yok — Kısmen, düşük
Alanda örnek yazı yok (`<input type="tel" autocomplete="tel" required>`). Ama form gönderilince müşteri mesajı kendi WhatsApp'ından atıyor, yani numarası zaten görünüyor. Örnek yazı ("+49 …") koymak ucuz bir iyileştirme.

### 14 · WhatsApp'ı olmayana e-posta seçeneği — Kısmen, düşük
Form bilinçli olarak sade tutulmuş. Alt bilgide e-posta adresi zaten yazıyor. Gönderimden sonra küçük bir "WhatsApp yoksa e-posta" satırı eklemek zararsız bir iyileştirme olur.

### 15 · Almanya teslim bilgisi — Kısmen, düşük
Doğru: Almanca ana sayfada "Deutschland" kelimesi hiç geçmiyor. Teslim süresi "zzgl. internationalen Versands" diye bırakılmış. Yaklaşık bir teslim süresi eklemek faydalı olur. Ama ihracat listesine Almanya'yı **ancak gerçekten oraya satış yapıldıysa** ekleyin. Diğer dillerdeki listeler de aynı gerçek ülke listesini gösteriyor (İspanyolcada da İspanya yok); liste yerel pazara göre süslenmemeli.

### 16 · Yaklaşık fiyat göstergesi — Kısmen, düşük
Logolu B2B üründe fiyat adede, ölçüye ve baskıya göre değişir. Teklif usulü bilinçli bir tercih olabilir. İsteğe bağlı bir fikir.

### 17 · Kullanılmış havlunun geri dönüşümü — Katılıyoruz, orta
Metin TR ve DE'de aynı: "Ambalajı da içindeki havlu da geri dönüştürülebilir" / "Sowohl die Verpackung als auch das Tuch darin sind recycelbar." Kullanılmış, nemli bir nonwoven havlu için bu iddia inandırıcı değil. Bilgili alıcıda güveni zedeler. Yalnız ambalajdan söz edilmesi daha doğru.

### 18 · Handtuchwärmer / Tuchwärmer — Katılıyoruz, düşük
Almanca ana sayfada bir yerde "Tuchwärmer BM41", diğer bütün yerlerde "Handtuchwärmer BM41" yazıyor. Tek bir adda birleştirilmeli.

### 19 · Açılış cümlesi — Katılıyoruz, düşük
"Gesunde, hygienische Lösungen." gerçekten genel bir cümle. Somut bir fayda daha etkili olur.

### 20 · Yüklenme süresi, Google Fonts — Kısmen, düşük
Lighthouse sonucunu tekrarlamadık. Önizleme GitHub üzerinde çalışıyor; gerçek sitede hız WordPress ve temaya bağlı olacak. Yazı tiplerini siteden yükleme önerisi zaten talimatın 5.6 maddesinde var ("AB ziyaretçileri için yazı tiplerini Google'dan değil sitenin kendisinden yükleyin"). Kurulum sonrası gerçek sitede ölçülmeli.

### 21 · Büyük görseller, gömülü CSS — Katılıyoruz, düşük
`ana-sayfa/de/index.html` 251 KB. İçindeki stil kodlarını saydık: yaklaşık 102 KB. Rakamlar doğru. Sunucuda sıkıştırma açıksa etkisi küçük kalır.

### 22 · Atölyede 1,3 MB PNG — Katılıyoruz, düşük
`cok-dil/assets/bm12-blank.png` 1.358.724 bayt. Atölye ekibine iletilmeli.

### 23 · Pantone yıl etiketlerinin kontrastı — Katılıyoruz, düşük
`.yr-m b{color:#8a949e; font-size:13px}`. Beyaz zemindeki oranı hesapladık: 3,08. 4,5 olmalı.

### 24 · Küçük dokunma alanları — Katılıyoruz, düşük
390 px'te ölçtük: "Zur Produktseite →" 19 px yüksekliğinde, blogdaki "Startseite" bağlantısı 57×16 px.

### 25 · `<main>` yok — Katılıyoruz, düşük
Blogda doğru (`sayfa/de/blog/was-ist-oshibori/`). Almanca ana sayfada da `<main>` yok; ürün sayfasında var. Gerçek sitede tema ne yapıya koyuyorsa ona göre bakılmalı.

## Nordlicht'in atladığı bulgular

### 04-iberica-ek-01 · Numune rozeti Rusçada telefonda da bölünüyor (orta)
- Yer: Ana sayfa ru, numune bölümü, 390 px
- Kanıt: "БЕСПЛАТН" bir satırda, "ЫЕ" alt satırda. `capraz-02/rozet-ru-390.png`, `capraz-02/rozet-karma.png`
- Öneri: 03 numaralı bulguyla birlikte düzeltin; rozet yazısının boyutu dile göre ayarlansın.

### 04-iberica-ek-02 · "70–80 °C" yazısı 11 dilde bölünüyor, Rusçada üç satır (orta)
- Yer: Ana sayfa sıcak/soğuk bölümü, 390 px, bütün diller
- Kanıt: Büyük derece yazısı her dilde iki satır yüksekliğinde (96 px, satır yüksekliği 48 px). Rusçada üç satır (144 px). `capraz-02/home-ru-390-70-80.png`
- Öneri: Bölünmeyen boşluk koyun ve telefonda yazıyı biraz küçültün.

### 04-iberica-ek-03 · Saklama çelişkisi Türkçe, İspanyolca, Rusça ve Yunancada da var (orta)
- Yer: Ana sayfa sıcak/soğuk bölümü: tr, es, ru, el
- Kanıt: TR "dilediğiniz sürede bekletin", ES "el tiempo que quiera", RU "Храните сколько угодно", EL "Διατηρήστε τις όσο θέλετε". Aynı bölümde "2 yıl" bilgisi var.
- Öneri: 02 numaralı düzeltme bu dillerde de yapılsın; yalnız 5 dilde düzeltilirse çelişki kalır.
