"""HijyenLab rulo islak havlu bilgi gorseli: 3 tema, 1080x1350. Kullanim: python3 tasarim.py <tema> -> r/<tema>.html"""
import sys, json, base64
D = '/tmp/claude-0/s/063606834060/scratchpad/bilgi/'
F = '/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/3d-paket-denemesi/site/fonts/'
t = sys.argv[1]
TH = {
    'kum':    dict(ink='#2a2119', sub='#6b5a48', line='rgba(42,33,25,.55)', ring='#ffffff', logo='logo-kobalt.png', pill_bg='#0b2286', pill_fg='#fff', tag='#0b2286', foot='#2a2119'),
    'kobalt': dict(ink='#ffffff', sub='#c9d6ff', line='rgba(255,255,255,.6)', ring='#ffffff', logo='logo-beyaz.png', pill_bg='#ffffff', pill_fg='#0b2286', tag='#9fb6ff', foot='#e6ecff'),
    'buz':    dict(ink='#0b2286', sub='#3f5880', line='rgba(11,34,134,.5)', ring='#ffffff', logo='logo-kobalt.png', pill_bg='#0b2286', pill_fg='#fff', tag='#2f6fd6', foot='#0b2286'),
}[t]
bb = json.load(open(D + 'r/bbox.json'))
def b64(p): return 'data:image/png;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
x0, x1, y0, y1 = bb['x0'], bb['x1'], bb['y0'], bb['y1']; mx, my = bb['macro']
C = TH
html = f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url(file://{F}Blinker-Regular.ttf);font-weight:400}}
@font-face{{font-family:B;src:url(file://{F}Blinker-SemiBold.ttf);font-weight:600}}
@font-face{{font-family:B;src:url(file://{F}Blinker-Bold.ttf);font-weight:700}}
*{{margin:0;padding:0;box-sizing:border-box}}
#g{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:B,sans-serif;color:{C['ink']}}}
#g>img.bg{{position:absolute;inset:0;width:1080px;height:1350px}}
.logo{{position:absolute;left:60px;top:54px;width:150px}}
.web{{position:absolute;right:60px;top:66px;font-size:22px;font-weight:600;letter-spacing:.06em;color:{C['sub']}}}
h1{{position:absolute;left:0;right:0;top:118px;text-align:center;font-size:88px;font-weight:700;letter-spacing:-.01em;line-height:1}}
.lead{{position:absolute;left:0;right:0;top:206px;text-align:center;font-size:29px;font-weight:400;color:{C['sub']}}}
svg{{position:absolute;inset:0}}
.dim{{position:absolute;font-size:22px;font-weight:700;letter-spacing:.08em;color:{C['ink']}}}
.f{{position:absolute;width:250px}}
.f .k{{font-size:15px;font-weight:700;letter-spacing:.22em;color:{C['tag']};margin-bottom:8px}}
.f .h{{font-size:31px;font-weight:700;line-height:1.05;margin-bottom:8px}}
.f .s{{font-size:21px;line-height:1.3;color:{C['sub']}}}
.mac{{position:absolute;left:{x1+70:.0f}px;top:{my-190:.0f}px;width:236px;height:236px;border-radius:50%;overflow:hidden;border:5px solid {C['ring']};box-shadow:0 18px 40px rgba(0,0,0,.18)}}
.mac img{{width:100%;height:100%;object-fit:cover}}
.foot{{position:absolute;left:60px;right:60px;bottom:52px;display:flex;align-items:center;justify-content:space-between}}
.foot .t{{font-size:22px;font-weight:600;letter-spacing:.04em;color:{C['foot']}}}
.pill{{background:{C['pill_bg']};color:{C['pill_fg']};font-size:24px;font-weight:700;padding:16px 28px;border-radius:999px;white-space:nowrap}}
</style></head><body><div id="g">
<img class="bg" src="{b64(D + 'r/' + t + '_g.png')}">
<img class="logo" src="{b64(D + C['logo'])}"><div class="web">hijyenlab.com</div>
<h1>Rulo Islak Havlu</h1><div class="lead">Açınca geniş, dokununca yumuşak.</div>
<svg width="1080" height="1350">
 <g stroke="{C['line']}" stroke-width="2" fill="none">
  <path d="M{x0:.0f} {y1+26:.0f} H{x1:.0f} M{x0:.0f} {y1+16:.0f} v20 M{x1:.0f} {y1+16:.0f} v20"/>
  <path d="M{x0-26:.0f} {y0:.0f} V{y1:.0f} M{x0-36:.0f} {y0:.0f} h20 M{x0-36:.0f} {y1:.0f} h20"/>
  <path d="M{x1+70:.0f} {my-72:.0f} L{mx+60:.0f} {my-20:.0f}"/>
  <path d="M{x0-60:.0f} {y0+170:.0f} H{x0+40:.0f}"/><path d="M{x0-60:.0f} {y0+390:.0f} H{x0+40:.0f}"/>
 </g>
 <g fill="{C['ring']}" stroke="{C['line']}" stroke-width="2"><circle cx="{mx+60:.0f}" cy="{my-20:.0f}" r="7"/><circle cx="{x0+40:.0f}" cy="{y0+170:.0f}" r="7"/><circle cx="{x0+40:.0f}" cy="{y0+390:.0f}" r="7"/></g>
</svg>
<div class="dim" style="left:{(x0+x1)/2-40:.0f}px;top:{y1+40:.0f}px">25 cm</div>
<div class="dim" style="left:{x0-112:.0f}px;top:{(y0+y1)/2-14:.0f}px;transform:rotate(-90deg)">30 cm</div>
<div class="mac"><img src="{b64(D + f'r/macro_{t}.png')}"></div>
<div class="f" style="left:{x1+64:.0f}px;top:{my+66:.0f}px"><div class="k">KUMAŞ</div><div class="h">Çapraz doku</div><div class="s">Nonwoven, yumuşak ve hafif.</div></div>
<div class="f" style="left:60px;top:{y0+120:.0f}px;width:{x0-130:.0f}px"><div class="k">SERVİS</div><div class="h">Sıcak ya da soğuk</div><div class="s">Isıtıcıda ısıtılır, dolapta soğutulur.</div></div>
<div class="f" style="left:60px;top:{y0+340:.0f}px;width:{x0-130:.0f}px"><div class="k">KOKU</div><div class="h">Flambau çiçeği</div><div class="s">En çok tercih edilen kokumuz.</div></div>
<div class="foot"><div class="t">Tek tek paketli · 50 mikron OPP · Ambalajında sizin logonuz</div><div class="pill">WhatsApp 0542 569 98 69</div></div>
</div></body></html>'''
open(D + f'r/{t}.html', 'w').write(html)
print('ok', t)
