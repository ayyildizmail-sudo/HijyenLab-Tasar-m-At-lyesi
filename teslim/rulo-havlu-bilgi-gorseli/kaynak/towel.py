import bpy, bmesh, math, random, sys, os
from mathutils import Vector

D = '/tmp/claude-0/s/063606834060/scratchpad/bilgi/'
THEME = os.environ.get('THEME', 'kum')
SMP = int(os.environ.get('SMP', '64')); RES = float(os.environ.get('RES', '1.0'))
OUT = os.environ.get('OUT', D + f'r/{THEME}.png')

T = {   # background, light warmth, packet print, exposure
    'kobalt': dict(bg=(16, 40, 140), bg2=(6, 18, 78), key=(1.0, 0.97, 0.94), fill=(0.75, 0.82, 1.0), pk='paket_kobalt.png', exp=-2.2, gobo=False, ice=False),
    'kum':    dict(bg=(226, 214, 196), bg2=(205, 190, 168), key=(1.0, 0.95, 0.88), fill=(0.9, 0.93, 1.0), pk='paket_beyaz.png', exp=-2.8, gobo=True, ice=False),
    'buz':    dict(bg=(220, 232, 242), bg2=(190, 208, 226), key=(0.92, 0.96, 1.0), fill=(0.80, 0.88, 1.0), pk='paket_beyaz.png', exp=-2.7, gobo=False, ice=True),
}[THEME]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = SMP; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 8
sc.cycles.use_adaptive_sampling = True
sc.render.resolution_x, sc.render.resolution_y = int(1080 * RES), int(1350 * RES)
sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = T['exp']

def lin(c): return tuple((x / 255) ** 2.2 for x in c) + (1,)
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']

# ---- world
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = lin(T['bg2']); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.15

# ---- seamless sweep (cyclorama) with soft vertical gradient
bm = bmesh.new(); prof = []
R = 0.35
for i in range(13): a = math.pi / 2 * i / 12; prof.append((-(R - R * math.cos(a)) - 0.0, R - R * math.sin(a)))  # (y, z) floor->wall curve
prof = [(1.2, 0.0)] + [(-p[0] * 0 - 0.4 - (R - R * math.cos(math.pi / 2 * i / 12)) + 0, R - R * math.sin(math.pi / 2 * i / 12)) for i, p in enumerate(prof)]
pts = [(1.2, 0.0), (-0.4, 0.0)] + [(-0.4 - R * math.sin(math.pi / 2 * i / 12), R - R * math.cos(math.pi / 2 * i / 12)) for i in range(1, 13)] + [(-0.4 - R, 2.0)]
rows = []
for (y, z) in pts:
    rows.append([bm.verts.new((x, y, z)) for x in (-2.0, 2.0)])
for i in range(len(rows) - 1):
    bm.faces.new([rows[i][0], rows[i][1], rows[i + 1][1], rows[i + 1][0]])
me = bpy.data.meshes.new('sweep'); bm.to_mesh(me); bm.free()
sw = bpy.data.objects.new('sweep', me); bpy.context.collection.objects.link(sw)
for p in me.polygons: p.use_smooth = True
m, n, l, b = mat('bg'); b.inputs['Roughness'].default_value = 0.85
tc = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Object'], sp.inputs['Vector'])
mr = n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.0; mr.inputs['From Max'].default_value = 1.2
l.new(sp.outputs['Z'], mr.inputs['Value'])
cr = n.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = lin(T['bg']); cr.color_ramp.elements[1].color = lin(T['bg2'])
l.new(mr.outputs['Result'], cr.inputs['Fac']); l.new(cr.outputs['Color'], b.inputs['Base Color'])
me.materials.append(m)

