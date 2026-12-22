# Volga Interactive: Tasarım Atölyesi denetimi (22 Aralık 2026)

## Kimiz

- **Volga Interactive**: Rusça ve Bulgarca pazar, Kiril yazı (Rusça ve Bulgarcanın alfabesi) denetçisi. Bakış açımız: Moskova'daki bir otel ya da Varna'daki bir restoran atölyeyi açtığında metin doğal mı, sayı ve ölçü biçimi doğru mu, Kiril harfler düzgün görünüyor mu, iletişim kanalı bu pazara uygun mu, kurallardaki sayı ve süreler doğru mu?
- Kurulun önceki altı site denetimine katıldık. Atölyeye ilk kez bu turda bakıyoruz.

## Nasıl denetledik

- **Ortam:** yerel önizleme kopyası (`wt-pages/cok-dil/`, canlı önizleme adresiyle aynı). Dış istekler tarayıcı yardımcısıyla (`d5/ac.js`) kesildi. Gerçek talep gitmedi, WhatsApp bağlantıları yakalandı ama açılmadı.
- **Adresler:** doğrudan `cok-dil/?lang=ru`, `?lang=bg`, karşılaştırma için `?lang=tr`; ürün olarak `&urun=OSHIBORI`; ana sitedeki çerçeve (iframe, sayfanın içinde açılan küçük pencere) `ana-sayfa/ru/#hl-atolye-uygulama` ve `ana-sayfa/bg/#hl-atolye-uygulama` (çerçeve `cok-dil/yd/?lang=..` açıyor).
- **Cihazlar:** telefon 390×844 ve 360×740, tablet 768×1024, masaüstü 1280×800/900. Tarayıcı dili hem `en-US` hem `ru-RU` / `bg-BG` olarak denendi.
- **Test logoları (kendimiz ürettik):** `TESTCO` (Latin) PNG, `ТЕСТКО` (Kiril, kırmızı) PNG, şeffaf zeminli `ГОСТИНИЦА` PNG, Kiril yazılı SVG, çok küçük 40×14 px PNG.
- **Akış:** logo yükle → yerleşim → arka yüz (Kiril adres, «Ёлка», ЪЫЬ harfleri) → koku (hazır + "Другое / Друго") → teklif formu (koli sayısı 1, 10, 36, 37, 72) → WhatsApp metni → PNG/PDF indirme → numune formu → taslak + sayfa yenileme → tarayıcı geri tuşu → tekrar sipariş bağlantısı → görselsiz teklif yolu.
- **Ölçümler:** ekranda görünen Türkçe kalıntı taraması (metin + `placeholder` yani kutunun içindeki soluk örnek yazı), `ru.js` ve `bg.js` sözlüklerinin (1.753 dizge) taranması, Chrome'un "bu yazı hangi yazı tipiyle çizildi" ölçümü (`CSS.getPlatformFontsForNode`), sayfa kayması (CLS: içerik yüklenirken yer değiştirme puanı), yana taşma, çerçeve yüksekliği, indirilen PDF'in görüntüye çevrilmesi.
- **Kanıt klasörü:** `/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/d7/ss/volga/` (aşağıda `ss/`). Betikler ve indirilen dosyalar: `.../scratchpad/d7/volga/` (indirilenler `dl/` altında).

## 9 Aralık bulguları bugün (önce → sonra)

Yalnız Rusça/Bulgarca akışta doğrudan denediğimiz bulgular. TR'ye özgü olanlar (Y7, O1, O2, O9, O11, D5, D9), Arapça (O10) ve erişilebilirlik ayrıntıları (D1–D4) diğer denetçilere bırakıldı.

