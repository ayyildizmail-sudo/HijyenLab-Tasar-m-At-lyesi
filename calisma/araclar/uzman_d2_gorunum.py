# 09.12.2026 · Denetim 2: kullanıcının onayladığı görünüm/okunabilirlik düzeltmeleri (son_duzeltmeler kancası).
# Her sayfanın sonuna işaretli tek bir <style id="hl-d2-gorunum"> bloğu ekler; blok varsa yenisiyle değiştirir.
# O2 numune rozeti dile göre küçülür, O3 baskısız ürün adlarına iki satır yer, O15 ana görsel sekmeleri,
# O16 koyu yeşil (Hemen Ara, WhatsApp şeridi, blog WhatsApp düğmesi), O22 en küçük yazı 13 px (ar 14 px),
# D1 Pantone yıl etiketleri, D2 dokunma alanları, D4 heceleme kapalı, D5 yukarı çık düğmesi,
# D9 tablet açılış düzeni, D10 rulo ölçü kutuları, D16 çerez paneli boşluğu, D18 kaydırma ipucu.
# Birden çok kez çalıştırmak güvenlidir.
import os, re, glob, html

AKTIF = True
DILLER = 'tr en de fr es ru ro ar el bg it'.split()
ISARET = '/* d2-gorunum */'
BLOK_RE = re.compile(r'<style id="hl-d2-gorunum">.*?</style>\n?', re.S)
ILK_RE = re.compile(r'\n?<style id="hl-d2-ilk">.*?</style>', re.S)

YESIL = '#108043'        # beyaz yazıyla 5,0:1
YESIL_KOYU = '#0b6a35'


def aktif():
    return AKTIF


def rozet_px(t):
    """Numune rozetindeki kalın kelimeye göre (masaüstü, telefon) yazı boyutu; sığıyorsa None.
    Rozet yazısı en çok 112 px (masaüstü) / ~86 px (≤560 px, 104 px daire) genişlikte."""
    m = re.search(r'<div class="hl-rozet"><div><b>(.*?)</b>', t, re.S)
    if not m:
        return None
    s = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()
    if not s:
        return None
    en_uzun = max(s.split(), key=len)
    k = 0.72 if re.search('[\u0370-\u03ff\u0400-\u04ff]', en_uzun) else 0.6
    d = min(20.0, round(104 / (len(en_uzun) * k), 1))
    m_ = min(16.0, round(84 / (len(en_uzun) * k), 1))
    if d >= 20 and m_ >= 16:
        return None
    return max(13.0, d), max(13.0, m_)


