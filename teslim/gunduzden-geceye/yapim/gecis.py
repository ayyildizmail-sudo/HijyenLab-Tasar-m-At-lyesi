import os,bpy,math,sys,random,numpy as np
from mathutils import Vector,Matrix
cik,sx,sy,sp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); IS=sys.argv[5]
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; D=bpy.data
exec(open('pk.py').read())
paket('divan',17,1.45,-5,-.6,-10.2,0); paket('rulo',13,2.5,14,.4,2.6,.75)
for o in D.objects:
    if o.data and o.data.materials and 'rulo' in ''.join(n.image.name for n in o.data.materials[0].node_tree.nodes if n.type=='TEX_IMAGE'):
        b=o.data.materials[0].node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.95; b.inputs['Sheen Weight'].default_value=.25; o.name='rulo'
        for n in o.data.materials[0].node_tree.nodes:
            if n.type=='BUMP': n.inputs['Distance'].default_value=.05
def al(m,ist):
    once=set(D.objects); bpy.ops.import_scene.gltf(filepath=f'm/{m}/{m}.gltf'); yeni=[o for o in D.objects if o not in once]; r={}
    for o in yeni:
        if o.type=='MESH' and o.name in ist:
            me=o.data; me.transform(Matrix.Scale(100,4)@o.matrix_world); P=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',P); P=P.reshape(-1,3); mn,mx=P.min(0),P.max(0)
            if ist[o.name]: c=ist[o.name]
            else: c=((mn[0]+mx[0])/2,(mn[1]+mx[1])/2)
            me.transform(Matrix.Translation((-c[0],-c[1],-mn[2]))); o.parent=None; o.matrix_world=Matrix.Identity(4); r[o.name]=o
    for o in yeni:
        if o.name not in r: D.objects.remove(o)
    return r
q=al('tea_set_01',{'tea_set_01_cup_small_01':(15.35,-4.8),'tea_set_01_plate_large_circular_03':None,'tea_set_01_saucer_circular_04':None}); c=q['tea_set_01_cup_small_01']; s_=q['tea_set_01_saucer_circular_04']; t_=q['tea_set_01_plate_large_circular_03']
t_.location=(.4,2.6,0); s_.location=(-9.2,13.2,0); s_.scale=(.86,)*3; c.location=(-9.2,13.2,.75); c.scale=(.86,)*3; c.rotation_euler=(0,0,math.radians(150))
for o_ in (t_,s_,c):
    bm_=__import__('bmesh').new(); bm_.from_mesh(o_.data); __import__('bmesh').ops.remove_doubles(bm_,verts=bm_.verts,dist=.002); bm_.to_mesh(o_.data); bm_.free(); o_.data.polygons.foreach_set('use_smooth',[True]*len(o_.data.polygons)); y_=o_.modifiers.new('s','SUBSURF'); y_.levels=2; y_.render_levels=2
# cay
bpy.ops.mesh.primitive_circle_add(vertices=64,radius=3.75,fill_type='NGON',location=(-9.2,13.2,5.35)); cay=bpy.context.object; m=D.materials.new('cay'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=lin('#4a2a08'); b.inputs['Roughness'].default_value=.04; cay.data.materials.append(m)
q=al('brass_candleholders',{'brass_candleholder_01':None}); sam=q['brass_candleholder_01']; sam.location=(9.6,11.6,0); sam.scale=(.62,)*3
ALEV=[m for m in sam.data.materials if 'flame' in m.name][0]; P=[v.co for v in sam.data.vertices]; Fz=[]; ix=list(sam.data.materials).index(ALEV)
for p in sam.data.polygons:
    if p.material_index==ix: Fz+= [sam.data.vertices[i].co.copy() for i in p.vertices]
fc=sum(Fz,Vector())/len(Fz); alp=sam.location+fc*.62; 
import bmesh
bm=bmesh.new(); bm.from_mesh(sam.data); bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index==ix],context='FACES'); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS'); tepe=max(v.co.z for v in bm.verts); bm.to_mesh(sam.data); bm.free()
tz=sam.location.z+tepe*.62; print('mum tepe',tz)
def donel(ad,pr):
    v=[];f=[];n=28
    for z_,r_ in pr:
        for i in range(n): a=2*math.pi*i/n; v.append((r_*math.cos(a),r_*math.sin(a),z_))
    for j in range(len(pr)-1):
        for i in range(n): f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    me=D.meshes.new(ad); me.from_pydata(v,[],f); me.polygons.foreach_set('use_smooth',[True]*len(f)); o=D.objects.new(ad,me); S.collection.objects.link(o); return o
