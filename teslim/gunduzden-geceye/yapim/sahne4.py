import os,bpy,math,sys,random,numpy as np
from mathutils import Vector,Matrix
cik,sx,sy,sp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); IS=sys.argv[5]
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; D=bpy.data
exec(open('pk.py').read())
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

rng=np.random.default_rng(4)
def mat(ad,**k):
    m=D.materials.new(ad); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m,m.node_tree,b
def rs(T,f,cs,vec=None):
    n=T.nodes.new('ShaderNodeTexImage'); n.image=D.images.load(os.getcwd()+'/'+f,check_existing=True); n.image.colorspace_settings.name=cs
    if vec: T.links.new(vec,n.inputs[0])
    return n
def koor(T,sc=(1,1,1),rot=0,o='Object'):
    c=T.nodes.new('ShaderNodeTexCoord'); m=T.nodes.new('ShaderNodeMapping'); m.inputs['Scale'].default_value=sc; m.inputs['Rotation'].default_value=(0,0,rot); T.links.new(c.outputs[o],m.inputs[0]); return m.outputs[0]
def gurultu(T,sc,det=3,vec=None):
    n=T.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=sc; n.inputs['Detail'].default_value=det
    if vec: T.links.new(vec,n.inputs['Vector'])
    return n.outputs[0]
def tumsek(T,h,mes,gu,b,onc=None):
    n=T.nodes.new('ShaderNodeBump'); n.inputs['Distance'].default_value=mes; n.inputs['Strength'].default_value=gu; T.links.new(h,n.inputs['Height'])
    if onc: T.links.new(onc,n.inputs['Normal'])
    T.links.new(n.outputs[0],b.inputs['Normal']); return n.outputs[0]
def obj(ad,v,f,m,uv=None):
    me=D.meshes.new(ad); me.from_pydata([tuple(x) for x in v],[],f); me.polygons.foreach_set('use_smooth',[True]*len(f)); me.materials.append(m)
    if uv is not None: U=me.uv_layers.new(); li=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',li); U.data.foreach_set('uv',np.float32(uv)[li].ravel())
    o=D.objects.new(ad,me); S.collection.objects.link(o); return o
def torna(ad,pr,m,n=160,sub=1):
    pr=np.array(pr,float); v=[(r_*math.cos(2*math.pi*i/n),r_*math.sin(2*math.pi*i/n),z_) for r_,z_ in pr for i in range(n)]
    f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(pr)-1) for i in range(n)]; o=obj(ad,v,f,m)
    q=o.modifiers.new('s','SUBSURF'); q.levels=sub; q.render_levels=sub; return o
