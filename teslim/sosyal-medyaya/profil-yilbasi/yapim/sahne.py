# sahne.py SAHNE CIKTI SMP : profil ekraninin onunde uc boyutlu paketler (1 ekran genisligi = .409 m)
import sys,re
SAH,CK,SM=sys.argv[1:4]
q=open('/tmp/claude-0/s/063606834060/scratchpad/agac/agac.py').read()
def ar(a,b): return q[q.index(a):q.index(b)]
kod=q[:q.index('YER=[]')].replace("D=SC+'agac/d/'","D='/dev/shm/pr/d/'").replace("KL,CK,SM,YU=sys.argv[1:5]","KL,CK,SM,YU='0',sys.argv[2],sys.argv[3],(sys.argv+['100'])[4]")
exec(kod); exec(ar('# ---- LED dizisi','NL=600')); exec(ar('# ---- toplar','def dis(')); exec(ar('# ---- paketler','# ---- duraklar')); exec(ar('def lam(','ANA=')); KVM=mal('kv',(0,0,0),1,0,0,(1,.42,.09),7.); exec(ar('def kart(sc)','KRM=')); KRM=kart(1.)
import mathutils; k=.409/1080; koyu=SAH in('d','e'); R=np.random.default_rng(5)
def P(px,py,y=-.02): return Vector(((px-540)*k,y,(960-py)*k))
s.render.film_transparent=True
bpy.ops.mesh.primitive_plane_add(size=3,rotation=(math.pi/2,0,0)); du=bpy.context.object; du.is_shadow_catcher=True
# ---- cam dali celengi
def celenk(f,n,on=1.,sc=.30):    # f(u)->(px,py)
    for i in range(n):
        u=(i+R.random()*.6)/n
        if u>on: continue
        a=np.array(f(u)); b_=np.array(f(min(1,u+.01))); si=1 if i%2 else -1; d=(b_-a)*si; an=math.atan2(-d[1],d[0]); o=obj('dal',DL[i%6]); sk=sc*R.uniform(.8,1.15); o.location=P(a[0]-si*30,a[1]+R.normal(0,7),-.012-R.random()*.016)
        o.matrix_world=Matrix.LocRotScale(o.location,Euler((R.uniform(0,6.28),0,0)).to_matrix().to_4x4().to_quaternion(),Vector((1,1,1)))
        yn=mathutils.Matrix.Rotation(-(an+R.normal(0,.22)),4,'Y')@mathutils.Matrix.Rotation(R.normal(.12,.2),4,'Z')@mathutils.Matrix.Rotation(R.uniform(0,6.28),4,'X'); o.matrix_world=Matrix.Translation(P(a[0]-si*30,a[1]+R.normal(0,8),-.010-R.random()*.014))@yn@Matrix.Scale(sk,4)
YAN=[]
def isik(f,n,on=1.,yan=1.):
    pts=[]
    for i in range(n):
        u=(i+.5)/n
        if u>on: break
        a=f(u); p=P(a[0]+R.normal(0,8),a[1]+34*math.sin(i*1.9)+R.normal(0,8),-.040-.004*math.sin(i*2.3)); pts.append(p); o=obj('led',AMP); o.location=p+Vector((0,0,-.003)); o.scale=(.0017,.0017,.0032); o.rotation_euler=(R.normal(0,.5),R.normal(0,.5),0); o.color=(yan,yan,yan,1); YAN.append(p)
    if len(pts)>3:
        A=np.array(pts); t=np.linspace(0,len(A)-1,len(A)*5); v,g=tup(np.stack([np.interp(t,np.arange(len(A)),A[:,j]) for j in range(3)],1),.0007,5); obj('tel',ag('t',v,g,TEL))
def as_(ad,px,py,W,ust,sal=0.,don=0.,y=-.03,yat=0.):    # ipi celenkten gelen paket; ust: ipin baslangic py
    ip=(py-ust)*k-(W*k)*.29; K=paket(ad,P(px,py,y),-math.pi/2+don,W*k,max(.02,ip)); K.rotation_euler=(yat,sal,don); return K
