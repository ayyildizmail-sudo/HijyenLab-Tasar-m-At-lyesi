Merhaba,

KISA YOL: Önce BENI_OKU.txt dosyasına bakın; 6 adım ve tek komut (kur.sh) ile kurulum yaklaşık 15 dakika.
Bu dosya ayrıntılar, elle kurulum ve sık sorulan sorular içindir.

hijyenlab.com hostingimize (cPanel) bir web uygulaması kurmamız gerekiyor. Her şey tek ZIP'te (HijyenLab_Webmaster.zip); açınca hijyenlab-satis-asistani/ klasörü oluşur.
(Sitede/sosyal medyada yayınlanacak video: tanitim/video/HijyenLab_tanitim.mp4, dikey 1080x1920, 40 sn; kapak görseli: tanitim/video/HijyenLab_tanitim_kapak.jpg. Yeni site paketinin talimatı farklıysa o geçerlidir.)
(Not: tanitim/ klasöründeki .js.txt dosyaları yalnız katalog PDF'lerini ve videoyu yeniden üretmek içindir; Gmail .js içeren ZIP'leri engellediği için uzantıları böyle. Kurulumda bir şey yapmanız gerekmez.)

Üç paket birlikte geliyor. Sıra: 1. Tasarım Atölyesi (kurulumu kendi paketindeki notta), 2. Yeni site, 3. Bu paket. Paneli EN GEÇ SİTENİN YAYIN GÜNÜ kurun (daha önce de olur): o zamana kadar Atölye'den gelen talepler sunucuda bekler, Hakan Bey göremez.

== 1) UYGULAMA NEDİR? ==

"HijyenLab Satış Asistanı": info@hijyenlab.com adresine gelen mailleri okuyup sınıflandıran, cevap taslağı yazan, potansiyel müşterilere tanıtım maili taslağı hazırlayan ve fiyat teklifi görseli üreten küçük bir web paneli. Yapay zeka KULLANMIYOR: sınıflandırma kurallarla, mailler sabit şablonlarla hazırlanır; hiçbir dış yapay zeka servisine bağlanmaz, API anahtarı gerekmez.

- Hiçbir mail onaysız gitmez: uygulama yalnız taslak hazırlar, Hakan Bey panelden okuyup onaylayınca gider.
- Şu an "deneme modu"nda kurulacak: hiçbir mail gerçekten gönderilmez, yalnız gelen kutusu okunur ve taslak hazırlanır.
- Panel tek kullanıcılıdır, şifreyle girilir.

== 2) TEKNİK YAPI ==

- Dil: Python (3.10 veya üstü; 3.11/3.12 tercih). Web çatısı: Flask. WSGI giriş dosyası: satis-asistani/passenger_wsgi.py (değişken adı: application).
- Veritabanı: SQLite (tek dosya: satis-asistani/satis.db, ilk açılışta kendiliğinden oluşur). MySQL/PostgreSQL GEREKMEZ.
- Python paketleri: satis-asistani/requirements.txt (flask, requests, python-dotenv, dnspython, pillow, numpy, scipy, cryptography, pytest).
- Node.js, PHP, Docker, root yetkisi GEREKMEZ.
- Ayarlar: satis-asistani/.env dosyası (örnek: .env.example). Şifreler yalnız bu dosyada durur.
- Disk: kurulum yaklaşık 55 MB + Python paketleri (~250 MB). Bellek: istek başına az; arka planda sürekli çalışan süreç yok (saatlik cron dışında).

Klasör yapısı (ZIP açılınca):
  hijyenlab-satis-asistani/
    satis-asistani/   -> uygulama (Application root burası)
    tanitim/          -> uygulamanın kullandığı paket görselleri ve PDF'ler (satis-asistani ile AYNI klasörde, yan yana durmalı)

== 3) SİZDEN İSTEDİKLERİMİZ ==

(Terminal varsa 4., 5. ve 8. adımları "bash ~/hijyenlab-satis-asistani/kur.sh" tek komutla yapar; aşağıdakiler elle kurulum içindir.)

