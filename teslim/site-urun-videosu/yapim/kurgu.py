import cv2,numpy as np,sys,os
# gercek cekim, 4:5 kirpma, sabitleme, isik
SEC=[('paket',8.13,9.00,1.,1.),('ac',11.75,13.05,1.,1.10),('rulo',15.47,18.62,1.,1.),('doku',24.55,25.70,1.,1.08),('sil',28.15,30.05,1.,1.)]
def oku(t):
    i=t*30;a=int(i);g=lambda k:cv2.imread(f'f/{min(max(k,0),1106)+1:04d}.jpg')
    return g(int(round(i)))
EKR=cv2.createCLAHE(1.0,(4,4))
def renk(a):
    a=cv2.fastNlMeansDenoisingColored(a,None,2.2,4,5,11)
    x=a.astype('f4')/255;x=x**.90;x=x*np.array([.985,1.,1.012],'f4');x=np.clip(x,0,1);x=x+.10*(x-.5)*(1-np.abs(2*x-1));x=np.clip(x*1.03,0,1)
    return (x*255).astype('u1')
if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    cv2.setNumThreads(1);os.makedirs('k',exist_ok=True);J=[]
    for ad,a,b,h,o in SEC:
        for k in range(int(round((b-a)/h*30))):J.append((ad,k,a+k/30*h,o))
    def is_(j):
        ad,k,t,o=j;a=renk(oku(t)[0:600]);w,hh=int(480/o),int(600/o);x0,y0=(480-w)//2,int((600-hh)*.25);a=a[y0:y0+hh,x0:x0+w];a=cv2.resize(a,(720,900),interpolation=cv2.INTER_LANCZOS4);bl=cv2.GaussianBlur(a,(0,0),1.4);a=cv2.addWeighted(a,1.45,bl,-.45,0);cv2.imwrite(f'k/{ad}_{k:03d}.png',a)
    with ThreadPoolExecutor(3) as e:list(e.map(is_,J))
    for ad,*_ in SEC:print(ad,sum(1 for q in J if q[0]==ad)/30)
