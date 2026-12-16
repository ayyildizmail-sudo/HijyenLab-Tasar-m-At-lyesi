import cv2,numpy as np,sys
from scipy.ndimage import minimum_filter1d, median_filter
ad,src=sys.argv[1],sys.argv[2]
p=cv2.imread(src,cv2.IMREAD_UNCHANGED); a=p[:,:,3]; h,w=a.shape
cols=np.where((a>128).sum(0)>30)[0]; x0,x1=cols[0],cols[-1]; e=int((x1-x0)*0.075)
bot=np.array([np.where(a[:,x]>128)[0].max() if (a[:,x]>128).any() else 0 for x in range(w)])
xs=np.arange(x0+e,x1-e); b=bot[xs].astype(float)
env=minimum_filter1d(b,61); env=median_filter(env,121); env=cv2.GaussianBlur(env.reshape(1,-1).astype(np.float32),(0,0),15).ravel()
ALT=int(sys.argv[3]); UST=int(sys.argv[4])
from scipy.ndimage import maximum_filter1d
top=np.array([np.where(a[:,x]>128)[0].min() if (a[:,x]>128).any() else 0 for x in range(w)])
t=top[xs].astype(float); tenv=maximum_filter1d(t,61); tenv=median_filter(tenv,121); tenv=cv2.GaussianBlur(tenv.reshape(1,-1).astype(np.float32),(0,0),15).ravel()
m=np.full(a.shape,255,np.uint8)
for i,x in enumerate(xs): m[int(env[i])-ALT:,x]=0; m[:int(tenv[i])+UST,x]=0
m=cv2.GaussianBlur(m,(0,0),1.2)
p[:,:,3]=np.minimum(a,m); cv2.imwrite('kes/'+ad+'.png',p)
