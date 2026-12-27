import sys,time,torch,numpy as np
from PIL import Image
from spandrel import ModelLoader
sd=torch.load('model/x4plus.pth',map_location='cpu',weights_only=True);M=ModelLoader('cpu').load_from_state_dict(sd).eval()
def net(im,k=192,p=12):
    x=torch.from_numpy(np.asarray(im.convert('RGB')).copy()).permute(2,0,1)[None].float()/255;h,w=x.shape[2:];o=torch.zeros(1,3,h*4,w*4)
    with torch.inference_mode():
        for a in range(0,h,k):
            for b in range(0,w,k):
                y0,x0=max(a-p,0),max(b-p,0);y1,x1=min(a+k+p,h),min(b+k+p,w);r=M(x[:,:,y0:y1,x0:x1]);ye,xe=min(a+k,h),min(b+k,w)
                o[:,:,a*4:ye*4,b*4:xe*4]=r[:,:,(a-y0)*4:(ye-y0)*4,(b-x0)*4:(xe-x0)*4]
    return Image.fromarray((o[0].clamp(0,1).permute(1,2,0).numpy()*255).astype('u1'))
if __name__=='__main__':
    t=time.time();im=Image.open(sys.argv[1]);net(im).save(sys.argv[2]);print(im.size,round(time.time()-t,1),'sn')
