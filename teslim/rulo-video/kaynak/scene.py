import bpy, bmesh, math, random, sys, os
from mathutils import Vector

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
SHOT = args[0] if args else 's2'
FRAME = int(args[1]) if len(args) > 1 else -1      # -1 = whole sequence
ENGINE = os.environ.get('ENG', 'EEVEE')
RES = float(os.environ.get('RES', '1.0'))
D = '/tmp/claude-0/s/063606834060/scratchpad/rulo/'
KD = '/tmp/claude-0/s/063606834060/scratchpad/koli/'
random.seed(3)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
engs = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
if ENGINE == 'EEVEE':
    sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engs else 'BLENDER_EEVEE'
    ee = sc.eevee
    ee.taa_render_samples = 48
    for attr, val in (('use_raytracing', True), ('use_shadows', True), ('use_gtao', True), ('shadow_ray_count', 2), ('shadow_step_count', 8)):
        if hasattr(ee, attr): setattr(ee, attr, val)
else:
    sc.render.engine = 'CYCLES'; sc.cycles.samples = int(os.environ.get('SMP', '20')); sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.cycles.use_adaptive_sampling = True
sc.render.resolution_x, sc.render.resolution_y = int(1080 * RES), int(1920 * RES)
sc.render.fps = 25
sc.view_settings.view_transform = 'Khronos PBR Neutral'
sc.view_settings.look = 'None'
sc.view_settings.exposure = -0.3

def lin(c): return tuple((x / 255) ** 2.2 for x in c) + (1,)

def node_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']

def mat_print(img, repeats=6, scroll=None):
    m, n, l, b = node_mat('baski_' + os.path.basename(img))
    b.inputs['Roughness'].default_value = 0.22
    if 'Coat Weight' in b.inputs: b.inputs['Coat Weight'].default_value = 0.35
    uv = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (repeats, 1, 1)
    l.new(uv.outputs['UV'], mp.inputs['Vector'])
    it = n.new('ShaderNodeTexImage'); it.image = bpy.data.images.load(img); it.extension = 'REPEAT'
    l.new(mp.outputs['Vector'], it.inputs['Vector']); l.new(it.outputs['Color'], b.inputs['Base Color'])
    m['map'] = mp.name
    return m

