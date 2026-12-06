# Blog teslim paketi: calisma/blog/blog-taslak-tr.html → calisma/teslim/blog/
# Her yazı ayrı HTML (Elementor HTML bileşeni), blog ana sayfası, görseller (webp), SEO listesi.
import re, os, shutil, html, sys, json
from PIL import Image
K = '/home/user/HijyenLab-Tasar-m-At-lyesi/calisma'
DIL = sys.argv[1] if len(sys.argv) > 1 else 'tr'
SRC = K + f'/blog/blog-taslak-{DIL}.html'
G = K + '/blog/g'
OUT = K + '/teslim/blog' if DIL == 'tr' else K + f'/teslim/blog-diller/{DIL}'
TABAN = '/wp-content/uploads/hijyenlab-blog/'
if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT + '/gorseller')
t = open(SRC, encoding='utf-8').read()
# Yabancı dil: arayüz metinleri, bağlantı haritası
SP = '/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad'
UI = {"Ana sayfa": "Ana sayfa", "Blog": "Blog", "Blog'daki diğer yazılar": "Blog'daki diğer yazılar", "Tüm yazılar →": "Tüm yazılar →", "Okumaya devam →": "Okumaya devam →",
      "blog_giris": "Rulo ıslak havlu, Oshibori, sıcak havlu servisi, ölçüler, kokular ve logolu sipariş hakkında merak edilenler.",
      "blog_baslik": "Blog · Islak Havlu, Oshibori ve Sıcak Havlu Rehberi | HijyenLab",
      "blog_aciklama": "Rulo ıslak havlu, Oshibori, sıcak havlu servisi, ölçüler, kokular ve logolu sipariş hakkında merak edilenler. HijyenLab blog.", "blog_adres": "/blog/"}
ANA, YUKARI_ETIKET = '/', 'Sayfanın başına dön'
if DIL != 'tr':
    UI = json.load(open(f'{SP}/blogceviri/ui-{DIL}.json', encoding='utf-8'))
    ANA = f'/{DIL}/'
    YUKARI_ETIKET = re.search(r'hl-yukari" aria-label="([^"]+)"', open(f'{K}/teslim/yeni-sayfalar/{DIL}/hijyenlab-sicak-soguk-{DIL}.html', encoding='utf-8').read()).group(1)
    MT = json.load(open(f'{SP}/ceviri3/{DIL}.json', encoding='utf-8'))['meta']
    UR = '#urunler' if DIL in ('ru', 'ro') else '#product'
    HARITA = {'/#hl-atolye-uygulama': f'/{DIL}/#hl-atolye-uygulama', '/#ucretsiz-numune': f'/{DIL}/#ucretsiz-numune', '/#urunler': f'/{DIL}/{UR}',
              '/oshibori/': MT['oshibori']['adres'], '/islak-havlu-isiticisi/': MT['isitici']['adres'], '/sicak-soguk-havlu-servisi/': MT['sicak-soguk']['adres'],
              '/rulo-islak-havlu/': MT['rulo']['adres'], '/katli-islak-havlu/': MT['katli']['adres'], '/logolu-islak-mendil/': MT['mendil']['adres'], '/blog/': UI['blog_adres']}
    tr = open(K + '/blog/blog-taslak-tr.html', encoding='utf-8').read()
    ta = dict(re.findall(r'<article id="yazi(\d+)">.*?<b>Adres:</b>\s*(\S+)', tr, re.S))
    ya = dict(re.findall(r'<article id="yazi(\d+)">.*?<b>Adres:</b>\s*(\S+)', t, re.S))
    for n, a in ta.items():
        HARITA[a] = ya[n]
    def bag(m):
        h = m.group(1)
        assert h in HARITA or not h.startswith('/'), (DIL, h)
        return 'href="' + HARITA.get(h, h) + '"'
    govdeler = re.sub(r'href="([^"]+)"', bag, t[t.index('<article id="yazi1">'):])
    t = t[:t.index('<article id="yazi1">')] + govdeler
    # Türkçe metinli Oshibori afişi yerine yazısız fotoğraf
    t = t.replace('g/oshibori-tabak-yesil-cay.jpg', 'g/oshibori-tabak.jpg')
LANG = '' if DIL == 'tr' else f' lang="{DIL}"' + (' dir="rtl"' if DIL == 'ar' else '')

