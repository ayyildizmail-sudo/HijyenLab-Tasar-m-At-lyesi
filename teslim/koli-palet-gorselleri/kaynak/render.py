import bpy, bmesh, math, random, sys, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

SCENE = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'tek'
SAMPLES = int(sys.argv[sys.argv.index('--') + 2]) if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 2 else 96
import os
BANT = os.environ.get('BANT') == '1'
OUT = '/tmp/claude-0/s/063606834060/scratchpad/koli/out/'
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1600, 2000
sc.render.film_transparent = False
sc.view_settings.view_transform = 'Khronos PBR Neutral'
sc.view_settings.look = 'None'
sc.view_settings.exposure = -1.55

def lin(c):
    return tuple(((x / 255) ** 2.2) for x in c) + (1,)

# ---------- materials ----------
def img_mat(name, path, scale, rough=0.8, bump=0.15, var=0.05):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; n = nt.nodes; l = nt.links
    bsdf = n['Principled BSDF']; bsdf.inputs['Roughness'].default_value = rough
    tc = n.new('ShaderNodeTexCoord')
    mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale
    oi = n.new('ShaderNodeObjectInfo')
    # random offset per box so tiles differ
    vm = n.new('ShaderNodeVectorMath'); vm.operation = 'ADD'
    l.new(tc.outputs['Object'], vm.inputs[0]); l.new(oi.outputs['Random'], vm.inputs[1])
    l.new(vm.outputs['Vector'], mp.inputs['Vector'])
    it = n.new('ShaderNodeTexImage'); it.image = bpy.data.images.load(path); it.projection = 'BOX'; it.projection_blend = 0.15
    l.new(mp.outputs['Vector'], it.inputs['Vector'])
    hsv = n.new('ShaderNodeHueSaturation'); hsv.inputs['Saturation'].default_value = 0.9
    mr = n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 1 - var; mr.inputs['To Max'].default_value = 1 + var
    l.new(oi.outputs['Random'], mr.inputs['Value']); l.new(mr.outputs['Result'], hsv.inputs['Value'])
    l.new(it.outputs['Color'], hsv.inputs['Color']); l.new(hsv.outputs['Color'], bsdf.inputs['Base Color'])
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.0004
    l.new(it.outputs['Color'], bp.inputs['Height']); l.new(bp.outputs['Normal'], bsdf.inputs['Normal'])
    return m

