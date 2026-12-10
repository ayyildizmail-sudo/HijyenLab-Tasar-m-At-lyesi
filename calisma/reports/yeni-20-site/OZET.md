# HijyenLab ile daha önce incelenmemiş 20 sitenin karşılaştırması (10.12.2026)

Bu karşılaştırmada daha önce incelenmemiş 20 site seçildi. Önceki raporlarda geçen 878 alan adı (`onceki-siteler.txt`) ve raporlarda adı geçen markalar elendi. Her site WebFetch ile okundu, ham HTML'i ayrıca incelendi.

**A grubu (kişiselleştirme ve teklif):**
- prodir.com (logolu kalem yapılandırıcısı)
- mank.de (logolu peçete, en yakın sektör)
- packmojo.com
- boxup.com
- usm.com
- hem.com
- flyeralarm.com
- onlineprinters.de
- midocean.com
- stanleystella.com

**B grubu (sektör dışı):**
- winterhalter.com
- meiko.com
- rakceramics.com
- zwilling.com
- enpal.de
- wise.com
- helpling.de
- attio.com
- foodics.com (Arapça B2B)
- nothing.tech

## Önce: önizlemeden kaynaklanan yanlış bulgular (gerçek sitede sorun değil)

İnceleme github.io önizlemesi üzerinden yapıldı. Aşağıdaki "eksikler" WordPress'te kurulum eklentisi ve Yoast tarafından zaten sağlanıyor. Bunları kurulum paketinden kontrol ettim.

| Bulgu | Gerçek durum |
|---|---|
| hreflang, x-default, canonical yok | Eklenti 11 dil için üretiyor (`hijyenlab-kurulum.php`) |
| URL'ler `/ana-sayfa/de/`, `/sayfa/en/…` | Bunlar yalnız önizleme yolları. Sitede `/de/`, `/en/roll-wet-towels/` |
| Ürün sayfası title'ı ana sayfayla aynı | Önizleme kabuğu ana sayfanın başlığını kopyalıyor. Sitede 319 sayfanın her birinin kendi Yoast başlığı var (örnek: "Logolu Islak Mendil · Restoran ve Paket Servis İçin") |
| Organization schema'sı yok | Başlık kodunda Organization, ContactPoint ve OfferCatalog var |
| Blinker Google'dan yükleniyor | Bugünden beri kendi sunucumuzdan yükleniyor (bir ajan eski önbelleği gördü) |
| Arapçada ayrı yazı tipi yok | AR'de Noto Sans Arabic tanımlı |
| DE başlığı tutarsız | Ajan alt satırı okumuş. DE H1 "Hersteller von Feuchttüchern … mit Logo" |

## HijyenLab'ın önde olduğu yerler (iki grubun ortak görüşü)

1. **Gömülü Tasarım Atölyesi.** Logo yükleyip ambalajı görmek, incelenen sitelerin çoğundan daha somut bir hizmet. Prodir ve USM yapılandırıcıyı ayrı bir alan adında açıyor. RAK'ın görselleştiricisi ayrı bir sayfada. HijyenLab'da atölye ana sayfanın içinde ve WhatsApp yedeği var.
2. **Güven seti.** Dört ISO belgesi, GMP, IFRA ve CE, ayrıca otel zinciri ve kamu kurumu referansları var. Hem, USM, Attio ve Nothing'den daha güçlü.
3. **Teknik temel.**
   - Görsellerin neredeyse hepsi WebP. Meiko, USM, Mank, Zwilling ve RAK hâlâ JPG/PNG kullanıyor.
   - Lazy-load, srcset ve fetchpriority kullanılıyor.
   - Atölye ancak tıklanınca yükleniyor.
   - Çerez paneli hafif ve kendi kodumuz; Usercentrics ya da iubenda gibi ağır bir araç yok.
4. **Renk kimliği.** Lacivert, açık mavi ve turuncu, gri ağırlıklı sitelerden (USM, Stanley/Stella, Prodir) daha karakterli.
5. **Somut vaatler.** 2 saatte görsel, yaklaşık 25 günde üretim, ücretsiz numune ve "aynı tasarımla tekrar sipariş". Tekrar sipariş başka hiçbir sitede yok.

## HijyenLab'ın geride kaldığı yerler (gerçek bulgular)

