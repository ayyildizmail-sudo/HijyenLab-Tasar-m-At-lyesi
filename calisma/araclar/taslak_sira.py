# 10.12.2026 · Denetim 4: ana sayfa için yeni bölüm sırası TASLAĞI (uygulanmaz; teslim ve önizleme değişmez).
# Kullanım: python3 araclar/taslak_sira.py [önizleme-ana-sayfa-klasörü çıktı-klasörü]
#   - teslim/hijyenlab-ana-sayfa-{tr,en}.html → taslak/ana-sayfa-yeni-sira-{tr,en}.html (metin değişmez, yalnız sıra)
#   - isteğe bağlı: önizleme sayfası (ana-sayfa/index.html, ana-sayfa/en/index.html) aynı kuralla sıralanıp
#     çıktı klasörüne yazılır (ekran görüntüsü için).
# Yeni sıra: açılış → referanslar → süreç ("Tasarımdan pakete", Pantone bloğu hariç) → Tasarım Atölyesi →
#   ürünler (koku ve "Oshibori kimler için" blokları hariç; "Daha az mı lazım?" bağlantısı yerine baskısız bölüm hemen arkada)
#   → belgeler ve ihracat → numune → SSS → iletişim.
# Çıkan bloklar (ürün sayfalarına taşınacak): sıcak/soğuk (hl-ss2), koku (hl-koku2), Oshibori kimler için (hl-osk),
#   Pantone yılın rengi (hl-yr).
import os, re, sys

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SIRA = ['hl-ac', 'hl-ref', 'hl-bk', 'hl-at', 'hl-urunler', 'hl-bz', 'hl-sr', 'hl-nm', 'hl-sss', 'hl-il']
CIKAN_BOLUM = ['hl-ss2']
CIKAN_BLOK = ['hl-koku2', 'hl-osk', 'hl-yr']


def bolumler(t):
    """Her bölüm: <section class="X"> başından bir sonraki bölümün başına kadar (arkasındaki betikler dahil).
    Son bölüm (iletişim) sayfa sonundaki ortak stiller/betiklerle birlikte en sonda kalır."""
    ms = list(re.finditer(r'<section class="([a-z0-9-]+)[^"]*"', t))
    bas = t[:ms[0].start()]
    d = {}
    for i, m in enumerate(ms):
        son = ms[i + 1].start() if i + 1 < len(ms) else len(t)
        d[m.group(1)] = t[m.start():son]
    return bas, d


def blok_sil(t, sinif):
    """<div|aside class="sinif ..."> … eşleşen kapanış etiketi (iç içe aynı etiketler sayılır)."""
    m = re.search(r'<(div|aside|section)\s+class="%s(?:\s[^"]*)?"[^>]*>' % re.escape(sinif), t)
    if not m:
        return t, False
    etk, i, der = m.group(1), m.end(), 1
    r = re.compile(r'<(/?)%s\b[^>]*>' % etk)
    while der:
        n = r.search(t, i)
        der += -1 if n.group(1) else 1
        i = n.end()
    bas = t.rfind('\n', 0, m.start())
    return t[:bas if bas >= 0 and not t[bas:m.start()].strip() else m.start()] + t[i:], True


def sirala(t):
    bas, d = bolumler(t)
    eksik = [s for s in SIRA + CIKAN_BOLUM if s not in d]
    assert not eksik, eksik
    for s in CIKAN_BLOK:
        for k in d:
            d[k], ok = blok_sil(d[k], s)
            if ok:
                break
    # baskısız tek bölüm: ürünler altındaki kısa bağlantı kalkar, bölüm ürünlerin hemen arkasına gelir
    d['hl-urunler'] = re.sub(r'\n?\s*<p class="hl-kisa-alt">.*?</p>', '', d['hl-urunler'], count=1, flags=re.S)
    return bas + ''.join(d[s] for s in SIRA)


def main():
    os.makedirs(KOK + '/taslak', exist_ok=True)
    for L in ('tr', 'en'):
        t = open(f'{KOK}/teslim/hijyenlab-ana-sayfa-{L}.html', encoding='utf-8').read()
        open(f'{KOK}/taslak/ana-sayfa-yeni-sira-{L}.html', 'w', encoding='utf-8').write(sirala(t))
        print('taslak/ana-sayfa-yeni-sira-%s.html' % L)
    if len(sys.argv) > 2:
        W, O = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
        for L, yol in (('tr', ''), ('en', 'en/')):
            t = open(f'{W}/{yol}index.html', encoding='utf-8').read()
            # önizlemede kabuk (doctype…üst menü) + parça; parça başındaki stiller kabuktan sonra gelir
            e = t.find('</style>', t.find('</header>')) + len('</style>')
            os.makedirs(f'{O}/{L}', exist_ok=True)
            open(f'{O}/{L}/index.html', 'w', encoding='utf-8').write(t[:e] + sirala(t[e:]))
            print(f'{O}/{L}/index.html')


if __name__ == '__main__':
    main()
