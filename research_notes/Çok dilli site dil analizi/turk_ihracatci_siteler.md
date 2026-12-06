# Türk ihracatçı / B2B üretici sitelerinde dil sayısı (benchmark, Aralık 2026)

Yöntem: 6 Aralık 2026'da her sitenin ana sayfası `curl` ile indirildi. Bulunan `hreflang` etiketleri, dil alt klasörlü bağlantılar (/en/, /ar/…) ve dil değiştiricideki etiketler (EN/TR/Deutsch…) çıkarıldı. Belirsiz kalan siteler ayrıca WebFetch ile açıldı. Sayılan şey **site üzerinde gerçekten bulunan dil**. Ülke sayısı ayrı tutuldu (örneğin en-ng ve en-ke tek dil "en" sayıldı). Kısıtlar: (a) yalnızca ana sayfa incelendi, alt sayfaların hepsinin çevrilip çevrilmediği denetlenmedi; (b) JS ile yüklenen bazı değiştiriciler statik HTML'de görünmeyebilir, bu yüzden 2 dil görünen bazı siteler gerçekte daha fazla dile sahip olabilir; (c) Cloudflare korumalı siteler (403/503) doğrulanamadı ve tabloya alınmadı.

## 1. Doğrulanmış site tablosu (48 site)

### Takeaway
Doğrulanabilen 48 Türk ihracatçı sitenin %58'i (28 site) yalnızca **TR+EN** sunuyor. Medyan 2 dil, ortalama 3,2 dil. 3 veya daha fazla dil sunan 19 sitede medyan 5, ortalama 5,1 dil. Örneklemde **10 dile ulaşan site yok**: en yüksek Hayat Kimya (9 dil, ülke-dil kombinasyonlu) ve Kastamonu Entegre (8 dil).

### Cited Findings
Kaynak sütunu sitenin kendisidir. Uygulama sütunundaki "hreflang" ifadesi, ana sayfada `<link rel="alternate" hreflang>` etiketlerinin bulunduğunu gösterir.