1. **Fiyat çok geç görünüyor.** Prodir yapılandırıcının açılışında adet aralıklarıyla bir "başlangıç fiyatı" gösteriyor. Wise ilk ekranda dolu bir hesaplayıcıyla açılıyor. HijyenLab'da fiyat atölyenin sonunda çıkıyor.
2. **Atölye sayfada çok aşağıda ve ana sayfa uzun.** HijyenLab'da 11 ana bölüm ve 19 alt blok var, atölye ilk ekrandan uzakta. PackMojo aynı mesajı 10 blokta veriyor. Wise ve Helpling'de hesaplayıcı ikinci sırada.
3. **Çağrı düğmeleri çok ve eşit ağırlıkta.** 15'ten fazla farklı düğme metni var: fiyat al, WhatsApp, telefon, numune, tekrar sipariş… PackMojo ve Attio yalnız bir birincil ve bir ikincil çağrı kullanıyor. BoxUp ve Flyeralarm vurgu rengini yalnız ana düğmede kullanıyor.
4. **Bağımsız puan, müşteri yorumu ve vaka çalışması yok.**
   - Mank: ProvenExpert 4,91/5 (13.901 değerlendirme)
   - Enpal: yaklaşık 60 yorum
   - PackMojo: 3 isimli yorum
   - Onlineprinters: Trusted Shops ve Trustpilot
5. **Sayısal kapasite bandı yok.** Midocean "ayda 16 milyon baskı", Foodics "40.000+ restoran" diyor.
6. **Atölye çıktısı paylaşılamıyor.** Prodir'de tasarım indirilebiliyor ve kaydedilebiliyor, ön/yan/arka görünüm de var. B2B'de kararı birkaç kişi verdiği için bu önemli.
7. **Baskı alanı ve teknik sınırlar yazılmıyor.** Prodir her baskı alanı için ölçü, teknik ve renk sayısını gösteriyor (örnek: "40×8 mm, tampon, 6 renk").
8. **Bağlam fotoğrafı az.** Otel masası, restoran servisi gibi sahneler azınlıkta. Ürün kartlarında zemin ve açı değişiyor. Nothing ve Zwilling tek zemin ve tek kırpma kullanıyor.
9. **"Neden HijyenLab" listesi ve süreç zaman çizelgesi yok.** Nothing'in "Why buy on…" listesi ve Enpal'in 6 haftalık süreç şeridi buna örnek.
10. **Küçük teknik noktalar.**
    - Blinker yazı tipi için preload yok. Zwilling, Attio, Hem ve Flyeralarm preload kullanıyor.
    - H1 içindeki alt satır metin olarak birinci satıra yapışık okunuyor ("…üreticisiLogolu rulo…").
    - HTML içinde 4 küçük base64 görsel var (toplam yaklaşık 13 KB).
    - Ürün sayfalarında BreadcrumbList yok; Yoast bunu WordPress'te büyük olasılıkla kendisi ekler, kurulumdan sonra kontrol edilmeli.

## Önem sırasına göre öneriler

| # | Öneri | İlham | İş yükü |
|---|---|---|---|
| 1 | Atölye girişinde ve ürün kartlarında "… adetten itibaren yaklaşık birim fiyat" aralığı göstermek | prodir, wise | Fiyat bilgisi sizden; atölye ekibiyle birlikte |
| 2 | Atölyeyi yukarı taşımak, ana sayfayı kısaltmak. Örnek sıra: açılış → referans logoları → 3 adımda nasıl çalışır → atölye → ürünler → belgeler ve ihracat → numune → SSS. Koku, Pantone ve sıcak/soğuk gibi bölümler ürün sayfalarına taşınabilir | packmojo, wise, helpling | Orta; görünür büyük değişiklik |
| 3 | Çağrı düğmelerini sadeleştirmek: birincil "Logonuzla fiyat alın" (turuncu), ikincil "Ücretsiz numune". WhatsApp ve telefon tek bir sabit küçük düğmede | packmojo, attio, boxup | Orta |
| 4 | Sayısal güven bandı eklemek: yıl, yıllık üretim, ülke sayısı, otel sayısı | midocean, foodics, wise | Küçük; rakamlar sizden |
| 5 | Google İşletme puanı ve 3 kısa müşteri yorumu (AggregateRating ile) | mank, packmojo | Küçük; yorumlar sizden |
| 6 | Atölye tasarımını PDF/PNG olarak indirme ya da "satın alma ekibine bağlantı gönder"; ön ve arka görünüm | prodir | Atölye ekibi |
| 7 | Atölyede baskı alanı ölçüsü ve renk sınırı; "logom yok" için hazır şablon | prodir, boxup | Atölye ekibi |
| 8 | "Neden HijyenLab" beşli listesi ve 25 günlük süreç zaman çizelgesi | nothing, enpal | Küçük |
| 9 | 2–3 kısa vaka çalışması (sektör, adet, kullanım; kişi adı olmadan) | enpal, attio, packmojo | Bilgi sizden |
| 10 | Teknik: Blinker 600/700 preload, H1 alt satırına boşluk, base64 görselleri dosyaya çıkarmak, WordPress kurulumundan sonra breadcrumb kontrolü | zwilling, flyeralarm | Küçük; ben yapabilirim |

Ayrıntılı ajan raporları bu klasörde: `A-grubu.md`, `B-grubu.md`.