def mat_end(ink=(22, 56, 196)):
    """film roll end face: fine concentric rings, pearly white, thin ink ring at rim"""
    m, n, l, b = node_mat('uc'); b.inputs['Roughness'].default_value = 0.16
    tc = n.new('ShaderNodeTexCoord')
    w = n.new('ShaderNodeTexWave'); w.wave_type = 'RINGS'; w.inputs['Scale'].default_value = 260; w.inputs['Distortion'].default_value = 0.6
    w.inputs['Detail'].default_value = 1
    l.new(tc.outputs['Object'], w.inputs['Vector'])
    r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = lin((196, 198, 200)); r.color_ramp.elements[1].color = lin((248, 248, 246))
    l.new(w.outputs['Fac'], r.inputs['Fac'])
    # radius -> ink ring near outer rim
    vl = n.new('ShaderNodeVectorMath'); vl.operation = 'LENGTH'
    sep = n.new('ShaderNodeSeparateXYZ'); comb = n.new('ShaderNodeCombineXYZ')
    l.new(tc.outputs['Object'], sep.inputs['Vector']); l.new(sep.outputs['X'], comb.inputs['X']); l.new(sep.outputs['Y'], comb.inputs['Y'])
    l.new(comb.outputs['Vector'], vl.inputs[0])
    rr = n.new('ShaderNodeMapRange'); rr.inputs['From Min'].default_value = 0.1375; rr.inputs['From Max'].default_value = 0.1395
    l.new(vl.outputs['Value'], rr.inputs['Value'])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    l.new(rr.outputs['Result'], mix.inputs['Factor']); l.new(r.outputs['Color'], mix.inputs['A'])
    mix.inputs['B'].default_value = lin(ink)
    l.new(mix.outputs['Result'], b.inputs['Base Color'])
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.3
    l.new(w.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def mat_kraft():
    m, n, l, b = node_mat('kraft'); b.inputs['Roughness'].default_value = 0.85
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (8, 8, 8)
    l.new(tc.outputs['Object'], mp.inputs['Vector'])
    it = n.new('ShaderNodeTexImage'); it.image = bpy.data.images.load(KD + 'karton_tex.png'); it.projection = 'BOX'
    l.new(mp.outputs['Vector'], it.inputs['Vector']); l.new(it.outputs['Color'], b.inputs['Base Color'])
    return m

def mat_floor():
    m, n, l, b = node_mat('zemin')
    b.inputs['Base Color'].default_value = lin((18, 26, 54)); b.inputs['Roughness'].default_value = 0.5
    if 'Specular IOR Level' in b.inputs: b.inputs['Specular IOR Level'].default_value = 0.2
    return m

KRAFT, ZEMIN = mat_kraft(), mat_floor()
PRINTS = {k: mat_print(D + f'baski_{k}.png') for k in ('beyaz', 'kobalt', 'lacivert', 'duz')}
PRINTS['katik'] = mat_print(D + 'baski_katik.png', repeats=4)
BRAND = os.environ.get('BRAND', '')
FILM_IMG, FILM_ASP, PAKET_IMG, PKSIZE = 'baski_katik.png', 1.3285, 'baski_katikpaket.png', (0.07, 0.11)
if BRAND in ('hilton', 'coklu'):
    hm = mat_print(D + 'baski_hilton.png')
    for k in ('beyaz', 'kobalt', 'lacivert', 'duz'): PRINTS[k] = hm
    PRINTS['katik'] = mat_print(D + 'baski_hiltonfilm.png', repeats=6)
    FILM_IMG, FILM_ASP, PAKET_IMG, PKSIZE = 'baski_hiltonfilm.png', 0.9143, 'baski_hiltonpaket.png', (0.06, 0.13)
CUST = ['hilton', 'ramada', 'marriott', 'lvi', 'hyatt', 'novikov', 'loft', 'rixos', 'luna', 'sheraton', 'kazancilar', 'hl_kobalt', 'gurkan_sef', 'hl_siyah']
CBG = {'marriott': (150, 24, 42), 'novikov': (18, 18, 20), 'luna': (224, 80, 44), 'hl_kobalt': (22, 56, 196), 'hl_siyah': (16, 16, 18)}
HLF = {'hl_kobalt': 'baski_kobalt.png', 'hl_siyah': 'baski_lacivert.png'}
CPK = {}
if BRAND == 'coklu':
    for c in CUST:
        PRINTS['c_' + c] = mat_print(D + HLF.get(c, f'baski_c_{c}.png'))
        if c not in HLF: CPK[c] = mat_print(D + f'baski_p_{c}.png', repeats=1)
_ci = [0]
def pick(kind):
    if BRAND != 'coklu' or kind == 'katik': return kind
    c = CUST[_ci[0] % len(CUST)]; _ci[0] += 1; return 'c_' + c
FR = 'frames_' + BRAND if BRAND else 'frames'
INK0 = {'beyaz': (22, 56, 196), 'kobalt': (22, 56, 196), 'lacivert': (16, 16, 18), 'duz': (235, 235, 235), 'katik': (214, 38, 44)}
INK = {k: ((16, 76, 151) if BRAND == 'hilton' else v) for k, v in INK0.items()}
ENDS = {k: mat_end(INK[k]) for k in INK}
ENDS_C = {}

def tube(name, r_out, r_in, h, mats, seg=160, uv_out=True):
    """mats: (outer, caps, inner)"""
    me = bpy.data.meshes.new(name); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    for m in mats: me.materials.append(m)
    bm = bmesh.new(); uvl = bm.loops.layers.uv.new()
    rings = {}
    for key, r in (('o', r_out), ('i', r_in)):
        for zk, z in (('b', 0), ('t', h)):
            rings[key + zk] = [bm.verts.new((r * math.cos(2 * math.pi * k / seg), r * math.sin(2 * math.pi * k / seg), z)) for k in range(seg)]
    def quad(a, b_, c, d, mi, uvs=None):
        f = bm.faces.new((a, b_, c, d)); f.material_index = mi; f.smooth = mi != 1
        if uvs:
            for lp, uvv in zip(f.loops, uvs): lp[uvl].uv = uvv
    for k in range(seg):
        k2 = (k + 1) % seg; u0, u1 = k / seg, (k + 1) / seg
        quad(rings['ob'][k], rings['ob'][k2], rings['ot'][k2], rings['ot'][k], 0, [(u0, 0), (u1, 0), (u1, 1), (u0, 1)])
        quad(rings['ot'][k], rings['ot'][k2], rings['it'][k2], rings['it'][k], 1)
        quad(rings['it'][k], rings['it'][k2], rings['ib'][k2], rings['ib'][k], 2)
        quad(rings['ib'][k], rings['ib'][k2], rings['ob'][k2], rings['ob'][k], 1)
    bm.to_mesh(me); bm.free()
    return ob

def roll(kind, loc, rot=(0, 0, 0), r_out=0.14, h=0.17, spin=None, r_core=0.046):
    p = bpy.data.objects.new('rulo', None); bpy.context.collection.objects.link(p)
    p.location = loc; p.rotation_euler = rot
    kind = pick(kind)
    if kind not in ENDS:
        cc = kind[2:]; ENDS[kind] = mat_end(CBG[cc] if cc in CBG else ((16, 76, 151) if cc == 'hilton' else (200, 200, 205)))
    f = tube('film', r_out, r_core, h, (PRINTS[kind], ENDS[kind], KRAFT))
    c = tube('cekirdek', r_core, r_core - 0.008, h + 0.004, (KRAFT, KRAFT, KRAFT)); c.location.z = -0.002
    for o in (f, c): o.parent = p
    f.rotation_euler[2] = random.uniform(0, 6.28)
    return p


_PK = {}
def pillow_mesh(PL, PW, H=0.0055, nx=48, ny=24):
    key = (PL, PW)
    if key in _PK: return _PK[key]
    me = bpy.data.meshes.new('paket'); bm = bmesh.new(); uvl = bm.loops.layers.uv.new()
    def hgt(u, v):
        su = max(0.0, 1 - (abs(u) / 0.9) ** 6); sv = max(0.0, 1 - (abs(v) / 0.86) ** 4)
        return H * (su ** 0.5) * (sv ** 0.6)
    for side in (1, -1):
        g = [[None] * (ny + 1) for _ in range(nx + 1)]
        for i in range(nx + 1):
            for j in range(ny + 1):
                u = -1 + 2 * i / nx; v = -1 + 2 * j / ny
                z = side * hgt(u, v) + side * 0.00012 * math.sin(i * 1.7 + j * 2.3) * (hgt(u, v) > 0)
                g[i][j] = (bm.verts.new((u * PL / 2, v * PW / 2, z)), ((u + 1) / 2, (v + 1) / 2))
        for i in range(nx):
            for j in range(ny):
                q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]]
                if side < 0: q = q[::-1]
                f = bm.faces.new([a[0] for a in q]); f.smooth = True
                for lp, a in zip(f.loops, q): lp[uvl].uv = a[1]
    bm.to_mesh(me); bm.free(); _PK[key] = me
    return me