| # | Firma | Sektör | Alan adı | Dil sayısı | Diller | Uygulama / not |
|---|---|---|---|---|---|---|
| 1 | Hayat Kimya | Hijyen / FMCG (ıslak mendil, kağıt, deterjan) | [hayatkimya.com](https://www.hayatkimya.com/) | 9 | tr, en, ar, fr, ru, bg, fa, th, vi | Ülke-dil alt klasörleri: /en-tr/, /en-ng/, /en-ke/, /en-my/, /en-pk/, /ar-eg/, /ar-dz/, /ar-ma/, /fr-dz/, /fr-ma/, /ru-ru/, /bg-bg/, /fa-ir/, /th-th/, /vi-vn/ (15 pazar sitesi) |
| 2 | Kastamonu Entegre | Ahşap panel | [kastamonuentegre.com](https://www.kastamonuentegre.com/) | 8 | en, tr, bg, ro, ru, it, fr, es | Ülke_dil klasörleri (/tr_tr/, /bg_bg/, /ro_ro/, /it_it/…) + hreflang; her ülkenin İngilizce sürümü de var |
| 3 | Selpak (Eczacıbaşı) | Kağıt / tissue | [selpak.com.tr](https://www.selpak.com.tr/) | 7 | tr, en, ar, fr, ru, uk, bg | /xx/ alt klasörleri; değiştiricide TR/EN/AR/FR/RU/UK/BG |
| 4 | Korkmaz | Mutfak eşyası | [korkmaz.com.tr](https://www.korkmaz.com.tr/) | 7 | tr, de, en, fr, it, ru, es | Değiştirici JS ile çalışıyor (`javascript:void(0)`); hreflang sadece tr |
| 5 | Empero | Endüstriyel mutfak / HoReCa ekipmanı | [empero.com.tr](https://www.empero.com.tr/) | 6 | tr, en, de, ru, fr, ar | Değiştirici etiketleri; hreflang yok |
| 6 | VitrA (Eczacıbaşı) | Banyo / seramik | [vitra.com.tr](https://www.vitra.com.tr/) | 6 | tr, en, de, fr, it, ru | hreflang: tr, en, en-gb, en-in, de-de, fr-fr, it-it, ru-ru (ülke siteleri) |
| 7 | Eczacıbaşı Profesyonel | Profesyonel hijyen (HoReCa, kurum) | [eczacibasiprofesyonel.com](https://www.eczacibasiprofesyonel.com/) | 5 | tr, en, fr, ru, ar | /en/, /fr/, /ru/, /ar/ + hreflang, TR alt alan adında |
| 8 | Pakten | Hijyen ürünleri (Gaziantep) | [pakten.com.tr](https://www.pakten.com.tr/) | 5 | tr, en, fr, ru, ar | /en, /fr, /ru, /ar alt klasörleri |
| 9 | Kale Kilit | Kilit / yapı donanımı | [kalekilit.com.tr](https://www.kalekilit.com.tr/) | 5 | tr, en, fr, ru, ar | Alt klasör + hreflang |
| 10 | Polibak | Ambalaj filmi (BOPP) | [polibak.com](https://www.polibak.com/) | 5 | tr, en, de, es, it | Alt klasör + hreflang |
| 11 | Flormar | Kozmetik | [flormar.com](https://www.flormar.com/) | 5 | tr, en, es, de, ar | Ülke + dil seçici: Türkiye, Global, İspanya, Almanya, UK, Irak, BAE, S. Arabistan |
| 12 | Lila Kağıt | Kağıt / tissue | [lilakagit.com](https://www.lilakagit.com/) | 4 | tr, en, fr, ar | Alt klasör + hreflang |
| 13 | Sevinçler Group | Islak mendil / hijyen (private label) | [sevinclergroup.com](https://www.sevinclergroup.com/) | 4 | tr, en, ru, fr | /en/index.html, /ru/…, /fr/… |
| 14 | Bak Ambalaj | Esnek ambalaj | [bakambalaj.com.tr](https://www.bakambalaj.com.tr/) | 4 | tr, en, de, fr | Alt klasör + hreflang |
| 15 | Suracup | Kağıt bardak / HoReCa ambalaj | [suracup.com](https://www.suracup.com/) | 4 | tr, en, ar, ru | hreflang bölgesel: tr-tr, en-gb, ar-ae, ru-ru |
| 16 | Oba Makarna | Gıda | [obamakarna.com.tr](https://www.obamakarna.com.tr/) | 4 | tr, en, ar, fr | Değiştirici etiketleri |
| 17 | Ekoroll | Kağıt ambalaj (HoReCa / food service) | [ekoroll.com](https://www.ekoroll.com/) | 3 | en, tr, de | Alt klasör + hreflang; birincil dil EN |
| 18 | Taha Kimya | Islak mendil / kozmetik private label | [tahakimya.com](https://www.tahakimya.com/) | 3 | tr, en, ar | /tr/, /en/; Arapça bağlantı `#` (sayfa hazır olmayabilir) |
| 19 | Torku | Gıda | [torku.com.tr](https://www.torku.com.tr/) | 3 | tr, en, ar | Alt klasör + hreflang |
| 20 | Sapro | Islak mendil (OEM) | [sapro.com.tr](https://www.sapro.com.tr/) | 2 | en, tr | /en/ ağırlıklı (52 bağlantı) |
| 21 | Papia (Hayat) | Kağıt / tissue | [papia.com.tr](https://www.papia.com.tr/) | 2 | tr, en | / ve /en |
| 22 | Kipaş | Tekstil / kağıt holding | [kipas.com.tr](https://www.kipas.com.tr/) | 2 | tr, en | /en + hreflang |
| 23 | Dalan Kimya | Sabun / kozmetik | [dalan.com.tr](https://www.dalan.com.tr/) | 2 | tr, en | hreflang |
| 24 | Evyap | Kozmetik / hijyen | [evyap.com](https://www.evyap.com/) | 2 | tr, en | /tr, /en |
| 25 | Dermokil | Kozmetik | [dermokil.com.tr](https://www.dermokil.com.tr/) | 2 | tr, en | hreflang |
| 26 | Eyüp Sabri Tuncer | Kolonya / kozmetik | [eyupsabrituncer.com](https://www.eyupsabrituncer.com/) | 2 | tr, en | hreflang tr-TR, en-US, /en/ |
| 27 | Koroplast | Ev plastikleri / poşet | [koroplast.com](https://www.koroplast.com/) | 2 | tr, en | /en + hreflang |
| 28 | Duran Doğan | Ambalaj baskı | [durandogan.com](https://www.durandogan.com/) | 2 | tr, en | hreflang |
| 29 | Menderes Tekstil | Ev tekstili | [menderes.com](https://www.menderes.com/) | 2 | tr, en | /tr/, /en/ |
| 30 | Özdilek | Ev tekstili / havlu | [ozdilek.com.tr](https://www.ozdilek.com.tr/) | 2 | tr, en | /tr/, /en/ |
| 31 | Yeşim Tekstil | Hazır giyim | [yesim.com](https://www.yesim.com/) | 2 | tr, en | /lang/tr, /lang/en (oturum tabanlı) |
| 32 | Öztiryakiler | HoReCa ekipmanı | [oztiryakiler.com.tr](https://www.oztiryakiler.com.tr/) | 2 | tr, en | EN ayrı alan adında: ozti.com |
| 33 | İnoksan | HoReCa ekipmanı | [inoksan.com.tr](https://www.inoksan.com.tr/) | 2 | tr, en | /en + hreflang |
| 34 | Arzum | Küçük ev aletleri | [arzum.com.tr](https://www.arzum.com.tr/) | 2 | tr, en | hreflang |
| 35 | Baymak | Isıtma | [baymak.com.tr](https://www.baymak.com.tr/) | 2 | tr, en | hreflang |
| 36 | E.C.A. | Isıtma / vitrifiye | [eca.com.tr](https://www.eca.com.tr/) | 2 | tr, en | Değiştirici |
| 37 | Arçelik (kurumsal) | Beyaz eşya | [arcelikglobal.com](https://www.arcelikglobal.com/) | 2 | tr, en | /en/ |
| 38 | Eczacıbaşı Holding | Holding | [eczacibasi.com.tr](https://www.eczacibasi.com.tr/) | 2 | tr, en | hreflang |
| 39 | Eti | Gıda | [etietieti.com](https://www.etietieti.com/) | 2 | tr, en | "Global" menüsü; ülke klasörleri İngilizce: /ro-en/, /pl-en/, /az-en/, /iq-en/ |
| 40 | Koska | Gıda (helva/lokum) | [koska.com](https://www.koska.com/) | 2 | tr, en | /tr/, /en |
| 41 | Pınar | Gıda | [pinar.com.tr](https://www.pinar.com.tr/) | 2 | tr, en | EN alt alan adında: eng.pinar.com.tr |
| 42 | Kervan Gıda | Gıda (şekerleme) | [kervangida.com](https://www.kervangida.com/) | 2 | tr, en | /en |
| 43 | Pakmaya | Gıda (maya) | [pakmaya.com](https://www.pakmaya.com/) | 2 | en, tr | /en/ ağırlıklı |
| 44 | Tukaş | Gıda | [tukas.com.tr](https://www.tukas.com.tr/) | 2 | tr, en | Değiştirici |
| 45 | Duru Bulgur | Gıda | [durubulgur.com](https://www.durubulgur.com/) | 2 | tr, en | /en/ |
| 46 | Bifa | Gıda (bisküvi) | [bifa.com.tr](https://www.bifa.com.tr/) | 2 | tr, en | hreflang tr-TR, en-US |
| 47 | Kütahya Porselen | Porselen / sofra | [kutahyaporselen.com](https://kutahyaporselen.com/) | 2 | tr, en | /tr, /en (e-ticaret ağırlıklı) |
| 48 | Bosphorus Leather | Deri giyim (DTC ihracat) | [bosphorusleather.com](https://www.bosphorusleather.com/) | 1 | en | Shopify; dil seçici yok, 200+ ülke/para birimi seçici (hreflang en, en-AE, en-CA) |

Ek gözlemler:
- Yurt içi perakende odaklı siteler yalnızca Türkçe görünüyor (ihracat sitesi olmadıkları için istatistiğe alınmadı): Karaca (karaca.com), Emsan, Hisar, Dağı, Tadım, Sinbo, English Home. Mopak (mopak.com.tr) ana sayfasında dil seçici görülmedi; CMS verisinde yalnızca footer için `en-us` alternatifi var.
- Doğrulanamayanlar (Cloudflare 403/503 veya bağlantı hatası): Şişecam, Paşabahçe, Ülker, Vestel (vestel.com), Taç, Şölen, Ancpack (ıslak havlu, Kayseri), Eruslu (eruslu.com satılık alan adı). Bu siteler tabloya alınmadı, dil sayıları bilinmiyor.
- Sektör ipuçları: dizin kayıtlarına göre Sapro'nun satışlarının yaklaşık %75'i Avrupa'ya private label ([Nonwovens Industry / SourceReady özetleri](https://www.sourceready.com/supplier/detail/sapro-temizlik-urunleri)), yine de sitesi yalnızca EN+TR. Ancpack ana ürününü "refreshing towel" olarak listeliyor ([ExportHub](https://www.exporthub.com/ancpack/)). Siteye erişilemedi.

### Inferences
- Türk ihracatçılarında varsayılan model **TR+EN**. Büyük markalar bile (Arçelik kurumsal, Eti, Pınar, Koska) genellikle dili artırmak yerine ülke sitelerine ya da distribütörlere yaslanıyor.
- Hijyen / kağıt / HoReCa kümesinde (Hayat, Selpak, Eczacıbaşı Profesyonel, Pakten, Lila, Sevinçler, Suracup, Empero, Taha) dil sayısı genel örneklemden belirgin şekilde yüksek: bu 9 sitede ortalama ~5,2 dil. Sektörün ihracat haritası (MENA, BDT, Afrika, Balkanlar) siteye yansıyor.
- HijyenLab'ın 10 dili, doğrulanan örneklemin tamamının üzerinde. Bu kendi başına sorun değil, ancak "akranlar ne yapıyor" sorusunun cevabı 4–7 dil.

### Gaps
- Ana sayfası JS ile render edilen sitelerde (Flormar, Korkmaz) dil başına içerik derinliği doğrulanamadı.
- Cloudflare korumalı büyük ihracatçılar (Şişecam, Paşabahçe, Ülker, Vestel) ölçülemedi. Bu markaların genellikle çok ülkeli siteleri olduğu bilinse de dil listeleri doğrulanmadı.
- Doğrudan rakip olan logolu ıslak havlu / oshibori KOBİ'lerinin (Ancpack vb.) sitelerine erişilemedi ya da alan adları bulunamadı.

## 2. Özet istatistikler ve dil frekansı

### Takeaway
48 sitenin hepsinde **en**, 47'sinde **tr** var. Çekirdeğin ötesindeki sıra şöyle: **fr (13) ≈ ar (12) ≈ ru (11) > de (7) > es (4) = it (4) > bg (3) > uk, ro, fa, th, vi (1'er)**. Örneklemde **el (Yunanca) hiç görülmedi**. **ro** yalnızca Kastamonu Entegre'de, **bg** ise yalnızca Hayat, Selpak ve Kastamonu'da var. pl, nl, pt, az, ka, he, zh, ja, ko, hu, cs, sr, sq, mk, uz ve kk için örneklemde hiçbir dil sürümü bulunamadı. Eti'nin /pl-en/ ve /az-en/ klasörleri ülke klasörü olup içerikleri İngilizce.

### Cited Findings
(Tüm veriler bölüm 1'deki tablodan hesaplandı, kaynak sitelerin kendisidir.)
- n = 48 site. Ortalama dil sayısı 3,21, medyan 2, en yüksek 9 (Hayat Kimya), en düşük 1 (Bosphorus Leather).
- Dağılım: 1 dil, 1 site; 2 dil, 28 site; 3 dil, 3 site; 4 dil, 5 site; 5 dil, 5 site; 6 dil, 2 site; 7 dil, 2 site; 8 dil, 1 site; 9 dil, 1 site; 10 veya daha fazla dil, 0 site.
- 3 veya daha fazla dilli alt küme (n = 19): ortalama 5,11, medyan 5.
- Dil frekansı (48 site içinde): en 48, tr 47, fr 13, ar 12, ru 11, de 7, es 4, it 4, bg 3, uk 1 (Selpak), ro 1 (Kastamonu), fa 1, th 1, vi 1 (Hayat).
- Çok dilli 19 sitede en sık görülen kombinasyon "tr, en + fr/ar/ru" üçlüsü: Eczacıbaşı Profesyonel, Pakten ve Kale Kilit'te tam olarak tr-en-fr-ru-ar var. Bu, hijyen ihracatçılarının MENA, Fransızca konuşulan Afrika ve BDT eksenini yansıtıyor.
- Almanca (de) daha çok Avrupa'ya ambalaj, ekipman ve ev ürünü satanlarda görülüyor: Bak, Polibak, Ekoroll, Empero, VitrA, Korkmaz, Flormar.
- Uygulama yöntemleri: en yaygın yöntem **/xx/ alt klasör** (Selpak, Eczacıbaşı Profesyonel, Lila, Pakten, Bak, Polibak, Kale Kilit, Torku ve diğerleri). **Ülke-dil klasörü** (/ar-eg/, /tr_tr/) Hayat, Kastamonu ve Eti'de kullanılıyor. **Ayrı alan adı veya alt alan adı** Öztiryakiler (ozti.com), Pınar (eng.pinar.com.tr) ve Eczacıbaşı Profesyonel'in TR sürümünde görülüyor. **JS ile dil değiştirme** Korkmaz ve Flormar'da var. **Shopify ülke/para birimi seçicisi** Bosphorus Leather'da kullanılıyor. WPML izi yalnızca Bosphorus Leather ve Dağı'da görüldü. Weglot, Polylang ve TranslatePress izine rastlanmadı.
- Hreflang kullanımı tutarsız. Korkmaz 7 dile rağmen yalnızca `tr` hreflang veriyor, Empero, Oba ve Flormar'da ise hreflang yok.

### Inferences
- HijyenLab'ın 10 dili (tr, en, de, fr, es, ru, ro, ar, el, bg), örneklemdeki en kapsamlı Türk ihracatçı sitesinden (9) bile fazla. Akranların çekirdek seti olan **tr, en, fr, ar, ru** HijyenLab'da zaten mevcut. **de** ve **es** de akranlarda var.
- **el** akran örnekleminde hiç yok, **ro** ve **bg** ise nadir. Bu üç dil yalnızca HijyenLab'ın kendi hedef pazar verisi (Yunanistan, Romanya, Bulgaristan siparişleri ya da arama trafiği) haklı çıkarıyorsa tutulmalı. Aksi halde bakım yükü en az getiri sağlayan diller bunlar olabilir.
- Akranlarda eksik olup HijyenLab'da da olmayan ve potansiyel taşıyan diller sınırlı. **uk** (Selpak) ve **it** (Polibak, Korkmaz, VitrA, Kastamonu) görülüyor. **az, ka, fa** gibi yakın pazar dilleri yalnızca Hayat'ta (fa) çıktı. Bu sonuç, akranlarda yaygın bir eksik dil olmadığını gösteriyor.
- Gözlem: daha önce scratchpad'e indirilmiş eski bir hijyenlab.com ana sayfa kopyasında (tarihi belirsiz) hreflang yalnızca tr, en, de, fr, es, ru, ro, ar dillerini içeriyordu, yani el ve bg yoktu. Canlı sitede hreflang setinin 10 dili kapsayıp kapsamadığı ayrıca kontrol edilmeli.

### Gaps
- Örneklem ana sayfa düzeyinde ölçüldü. Dil başına çevrilmiş sayfa oranı (kısmi çeviri) ölçülmedi.
- Rakip ıslak havlu / oshibori üreticilerinin çoğu doğrulanamadığı için en yakın akran kümesi küçük (9 hijyen/kağıt/HoReCa sitesi).
- Trafik ya da dönüşüm verisi olmadığı için "dil sayısı ve performans" ilişkisi kurulamadı.