| Kod | 9 Aralık | Bugün (RU/BG) | Durum | Kanıt |
|---|---|---|---|---|
| K1 | Oshibori özel koku minimumu YD'de 2 palet (yanlış) | RU oshibori: "минимум 1 паллет (36 коробок = 9 000 шт.)", düğme "Установить 36 коробок (1 паллет)". BG: "поне 1 палет (36 кашона = 9000 бр.)". Diğer ürünlerde RU "2 паллеты (72 коробки = 28 800 шт.)", BG "2 палета (72 кашона = 28 800 бр.)". Kurala uygun. | Düzeldi | `ss/ru-390-OSHIBORI-3koku-other.png`, `ss/bg-390-OSHIBORI-3koku-other.txt`, `ss/ru-390-def-3koku-other.txt` |
| Y1 | YD düğmesi "20 000 шт. (50 koli)", metin 2 palet | Düğme artık koli/palet diliyle konuşuyor ve metinle aynı; "koli" kalıntısı yok. | Düzeldi | `ss/ru-koku-kirp.png` |
| Y2 | "1 renk", "Koku:", "koli" Türkçe kalmış | Görselsiz yol: RU "1 цвет / 2 цвета / 3 цвета", BG "1 цвят / 2 цвята / 3 цвята" (çoğul ekleri bile doğru). Teklifte "Аромат: Цветок Flambeau". **Ama** yeni Türkçe kalıntılar var: arka yüz renk düğmesi "Renk 1", örnek yazılar "@isletmeniz", "www.ornek.com", indirilen PDF'te "Rulo Islak Havlu", tekrar siparişte "Koku: Limon" (bkz. V3, V4, V9). | Kısmen | `ss/ru-k7-renk.png`, `ss/bg-arka-renk1.png`, `ss/ru-pdf-onizleme.png`, `ss/tekrar-ru.png` |
| Y3 | Geri tuşu atölyeden çıkarıyordu | RU ve BG: teklif → Geri → "Аромат" adımı → Geri → "Дизайн" (logo duruyor) → Geri → önceki sayfa. | Düzeldi | `volga/k6.js` çıktısı (BACK1/BACK2/BACK3) |
| Y4 | Açılışta zıplama (CLS 1,23 masaüstü) | RU 390: 0,000; BG 390: 0,000; RU 1280: 0,000 (TR 390: 0,025). | Düzeldi | `volga/k18.js` çıktısı |
| Y5 | 159 istek, 2,3 MB | RU açılışta 17 istek. Dosyaların sıkıştırılmamış toplamı yaklaşık 2,3 MB; bunun 261 KB'ı tek başına `i18n/ru.js` (bütün sözlük, Kiril harf iki bayt tuttuğu için İngilizceden %40 büyük). İstek sayısı çok iyileşti; toplam ağırlık sunucu sıkıştırmasına bağlı, önizlemede ölçülemedi. | Kısmen | `volga/k18.js` çıktısı |
| Y6 | Çerçeve sabit yükseklik, telefonda çift kaydırma | `ana-sayfa/ru/` 390 px: çerçeve 717 px, içerik teklif adımında 2.235 px. BG 360 px: çerçeve 629 px, içerik 1.293 px. Telefonda çerçevenin altında atölyenin "Нужна помощь?" çubuğu, onun altında ana sitenin "Продолжить просмотр" düğmesi ve "Открыть … на весь экран" bağlantısı üst üste biniyor. | Duruyor | `ss/iframe-ru-390.png`, `ss/iframe-teklif-ru-390.png` |
| O3 | Sayı biçimi ve tekil/çoğul hataları | RU "14 400", "28 800", "9 000 шт." doğru boşluklu; BG "9000 бр." / "28 800 бр." Bulgar kuralına uygun. Kalan: BG "**1 кашона**" (doğrusu "1 кашон"), tekrar siparişte "8.000" (Türk biçimi). | Kısmen | `ss/bg-k6-1koli.png`, `ss/tekrar-ru.png` |
| O4 | "İstatistiğe kaydedildiği doğrulanamadı" gibi iç mesajlar | RU/BG akışında bu tür mesaj görmedik (tüm ekran metinleri tarandı). | Düzeldi | `ss/*-4teklif.txt` |
| O5 | Taslakla yenilemede yanlış "Ürün değişti" uyarısı ve iki onay düğmesi | RU/BG'de aynen duruyor ("Продукт изменён…", iki onay düğmesi, teklif yerine tasarım adımı). Üstelik yabancı dil formunda yazılanlar **kayboluyor** (firma adı boş, koli 40 → 36). TR'de firma adı ve adet korunuyor. | Kötüleşti (YD) | `ss/ru-taslak-yenile.png`, `volga/k15.js` ve `k15tr.js` çıktısı |
| O7 | YD koli alanı minimumun altına iniyor, uyarı yok | 10 koli: "Это меньше 1 паллеты (36 коробок). Можно объединить заказ с другими товарами…" kırmızı uyarısı çıkıyor. Ama 1 koli de girilebiliyor ve form gönderime açılıyor; kural "tek koli satış yok". | Kısmen | `ss/bg-k6-1koli.png`, `ss/bg-1koli-gonder.png` |
| D7 | Ülke tarayıcı diline göre kendiliğinden seçiliyor | Rusça sayfa + İngilizce tarayıcı: ülke "Соединенные Штаты" seçili geliyor ve WhatsApp metnine "Страна: Соединенные Штаты" yazılıyor. `ru-RU` tarayıcıda Россия, `bg-BG`'de България geliyor. | Duruyor | `volga/k5.js` çıktısı (country default) |
| D8 | Çerçevede atölye kendi şirket başlığını tekrar gösteriyor | `ana-sayfa/ru/` çerçevesinde başlık yok, akış doğrudan adımlarla başlıyor. | Düzeldi | `ss/iframe-ru-390.png` |
| D10 | "Diğer"de iki daire yan yana | "Другое" kartında tek radyo düğmesi var. | Düzeldi | `ss/ru-koku-kirp.png` |
| D11 | Konsolda "eksik çeviri" uyarıları | RU/BG doğrudan adreste 2, çerçevede 5 uyarı ("KDV HARİÇ", "Türkiye geneli · Bodrum teslimatta ücretsiz" …). Bunlar TR fiyat dizgeleri ve ekranda görünmüyor; ama ekranda görünen "Renk 1", "@isletmeniz" bu listede yok, yani konsol kontrolü kalıntıları yakalamıyor. | Kısmen | `volga/k12.js` çıktısı |