def flowpack_mesh(PL, PW, H=0.0095, seal=0.085, nx=120, ny=48):
    """flow-pack pillow: puffy body, flat crimped (serrated) seals on both short ends, slight flare, pinch wrinkles"""
    me = bpy.data.meshes.new('flowpack'); bm = bmesh.new(); uvl = bm.loops.layers.uv.new()
    def shape(u, v):
        au = abs(u); se = 1 - seal * 2            # body region |u| < se
        tb = 1.0 if au <= se - 0.10 else (0.0 if au >= se else 0.5 + 0.5 * math.cos(math.pi * (au - (se - 0.10)) / 0.10))
        prof = max(0.0, 1 - abs(v) ** 2.0) ** 0.5 * (1 - 0.12 * u * u)
        hz = H * prof * (tb ** 0.7)
        if 0 < tb < 1:                              # pinch wrinkles where body meets the seal
            hz *= 1 + 0.35 * math.sin(v * math.pi * 5 + u * 40) * (1 - tb) * tb * 4
        if au > se - 0.02:                           # flat crimped seal with fine ridges
            hz = max(hz, 0.0006 + 0.00045 * math.sin(u * 620))
        flare = 1 + 0.05 * max(0.0, (au - (se - 0.1)) / (1 - se + 0.1))
        return hz, flare
    for side in (1, -1):
        g = [[None] * (ny + 1) for _ in range(nx + 1)]
        for i in range(nx + 1):
            for j in range(ny + 1):
                u = -1 + 2 * i / nx; v = -1 + 2 * j / ny
                hz, fl = shape(u, v)
                x = u * PL / 2
                if i in (0, nx): x += math.copysign(0.0012 * (1 if j % 2 else 0), u)   # zigzag cut edge
                z = side * hz
                g[i][j] = (bm.verts.new((x, v * PW / 2 * fl, z)), ((u + 1) / 2, (v + 1) / 2))
        for i in range(nx):
            for j in range(ny):
                q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]]
                if side < 0: q = q[::-1]
                f = bm.faces.new([a[0] for a in q]); f.smooth = True
                for lp, a in zip(f.loops, q): lp[uvl].uv = a[1]
    bm.to_mesh(me); bm.free()
    return me

def sachet_mesh(PL, PW, H=0.0019, nx=120, ny=70, seed=0):
    """thin glossy 4-side-sealed sachet (as the real ones): textured seals on the short sides, soft irregular dents, slight bend"""
    rnd = random.Random(seed)
    ph = [rnd.uniform(0, 6.28) for _ in range(6)]
    bend = rnd.uniform(-1, 1) * 0.0035; twist = rnd.uniform(-1, 1) * 0.002
    me = bpy.data.meshes.new('sachet'); bm = bmesh.new(); uvl = bm.loops.layers.uv.new()
    def hgt(u, v):
        su = max(0.0, 1 - (abs(u) / 0.87) ** 6); sv = max(0.0, 1 - (abs(v) / 0.93) ** 6)
        h = H * (su ** 0.5) * (sv ** 0.5)
        if h > 0:
            h *= 1 + 0.35 * math.sin(3.1 * u + 2.3 * v + ph[0]) * math.sin(2.2 * v - 1.7 * u + ph[1]) + 0.12 * math.sin(11 * u + 7 * v + ph[2])
        return max(h, 0.0)
    for side in (1, -1):
        g = [[None] * (ny + 1) for _ in range(nx + 1)]
        for i in range(nx + 1):
            for j in range(ny + 1):
                u = -1 + 2 * i / nx; v = -1 + 2 * j / ny
                base = bend * (u * u - 0.3) + twist * u * v + 0.0002 * math.sin(9 * u + ph[3]) * math.sin(7 * v + ph[4])
                z = base + side * (hgt(u, v) + 0.00015)
                g[i][j] = (bm.verts.new((u * PL / 2, v * PW / 2, z)), ((u + 1) / 2, (v + 1) / 2))
        for i in range(nx):
            for j in range(ny):
                q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]]
                if side < 0: q = q[::-1]
                f = bm.faces.new([a[0] for a in q]); f.smooth = True
                for lp, a in zip(f.loops, q): lp[uvl].uv = a[1]
    bm.to_mesh(me); bm.free()
    return me

def light(loc, target, size, power, color=(1, 1, 1), kind='AREA', spot=None):
    ld = bpy.data.lights.new('l', kind); ld.energy = power; ld.color = color
    if kind == 'AREA': ld.size = size
    if kind == 'SPOT': ld.spot_size = spot or 0.8; ld.spot_blend = 0.6; ld.shadow_soft_size = size
    lo = bpy.data.objects.new('l', ld); bpy.context.collection.objects.link(lo); lo.location = loc
    lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return lo

def floor_and_wall():
    bpy.ops.mesh.primitive_plane_add(size=1)
    o = bpy.context.active_object; me = o.data; bm = bmesh.new()
    R = 1.0
    pts = [(4, 0)] + [(-1.5 - R * math.sin(math.radians(90 * i / 12)), R - R * math.cos(math.radians(90 * i / 12))) for i in range(13)] + [(-1.5 - R, 5)]
    vs = [(bm.verts.new((-5, y, z)), bm.verts.new((5, y, z))) for y, z in pts]
    for i in range(len(vs) - 1):
        a, b_ = vs[i]; c, d = vs[i + 1]; f = bm.faces.new((a, b_, d, c)); f.smooth = True
    bm.to_mesh(me); bm.free(); o.data.materials.append(ZEMIN)

def world(strength=0.08, col=(0.25, 0.32, 0.6)):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = col + (1,); bg.inputs['Strength'].default_value = strength

