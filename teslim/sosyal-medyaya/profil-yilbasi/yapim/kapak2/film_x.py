# film.py KARELER(a:b:s|liste) KLASOR SMP YUZDE ; KARELER='dal0'/'dal1' : celenk katmani
import sys,re,os
KRL,CK0,SM,YU=sys.argv[1:5]; sys.argv=[sys.argv[0],'x','x.png',SM,YU]
src=open('/dev/shm/pr/sahne.py').read()
exec(src[:src.index('HL=None')].replace('SAH,CK,SM=sys.argv[1:4]',"SAH,SM='x',sys.argv[3]").replace("sys.argv[2],sys.argv[3]","'x',sys.argv[3]"))
from bisect import bisect_right
def cr(t,P):
    T=[p[0] for p in P]; Y=np.array([p[1:] for p in P],'f8'); h=np.diff(T); d=np.diff(Y,axis=0)/h[:,None]; m=np.zeros_like(Y)
    for i in range(1,len(T)-1):
        w1,w2=2*h[i]+h[i-1],h[i]+2*h[i-1]; ok=d[i-1]*d[i]>0; m[i][ok]=(w1+w2)/(w1/d[i-1][ok]+w2/d[i][ok])
    t=min(max(t,T[0]),T[-1]); i=min(max(bisect_right(T,t)-1,0),len(T)-2); u=(t-T[i])/h[i]; return Y[i]*(1+2*u)*(1-u)**2+m[i]*h[i]*u*(1-u)**2+Y[i+1]*u*u*(3-2*u)+m[i+1]*h[i]*u*u*(u-1)
CK=CK0; DAL=KRL.startswith('dal'); s.view_layers[0].use_pass_combined=True
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; N,L=w.node_tree.nodes,w.node_tree.links; bg=N['Background']; ev=N.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load(SC+'agac/d/oda.hdr'); hs=N.new('ShaderNodeHueSaturation'); L.new(ev.outputs[0],hs.inputs['Color']); L.new(hs.outputs[0],bg.inputs[0])
A1=lam('AREA',0,(1,.97,.93),.8); A2=lam('AREA',0,(1,.80,.58),.45); B2=lam('AREA',0,(1,.62,.30),.3)
for a_,l_ in((A1,(-.45,-.85,.75)),(A2,(-.45,-.85,.75)),(B2,(.4,-.5,-.35))): a_.location=l_; a_.rotation_euler=(-a_.location).to_track_quat('-Z','Y').to_euler()
PL=[]
for i in range(9): l=lam('POINT',0,(1,.55,.20),.012); l.location=P(*[60+120*i,(yay(.1+.1*i)[1]+60)],-.062); PL.append(l)
def gece(u):
    bg.inputs[1].default_value=.62*(1-u)+.30*u; hs.inputs['Saturation'].default_value=.25*(1-u)+.9*u; A1.data.energy=4.6*(1-u); A2.data.energy=2.0*u; B2.data.energy=1.1*u
    for l in PL: l.data.energy=.042*u
cd=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cd); C.link(co); s.camera=co; cd.sensor_fit='HORIZONTAL'; cd.sensor_width=36; co.location=(0,-1.5,0); co.rotation_euler=(math.pi/2,0,0); cd.lens=36/(.409/1.5); cd.clip_start=.01
s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
if DAL:
    u=int(KRL[3]); gece(u); celenk(yay,210); isik(yay2,84,1.,1. if u else .04); r1.color_ramp.elements[0].color=(.010,.045,.016,1); r1.color_ramp.elements[1].color=(.030,.105,.034,1); r1.color_ramp.elements[2].color=(.060,.165,.050,1)
    s.render.resolution_x=1800; cd.lens*=1080/1800; s.render.use_border=True; s.render.use_crop_to_border=False; s.render.border_min_x,s.render.border_max_x,s.render.border_min_y,s.render.border_max_y=0,1,.70,1; s.render.filepath=CK; bpy.ops.render.render(write_still=True); sys.exit()
