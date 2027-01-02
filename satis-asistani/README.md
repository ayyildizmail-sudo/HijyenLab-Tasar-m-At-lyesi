# HijyenLab Satış Asistanı

info@hijyenlab.com için satış asistanı (yapay zeka kullanmaz; kurallar ve sabit şablonlarla çalışır):

1. **Gelen kutusu:** Gelen mailleri kurallarla sınıflandırır: teklif talebi, sipariş, soru, şikâyet, fatura, otomatik yanıt, spam vb. Ürün kodu, adet ve şehri mailden çıkarır (bulamadığını panelde siz doldurursunuz). Gerekenler için sabit şablondan cevap taslağı hazırlar. Emin olamadığı mailleri "Siz bakın" diye işaretler.
2. **Müşteri bulma:** Seçtiğiniz ilçedeki restoran, kebapçı, fast food, kafe, otel, kuaför/berber, güzellik merkezi, pastane, spa/hamam, catering ve araç kiralama işletmelerini OpenStreetMap'ten bulur. İşletmenin web sitesinde **herkese açık yayımlanmış** kurumsal e-postayı arar.
3. **Tanıtım maili:** Her işletmeye türüne göre sabit şablondan, işletmenin adıyla bir mail hazırlar (sektör cümlesi ve o sektörün izinli referansları). Cevap gelmezse kibar bir hatırlatma hazırlar.
4. **Onay paneli:** Hiçbir mail siz onaylamadan gitmez. Taslağı panelde okur, düzeltir, "Onayla ve gönder" dersiniz.

## Güvenlik önlemleri

- **İnsan onayı:** Hiçbir mail siz onaylamadan gitmez. Otomatik görevler sadece taslak hazırlar.
- **Güvenlik kontrolü:** Her taslak panele düşmeden önce taranır. Şunlardan biri varsa taslak kırmızı rozetle gelir:
  - Belgelenmemiş sağlık iddiası (steril, antibakteriyel...)
  - Fiyat paylaşımı kapalıyken rakam
  - Teslim, indirim veya garanti vaadi
  - Başka bir müşterinin adı
  - `.env` içindeki `YASAK_TERIMLER` (isteğe bağlı: müşteriye yazılmasını istemediğiniz terimler)

  Her bulguyu "gördüm" diye işaretlemeden "Onayla ve gönder" düğmesi açılmaz. Siz metni düzeltirseniz, son metin gönderirken yeniden kontrol edilir.
- **Rakamları kod hesaplar:** Şablonlarda rakam yoktur. Fiyatlar yalnız `fiyatlar.json` dosyasında durur. Fiyat paylaşımı açıksa teklif tutarını `teklif_hesapla.py` hesaplar.
- **Atölye kapısı (varsayılan kapalı):** `.env` içinde `ATOLYE_ANAHTARI` boşken `/atolye/talep` adresi yoktur (404). Anahtar yazılırsa yalnız o anahtarla imzalı, 5 dakikadan taze, daha önce kullanılmamış ve müşteri izni olan talepler kabul edilir. Gelen talep hiçbir şey göndermez: müşteri listeye eklenir (kayıtlıysa ona bağlanır), mail adresi varsa "talebinizi aldık" taslağı onayınıza düşer, "Teklif hazırla" düğmesi formu talepten doldurur. Atölye'den gelen adreslere tanıtım maili yazılmaz. Talepler 365 gün sonra saatlik görevde silinir; hiç yazışma veya teklif olmadıysa müşteri kaydı da silinir; günlük yedeklerde en çok 30 gün daha kalabilir, maille gelen haftalık yedekleri siz silersiniz.
- **Deneme modu** varsayılan olarak açıktır: hiçbir mail gerçekten gitmez.
- **Gönderim sınırları:**
  - Günde en fazla 10 tanıtım maili gider (`GUNLUK_TANITIM_LIMITI`).
  - Aynı alan adına günde tek mail gider.
  - Tanıtım mailleri yalnız hafta içi 09:30–11:30 ve 14:00–16:30 saatleri arasında gönderilir.
  - Alan adının MX kaydı yoksa mail gönderilmez.
- **Listeden çıkma:** Her tanıtım mailinin altında "istemiyorsanız ÇIKAR yazın" notu ve List-Unsubscribe başlığı var. Panel internete açık bir adreste yayındaysa tek tıkla çıkış bağlantısı da eklenir.
- **Kara liste:** Şu adreslere bir daha tanıtım gitmez:
  - Listeden çıkmak isteyenler
  - Geri dönen (geçersiz) adresler
  - Mevcut müşteriler
