"""Rulo islak havlu sahneleri. 1 BU = 1 cm.  THEME=kum|kobalt|buz SMP= RES= OUT= python3 sahne.py"""
import bpy, math, os, random, numpy as np
from mathutils import Vector, Matrix, Euler
D=os.path.dirname(os.path.abspath(__file__))+'/'
TH=os.environ.get('THEME','kum'); SMP=int(os.environ.get('SMP','32')); RES=float(os.environ.get('RES','.5')); OUT=os.environ.get('OUT',D+TH+'.png')
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; C=bpy.context.collection
sc.render.engine='CYCLES'; cy=sc.cycles; cy.samples=SMP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02; cy.use_denoising=True; cy.max_bounces=16; cy.transmission_bounces=16; cy.transparent_max_bounces=12; cy.caustics_refractive=False; cy.caustics_reflective=False
sc.render.resolution_x=int(1080*RES); sc.render.resolution_y=int(1350*RES)
sc.view_settings.view_transform='Khronos PBR Neutral'
lin=lambda c:tuple(((v/255)/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for v in c)+(1,)
def mat(n,col=(240,240,238),r=.5,**k):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=r
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m,m.node_tree.nodes,m.node_tree.links,b
def img(n,p,nc=False):
    t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(D+p,check_existing=True)
    if nc: t.image.colorspace_settings.name='Non-Color'
    return t
def meshobj(name,V,F,UV=None,mt=None,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V],[],[tuple(int(i) for i in f) for f in F])
    if UV is not None:
        u=me.uv_layers.new()
        for l in me.loops: u.data[l.index].uv=UV[l.vertex_index]
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if mt: me.materials.append(mt)
    o=bpy.data.objects.new(name,me); C.objects.link(o); return o