# masa: ceviz
m,T,b=mat('ceviz'); k=koor(T,(1/60,)*3,math.radians(90)); hs=T.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=1.4; hs.inputs['Value'].default_value=.33; T.links.new(rs(T,'m/natural_walnut_veneer_Diffuse.jpg','sRGB',k).outputs[0],hs.inputs['Color']); T.links.new(hs.outputs[0],b.inputs['Base Color']); r_=rs(T,'m/natural_walnut_veneer_Rough.jpg','Non-Color',k); mr=T.nodes.new('ShaderNodeMapRange'); mr.inputs[3].default_value=.24; mr.inputs[4].default_value=.62; T.links.new(r_.outputs[0],mr.inputs[0]); T.links.new(mr.outputs[0],b.inputs['Roughness']); nm=T.nodes.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=.6; T.links.new(rs(T,'m/natural_walnut_veneer_nor_gl.jpg','Non-Color',k).outputs[0],nm.inputs[1]); T.links.new(nm.outputs[0],b.inputs['Normal'])
obj('masa',[(-200,-200,0),(200,-200,0),(200,200,0),(-200,200,0)],[(0,1,2,3)],m)
# keten amerikan servis
m,T,b=mat('keten',Roughness=.9,Sheen_Weight=.25); b.inputs['Specular IOR Level'].default_value=.15; k=koor(T,(1/13,)*3); d=rs(T,'m/linen_Diffuse.jpg','sRGB',k); bw=T.nodes.new('ShaderNodeRGBToBW'); T.links.new(d.outputs[0],bw.inputs[0]); mr=T.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.05; mr.inputs[2].default_value=.55; mr.inputs[3].default_value=.45; mr.inputs[4].default_value=1.4; T.links.new(bw.outputs[0],mr.inputs[0]); mu=T.nodes.new('ShaderNodeVectorMath'); mu.operation='SCALE'; mu.inputs[0].default_value=lin('#8d8371')[:3]; T.links.new(mr.outputs[0],mu.inputs['Scale']); T.links.new(mu.outputs[0],b.inputs['Base Color']); nm=T.nodes.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=2.2; T.links.new(rs(T,'m/linen_nor_gl.jpg','Non-Color',k).outputs[0],nm.inputs[1]); T.links.new(nm.outputs[0],b.inputs['Normal'])
nx,ny=220,160; EX,EY=40,23.5; X,Y=np.meshgrid(np.linspace(-1,1,nx+1),np.linspace(-1,1,ny+1)); w1=sum(a_*np.sin(X*fx+Y*fy+p_) for a_,fx,fy,p_ in [(.05,3,2,0),(.04,-5,4,1),(.025,9,7,2),(.02,-13,6,4)]); ke=np.minimum(1-abs(X),1-abs(Y)); kr=.09*np.exp(-(X/.012)**2)+.07*np.exp(-((Y+.02)/.016)**2); Z=.16+w1*.9+kr+.10*np.clip(1-ke/.05,0,1)**2*(1+np.sin(X*17+Y*11)); Z=np.maximum(Z,.05)
v=np.stack([X*EX/2+.12*np.sin(Y*7)+.08*np.sin(Y*19),Y*EY/2+.12*np.sin(X*6+1)+.07*np.sin(X*23),Z],-1).reshape(-1,3); f=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]; o=obj('servis',v,f,m); q=o.modifiers.new('k','SOLIDIFY'); q.thickness=.09; o.rotation_euler=(0,0,math.radians(-6)); o.location=(.5,3.2,0)
# porselen
def porselen(ad,re='#c9c2b4'):
    m,T,b=mat(ad,Roughness=.13,Base_Color=lin(re)); b.inputs['Subsurface Weight'].default_value=.12; b.inputs['Subsurface Radius'].default_value=(.5,.4,.3); b.inputs['Coat Weight'].default_value=.4; b.inputs['Coat Roughness'].default_value=.04; tumsek(T,gurultu(T,.55,2,koor(T)),.05,.35,b); return m