1. Alt alan adı: panel.hijyenlab.com oluşturun. DNS kaydı cPanel'de kendiliğinden oluşur; Zone Editor'da kontrol edin, yoksa A kaydı ekleyin (Ad: panel, Değer: 31.210.57.74). Bu kurulum için alan adının DNS'i başka yere taşınmaz. Sonra AutoSSL ile HTTPS sertifikası verin (HTTP -> HTTPS yönlendirmesi açık olsun).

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
   Atölye bağlantısı (bu satırı SİZ yazarsınız):
     ATOLYE_ANAHTARI=   (Atölye'nin ayar.php dosyasındaki atolye_anahtari ile AYNI değer, en az 32 karakter)
     Daha üretmediyseniz Terminal'de  openssl rand -hex 32  yazın, çıkan değeri iki dosyaya da koyun. Biri boşsa ya da
     iki değer farklıysa talepler panele ulaşmaz. Anahtarı mail ya da mesajla kimseye göndermeyin.
     Kaydedince Setup Python App'te "Restart" yapın, sonra kontrol edin: php ~/atolye-sitesi/atolye-kapali/kontrol.php
     ("satış paneli ve anahtar" satırı HATA vermemeli).
   Şu iki satırı BOŞ bırakın, Hakan Bey kendisi dolduracak (şifreleri bize ve size iletmiyor):
     MAIL_SIFRESI=   (info@hijyenlab.com'un mail şifresi)
     PANEL_SIFRESI=   (panel giriş şifresi, EN AZ 16 karakter; kısaysa panel açılmaz)
   Dosya izni: 600 (yalnız hesap sahibi okuyabilsin). Dosya Yöneticisi'nde .env'i görmek için Settings > Show Hidden Files açık olmalı.
   Şifreler boşken giriş sayfasının açılmaması/uyarı vermesi normaldir. Hakan Bey .env'i doldurduktan sonra Setup Python App ekranında "Restart" yapılmalı.

5. Cron (saatlik): cPanel > Cron Jobs > Once Per Hour:
     cd /home/KULLANICI/hijyenlab-satis-asistani/satis-asistani && /home/KULLANICI/virtualenv/hijyenlab-satis-asistani/satis-asistani/3.11/bin/python calistir.py otomatik >> cron.log 2>&1
   (Sanal ortam yolunu Setup Python App ekranının üstünde yazan "source ..." komutundan alın; sürüm numarası farklıysa düzeltin.)
   Bu komut gelen kutusunu okur, taslak hazırlar, günlük yedek alır, 1 yılı dolan Atölye taleplerini siler. MAİL GÖNDERMEZ.
   Şifreler girilene kadar cron.log'da "Gelen kutusu: HATA: IMAP ayarları eksik" satırı görmek normaldir; diğer işler yine çalışır.

6. DNS — SPF / DKIM / DMARC (24.12.2026 kontrolü: DNS bu hosting'de, ns1/ns2.cprapid.com; burada kalır)
   a) SPF: VAR (v=spf1 ip4:31.210.57.74 +a +mx ~all). Panel aynı sunucudan gönderdiği için yeterli. DOKUNMAYIN;
      ikinci bir v=spf1 kaydı eklemeyin. Bir gün başka bir gönderici eklenecekse aynı kayda "include:..." olarak
      birleştirilir (alan adında tek SPF kaydı olmalı).
   b) DKIM: VAR (default._domainkey). cPanel > Email Deliverability'de "Valid" görünmeli. "Repair" önerisi çıkarsa
      önce bize sorun.
   c) DMARC: YOK. cPanel > Zone Editor içinde TXT kaydı
      açın. _dmarc kaydı varsa EKLEMEYİN (yeni site talimatında da geçiyor; tam 1 tane olmalı):
        Ad: _dmarc
        Değer: v=DMARC1; p=none
      p=none yalnız izleme modudur, hiçbir maili engellemez. (rua= eklemeyin: raporlar uygulamanın okuduğu info@
      kutusuna düşmesin.) Birkaç hafta sorun görülmezse ileride p=quarantine konuşulur.
   d) MX, mail ve default._domainkey kayıtlarına dokunmayın; değişirse info@ mail alamaz.
   kur.sh SPF/DKIM/DMARC durumunu kendisi sorgulayıp KURULUM_RAPORU.txt'ye yazar.

