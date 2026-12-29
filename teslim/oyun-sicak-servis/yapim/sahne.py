import bpy,math,sys,json,random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wc
S='/tmp/claude-0/s/063606834060/scratchpad/'; O=S+'oyun/'
KAT=sys.argv[1]; OUT=sys.argv[2]; SMP=int(sys.argv[3]); PCT=int(sys.argv[4])   # KAT: bos | 0i 0m 0k ... | paket_<ad>
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=SMP; s.cycles.use_denoising=True; s.cycles.max_bounces=5; s.cycles.seed=4; s.render.threads_mode='FIXED'; s.render.threads=2
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1080,1800,PCT; s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.35
def mat(n,c,r=.5,img=None,sc=1,met=0,coat=0,uv=False,em=0,ss=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; N,L=m.node_tree.nodes,m.node_tree.links; b=N['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=met; b.inputs['Coat Weight'].default_value=coat
    if em: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=em
    if ss: b.inputs['Subsurface Weight'].default_value=ss; b.inputs['Subsurface Radius'].default_value=(.1,.04,.02); b.inputs['Subsurface Scale'].default_value=.3
    if img:
        t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(img)
        if not uv:
            tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(sc,)*3; L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],t.inputs[0]); mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L.new(t.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(*c,1); L.new(mx.outputs[2],b.inputs['Base Color'])
        else: L.new(t.outputs[0],b.inputs['Base Color']); L.new(t.outputs[1],b.inputs['Alpha'])
    return m
def kutu(x0,x1,y0,y1,z0,z1,m,bev=.02,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),rotation=(0,0,rot)); o=bpy.context.object; o.scale=(x1-x0,y1-y0,z1-z0); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; bpy.ops.object.shade_smooth()
    return o
def top(x,y,z,rx,ry,rz,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1,location=(x,y,z),rotation=rot); o=bpy.context.object; o.scale=(rx,ry,rz); o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def don(prof,x,y,z,m,seg=96,dalga=0,n=16):
    me=bpy.data.meshes.new('d'); v=[];f=[]
    for k,(r,h) in enumerate(prof):
        d=dalga*max(0,k-3)/max(1,len(prof)-4)
        v+=[((r+d*math.sin(n*2*math.pi*i/seg))*math.cos(2*math.pi*i/seg),(r+d*math.sin(n*2*math.pi*i/seg))*math.sin(2*math.pi*i/seg),h) for i in range(seg)]
    for j in range(len(prof)-1): f+=[(j*seg+i,(j+1)*seg+i,(j+1)*seg+(i+1)%seg,j*seg+(i+1)%seg) for i in range(seg)]
    me.from_pydata(v,[],f); o=bpy.data.objects.new('d',me); s.collection.objects.link(o); o.location=(x,y,z); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    return o
def tup(pts,r,m,uc=True):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; c.use_fill_caps=True; sp=c.splines.new('NURBS'); sp.points.add(len(pts)-1); sp.use_endpoint_u=True; sp.order_u=min(4,len(pts))
    for p,q in zip(sp.points,pts): p.co=(*q,1)
    o=bpy.data.objects.new('t',c); s.collection.objects.link(o); c.materials.append(m)
    if uc:
        for q in (pts[0],pts[-1]): 
            k=top(*q,r,r,r,m); k.parent=None
    return o
def paket(tex,x,y,z,w,h,m=None,rz=0,rx=0,kal=.075):
    nx,ny=60,28; v=[];f=[];uv=[]
    for j in range(ny+1):
        for i in range(nx+1):
            u,t=i/nx,j/ny; e=min(1,max(0,min(u,1-u)-.045)/.16); e=e*e*(3-2*e); g=(1-(2*t-1)**4)**.7
            v.append(((u-.5)*w,(t-.5)*h,.006+kal*e*g)); uv.append((u,t))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    me=bpy.data.meshes.new('p'); me.from_pydata(v,[],f); l=me.uv_layers.new()
    for p in me.polygons:
        p.use_smooth=True
        for li in p.loop_indices: l.data[li].uv=uv[me.loops[li].vertex_index]
    o=bpy.data.objects.new('p',me); s.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(rx,0,rz); me.materials.append(m or mat('pk',(1,1,1),.33,O+tex+'.png',uv=True,coat=.25)); return o
