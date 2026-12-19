"""Matte HijyenLab packets in Ramadan colours, from the clean blank mockups; vector logo and text."""
import sys, numpy as np, cv2, skia as sk
D = "/tmp/claude-0/s/063606834060/scratchpad/ramazan/"
LOGO = cv2.imread(D + "blank/logo_a.png", cv2.IMREAD_GRAYSCALE).astype(np.float32) / 255
REG = sk.Typeface.MakeFromFile(D + "font/Blinker-Regular.ttf")
SEMI = sk.Typeface.MakeFromFile(D + "font/Blinker-SemiBold.ttf")

def text_mask(h, w, lines):
    s = sk.Surface(w, h); c = s.getCanvas(); c.clear(0)
    for txt, tf, size, cx, cy in lines:
        f = sk.Font(tf, size); f.setSubpixel(True); f.setEdging(sk.Font.Edging.kAntiAlias)
        tw = f.measureText(txt)
        c.drawString(txt, cx - tw / 2, cy, f, sk.Paint(AntiAlias=True, Color=0xFFFFFFFF))
    return s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)[..., 3].astype(np.float32) / 255

def build(blank, out, base, ink, name, size_txt, logo_w, body=(.12, .88), dy=0):
    b = cv2.imread(D + "blank/" + blank, cv2.IMREAD_UNCHANGED).astype(np.float32)
    H, W = b.shape[:2]
    A = b[..., 3] / 255 if b.shape[2] == 4 else np.ones((H, W), np.float32)
    # clean edge: shave the fringe pixel, then a soft anti-aliased edge
    A = cv2.erode(A, np.ones((3, 3), np.uint8)); A = cv2.GaussianBlur(A, (0, 0), .8)
    if b.shape[2] == 4 and (b[..., 3] == 255).all():   # a full-rect sachet: its own clean rounded outline
        r, ins = 14, 5; m = np.zeros((H * 4, W * 4), np.uint8)
        cv2.rectangle(m, ((ins + r) * 4, (ins + r) * 4), ((W - ins - r) * 4, (H - ins - r) * 4), 255, -1)
        m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (8 * r + 1, 8 * r + 1)))
        A = cv2.resize(m.astype(np.float32) / 255, (W, H), interpolation=cv2.INTER_AREA)
    ys, xs = np.where(A > .5); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    sh = b[..., :3].mean(2) / 255; mean = sh[A > .9].mean()
    sh = cv2.GaussianBlur(sh, (0, 0), 3)
    matte = np.clip(.93 + (sh - mean) * .42, 0, 1.03)[..., None]
    rgb = np.ones((H, W, 3), np.float32) * np.array(base, np.float32)
    # logo
    cx = (x0 + x1) / 2; bw = (x1 - x0) * (body[1] - body[0])
    lw = int(bw * logo_w); lh = int(lw * LOGO.shape[0] / LOGO.shape[1])
    lg = cv2.resize(LOGO, (lw, lh), interpolation=cv2.INTER_AREA)
    cy = (y0 + y1) / 2 + dy
    has_txt = bool(name)
    ly = int(cy - lh * (.78 if has_txt else .5)); lx = int(cx - lw / 2)
    m = np.zeros((H, W), np.float32); m[ly:ly + lh, lx:lx + lw] = lg
    if has_txt:
        ts = lh * .42
        lines = [(name, REG, ts, cx, ly + lh + ts * 1.15)]
        if size_txt: lines.append((size_txt, SEMI, ts * .38, cx, ly + lh + ts * 1.15 + ts * .62))
        m = np.maximum(m, text_mask(H, W, lines))
    m = m[..., None]
    rgb = rgb * (1 - m) + np.array(ink, np.float32) * m
    rgb = rgb * matte
    o = np.dstack([rgb[..., ::-1], A * 255]).clip(0, 255).astype(np.uint8)
    o = cv2.copyMakeBorder(o, 6, 6, 6, 6, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))   # transparent margin: smooth edges when rotated
    cv2.imwrite(D + "mock/" + out, o)
    return o

NAVY, DEEP, GOLD, IVORY, CREAM = (11, 34, 134), (14, 27, 86), (222, 186, 110), (241, 234, 218), (246, 238, 220)
build("bm12-front-tok.png", "r_rulo.png", (212, 234, 246), NAVY, "Islak havlu", "25×30 cm", .58)
build("bm545-front.png", "r_katli.png", (244, 243, 239), NAVY, "Katlı ıslak havlu", "20×25 cm", .6)
build("bm21-front-beyaz.png", "r_mendil.png", GOLD, DEEP, "Islak mendil", "7×12 cm", .62, body=(.08, .92))

if len(sys.argv) > 1:
    t = []
    for f in ["r_rulo", "r_katli", "r_mendil"]:
        o = cv2.imread(D + "mock/" + f + ".png", cv2.IMREAD_UNCHANGED).astype(np.float32); al = o[..., 3:] / 255
        bg = np.array([72, 22, 7], np.float32)
        im = (o[..., :3] * al + bg * (1 - al)).astype(np.uint8)
        t.append(cv2.resize(im, (700, int(im.shape[0] * 700 / im.shape[1]))))
    hmax = max(x.shape[0] for x in t)
    t = [cv2.copyMakeBorder(x, 0, hmax - x.shape[0], 0, 0, cv2.BORDER_CONSTANT, value=(72, 22, 7)) for x in t]
    cv2.imwrite(D + "ref/yeni_paketler.png", np.hstack(t))
    o = cv2.imread(D + "mock/r_katli.png", cv2.IMREAD_UNCHANGED).astype(np.float32); al = o[..., 3:] / 255
    crop = (o[..., :3] * al + np.array([72, 22, 7]) * (1 - al))[0:260, 0:420].astype(np.uint8)
    cv2.imwrite(D + "ref/kenar.png", cv2.resize(crop, (840, 520), interpolation=cv2.INTER_NEAREST))