def cam(lens=50, fstop=None, focus=None):
    cd = bpy.data.cameras.new('c'); cd.lens = lens
    if fstop:
        cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop
        if focus is not None: cd.dof.focus_distance = focus
    co = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(co); sc.camera = co
    return co

def look(co, pos, tgt):
    co.location = pos; co.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()

def ease(t): return t * t * (3 - 2 * t)

floor_and_wall(); world()

# ---------------- shots ----------------
N = {'v1': 200, 'v2': 175, 's1': 100, 's2': 112, 's3': 125, 's4': 100, 's5': 110, 's6': 100}[SHOT]
sc.frame_start, sc.frame_end = 1, N
anim = None

if SHOT == 'v1':
    # cinematic showcase: Hilton web unrolling over dark glossy floor, macro dolly + focus pull, light sweep
    zb = ZEMIN.node_tree.nodes['Principled BSDF']; zb.inputs['Base Color'].default_value = lin((8, 10, 16)); zb.inputs['Roughness'].default_value = 0.14
    if 'Specular IOR Level' in zb.inputs: zb.inputs['Specular IOR Level'].default_value = 0.5
    sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.015
    sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.5
    sc.cycles.max_bounces = 6
    R0 = 0.14
    PRINTS['katik'] = mat_print(D + 'baski_hiltonfilm_m.png', repeats=6)
    sc.view_settings.exposure = float(os.environ.get('VEXP', '-2.6'))
    if os.environ.get('VVT'): sc.view_settings.view_transform = os.environ['VVT']
    if os.environ.get('VLOOK'): sc.view_settings.look = os.environ['VLOOK']
    r = roll('katik', (-0.085, 0, R0 + 0.002), (0, math.radians(90), 0))
    web_len = 3.0
    # web peels off the FRONT of the roll ("over" feed), drops and bends onto the floor toward camera:
    # print on roll front and on floor then both read upright and the print runs continuously.
    # film wraps the roll from behind the top (seam hidden), leaves tangentially at the front, drops and bends onto the floor
    RB = 0.05; RW = R0 + 0.0012; yf = RW
    pts = []
    for i in range(40):
        ph = math.radians(112 - 112 * i / 40)
        pts.append((RW * math.cos(ph), R0 + 0.002 + RW * math.sin(ph)))
    zt = R0 + 0.002
    n1 = 10
    for i in range(n1):
        z = zt - (zt - RB) * i / n1; pts.append((yf, z))
    for i in range(16):
        a = math.pi / 2 * i / 15
        pts.append((yf + RB - RB * math.cos(a), RB - RB * math.sin(a) + 0.0015 * math.sin(a)))
    yy = pts[-1][0]; z0 = pts[-1][1]
    nfl = 120
    for i in range(1, nfl + 1):
        y = yy + (web_len - yy) * i / nfl; pts.append((y, z0))
    acc = [0.0]
    for i in range(1, len(pts)):
        acc.append(acc[-1] + math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]))
    WL = acc[-1]; web_len = WL
    me_w = bpy.data.meshes.new('web'); bm = bmesh.new(); uvl = bm.loops.layers.uv.new()
    NX = 24; grid = []
    for i, (y, z) in enumerate(pts):
        row = []
        for j in range(NX + 1):
            x = -0.085 + 0.17 * j / NX
            dz = 0.0
            if y > yy + 0.01:
                dz = 0.0016 * (0.5 + 0.5 * math.sin((y - yy) * 9.0 + 0.7)) * min(1, (y - yy) / 0.4) * (0.6 + 0.4 * math.cos(x * 30))
            row.append((bm.verts.new((x, y, z + dz)), (j / NX, acc[i] / WL)))
        grid.append(row)
    for i in range(len(pts) - 1):
        for j in range(NX):
            q = [grid[i][j], grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]]
            f = bm.faces.new([a[0] for a in q])
            for lp, a in zip(f.loops, q): lp[uvl].uv = a[1]
    bm.normal_update()
    for f in bm.faces:
        if f.normal.z < -0.01 or (abs(f.normal.z) < 0.5 and f.normal.y < 0): f.normal_flip()
    bm.to_mesh(me_w); bm.free()
    web = bpy.data.objects.new('web', me_w); bpy.context.collection.objects.link(web)
    for p in web.data.polygons: p.use_smooth = True
    wm = mat_print(D + 'baski_hiltonfilm_m.png', repeats=1); web.data.materials.append(wm)
    wb = wm.node_tree.nodes['Principled BSDF']; wb.inputs['Roughness'].default_value = 0.12
    if 'Coat Weight' in wb.inputs: wb.inputs['Coat Weight'].default_value = 0.6
    mp = wm.node_tree.nodes[wm['map']]
    mp.inputs['Rotation'].default_value = (0, 0, math.radians(90))
    TILE = 2 * math.pi * R0 / 6; mp.inputs['Scale'].default_value = (1, web_len / TILE, 1)
    roll('beyaz', (0.55, -0.45, 0)); roll('beyaz', (-0.62, -0.6, 0)); roll('beyaz', (-0.5, -0.25, 0), (0, 0, 0), 0.12, 0.15)
    light((-1.1, -0.6, 1.0), (0, 0.2, 0.1), 1.2, 110, (1.0, 0.92, 0.82))        # warm key behind-left
    light((1.0, -0.8, 0.5), (0, 0.1, 0.12), 0.8, 70, (0.7, 0.82, 1.0))        # cool rim right
    light((0, 2.6, 1.2), (0, 0.8, 0), 1.5, 12, (0.85, 0.9, 1.0))               # soft front fill
    sw_d = bpy.data.lights.new('sweep', 'AREA'); sw_d.shape = 'RECTANGLE'; sw_d.size = 0.6; sw_d.size_y = 0.04; sw_d.energy = 18
    sweep = bpy.data.objects.new('sweep', sw_d); bpy.context.collection.objects.link(sweep)
    co = cam(65, 2.8)
    def anim(t):
        e = ease(float(os.environ.get('VCAMT', t)))
        pos = Vector((0.18 + 0.16 * e, 1.6 - 0.95 * e, 0.07 + 0.15 * e))
        tgt = Vector((0.0, 0.95 - 0.9 * e, 0.0 + 0.12 * e))
        look(co, pos, tgt)
        co.data.dof.focus_distance = (pos - tgt).length * (0.8 + 0.2 * e)
        dist = 0.22 * t
        mp.inputs['Location'].default_value = (-dist / TILE, 0, 0)
        r.rotation_mode = 'ZYX'; r.rotation_euler = (0, math.radians(90), dist / R0)
        y = 2.6 - 3.0 * t
        sweep.location = (0.0, y, 0.55); sweep.rotation_euler = (math.radians(-35), 0, 0)