## Yeni bulgular

Kısaltma: **V** = Volga bulgusu.

### Yüksek

- **V1 · Yabancı dilde telefon düğmesi her ekranda (kural ihlali).**
  - Nerede: `cok-dil/?lang=ru` ve `?lang=bg`, her adım; ana sitedeki çerçevede de (`ana-sayfa/ru/`).
  - Kanıt: alttaki sabit "Нужна помощь? / Нуждаете ли се от помощ?" çubuğunda telefon düğmesi `tel:+905425699869`, erişilebilir adı "Позвонить в HijyenLab: **0 (542) 569 98 69**". Kural: yabancı dillerde iletişim e-posta ile, telefon yalnız altbilgide (KARARLAR.md: "yabancı dillerde telefon EKLENMEZ", 18.12.2026 teyidi). Numara da Türkiye içi biçimde ("0 (542)"); yurt dışından bu biçimle aranamaz. `ss/ilk-ru-390.png`, `ss/iframe-teklif-ru-390.png`.
  - Öneri: YD'de sabit çubuktaki telefon düğmesini kaldırın, yerine "Написать на e-mail / Пишете ни по имейл" (`mailto:info@hijyenlab.com`, konu satırı hazır) koyun. Altbilgide kalacak numara "+90 542 569 98 69" biçiminde yazılsın.

