import cv2,numpy as np
YY,XX=np.mgrid[0:848,0:480]; R=np.sqrt(((XX-240)/300)**2+((YY-400)/520)**2)
VIG=(1-0.5*np.clip(R-0.45,0,1))[...,None].astype(np.float32)
NAVY=np.array([0.27,0.10,0.04],np.float32)
def grade(fr):
    f=fr.astype(np.float32)/255
    hsv=cv2.cvtColor(f,cv2.COLOR_BGR2HSV);S=hsv[...,1];V=hsv[...,2]
    w=np.clip((0.26-S)/0.14,0,1)*np.clip((0.70-V)/0.22,0,1)
    bright=((V>0.72)&(S<0.22)).astype(np.uint8)
    prot=cv2.GaussianBlur(cv2.dilate(bright,np.ones((9,9),np.uint8)).astype(np.float32),(0,0),4)*0.6
    w=cv2.GaussianBlur(w,(0,0),1.2)*(1-prot)
    w=w[...,None]
    L=f.mean(2,keepdims=True)
    bg=f*0.42*np.array([1.08,1.0,0.94],np.float32)
    o=f*(1-w)+bg*w
    o=o*VIG
    # warm the subject slightly
    o[...,2]*=1.02; o[...,0]*=0.99
    return np.clip(o*255,0,255).astype(np.uint8)