7. Dışa bağlantılar (sunucudan çıkışa açık olmalı; kur.sh ilk ikisini kendisi dener ve rapora yazar):
     - mail.hijyenlab.com : 993 (IMAP SSL) ve 465 (SMTP SSL) - aynı sunucu
     - overpass-api.de : 443 (OpenStreetMap'ten işletme arama)
     - işletmelerin web siteleri : 443/80 (herkese açık iletişim e-postasını bulmak için, robots.txt'ye uyar, 2 sn arayla)

8. Kontrol: Sanal ortamda uygulama klasöründe  python -m pytest -q  komutu "... passed" vermeli, "failed" olmamalı. Sonra https://panel.hijyenlab.com açılınca giriş sayfası görünmeli.

== 4) BİZE DÖNÜŞ ==

Kurulum bitince lütfen KURULUM_RAPORU.txt'yi gönderin (Python sürümü, testler, bağlantılar, DNS durumu içinde yazar) ve:
- panel.hijyenlab.com açılıyor mu?
- Cron'un ilk çalışmasından sonra cron.log içeriği
- Cron (zamanlayıcı) hosting'de en sık kaç dakikada bir çalışabiliyor?
- Tanıtım mailleri için ayrı satis@hijyenlab.com kutusu: uygun görürseniz açın ve haber verin (şifresini Hakan Bey
  girecek, panel ayarını biz yapacağız).
- Haftalık dış yedek: panel her hafta şifreli bir yedek dosyasını (en fazla ~18 MB) mail olarak gönderecek. Bizim mail
  kutularımız panelle aynı sunucuda olduğu için hosting çökerse ya da cPanel ele geçirilirse yedek de kaybolur.
  Hosting'den bağımsız bir adres mi önerirsiniz (ör. Gmail), yoksa sunucunun başka bir veri merkezine dış yedeği var mı?
  (Adresi .env'deki DIS_YEDEK_ADRESI satırına Hakan Bey yazacak; şimdilik boş kalsın.)

== 5) SORABİLECEĞİNİZ SORULAR ==

S: Veritabanı açmam gerekiyor mu?
C: Hayır. SQLite kullanılıyor; satis.db dosyası uygulama klasöründe kendiliğinden oluşur.

S: Uygulama mail gönderecek mi? Sunucu spam listesine girer mi?
C: Şu an hayır: DENEME_MODU=1 iken hiçbir mail gönderilmez. İleride açıldığında da yalnız Hakan Bey'in tek tek onayladığı mailler gider; günde en fazla 10 tanıtım maili, aynı alan adına günde 1, yalnız hafta içi mesai saatlerinde. Her tanıtım mailinde çıkış bağlantısı ve List-Unsubscribe başlığı var. Toplu gönderim (bulk) yapmaz.

S: Gönderilen mailler nereden gidiyor?
C: info@hijyenlab.com hesabının kendi SMTP'sinden (mail.hijyenlab.com:465, SSL), normal bir mail programı gibi. Gönderilenler IMAP "Sent" klasörüne de kopyalanır.

S: Gelen kutusunu değiştiriyor mu, mailleri siliyor mu?
C: Hayır. IMAP salt okunur açılır, mailler "okundu" bile işaretlenmez, hiçbir şey silinmez.

S: Teklif görseli için Chrome gerekiyor mu?
C: Hayır. Teklif görseli Python'un Pillow kütüphanesiyle doğrudan çizilir; yazı tipi (Inter, SIL OFL lisanslı) satis-asistani/fontlar/ klasöründe pakette gelir. kur.sh örnek bir teklif çizip sonucu rapora yazar.

S: Panel internete açık olunca güvenli mi?
C: Şifreyle giriliyor; şifre en az 16 karakter; aynı adresten 5, bütün adreslerden toplam 25 hatalı denemede 15 dakika kilitleniyor (sayaç veritabanında, yeniden başlatmada sıfırlanmaz; Hakan Bey'in daha önce girdiği cihaz başkalarının denemelerinden etkilenmez); http adresi https'e yönlendiriliyor (HSTS açık); tüm formlarda CSRF koruması var; çerezler yalnız HTTPS'te gidiyor (PANEL_HTTPS=1); 30 dakika işlem yapılmazsa ve en geç 8 saatte oturum kapanıyor; arama motorlarına kapalı (robots.txt + noindex); başka sitelerin çerçevesine gömülemiyor. Varsayılan ya da boş şifreyle panel açılmıyor. Yalnız /cik adresi şifresizdir (mail alıcısının tek tıkla listeden çıkması için, kişiye özel uzun bir kodla çalışır).

S: Sunucuyu yorar mı?
C: Hayır. Yapay zeka yok; mail sınıflandırma basit metin kurallarıdır, saniyeden kısa sürer. En ağır iş teklif görseli çizimidir (birkaç saniye).

S: Cron ne sıklıkla çalışmalı, üst üste binerse ne olur?
C: Saatte bir yeterli. Önceki çalışma bitmeden yenisi başlarsa uygulama bunu kendisi algılayıp o işi atlar (iş kilidi var).

S: Loglar ve yedekler nerede?
C: Cron çıktısı cron.log'da (yukarıdaki komutla). Uygulama her gün satis-asistani/yedekler/ klasörüne ZIP yedek alır (veritabanı + teklif görselleri + mail ekleri, son 30 gün). Bu klasörü hosting yedeğine dahil etmeniz yeterli.

S: Uygulama hata verirse nereye bakmalıyım?
C: Setup Python App ekranındaki log dosyası (stderr) ve cron.log. Hata çıktısını bize iletin.

S: Atölye'den gelen logo dosyaları için sunucuda ayar gerekiyor mu?
C: Logo, panele /atolye/dosya adresine ham dosya olarak (en çok 20 MB) gelir. Sunucuda ModSecurity varsa istek gövdesi sınırı
(SecRequestBodyNoFilesLimit, çoğu yerde 128 KB) bunu 413 ile kesebilir. Panel alt alan adında yalnız /atolye/dosya için bu sınırı
21 MB yapın ya da o adresi gövde denetiminden çıkarın. Kontrol: Atölye'den 1 MB'tan büyük bir logoyla deneme talebi gönderin;
logo panelde Atölye sayfasında, talebin notunun altında görünmeli. Görünmezse talep yine gelir, yalnız logo eksik kalır.

S: Güncelleme nasıl yapılacak?
C: Yeni ZIP göndereceğiz; .env, satis.db, yedekler/, teklifler/, atolye_dosyalari/ ve ekler/ dosyalarına dokunmadan diğer dosyaların üzerine yazıp Setup Python App'te "Restart" demeniz yeterli. Veritabanı yapısı uygulama açılırken kendiliğinden güncellenir.

S: public_html içine koysam olur mu?
C: Hayır. .env ve veritabanı dışarıdan indirilebilir hale gelir. Ev dizininde durmalı, Passenger üzerinden yayınlanmalı. kur.sh klasör public_html (www, htdocs) içindeyse kurulumu durdurur; .env'de VERITABANI veya YEDEK_KLASORU web kökünü gösteriyorsa da durur. Ayrıca .env ve satis.db 600, yedekler/ 700 izniyle bırakılır.

S: Hangi portu dinliyor?
C: Kendisi port açmaz; Passenger üzerinden çalışır. (Yerel denemede 127.0.0.1:5000.)

S: Kişisel veri saklıyor mu?
C: İşletmelerin herkese açık kurumsal iletişim bilgileri ve gelen mailler SQLite dosyasında tutulur; hiçbir dış servise gönderilmez (yapay zeka yok). Dosyalar hesap içinde kalır, 600 izinle korunmalıdır.

Teşekkürler,
Hakan Ayyıldız
HijyenLab · İKA Kurumsal Tedarik Hizmetleri Ltd. Şti.
0 (542) 569 98 69
