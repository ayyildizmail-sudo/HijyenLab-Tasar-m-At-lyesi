import sys, math, random
sys.path.insert(0, "/tmp/claude-0/s/063606834060/scratchpad/cinetic-src/repo/skills/cinetic-studio/scripts")
import numpy as np, skia as sk, cv2
from stage import render, phase, arrive, settle, travel, mix
from lettering import shape

W, H, FPS, SEC = 1080, 1920, 60, 13.5
MK = "/tmp/claude-0/s/063606834060/scratchpad/yilbasi/mock/"
SEMI = "/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf"
MED = "/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"
GOLD, CREAM, RED = 0xFFF0D59A, 0xFFFFF6E8, 0xFFB3122E
LIN = sk.SamplingOptions(sk.FilterMode.kLinear, sk.MipmapMode.kLinear)

def P(c, a=1.0, blur=0, stroke=0):
    p = sk.Paint(AntiAlias=True, Color=c); p.setAlphaf(max(0, min(1, a)) * ((c >> 24) & 255) / 255)
    if blur: p.setMaskFilter(sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, blur))
    if stroke: p.setStyle(sk.Paint.kStroke_Style); p.setStrokeWidth(stroke); p.setStrokeCap(sk.Paint.kRound_Cap)
    return p

def sprite(core, halo, size=96):
    s = sk.Surface(size, size); c = s.getCanvas(); c.clear(0)
    r = size / 2
    c.drawCircle(r, r, r, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((r, r), r, [halo, (halo & 0xFFFFFF) | 0x55000000, 0x00000000], [0, .25, 1])))
    c.drawCircle(r, r, r * .14, P(core))
    return s.makeImageSnapshot()
WARM = sprite(0xFFFFFFFF, 0xFFFFD58A)
GOLDS = sprite(0xFFFFF4D6, 0xFFF2B54A)
SNOW = sprite(0xFFFFFFFF, 0xFFDDE8FF, 64)

# ---- tree of light: two helices around a cone ---------------------------------
CX, TOP, BASE, RAD = 540, 330, 1130, 360
R = random.Random(8)
lights = []
for strand, spr in ((0, WARM), (1, GOLDS)):
    n = 260
    for k in range(n):
        u = (k + R.random() * .5) / n
        lights.append((u, strand * math.pi + u * 9 * 2 * math.pi, spr, R.uniform(0, 6.3), R.uniform(1.5, 4)))
lights.sort(key=lambda l: l[0])

def star_path(r1, r2, n=5):
    p = sk.Path()
    for k in range(2 * n):
        r = r1 if k % 2 == 0 else r2; a = -math.pi / 2 + k * math.pi / n
        (p.moveTo if k == 0 else p.lineTo)(r * math.cos(a), r * math.sin(a))
    p.close(); return p
STAR = star_path(46, 19)

# ---- snow in three depths ------------------------------------------------------
flakes = []
for depth, n, size, speed, a in ((0, 110, (6, 12), (40, 70), .35), (1, 70, (12, 22), (80, 120), .6), (2, 14, (40, 70), (160, 220), .28)):
    for _ in range(n):
        flakes.append((R.uniform(-40, W + 40), R.uniform(0, H), R.uniform(*size), R.uniform(*speed), R.uniform(0, 6.3), a, depth))

# ---- hanging packets and glass ornaments -------------------------------------
def mock(f): return sk.Image.open(MK + f)
HANG = [  # image, anchor x, string length to the clip, width, drop time, sway phase
    (mock("katli_kirmizi.png"), 235, 800, 360, 3.7, 0.0),
    (mock("rulo_beyaz_antrasit.png"), 545, 900, 480, 4.0, 1.7),
    (mock("mendil_yesil.png"), 865, 840, 290, 4.3, 3.1),
]
BALLS = [  # x, length, diameter, colours (light, mid, dark), drop time, phase
    (95, 330, 78, (0xFFFFF1C8, 0xFFD6A847, 0xFF5E4210), 3.55, .4),
    (410, 250, 58, (0xFFFFB3B8, 0xFFB5162C, 0xFF3E0610), 3.85, 2.2),
    (720, 300, 64, (0xFFFFF1C8, 0xFFD6A847, 0xFF5E4210), 4.15, 1.1),
    (995, 470, 84, (0xFFB8F0CC, 0xFF1E7A45, 0xFF06301A), 4.45, 2.9),
]
STRING = 0xFFCDB27A
def lowered(t, t0, length):
    """String pays out from a fixed hook; a soft elastic catch at full length."""
    x = t - t0
    if x <= 0: return 0.0
    return length * (1 - math.exp(-5.5 * x) * (math.cos(5.5 * x) + math.sin(5.5 * x)))
def swing(t, t0, length, ph):
    """Pendulum about the hook: longer strings swing slower, motion dies away."""
    x = max(0.0, t - t0)
    w = 2 * math.pi / (1.3 + length / 520)
    return 5.0 * math.exp(-x / 2.2) * math.sin(w * x) + 1.1 * math.sin(w * t * .8 + ph) * min(1, x / 1.5)

