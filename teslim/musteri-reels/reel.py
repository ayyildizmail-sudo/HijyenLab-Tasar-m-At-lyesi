import sys, math
sys.path.insert(0, "/tmp/claude-0/s/063606834060/scratchpad/cinetic-src/repo/skills/cinetic-studio/scripts")
import skia as sk, numpy as np
from stage import render, arrive, settle, travel, mix
from lettering import shape

# one customer reel, same language as the website panels: brand ground, giant name, matte packet
NAME, WORD, IMG, G, WC, INK, CAP = sys.argv[1:8]
W, H, FPS, SEC = 1080, 1920, 60, 8.0
F = "/usr/share/fonts/opentype/inter/"
BLACK, SEMI, MED = F + "InterDisplay-Black.otf", F + "InterDisplay-SemiBold.otf", F + "InterDisplay-Medium.otf"
hexc = lambda h: 0xFF000000 | int(h.lstrip('#'), 16)
G, WC, INK = hexc(G), hexc(WC), hexc(INK)
LIN = sk.SamplingOptions(sk.FilterMode.kLinear, sk.MipmapMode.kLinear)
pack = sk.Image.open(IMG)

def P(c, a=1.0, blur=0):
    p = sk.Paint(AntiAlias=True, Color=c); p.setAlphaf(max(0, min(1, a)))
    if blur: p.setMaskFilter(sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, blur))
    return p

# the giant name runs vertically, sized to 1480 px tall and at most 900 px wide
big = shape(BLACK, WORD).place(100, 0, 0, align=.5, center_ink=True).path
b = big.computeTightBounds()
k = min(1480 / b.width(), 900 / b.height())
brand = shape(SEMI, "HijyenLab").place(40, 540, 120, align=.5, center_ink=True)
ref = shape(MED, "REFERANSLARIMIZDAN").place(26, 540, 1500, align=.5, center_ink=True)
cap = shape(SEMI, CAP).place(52, 540, 1572, align=.5, center_ink=True)
cta1 = shape(SEMI, "Masalarınızda logonuz olsun.").place(60, 540, 1380, align=.5, center_ink=True)
cta2 = shape(MED, "Logonuzu gönderin, ücretsiz tasarlayalım.").place(34, 540, 1462, align=.5, center_ink=True)
wa = shape(SEMI, "WhatsApp  0542 569 98 69").place(40, 540, 1600, align=.5, center_ink=True)

def scene(t, i):
    s = sk.Surface(W, H); c = s.getCanvas(); c.clear(G)
    # name rises into place and keeps drifting slowly
    a = arrive(t, 0.1, 0.9)
    c.save(); c.translate(540 + 30 - t * 8, 930 + 120 * (1 - a)); c.rotate(-90); c.scale(k, k)
    c.translate(-b.centerX(), -b.centerY()); c.drawPath(big, P(WC, a * mix(1, .55, arrive(t, 4.6, 5.4)))); c.restore()
    c.drawPath(brand.path, P(INK, arrive(t, .2, .8) * .9))
    # packet: rises from below with a soft catch, breathes, then lifts to make room for the call
    up = settle(t, 0.7, 1.7)
    lift = arrive(t, 4.6, 5.5)
    w = 900 * (0.94 + 0.06 * up + 0.025 * travel(t, 1.7, 4.6, 1)) * mix(1, .8, lift)
    h = w * pack.height() / pack.width()
    cy = mix(1500, 900, up) - 260 * lift - 12 * travel(t, 1.7, 4.6, 1)
    sh = min(1, up)
    c.drawOval(sk.Rect(540 - w * .4, cy + h * .44, 540 + w * .4, cy + h * .44 + 70), P(0xFF000000, .38 * sh, 26))
    c.save(); c.translate(540, cy); c.rotate(-4 * (1 - up))
    c.drawImageRect(pack, sk.Rect(-w / 2, -h / 2, w / 2, h / 2), LIN, P(0xFFFFFFFF, min(1, up * 3)))
    c.restore()
    # who it is
    q = arrive(t, 1.6, 2.3) * (1 - arrive(t, 4.4, 4.9))
    c.save(); c.translate(0, 24 * (1 - arrive(t, 1.6, 2.3)))
    c.drawPath(ref.path, P(INK, .7 * q)); c.drawPath(cap.path, P(INK, q)); c.restore()
    # the call
    for j, (run, al) in enumerate(((cta1, 1), (cta2, .85))):
        p = arrive(t, 5.3 + .2 * j, 6.1 + .2 * j)
        c.save(); c.translate(0, 26 * (1 - p)); c.drawPath(run.path, P(INK, p * al)); c.restore()
    p = settle(t, 6.0, 6.8)
    if p > 0:
        wb = wa.path.computeTightBounds(); pw, ph = wb.width() + 96, 104
        c.save(); c.translate(540, 1600); c.scale(mix(.85, 1, p), mix(.85, 1, p))
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-pw / 2, -ph / 2, pw / 2, ph / 2), ph / 2, ph / 2), P(INK, min(1, p)))
        c.translate(-540, -1600); c.drawPath(wa.path, P(G, min(1, p))); c.restore()
    a = s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)
    return np.ascontiguousarray(a[:, :, :3])

render(scene, f"Reels_{NAME}_9x16.mp4", SEC, W, H, FPS)
