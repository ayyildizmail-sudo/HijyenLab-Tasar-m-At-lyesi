# agac.py KARELER CIKTI SMP YUZDE : tek plan yilbasi agaci (metre, z yukari)
import bpy,math,sys,random,numpy as np
from mathutils import Vector,Euler,Matrix
SC='/tmp/claude-0/s/063606834060/scratchpad/'; D=SC+'agac/d/'; KL,CK,SM,YU=sys.argv[1:5]
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; cy=s.cycles; cy.samples=int(SM); cy.use_denoising=True; cy.max_bounces=3; cy.diffuse_bounces=1; cy.glossy_bounces=2; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.transparent_max_bounces=6; cy.sample_clamp_indirect=4; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; s.render.threads_mode='FIXED'; s.render.threads=2; s.render.use_persistent_data=True
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1080,1920,int(YU); s.view_settings.view_transform='Standard'; FPS=24; R=np.random.default_rng(27); C=s.collection.objects
def yum(t,a,b): u=min(1,max(0,(t-a)/(b-a))); return u*u*(3-2*u)
def obj(n,me,par=None): o=bpy.data.objects.new(n,me); C.link(o); o.parent=par; return o
def ag(n,V,F,mats,uv=None,mi=None,sm=True):
    V=np.asarray(V,'f4'); F=np.asarray(F,'i4'); me=bpy.data.meshes.new(n); me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(0,F.size,F.shape[1])); me.polygons.foreach_set('use_smooth',[sm]*len(F))
    if mi is not None: me.polygons.foreach_set('material_index',np.asarray(mi,'i4'))
    if uv is not None: l=me.uv_layers.new(); l.data.foreach_set('uv',np.asarray(uv,'f4')[F.ravel()].ravel())
    me.update(); me.validate()
    for m in (mats if isinstance(mats,list) else [mats]): me.materials.append(m)
    return me
def mal(n,c,r,met=0,coat=0,em=None,eg=1,sheen=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=met; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.03; b.inputs['Sheen Weight'].default_value=sheen
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=eg
    return m
def tup(P,r,n=5):   # P boyunca ince boru
    P=np.asarray(P,'f8'); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1)[:,None]+1e-12; up=np.array([0.,0,1.]); A=np.cross(T,up); k=np.linalg.norm(A,axis=1)<1e-3; A[k]=[1,0,0]; A/=np.linalg.norm(A,axis=1)[:,None]; B=np.cross(T,A); r=np.broadcast_to(np.asarray(r,'f8'),(len(P),)); th=np.arange(n)*2*math.pi/n
    V=(P[:,None]+(A[:,None]*np.cos(th)[None,:,None]+B[:,None]*np.sin(th)[None,:,None])*r[:,None,None]).reshape(-1,3); F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(P)-1) for j in range(n)]; return V,np.array(F)
