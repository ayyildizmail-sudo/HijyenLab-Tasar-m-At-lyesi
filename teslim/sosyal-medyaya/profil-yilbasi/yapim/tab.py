import cv2,glob,numpy as np,sys
d,n=sys.argv[1],int(sys.argv[2]); o=[]
for f in sorted(glob.glob(d+'/*.png')):
    r=cv2.imread(f,-1).astype('f4')/255
    i=r[...,:3] if r.shape[2]==3 else r[...,:3]*r[...,3:]+.93*(1-r[...,3:])
    i=(i*255).clip(0,255).astype('u1').copy(); h=int(324*i.shape[0]/i.shape[1]); i=cv2.resize(i,(324,h),interpolation=cv2.INTER_AREA); cv2.putText(i,f[-8:-4],(8,30),0,.8,(200,0,200),2); o.append(i)
while len(o)%n: o.append(o[-1]*0)
cv2.imwrite(d+'.jpg',np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]))