- **V2 · Numune formu yabancı dilde yalnız WhatsApp ile çalışıyor; ülke ve e-posta sorulmuyor.**
  - Nerede: `?lang=ru` / `?lang=bg` → "Запросите бесплатный образец / Поискайте безплатни мостри".
  - Kanıt: alanlar yalnız ad, telefon, adres, ürün, koku. Tek düğme "Отправить через WhatsApp" / "Изпратете в WhatsApp"; e-posta yolu yok, ülke alanı yok. Yakalanan mesaj: `wa.me/905425699869?text=Здравствуйте, хочу запросить бесплатный образец. … Телефон: +7 495 000 00 00 …`. Kural yabancı dilde e-postayı birinci kanal sayıyor. Pazar notu: kamuya açık haberlere göre Rusya'da WhatsApp 2025'ten beri kısıtlanıyor; Bulgaristan'da en yaygın uygulama Viber. Yani RU/BG müşterisi için tek yolun WhatsApp olması talebi kaybettirebilir. Teklif formunun gönderim hatası metni de aynı yere yönlendiriyor: "Форма запроса сейчас недоступна. Напишите нам в WhatsApp." (`ss/ru-390-def-6gonder.png`; hata önizlemede sunucu olmadığı için çıktı, ama metin canlıda da aynı). `ss/ru-numune-wa.png`, `volga/k11b.js` çıktısı.
  - Öneri: YD numune formuna "Страна / Държава" ve "Эл. почта / Имейл" alanı ekleyin, ana düğme e-posta ile gönderim (ya da sunucuya kayıt) olsun, WhatsApp ikinci seçenek kalsın. Teklif formunun hata metni "Напишите нам на info@hijyenlab.com" desin.

### Orta

- **V3 · İndirilen PDF ve PNG adında Türkçe ürün adı ve Türkçe dosya adı.**
  - Nerede: tasarım adımı → "Поделиться / скачать" → "Скачать PDF" (RU), "Изтегли PDF" (BG).
  - Kanıt: PDF'in alt yazısı RU'da "Визуальный предпросмотр — не готов к печати · 25 × 30 cm **Rulo Islak Havlu**", oshiboride "· Oshibori · 22,5 × 24,5 cm **Pamuk Havlu**"; BG'de de "Rulo Islak Havlu". Dosya adı her dilde `HijyenLab-tasarim-onizleme.pdf/png`. Bu PDF müşterinin satın alma birimine iletilen belge olduğu için en çok görülen yerdir. `ss/ru-pdf-onizleme.png`, `ss/bg-pdf-onizleme.png`, `ss/pdf-osh-mendil.png`, `volga/dl/`.
  - Öneri: PDF/PNG alt yazısında ekranda görünen çevrilmiş ürün adını kullanın ("Свёрнутое влажное полотенце 25 × 30 см", "Навита мокра кърпа 25 × 30 см", "Осибори / Ошибори"). Dosya adını dile göre verin (ör. `HijyenLab-design-preview.pdf` ya da Latin harfle dil karşılığı).

- **V4 · Arka yüz adımında Türkçe kalıntılar ve Türkiye'ye göre örnekler.**
  - Nerede: `?lang=ru|bg` → logo → onayla → "Добавить текст или логотип на оборот" → "Дополнительный текст и его цвет".
  - Kanıt: renk düğmesi ve açılır listede "**Renk 1**" (RU ve BG). Kutu içi örnek yazılar Türkçe: Instagram "**@isletmeniz**", web "**www.ornek.com**", telefon "**+90 …**". Rus ya da Bulgar müşteri kendi numarasını yazarken "+90" görüyor. Bu kalıntılar Türkçe harf içermediği için konsoldaki eksik çeviri uyarısına da düşmüyor. `ss/bg-arka-renk1.png`, `ss/ru-k9-arka-kiril-kirp.png`, `volga/k8d.js` çıktısı.
  - Öneri: "Renk {n}" dizgesini sözlüğe ekleyin ("Цвет 1 / Цвят 1"). YD'de örnekleri dile göre verin: "@vashe_zavedenie", "www.primer.ru" / "www.primer.bg", telefon örneği "+7 … / +359 …" ya da yalnız "+…".

