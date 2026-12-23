"""AD=marriott|hilton|hyatt. Marriott 20x25 tek plan film: paket yakin -> katli havlu acilir -> hepsi. Gercek foto parcalari, 1080x1920 30fps."""
import cv2,numpy as np,sys,os
cv2.setNumThreads(1)
AD=os.environ.get('AD','marriott'); L_=np.log
A_={'marriott':dict(z=[150,176,200],ty=430,py=1348,rot=0,cs=[(0,2.12),(2.7,1.9),(4,1.42),(5,1.22),(7.4,1)],cx=[(0,540),(2.5,540),(4,400),(5,540)],cy=[(0,1478),(2.5,1482),(4,850),(5,860),(7.4,960)],yz=(4.0,6.5,7.1,7.6)),
 'hilton':dict(z=[118,140,126],ty=430,py=130,rot=0,cs=[(0,2.12),(2.7,1.9),(4,1.42),(5,1.22),(7.4,1)],cx=[(0,540),(2.5,540),(4,400),(5,540)],cy=[(0,258),(2.5,252),(4,865),(5,880),(7.4,960)],yz=(6.8,7.0,7.4,7.8)),
 'hyatt':dict(z=[92,66,48],ty=540,py=1290,rot=1,cs=[(0,2.1),(2.6,1.85),(4,1.5),(5,1.08),(7.0,1)],cx=[(0,520),(2.6,560),(4,551),(5,540)],cy=[(0,1470),(2.6,1440),(4,1040),(5,930),(7.0,960)],yz=(4.2,6.4,6.9,7.4))}[AD]
W,H=1080,1920; FPS=30; N=315
G=lambda z,s:cv2.GaussianBlur(np.float32(z),(0,0),s) if s>.15 else np.float32(z)
e5=lambda t:(lambda t:t*t*t*(t*(6*t-15)+10))(min(max(t,0),1)); eo=lambda t:1-(1-min(max(t,0),1))**4
def key(t,ks):
    for (a,u),(b,v) in zip(ks,ks[1:]):
        if t<=b: return u+(v-u)*e5((t-a)/(b-a))
    return ks[-1][1]
TS=.62; tx=cv2.imread('acik.png',-1).astype('f4'); tx[...,:3]*=np.float32([.955,.985,1]); tx=cv2.resize(tx,None,fx=TS,fy=TS,interpolation=cv2.INTER_AREA); th,tw=tx.shape[:2]
K=34*20/1831/TS                        # dunya px / doku px
HG=(np.array([0,440,980,1541,2108,2458])*(2289/2458)+30)*TS
TY0=A_['ty']; TX0=540-(th if A_['rot'] else tw)*K/2; M=130          # tuval payi
pk=cv2.imread('../otel/katli_20x25_'+AD+'.png',-1).astype('f4'); pk[...,:3]*=np.float32([.955,.985,1]); PK=13.7*34/pk.shape[1]; PX,PY=540-13.7*17,A_['py']
r=np.random.default_rng(5); zn=G(r.normal(0,1,(2300,1500)),1.0)*3+cv2.resize(G(r.normal(0,1,(575,375)),6),(1500,2300))*9
def egri(n,base,parca,img_axis_len):
    """parca: [(s0,s1,aci)], base araligi yerde. s->(konum,z,aci) yumusak kat"""
    s=np.arange(0,n,.25,dtype='f4'); th_=np.zeros_like(s)
    for a,b,f in parca: th_[(s>=a)&(s<b)]=f
    th_=G(th_.reshape(1,-1),16*1.0)[0]; c,q=np.cos(th_)*.25,np.sin(th_)*.25; i0=int(base/.25)
    p=np.cumsum(c); z=np.cumsum(q); return s,p-p[i0]+base,z-z[i0],th_