def glass_ball(c, d, cols):
    r = d / 2
    c.drawCircle(0, r, r, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((-r * .35, r * .6), r * 1.35, list(cols), [0, .45, 1])))
    c.drawCircle(0, r, r - 1, P(0xFFFFFFFF, .18, stroke=1.2))                   # thin glass rim
    c.drawOval(sk.Rect(-r * .55, r * .25, -r * .1, r * .6), P(0xFFFFFFFF, .75, r * .08))   # window highlight
    c.drawCircle(r * .3, r * 1.45, r * .25, P(0xFFFFD9A0, .25, r * .2))         # warm bounce light
    cap_w = d * .3
    c.drawRect(sk.Rect(-cap_w / 2, -d * .1, cap_w / 2, d * .06), sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeLinear([(-cap_w / 2, 0), (cap_w / 2, 0)], [0xFF8A6A2A, 0xFFF3DCA0, 0xFF8A6A2A], [0, .5, 1])))
def clip(c):
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-11, -14, 11, 16), 3, 3), sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeLinear([(-11, 0), (11, 0)], [0xFF8A6A2A, 0xFFF3DCA0, 0xFF8A6A2A], [0, .5, 1])))
    c.drawCircle(0, -18, 5, P(STRING, 1, stroke=2))

# ---- fireworks -----------------------------------------------------------------
BURSTS = [(230, 360, 8.0, GOLDS), (850, 300, 8.45, WARM), (180, 640, 8.9, WARM), (900, 600, 9.25, GOLDS), (540, 170, 9.7, GOLDS)]
sparks = [(bx, by, bt, math.cos(a) * v, math.sin(a) * v, spr) for bx, by, bt, spr in BURSTS
          for a, v in ((R.uniform(0, 6.283), R.uniform(150, 330)) for _ in range(60))]

# ---- copy ----------------------------------------------------------------------
happy = shape(SEMI, "Mutlu yıllar").place(140, 540, 1420, align=.5, center_ink=True)
l1 = shape(MED, "2027 masalarınız").place(58, 540, 1530, align=.5, center_ink=True)
l2 = shape(MED, "logonuzla parlasın.").place(58, 540, 1598, align=.5, center_ink=True)
c1 = shape(MED, "Logonuzu gönderin, ücretsiz tasarlayalım.").place(36, 540, 1700, align=.5, center_ink=True)
phone = shape(SEMI, "WhatsApp  0542 569 98 69")

bg = sk.Paint(Shader=sk.GradientShader.MakeLinear([(0, 0), (0, H)], [0xFF070B1F, 0xFF0F1A3D, 0xFF1A1630], [0, .55, 1]))

def blit(c, img, x, y, size, a):
    c.drawImageRect(img, sk.Rect(x - size / 2, y - size / 2, x + size / 2, y + size / 2), LIN, P(0xFFFFFFFF, a))