# ---- paketler: ad,x,y,W,genlik,donus,gelis ani, 2.yer
L_=[('divan',480,640,345,.045,.10,5.68,(150,560)),('mehmet',868,560,320,-.05,-.14,6.19,(930,600)),('cotto',212,845,320,-.05,.16,6.69,(140,1330)),('garson',848,900,330,.055,-.08,7.20,None),('vom',530,1030,345,-.045,.08,7.45,None),('sahan',858,1245,320,.05,-.12,7.70,(930,1370)),('ajlan',205,1215,320,.04,.12,8.21,None)]
T_AC,T_BUY,T_SON,T_DON=8.82,12.62,16.72,18.90
PKT=[]
for i,(ad,x,y_,W,sa,do,t0,y2) in enumerate(L_): K=as_(ad,x,y_,W,ustu(x),sa,do,-.080+.034*max(0,min(1,(y_-540)/650))); PKT.append((K,K.location.copy(),sa,do,t0,y2 and Vector(((y2[0]-x)*k,0,-(y2[1]-y_)*k)),i))
SI=as_('sira',540,920,690,ustu(540),0,-.05,-.14); [setattr(c,'scale',(.62,)*3) for c in SI.children if c.name.startswith('fy')]; SI0=SI.location.copy()
TP=[]
for j,(x,y_,r,t_) in enumerate(((70,560,46,'k'),(300,450,34,'a'),(672,440,38,'k'),(1040,800,30,'a'),(40,960,30,'a'),(545,1290,44,'k'),(1040,1080,28,'k'))): o=topu(x,y_,r,t_,ustu(x)); E_=bpy.data.objects.new('E',None); C.link(E_); p=P(x,ustu(x),-.03); E_.location=p; o.parent=E_; o.location=o.location-p; TP.append((E_,p,5.25+.33*j))
HL=paket('hl',P(0,0,0),-math.pi/2,430*k,.02); hh=[c for c in HL.children if c.name.startswith('hl')][0]; zH=hh.location.z
for c in HL.children: c.location.z-=zH      # govde merkezinden donsun
HL.rotation_mode='YXZ'
#   t, px, py, y, olcek, yalpa, donus, egim
HY=[(.60,136,506,-.03,.10,-.2,.0,0),(.85,300,415,-.05,.55,-.75,.5,-.1),(1.20,560,520,-.08,1.12,-.30,2.2,-.1),(1.75,560,640,-.08,1.0,.14,6.40,-.1),(2.25,540,610,-.08,1.0,-.08,6.22,-.1),(2.65,470,650,-.08,1.0,.16,6.35,-.1),(3.15,60,330,-.08,.95,-.55,6.6,-.1),(3.45,-420,210,-.08,.93,-.2,6.4,-.1),(3.55,-420,215,-.08,.93,.10,6.15,-.1),(4.40,250,330,-.08,.95,.20,6.0,-.1),(5.05,1010,300,-.08,.95,.10,6.0,-.1),(5.45,1450,190,-.08,.93,-.1,6.1,-.1),(17.35,1450,300,-.08,.93,-.1,6.1,-.1),(17.85,860,760,-.08,1.0,.35,6.6,-.1),(18.30,470,740,-.08,.98,-.05,7.6,-.1),(18.62,290,430,-.07,.75,-.55,9.6,-.1),(18.90,136,506,-.03,.10,-.2,12.566,0)]
KRo=[obj('kr',KRM) for _ in range(54)]; q=np.random.default_rng(6); Kr=q.random((54,9))
def yayl(u,w=11.,c=5.2): return 0 if u<0 else 1-math.exp(-c*u)*(math.cos(w*u)+c/w*math.sin(w*u))
def sall(u,w,c): return math.exp(-c*u)*math.sin(w*u) if u>0 else 0
def cik(t,t0): u=max(0,t-t0); return -.02*math.sin(min(1,u/.22)*math.pi)+(max(0,u-.18)**2)*4.2
def kare(t):
    gece(yum(t,T_AC,T_AC+.55)*(1-yum(t,T_SON+.25,T_SON+.7)))
    for K,p,sa,do,t0,y2,i in PKT:
        g=yayl(t-t0); z=(1-g)*.50; u=t-t0; an=sa*1.0+(1 if i%2 else -1)*.23*sall(u,6.1-.25*(i%3),.95)+.016*math.sin(t*1.9+i*1.7); dn=do+.36*sall(u,3.4,.8)*(1 if i%3 else -1)+.05*math.sin(t*1.1+i)
        q_=p+Vector((0,0,z)); a=T_BUY-.35+.04*i
        if y2 is None: q_=q_+Vector((0,0,cik(t,a)))
        else: e=yum(t,a,a+.75); q_=q_+y2*e; an+=-.20*math.copysign(1,y2.x)*(math.sin(yum(t,a,a+.9)*math.pi))+.10*math.copysign(1,y2.x)*sall(t-a-.8,6,1.1)
        q_=q_+Vector((0,0,cik(t,T_SON+.05*i))); K.location=q_; K.rotation_euler=(0,an,dn); gz=(u<0 or q_.z-p.z>.62); [setattr(c,'hide_render',bool(gz)) for c in K.children_recursive]
    u=t-T_BUY; SI.location=SI0+Vector((0,0,(1-yayl(u,9.,4.6))*.75+cik(t,T_SON-.02))); SI.rotation_euler=(-.02*sall(u,5,1),.03+.13*sall(u,5.0,1.0)+.012*math.sin(t*1.6),-.05+.35*sall(u,3.1,.9)+.03*math.sin(t*1.2)); gz=u<0 or t>T_SON+.8; [setattr(c,'hide_render',bool(gz)) for c in SI.children_recursive]
    for j,(E_,p,t0) in enumerate(TP): u=t-t0; E_.location=p+Vector((0,0,(1-yayl(u,12,5))*.45+cik(t,T_SON+.04*j))); E_.rotation_euler=(0,.15*sall(u,7,1.1)+.012*math.sin(t*2.1+j),0); gz=u<0 or t>T_SON+.8; [setattr(c,'hide_render',bool(gz)) for c in E_.children_recursive]
    h=cr(t,HY); HL.location=P(h[0],h[1],h[2]); HL.scale=(h[3],)*3; HL.rotation_euler=(h[6],h[4],h[5]); gz=t<.60 or t>=T_DON or 5.45<t<17.35; [setattr(c,'hide_render',bool(gz)) for c in HL.children_recursive]
    for i,o in enumerate(KRo):
        r=Kr[i]; b_=i<36; t0=.62+r[0]*.35 if b_ else 18.72+r[0]*.12; u=t-t0; o.hide_render=bool(u<0 or u>1.9 or (not b_ and u>1.1))
        if o.hide_render: continue
        a=r[1]*6.283 if not b_ else -.9+r[1]*3.2; v=(260+620*r[2]); f=(1-math.exp(-2.6*u))/2.6; o.location=P(141+math.cos(a)*v*f*1.5,506-math.sin(a)*v*f*1.5+330*u*u,-.03-.10*r[3]*f); z=(9+14*r[4])*k*min(1,u*8)*(1-yum(u,1.2,1.9) if b_ else 1-yum(u,.5,1.1)); o.scale=(max(z,1e-5),)*3; o.rotation_euler=(r[5]*6+u*3*(r[6]-.5)*4,r[7]*6+u*4*(r[8]-.5)*3,r[3]*6+u*3)
