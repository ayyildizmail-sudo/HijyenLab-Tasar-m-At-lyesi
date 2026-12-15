# 15.12.2026 · Kod toparlama 2. adım (bir kerelik): kaynak/stil/parca/*.css içinden hiçbir sayfada bulunmayan
# sınıf/kimlik adına bağlı seçicileri atar. Bir seçici, içindeki .sınıf/#kimlik adlarından biri o parçayı kullanan
# paketlerin sayfa kaynağında (betikler dahil) ve ortak başlık/eklenti dosyalarında hiç geçmiyorsa ölü sayılır.
# Tema (The7/WordPress/WPForms/Elementor) ve önizleme üst menüsü (u-*) adları korunur. Kullanım: python3 araclar/stil_temizle.py [--yaz]
import json, re, sys, glob, collections, os
import tinycss2
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kaynak')
T = os.path.join(K, '..', 'teslim')
pk = json.load(open(K + '/stil/paketler.json'))
TEMA = re.compile(r'^(wp|wpforms|the7|dt-|elementor|e-con|e-|menu|sub-menu|current|site|page|post|entry|masthead|header|footer|'
                  r'u-|scroll-top|product|woocommerce|ast-|admin-bar|home|logged-in|branding|mobile-|sticky|cky|cmplz)')
def kelimeler(s):
    return set(re.findall(r'[A-Za-z_][\w-]*', s))
ortak = set()
for f in ['hijyenlab-baslik-kodu.html', 'hijyenlab-cerez-head.html', 'hijyenlab-google-sema.html', 'hijyenlab-form-eposta.php']:
    ortak |= kelimeler(open(os.path.join(T, f), encoding='utf-8').read())
ortak |= kelimeler(open(os.path.join(K, '..', 'eklenti/hijyenlab-kurulum/hijyenlab-kurulum.php'), encoding='utf-8').read())
tok = {ad: set().union(*[kelimeler(open(K + '/sayfalar/' + r, encoding='utf-8').read()) for r in rels]) | ortak
       for ad, rels in pk['sayfalar'].items()}
parca_pk = collections.defaultdict(list)
for ad, ps in pk['paketler'].items():
    for p in ps:
        parca_pk[p].append(ad)
def SADE(sel):
    sel = re.sub(r'\[[^\]]*\]|"[^"]*"|\'[^\']*\'', '', sel)
    # :is()/:where()/:not()/:has() içindeki adlar seçiciyi öldürmez (bağışlayıcı listeler) → içleri yok sayılır
    while True:
        y = re.sub(r':[\w-]+\([^()]*\)', '', sel)
        if y == sel: return y
        sel = y
def olu_mu(sel, var):
    ad = re.findall(r'[.#](-?[A-Za-z_][\w-]*)', SADE(sel))
    return any(a not in var and not TEMA.match(a) for a in ad)
istat = collections.Counter(); olutok = collections.Counter()
def isle(css, var):
    """css metnini kural kural dolaş; ölü seçicileri çıkar, tamamen ölü kuralı sil. Değişmeyen metin aynen kalır."""
    out = []
    for r in tinycss2.parse_stylesheet(css, skip_comments=False, skip_whitespace=False):
        if r.type == 'qualified-rule':
            pre = tinycss2.serialize(r.prelude)
            secs = [s for s in re.split(r',(?![^(]*\))', pre)]
            kal = [s for s in secs if not olu_mu(s, var)]
            istat['secici'] += len(secs); istat['olu'] += len(secs) - len(kal)
            for s in secs:
                if s not in kal:
                    for a in re.findall(r'[.#](-?[A-Za-z_][\w-]*)', SADE(s)):
                        if a not in var: olutok[a] += 1
            if not kal:
                istat['kural_silindi'] += 1
                continue
            if len(kal) == len(secs):
                out.append(tinycss2.serialize([r]))
            else:
                out.append(','.join(kal).strip() + '{' + tinycss2.serialize(r.content) + '}')
        elif r.type == 'at-rule' and r.content is not None and r.lower_at_keyword in ('media', 'supports'):
            ic = isle(tinycss2.serialize(r.content), var)
            if not ic.strip():
                istat['blok_silindi'] += 1
                continue
            out.append('@' + r.at_keyword + tinycss2.serialize(r.prelude) + '{' + ic + '}')
        else:
            out.append(tinycss2.serialize([r]))
    return ''.join(out)
once = sonra = 0
for p, ads in sorted(parca_pk.items()):
    yol = K + '/stil/parca/' + p
    css = open(yol, encoding='utf-8').read()
    yeni = isle(css, set().union(*[tok[a] for a in ads]))
    yeni = re.sub(r'\n\s*\n+', '\n', yeni)
    once += len(css.encode()); sonra += len(yeni.encode())
    if '--yaz' in sys.argv and yeni != css:
        open(yol, 'w', encoding='utf-8').write(yeni)
print(dict(istat), 'parça boyutu', once, '->', sonra)
print('tema dışı ölü adlar:', ' '.join(a for a, _ in olutok.most_common()))