def alan(x,y,z,w,h,en,c,hed):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size,l.size_y=w,h; l.energy=en; l.color=c; o=bpy.data.objects.new('a',l); s.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector(hed)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); s.collection.objects.link(co); s.camera=co
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.38
PK={'rulo':('p_rulo',1.0,.45),'katli':('p_katli',.86,.50),'osh':('p_osh',1.0,.46)}
if KAT.startswith('paket_'):
    ad=KAT[6:]; t,W,H=PK[ad]; paket(t,0,0,0,W,H)
    bpy.ops.mesh.primitive_plane_add(size=6); bpy.context.object.is_shadow_catcher=True; s.render.film_transparent=True
    s.render.resolution_x,s.render.resolution_y=600,360; co.location=(0,-2.6,3.6); co.rotation_euler=(Vector((0,.0,.02))-co.location).to_track_quat('-Z','Y').to_euler(); c.type='ORTHO'; c.ortho_scale=1.22
    alan(-2.5,1.5,4,2,2,210,(1,.93,.84),(0,0,0)); alan(2.5,-2,3,2,2,50,(.8,.9,1),(0,0,0))
    s.render.filepath=OUT; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; bpy.ops.render.render(write_still=True); sys.exit()
co.location=(0,-9.9,8.0); co.rotation_euler=(Vector((0,.55,1.28))-co.location).to_track_quat('-Z','Y').to_euler(); c.sensor_fit='HORIZONTAL'; c.angle=math.radians(22.5)
# mekan
duv=mat('duvar',(.035,.23,.21),.8); lam=mat('lambri',(.025,.16,.15),.55); zem=mat('zemin',(1.5,1.25,1.05),.38,S+'gv/m/wood_table_001_Diffuse.jpg',.42); pir=mat('pirinc',(.85,.55,.20),.28,met=1)
bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.data.materials.append(zem)
kutu(-6,6,5.7,6,0,9,duv,0)
kutu(-6,6,5.62,5.7,0,1.25,lam,.01); kutu(-6,6,5.56,5.7,1.25,1.33,pir,.01)
for i in range(-8,9): kutu(i*.62-.22,i*.62+.22,5.58,5.63,.18,1.08,lam,.02)
isik=mat('camisik',(1,.72,.38),.4,em=5)
for x in (-1.3,1.3):
    top(x,5.2,3.55,.20,.20,.20,isik); tup([(x,5.2,3.7),(x,5.2,8)],.015,pir,False); don([(.0,.26),(.09,.25),(.25,.12),(.30,-.02),(.29,-.02),(.24,.11),(.0,.22)],x,5.2,3.55,pir)
    l=bpy.data.lights.new('p','POINT'); l.energy=38; l.color=(1,.66,.35); l.shadow_soft_size=.25; lo=bpy.data.objects.new('p',l); s.collection.objects.link(lo); lo.location=(x,4.95,3.2)
ort=mat('ortu',(.93,.92,.89),.85); por=mat('porselen',(.95,.94,.92),.18,coat=.5); hard=mat('sandalye',(.78,.40,.05),.6); ahs=mat('ahsap',(.30,.13,.05),.45); cam_=mat('cam',(1,1,1),.02); cam_.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=1
siy=mat('siyah',(.012,.01,.012),.25,coat=.6); bey=mat('beyaz',(.95,.95,.95),.3); agz=mat('agiz',(.32,.03,.03),.5); dil=mat('dil',(.8,.16,.16),.5); yan=mat('yanak',(.95,.33,.24),.7)
YER=[(-.92,3.75),(.92,3.75),(-1.22,1.0),(1.22,1.0)]
kul=mat('yesil',(.09,.28,.06),.6)
for x,y in YER:
    don([(0,.97),(.60,.97),(.68,.965),(.71,.93),(.735,.8),(.76,.62),(.78,.45)],x,y,0,ort,192,.022,18)
    don([(0,.0),(.3,0),(.3,.04),(.05,.08),(.05,.9)],x,y,0,ahs)
    # sandalye
    kutu(x-.40,x+.40,y+.82,y+.90,.55,1.55,hard,.10); kutu(x-.38,x+.38,y+.35,y+.86,.50,.62,hard,.05)
    don([(0,.012),(.15,.012),(.25,.035),(.255,.028),(.15,0),(0,0)],x+.0,y-.17,.97,por); 
    don([(0,.0),(.035,0),(.035,.005),(.008,.012),(.008,.10),(.05,.15),(.058,.22),(.050,.27),(.046,.27),(.053,.22),(.045,.155),(0,.13)],x+.42,y+.12,.97,cam_)
    don([(0,.10),(.03,.10),(.045,.06),(.045,0),(0,0)],x-.45,y+.13,.97,por)
    for k in range(7): a=k*.9; top(x-.45+.03*math.cos(a),y+.13+.03*math.sin(a),1.13+.012*k,.022,.022,.022,mat('c%d'%k,(.95,.25,.18) if k%2 else (.98,.72,.15),.6))
