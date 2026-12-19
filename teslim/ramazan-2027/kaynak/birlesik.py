"""Combined Ramadan piece: mahya lights between minarets (1), İznik tile band in site cobalt + Aqua Splash (2),
fine gold geometry and crescent on the site's navy night (3). Post 4:5, story 9:16 and a 9:16 video."""
import sys, math
sys.path.insert(0, "/tmp/claude-0/s/063606834060/scratchpad/ramazan")
import scene as S, paket as PK
import skia as sk, cv2, numpy as np
from stage import render, arrive, settle
from lettering import shape

P, D = S.P, S.D
COB, TUR, CORAL, NAV, GOLDL = 0xFF1638C4, 0xFF2BA6A8, 0xFFC8452F, 0xFF0B2286, 0xFFE2C27A
TEAL_D = (18, 62, 64)
PK.build("bm12-front-tok.png", "b_rulo.png", (133, 206, 209), TEAL_D, "Islak havlu", "25×30 cm", .58)       # Aqua Splash
PK.build("bm545-front.png", "b_katli.png", (243, 233, 212), (11, 34, 134), "Katlı ıslak havlu", "20×25 cm", .6)  # cream
PK.build("bm21-front-beyaz.png", "b_mendil.png", (214, 178, 104), (14, 27, 86), "Islak mendil", "7×12 cm", .62, body=(.08, .92))  # gold
RULO, KATLI, MENDIL = (S.mock(f"b_{n}.png") for n in ("rulo", "katli", "mendil"))

def star8(c, x, y, r, fill, line, inner=.62):
    p = sk.Path()
    for k in range(16):
        rr = r if k % 2 == 0 else r * inner; a = k * math.pi / 8 - math.pi / 2
        (p.moveTo if k == 0 else p.lineTo)(x + rr * math.cos(a), y + rr * math.sin(a))
    p.close()
    if fill: c.drawPath(p, P(fill))
    c.drawPath(p, line)

def iznik_band(c, W, y0, y1, a=1.0):
    c.drawRect(sk.Rect(0, y0, W, y1), P(0xFFF7F4EC, a))
    c.drawLine(0, y0 + 5, W, y0 + 5, P(GOLDL, a, stroke=3)); c.drawLine(0, y1 - 5, W, y1 - 5, P(COB, a, stroke=3))
    cy = (y0 + y1) / 2; r = (y1 - y0) * .34
    for k, x in enumerate(range(-30, W + 120, 120)):
        star8(c, x, cy, r, TUR if k % 2 else COB, P(NAV, a, stroke=2))
        c.drawCircle(x, cy, r * .22, P(CORAL, a))
        lx = x + 60
        for sg in (-1, 1):
            lf = sk.Path(); lf.moveTo(lx, cy + r * .5); lf.quadTo(lx + sg * r * .55, cy, lx, cy - r * .6); lf.quadTo(lx + sg * r * .15, cy, lx, cy + r * .5)
            c.drawPath(lf, P(CORAL if sg < 0 else TUR, a))

def lattice(c, W, H, a):
    pen = P(GOLDL, .07 * a, stroke=1.3)
    for yy in range(-60, H + 120, 120):
        for xx in range(-60, W + 120, 120):
            star8(c, xx, yy, 44, 0, pen, inner=.78)

def minaret(c, x, top, H, sgn):
    sil = P(0xFF16245E)
    c.drawRect(sk.Rect(x - 26, top + 170, x + 26, H), sil)
    c.drawRect(sk.Rect(x - 40, top + 260, x + 40, top + 276), sil); c.drawRect(sk.Rect(x - 34, top + 276, x + 34, top + 290), sil)
    cone = sk.Path(); cone.moveTo(x - 30, top + 174); cone.lineTo(x, top); cone.lineTo(x + 30, top + 174); cone.close(); c.drawPath(cone, sil)
    c.drawLine(x, top, x, top - 22, P(0xFFB8964E, .8, stroke=3))


