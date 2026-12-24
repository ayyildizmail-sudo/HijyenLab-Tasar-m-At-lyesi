import re,os,sys,json
S0=open('sahne2.py').read()
W,H,N,cik,kareler=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],eval(sys.argv[5])
os.environ.update(P='[]',AN='6',G='30000',E='.28',LENS='77',ZEMIN='#cfc4b4'); sys.argv=['x','_.png',str(W),str(H),str(N)]
S0=S0.replace("bpy.ops.render.render(write_still=True)",""); exec(S0)
paket('dresort',17,1.45,0,0,0); HE=[o for o in D.objects if o.name.startswith('p')][0]
paket('inspera',13.5,.7,-7,0,0); paket('sariyer',12,.5,-5,0,0); INS,SAR=[o for o in D.objects if o.name.startswith('p') and o!=HE and o.type=='MESH' and o.name!=HE.name][:2]
# baski katmanlari: bos -> D Resort -> Sahan -> Movenpick -> D Resort
def aralik(T,x,w,yum):   # clamp((w-x)/yum)
    N_=T.nodes; s=N_.new('ShaderNodeMath'); s.operation='SUBTRACT'; v=N_.new('ShaderNodeValue'); T.links.new(v.outputs[0],s.inputs[0]); T.links.new(x,s.inputs[1]); d=N_.new('ShaderNodeMath'); d.operation='DIVIDE'; d.use_clamp=True; T.links.new(s.outputs[0],d.inputs[0]); d.inputs[1].default_value=yum; v.outputs[0].default_value=w; return v.outputs[0],d.outputs[0]
def karis(T,f,a,b):
    m=T.nodes.new('ShaderNodeMix'); m.data_type='RGBA'; T.links.new(f,m.inputs[0]); (T.links.new(a,m.inputs[6]) if not isinstance(a,(list,tuple)) else setattr(m.inputs[6],'default_value',a)); (T.links.new(b,m.inputs[7]) if not isinstance(b,(list,tuple)) else setattr(m.inputs[7],'default_value',b)); return m.outputs[2]
T=HE.data.materials[0].node_tree; Bp=T.nodes['Principled BSDF']; uvn=T.nodes.new('ShaderNodeTexCoord'); sp=T.nodes.new('ShaderNodeSeparateXYZ'); T.links.new(uvn.outputs['UV'],sp.inputs[0])
R=os.getcwd()+'/uc/'
def im(p,cs):
    n=T.nodes.new('ShaderNodeTexImage'); n.image=D.images.load(R+p); n.image.colorspace_settings.name=cs; n.interpolation='Cubic'; n.extension='EXTEND'; return n.outputs[0]
SIRA=['bos','dresort','cotto','vestel','dresort']; sil=[]; c=im('bos_renk.png','sRGB'); s=im('bos_spek.png','Non-Color')
for a in SIRA[1:]: v,f=aralik(T,sp.outputs[0],-.1,.012); sil.append(v); c=karis(T,f,c,im(a+'_renk.png','sRGB')); s=karis(T,f,s,im(a+'_spek.png','Non-Color'))
T.links.new(c,Bp.inputs['Base Color']); T.links.new(s,Bp.inputs['Specular IOR Level'])
for l in list(T.links):
    if l.to_node.type=='BUMP' and l.to_socket.name=='Height': T.links.new(im('bos_kabart.png','Non-Color'),l.to_socket)
Z=D.objects['z'].data.materials[0].node_tree; g_=Z.nodes.new('ShaderNodeNewGeometry'); ln=Z.nodes.new('ShaderNodeVectorMath'); ln.operation='DISTANCE'; Z.links.new(g_.outputs['Position'],ln.inputs[0]); ln.inputs[1].default_value=(0,-2,0)
dal=[]; c=lin('#cfc4b4')
for r_ in('#1f4a5c','#c8952b','#2c5a45','#b4532f'): v,f=aralik(Z,ln.outputs['Value'],-9,2.5); dal.append(v); c=karis(Z,f,c,lin(r_))
Z.links.new(c,Z.nodes['Principled BSDF'].inputs['Base Color'])
C.use_adaptive_sampling=True; C.adaptive_threshold=.03; C.max_bounces=4; C.diffuse_bounces=2; C.glossy_bounces=2; C.transparent_max_bounces=6; S.render.use_persistent_data=True; C.use_fast_gi=False; S.render.image_settings.file_format='PNG'
ss=lambda t,a,b:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a)))); eo=lambda t,a,b:1-(1-min(1,max(0,(t-a)/(b-a))))**4
TW=[2.0,4.3,5.8,7.3]; K_=D.objects['k']; ana=D.objects['ana']
for n in kareler:
    p_=f'{cik}/{n:04d}.png'
    if os.path.exists(p_): continue
    t=n/24.
    for i,a in enumerate(TW): sil[i].default_value=-.05+1.12*ss(t,a,a+.55); dal[i].default_value=-6+62*(min(1,max(0,(t-a-.12)/.85))**1.7)
    k=ss(t,7.3,8.7); nab=sum(math.exp(-((t-a-.3)/.13)**2) for a in TW)
    HE.location=(.28*k,-2.2+4.3*k,0); HE.rotation_euler=(0,0,math.radians(42-36*k+1.6*math.sin(t*.8)*(1-k))); HE.scale=(1,1,1-.05*nab)
    e=eo(t,7.75,8.75); INS.location=(-.83-9*(1-e),8.36+24*(1-e),2.2*(1-e)); INS.rotation_euler=(0,0,math.radians(-7-22*(1-e)))
    e=eo(t,8.0,9.0); SAR.location=(-.42+9*(1-e),-4.46-28*(1-e),2.2*(1-e)); SAR.rotation_euler=(0,0,math.radians(-5+22*(1-e))); INS.hide_render=t<7.7; SAR.hide_render=t<7.95
    d_=(1.13-.07*ss(t,0,7.3))*(1-k)+1.393*k; d_*=1-.02*max(0,(t-8.7)/3); az=math.radians((-5+8*t/7.3)*(1-k)); el=68.9
    he=Vector((0,.2,.4)); y=30*d_; o.location=he+Vector((math.sin(az)*y,-math.cos(az)*y,61.6*d_)); o.rotation_euler=(he-o.location).to_track_quat('-Z','Y').to_euler(); ca.dof.focus_distance=(o.location-he).length-1.3
    ax=-30+7*math.sin(t*.55); ana.location=(ax,13+5*math.cos(t*.5),25); ana.rotation_euler=(-ana.location).to_track_quat('-Z','Y').to_euler()
    S.render.filepath=os.getcwd()+'/'+p_; bpy.ops.render.render(write_still=True)
