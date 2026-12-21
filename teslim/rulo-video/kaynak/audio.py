import numpy as np, wave
SR=48000
import sys
_st,ES,TOT=eval(open(sys.argv[1] if len(sys.argv)>1 else 'timeline.txt').read()); cuts=_st; N=int(TOT*SR); t=np.arange(N)/SR
hz=lambda m:440*2**((m-69)/12)
def note(f,dur,amp,att=.4,rel=1.2):
    n=int(dur*SR); tt=np.arange(n)/SR
    w=np.sin(2*np.pi*f*tt)+.3*np.sin(2*np.pi*2*f*tt+.3)+.08*np.sin(2*np.pi*3*f*tt)
    return w*np.minimum(1,tt/att)*np.exp(-np.maximum(0,tt-(dur-rel))*3)*amp
def add(buf,x,t0):
    i=int(t0*SR); n=max(0,min(len(x),len(buf)-i))
    if n: buf[i:i+n]+=x[:n]
L=np.zeros(N); R=np.zeros(N)
bpm=100; beat=60/bpm; bar=4*beat
chords=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61]]
tb=0; j=0
while tb<TOT:
    for m in chords[j%4]:
        x=note(hz(m),bar+1.2,.035,att=.6); add(L,x,tb); add(R,x*.9,tb+.012)
    b=note(hz(chords[j%4][0]-12),bar,.08,att=.03,rel=.7); add(L,b,tb); add(R,b,tb)
    for q in range(4):
        n=int(.2*SR); tt=np.arange(n)/SR
        k=np.sin(2*np.pi*(52+80*np.exp(-tt*28))*tt)*np.exp(-tt*16)*.11
        if tb>cuts[1]-0.1 and tb+q*beat<ES: add(L,k,tb+q*beat); add(R,k,tb+q*beat)
        hh=np.random.default_rng(j*4+q).normal(0,1,int(.04*SR))*np.exp(-np.arange(int(.04*SR))/SR*90)*.02
        hh=np.diff(hh,prepend=0); add(L,hh*.7,tb+q*beat+beat/2); add(R,hh,tb+q*beat+beat/2)
    arp=[74,78,81,78,74,78,83,81]
    for q,m in enumerate(arp):
        x=note(hz(m+(0 if j%2==0 else -3)),.9,.018,att=.004,rel=.85); (add(L,x,tb+q*beat/2) if q%2 else add(R,x,tb+q*beat/2))
    tb+=bar; j+=1
def whoosh(dur,amp,seed):
    n=int(dur*SR); nz=np.random.default_rng(seed).normal(0,1,n); nz=np.convolve(nz,np.ones(24)/24,'same')
    return nz*np.sin(np.pi*np.arange(n)/n)**2*amp*4
for i,c in enumerate(cuts[1:]+[ES]):
    w=whoosh(.6,.07,i); add(L,w,c-.25); add(R,w*.8,c-.22)
for q,m in enumerate([86,90,93,98]):
    x=note(hz(m),2.6,.045,att=.004,rel=2.5); add(L,x,ES+.5+.09*q); add(R,x,ES+.53+.09*q)
env=np.clip(t/0.6,0,1)*np.clip((TOT-t)/1.5,0,1)
mix=np.stack([L*env,R*env],1); mix=mix/np.abs(mix).max()*0.85
w=wave.open(sys.argv[2] if len(sys.argv)>2 else 'audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