def kandil(c, x, y, sc, t, ph):
    """Brass oil lamp sitting on y, spout to the right, flickering flame."""
    c.save(); c.translate(x, y); c.scale(sc, sc)
    fl = .85 + .1 * math.sin(t * 9.1 + ph) + .05 * math.sin(t * 15.7 + ph * 1.7)
    c.drawCircle(34, -58, 70, P(0xFFFFB24A, .28 * fl, 34))
    foot = sk.Path(); foot.moveTo(-16, 0); foot.lineTo(16, 0); foot.lineTo(9, -10); foot.lineTo(-9, -10); foot.close()
    c.drawPath(foot, sk.Paint(AntiAlias=True, Shader=S.metal(-16, 16)))
    body = sk.Path(); body.moveTo(-34, -22); body.cubicTo(-36, -44, 10, -46, 30, -34); body.lineTo(46, -38)
    body.lineTo(44, -30); body.cubicTo(30, -14, -30, -6, -34, -22); body.close()
    c.drawPath(body, sk.Paint(AntiAlias=True, Shader=S.metal(-34, 46)))
    c.drawOval(sk.Rect(-14, -46, 6, -38), P(0xFF5E4214))
    hd = sk.Path(); hd.moveTo(-34, -26); hd.cubicTo(-52, -30, -52, -12, -36, -16)
    c.drawPath(hd, P(0xFF8C6A2C, 1, stroke=3))
    c.save(); c.translate(46, -40); c.scale(1, fl)
    fp = sk.Path(); fp.moveTo(0, 0); fp.cubicTo(-9, -8, -5, -22, 1, -34); fp.cubicTo(6, -22, 9, -8, 0, 0); fp.close()
    c.drawPath(fp, P(0xFFFFC85E, .9, 3))
    c.drawPath(fp, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((0, -6), 22, [0xFFFFFFF0, 0xFFFFD27A, 0xFFFF8A2A], [0, .4, 1])))
    c.restore(); c.restore()

def minaret_lights(c, x, top, a, t):
    for k in range(9):
        xx = x - 36 + k * 9
        S.blit(c, S.STAR, xx, top + 268, 14, .55 * a); c.drawCircle(xx, top + 268, 1.8, P(0xFFFFDFA0, a * (.8 + .2 * math.sin(t * 3 + k))))
    for k in range(7):
        u = k / 7
        for sg in (-1, 1):
            xx, yy = x + sg * 30 * (1 - u), top + 174 - 174 * u
            c.drawCircle(xx, yy, 1.6, P(0xFFFFDFA0, .7 * a))

def mahya_dots(W, size, y):
    msg = "HOŞ GELDİN RAMAZAN"
    ms = sk.Surface(W, 200); mc = ms.getCanvas(); mc.clear(0)
    f = sk.Font(sk.Typeface.MakeFromFile(S.BOLD), size); tw = f.measureText(msg)
    mc.drawString(msg, W / 2 - tw / 2, 140, f, sk.Paint(AntiAlias=True, Color=0xFFFFFFFF))
    m = ms.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)[..., 3]
    return [(xx, y + yy - 60) for yy in range(0, 200, 7) for xx in range(0, W, 7) if m[yy, xx] > 150]