elif SHOT == 'v2':
    # cinematic packets: matte Hilton packets on dark glossy floor, low slide + focus pull, roll blurred behind
    zb = ZEMIN.node_tree.nodes['Principled BSDF']; zb.inputs['Base Color'].default_value = lin((8, 10, 16)); zb.inputs['Roughness'].default_value = 0.14
    if 'Specular IOR Level' in zb.inputs: zb.inputs['Specular IOR Level'].default_value = 0.5
    sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.015
    sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.5
    sc.cycles.max_bounces = 6
    sc.view_settings.exposure = float(os.environ.get('VEXP', '-2.6'))
    PRINTS['katik'] = mat_print(D + 'baski_hiltonfilm_m.png', repeats=6)
    # real product: flat 4-side-sealed sachet cut from the printed film (same size and layout as the Katik packet)
    pm = mat_print(D + 'baski_hiltonpaket3.png', repeats=1); pb = pm.node_tree.nodes['Principled BSDF']
    pb.inputs['Roughness'].default_value = 0.16; pb.inputs['Coat Weight'].default_value = 0.45
    pn = pm.node_tree.nodes; plk = pm.node_tree.links
    nzp = pn.new('ShaderNodeTexNoise'); nzp.inputs['Scale'].default_value = 60; nzp.inputs['Detail'].default_value = 3
    bmp = pn.new('ShaderNodeBump'); bmp.inputs['Strength'].default_value = 0.03
    plk.new(nzp.outputs['Fac'], bmp.inputs['Height']); plk.new(bmp.outputs['Normal'], pb.inputs['Normal'])
    PW, PL = 0.065, 0.12
    meshes = [sachet_mesh(PL, PW, seed=k) for k in range(6)]
    for m_ in meshes: m_.materials.append(pm)
    _cnt = [0]
    def packet(loc, rz):
        me_p = meshes[_cnt[0] % 6]; _cnt[0] += 1
        o = bpy.data.objects.new('p', me_p); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (0, 0, rz); return o
    HP = 0.0024
    packet((0, 0, HP), 0.04)
    for k, (dx, dy, rz, tx) in enumerate(((0, 0, -0.10, 0.0), (0.012, 0.018, 0.16, 0.03), (-0.008, -0.012, -0.32, -0.025), (0.006, 0.006, 0.05, 0.02))):
        o = packet((0.075 + dx, 0.13 + dy, HP + k * 2 * HP + 0.001 * k), -0.12 + rz); o.rotation_euler[0] = tx * 0.4
    for (x, y, rz) in ((-0.13, 0.06, -0.32), (0.15, -0.05, 0.28), (-0.07, 0.24, 0.18), (0.2, 0.26, -0.22), (-0.2, -0.08, 0.5)):
        packet((x, y, HP), rz)
    roll('katik', (-0.26, 0.55, 0)); roll('beyaz', (0.32, 0.75, 0))
    light((-1.1, -0.6, 1.0), (0, 0.1, 0.0), 1.2, 90, (1.0, 0.92, 0.82))
    light((1.0, 0.6, 0.5), (0, 0.1, 0.02), 0.8, 60, (0.7, 0.82, 1.0))
    light((0, -2.2, 1.0), (0, 0, 0), 1.5, 10, (0.85, 0.9, 1.0))
    sw_d = bpy.data.lights.new('sweep', 'AREA'); sw_d.shape = 'RECTANGLE'; sw_d.size = 0.04; sw_d.size_y = 0.6; sw_d.energy = 14
    sweep = bpy.data.objects.new('sweep', sw_d); bpy.context.collection.objects.link(sweep)
    co = cam(60, 2.8)
    def anim(t):
        e = ease(float(os.environ.get('VCAMT', t)))
        pos = Vector((-0.17 + 0.28 * e, -0.36 + 0.05 * e, 0.24 + 0.04 * e))
        tgt = Vector((0.0 + 0.07 * e, 0.03 + 0.09 * e, 0.0 + 0.02 * e))
        look(co, pos, tgt)
        co.data.dof.focus_distance = (pos - tgt).length
        sweep.location = (-0.9 + 1.8 * t, 0.05, 0.5); sweep.rotation_euler = (0, math.radians(30), 0)

