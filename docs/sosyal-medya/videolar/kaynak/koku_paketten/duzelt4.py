import cv2,numpy as np,json,re
# --- Flambau cicegi: HijyenLab'in kendi cicek gorselinden butun cicekler + tac yapraklari
a=cv2.imread('/home/user/HijyenLab-Tasar-m-At-lyesi/docs/sosyal-medya/videolar/kaynak/assets/koku-flambeau.png',-1)
def ton(p,dh,s,v):
    q=cv2.cvtColor(p[...,:3],cv2.COLOR_BGR2HSV).astype('f4'); q[...,0]=(q[...,0]+dh)%180; q[...,1]=(q[...,1]*s).clip(0,255); q[...,2]=(q[...,2]*v).clip(0,255)
    return np.dstack([cv2.cvtColor(q.astype('u1'),cv2.COLOR_HSV2BGR),p[...,3]])
def kirp(p,s):
    x,y,w,h=cv2.boundingRect((p[...,3]>12).astype('u1')); p=p[y:y+h,x:x+w].astype('f4'); m=p[...,3:]/255; p[...,:3]*=m
    p=cv2.resize(p,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); p[...,:3]/=np.maximum(p[...,3:]/255,1e-3); return cv2.copyMakeBorder(p.clip(0,255).astype('u1'),5,5,5,5,cv2.BORDER_CONSTANT)
L=[kirp(ton(a,d,s,v),k) for d,s,v,k in((0,1,1,.66),(-2,1.05,.92,.6),(2,1,1.06,.52),(0,1,1,.6),(-3,1.05,.95,.48))]
h,w=a.shape[:2]; Y,X=np.mgrid[:h,:w].astype('f4'); an=np.arctan2(Y-190,X-208); r=np.hypot(Y-190,X-208)
for c,g in((-.35,.16),(1.05,.2),(2.6,.15)):
    d=np.abs(np.angle(np.exp(1j*(an-c)))); p=a.copy(); p[...,3]=(p[...,3]*np.clip((g-d)/.03,0,1)*np.clip((r-52)/6,0,1)).astype('u1'); L.append(kirp(p,.62))
for i,p in enumerate(L): cv2.imwrite(f'par/cicek{i}.png',p)
print([p.shape for p in L])
# --- yazilar: Reels arayuzunun ustunde kalsin
Yz=json.load(open('yazi_kokucik3.json'))['cik']
for k in Yz:
    if k[0] in 'abcde': Yz[k]=re.sub(r'top:(\d+)px',lambda m:f'top:{int(m[1])-(70 if k[0]=="a" else 85)}px',Yz[k])
for a_,b_ in(('top:1440','top:1345'),('top:1497','top:1402'),('top:1575','top:1465'),('top:1690','top:1563'),('../../logo-kobalt.png','logo-kobalt.png')): Yz['f3']=Yz['f3'].replace(a_,b_)
json.dump({'cik':Yz},open('yazi.json','w'),ensure_ascii=False)
s=open('yz.js').read(); s=re.sub(r"const css=.*?\[0\],A=","const css=fs.readFileSync('blinker.css','utf8')+fs.readFileSync('lx.css','utf8'),A=",s,flags=re.S); open('yz4.js','w').write(s)
f='../../../../../npm/package/files/lora-'
open('lx.css','w').write(''.join("@font-face{font-family:LX;font-weight:500;src:url(%s%s-500-normal.woff2);unicode-range:%s}"%(f,n,u) for n,u in(('latin-ext','U+0100-02FF,U+1E00-1EFF'),('latin','U+0000-00FF,U+0131,U+2000-206F')))+"@font-face{font-family:B;font-weight:600;src:local('x')}")
# --- film
k=open('kokucik3.py').read()
def deg(a_,b_):
    global k; assert k.count(a_)==1,(a_,k.count(a_)); k=k.replace(a_,b_)
deg("L='/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/rulo-havlu-bilgi-gorseli/urun-kutuphanesi/'","L='../../../urun-kutuphanesi/'")
deg("i,bl=bl,gol=4+16*yk if bl<4 else 0)\n    return z","i,bl=bl,gol=4+16*yk if bl<4 else 0)\n    return cv2.warpAffine(z,np.float32([[1,0,0],[0,1,-60]]),(W,H),flags=0,borderMode=cv2.BORDER_REFLECT)")
deg("yer=[(300,760,-13),(780,905,-9),(300,1075,-13),(780,1220,-9)]","yer=[(300,690,-13),(780,830,-9),(300,995,-13),(780,1135,-9)]")
deg("y('a',.1,2.05)","y('a',-1,2.05)")   # ilk karede yazi hazir
deg("calis('e_cik3'","calis('e_cik4'")
open('kokucik4.py','w').write(k)
