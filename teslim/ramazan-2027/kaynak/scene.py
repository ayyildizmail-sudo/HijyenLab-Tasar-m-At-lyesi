import sys, math, random
sys.path.insert(0, "/tmp/claude-0/s/063606834060/scratchpad/cinetic-src/repo/skills/cinetic-studio/scripts")
import numpy as np, skia as sk, cv2
from stage import render, arrive, settle, travel, mix
from lettering import shape

W, H, FPS, SEC = 1080, 1920, 60, 13.0
D = "/tmp/claude-0/s/063606834060/scratchpad/ramazan/"
BOLD, SEMI, REG = D + "font/Blinker-Bold.ttf", D + "font/Blinker-SemiBold.ttf", D + "font/Blinker-Regular.ttf"
WHITE, ICE, GOLD = 0xFFFFFFFF, 0xFFC9F0FF, 0xFFF2CF7A
STRING = 0xFFCDB27A
LIN = sk.SamplingOptions(sk.FilterMode.kLinear, sk.MipmapMode.kLinear)
R = random.Random(27)

def P(c, a=1.0, blur=0, stroke=0):
    p = sk.Paint(AntiAlias=True, Color=c); p.setAlphaf(max(0, min(1, a)) * ((c >> 24) & 255) / 255)
    if blur: p.setMaskFilter(sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, blur))
    if stroke: p.setStyle(sk.Paint.kStroke_Style); p.setStrokeWidth(stroke); p.setStrokeCap(sk.Paint.kRound_Cap)
    return p

def sprite(core, halo, size=64):
    s = sk.Surface(size, size); c = s.getCanvas(); c.clear(0); r = size / 2
    c.drawCircle(r, r, r, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((r, r), r, [halo, (halo & 0xFFFFFF) | 0x44000000, 0], [0, .22, 1])))
    c.drawCircle(r, r, r * .12, P(core)); return s.makeImageSnapshot()
STAR = sprite(0xFFFFFFFF, 0xFFDCEBFF)
def blit(c, img, x, y, size, a):
    c.drawImageRect(img, sk.Rect(x - size / 2, y - size / 2, x + size / 2, y + size / 2), LIN, P(0xFFFFFFFF, a))

stars = [(R.uniform(20, W - 20), R.uniform(30, 1250) ** 1.0, R.uniform(8, 22), R.uniform(0, 6.3), R.uniform(.8, 2.4), R.uniform(.2, 1.4)) for _ in range(150)]
stars = [s for s in stars if not (s[1] > 380 and R.random() < .55)]           # thinner lower down

# ---- hanging things ------------------------------------------------------------
def mock(f): return sk.Image.open(D + "mock/" + f)
def lowered(t, t0, length):
    x = t - t0
    if x <= 0: return 0.0
    return length * (1 - math.exp(-5.0 * x) * (math.cos(5.0 * x) + math.sin(5.0 * x)))
def swing(t, t0, length, ph):
    x = max(0.0, t - t0); w = 2 * math.pi / (1.4 + length / 520)
    return 4.0 * math.exp(-x / 2.2) * math.sin(w * x) + .9 * math.sin(w * t * .8 + ph) * min(1, x / 1.5)

PACKS = [  # image, hook x, string length, width, drop time, phase
    (mock("rulo_beyaz2_hd.png"), 250, 600, 400, 2.05, 0.0),
    (mock("katli_beyaz2_hd.png"), 590, 860, 430, 2.35, 1.9),
    (mock("mendil_mavi2_hd.png"), 880, 660, 300, 2.65, 3.3),
]
LANTERNS = [  # hook x, string length, height, drop time, phase
    (90, 380, 150, 1.20, .5),
    (420, 330, 125, 1.50, 2.4),
    (1015, 470, 150, 1.80, 2.8),
]

def metal(x0, x1):
    return sk.GradientShader.MakeLinear([(x0, 0), (x1, 0)], [0xFF7A5A22, 0xFFF1D9A0, 0xFF8C6A2C, 0xFF5E4214], [0, .35, .7, 1])