# ---- towel material: nonwoven with perforations (alpha) and relief (bump)
def towel_mat():
    m, n, l, b = mat('towel')
    b.inputs['Roughness'].default_value = 0.9
    if 'Sheen Weight' in b.inputs: b.inputs['Sheen Weight'].default_value = 0.4
    if 'Subsurface Weight' in b.inputs: b.inputs['Subsurface Weight'].default_value = 0.08
    b.inputs['Base Color'].default_value = lin((250, 250, 248))
    uv = n.new('ShaderNodeTexCoord')
    ih = n.new('ShaderNodeTexImage'); ih.image = bpy.data.images.load(D + 'r/towel_height.png'); ih.image.colorspace_settings.name = 'Non-Color'
    ia = n.new('ShaderNodeTexImage'); ia.image = bpy.data.images.load(D + 'r/towel_alpha.png'); ia.image.colorspace_settings.name = 'Non-Color'
    ic = n.new('ShaderNodeTexImage'); ic.image = bpy.data.images.load(D + 'r/towel_col.png')
    for t in (ih, ia, ic): l.new(uv.outputs['UV'], t.inputs['Vector'])
    l.new(ic.outputs['Color'], b.inputs['Base Color'])
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.6; bp.inputs['Distance'].default_value = 0.0004
    l.new(ih.outputs['Color'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
    l.new(ia.outputs['Color'], b.inputs['Alpha'])
    if 'Transmission Weight' in b.inputs: b.inputs['Transmission Weight'].default_value = 0.0
    return m
TM = towel_mat()

# ---- hanging towel (cloth sim, two top corners pinned and eased inward for a natural drape)
TW, TH = 0.25, 0.30; ZTOP = 0.50
bpy.ops.mesh.primitive_grid_add(x_subdivisions=64, y_subdivisions=76, size=1, location=(0, 0, 0))
tw = bpy.context.active_object
for v in tw.data.vertices:
    x, y = v.co.x * TW, v.co.y * TH
    # two vertical fold creases from the roll (as on the real towel), slight bow
    cz = 0.002 * math.exp(-((x - 0.042) / 0.004) ** 2) - 0.002 * math.exp(-((x + 0.042) / 0.004) ** 2)
    v.co = Vector((x, cz + 0.001 * math.sin(y * 40), ZTOP - TH / 2 + y))
tw.data.materials.append(TM)
for p in tw.data.polygons: p.use_smooth = True
vg = tw.vertex_groups.new(name='pin')
top = ZTOP
pins_l, pins_r = [], []
for v in tw.data.vertices:
    if v.co.z > top - 0.004:
        if v.co.x < -TW / 2 + 0.022: pins_l.append(v.index)
        elif v.co.x > TW / 2 - 0.022: pins_r.append(v.index)
vg.add(pins_l + pins_r, 1.0, 'REPLACE')
gl = tw.vertex_groups.new(name='L'); gl.add(pins_l, 1.0, 'REPLACE')
gr = tw.vertex_groups.new(name='R'); gr.add(pins_r, 1.0, 'REPLACE')
def hook(group, x):
    e = bpy.data.objects.new('h' + group, None); bpy.context.collection.objects.link(e); e.location = (x, 0, top)
    md = tw.modifiers.new('hook' + group, 'HOOK'); md.object = e; md.vertex_group = group
    bpy.context.view_layer.update(); md.matrix_inverse = e.matrix_world.inverted(); md.center = e.location
    return e
hl = hook('L', -TW / 2); hr = hook('R', TW / 2)
for f, dx, dy in ((1, 0, 0), (25, 0.018, 0.0)):
    sc.frame_set(f)
    hl.location = (-TW / 2 + dx, dy, top + 0.004 * (f > 1)); hl.keyframe_insert('location')
    hr.location = (TW / 2 - dx, -dy, top - 0.006 * (f > 1)); hr.keyframe_insert('location')
cl = tw.modifiers.new('cloth', 'CLOTH'); cs = cl.settings
cs.quality = 8; cs.mass = 0.04; cs.tension_stiffness = 8; cs.compression_stiffness = 8; cs.shear_stiffness = 5; cs.bending_stiffness = 0.08
cs.air_damping = 2.0; cs.vertex_group_mass = 'pin'
cl.point_cache.frame_start = 1; cl.point_cache.frame_end = 70
sub = tw.modifiers.new('sub', 'SUBSURF'); sub.levels = 1; sub.render_levels = 2
sol = tw.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.0004
FR = int(os.environ.get('FR', '70'))
for f in range(1, FR + 1): sc.frame_set(f)

# ---- rolled towel + packet on the floor
def rolled(loc, rz):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=0.017, depth=0.15, location=loc, rotation=(0, math.radians(90), rz))
    o = bpy.context.active_object
    for p in o.data.polygons: p.use_smooth = True
    m2, n2, l2, b2 = mat('rollend'); b2.inputs['Roughness'].default_value = 0.9
    tc2 = n2.new('ShaderNodeTexCoord'); wv = n2.new('ShaderNodeTexWave'); wv.wave_type = 'RINGS'; wv.inputs['Scale'].default_value = 9; wv.inputs['Distortion'].default_value = 2.0
    l2.new(tc2.outputs['Object'], wv.inputs['Vector'])
    r2 = n2.new('ShaderNodeValToRGB'); r2.color_ramp.elements[0].color = lin((206, 206, 202)); r2.color_ramp.elements[1].color = lin((250, 250, 247))
    l2.new(wv.outputs['Fac'], r2.inputs['Fac']); l2.new(r2.outputs['Color'], b2.inputs['Base Color'])
    o.data.materials.append(TM); o.data.materials.append(m2)
    for p in o.data.polygons:
        if abs(p.normal.z) > 0.9: p.material_index = 1
    bv = o.modifiers.new('bv', 'BEVEL'); bv.width = 0.003; bv.segments = 3
    return o
rolled((0.095, 0.05, 0.017), math.radians(-22))

def sachet(PL, PW, H=0.0035):
    me = bpy.data.meshes.new('sachet'); bm = bmesh.new(); uvl = bm.loops.layers.uv.new(); nx, ny = 90, 90
    def hgt(u, v):
        su = max(0.0, 1 - (abs(u) / 0.89) ** 6); sv = max(0.0, 1 - (abs(v) / 0.94) ** 6)
        h = H * (su ** 0.5) * (sv ** 0.5)
        return h * (1 + 0.25 * math.sin(3 * u + 2 * v + 1) * math.sin(2 * v - 1.5 * u))
    for side in (1, -1):
        g = [[None] * (ny + 1) for _ in range(nx + 1)]
        for i in range(nx + 1):
            for j in range(ny + 1):
                u = -1 + 2 * i / nx; v = -1 + 2 * j / ny
                z = 0.002 * (u * u) + side * (hgt(u, v) + 0.00015)
                g[i][j] = (bm.verts.new((u * PL / 2, v * PW / 2, z)), ((u + 1) / 2, (v + 1) / 2))
        for i in range(nx):
            for j in range(ny):
                q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]]
                if side < 0: q = q[::-1]
                f = bm.faces.new([a[0] for a in q]); f.smooth = True
                for lp, a in zip(f.loops, q): lp[uvl].uv = a[1]
    bm.to_mesh(me); bm.free(); return me
