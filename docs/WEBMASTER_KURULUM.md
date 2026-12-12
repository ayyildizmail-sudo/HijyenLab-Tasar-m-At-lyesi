Merhaba,

hijyenlab.com hostingimize (cPanel) bir web uygulaması kurmamız gerekiyor. Uygulamanın dosyaları, mail ekine sığması için 5 parça ZIP olarak ekte:
  HijyenLab_Satis_Asistani_Kurulum_Parca1_5.zip  -> uygulamanın tüm kodu + çalışması için gereken dosyalar (incelemek için yalnız bu yeterli; testler bu parçayla tek başına geçer)
  HijyenLab_Satis_Asistani_Kurulum_Parca2_5.zip … Parca5_5.zip  -> tanıtım görselleri, İngilizce PDF'ler ve videolar
  (Sitede/sosyal medyada yayınlanacak video: tanitim/video/HijyenLab_tanitim.mp4, dikey 1080x1920, 36 sn; kapak görseli: tanitim/video/HijyenLab_tanitim_kapak.jpg. Pakette ayrıca HijyenLab_kucuk_paketten_buyuk_havlu.mp4 var; o eski sürümdür, yayınlamayın.)
Beşini de aynı klasöre açın; hepsi aynı hijyenlab-satis-asistani/ klasörünün içine yerleşir, birbirinin üzerine yazmaz.
(Not: Gmail .js uzantılı dosya içeren ZIP'leri engellediği için tanitim/ klasöründeki 4 yardımcı betik pdf_olustur.js.txt, referans_pdf.js.txt, sektor_pdf.js.txt ve araclar/video_animasyon.js.txt adıyla konuldu. Bunlar yalnız katalog PDF'lerini ve tanıtım videosunu yeniden üretmek içindir; satış asistanı bunları kullanmaz, kurulumda bir şey yapmanız gerekmez.) Aşağıda uygulamanın ne olduğunu, sizden neler istediğimizi ve sorabileceğiniz soruların cevaplarını yazdım.

Ayrıca hijyenlab.com sitesi için ayrı bir düzeltme listesi var: 1. parçadaki SITE_DUZELTMELERI.md dosyası (bozuk "[fpd]" logo aracı, metin düzeltmeleri, katalog indirme düğmesi). Kurulumdan bağımsızdır; uygun olduğunuzda yapabilirsiniz.

== 1) UYGULAMA NEDİR? ==

"HijyenLab Satış Asistanı": info@hijyenlab.com adresine gelen mailleri okuyup sınıflandıran, cevap taslağı yazan, potansiyel müşterilere tanıtım maili taslağı hazırlayan ve fiyat teklifi görseli üreten küçük bir web paneli. Yapay zeka olarak Anthropic'in Claude API'sini kullanıyor.

- Hiçbir mail onaysız gitmez: uygulama yalnız taslak hazırlar, Hakan Bey panelden okuyup onaylayınca gider.
- Şu an "deneme modu"nda kurulacak: hiçbir mail gerçekten gönderilmez, yalnız gelen kutusu okunur ve taslak hazırlanır.
- Panel tek kullanıcılıdır, şifreyle girilir.

== 2) TEKNİK YAPI ==

- Dil: Python (3.10 veya üstü; 3.11/3.12 tercih). Web çatısı: Flask. WSGI giriş dosyası: satis-asistani/passenger_wsgi.py (değişken adı: application).
- Veritabanı: SQLite (tek dosya: satis-asistani/satis.db, ilk açılışta kendiliğinden oluşur). MySQL/PostgreSQL GEREKMEZ.
- Python paketleri: satis-asistani/requirements.txt (anthropic, flask, requests, python-dotenv, pydantic, dnspython, pillow, numpy, scipy, pytest).
- Node.js, PHP, Docker, root yetkisi GEREKMEZ.
- Ayarlar: satis-asistani/.env dosyası (örnek: .env.example). Şifreler yalnız bu dosyada durur.
- Disk: kurulum yaklaşık 60 MB + Python paketleri (~250 MB). Bellek: istek başına az; arka planda sürekli çalışan süreç yok (saatlik cron dışında).

Klasör yapısı (ZIP açılınca):
  hijyenlab-satis-asistani/
    satis-asistani/   -> uygulama (Application root burası)
    tanitim/          -> uygulamanın kullandığı paket görselleri ve PDF'ler (satis-asistani ile AYNI klasörde, yan yana durmalı)

== 3) SİZDEN İSTEDİKLERİMİZ ==

