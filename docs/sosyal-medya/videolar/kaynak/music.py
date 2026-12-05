import numpy as np, wave, sys
sr=44100; V=sys.argv[3] if len(sys.argv)>3 else 'a'; bpm={'a':112,'b':104,'c':120}[V]; beat=60/bpm; T=float(sys.argv[2]); n=int(sr*T)
t=np.arange(n)/sr; L=np.zeros(n); R=np.zeros(n)
TR=2 if V=='c' else 0
def note(f): return 440*2**((f+TR-69)/12)
def env(dur,a=0.01,d=0.3,s=0.0,rel=0.05):
    m=int(dur*sr); x=np.arange(m)/sr
    e=np.where(x<a,x/a,np.maximum(s,np.exp(-(x-a)/d)))
    tail=int(rel*sr); e[-tail:]*=np.linspace(1,0,tail); return e
def add(sig,start,pan=0.5,gain=1.0):
    i=int(start*sr); j=min(n,i+len(sig)); 
    if i>=n: return
    L[i:j]+=sig[:j-i]*gain*(1-pan)*2**.5*0.7; R[i:j]+=sig[:j-i]*gain*pan*2**.5*0.7
# C - G - Am - F, 2 bars each? 1 bar (4 beats) per chord
prog=[[60,64,67],[55,59,62,67],[57,60,64],[53,57,60,65]]
bass=[36,43,45,41]
if V=='b':
    prog=[[57,60,64],[53,57,60,65],[60,64,67],[55,59,62,67]]; bass=[45,41,36,43]
bar=4*beat; nb=int(T/bar)+1
rng=np.random.default_rng(7)
for b in range(nb):
    ch=prog[b%4]; st=b*bar
    # pad (soft, detuned sines)
    dur=bar+0.2; x=np.arange(int(dur*sr))/sr; e=env(dur,a=0.25,d=99,s=1,rel=0.3)
    pad=sum(np.sin(2*np.pi*note(m)*x*k)*w for m in ch for k,w in [(1,1),(2.003,.25),(0.998,.6)])
    add(pad*e*0.035,st,0.5)
    # bass on beats 1 and 3 + offbeat
    for bt,g in [(0,1),(1.5,.6),(2,.9),(3.5,.6)]:
        d=beat*0.9; x=np.arange(int(d*sr))/sr
        s=np.sin(2*np.pi*note(bass[b%4])*x)+0.3*np.sin(2*np.pi*2*note(bass[b%4])*x)
        add(s*env(d,a=0.005,d=0.25)*0.22*g,st+bt*beat,0.5)
    # pluck arpeggio 8ths (from bar 1 on)
    if b>=1:
        arp=ch+[ch[1]+12]
        for k in range(8):
            m=arp[[0,1,2,3,2,1,2,3][k]]+12; d=beat*0.5; x=np.arange(int(d*0.95*sr))/sr
            s=np.sin(2*np.pi*note(m)*x)+0.4*np.sin(2*np.pi*note(m)*2*x)*np.exp(-x*20)
            add(s*env(d*0.95,a=0.003,d=0.12)*0.09,st+k*beat/2,0.35 if k%2 else 0.65)
    # drums from bar 1
    if b>=1:
        for q in range(4):
            d=0.35; x=np.arange(int(d*sr))/sr
            f=50+90*np.exp(-x*30); kick=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-x*9)
            add(kick*0.5,st+q*beat,0.5)
            if q in (1,3):
                d=0.2; x=np.arange(int(d*sr))/sr; sn=rng.standard_normal(len(x))*np.exp(-x*22)
                add(sn*0.10,st+q*beat,0.5)
            for h in (0.5,):
                d=0.06; x=np.arange(int(d*sr))/sr; hh=np.diff(np.r_[0,rng.standard_normal(len(x))])*np.exp(-x*60)
                add(hh*0.05,st+(q+h)*beat,0.6)
# master: fades, normalize
fi=int(0.4*sr); fo=int(1.8*sr)
for ch in (L,R): ch[:fi]*=np.linspace(0,1,fi); ch[-fo:]*=np.linspace(1,0,fo)
m=max(abs(L).max(),abs(R).max()); L*=0.8/m; R*=0.8/m
st=np.stack([L,R],1); data=(np.tanh(st*1.1)/np.tanh(1.1)*32767*0.9).astype(np.int16)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(data.tobytes()); w.close()
