import sys,time,numpy as np,onnxruntime as ort
from PIL import Image
s=ort.InferenceSession('model/biref.onnx',providers=['CPUExecutionProvider'])
def kes(p):
    im=Image.open(p).convert('RGB');x=(np.asarray(im.resize((1024,1024),1)).astype('f4')/255-[.485,.456,.406])/[.229,.224,.225]
    m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None].astype('f4')})[0][0,0];m=1/(1+np.exp(-m));m=(m-m.min())/(m.max()-m.min());im.putalpha(Image.fromarray((m*255).astype('u1')).resize(im.size,1));return im
o=Image.new('RGB',(1500,505),(11,42,158));x=0
for p in sys.argv[2:]:
    t=time.time();b=kes(p);print(p.split('/')[-1],round(time.time()-t,1),'sn');a=Image.open(p).convert('RGB');a.thumbnail((490,250));o.paste(a,(x,0));b.thumbnail((490,250));o.paste(b,(x,255),b);x+=500
o.save(sys.argv[1])
