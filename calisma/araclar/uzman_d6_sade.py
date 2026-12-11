# -*- coding: utf-8 -*-
"""Sadeleştirme (11.12.2026, kullanıcı onaylı; taslak: araclar/taslak_sade.py, ana-sayfa-taslak önizlemesi).

11 ana sayfada (teslim/hijyenlab-ana-sayfa-{L}.html) ve İtalyanca önizleme kaynağında (it_on2/ana.html):
  sıra: açılış → referanslar → ürünler (baskısız kutusu + 'daha fazlası' bağlantıları içinde) → atölye
        → tasarımdan pakete → Pantone → numune → belgeler (+ geri dönüşüm) → SSS (7 soru) → iletişim
  kalkan bölümler: baskısız (ürünlere katıldı), koku + oshibori kimler için, sıcak/soğuk (ürün sayfalarında var)
  açılış: üst satır, alt satır, sektör listesi, tekrar sipariş ve kısa yol şeridi kalkar (telefon/WhatsApp kutuları kalır)
  kartlar: 'İncele →' + küçük 'Fiyat al →' (atölyeye ürün seçili; ısıtıcıda WhatsApp)
  başlık üstü küçük etiketler kalkar; tekrar eden '2 saat' vaatleri kalkar; kargo günü yazılmaz.
Metinler: uzman_d6_metin.py. İdempotent: <style id="hl-sade"> varsa dosyaya dokunmaz.
"""
import glob
import html as H
import json
import os
import re

from uzman_d6_metin import METIN

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
KALDIR = ['hl-bz', 'hl-ek-u', 'hl-ss2']
SIRA = ['hl-ac', 'hl-ref', 'hl-urunler', 'hl-at', 'hl-bk', 'hl-ek-b', 'hl-nm', 'hl-sr', 'hl-sss', 'hl-il']
ISARET = '<style id="hl-sade">'


def bolumler(t):
    d = {}
    for m in re.finditer(r'<section class="([^"\s]+)', t):
        e = t.find('</section>', m.start()) + len('</section>')
        d[m.group(1)] = (m.start(), e)
    return d


def sil(s, desen, n=None):
    s2, k = re.subn(desen, '', s, flags=re.S)
    if n is not None:
        assert k == n, (desen, k)
    return s2


def degis(s, desen, yeni, n=1):
    s2, k = re.subn(desen, lambda m: m.group(1) + yeni + m.group(2), s, count=n, flags=re.S)
    assert k == n, (desen, k)
    return s2


def baslik_etiketleri(s):
    return re.sub(r'<span class="hl-etiket">[^<]*</span>\s*(?=<h2)', '', s)


def acilis(s, M):
    s = sil(s, r'\s*<div class="hl-ust">.*?</div>', 1)
    s = sil(s, r'\s*<p class="hl-alt">.*?</p>', 1)
    s = sil(s, r'\s*<div class="hl-liste".*?</button></div>', 1)
    s = sil(s, r'\s*<p class="hl-tkr">.*?</p>', 1)
    s = sil(s, r'\s*<nav class="hl-kisa".*?</nav>', 1)
    return s