CSS = '''<style id="hl-blog-stil">
.hl-blog{--lac:#1638c4;--gri:#5b6570;--buz:#c9f0ff;--zemin:#f3f6fd;max-width:820px;margin:0 auto;padding:0 max(5vw,20px) 40px;color:#2c3640;font:18px/1.65 Blinker,Helvetica,Arial,sans-serif;box-sizing:border-box}
.hl-blog *,.hl-blog *::before,.hl-blog *::after{box-sizing:border-box;min-width:0}
.hl-blog .yol{font-size:14px;color:var(--gri);padding-top:22px}.hl-blog .yol a{color:var(--lac);text-decoration:none}
.hl-blog article{padding-block:22px 10px}
.hl-blog .ust{font-size:14px;color:var(--gri);margin-bottom:8px}
.hl-blog .ust span{background:var(--buz);color:#0b2286;font-weight:700;border-radius:999px;padding:2px 10px;margin-right:8px}
.hl-blog h1{font-size:38px;line-height:1.1;color:var(--lac);margin:0 0 14px;font-family:inherit}
.hl-blog h2{font-size:25px;line-height:1.2;color:#0b2286;margin:30px 0 8px;font-family:inherit}
.hl-blog h3{font-family:inherit}
.hl-blog p{margin:0 0 14px}
.hl-blog ul{margin:0 0 14px;padding-left:22px}
.hl-blog li{margin-bottom:6px}
.hl-blog .giris{font-size:20px;color:#3a4552}
.hl-blog figure{margin:22px 0;background:var(--zemin);border-radius:22px;padding:16px}
.hl-blog figure img{width:100%;height:auto;display:block;border-radius:12px}
.hl-blog figcaption{font-size:14.5px;color:var(--gri);margin-top:8px}
.hl-blog .ikili{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:end}
.hl-blog .ikili img{width:100%;height:auto;aspect-ratio:1;object-fit:contain}.hl-blog .ikili div{text-align:center;font-size:14px;color:var(--gri)}
.hl-blog .tablo{overflow-x:auto;margin:16px 0}
.hl-blog table{width:100%;border-collapse:collapse;font-size:16px;border:0}
.hl-blog th,.hl-blog td{text-align:left;padding:10px 12px;border:0;border-bottom:1px solid #e6ebf5;background:none}
.hl-blog th{color:var(--lac)}
.hl-blog .cta{background:var(--lac);color:#fff;border-radius:22px;padding:22px 24px;margin:24px 0 0}
.hl-blog .cta b{display:block;font-size:21px}
.hl-blog .cta span{color:#dbe4ff}
.hl-blog details{background:#f3f6fd;border-radius:14px;margin:8px 0}.hl-blog summary{cursor:pointer;padding:12px 16px;font-weight:700;color:#0b2286}.hl-blog details p{margin:0;padding:0 16px 12px}
.hl-blog .ic-l{color:var(--lac);font-weight:600;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px}
.hl-blog .cta-b{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.hl-blog .cta-b a{display:inline-block;padding:11px 20px;border-radius:999px;font-weight:700;text-decoration:none}.hl-blog .cta-b .bt1{background:#fff;color:var(--lac)}.hl-blog .cta-b .bt2{border:1.5px solid #fff;color:#fff}
.hl-blog .diger{border-top:1px solid #e6ebf5;margin-top:34px;padding-top:20px}.hl-blog .diger b{color:#0b2286;font-size:19px}.hl-blog .diger a{display:block;color:var(--lac);font-weight:600;text-decoration:none;padding:6px 0}
.hl-blog .kartlar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:22px}
.hl-blog .kart{display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 8px 24px rgba(20,40,90,.08);text-decoration:none;color:inherit}
.hl-blog .kart .r{background:var(--zemin);aspect-ratio:16/10;display:grid;place-items:center;padding:12px}.hl-blog .kart .r img{width:100%;height:100%;object-fit:contain}
.hl-blog .kart .m{padding:16px 18px 20px}.hl-blog .kart h2{font-size:21px;margin:8px 0 6px;color:var(--lac)}.hl-blog .kart p{font-size:16px;color:#4a5560;margin:0 0 10px}.hl-blog .kart .dv{font-weight:700;color:var(--lac)}
''' + re.search(r'<style id="kokular4">(.*?)</style>', t, re.S).group(1).replace('.kokular4', '.hl-blog .kokular4').replace('.kk4', '.hl-blog .kk4').replace('.hl-blog .hl-blog', '.hl-blog') + '\n' + re.sub(r'\.olcek4', '.hl-blog .olcek4', re.search(r'<style id="olcek4">(.*?)</style>', t, re.S).group(1)) + '''
@media(max-width:600px){.hl-blog h1{font-size:30px}.hl-blog h2{font-size:22px}.hl-blog .ikili{grid-template-columns:1fr 1fr}.hl-blog{font-size:17px}.hl-blog .kartlar{grid-template-columns:1fr}}
</style>
<link href="https://fonts.googleapis.com/css2?family=Blinker:wght@400;600;700&display=swap" rel="stylesheet">
'''
YUKARI = open('/tmp/claude-0/-home-user-HijyenLab-Tasar-m-At-lyesi/fd779e78-e5cb-5ed2-9c05-f1928d01fc0b/scratchpad/sicaksoguk_taslak/sayfa.html', encoding='utf-8').read()
YUKARI = YUKARI[YUKARI.index('<button type="button" class="hl-yukari"'):]
YUKARI = YUKARI[:YUKARI.rindex('</script>') + 9].replace('aria-label="Sayfanın başına dön"', 'aria-label="' + YUKARI_ETIKET + '"')

