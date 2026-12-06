# Yeni sayfaların webmaster teslim dosyalarını üretir: teslim3.py
import re, json, os, shutil, subprocess, urllib.parse
from PIL import Image
S = '/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad'
C = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma'
OUT = C + '/teslim/yeni-sayfalar'
TABAN = '/wp-content/uploads/hijyenlab-yeni-sayfalar/'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg']
SAYFA = {'oshibori': 'oshibori_taslak', 'isitici': 'isitici_taslak', 'sicak-soguk': 'sicaksoguk_taslak', 'rulo': 'urun_rulo', 'katli': 'urun_katli', 'mendil': 'urun_mendil'}
# ürün sayfalarının kaynağı depodadır; her derlemede kopyalanır
for _a in ('rulo', 'katli', 'mendil'):
    shutil.rmtree(f'{S}/urun_{_a}', ignore_errors=True); shutil.copytree(f'{C}/yeni-sayfalar/{_a}/g', f'{S}/urun_{_a}/g'); shutil.copy(f'{C}/yeni-sayfalar/{_a}/kaynak-tr.html', f'{S}/urun_{_a}/sayfa.html')
META = {'tr': json.load(open(S + '/ceviri3/meta.json'))}
for L in DILLER[1:]:
    META[L] = json.load(open(f'{S}/ceviri3/{L}.json'))['meta']
WA = {}
for L in DILLER[1:]:
    t = open(f'{C}/teslim/hijyenlab-ana-sayfa-{L}.html').read()
    WA[L] = re.search(r'https://wa\.me/905425699869\?text=[^"]*', t).group(0)
WA['tr'] = 'https://wa.me/905425699869?text=Merhaba%2C%20bilgi%20almak%20istiyorum.'
ISI = {'tr': 'Merhaba, BM41 ıslak havlu ısıtıcısı hakkında bilgi almak istiyorum.',
       'en': 'Hello, I would like information about the BM41 towel warmer.',
       'de': 'Guten Tag, ich hätte gerne Informationen zum Handtuchwärmer BM41.',
       'fr': 'Bonjour, je souhaiterais des informations sur le chauffe-serviettes BM41.',
       'es': 'Hola, quisiera información sobre el calentador de toallas BM41.',
       'ru': 'Здравствуйте, я хотел(а) бы получить информацию о подогревателе полотенец BM41.',
       'ro': 'Bună ziua, aș dori informații despre încălzitorul de prosoape BM41.',
       'ar': 'مرحبًا، أودّ الحصول على معلومات حول جهاز تسخين المناشف BM41.',
       'el': 'Γεια σας, θα ήθελα πληροφορίες για τον θερμαντήρα πετσετών BM41.',
       'bg': 'Здравейте, бих искал(а) информация за нагревателя за кърпи BM41.'}
# görsel adları (anahtar kelimeli)
AD = {'sahne.jpg': 'oshibori-paket-ve-havlu', 'cift.jpg': 'logolu-oshibori-beyaz-renkli', 'renkli.jpg': 'logolu-oshibori-renkli-zemin', 'renkli-3.jpg': 'logolu-oshibori-renkli-zemin',
      'isitici.jpg': 'islak-havlu-isiticisi-oshibori', 'buzdolabi.jpg': 'soguk-havlu-buzdolabi', 'ifra-logo.png': 'ifra-logo',
      'koku-cay.png': 'islak-havlu-kokusu-cay', 'koku-flambeau.png': 'islak-havlu-kokusu-flambeau', 'koku-limon.png': 'islak-havlu-kokusu-limon',
      'koku-mandalina.png': 'islak-havlu-kokusu-mandalina', 's_restoran_1.jpg': 'oshibori-restoran', 's_otel_1.jpg': 'oshibori-otel',
      's_yat_3.jpg': 'oshibori-yat-tekne', 's_ucak_1.jpg': 'oshibori-havayolu', 's_spa_4.jpg': 'oshibori-spa',
      'bm41-4.jpg': 'islak-havlu-isiticisi-bm41-on', 'bm41-5.jpg': 'islak-havlu-isiticisi-bm41-tezgah', 'bm41-6.jpg': 'islak-havlu-isiticisi-bm41',
      'bm41-8.jpg': 'islak-havlu-isiticisi-bm41-sepetler', 'sepet.mp4': 'islak-havlu-isiticisi-bm41-sepet', 'sepet_poster.jpg': 'islak-havlu-isiticisi-bm41-sepet-poster',
      'oshibori.jpg': 'logolu-oshibori', 'oshibori-tabak.jpg': 'oshibori-tabak-yesil-cay', 'rulo.jpg': 'logolu-rulo-islak-havlu', 'katli.jpg': 'logolu-katli-islak-havlu', 'mendil.jpg': 'logolu-islak-mendil',
      'rulolar.png': 'sicak-soguk-rulo-islak-havlu', 'olcek-rulo.jpg': 'rulo-islak-havlu-paketi', 'olcek-oshibori.jpg': 'oshibori-paketi',
      'olcek-katli.jpg': 'katli-islak-havlu-paketi', 'olcek-mendil.jpg': 'islak-mendil-paketi',
      'olcek-rulo-k.jpg': 'rulo-islak-havlu-paketi-olcek', 'olcek-katli-k.jpg': 'katli-islak-havlu-paketi-olcek', 'olcek-mendil-k.jpg': 'islak-mendil-paketi-olcek'}
