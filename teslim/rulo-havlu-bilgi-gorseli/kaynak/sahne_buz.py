world((232,242,255),1.1)
_,n,l,b=sweep((196,220,240),y0=30,r=.12)
def ice():
    m,n,l,b=mat('buz',(240,249,255),.06,Transmission_Weight=1.0,IOR=1.31)
    ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1.1; ns.inputs['Detail'].default_value=3; bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.3; l.new(ns.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal']); return m
I=ice(); rnd=random.Random(8)
def cube(x,y,z,s,r=None):
    bpy.ops.mesh.primitive_cube_add(size=s,location=(x,y,z+s/2),rotation=r or (0,0,rnd.uniform(0,1.5))); o=bpy.context.active_object
    bv=o.modifiers.new('b','BEVEL'); bv.width=s*.13; bv.segments=5; o.data.polygons.foreach_set('use_smooth',[True]*6); o.data.materials.append(I)
for x,y,s in ((-9.5,8,3.6),(-5.6,7.5,3.4),(-1.6,7.3,3.5),(2.6,7.6,3.5),(6.6,6.9,3.6),(10.3,9.4,3.2),(-7.6,13,3.5),(-3,13.4,3.6),(1.5,13.6,3.4),(6,13,3.6),(-10.8,3.4,2.9),(11.2,4.4,3.0),(9.4,-2.4,2.5),(-9.6,-4.0,2.3)): cube(x,y,0,s)
for x,y,s in ((-7.4,11,3.2),(-2.4,11.5,2.2),(2.8,11.6,2.2),(7.8,11,3.0)): cube(x,y,3.5,s,(rnd.uniform(-.15,.15),rnd.uniform(-.15,.15),rnd.uniform(0,1.5)))

for x,zz,s in ((-3.4,0,21),(-.4,0,22),(2.6,0,23),(-1.9,2.45,24),(1.1,2.45,25)): roll((x+.4,10.5,5.6+zz),math.pi+rad((s*37%9)-4),s,cone=.9)

pack('beyaz',(0,.6,3.45),(rad(62),rad(-2),rad(2)))
wm,_,_,_=mat('damla',(188,214,236),.03,Coat_Weight=1.0)
for i in range(70):
    x,y=rnd.uniform(-15,15),rnd.uniform(-14,-1.5); s=rnd.uniform(.08,.36)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=14,radius=s,location=(x,y,0)); o=bpy.context.active_object; o.scale=(1,rnd.uniform(.85,1.2),.5); o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons)); o.data.materials.append(wm)
area((-50,-40,70),(0,4,5),45,70000,(.95,.98,1)); area((60,20,40),(0,6,4),20,30000,(.8,.9,1),60); area((0,75,40),(0,8,4),60,30000,(.75,.88,1))
cam((0,-78,33),(0,3,6.2),70,f=11,foc=(0,0,5),sy=-.035)
sc.view_settings.exposure=-.9
