# Webmaster için TEK paket: calisma/teslim/HijyenLab_Webmaster_Paketi.zip
# Kullanılan dosyalar numaralı klasörlerde; eski bölüm dosyaları ve eski talimatlar yalnızca arsiv/ içinde.
# Sıra: derleme betikleri → son_duzeltmeler.py → paketle.py
import os, glob, zipfile

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = K + '/teslim'
OUT = T + '/HijyenLab_Webmaster_Paketi.zip'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']
plan = []  # (kaynak, zip içindeki yol)


def ekle(src, hedef):
    if os.path.isfile(src):
        plan.append((src, hedef))
    elif os.path.isdir(src):
        for f in sorted(glob.glob(src + '/**/*', recursive=True)):
            if os.path.isfile(f):
                plan.append((f, hedef + '/' + os.path.relpath(f, src)))


# Webmasterın kullandığı: talimat + kurulum eklentisi (eklenti_paketle.py üretir)
assert os.path.isfile(T + '/hijyenlab-kurulum.zip'), 'önce araclar/eklenti_paketle.py'
ekle(T + '/WEBMASTER_TALIMATI.txt', 'WEBMASTER_TALIMATI.txt')
ekle(T + '/MENU_LISTESI.txt', 'MENU_LISTESI.txt')  # 09.12.2026 menü kurulumu
ekle(T + '/YONLENDIRME_LISTESI.txt', 'YONLENDIRME_LISTESI.txt')  # 12.12.2026
ekle(T + '/YAYIN_GUNU_TEST_LISTESI.txt', 'YAYIN_GUNU_TEST_LISTESI.txt')  # 12.12.2026
ekle(T + '/hijyenlab-kurulum.zip', 'hijyenlab-kurulum.zip')
ekle(T + '/ATOLYE_CLOUDFLARE_KURULUM.md', 'ATOLYE_CLOUDFLARE_KURULUM.md')  # atölye kurulumu (kaynak: atölye deposu ozellik/cloudflare)
# Yedek yöntem: eklenti kullanılamazsa elle kurulum dosyaları
Y = 'yedek-elle-kurulum/'
ekle(T + '/ELLE_KURULUM_TALIMATI.txt', Y + 'ELLE_KURULUM_TALIMATI.txt')
ekle(T + '/hijyenlab-baslik-kodu.html', Y + '1-baslik-kodu/hijyenlab-baslik-kodu.html')
for L in DILLER:
    ekle(f'{T}/hijyenlab-ana-sayfa-{L}.html', Y + f'2-ana-sayfalar/hijyenlab-ana-sayfa-{L}.html')
for f in ['hijyenlab-seo-basliklar.txt', 'hijyenlab-paylasim-1200x630.jpg', 'hijyenlab-paylasim-1200x630-en.jpg']:
    ekle(f'{T}/{f}', Y + f'2-ana-sayfalar/{f}')
ekle(T + '/yeni-sayfalar', Y + '3-yeni-sayfalar')
ekle(T + '/paylasim', Y + '6-paylasim-gorselleri')  # 09.12.2026
for f in glob.glob(T + '/blog/*'):
    ekle(f, Y + '4-blog/' + ('gorseller' if os.path.basename(f) == 'gorseller' else 'tr/' + os.path.basename(f)))
for L in DILLER[1:]:
    ekle(f'{T}/blog-diller/{L}', Y + f'4-blog/{L}')
for f in ['llms.txt', 'hijyenlab-logo-kobalt.svg', 'hijyenlab-logo-kobalt.png', 'hijyenlab-form-eposta.php']:
    ekle(f'{T}/{f}', Y + f'5-site-dosyalari/{f}')

# arşiv: eski talimatlar (eski bölüm dosyaları 07.12.2026'da kaldırıldı: eski atölye adresi içeriyordu, kullanılmıyordu)
for f in ['EK_AYRINTILI_TALIMAT.txt', 'SUNUCU_IHTIYAC_LISTESI.txt', 'hijyenlab-cerez-head.html',
          'hijyenlab-kvkk-aydinlatma-metni.html', 'onizleme-masaustu.jpg', 'onizleme-telefon.jpg']:
    ekle(f'{T}/{f}', 'arsiv/' + f)
ekle(T + '/gorseller', 'arsiv/ana-sayfa-gorselleri-yedek')

yollar = [h for _, h in plan]
assert len(yollar) == len(set(yollar)), 'aynı yol iki kez'
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    for src, h in plan:
        z.write(src, h)
print(OUT, len(plan), 'dosya', round(os.path.getsize(OUT) / 1e6, 1), 'MB')