# ---- igne yaprakli dal
IG=bpy.data.materials.new('igne'); IG.use_nodes=True; N,L=IG.node_tree.nodes,IG.node_tree.links; b=N['Principled BSDF']; b.inputs['Roughness'].default_value=.42; b.inputs['Specular IOR Level'].default_value=.6
ge=N.new('ShaderNodeObjectInfo'); uvn=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); L.new(uvn.outputs['UV'],sp.inputs[0]); r1=N.new('ShaderNodeValToRGB'); e=r1.color_ramp.elements; e[0].color=(.020,.072,.026,1); e[1].color=(.095,.215,.070,1); x_=e.new(.5); x_.color=(.042,.125,.044,1); L.new(sp.outputs[0],r1.inputs[0]); L.new(r1.outputs[0],b.inputs['Base Color'])
GOV=mal('dal',(.045,.026,.014),.9); TEL=mal('tel',(.008,.022,.010),.5)
def dal(sd,L_=.34):
    r=np.random.default_rng(sd); V=[];F=[];M=[];U=[]; nv=0
    n=18; x=np.linspace(0,1,n); ana=np.c_[x*L_,.012*np.sin(x*3+sd)*x,-.045*x**1.6+.022*np.sin(x*4+sd)*x]; dl=[(ana,.0030*(1-.7*x)+.0006)]
    for i in range(20):
        u=.10+.86*i/19; p=np.array([np.interp(u,x,ana[:,k]) for k in range(3)]); si=1 if i%2 else -1; bo=(.125*(1-.72*u)+.018)*r.uniform(.8,1.15); a=si*math.radians(r.uniform(42,58)); q=np.linspace(0,1,7)[:,None]; d=np.array([math.cos(a),math.sin(a),r.uniform(-.10,.22)]); dl.append((p+d*bo*q+np.array([.25*bo,0,-.10*bo])*q**2,np.linspace(.0016,.0005,7)))
    for P,rr in dl:
        v,f=tup(P,rr,5); V.append(v); F.append(f+nv); M.append(np.ones(len(f))); U.append(np.zeros((len(v),2))); nv+=len(v)
        se=np.linalg.norm(np.diff(P,axis=0),axis=1).sum(); k=int(se*2000); u=r.random(k); idx=np.linspace(0,1,len(P)); p=np.stack([np.interp(u,idx,P[:,j]) for j in range(3)],1); T=np.gradient(P,axis=0); t=np.stack([np.interp(u,idx,T[:,j]) for j in range(3)],1); t/=np.linalg.norm(t,axis=1)[:,None]
        th=r.random(k)*6.283; A=np.cross(t,[0,0,1.]); A/=np.linalg.norm(A,axis=1)[:,None]+1e-9; B=np.cross(t,A); rd=A*np.cos(th)[:,None]+B*np.sin(th)[:,None]; eg=np.radians(r.uniform(38,68,k)); dd=t*np.cos(eg)[:,None]+rd*np.sin(eg)[:,None]; dd[:,2]+=.10; ln=r.uniform(.012,.020,k)*(1-.25*u); yan=np.cross(dd,r.normal(0,1,(k,3))); yan/=np.linalg.norm(yan,axis=1)[:,None]; w=.00075
        a=p; m1=p+dd*(ln*.45)[:,None]+yan*w; m2=p+dd*(ln*.45)[:,None]-yan*w; uc=p+dd*ln[:,None]+np.array([0,0,-.0012]); V.append(np.stack([a,m1,uc,m2],1).reshape(-1,3)); F.append(np.arange(k*4).reshape(-1,4)+nv); M.append(np.zeros(k)); c=r.random(k)*.6+.4*u; U.append(np.repeat(np.c_[c,c],4,0)); nv+=k*4
    return ag('dal',np.concatenate(V),np.concatenate(F),[IG,GOV],np.concatenate(U),np.concatenate(M),False)
DL=[dal(i) for i in range(6)]
ZT,ZB=2.02,.34
def rz(z): return .70*max(0.,(ZT-z)/(ZT-ZB))**.86+.015
YER=[]
n=620
for i in range(n):
    u=(i+.5)/n; z=ZB+(ZT-ZB)*(1-math.sqrt(1-u*.985)); a=i*2.39996+R.normal(0,.15); r=rz(z);  sc=min(1.25,max(.30,r/.52))*R.uniform(.88,1.12); ic=max(0,r-.33*sc); lo=(math.cos(a)*ic,math.sin(a)*ic,z+.03); eg=math.radians(-8+58*max(0,(z-1.35)/.67)**1.3+R.normal(0,6)); ro=(R.normal(0,.35),-eg,a+R.normal(0,.12)); sk=(sc,sc*R.choice([-1,1]),sc); YER.append((i%6,Matrix.LocRotScale(Vector(lo),Euler(ro),Vector(sk))))

for i in range(150):
    z=1.42+.56*(i+.5)/150; a=i*2.39996+R.normal(0,.2); r=rz(z); sc=max(.26,(r+.03)/.36)*R.uniform(.9,1.1); eg=math.radians(6+50*((z-1.42)/.56)**1.4+R.normal(0,7)); YER.append((i%6,Matrix.LocRotScale(Vector((0,0,z-.02)),Euler((R.normal(0,.5),-eg,a)),Vector((sc,sc,sc)))))
