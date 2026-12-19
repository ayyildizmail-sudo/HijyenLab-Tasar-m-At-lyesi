"""Three alternative Ramadan feed posts (1080x1350) with three packet palettes."""
import sys, math, random
sys.path.insert(0, "/tmp/claude-0/s/063606834060/scratchpad/ramazan")
import scene as S, paket as PK
import skia as sk, cv2, numpy as np
from lettering import shape

W, H = 1080, 1350
P, D = S.P, S.D
def img(f): return sk.Image.open(D + "mock/" + f)

def packs(tag, cols):
    """cols: [(base, ink) for rulo, katli, mendil]"""
    (rb, ri), (kb, ki), (mb, mi) = cols
    PK.build("bm12-front-tok.png", f"{tag}_rulo.png", rb, ri, "Islak havlu", "25×30 cm", .58)
    PK.build("bm545-front.png", f"{tag}_katli.png", kb, ki, "Katlı ıslak havlu", "20×25 cm", .6)
    PK.build("bm21-front-beyaz.png", f"{tag}_mendil.png", mb, mi, "Islak mendil", "7×12 cm", .62, body=(.08, .92))
    return img(f"{tag}_rulo.png"), img(f"{tag}_katli.png"), img(f"{tag}_mendil.png")

def put(c, im, x, y, w, rot=0, shadow=0xFF000310, sa=.45):
    h = w * im.height() / im.width()
    c.save(); c.translate(x, y); c.rotate(rot)
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-w * .44 + 10, -h / 2 + 22, w * .44 + 10, h / 2 + 16), 18, 18), P(shadow, sa, 24))
    c.drawImageRect(im, sk.Rect(-w / 2, -h / 2, w / 2, h / 2), S.LIN); c.restore()

def hang(c, im, x, top, L, w, rot=0):
    h = w * im.height() / im.width()
    c.save(); c.translate(x, top); c.rotate(rot)
    c.drawLine(0, 0, 0, L - 18, P(S.STRING, .9, stroke=2)); c.translate(0, L)
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-w * .44 + 14, 26, w * .44 + 14, h + 18), 18, 18), P(0xFF000310, .5, 26))
    c.drawImageRect(im, sk.Rect(-w / 2, 6, w / 2, 6 + h), S.LIN)
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-11, -14, 11, 16), 3, 3), sk.Paint(AntiAlias=True, Shader=S.metal(-11, 11)))
    c.restore()

def copy(c, y0, eb_col, head_col, sub_col, line2=None):
    eb = shape(S.SEMI, "RAMAZAN 2027").place(30, 540, y0, align=.5, center_ink=True); c.drawPath(eb.path, P(eb_col))
    bw = eb.path.computeTightBounds().width()
    for sgn in (-1, 1):
        x0 = 540 + sgn * (bw / 2 + 20); c.drawLine(x0, y0 - 11, x0 + sgn * 64, y0 - 11, P(eb_col, .8, stroke=2))
    c.drawPath(shape(S.BOLD, "İftar sofranızda logonuz olsun.").place(66, 540, y0 + 80, align=.5, center_ink=True).path, P(head_col))
    c.drawPath(shape(S.REG, line2 or "Logolu ıslak havlu, ıslak mendil ve oshibori").place(34, 540, y0 + 147, align=.5, center_ink=True).path, P(sub_col))
    c.save(); c.translate(540, y0 + 245)
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-275, -42, 275, 42), 42, 42), P(0xFF25D366))
    c.drawPath(shape(S.SEMI, "WhatsApp  0542 569 98 69").place(36, 0, 0, align=.5, center_ink=True).path, P(S.WHITE)); c.restore()

def save(s, name):
    a = s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)
    cv2.imwrite(D + "out/" + name, cv2.cvtColor(np.ascontiguousarray(a[:, :, :3]), cv2.COLOR_RGB2BGR))