TEX = '/tmp/claude-0/s/063606834060/scratchpad/koli/'
def mat_tape():
    m = bpy.data.materials.new('bant'); m.use_nodes = True
    nt = m.node_tree; n = nt.nodes; l = nt.links
    b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = (0.42, 0.30, 0.16, 1)
    b.inputs['Roughness'].default_value = 0.1
    b.inputs['Alpha'].default_value = 0.32
    b.inputs['IOR'].default_value = 1.5
    tc = n.new('ShaderNodeTexCoord')
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 60; nz.inputs['Detail'].default_value = 6
    st = n.new('ShaderNodeMapping'); st.inputs['Scale'].default_value = (1, 6, 1)
    l.new(tc.outputs['Object'], st.inputs['Vector']); l.new(st.outputs['Vector'], nz.inputs['Vector'])
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.35; bp.inputs['Distance'].default_value = 0.0008
    l.new(nz.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m

def mat_cardboard():
    return img_mat('karton', TEX + 'karton_tex.png', (1 / 0.3, 1 / 0.3, 1 / 0.3), 0.82, 0.25, 0.04)
def mat_edge():
    asp = 640 / 36
    return img_mat('kenar', TEX + 'kenar_tex.png', (1 / (0.007 * asp), 1 / (0.007 * asp), 1 / 0.007), 0.9, 0.6, 0.03)

def mat_dark():
    m = bpy.data.materials.new('ic'); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin((60, 42, 26)); b.inputs['Roughness'].default_value = 0.9
    return m

def mat_wood():
    m = bpy.data.materials.new('ahsap'); m.use_nodes = True
    nt = m.node_tree; n = nt.nodes; l = nt.links
    bsdf = n['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.85
    tc = n.new('ShaderNodeTexCoord')
    mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, 1)
    l.new(tc.outputs['Object'], mp.inputs['Vector'])
    wave = n.new('ShaderNodeTexWave'); wave.inputs['Scale'].default_value = 6; wave.inputs['Distortion'].default_value = 7
    wave.inputs['Detail'].default_value = 4; wave.bands_direction = 'X'
    l.new(mp.outputs['Vector'], wave.inputs['Vector'])
    noise = n.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 25
    l.new(tc.outputs['Object'], noise.inputs['Vector'])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'FLOAT'; mix.inputs['Factor'].default_value = 0.35
    l.new(wave.outputs['Fac'], mix.inputs['A']); l.new(noise.outputs['Fac'], mix.inputs['B'])
    ramp = n.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = lin((168, 136, 96))
    ramp.color_ramp.elements[1].color = lin((204, 174, 130))
    l.new(mix.outputs['Result'], ramp.inputs['Fac'])
    oi = n.new('ShaderNodeObjectInfo')
    hsv = n.new('ShaderNodeHueSaturation')
    mr = n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 0.9; mr.inputs['To Max'].default_value = 1.06
    l.new(oi.outputs['Random'], mr.inputs['Value']); l.new(mr.outputs['Result'], hsv.inputs['Value'])
    l.new(ramp.outputs['Color'], hsv.inputs['Color']); l.new(hsv.outputs['Color'], bsdf.inputs['Base Color'])
    return m

def mat_backdrop():
    m = bpy.data.materials.new('fon'); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin((236, 234, 230)); b.inputs['Roughness'].default_value = 0.95
    return m

KARTON, IC, AHSAP, FON, KENAR = mat_cardboard(), mat_dark(), mat_wood(), mat_backdrop(), mat_edge()
BANTM = mat_tape()

def cube(name, size, loc, mat, bevel=0.0, rot_z=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(scale=True)
    o.rotation_euler[2] = rot_z
    if bevel:
        bm = o.modifiers.new('bv', 'BEVEL'); bm.width = bevel; bm.segments = 3; bm.limit_method = 'ANGLE'
    o.data.materials.append(mat)
    bpy.ops.object.shade_smooth() if bevel else None
    if mat is KARTON and size[2] > 0.05:
        ss = o.modifiers.new('ss', 'SUBSURF'); ss.subdivision_type = 'SIMPLE'; ss.levels = ss.render_levels = 4
        tex = bpy.data.textures.new('dn', 'CLOUDS'); tex.noise_scale = 0.25
        d = o.modifiers.new('dp', 'DISPLACE'); d.texture = tex; d.strength = 0.0025; d.texture_coords = 'GLOBAL'
    return o

def box(cx, cy, z0, L=0.6, W=0.4, H=0.2, rot=0.0, jitter=True):
    """RSC kraft box, flaps meet along the long axis. L along local Y."""
    if jitter:
        cx += random.uniform(-0.003, 0.003); cy += random.uniform(-0.003, 0.003)
        rot += math.radians(random.uniform(-0.35, 0.35))
    parent = bpy.data.objects.new('koli', None); bpy.context.collection.objects.link(parent)
    parent.location = (cx, cy, z0); parent.rotation_euler[2] = rot
    t = 0.007  # flap thickness (double wall)
    body = cube('govde', (W, L, H - t), (0, 0, (H - t) / 2), KARTON, bevel=0.004)
    inner = cube('ic', (0.03, L - 0.012, 0.003), (0, 0, H - t - 0.0002), IC)
    gap = 0.004
    fw = (W - gap) / 2
    f1 = cube('kapak1', (fw - 0.002, L - 0.004, t), (-(gap + fw) / 2, 0, H - t / 2), KARTON, bevel=0.0018); f1.rotation_euler[1] = math.radians(0.3)
    f2 = cube('kapak2', (fw - 0.002, L - 0.004, t), ((gap + fw) / 2, 0, H - t / 2), KARTON, bevel=0.0018); f2.rotation_euler[1] = math.radians(-0.3)
    for f in (f1, f2):
        f.data.materials.append(KENAR)
        for poly in f.data.polygons:
            if abs(poly.normal.z) < 0.5:
                poly.material_index = 1
    parts = [body, inner, f1, f2]
    if BANT:
        tw = 0.048; tt = 0.0004; drop = 0.075
        parts.append(cube('bant_ust', (tw, L + 0.002, tt), (random.uniform(-0.002, 0.002), 0, H + tt / 2 + 0.0003), BANTM))
        for sgn in (-1, 1):
            parts.append(cube('bant_uc', (tw, tt, drop), (0, sgn * (L / 2 + 0.0006 + tt / 2), H - drop / 2), BANTM))
    for o in parts:
        o.parent = parent
    return parent

def pallet(cx=0, cy=0):
    """EUR pallet 1.2 (Y) x 0.8 (X) x 0.144"""
    objs = []
    # bottom boards along Y
    for x, w in ((-0.4 + 0.05, 0.10), (0, 0.145), (0.4 - 0.05, 0.10)):
        objs.append(cube('alt', (w, 1.2, 0.022), (cx + x, cy, 0.011), AHSAP, bevel=0.002))
    # blocks
    for x, w in ((-0.4 + 0.05, 0.10), (0, 0.145), (0.4 - 0.05, 0.10)):
        for y, d in ((-0.6 + 0.0725, 0.145), (0, 0.145), (0.6 - 0.0725, 0.145)):
            objs.append(cube('takoz', (w, d, 0.084), (cx + x, cy + y, 0.022 + 0.042), AHSAP, bevel=0.003))
    # stringer boards along X
    for y in (-0.6 + 0.0725, 0, 0.6 - 0.0725):
        objs.append(cube('kiris', (0.8, 0.145, 0.022), (cx, cy + y, 0.106 + 0.011), AHSAP, bevel=0.002))
    # top deck boards along Y
    for x, w in ((-0.4 + 0.0725, 0.145), (-0.4 + 0.0725 + 0.1725, 0.10), (0, 0.145), (0.4 - 0.0725 - 0.1725, 0.10), (0.4 - 0.0725, 0.145)):
        objs.append(cube('ust', (w, 1.2, 0.022), (cx + x, cy, 0.128 + 0.011), AHSAP, bevel=0.002))
    return 0.15

def stack(layers, extra_top=1, cx=0, cy=0):
    z = pallet(cx, cy)
    boxes = []
    for k in range(layers):
        for x in (-0.2, 0.2):
            for y in (-0.3, 0.3):
                boxes.append(box(cx + x, cy + y, z + k * 0.2))
    top = z + layers * 0.2
    for i in range(extra_top):
        boxes.append(box(cx, cy + 0.3, top, rot=math.radians(90)))
    return top + (0.2 if extra_top else 0)

def backdrop():
    bpy.ops.mesh.primitive_plane_add(size=1)
    o = bpy.context.active_object
    me = o.data
    bm = bmesh.new()
    # seamless cyclorama: floor + curve + wall
    prof = []
    R = 1.2
    for i in range(0, 13):
        a = math.radians(90 * i / 12)
        prof.append((-R * math.sin(a) * 0 + (-3 - R * math.sin(a)), R - R * math.cos(a)))
    # floor from y=+6 to y=-3, curve up to wall at y=-3-R, wall up to z=6
    pts = [(6, 0)] + [(-3 - R * math.sin(math.radians(90 * i / 12)), R - R * math.cos(math.radians(90 * i / 12))) for i in range(13)] + [(-3 - R, 8)]
    verts = []
    for y, z in pts:
        verts.append((bm.verts.new((-8, y, z)), bm.verts.new((8, y, z))))
    for i in range(len(verts) - 1):
        a, b = verts[i]; c, d = verts[i + 1]
        bm.faces.new((a, b, d, c))
    bm.to_mesh(me); bm.free()
    o.data.materials.append(FON)
    bpy.ops.object.shade_smooth()

def light(name, loc, size, power, rot, color=(1, 1, 1)):
    ld = bpy.data.lights.new(name, 'AREA'); ld.size = size; ld.energy = power; ld.color = color
    lo = bpy.data.objects.new(name, ld); bpy.context.collection.objects.link(lo)
    lo.location = loc
    d = Vector((0, 0, 0.6)) - Vector(loc)
    lo.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    return lo

def camera(loc, target, lens):
    cd = bpy.data.cameras.new('cam'); cd.lens = lens
    co = bpy.data.objects.new('cam', cd); bpy.context.collection.objects.link(co)
    co.location = loc
    co.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = co
    return co

backdrop()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.12
w.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1)

anno = {}
if SCENE == 'tek':
    sc.render.resolution_x, sc.render.resolution_y = 2000, 1600
    b = box(0, 0, 0, rot=math.radians(90), jitter=False)
    light('key', (-2.4, 1.2, 2.2), 1.6, 950, None)
    light('fill', (2.6, 1.2, 1.2), 3.0, 90, None)
    light('top', (0.4, -1.2, 3.0), 2.5, 260, None)
    cam = camera((1.55, 1.75, 1.05), (0, 0, 0.07), 70)
    # dimension anchor points (box rotated: L=0.6 along X, W=0.4 along Y)
    P = {'a': (-0.3, 0.2, 0), 'b': (0.3, 0.2, 0), 'c': (0.3, -0.2, 0), 'd': (0.3, 0.2, 0.2), 'e': (-0.3, 0.2, 0.2), 'f': (0.3, -0.2, 0.2)}
else:
    layers = {'p13': 3, 'p25': 6, 'p36': 9}[SCENE]
    extra = 0 if SCENE == 'p36' else 1
    h = stack(layers, extra)
    light('key', (-3.4, 2.2, h + 2.0), 2.5, (3200 + 380 * layers) * 0.5, None)
    light('fill', (3.6, 1.8, h * 0.6 + 0.8), 4.0, (250 + 40 * layers) * 0.5, None)
    light('top', (0, -1.0, h + 3.0), 3.5, (700 + 60 * layers) * 0.5, None)
    dist = 2.1 + h * (1.05 if layers < 9 else 1.32)
    cam = camera((dist * 0.45, dist * 0.89, h * 0.62 + 0.9), (0, 0, h * 0.44), 50)
    P = {'base': (0.4, 0.6, 0.0), 'topc': (0.4, 0.6, h)}

bpy.context.view_layer.update()
for k, v in P.items():
    p = world_to_camera_view(sc, cam, Vector(v))
    anno[k] = (p.x * sc.render.resolution_x, (1 - p.y) * sc.render.resolution_y)
json.dump(anno, open(OUT + SCENE + '.json', 'w'))
sc.render.filepath = OUT + SCENE + ('_bant' if BANT else '') + '.png'
bpy.ops.render.render(write_still=True)
print('done', SCENE)