FR=[int(x) for x in KRL.split(',')] if ':' not in KRL else list(range(*[int(x) for x in KRL.split(':')]))
s.render.use_persistent_data=True
for o in KRo: o.visible_shadow=False
os.makedirs(CK,exist_ok=True)
AN=[p[0] for p in PKT]+[SI,HL]+[e[0] for e in TP]+KRo
for f in sorted({g for f in FR for g in(f-1,f,f+1)}):
    kare(f/24)
    for o in AN: o.keyframe_insert('location',frame=f); o.keyframe_insert('rotation_euler',frame=f); (o.keyframe_insert('scale',frame=f) if o is HL or o in KRo[:0] else None)
s.render.use_motion_blur=True; s.render.motion_blur_shutter=.42; s.render.fps=24
from bpy_extras.object_utils import world_to_camera_view as W2C
def sinir():
    q=[]
    for o in s.objects:
        if o.type=='MESH' and not o.hide_render and o.name!='duvar' and not o.is_shadow_catcher:
            for c_ in o.bound_box:
                w_=o.matrix_world@Vector(c_); v_=W2C(s,co,w_); q.append((v_.x,v_.y))
    q=np.array(q); return q
s.render.use_border=True; s.render.use_crop_to_border=False; cy.use_light_tree=False; GO=[o for o in s.objects if o.type=='MESH' and o is not du]
for f in FR:
    fn=f'{CK}/{f:04d}.png'
    if os.path.exists(fn): continue
    s.frame_set(f); kare(f/24); s.render.filepath=fn; bpy.context.view_layer.update(); b_=sinir(); b_=b_ if len(b_) else np.array([[.4,.4],[.45,.45]]); b_=np.clip(b_,-.25,1.4) ; r_=s.render; r_.border_min_x=min(.9,max(0,b_[:,0].min()-.03)); r_.border_max_x=max(.1,min(1,b_[:,0].max()+.03)); r_.border_min_y=min(.9,max(0,b_[:,1].min()-.02)); r_.border_max_y=max(.1,min(1,b_[:,1].max()+.04)); r_.border_min_y=max(.262,r_.border_min_y); r_.border_max_y=max(r_.border_min_y+.02,min(.974,r_.border_max_y)); du.hide_render=True; r_.resolution_percentage=int(YU); bpy.ops.render.render(write_still=True)
    if len(b_)>2:
        for o in GO: o.visible_camera=False
        du.hide_render=False; r_.resolution_percentage=25; r_.border_min_x,r_.border_max_x,r_.border_min_y,r_.border_max_y=0,1,0,1; r_.filepath=fn[:-4]+'_g.png'; bpy.ops.render.render(write_still=True)
        for o in GO: o.visible_camera=True
