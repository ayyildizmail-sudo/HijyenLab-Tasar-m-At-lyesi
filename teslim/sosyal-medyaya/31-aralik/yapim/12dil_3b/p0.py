s=open('/dev/shm/s12/doku.py').read(); i=s.index('RN=[0,1,3,2]'); exec(s[:i])
a=cv2.imread('mt.png',-1)[...,3].astype('f4')/255; W=int(w*.62); a=cv2.resize(a,(W,int(a.shape[0]*W/a.shape[1])),interpolation=cv2.INTER_AREA); P=Q[0].copy(); y=int(h*.49-a.shape[0]/2); x=(w-W)//2; P[y:y+a.shape[0],x:x+W,:3]=P[y:y+a.shape[0],x:x+W,:3]*(1-a[...,None])+hx(TC[0])*a[...,None]
cv2.imwrite('kp0n.png',P); yap('p0','kp0n.png',0,0,1.12)
cv2.imwrite('t/p0.jpg',cv2.resize(cv2.imread('d/p0_renk.png'),(960,434)))
