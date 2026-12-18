# Yazılımcı gözü (Claude Haiku): 5. tur denetim, 18 Aralık 2026

Denetçi: Claude Haiku 5.5, kod ve metin incelemesi (hızlı tarama).
Kapsam: sitenin bugünkü hali (yerel önizleme kopyası, 325 sayfa, 11 dil), teslim paketi (`HijyenLab_Webmaster_Paketi.zip` ve içindeki `hijyenlab-kurulum.zip`), 11 Aralık'taki raporum (`claude-inceleme/inceleme-haiku.md`).
Hiçbir site, kaynak veya teslim dosyası değiştirilmedi. Yazılan tek dosya bu rapor.

Not: Atölye (`cok-dil/`) başka ekibin işi, bu raporda sadece ana siteden görünen kutu ve bağlantı açısından değerlendirildi. Yayın öncesi kararlar (KARARLAR.md) bulgu sayılmadı. Önizlemeye özgü konular (github.io adresi, noindex, önizleme notları) canlıda geçerli olmayacağı için bulgu sayılmadı.

Etiketler:
- **[Ölçtüm]**: Tarayıcıda ya da dosyada kendim baktım, sayı veya ekran görüntüsü var.
- **[Metin]**: Dosya satırında gördüm, ekranda ayrıca bakmadım.

---

## Kimiz

HijyenLab: logolu ıslak havlu, ıslak mendil ve oshibori üreticisi. Otel, restoran ve kurumlara B2B satış yapıyor, site 11 dilde. Bu raporda site kalitesine teknik ve metin açısından baktım.

## O gün ne demiştik (11 Aralık, 3. tur)

Raporda sayısal puan yazılmamıştı. Bulguların ağırlığına bakınca o günkü eşdeğer puan 6/10 olarak türetilebilir (türetilmiş tahmin, rapora yazılmış bir puan değil). Öne çıkan beş bulgu:
1. Canlıya geçişte engeller (noindex, github.io bağlantıları). Önizlemeye özgü, bu turda kapsam dışı.
2. Ürün ve blog sayfalarında başlık/açıklama ana sayfayla aynıydı (290 ve 308 sayfa).
3. Hreflang, canonical, Open Graph hiç yoktu.
4. Yapılandırılmış veride (JSON-LD) görsel adresi bozuktu (`hijyenlab.comhttps://...`), 275 sayfa.
5. Ana sayfa uzundu (telefonda yaklaşık 9.300 px), çerez kutusu içerik kapatıyordu, teklif süresi dillere göre farklıydı ("anında" / "2 saat").

## Bugün ne gördük (eski bulgu tablosu)

