import sys
G='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/sosyal-medyaya/profil-yilbasi/yapim/sahne.py'
CK,SM,YU=sys.argv[1:4]; src=open(G).read(); sys.argv=['x','z',CK,SM,YU]
exec(src[:src.index('s.render.film_transparent=True')])
exec(src[src.index('# ---- cam dali'):src.index("HL=None")])
cy.max_bounces=5; cy.diffuse_bounces=2; cy.glossy_bounces=3; s.render.threads=4
# kirmizi kadife perde
nx,nz=360,60; X=np.linspace(-.45,.45,nx); Z=np.linspace(-.6,.6,nz); XX,ZZ=np.meshgrid(X,Z)
Y=.10+.017*np.sin(XX*62+.8*np.sin(XX*13)+.10*np.sin(ZZ*5))+.006*np.sin(XX*121+1.3+ZZ*.8); V=np.stack([XX,Y,ZZ],-1).reshape(-1,3); F=[(i*nx+j,i*nx+j+1,(i+1)*nx+j+1,(i+1)*nx+j) for i in range(nz-1) for j in range(nx-1)]
m=mal('perde',(.30,.004,.010),.75,0,0,sheen=.7); N,L=m.node_tree.nodes,m.node_tree.links; b=N['Principled BSDF']; b.inputs['Sheen Tint'].default_value=(1,.22,.20,1); t=N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=900; bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.25; bu.inputs['Distance'].default_value=.0006; L.new(t.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
obj('perde',ag('p',V,F,m))
celenk(yay,230,sc=.34); celenk(lambda u:(yay(u)[0],yay(u)[1]-55),160,sc=.32); isik(yay2,70)
def isik2():   # onde sarkan ikinci dizi
    f=lambda u:(-60+1200*u,215+95*math.sin(u*math.pi*3)**2); isik(f,46)
isik2()
as_('mov',262,1085,345,ustu(262),.05,.16,-.05); as_('divan',822,1050,345,ustu(822),-.05,-.18,-.05)
for x,y_,r,tt,yy in ((330,395,34,'a',-.03),(770,380,40,'k',-.03),(75,640,48,'k',-.03),(1005,610,42,'a',-.03),(1035,300,26,'am',-.03),(85,330,28,'k',-.03),(590,1130,36,'a',-.05),(1020,900,28,'k',-.03),(60,930,28,'a',-.03)): topu(x,y_,r,tt,ustu(x),yy)
HL=as_('hl',540,690,720,ustu(540),.035,-.06,-.13)
karlar(30,540,700,420,(8,15))
for o in [o for o in C if o.name.startswith('kr')]:
    c=1.5/(1.5+o.location.y); px=540+o.location.x*c/k; py=960-o.location.z*c/k
    if 90<px<960 and 300<py<920 or py>1200 or py<330 or (py>940 and (px<420 or px>660)): bpy.data.objects.remove(o)
r1.color_ramp.elements[0].color=(.010,.045,.016,1); r1.color_ramp.elements[1].color=(.030,.105,.034,1); r1.color_ramp.elements[2].color=(.060,.165,.050,1)
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; N,L=w.node_tree.nodes,w.node_tree.links; bg=N['Background']; ev=N.new('ShaderNodeTexEnvironment'); ev.image=bpy.data.images.load(SC+'agac/d/oda.hdr'); L.new(ev.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.30
def al(e,c,r,p,h): l=lam('AREA',e,c,r); l.location=p; l.rotation_euler=(Vector(h)-Vector(p)).to_track_quat('-Z','Y').to_euler()
al(6.6,(1,.86,.70),.45,(-.5,-.85,.65),(0,0,0)); al(1.3,(1,.60,.30),.3,(.55,-.5,-.2),(0,0,.1))
for i in range(0,len(YAN),5): l=lam('POINT',.030,(1,.55,.20),.012); l.location=YAN[i]+Vector((0,-.02,-.02))
cd=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cd); C.link(co); s.camera=co; cd.sensor_fit='HORIZONTAL'; cd.sensor_width=36; co.location=(0,-1.5,0); co.rotation_euler=(math.pi/2,0,0); cd.lens=36/(.409/1.5); cd.clip_start=.01; cd.dof.use_dof=True; cd.dof.focus_distance=1.37; cd.dof.aperture_fstop=7
s.render.film_transparent=False; s.render.image_settings.file_format='PNG'; s.render.filepath=CK; bpy.ops.render.render(write_still=True)
