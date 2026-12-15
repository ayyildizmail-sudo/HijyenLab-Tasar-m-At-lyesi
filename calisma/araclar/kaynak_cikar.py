# -*- coding: utf-8 -*-
# 15.12.2026 kod toparlama, BİR KEZ çalışır: teslim/ içindeki 319 sayfanın gömülü <style> bloklarını ayıklar.
#   kaynak/sayfalar/<teslimdeki yol>   sayfa HTML'i; stil blokları yerine tek satır <!--hl-stil:PAKET-->
#   kaynak/stil/parca/NNN-ad.css       benzersiz stil blokları (aynı blok tek dosya)
#   kaynak/stil/paketler.json          paket → parça listesi (sayfadaki sırayla) ve paketi kullanan sayfalar
# Bundan sonra sayfalar kaynak/ içinde düzenlenir; teslim/ sayfalarını araclar/yap.py üretir.
import os, re, glob, json, hashlib, sys

K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T, KY = K + '/teslim', K + '/kaynak'
if os.path.exists(KY + '/stil/paketler.json') and '--zorla' not in sys.argv:
    sys.exit('kaynak/ zaten var (yeniden çıkarmak için --zorla)')

STIL = re.compile(r'<style([^>]*)>(.*?)</style>', re.S)


def sayfalar():
    fs = sorted(glob.glob(T + '/hijyenlab-ana-sayfa-*.html'))
    fs += sorted(glob.glob(T + '/yeni-sayfalar/*/hijyenlab-*.html'))
    fs += sorted(glob.glob(T + '/blog/[0-9][0-9]-*.html')) + sorted(glob.glob(T + '/blog-diller/*/[0-9][0-9]-*.html'))
    return fs


def tip(rel):
    return 'ana' if rel.startswith('hijyenlab-ana-sayfa-') else 'urun' if rel.startswith('yeni-sayfalar/') else 'blog'


parca = {}      # içerik md5 → ad
parca_ic = {}   # ad → içerik
paket = {}      # parça dizisi → paket adı
paket_icerik = {}
uye = {}
say = {'urun': 0, 'blog': 0}
for f in sayfalar():
    rel = os.path.relpath(f, T)
    t = open(f, encoding='utf-8').read()
    bloklar = STIL.findall(t)
    adlar = []
    for at, ic in bloklar:
        h = hashlib.md5(ic.encode()).hexdigest()
        if h not in parca:
            m = re.search(r'id="([^"]+)"', at)
            ad = f'{len(parca) + 1:03d}-{(m.group(1) if m else "blok").replace("hl-", "")}.css'
            parca[h], parca_ic[ad] = ad, ic
        adlar.append(parca[h])
    anahtar = tuple(adlar)
    if anahtar not in paket:
        tp = tip(rel)
        if tp == 'ana':
            ad = 'ana-' + re.search(r'-([a-z]{2})\.html$', rel).group(1)
        else:
            say[tp] += 1
            ad = f'{tp}-{say[tp]:02d}'
        paket[anahtar] = ad
        paket_icerik[ad] = list(anahtar)
        uye[ad] = []
    pk = paket[anahtar]
    uye[pk].append(rel)
    # ilk stil bloğunun yerine işaret, diğerleri silinir
    ilk = [True]

    def degis(m):
        if ilk[0]:
            ilk[0] = False
            return f'<!--hl-stil:{pk}-->'
        return ''
    yeni = STIL.sub(degis, t)
    hedef = f'{KY}/sayfalar/{rel}'
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    open(hedef, 'w', encoding='utf-8').write(yeni)

os.makedirs(KY + '/stil/parca', exist_ok=True)
for ad, ic in parca_ic.items():
    open(f'{KY}/stil/parca/{ad}', 'w', encoding='utf-8').write(ic)
json.dump({'paketler': paket_icerik, 'sayfalar': uye}, open(KY + '/stil/paketler.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(uye), 'paket,', len(parca_ic), 'parça,', sum(len(v) for v in uye.values()), 'sayfa')