PO=porselen('porselen')
tb=torna('tabak',[(0,.35),(3,.35),(5.6,.36),(6.7,.42),(7.35,.72),(7.9,1.06),(8.8,1.26),(10.9,1.5),(11.35,1.58),(11.5,1.66),(11.42,1.74),(11.2,1.72),(8.8,1.44),(7.75,1.2),(7.1,.82),(6.5,.62),(5.6,.57),(3,.56),(0,.56)][::-1],PO); tb.location=(0,2.6,.25); tb.scale=(.9,.9,1)
m,T,b=mat('altin',Metallic=1.,Roughness=.24,Base_Color=lin('#c9a56a')); al_=torna('yaldiz',[(11.38,1.755),(11.47,1.735),(11.52,1.67)],m); al_.location=tb.location; al_.scale=tb.scale
# rulo havlu: kullanicinin IMG_6889 fotografindan sekil, renk ve kabartma
ACI=float(os.environ.get('ACI','11'))
m,T,b=mat('havlu'); b.inputs['Sheen Weight'].default_value=.22; b.inputs['Sheen Roughness'].default_value=.35; b.inputs['Specular IOR Level'].default_value=.45; b.inputs['Subsurface Weight'].default_value=.55; b.inputs['Subsurface Radius'].default_value=(.42,.40,.37); b.inputs['Subsurface Scale'].default_value=.55
uvn=T.nodes.new('ShaderNodeTexCoord').outputs['UV']; T.links.new(rs(T,'uc/r9_renk.png','sRGB',uvn).outputs[0],b.inputs['Base Color'])
# islak lif: parlaklik lif lif degisir
co_=T.nodes.new('ShaderNodeTexCoord').outputs['Object']; mp_=T.nodes.new('ShaderNodeMapping'); mp_.inputs['Scale'].default_value=(26,5,5); T.links.new(co_,mp_.inputs[0]); ln=gurultu(T,1.6,6,mp_.outputs[0]); mr=T.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.32; mr.inputs[2].default_value=.68; mr.inputs[3].default_value=.30; mr.inputs[4].default_value=.74; T.links.new(ln,mr.inputs[0]); T.links.new(mr.outputs[0],b.inputs['Roughness'])
on=tumsek(T,rs(T,'uc/r9_kab.png','Non-Color',uvn).outputs[0],.05,.8,b); on=tumsek(T,ln,.012,.7,b,on); tumsek(T,gurultu(T,42,4,co_),.006,.6,b,on)
q9=np.load('uc/r9.npz'); RR,CC=q9['R'],q9['C']; KB=D.images.load(os.getcwd()+'/uc/r9_kab.png',check_existing=True); wk,hk=KB.size; px_=np.empty(wk*hk*4,'f4'); KB.pixels.foreach_get(px_); KB_=px_.reshape(hk,wk,4)[...,0]; ort=float(KB_.mean())
LX=13.; nu,nt=900,560; xi=np.linspace(0,1,nu+1); xi=xi-.028*np.sin(2*np.pi*xi)/(1)*0; rx=np.interp(xi,np.linspace(0,1,len(RR)),RR); cx=np.interp(xi,np.linspace(0,1,len(CC)),CC); ph=np.linspace(-np.pi/2,1.5*np.pi,nt+1); us=np.where(ph<=np.pi/2,.5+.5*np.sin(ph),.5+.5*np.sin(ph)); XX=(xi-.5)*LX
ix=np.clip((xi*(wk-1)).astype(int),0,wk-1); iy=np.clip((us*(hk-1)).astype(int),0,hk-1); dz=(KB_[iy][:,ix].T-ort)*.085*np.minimum(1,np.minimum(xi,1-xi)/.02)[:,None]
r_=rx[:,None]*(1+.012*np.sin(ph*3+XX[:,None]*.6)+.008*np.sin(ph*5-XX[:,None]*1.1))+dz; yy=r_*np.sin(ph)[None]+cx[:,None]; zz=r_*np.cos(ph)[None]
v=np.stack([np.repeat(XX[:,None],nt+1,1),yy,zz],-1); uv=np.stack([np.repeat(xi[:,None],nt+1,1),np.repeat(us[None],nu+1,0)],-1)
# uclar: iceri donen yumusak agiz, icinde sarim katlari
def uc(i,yon):
    H0=v[i]; mrk=np.array([0,cx[i],0]); rs_=[];us_=[]
    for t in np.linspace(0,1,26)[1:]:
        k_=1-.97*t; ad_=.10*math.sin(min(1,t*3)*math.pi/2)-.42*max(0,t-.18)+.07*math.cos(t*2*math.pi*3.2)*(t>.2); sp=.07*np.cos(2*np.pi*(t*3.6)-ph)*(t>.15); p=np.stack([np.full(nt+1,XX[i])+yon*(ad_+sp),mrk[1]+(H0[:,1]-mrk[1])*k_,H0[:,2]*k_],-1); rs_.append(p); us_.append(np.stack([np.full(nt+1,abs((0 if i==0 else 1)-(.02+.1*t))),us],-1))
    return np.array(rs_),np.array(us_)