# ------ kumas
def cloth_mat(st=.7,ds=.06,mn=.72):
    m,n,l,b=mat('havlu',(254,254,252),.85,Subsurface_Weight=.35,Subsurface_Scale=.35,Sheen_Weight=.25)
    b.inputs['Subsurface Radius'].default_value=(1,.95,.9); b.inputs['Emission Color'].default_value=(1,1,.99,1); b.inputs['Emission Strength'].default_value=.2
    h=img(n,'doku_h.png',True); a=img(n,'doku_a.png',True)
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=st; bp.inputs['Distance'].default_value=ds
    l.new(h.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal'])
    mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=mn; l.new(a.outputs[0],mr.inputs[0])
    mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; mx.inputs[6].default_value=lin((254,254,252)); l.new(mr.outputs[0],mx.inputs[7]); l.new(mx.outputs[2],b.inputs['Base Color'])
    return m
CM=cloth_mat(); CT=cloth_mat(1,.11,.42)
def roll(loc,rz,seed=0,tail=0,R=1.42,Ln=12.8,tilt=0,cone=1.0):
    """Gercek rulo: sarmal sarim, ucta disari cikan cekirdek; tail>0 ise zeminde acilan kumas."""
    rg=np.random.default_rng(seed); r0=.22; turns=7.2; pit=(R-r0)/turns; path=[]
    N=int(turns*56)
    ph=rg.random(6)*6.28
    for i in range(N+1):
        t=i/N; a=-math.pi/2-(1-t)*turns*2*math.pi; r=r0+(R-r0)*t
        r*=1+.028*math.sin(2*a+ph[0])+.018*math.sin(3*a+ph[1])+.012*math.sin(1.37*a+ph[5])
        path.append((r*math.cos(a),r*math.sin(a)+R,t))
    if tail:   # alttan ileri dogru acilan parca (+x yonu)
        x0,z0,_=path[-1]; n=90
        for i in range(1,n+1):
            s=i/n; path.append((x0+s*tail, .07+ z0*(1-min(1,s*8)) + .42*math.sin(s*9.5+.2)**2*min(1,s*5)*(1-.45*s)+ (0.55*max(0,(s-.9)/.1)**2), 1.0))
    P=np.array(path); ds=np.hypot(np.diff(P[:,0]),np.diff(P[:,1])); S=np.r_[0,np.cumsum(ds)]
    ny=72; V=[];UV=[];F=[]
    for i,(x,z,t) in enumerate(P):
        shift=cone*((1-t)**1.35)*1.25+.05*math.sin(i*.21+ph[2])+.035*math.sin(i*.63+ph[3])
        e=max(0,i-N)/max(1,len(P)-1-N)
        for j in range(ny+1):
            v=j/ny; yy=(v-.5)*Ln+shift
            w=.03*math.sin(v*17+i*.05+ph[4])*(t>.9)
            zz=z+w+ (0 if not e else (.16*math.sin(v*7+e*5+ph[5])+.12*math.sin(v*13-e*7))*min(1,e*4)+.05)
            xx=x+(e*.5*math.sin(v*5+ph[1]) if e else 0)
            V.append((xx,yy,max(.02,zz) if e else zz)); UV.append((yy/4,S[i]/4))
    for i in range(len(P)-1):
        for j in range(ny):
            a=i*(ny+1)+j; F.append((a,a+1,a+ny+2,a+ny+1))
    o=meshobj('rulo',V,F,UV,CT if tail else CM)
    sd=o.modifiers.new('s','SOLIDIFY'); sd.thickness=.135 if not tail else .10; sd.offset=0
    o.rotation_euler=(tilt,0,rz); o.location=loc; return o
# ------ paket: depodaki orijinal mockup, hafif yastik kabartmali yuzeye islenir
CW,CH=18.36,18.36*637/1400
def pack_mat(k):
    m,n,l,b=mat('paket_'+k,r=.33,Coat_Weight=.25,Coat_Roughness=.15)
    t=img(n,f'mk_{k}.png'); t.extension='CLIP'; l.new(t.outputs[0],b.inputs['Base Color']); l.new(t.outputs[1],b.inputs['Alpha'])
    l.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=EM; return m
EM=float(os.environ.get('EM','.42')); PM={}
def pack(k,loc,rot):
    if k not in PM: PM[k]=pack_mat(k)
    nx,ny=120,60; V=[];UV=[];F=[]
    for s_ in (1,-1):
        b0=len(V)
        for i in range(nx+1):
            for j in range(ny+1):
                u=i/nx; v=j/ny; x=(u-.5)*CW; y=(v-.5)*CH
                h=max(0,1-abs(x/7.1)**5)**.5*max(0,1-abs(y/3.05)**2.6)**.6
                V.append((x,y,s_*(1.05*h+.02))); UV.append((u,v))
        for i in range(nx):
            for j in range(ny):
                a=b0+i*(ny+1)+j; q=(a,a+ny+1,a+ny+2,a+1); F.append(q if s_>0 else q[::-1])
    o=meshobj('paket',V,F,UV,PM[k]); o.location=loc; o.rotation_euler=rot; return o
def area(loc,tgt,sz,e,c=(1,1,1),sy=None):
    d=bpy.data.lights.new('a','AREA'); d.energy=e; d.color=c; d.size=sz
    if sy: d.shape='RECTANGLE'; d.size_y=sy
    o=bpy.data.objects.new('a',d); C.objects.link(o); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def cam(loc,tgt,lens,f=11,foc=None,sy=0):
    d=bpy.data.cameras.new('c'); d.lens=lens; d.sensor_fit='VERTICAL'; d.sensor_height=30; d.dof.use_dof=True; d.dof.aperture_fstop=f; d.shift_y=sy; d.clip_end=5000
    o=bpy.data.objects.new('c',d); C.objects.link(o); sc.camera=o; o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    d.dof.focus_distance=(Vector(foc or tgt)-Vector(loc)).length
def sweep(col,y0=26,R=30,r=.6):
    pts=[(-160,0),(y0,0)]+[(y0+R*math.sin(a),R-R*math.cos(a)) for a in np.linspace(0,math.pi/2,24)[1:]]+[(y0+R,220)]
    V=[(x,y,z) for y,z in pts for x in (-220,220)]; F=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pts)-1)]
    m,n,l,b=mat('fon',col,r); return meshobj('fon',V,F,None,m),n,l,b
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
def world(c,s): bg.inputs[0].default_value=lin(c); bg.inputs[1].default_value=s
def cyl(r,h,loc,m,bev=.35):
    bpy.ops.mesh.primitive_cylinder_add(vertices=160,radius=r,depth=h,location=(loc[0],loc[1],loc[2]+h/2)); o=bpy.context.active_object
    o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=5; b.limit_method='ANGLE'; o.modifiers.new('w','WEIGHTED_NORMAL'); o.data.materials.append(m); return o
rad=math.radians
exec(open(D+f'sahne_{TH}.py').read())
if os.environ.get('MACRO'):
    for o in list(C.objects):
        if o.name.startswith('paket'): bpy.data.objects.remove(o)
    cam((-3,-17,13),(1.2,-4.5,.4),60,f=8); sc.render.resolution_x=sc.render.resolution_y=int(700*RES)
sc.render.filepath=OUT; bpy.ops.render.render(write_still=True); print('bitti')