# =============== 1. MAHYA: the Turkish string-light writing between minarets ===============
def mahya():
    R, K, M = packs("a1", [((242, 231, 208), (11, 34, 134)), ((118, 26, 38), (242, 225, 190)), ((214, 178, 104), (14, 27, 86))])
    s = sk.Surface(W, H); c = s.getCanvas()
    c.drawRect(sk.Rect(0, 0, W, H), sk.Paint(Shader=sk.GradientShader.MakeLinear([(0, 0), (0, H)], [0xFF030924, 0xFF071648, 0xFF0B2286], [0, .55, 1])))
    for x, y, sz, ph, tw, a in S.stars:
        if y < 900: S.blit(c, S.STAR, x, y * .9, sz, a * .5)
    # minarets at the edges
    for x, sgn in ((70, 1), (1010, -1)):
        sil = P(0xFF16245E)
        c.drawRect(sk.Rect(x - 26, 210, x + 26, H), sil)
        c.drawRect(sk.Rect(x - 40, 300, x + 40, 316), sil); c.drawRect(sk.Rect(x - 34, 316, x + 34, 330), sil)
        cone = sk.Path(); cone.moveTo(x - 30, 214); cone.lineTo(x, 40); cone.lineTo(x + 30, 214); cone.close(); c.drawPath(cone, sil)
        c.drawLine(x, 40, x, 18, P(0xFFB8964E, .8, stroke=3))
        c.drawCircle(x + sgn * 18, 340, 5, P(0xFFFFD27A, .9))
    # mahya cable and dot-light lettering
    def cable(y_top, sag):
        p = sk.Path(); p.moveTo(70, y_top)
        p.quadTo(540, y_top + sag * 2, 1010, y_top); return p
    c.drawPath(cable(316, 40), P(0xFF2A3A70, 1, stroke=2))
    msg = "HOŞ GELDİN RAMAZAN"
    ms = sk.Surface(W, 200); mc = ms.getCanvas(); mc.clear(0)
    f = sk.Font(S.sk.Typeface.MakeFromFile(S.BOLD), 84); tw = f.measureText(msg)
    mc.drawString(msg, 540 - tw / 2, 140, f, sk.Paint(AntiAlias=True, Color=0xFFFFFFFF))
    mask = ms.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)[..., 3]
    step = 7
    for yy in range(0, 200, step):
        for xx in range(0, W, step):
            if mask[yy, xx] > 150:
                S.blit(c, S.STAR, xx, 300 + yy, 16, .5)
                c.drawCircle(xx, 300 + yy, 2.0, P(0xFFFFE6A8, 1))
    # packets hang from the cable
    def cy(x): u = (x - 70) / 940; return 316 + 80 * u * (1 - u) * 2 * .5 * 2
    hang(c, R, 270, cy(270), 230, 330, .5)
    hang(c, K, 545, cy(545), 330, 370, -.2)
    hang(c, M, 820, cy(820), 240, 260, .6)
    copy(c, 1000, S.GOLD, S.WHITE, S.ICE)
    save(s, "Alt1_Mahya.png")

# =============== 2. İZNİK: daylight, tile pattern in the site's cobalt ===============
COB, TUR, CORAL, NAV = 0xFF1638C4, 0xFF2BA6A8, 0xFFC8452F, 0xFF0B2286
def star8(c, x, y, r, fill, line):
    p = sk.Path()
    for k in range(16):
        rr = r if k % 2 == 0 else r * .62; a = k * math.pi / 8 - math.pi / 2
        (p.moveTo if k == 0 else p.lineTo)(x + rr * math.cos(a), y + rr * math.sin(a))
    p.close(); c.drawPath(p, P(fill)); c.drawPath(p, P(line, 1, stroke=2.2))
def iznik_band(c, y0, y1):
    c.drawRect(sk.Rect(0, y0, W, y1), P(0xFFFFFFFF))
    c.drawLine(0, y0 + 6, W, y0 + 6, P(COB, 1, stroke=3)); c.drawLine(0, y1 - 6, W, y1 - 6, P(COB, 1, stroke=3))
    cy = (y0 + y1) / 2; r = (y1 - y0) * .36
    for k, x in enumerate(range(-30, W + 120, 120)):
        star8(c, x, cy, r, TUR if k % 2 else COB, NAV)
        c.drawCircle(x, cy, r * .22, P(CORAL)); c.drawCircle(x, cy, r * .22, P(0xFFFFFFFF, 1, stroke=2))
        # tulip-ish leaf pair between stars
        lx = x + 60
        for sg in (-1, 1):
            lf = sk.Path(); lf.moveTo(lx, cy + r * .5); lf.quadTo(lx + sg * r * .55, cy, lx, cy - r * .6); lf.quadTo(lx + sg * r * .15, cy, lx, cy + r * .5)
            c.drawPath(lf, P(CORAL if sg < 0 else TUR))