def topla():
    VV=[];FF=[];MM=[];UU=[];nv=0; DT=[]
    for me in DL:
        v=np.empty(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',v); f=np.empty(len(me.loops),'i4'); me.loops.foreach_get('vertex_index',f); m=np.empty(len(me.polygons),'i4'); me.polygons.foreach_get('material_index',m); u=np.empty(len(me.loops)*2,'f4'); me.uv_layers[0].data.foreach_get('uv',u); uv=np.zeros((len(v)//3,2),'f4'); uv[f]=u.reshape(-1,2); DT.append((v.reshape(-1,3),f.reshape(-1,4),m,uv))
    for k,M in YER:
        v,f,m,uv=DT[k]; A=np.array(M,'f4'); VV.append(v@A[:3,:3].T+A[:3,3]); FF.append(f+nv); MM.append(m); UU.append(uv); nv+=len(v)
    obj('agac',ag('agac',np.concatenate(VV),np.concatenate(FF),[IG,GOV],np.concatenate(UU),np.concatenate(MM),False))
topla()
v,f=tup(np.c_[np.zeros(12),np.zeros(12),np.linspace(0,2.0,12)],np.linspace(.030,.005,12),10); obj('govde',ag('g',v,f,GOV)); IC=mal('ic',(.004,.009,.005),1.)
zz=np.linspace(ZB+.05,1.55,14); v,f=tup(np.c_[0*zz,0*zz,zz],[max(.01,rz(q)*.42*(1-(q/1.6)**6)) for q in zz],20); obj('ic',ag('ic',v,f,IC))
# ---- LED dizisi
LM=bpy.data.materials.new('led'); LM.use_nodes=True; N,L=LM.node_tree.nodes,LM.node_tree.links; b=N['Principled BSDF']; b.inputs['Base Color'].default_value=(.8,.6,.35,1); b.inputs['Roughness'].default_value=.15; b.inputs['Emission Color'].default_value=(1,.50,.14,1); oi=N.new('ShaderNodeObjectInfo'); sx=N.new('ShaderNodeSeparateColor'); L.new(oi.outputs['Color'],sx.inputs[0]); ml=N.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=26; L.new(sx.outputs[0],ml.inputs[0]); L.new(ml.outputs[0],b.inputs['Emission Strength']); LM.cycles.emission_sampling='NONE'; b.inputs['Base Color'].default_value=(.42,.25,.10,1)
bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=8,radius=1); o0=bpy.context.object; bpy.ops.object.shade_smooth(); AMP=o0.data; AMP.materials.append(LM); o0.hide_render=True
NL=600; ul=np.linspace(0,1,NL); zl=ZB+.03+(1.93-ZB)*(1-np.sqrt(1-ul*.97)); al=np.cumsum(.062/np.array([rz(z)*.93+.03 for z in zl])); LP=np.stack([np.array([math.cos(a)*(rz(z)*.95+.02+dr),math.sin(a)*(rz(z)*.95+.02+dr),z+dz]) for a,z,dr,dz in zip(al,zl,R.normal(0,.014,NL),R.normal(0,.016,NL))]); LED=[]
from numpy import interp
q=np.linspace(0,NL-1,NL*4); v,f=tup(np.stack([interp(q,np.arange(NL),LP[:,k]) for k in range(3)],1)+np.c_[np.zeros(len(q)),np.zeros(len(q)),-.006*np.sin((q%1)*math.pi)],.0009,4); obj('tel',ag('t',v,f,TEL))
for p in LP: o=obj('led',AMP); o.location=p+np.array([0,0,.005]); o.scale=(.0032,.0032,.0058); o.rotation_euler=(R.normal(0,.5),R.normal(0,.5),0); LED.append(o)
# ---- toplar
ALT=mal('altin',(.95,.58,.17),.16,1.); ALTm=mal('altinm',(.90,.55,.17),.38,1.); KIR=mal('kir',(.56,.006,.010),.07,.85,1.); KIRm=mal('kirm',(.42,.008,.012),.34,.6); KAP=mal('kapak',(.95,.66,.25),.22,1.); IP=mal('ip',(.85,.55,.18),.4,.8)
bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=40,radius=1); o0=bpy.context.object; bpy.ops.object.shade_smooth(); TOP=o0.data; o0.hide_render=True; TOPm={}
for k,m in dict(a=ALT,am=ALTm,k=KIR,km=KIRm).items(): t=TOP.copy(); t.materials.append(m); TOPm[k]=t
v,f=tup([(0,0,.96),(0,0,1.0),(0,0,1.18),(0,0,1.19)],[.23,.24,.22,.02],20); KPM=ag('kp',v,f,KAP)
def top(p,r,tip,ip=.05): o=obj('top',TOPm[tip]); o.location=p; o.scale=(r,)*3; k=obj('kp',KPM,o); v,f=tup([(0,0,1.18),(0,0,1.18+ip/r)],.0006/r,4); obj('ip',ag('ip',v,f,IP),o); return o
def dis(a,z,ek=0): r=rz(z)+ek; return Vector((math.cos(a)*r,math.sin(a)*r,z))
# ---- paketler
def paketm(ad):
    m=bpy.data.materials.new(ad); m.use_nodes=True; N,L=m.node_tree.nodes,m.node_tree.links; b=N['Principled BSDF']
    def im(e,cs): t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(D+ad+e+'.png'); t.image.colorspace_settings.name=cs; return t
    c=im('_renk','sRGB'); f=im('_yaldiz','Non-Color'); k=im('_kabart','Non-Color'); mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(f.outputs[0],mx.inputs[0]); L.new(c.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(.98,.62,.20,1); L.new(mx.outputs[2],b.inputs['Base Color']); L.new(f.outputs[0],b.inputs['Metallic']); r=N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=.36; r.inputs['To Max'].default_value=.20; L.new(f.outputs[0],r.inputs[0]); L.new(r.outputs[0],b.inputs['Roughness']); bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.55; bu.inputs['Distance'].default_value=.0012; L.new(k.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal']); b.inputs['Coat Weight'].default_value=.25; b.inputs['Coat Roughness'].default_value=.18
    a=im('_alfa','Non-Color'); L.new(a.outputs[0],b.inputs['Alpha']); return m,c.image.size[0],c.image.size[1]
FY_K=mal('kadife',(.36,.004,.010),.62,0,0,sheen=.8); FY_A=mal('fa',(.95,.60,.20),.28,1.)
def serit(P,w,yan):    # P(n,3) egri, yan(n,3) genislik yonu
    n=len(P); k=5; V=[];F=[];M=[]
    for j,q in enumerate(np.linspace(-1,1,k)): V.append(P+yan*(w*q)[:,None])
    V=np.stack(V,1).reshape(-1,3)
    for i in range(n-1):
        for j in range(k-1): F.append((i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1)); M.append(0)
    return V,np.array(F),M
def fiyonk(sc=1.):
    V=[];F=[];nv=0
    for si in(-1,1):
        u=np.linspace(0,1,26); a=u*2*math.pi; P=np.c_[si*(.019*(1-np.cos(a))/2*1.1+.001),-.004-.0065*np.sin(a)-.002*np.sin(a/2),.0055*np.sin(a/2)+.004*np.sin(a)]; w=.0030+.0050*np.sin(a/2)**.8; y=np.tile([0.,.15,1.],(26,1)); v,f,_=serit(P,w,y); V.append(v);F.append(f+nv);nv+=len(v)
        u=np.linspace(0,1,14); P=np.c_[si*(.002+.016*u+.003*np.sin(u*4)),-.005-.003*np.sin(u*5),-.002-.030*u]; w=.0028+.0030*u; y=np.tile([1.,0.1,si*.45],(14,1)); v,f,_=serit(P,w,y); V.append(v);F.append(f+nv);nv+=len(v)
    me=ag('fy',np.concatenate(V)*sc,np.concatenate(F),FY_K); so=me; o=obj('fy',so); md=o.modifiers.new('s','SOLIDIFY'); md.thickness=.0005; d=obj('dg',TOPm['a'],o); d.scale=(.0036*sc,.0030*sc,.0036*sc); d.location=(0,-.0065*sc,.001); return o
PK={}
def paket(ad,p,yon,W=.125,ip=.055):    # yon: bakan yon acisi; donme noktasi ipin ust ucu
    m,w,h=PK.get(ad) or paketm(ad); PK[ad]=(m,w,h); H=W*h/w; nx,ny=72,44; X,Z=np.meshgrid(np.linspace(-1,1,nx),np.linspace(-1,1,ny)); kn=np.clip((1-abs(X))/.20,0,1); dk=np.clip((1-abs(Z))/.32,0,1); T=.0048*(kn*kn*(3-2*kn))*(1-(1-dk)**2.2)+.0004; T=T*(1+.05*np.sin(X*5+Z*3)); V=[];uv=[]
    for sg in(-1,1): V.append(np.stack([X*W/2,sg*T,Z*H/2],-1).reshape(-1,3)); uv.append(np.stack([X/2+.5 if sg<0 else .5-X/2,Z/2+.5],-1).reshape(-1,2))
    F=[(i*nx+j,i*nx+j+1,(i+1)*nx+j+1,(i+1)*nx+j) for i in range(ny-1) for j in range(nx-1)]; F+=[(a+nx*ny,d+nx*ny,c+nx*ny,b+nx*ny) for a,b,c,d in F]; me=ag(ad,np.concatenate(V),F,m,np.concatenate(uv))
    K=bpy.data.objects.new('K',None); C.link(K); K.location=Vector(p)+Vector((0,0,H/2+ip)); K.rotation_mode='XYZ'; K['yon']=yon+math.pi/2; o=obj(ad,me,K); o.location=(0,0,-H/2-ip); fy=fiyonk(.74*W/.125); fy.parent=K; fy.location=(0,-.0035,-ip+.0075); v,f=tup([(0,0,.03),(0,0,-ip+.002)],.0006,5); obj('ip',ag('ip',v,f,IP),K); K.rotation_euler=(0,0,K['yon']); return K
# ---- duraklar: aci (derece), z
DR=[(-90,.66),(-18,.93),(58,1.18),(134,1.44)]; Pd=[]
for (a,z),e in zip(DR,(.075,.075,.085,.11)): Pd.append(dis(math.radians(a),z,e))
K1=paket('divan',Pd[0],math.radians(DR[0][0])); K2=paket('cotto',Pd[1],math.radians(DR[1][0])); a3=math.radians(DR[2][0]); tg=Vector((-math.sin(a3),math.cos(a3),0)); K3=paket('mehmet',Pd[2]+tg*-.045+Vector((0,0,-.028)),a3,.118); BT=top(Pd[2]+tg*.070+Vector((math.cos(a3)*-.01,math.sin(a3)*-.01,.075)),.052,'k',.06)
a4=math.radians(DR[3][0]); tg4=Vector((-math.sin(a4),math.cos(a4),0)); K4=paket('vom',Pd[3]+tg4*-.080+Vector((0,0,.050)),a4,.105); K5=paket('garson',Pd[3]+tg4*.075+Vector((0,0,.010)),a4+.05,.105); K6=paket('mov',Pd[3]+tg4*-.055+Vector((0,0,-.080)),a4-.05,.105)
# uzak cekimde gorunecek paketler ve toplar
BK=math.radians(250); DOL=[P.copy() for P in(Pd+[Pd[3]+tg4*.08,Pd[3]-tg4*.08])]; adl=['sahan','divan','ajlan','mehmet','vom','cotto','mov','garson','zehra']; j=0; KD=[]
for i in range(400):
    if j>=26: break
    z=ZB+.10+(1.62-ZB)*(1-math.sqrt(1-R.random()*.96)); a=BK+(R.uniform(-1.25,1.25) if j<19 else R.uniform(1.25,5.0)); p=dis(a,z,.045)
    if min((p-q).length for q in DOL)<.185 or min((p-q).length for q in Pd)<.27: continue
    DOL.append(p); KD.append((paket(adl[(j*4)%9],p,a+.35*(BK-a) if j<19 else a,.150 if j<19 else .118),R.random()*6)); j+=1
j=0
for i in range(1500):
    if j>=78: break
    z=ZB+.02+(1.80-ZB)*(1-math.sqrt(1-R.random()*.97)); a=R.random()*6.283; r=R.choice([.024,.030,.036,.018]); p=dis(a,z,.012)
    if min((p-q).length for q in DOL)<.105: continue
    DOL.append(p); top(p,r,R.choice(['a','k','k','am','km'])); j+=1
# ---- yildiz
V=[(0,-.034,0),(0,.034,0)]; [V.append((math.sin(k*math.pi/5)*(.095 if k%2==0 else .040),0,math.cos(k*math.pi/5)*(.095 if k%2==0 else .040))) for k in range(10)]; F=[(0,2+k,2+(k+1)%10) for k in range(10)]+[(1,2+(k+1)%10,2+k) for k in range(10)]; YM=mal('yildiz',(.98,.66,.24),.18,1.,0,(1,.55,.16),0.); YL=obj('yildiz',ag('y',V,F,YM,sm=False)); YL.location=(0,0,2.10); YL.rotation_euler=(0,0,BK+math.pi/2)
# ---- zemin ve hediyeler
def dokulu(n,tex,ol,karart=1.):
    m=bpy.data.materials.new(n); m.use_nodes=True; N,L=m.node_tree.nodes,m.node_tree.links; b=N['Principled BSDF']; tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/ol,)*3; L.new(tc.outputs['Object'],mp.inputs[0])
    for k,cs,g in(('Diffuse','sRGB','Base Color'),('Rough','Non-Color','Roughness')): t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(SC+f'tan/doku/{tex}_{k}.jpg'); t.image.colorspace_settings.name=cs; L.new(mp.outputs[0],t.inputs[0]); L.new(t.outputs[0],b.inputs[g])
    return m
obj('zem',ag('z',[(-6,-6,0),(6,-6,0),(6,6,0),(-6,6,0)],[(0,1,2,3)],dokulu('zm','dark_wood',1.1)))
HK=mal('hk',(.36,.006,.012),.45); HA=mal('ha',(.80,.52,.20),.35,.7); HB=mal('hb',(.74,.68,.58),.6); 
def hediye(x,y,w,d,h,rz_,m,mr):
    K=bpy.data.objects.new('H',None); C.link(K); K.location=(x,y,0); K.rotation_euler=(0,0,rz_)
    def kt(w,d,h,m): bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,h/2)); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(m); q=o.modifiers.new('b','BEVEL'); q.width=.003; q.segments=2; o.parent=K; return o
    kt(w,d,h,m); kt(.028,d+.003,h+.002,mr); kt(w+.003,.028,h+.002,mr); f=fiyonk(3.6); f.data.materials[0]=mr if mr!=HB else FY_K; f.parent=K; f.location=(0,0,h+.012); f.rotation_euler=(-.9,0,0)
