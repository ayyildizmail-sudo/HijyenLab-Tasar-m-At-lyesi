import os,sys
out,W,H,N,hdr,guc,don,ana_g=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5],float(sys.argv[6]),float(sys.argv[7]),sys.argv[8]
os.environ.update(P='[["dres2",17,1.45,42,0,-2.2]]',AN='6',G=ana_g,E=os.environ.get('E','.35'),LENS='77',ZEMIN='#1f4a5c'); sys.argv=['x',out,str(W),str(H),str(N)]
exec(open('sahne2.py').read().replace("bpy.ops.render.render(write_still=True)",""))
from mathutils import noise
# 1) yuzey: genis, hafif duzensizlik (film hicbir zaman kusursuz gergin durmaz)
P=[o for o in D.objects if o.name.startswith('p')][0]
for v in P.data.vertices:
    x,y,z_=v.co; k=min(1,z_/.5); v.co.z+=k*(.10*noise.noise((x*.55,y*.8,3))+.035*noise.noise((x*1.7+y*.6,y*2.1,9)))
# 2) parlaklik her yerde ayni degil + ince kirisik
T=P.data.materials[0].node_tree; Nn=T.nodes; B=Nn['Principled BSDF']; uv=Nn.new('ShaderNodeTexCoord')
def gur(sc,det,esn):
    m=Nn.new('ShaderNodeMapping'); m.inputs['Scale'].default_value=esn; T.links.new(uv.outputs['Object'],m.inputs[0]); n=Nn.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=sc; n.inputs['Detail'].default_value=det; T.links.new(m.outputs[0],n.inputs['Vector']); return n.outputs[0]
r=Nn.new('ShaderNodeMapRange'); r.inputs[1].default_value=.3; r.inputs[2].default_value=.7; r.inputs[3].default_value=.27; r.inputs[4].default_value=.50; T.links.new(gur(.55,4,(1,1.6,1)),r.inputs[0]); T.links.new(r.outputs[0],B.inputs['Roughness'])
b0=[n for n in Nn if n.type=='BUMP'][0]; b0.inputs['Distance'].default_value=float(os.environ.get('KB','.16')); b1=Nn.new('ShaderNodeBump'); b1.inputs['Strength'].default_value=.10; b1.inputs['Distance'].default_value=.05; T.links.new(gur(1.6,3,(.5,1.6,1)),b1.inputs['Height']); T.links.new(b0.outputs[0],b1.inputs['Normal']); T.links.new(b1.outputs[0],B.inputs['Normal'])
# 3) gercek mekan isigi
w=S.world.node_tree; e=w.nodes.new('ShaderNodeTexEnvironment'); e.image=D.images.load(os.getcwd()+'/hdr/'+hdr+'.hdr'); c=w.nodes.new('ShaderNodeTexCoord'); m=w.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value=(0,0,math.radians(don)); w.links.new(c.outputs['Generated'],m.inputs[0]); w.links.new(m.outputs[0],e.inputs[0]); bg=w.nodes['Background']; w.links.new(e.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=guc
bpy.ops.render.render(write_still=True)