def lantern(c, h, t, ph):
    w = h * .62
    fl = .85 + .1 * math.sin(t * 7.3 + ph) + .05 * math.sin(t * 13.1 + ph * 2)
    c.drawCircle(0, h * .48, h * 1.05, P(0xFFFFB24A, .22 * fl, h * .55))      # warm halo
    c.drawCircle(0, 6, 7, P(STRING, 1, stroke=2.2))                            # ring
    cap = sk.Path(); cap.moveTo(-w * .36, h * .2); cap.cubicTo(-w * .3, h * .07, -w * .08, h * .05, 0, h * .03)
    cap.cubicTo(w * .08, h * .05, w * .3, h * .07, w * .36, h * .2); cap.close()
    c.drawPath(cap, sk.Paint(AntiAlias=True, Shader=metal(-w * .36, w * .36)))
    body = sk.Path()
    for k, (x, y) in enumerate([(-w * .3, .21), (w * .3, .21), (w * .5, .47), (w * .4, .76), (-w * .4, .76), (-w * .5, .47)]):
        (body.moveTo if k == 0 else body.lineTo)(x, y * h)
    body.close()
    c.drawPath(body, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((0, h * .47), w * .62, [0xFFFFF6DA, 0xFFFFC85E, 0xFFC9771E], [0, .45, 1])))
    c.drawPath(body, P(0xFFFFFFFF, .0))
    c.save(); c.clipPath(body, doAntiAlias=True)
    c.drawCircle(0, h * .47, w * .25, P(0xFFFFFFFF, .55 * fl, w * .14))         # flame light
    c.restore()
    frame = P(0xFF6B4C18, 1, stroke=2.4)
    c.drawPath(body, frame)
    for a, b in (((-w * .1, .21), (-w * .17, .76)), ((w * .1, .21), (w * .17, .76))):
        c.drawLine(a[0], a[1] * h, b[0], b[1] * h, P(0xFF6B4C18, .85, stroke=2))
    c.drawLine(-w * .5, h * .47, w * .5, h * .47, P(0xFF6B4C18, .9, stroke=2.2))
    base = sk.Path(); base.moveTo(-w * .42, h * .76); base.lineTo(w * .42, h * .76); base.lineTo(w * .14, h * .86); base.lineTo(-w * .14, h * .86); base.close()
    c.drawPath(base, sk.Paint(AntiAlias=True, Shader=metal(-w * .42, w * .42)))
    c.drawLine(0, h * .86, 0, h * .97, P(0xFFB8964E, 1, stroke=3))
    c.drawCircle(0, h * .98, 4, sk.Paint(AntiAlias=True, Shader=metal(-4, 4)))

def crescent(c, p, t):
    cx, cy, r = 738, 250, 80
    c.drawCircle(cx, cy, r * 2.4, P(0xFFFFE7B0, .10 * p, 90))
    moon = sk.Path(); moon.addCircle(cx, cy, r)
    bite = sk.Path(); bite.addCircle(cx + r * .42, cy - r * .2, r * .86)
    cres = sk.Op(moon, bite, sk.PathOp.kDifference_PathOp)
    c.drawPath(cres, P(0xFFFFE9B8, .55 * p, 18))
    c.drawPath(cres, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((cx - r * .5, cy + r * .2), r * 1.2, [0xFFFFF8E2, 0xFFF4D592], [0, 1]), Alphaf=p))

# ---- copy ----------------------------------------------------------------------
eyebrow = shape(SEMI, "RAMAZAN 2027").place(34, 540, 1285, align=.5, center_ink=True)
l1 = shape(BOLD, "İftar sofranızda").place(96, 540, 1400, align=.5, center_ink=True)
l2 = shape(BOLD, "logonuz olsun.").place(96, 540, 1500, align=.5, center_ink=True)
sub = shape(REG, "Logolu ıslak havlu, ıslak mendil ve oshibori").place(38, 540, 1600, align=.5, center_ink=True)
cta = shape(SEMI, "Logonuzu gönderin, ücretsiz tasarlayalım.").place(38, 540, 1690, align=.5, center_ink=True)
phone = shape(SEMI, "WhatsApp  0542 569 98 69").place(40, 0, 0, align=.5, center_ink=True)
eb_w = eyebrow.path.computeTightBounds()

bg = sk.Paint(Shader=sk.GradientShader.MakeLinear([(0, 0), (0, H)], [0xFF030924, 0xFF071648, 0xFF0B2286], [0, .55, 1]))