fit=donel('fitil',[(0,.07),(.55,.06),(.6,.001)]); fit.location=(sam.location.x,sam.location.y,tz-.12); fm=D.materials.new('fit'); fm.use_nodes=True; fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.02,.015,.01,1); fit.data.materials.append(fm)
al2=donel('alev',[(z_*2.5,.36*(math.sin(math.pi*z_**.62)**.9 if 0<z_<1 else 0)+.001) for z_ in [k/24 for k in range(25)]]); al2.location=(sam.location.x,sam.location.y,tz-.22); al2.visible_shadow=False; al2.visible_diffuse=False
am=D.materials.new('alev'); am.use_nodes=True; an_=am.node_tree; an_.nodes.clear(); ou=an_.nodes.new('ShaderNodeOutputMaterial'); em=an_.nodes.new('ShaderNodeEmission'); tr=an_.nodes.new('ShaderNodeBsdfTransparent'); mx=an_.nodes.new('ShaderNodeMixShader'); lw=an_.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.35; cr=an_.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(1,.80,.42,1); cr.color_ramp.elements[1].color=(1,.30,.04,1); cr.color_ramp.elements[1].position=.8; em.inputs[1].default_value=14
an_.links.new(lw.outputs[1],cr.inputs[0]); an_.links.new(cr.outputs[0],em.inputs[0]); an_.links.new(lw.outputs[1],mx.inputs[0]); an_.links.new(em.outputs[0],mx.inputs[1]); an_.links.new(tr.outputs[0],mx.inputs[2]); an_.links.new(mx.outputs[0],ou.inputs[0]); al2.data.materials.append(am); alp=Vector((sam.location.x,sam.location.y,tz+1.2))
# keten ortu
g=D.meshes.new('z'); g.from_pydata([(-150,-150,0),(150,-150,0),(150,150,0),(-150,150,0)],[],[(0,1,2,3)]); u=g.uv_layers.new()
for i,k in enumerate([(0,0),(1,0),(1,1),(0,1)]): u.data[i].uv=k
z=D.materials.new('keten'); z.use_nodes=True; T=z.node_tree; N=T.nodes; B=N['Principled BSDF']; uv=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(8,8,8); T.links.new(uv.outputs['UV'],mp.inputs[0])
def im(f,cs):
    n=N.new('ShaderNodeTexImage'); n.image=D.images.load(os.getcwd()+'/m/'+f); n.image.colorspace_settings.name=cs; T.links.new(mp.outputs[0],n.inputs[0]); return n