def iznik():
    R, K, M = packs("a2", [((133, 206, 209), (22, 52, 70)), ((22, 56, 196), (255, 255, 255)), ((246, 244, 238), (200, 69, 47))])
    s = sk.Surface(W, H); c = s.getCanvas()
    c.drawRect(sk.Rect(0, 0, W, H), P(0xFFF7F4EC))
    # faint tile lattice
    for yy in range(160, 900, 150):
        for xx in range(-40, W + 150, 150):
            off = 75 if (yy // 150) % 2 else 0
            p = sk.Path()
            for k in range(16):
                rr = 34 if k % 2 == 0 else 21; a = k * math.pi / 8
                (p.moveTo if k == 0 else p.lineTo)(xx + off + rr * math.cos(a), yy + rr * math.sin(a))
            p.close(); c.drawPath(p, P(COB, .07, stroke=2))
    iznik_band(c, 0, 120)
    put(c, R, 300, 360, 440, -4, 0xFF203060, .28)
    put(c, M, 800, 400, 320, 5, 0xFF203060, .28)
    put(c, K, 560, 600, 480, -1.5, 0xFF203060, .32)
    copy(c, 900, CORAL, NAV, 0xFF2C3640)
    iznik_band(c, 1250, 1350)
    save(s, "Alt2_Iznik.png")

# =============== 3. ALTIN GEOMETRİ: deep teal night, fine gold pattern ===============
def geometri():
    TEAL_D = (18, 62, 64)
    R, K, M = packs("a3", [((133, 206, 209), TEAL_D), ((244, 236, 218), TEAL_D), ((214, 178, 104), TEAL_D)])
    s = sk.Surface(W, H); c = s.getCanvas()
    c.drawRect(sk.Rect(0, 0, W, H), sk.Paint(Shader=sk.GradientShader.MakeRadial((540, 520), 1100, [0xFF1F5C5E, 0xFF0E3638, 0xFF061C1E], [0, .55, 1])))
    for yy in range(-60, H + 120, 120):
        for xx in range(-60, W + 120, 120):
            p = sk.Path()
            for sq in (0, math.pi / 4):
                for k in range(4):
                    a = sq + k * math.pi / 2
                    (p.moveTo if k == 0 else p.lineTo)(xx + 46 * math.cos(a), yy + 46 * math.sin(a))
                p.close()
            c.drawPath(p, P(0xFFE2C27A, .10, stroke=1.4))
            c.drawCircle(xx + 60, yy + 60, 3, P(0xFFE2C27A, .14))
    # big arch window framing the packets
    arch = sk.Path(); arch.moveTo(170, 880); arch.lineTo(170, 400)
    arch.cubicTo(170, 230, 360, 150, 540, 90); arch.cubicTo(720, 150, 910, 230, 910, 400); arch.lineTo(910, 880); arch.close()
    c.drawPath(arch, P(0xFF0A2A2C, .7)); c.drawPath(arch, P(0xFFE2C27A, .9, stroke=3))
    c.save(); c.translate(0, -40); c.scale(1, 1)
    cx, cy0, r = 540, 290, 58
    moon = sk.Path(); moon.addCircle(cx, cy0, r); bite = sk.Path(); bite.addCircle(cx + r * .42, cy0 - r * .2, r * .86)
    cres = sk.Op(moon, bite, sk.PathOp.kDifference_PathOp)
    c.drawPath(cres, P(0xFFFFE9B8, .6, 16)); c.drawPath(cres, P(0xFFF4D592)); c.restore()
    put(c, R, 400, 470, 360, -6, 0xFF000000, .4)
    put(c, M, 700, 520, 270, 6, 0xFF000000, .4)
    put(c, K, 540, 700, 420, -1, 0xFF000000, .45)
    copy(c, 980, 0xFFE2C27A, 0xFFFFFFFF, 0xFFBFE3E4)
    save(s, "Alt3_Geometri.png")

mahya(); iznik(); geometri()
