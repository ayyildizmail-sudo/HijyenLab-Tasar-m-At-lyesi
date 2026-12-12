# -*- coding: utf-8 -*-
"""SEO gorsel adlari (12.12.2026, kullanici onayli).

Turkce adlar: gorsel_adlari_tr.TR_YENI (None = kullanilmiyor, cikar).
Yabanci dil kopyalari: gorsel_adlari.yeni_ad (o dilin kendi kelimeleri).
Genislik ekleri (-480/-600/-800/-1200) yeni ada aynen eklenir.

Dosyalari yeniden adlandirir, butun metin dosyalarindaki baglantilari
cevirir. Zincirin en sonunda calisir; onceki moduller eski adlari geri
getirse bile her calismada yeniden duzelir. Birden cok kez calistirmak guvenlidir.
"""
import os, re, glob

from gorsel_adlari import yeni_ad, DILLER
from gorsel_adlari_tr import TR_YENI

GORSEL_KLASOR = ['gorseller', 'yeni-sayfalar/gorseller', 'blog/gorseller']
ONIZLEME_KLASOR = ['site-gorsel', 'sayfa-gorsel', 'blog-gorsel']
METIN_UZ = ('.html', '.htm', '.txt', '.md', '.php', '.json', '.xml', '.css', '.js', '.csv')
_AD_DIL = re.compile(r'^(?:' + '|'.join(DILLER) + r')-')
_GEN = re.compile(r'^(.+?)(-(?:480|600|800|1200))?\.(webp|jpg|png)$')

_TR_KOK = {}
for _e, _y in TR_YENI.items():
    _TR_KOK[_e.rsplit('.', 1)[0]] = None if _y is None else _y.rsplit('.', 1)[0]


def hedef(ad):
    """Eski ad -> (yeni ad | None=cikar | ad aynen)."""
    y = yeni_ad(ad)
    if y:
        return y
    if ad in TR_YENI:
        return TR_YENI[ad]
    m = _GEN.match(ad)
    if m and m.group(1) in _TR_KOK:
        k = _TR_KOK[m.group(1)]
        return None if k is None else k + (m.group(2) or '') + '.' + m.group(3)
    return ad


def eslesme(dosyalar):
    """Klasordeki adlar icin {eski: yeni|None}; degismeyenler yok."""
    return {a: hedef(a) for a in dosyalar if hedef(a) != a}


# yeniden adlandirmadan onceki butun adlar (12.12.2026 listesi)
_ESKI_LISTE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gorsel_adlari_eski.txt')


def _onceki():
    if not os.path.exists(_ESKI_LISTE):
        return {}
    return eslesme(a.strip() for a in open(_ESKI_LISTE, encoding='utf-8') if a.strip())


def _desen(eski):
    # (?:...) sart: grupsuz alternasyonda sinir kontrolleri yalniz ilk/son ada uygulanir
    return re.compile(r'(?<![A-Za-z0-9_.\-])(?:' + '|'.join(re.escape(e) for e in sorted(eski, key=len, reverse=True)) + r')(?![A-Za-z0-9])')


def uygula(T, yaz, ekler):
    # 1) butun eski adlar (teslim klasorlerinden; onizleme kopyalari da ayni adlari tasir)
    tum = {}
    for k in GORSEL_KLASOR:
        d = os.path.join(T, k)
        if os.path.isdir(d):
            tum.update(eslesme(os.listdir(d)))
    for ek in ekler:
        for k in ONIZLEME_KLASOR:
            d = os.path.join(ek, k)
            if os.path.isdir(d):
                tum.update(eslesme(os.listdir(d)))
    # onceki moduller eski adi metne geri yazmis olabilir (dosya artik yeni adla duruyor):
    # metinlerde gecen eski adlar da eslesmeye girer
    tum.update(_onceki())
    if not tum:
        return
    degis = {e: y for e, y in tum.items() if y}
    desen = _desen(degis) if degis else None

    # 2) metinlerdeki baglantilar
    metinler = [f for f in glob.glob(T + '/**/*', recursive=True) if f.endswith(METIN_UZ) and os.path.isfile(f)]
    for ek in ekler:
        for f in glob.glob(ek + '/**/*', recursive=True):
            r = os.path.relpath(f, ek)
            if r.startswith(('cok-dil', '.git', 'node_modules')) or not f.endswith(METIN_UZ) or not os.path.isfile(f):
                continue
            metinler.append(f)
    for f in metinler:
        try:
            t = o = open(f, encoding='utf-8').read()
        except UnicodeDecodeError:
            continue
        if desen:
            t = desen.sub(lambda m: degis[m.group(0)], t)
        yaz(f, t, o)

    # 3) dosyalar: yeniden adlandir; kullanilmayanlari (hicbir metinde gecmiyorsa) sil
    def gecen(ad):
        p = re.compile(r'(?<![A-Za-z0-9_.\-])' + re.escape(ad) + r'(?![A-Za-z0-9])')
        for f in metinler:
            try:
                if p.search(open(f, encoding='utf-8').read()):
                    return True
            except UnicodeDecodeError:
                pass
        return False

    klasorler = [os.path.join(T, k) for k in GORSEL_KLASOR] + [os.path.join(ek, k) for ek in ekler for k in ONIZLEME_KLASOR]
    for d in klasorler:
        if not os.path.isdir(d):
            continue
        for a in sorted(os.listdir(d)):
            if a not in tum:
                continue
            eski = os.path.join(d, a)
            y = tum[a]
            if y is None:
                if not gecen(a):
                    os.remove(eski)
                continue
            yeni = os.path.join(d, y)
            if os.path.exists(yeni):
                os.remove(eski)  # ayni icerik zaten yeni adla var (or. ifra logosunun iki kopyasi)
            else:
                os.rename(eski, yeni)


_TR_KARSILIK = None


def tr_karsilik(ad):
    """Herhangi bir dilin eski ya da yeni adi -> Turkce yeni ad (or. de-gerolltes-...-originalgroesse.webp
    -> rulo-islak-havlu-paketi-gercek-boyut.webp). Bilinmeyen ad aynen doner."""
    global _TR_KARSILIK
    if _TR_KARSILIK is None:
        _TR_KARSILIK = {}
        if os.path.exists(_ESKI_LISTE):
            for a in (x.strip() for x in open(_ESKI_LISTE, encoding='utf-8')):
                if not a:
                    continue
                tr = re.sub(r'^(?:' + '|'.join(DILLER) + r')-', '', a) if _AD_DIL.match(a) else a
                h = hedef(tr) or tr
                for k in (a, hedef(a) or a):
                    _TR_KARSILIK[k] = h
    return _TR_KARSILIK.get(ad, ad)
