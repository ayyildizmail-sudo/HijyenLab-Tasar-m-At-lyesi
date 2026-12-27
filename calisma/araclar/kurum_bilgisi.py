# 25.12.2026 madde 10: şirket bilgisini (schema.org) başlık kodundaki TEK kaynaktan 11 dil için JSON'a çevirir.
# eklenti_paketle.py çağırır; sonuç eklentide veri/kurum.json olur ve sayfanın ilk HTML'ine yazılır.
# Bilgi değişecekse yalnız teslim/hijyenlab-baslik-kodu.html içindeki "var o={...}" ve "SD" değiştirilir.
import json, os, subprocess

T = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/teslim'
DILLER = ['tr', 'en', 'de', 'fr', 'es', 'ru', 'ro', 'ar', 'el', 'bg', 'it']


def kurum():
    t = open(T + '/hijyenlab-baslik-kodu.html', encoding='utf-8').read()
    i = t.index('var o={"@context":"https://schema.org"')
    j = t.index("if(!document.querySelector('script[type=\"application/ld+json\"][data-hl]')", i)
    js = 'const s=' + json.dumps(t[i:j]) + ';const c={};for(const d of ' + json.dumps(DILLER) + ')c[d]=new Function("dil","ana",s+";return j")(d,true);process.stdout.write(JSON.stringify(c))'
    d = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
    for L in DILLER:
        assert [x['@type'] for x in d[L]] == ['Organization', 'WebSite'] and d[L][0]['@id'].endswith('/#kurum'), L
        assert d[L][1]['description'] and d[L][1]['alternateName'] and 'stanbul' not in d[L][1]['description'], L
        assert len(d[L][0]['hasOfferCatalog']['itemListElement']) == 5, L
        assert all(x['url'].startswith('https://www.hijyenlab.com/' + ('' if L == 'tr' else L + '/')) for x in d[L][0]['hasOfferCatalog']['itemListElement']), L
    return d


if __name__ == '__main__':
    print(json.dumps(kurum()['tr'], ensure_ascii=False, indent=1))
