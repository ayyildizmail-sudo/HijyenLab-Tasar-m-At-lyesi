import bpy,math,sys
out,px,sm=sys.argv[1],int(sys.argv[2]),int(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True)
PHI=math.radians(68);sc=bpy.context.scene;C=bpy.context
def mat(n,col,rough,metal,bump=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if bump:
        t=m.node_tree.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=60;t.inputs['Detail'].default_value=8
        r=m.node_tree.nodes.new('ShaderNodeMapRange');r.inputs['To Min'].default_value=rough-.03;r.inputs['To Max'].default_value=rough+.05
        m.node_tree.links.new(t.outputs[0],r.inputs[0]);m.node_tree.links.new(r.outputs[0],b.inputs['Roughness'])
        u=m.node_tree.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.02
        m.node_tree.links.new(t.outputs[0],u.inputs['Height']);m.node_tree.links.new(u.outputs[0],b.inputs['Normal'])
    return m
brass=mat('b',(.93,.60,.17),.24,1,.12);steel=mat('s',(.90,.66,.28),.2,1,.08);dark=mat('d',(.035,.02,.01),.6,0)
def link(o): sc.collection.objects.link(o);return o
def plate(name,outer,holes,ex,bev,m,loc=(0,0,0)):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=ex;cu.bevel_depth=bev;cu.bevel_resolution=5
    for pts in [outer]+holes:
        sp=cu.splines.new('POLY');sp.points.add(len(pts)-1);sp.use_cyclic_u=True
        for p,q in zip(sp.points,pts): p.co=(*q,0,1)
    o=link(bpy.data.objects.new(name,cu));o.location=loc;cu.materials.append(m);return o
circ=lambda x,y,r,n=72,a0=0,a1=360:[(x+r*math.cos(math.radians(a0+(a1-a0)*i/n)),y+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n)]
# damla bicimli plaka: dis tegetli iki cember
def drop(r1,y1,r2,y2):
    d=y2-y1;a=math.degrees(math.asin((r1-r2)/d))
    big=[(r1*math.cos(math.radians(t)),y1+r1*math.sin(math.radians(t))) for t in [180-a+(180+2*a)*i/90 for i in range(91)]]
    sm_=[(r2*math.cos(math.radians(t)),y2+r2*math.sin(math.radians(t))) for t in [a+(180-2*a)*i/40 for i in range(41)]]
    return big+sm_
p=plate('plaka',drop(1.5,0,.42,2.35),[circ(0,2.35,.2)],.07,.05,brass)
rim=bpy.data.curves.new('rim','CURVE');rim.dimensions='3D';rim.bevel_depth=.028;rim.bevel_resolution=4
pts=circ(0,0,1.27,120);sp=rim.splines.new('POLY');sp.points.add(119);sp.use_cyclic_u=True
for a,b in zip(sp.points,pts): a.co=(*b,.12,1)
ro=link(bpy.data.objects.new('rim',rim));rim.materials.append(brass)
f=bpy.data.fonts.load(sys.argv[4])
def text(ex,z,m):
    t=bpy.data.curves.new('t','FONT');t.body='2027';t.font=f;t.size=1.22;t.extrude=ex;t.align_x='CENTER';t.align_y='CENTER'
    o=link(bpy.data.objects.new('t',t));o.location=(0,0,z);o.rotation_euler=(0,0,PHI);t.materials.append(m);return o
C.view_layer.update();dg=C.evaluated_depsgraph_get()
me=bpy.data.meshes.new_from_object(p.evaluated_get(dg));pm=link(bpy.data.objects.new('pm',me));bpy.data.objects.remove(p)
cut=text(.07,.12,brass);C.view_layer.update();dg=C.evaluated_depsgraph_get()
cm=link(bpy.data.objects.new('cm',bpy.data.meshes.new_from_object(cut.evaluated_get(dg))));cm.location=cut.location;cm.rotation_euler=cut.rotation_euler;bpy.data.objects.remove(cut)
md=pm.modifiers.new('b','BOOLEAN');md.object=cm;md.operation='DIFFERENCE';md.solver='EXACT';cm.hide_render=True
text(.004,.062,dark)
# halka
bpy.ops.mesh.primitive_torus_add(major_radius=.55,minor_radius=.045,major_segments=96,location=(0,2.82,.08),rotation=(0,math.radians(17),0))
h=C.object;h.data.materials.append(steel);bpy.ops.object.shade_smooth()
# anahtar
e=bpy.data.objects.new('ank',None);link(e)
K=[plate('bas',circ(0,0,.62),[circ(0,0,.36)],.05,.06,steel)]
bpy.ops.mesh.primitive_cylinder_add(radius=.13,depth=3.1,vertices=48,location=(0,-2.1,0),rotation=(math.radians(90),0,0));c=C.object;c.data.materials.append(steel);bpy.ops.object.shade_smooth();K.append(c)
for y,r in((-.72,.2),(-.9,.165),(-2.5,.17)):
    bpy.ops.mesh.primitive_torus_add(major_radius=.12,minor_radius=r-.1,location=(0,y,0),rotation=(math.radians(90),0,0));c=C.object;c.data.materials.append(steel);bpy.ops.object.shade_smooth();K.append(c)
K.append(plate('dis',[(.05,-2.75),(.72,-2.75),(.72,-2.97),(.5,-2.97),(.5,-3.1),(.72,-3.1),(.72,-3.5),(.42,-3.5),(.42,-3.34),(.28,-3.34),(.28,-3.5),(.05,-3.5)],[],.045,.018,steel))
for o in K:o.parent=e
e.location=(.16,3.68,.1);e.rotation_euler=(0,0,math.radians(146))
# isik
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
def area(loc,size,en,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.size=size;l.energy=en;l.color=col;o=link(bpy.data.objects.new('l',l));o.location=loc
    from mathutils import Vector
    o.rotation_euler=(Vector((.8,1.5,0))-o.location).to_track_quat('-Z','Y').to_euler()
area((-6,8,7),4,900,(1,.97,.92));area((6,3,9),5,350);area((-1,-7,6),3,260,(.9,.95,1));area((-4,1,11),1.5,160);area((-5,-3,5),1.2,260,(1,.95,.85))
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=9.4;co=link(bpy.data.objects.new('c',cam));co.location=(.85,2.6,15);co.rotation_euler=(0,0,PHI);sc.camera=co
sc.render.engine='CYCLES';sc.cycles.samples=sm;sc.cycles.use_denoising=True;sc.render.film_transparent=True
sc.render.resolution_x=sc.render.resolution_y=px;sc.view_settings.view_transform='Standard';sc.view_settings.look='AgX - Medium High Contrast' if 0 else 'None'
sc.render.image_settings.color_mode='RGBA';sc.render.filepath=out
bpy.ops.render.render(write_still=True)
