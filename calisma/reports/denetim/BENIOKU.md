# Denetim klasörü — BENİOKU

Bu klasörde HijyenLab web sitesinin 10 ajans tarafından yapılan denetiminin bütün raporları var.

## Nereden başlamalı?

1. **`ORTAK-RAPOR.md`** — Önce bunu okuyun. Yönetici özeti, firmaların puanları, herkesin üzerinde anlaştığı bulgular (önem sırasına göre), yol haritası (hemen / kısa vadede / isteğe bağlı) ve sitenin güçlü yönleri.
2. **`AYRISMA-RAPORU.md`** — Firmaların anlaşamadığı konular. Her konu için kimin ne dediği, kurulun görüşü ve **sizin vermeniz gereken karar sorusu**. Sonunda karar sorularının tek liste özeti var.
3. Bir konunun ayrıntısını merak ederseniz ilgili firmanın raporuna ve çapraz denetimlere bakın.

## Klasördeki dosyalar

### Kurul raporları (klasörün kökü)
| Dosya | İçerik |
|---|---|
| `BENIOKU.md` | Bu dosya: klasör rehberi |
| `ORTAK-RAPOR.md` | 10 firmanın ortak raporu |
| `AYRISMA-RAPORU.md` | Görüş ayrılıkları ve karar soruları |

### Firma raporları (her firmanın kendi departman toplantılarının sonucu)
| Dosya | Firma | Uzmanlık | Puan |
|---|---|---|---|
| `01-atlas/firma-raporu.md` | Atlas Dijital | Genel dijital ajans | 7,6 |
| `02-nordlicht/firma-raporu.md` | Nordlicht Studio | Almanca pazar | 7,8 |
| `03-maison/firma-raporu.md` | Maison Pixel | Marka tasarımı, Fransızca/İtalyanca | 7,8 |
| `04-iberica/firma-raporu.md` | Ibérica Web | İspanyolca/İtalyanca pazar | 7,6 |
| `05-volga/firma-raporu.md` | Volga Interactive | Rusça/Bulgarca pazar | 7,6 |
| `06-carpathia/firma-raporu.md` | Carpathia Labs | Rumence/Yunanca, Balkanlar | 8,2 |
| `07-levant/firma-raporu.md` | Levant Digital | Arapça, Körfez | 7,6 |
| `08-bogazici/firma-raporu.md` | Boğaziçi Büyüme | Türkiye, WhatsApp satış, yerel arama | 8,2 |
| `09-meridian/firma-raporu.md` | Meridian Erişim | Erişilebilirlik | 8,0 |
| `10-harbor/firma-raporu.md` | Harbor B2B | İhracat, firmalar arası satış | 7,8 |

Her firma raporunda departmanlara göre (strateji, tasarım, telefon deneyimi, içerik ve çeviri, SEO, hız, erişilebilirlik, dönüşüm ve ölçüm, sosyal medya) bulgular, kanıtlar ve öneriler var.

### Çapraz denetimler (`capraz/` klasörü)
Her firma başka bir firmanın raporunu inceledi: her bulgu için "katılıyorum / kısmen / katılmıyorum" kararı, önerdiği önem derecesi ve atlanan bulgular. Dosya adı `inceleyen--incelenen.md` biçiminde.

| Dosya | İnceleyen → İncelenen |
|---|---|
| `capraz/02-nordlicht--01-atlas.md` | Nordlicht → Atlas |
| `capraz/maison-pixel-(…)--01-atlas.md` | Maison → Atlas |
| `capraz/maison-pixel-(…)--02-nordlicht.md` | Maison → Nordlicht |
| `capraz/04-iberica--02-nordlicht.md` | Ibérica → Nordlicht |
| `capraz/04-iberica--maison-pixel-(…).md` | Ibérica → Maison |
| `capraz/05-volga--maison-pixel-(…).md` | Volga → Maison |
| `capraz/05-volga--04-iberica.md` | Volga → Ibérica |
| `capraz/06-carpathia--04-iberica.md` | Carpathia → Ibérica |
| `capraz/06-carpathia--05-volga.md` | Carpathia → Volga |
| `capraz/levant-digital-(…)--05-volga.md` | Levant → Volga |
| `capraz/levant-digital-(…)--06-carpathia.md` | Levant → Carpathia |
| `capraz/boğaziçi-büyüme-(…)--06-carpathia.md` | Boğaziçi → Carpathia |
| `capraz/boğaziçi-büyüme-(…)--levant-digital-(…).md` | Boğaziçi → Levant |
| `capraz/09-meridian--levant-digital-(…).md` | Meridian → Levant |
| `capraz/09-meridian--boğaziçi-büyüme-(…).md` | Meridian → Boğaziçi |
| `capraz/10-harbor--boğaziçi-büyüme-(…).md` | Harbor → Boğaziçi |
| `capraz/10-harbor--09-meridian.md` | Harbor → Meridian |
| `capraz/01-atlas--09-meridian.md` | Atlas → Meridian |
| `capraz/01-atlas--10-harbor.md` | Atlas → Harbor |
| `capraz/02-nordlicht--10-harbor.md` | Nordlicht → Harbor |

Not: Levant Digital dosya adlarında "/" işareti ("Körfez/Orta Doğu") bulunduğu için dört dosya `capraz/levant-digital-(körfez/` ve `capraz/09-meridian--levant-digital-(körfez/`, `capraz/boğaziçi-büyüme-(…)--levant-digital-(körfez/` adlı alt klasörlerin içinde duruyor (dosya adı `orta-doğu,-arapça-rtl,-otel-zincirleri)…md` ile başlar).

### Ekran görüntüleri
Raporlarda geçen bütün ekran görüntüleri şu klasörde:
`/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/denetim-ss/`
Firma alt klasörleri (`01-atlas/`, `02-nordlicht/` …) ve çapraz denetim görüntüleri bu klasörün içinde. Raporlarda kısaca `denetim-ss/…` diye geçer. Bu klasör geçici bir çalışma alanındadır; saklamak istediğiniz görüntüleri kalıcı bir yere kopyalayın.

## Önem dereceleri ne demek?
- **Kritik:** Müşteriye yanlış bilgi gösteriyor ya da sayfayı bozuyor — hemen düzeltin.
- **Yüksek:** Satışı veya ölçümü doğrudan etkiliyor.
- **Orta:** Güveni ve kullanımı zayıflatıyor.
- **Düşük:** Rötuş, zaman buldukça.

## Bilinçli kararlar
Denetimde şu konular **hata sayılmadı** (yalnız iyileştirme önerildi): Türkiye ile yabancı pazarlar arasındaki en az sipariş ve kargo farkı, sade form (ad, telefon, ek bilgi; WhatsApp açılır), Oshibori'nin cümle içinde küçük harfle yazılması (Almanca hariç). Tasarım atölyesi ayrı ekip tarafından geliştirildiği için atölyeyle ilgili maddeler "atölye ekibine öneri" olarak yazıldı.
