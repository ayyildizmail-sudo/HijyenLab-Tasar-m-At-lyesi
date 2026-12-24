import cv2,numpy as np
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s)
p='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/7x12_islak_mendil/'
for n in('muyessera','sariyer_borekcisi'):   # ust kenardaki yazi seridi bos film dokusuyla kapanir
    s=cv2.imread(p+f'paket7_{n}.png',-1).astype('f4'); y0,y1,x0,x1=0,62,430,900; 
    def kol(x0_,x1_):   # yalniz opak satirlardan renk al, bos satirlari en yakin dolu satirla tamamla
        b=s[y0:y1,x0_:x1_]; ok=(b[...,3]>250).mean(1)>.9; c=np.median(b[...,:3],1); ix=np.where(ok)[0]; return c[[ix[np.argmin(abs(ix-q))] for q in range(len(c))]]
    l,r=kol(385,425),kol(905,945); l,r=[cv2.GaussianBlur(np.float32(q),(1,9),0,sigmaY=2) for q in(l,r)]; w=np.linspace(0,1,x1-x0)[None,:,None]; f=l[:,None]*(1-w)+r[:,None]*w; f+=G(np.random.default_rng(1).normal(0,1,(y1-y0,x1-x0)),1.2)[...,None]*5
    m=np.zeros(s.shape[:2],'f4'); m[y0:y1,x0:x1]=1; m=np.minimum(1,G(m,3)*1.0); m[:20]=np.maximum(m[:20],m[25:26]); F=s[...,:3].copy(); F[y0:y1,x0:x1]=f; s[...,:3]=s[...,:3]*(1-m[...,None])+F*m[...,None]; cv2.imwrite(f'ag/p7_{n}.png',s.clip(0,255).astype('u1'))
for n in 'kirmizi_sim pembe turuncu altin zeytin kirmizi_par yesil_sim kirmizi_mat'.split():   # altin baslik + halka
    a=cv2.imread(f'ag/top_{n}.png',-1).astype('f4'); S=4; c=np.zeros((400*S,400*S,4),'f4'); y=np.where(a[...,3].max(1)>128)[0]; 
    x=np.arange(400)-200; a[:88,:,3]*=0 if n not in('kirmizi_sim',) else 1; ust=92
    g=np.zeros((400,400),'f4'); cv2.fillPoly(g,[np.int32([[178,ust+6],[222,ust+6],[219,ust-24],[181,ust-24]])],1.,cv2.LINE_AA); cx=(np.arange(400)-200)/22.; sh=(.55+.6*np.exp(-((cx+.35)/.28)**2)-.35*np.clip(cx,0,1))[None]; gold=np.float32([88,170,226]); r_=np.zeros((400,400),'f4'); cv2.circle(r_,(200,ust-34),12,1.,4,cv2.LINE_AA)
    b=a[...,:3]*a[...,3:]/255; al=a[...,3]/255
    for mk,col in((r_,gold[None,None]*.95),(g,gold*sh[...,None])): b=b*(1-mk[...,None])+col*mk[...,None]; al=al*(1-mk)+mk
    cv2.imwrite(f'ag/t_{n}.png',np.dstack([(b/np.maximum(al,1e-3)[...,None]).clip(0,255),al*255]).astype('u1'))