def scene(t, i=0):
    s = sk.Surface(W, H); c = s.getCanvas()
    c.drawRect(sk.Rect(0, 0, W, H), bg)
    c.drawOval(sk.Rect(-300, 1500, W + 300, 2400), P(0xFF1638C4, .45, 160))  # cobalt horizon glow (site colour)
    sky = arrive(t, 0, 1.6)
    for x, y, sz, ph, tw, a in stars:
        tw_a = .55 + .45 * math.sin(t * tw + ph)
        blit(c, STAR, x, y, sz, a * .6 * tw_a * sky)
    crescent(c, arrive(t, .3, 1.8), t)
    for x, length, h, t0, ph in LANTERNS:
        if t < t0: continue
        L = lowered(t, t0, length + 140) - 140
        c.save(); c.translate(x, -20); c.rotate(swing(t, t0, length, ph))
        c.drawLine(0, 0, 0, max(0, L), P(STRING, .85, stroke=1.6))
        c.translate(0, L); lantern(c, h, t, ph); c.restore()
    for img, x, length, w, t0, ph in PACKS:
        if t < t0: continue
        h = w * img.height() / img.width()
        L = lowered(t, t0, length + h + 40) - h - 40
        c.save(); c.translate(x, -20); c.rotate(swing(t, t0, length, ph) * .8)
        c.drawLine(0, 0, 0, max(0, L - 18), P(STRING, .9, stroke=2))
        c.translate(0, L)
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-w * .44 + 14, 26, w * .44 + 14, h + 18), 18, 18), P(0xFF000310, .5, 26))
        c.drawImageRect(img, sk.Rect(-w / 2, 6, w / 2, 6 + h), LIN)
        warm = sk.GradientShader.MakeLinear([(-w / 2, 0), (w / 2, 0)], [0x26FFB24A, 0x00000000, 0x22000000], [0, .5, 1])
        c.saveLayer(); c.drawImageRect(img, sk.Rect(-w / 2, 6, w / 2, 6 + h), LIN)
        c.drawRect(sk.Rect(-w / 2, 0, w / 2, h + 10), sk.Paint(Shader=warm, BlendMode=sk.BlendMode.kSrcATop)); c.restore()
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-11, -14, 11, 16), 3, 3), sk.Paint(AntiAlias=True, Shader=metal(-11, 11)))
        c.restore()
    # words
    p = arrive(t, 4.0, 4.8)
    if p > 0:
        c.drawPath(eyebrow.path, P(GOLD, p))
        lw = 70 * p
        for sgn in (-1, 1):
            x0 = 540 + sgn * (eb_w.width() / 2 + 22)
            c.drawLine(x0, 1273, x0 + sgn * lw, 1273, P(GOLD, .8 * p, stroke=2))
    for j, run in enumerate((l1, l2)):
        p = arrive(t, 4.4 + .3 * j, 5.3 + .3 * j)
        if p > 0:
            c.save(); c.translate(0, 30 * (1 - p)); c.drawPath(run.path, P(WHITE, p)); c.restore()
    p = arrive(t, 6.2, 7.0)
    if p > 0: c.drawPath(sub.path, P(ICE, p))
    p = arrive(t, 8.2, 9.0)
    if p > 0: c.drawPath(cta.path, P(ICE, .85 * p))
    p = settle(t, 8.8, 9.7)
    if p > 0:
        c.save(); c.translate(540, 1800); c.scale(.75 + .25 * p, .75 + .25 * p)
        q = min(1, p * 1.4)
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-290, -46, 290, 46), 46, 46), P(0xFF25D366, q))
        c.drawPath(phone.path, P(WHITE, q)); c.restore()
    a = s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)
    return np.ascontiguousarray(a[:, :, :3])

if __name__ == "__main__":
    out = D + "out/"
    if sys.argv[1] == "still":
        for t in map(float, sys.argv[2:]):
            cv2.imwrite(out + f"st_{t:.2f}.png", cv2.cvtColor(scene(t), cv2.COLOR_RGB2BGR))
    else:
        render(scene, out + "Ramazan_9x16.mp4", SEC, W, H, FPS)