1. Alt alan adı: panel.hijyenlab.com oluşturun ve AutoSSL ile HTTPS sertifikası verin (HTTP -> HTTPS yönlendirmesi açık olsun).

2. Dosyalar: ZIP'i ev dizinine açın (ör. /home/KULLANICI/hijyenlab-satis-asistani/). Web kök dizini (public_html) içine KOYMAYIN.

3. Setup Python App (CloudLinux / Passenger):
   - Python version: 3.11 veya üstü (yoksa en az 3.10)
   - Application root: hijyenlab-satis-asistani/satis-asistani
   - Application URL: panel.hijyenlab.com
   - Application startup file: passenger_wsgi.py
   - Application Entry point: application
   - Oluşturduktan sonra aynı ekrandan requirements.txt'yi yükleyin (Run Pip Install) ya da sanal ortamda:  pip install -r requirements.txt

4. .env dosyası: satis-asistani/.env.example dosyasını aynı klasörde .env adıyla kopyalayın ve şunları yazın:
     MAIL_ADRESI=info@hijyenlab.com
     IMAP_SUNUCU=mail.hijyenlab.com
     IMAP_PORT=993
     SMTP_SUNUCU=mail.hijyenlab.com
     SMTP_PORT=465
     SMTP_GUVENLIK=ssl
     DENEME_MODU=1
     PANEL_HTTPS=1
     CIKIS_URL_KOK=https://panel.hijyenlab.com/cik
     (CIKIS_URL_KOK zorunludur: https ile başlamazsa uygulama canlı tanıtım maili göndermez.)
   Şu üç satırı BOŞ bırakın, Hakan Bey kendisi dolduracak (şifreleri bize ve size iletmiyor):
     MAIL_SIFRESI=   (info@hijyenlab.com'un mail şifresi)
     ANTHROPIC_API_KEY=   (Claude API anahtarı)
     PANEL_SIFRESI=   (panel giriş şifresi)
   Dosya izni: 600 (yalnız hesap sahibi okuyabilsin). Dosya Yöneticisi'nde .env'i görmek için Settings > Show Hidden Files açık olmalı.
   Şifreler boşken giriş sayfasının açılmaması/uyarı vermesi normaldir. Hakan Bey .env'i doldurduktan sonra Setup Python App ekranında "Restart" yapılmalı.

5. Cron (saatlik): cPanel > Cron Jobs > Once Per Hour:
     cd /home/KULLANICI/hijyenlab-satis-asistani/satis-asistani && /home/KULLANICI/virtualenv/hijyenlab-satis-asistani/satis-asistani/3.11/bin/python calistir.py otomatik >> cron.log 2>&1
   (Sanal ortam yolunu Setup Python App ekranının üstünde yazan "source ..." komutundan alın; sürüm numarası farklıysa düzeltin.)
   Bu komut gelen kutusunu okur, taslak hazırlar, günlük yedek alır. MAİL GÖNDERMEZ.
   Şifreler girilene kadar cron.log'da "Gelen kutusu: HATA: IMAP ayarları eksik" satırı görmek normaldir; diğer işler yine çalışır.

6. DMARC kaydı (DNS / Zone Editor): SPF ve DKIM zaten var, DMARC eksik. Şu TXT kaydını ekleyin:
     Ad: _dmarc.hijyenlab.com
     Değer: v=DMARC1; p=none; rua=mailto:info@hijyenlab.com

7. Dışa bağlantılar (sunucudan çıkışa açık olmalı):
     - mail.hijyenlab.com : 993 (IMAP SSL) ve 465 (SMTP SSL) - aynı sunucu
     - api.anthropic.com : 443 (Claude API)
     - overpass-api.de : 443 (OpenStreetMap'ten işletme arama)
     - işletmelerin web siteleri : 443/80 (herkese açık iletişim e-postasını bulmak için, robots.txt'ye uyar, 2 sn arayla)

8. Kontrol: Sanal ortamda uygulama klasöründe  python -m pytest -q  komutu "124 passed" vermeli. Sonra https://panel.hijyenlab.com açılınca giriş sayfası görünmeli.

== 4) BİZE DÖNÜŞ ==

Kurulum bitince lütfen şunları yazın:
- Hangi Python sürümü kuruldu, panel.hijyenlab.com açılıyor mu?
- pytest sonucu (kaç test geçti / hata varsa çıktısı)
- Sunucuda Chrome/Chromium çalıştırılabiliyor mu? (aşağıdaki SSS'ye bakın)
- Cron'un ilk çalışmasından sonra cron.log içeriği

== 5) SORABİLECEĞİNİZ SORULAR ==

S: Veritabanı açmam gerekiyor mu?
C: Hayır. SQLite kullanılıyor; satis.db dosyası uygulama klasöründe kendiliğinden oluşur.

S: Uygulama mail gönderecek mi? Sunucu spam listesine girer mi?
C: Şu an hayır: DENEME_MODU=1 iken hiçbir mail gönderilmez. İleride açıldığında da yalnız Hakan Bey'in tek tek onayladığı mailler gider; günde en fazla 10 tanıtım maili, aynı alan adına günde 1, yalnız hafta içi mesai saatlerinde. Her tanıtım mailinde çıkış bağlantısı ve List-Unsubscribe başlığı var. Toplu gönderim (bulk) yapmaz.

S: Gönderilen mailler nereden gidiyor?
C: info@hijyenlab.com hesabının kendi SMTP'sinden (mail.hijyenlab.com:465, SSL), normal bir mail programı gibi. Gönderilenler IMAP "Sent" klasörüne de kopyalanır.

S: Gelen kutusunu değiştiriyor mu, mailleri siliyor mu?
C: Hayır. IMAP salt okunur açılır, mailler "okundu" bile işaretlenmez, hiçbir şey silinmez.

S: Teklif görseli için Chrome neden gerekiyor?
C: Fiyat teklifini telefon ekranı boyutunda JPG olarak çizmek için sunucudaki headless Chrome/Chromium kullanılıyor. Paylaşımlı hostingde yoksa sorun değil: uygulamanın geri kalanı çalışır, yalnız teklif görseli üretilmez; bize haber verin, tarayıcısız çizime çeviririz. Varsa .env'de CHROME_YOLU= ile yolunu yazın.

S: Panel internete açık olunca güvenli mi?
C: Şifreyle giriliyor; 5 hatalı denemede 5 dakika kilitleniyor; tüm formlarda CSRF koruması var; çerezler yalnız HTTPS'te gidiyor (PANEL_HTTPS=1); oturum 8 saat. Varsayılan ya da boş şifreyle panel açılmıyor. Yalnız /cik adresi şifresizdir (mail alıcısının tek tıkla listeden çıkması için, kişiye özel uzun bir kodla çalışır).

S: Yapay zeka çağrısı ne kadar sürer, sunucuyu yorar mı?
C: Hesaplama Anthropic'in sunucularında yapılır; bizim sunucu yalnız HTTPS isteği atıp cevabı bekler (birkaç saniye ile bir dakika). İşlemci yükü önemsizdir.

S: Cron ne sıklıkla çalışmalı, üst üste binerse ne olur?
C: Saatte bir yeterli. Önceki çalışma bitmeden yenisi başlarsa uygulama bunu kendisi algılayıp o işi atlar (iş kilidi var).

S: Loglar ve yedekler nerede?
C: Cron çıktısı cron.log'da (yukarıdaki komutla). Uygulama her gün satis-asistani/yedekler/ klasörüne ZIP yedek alır (veritabanı + teklif görselleri + mail ekleri, son 30 gün). Bu klasörü hosting yedeğine dahil etmeniz yeterli.

S: Uygulama hata verirse nereye bakmalıyım?
C: Setup Python App ekranındaki log dosyası (stderr) ve cron.log. Hata çıktısını bize iletin.

S: Güncelleme nasıl yapılacak?
C: Yeni ZIP göndereceğiz; .env, satis.db, yedekler/, teklifler/ ve ekler/ dosyalarına dokunmadan diğer dosyaların üzerine yazıp Setup Python App'te "Restart" demeniz yeterli. Veritabanı yapısı uygulama açılırken kendiliğinden güncellenir.

S: public_html içine koysam olur mu?
C: Lütfen koymayın; .env ve veritabanı dışarıdan indirilebilir hale gelir. Ev dizininde, Passenger üzerinden yayınlanmalı.

S: Hangi portu dinliyor?
C: Kendisi port açmaz; Passenger üzerinden çalışır. (Yerel denemede 127.0.0.1:5000.)

S: Kişisel veri saklıyor mu?
C: İşletmelerin herkese açık kurumsal iletişim bilgileri ve gelen mailler SQLite dosyasında tutulur; dışarıya yalnız yapay zeka işlemesi için Anthropic API'sine gönderilir. Dosyalar hesap içinde kalır, 600 izinle korunmalıdır.

Teşekkürler,
Hakan Ayyıldız
HijyenLab · İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.
0 (542) 569 98 69
