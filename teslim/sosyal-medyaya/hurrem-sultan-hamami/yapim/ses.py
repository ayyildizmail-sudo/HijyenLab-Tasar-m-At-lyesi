import numpy as np,subprocess,sys
SR=48000; SURE=28.2; N=int(SR*SURE)
def oku(f,a=0,d=None):
    c=['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-']; return np.frombuffer(subprocess.run(c,capture_output=True).stdout,'f4').reshape(-1,2).copy()
def sol(x,g,c):
    n=len(x); e=np.ones(n); a,b=int(g*SR),int(c*SR); e[:a]=np.sin(np.linspace(0,np.pi/2,a))**2; e[n-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2; return x*e[:,None]
def koy(M,x,t,g): i=int(t*SR); x=x[:N-i]; M[i:i+len(x)]+=x*g
from scipy.signal import butter,sosfilt,fftconvolve
hp=lambda x,f:sosfilt(butter(2,f,'hp',fs=SR,output='sos'),x,axis=0)
# muzik: 62.54 sn'deki giris -> filmde 19.29 sn (paketin aydinlanmasi)
B=62.54-19.29; mz=oku('muz/inspiring-turkish-music-128486.mp3',B,SURE); mz=sol(mz,.03,2.6); M=np.zeros((N,2)); koy(M,mz,0,1.)
# gercek damla kaydi (aporee 51884, kamu mali); hamam yankisi: kisa, gercekci oda sonumu
R=np.random.default_rng(2); n=int(1.9*SR); ir=R.normal(0,1,(n,2))*np.exp(-np.arange(n)/SR*3.6)[:,None]; ir=sosfilt(butter(1,[250,4200],'bp',fs=SR,output='sos'),ir,axis=0); ir/=np.sqrt((ir**2).sum(0))
def oda(x,w): p=np.vstack([x,np.zeros((n,2))]); y=np.stack([fftconvolve(p[:,k],ir[:,k])[:len(p)] for k in(0,1)],1); return p*(1-w*.5)+y*w*.8
F='ses_h/aporee_51884_59251.mp3'
def damla(t0,once=.06,sonra=.45): x=oku(F,t0-once,once+sonra); return sol(hp(x,160),.02,.25)
def tepe(x): return np.abs(x).max()
D=damla(117.26); D/=tepe(D); pik=np.argmax(np.abs(D).max(1))/SR; koy(M,oda(D,.55),17.75-pik,.42)
for t,k,g in((12.05,112.88,.10),(13.9,99.48,.09),(15.5,95.18,.12),(16.6,71.64,.10)):
    d=damla(k); d/=tepe(d); koy(M,oda(d,.6),t-np.argmax(np.abs(d).max(1))/SR,g)
# tasa akan su: 11.3-13.0
if len(sys.argv)>2:
    a=oku(sys.argv[2],float(sys.argv[3]),2.3); a=sol(hp(a,180),.35,.8); a/=np.sqrt((a**2).mean()); koy(M,oda(a,.25),11.1,.035)
M=M/np.abs(M).max()*.7; M.astype('f4').tofile('mix.f32')
subprocess.run(f'ffmpeg -v error -y -f f32le -ar {SR} -ac 2 -i mix.f32 -af loudnorm=I=-14:TP=-1.5:LRA=11:linear=true,aresample=48000 -t {SURE} {sys.argv[1]}'.split())
x=oku(sys.argv[1]); print('0.5 sn:',' '.join(f'{20*np.log10(np.sqrt((x[i:i+SR//2]**2).mean())+1e-5):.0f}' for i in range(0,len(x)-SR//2+1,SR//2)))
