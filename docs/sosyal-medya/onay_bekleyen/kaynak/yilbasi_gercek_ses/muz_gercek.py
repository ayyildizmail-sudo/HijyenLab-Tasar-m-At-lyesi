import mido,numpy as np,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;SUR=29.0;B=.59;Z=2.92;N=int(SR*(SUR+1));tb=lambda b:Z+b*B
ev=[];kan={}
def prog(ch,p,vol,pan=64,rev=60):kan[ch]=1;ev.extend([(0,mido.Message('program_change',channel=ch,program=p)),(0,mido.Message('control_change',channel=ch,control=7,value=vol)),(0,mido.Message('control_change',channel=ch,control=10,value=pan)),(0,mido.Message('control_change',channel=ch,control=91,value=rev))])
def nt(ch,n,t,d,v):ev.append((max(t,0),mido.Message('note_on',channel=ch,note=n,velocity=int(v))));ev.append((max(t,0)+d,mido.Message('note_off',channel=ch,note=n)))
def trem(ch,n,t,d,v,h=.075):
    q=0
    while q<d-.03:nt(ch,n,t+q,h*.95,v*(.82+.18*((int(q/h)%2)==0)));q+=h
# ortak: yaylı, piko, bas, çelesta
prog(0,48,78,50,80);prog(1,45,92,78,60);prog(2,32,95,64,30);prog(3,8,88,84,90)
# açılış: çelesta saat gibi, yaylı fısıltı
for i,n in enumerate([77,72,77,72,79]):nt(3,n,i*.59-.03+.0,.5,56)
for n in(53,60,65):nt(0,n,.05,2.7,40)
AK=[[53,57,60]]*4+[[52,55,58,60]]*0
C={'F':(41,[57,60,65]),'C7':(36,[58,60,64]),'F7':(45,[57,60,63]),'Bb':(46,[58,62,65]),'D':(38,[57,62,66]),'Dm':(38,[57,62,65]),'Gm':(43,[58,62,67])}
SIRA=['F','F','C7','C7','F','F7','Bb','D','F','Dm','C7']
for i,a in enumerate(SIRA):
    b,k=C[a];t=tb(2*i);nt(2,b,t,.5,88);nt(2,b+7 if a!='D' else b,t+B,.45,72)
    for j in range(4):
        for n in k:nt(1,n,t+j*B/2+(0),.2,(50,40,58,42)[j]+i*1.6)
    for n in k:nt(0,n,t,2*B,34+i*2.6)
# her dil kendi çalgısıyla
EN=[(65,0,1.5),(65,1.5,.5)];DIL=[(4,56,100,EN),(5,60,118,[(65,0,1),(69,1,1)]),(6,15,120,[(67,0,1.5),(65,1.5,.5)]),(7,24,125,[(67,0,1),(69,1,1)]),(8,107,120,[(65,0,1.5),(65,1.5,.5)]),(10,25,112,[(69,0,1),(72,1,1)]),(11,21,104,[(74,0,1.0),(73,1,.25),(74,1.25,.25),(77,1.5,.5)]),(12,104,96,[(74,0,.5),(75,.5,.25),(78,.75,.5),(75,1.25,.25),(74,1.5,.5)]),(13,75,120,[(72,0,1.5),(69,1.5,.5)]),(14,105,112,[(69,0,1),(65,1,1)]),(15,24,125,[(67,0,1.5),(65,1.5,.5)])]
for i,(ch,p,vol,ns) in enumerate(DIL):
    prog(ch,p,vol,(74,54)[i%2],70);t0=tb(2*i);dil=i+1
    for n,b,d in ns:
        t=t0+b*B;d*=B
        if dil in(3,6):trem(ch,n+12,t,d,104);nt(ch,n,t,d,70)
        elif dil==10:trem(ch,n+12,t,d,96);trem(ch,n,t,d,70)
        elif dil==4:
            nt(ch,n,t,d,108);nt(ch,n+12,t,d,96)
            for q,m in enumerate((n-9,n-5)):nt(ch,m,t+.03*q,d,74)
        elif dil==11:
            for q,m in enumerate((n,n+4,n+7,n+12)):nt(ch,m if m%12 not in(11,) else m-1,t+q*d/4,d*.6,98-6*q)
        elif dil==5:nt(ch,n+12,t,d,110);nt(ch,n+7,t+.06,d,60)
        elif dil==8:nt(ch,n,t,d*1.1,108);nt(ch,50,t,d,50)
        elif dil in(1,2):nt(ch,n,t,d*.95,100);nt(ch,n-5 if dil==1 else n-12,t,d*.95,74);nt(3,n+12,t,.5,58)
        else:nt(ch,n if dil!=9 else n+12,t,d*.97,104)
