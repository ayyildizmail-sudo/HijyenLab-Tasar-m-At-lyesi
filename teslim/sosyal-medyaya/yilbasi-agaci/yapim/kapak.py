import cv2,numpy as np
a=cv2.imread('f.png')
# video yazisini temizle (serit: y 1230-1530)
g=a.min(axis=2); m=np.zeros(g.shape,np.uint8)
y0,y1=1215,1530; m[y0:y1,130:950]=(g[y0:y1,130:950]>70)*255
m=cv2.dilate(m,np.ones((13,13),np.uint8))
b=cv2.inpaint(a,m,9,cv2.INPAINT_TELEA)
n=np.random.default_rng(1).normal(0,2.2,a.shape[:2])[...,None]
w=cv2.GaussianBlur(m,(0,0),3)[...,None]/255.
soft=cv2.GaussianBlur(b,(0,0),5)+n
b=b*(1-w)+soft*w
z,cx,cy=1.14,562,720
M=np.float32([[z,0,540-z*cx],[0,z,705-z*cy]])
b=cv2.warpAffine(np.clip(b,0,255).astype(np.uint8),M,(1080,1920),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT)
y=np.arange(1920)[:,None,None]; k=1-.5*np.exp(-((y-1330)/230.)**4)
cv2.imwrite('zemin.png',np.clip(b*k,0,255).astype(np.uint8))