for k in range(6):
    AD[f'buhar-{k}.webp'] = f'sicak-havlu-buhar-{k}'
G = OUT + '/gorseller'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(G)
yeni = {}
for d in SAYFA.values():
    for f in os.listdir(f'{S}/{d}/g'):
        if f not in AD:
            continue
        src = f'{S}/{d}/g/{f}'
        if f.endswith('.mp4'):
            ad = AD[f] + '.mp4'; shutil.copy(src, G + '/' + ad)
        else:
            im = Image.open(src); im.load()
            ad = AD[f] + '.webp'
            im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
            im.thumbnail((1400, 1400)); im.save(G + '/' + ad, 'WEBP', quality=84, method=6)
        yeni[f] = ad
# CSS kapsamı: her seçicinin başına .hl-yeni
def kapsa(css):
    out = []; i = 0
    def blok(css):
        res = ''; pos = 0
        while pos < len(css):
            j = css.find('{', pos)
            if j < 0:
                res += css[pos:]; break
            sel = css[pos:j].strip()
            if sel.startswith('@media') or sel.startswith('@supports'):
                depth = 1; k = j + 1
                while depth:
                    if css[k] == '{': depth += 1
                    elif css[k] == '}': depth -= 1
                    k += 1
                res += sel + '{' + blok(css[j + 1:k - 1]) + '}'; pos = k; continue
            depth = 1; k = j + 1
            while depth:
                if css[k] == '{': depth += 1
                elif css[k] == '}': depth -= 1
                k += 1
            body = css[j + 1:k - 1]
            if sel.startswith('@'):
                res += sel + '{' + body + '}'
            else:
                ss = []
                for s in sel.split(','):
                    s = s.strip()
                    if s in ('body', 'html', ':root', '*'):
                        ss.append('.hl-yeni' if s != '*' else '.hl-yeni *')
                    elif s.startswith('body ') or s.startswith('html '):
                        ss.append('.hl-yeni ' + s.split(' ', 1)[1])
                    elif s.startswith(':root'):
                        ss.append('.hl-yeni' + s[5:])
                    else:
                        ss.append('.hl-yeni ' + s)
                res += ','.join(ss) + '{' + body + '}'
            pos = k
        return res
    return blok(css)