nt(4,60,tb(-1),B*.9,82)
P=lambda n,t,v:nt(9,n,t,.2,v)
for i in range(11):
    t=tb(2*i);P(36,t,58+i*3)
    if i==3:[P(85,t+q*B/4,90 if q%4 in(0,3) else 62) for q in range(8)]          # kastanyet
    elif i==7:[P(n,t+q*B/4,v) for q,n,v in((0,64,110),(1,62,70),(2,63,96),(3,62,66),(4,64,104),(5,62,60),(6,63,98),(7,63,80))]  # darbuka
    elif i in(6,9):[P(54,t+q*B/2,72) for q in range(4)]
    elif i>1:[P(42,t+q*B/2,44+i*2) for q in range(4)]
# 3-2-1
prog(4,56,100,74,70)
for j in range(3):
    t=tb(22+2*j)
    for n in(36,48):nt(2,n if n>40 else 43-7,t,1.0,92+8*j)
    P(41,t,100+8*j);P(36,t,112);nt(3,84+2*j*0,t,.9,100);nt(3,72,t,.9,92)
    for q in range(4):
        for n in(58,60,64,67):nt(1,n+(12 if j==2 else 0),t+q*B/2,.18,66+j*18)
for n in(48,55,58,64,70):nt(0,n,tb(22),6*B-.05,62)
for q in range(48):P(38,tb(22)+q*B/8,18+q*1.75)
nt(4,74,tb(27),B*.9,112);nt(5,62,tb(27),B*.9,108)
# büyük nakarat: tam orkestra
MEL=[(72,28,1.5),(69,29.5,.5),(69,30,1),(65,31,1),(67,32,1.5),(65,33.5,.5),(67,34,1),(69,35,1),(65,36,1),(62,37,1),(60,38,1),(65,39,4.6)]
for n,b,d in MEL:
    t=tb(b);d*=B
    nt(4,n,t,d*.97,116);nt(4,n-(3 if n in(72,) else 4 if n in(69,) else 5),t,d*.97,86);nt(5,n-12,t,d,112);nt(0,n+12,t,d,104);nt(0,n,t,d,96);nt(3,n+12,t,min(d,.9),96)
    if b<34:trem(6,n+12,t,d,84)                                                  # saz tınısı: Türkçe burada katılıyor
UA=[('F',28,2),('F',30,2),('C7',32,2),('C7',34,1),('F7',35,1),('Dm',36,1),('Gm',37,1),('C7',38,1),('F',39,4.6)]
for a,b,d in UA:
    q,k=C[a];nt(2,q,tb(b),d*B,112);nt(5,q+12,tb(b),d*B*.95,84)
    for n in k:nt(0,n,tb(b),d*B,88);nt(1,n+12,tb(b),.3,90)
for b in np.arange(28,39,1):
    if 32<=b<34:continue
    P(36,tb(b),118);P(38,tb(b)+B/2,78) if b%2 else P(39,tb(b)+B/2,50);P(42,tb(b)+B/2,70)
for q in range(16):P(38,tb(32)+q*B/8,40+q*4.6)
for b in(28,34,37,39):P(49,tb(b),122);P(57,tb(b)+.01,100);P(41,tb(b),124);P(36,tb(b),127)
for q in range(8):P(43,tb(38)+q*B/8,60+q*8)
for i,n in enumerate((65,69,72,77,81,84)):nt(3,n+0,tb(40)+i*B/3,1.4,92-5*i)
for i,n in enumerate((72,77)):nt(4,n,tb(41)+i*B,B*(.9 if i==0 else 2),92)
def cal(E,ad):
    E=sorted(E,key=lambda e:(e[0],e[1].type=='note_on'));mf=mido.MidiFile(ticks_per_beat=1000);tr=mido.MidiTrack();mf.tracks.append(tr);p=0
    for t,m in E:k=int(round(t*2000));tr.append(m.copy(time=k-p));p=k
    mf.save(f'm/{ad}.mid');subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r',str(SR),'-R','1','-C','0','-F',f'm/{ad}.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f'm/{ad}.mid'],check=True,capture_output=True)
    a=wavfile.read(f'm/{ad}.wav')[1].astype('f4')/32768;o=np.zeros((N,2),'f4');n=min(N,len(a));o[:n]=a[:n];return o
rm=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
def zarf(x,H):                                    # bölüm bölüm hedef seviye
    g=np.zeros(N,'f4')
    for (a,b,h) in H:
        i,j=int(a*SR),min(int(b*SR),N);g[i:j]=np.clip(h-rm(x[i:j]),-20,20)
    k=int(.09*SR);g=np.convolve(np.pad(g,(k,k),'edge'),np.ones(k)/k,'same')[k:-k];return x*(10**(g/20))[:,None]
