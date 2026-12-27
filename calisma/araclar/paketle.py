# Webmaster için TEK paket: calisma/teslim/HijyenLab_Webmaster_Paketi.zip
# 16.12.2026 (madde 26): pakette hijyenlab-kurulum.zip ve WEBMASTER_TALIMATI.txt var.
# 27.12.2026: üçüncü dosya indexnow-adresler.json (talimat 2.10); adresler her seferinde sayfalardan okunur.
# Yardımcı listeler (menü, yönlendirme, test, prova) talimatın sonuna EK olarak eklenir.
# 25.12.2026: atölye kurulumu ayrı pakettedir (HijyenLab_Atolye_Kurulum.zip, atölye oturumu üretir); eski EK E çıkarıldı.
# arsiv/, yedek-elle-kurulum/ ve geçersiz belgeler artık pakete girmez (dosyalar teslim/ içinde durur).
# 27.12.2026: webmaster'a giden son paket araclar/yayin_paketi.py ile üretilir; bu dosya onun site parçasını hazırlar.
# Zip'ler git'e konmaz (.gitignore). Sıra: derleme betikleri → son_duzeltmeler.py → eklenti_paketle.py → paketle.py
import os, re, zipfile
from indexnow_listesi import json_metni

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = K + '/teslim'
OUT = T + '/HijyenLab_Webmaster_Paketi.zip'
EKLENTI = T + '/hijyenlab-kurulum.zip'
TALIMAT = T + '/WEBMASTER_TALIMATI.txt'
EKLER = [  # (ek harfi, ad, kaynak dosya)
    ('A', 'MENU_LISTESI', T + '/MENU_LISTESI.txt'),
    ('B', 'YONLENDIRME_LISTESI', T + '/YONLENDIRME_LISTESI.txt'),
    ('C', 'YAYIN_GUNU_TEST_LISTESI', T + '/YAYIN_GUNU_TEST_LISTESI.txt'),
    ('D', 'YAYIN_PROVASI', K + '/docs/YAYIN_PROVASI.md'),
]

assert os.path.isfile(EKLENTI), 'önce araclar/eklenti_paketle.py'
for _, _, f in EKLER:
    assert os.path.isfile(f), f

# Eklenti zip boyutu talimatta doğru yazsın: ölç, kaynaktaki "yaklaşık N MB" ifadelerini güncelle.
mb = max(1, round(os.path.getsize(EKLENTI) / 1e6))
t = open(TALIMAT, encoding='utf-8').read()
t2 = re.sub(r"(Dosya yaklaşık )\d+( MB'tır)", rf'\g<1>{mb}\2', t)
assert t2.count(f'yaklaşık {mb} MB') >= 1, 'talimatta zip boyutu satırı bulunamadı'
assert mb < 64, 'eklenti zip 64 MB sınırını aşıyor; talimattaki yükleme sınırını da güncelleyin'
if t2 != t:
    open(TALIMAT, 'w', encoding='utf-8').write(t2)

# Tek talimat = ana metin + ekler
parca = [t2.rstrip() + '\n']
for harf, ad, f in EKLER:
    baslik = f'EK {harf} · {ad}'
    parca.append('\n\n' + '#' * 78 + '\n' + baslik + '\n' + '#' * 78 + '\n\n' + open(f, encoding='utf-8').read().rstrip() + '\n')
tek = ''.join(parca)
for yasak in ('yedek-elle-kurulum/', 'arsiv/'):
    assert yasak not in tek, f'talimatta artık pakette olmayan klasör geçiyor: {yasak}'

with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('WEBMASTER_TALIMATI.txt', tek)
    z.write(EKLENTI, 'hijyenlab-kurulum.zip')
    z.writestr('indexnow-adresler.json', json_metni())
with zipfile.ZipFile(OUT) as z:
    adlar = z.namelist()
assert adlar == ['WEBMASTER_TALIMATI.txt', 'hijyenlab-kurulum.zip', 'indexnow-adresler.json'], adlar
print(OUT, len(adlar), 'dosya', round(os.path.getsize(OUT) / 1e6, 1), 'MB · eklenti', round(os.path.getsize(EKLENTI) / 1e6, 1), 'MB',
      '· talimat', tek.count('\n'), 'satır')