def scene(t, i):
    s = sk.Surface(W, H); c = s.getCanvas()
    c.drawRect(sk.Rect(0, 0, W, H), bg)
    glow = arrive(t, .5, 4)
    c.drawCircle(CX, 860, 640, P(0xFFFFB35A, .16 * glow, 180))         # warm light from the tree
    # snowy ground
    gp = sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((540, 1220), 700, [0x8CC8D4F0, 0x406A7AAA, 0x00101A3D], [0, .4, 1])); gp.setMaskFilter(sk.MaskFilter.MakeBlur(sk.kNormal_BlurStyle, 40))
    c.drawOval(sk.Rect(-150, 1080, 1230, 1360), gp)
    for x, y, sz, v, ph, a, d in flakes:                               # far snow behind everything
        if d == 0:
            blit(c, SNOW, (x + 18 * math.sin(t * .6 + ph)) % W, (y + v * t) % (H + 60) - 30, sz, a)
    # fireworks
    for bx, by, bt, vx, vy, spr in sparks:
        age = t - bt
        if 0 < age < 1.6:
            f = (1 - age / 1.6) ** 1.5
            for k in range(3):
                a2 = max(0, age - k * .03)
                x = bx + vx * a2 * (1 - .3 * a2); y = by + vy * a2 * (1 - .3 * a2) + 90 * a2 * a2
                blit(c, spr, x, y, 26 - 6 * k, f * (1 - .3 * k))
    # tree: lights spiral up from the base, the front strands brighter
    grow = travel(t, .3, 3.4, 1.6)
    spin = t * .35
    for u, ang, spr, ph, tw in lights:
        if u > grow: break
        a = ang + spin
        r = RAD * (1 - u) ** 1.05
        x = CX + r * math.sin(a); y = BASE - u * (BASE - TOP) + r * .10 * math.cos(a)
        front = .5 + .5 * math.cos(a)
        twinkle = .7 + .3 * math.sin(t * tw + ph)
        born = min(1, (grow - u) * 25)
        blit(c, spr, x, y, mix(20, 46, front) * (1 + .5 * (1 - born)), mix(.25, 1, front) * twinkle * born)
    # star on top
    st = settle(t, 3.2, 4.0)
    if st > 0:
        c.save(); c.translate(CX, TOP - 26)
        c.save(); c.rotate(t * 12)
        for k in range(8):
            c.rotate(45); c.drawRect(sk.Rect(-1.5, 0, 1.5, 150 * st * (1 if k % 2 else .6)), P(0xFFFFE6B0, .35 * st, 3))
        c.restore()
        blit(c, GOLDS, 0, 0, 260 * st, .9)
        c.scale(st, st)
        c.drawPath(STAR, sk.Paint(AntiAlias=True, Shader=sk.GradientShader.MakeRadial((-8, -10), 60, [0xFFFFF7DA, 0xFFF2C760, 0xFFB98422], [0, .5, 1])))
        c.restore()
    # ornaments and packets come down on strings, then keep swaying
    for x, length, d, cols, t0, ph in BALLS:
        if t < t0: continue
        L = lowered(t, t0, length + 120) - 120
        c.save(); c.translate(x, -20); c.rotate(swing(t, t0, length, ph))
        c.drawLine(0, 0, 0, max(0, L), P(STRING, .9, stroke=1.6))
        c.translate(0, L); glass_ball(c, d, cols); c.restore()
    for img, x, length, w, t0, ph in HANG:
        if t < t0: continue
        h = w * img.height() / img.width()
        L = lowered(t, t0, length + h + 40) - h - 40
        c.save(); c.translate(x, -20); c.rotate(swing(t, t0, length, ph) * .8)
        c.drawLine(0, 0, 0, max(0, L - 18), P(STRING, .9, stroke=2))
        c.translate(0, L)
        turn = 1
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-w * .44 + 14, 24, w * .44 + 14, h + 18), 18, 18), P(0xFF02040C, .45, 26))
        c.save(); c.scale(turn, 1)
        c.drawImageRect(img, sk.Rect(-w / 2, 6, w / 2, 6 + h), LIN)
        sh = sk.GradientShader.MakeLinear([(-w / 2, 0), (w / 2, 0)], [0x22000000, 0x00000000, 0x30000000], [0, .45, 1])
        c.saveLayer(); c.drawImageRect(img, sk.Rect(-w / 2, 6, w / 2, 6 + h), LIN); c.drawRect(sk.Rect(-w / 2, 0, w / 2, h + 10), sk.Paint(Shader=sh, BlendMode=sk.BlendMode.kSrcATop)); c.restore()
        c.restore()
        clip(c); c.restore()
    # near snow in front
    for x, y, sz, v, ph, a, d in flakes:
        if d > 0:
            blit(c, SNOW, (x + 25 * math.sin(t * .5 + ph)) % W, (y + v * t) % (H + 80) - 40, sz, a)
    # words
    p = arrive(t, 5.6, 6.8)
    if p > 0:
        c.drawPath(happy.path, P(GOLD, .45 * p, 30))
        sweep = (t - 5.6) * 520 - 200
        sh = sk.GradientShader.MakeLinear([(sweep - 220, 0), (sweep + 220, 0)], [GOLD, 0xFFFFFFFF, GOLD], [0, .5, 1])
        pt = sk.Paint(AntiAlias=True, Shader=sh); pt.setAlphaf(p)
        c.save(); c.translate(0, 40 * (1 - p)); c.drawPath(happy.path, pt); c.restore()
    for j, run in enumerate((l1, l2)):
        p = arrive(t, 6.6 + .25 * j, 7.6 + .25 * j)
        if p > 0:
            c.save(); c.translate(0, 26 * (1 - p)); c.drawPath(run.path, P(CREAM, p)); c.restore()
    p = arrive(t, 9.6, 10.5)
    if p > 0:
        c.drawPath(c1.path, P(0xFFC9D2EA, p))
    p = settle(t, 10.0, 10.9)
    if p > 0:
        c.save(); c.translate(540, 1785); c.scale(.7 + .3 * p, .7 + .3 * p)
        c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-300, -46, 300, 46), 46, 46), P(0xFF25D366, min(1, p * 1.4)))
        c.drawPath(phone.place(38, 0, 0, align=.5, center_ink=True).path, P(0xFFFFFFFF, min(1, p * 1.4)))
        c.restore()
    a = s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)
    return np.ascontiguousarray(a[:, :, :3])

if __name__ == "__main__":
    out = "/tmp/claude-0/s/063606834060/scratchpad/cinetic-out/"
    if sys.argv[1] == "still":
        for t in map(float, sys.argv[2:]):
            cv2.imwrite(out + f"v6_{t:.2f}.png", cv2.cvtColor(scene(t, int(t * FPS)), cv2.COLOR_RGB2BGR))
    else:
        render(scene, out + "Yilbasi_Agac_v4_9x16.mp4", SEC, W, H, FPS)
