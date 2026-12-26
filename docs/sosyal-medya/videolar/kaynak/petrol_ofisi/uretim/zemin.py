import cv2,numpy as np,sys
m=cv2.imread(sys.argv[1]).astype('f4');W,H=1080,1890;m=cv2.resize(m,(W,int(m.shape[0]*W/m.shape[1])),interpolation=cv2.INTER_AREA if m.shape[1]>W else cv2.INTER_CUBIC)[:H]
H=m.shape[0];g=m.mean(2);low=cv2.GaussianBlur(g,(0,0),90);g=(g-low);g=g/g.std()*15+46
m=np.dstack([g*1.07,g*1.0,g*.96]).clip(0,255)
m=np.vstack([m,m[::-1]])  # dikişsiz dikey döşeme
cv2.imwrite('z0.jpg',m.astype('u1'),[1,95])
F=np.fft.rfft(m,axis=0);n=m.shape[0];f=np.arange(F.shape[0])/n
for i,L in((1,46),(2,170)):
    b=np.fft.irfft(F*np.sinc(f*L)[:,None,None],n,axis=0);cv2.imwrite(f'z{i}.jpg',b.clip(0,255).astype('u1'),[1,95])
print(m.shape)