- **V5 · "Oshibori" Rusça ve Bulgarcada Latin harfle (kural ihlali), üstelik aynı akışta iki farklı yazım.**
  - Nerede: ürün seçici, tasarım/arka yüz/koku adımlarındaki ürün kartı, PDF.
  - Kanıt: ürün listesinde "**Oshibori** · Хлопковое полотенце 22,5 × 24,5 см" (BG "Oshibori · Памучна кърпа…"); teklif adımında ise "**Осибори (oshibori)** · Хлопковое…" ve numune formunda "Хлопковое полотенце Осибори (oshibori)". Sözlükte RU 9, BG 9 değer Latin "oshibori" içeriyor (ör. "Для oshibori с печатью выберите не менее 3 000 шт.", "Срокът за доставка на oshibori…"). Kural: Rusça "Осибори", Bulgarca "Ошибори". `ss/ilk-ru.txt`, `ss/teklif-osh-ru-360.png`, `volga/k3.js` çıktısı.
  - Öneri: RU/BG sözlüğünde bütün "Oshibori/oshibori" geçişlerini "Осибори" / "Ошибори" yapın. Parantezli "(oshibori)" eki kural yalnız Arapça için istediğinden RU/BG'den kaldırılabilir; arama için gerekiyorsa yalnız ürün listesinde bir kez kalsın.

- **V6 · Kiril harfler atölyede markanın yazı tipiyle değil, cihazın yedek yazı tipiyle çiziliyor; ana siteyle de uyumsuz.**
  - Nerede: `?lang=ru|bg` bütün ekranlar.
  - Kanıt: atölye yalnız Blinker yazı tipini yüklüyor; Blinker'ın Latin ve Latin-ek dosyalarında hiç Kiril harf yok (`assets/fonts/blinker-*.woff2`, Kiril karakter sayısı 0). Chrome ölçümü: ürün seçicide 27 Kiril harf "Liberation Sans" (Arial yerine geçen sistem yazı tipi), 11 rakam/Latin harf Blinker ile çiziliyor. Aynı satırda iki yazı tipi oluyor: "Цветок **Flambeau**", "Свёрнутое влажное полотенце **25 × 30**", "**1 кашона × 400 бр.**" satırları gözle görülür biçimde karışık. Ana site (`ana-sayfa/ru/`) ise Kiril için Commissioner yazı tipini yüklüyor (başlık: "Commissioner", özel yazı tipi). Yani ana sayfadan çerçeveye geçen müşteri iki farklı harf karakteri görüyor; Windows'ta Arial, Android'de Roboto, iPhone'da San Francisco'ya düşüyor. `ss/ru-390-def-1yukle.png`, `ss/bg-k6-1koli.png`, `ss/ru-koku-kirp.png`, `volga/k17.js` çıktısı.
  - Öneri: ana sitedeki `commissioner-cyrillic.woff2` ve `commissioner-cyrillic-ext.woff2` dosyalarını atölyeye de ekleyin ve `font-family: Blinker, Commissioner, Arial, sans-serif` yapın (ana sitenin atla bağlantısı zaten bu sırayı kullanıyor). Yalnız RU/BG/EL sayfası açıldığında inecek şekilde `unicode-range` ile verin.

- **V7 · Yabancı dilde taslak geri yüklenince teklif formuna yazılanlar kayboluyor.**
  - Nerede: `?lang=ru` → logo → "Сохранение черновика" açık → koku → teklif → firma "ООО «Тест»", ad "Иван", koli 40 → sayfayı yenile.
  - Kanıt: geri dönüşte adım "Дизайн", firma alanı boş, koli 36; ekranda ürün değişmediği hâlde "Продукт изменён. Проверьте размер…" ve iki ayrı onay düğmesi. Aynı deneme TR'de firma adı ("Test Otel") ve adet (8000) korunuyor. BG'de sonuç RU ile aynı. Taslak bölümü ise RU'da "Выбранные параметры, изображения, контактные данные и данные для предложения … 7 дней" saklandığını söylüyor; söz tutulmuyor. `ss/ru-taslak-yenile.png`, `volga/k15.js`, `volga/k15tr.js`.
  - Öneri: yabancı dil teklif alanlarını (`fqCompany`, `fqName`, `fqEmail`, `fqPhone`, `fqCountry`, `fqCartons`) taslağa ekleyin; yenilemede kalınan adıma dönün; "ürün değişti" uyarısını yalnız ürün gerçekten değiştiğinde gösterin.