def bukum(im,pc,base,ust,m,kes=60*TS):
    # ust katin saydam kenarinin altinda alttaki kat gorunsun: iki gecis
    a,za=_bukum(im,pc,base,ust,m,kes); b,zb=_bukum(im,pc,base,ust,m,kes-48*TS); q=b[...,3:]/255
    al=q+a[...,3:]/255*(1-q); o=np.dstack([(b[...,:3]*q+a[...,:3]*(a[...,3:]/255)*(1-q))/np.maximum(al,1e-4),al*255]); return o.astype('f4'),np.maximum(za,zb)
def _bukum(im,pc,base,ust,m,kes):
    """0. eksen boyunca kat; cikti: im(+2m), z haritasi"""
    n,w=im.shape[:2]; s,p,z,t=egri(n,base,pc,n); z=np.abs(z)+ust(s); D=2600.
    p2=(p-n/2)*(1+z/D)+n/2+m; O=np.argsort(z,kind='stable'); row=np.round(p2[O]).astype(int); ok=(row>=0)&(row<n+2*m)&(s[O]>=kes)&(s[O]<=n-kes)
    ms=np.full(n+2*m,-9,'f4'); mz=np.zeros(n+2*m,'f4'); mt=np.zeros(n+2*m,'f4'); ms[row[ok]]=s[O][ok]; mz[row[ok]]=z[O][ok]; mt[row[ok]]=t[O][ok]
    x=np.arange(w+2*m,dtype='f4')[None]-m; mx=(x-w/2)/(1+mz[:,None]/D)+w/2; o=cv2.remap(im,np.float32(mx),np.repeat(ms[:,None],w+2*m,1),1,borderMode=0)
    isik=.80+.20*np.abs(np.cos(mt))-.10*np.sin(mt); bas=np.clip((G(mz.reshape(-1,1),16)[:,0]-mz)/26,0,1); o[...,:3]*=(isik*(1-.30*bas))[:,None,None]
    return o,np.repeat(mz[:,None],w+2*m,1)*(o[...,3]>8)
def havlu(px,pu,pd):
    A=lambda p:np.pi*.992*(1-p)
    h=HG; du=-.30*np.sin(np.pi*pu); dd=.30*np.sin(np.pi*pd)
    pc=[(0,h[1],du),(h[1],h[2],-A(pu)),(h[2],h[3],0),(h[3],h[4],A(pd)),(h[4],th,dd)]
    ust=lambda s:np.where(s<h[2],np.where(s<h[1],34,30)*(1-e5(pu)),np.where(s>h[3],np.where(s>h[4],20,16)*(1-e5(pd)),0)).astype('f4')
    if pu>=1 and pd>=1: o=cv2.copyMakeBorder(tx,M,M,M,M,0); zz=np.zeros(o.shape[:2],'f4')
    else: o,zz=bukum(tx,pc,(h[2]+h[3])/2,ust,M)
    if px<1:   # enine ikiye kat: sag yari solun ustunde
        q=o.transpose(1,0,2).copy(); n=q.shape[0]; c=n/2
        o2,z2=bukum(q,[(0,c,0),(c,n,A(px))],c*.5,lambda s:np.where(s>c,10*(1-e5(px)),0).astype('f4'),0,M+60*TS); o=o2.transpose(1,0,2).copy(); zz=z2.T+zz*.4
    return o,zz
def yaz(z,ad,p,dy=0):
    if p<=0: return
    im=Y[ad]; a=im[...,3]/255; ys=np.where(a.max(1)>0)[0]; y0,y1=ys[0]-4,ys[-1]+5; k=(y1-y0); d=(1-p)*k*1.05
    part=cv2.warpAffine(im[y0:y1],np.float32([[1,0,0],[0,1,d]]),(W,k),flags=1,borderMode=0); q=part[...,3:]/255*min(1,p*1.6); z[y0:y1]=z[y0:y1]*(1-q)+part[...,:3]*q