d=im('linen_Diffuse.jpg','sRGB'); bw=N.new('ShaderNodeRGBToBW'); T.links.new(d.outputs[0],bw.inputs[0]); mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.05; mr.inputs[2].default_value=.55; mr.inputs[3].default_value=.55; mr.inputs[4].default_value=1.35; T.links.new(bw.outputs[0],mr.inputs[0]); mu=N.new('ShaderNodeVectorMath'); mu.operation='SCALE'; mu.inputs[0].default_value=lin(os.environ.get('ORTU','#7f8a74'))[:3]; T.links.new(mr.outputs[0],mu.inputs['Scale']); T.links.new(mu.outputs[0],B.inputs['Base Color'])
T.links.new(im('linen_Rough.jpg','Non-Color').outputs[0],B.inputs['Roughness']); nm=N.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=.8; T.links.new(im('linen_nor_gl.jpg','Non-Color').outputs[0],nm.inputs[1]); T.links.new(nm.outputs[0],B.inputs['Normal']); B.inputs['Specular IOR Level'].default_value=.2; g.materials.append(z); S.collection.objects.link(D.objects.new('z',g))
# pencere ve dal golgesi: gunese bagli
kara=D.materials.new('k'); kara.use_nodes=True; kara.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.02,.02,.02,1)
def mesh(n,v,f):
    me=D.meshes.new(n); me.from_pydata(v,[],f); me.materials.append(kara); o=D.objects.new(n,me); S.collection.objects.link(o); o.visible_camera=False; o.visible_glossy=False; o.visible_diffuse=False; o.visible_transmission=False; return o
v=[];f=[]
def dik(x0,y0,x1,y1): i=len(v); v.extend([(x0,y0,0),(x1,y0,0),(x1,y1,0),(x0,y1,0)]); f.append((i,i+1,i+2,i+3))
for x in(-46,-23,0,23,46): dik(x-1.,-80,x+1.,80)
for y in(-62,-31,0,31,62): dik(-60,y-1.,60,y+1.)
for a in((-200,-200,-46,200),(46,-200,200,200),(-46,62,46,200),(-46,-200,46,-62)): dik(*a)
pen=mesh('pen',v,f); v=[];f=[]; random.seed(5)
def yap_(p,a,L,w):
    i=len(v); K=9; e=Vector((math.cos(a),math.sin(a))); n=Vector((-e.y,e.x)); pts=[(k/K,math.sin(math.pi*(k/K)**.85)) for k in range(K+1)]
    for t,s in pts: q=p+e*L*t+n*w*s; v.append((q.x,q.y,0))
    for t,s in reversed(pts[1:-1]): q=p+e*L*t-n*w*s; v.append((q.x,q.y,0))
    f.append(tuple(range(i,len(v))))
def dal(p,a,n,L):
    p=Vector(p)
    for k in range(n):
        a+=random.uniform(-.07,.045); q=p+Vector((math.cos(a),math.sin(a)))*2.6; e=(q-p).normalized(); m_=Vector((-e.y,e.x))*.16; i=len(v); v.extend([(*(p+m_),0),(*(q+m_),0),(*(q-m_),0),(*(p-m_),0)]); f.append((i,i+1,i+2,i+3)); s=L*(1-.45*k/n)
        for y in(1,-1): yap_(q,a+y*random.uniform(.55,.95),s*random.uniform(.8,1.1),s*.13)
        p=q
dal((-42,30),-.45,15,7.5); dal((-44,8),-.15,12,7); dal((44,38),math.pi+.35,13,7.5); dal((40,-34),math.pi-.5,12,7); dl=mesh('dal',v,f)
def isik(tip,n,**k):
    l=D.lights.new(n,tip); [setattr(l,a,b) for a,b in k.items()]; o=D.objects.new(n,l); S.collection.objects.link(o); return o
gun=isik('SUN','gun'); mum=isik('POINT','mum',shadow_soft_size=.8); mum.location=alp+Vector((0,0,.6)); dol=isik('AREA','dol',size=60); dol.location=(-10,40,60); dol.rotation_euler=(-dol.location).to_track_quat('-Z','Y').to_euler(); ust=isik('AREA','ust',size=22); ust.location=(-14,-6,52); ust.rotation_euler=(Vector((0,-4,0))-ust.location).to_track_quat('-Z','Y').to_euler()
w=D.worlds.new('w'); S.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
ca=D.cameras.new('k'); ca.lens=70; ca.sensor_fit='VERTICAL'; ca.sensor_height=36; o=D.objects.new('k',ca); he=Vector((0,7.4,0)); o.location=he+Vector((0,-34,77))*1.17; o.rotation_euler=(he-o.location).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o); S.camera=o; ca.dof.use_dof=True; ca.dof.focus_distance=(o.location-Vector((0,-4,1.5))).length; ca.dof.aperture_fstop=.11
S.render.engine='CYCLES'; C=S.cycles; C.samples=sp; C.use_denoising=True; C.device='CPU'; C.use_adaptive_sampling=True; C.adaptive_threshold=.03; C.max_bounces=5; C.caustics_reflective=False; S.render.resolution_x=sx; S.render.resolution_y=sy; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.render.use_persistent_data=True