for i,(da,r,w,d,h,m,mr) in enumerate(((-.62,.62,.26,.22,.17,HK,FY_A),(-.18,.78,.20,.20,.12,HB,FY_K),(.22,.66,.28,.20,.20,HA,FY_K),(.62,.72,.18,.18,.14,HK,FY_A),(.02,.50,.24,.24,.26,HK,FY_A),(-1.05,.60,.22,.22,.22,HB,FY_K),(1.02,.58,.24,.20,.16,HB,FY_K))): a=BK+da; hediye(math.cos(a)*r,math.sin(a)*r,w,d,h,a+R.normal(0,.3),m,mr)
# ---- oda isigi
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; N,L=w.node_tree.nodes,w.node_tree.links; bg=N['Background']; ev=N.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load(D+'oda.hdr'); tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); L.new(tc.outputs['Generated'],mp.inputs[0]); mp.inputs['Rotation'].default_value=(0,0,math.radians(200)); L.new(mp.outputs[0],ev.inputs[0]); hs=N.new('ShaderNodeMix'); hs.data_type='RGBA'; hs.blend_type='MULTIPLY'; hs.inputs[0].default_value=1; L.new(ev.outputs[0],hs.inputs[6]); hs.inputs[7].default_value=(1.,.78,.55,1); L.new(hs.outputs[2],bg.inputs[0])
lp=N.new('ShaderNodeLightPath'); mm=N.new('ShaderNodeMix'); mm.data_type='RGBA'; L.new(lp.outputs['Is Camera Ray'],mm.inputs[0]); L.new(hs.outputs[2],mm.inputs[6]); hk=N.new('ShaderNodeMix'); hk.data_type='RGBA'; hk.blend_type='MULTIPLY'; hk.inputs[0].default_value=1; L.new(hs.outputs[2],hk.inputs[6]); hk.inputs[7].default_value=(.42,.36,.36,1); L.new(hk.outputs[2],mm.inputs[7]); L.new(mm.outputs[2],bg.inputs[0])
BM=[mal('bk%d'%k,(0,0,0),1,0,0,c,g) for k,(c,g) in enumerate((((1,.50,.15),5.),((1,.30,.08),4.),((1,.12,.05),3.)))]
for m in BM: m.cycles.emission_sampling='NONE'
rb=np.random.default_rng(12)
for k in range(150):
    me=AMP.copy(); me.materials.clear(); me.materials.append(BM[int(rb.choice([0,0,0,1,1,2]))]); aa=BK+math.pi+rb.uniform(-1.15,1.15); dd=rb.uniform(2.2,3.6); o=obj('bk',me); o.location=(math.cos(aa)*dd,math.sin(aa)*dd,rb.uniform(.2,4.0)); o.scale=(.015,)*3
