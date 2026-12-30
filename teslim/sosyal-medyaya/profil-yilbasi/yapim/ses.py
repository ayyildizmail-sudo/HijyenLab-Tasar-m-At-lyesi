# muzik: "Jingle Bells", ABD Deniz Piyadeleri Bandosu (whitehouse.gov kaydi, kamu mali); efektler Mixkit (kaynak satiri gerekmez)
import numpy as np,subprocess,soundfile as sf,json,scipy.signal as sg
R=48000; SURE=20.25; n=int(SURE*R); F='/dev/shm/fx/'
def oku(p,ss=0,t=None):
    a=['ffmpeg','-nostdin','-v','error','-ss',str(ss)]+(['-t',str(t)] if t else [])+['-i',p,'-ac','2','-ar',str(R),'-f','f32le','-']; return np.frombuffer(subprocess.run(a,capture_output=True).stdout,'f4').reshape(-1,2).copy()
m=oku('/dev/shm/nm/j1.mp3'); D0=.82
A=57.32-D0; EK=73.39; SON=95.90      # nakarat .82'de baslar; 73.39 olcu basinda son olcuye gecilir
vur=18.90; y1=EK-A                     # gecis ani (video)
B=SON-(vur-y1)                         # son vurus 18.90'da
print('gecis',round(y1,2),'son bolum basi',round(B,2))
def al(t0,t1): return m[int(t0*R):int(t1*R)]
x=.05; s=np.zeros((n,2)); a=al(A,EK+x); w=np.ones(len(a)); L=int(2*x*R); w[-L:]=np.cos(np.linspace(0,np.pi/2,L)); s[:len(a)]+=a*w[:,None]
b=al(B-x,103.2)[:n-int((y1-x)*R)]; w=np.ones(len(b)); w[:L]=np.sin(np.linspace(0,np.pi/2,L)); i=int((y1-x)*R); s[i:i+len(b)]+=b*w[:,None]
s[:int(.02*R)]*=np.linspace(0,1,int(.02*R))[:,None]; k=int(.45*R); s[-k:]*=np.linspace(1,0,k)[:,None]**1.3
s*=.5/np.sqrt((s**2).mean())*.25
def koy(f,t,db,ss=0,sure=None,hiz=1.):
    e=oku(F+f,ss,sure); 
    if hiz!=1: e=sg.resample_poly(e,100,int(100*hiz),axis=0)
    o=np.abs(e).max(1); p=int(np.argmax(o>.35*o.max())); e=e/o.max()*10**(db/20); e[-400:]*=np.linspace(1,0,400)[:,None]; i=int(t*R)-p; j=max(0,-i); e=e[j:]; i=max(i,0); e=e[:n-i]; s[i:i+len(e)]+=e
koy('2358.wav',.64,-9); koy('2358.wav',18.86,-11,hiz=.88)
for i,t in enumerate((5.85,6.36,6.86,7.37,7.62,7.87,8.38)): koy('1115.wav',t,-24,hiz=(1,1.08,.94,1.04,.97,1.1,.92)[i],sure=.35)
koy('3109.wav',8.86,-19)
sf.write('ham.wav',s*.8/np.abs(s).max(),R,subtype='FLOAT')
q=lambda f,af:subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i',f,'-af',af,'-f','null','-'],capture_output=True,text=True).stderr
j=q('ham.wav','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json'); J=json.loads(j[j.rindex('{'):])
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','ham.wav','-af',f"volume={-14-float(J['input_i'])}dB,alimiter=limit=.80:level=false:attack=3:release=80",'-ar','48000','ses.wav'])
v=oku('ses.wav').mean(1); print('dB/s',[int(20*np.log10(np.sqrt((v[i*R:(i+1)*R]**2).mean())+1e-6)) for i in range(20)]); print(q('ses.wav','ebur128=peak=true')[-420:])