a1,b1=uc(0,-1); a2,b2=uc(nu,1); v=np.concatenate([a1[::-1],v,a2]); uv=np.concatenate([b1[::-1],uv,b2]); ns=len(v)
# kullanicinin fotografindaki ust yuz kameraya baksin
eg=math.radians(-34); c_,s2=math.cos(eg),math.sin(eg); v=np.stack([v[...,0],v[...,1]*c_+v[...,2]*s2*1,-v[...,1]*s2+v[...,2]*c_],-1); v[...,2]*=.95; zt=v[...,2].min(); v[...,2]=np.maximum(v[...,2],zt+.11+.02*np.sin(v[...,0]*2)); 
V=v.reshape(-1,3); f=[(i*(nt+1)+j,(i+1)*(nt+1)+j,(i+1)*(nt+1)+j+1,i*(nt+1)+j+1) for i in range(ns-1) for j in range(nt)]
f=[(a,d_,c,b_) for a,b_,c,d_ in f] if os.environ.get('TERS') else f
o=obj('rulo',V,f,m,uv.reshape(-1,2)); bmx=__import__('bmesh').new(); bmx.from_mesh(o.data); __import__('bmesh').ops.recalc_face_normals(bmx,faces=bmx.faces); bmx.to_mesh(o.data); bmx.free()
o.location=(.1,2.4,.81-V[:,2].min()-.015); o.rotation_euler=(0,0,math.radians(ACI)); RU=o
lv=[];lf=[]
for _ in range(5200):
    i=int(rng.integers(26,ns-26)) if rng.random()<.72 else int(rng.choice([rng.integers(14,34),rng.integers(ns-34,ns-14)])); j=int(rng.integers(2,nt-2)); p=v[i,j].copy(); t1=v[min(i+1,ns-1),j]-v[i-1,j]; t2=v[i,j+1]-v[i,j-1]; n=np.cross(t2,t1); n/=np.linalg.norm(n)+1e-9
    if n@np.array([0,p[1]-0,p[2]])<0: n=-n
    if p[2]<V[:,2].min()+.3: continue
    y_=rng.normal(size=3); y_-=n*(y_@n); y_/=np.linalg.norm(y_); L=min(.32,.05+rng.exponential(.05)); e=n*rng.uniform(.25,1)+y_*rng.uniform(.3,1.2); e/=np.linalg.norm(e); w_=rng.uniform(.0011,.002); yan=np.cross(e,n); yan/=np.linalg.norm(yan)+1e-9; kv_=rng.normal(size=3)*.35; c0=len(lv)
    for s_ in range(6): q_=p+e*L*s_/5+kv_*L*(s_/5)**2-n*L*.35*(s_/5)**2; lv+=[q_-yan*w_,q_+yan*w_]
    lf+=[(c0+2*s_,c0+2*s_+1,c0+2*s_+3,c0+2*s_+2) for s_ in range(5)]
ml,_,bl=mat('lif',Roughness=.4,Base_Color=(.9,.9,.89,1)); li_=obj('lif',lv,lf,ml); li_.location=RU.location; li_.rotation_euler=RU.rotation_euler; li_.visible_shadow=False
# fincan, tabagi ve kahve
FX,FY=-7.4,18.9; st=torna('altlik',[(0,.25),(2.6,.25),(3.4,.3),(4.2,.62),(6.6,1.12),(7.15,1.27),(7.2,1.34),(7.05,1.38),(6.5,1.28),(4.3,.86),(3.1,.55),(2.7,.5),(0,.5)][::-1],PO); st.location=(FX,FY,0)
fc_=torna('fincan',[(0,.0),(2.2,.0),(2.5,.05),(2.6,.32),(3.0,.75),(3.7,1.9),(4.1,3.4),(4.32,5.2),(4.42,6.05),(4.36,6.16),(4.24,6.1),(4.1,5.2),(3.87,3.4),(3.45,2.0),(2.7,1.0),(1.8,.62),(0,.55)][::-1],PO); fc_.location=(FX,FY,.52)
kv=[];ku=28;kt=20
for i in range(ku+1):
    s_=i/ku; a_=math.pi*(1.05*s_-.52); c=np.array([4.05+2.15*max(0,math.cos(a_))**.8,0,3.55+1.72*math.sin(a_)]); kv.append(c)
kv=np.array(kv); tg=np.gradient(kv,axis=0); tg/=np.linalg.norm(tg,axis=1)[:,None]; v2=[]
for c,t_ in zip(kv,tg):
    n1=np.array([0,1.,0]); n2=np.cross(t_,n1)
    for j in range(kt): a_=2*math.pi*j/kt; v2.append(c+n1*.42*math.cos(a_)+n2*.24*math.sin(a_))