ADLAR = {'bm41-6.jpg': 'islak-havlu-isiticisi-bm41.webp', 'koku-cay.png': 'islak-havlu-kokusu-cay.webp', 'koku-flambeau.png': 'islak-havlu-kokusu-flambeau.webp',
         'koku-limon.png': 'islak-havlu-kokusu-limon.webp', 'koku-mandalina.png': 'islak-havlu-kokusu-mandalina.webp',
         'olcek-rulo.jpg': 'rulo-islak-havlu-paketi.webp', 'olcek-oshibori.jpg': 'oshibori-paketi.webp', 'olcek-katli.jpg': 'katli-islak-havlu-paketi.webp', 'olcek-mendil.jpg': 'islak-mendil-paketi.webp',
         'olcek-rulo-k.jpg': 'rulo-islak-havlu-paketi-olcek.webp', 'olcek-oshibori-k.jpg': 'oshibori-paketi-olcek.webp', 'olcek-katli-k.jpg': 'katli-islak-havlu-paketi-olcek.webp', 'olcek-mendil-k.jpg': 'islak-mendil-paketi-olcek.webp',
         'oshibori-tabak.jpg': 'oshibori-tabakta-yesil-cay-kokulu.webp', 'rulo-cift.jpg': 'logolu-rulo-islak-havlu-beyaz-renkli.webp', 'rulolar.png': 'sicak-havlu-rulo-islak-havlu.webp',
         's_restoran_1.jpg': 'restoranda-islak-havlu-servisi.webp'}
ad = {}
def gorsel(m):
    f = m.group(1)
    if f not in ad:
        yeni = ADLAR.get(f) or 'blog-' + os.path.splitext(f)[0].replace('_', '-') + '.webp'
        im = Image.open(f'{G}/{f}'); im.load()
        if im.mode not in ('RGB', 'RGBA'): im = im.convert('RGBA')
        if im.width > 1400: im = im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
        im.save(f'{OUT}/gorseller/{yeni}', 'WEBP', quality=82, method=6)
        ad[f] = yeni
    return 'src="' + TABAN + ad[f] + '"'

yazilar = []
for m in re.finditer(r'<article id="yazi(\d+)">(.*?)</article>', t, re.S):
    n, s = int(m.group(1)), m.group(2)
    meta = re.search(r'<div class="meta">(.*?)</div>', s, re.S).group(1)
    baslik = html.unescape(re.search(r'<b>Google başlığı:</b>\s*(.*?)<br>', meta).group(1).strip())
    aciklama = html.unescape(re.search(r'<b>Açıklama:</b>\s*(.*?)<br>', meta).group(1).strip())
    adres = re.search(r'<b>Adres:</b>\s*(\S+)', meta).group(1)
    s = re.sub(r'\s*<div class="meta">.*?</div>', '', s, flags=re.S)
    s = re.sub(r'src="g/([^"]+)"', gorsel, s)
    h1 = re.sub('<[^>]+>', '', re.search(r'<h1>(.*?)</h1>', s, re.S).group(1)).strip()
    giris = re.sub('<[^>]+>', '', re.search(r'<p class="giris">(.*?)</p>', s, re.S).group(1)).strip()
    tur = re.search(r'<div class="ust"><span>(.*?)</span>', s).group(1)
    ilk = re.search(r'src="([^"]+)"', s)
    yazilar.append(dict(n=n, govde=s, baslik=baslik, aciklama=aciklama, adres=adres, h1=h1, giris=giris, tur=tur, gorsel=ilk.group(1) if ilk else ''))