elif SHOT == 's1':
    # macro: hero roll, rings + print; slow push and slide
    r = roll('beyaz', (0, 0, 0))
    roll('kobalt', (0.42, -0.35, 0)); roll('lacivert', (-0.45, -0.55, 0)); roll('beyaz', (0.1, -0.75, 0))
    light((-1.2, 0.9, 1.4), (0, 0, 0.1), 1.2, 220)
    light((1.3, 0.6, 0.5), (0, 0, 0.1), 1.5, 60, (0.8, 0.88, 1))
    light((0.3, -1.4, 1.1), (0, 0, 0.15), 1.0, 160, (0.85, 0.9, 1))
    co = cam(85, 2.8)
    def anim(t):
        e = ease(t)
        pos = Vector((0.5 - 0.06 * e, 0.6 - 0.08 * e, 0.36 + 0.04 * e)); tgt = Vector((0.0, 0.0, 0.11))
        look(co, pos, tgt); co.data.dof.focus_distance = (pos - Vector((0.08, 0.1, 0.12))).length
elif SHOT == 's2':
    kinds = ['beyaz', 'kobalt', 'beyaz', 'lacivert', 'beyaz', 'kobalt', 'beyaz']
    spots = [(-0.31, -0.25, 0), (0, -0.28, 0), (0.31, -0.24, 0), (-0.16, 0.05, 0), (0.16, 0.06, 0), (0, -0.27, 0.172), (0.52, -0.55, 0.14)]
    for i, (k, s) in enumerate(zip(kinds, spots)):
        rot = (math.radians(90), 0, math.radians(8)) if i == 6 else (0, 0, 0)
        roll(k, s, rot)
    light((-1.6, 1.4, 1.8), (0, 0, 0.2), 1.6, 380)
    light((1.6, 1.0, 0.9), (0, 0, 0.2), 2.0, 110, (0.8, 0.88, 1))
    sweep = light((0, -1.6, 1.6), (0, 0, 0.2), 0.6, 140, (0.9, 0.95, 1))
    co = cam(62, 4.0)
    def anim(t):
        e = ease(t); a = math.radians(-24 + 36 * e); R = 1.55 - 0.12 * e
        pos = Vector((R * math.sin(a), R * math.cos(a), 0.62 - 0.06 * e)); tgt = Vector((0, -0.08, 0.2))
        look(co, pos, tgt); co.data.dof.focus_distance = (pos - Vector((0, 0.05, 0.15))).length
        sweep.location = (-1.6 + 3.2 * t, -1.4, 1.2)
        sweep.rotation_euler = (Vector((0, 0, 0.2)) - Vector(sweep.location)).to_track_quat('-Z', 'Y').to_euler()
elif SHOT == 's3':
    # unwinding: roll lying (axis X), web goes toward camera on the floor, print scrolls
    R0 = 0.14
    r = roll('katik', (-0.085, 0, R0 + 0.002), (0, math.radians(90), 0))
    web_len = 2.2
    bpy.ops.mesh.primitive_plane_add(size=1)
    web = bpy.context.active_object; web.scale = (0.17, web_len, 1); bpy.ops.object.transform_apply(scale=True)
    web.location = (0, R0 * 0 + web_len / 2, 0.0015)
    wm = mat_print(D + FILM_IMG, repeats=1)
    web.data.materials.append(wm)
    # UV: U across (x), V along length -> image's U should run along length: rotate mapping
    mp = wm.node_tree.nodes[wm['map']]
    mp.inputs['Rotation'].default_value = (0, 0, math.radians(90))
    mp.inputs['Scale'].default_value = (1, web_len / (0.17 * FILM_ASP), 1)
    # second roll + context rolls behind
    roll('beyaz', (0.38, -0.32, 0)); roll('lacivert', (-0.42, -0.36, 0))
    light((-1.3, 1.6, 1.5), (0, 0.4, 0), 1.6, 300)
    light((1.4, 1.2, 0.7), (0, 0.3, 0.1), 2.0, 90, (0.8, 0.88, 1))
    light((0, -1.2, 1.4), (0, 0, 0.2), 1.0, 180, (0.85, 0.9, 1))
    co = cam(40, 3.2)
    film = [c for c in r.children if c.name.startswith('film')][0]
    def anim(t):
        e = ease(t)
        pos = Vector((0.32 - 0.1 * e, 1.25 - 0.25 * e, 0.22 + 0.06 * e)); tgt = Vector((0, 0.15, 0.08))
        look(co, pos, tgt); co.data.dof.focus_distance = (pos - Vector((0, 0.25, 0.05))).length
        dist = 0.55 * t                        # meters of web travelled
        mp.inputs['Location'].default_value = (dist / (0.17 * FILM_ASP), 0, 0)
        r.rotation_mode = 'ZYX'; r.rotation_euler = (0, math.radians(90), dist / R0)