- **Hatırlatma kuralı:** Cevap veren müşteriye hatırlatma gitmez.
- **Gelen kutusu:** Mailler "okundu" olarak işaretlenmez. Son işlenen mail numarası saklandığı için hiçbir mail iki kez işlenmez.
- **Gönderilmiş klasörü:** Gönderilen mailler mail programınızdaki "Gönderilmiş" klasörüne de kopyalanır. Telefondan bütün yazışmayı görürsünüz.
- **Denetim izi:** Her gönderim ve ret kaydedilir: kim, ne zaman, hangi profil sürümüyle, hangi bulgular görüldü, otomatik hazırlanan ilk metin ve gönderilen son metin.

## Teklifler (panelden)

Teklifi panelden hazırlarsınız; başka bir programa gerek yoktur.

1. **Teklifler → Yeni teklif.** Teklif isteyen bir mail geldiyse onay bekleyenlerdeki "Teklif dosyası" kartında **Bu talepten teklif hazırla** düğmesine basın; firma, e-posta, ürün, adet, şehir ve zemin forma kendiliğinden dolar.
2. Logoyu yükleyin, ürünü, zemini ve baskı renklerini seçin. Aynı görselde en fazla 3 seçenek ayrı ayrı fiyatlanır (ör. beyaz zemin / lacivert zemin).
3. **Teklif görselini hazırla.** Gerçek boş paket üzerine logolu mockup ve kalıcı teklif şablonunuzla 1800×3900 JPG (telefon ekranı) üretilir. Rakamları yalnız `teklif_hesapla.py` hesaplar (`fiyatlar.json`): adet minimuma ve koli katına yuvarlanır, klişe zemin dahil renk başına, Bodrum'da kargo yok.
4. **Mail taslağı oluştur.** Görsel ekli teklif maili onay bekleyenlere düşer. Mail metninde rakam yoktur; rakamlar ekteki görseldedir. Siz okuyup onaylayınca gider. Elden ya da başka yolla iletmek için **Görseli indir**, sonra **Elden / başka yolla gönderdim**.
5. **10. gün takibi.** Gönderimden 10 gün sonra müşteriden cevap gelmemişse kibar bir takip maili aynı yazışma zincirinde onay bekleyenlere düşer (Özet → "10 gündür cevapsız tekliflere takip hazırla" veya `python calistir.py otomatik`). Müşteri cevap verirse takip iptal olur; süresi (15 gün) dolan teklife takip yazılmaz.
6. Sonucu **Kabul edildi / Reddedildi** ile işaretleyin.

Teklif isteyen mailde resim eki (logo) varsa asistan onu kaydeder; teklif formunda "Maildeki resimler" altında seçilir, ayrıca dosya yüklemeniz gerekmez.

Teklif dosyaları `teklifler/` klasöründe durur. Görsel Pillow ile doğrudan çizilir; tarayıcı (Chrome) gerekmez. Yazı tipi (Inter, SIL OFL lisanslı) `fontlar/` klasöründe pakette gelir. Oshibori fiyatı dolar bazlı olduğu için otomatik hesaplanmaz.

**Isıtıcı dolap:** Teklif formunun altında adet ve TL tutar (KDV hariç, kargo dahil) yazılırsa teklife ayrı satır olarak eklenir ve toplama girer. Atölye'den ısıtıcılı talep gelirse ikisi de kendiliğinden dolar; değiştirebilir ya da adedi silip kaldırabilirsiniz. Fiyat 360 $, havluyla birlikte %10 indirimle 324 $; kargo adet başına 350 TL. Tutar boşsa dolar fiyatı yazılır ve toplama girmez.

## Rapor

**Rapor** sayfası son 7 gün, 30 gün veya tüm zamanlar için hunisi gösterir: tanıtım gönderildi → telefonla ulaşıldı → cevap geldi → teklif hazırlandı → gönderildi → kabul. Cevap oranı, teklif→kabul oranı, cevap bekleyen ve kabul edilen teklif tutarı ve sektöre göre tablo da burada. Hangi sektörün daha çok cevap verdiğine bakıp müşteri bulmayı ona göre yönlendirin.

**Bizi nereden buldular?** tablosu Google, Instagram, tavsiye gibi her kaynaktan kaç talep, teklif ve sipariş geldiğini gösterir. Kaynağı Gelen mailler, Atölye ya da Müşteriler sayfasındaki "Nereden buldu?" kutusundan seçersiniz; seçince kaydolur. Yeni sitenin formundan gelen mesajda kaynak işareti (ör. `(#Google)`, `(#IG-OSH12)`) varsa kutu kendiliğinden dolar. Sizin seçiminizi panel değiştirmez.