pm, pn, pl, pb = mat('pk'); pb.inputs['Roughness'].default_value = 0.18
if 'Coat Weight' in pb.inputs: pb.inputs['Coat Weight'].default_value = 0.4
it = pn.new('ShaderNodeTexImage'); it.image = bpy.data.images.load(D + 'r/' + T['pk']); pl.new(it.outputs['Color'], pb.inputs['Base Color'])
pme = sachet(0.17, 0.16); pme.materials.append(pm)
pk = bpy.data.objects.new('pk', pme); bpy.context.collection.objects.link(pk)
pk.location = (-0.06, 0.02, 0.004); pk.rotation_euler = (0, 0, math.radians(180 + 12))

if T['ice']:
    gm, gn, gl_, gb = mat('ice'); gb.inputs['Roughness'].default_value = 0.05
    if 'Transmission Weight' in gb.inputs: gb.inputs['Transmission Weight'].default_value = 1.0
    gb.inputs['IOR'].default_value = 1.31; gb.inputs['Base Color'].default_value = (0.95, 0.98, 1.0, 1)
    rnd = random.Random(4)
    for (x, y, s) in ((0.15, 0.03, 0.022), (0.175, 0.075, 0.018), (0.125, 0.135, 0.016)):
        bpy.ops.mesh.primitive_cube_add(size=s, location=(x, y, s / 2), rotation=(0, 0, rnd.uniform(0, 1.5)))
        c = bpy.context.active_object; c.data.materials.append(gm)
        bv = c.modifiers.new('bv', 'BEVEL'); bv.width = s * 0.18; bv.segments = 4
        sb = c.modifiers.new('s', 'SUBSURF'); sb.levels = 1; sb.render_levels = 1