sys.path.insert(0,os.getcwd()); from zaman import *
im_=S.render.image_settings; im_.file_format='OPEN_EXR'; im_.color_depth='16'; im_.color_mode='RGB'; im_.exr_codec='ZIP'
def kapat():
    gun.data.energy=0; mum.data.energy=0; ust.data.energy=0; dol.data.energy=0; bg.inputs[1].default_value=0; bg.inputs[0].default_value=(1,1,1,1); al2.hide_render=True; gun.data.color=mum.data.color=ust.data.color=(1,1,1)
def yon(az,el,an):
    a,e=math.radians(az),math.radians(el); y=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e))); gun.data.angle=math.radians(an); gun.rotation_euler=y.to_track_quat('Z','Y').to_euler()
    for ob,m_,kay in((pen,95,(6,2)),(dl,62,(4,3))): ob.rotation_euler=gun.rotation_euler; ob.location=y*m_+gun.rotation_euler.to_matrix()@Vector((*kay,0))
def cek(ad,n):
    p=f'{os.getcwd()}/{cik}/{ad}.exr'
    if os.path.exists(p): return
    C.samples=n; S.render.filepath=p; bpy.ops.render.render(write_still=True)
os.makedirs(cik,exist_ok=True)
if IS=='sabit':
    for ad,(az,el,an) in dict(sabah=(148,36,1.),aksam=(30,25,1.3),gece=(118,40,2.)).items(): kapat(); yon(az,el,an); bg.inputs[1].default_value=1; cek('gok_'+ad,sp*3)
    kapat(); yon(118,40,2.); gun.data.energy=1; cek('ay',sp*2)
    kapat(); ust.data.energy=2200; cek('ust',sp*2)
    m0=mum.location.copy(); z0=[v.co.copy() for v in al2.data.vertices]
    if len(sys.argv)>6:
        S.render.use_border=True; S.render.use_crop_to_border=True; S.render.border_min_x=860/1080; S.render.border_max_x=1; S.render.border_min_y=1-620/1920; S.render.border_max_y=1-200/1920
        al=[tuple(p*(1-w/5)+q*w/5 for p,q in zip(ALEVLER[n],ALEVLER[n+1])) for n in range(4) for w in range(5)]+[ALEVLER[4]]; on='al'
    else: al=ALEVLER; on='mum'
    for j,(dx,dy,h) in enumerate(al):
        if on=='al' and j%4!=int(sys.argv[6]): continue
        kapat(); yon(118,40,2.); mum.data.energy=17000; al2.hide_render=False; mum.location=m0+Vector((dx*.5,dy*.5,(h-1)*1.2))
        for v,c_ in zip(al2.data.vertices,z0): k=(c_.z/2.5)**1.6; v.co=(c_.x+dx*k,c_.y+dy*k,c_.z*h)
        al2.data.update(); cek(f'{on}{j}',sp*(8 if on=='al' else 3))
else:
    a,b_=map(int,IS.split('/'))
    for n in list(range(0,GUN_SON+1))[a::b_] if len(sys.argv)<7 else eval(sys.argv[6]):
        kapat(); yon(*gunes(n/30)); gun.data.energy=1; cek(f'g{n:04d}',sp)