# misafirler
SAC=dict(siyah=(.018,.012,.010),kahve=(.10,.04,.018),kum=(.42,.20,.07),kir=(.55,.54,.53))
def misafir(no,x,y,ruh):
    ten=[(.80,.50,.34),(.72,.42,.27),(.84,.56,.40),(.66,.37,.23),(.80,.50,.35),(.74,.44,.29)][no]; T=mat('ten',ten,.5,ss=.12)
    ky=[(.75,.05,.06),(.06,.17,.55),(.90,.60,.08),(.30,.50,.16),(.42,.10,.40),(.93,.36,.18)][no]; K=mat('kiyafet',ky,.75); sc=[SAC[k] for k in('siyah','kahve','kum','kir','siyah','kahve')][no]; A=mat('sac',sc,.42)
    ob=set(s.objects); 
    z=1.72; R=.36; f=-1
    top(x,y,1.05,.36,.25,.42,K); top(x,y-.02,1.42,.13,.12,.14,T)
    for q in(-1,1):
        tup([(x+q*.30,y-.02,1.25),(x+q*.43,y-.14,1.06),(x+q*.38,y-.34,1.03),(x+q*.20,y-.42,1.04)],.082,K); top(x+q*.17,y-.45,1.05,.085,.08,.07,T)
    bas=set(s.objects)
    top(x,y,z,R,.33,.35,T)
    for q in(-1,1): top(x+q*.355,y+.02,z-.03,.055,.05,.08,T)
    top(x,y-.345,z-.045,.048,.05,.042,T)
    yz=lambda dx,dz:-(.33*math.sqrt(max(0,1-(dx/R)**2-(dz/.35)**2)))
    for q in(-1,1):
        ex=q*.125; ez=.035
        if ruh=='m': tup([(x+ex-.055,y+yz(ex-.055,ez-.01)-.008,z+ez-.012),(x+ex-.02,y+yz(ex,ez+.03)-.010,z+ez+.045),(x+ex+.02,y+yz(ex,ez+.03)-.010,z+ez+.045),(x+ex+.055,y+yz(ex+.055,ez-.01)-.008,z+ez-.012)],.013,siy)
        else:
            top(x+ex,y+yz(ex,ez)-.0,z+ez,.040,.02,.052,siy); top(x+ex+.012,y+yz(ex,ez)-.018,z+ez+.018,.012,.008,.014,bey)
        by=.115 if ruh!='k' else .10; ic,dis={'i':(.0,.0),'m':(.02,.005),'k':(-.045,.03)}[ruh]
        tup([(x+q*.06,y+yz(.06,by)-.012,z+by+ic),(x+q*.12,y+yz(.12,by+.02)-.012,z+by+.018+(ic+dis)/2),(x+q*.185,y+yz(.185,by)-.012,z+by-.004+dis)],.015,A if no!=2 else mat('kas',(.25,.11,.04),.6))
        if ruh=='m' or no in(1,5): top(x+q*.205,y+yz(.205,-.09)+.006,z-.085,.05,.015,.035,yan)
    mz=-.155
    if ruh=='m': 
        top(x,y+yz(0,mz)+.012,z+mz,.085,.03,.055,agz); top(x,y+yz(0,mz)-.004,z+mz-.028,.05,.02,.022,dil); top(x,y+yz(0,mz)-.006,z+mz+.036,.062,.018,.014,bey)
    elif ruh=='i': tup([(x-.055,y+yz(.055,mz)-.008,z+mz+.012),(x,y+yz(0,mz)-.012,z+mz-.016),(x+.055,y+yz(.055,mz)-.008,z+mz+.012)],.011,agz)
    else: tup([(x-.075,y+yz(.075,mz)-.008,z+mz-.030),(x,y+yz(0,mz)-.012,z+mz+.034),(x+.075,y+yz(.075,mz)-.008,z+mz-.030)],.012,agz)
    # sac
    def tas(dy=.05,dz=.075,b=1.09): 
        o=top(x,y+dy,z+dz,R*b,.345*b,.345*b,A); 
        return o
    if no==0:   # topuzlu
        tas(.075,.075,1.05); top(x,y+.08,z+.46,.15,.14,.13,A); 
        for q in(-1,1): top(x+q*.17,y-.17,z+.235,.19,.12,.10,A,(0,q*.55,0)); top(x+q*.385,y-.03,z-.14,.024,.024,.024,pir)
    if no==1:   # biyikli
        tas(.085,.07,1.04); top(x-.06,y-.14,z+.28,.27,.17,.11,A,(0,-.12,0)); 
        for q in(-1,1): top(x+q*.055,y-.345,z-.103,.075,.028,.026,A,(0,q*.28,0))
    if no==2:   # cocuk, sapka
        SP=mat('sapka',(.78,.06,.07),.7); top(x,y+.06,z+.15,.385,.36,.30,SP); top(x,y-.33,z+.245,.25,.17,.028,SP,(-.10,0,0)); top(x,y+.06,z+.45,.035,.035,.02,SP); 
        for q in(-1,1): top(x+q*.32,y+.04,z+.0,.06,.12,.13,A)
    if no==3:   # gozluklu, ak sacli
        tas(.08,.08,1.06)
        for k in range(7): a=(k-3)*.42; top(x+.33*math.sin(a),y-.24*math.cos(a)+.02,z+.255-.02*abs(k-3),.10,.10,.09,A)
        for q in(-1,1):
            bpy.ops.mesh.primitive_torus_add(major_radius=.088,minor_radius=.010,location=(x+q*.125,y-.345,z+.03),rotation=(math.pi/2,0,q*.25)); bpy.context.object.data.materials.append(pir)
        tup([(x-.04,y-.36,z+.035),(x+.04,y-.36,z+.035)],.009,pir)
    if no==4:   # sakalli
        tas(.085,.075,1.04); top(x+.05,y-.13,z+.29,.27,.17,.10,A,(0,.12,0)); o=top(x,y-.05,z-.215,.30,.285,.165,A)
        top(x,y+yz(0,mz)-.03,z+mz-.01,.10,.03,.05,T); 
    if no==5:   # uzun sacli
        tas(.085,.07,1.08); top(x,y+.13,z-.24,.37,.20,.40,A); 
        for q in(-1,1): top(x+q*.33,y+.0,z-.22,.085,.12,.33,A,(0,q*-.06,0))
        top(x-.13,y-.17,z+.25,.24,.13,.10,A,(0,-.45,0)); top(x+.21,y-.15,z+.22,.14,.11,.10,A,(0,.75,0))
    # bas egimi
    e=bpy.data.objects.new('e',None); s.collection.objects.link(e); e.location=(x,y,z-.3); bpy.context.view_layer.update()
    for o in set(s.objects)-bas-{e}: o.parent=e; o.matrix_parent_inverse=e.matrix_world.inverted()
    e.rotation_euler={'i':(-.05,(-.04,.05)[no%2],0),'m':(-.12,(.13,-.13)[no%2],0),'k':(.06,0,0)}[ruh]; e.scale=(1.30,)*3