sol=[e for e in ev if e[1].channel in(4,5,6,7,8,10,11,12,13,14,15)];ark=[e for e in ev if e[1].channel in(0,1,2,3,9)]
S_,A_=cal(sol,'sol'),cal(ark,'ark')
print('ham solo-arka',[round(rm(S_[int((2.92+1.18*i)*SR):int((4.1+1.18*i)*SR)])-rm(A_[int((2.92+1.18*i)*SR):int((4.1+1.18*i)*SR)]),1) for i in range(11)])
HA=[(0,2.3,-25)]+[(2.92+1.18*i-(.6 if i==0 else 0),2.92+1.18*(i+1),-22.5+.2*i) for i in range(11)]+[(15.9,17.08,-19.5),(17.08,18.26,-18),(18.26,19.42,-16.5),(19.42,21.78,-15.5),(21.78,22.96,-16.5),(22.96,25.9,-15.5),(25.9,27.2,-15.5),(27.2,30,-18.5)]
HS=[(0,2.3,-40)]+[(2.92+1.18*i-(.6 if i==0 else 0),2.92+1.18*(i+1),-18+.1*i) for i in range(11)]+[(15.9,18.8,-30),(18.8,19.42,-17),(19.42,25.9,-14.5),(25.9,27.2,-15),(27.2,30,-18.5)]
mz=zarf(S_,HS)+zarf(A_,HA)
# --- efektler
R=np.random.default_rng(3);fx=np.zeros((N,2),'f4')
def kat(t,s,g=1,pan=0.):
    i=int(t*SR);j=0
    if i<0:j=-i;i=0
    s=s[j:];m=min(len(s),N-i)
    if m>0:fx[i:i+m,0]+=s[:m]*g*np.sqrt((1-pan)/2);fx[i:i+m,1]+=s[:m]*g*np.sqrt((1+pan)/2)
def gur(d):return R.normal(0,1,int(d*SR)).astype('f4')
def bnt(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x).astype('f4')
T=lambda d:np.arange(int(d*SR))/SR
def tik(g=1,f=2400):t=T(.06);return (np.sin(2*np.pi*f*t)*np.exp(-t*160)+.6*bnt(gur(.06),2500,7000)*np.exp(-t*260))*g
def vin(d=.42):t=T(d);x=gur(d);e=np.sin(np.pi*np.clip(t/d,0,1)**1.6)**2;return (bnt(x,300,1200)*(1-t/d)+bnt(x,1200,5000)*(t/d))*e
def pat(b=1.):
    d=1.6;t=T(d);o=np.sin(2*np.pi*(46*t+52*(1-np.exp(-t*16))/16))*np.exp(-t*5.5)*1.3+bnt(gur(d),60,900)*np.exp(-t*8)*1.6;c=np.zeros(len(t),'f4')
    for _ in range(int(90*b)):
        i=int((.12+R.gamma(2,.2))*SR)
        if i<len(c)-900:c[i:i+900]+=bnt(gur(900/SR),2500,11000)*np.exp(-np.arange(900)/110)*R.uniform(.1,.6)
    return o+c*.7
def isl(d=.6):t=T(d);f=900+1500*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)*.12+bnt(gur(d),1500,6000)*np.sin(np.pi*t/d)**2*.10
def par(d=.5):
    o=np.zeros(int((d+.6)*SR),'f4')
    for _ in range(26):
        f=R.choice([2093,2349,2637,3136,3520,4186]);i=int(R.uniform(0,d)*SR);t=T(.5);o[i:i+len(t)]+=(np.sin(2*np.pi*f*t)*np.exp(-t*14)*R.uniform(.02,.07))
    return o

def ters(d):t=T(d);return bnt(gur(d),400,9000)*(t/d)**3
# --- GERCEK KAYITLAR (USC Cinema / Sunset Editorial, CC0): yapay efektlerin yerine, ayni zamanlama ve seviye
G={k:wavfile.read(f'gk/n/{k}.wav')[1].astype('f4')/32768 for k in('buyuk','cat','roman','firla','fsw','islik','saat2','saat3')}
def kes(k,a,d,gi=.003,ci=.25):
    x=G[k][int(a*SR):int((a+d)*SR)].copy();n=len(x);p=int(gi*SR);q=int(min(ci,d*.6)*SR);x[:p]*=np.linspace(0,1,p);x[-q:]*=np.cos(np.linspace(0,np.pi/2,q))**2;return x
def es(x,y,k=1.):                                  # x'i, yerine gectigi y ile ayni etkin seviyeye getir
    e=lambda z:np.sqrt((z**2).sum());x=x*(e(y)/(e(x)+1e-9))*k;return x