def lamba(n,tip,e,c,r): l=bpy.data.lights.new(n,tip); l.energy=e; l.color=c; 
def lam(tip,e,c,r=.02): l=bpy.data.lights.new('l',tip); l.energy=e; l.color=c; o=bpy.data.objects.new('l',l); C.link(o); o.visible_camera=False; o.visible_glossy=tip=='AREA'; (setattr(l,'shadow_soft_size',r) if tip=='POINT' else (setattr(l,'shape','RECTANGLE'),setattr(l,'size',r),setattr(l,'size_y',r*1.6))); return o
ANA=lam('AREA',0,(1,.84,.66),.5); KEN=lam('AREA',0,(.62,.76,1),.4); BOY=[lam('POINT',0,(1,.52,.18),.05) for _ in range(5)]; KISI=lam('POINT',0,(1,.62,.24),.012)
# ---- kivilcim, iz, altin kar taneleri
KVM=mal('kv',(0,0,0),1,0,0,(1,.42,.09),7.); KVM.cycles.emission_sampling='NONE'; kv0=AMP.copy(); kv0.materials.clear(); kv0.materials.append(KVM); KV=obj('kv',kv0); KV.scale=(.0042,)*3; IZ=[obj('iz',kv0) for _ in range(170)]; ir=np.random.default_rng(3); IZr=ir.normal(0,1,(170,3)); IZu=ir.random(170); TZ=[obj('tz',kv0) for _ in range(0)]
def kart(sc):
    V=[];F=[];nv=0
    for k in range(6):
        a=k*math.pi/3; d=np.array([math.cos(a),0,math.sin(a)]); y=np.array([-math.sin(a),0,math.cos(a)]); L_=[(0*d,d*1.,.07)]+[(d*p,d*(p+.26)+y*sg*.26,.055) for p in(.38,.62) for sg in(-1,1)]
        for p,q,wd in L_:
            e_=(q-p)/np.linalg.norm(q-p); n_=np.cross(e_,[0,1.,0]); V+= [p-n_*wd+np.array([0,sg*.05,0]) for sg in(-1,1)]+[p+n_*wd+np.array([0,sg*.05,0]) for sg in(-1,1)]+[q-n_*wd+np.array([0,sg*.05,0]) for sg in(-1,1)]+[q+n_*wd+np.array([0,sg*.05,0]) for sg in(-1,1)]; b=nv; F+=[(b,b+2,b+6,b+4),(b+1,b+5,b+7,b+3),(b,b+4,b+5,b+1),(b+2,b+3,b+7,b+6),(b+4,b+6,b+7,b+5)]; nv+=8
    return ag('kar',np.array(V)*sc,F,mal('karm',(1,.68,.25),.22,1.,0,(1,.55,.16),.35),sm=False)
