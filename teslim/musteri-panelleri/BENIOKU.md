# Müşteri panelleri (kaydırmalı referans bölümü)

Her müşteri tam ekran bir panel: müşterinin renginde zemin, arkada dev marka adı, önde mat paket.
Panellerin içinde her kaydırma (tekerlek, trackpad, parmak, klavye) tam bir panel ilerletir;
geçiş hep aynı 0,75 sn. Panellerin üstü ve altı normal kaydırılır.

## Dosyalar
- `musteri-panelleri.html`: bölümün HTML'i, sayfada istediğiniz yere koyun
- `musteri-panelleri.css`: stiller (tüm sınıflar `mp-` ile başlar, siteyle çakışmaz)
- `musteri-panelleri.js`: sayfanın sonunda bir kez yüklenir
- `img/`: 6 paket görseli (1200 px, webp)
- `ornek.html`: üstü ve altı olan bir sayfada çalışan örnek

## Gerekenler
- Inter yazı tipi (400, 500, 700, 800, 900). Sitede yoksa Google Fonts'tan eklenir.
- Sitenin sabit bir üst menüsü varsa paneller onun altında kalır. Menü saydamsa panel rengi arkadan görünür.

## Yeni müşteri eklemek
Bir `<section class="mp-panel">` bloğunu kopyalayın:
- `--g`: zemin (müşterinin rengi)
- `--wc`: dev yazı rengi (zeminin açık tonu)
- `--k`: alt yazı rengi
Paket görselini `img/` klasörüne koyun ve numaraları (01 / 06) güncelleyin.

## Kurallar
- Logolar orijinal renk ve biçimiyle kullanılır, değiştirilmez.
- Paketler mat.
- Müşteri logolarını herkese açık sitede kullanmadan önce müşteriden izin alınmalı.
