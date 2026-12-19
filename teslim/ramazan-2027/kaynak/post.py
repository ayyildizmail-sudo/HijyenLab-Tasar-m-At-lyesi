"""Static 1080x1350 feed post (4:5) built from the same pieces as the Reels."""
import sys, math
sys.path.insert(0, "/tmp/claude-0/s/063606834060/scratchpad/ramazan")
import scene as S
import skia as sk, cv2, numpy as np
from lettering import shape

W, H, t = 1080, 1350, 12.0
s = sk.Surface(W, H); c = s.getCanvas()
c.drawRect(sk.Rect(0, 0, W, H), sk.Paint(Shader=sk.GradientShader.MakeLinear([(0, 0), (0, H)], [0xFF030924, 0xFF071648, 0xFF0B2286], [0, .5, 1])))
c.drawOval(sk.Rect(-300, 1050, W + 300, 1700), S.P(0xFF1638C4, .45, 150))
for x, y, sz, ph, tw, a in S.stars:
    if y < 760: S.blit(c, S.STAR, x, y * .85, sz, a * .6 * (.55 + .45 * math.sin(t * tw + ph)))
c.save(); c.translate(0, -60); S.crescent(c, 1, t); c.restore()

def hang_lantern(x, L, h, ph):
    c.save(); c.translate(x, -20); c.rotate(.8 * math.sin(ph))
    c.drawLine(0, 0, 0, L, S.P(S.STRING, .85, stroke=1.6)); c.translate(0, L); S.lantern(c, h, t, ph); c.restore()
def hang_pack(img, x, L, w, rot):
    h = w * img.height() / img.width()
    c.save(); c.translate(x, -20); c.rotate(rot)
    c.drawLine(0, 0, 0, L - 18, S.P(S.STRING, .9, stroke=2)); c.translate(0, L)
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-w * .44 + 14, 26, w * .44 + 14, h + 18), 18, 18), S.P(0xFF000310, .5, 26))
    c.drawImageRect(img, sk.Rect(-w / 2, 6, w / 2, 6 + h), S.LIN)
    c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-11, -14, 11, 16), 3, 3), sk.Paint(AntiAlias=True, Shader=S.metal(-11, 11)))
    c.restore()

hang_lantern(90, 250, 130, .5); hang_lantern(420, 190, 110, 2.4); hang_lantern(1015, 330, 130, 2.8)
(r, k, m) = (p[0] for p in S.PACKS)
hang_pack(r, 245, 400, 360, .6)
hang_pack(m, 880, 450, 270, -.7)
hang_pack(k, 585, 570, 390, .2)

def text(font, s_, size, y, col, a=1):
    c.drawPath(shape(font, s_).place(size, 540, y, align=.5, center_ink=True).path, S.P(col, a))
eb = shape(S.SEMI, "RAMAZAN 2027").place(30, 540, 965, align=.5, center_ink=True)
c.drawPath(eb.path, S.P(S.GOLD))
bw = eb.path.computeTightBounds().width()
for sgn in (-1, 1):
    x0 = 540 + sgn * (bw / 2 + 20); c.drawLine(x0, 954, x0 + sgn * 64, 954, S.P(S.GOLD, .8, stroke=2))
text(S.BOLD, "İftar sofranızda logonuz olsun.", 66, 1045, S.WHITE)
text(S.REG, "Logolu ıslak havlu, ıslak mendil ve oshibori", 34, 1112, S.ICE)
c.save(); c.translate(540, 1215)
c.drawRRect(sk.RRect.MakeRectXY(sk.Rect(-275, -42, 275, 42), 42, 42), S.P(0xFF25D366))
c.drawPath(shape(S.SEMI, "WhatsApp  0542 569 98 69").place(36, 0, 0, align=.5, center_ink=True).path, S.P(S.WHITE)); c.restore()
text(S.REG, "Logonuzu gönderin, ücretsiz tasarlayalım.", 28, 1298, S.ICE, .8)

a = s.makeImageSnapshot().toarray(colorType=sk.kRGBA_8888_ColorType)
cv2.imwrite(S.D + "out/Ramazan_Gonderi_4x5.png", cv2.cvtColor(np.ascontiguousarray(a[:, :, :3]), cv2.COLOR_RGB2BGR))
cv2.imwrite(S.D + "out/Ramazan_Story_9x16.png", cv2.cvtColor(S.scene(12.5), cv2.COLOR_RGB2BGR))
