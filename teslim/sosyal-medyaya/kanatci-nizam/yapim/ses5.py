import numpy as np,librosa,soundfile as sf
from scipy.signal import butter,sosfiltfilt
sr=48000; T=29.0; N=int(T*sr); z=np.arange(N)/sr; K='/tmp/claude-0/s/063606834060/scratchpad/kn/sesk/'
def al(f,a,b,lo=100,hi=11000,fi=.006,fo=.08,h=1.):
    y=librosa.load(K+f,sr=sr)[0][int(a*sr):int(b*sr)]; y=np.interp(np.arange(0,len(y)-1,h),np.arange(len(y)),y) if h!=1 else y; y=sosfiltfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),y); y/=abs(y).max()+1e-9; n,m=int(fi*sr),int(fo*sr); y[:n]*=np.linspace(0,1,n); y[-m:]*=np.linspace(1,0,m)**1.5; return y
fx=np.zeros((N,2))
def kon(x,t,a,p=0.): i=int(t*sr); x=x[:max(0,N-i)]; fx[i:i+len(x)]+=x[:,None]*a*np.array([1-p,1+p])*.707
kon(al('2590.wav',.2,1.5,500,9000,.3,.3),.05,.07,-.2)              # dusen kivilcim
kon(al('2494.wav',.6,2.2,150,7000,.02,1.0),1.0,.16)               # logo tutusur
kon(al('2590.wav',1.3,6.1,200,9000,.4,1.0),1.5,.12)               # kor
f1=al('74.wav',.60,.80,60,8000,.01,.08,.55); f3=al('74.wav',1.55,1.76,60,8000,.01,.08,.5)   # agir kanat
for t,x,a in((3.22,f3,.07),(3.93,f1,.10),(4.50,f3,.06),(5.08,f1,.10),(5.62,f3,.08)): kon(x,t,a)
kon(al('2494.wav',.6,5.2,300,9500,.05,1.6),6.15,.20)
for t,x,a in((10.45,f1,.26),(11.05,f3,.20),(11.65,f1,.18)): kon(x,t,a)
kon(al('2494.wav',.6,5.2,300,9500,.3,1.5),10.9,.24); kon(al('2590.wav',1.3,6.1,200,9000,.4,1.5),11.0,.14)
kon(al('2590.wav',.2,2.6,500,9000,.2,.8),16.2,.12)
for t,x,a in((22.75,f1,.09),(23.40,f3,.07),(24.05,f1,.07)): kon(x,t,a)
kon(al('2590.wav',1.3,6.1,300,9000,.6,2.),24.4,.05)              # tavada/mangalda cizirti
OF=22.46; m=librosa.load(K+'642.mp3',sr=sr,mono=False,offset=OF,duration=T+.1)[0].T[:N]
r=np.sqrt(np.convolve((m**2).mean(1),np.ones(9600)/9600,'same')); m=m*(np.clip(r,.02,None)**-.45)[:,None]; m=m/np.sqrt((m**2).mean())*.15; m*=np.clip(z/.03,0,1)[:,None]
for K0,g in((16.30+1.34,1.45),(24.75+1.25,1.)):
    kon(f1,K0-1.00,.16*g); kon(f3,K0-.62,.20*g); kon(f1,K0-.26,.16*g)
    kon(al('2494.wav',.6,2.2,120,8000,.015,1.2),K0-.02,.34*g); kon(al('2590.wav',.2,2.4,500,9000,.02,1.5),K0,.22*g)
ho=np.zeros((N,2)); ks=np.zeros(N)
def yanki(x):      # acik hava/salon: cok hafif iki yansima
    y=np.r_[x,np.zeros(sr//2)]
    for d,g in((.061,.16),(.113,.11),(.187,.07),(.29,.04)): k=int(d*sr); y[k:k+len(x)]+=x*g
    return y
for f,a,b,t,g in(('hz/2462.wav',.27,2.95,3.35,.55),):
    x=yanki(al(f,a,b,200,7500,.02,.25)); i=int(t*sr); ho[i:i+len(x)]+=x[:,None]*g*.8; ks[max(0,i-int(.08*sr)):i+int((b-a)*sr)]=1
w=int(.18*sr); ks=np.convolve(ks,np.ones(w)/w,'same'); m*=(1-.25*ks)[:,None]
M=lambda q,a,b:20*np.log10(np.sqrt((q[int(a*sr):int(b*sr)]**2).mean())+1e-9); print('otus/muzik',[(round(M(ho,a,b),1),round(M(m+fx,a,b),1)) for a,b in((3.5,5.7),)]); fx=fx+ho
sf.write('/dev/shm/kn_t.wav',np.tanh((m+fx)*np.clip((T-z)/1.4,0,1)[:,None]),sr); a=abs(fx).max(1)>.01; print('efekt/muzik dB',20*np.log10(np.sqrt((fx[a]**2).mean())/.15),'ilk sn',20*np.log10(np.sqrt((m[:sr]**2).mean())))
