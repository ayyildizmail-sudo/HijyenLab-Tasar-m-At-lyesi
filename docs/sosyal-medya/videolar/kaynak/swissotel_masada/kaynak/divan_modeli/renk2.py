import numpy as np
from PIL import Image
a=np.asarray(Image.open('g2.png').convert('RGB')).astype('f4')/255
print('paket',a[700:800,160:240].mean((0,1)),'rulo',a[860:930,200:500].mean((0,1)))
mn,mx=a.min(2,keepdims=True),a.max(2,keepdims=True);s=(mx-mn)/(mx+1e-4)
k=np.clip((a.mean(2,keepdims=True)-.45)/.2,0,1)*np.clip((.24-s)/.1,0,1)   # yalniz acik ve notr yuzeyler
b=a*(1+k*(np.float32([1.045,1.06,1.085])-1));b=1-(1-b)*(1-.10*k)
b=np.clip(b,0,1);print('paket',b[700:800,160:240].mean((0,1)),'rulo',b[860:930,200:500].mean((0,1)))
Image.fromarray((b*255).astype('u1')).resize((1080,1920),Image.LANCZOS).save('son/yeni_kare.jpg',quality=94)
