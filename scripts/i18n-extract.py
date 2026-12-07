"""Kullanıcıya görünebilecek Türkçe metinleri frontend'den çıkarır → i18n-src/source.json.
Kaynak metin sözlük anahtarıdır. Yönetim paneli (admin-panel.js) Türkçe kalır."""
import re, json, html
from pathlib import Path
root = Path(__file__).resolve().parents[1]
fe = root / 'frontend'
SKIP_FILES = {'admin-panel.js', 'shipping-location.js'}  # panel Türkçe kalır; il/ilçe yabancıda gizli
TR = re.compile(r'[çğıöşüÇĞİÖŞÜ]')
LIT = re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`")
TAG = re.compile(r'<[^>]*>')
ATTR = re.compile(r'\b(?:placeholder|title|aria-label|alt)="([^"]+)"')

def strip_comments(s):
    s = re.sub(r'/\*.*?\*/', ' ', s, flags=re.S)
    return re.sub(r'(^|[^:\\\'"])//[^\n]*', r'\1', s)

def unescape(s):
    s = s.replace("\\'", "'").replace('\\"', '"').replace('\\n', '\n').replace('\\u2019', '’')
    return re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), s)

def pieces(raw):
    """Bir dizgeyi HTML etiketleri ve ${...} şablon parçalarından ayırıp metin parçalarına böler."""
    out = []
    for a in ATTR.findall(raw): out.append(a)
    raw = re.sub(r'\$\{[^}]*\}', '\x00', raw)
    for part in TAG.split(raw):
        for p in part.split('\x00'):
            p = html.unescape(p).strip()
            if p: out.append(p)
    return out

found = {}
def add(text, where):
    text = re.sub(r'[ \t]+', ' ', text).strip()
    if len(text) < 2 or not re.search(r'[A-Za-zçğıöşüÇĞİÖŞÜ]{2}', text): return
    found.setdefault(text, set()).add(where)

files = sorted(p for p in fe.glob('*.js') if p.name not in SKIP_FILES)
words = set()
lits = []
for f in files:
    s = strip_comments(f.read_text(encoding='utf8'))
    for m in LIT.finditer(s):
        raw = unescape(next(g for g in m.groups() if g is not None))
        lits.append((raw, f.name))
for raw, name in lits:
    if TR.search(raw):
        for p in pieces(raw):
            if TR.search(p) or ' ' in p: add(p, name)
# index.html: tüm metin düğümleri ve öznitelikler
idx = (fe / 'index.html').read_text(encoding='utf8')
body = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', idx, flags=re.S)
for p in pieces(body): add(p, 'index.html')
t = re.search(r'<title>(.*?)</title>', idx); add(html.unescape(t.group(1)), 'index.html')
# Türkçe karakter içermeyen ama Türkçe kelimelerden oluşan dizgeler (ör. "Yaz", "Boyut")
for k in list(found):
    for w in re.findall(r'[A-Za-z]{3,}', k): words.add(w.lower())
CODE = re.compile(r'^[a-z][a-zA-Z0-9]*$|^[#.\[]|^[a-z-]+:|[{}();=<>]|^https?:|\.(png|jpg|js|css|svg)$|^[A-Z0-9_]+$')
for raw, name in lits:
    if TR.search(raw): continue
    for p in pieces(raw):
        if CODE.search(p): continue
        ws = re.findall(r'[A-Za-z]{2,}', p)
        if not ws or not p[0].isupper() and ' ' not in p: continue
        hits = sum(1 for w in ws if w.lower() in words)
        if hits and hits / len(ws) >= 0.6 and len(ws) <= 40: add(p, name)
# foreign-market.js: t('...') ile çağrılan tüm anahtarlar (Türkçe karakter içermese de)
fm = (fe / 'foreign-market.js').read_text(encoding='utf8')
for m in re.finditer(r"\bt\('((?:[^'\\]|\\.)*)'", fm): add(unescape(m.group(1)), 'foreign-market.js')
for m in re.finditer(r"'((?:[^'\\]|\\.)*)'", fm):
    v = unescape(m.group(1))
    if TR.search(v): add(v, 'foreign-market.js')
out = {k: sorted(v) for k, v in sorted(found.items())}
(root / 'i18n-src').mkdir(exist_ok=True)
(root / 'i18n-src' / 'source.json').write_text(json.dumps(out, ensure_ascii=False, indent=0), encoding='utf8')
print(len(out), 'metin', sum(len(k) for k in out), 'karakter')
