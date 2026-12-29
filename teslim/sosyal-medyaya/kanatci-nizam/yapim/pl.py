# pl.py GECIS(baz|ust|sol|sag|on|koz) PAKET SMP YUZDE CIKTI  -> isik gecisleri (dogrusal toplanir)
import sys; GE,PK,SM,YU,CI=sys.argv[1:6]; sys.argv=['x','PL',CI,SM,YU]
q=open('/tmp/claude-0/s/063606834060/scratchpad/kn/kn.py').read(); exec(q[:q.index("if SH in('A','A0')")])
a=open('/tmp/claude-0/s/063606834060/scratchpad/kn/an.py').read()
zemin('slate_floor_03',.42,'1b1a1c',3.,1.1,nk=.9,rmin=.10,rmax=.34)
def mat_():pass
exec(a[a.index("KM=bpy.data.materials.new('komur')"):a.index("R=np.random.default_rng(5)")])
KOZ.default_value=3.2 if GE=='koz' else 0
R=np.random.default_rng(12); K=0
# paketin arkasinda ve yanlarinda komur obegi
for i in range(150):
    o=bpy.data.objects.new('ko',ks[i%5]); s.collection.objects.link(o); x=R.normal(0,.075); kat=int(R.integers(0,3)); g=max(.2,1-abs(x)/.17)
    if kat*.5>g+.25: kat=0
    r_=R.uniform(.010,.018); y=.042+R.uniform(-.012,.075)+.006*kat; o.location=(x,y,.007+kat*.0145*g+R.uniform(0,.004)); o.scale=(r_*R.uniform(.8,1.3),r_*R.uniform(.7,1),r_*R.uniform(.6,.95)); o.rotation_euler=R.uniform(0,6.28,3)
for x,y,r_ in((-.118,-.012,.012),(-.104,-.034,.007),(.115,-.020,.010),(.128,.004,.014),(.099,-.044,.005)):
    o=bpy.data.objects.new('ko',ks[int(abs(x)*1e4)%5]); s.collection.objects.link(o); o.location=(x,y,r_*.6); o.scale=(r_,r_*.8,r_*.75); o.rotation_euler=R.uniform(0,6.28,3)
HP=paket(PK); E=math.radians(74); HP.matrix_world=Matrix.Translation((0,-.012,0))@Matrix.Rotation(math.radians(-3),4,'Z')@Matrix.Translation((0,0,.0295*math.sin(E)-.0012))@Matrix.Rotation(E,4,'X')
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(0,0,0,1)
AT=(1,.36,.09)
if GE=='baz': alan(-.35,.45,.5,.5,.12,2.2,(.75,.85,1),(0,0,.03)); alan(.45,.35,.45,.4,.1,1.6,(.8,.88,1),(0,0,.03)); alan(-.1,-.8,.55,.6,.4,1.1,(1,.95,.9),(0,0,.03))
if GE=='ust': alan(0,-.10,.34,.22,.16,2.0,AT,(0,-.01,.02))
if GE=='sol': alan(-.20,-.06,.26,.10,.14,1.6,AT,(0,0,.02))
if GE=='sag': alan(.20,-.06,.26,.10,.14,1.6,AT,(0,0,.02))
if GE=='on': alan(-.002,-.060,.040,.022,.022,.10,AT,(0,-.012,.030))
kamera(0,-.02,.03,.30,7,0,.95,kay=.0); c.shift_y=.44; c.dof.aperture_fstop=9
s.cycles.max_bounces=4
s.view_settings.view_transform='Standard'
s.render.filepath=CI; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_depth='16'; s.render.image_settings.color_mode='RGB'; bpy.ops.render.render(write_still=True)