SEO = []
for sayfa, d in SAYFA.items():
    for L in DILLER:
        tmp = f'{S}/ceviri3/_t_{sayfa}_{L}.html'
        if L == 'tr':
            shutil.copy(f'{S}/{d}/sayfa.html', tmp)
        else:
            subprocess.run(['python3', S + '/ceviri3/uygula3.py', f'{S}/{d}/sayfa.html', L, tmp], check=True, capture_output=True)
        s = open(tmp).read()
        m = META[L]
        ev = '/' if L == 'tr' else f'/{L}/'
        urun = ev + ('#urunler' if L in ('tr','ru','ro') else '#product')
        H = {'ana': ev, 'urunler': urun, 'numune': ev + '#ucretsiz-numune', 'fiyat': ev + '#hl-atolye-uygulama', 'wa': WA[L],
             'wa_isitici': 'https://wa.me/905425699869?text=' + urllib.parse.quote(ISI[L]),
             'oshibori': m['oshibori']['adres'], 'isitici': m['isitici']['adres'], 'sicak': m['sicak-soguk']['adres'],
             'rulo': m['rulo']['adres'], 'katli': m['katli']['adres'], 'mendil': m['mendil']['adres']}
        def lnk(mm):
            k = mm.group(1); url = H[k]
            ek = ' target="_blank" rel="noopener"' if url.startswith('http') else ''
            return f'href="{url}"{ek}'
        s = re.sub(r'href="#" data-hl="([a-z_]+)" onclick="return false"', lnk, s)
        # taslak öğelerini çıkar
        s = re.sub(r'<div class="not">.*?</div>\s*', '', s, flags=re.S)
        s = re.sub(r'<header class="wp">.*?</header>\s*', '', s, flags=re.S)
        s = re.sub(r'<footer class="alt">.*?</footer>\s*', '', s, flags=re.S)
        s = re.sub(r'<div class="ic yol">.*?</div>\s*', '', s, flags=re.S)
        s = re.sub(r'<title>.*?</title>|<meta name="claude:[^>]*>|<!doctype html>|<html lang="tr">|<meta charset="utf-8">|<meta name="viewport"[^>]*>', '', s)
        s = re.sub(r'<script>document\.documentElement\.lang=.*?</script>', '', s)
        # görsel yolları
        for f, ad in yeni.items():
            s = s.replace(f'"g/{f}"', f'"{TABAN}{ad}"')
        assert '"g/' not in s, (sayfa, L, re.findall(r'"g/[^"]+"', s)[:3])
        # CSS kapsamı
        def st(mm):
            sifir = '.hl-yeni h1,.hl-yeni h2,.hl-yeni h3,.hl-yeni h4,.hl-yeni p,.hl-yeni li,.hl-yeni td,.hl-yeni summary,.hl-yeni figcaption{font-family:inherit;text-transform:none;letter-spacing:normal}.hl-yeni img,.hl-yeni video{border:0;max-width:100%}.hl-yeni table td{border:0;border-bottom:1px solid #edf1f8}.hl-yeni a{text-decoration:none}.hl-yeni ul,.hl-yeni ol{margin-left:0}'
            global ilk
            on = sifir if ilk else ''
            ilk = False
            return '<style>' + on + kapsa(mm.group(1)) + '</style>'
        global ilk
        ilk = True
        s = re.sub(r'<style>(.*?)</style>', st, s, flags=re.S)
        s = s.replace('document.querySelector(\'.ss\')', 'document.querySelector(\'.hl-yeni .ss\')')
        s = re.sub(r'<!-- adres: [^>]*-->\s*', '', s)
        yon = ' dir="rtl"' if L == 'ar' else ''
        bas = f'<!-- HijyenLab · {m[sayfa]["baslik"]} · adres: {m[sayfa]["adres"] if L != "tr" else META["tr"][sayfa]["adres"]} · görseller {TABAN} klasörüne yüklenir -->\n'
        s = bas + f'<div class="hl-yeni" lang="{L}"{yon}>\n' + s.strip() + '\n</div>\n'
        os.makedirs(f'{OUT}/{L}', exist_ok=True)
        open(f'{OUT}/{L}/hijyenlab-{sayfa}-{L}.html', 'w').write(s)
        os.remove(tmp)
        SEO.append((L, sayfa, m[sayfa]['adres'] if L != 'tr' else META['tr'][sayfa]['adres'], m[sayfa]['baslik'], m[sayfa]['aciklama']))
ADN = {'oshibori': 'Oshibori', 'isitici': 'Islak havlu ısıtıcısı', 'sicak-soguk': 'Sıcak ve soğuk havlu servisi', 'rulo': 'Rulo ıslak havlu', 'katli': 'Katlı ıslak havlu', 'mendil': 'Logolu ıslak mendil'}
with open(OUT + '/seo-basliklar-ve-adresler.txt', 'w') as f:
    f.write('HijyenLab · Yeni sayfalar: adres, Google başlığı ve açıklaması (her dil)\n')
    f.write('Nereye: WordPress sayfa adresi (kalıcı bağlantı) + Yoast SEO başlığı ve meta açıklama\n\n')
    for sayfa in SAYFA:
        f.write('=' * 70 + '\n' + ADN[sayfa].upper() + '\n' + '=' * 70 + '\n')
        for L, sy, adr, b, a in SEO:
            if sy == sayfa:
                f.write(f'{L.upper():3} Adres:     {adr}\n    Başlık:    {b}\n    Açıklama:  {a}\n\n')
print('tamam', len(yeni), 'görsel')
import subprocess
subprocess.run(['python3', C + '/seo_son.py', OUT], check=True)