Y={a:cv2.imread(f'y_{AD}_{a}.png',-1).astype('f4') for a in('l1','l2','l3','l4')} if os.path.exists(f'y_{AD}_l1.png') else {}
sx=np.linspace(0,1,W,dtype='f4')[None]; sy=np.linspace(0,1,H,dtype='f4')[:,None]; ISIK=1.07-.17*np.hypot(sx-.28,sy-.22)
def kare(i):
    t=i/FPS
    cs=np.exp(key(t,[(a,L_(b)) for a,b in A_['cs']])); cx=key(t,A_['cx']); cy=key(t,A_['cy'])
    C=lambda k,x,y:np.float32([[cs*k,0,(x-cx)*cs+W/2],[0,cs*k,(y-cy)*cs+H/2]])
    z=np.float32(A_['z'])*(ISIK[...,None]); z+=cv2.warpAffine(zn,C(1,-210,-190),(W,H),flags=1,borderMode=cv2.BORDER_REFLECT)[...,None]
    px=e5((t-4.05)/1.0); pu=e5((t-4.95)/1.15); pd=e5((t-5.45)/1.15); o,zz=havlu(px,pu,pd)
    if A_['rot']: o,zz=np.rot90(o).copy(),np.rot90(zz).copy()
    def koy(im,k,x,y,yuk,zm=None,par=0):
        nonlocal z
        g=cs*k; pre=im.copy(); pre[...,:3]*=pre[...,3:]/255
        if g<1: pre=G(pre,.42*np.sqrt(1/g**2-1))
        q=cv2.warpAffine(pre,C(k,x,y),(W,H),flags=cv2.INTER_LINEAR if g<1 else cv2.INTER_CUBIC,borderMode=0).clip(0,255); al=q[...,3]/255
        sm=cv2.resize(al,(W//2,H//2),interpolation=cv2.INTER_AREA); hz=0
        if zm is not None: hz=cv2.resize(cv2.warpAffine(zm,C(k,x,y),(W,H)),(W//2,H//2)); hz=float(np.percentile(hz[sm>.5],90)) if (sm>.5).any() else 0
        yu=yuk+hz*.10
        for d,gg,c in((yu*2.2,yu*2.4,.26),(yu*.8,yu*.8,.24),(1.5,2,.28)):
            d,gg=d*cs/2,max(gg*cs/2,.6); s=G(cv2.warpAffine(sm,np.float32([[1,0,d],[0,1,d]]),(W//2,H//2)),gg); z*=1-c*(cv2.resize(s,(W,H))[...,None]*np.float32([1.05,1,.95]))
        L=np.clip(ISIK[...,None]+.02,.9,1.02); z=z*(1-al[...,None])+q[...,:3]*L; return al
    koy(o,K,TX0-M*K,TY0-M*K,3,zz); al=koy(pk,PK,PX,PY,11)
    pt=(t-.35)/1.9
    if 0<pt<1:   # mat filmde yumusak isik gecisi
        X=np.arange(W,dtype='f4')[None]-(np.arange(H,dtype='f4')[:,None]-H/2)*.45; b=np.exp(-((X-(-350+1900*e5(pt)))/120)**2)*al*np.sin(np.pi*pt); z+=b[...,None]*np.float32([26,24,30])*(1 if AD=='marriott' else .6)
    for n_,t0 in zip(('l1','l2','l3','l4'),A_['yz']): yaz(z,n_,eo((t-t0)/.85))
    z+=np.random.default_rng(i).normal(0,1.1,(H,W,1)).astype('f4'); return z.clip(0,255).astype('u1')
if __name__=='__main__':
    os.makedirs('film_'+AD,exist_ok=True); a=sys.argv[1]
    L=[int(v) for v in a.split(',')] if ',' in a else range(int(a),N,int(sys.argv[2]))
    for i in L: cv2.imwrite(f'film_{AD}/{i:04d}.png',kare(i),[cv2.IMWRITE_PNG_COMPRESSION,1])