_t,_v,_p,_i,_r=tik,vin,pat,isl,ters
BU=[(3.13,2.1),(5.36,1.9),(7.47,1.7),(8.74,1.6),(10.38,1.8)];KU=[('cat',a-.01,1.5) for a in(5.72,11.86,18.53,25.29,37.58,42.47,44.34,46.19)]+[('roman',a-.01,.62) for a in(4.67,5.41,6.05)]
sy=dict(t=0,b=0,k=0,v=0,i=0)
def tik(g=1,f=2400):
    sy['t']+=1;a=(1.96,2.97,3.98,4.99,6.0,6.76)[sy['t']%6];return es(kes('saat2',a-.012,.2,.002,.08),_t(g,f),1.5)
def pat(b=1.):
    if b>=1.4:sy['b']+=1;a,d=BU[(sy['b']-1)%5];return es(kes('buyuk',a,d,.004,.8),_p(b),1.)
    sy['k']+=1;k,a,d=KU[sy['k']%len(KU)];x=es(kes(k,a,d,.002,.5),_p(b),.9);return np.pad(x,(0,max(0,int(1.6*SR)-len(x))))
def vin(d=.42):sy['v']+=1;x=kes('fsw',.12,.75,.09,.45) if sy['v']%2 else kes('firla',.05,.7,.12,.45);return es(x,_v(d),.9)
def isl(d=.6):
    sy['i']+=1;a=(1.98,4.74,10.95,13.8,17.05)[sy['i']%5];return es(kes('islik',a,.6,.05,.25),_i(d),.9)
def ters(d):return es(kes('firla',.0,min(d,3.),.01,.9*d)[::-1],_r(d),1.)
def par(d=.5):x=sosfilt(butter(2,2500,'high',fs=SR,output='sos'),kes('buyuk',11.2,1.1,.03,.7)).astype('f4');return x/(np.sqrt((x**2).mean())+1e-9)*.008
for i in range(5):
    if i>1:kat(i*.42+.03,tik(.55,2400 if i%2 else 2000))
kat(0,pat(1.4),.62);kat(.02,par(.6),.9);kat(.62,vin(.45),.5)
for k in range(1,12):
    v=2.5+1.18*(k-1);pn=.6*np.sin(np.radians(30*k));kat(v-.02,vin(),.30,pn);kat(v,tik(.5),1,pn);kat(v+.42,pat(.6),.20,pn);kat(v+.36,par(),.8,0);kat(v+.52,pat(.5)[:int(SR*1.2)]*np.linspace(1,0,int(SR*1.2)),.09,-pn)
for z in(15.9,17.08,18.26):kat(z,tik(.9,1700));kat(z,par(.3),.8)
BOM,UC,KUR,DON,SON=19.44,21.62,22.98,24.75,25.93
kat(BOM-1.1,ters(1.1),.42);kat(KUR-1.3,ters(1.3),.5);kat(SON-.7,ters(.7),.25)
for z,g in((BOM,.95),(KUR,.75),(DON,.38),(SON,.9)):kat(z,pat(1.6),g)
kat(UC,es(kes('islik',4.74,1.36,.5,.3),_i(1.36),1.2),1)
for z in(23.57,24.16,24.75,25.93):kat(z-.36,vin(.36),.38)
SH=[(BOM+.35,-1),(BOM+.6,1),(BOM+.95,-1),(BOM+1.25,1),(BOM+1.6,0),(BOM+2.1,-1),(KUR+.3,-1),(KUR+.6,1),(KUR+.95,-1),(KUR+1.3,1),(DON+.25,0),(DON+.55,1),(DON+.85,-1),(SON+.25,-1),(SON+.5,1),(SON+.85,-1),(SON+1.15,1),(SON+1.5,0),(SON+1.85,1),(SON+2.2,-1),(SON+2.5,1)]
for z,p in SH:kat(z-.55,isl(),.35,.7*p);kat(z,pat(.9),.21,.7*p)
ir=np.random.default_rng(8).normal(0,1,(int(1.4*SR),2))*np.exp(-np.arange(int(1.4*SR))/SR*4.2)[:,None];w=np.stack([fftconvolve(fx[:,c],ir[:,c])[:N] for c in(0,1)],1);fx=fx+w*.018
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
fx*=10**((-22.5-rms(fx))/20);o=mz+fx
o=np.tanh(o*.72);s=int(SUR*SR);o=o[:s];f=int(.7*SR);o[-f:]*=np.cos(np.linspace(0,np.pi/2,f))[:,None]
np.save('m/fx_g.npy',fx);wavfile.write('m/ham_g.wav',SR,(np.clip(o,-1,1)*32767).astype('i2'))
print('muzik rms',rms(mz),'fx',rms(fx));print([round(rms(o[i*SR:(i+1)*SR]),1) for i in range(29)])