kp=obj('kulp',v2,[(i*kt+j,i*kt+(j+1)%kt,(i+1)*kt+(j+1)%kt,(i+1)*kt+j) for i in range(ku) for j in range(kt)],PO); kp.location=fc_.location; kp.rotation_euler=(0,0,math.radians(-28))
R=4.13; KZ=4.98; m,T,b=mat('kahve',Roughness=.035); b.inputs['IOR'].default_value=1.34; b.inputs['Coat Weight'].default_value=0
N=T.nodes; c=N.new('ShaderNodeTexCoord'); le=N.new('ShaderNodeVectorMath'); le.operation='LENGTH'; T.links.new(c.outputs['Object'],le.inputs[0]); g1=gurultu(T,.9,5,c.outputs['Object']); g2=gurultu(T,3.2,6,c.outputs['Object'])
def ma(op,a,b_,cc=None):
    n=N.new('ShaderNodeMath'); n.operation=op
    for i,z_ in enumerate((a,b_,cc)):
        if z_ is None: continue
        if isinstance(z_,(int,float)): n.inputs[i].default_value=z_
        else: T.links.new(z_,n.inputs[i])
    return n.outputs[0]
yk=ma('ADD',ma('DIVIDE',le.outputs['Value'],R),ma('ADD',ma('MULTIPLY',ma('SUBTRACT',g1,.5),.16),ma('MULTIPLY',ma('SUBTRACT',g2,.5),.07))); cr=N.new('ShaderNodeValToRGB'); E=cr.color_ramp.elements; E[0].position=.70; E[0].color=lin('#140803'); E[1].position=1.06; E[1].color=lin('#8a5a30'); e_=E.new(.88); e_.color=lin('#2a1207'); e_=E.new(.965); e_.color=lin('#5c3417'); T.links.new(yk,cr.inputs[0]); T.links.new(cr.outputs[0],b.inputs['Base Color'])
ro=N.new('ShaderNodeMapRange'); ro.inputs[1].default_value=.82; ro.inputs[2].default_value=1.02; ro.inputs[3].default_value=.03; ro.inputs[4].default_value=.38; T.links.new(yk,ro.inputs[0]); T.links.new(ro.outputs[0],b.inputs['Roughness']); tumsek(T,gurultu(T,.35,1,c.outputs['Object']),.02,.25,b)
ha=[0]+list(np.linspace(.4,R-.35,16))+list(np.linspace(R-.3,R+.02,10)); kh=torna('kahve',[(r_,.10*math.exp(-(R-r_)/.09)) for r_ in ha][::-1],m,120); kh.location=(FX,FY,.52+KZ)
mb,T,b=mat('kabarcik',Roughness=.05,Base_Color=lin('#8a5a30')); b.inputs['Transmission Weight'].default_value=.75; b.inputs['IOR'].default_value=1.2; bv=[];bf=[]
ymk=[(3.4,2.2),(1.2,.9),(5.1,1.1)]
for _ in range(95):
    a0,ya=ymk[rng.choice(3,p=[.55,.2,.25])]; a_=a0+rng.normal()*.28*ya; rb=min(.16,.028+rng.exponential(.028)); d_=R-rb*.8-abs(rng.exponential(.10)); c0=len(bv)
    for i in range(6):
        for j in range(12): p1=math.pi/2*i/5; p2=2*math.pi*j/12; bv.append((d_*math.cos(a_)+rb*math.cos(p1)*math.cos(p2),d_*math.sin(a_)+rb*math.cos(p1)*math.sin(p2),.04+rb*.7*math.sin(p1)))
    bf+=[(c0+i*12+j,c0+i*12+(j+1)%12,c0+(i+1)*12+(j+1)%12,c0+(i+1)*12+j) for i in range(5) for j in range(12)]
o=obj('kabarcik',bv,bf,mb); o.location=kh.location
paket('divan2',17,1.62,ACI,.3,-14.6,.02)
pf=D.materials['film'].node_tree; pb=pf.nodes['Principled BSDF']; pb.inputs['Roughness'].default_value=.36; pb.inputs['Coat Weight'].default_value=.35; pb.inputs['Coat Roughness'].default_value=.22; pb.inputs['Coat IOR'].default_value=1.45
for n_ in pf.nodes:
    if n_.type=='BUMP': n_.inputs['Distance'].default_value=.075
