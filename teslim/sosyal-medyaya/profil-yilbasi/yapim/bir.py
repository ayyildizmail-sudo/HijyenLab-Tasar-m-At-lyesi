import cv2,numpy as np,sys
def bir(zem,spr,cik,koyu=0,hole=None):
    b=cv2.imread(zem).astype('f4')/255; r=cv2.imread(spr,-1).astype('f4')/255; r=cv2.resize(r,(1080,1920),interpolation=cv2.INTER_CUBIC).clip(0,1); a=r[...,3:]; c=r[...,:3]
    if hole:   # delikten cikan parca: delik disinda ve hareketin gerisinde kalan bolum gizlenir
        yy,xx=np.mgrid[:1920,:1080]; hx,hy,rr,dx,dy=hole; ic=(xx-hx)**2+(yy-hy)**2<rr*rr; geri=((xx-hx)*dx+(yy-hy)*dy)<0; m=1-cv2.GaussianBlur((geri&~ic).astype('f4'),(0,0),1.2)[...,None]; a=a*m
    if koyu: # ekran isikla isinir
        L=(c*a).max(2); br=((c*a)*np.clip((L[...,None]-.86)/.14,0,1)); g=sum(cv2.GaussianBlur(br,(0,0),s)*w for s,w in((10,1.0),(40,1.6),(130,2.2))); b=b+g*np.float32([.55,.85,1.])*.9
        o=b*(1-a)+c*a+g*.35
    else: o=b*(1-a)+c*a
    cv2.imwrite(cik,(o.clip(0,1)*255).astype('u1'))
if __name__=='__main__':
    n=sys.argv[1]; bir({'d':'k_bos.png','e':'k_bos.png','f':'a_bos.png'}.get(n,'a_bos.png'),'d'+n+'.png','o_'+n+'.png',n in 'de')