def urunler(s, bz, M, il):
    # Isıtıcı: 'Isıtıcıyı sorun' düğmesi küçük 'Fiyat al →' bağlantısına döner
    # (11.12.2026) BM41 atölyeye eklendi: bağlantı atölyenin ısıtıcı ekranını açar
    s, k = re.subn(r'<a class="hl-kart-buton hl-ikincil"([^>]*)>.*?</a>',
                   lambda m: f'<a class="hl-kart-buton hl-sd-kucuk" href="#hl-atolye-uygulama" data-urun="BM41">{M["kart_fiyat"]}</a>', s, flags=re.S)
    assert k == 1, k
    urun_fiyat = re.search(r'<a class="hl-kart-buton"[^>]*data-urun="[^"]*"[^>]*>(.*?)</a>', s, re.S).group(1).strip()
    s, k = re.subn(r'<a class="hl-kart-buton"([^>]*data-urun="[^"]*"[^>]*)>.*?</a>',
                   lambda m: f'<a class="hl-kart-buton hl-sd-kucuk"{m.group(1)}>{M["kart_fiyat"]}</a>', s, flags=re.S)
    assert k == 4, k
    s, k = re.subn(r'(<a class="hl-detay".*?</a>)(\s*<a class="hl-kart-buton hl-sd-kucuk".*?</a>)',
                   lambda m: f'<div class="hl-sd-ba">{m.group(1)}{m.group(2)}</div>', s, flags=re.S)
    assert k == 5, k
    s = re.sub(r'(<a class="hl-detay"[^>]*>)[^<]*(</a>)', lambda m: m.group(1) + M['incele'] + m.group(2), s)
    # Baskısız bölümünden: başlığın ilk satırı, görsel ve düğme metni
    gorsel = re.search(r'<img src="([^"]*baskisiz-rulo-islak-havlu\.webp)"', bz).group(1)
    bz_bas = re.sub(r'<[^>]+>', '', re.search(r'<h2[^>]*>(.*?)<br>', bz, re.S).group(1)).strip()
    bz_link = re.sub(r'<[^>]+>', '', re.search(r'<a [^>]*class="[^"]*hl-b[^"]*"[^>]*>(.*?)</a>', bz, re.S).group(1)).strip()
    ok = '←' if M['incele'].endswith('←') else '→'
    daha = ' · '.join(f'<a href="{u}">{a}</a>' for a, u in zip(M['daha'], M['daha_url']))
    ek = (f'\n  <div class="hl-sd-bz" id="baskisiz"><img src="{gorsel}" alt="" width="580" height="306" loading="lazy">'
          f'<div><p class="hl-sd-bz-b"><b>{bz_bas}</b> {M["bz_metin"]}</p><p class="hl-sd-bz-k">{M["bz_koli"]}</p>'
          f'<a href="#{il}">{bz_link} {ok}</a></div></div>'
          f'\n  <p class="hl-sd-fiyat"><a class="hl-fiyat-b" href="#hl-atolye-uygulama">{urun_fiyat}</a></p>'
          f'\n  <p class="hl-sd-daha"><b>{M["daha_bas"]}</b> {daha}</p>\n')
    i = s.rfind('</section>')
    j = s.rfind('</div>', 0, i)
    return s[:j] + ek + s[j:]


def atolye(s, M):
    if M.get('at_h2'):
        s = degis(s, r'(<h2 id="hl-at-b">).*?(</h2>)', M['at_h2'])
    s = degis(s, r'(<p class="hl-giris">).*?(</p>)', M['at_giris'])
    s = sil(s, r'\s*<ol class="hl-adim">.*?</ol>', 1)
    s = sil(s, r'\s*<p class="hl-guv">.*?</p>', 1)
    s = degis(s, r'(<p class="hl-sure">).*?(</p>)', M['at_sure'])
    s = sil(s, r'\s*<ul class="hl-tik">.*?</ul>', 1)
    s = sil(s, r'\s*<p class="hl-onay2">.*?</p>', 1)
    return s


def baski(s, M):
    if M.get('bk_h2'):
        s = degis(s, r'(<h2 id="hl-bka-b">).*?(</h2>)', M['bk_h2'])
    s = degis(s, r'(<p class="hl-giris">).*?(</p>)', M['bk_giris'])
    adimlar = iter(M['bk_adim'])

    def adim(m):
        h, p = next(adimlar)
        return f'<h3>{h}</h3><p>{p}</p>'
    s, k = re.subn(r'<h3>[^<]*</h3><p>.*?</p>', adim, s, flags=re.S)
    assert k == 4, k
    return s


def numune(s, M):
    s = sil(s, r'\s*<p class="hl-kanit">.*?</p>', 1)
    if M.get('nm_giris'):
        s = degis(s, r'(<p class="hl-giris">).*?(</p>)', M['nm_giris'])
    # 3. adım (listenin sonuncusu); kaynakta kargo günü kapsayıcısı olsa da olmasa da
    s = degis(s, r'(<li><span>)<b>[^<]*</b>[^<]*(?:<span class="hl-kargo-gun">[^<]*</span>[^<]*)?(</span></li>)(?=\s*</ol>)', M['nm_adim3'])
    s = sil(s, r'\s*<a class="hl-b hl-wa".*?</a>', 1)
    s = sil(s, r'\s*<script>(?:(?!</script>).)*?hl-kargo-gun(?:(?!</script>).)*?</script>')
    return s


def belgeler(s, M):
    s = degis(s, r'(<h2 id="hl-sr-baslik">).*?(</h2>)', M['sr_h2'])
    s = degis(s, r'(<p class="hl-giris">).*?(</p>)', M['sr_giris'])
    s = sil(s, r'\s*<ul class="hl-maddeler">.*?</ul>', 1)
    s = sil(s, r'\s*<div class="hl-harita".*?</svg>\s*</div>', 1)
    return s


SSS_RE = r'\s*<details class="hl-s"><summary><span>(.*?)</span>.*?</details>'