- **V8 · Yabancı dilde tek koli talebi gönderilebiliyor (kuralla çelişiyor).**
  - Nerede: `?lang=bg` → teklif → "Брой кашони" = 1.
  - Kanıt: alan 1'i kabul ediyor ("1 кашона × 400 бр. = 400 бр. (0,03 палета)"), kırmızı uyarı çıkıyor ama zorunlu alanlar doldurulup onay kutusu işaretlenince "Изпратете заявката ми за оферта" düğmesi etkin oluyor (ölçüm: koli 1, ülke BG, onay işaretli → `fqSend.disabled = false`; 36 koliyle aynı sonuç). Kural: yurt dışında en az 1 palet, tek koli satış yok. Uyarı "можете да го комбинирате с други продукти на същия палет" diyor, ama form tek ürün alıyor; başka ürün ekleme yolu yok. `ss/bg-k6-1koli.png`, `ss/bg-1koli-gonder.png`, `volga/k6.js` çıktısı.
  - Öneri: ya 36'nın altındaki değeri gönderimde 36'ya yükseltin (TR'deki gibi ve bunu ekranda söyleyin), ya da gönderilirse talep metnine "karma palet için diğer ürünleri yazın" alanı ekleyin. "0,03 палета" gibi küsuratlı palet yerine "36 кашона = 1 палет" gösterin.

### Düşük

- **V9 · Tekrar sipariş ekranında Türkçe ve Türk sayı biçimi.** TR'de oluşan bağlantı `?lang=ru` ile açılınca: "Свёрнутое влажное полотенце 25 × 30 см · **Koku: Limon** · Прежнее количество: **8.000**"; WhatsApp metninde "Количество: 8.000". BG'de aynısı. Ayrıca kuraldaki "tekrar siparişte teslim 20 gün" bilgisi bu ekranda (hiçbir dilde) yok. Kanıt: `ss/tekrar-ru.png`, `ss/tekrar-bg.png`, `volga/k14.js`. Öneri: kutudaki satırı çeviri katmanından geçirin, adedi dilin sayı biçimiyle yazın, "Срок повторного заказа — около 20 дней / Повторна поръчка — около 20 дни" satırını ekleyin.
- **V10 · Bulgarcada santimetre Latin "cm".** BG sözlüğünde 26 ölçü "cm" ile yazılmış ("Навита мокра кърпа 25 × 30 cm"), hiç "см" yok; ana sitenin BG sayfası "20×25 см" kullanıyor, RU atölyesi de "см". Kanıt: `ss/ilk-bg-390.png`, sözlük taraması. Öneri: BG'de "cm" → "см".
- **V11 · Bulgarca dil bilgisi ve hitap tutarsızlığı.** "**1 кашона**" (tekil "1 кашон" olmalı); görselsiz yolda "Фон на опаковката: **Бяло / Цветна**" (фон eril: "Бял / Цветен"); aynı ekranda resmî "Потвърдете" ile samimi "**Задай** 36 кашона", "**Изтегли** PNG", "**Копирай** връзката" karışık; numune mesajı "искам да **поискам** безплатни мостри" (tekrar; "бих искал(а) безплатни мостри" daha doğal); başlıkta "влажни кърпи", ürün adlarında "мокри кърпи"; ısıtıcı aynı kutuda hem "уред за затопляне" hem "нагревател". Kanıt: `ss/bg-k6-1koli.png`, `volga/k7b.js`, `volga/k11b.js`, `ss/ilk-bg.txt`. Öneri: BG metinlerini tek hitap (resmî "Вие") ve tek terimle ("мокри кърпи", "нагревател") gözden geçirin.
- **V12 · Rusçada "паллет / паллета" karışık.** Aynı kutuda "36 коробок × 400 шт. = 14 400 шт. (**1 паллет**)" ve hemen altında "Минимальный заказ — **1 паллета**"; özel kokuda "минимум 1 паллет" ama "меньше 1 паллеты". İki biçim de sözlükte var, ama aynı ekranda ikisi birden özensiz görünüyor. Kanıt: `ss/ru-390-def-4teklif.txt`. Öneri: tek biçim seçin ("паллета", ana sitede de kullanılan).
- **V13 · Rusça sayfada ülke İngilizce tarayıcıya göre ABD seçiliyor** (D7'nin RU yüzü; yukarıdaki tabloda). Öneri: sayfa dili RU ise boş "Выберите страну" ile başlayın ya da tarayıcı ülkesi yerine sayfa dilinin ülkesini önerin ama seçimi zorunlu tutun.

**Önizlemede denenemedi:** teklif formunun gerçek kaydı (önizlemede sunucu yok; ekranda "Форма запроса сейчас недоступна" çıktı, bu bulgu sayılmadı, yalnız yönlendirme metni V2'ye alındı); arka yüz önizlemesi bu ortamda TR'de de çizilmedi, Kiril adresin pakete basılmış hâli görülemedi; gerçek iOS/Android yazı tipleri (yedek yazı tipi cihaza göre değişir).

## Güçlü yönler

- **Kurallardaki sayılar RU/BG'de doğru:** 1 palet = 36 koli, rulo 25×30'da 400 adet/koli ve 14 400 adet/palet, özel koku 2 palet (oshibori 1 palet, 9 000 adet), "Срок производства — 25 дней. Срок доставки будет указан в предложении.", numunede "стоимость доставки оплачивает получатель", numune kargo günü ve mesai saati yok. 9 Aralık'ın kritik bulgusu (K1) iki dilde de düzelmiş.
- **Rusça ve Bulgarca metin büyük ölçüde doğal ve eksiksiz:** 1.753 dizgelik sözlükte Latin-Kiril karışık kelime (ör. Latin "o" ile yazılmış Kiril kelime) yok; çoğul ekleri doğru ("1 цвет / 2 цвета", "72 коробки", "36 коробок"); Rusça sayılar boşluklu ("28 800"), Bulgarca dört haneli sayılar kurala uygun boşluksuz ("9000"). Ülke listesi Kiril alfabe sırasıyla ve tamamen çevrili.
- **Kiril logo kusursuz işleniyor:** `ТЕСТКО` ve şeffaf `ГОСТИНИЦА` logoları yaklaşık 7 sn'de pakete oturdu, harfler bozulmadı, PDF'te logo net. 360 px'te bile hiçbir RU/BG ekranda yana taşma yok.
- **Akış onarılmış:** geri tuşu adım adım çalışıyor, açılışta zıplama yok (CLS 0), "Другое" kartı ve koli/palet düğmesi tutarlı, görselsiz yolda Türkçe kalmamış.
- **WhatsApp mesajları temiz Rusça/Bulgarca:** ürün, koli, adet, koku, ülke, firma tek tek ve çevrili geliyor; kişisel bilgilerin otomatik gönderilmediği açıkça yazıyor.
- **Paylaş/indir panelinde e-posta seçeneği var** ("Отправить по e-mail" / "Изпрати по имейл"); yabancı dil kuralına uygun yol zaten mevcut, yalnız numune ve yardım çubuğuna taşınması gerekiyor.

## Puan

**7/10.**

- 9 Aralık'taki RU/BG'yi ilgilendiren ağır sorunların çoğu (K1, Y1, Y3, Y4, D10, görselsiz yoldaki Türkçe) düzelmiş; sayılar ve süreler kurallarla uyumlu.
- Puanı düşürenler: yabancı dilde telefon düğmesi ve WhatsApp'a dayalı numune formu (kullanıcının 18.12 kararına aykırı; Rusya ve Bulgaristan'da WhatsApp zayıf kanal), müşteriye giden PDF'te Türkçe ürün adı, arka yüzde "Renk 1" ve Türkçe örnekler, "Oshibori" Latin yazımı, Kiril harflerin marka yazı tipinde olmaması ve yabancı dil formunun taslakta kaybolması.

## Tek cümlelik görüş

Atölye Rusça ve Bulgarcada artık doğru sayıları, doğru minimumları ve büyük ölçüde doğal bir dili konuşuyor; ama telefon/WhatsApp'a dayanan iletişim, PDF'teki Türkçe ürün adı, arka yüzdeki Türkçe kalıntılar ve marka dışı Kiril yazı tipi düzeltilmeden RU/BG müşterisine tam güven veren bir araç sayılmaz.
