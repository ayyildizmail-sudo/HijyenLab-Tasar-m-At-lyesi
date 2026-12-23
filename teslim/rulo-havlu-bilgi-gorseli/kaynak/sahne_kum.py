world((255,244,230),.45)
sweep((224,208,186),y0=30)
def stone():
    m,n,l,b=mat('tas',(226,212,190),.75)
    tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.06,.06,.55); l.new(tc.outputs['Object'],mp.inputs[0])
    ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.2; ns.inputs['Detail'].default_value=8; l.new(mp.outputs[0],ns.inputs[0])
    cr=n.new('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.33; e[0].color=lin((196,174,146)); e[1].position=.66; e[1].color=lin((236,224,205)); l.new(ns.outputs[0],cr.inputs[0]); l.new(cr.outputs[0],b.inputs['Base Color'])
    mp2=n.new('ShaderNodeMapping'); mp2.inputs['Scale'].default_value=(.5,.5,2.2); l.new(tc.outputs['Object'],mp2.inputs[0])
    n2=n.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=2; n2.inputs['Detail'].default_value=4; l.new(mp2.outputs[0],n2.inputs[0])
    r2=n.new('ShaderNodeValToRGB'); r2.color_ramp.elements[0].position=.33; r2.color_ramp.elements[1].position=.40; l.new(n2.outputs[0],r2.inputs[0])
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.6; bp.inputs['Distance'].default_value=.12; l.new(r2.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal']); return m
S=stone(); cyl(15,3.2,(0,4,0),S); cyl(10.5,3.4,(1.5,7,3.2),S)
top=6.6
for x,z,s in ((-3.1,0,1),(0,0,2),(3.1,0,3),(-1.55,2.5,4),(1.55,2.5,5)):
    roll((1.5+x,7.4,top+z),math.pi+rad((s*37%7)-3),s,cone=.9)
pack('beyaz',(-1.0,-5.0,6.2),(rad(62),0,rad(-4)))
# yaprak golgesi
gm,_,_,_=mat('yaprak',(40,60,30),.6)
rnd=random.Random(3)
def frond(base,ang,n=17,L=70):
    for i in range(n):
        t=i/n
        for s in (-1,1):
            p=Vector((math.cos(ang)*t*L,math.sin(ang)*t*L,-14*t*t)); a=ang+s*(1.0-.45*t); q=26*math.sin(math.pi*(.15+.8*t))+4
            d=Vector((math.cos(a),math.sin(a),-.25)); nrm=Vector((-math.sin(a),math.cos(a),0))*1.7
            o=meshobj('y',[p,p+d*q*.5+nrm,p+d*q,p+d*q*.5-nrm],[(0,1,2,3)],None,gm); o.location=base; o.visible_camera=False; o.visible_glossy=False
frond((-95,-20,88),rad(35)); frond((-88,20,100),rad(-8))
sd=bpy.data.lights.new('s','SUN'); sd.energy=3.6; sd.color=(1,.94,.85); sd.angle=rad(1.6); so=bpy.data.objects.new('s',sd); C.objects.link(so); so.rotation_euler=Vector((.70,.48,-.62)).to_track_quat('-Z','Y').to_euler()
area((60,-60,60),(0,0,6),60,26000,(1,.95,.9))
cam((0,-78,33),(0,2,6.6),68,f=11,foc=(0,-4,6),sy=-.035)
sc.view_settings.exposure=-.55