def topu(px,py,r,tip,ust,y=-.03): o=top(P(px,py,y),r*k,tip,(py-ust)*k-r*k*1.18); return o
def yay(u): return (-60+1200*u, 30+130*(1-(2*u-1)**2))
def yay2(u): return (-60+1200*u, 70+120*(1-(2*u-1)**2)+14*math.sin(u*19))
def ustu(px): return yay((px+60)/1200)[1]+20
def karlar(n,mx,my,yay_,ol=(8,20)):
    for i in range(n): o=obj('kr',KRM); a=R.uniform(0,6.28); d=abs(R.normal(0,yay_))+60; o.location=P(mx+math.cos(a)*d,my-math.sin(a)*d,-R.uniform(.02,.14)); o.scale=(R.uniform(*ol)*k,)*3; o.rotation_euler=(R.normal(0,.7),R.uniform(0,6),R.normal(0,.7))
HL=None
if SAH=='b':
    HL=paket('hl',P(455,590,-.055),-math.pi/2,430*k,.02); karlar(46,330,560,170); KL_=HL
elif SAH=='c':
    on=.70; celenk(yay,150,on); isik(yay2,60,on,.04); HL=paket('hl',P(840,330,-.075),-math.pi/2,400*k,.02); 
    for a in ((90,330,40,'k'),(330,420,30,'a')): topu(a[0],a[1],a[2],a[3],ustu(a[0]))
    as_('divan',220,560,330,ustu(220),-.10,.12) if 0 else None
elif SAH in('d','e'):
    celenk(yay,210); isik(yay2,84,1.,1.); z=(1 if SAH=='d' else 0)
    if SAH=='d': L_=[('divan',480,640,345,.045,.10),('mehmet',868,560,320,-.05,-.14),('garson',848,900,330,.055,-.08),('cotto',212,845,320,-.05,.16),('vom',530,1030,345,-.045,.08),('sahan',858,1245,320,.05,-.12),('ajlan',205,1215,320,.04,.12)]
    else: L_=[('divan',150,560,300,.05,.2),('mehmet',930,600,300,-.06,-.2),('cotto',140,1330,300,-.05,.2),('sahan',930,1370,300,.05,-.2)]
    for i,(ad,x,y_,W,sa,do) in enumerate(L_): as_(ad,x,y_,W,ustu(x),sa,do,-.050+.032*max(0,min(1,(y_-540)/650)))
    for x,y_,r,t in ((70,560,46,'k'),(300,450,34,'a'),(672,440,38,'k'),(1040,800,30,'a'),(40,960,30,'a'),(545,1290,44,'k'),(1040,1080,28,'k')): topu(x,y_,r,t,ustu(x))
    if SAH=='e': BU=as_('sira',540,920,690,ustu(540),.03,-.05,-.12); [setattr(c,'scale',(.62,)*3) for c in BU.children if c.name.startswith('fy')]
elif SAH=='f': HL=paket('hl',P(330,600,-.055),-math.pi/2,330*k,.02); karlar(30,250,560,130)
if HL:
    rz_={'b':-.52,'c':.16,'f':.9}[SAH]; HL.rotation_euler=(-.10,rz_,{'b':.32,'c':-.35,'f':-.3}[SAH])
r1.color_ramp.elements[0].color=(.010,.045,.016,1); r1.color_ramp.elements[1].color=(.030,.105,.034,1); r1.color_ramp.elements[2].color=(.060,.165,.050,1)
# ---- isik ve kamera
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; N,L=w.node_tree.nodes,w.node_tree.links; bg=N['Background']; ev=N.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load(SC+'agac/d/oda.hdr'); hs=N.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=.9 if koyu else .25; L.new(ev.outputs[0],hs.inputs['Color']); L.new(hs.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.30 if koyu else .62
A=lam('AREA',2.0 if koyu else 4.6,(1,.80,.58) if koyu else (1,.97,.93),.45 if koyu else .8); A.location=(-.45,-.85,.75); A.rotation_euler=(Vector((0,0,0))-A.location).to_track_quat('-Z','Y').to_euler()
if koyu:
    for i in range(0,len(YAN),7): l=lam('POINT',.030,(1,.55,.20),.012); l.location=YAN[i]+Vector((0,-.02,-.02))
    b2=lam('AREA',1.1,(1,.62,.30),.3); b2.location=(.4,-.5,-.35); b2.rotation_euler=(Vector((0,0,0))-b2.location).to_track_quat('-Z','Y').to_euler()
cd=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cd); C.link(co); s.camera=co; cd.sensor_fit='HORIZONTAL'; cd.sensor_width=36; co.location=(0,-1.5,0); co.rotation_euler=(math.pi/2,0,0); cd.lens=36/(.409/1.5); cd.clip_start=.01
s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.filepath=CK
bpy.ops.render.render(write_still=True)
