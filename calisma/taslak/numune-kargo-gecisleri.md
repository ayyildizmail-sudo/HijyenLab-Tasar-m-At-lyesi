# Numune kargo günü: sitede geçtiği yerler (derleme aşamasında temizlenecek)

Karar (11.12.2026): Numune kargo günü bilgisi sitede hiç yer almayacak. "Pazartesi günü kargoda", "en geç ertesi gün kargoda" ve diğer dillerdeki karşılıkları ("next business day", "nächsten Werktag" vb.) çıkacak. Yerine gün belirtmeyen sade bir ifade gelecek.

Ana sayfa taslağında (calisma/taslak/ana-sayfa-sade-tr.html) bu temizlik yapıldı. Aşağıdaki geçişler derleme hattındaki dosyalarda hâlâ duruyor.

## Kaynak dosyalar (metin buradan üretiliyor)
- numune/numune-bolumu.html: `.hl-kargo-gun` alanı ve cuma–pazar günlerinde metni "pazartesi günü" yapan gün betiği
- sss/sss-bolumu.html: "Ücretsiz numune alabilir miyim?" cevabı
- araclar/ceviri/metinler.json, 120. ve 124. kayıtlar, ve araclar/ceviri/{en,de,fr,es,ru,ro,ar,el,bg}.json içindeki karşılıkları
- yeni-sayfalar/ceviri/*.json, yeni-sayfalar/urun_sayfalari_uret.py ve yeni-sayfalar/{rulo,katli,mendil,oshibori,sicak-soguk}/kaynak-tr.html (+ en/de): ürün sayfaları
- blog/blog-taslak-tr.html, blog/blog-taslak-en.html, blog/yeni-yazilar-14-16-taslak-tr.html: blog yazıları
- İtalyanca: italyanca/ altındaki kaynaklar, derlenmiş hâli teslim/hijyenlab-ana-sayfa-it.html

## Derlenmiş dosyalar ve cümleler (teslim/)
Her dosyada bulunan cümle aşağıda. "(gün betiği)" satırı, sayfada cuma–pazar günlerinde metni değiştiren betik olduğunu gösterir.

## teslim/ar/hijyenlab-numune-bolumu.html
  - في يوم العمل التالي كحدّ أقصى
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/ar/hijyenlab-sss-bolumu.html
  - العينات مجانية وتُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/bg/hijyenlab-numune-bolumu.html
  - най-късно на следващия работен ден
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/blog-diller/ar/01-what-is-a-roll-wet-towel.html
  - تُشحن عينتكم المجانية في يوم العمل التالي كحدّ أقصى؛ وأرسلوا شعاركم عبر استوديو التصميم أو WhatsApp، فيكون تصمي
## teslim/blog-diller/ar/04-wet-wipe-and-wet-towel-sizes.html
  - يكفي أن تكتبوا المنتجات التي تهمّكم؛ تُشحن عيناتكم في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/blog-diller/ar/08-choosing-wet-towels-for-hotels-and-restaurants.html
  - في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/blog-diller/ar/14-wet-towel-fabric-spunlace-gsm.html
  - اطلبوا عيناتكم المجانية؛ تُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/blog-diller/de/01-was-ist-ein-feuchtes-rolltuch.html
  - Kostenlose Muster, Versand spätestens am nächsten Werktag (die Versandkosten trägt der Kunde); Ihren Verpackungsentwu
## teslim/blog-diller/de/04-groessen-erfrischungstuecher-feuchttuecher.html
  - Nennen Sie uns einfach die Produkte, die Sie interessieren; Ihre Muster gehen spätestens am nächsten Werktag in den Versand, die Versandkosten trägt der Kunde
## teslim/blog-diller/de/08-feuchttuecher-fuer-hotel-und-restaurant.html
  - gehen spätestens am nächsten Werktag in den Versand; die Versandkosten trägt der Kunde
## teslim/blog-diller/de/14-vliesstoff-spunlace-gsm-feuchttuecher.html
  - Fordern Sie Ihre kostenlosen Muster an: Versand spätestens am nächsten Werktag, die Versandkosten trägt der Kunde
## teslim/blog-diller/el/01-ti-einai-i-ygri-petseta-rolo.html
  - Δωρεάν δείγματα, που αποστέλλονται το αργότερα την επόμενη εργάσιμη (τα μεταφορικά βαρύνουν τον πελάτη)· στείλτε το λογότυπό σα
## teslim/blog-diller/el/04-diastaseis-ygron-mantilion-kai-petseton.html
  - Αρκεί να μας γράψετε τα προϊόντα που σας ενδιαφέρουν· τα δείγματα αποστέλλονται το αργότερα την επόμενη εργάσιμη και τα μεταφορικά βαρύνουν τον πελάτη
## teslim/blog-diller/el/08-epilogi-ygris-petsetas-gia-xenodocheia-estiatoria.html
  - σας αποστέλλονται το αργότερα την επόμενη εργάσιμη· τα μεταφορικά βαρύνουν τον πελάτη
## teslim/blog-diller/el/14-yfasma-ygris-petsetas-spunlace-gsm.html
  - Ζητήστε δωρεάν δείγματα· αποστέλλονται το αργότερα την επόμενη εργάσιμη και τα μεταφορικά βαρύνουν τον πελάτη
## teslim/blog-diller/en/01-what-is-a-roll-wet-towel.html
  - Free samples shipped by the next business day (shipping paid by the customer); send your logo and get you
## teslim/blog-diller/en/04-wet-wipe-and-wet-towel-sizes.html
  - Just tell us which products you are interested in; your samples are shipped by the next business day, and shipping is paid by the customer
## teslim/blog-diller/en/08-choosing-wet-towels-for-hotels-restaurants.html
  - are shipped by the next business day; shipping is paid by the customer
## teslim/blog-diller/en/14-wet-towel-fabric-nonwoven-spunlace-gsm.html
  - Request your free samples; they are shipped by the next business day, and shipping is paid by the customer
## teslim/blog-diller/es/01-que-es-una-toalla-humeda-en-rollo.html
  - Enviamos su muestra gratis a más tardar el siguiente día hábil (envío a cargo del cliente); envíenos su logotipo y en un p
## teslim/blog-diller/es/04-medidas-toallitas-y-toallas-humedas.html
  - Basta con indicarnos los productos que le interesan; enviamos sus muestras a más tardar el siguiente día hábil
## teslim/blog-diller/es/08-elegir-toallas-humedas-hotel-restaurante.html
  - a más tardar el siguiente día hábil; los gastos de envío corren a cargo del cliente
## teslim/blog-diller/es/14-tejido-toallas-humedas-spunlace-gramaje.html
  - Enviamos su muestra gratis a más tardar el siguiente día hábil (envío a cargo del cliente)
## teslim/blog-diller/fr/01-serviette-humide-en-rouleau-definition.html
  - Échantillons gratuits expédiés au plus tard le jour ouvré suivant (frais de port à la charge du client) ; envoyez votre logo
## teslim/blog-diller/fr/04-dimensions-lingettes-serviettes-humides.html
  - Indiquez-nous simplement les produits qui vous intéressent ; vos échantillons sont expédiés au plus tard le jour ouvré suivant, les frais de port étant à la charge du client
## teslim/blog-diller/fr/08-choisir-serviette-humide-hotel-restaurant.html
  - sont expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
## teslim/blog-diller/fr/14-non-tisse-spunlace-grammage.html
  - Demandez vos échantillons gratuits : expédiés au plus tard le jour ouvré suivant, frais de port à la charge du client
## teslim/blog-diller/it/01-cos-e-la-salvietta-rinfrescante-in-rotolo.html
  - Campioni gratuiti spediti entro il giorno lavorativo successivo (spedizione a carico del cliente); inviateci il vostro logo
## teslim/blog-diller/it/04-misure-di-salviettine-e-salviette-rinfrescanti.html
  - Basta indicarci i prodotti che vi interessano; i campioni vengono spediti entro il giorno lavorativo successivo e la spedizione è a carico del cliente
## teslim/blog-diller/it/08-scegliere-salviette-per-hotel-e-ristoranti.html
  - vengono spediti entro il giorno lavorativo successivo; la spedizione è a carico del cliente
## teslim/blog-diller/it/14-tessuto-salviette-non-tessuto-spunlace-gsm.html
  - Richiedete i vostri campioni gratuiti: vengono spediti entro il giorno lavorativo successivo e la spedizione è a carico del cliente
## teslim/blog-diller/ro/01-ce-este-servetelul-umed-rulou.html
  - Mostrele gratuite se expediază cel târziu în următoarea zi lucrătoare (transportul este suportat de client); designul ambalajului
## teslim/blog-diller/ro/04-dimensiuni-servetele-umede.html
  - Este suficient să ne spuneți ce produse vă interesează; mostrele se expediază cel târziu în următoarea zi lucrătoare, iar costul transportului este suportat de client
## teslim/blog-diller/ro/08-alegerea-servetelelor-umede-hotel-restaurant.html
  - se expediază cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/blog-diller/ro/14-material-servetele-umede-spunlace-gramaj.html
  - Mostrele gratuite se expediază cel târziu în următoarea zi lucrătoare (transportul este suportat de client)
## teslim/blog-diller/ru/01-chto-takoe-rulonnoe-vlazhnoe-polotence.html
  - Бесплатные образцы отправим не позднее следующего рабочего дня (доставку оплачивает заказчик); отправьте логотип через Диз
## teslim/blog-diller/ru/04-razmery-vlazhnyh-salfetok-i-polotenec.html
  - Достаточно написать, какие продукты Вас интересуют, — отправим образцы не позднее следующего рабочего дня
## teslim/blog-diller/ru/08-vybor-vlazhnyh-polotenec-dlya-oteley-i-restoranov.html
  - отправим не позднее следующего рабочего дня; доставку оплачивает заказчик
## teslim/blog-diller/ru/14-material-vlazhnyh-polotenec-spanleys-plotnost.html
  - Бесплатные образцы отправим не позднее следующего рабочего дня (доставку оплачивает заказчик)
## teslim/blog/01-rulo-islak-havlu-nedir.html
  - Ücretsiz numuneniz en geç ertesi gün kargoda; Tasarım Atölyesi’nde logonuzla fiyatınız anında, ambalaj görseliniz en
## teslim/blog/04-islak-mendil-islak-havlu-olculeri.html
  - İlgilendiğiniz ürünleri yazmanız yeterli; numuneleriniz en geç ertesi gün kargoda, kargo masrafı bizden
## teslim/blog/08-otel-restoran-islak-havlu-secimi.html
  - leriniz en geç ertesi gün kargoda, kargo masrafı bizden
## teslim/blog/14-islak-havlu-kumasi-spunlace-gsm.html
  - Ücretsiz numunenizi isteyin; en geç ertesi gün kargoda, kargo masrafı bizden
## teslim/de/hijyenlab-numune-bolumu.html
  - spätestens am nächsten Werktag
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/el/hijyenlab-numune-bolumu.html
  - το αργότερα την επόμενη εργάσιμη
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/en/hijyenlab-numune-bolumu.html
  - by the next business day
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/en/hijyenlab-sss-bolumu.html
  - The samples are free and shipped by the next business day; shipping is paid by the customer
## teslim/es/hijyenlab-numune-bolumu.html
  - a más tardar el siguiente día hábil
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/fr/hijyenlab-numune-bolumu.html
  - au plus tard le jour ouvré suivant
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/fr/hijyenlab-sss-bolumu.html
  - Les échantillons sont gratuits et expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
## teslim/hijyenlab-ana-sayfa-ar.html
  - في يوم العمل التالي كحدّ أقصى
  - العينات مجانية وتُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-bg.html
  - най-късно на следващия работен ден
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-de.html
  - spätestens am nächsten Werktag
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-el.html
  - το αργότερα την επόμενη εργάσιμη
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-en.html
  - by the next business day
  - The samples are free and shipped by the next business day; shipping is paid by the customer
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-es.html
  - a más tardar el siguiente día hábil
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-fr.html
  - au plus tard le jour ouvré suivant
  - Les échantillons sont gratuits et expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-it.html
  - entro il giorno lavorativo successivo
  - I campioni sono gratuiti e vengono spediti entro il giorno lavorativo successivo; la spedizione è a carico del cliente
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-ro.html
  - cel târziu în următoarea zi lucrătoare
  - Mostrele sunt gratuite și se expediază cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-ru.html
  - не позднее следующего рабочего дня
  - Образцы бесплатные и отправляются не позднее следующего рабочего дня; доставку оплачивает заказчик
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-ana-sayfa-tr.html
  - en geç ertesi gün
  - İşletmenizi ve ilgilendiğiniz ürünleri yazın; numuneleriniz en geç ertesi gün kargoda, kargo masrafı bizden
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-numune-bolumu.html
  - en geç ertesi gün
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/hijyenlab-sss-bolumu.html
  - İşletmenizi ve ilgilendiğiniz ürünleri yazın; numuneleriniz en geç ertesi gün kargoda, kargo masrafı bizden
## teslim/ro/hijyenlab-numune-bolumu.html
  - cel târziu în următoarea zi lucrătoare
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/ro/hijyenlab-sss-bolumu.html
  - Mostrele sunt gratuite și se expediază cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/ru/hijyenlab-numune-bolumu.html
  - не позднее следующего рабочего дня
  - (sayfada cuma–pazar günlerinde metni "pazartesi" yapan gün betiği var: .hl-kargo-gun)
## teslim/ru/hijyenlab-sss-bolumu.html
  - Образцы бесплатные и отправляются не позднее следующего рабочего дня; доставку оплачивает заказчик
## teslim/yeni-sayfalar/ar/hijyenlab-katli-ar.html
  - أخبرونا عن نشاطكم التجاري؛ تُشحن عيناتكم في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
  - تُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/yeni-sayfalar/ar/hijyenlab-mendil-ar.html
  - أخبرونا عن نشاطكم التجاري؛ تُشحن عيناتكم في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
  - تُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/yeni-sayfalar/ar/hijyenlab-oshibori-ar.html
  - أخبرونا عن نشاطكم التجاري؛ تُشحن عيناتكم في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
  - تُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/yeni-sayfalar/ar/hijyenlab-rulo-ar.html
  - أخبرونا عن نشاطكم التجاري؛ تُشحن عيناتكم في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
  - تُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/yeni-sayfalar/ar/hijyenlab-sicak-soguk-ar.html
  - تُشحن في يوم العمل التالي كحدّ أقصى، وتكاليف الشحن على العميل
## teslim/yeni-sayfalar/bg/hijyenlab-katli-bg.html
  - Разкажете ни за Вашия бизнес – изпращаме мострите най-късно на следващия работен ден; доставката е за сметка на клиента
  - Изпращаме ги най-късно на следващия работен ден; доставката е за сметка на клиента
## teslim/yeni-sayfalar/bg/hijyenlab-mendil-bg.html
  - Разкажете ни за Вашия бизнес – изпращаме мострите най-късно на следващия работен ден; доставката е за сметка на клиента
  - Изпращаме ги най-късно на следващия работен ден; доставката е за сметка на клиента
## teslim/yeni-sayfalar/bg/hijyenlab-oshibori-bg.html
  - Разкажете ни за Вашия бизнес – изпращаме мострите най-късно на следващия работен ден; доставката е за сметка на клиента
  - Изпращаме ги най-късно на следващия работен ден; доставката е за сметка на клиента
## teslim/yeni-sayfalar/bg/hijyenlab-rulo-bg.html
  - Разкажете ни за Вашия бизнес – изпращаме мострите най-късно на следващия работен ден; доставката е за сметка на клиента
  - Изпращаме ги най-късно на следващия работен ден; доставката е за сметка на клиента
## teslim/yeni-sayfalar/bg/hijyenlab-sicak-soguk-bg.html
  - Изпращаме ги най-късно на следващия работен ден; доставката е за сметка на клиента
## teslim/yeni-sayfalar/de/hijyenlab-katli-de.html
  - Schreiben Sie uns kurz zu Ihrem Betrieb – Ihre Muster gehen spätestens am nächsten Werktag in den Versand; die Versandkosten trägt der Kunde
  - Versand spätestens am nächsten Werktag; die Versandkosten trägt der Kunde
## teslim/yeni-sayfalar/de/hijyenlab-mendil-de.html
  - Schreiben Sie uns kurz zu Ihrem Betrieb – Ihre Muster gehen spätestens am nächsten Werktag in den Versand; die Versandkosten trägt der Kunde
  - Versand spätestens am nächsten Werktag; die Versandkosten trägt der Kunde
## teslim/yeni-sayfalar/de/hijyenlab-oshibori-de.html
  - Schreiben Sie uns kurz zu Ihrem Betrieb – Ihre Muster gehen spätestens am nächsten Werktag in den Versand; die Versandkosten trägt der Kunde
  - Versand spätestens am nächsten Werktag; die Versandkosten trägt der Kunde
## teslim/yeni-sayfalar/de/hijyenlab-rulo-de.html
  - Schreiben Sie uns kurz zu Ihrem Betrieb – Ihre Muster gehen spätestens am nächsten Werktag in den Versand; die Versandkosten trägt der Kunde
  - Versand spätestens am nächsten Werktag; die Versandkosten trägt der Kunde
## teslim/yeni-sayfalar/de/hijyenlab-sicak-soguk-de.html
  - Versand spätestens am nächsten Werktag; die Versandkosten trägt der Kunde
## teslim/yeni-sayfalar/el/hijyenlab-katli-el.html
  - Πείτε μας για την επιχείρησή σας: τα δείγματα αποστέλλονται το αργότερα την επόμενη εργάσιμη και τα μεταφορικά βαρύνουν τον πελάτη
  - Αποστέλλονται το αργότερα την επόμενη εργάσιμη· τα μεταφορικά βαρύνουν τον πελάτη
## teslim/yeni-sayfalar/el/hijyenlab-mendil-el.html
  - Πείτε μας για την επιχείρησή σας: τα δείγματα αποστέλλονται το αργότερα την επόμενη εργάσιμη και τα μεταφορικά βαρύνουν τον πελάτη
  - Αποστέλλονται το αργότερα την επόμενη εργάσιμη· τα μεταφορικά βαρύνουν τον πελάτη
## teslim/yeni-sayfalar/el/hijyenlab-oshibori-el.html
  - Πείτε μας για την επιχείρησή σας: τα δείγματα αποστέλλονται το αργότερα την επόμενη εργάσιμη και τα μεταφορικά βαρύνουν τον πελάτη
  - Αποστέλλονται το αργότερα την επόμενη εργάσιμη· τα μεταφορικά βαρύνουν τον πελάτη
## teslim/yeni-sayfalar/el/hijyenlab-rulo-el.html
  - Πείτε μας για την επιχείρησή σας: τα δείγματα αποστέλλονται το αργότερα την επόμενη εργάσιμη και τα μεταφορικά βαρύνουν τον πελάτη
  - Αποστέλλονται το αργότερα την επόμενη εργάσιμη· τα μεταφορικά βαρύνουν τον πελάτη
## teslim/yeni-sayfalar/el/hijyenlab-sicak-soguk-el.html
  - Αποστέλλονται το αργότερα την επόμενη εργάσιμη· τα μεταφορικά βαρύνουν τον πελάτη
## teslim/yeni-sayfalar/en/hijyenlab-katli-en.html
  - Tell us about your business and we will ship your samples by the next business day; shipping is paid by the customer
  - Shipped by the next business day; shipping is paid by the customer
## teslim/yeni-sayfalar/en/hijyenlab-mendil-en.html
  - Tell us about your business and we will ship your samples by the next business day; shipping is paid by the customer
  - Shipped by the next business day; shipping is paid by the customer
## teslim/yeni-sayfalar/en/hijyenlab-oshibori-en.html
  - Tell us about your business and we will ship your samples by the next business day; shipping is paid by the customer
  - Shipped by the next business day; shipping is paid by the customer
## teslim/yeni-sayfalar/en/hijyenlab-rulo-en.html
  - Tell us about your business and we will ship your samples by the next business day; shipping is paid by the customer
  - Shipped by the next business day; shipping is paid by the customer
## teslim/yeni-sayfalar/en/hijyenlab-sicak-soguk-en.html
  - Shipped by the next business day; shipping is paid by the customer
## teslim/yeni-sayfalar/es/hijyenlab-katli-es.html
  - Cuéntenos sobre su negocio y enviaremos su muestra a más tardar el siguiente día hábil
  - Enviamos a más tardar el siguiente día hábil; los gastos de envío corren a cargo del cliente
## teslim/yeni-sayfalar/es/hijyenlab-mendil-es.html
  - Cuéntenos sobre su negocio y enviaremos su muestra a más tardar el siguiente día hábil
  - Enviamos a más tardar el siguiente día hábil; los gastos de envío corren a cargo del cliente
## teslim/yeni-sayfalar/es/hijyenlab-oshibori-es.html
  - Cuéntenos sobre su negocio y enviaremos su muestra a más tardar el siguiente día hábil
  - Enviamos a más tardar el siguiente día hábil; los gastos de envío corren a cargo del cliente
## teslim/yeni-sayfalar/es/hijyenlab-rulo-es.html
  - Cuéntenos sobre su negocio y enviaremos su muestra a más tardar el siguiente día hábil
  - Enviamos a más tardar el siguiente día hábil; los gastos de envío corren a cargo del cliente
## teslim/yeni-sayfalar/es/hijyenlab-sicak-soguk-es.html
  - Enviamos a más tardar el siguiente día hábil; los gastos de envío corren a cargo del cliente
## teslim/yeni-sayfalar/fr/hijyenlab-katli-fr.html
  - Présentez-nous votre établissement : vos échantillons sont expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
  - Expédiés au plus tard le jour ouvré suivant ; frais de port à la charge du client
## teslim/yeni-sayfalar/fr/hijyenlab-mendil-fr.html
  - Présentez-nous votre établissement : vos échantillons sont expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
  - Expédiés au plus tard le jour ouvré suivant ; frais de port à la charge du client
## teslim/yeni-sayfalar/fr/hijyenlab-oshibori-fr.html
  - Présentez-nous votre établissement : vos échantillons sont expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
  - Expédiés au plus tard le jour ouvré suivant ; frais de port à la charge du client
## teslim/yeni-sayfalar/fr/hijyenlab-rulo-fr.html
  - Présentez-nous votre établissement : vos échantillons sont expédiés au plus tard le jour ouvré suivant ; les frais de port sont à la charge du client
  - Expédiés au plus tard le jour ouvré suivant ; frais de port à la charge du client
## teslim/yeni-sayfalar/fr/hijyenlab-sicak-soguk-fr.html
  - Expédiés au plus tard le jour ouvré suivant ; frais de port à la charge du client
## teslim/yeni-sayfalar/it/hijyenlab-katli-it.html
  - Raccontateci della vostra attività e spediremo i vostri campioni entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
  - Spedizione entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
## teslim/yeni-sayfalar/it/hijyenlab-mendil-it.html
  - Raccontateci della vostra attività e spediremo i vostri campioni entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
  - Spedizione entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
## teslim/yeni-sayfalar/it/hijyenlab-oshibori-it.html
  - Raccontateci della vostra attività e spediremo i vostri campioni entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
  - Spedizione entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
## teslim/yeni-sayfalar/it/hijyenlab-rulo-it.html
  - Raccontateci della vostra attività e spediremo i vostri campioni entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
  - Spedizione entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
## teslim/yeni-sayfalar/it/hijyenlab-sicak-soguk-it.html
  - Spedizione entro il giorno lavorativo successivo; le spese di spedizione sono a carico del cliente
## teslim/yeni-sayfalar/ro/hijyenlab-katli-ro.html
  - Spuneți-ne despre afacerea dumneavoastră; expediem mostra cel târziu în următoarea zi lucrătoare
  - Expediere cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/yeni-sayfalar/ro/hijyenlab-mendil-ro.html
  - Spuneți-ne despre afacerea dumneavoastră; expediem mostra cel târziu în următoarea zi lucrătoare
  - Expediere cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/yeni-sayfalar/ro/hijyenlab-oshibori-ro.html
  - Spuneți-ne despre afacerea dumneavoastră; expediem mostra cel târziu în următoarea zi lucrătoare
  - Expediere cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/yeni-sayfalar/ro/hijyenlab-rulo-ro.html
  - Spuneți-ne despre afacerea dumneavoastră; expediem mostra cel târziu în următoarea zi lucrătoare
  - Expediere cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/yeni-sayfalar/ro/hijyenlab-sicak-soguk-ro.html
  - Expediere cel târziu în următoarea zi lucrătoare; costul transportului este suportat de client
## teslim/yeni-sayfalar/ru/hijyenlab-katli-ru.html
  - Расскажите нам о Вашем бизнесе — отправим образец не позднее следующего рабочего дня
  - Отправим не позднее следующего рабочего дня; стоимость доставки оплачивает заказчик
## teslim/yeni-sayfalar/ru/hijyenlab-mendil-ru.html
  - Расскажите нам о Вашем бизнесе — отправим образец не позднее следующего рабочего дня
  - Отправим не позднее следующего рабочего дня; стоимость доставки оплачивает заказчик
## teslim/yeni-sayfalar/ru/hijyenlab-oshibori-ru.html
  - Расскажите нам о Вашем бизнесе — отправим образец не позднее следующего рабочего дня
  - Отправим не позднее следующего рабочего дня; стоимость доставки оплачивает заказчик
## teslim/yeni-sayfalar/ru/hijyenlab-rulo-ru.html
  - Расскажите нам о Вашем бизнесе — отправим образец не позднее следующего рабочего дня
  - Отправим не позднее следующего рабочего дня; стоимость доставки оплачивает заказчик
## teslim/yeni-sayfalar/ru/hijyenlab-sicak-soguk-ru.html
  - Отправим не позднее следующего рабочего дня; стоимость доставки оплачивает заказчик
## teslim/yeni-sayfalar/tr/hijyenlab-katli-tr.html
  - İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden
  - En geç ertesi gün kargoda, kargo masrafı bizden
## teslim/yeni-sayfalar/tr/hijyenlab-mendil-tr.html
  - İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden
  - En geç ertesi gün kargoda, kargo masrafı bizden
## teslim/yeni-sayfalar/tr/hijyenlab-oshibori-tr.html
  - İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden
  - En geç ertesi gün kargoda, kargo masrafı bizden
## teslim/yeni-sayfalar/tr/hijyenlab-rulo-tr.html
  - İşletmenizi yazın; numuneniz en geç ertesi gün kargoda, kargo masrafı bizden
  - En geç ertesi gün kargoda, kargo masrafı bizden
## teslim/yeni-sayfalar/tr/hijyenlab-sicak-soguk-tr.html
  - En geç ertesi gün kargoda, kargo masrafı bizden