def sss(s, M, il):
    tut = M['sss_tut']
    sayac = iter(range(100))
    kalan = []

    def f(m):
        i = next(sayac)
        if i in tut:
            kalan.append(H.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip())
            return m.group(0)
        return ''
    s = re.sub(SSS_RE, f, s, flags=re.S)
    assert len(kalan) == 7, kalan
    # Numune cevabı (sıradaki 4. kalan soru): kargo günü yok
    say = iter(range(100))

    def n(m):
        return m.group(1) + M['sss_numune'] + m.group(2) if next(say) == 3 else m.group(0)
    s = re.sub(r'(<details class="hl-s"><summary>.*?</summary><p>).*?(</p>)', n, s, flags=re.S)
    s = degis(s, r'(<p class="hl-not">).*?(</p>)', M['sss_not'].replace('{il}', il))
    return s, kalan


def iletisim(s, M):
    s = sil(s, r'\s*<p class="hl-giris">.*?</p>', 1)
    if M['kurumsal'] == 'metin':
        s = re.sub(r'(<p class="hl-tekrar hl-kurumsal">)([^<]*?)\s*<a .*?</a>', r'\1\2', s, count=1, flags=re.S)
    else:
        s = sil(s, r'\s*<p class="hl-tekrar hl-kurumsal">.*?</p>', 1)
    s = degis(s, r'(<h3>[^<]*</h3><p>)[^<]*(</p>)', M['il_alt2_p'])
    return s


def pantone(s, M):
    s = re.sub(r'<span>[^<]*</span>(\s*<h3 id="hl-yr-b">)', r'\1', s, count=1)
    s = re.sub(r'(<span class="yr-yeni">[^<]*</span>)(.*?<div class="yr-m">)', r'\2\1', s, count=1, flags=re.S)
    assert M['yr_vaat'] in s, M['yr_vaat']
    return s.replace(M['yr_vaat'], '.')


def sss_semasi(t, kalan, M):
    def duz(m):
        try:
            d = json.loads(m.group(2))
        except Exception:
            return m.group(0)
        if not isinstance(d, dict) or d.get('@type') != 'FAQPage':
            return m.group(0)
        ad = lambda x: H.unescape(re.sub(r'<[^>]+>', '', x['name'])).strip()
        q = [x for x in d['mainEntity'] if ad(x) in kalan]
        assert len(q) == len(kalan), (len(q), kalan)
        q[3]['acceptedAnswer']['text'] = re.sub(r'<[^>]+>', '', M['sss_numune'])
        d['mainEntity'] = q
        return m.group(1) + json.dumps(d, ensure_ascii=False) + m.group(3)
    return re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)', duz, t, flags=re.S)


STIL = '''<style id="hl-sade">/* d6-sade: sadeleştirme (11.12.2026) */
html body section.hl-ref,html body section.hl-at,html body section.hl-nm,html body section.hl-sss{background:#f4f8ff;background-image:none}
html body section.hl-urunler,html body section.hl-bk{background:#fff;background-image:none}
html body section.hl-ref .hl-l{mix-blend-mode:multiply}
html body .hl-urunler .hl-sd-bz{display:flex;gap:18px;align-items:center;margin:28px auto 0;max-width:900px;background:#f4f8ff;border:1px solid #dbe5f5;border-radius:16px;padding:16px 20px;font-family:Blinker,Helvetica,Arial,sans-serif}
html body .hl-urunler .hl-sd-bz img{width:150px;height:auto;flex:none;mix-blend-mode:multiply}
html body .hl-urunler .hl-sd-bz p{margin:0 0 6px;font-size:16px;line-height:1.45;color:#383838}
html body .hl-urunler .hl-sd-bz .hl-sd-bz-k{font-size:14px;color:#5f6b76}
html body .hl-urunler .hl-sd-bz a{color:#1638c4;font-weight:700;text-decoration:none;display:inline-block;padding:8px 0}
html body .hl-urunler .hl-sd-fiyat{text-align:center;margin:28px 0 0}
html body .hl-urunler .hl-fiyat-b{display:inline-block;background:#a8420c;color:#fff;font:700 18px Blinker,Helvetica,Arial,sans-serif;padding:15px 34px;border-radius:999px;text-decoration:none}
html body .hl-urunler .hl-sd-daha{text-align:center;margin:22px auto 0;max-width:900px;font:16px/1.9 Blinker,Helvetica,Arial,sans-serif;color:#5f6b76}
html body .hl-urunler .hl-sd-daha a{color:#1638c4;text-decoration:none;font-weight:600;padding:10px 2px}
html body .hl-sr .hl-belgeler{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px;margin-top:18px}
html body .hl-sr .hl-belgeler>li{flex:0 0 auto;width:auto;max-width:150px;padding:0;background:none;border:0;box-shadow:none;font-size:13px;text-align:center;flex-direction:column;align-items:center;gap:6px}
html body .hl-sr .hl-belgeler .hl-muhur{width:64px;height:64px}
html body .hl-sr .hl-ust{display:block;text-align:center}
html body .hl-sr .hl-giris{margin-inline:auto;text-align:center}
html body .hl-sr{padding-block:44px}
html body .hl-il .hl-kanal em{display:none}
@media(max-width:760px){
 html body button.hl-yukari{display:none!important}
 html body .hl-urunler .hl-sd-bz{flex-direction:column;align-items:flex-start;text-align:left}
 html body .hl-urunler .hl-sd-bz img{width:120px}
 html body .hl-sr .hl-belgeler>li{max-width:76px;font-size:11.5px}
 html body .hl-sr .hl-belgeler .hl-muhur{width:52px;height:52px}
 html body .hl-il .hl-kartlar{gap:8px}
 html body .hl-il .hl-kartlar .hl-kanal{padding:10px 14px;min-height:0}
 html body .hl-il .hl-sosyal{display:none}
}
html body .hl-urunler .hl-kart-buton.hl-sd-kucuk{display:inline-flex!important;align-items:center;align-self:flex-start!important;min-height:44px;width:auto!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;color:#a8420c!important;font-weight:700;font-size:16px!important;text-decoration:underline;text-underline-offset:3px}
html body .hl-urunler .hl-sd-ba{display:flex;flex-wrap:wrap;align-items:center;gap:4px 22px;margin-top:auto;padding-top:8px}
html body .hl-urunler .hl-sd-ba .hl-detay{display:inline-flex;align-items:center;min-height:44px;line-height:1.2;margin:0!important;padding:0}
html body .hl-ek-b .hl-yr{margin-top:0}
html body .hl-ek-b .hl-yr .yr-yeni{position:static;display:inline-block;align-self:flex-start;margin:0 0 6px;background:#e3f6f6}
</style>
'''