q=al('brass_candleholders',{'brass_candleholder_01':None}); sam=q['brass_candleholder_01']; sam.location=(9.6,20.6,0); sam.scale=(.62,)*3
print([(m.name,) for m in sam.data.materials]); _z={}
for p in sam.data.polygons:
    for q_ in p.vertices: _z.setdefault(sam.data.materials[p.material_index].name,[]).append(sam.data.vertices[q_].co.z)
print({k:(min(z_),max(z_),len(z_)) for k,z_ in _z.items()})
KZN=20.5
for v_ in sam.data.vertices:
    if v_.co.z>KZN: v_.co.z=KZN+(v_.co.z-KZN)*.68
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
am=D.materials.new('alev'); am.use_nodes=True; an_=am.node_tree; an_.nodes.clear(); ou=an_.nodes.new('ShaderNodeOutputMaterial'); em=an_.nodes.new('ShaderNodeEmission'); tr=an_.nodes.new('ShaderNodeBsdfTransparent'); mx=an_.nodes.new('ShaderNodeMixShader'); lw=an_.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.35; cr=an_.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(1,.80,.42,1); cr.color_ramp.elements[1].color=(1,.30,.04,1); cr.color_ramp.elements[1].position=.8; em.inputs[1].default_value=5
an_.links.new(lw.outputs[1],cr.inputs[0]); an_.links.new(cr.outputs[0],em.inputs[0]); an_.links.new(lw.outputs[1],mx.inputs[0]); an_.links.new(em.outputs[0],mx.inputs[1]); an_.links.new(tr.outputs[0],mx.inputs[2]); an_.links.new(mx.outputs[0],ou.inputs[0]); al2.data.materials.append(am); alp=Vector((sam.location.x,sam.location.y,tz+1.2))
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

w=D.worlds.new('w'); S.world=w; w.use_nodes=True; T=w.node_tree; bg=T.nodes['Background']; tc=T.nodes.new('ShaderNodeTexCoord'); mp=T.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.radians(float(os.environ.get('DON','60')))); en=T.nodes.new('ShaderNodeTexEnvironment'); en.image=D.images.load(os.getcwd()+'/m/hotel_room.hdr'); T.links.new(tc.outputs['Generated'],mp.inputs[0]); T.links.new(mp.outputs[0],en.inputs[0]); ren=T.nodes.new('ShaderNodeVectorMath'); ren.operation='MULTIPLY'; hh=T.nodes.new('ShaderNodeHueSaturation'); hh.inputs['Saturation'].default_value=.35; T.links.new(en.outputs[0],hh.inputs['Color']); T.links.new(hh.outputs[0],ren.inputs[0]); T.links.new(ren.outputs[0],bg.inputs[0])
ca=D.cameras.new('k'); ca.lens=78; ca.sensor_fit='VERTICAL'; ca.sensor_height=36; o=D.objects.new('k',ca); he=Vector((0,8.8,0)); yu=math.radians(47); o.location=he+Vector((0,-math.cos(yu),math.sin(yu)))*float(os.environ.get('UZ','112')); o.rotation_euler=(he-o.location).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o); S.camera=o; ca.dof.use_dof=True; ca.dof.focus_distance=(Vector((0,-3.,1.5))-o.location).dot((he-o.location).normalized()); ca.dof.aperture_fstop=.085; ca.dof.aperture_blades=9
S.render.engine='CYCLES'; C=S.cycles; C.samples=sp; C.use_denoising=True; C.device='CPU'; C.use_adaptive_sampling=True; C.adaptive_threshold=.02 if IS=="sabit" else .05; C.max_bounces=7 if IS=="sabit" else 4; C.transparent_max_bounces=12; C.caustics_reflective=False; C.caustics_refractive=False; C.sample_clamp_indirect=6; S.render.resolution_x=sx; S.render.resolution_y=sy; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'
S.render.use_persistent_data=True
ren.inputs[1].default_value=(1,1,1)