if SHOT == 's4':
    # warehouse rack: dark steel frame, MDF shelves, many rolls; slow lateral dolly
    steel = node_mat('celik'); steel[3].inputs['Base Color'].default_value = lin((40, 42, 46) if BRAND == 'coklu' else (22, 30, 62)); steel[3].inputs['Roughness'].default_value = 0.38; steel[3].inputs['Metallic'].default_value = 0.6
    mdf = node_mat('mdf'); mdf[3].inputs['Base Color'].default_value = lin((168, 138, 104)); mdf[3].inputs['Roughness'].default_value = 0.8
    nz = mdf[1].new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 60
    mx = mdf[1].new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['Factor'].default_value = 0.25
    mx.inputs['A'].default_value = lin((168, 138, 104)); mx.inputs['B'].default_value = lin((140, 112, 84))
    mdf[2].new(nz.outputs['Fac'], mx.inputs['Factor']); mdf[2].new(mx.outputs['Result'], mdf[3].inputs['Base Color'])
    def box(loc, size, m):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.active_object; o.scale = size; o.data.materials.append(m[0])
    L, DEP = 3.2, 0.5; levels = [0.0, 0.42, 0.84, 1.26]
    for z in levels:
        box((0, -0.1, z + 0.009), (L, DEP, 0.018), mdf)
        for y in (-0.1 - DEP / 2, -0.1 + DEP / 2): box((0, y, z + 0.025), (L, 0.03, 0.05), steel)
    for x in (-L / 2, -0.53, 0.53, L / 2):
        for y in (-0.1 - DEP / 2, -0.1 + DEP / 2): box((x, y, 0.8), (0.035, 0.035, 1.7), steel)
    rnd = random.Random(11)
    pool = ['duz'] * 3 + ['beyaz'] * 4 + ['lacivert'] * 3 + ['kobalt'] * 2
    for z, yoff in [(z, yo) for z in levels for yo in (-0.13, 0.0)]:
        x = -L / 2 + 0.12 + (0.09 if yoff else 0)
        while x < L / 2 - 0.12:
            ro = rnd.uniform(0.07, 0.14); h = rnd.choice([0.12, 0.15, 0.17, 0.2])
            if x + ro > L / 2 - 0.05: break
            k = rnd.choice(pool); y = -0.04 + yoff + rnd.uniform(-0.03, 0.04)
            if yoff == 0 and rnd.random() < 0.15 and z < 1.2:
                roll(k, (x + ro, y + 0.02, z + 0.05 + ro), (math.radians(90), 0, rnd.uniform(-0.2, 0.2)), ro, h, r_core=0.04)
                x += h + 0.05
            else:
                roll(k, (x + ro, y, z + 0.05), (0, 0, 0), ro, h, r_core=0.04 if ro > 0.09 else 0.03)
                if rnd.random() < 0.35 and z < 1.2: roll(rnd.choice(pool), (x + ro, y, z + 0.05 + h), (0, 0, 0), ro * rnd.uniform(0.85, 1.0), rnd.choice([0.12, 0.15]), r_core=0.03)
                x += 2 * ro + rnd.uniform(0.005, 0.03)
    light((-1.4, 1.6, 2.0), (0, -0.1, 0.7), 2.0, 520)
    light((1.8, 1.2, 1.0), (0, -0.1, 0.6), 2.0, 160, (0.8, 0.88, 1))
    light((0, 1.8, 0.2), (0, -0.1, 0.5), 3.0, 90, (0.85, 0.9, 1))
    co = cam(36, 5.6)
    def anim(t):
        e = ease(t)
        pos = Vector((-0.7 + 1.1 * e, 2.3, 0.82 - 0.06 * e)); tgt = Vector((-0.35 + 1.1 * e, -0.1, 0.8))
        look(co, pos, tgt); co.data.dof.focus_distance = (pos - tgt).length

if SHOT == 's5':
    # packets ride a dark conveyor and drop into an open carton
    belt = node_mat('bant'); belt[3].inputs['Base Color'].default_value = lin((14, 16, 22)); belt[3].inputs['Roughness'].default_value = 0.55
    steel = node_mat('celik2'); steel[3].inputs['Base Color'].default_value = lin((150, 154, 160)); steel[3].inputs['Metallic'].default_value = 1.0; steel[3].inputs['Roughness'].default_value = 0.3
    krt, kn, kl, kb = node_mat('karton'); kb.inputs['Roughness'].default_value = 0.85
    ktc = kn.new('ShaderNodeTexCoord'); kmp = kn.new('ShaderNodeMapping'); kmp.inputs['Scale'].default_value = (2.2, 2.2, 2.2)
    kim = kn.new('ShaderNodeTexImage'); kim.image = bpy.data.images.load(KD + 'karton_tex.png'); kim.projection = 'BOX'; kim.projection_blend = 0.2
    kl.new(ktc.outputs['Object'], kmp.inputs['Vector']); kl.new(kmp.outputs['Vector'], kim.inputs['Vector']); kl.new(kim.outputs['Color'], kb.inputs['Base Color'])
    def cube(loc, size, m, rot=(0, 0, 0)):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.active_object; o.scale = size; bpy.ops.object.transform_apply(scale=True); o.data.materials.append(m); return o
    # conveyor along +X, top at z=0.42, ends at x=0
    BZ = 0.42
    cube((-0.7, 0, BZ - 0.015), (1.4, 0.26, 0.03), belt[0])
    for y in (-0.14, 0.14): cube((-0.7, y, BZ - 0.02), (1.4, 0.02, 0.06), steel[0])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.03, depth=0.26, location=(0.0, 0, BZ - 0.03), rotation=(math.radians(90), 0, 0)); bpy.context.active_object.data.materials.append(belt[0])
    for x in (-1.2, -0.25):
        for y in (-0.14, 0.14): cube((x, y, BZ / 2), (0.03, 0.03, BZ), steel[0])
    # open carton 40x60x20 (scaled up depth for drama: real koli 20x40x60), long side along X
    CX, CY, W_, L_, H_, T = 0.36, 0, 0.60, 0.40, 0.20, 0.006
    cube((CX, CY, T / 2), (W_, L_, T), krt)
    for dx in (-1, 1): cube((CX + dx * W_ / 2, CY, H_ / 2), (T, L_, H_), krt)
    for dy in (-1, 1): cube((CX, CY + dy * L_ / 2, H_ / 2), (W_, T, H_), krt)
    for dy in (-1, 1): cube((CX, CY + dy * (L_ / 2 + 0.07), H_ + 0.025), (W_, 0.15, T), krt, (dy * math.radians(-70), 0, 0))
    for dx in (-1, 1): cube((CX + dx * (W_ / 2 + 0.05), CY, H_ + 0.02), (0.11, L_, T), krt, (0, dx * math.radians(65), 0))
    # packet
    pm = mat_print(D + PAKET_IMG, repeats=1); pm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.42; pm.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = 0.02; pm.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = 0.0
    PW, PL = PKSIZE
    me_p = pillow_mesh(PL, PW); me_p.materials.append(pm)
    def packet(loc, rot):
        o = bpy.data.objects.new('p', me_p); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; return o
    rnd = random.Random(5)
    # pile inside carton
    for i in range(380):
        packet((CX + rnd.uniform(-W_ / 2 + 0.05, W_ / 2 - 0.05), CY + rnd.uniform(-L_ / 2 + 0.04, L_ / 2 - 0.04), 0.10 + i * 0.00018 + rnd.uniform(0, 0.02)),
               (rnd.uniform(-0.35, 0.35), rnd.uniform(-0.35, 0.35), rnd.uniform(0, 6.28)))
    movers = []
    SPEED = 0.55; GAP = 0.19; NM = 14
    for i in range(NM):
        movers.append((packet((0, 0, 0), (0, 0, 0)), i * GAP, rnd.uniform(-0.5, 0.5), rnd.uniform(-1, 1), rnd.uniform(-0.04, 0.04)))
    light((-0.6, -1.4, 1.6), (0.1, 0, 0.3), 1.6, 280)
    light((1.4, -0.6, 1.0), (0.2, 0, 0.3), 1.8, 90, (0.8, 0.88, 1))
    light((0.3, 1.3, 1.4), (0.2, 0, 0.3), 1.2, 120, (0.85, 0.9, 1))
    co = cam(42, 4.0)
    TT = 110 / 25
    def anim(t):
        e = ease(t)
        pos = Vector((-0.25 + 0.12 * e, -0.85 + 0.12 * e, 1.15 - 0.08 * e)); tgt = Vector((0.27 + 0.04 * e, 0, 0.2))
        look(co, pos, tgt); co.data.dof.focus_distance = (pos - Vector((0.15, 0, 0.26))).length
        T = t * TT
        for ob, off, rz, ry, yo in movers:
            x = -1.35 + SPEED * T - off * 1.0 + 0.6
            if x <= 0.0:
                ob.location = (x, yo, BZ + 0.004); ob.rotation_euler = (0, 0, rz * 0.1)
            else:
                tau = x / SPEED; zt = BZ + 0.004 - 4.9 * tau * tau
                zt = max(zt, 0.19 + 0.003 * (off * 10 % 5))
                ob.location = (min(x * 0.9, CX + 0.1), yo, zt); ob.rotation_euler = (rz * min(1, tau * 3), min(1.2, tau * 5) * (0.6 + 0.4 * ry), rz * 0.1)