ISITICI_WA = re.compile(r'<a class="hl-kart-buton hl-sd-kucuk" href="https://wa\.me/[^"]*BM41[^"]*"[^>]*>')


def isitici_atolye(t):
    # Önceden sadeleşmiş sayfalarda ısıtıcı kartının WhatsApp bağlantısı atölyeye (BM41) çevrilir
    return ISITICI_WA.sub('<a class="hl-kart-buton hl-sd-kucuk" href="#hl-atolye-uygulama" data-urun="BM41">', t)


def sadelestir(t, dil):
    if ISARET in t:
        return isitici_atolye(t)
    M = METIN[dil]
    d = bolumler(t)
    if not all(k in d for k in SIRA + KALDIR):
        return t
    par = {k: t[a:b] for k, (a, b) in d.items()}
    il = re.search(r'<section class="hl-il[^"]*" id="([^"]+)"', t).group(1)
    sss_y, kalan = sss(par['hl-sss'], M, il)
    yeni = {
        'hl-ac': acilis(par['hl-ac'], M),
        'hl-ref': par['hl-ref'],
        'hl-urunler': urunler(par['hl-urunler'], par['hl-bz'], M, il),
        'hl-at': atolye(par['hl-at'], M),
        'hl-bk': baski(par['hl-bk'], M),
        'hl-ek-b': pantone(par['hl-ek-b'], M),
        'hl-nm': numune(par['hl-nm'], M),
        'hl-sr': belgeler(par['hl-sr'], M),
        'hl-sss': sss_y,
        'hl-il': iletisim(par['hl-il'], M),
    }
    yeni = {k: baslik_etiketleri(v) for k, v in yeni.items()}
    a_ac, b_ac = d['hl-ac']
    ilk = min(a for a, _ in d.values())
    son = max(b for _, b in d.values())
    assert ilk == a_ac
    ara = t[b_ac:d['hl-ref'][0]]
    ara = re.sub(r'<!-- HijyenLab · [^>]*-->\s*', '', ara)
    govde = yeni['hl-ac'] + ara + STIL + '\n'.join(yeni[k] for k in SIRA[1:])
    out = t[:ilk] + govde + t[son:]
    out = re.sub(r'<style id="hl-d4-sira">.*?</style>\n?', '', out, flags=re.S)
    return sss_semasi(out, kalan, M)


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    fs = [(f'{T}/hijyenlab-ana-sayfa-{L}.html', L) for L in DILLER]
    for ek in ekler:
        fs += [(f, 'it_on2') for f in glob.glob(f'{ek}/ana.html')]
    for f, L in fs:
        if os.path.exists(f):
            o = open(f, encoding='utf-8').read()
            yaz(f, sadelestir(o, L), o)