class Layout:
    def __init__(s, W, H, story):
        s.W, s.H, s.story = W, H, story
        o = 120 if story else 0                      # story: everything above the copy sits lower
        s.min_top, s.cable = 40 + o, 316 + o
        s.moon = (540, 150 + o * .6, 60 if story else 50)
        s.dots = mahya_dots(W, 84, s.cable + 30)
        if story:
            s.packs = [(RULO, 265, 260, 420, 1.95, 0.0), (KATLI, 560, 420, 470, 2.25, 1.9), (MENDIL, 830, 250, 330, 2.55, 3.3)]
        else:
            s.packs = [(RULO, 270, 230, 330, 1.95, 0.0), (KATLI, 545, 330, 370, 2.25, 1.9), (MENDIL, 820, 240, 260, 2.55, 3.3)]
        s.lanterns = ([(230, 140, 120, 1.0, .5), (390, 70, 100, 1.2, 2.4), (690, 70, 100, 1.4, 1.2), (850, 140, 120, 1.6, 2.8)] if story
                      else [(230, 100, 100, 1.0, .5), (380, 50, 80, 1.2, 2.4), (700, 50, 80, 1.4, 1.2), (850, 100, 100, 1.6, 2.8)])
        s.copy_y = 1290 if story else 960
        s.band = (H - 110, H) if story else (H - 80, H)
        s.bg = sk.Paint(Shader=sk.GradientShader.MakeLinear([(0, 0), (0, H)], [0xFF030924, 0xFF071648, 0xFF0B2286], [0, .55, 1]))
        y = s.copy_y
        s.eb = shape(S.SEMI, "RAMAZAN 2027").place(30 if not story else 34, 540, y, align=.5, center_ink=True)
        if story:
            s.heads = [shape(S.BOLD, "İftar sofranızda").place(96, 540, y + 110, align=.5, center_ink=True),
                       shape(S.BOLD, "logonuz olsun.").place(96, 540, y + 210, align=.5, center_ink=True)]
            s.sub = shape(S.REG, "Logolu ıslak havlu, ıslak mendil ve oshibori").place(38, 540, y + 305, align=.5, center_ink=True)
            s.pill_y = y + 420
        else:
            s.heads = [shape(S.BOLD, "İftar sofranızda logonuz olsun.").place(66, 540, y + 80, align=.5, center_ink=True)]
            s.sub = shape(S.REG, "Logolu ıslak havlu, ıslak mendil ve oshibori").place(34, 540, y + 147, align=.5, center_ink=True)
            s.pill_y = y + 235
        s.phone = shape(S.SEMI, "WhatsApp  0542 569 98 69").place(38 if story else 36, 0, 0, align=.5, center_ink=True)

