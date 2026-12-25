# -*- coding: utf-8 -*-
"""Beyaz zeminli mockup görsellerini zeminsiz (saydam) + klasik gölgeli hale getirir.

Kalıcı kural (15.12.2026, docs/KALICI_MOCKUP_ZEMIN.md): hiçbir mockup'ın altında beyaz zemin ya da çerçeve olmaz;
mockup tek başına, bizim klasik 3 katmanlı yumuşak gölgemizle durur.

Yöntem (kullanıcı kararı "şablondan yeniden üret"):
  1. Görseldeki her paket, atölyenin saydam boş paket şablonu (araclar/kaynak/mockup) ile eşleştirilir.
     Şablon, paketin kenarlarına (kaynak dişleri, siluet) oturana kadar konum/boyut taranır.
  2. Paketin şekli (alfa) şablondan, baskısı ve ışığı görselin kendisinden alınır → kenarlar temiz olur.
     Görselin dışına taşan (kırpılmış) paket parçaları şablonun kendi ışığıyla tamamlanır.
  3. Eski beyaz zemin ve eski gölge atılır; paketlerin altına mockup motorunun klasik gölgesi yeniden çizilir.
  4. Paket olmayan küçük parçalar ("Beyaz zemin / Renkli zemin" yazıları) koyuluklarına göre saydamlaştırılır.
  5. Tuval boyutu aynı kalır (sayfalardaki width/height değişmez); içerik tuvale %94 sığdırılır.

Kullanım: python3 araclar/mockup_zeminsiz.py <girdi.webp> <çıktı.webp> [--rapor]
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

K = Path(__file__).resolve().parent / 'kaynak' / 'mockup'


def _sablonlar():
    s = {}
    for ad in ('bm12-front', 'bm12-front-tok', 'osh-paket-bos', 'bm545-front', 'bm21-front-beyaz', 'bm15-front'):
        im = Image.open(K / f'{ad}.png').convert('RGBA')
        s[ad] = im.crop(im.getbbox())
    h = Image.open(K / 'havlu.png').convert('RGBA')
    h = h.crop(h.getbbox())
    s['havlu'] = h.rotate(-90, expand=True)
    return s


SABLON = None


def _gradyan(g):
    gx = nd.sobel(g, 1)
    gy = nd.sobel(g, 0)
    return nd.gaussian_filter(np.hypot(gx, gy), 0.8)


def _kenar(alfa):
    m = alfa > 127
    return m ^ nd.binary_erosion(m, iterations=2)


def _puan(G, sab_alfa, kutu):
    x0, y0, x1, y1 = kutu
    w, h = x1 - x0, y1 - y0
    if w < 8 or h < 8:
        return -1
    r = sab_alfa.height / sab_alfa.width          # paket oranı şablondan çok sapmasın (±%7)
    if not ORAN_SERBEST and not 0.93 * r <= h / w <= 1.07 * r:
        return -1
    a = np.asarray(sab_alfa.resize((w, h), Image.BILINEAR))
    k = _kenar(a)
    H, W = G.shape
    # görselin içinde kalan kenar pikselleri
    ys, xs = np.nonzero(k)
    ys = ys + y0
    xs = xs + x0
    ic = (ys >= 0) & (ys < H) & (xs >= 0) & (xs < W)
    if ic.sum() < 0.35 * len(ys):
        return -1
    kenar = float(G[ys[ic], xs[ic]].mean()) * (0.6 + 0.4 * ic.mean())
    # şablonun hemen dışı (üst ve yanlar; alttaki gölge hariç) boş zemin olmalı: dışarıda kenar varsa şablon kaymıştır
    pad = 7
    m = np.zeros((h + 2 * pad, w + 2 * pad), bool)
    m[pad:pad + h, pad:pad + w] = a > 127
    halka = nd.binary_dilation(m, iterations=pad) & ~nd.binary_dilation(m, iterations=2)
    halka[pad + int(0.6 * h):] = False
    ys, xs = np.nonzero(halka)
    ys = ys + y0 - pad
    xs = xs + x0 - pad
    ic = (ys >= 0) & (ys < H) & (xs >= 0) & (xs < W)
    dis = float(G[ys[ic], xs[ic]].mean()) if ic.any() else 0.0
    # paketin iç alt şeridi eski gölgeye (gri, koyu) taşmasın
    ceza = 0.0
    if False:  # (denendi: beyaz paketin kendi gölgesini de cezalandırıyor)
        ic_m = (a > 127) & ~nd.binary_erosion(a > 127, iterations=max(3, h // 14))
        ic_m[: int(0.75 * h)] = False
        ys, xs = np.nonzero(ic_m)
        ys = ys + y0
        xs = xs + x0
        ic = (ys >= 0) & (ys < H) & (xs >= 0) & (xs < W)
        if ic.any():
            ceza = float(GRI[ys[ic], xs[ic]].mean())
    return kenar - 0.8 * dis


ORAN_SERBEST = False   # çift hizalamasında boy sabit, oran denetimi gerekmez
GRI = None   # isle() doldurur: doygunluğu düşük piksellerin koyuluğu (eski gölge)


def _uydur(G, sab_alfa, kutu, adimlar):
    p = list(kutu)
    en = _puan(G, sab_alfa, p)
    for st in adimlar:
        iyi = True
        while iyi:
            iyi = False
            for i in range(4):
                for d in (-st, st):
                    q = p.copy()
                    q[i] += d
                    v = _puan(G, sab_alfa, q)
                    if v > en:
                        en, p, iyi = v, q, True
            # tüm kutuyu kaydır
            for dx, dy in ((st, 0), (-st, 0), (0, st), (0, -st)):
                q = [p[0] + dx, p[1] + dy, p[2] + dx, p[3] + dy]
                v = _puan(G, sab_alfa, q)
                if v > en:
                    en, p, iyi = v, q, True
    return p, en


# şablon ışığı+maskesi, kutuya göre; kaynaktaki baskı (mürekkep) dışlanır
def _isik_uyumu(g,ink,sab,x0,y0,w,h,on={}):
    H,W=g.shape
    k=(id(sab),w,h)
    if k not in on:
        if len(on)>4000:on.clear()
        s=sab.resize((w,h),Image.BILINEAR);on[k]=(np.asarray(s.convert('RGB').convert('L')).astype(np.float32),np.asarray(s.split()[3])>200)
    L,M=on[k]
    a,b=max(0,y0),min(H,y0+h);c,d=max(0,x0),min(W,x0+w)
    if (b-a)*(d-c)<.6*w*h:return -1
    m=M[a-y0:b-y0,c-x0:d-x0]&~ink[a:b,c:d]
    if m.sum()<200:return -1
    p=g[a:b,c:d][m];q=L[a-y0:b-y0,c-x0:d-x0][m]
    p=p-p.mean();q=q-q.mean();n=(p*p).sum()*(q*q).sum()
    return float((p*q).sum()/n**.5) if n>0 else -1
def _isikla_uydur(src,kutu,adaylar,serbest=.03):
    """kutu: kaba (x0,y0,x1,y1). Döner (ad,skor,kutu)"""
    A=np.asarray(src).astype(np.int16);g=A.mean(2).astype(np.float32)
    ink=nd.binary_dilation((A.max(2)-A.min(2)>28)|(g<120),iterations=2)
    en=None
    x0,y0,x1,y1=kutu
    for ad in adaylar:
        sab=SABLON[ad];r=sab.height/sab.width;w0=x1-x0
        f=max(1,w0//170)                     # kaba arama küçük boyda
        gs=np.asarray(Image.fromarray(g).resize((src.width//f,src.height//f),Image.BOX));is_=np.asarray(Image.fromarray(ink).resize((src.width//f,src.height//f)))
        b=(-2,)
        for w in range(int(w0*.94/f),int(w0*1.05/f)+1,2):
            h=round(w*r)
            for y in range(int(y0/f-.12*w),int(y0/f+.12*w)+1,2):
                for x in range(int((x0-.03*w0)/f),int((x1+.03*w0)/f)-w+1,2):
                    v=_isik_uyumu(gs,is_,sab,x,y,w,h)
                    if v>b[0]:b=(v,x,y,w,h)
        if b[0]<0:continue
        v,x,y,w,h=b;p=[x*f,y*f,w*f,h*f];v=_isik_uyumu(g,ink,sab,*p)
        for st in ((8,4,2,1) if f>2 else (4,2,1)):
            iyi=True
            while iyi:
                iyi=False
                for q in ([st,0,0,0],[-st,0,0,0],[0,st,0,0],[0,-st,0,0],[0,0,st,0],[0,0,-st,0],[-st,0,st,0],[st,0,-st,0],[0,0,0,st],[0,0,0,-st],[0,-st,0,st],[0,st,0,-st]):
                    n=[a+c for a,c in zip(p,q)]
                    if abs(n[3]/n[2]/r-1)>serbest:continue
                    u=_isik_uyumu(g,ink,sab,*n)
                    if u>v+1e-6:v,p,iyi=u,n,True
        if en is None or v>en[1]:en=(ad,v,(p[0],p[1],p[0]+p[2],p[1]+p[3]))
    return en


def _kaydir(G, sab_alfa, kutu, adimlar, yatay=False):
    p = list(kutu)
    en = _puan(G, sab_alfa, p)
    for st in adimlar:
        iyi = True
        while iyi:
            iyi = False
            for dx, dy in (((st, 0), (-st, 0)) if yatay else ((st, 0), (-st, 0), (0, st), (0, -st))):
                q = [p[0] + dx, p[1] + dy, p[2] + dx, p[3] + dy]
                v = _puan(G, sab_alfa, q)
                if v > en:
                    en, p, iyi = v, q, True
    return p, en


def golge_ciz(alfa_tuval, olcek):
    """Mockup motorunun klasik 3 katmanlı yumuşak gölgesi (mockup.mock ile aynı oranlar)."""
    W, H = alfa_tuval.size
    sonuc = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    bb = alfa_tuval.getbbox()
    if not bb:
        return sonuc
    for op, blur, dy, inset in ((0.30, 55, 70, 40), (0.38, 20, 24, 14), (0.25, 6, 4, 4)):
        blur, dy, inset = blur * olcek, dy * olcek, inset * olcek
        m = alfa_tuval.point(lambda v, op=op: int(v * op))
        # yanlardan inset kadar daralt, aşağı kaydır
        bw, bh = bb[2] - bb[0], bb[3] - bb[1]
        parca = m.crop(bb).resize((max(1, int(bw - 2 * inset)), max(1, int(bh - inset))), Image.BILINEAR)
        M = Image.new('L', (W, H), 0)
        M.paste(parca, (int(bb[0] + inset), int(bb[1] + dy + inset)))
        M = M.filter(ImageFilter.GaussianBlur(max(0.6, blur)))
        s = Image.new('RGBA', (W, H), (25, 35, 55, 0))
        s.putalpha(M)
        sonuc = Image.alpha_composite(sonuc, s)
    return sonuc


def tr_ad(ad):
    try:
        from uzman_d9_gorsel_ad import tr_karsilik
        return (tr_karsilik(ad) or ad).lower()
    except Exception:
        return ad.lower()


def sablon_adaylari(ad):
    """Dosya adından (dile özgü adlar Türkçe karşılığına çevrilir) ürün türü → şablon adayları."""
    ad = tr_ad(ad)
    if 'oshibori' in ad:
        return ('bm12-front', 'havlu')   # 25.12.2026: gerçek kalıp bm12-front (ışık uyumu 0,97-0,99); osh-paket-bos paketi kırpıyordu
    if 'katli' in ad or '20x25' in ad:
        return ('bm545-front',)
    if 'mendil' in ad or '7x12' in ad:
        return ('bm21-front-beyaz',)
    if 'rulo' in ad or '25x30' in ad:
        return ('bm12-front',)
    return ('bm12-front', 'bm12-front-tok')


# baştan başa desenli paket: ışık eşleşmesi yapılamaz, konumu aynı dizideki kardeşleriyle aynıdır
SABIT_KUTU = {'logolu-islak-havlu-referans-uluova.webp': ('bm12-front', 1.0, (9, 0, 411, 182)),
              'logolu-islak-havlu-referans-yakamengen.webp': ('bm12-front', 1.0, (9, 0, 411, 182))}

_OTURUM = None


def foto(girdi, rapor=False):
    """Şablonu olmayan ürün fotoğrafı (BM41 ısıtıcı): ürün yerel bir ayırma modeliyle (rembg, BiRefNet) kesilir.
    Kapalı önden görünüş (beyaz kutu beyaz zeminde) modelle ayrılmaz: gövdenin dış hatlarının dış bükey kalıbı alınır.
    Altına klasik gölge çizilir; tuval boyutu aynı kalır."""
    global _OTURUM
    ham = Image.open(girdi).convert('RGBA')
    im = Image.new('RGBA', ham.size, (255, 255, 255, 255))
    im.alpha_composite(ham)
    im = im.convert('RGB')
    W, H = im.size
    if tr_ad(Path(girdi).name).replace('.webp', '').endswith('-on'):
        from scipy.spatial import ConvexHull
        from PIL import ImageDraw
        A = np.asarray(im).astype(float)
        g = A.mean(2)
        e = np.hypot(nd.sobel(g, 0), nd.sobel(g, 1)) > 60
        lab, n = nd.label(nd.binary_dilation(e, iterations=2))
        sz = nd.sum(e, lab, range(1, n + 1))
        e &= np.isin(lab, [i + 1 for i, s in enumerate(sz) if s > 50])
        ys, xs = np.nonzero(e)
        pts = np.c_[xs, ys]
        hull = ConvexHull(pts)
        m = Image.new('L', (W, H), 0)
        ImageDraw.Draw(m).polygon([tuple(map(int, pts[v])) for v in hull.vertices], fill=255)
        # ayaklar arası gibi kenara bağlı saf beyaz boşluklar zemin
        bos = A.min(2) >= 252
        lb, _ = nd.label(bos)
        kenar = set(np.unique(np.concatenate([lb[0], lb[-1], lb[:, 0], lb[:, -1]]))) - {0}
        zem = np.isin(lb, list(kenar))
        alfa = np.where(zem, 0, np.asarray(m)).astype(np.uint8)
        alfa = Image.fromarray(alfa).filter(ImageFilter.GaussianBlur(0.7))
    else:
        from rembg import new_session, remove
        if _OTURUM is None:
            _OTURUM = new_session('birefnet-general-lite')
        alfa = remove(im, session=_OTURUM, post_process_mask=True).split()[3]
        # dolabın içi (raflar, paketler) üründür: iç boşlukları doldur
        dolu = nd.binary_fill_holes(np.asarray(alfa) > 100)
        alfa = Image.fromarray(np.maximum(np.asarray(alfa), dolu.astype(np.uint8) * 255))
    urun = im.convert('RGBA')
    urun.putalpha(alfa)
    bb = alfa.getbbox()
    pad = int(0.12 * max(W, H))
    tuval_a = Image.new('L', (W + 2 * pad, H + 2 * pad), 0)
    tuval_a.paste(alfa, (pad, pad))
    son = golge_ciz(tuval_a, (bb[2] - bb[0]) / 1282 * 0.8)
    son.alpha_composite(urun, (pad, pad))
    son = son.crop(son.getbbox())
    k = min(W * 0.96 / son.width, H * 0.96 / son.height, 1.0)
    son = son.resize((max(1, int(son.width * k)), max(1, int(son.height * k))), Image.LANCZOS)
    cikti = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    cikti.alpha_composite(son, ((W - son.width) // 2, (H - son.height) // 2))
    if rapor:
        print(Path(girdi).name, 'foto', bb)
    return cikti, []


def isle(girdi, rapor=False, adaylar=None):
    global SABLON
    if 'isiticisi' in tr_ad(Path(girdi).name):
        return foto(girdi, rapor)
    if SABLON is None:
        SABLON = _sablonlar()
    if adaylar is None:
        adaylar = sablon_adaylari(Path(girdi).name)
    ham = Image.open(girdi).convert('RGBA')
    im = Image.new('RGBA', ham.size, (255, 255, 255, 255))
    im.alpha_composite(ham)
    im = im.convert('RGB')
    W, H = im.size
    A = np.asarray(im).astype(np.int16)
    g = A.mean(2)
    G = _gradyan(g)
    global GRI
    GRI = np.where((A.max(2) - A.min(2)) < 20, np.clip(250 - g, 0, None), 0)
    koyu = A.min(2) < 236
    koyu = nd.binary_closing(koyu, iterations=3)
    lab, n = nd.label(koyu)
    parcalar = []
    for i, sl in enumerate(nd.find_objects(lab), 1):
        if sl is None:
            continue
        y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
        alan = (lab[sl] == i).sum()
        parcalar.append((alan, (x0, y0, x1, y1), i))
    parcalar.sort(reverse=True)
    toplam = W * H
    paketler, digerleri = [], []
    for alan, kutu, i in parcalar:
        x0, y0, x1, y1 = kutu
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        if any(p[0] <= cx <= p[2] and p[1] <= cy <= p[3] for _, _, p in paketler):
            continue   # paketin üstündeki logo/yazı: paketle birlikte alınır
        if alan < 0.012 * toplam or (x1 - x0) < 0.12 * W:
            digerleri.append((kutu, i))
            continue
        en = None
        aday = adaylar
        if 'havlu' in adaylar:   # Oshibori: havlu rulosu her zaman paketin altında durur
            alt = any(p[3] <= y0 + 0.1 * (y1 - y0) for a, _, p in paketler if a != 'havlu')
            aday = ('havlu',) if alt else tuple(a for a in adaylar if a != 'havlu')
        if Path(girdi).name in SABIT_KUTU:
            ad, v, p = SABIT_KUTU[Path(girdi).name]
            paketler.append((ad, 1000.0, list(p)))
            continue
        # renkli paket (mavi, kırmızı, siyah…): sınırı doğrudan renginden/koyuluğundan bulunur, en güvenilir eşleşme budur
        bolge = A[y0:y1, x0:x1]
        doy = (bolge.max(2) - bolge.min(2) > 60) | (bolge.max(2) < 90)
        doy &= lab[y0:y1, x0:x1] == i
        if doy.mean() > 0.3:
            m = nd.binary_opening(doy, iterations=2)
            lb, nn = nd.label(m)
            if nn:
                en_b = np.argmax(nd.sum(m, lb, range(1, nn + 1))) + 1
                ys_, xs_ = np.nonzero(lb == en_b)
                p = [int(x0 + xs_.min()), int(y0 + ys_.min()), int(x0 + xs_.max() + 1), int(y0 + ys_.max() + 1)]
                r = (p[3] - p[1]) / (p[2] - p[0])
                ad = min((a_ for a_ in aday if a_ != 'havlu'),
                         key=lambda a_: abs(SABLON[a_].height / SABLON[a_].width - r))
                paketler.append((ad, 1000.0, p))
                continue
        # beyaz paket: konum ve boy, paketin kendi ışık/gölgesinin şablonla uyumundan bulunur (kenar taraması
        # açık renkli alt kenarı kaçırıp altta ikinci bir paket kenarı bırakıyordu)
        pk = tuple(a_ for a_ in aday if a_ != 'havlu')
        if pk:
            e2 = _isikla_uydur(im, (x0, y0, x1, y1), pk)
            if e2 and e2[1] > 0.7:
                paketler.append((e2[0], 500.0 * e2[1], [int(q) for q in e2[2]]))
                continue
        for ad in aday:
            sab = SABLON[ad].split()[3]
            # gölge aşağıda: yükseklik tahmini şablon oranından
            w = x1 - x0
            h = int(w * sab.height / sab.width)
            bas = [x0, y0, x1, y0 + h]
            p, v = _uydur(G, sab, bas, (8, 4, 2, 1))
            if en is None or v > en[1]:
                en = (ad, v, p)
        if en[1] < 6:
            digerleri.append((kutu, i))
            continue
        paketler.append(en)
    # aynı şablonlu, benzer boydaki paketler (beyaz/renkli çift) en iyi oturanın boyunu alır; yalnız konum aranır
    son_liste = []
    for ad, v, p in paketler:
        en = max((q for q in paketler if (q[0] == 'havlu') == (ad == 'havlu')), key=lambda q: q[1])
        ew, eh = en[2][2] - en[2][0], en[2][3] - en[2][1]
        if en[2] is not p and abs((p[2] - p[0]) - ew) < 0.15 * ew:
            ad = en[0]
            sab = SABLON[ad].split()[3]
            cx, cy = (p[0] + p[2]) / 2, (p[1] + p[3]) / 2
            # çiftler aynı satırda ve aynı boyda üretildi: üst kenar en iyi oturan paketinkiyle aynı, yalnız yatay arama
            bas = [int(cx - ew / 2), en[2][1], int(cx - ew / 2) + ew, en[2][3]]
            global ORAN_SERBEST
            ORAN_SERBEST = True
            p2, v2 = _kaydir(G, sab, bas, (6, 3, 1), yatay=True)
            ORAN_SERBEST = False
            son_liste.append((ad, v2, p2))
        else:
            son_liste.append((ad, v, p))
    paketler = son_liste
    # tuval: taşan paketler için genişletilmiş
    tx0 = min([0] + [p[2][0] for p in paketler])
    ty0 = min([0] + [p[2][1] for p in paketler])
    tx1 = max([W] + [p[2][2] for p in paketler])
    ty1 = max([H] + [p[2][3] for p in paketler])
    pad = int(0.08 * (tx1 - tx0))
    ox, oy = -tx0 + pad, -ty0 + pad
    CW, CH = tx1 - tx0 + 2 * pad, ty1 - ty0 + 2 * pad
    katman = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
    alfa_hepsi = Image.new('L', (CW, CH), 0)
    kaynak = Image.new('RGB', (CW, CH), (255, 255, 255))
    kaynak.paste(im, (ox, oy))
    icerde = Image.new('L', (CW, CH), 0)
    icerde.paste(255, (ox, oy, ox + W, oy + H))
    olcekler = []
    for ad, v, (x0, y0, x1, y1) in paketler:
        w, h = x1 - x0, y1 - y0
        sab = SABLON[ad].resize((w, h), Image.LANCZOS)
        sa = sab.split()[3]
        # baskı ve ışık görselden; görsel dışında kalan yerler şablondan
        parca = kaynak.crop((x0 + ox, y0 + oy, x1 + ox, y1 + oy)).convert('RGBA')
        ic = icerde.crop((x0 + ox, y0 + oy, x1 + ox, y1 + oy))
        dolu = Image.composite(parca, sab, ic)
        dolu.putalpha(sa)
        katman.alpha_composite(dolu, (x0 + ox, y0 + oy))
        alfa_hepsi.paste(255, (x0 + ox, y0 + oy), sa)
        olcekler.append(w / 1282)
    # yazılar vb.: koyuluk → alfa (renk korunur)
    for (x0, y0, x1, y1), i in digerleri:
        bolge = A[y0:y1, x0:x1]
        mask = lab[y0:y1, x0:x1] == i
        # paket alanıyla çakışanları atla (gölge parçaları)
        ust = np.asarray(alfa_hepsi.crop((x0 + ox, y0 + oy, x1 + ox, y1 + oy))) > 0
        if (mask & ust).sum() > 0.3 * mask.sum():
            continue
        L = bolge.mean(2)
        # gölge gibi düşük kontrastlı, doygunluğu düşük, yumuşak lekeleri at
        if L[mask].min() > 200:
            continue
        al = np.clip((250 - L) / 140, 0, 1) * 255
        rgb = np.clip((bolge - 255 * (1 - al[..., None] / 255)) / np.maximum(al[..., None] / 255, 1e-3), 0, 255)
        p = np.dstack([rgb, al]).astype(np.uint8)
        katman.alpha_composite(Image.fromarray(p, 'RGBA'), (x0 + ox, y0 + oy))
    olcek = (sum(olcekler) / len(olcekler)) if olcekler else 0.3
    son = golge_ciz(alfa_hepsi, olcek)
    son.alpha_composite(katman)
    # tuvale sığdır (boyut aynı)
    bb = son.getbbox()
    if bb:
        son = son.crop(bb)
    k = min(W * 0.94 / son.width, H * 0.94 / son.height, 1.0)
    if bb and (bb[0] - ox < 0 or bb[1] - oy < 0 or bb[2] - ox > W or bb[3] - oy > H or k < 1.0):
        son = son.resize((max(1, int(son.width * k)), max(1, int(son.height * k))), Image.LANCZOS)
        cikti = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        cikti.alpha_composite(son, ((W - son.width) // 2, (H - son.height) // 2))
    else:
        cikti = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        cikti.alpha_composite(son, (bb[0] - ox, bb[1] - oy))
    if rapor:
        print(Path(girdi).name, [(a, round(v, 1), p) for a, v, p in paketler], 'diğer', len(digerleri))
    return cikti, paketler


if __name__ == '__main__':
    c, _ = isle(sys.argv[1], rapor='--rapor' in sys.argv)
    c.save(sys.argv[2], 'WEBP', quality=88, method=6) if sys.argv[2].endswith('.webp') else c.save(sys.argv[2])
