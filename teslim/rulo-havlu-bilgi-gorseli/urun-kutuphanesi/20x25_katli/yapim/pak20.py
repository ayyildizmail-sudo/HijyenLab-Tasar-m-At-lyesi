"""20x25 katli havlu paketleri: gercek fotograf. Telefon golgesi ve kirisik giderilir, uzun kenar duzelir; logo/yazi fotograftaki gibi kalir, yeniden cizilmez."""
import cv2, numpy as np
E={'6919':('cemcem',0,[(45,52),(140,50),(290,56),(500,57),(700,60),(850,61),(1000,57),(1200,53),(1345,49)],[(45,771),(95,768),(200,766),(400,764),(560,764),(800,768),(1000,772),(1200,779),(1345,781)],(200,320,1190,620)),
'6920':('inspera',0,[(45,51),(110,49),(145,53),(300,60),(500,61),(720,63),(800,60),(1000,58),(1200,52),(1345,48)],[(45,751),(100,748),(300,747),(500,748),(700,748),(900,753),(1200,757),(1345,753)],(420,300,980,720)),
'6916':('fresko',0,[(45,47),(130,46),(300,48),(500,52),(700,55),(850,59),(1000,56),(1200,51),(1345,49)],[(45,758),(110,760),(400,759),(600,756),(800,753),(1000,749),(1230,748),(1345,751)],(380,230,1080,670)),
'6912':('yirmibir',1,[(45,51),(300,54),(600,59),(900,63),(1190,63),(1230,60),(1345,51)],[(45,761),(120,759),(300,753),(500,751),(700,748),(850,751),(1000,751),(1200,753),(1345,761)],(470,200,940,660)),
'6914':('meshur_aydin',0,[(45,49),(300,51),(600,50),(900,51),(1000,52),(1200,48),(1345,50)],[(45,760),(200,759),(400,756),(650,756),(850,755),(1000,760),(1200,762),(1345,760)],(230,180,1140,640)),
'6915':('aslanci_gurme',0,[(45,50),(120,53),(210,63),(400,65),(700,65),(900,67),(1040,64),(1200,56),(1345,51)],[(45,766),(130,767),(250,762),(500,759),(750,755),(1000,756),(1180,757),(1230,765),(1345,769)],(395,100,965,415))}
sm=lambda t:t*t*(3-2*t); G=lambda z,a,b=None:cv2.GaussianBlur(z,(0,0),sigmaX=a,sigmaY=b or a)
v=[]
for k,(ad,koyu,T,B,(x0,y0,x1,y1)) in E.items():
    r=cv2.imread(f'r{k}.png'); h,w=r.shape[:2]; yy,xx=np.mgrid[0:h,0:w].astype('f4'); X=np.arange(w)
    if ad=='aslanci_gurme':   # dikis uzerindeki siyah baski lekeleri
        g=cv2.cvtColor(r,6).astype('f4'); lk=(g<cv2.medianBlur(g.astype('u1'),31)*.72).astype('u1'); lk[:440]=0; r=cv2.inpaint(r,cv2.dilate(lk,np.ones((7,7),'u1')),5,cv2.INPAINT_TELEA)
    # uc disleri disinda kalan zemin yerine filmin kendisi uzatilir
    for i in range(62): r[:,i]=r[:,124-i]; r[:,w-1-i-(w-1396)]=r[:,w-1-124+i-(w-1396)] if i<62 else 0
    top=np.interp(X,*zip(*T)); bot=np.interp(X,*zip(*B)); u=(X-w/2)/(w/2); wg=np.where((X>45)&(X<1345),1,1e-3); tt=np.polyval(np.polyfit(u,top,4,w=wg),u); tb=np.polyval(np.polyfit(u,bot,4,w=wg),u); g1=lambda z:G(z.reshape(1,-1).astype('f4'),6)[0]
    dt,db=g1(top-tt)+2.5,g1(bot-tb)-2.5; my=yy+dt*(1-sm(np.clip((yy-tt)/60,0,1)))+db*(1-sm(np.clip((tb-yy)/45,0,1)))
    my=np.clip(my,(top+2.5)[None],(bot-2.5)[None]).astype('f4'); r=cv2.remap(r,xx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    lab=cv2.cvtColor(r.astype('f4')/255,cv2.COLOR_BGR2LAB); L,a,b=[lab[...,i] for i in range(3)]; L=L*2.55
    box=(xx>x0)&(xx<x1)&(yy>y0)&(yy<y1); ref=G(cv2.medianBlur(L.clip(0,255).astype('u1'),41).astype('f4'),15)
    if koyu: ink=(L>ref+13)&box&((np.hypot(xx-705,yy-430)<232)); ink&=(G(L,1)-G(L,9)>5)
    else:
        fa,fb=[float(np.median(z[(yy>150)&(yy<200)&(xx>250)&(xx<1150)])) for z in (a,b)]; F=G(cv2.dilate(G(L,2),np.ones((61,61))),25); ink=((L<F*.80)|(np.hypot(a-fa,b-fb)>9))&box
    ink=ink.astype('u1'); ink=cv2.dilate(cv2.morphologyEx(ink,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(9,9))),cv2.getStructuringElement(2,(9,9))); n=(1-ink).astype('f4'); soft=np.clip(G(ink.astype('f4'),1.2),0,1)
    def nb(z,s,t=None): return G(z*n,s,t)/np.maximum(G(n,s,t),1e-3)
    fil=lambda z:np.where(ink>0,np.where(G(n,14)>.06,nb(z,14),nb(z,70)),z); S=fil(L)
    e=np.minimum(xx-150,1215-xx); g0=np.clip(e/45,0,1); g=sm(np.clip(e/160,0,1)); bd=G(((yy>468)&(yy<640)).astype('f4'),3) if ad=='aslanci_gurme' else 0; g0=g0*(1-.8*bd); g=g*(1-bd); low=G(S,150,60); mid=G(S,10); D=mid-low; f=S-mid
    base=float(np.median(low)); hedef=237. if not koyu else base*1.22; low2=base+(low-base)*(.55-.27*g)
    S2=(low2+np.clip(D,-30,34)*(1-g0)+np.clip(D,-20,20)*g0*(.55-(.37 if not koyu else .25)*g)+f*(1-g0+g0*(.5-.2*g)))*hedef/base
    ic=np.minimum(yy-tt,tb-yy); S2+=(-20*np.exp(-np.clip(ic,0,None)/9)-9*np.exp(-np.clip(ic,0,None)/40)+7*np.exp(-((ic-16)/9)**2))*(1 if not koyu else .5)     # yastik hacmi
    if koyu:
        N=S2+(L-S)*1.2*(ink>0); af,bf=G(a,60),G(b,60); m=(.35+.65*(1-g0))*(1-soft); a2=af+(a-af)*np.maximum(m,soft); b2=bf+(b-bf)*np.maximum(m,soft); st=G(((xx>1326)|((xx>1312)&(G(np.hypot(a,b),2,14)<13))).astype('f4'),1.2,10)>.5; N=np.where(st,np.minimum(L*1.3,240),N); a2=np.where(st,0,a2*1.2); b2=np.where(st,1,b2*1.2)
    else:
        t=np.clip(L/np.maximum(S,1),0,1.03); N=np.where(ink>0,S2*(t if ad!='meshur_aydin' else t),S2); N=np.where(N>240,240+(N-240)*.35,N); fa2,fb2=fil(a),fil(b); c=soft; a2=(a-G(fa2,20))*np.where(ink>0,1.45,.12); b2=(b-G(fb2,20))*np.where(ink>0,1.45,.12)+.8
    N=N+(N-G(N,1.6))*.5
    o=cv2.cvtColor(np.dstack([N.clip(0,251)/2.55,a2,b2]).astype('f4'),cv2.COLOR_LAB2BGR); o=(o*255).clip(0,255).astype('u1')
    # siluet: puruzsuz uzun kenar + duzgun testere uc
    p=27.; tri=lambda y,q:np.abs(((y+q)/p)%1-.5)*2; xl=48+9*tri(yy,0); xr=1344-9*tri(yy,9)
    al=np.clip(xx-xl+.5,0,1)*np.clip(xr-xx+.5,0,1)*np.clip((yy-tt[None])+.5,0,1)*np.clip((tb[None]-yy)+.5,0,1); al=(G(al.astype('f4'),.7)*255).clip(0,255).astype('u1')
    y,x=np.where(al>8); out=np.dstack([o,al])[y.min()-2:y.max()+3,x.min()-2:x.max()+3]; cv2.imwrite(f'paket20_{ad}.png',out); print(ad,out.shape,round(base))
    q=out[...,3:]/255.; z=np.full((800,1330,3),(96,100,104),'f4'); H,W=out.shape[:2]; K=np.zeros((800,1330),'f4'); K[20:20+H,12:12+W]=q[...,0]
    for d,s,c in((16,16,.4),(4,5,.4)): z*=1-c*G(np.roll(K,(d,d),(0,1)),s)[...,None]
    z[20:20+H,12:12+W]=z[20:20+H,12:12+W]*(1-q)+out[...,:3]*q; v.append(z)
cv2.imwrite('chk.png',np.vstack([np.hstack(v[i:i+2]) for i in(0,2,4)]).astype('u1'))