KRM=kart(1.); KR=[obj('kr',KRM) for _ in range(64)]; kr=np.random.default_rng(6); KRr=kr.random((64,8))
# kamera
cd=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cd); C.link(co); s.camera=co; cd.sensor_fit='HORIZONTAL'; cd.dof.use_dof=True; cd.clip_start=.01
exec(open(SC+'agac/hareket.py').read())
if CK=='veri':
    from bpy_extras.object_utils import world_to_camera_view as W2
    n=int(KL); K=np.zeros((n,3)); I=np.zeros((n,170,4)); c=s.camera
    for f in range(n):
        kare(f/FPS); bpy.context.view_layer.update(); p=W2(s,c,KV.location); K[f]=(p.x,1-p.y,p.z)
        for i,o in enumerate(IZ):
            p=W2(s,c,o.location); I[f,i]=(p.x,1-p.y,o.scale[0],IZV[i])
    YZ=[tuple(W2(s,c,YL.location)) for _ in [0]]; np.savez(SC+'agac/veri.npz',K=K,I=I); sys.exit()
for f in ([int(x) for x in KL.split(',')] if ':' not in KL else range(*[int(x) for x in KL.split(':')])): kare(f/FPS); s.render.filepath=f'{CK}/{f:04d}.png'; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGB'; (None if __import__('os').path.exists(s.render.filepath) else bpy.ops.render.render(write_still=True))