# ---- lights
def light(loc, tgt, size, power, color, shape='SQUARE', sy=None):
    ld = bpy.data.lights.new('l', 'AREA'); ld.energy = power; ld.color = color; ld.shape = 'RECTANGLE' if sy else shape; ld.size = size
    if sy: ld.size_y = sy
    o = bpy.data.objects.new('l', ld); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
light((-0.9, 1.0, 1.3), (0, 0, 0.3), 1.0, 160, T['key'])          # key, front-left high
light((1.0, 0.8, 0.6), (0, 0, 0.3), 1.2, 45, T['fill'])           # fill right
light((0.2, -0.6, 1.2), (0, 0, 0.45), 0.6, 40, (1, 1, 1))         # back/top rim through the fabric
if T['gobo']:   # window-blind shadow on the backdrop for a warm daylight feel
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 2.2; sun.color = (1.0, 0.86, 0.68); sun.angle = math.radians(1.5)
    so = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(so); so.rotation_euler = (math.radians(50), 0, math.radians(-150))
    gm2, _, _, gb2 = mat('blind'); gb2.inputs['Base Color'].default_value = (0, 0, 0, 1)
    for i in range(9):
        bpy.ops.mesh.primitive_plane_add(size=1, location=(1.1 + i * 0.0, 1.0 - 0.0, 1.2))
        s = bpy.context.active_object; s.scale = (0.03, 1.4, 1); s.location = (-0.9 + i * 0.07, -0.2, 1.3)
        s.rotation_euler = (0, math.radians(-30), math.radians(30)); s.visible_camera = False; s.data.materials.append(gm2)

# ---- camera
cd = bpy.data.cameras.new('c'); cd.lens = 60; cd.dof.use_dof = True; cd.dof.aperture_fstop = 5.6
co = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(co); sc.camera = co
co.location = (0.0, 1.40, 0.43); tgt = Vector((0, 0.0, 0.245))
co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler()
cd.dof.focus_distance = (Vector((0, 0, 0.36)) - co.location).length
cd.shift_y = float(os.environ.get('SHIFTY', '0.0'))
if os.environ.get('MACRO'):
    cd.lens = 100; cd.dof.aperture_fstop = 8
    co.location = (0.03, 0.16, 0.40); tgt = Vector((0.01, 0.0, 0.37))
    co.rotation_euler = (tgt - co.location).to_track_quat('-Z', 'Y').to_euler(); cd.dof.focus_distance = (tgt - co.location).length
    sc.render.resolution_x = sc.render.resolution_y = int(800 * RES)

if os.environ.get('BBOX'):
    from bpy_extras.object_utils import world_to_camera_view
    import json
    dg = bpy.context.evaluated_depsgraph_get(); ev = tw.evaluated_get(dg); mw = ev.matrix_world
    pts = [world_to_camera_view(sc, co, mw @ v.co) for v in ev.data.vertices]
    W_, H_ = sc.render.resolution_x, sc.render.resolution_y
    xs = [p.x * W_ for p in pts]; ys = [(1 - p.y) * H_ for p in pts]
    tl = world_to_camera_view(sc, co, hl.matrix_world.translation); trr = world_to_camera_view(sc, co, hr.matrix_world.translation)
    json.dump(dict(x0=min(xs), x1=max(xs), y0=min(ys), y1=max(ys), pinL=(tl.x * W_, (1 - tl.y) * H_), pinR=(trr.x * W_, (1 - trr.y) * H_),
                   macro=[(p.x * W_, (1 - p.y) * H_) for p in [world_to_camera_view(sc, co, Vector((0.01, 0.0, 0.37)))]][0]), open(OUT, 'w'))
    raise SystemExit
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print('bitti', OUT)