Müşteri bulmada **Toptancı** ve **Reklam/promosyon ajansı** da seçilebilir. Bunlara giden tanıtım maili ürünü kendi müşterilerine sunabilecekleri şekilde anlatır ("bir müşterinizin logosunu gönderin").

## Mükerrer kayıt ve yedek

- **Mükerrer kayıt:** Aynı telefon, aynı web sitesi veya aynı ilçede aynı ad ile gelen işletme yeniden eklenmez; eksik bilgileri (ör. sonradan bulunan e-posta) mevcut kayda eklenir. Eski kayıtlar için Müşteriler → **Mükerrerleri birleştir** (yazışması olan kayıt silinmez).
- **Yedek:** Veritabanı, teklif görselleri ve mail ekleri günde bir kez `yedekler/` klasörüne ZIP olarak alınır (son 30 yedek). Özet sayfasından **Şimdi yedek al** ve indir. Şifreler (.env) yedeğe konmaz. Geri yüklemek için paneli kapatıp ZIP'teki `satis.db` dosyasını asistan klasörüne koyun.
- **Atölye logoları:** Taleple gelen logo dosyaları `atolye_dosyalari/` klasöründe durur (toplam en çok 500 MB), talep silinince silinir. Ayrı bir ZIP'e yedeklenir (`logo-yedek-*.zip`, son 2 kopya); haftalık dış yedeğe girmez.
- **Haftalık şifreli dış yedek:** `.env` içinde `DIS_YEDEK_ADRESI` (hosting dışındaki bir adres) ve `YEDEK_SIFRESI` (en az 12 karakter) yazılırsa yedek haftada bir AES-256 ile şifrelenip o adrese mail olarak gider (deneme modunda da; müşteriye değil size gider). Mail sınırını aşarsa yalnız veritabanı gider ve Özet'te uyarı çıkar. Açmak için `python calistir.py yedek-coz dosya.zip.enc` ya da `openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -md sha256 -in dosya.zip.enc -out yedek.zip`. **Şifre kaybolursa yedekler açılamaz.**

## Kurulum (bir kez)

Gereken: Python 3.11 veya üstü.

```bash
cd satis-asistani
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # Windows: copy .env.example .env
```

Sonra `.env` dosyasını açıp doldurun:

| Ayar | Nereden alınır |
|---|---|
| `MAIL_SIFRESI` | Mail sağlayıcınızın **uygulama şifresi** bölümünden alın. Normal şifrenizi yazmayın. |
| `IMAP_SUNUCU` / `SMTP_SUNUCU` | Sağlayıcınızın ayar sayfasından alın (aşağıdaki tabloya bakın). |
| `YASAK_TERIMLER` | İsteğe bağlı: müşteriye asla yazılmaması gereken terimler, virgülle |
| `PANEL_SIFRESI` | Kendiniz belirleyin, en az 16 karakter (kısaysa panel açılmaz). |

| Sağlayıcı | IMAP | SMTP |
|---|---|---|
| Google Workspace | imap.gmail.com : 993 | smtp.gmail.com : 465 (ssl) |
| Microsoft 365 | outlook.office365.com : 993 | smtp.office365.com : 587 (starttls) |
| Yandex | imap.yandex.com : 993 | smtp.yandex.com : 465 (ssl) |
| cPanel hosting | mail.hijyenlab.com : 993 | mail.hijyenlab.com : 465 (ssl) |

Firma bilgileri `firma_profili.md` dosyasında, fiyatlar `fiyatlar.json` dosyasında durur. Birini değiştirdiğinizde `firma_profili.md`'nin en üstündeki `profil_surumu` tarihini güncelleyin. Fiyat paylaşımını açmak için aynı yerde `fiyat_paylasilabilir: evet` yazın.

Mevcut müşterilerinizin listesini panelde **Müşteriler → Listeden yükle** bölümünden "mevcut müşterilerim" işaretiyle yükleyin. Bu listedekilere tanıtım maili gitmez.

## Kullanım

```bash
python calistir.py panel
```

Tarayıcıda **http://127.0.0.1:5000** adresini açın ve panel şifrenizle girin. Sonra:

1. **Gelen kutusu → Kontrol et:** Gelen mailler sınıflandırılır, gerekenlere cevap taslağı hazırlanır.
2. **Müşteri bul:** Bir ilçe yazın, örneğin Bodrum, Marmaris veya Fethiye. Bulunan işletmeler öncelik puanına göre sıralanır. Puanı sektör, Bodrum'da olması, zincir olması ve e-postası bulunması belirler.
3. **Tanıtım taslakları → Taslak yaz:** Önce 5–10 işletmeyle başlayın.
4. **Onay bekleyenler:** Taslakları okuyun, gerekirse düzeltin, gönderin. **Kaydet** metni göndermeden saklar. Gönderilemeyen mail listede "Gönderilemedi" olarak kalır; bağlantı yarıda koptuysa "gitmiş olabilir" bölümüne düşer ve siz Gönderilmiş klasörüne bakmadan yeniden gitmez. Reddettiğiniz taslağı sayfanın altından geri alabilirsiniz.
5. **Telefon listesi:** E-postası olmayan işletmeler (çoğu kebapçı ve fast food böyledir) sektörüne göre telefon konuşma notuyla listelenir. Aradıktan sonra Arandı / İlgileniyor / İlgilenmiyor olarak işaretlersiniz. WhatsApp kullanılmaz. Aynı liste CSV olarak da indirilir.

Deneme modunda birkaç gün kullanıp taslakları beğendiğinizde `.env` içinde `DENEME_MODU=0` yapın.

### Otomatik kontrol (isteğe bağlı)

Gelen kutusunun her saat kendiliğinden kontrol edilmesi için:

```bash
# Linux/Mac crontab -e
0 * * * * cd /yol/satis-asistani && .venv/bin/python calistir.py otomatik
```

Windows'ta Görev Zamanlayıcı ile `python calistir.py otomatik` komutunu saatlik çalıştırın. Bu komut gelen kutusunu işler, hatırlatma ve teklif takip taslaklarını hazırlar; hiçbir mail göndermez.

## Gerçek gönderime geçmeden önce

1. Alan adınızda **SPF, DKIM ve DMARC** kayıtları kurulu olsun. DMARC'a `p=none` ile başlayın. Tanıtım için mümkünse ayrı bir alt alan adı kullanın.
2. Yeni bir adresten gönderiyorsanız ilk hafta günde 5–10 mail ile "ısındırın" (`GUNLUK_TANITIM_LIMITI`, varsayılan 10).
3. 6563 sayılı Kanun / İYS ve KVKK aydınlatma metni için mali müşavir veya avukat teyidi alın. (Yapay zeka kullanılmadığı için gelen mailler hiçbir dış servise gönderilmez; her şey hosting'de kalır.)
4. Tanıtım maillerinin alt bilgisindeki şirket bilgileri (unvan, MERSİS, vergi dairesi/no, adres) varsayılan olarak doludur; değişirse `.env` içinde `FIRMA_MERSIS`, `FIRMA_VERGI`, `FIRMA_ADRES` ile güncelleyin. Biri boş kalırsa `DENEME_MODU=0` olsa bile hiçbir mail gitmez ve Özet sayfasında kırmızı uyarı çıkar.
5. Deneme modunda "gönderilmiş gibi" kaydedilenleri sıfırlayın: Özet → **Deneme kayıtlarını sıfırla** (veya `python calistir.py deneme-sifirla`). Böylece o işletmelere ilk tanıtım maili gerçekten gider ve hiç almadıkları bir maile hatırlatma gitmez.
6. Ondan sonra `DENEME_MODU=0` yapın.

## Hata durumları

- **İşlenemeyen mail:** Bir mail 3 kontrolde de hata verirse (ör. bozuk biçimli bir mail) "işlenemedi" olarak kaydedilir, gelen kutusu diğer maillere devam eder. Özet sayfasında uyarı çıkar; Gelen mailler → İşlenemeyenler'den elle bakın.
- **Olası listeden çıkma talebi:** "İstemiyoruz", "listeden çıkarın" gibi ürünle de ilgili olabilecek cümleler otomatik kara listeye alınmaz; Özet sayfasında uyarı çıkar. Gelen mailler → Olası çıkış talepleri'nden **3 iş günü içinde** "Listeden çıkar" ya da "Çıkış talebi değil" deyin. Kesin ifadeler ("ÇIKAR", "beni listenizden çıkarın", "mail almak istemiyorum") yine otomatik işlenir.
- **Aynı iş iki kez:** Panel ve saatlik görev aynı işi aynı anda başlatmaz; biri çalışıyorsa diğeri atlanır.
- **İlk bağlantı:** Mail hesabı ilk kez bağlandığında yalnız son 3 günün mailleri işlenir; eski yazışmalara cevap taslağı yazılmaz.

## Yasal not

Bireylere izinsiz ticari ileti göndermek 6563 sayılı Kanun'a göre yasaktır. Sistem bu yüzden yalnızca işletmelerin kurumsal adreslerine yazacak şekilde tasarlandı. Esnaf ve tacirlere gönderimde İYS (İleti Yönetim Sistemi) yükümlülüğünüzü mali müşavirinize veya avukatınıza teyit ettirin.

## Testler

```bash
python -m pytest -q tests
```
