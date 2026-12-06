# Teslim dosyalarına son SEO dokunuşları (blog ve yeni sayfalar):
#  1) <img> etiketlerine width/height (sayfa yüklenirken kayma olmasın)
#  2) Boş alt açıklamalarını, görselin hemen altındaki başlıktan doldurur (süs görselleri boş kalır)
#  3) Google yapılandırılmış veri (JSON-LD): SSS → FAQPage, blog yazısı → BlogPosting
# Kullanım: python3 seo_son.py <teslim/blog> <teslim/yeni-sayfalar> ...
import re, os, sys, glob, json, html
from PIL import Image
SITE = 'https://www.hijyenlab.com'
KURUM = {'@id': SITE + '/#kurum'}
DILLER = {'tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it'}


def duz(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def isle(f, kok, adresler):
    t = open(f, encoding='utf-8').read()
    o = t
    gdir = kok + '/gorseller'

    def boyut(m):
        i = m.group(0)
        if 'width=' in i:
            return i
        src = re.search(r'src="([^"]+)"', i).group(1)
        p = gdir + '/' + os.path.basename(src)
        if not os.path.exists(p):
            return i
        w, h = Image.open(p).size
        return i[:-1].rstrip('/').rstrip() + f' width="{w}" height="{h}">'
    t = re.sub(r'<img\b[^>]*>', boyut, t)
    # Görselin hemen ardından gelen h2/h3 başlığı ile alt doldur
    t = re.sub(r'(<img\b[^>]*?)alt=""([^>]*>\s*<h3>)(.*?)(</h3>)', lambda m: m.group(1) + 'alt="' + html.escape(duz(m.group(3))) + '"' + m.group(2) + m.group(3) + m.group(4), t, flags=re.S)
    t = re.sub(r'(<img\b[^>]*?)alt=""([^>]*>\s*</div>\s*<div class="m">\s*<div class="ust">.*?</div>\s*<h2>)(.*?)(</h2>)', lambda m: m.group(1) + 'alt="' + html.escape(duz(m.group(3))) + '"' + m.group(2) + m.group(3) + m.group(4), t, flags=re.S)
    if 'application/ld+json' not in t:
        # Dil, klasör adından (blog-diller/<dil>/, yeni-sayfalar/<dil>/); yoksa Türkçe.
        # Metindeki ilk lang= etiketine bakılmaz: "おしぼり" gibi bir alıntı (lang="ja") yanlış dil yazdırıyordu.
        lang = next((p for p in f.replace(os.sep, '/').split('/') if p in DILLER), 'tr')
        adres = adresler.get(os.path.basename(f))
        if not adres:
            m = re.search(r'adres: (/\S*)', t)
            adres = m.group(1) if m else None
        graf = []
        sss = re.findall(r'<details[^>]*>\s*<summary>(.*?)</summary>(.*?)</details>', t, re.S)
        if sss:
            graf.append({'@type': 'FAQPage', '@id': SITE + (adres or '/') + '#sss', 'inLanguage': lang,
                         'mainEntity': [{'@type': 'Question', 'name': duz(q), 'acceptedAnswer': {'@type': 'Answer', 'text': duz(a)}} for q, a in sss]})
        if 'class="hl-blog"' in t and adres and not re.fullmatch(r'(/[a-z]{2})?/blog/', adres):
            h1 = duz(re.search(r'<h1>(.*?)</h1>', t, re.S).group(1))
            giris = re.search(r'<p class="giris">(.*?)</p>', t, re.S)
            bp = {'@type': 'BlogPosting', 'headline': h1, 'inLanguage': lang, 'url': SITE + adres,
                  'mainEntityOfPage': SITE + adres, 'author': KURUM, 'publisher': KURUM,
                  'isPartOf': {'@type': 'Blog', 'name': 'HijyenLab Blog', 'url': SITE + (re.match(r'/[a-z]{2}(?=/blog/)', adres) or [''])[0] + '/blog/'}}
            if giris:
                bp['description'] = duz(giris.group(1))
            im = re.search(r'<article.*?<img\b[^>]*src="([^"]+)"', t, re.S)
            if im:
                bp['image'] = SITE + im.group(1) if im.group(1).startswith('/') else im.group(1)
            graf.append(bp)
        elif 'class="hl-blog"' in t and re.fullmatch(r'(/[a-z]{2})?/blog/', adres or ''):
            graf.append({'@type': 'Blog', 'name': 'HijyenLab Blog', 'url': SITE + adres, 'inLanguage': lang, 'publisher': KURUM,
                         'blogPost': [{'@type': 'BlogPosting', 'headline': duz(h), 'url': SITE + u} for u, h in re.findall(r'<a class="kart" href="([^"]+)">.*?<h2>(.*?)</h2>', t, re.S)]})
        if graf:
            js = json.dumps({'@context': 'https://schema.org', '@graph': graf}, ensure_ascii=False).replace('</', '<\\/')
            t = t.rstrip('\n') + '\n<script type="application/ld+json">' + js + '</script>\n'
    if t != o:
        open(f, 'w', encoding='utf-8').write(t)
        return True
    return False


for kok in sys.argv[1:]:
    kok = kok.rstrip('/')
    adresler = {}
    seo = kok + '/seo-basliklar-ve-adresler.txt'
    if os.path.exists(seo):
        s = open(seo, encoding='utf-8').read()
        for a, d in re.findall(r'Adres:\s+(\S+)\s+Dosya:\s+(\S+)', s):
            adresler[d] = a
    n = sum(isle(f, kok, adresler) for f in sorted(glob.glob(kok + '/**/*.html', recursive=True)))
    print(kok, 'değişen', n)