def css(dil, rozet=None):
    kucuk = '14px' if dil == 'ar' else '13px'
    r = []
    a = r.append
    a(ISARET)
    # O2 numune rozeti: kelime bölünmesin, dile göre küçülsün
    a('.hl-rozet>div>b{hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important;word-break:keep-all!important;white-space:nowrap}')
    if rozet:
        a('.hl-nm .hl-rozet b{font-size:%spx;letter-spacing:0}@media(max-width:560px){.hl-nm .hl-rozet b{font-size:%spx}}' % rozet)
    # O3 baskısız ürünler: masaüstünde ürün adına iki satır yer, raf çizgisi buna göre
    a('@media(min-width:1001px){.hl-bz .hl-raf b{min-height:2.4em}.hl-bz .hl-raf::after{bottom:141px}}')
    # O15 ana görsel sekmeleri: seçili olmayanlar %80, seçili alt çizgili
    a('.hl-ac .hl-liste button{color:rgba(255,255,255,.8)}.hl-ac .hl-liste button:hover{color:#fff}')
    a('.hl-ac .hl-liste button.on span{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;text-decoration-color:#c9f0ff}')
    # O16 yeşil koyulaşsın (beyaz yazı ≥4,5:1)
    a('.u-ara{background:#1638c4!important}.u-ara:hover{background:#0b2286!important}')  # telefon = kobalt mavi (18.12.2026)
    a('.hl-serit-w{background:%s!important}.hl-blog .cta-b .bt3{background:%s}' % (YESIL, YESIL))
    # O22 en küçük yazı 13 px (Arapça 14 px)
    k = kucuk
    a('.hl-urunler .hl-rozet>span,.hl-sr .hl-muhur b,.hl-sr .hl-belgeler li>span:last-child{font-size:%s!important}' % k)
    # ürün kartı yıldız rozeti küçültülerek (scale .7) gösteriliyordu: gerçek boyutta, yazı 13 px
    a(':is(#urunler,#product) .hl-kisa .hl-rozet,.hl-urunler .hl-kisa .hl-rozet{transform:none;width:96px;height:96px;top:-30px;right:-14px;left:auto;z-index:3}'
      # rozet kartın sağ üst köşesine taşar (görseldeki yazıyı kapatmasın): kart kesmesi kaldırılır, köşeler iç bloklarda yuvarlanır
      '.hl-urunler .hl-kart:has(.hl-rozet){overflow:visible}.hl-urunler .hl-kart:has(.hl-rozet)>.hl-gorsel{border-radius:18px 18px 0 0}'
      '.hl-urunler .hl-kart:has(.hl-rozet)>:last-child{border-radius:0 0 18px 18px}'
      '.hl-urunler .hl-rozet>span{line-height:1.05;letter-spacing:0}.hl-urunler .hl-rozet b{font-size:15px}')
    a(':is(#urunler,#product) .hl-koku2 .k .hl-kmrozet{font-size:%s;padding:1px 6px}' % k)
    a('.hl-mrozet,.hl-sr .hl-no,#baski .hl-yr .yr-not,.hl-yr .yr-not,.hl-ac .hl-ilt small,:is(#urunler,#product) .hl-kisa .hl-etiket,'
      '.hl-kisa .hl-adet small,.hl-koku2 .aile,.hl-yr .yr-m small,.olcu span em,.hl-yeni .olcu span em,.hl-yeni .kk .rz,.hl-yeni .ch{font-size:%s}' % k)
    if dil == 'ar':
        a('.hl-cerez-m,.hl-onay2{font-size:14px}')
    # D1 Pantone yıl etiketleri koyulaşsın
    a('.hl-yr .yr-m b,#baski .hl-yr .yr-m b,.hl-yr .yr-not,#baski .hl-yr .yr-not{color:#5f6b76}')
    # D2 dokunma alanları ≥24 px
    a('.hl-detay{padding:4px 0;margin:0 0 10px}')
    a('.hl-onay input{width:24px;height:24px;flex:none}')
    a('.yol a{display:inline-block;padding:5px 0;margin:-5px 0}')
    # D4 başlık, düğme ve tabloda heceleme kapalı
    a(':is(h1,h2,h3,h4,th,td,button,.hl-b,.hl-buton,.hl-kart-buton,.hl-fiyat,.hl-detay,.hl-serit a,.hl-koku2 .k b,'
      '.hl-sr .hl-belgeler li>span:last-child){hyphens:manual!important;-webkit-hyphens:manual!important}')
    a('.hl-bka h3{overflow-wrap:break-word}')
    # D5 yukarı çık: telefonda alt şerit görünürken gizli; Arapçada sol altta
    a('@media(max-width:760px){body.hl-serit-acik .hl-yukari{opacity:0!important;visibility:hidden!important;pointer-events:none}}')
    if dil == 'ar':
        a('.hl-yukari{right:auto!important;left:20px}@media(max-width:760px){.hl-yukari{left:14px}}')
    # D9 tablet (761–960 px): "Tekrar sipariş" düğmenin altında, metin tam genişlik
    a('@media(min-width:761px) and (max-width:960px){.hl-ac .hl-tkr{order:6;text-align:center;margin:14px 0 0}'
      '.hl-ac .hl-guv{max-width:none;font-size:14.5px}html body .hl-ac .hl-alt{max-width:none}}')
    # D10 rulo ölçü kutuları: düz etiket görünümü, telefonda 2×2
    a('.hl-yeni .olcu span{border:0;border-inline-start:3px solid #c9d6f2;border-radius:6px;background:#f3f6fc;cursor:default;padding:7px 12px}')
    a('.hl-yeni .olcu span.on{background:#e8eeff;color:var(--lac);border-inline-start-color:var(--lac)}.hl-yeni .olcu span.on em{color:var(--lac)}')
    a('@media(max-width:600px){.hl-yeni .olcu{display:grid;grid-template-columns:1fr 1fr;gap:8px}}')
    # D16 çerez paneli açıkken alttaki boşluk panel kadar
    a('body.hl-cerez-acik{padding-bottom:220px}html:has(body.hl-cerez-acik){scroll-padding-bottom:220px}')
    a('@media(max-width:700px){body.hl-cerez-acik{padding-bottom:180px}html:has(body.hl-cerez-acik){scroll-padding-bottom:180px}}')
    # D18 kaydırılabilir tablo ve sekme satırı: kenarda solma ipucu
    yon, bas, son = ('270deg', 'left', 'right') if dil == 'ar' else ('90deg', 'right', 'left')
    a('@media(max-width:760px){.tablo{padding-%s:28px;-webkit-mask-image:linear-gradient(%s,#000 calc(100%% - 28px),transparent);'
      'mask-image:linear-gradient(%s,#000 calc(100%% - 28px),transparent)}}' % (bas, yon, yon))
    a('@media(max-width:960px){.hl-ac .hl-liste{padding-%s:40px;-webkit-mask-image:linear-gradient(%s,#000 calc(100%% - 40px),transparent);'
      'mask-image:linear-gradient(%s,#000 calc(100%% - 40px),transparent)}}' % (bas, yon, yon))
    return '\n'.join(r)