if SHOT == 's6':
    # hero close-up of finished packets on a dark surface
    pm = mat_print(D + PAKET_IMG, repeats=1); pm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.42; pm.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = 0.0
    PW, PL = PKSIZE
    me_p = pillow_mesh(PL, PW); me_p.materials.append(pm)
    def packet(loc, rot):
        o = bpy.data.objects.new('p', me_p); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; return o
    if BRAND == 'coklu':
        tm, tn, tl, tb = node_mat('mermer'); tb.inputs['Roughness'].default_value = 0.3
        nz = tn.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.0; nz.inputs['Detail'].default_value = 8
        cr = tn.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = lin((206, 200, 192)); cr.color_ramp.elements[1].color = lin((176, 170, 162))
        tl.new(nz.outputs['Fac'], cr.inputs['Fac']); tl.new(cr.outputs['Color'], tb.inputs['Base Color'])
        bpy.ops.mesh.primitive_plane_add(size=3, location=(0, 0, 0.0004)); bpy.context.active_object.data.materials.append(tm)
    rnd = random.Random(8)
    spots = [(0, 0, 0.018, 0.06), (-0.06, 0.09, 0.0065, -0.12), (0.075, -0.085, 0.0065, 0.18), (-0.1, -0.065, 0.0065, -0.3), (0.11, 0.075, 0.0065, 0.32)]
    pcs = ['hilton', 'marriott', 'rixos', 'novikov', 'hyatt']
    for i, (x, y, z, rz) in enumerate(spots):
        o = packet((x, y, z), (rnd.uniform(-0.02, 0.02), rnd.uniform(-0.02, 0.02), rz))
        if BRAND == 'coklu':
            o.data = me_p.copy(); o.data.materials.clear(); o.data.materials.append(CPK[pcs[i]])
    light((-0.5, 0.5, 0.7), (0, 0, 0), 0.8, 45)
    light((0.6, 0.2, 0.3), (0, 0, 0), 1.0, 14, (0.8, 0.88, 1))
    light((0.0, -0.6, 0.6), (0, 0, 0), 0.6, 18, (0.85, 0.9, 1))
    sc.view_settings.exposure = -1.7 if BRAND == 'coklu' else -0.8
    co = cam(70, 5.6)
    def anim(t):
        e = ease(t)
        pos = Vector((0.05 - 0.04 * e, -0.5 + 0.08 * e, 0.46 - 0.06 * e)); tgt = Vector((0.0, 0.0, 0.0))
        look(co, pos, tgt); co.data.dof.focus_distance = (pos - Vector((0, 0, 0.012))).length

def render_frame(f):
    anim((f - 1) / (N - 1))
    sc.frame_set(f)
    sc.render.filepath = D + f'{FR}/{SHOT}/{f:04d}.png'
    bpy.ops.render.render(write_still=True)

os.makedirs(D + f'{FR}/{SHOT}', exist_ok=True)
if FRAME > 0:
    render_frame(FRAME)
else:
    step = int(os.environ.get('STEP', '1'))
    for f in range(1, N + 1, step):
        if not os.path.exists(D + f'{FR}/{SHOT}/{f:04d}.png'):
            render_frame(f)
print('bitti', SHOT)
