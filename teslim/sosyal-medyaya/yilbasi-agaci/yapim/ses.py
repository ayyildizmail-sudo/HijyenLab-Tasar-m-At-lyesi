import numpy as np,subprocess,soundfile as sf,librosa,scipy.signal as sg
S='/tmp/claude-0/s/063606834060/scratchpad/'; R=48000; SURE=28.0; n=int(SURE*R)
def oku(p,ss=0,t=None): 
    a=['ffmpeg','-nostdin','-v','error','-ss',str(ss)]+(['-t',str(t)] if t else [])+['-i',p,'-ac','2','-ar',str(R),'-f','f32le','-']; return np.frombuffer(subprocess.run(a,capture_output=True).stdout,'f4').reshape(-1,2).copy()
m=oku('marine.mp3'); y=m.mean(1); o=librosa.onset.onset_strength(y=y,sr=R,hop_length=480); on=librosa.onset.onset_detect(onset_envelope=o,sr=R,hop_length=480); T=on/100
c=[(round(t,2),round(float(o[k]),1)) for t,k in zip(T,on) if 38<t<44.5]; print('vurus',c)
import sys
HED=float(sys.argv[1]) if len(sys.argv)>1 else max((x for x in c if 40.3<x[0]<42.3),key=lambda x:x[1])[0]
off=HED-18.78; print('muzik basi',off)
a=int(off*R); s=m[a:a+n]; s=np.vstack([s,np.zeros((n-len(s),2))]) if len(s)<n else s
# kisik bolumu yumusakca yukselt (yavas kazanc)
r=np.sqrt(sg.convolve((s**2).mean(1),np.hanning(R*3)/np.hanning(R*3).sum(),'same')+1e-9); db=20*np.log10(r); hed=-20.; k=np.clip((hed-db)*.62,-2,9); k=np.where(np.arange(n)>25.5*R,0,k); k=sg.convolve(np.pad(k,R,'edge'),np.hanning(2*R)/np.hanning(2*R).sum(),'same')[R:-R]; s=s*(10**(k/20))[:,None]
s[:int(.04*R)]*=np.linspace(0,1,int(.04*R))[:,None]; s[-int(1.2*R):]*=np.linspace(1,0,int(1.2*R))[:,None]**1.5
# maytap citirtisi (gercek kayit), hafif
import glob; p=[x for x in glob.glob(S+'kn/sesk/*') if '2590' in x][0]; f=oku(p); print('citirti',p,len(f)/R)
b,ac=sg.butter(2,1800/(R/2),'high'); f=sg.lfilter(b,ac,f,axis=0); L=int(18.9*R); ad=int(min(len(f),3.0*R)); f=f[:ad]; w=np.hanning(ad)[:,None]**.5; e=np.zeros((L+ad,2)); q=0
while q<L: e[q:q+ad]+=f*w; q+=ad//2
e=e[:L]; e/=np.abs(e).max(); z=np.arange(L)/R; g=.05+.05*sum(np.exp(-((z-t)/.45)**2) for t in(.3,1.25,6.35,10.75,15.0,18.6)); s[:L]+=e*g[:,None]*np.minimum(1,(18.9-z)/.15)[:,None]
sf.write('ham.wav',s*.8/np.abs(s).max(),R,subtype='FLOAT')
j=subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i','ham.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; import json; J=json.loads(j[j.rindex('{'):]); 
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','ham.wav','-af',f"volume={-14-float(J['input_i'])}dB,alimiter=limit=.80:level=false:attack=3:release=80",'-ar','48000','ses.wav']); 
v=oku('ses.wav').mean(1); print('dB/s',' '.join(str(int(20*np.log10(np.sqrt((v[i*R:(i+1)*R]**2).mean())+1e-6))) for i in range(28))); print(subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i','ses.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr[-420:])