assert len(yazilar) == 21, len(yazilar)
assert '"g/' not in ''.join(y['govde'] for y in yazilar)

for i, y in enumerate(yazilar):
    diger = [yazilar[(i + k) % len(yazilar)] for k in (1, 2, 3)]
    ok = ' ←' if DIL == 'ar' else ' →'
    dg = '<div class="diger"><b>' + UI["Blog'daki diğer yazılar"] + '</b>' + ''.join(f'<a href="{d["adres"]}">{d["h1"]}{ok}</a>' for d in diger) + f'<a href="{UI["blog_adres"]}">' + UI['Tüm yazılar →'] + '</a></div>'
    sayfa = (CSS + f'<div class="hl-blog"{LANG}>\n<div class="yol"><a href="{ANA}">' + UI['Ana sayfa'] + f'</a> › <a href="{UI["blog_adres"]}">' + UI['Blog'] + '</a> › ' + html.escape(y['h1']) + '</div>\n'
             + '<article class="hl-yazi">' + y['govde'].rstrip() + '\n' + dg + '\n</article>\n</div>\n' + YUKARI + '\n')
    slug = y['adres'].strip('/').split('/')[-1]
    y['dosya'] = f'{y["n"]:02d}-{slug}.html'
    open(f'{OUT}/{y["dosya"]}', 'w', encoding='utf-8').write(sayfa)

# Görseli olmayan yazılar için kart görseli
YEDEK = {5: 'olcek-mendil.jpg', 9: 'koku-limon.png', 10: 'bm41-6.jpg'}
for y in yazilar:
    if not y['gorsel'] and y['n'] in YEDEK:
        y['gorsel'] = gorsel(re.match(r'(.*)', YEDEK[y['n']])).split('"')[1]
assert all(y['gorsel'] for y in yazilar)
kart = ''.join(f'''<a class="kart" href="{y["adres"]}"><div class="r"><img src="{y["gorsel"]}" alt="" loading="lazy"></div><div class="m"><div class="ust"><span>{y["tur"]}</span></div><h2>{y["h1"]}</h2><p>{y["giris"]}</p><span class="dv">{UI['Okumaya devam →']}</span></div></a>''' for y in yazilar)
ana = (CSS + f'<div class="hl-blog"{LANG}>\n<div class="yol"><a href="{ANA}">' + UI['Ana sayfa'] + '</a> › ' + UI['Blog'] + '</div>\n<article class="hl-yazi"><h1>' + UI['Blog'] + '</h1><p class="giris">' + UI['blog_giris'] + '</p>\n<div class="kartlar">'
       + kart + '</div></article>\n</div>\n' + YUKARI + '\n')
open(f'{OUT}/00-blog-ana-sayfa.html', 'w', encoding='utf-8').write(ana)

L = [f'HijyenLab · Blog: adres, Google başlığı ve açıklaması ({DIL.upper()})',
     'Nereye: WordPress sayfa adresi (kalıcı bağlantı) + Yoast SEO başlığı ve meta açıklama', '',
     f'00  Adres:     {UI["blog_adres"]}', '    Dosya:     00-blog-ana-sayfa.html', f'    Başlık:    {UI["blog_baslik"]}',
     f'    Açıklama:  {UI["blog_aciklama"]}', '']
for y in yazilar:
    L += [f'{y["n"]:02d}  Adres:     {y["adres"]}', f'    Dosya:     {y["dosya"]}', f'    Başlık:    {y["baslik"]}', f'    Açıklama:  {y["aciklama"]}', '']
open(f'{OUT}/seo-basliklar-ve-adresler.txt', 'w', encoding='utf-8').write('\n'.join(L))
import subprocess
subprocess.run(['python3', K + '/seo_son.py', OUT], check=True)
print('tamam', len(ad), 'görsel', len(yazilar), 'yazı')