def kurallar(c):
    """CSS metnini en üst düzey kurallara böler (@media blokları tek parça)."""
    r, d, bas = [], 0, 0
    for i, ch in enumerate(c):
        if ch == '{':
            d += 1
        elif ch == '}':
            d -= 1
            if d == 0:
                r.append(c[bas:i + 1].strip())
                bas = i + 1
    return [k for k in r if k]


def ilk_ekran_yeri(t):
    """Açılış bölümünün kendi <style> bloğunun bittiği yer (ilk ekran HTML'inden hemen önce); yoksa -1."""
    i = t.find('<section class="hl-ac"')
    if i < 0:
        return -1
    j = t.find('</style>', i)
    return -1 if j < 0 else j + len('</style>')


def isle(t, dil):
    """Bloğu ekler ya da günceller.
    10.12.2026 (Denetim 3, CLS): blok sayfanın sonunda olduğu için tablette açılış ekranı önce bloksuz çiziliyor,
    blok gelince başlık/düğmeler kayıyordu (CLS 0,48–0,56). Açılışı (.hl-ac) etkileyen kuralların bir kopyası
    açılış bölümünün stilinin hemen arkasına <style id="hl-d2-ilk"> olarak konur; sondaki blok aynen kalır,
    böylece kuralların öncelik sırası değişmez."""
    t2 = ILK_RE.sub('', t)
    c = css(dil, rozet_px(BLOK_RE.sub('', t2)))
    blok = '<style id="hl-d2-gorunum">\n%s\n</style>\n' % c
    if BLOK_RE.search(t2):
        # blok varsa yerinde güncellenir (sonradan eklenen d3 bloğuyla sırası değişmesin; ikinci çalıştırma değişiklik yapmaz)
        t2 = BLOK_RE.sub(lambda m: blok, t2, count=1)
    else:
        i = t2.rfind('</body>')
        if i >= 0:
            t2 = t2[:i] + blok + t2[i:]
        else:
            t2 = t2.rstrip('\n') + '\n' + blok
    j = ilk_ekran_yeri(t2)
    ilk = [k for k in kurallar(c.replace(ISARET, '')) if '.hl-ac' in k]
    if j >= 0 and ilk:
        t2 = t2[:j] + '\n<style id="hl-d2-ilk">%s</style>' % ''.join(ilk) + t2[j:]
    return t2


def uygula(T, yaz, ekler):
    if not AKTIF:
        return
    for L in DILLER:
        dosyalar = [f'{T}/hijyenlab-ana-sayfa-{L}.html']
        for ek in ekler:
            dosyalar += glob.glob(f'{ek}/ana-sayfa/{L}/index.html') + (glob.glob(f'{ek}/ana-sayfa/index.html') if L == 'tr' else [])
            if L == 'it':
                dosyalar += glob.glob(f'{ek}/ana.html')
        dosyalar += glob.glob(f'{T}/yeni-sayfalar/{L}/hijyenlab-*-{L}.html')
        dosyalar += glob.glob(f'{T}/blog/*.html' if L == 'tr' else f'{T}/blog-diller/{L}/*.html')
        for f in dosyalar:
            if not os.path.exists(f):
                continue
            o = open(f, encoding='utf-8').read()
            yaz(f, isle(o, L), o)
