import numpy as np, subprocess, wave
SR=48000
tl,MAIN,TOT,ES=eval(open('timeline.txt').read())
def rd(p):
    w=wave.open(p);n=w.getnframes();a=np.frombuffer(w.readframes(n),np.int16).reshape(-1,2).astype(np.float32)/32768;return a
N=int(TOT*SR)+SR; mix=np.zeros((N,2),np.float32)
for k,(a,b,s,sp,c) in enumerate(tl):
    e=s+(b-a)*sp
    subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(s),'-t',str(e-s),'-i','src.wav','-af',f'atempo={sp}','-ar',str(SR),'-ac','2',f'seg{k}.wav'])
    x=rd(f'seg{k}.wav'); L=len(x); f=int(.3*SR)
    env=np.ones(L); env[:f]=np.linspace(0,1,f); env[-f:]=np.minimum(env[-f:],np.linspace(1,0,f))
    i0=int(a*SR); mix[i0:i0+L]+=x*env[:,None]
# ambience fades out into end card
t=np.arange(N)/SR
mix*=np.clip(1-(t-ES)/0.8,0,1)[:,None]**1
mix*=0.9
# music bed
def note(f,dur,amp,att=.4,rel=1.2):
    n=int(dur*SR); tt=np.arange(n)/SR
    w=np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*2*f*tt)+.12*np.sin(2*np.pi*3*f*tt)
    env=np.minimum(1,tt/att)*np.exp(-np.maximum(0,tt-(dur-rel))*3)
    return w*env*amp
mus=np.zeros(N,np.float32)
A=440;hz=lambda m:A*2**((m-69)/12)
chords=[[48,55,64,71],[45,52,60,67],[41,48,57,64],[43,50,59,65]]
step=2.4;k=0;tt0=0
while tt0<TOT:
    for m in chords[k%4]:
        x=note(hz(m),step+1.2,.045); i=int(tt0*SR); mus[i:i+len(x)]+=x[:max(0,min(len(x),N-i))]
    # sparse bell
    for j,m in enumerate([76,79,83] if k%2==0 else [74,77,81]):
        x=note(hz(m),1.4,.03,att=.005,rel=1.3); i=int((tt0+.6*j+.3)*SR); mus[i:i+len(x)]+=x[:max(0,min(len(x),N-i))]
    tt0+=step;k+=1
# chime on logo
for j,m in enumerate([84,88,91,96]):
    x=note(hz(m),2.2,.06,att=.004,rel=2.1); i=int((ES+.6+.09*j)*SR); mus[i:i+len(x)]+=x
# simple lowpass + fades
from numpy.fft import rfft,irfft
mus=np.convolve(mus,np.ones(8)/8,'same')
mus*=np.clip(t/1.0,0,1)*np.clip((TOT-t)/1.5,0,1)
mix+=mus[:,None]*np.array([1,0.92])
mix=mix[:int(TOT*SR)]
pk=np.abs(mix).max(); mix=mix/pk*0.85 if pk>0.85 else mix
w=wave.open('audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