if KAT!='bos':
    k=int(KAT[0]); ruh=KAT[1]
    esk=set(s.objects); s['m']=1
    for i,(x,y) in enumerate(YER):
        if (i<2)==(KAT[2]=='a'): misafir((i+[0,4,2][k])%6,x,y+.62,ruh)
    MIS=set(s.objects)-esk
# tezgah
tz=mat('tezgah',(1.05,1.03,1.0),.22,S+'hf_kur/doku/marble_01.jpg',.35,coat=.3); on=mat('on',(.50,.055,.045),.5)
kutu(-3,3,-3.9,-1.55,1.02,1.12,tz,.02); kutu(-2.9,2.9,-3.8,-1.68,0,1.02,on,.01)
# isitici: gercek on yuz fotografi, gercek kutu
ZT=1.12; IX,IY=0,-1.62; w_,h_,d_=1.30,1.03,.80; g=mat('govde',(.93,.93,.92),.32,coat=.3); ic=mat('ic',(.72,.70,.68),.22,met=1)
IY=-2.30
kutu(IX-w_/2,IX+w_/2,IY,IY+d_,ZT+h_-.07,ZT+h_,g,.03); kutu(IX-w_/2,IX+w_/2,IY,IY+d_,ZT+.05,ZT+.13,g,.02)
for q in(-1,1): kutu(IX+q*w_/2-(.07 if q>0 else 0),IX+q*w_/2+(0 if q>0 else .07),IY,IY+d_,ZT+.05,ZT+h_,g,.03); kutu(IX+q*.48-.09,IX+q*.48+.09,IY+.02,IY+.3,ZT,ZT+.06,mat('ayak',(.22,.42,.10),.5),.02)
kutu(IX-w_/2,IX+w_/2,IY+d_-.06,IY+d_,ZT+.05,ZT+h_,ic,0)
im=bpy.data.images.load(O+'isi_on.png'); iw,ih=im.size
def foto(x0,x1,z0,z1,u0,u1,v0,v1,y,ad):
    me=bpy.data.meshes.new(ad); me.from_pydata([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[],[(0,1,2,3)]); l=me.uv_layers.new()
    for i,q in enumerate([(u0,v0),(u1,v0),(u1,v1),(u0,v1)]): l.data[i].uv=q
    o=bpy.data.objects.new(ad,me); s.collection.objects.link(o); me.materials.append(mat(ad,(1,1,1),.3,O+'isi_on.png',uv=True)); return o
foto(IX-w_/2,IX+w_/2,ZT+h_*.90,ZT+h_*1.0,0.0,1,.90,1,IY-.004,'serit')
raf=mat('raf',(.8,.8,.8),.2,met=1)
for zz in(.16,.50):
    for i in range(9): tup([(IX-.55+i*.1375,IY+.05,ZT+zz),(IX-.55+i*.1375,IY+.72,ZT+zz)],.008,raf,False)
    tup([(IX-.57,IY+.05,ZT+zz+.09),(IX+.57,IY+.05,ZT+zz+.09)],.009,raf,False); tup([(IX-.57,IY+.05,ZT+zz),(IX+.57,IY+.05,ZT+zz)],.009,raf,False)
import itertools
bm=[mat('ipk'+a,(1,1,1),.33,O+PK[a][0]+'.png',uv=True,coat=.25) for a in('rulo','osh','katli')]
for r,zz in enumerate((.17,.51)):
    for kol in range(3):
        for k in range(3): a=('rulo','osh','katli')[kol]; paket(None,IX-.37+kol*.37,IY+.36,ZT+zz+.07*k,.36,.21*(1.25 if a=='katli' else 1),bm[kol],kal=.06,rx=.05)
alan(IX,IY+.45,ZT+h_-.09,1.2,.5,10,(1,.62,.30),(IX,IY+.4,0))
# acik kapak
kp=kutu(0,w_*.97,-.06,0,ZT+.13,ZT+h_*.895,g,.03); kp.location.x+=0
e=bpy.data.objects.new('mentese',None); s.collection.objects.link(e); kp.parent=e; con=kutu(.10,w_*.87,-.004,.012,ZT+.22,ZT+h_*.82,mat('conta',(.80,.81,.82),.45),.02); con.parent=e
e.location=(IX+w_/2,IY,0); e.rotation_euler=(0,0,math.radians(-14)); 
# tezgahtaki uc paket + tepsi
TEP=mat('tepsi',(.06,.045,.04),.35,coat=.4); YP=[(-1.12,-3.02,'rulo'),(0,-3.02,'osh'),(1.12,-3.02,'katli')]
for x,y,a in YP:
    kutu(x-.52,x+.52,y-.34,y+.34,ZT,ZT+.035,TEP,.05); t,W,H=PK[a]; paket(t,x,y,ZT+.035,W*.93,H*.98); paket(t,x+.01,y+.02,ZT+.035+.05,W*.93,H*.98,rz=.03)
alan(-3.2,-4.5,7.5,3,3,620,(1,.90,.78),(0,.6,.8)); alan(4,-3,6,3,3,170,(.75,.88,1),(0,.6,1)); alan(0,3.6,6.5,5,1.2,150,(1,.8,.55),(0,2.6,1.2))
bpy.context.view_layer.update()
if KAT=='bos':
    P=lambda *q:[round(v,4) for v in (lambda r:(r.x,1-r.y))(wc(s,co,Vector(q)))]
    json.dump(dict(bas=[P(x,y+.62,1.75) for x,y in YER],tepe=[P(x,y+.62,2.28) for x,y in YER],tabak=[P(x,y-.17,1.0) for x,y in YER],kol=[P(x-.75,y,1) for x,y in YER]+[P(x+.75,y,1) for x,y in YER],alt=[P(x,y-.78,.45) for x,y in YER],paket=[P(x,y,ZT+.1) for x,y,a in YP],isi=P(IX,IY,ZT+.7),pk_en=P(.5,-3.02,ZT)[0]-P(-.5,-3.02,ZT)[0]),open(O+'yer.json','w'))
if KAT!='bos':
    s.render.film_transparent=True; s.render.image_settings.color_mode='RGBA'
    for o in s.objects:
        if o.type in('MESH','CURVE') and o not in MIS: o.is_shadow_catcher=True
    y0,y1=(270,860) if KAT[2]=='a' else (480,1010); s.render.use_border=True; s.render.use_crop_to_border=False; s.render.border_min_x,s.render.border_max_x=60/1080,1020/1080; s.render.border_min_y,s.render.border_max_y=1-y1/1800,1-y0/1800
s.render.filepath=OUT; s.render.image_settings.file_format='PNG'; bpy.ops.render.render(write_still=True)
