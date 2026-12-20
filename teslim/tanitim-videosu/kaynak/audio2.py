import numpy as np, subprocess, wave
SR=48000
tl,MAIN,TOT,ES=eval(open('timeline2.txt').read())
def rd(p):
    w=wave.open(p);n=w.getnframes();return np.frombuffer(w.readframes(n),np.int16).reshape(-1,2).astype(np.float32)/32768
N=int(TOT*SR)+SR; mix=np.zeros((N,2),np.float32); t=np.arange(N)/SR
k=0
for a,b,pcs in tl:
    pos=a; parts=[]
    for s,e,sp in pcs:
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(s),'-t',str(e-s),'-i','src.wav','-af',f'atempo={sp}','-ar',str(SR),'-ac','2',f'p{k}.wav'])
        parts.append(rd(f'p{k}.wav')); k+=1
    x=np.concatenate(parts); L=len(x); f=int(.3*SR)
    env=np.ones(L); env[:f]=np.linspace(0,1,f); env[-f:]=np.minimum(env[-f:],np.linspace(1,0,f))
    i0=int(a*SR); mix[i0:i0+L]+=x*env[:,None]*0.85
mix*=np.clip(1-(t-ES)/0.8,0,1)[:,None]
hz=lambda m:440*2**((m-69)/12)
def note(f,dur,amp,att=.4,rel=1.2):
    n=int(dur*SR); tt=np.arange(n)/SR
    w=np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*2*f*tt)+.1*np.sin(2*np.pi*3*f*tt)
    return w*np.minimum(1,tt/att)*np.exp(-np.maximum(0,tt-(dur-rel))*3)*amp
def add(buf,x,t0,ch=None):
    i=int(t0*SR); n=max(0,min(len(x),len(buf)-i))
    if n: buf[i:i+n]+=x[:n]
mus=np.zeros(N,np.float32)
chords=[[45,52,60,64],[41,48,57,64],[48,55,64,67],[43,50,59,62]]
bpm=96; beat=60/bpm; bar=4*beat; tb=0; j=0
while tb<TOT:
    for m in chords[j%4]: add(mus,note(hz(m),bar+1.0,.04),tb)
    add(mus,note(hz(chords[j%4][0]-12),bar,.07,att=.02,rel=.6),tb)
    for q in range(4):  # soft pulse
        n=int(.18*SR); tt=np.arange(n)/SR
        kick=np.sin(2*np.pi*(55+90*np.exp(-tt*30))*tt)*np.exp(-tt*18)*.10
        add(mus,kick,tb+q*beat)
        if q%2==1:
            nz=np.random.default_rng(q+j).normal(0,1,int(.06*SR))*np.exp(-np.arange(int(.06*SR))/SR*60)*.025
            add(mus,np.convolve(nz,[1,-1],'same'),tb+q*beat)
    arp=[76,79,83,81] if j%2==0 else [74,77,81,79]
    for q,m in enumerate(arp): add(mus,note(hz(m),1.0,.022,att=.005,rel=.9),tb+q*beat+beat/2)
    tb+=bar; j+=1
# whooshes at chapter starts and end card
def whoosh(dur=.5,amp=.07):
    n=int(dur*SR); nz=np.random.default_rng(1).normal(0,1,n)
    k=np.ones(30)/30; nz=np.convolve(nz,k,'same')
    env=np.sin(np.pi*np.arange(n)/n)**2; return nz*env*amp*4
for a,b,pcs in tl[1:]: add(mus,whoosh(),a+0.05)
add(mus,whoosh(.8,.09),ES)
for q,m in enumerate([84,88,91,96]): add(mus,note(hz(m),2.4,.05,att=.004,rel=2.3),ES+.7+.08*q)
mus*=np.clip(t/0.8,0,1)*np.clip((TOT-t)/1.6,0,1)
mix+=mus[:,None]*np.array([1,.94])
mix=mix[:int(TOT*SR)]; pk=np.abs(mix).max(); mix=mix/pk*0.89
w=wave.open('audio2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