| Eski bulgu | Durum | Kanıt |
|---|---|---|
| 1. Canlıya geçiş: noindex ve github.io | Kapsam dışı | Önizlemeye özgü; teslim paketinde github.io yok, `hijyenlab-ana-sayfa-tr.html` içinde atölye adresi `atolye.hijyenlab.com` [Metin] |
| 2. Ürün/blog başlık ve açıklaması ana sayfayla aynı | Düzeldi | 308 ürün/blog sayfasının hiçbiri ana sayfa başlığını taşımıyor. Örnek: `sayfa/oshibori/` başlığı "Logolu Oshibori · %100 Pamuklu Sıcak Havlu" [Ölçtüm] |
| 3. Hreflang, canonical, Open Graph yok | Düzeldi (eklentiye bağlı) | Kaynak sayfalarda henüz yok. Webmaster talimatı Yoast/WPML ile ekliyor ve test adımı tanımlıyor (WEBMASTER_TALIMATI "hreflang: 11 dil + x-default = 12 satır") [Metin] |
| 4. JSON-LD görsel adresi bozuk | Düzeldi (paketten) | Kaynak önizlemede hâlâ 275 dosyada var, ama teslim zip'inde sıfır [Ölçtüm] |
| 5. Yabancı dilde Türkçe "adet", "Ocak" | Atölye, kapsam dışı | Atölye kodu, bulgu yazılmadı |
| 6. Ana sayfa uzun (telefon ~9.300 px) | Kısmen | Telefon (390 px) 7.818 px, düşüş var. Masaüstü (1366 px) 8.951 px, eskiden 7.900 px olarak kaydedilmişti; masaüstünde uzama var. Eski ölçüm yöntemi birebir aynı olmayabilir [Ölçtüm] |
| 7. Telefonda ilk ekranda çok seçenek | Kısmen | Dört eylem hâlâ ilk ekranda (WhatsApp, Ara, "Logonuzla fiyat alın", "Ücretsiz numune isteyin"). WhatsApp ve telefonun birinci kanal olması kullanıcı kararı (KARARLAR.md). Numune düğmesi ikinci sırada, bu kısmen iyileşme [Ölçtüm, ekran görüntüsü] |
| 8. Çerez kutusu telefonda hero metnini kapatıyor | Duruyor | 390 px'te kutu `top: 761 px`, yükseklik 83 px. "Logonuzla ambalajınızın görselini en geç 2 saatte…" satırı kutunun altında kalıyor [Ölçtüm, `ana-sayfa_-m390-ilk.png`] |
| 9. Teklif süresi tutarsız ("anında" / "2 saat") | Düzeldi (küçük kalıntı) | Ana sayfada süre "2 saatte" olarak tek. Kalan "fiyat teklifinizi anında görün" cümlesi atölye kutusunda, atölyenin gerçek işleyişini anlatıyor [Metin] |
| 10. Mikrodalga "10 saniyede ısınır" iddiası | Duruyor | Önizlemede 30'a yakın yerde; teslim paketinde 13 dosyada (örn. `yeni-sayfalar/tr/hijyenlab-oshibori-tr.html`) [Metin, sayım] |
| 11. ISO 14001:2026 | Duruyor | Teslim paketinde ana sayfa TR'de 4 kez, önizlemede 11 kez. Belge yılı kontrol edilmeden yazılı; belge kopyası bu raporda görülmedi [Metin] |
| 12. Süre vaatleri "tekrar sipariş 20 gün", "baskısız 5 gün" | Kapsam dışı (kullanıcı kararı) | KARARLAR.md'de onaylı. Bulgu yazılmadı |
| 13. Fransızca "Recommandez via WhatsApp" (anlam: tavsiye etmek) | Duruyor | `ana-sayfa/fr/index.html`, "Déjà client?" kutusu [Metin] |
| 14. Fransızca "aucuns frais de cliché" | Duruyor | 1 sayfada [Metin] |
| 15. Almanca terim karışıklığı (Feuchttuch / Erfrischungstuch / Feuchttücher) | Duruyor | Ana sayfa DE: "Erfrischungstuch" 26, "Feuchttücher" 18, "Gerolltes Feuchttuch" 4 [Ölçtüm, sayım] |
| 16. İtalyanca başlıklar İngilizce | Düzeldi | İtalyanca başlık: "Salviette rinfrescanti con logo – produttore | HijyenLab" [Metin] |
| 17. Rusça meta açıklamada Kiril "осибори" | Düzeldi | Meta açıklamada "oshibori" Latin harfle [Metin] |
| 18. Türkçe görsel alt metni büyük harf | Kısmen | Alt metin "HijyenLab Oshibori paketi" olarak değişmiş; yeni bir ürün adı sorunu yok [Metin] |
| 19. Çerez kutusu iki düğmeyi eşit ağırlıkta gösteriyor mu (11 Aralık'taki "Reddet" ve "Kabul et" notu) | Kısmen | Masaüstünde iki düğme yan yana ve benzer boyda. Telefonda "Kabul et" dolu mavi, "Reddet" çerçeveli. Hukuki yön kapsam dışı, tasarım notu olarak yazıldı |
| 20. Sitemap, robots.txt | Düzeldi (paketten) | Talimatta robots.txt ve sitemap_index.xml adımları var (ör. "/sitemap_index.xml 11 dilin sayfalarını içeriyor") [Metin] |
| 21. Önizleme artıkları (deneme, taslak, iç not) | Düzeldi (paketten) | Teslim zip'inde `deneme-sicak-soguk` ve `ana-sayfa-taslak` yok [Ölçtüm] |
| 22. Mendil özel koku minimumu 20.000 ile oshibori 10.000 farkı | Duruyor (karar bekliyor) | Ürün sayfasında 20.000 adet yazıyor; bunun bilinçli olup olmadığı KARARLAR.md'de yok [Metin] |
| 23. Bulgarca "15 g" birimi | Kontrol edilemedi | Bu turda bakmadım |
| 24. Telefonda çerez ve alt şerit ilk ekranı kaplıyor | Duruyor (kısmen) | Çerez 83 px, alttaki WhatsApp/Ara şeridi (70 px) sabit. Kaydırınca metnin bir kısmı şeritle örtülüyor [Ölçtüm, `ana-sayfa-m390-orta.png`] |
| 25. Atölye, API 404, admin paneli, iframe | Kapsam dışı | Atölye kodu |

## Yeni bulgular (bugün)

**Y1. Telefonda çerez kutusu ilk ekranda hero metnini kapatıyor (orta).**
- Nerede: ana sayfa, telefon 390 px ve 360 px, tüm diller.
- Ölçüm: kutu `top: 761 px` (390 px görünümde), yükseklik 83 px; 360 px görünümde `top: 657 px`.
- Öneri: Kutu daha ince bir şerit olsun ya da hero metninin son satırı kutunun üstünde kalsın.

**Y2. Yapılandırılmış veri: Product şemasında "offers" yok (düşük, kullanıcı kararının yan etkisi).**
- Talimat 4.6 bunu bilerek bırakıyor: "Fiyat sitede yazılmıyor; düzeltmeyin."
- Google Search Console'da ürün sayfalarında uyarı çıkabilir. Bu bir hata değil ama arama sonuçlarında ürün zengin sonucu çıkmayabilir. Kullanıcı kararına bağlı, sadece bilgi olarak yazıldı.

**Y3. Yüklenmeyen görseller: alt metni yok (düşük).**
- Ana sayfa TR'de 13 görselin alt metni boş: `sicak-havlu-buhar-0.webp` ... (buhar animasyon kareleri). Süs amaçlıysa `alt=""` olarak işaretlenmeli, ekran okuyucu kısa ad okumasın.

**Y4. Telefonda menü ve üst düğmeler 34–35 px yüksek (düşük).**
- "Ürünler", "Blog", "Referanslar", "Hemen Ara" gibi bağlantılar 156×34–35 px. WCAG 2.2 AA için 24 px yeterli, ama Apple ve Google önerisi 44 px. Parmakla basmada hata olabilir.

**Y5. En küçük yazı 11 px (düşük).** Telefonda 1 metin öğesi 12 px altında. Ek olarak metin yoğun değil, sorun küçük.

**Y6. Ana sayfada "Fiyat al" tekrarı (düşük).** TR ana sayfada "Fiyat al" metni 7 kez, EN'de "Get a quote" 13 kez geçiyor. Menüde "Fiyat alın" bilerek var (KARARLAR.md). Asıl sorun, aynı çağrının ürün kartlarında tekrar etmesi; bu tasarım tercihi olarak yazıldı.

**Y7. Telefonda "Tasarımdan pakete" yatay kaydırma kartları sağdan kesilmiş (düşük, olumlu olabilir).** Kartlar kaydırmalı, bu bilinçli bir tasarım. Kaydırma ipucu (ok ya da nokta) yok. Kısa bir ipucu eklenirse kullanıcı fark eder.

## Güçlü yönler

- Telefonda (390 ve 360 px) yatay kayma yok. `scrollWidth = clientWidth` ölçüldü. Bu, 11 Aralık'tan beri korunmuş [Ölçtüm].
- Masaüstü ilk ekran sade: hero, WhatsApp ve telefon üstte, "Hemen Ara" kobalt, "Fiyat alın" petrol mavisi, ayrım net [Ölçtüm, `ana-sayfa_-desk-ilk.png`].
- Başlık ve açıklamalar artık sayfa bazında ayrı. Hreflang, canonical ve Open Graph için webmaster adımları net, kontrol yöntemi (curl ve Rich Results) yazılmış.
- Teslim paketinde önizleme artıkları ve bozuk yapılandırılmış veri yok.
- İtalyanca ve Rusça düzeltildi; Almanca ve Fransızcada kalan işler küçük.
- Atölye iframe'i teslim paketinde `atolye.hijyenlab.com` adresine bağlı; önizlemedeki github.io adresi kullanılmıyor.

## Puan: o gün → bugün

- **O gün (11 Aralık): 6/10** (rapora sayı yazılmamıştı, bulgu ağırlığından türetilen tahmin).
- **Bugün (18 Aralık): 8/10.**
- Fark: Teknik SEO ve başlık bulguları, İtalyanca, Rusça, JSON-LD ve önizleme artıkları düzeldi. Puanı tam 9'a çıkarmayan: mikrodalga ve ISO 14001:2026 iddiaları hâlâ duruyor, telefonda çerez kutusu hero metnini kapatıyor, Fransızca "Recommandez" hatası duruyor.

## Tek cümlelik görüş

Site yayına hazır olmaya çok yaklaşmış; yayından önce iki iş var: kaynağı belirsiz sağlık ve belge iddialarını ("10 saniyede ısınır", "ISO 14001:2026") ya belgeyle doğrulamak ya da çıkarmak, ve telefonda çerez kutusunun hero metnini örtmesini düzeltmek.
