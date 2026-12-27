# 27.12.2026: Bing ve Yandex'e yayın günü BİR KEZ gönderilecek adres listesi (talimat 2.10).
# Adresler her seferinde teslim/ içindeki sayfaların kendi kayıtlarından okunur; elle liste tutulmaz.
import glob, json, os, re

T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/teslim'
KOK = 'https://www.hijyenlab.com/'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']


def sayfa_adresi(f):
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', open(f, encoding='utf-8').read(), re.S):
        j = json.loads(b)
        for g in (j.get('@graph', [j]) if isinstance(j, dict) else j):
            if g.get('@type') == 'BreadcrumbList':
                return g['itemListElement'][-1]['item']
    raise SystemExit('sayfa adresi bulunamadı: ' + f)


def liste():
    ana = [KOK + ('' if d == 'tr' else d + '/') for d in DILLER]
    dosyalar = sum((sorted(glob.glob(T + p)) for p in ('/yeni-sayfalar/*/*.html', '/blog/*.html', '/blog-diller/*/*.html')), [])
    adresler = ana + [sayfa_adresi(f) for f in dosyalar]
    assert len(adresler) == len(set(adresler)) == 319, len(set(adresler))
    assert all(a.startswith(KOK) and a.endswith('/') for a in adresler)
    return adresler


def json_metni():
    return json.dumps({'host': 'www.hijyenlab.com', 'key': 'ANAHTAR', 'keyLocation': KOK + 'ANAHTAR.txt',
                       'urlList': liste()}, ensure_ascii=False, indent=1) + '\n'


if __name__ == '__main__':
    m = json_metni()
    print(len(json.loads(m)['urlList']), 'adres')