def draw(L, t):
    W, H = L.W, L.H
    s = sk.Surface(W, H); c = s.getCanvas()
    c.drawRect(sk.Rect(0, 0, W, H), L.bg)
    c.drawOval(sk.Rect(-300, H - 300, W + 300, H + 500), P(COB, .4, 150))
    sky = arrive(t, 0, 1.4)
    lattice(c, W, H, sky)
    for x, y, sz, ph, tw, a in S.stars:
        if y < 900: S.blit(c, S.STAR, x, y * (.9 if not L.story else 1.0), sz, a * .5 * sky * (.6 + .4 * math.sin(t * tw + ph)))
    mx, my, mr = L.moon; p = arrive(t, .2, 1.4)
    moon = sk.Path(); moon.addCircle(mx, my, mr); bite = sk.Path(); bite.addCircle(mx + mr * .42, my - mr * .2, mr * .86)
    cres = sk.Op(moon, bite, sk.PathOp.kDifference_PathOp)
    c.drawCircle(mx, my, mr * 2.4, P(0xFFFFE7B0, .09 * p, 80)); c.drawPath(cres, P(0xFFFFE9B8, .55 * p, 16)); c.drawPath(cres, P(0xFFF4D592, p))
    minaret(c, 70, L.min_top, H, 1); minaret(c, 1010, L.min_top, H, -1)
    lit = arrive(t, .6, 1.6)
    minaret_lights(c, 70, L.min_top, lit, t); minaret_lights(c, 1010, L.min_top, lit, t)
    for x, length, h, t0, ph in L.lanterns:
        if t < t0: continue
        Lr = S.lowered(t, t0, length + 140) - 140
        c.save(); c.translate(x, -20); c.rotate(S.swing(t, t0, length, ph))
        c.drawLine(0, 0, 0, max(0, Lr), P(S.STRING, .85, stroke=1.6)); c.translate(0, Lr); S.lantern(c, h, t, ph); c.restore()
    for x in (88, 992):
        c.drawCircle(x, L.cable + 24, 5, P(0xFFFFD27A, .9 * sky))
    cab = sk.Path(); cab.moveTo(70, L.cable); cab.quadTo(540, L.cable + 80, 1010, L.cable)
    c.drawPath(cab, P(0xFF2A3A70, 1, stroke=2))
    # mahya lights switch on from left to right, then breathe
    for x, y in L.dots:
        on = min(1, max(0, (t - .8 - x / W * 1.4) * 4))
        if on <= 0: continue
        br = on * (.85 + .15 * math.sin(t * 2.2 + x * .02))
        S.blit(c, S.STAR, x, y, 16, .5 * br); c.drawCircle(x, y, 2.0, P(0xFFFFE6A8, br))
    def cy(x): u = (x - 70) / 940; return L.cable + 80 * u * (1 - u) * 2
    for im, x, length, w, t0, ph in L.packs:
        if t < t0: continue
        h = w * im.height() / im.width()
        Lr = S.lowered(t, t0, length + h + 40) - h - 40
        c.save(); c.translate(x, cy(x)); c.rotate(S.swing(t, t0, length, ph) * .8)
        c.drawLine(0, 0, 0, max(0, Lr - 18), P(S.STRING, .9, stroke=2)); c.translate(0, Lr)
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-w * .44 + 14, 26, w * .44 + 14, h + 18), 18, 18), P(0xFF000310, .5, 26))
        c.drawImageRect(im, sk.Rect(-w / 2, 6, w / 2, 6 + h), S.LIN)
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-11, -14, 11, 16), 3, 3), sk.Paint(AntiAlias=True, Shader=S.metal(-11, 11)))
        c.restore()
    # copy
    p = arrive(t, 4.0, 4.8)
    if p > 0:
        c.drawPath(L.eb.path, P(S.GOLD, p)); bw = L.eb.path.computeTightBounds().width()
        for sgn in (-1, 1):
            x0 = 540 + sgn * (bw / 2 + 20); c.drawLine(x0, L.copy_y - 11, x0 + sgn * 64 * p, L.copy_y - 11, P(S.GOLD, .8 * p, stroke=2))
    for j, run in enumerate(L.heads):
        p = arrive(t, 4.4 + .3 * j, 5.3 + .3 * j)
        if p > 0: c.save(); c.translate(0, 30 * (1 - p)); c.drawPath(run.path, P(S.WHITE, p)); c.restore()
    p = arrive(t, 6.0, 6.8)
    if p > 0: c.drawPath(L.sub.path, P(S.ICE, p))
    p = settle(t, 7.6, 8.5)
    if p > 0:
        q = min(1, p * 1.4); c.save(); c.translate(540, L.pill_y); c.scale(.75 + .25 * p, .75 + .25 * p)
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-280, -44, 280, 44), 44, 44), P(0xFF25D366, q))
        c.drawPath(L.phone.path, P(S.WHITE, q)); c.restore()
    p = arrive(t, 3.2, 4.2)
    if p > 0:
        c.save(); c.translate(0, (1 - p) * (L.band[1] - L.band[0])); iznik_band(c, W, *L.band, a=1); c.restore()
    p = arrive(t, 4.2, 5.0)
    if p > 0:
        sc = 1.0 if L.story else .8
        for x, ph in ((110, .3), (205, 2.1), (875, 1.2), (970, 3.4)):
            c.save(); c.translate(0, (1 - p) * 40); kandil(c, x, L.band[0] + 2, sc * (1 if x in (110, 970) else .82), t, ph); c.restore()
    a = s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)
    return np.ascontiguousarray(a[:, :, :3])

if __name__ == "__main__":
    post, story = Layout(1080, 1350, False), Layout(1080, 1920, True)
    out = D + "out/"
    cv2.imwrite(out + "Birlesik_Gonderi_4x5.png", cv2.cvtColor(draw(post, 12), cv2.COLOR_RGB2BGR))
    cv2.imwrite(out + "Birlesik_Story_9x16.png", cv2.cvtColor(draw(story, 12), cv2.COLOR_RGB2BGR))
    if len(sys.argv) > 1 and sys.argv[1] == "video":
        import os
        f = out + "Birlesik_Ramazan_9x16.mp4"
        if os.path.exists(f): os.remove(f)
        render(lambda t, i: draw(story, t), f, 12.5, 1080, 1920, 60)
