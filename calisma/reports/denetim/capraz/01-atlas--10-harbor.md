# Atlas Dijital → Harbor B2B raporunun çapraz denetimi

Harbor'un 31 bulgusunun her birini sitede (önizleme dosyaları, teslim dosyaları ve ekran görüntüleri) kendimiz kontrol ettik.
Ekran görüntüleri: `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/` (Harbor'un kendi görüntüleri `10-harbor/` altında; bizim kırptıklarımız `atl-*.png`).

**Genel kanı:** Harbor'un raporu büyük ölçüde doğru ve kanıtlı. Uydurma bulgu görmedik. Bazı bulgularda önem fazla yüksek verilmiş (sertifika belgeleri, LinkedIn), birinde ülke bilgisinin sitede hiç olmadığı söylenmiş ama harita üzerinde var (yalnız fareyle üstüne gelince görünüyor).

Özet: 19 katılıyorum, 12 kısmen, 0 katılmıyorum. Ayrıca 2 eksik bulgu ekledik.

## Kararlar

| No | Karar | Önem önerimiz | Gerekçe |
|---|---|---|---|
| 10-harbor-01 | Kısmen | orta | Logoların yanında açıklama yok, doğru. Ama "ülke adı geçmiyor" tam doğru değil: "Exporting to every country" haritasında 25 ülke (Kanada, ABD, Fransa, Katar, Rusya…) çizgiyle işaretli; adlar yalnızca fareyle üzerine gelince çıkıyor, telefonda hiç görünmüyor. Öneri yerinde: bu ülkeler haritanın altında yazıyla da gösterilsin. |
| 10-harbor-02 | Kısmen | düşük | Görsel doğru tarif edilmiş (ana-en-1280-ust.png). Bu bir hata değil, tercih; Harbor da "olduğu gibi kalabilir" diyor. Bilinen otel markaları güven verir; değiştirmek şart değil. |
| 10-harbor-03 | Kısmen | düşük | Doğru: atölyede Arial ve lacivert #071e49 kullanılıyor (cok-dil/style.css), ana sitede Blinker ve kobalt. Ancak atölye ayrı ekipte geliştiriliyor; bu bir deneyim uyumu önerisi olarak atölye ekibine iletilmeli, orta değil düşük. |
| 10-harbor-04 | Katılıyorum | orta | Masaüstü üst menüde yalnız Products, References, Certificates, Contact ve dil seçici var; dolu renkli teklif düğmesi ve Blog bağlantısı yok (ana-en-1280-ust.png, blog-fr-index-1280-tam.png). |
| 10-harbor-05 | Katılıyorum | düşük | Alt bilgide sıra: Get a quote, Products, References, Plain products, Free samples, Certificates, Oshibori, Towel warmer, Hot and cold service, Blog, Roll wet towel, Folded wet towel, Wet wipe (atl-h-04.png). Ana ürünler en sonda. |
| 10-harbor-06 | Katılıyorum | düşük | FR blog listesinde paket görselleri tekrar ediyor; limon ve ısıtıcı görselleri çok uzun, kart yükseklikleri çok farklı (atl-h-blogfr.png). |
| 10-harbor-07 | Katılıyorum | düşük | Kaydırma simgesi fotoğrafın sol alt köşesine biniyor (ana-en-1280-kaydirma-ikonu-yakin.png). |
| 10-harbor-08 | Katılıyorum | orta | Atölyede telefonda "The minimum order is 1 pallet…" metni yaklaşık yarım genişlikte, sağ taraf boş (atl-at-en390.png). Atölye ekibine iletilmeli. |
| 10-harbor-09 | Katılıyorum | düşük | 390 px'te "70–" bir satırda, "80°C" alt satırda (atl-ana390-c.png). |
| 10-harbor-10 | Katılıyorum | düşük | DE telefonda yukarı çık düğmesi "Zur Produktseite" bağlantısının hemen yanında duruyor (mob-de-y1500.png, atl-mob2.png sol). |
| 10-harbor-11 | Katılıyorum | düşük | FR 820 px'te açıklama ve küçük not sol yarıda, teklif düğmesi tam genişlikte (tablet-fr-y0.png). |
| 10-harbor-12 | Kısmen | düşük | Çerez kutusu ilk açılışta teklif düğmesini kapatıyor (atl-mob2.png sağ). Ancak bu tek seferlik; kutu kapatılınca sorun kalmıyor. Kısaltma önerisi makul. |
| 10-harbor-13 | Katılıyorum | orta | cok-dil/i18n/en.js: "A wipe design from any logo image you have"; de.js: "Tuchdesign aus jedem Logobild, das Sie haben". İkisi de çeviri kokuyor ve atölyenin ilk cümlesi. |
| 10-harbor-14 | Kısmen | düşük | Görselde "Custom printed wet towels & Oshibori" yazıyor, doğru. İngilizcede tireli yazım daha doğru ama bu çok küçük bir fark; görsel yeniden üretildiğinde düzeltilebilir. |
| 10-harbor-15 | Kısmen | düşük | Doğru: teslim/yeni-sayfalar/en/hijyenlab-rulo-en.html içindeki Product kaydında offers, review, aggregateRating yok. Bu Google'da cezaya yol açmaz; yalnızca ürün zengin sonuçları gösterilmez ve Search Console'da uyarı çıkabilir. Product kaydını tamamen kaldırma önerisine katılmıyoruz; olduğu gibi kalabilir. |
| 10-harbor-16 | Kısmen | düşük | Başlık "Custom Printed Wet Wipes & Refreshing Towels", H1 "Trusted by leading hotels and restaurants / Custom-printed roll wet towels" — farklı olduğu doğru. "roll wet towel az aranıyor olabilir" kısmı tahmin, kanıtı yok. Anahtar kelime aracıyla bakılması önerisi makul. |
| 10-harbor-17 | Katılıyorum | orta | EK_AYRINTILI_TALIMAT.txt 215. satır "Rulo Islak Havlu, Sıcak ve Soğuk Havlu · Logolu \| HijyenLab"; hijyenlab-seo-basliklar.txt 7. satır ve hijyenlab-baslik-kodu.html "Logolu Islak Mendil ve Rulo Islak Havlu Üreticisi \| HijyenLab". Kurulumu yapan kişi karışabilir. |
| 10-harbor-18 | Kısmen | düşük | Açıklama ve ürün adları Türkçe, doğru. Yabancı diller için ikinci iletişim kaydında telefon yok, doğru; ama kaydın üst kısmında genel telefon (+90 542 569 98 69) zaten var. Etkisi küçük. |
| 10-harbor-19 | Katılıyorum | düşük | FR blog listesinin H1'i yalnız "Blog"; blog-diller/en içindeki 21 yazının hepsinde datePublished 2026-12-06; sicak-havlu-rulo-islak-havlu.webp 4 dosyada geçiyor (liste sayfası + 3 yazı). |
| 10-harbor-20 | Katılıyorum | düşük | EN ana sayfa kodunda "Privacy notice" ve "1. Data controller … 10. Additional information…" h2 olarak duruyor. |
| 10-harbor-21 | Katılıyorum | düşük | hijyenlab-ana-sayfa-en.html 226.868 bayt, bunun 98.523 baytı style etiketi; 7 gömülü görsel (data:image) var. |
| 10-harbor-22 | Kısmen | düşük | Önizlemede doğru: sayfa/en/roll-wet-towels "Deutsch" bağlantısı ana-sayfa/de/ adresine gidiyor. Ancak bu yalnız önizlemede; ELLE_KURULUM_TALIMATI.txt zaten WPML'de sayfaların birbirine bağlanmasını (dil değiştirici doğru sayfaya gitsin) istiyor. Kurulum sonrası kontrol önerisi yeterli. |
| 10-harbor-23 | Katılıyorum | orta | Seçili olmayan sekmeler rgba(255,255,255,.42). Ekran görüntüsündeki zemin rengiyle hesapladık: karşıtlık yaklaşık 3,2:1 (gereken 4,5:1). Gözle de zor okunuyor (ana-en-1280-ust.png). |
| 10-harbor-24 | Katılıyorum | düşük | .yr-m b ve .yr-not rengi #8a949e; beyaz zeminde 3,08:1. |
| 10-harbor-25 | Kısmen | orta | Sayfada hiç .pdf bağlantısı yok, sertifikalar yalnız rozet; doğru. Ancak B2B'de belgeler genelde talep üzerine gönderilir; "yüksek" fazla. Rozetlerin altına "belgeyi isteyin" bağlantısı (WhatsApp/e-posta) eklenmesi yeterli bir iyileştirme. |
| 10-harbor-26 | Katılıyorum | yüksek | cok-dil klasörünün hiçbir dosyasında gtag, dataLayer ya da googletagmanager yok. Atölye ana teklif aracı olduğu için hangi adımda müşterinin vazgeçtiği görülemiyor. Atölye ekibine iletilmeli. |
| 10-harbor-27 | Katılıyorum | orta | WEBMASTER_TALIMATI.txt 58. satır yalnız hl_numune ve hl_whatsapp'ı önemli etkinlik yapıyor; ana sayfa kodunda hl_form ve hl_eposta olayları var ama listede yok. |
| 10-harbor-28 | Katılıyorum | orta | Form "Leave your details and we will call you." diyor, gönderilince "WhatsApp is opening; just send the message." çıkıyor; telefon alanında örnek yok (input type="tel" placeholder'sız). Öneri formun alanlarını değiştirmiyor, bilinçli sade form kararıyla çelişmiyor. |
| 10-harbor-29 | Kısmen | orta | Doğru: sitede ve sameAs'te yalnız Instagram ve X var; talimatta LinkedIn "açılınca" diye bekliyor. Ama bu bir site hatası değil, bir iş kararı; LinkedIn sayfası açılınca eklenmesi yeterli. "Yüksek" fazla. |
| 10-harbor-30 | Kısmen | düşük | Teslimde yalnız TR ve EN paylaşım görseli var; talimat 83. satır yabancı dillerin hepsine EN görseli öneriyor. Görsel temiz ve İngilizce kart diğer dillerde de anlaşılır; düşük öncelikli iyileştirme. |
| 10-harbor-31 | Katılıyorum | düşük | sayfa/en/blog/hot-towel-or-cold-towel kodunda paylaş, LinkedIn ya da WhatsApp paylaşım bağlantısı yok. |

## Harbor'un atladığı bulgular

### 01-atlas-ek-01 · Yabancı dillerde ana görsel metni "Türkiye'nin önde gelen otelleri" diyor (orta · Strateji)
- **Yer:** EN ve FR ana sayfa, ana görselin açıklama cümlesi (diğer yabancı dillerde de aynı mantık).
- **Kanıt:** EN: "…the custom-printed wet towel and wet wipe manufacturer chosen by Türkiye's leading hotels and institutions." FR: "…choisi par les grands hôtels et institutions de Turquie" (ana-en-1280-ust.png, tablet-fr-y0.png). Hemen üstündeki büyük başlık "Trusted by leading hotels and restaurants" diyor, referanslarda Hilton, Marriott, Four Seasons, Avrupa Parlamentosu var, haritada 25 ülke var.
- **Neden önemli:** Yabancı alıcıya "yalnızca Türkiye'de tanınan bir üretici" izlenimi verebilir; sitenin kendi gücünü (uluslararası zincirler, ihracat) küçültüyor.
- **Öneri:** Yabancı dillerde "chosen by leading hotels and institutions in Türkiye and abroad" ya da "trusted by international hotel chains" gibi bir ifade kullanılsın.

### 01-atlas-ek-02 · Tablette "Déjà client ? Recommander" bağlantısı ana görselin en üstüne kayıyor (düşük · UX/UI)
- **Yer:** FR ana sayfa, 820 px tablet.
- **Kanıt:** "Déjà client ? Recommander →" satırı küçük üst başlığın ("Serviettes chaudes et froides…") da üstünde, ana görselin ilk satırı olarak duruyor (tablet-fr-y0.png). Masaüstünde ve telefonda bu satır teklif düğmesinin altında.
- **Öneri:** 700–1100 px arasında da bu satır teklif düğmesinin altına alınsın (Harbor'un 10-harbor-11 bulgusuyla birlikte düzeltilebilir).
